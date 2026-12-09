"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

type DryingMode = "rack" | "spin-rack" | "portable-dryer";

const DRYING_MODES: Record<
  DryingMode,
  { label: string; extraKwhPerLoad: number; setupAdd: number; note: string }
> = {
  rack: {
    label: "Foldable Drying Rack ($0/load electricity)",
    extraKwhPerLoad: 0,
    setupAdd: 45,
    note: "Zero drying electricity cost",
  },
  "spin-rack": {
    label: "Spin Dryer + Folding Rack (~$0.01/load)",
    extraKwhPerLoad: 0.04,
    setupAdd: 145,
    note: "90% moisture spun out in 3 min; dries fast on rack",
  },
  "portable-dryer": {
    label: "110V Portable Electric Dryer (~$0.35/load)",
    extraKwhPerLoad: 2.2,
    setupAdd: 260,
    note: "Fastest convenience; adds ~2.2 kWh per load",
  },
};

export default function LaundryCostCalculator({ compact = false }: { compact?: boolean }) {
  const [loadsPerWeek, setLoadsPerWeek] = useState(3);
  const [laundromatWash, setLaundromatWash] = useState(4.5);
  const [laundromatDry, setLaundromatDry] = useState(3.25);
  const [washerPrice, setWasherPrice] = useState(259);
  const [electricityRate, setElectricityRate] = useState(0.16); // $/kWh US average
  const [waterIncluded, setWaterIncluded] = useState(true);
  const [waterCostPerLoad, setWaterCostPerLoad] = useState(0.28);
  const [dryingMode, setDryingMode] = useState<DryingMode>("rack");

  const results = useMemo(() => {
    const monthlyLoads = loadsPerWeek * 4.33;
    const laundromatPerLoad = laundromatWash + laundromatDry;
    const monthlyLaundromat = laundromatPerLoad * monthlyLoads;

    // Average portable washer uses ~0.22 kWh per cold/warm cycle
    const washerKwhPerLoad = 0.22;
    const dryKwhPerLoad = DRYING_MODES[dryingMode].extraKwhPerLoad;
    const homeElecPerLoad = (washerKwhPerLoad + dryKwhPerLoad) * electricityRate;
    const homeWaterPerLoad = waterIncluded ? 0 : waterCostPerLoad;
    const homePerLoad = homeElecPerLoad + homeWaterPerLoad;
    const monthlyHome = homePerLoad * monthlyLoads;

    const monthlySavings = monthlyLaundromat - monthlyHome;
    const annualSavings = monthlySavings * 12;
    const totalHardwareCost = washerPrice + DRYING_MODES[dryingMode].setupAdd;
    const paybackMonths =
      monthlySavings > 0 ? totalHardwareCost / monthlySavings : null;
    const washerOnlyPayback =
      monthlySavings > 0 ? washerPrice / monthlySavings : null;

    return {
      monthlyLoads,
      laundromatPerLoad,
      monthlyLaundromat,
      homePerLoad,
      monthlyHome,
      monthlySavings,
      annualSavings,
      totalHardwareCost,
      paybackMonths,
      washerOnlyPayback,
    };
  }, [
    loadsPerWeek,
    laundromatWash,
    laundromatDry,
    washerPrice,
    electricityRate,
    waterIncluded,
    waterCostPerLoad,
    dryingMode,
  ]);

  const homeIsCheaper = results.monthlySavings > 0;

  return (
    <section
      aria-label="Laundromat vs Portable Washer Cost Calculator"
      className="rounded-3xl border border-[#dce4ec] bg-white p-5 shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebf0f5] pb-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0d9488]">
            Interactive US Apartment Calculator
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            Laundromat vs. Portable Washer Payback
          </h2>
        </div>
        <button
          type="button"
          onClick={() =>
            openChat(
              `I do ${loadsPerWeek} loads/week at $${laundromatWash.toFixed(2)} wash + $${laundromatDry.toFixed(2)} dry. Which portable washer fits my budget?`
            )
          }
          className="cursor-pointer rounded-full border border-[#dce4ec] bg-[#f6f8fa] px-4 py-2 text-xs font-semibold text-[#0c4a6e] transition-colors hover:bg-[#ebf0f5]"
        >
          Ask AI Advisor About This Result
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between text-sm font-medium text-[#0f172a]">
              <label htmlFor="calc-loads">Laundry Loads per Week</label>
              <span className="rounded-md bg-[#ebf0f5] px-2.5 py-0.5 font-bold text-[#0c4a6e]">
                {loadsPerWeek} {loadsPerWeek === 1 ? "load" : "loads"}/wk (~
                {Math.round(results.monthlyLoads)}/mo)
              </span>
            </div>
            <input
              id="calc-loads"
              type="range"
              min={1}
              max={12}
              step={1}
              value={loadsPerWeek}
              onChange={(e) => setLoadsPerWeek(Number(e.target.value))}
              className="mt-2 w-full accent-[#0d9488]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="calc-wash"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Laundromat Wash ($/load)
              </label>
              <input
                id="calc-wash"
                type="number"
                min={1}
                max={20}
                step={0.25}
                value={laundromatWash}
                onChange={(e) => setLaundromatWash(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3.5 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="calc-dry"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Laundromat Dry ($/load)
              </label>
              <input
                id="calc-dry"
                type="number"
                min={0}
                max={20}
                step={0.25}
                value={laundromatDry}
                onChange={(e) => setLaundromatDry(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3.5 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="calc-washer-price"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Portable Washer Price ($)
              </label>
              <input
                id="calc-washer-price"
                type="number"
                min={60}
                max={900}
                step={10}
                value={washerPrice}
                onChange={(e) => setWasherPrice(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3.5 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="calc-elec"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Electricity Rate ($/kWh)
              </label>
              <input
                id="calc-elec"
                type="number"
                min={0.05}
                max={0.6}
                step={0.01}
                value={electricityRate}
                onChange={(e) => setElectricityRate(Math.max(0, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3.5 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="calc-drying-mode"
                className="block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Home Drying Method
              </label>
              <select
                id="calc-drying-mode"
                value={dryingMode}
                onChange={(e) => setDryingMode(e.target.value as DryingMode)}
                className="mt-1.5 w-full rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3 py-2.5 text-sm font-medium text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
              >
                {Object.entries(DRYING_MODES).map(([key, cfg]) => (
                  <option key={key} value={key}>
                    {cfg.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Apartment Water Billing
              </span>
              <div className="mt-1.5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setWaterIncluded(true)}
                  className={`flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    waterIncluded
                      ? "border-[#0d9488] bg-[#ecfdf5] text-[#0d9488]"
                      : "border-[#dce4ec] bg-[#f6f8fa] text-[#475569]"
                  }`}
                >
                  Included in Rent ($0)
                </button>
                <button
                  type="button"
                  onClick={() => setWaterIncluded(false)}
                  className={`flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    !waterIncluded
                      ? "border-[#0d9488] bg-[#ecfdf5] text-[#0d9488]"
                      : "border-[#dce4ec] bg-[#f6f8fa] text-[#475569]"
                  }`}
                >
                  Metered (${waterCostPerLoad.toFixed(2)}/load)
                </button>
              </div>
              {!waterIncluded && (
                <input
                  type="number"
                  min={0.05}
                  max={2}
                  step={0.05}
                  value={waterCostPerLoad}
                  onChange={(e) => setWaterCostPerLoad(Math.max(0, Number(e.target.value)))}
                  aria-label="Water cost per load in dollars"
                  className="mt-2 w-full rounded-lg border border-[#dce4ec] bg-[#f6f8fa] px-3 py-1.5 text-xs font-semibold"
                />
              )}
            </div>
          </div>
        </div>

        {/* Outputs */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#dce4ec] bg-[#f6f8fa] p-5 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Monthly Cost Comparison
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#dce4ec] bg-white p-3.5">
                <span className="text-xs text-[#475569]">Laundromat / Mo</span>
                <p className="mt-1 font-display text-2xl font-bold text-[#0f172a]">
                  ${results.monthlyLaundromat.toFixed(2)}
                </p>
                <span className="text-[11px] text-[#475569]">
                  ${results.laundromatPerLoad.toFixed(2)} per load
                </span>
              </div>

              <div className="rounded-xl border border-[#0d9488]/40 bg-[#ecfdf5] p-3.5">
                <span className="text-xs font-medium text-[#0f766e]">Portable Washer / Mo</span>
                <p className="mt-1 font-display text-2xl font-bold text-[#0c4a6e]">
                  ${results.monthlyHome.toFixed(2)}
                </p>
                <span className="text-[11px] text-[#0f766e]">
                  ${results.homePerLoad.toFixed(2)} utilities/load
                </span>
              </div>
            </div>

            {homeIsCheaper ? (
              <div className="mt-4 rounded-xl bg-[#0c4a6e] p-4 text-white">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#bae6fd]">
                    Estimated Payback Period
                  </span>
                  <span className="text-xs text-[#bae6fd]">
                    Save ${results.monthlySavings.toFixed(2)}/mo
                  </span>
                </div>
                <p className="mt-1 font-display text-3xl font-bold">
                  {results.washerOnlyPayback!.toFixed(1)} months
                  <span className="ml-2 text-sm font-normal text-[#cbd5e1]">
                    (washer only)
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#e0f2fe]">
                  With {DRYING_MODES[dryingMode].note.toLowerCase()} (total setup $
                  {results.totalHardwareCost}): full payback in{" "}
                  <strong>{results.paybackMonths!.toFixed(1)} months</strong>. Annual savings:{" "}
                  <strong>${results.annualSavings.toFixed(0)}/year</strong>.
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
                <p className="text-sm font-bold">Laundromat is currently cheaper per month</p>
                <p className="mt-1 text-xs">
                  At these utility rates and load frequency, washing at home does not save money yet.
                </p>
              </div>
            )}
          </div>

          {!compact && (
            <div className="mt-5 border-t border-[#dce4ec] pt-4">
              <p className="mb-2 text-xs font-medium text-[#475569]">
                Ready to cut your monthly laundry bill?
              </p>
              <AmazonButton
                queryUS={
                  washerPrice <= 180
                    ? "twin tub portable washing machine apartment"
                    : "full automatic portable washing machine 1.6 cu ft"
                }
                queryES="lavadora portatil apartamento"
                label="Compare Top Portable Washers on Amazon"
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

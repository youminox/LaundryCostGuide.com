import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-[#0f172a]">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-[#475569]">
        The laundry cost guide or review you requested could not be found.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-[#0c4a6e] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
        <Link
          href="/calculator/"
          className="rounded-full border border-[#dce4ec] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f172a]"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}

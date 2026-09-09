import HowToUse from "./HowToUse";

export default function SiteIntro() {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-emerald-800/40 bg-gradient-to-br from-emerald-950 via-emerald-900 to-zinc-950 p-6 text-white shadow-lg">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="relative grid gap-4">
        <p className="w-fit rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-emerald-200">
          Unofficial helper
        </p>
        <div className="grid gap-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Find empty seats between stations
          </h1>
          <p className="text-sm text-emerald-50/85 leading-relaxed">
            Official e-ticket only shows your From–To. This site checks the same
            train stop-by-stop and shows class, seats, and price in a table.
          </p>
          <p className="text-sm text-emerald-100/70 leading-relaxed">
            অফিসিয়াল সাইটে শুধু From–To দেখায়। এখানে একই ট্রেনের মাঝের
            স্টেশনগুলোর মধ্যে কোথায় সিট খালি আছে সেটা টেবিলে দেখায়।
          </p>
        </div>
        <p className="text-xs text-emerald-200/70">
          Does not book tickets or ask for your password. You paste your own
          e-ticket keys.
        </p>
        <HowToUse />
      </div>
    </header>
  );
}

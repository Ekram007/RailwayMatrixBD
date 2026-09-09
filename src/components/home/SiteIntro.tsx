export default function SiteIntro() {
  return (
    <header className="grid gap-3">
      <div className="grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Bangladesh Railway seat matrix
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Official e-ticket only shows seats from your From–To. This site
          checks the same train across stop-to-stop routes and shows where
          seats are still open, with class and price.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          অফিসিয়াল সাইটে শুধু তোমার From–To-এর সিট দেখায়। এখানে একই ট্রেনের
          মাঝের স্টেশনগুলোর মধ্যে কোথায় সিট খালি আছে সেটা টেবিলে দেখায়।
        </p>
      </div>

      <ol className="grid gap-2 text-sm">
        <li className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2">
          <span className="font-semibold">1. Login keys</span>
          {" — "}
          Copy token, SSDK, UUDID from your railway e-ticket login. This site
          does not create tickets or take your password.
        </li>
        <li className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2">
          <span className="font-semibold">2. Find trains</span>
          {" — "}
          Pick origin, destination, and date.
        </li>
        <li className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2">
          <span className="font-semibold">3. Find tickets</span>
          {" — "}
          Choose a train. Seat search is slow on purpose so the railway
          account stays safer.
        </li>
      </ol>
    </header>
  );
}

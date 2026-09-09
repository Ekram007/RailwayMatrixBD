export default function HowToUse() {
  return (
    <details className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3">
      <summary className="cursor-pointer font-semibold text-sm">
        How to copy login keys (desktop & mobile)
      </summary>
      <div className="grid gap-4 text-sm text-zinc-600 dark:text-zinc-300 pt-3 pb-1">
        <p>
          This site never stores your railway login on the server. Token, SSDK,
          and UUDID stay in <strong>your browser only</strong>. Another person
          opening the same website cannot see or use them.
        </p>
        <p>
          এই সাইট আপনার টোকেন সার্ভারে রাখে না। শুধু আপনার ফোন/কম্পিউটারের
          ব্রাউজারে থাকে। অন্য কেউ লিংক খুললে আপনার টোকেন পাবে না।
        </p>

        <div className="grid gap-2">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Desktop
          </h3>
          <ol className="list-decimal pl-5 grid gap-1">
            <li>
              Open{" "}
              <a
                className="text-blue-600 underline"
                href="https://eticket.railway.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
              >
                eticket.railway.gov.bd
              </a>{" "}
              and log in.
            </li>
            <li>Press F12 (or right-click → Inspect).</li>
            <li>
              Go to <strong>Application</strong> → <strong>Local Storage</strong>{" "}
              → <code>https://eticket.railway.gov.bd</code>.
            </li>
            <li>
              Copy these 3 keys: <code>token</code>, <code>x-device-key</code>{" "}
              (SSDK), <code>x-device-id</code> (UUDID).
            </li>
            <li>Paste them in Step 1 here, then Find Trains.</li>
          </ol>
        </div>

        <div className="grid gap-2">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Mobile
          </h3>
          <p>
            Phone browsers hide Local Storage, so copying keys on the phone
            alone is hard. Easiest: copy them on a computer, then use this site
            on that same computer.
          </p>
          <p>
            <strong>Android:</strong> install Kiwi Browser, open the railway
            site, log in, tap ⋮ → Developer tools → Application → Local
            Storage, then copy the same 3 keys.
          </p>
          <p>
            <strong>iPhone:</strong> use a Mac + Safari Web Inspector, or copy
            the keys from a computer. iOS Safari has no Local Storage screen.
          </p>
        </div>

        <p>
          After login details are saved, pick stations and date → Find Trains →
          select a train → Find Tickets. Seat search is slow on purpose.
        </p>
      </div>
    </details>
  );
}

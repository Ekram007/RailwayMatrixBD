export default function HowToUse() {
  return (
    <details className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-emerald-50">
      <summary className="cursor-pointer font-medium text-sm">
        How to connect your BD Railway login
      </summary>
      <div className="grid gap-4 text-sm text-emerald-50/85 pt-3 pb-1">
        <p>
          Keys stay in <strong className="text-white">your browser only</strong>.
          The server never saves them. অন্য কেউ এই লিংক খুললে আপনার টোকেন পাবে
          না।
        </p>

        <div className="grid gap-2">
          <h3 className="font-semibold text-white">
            Fastest: 1-Click Bookmarklet (Desktop &amp; Mobile)
          </h3>
          <ol className="list-decimal pl-5 grid gap-1">
            <li>
              In Step 1 below, drag{" "}
              <strong className="text-white">Connect BD Railway</strong> to your
              bookmarks bar (on mobile, tap{" "}
              <strong className="text-white">Copy code</strong> and save it as a
              bookmark URL).
            </li>
            <li>
              Open{" "}
              <a
                className="text-emerald-300 underline underline-offset-2"
                href="https://eticket.railway.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
              >
                eticket.railway.gov.bd
              </a>{" "}
              and log in normally.
            </li>
            <li>
              Click your saved{" "}
              <strong className="text-white">Connect BD Railway</strong>{" "}
              bookmark — this site opens already logged in.
            </li>
          </ol>
        </div>

        <div className="grid gap-2">
          <h3 className="font-semibold text-white">
            Manual / Smart Paste (Desktop DevTools)
          </h3>
          <ol className="list-decimal pl-5 grid gap-1">
            <li>
              Log in to{" "}
              <a
                className="text-emerald-300 underline underline-offset-2"
                href="https://eticket.railway.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
              >
                eticket.railway.gov.bd
              </a>
              , press F12 → <strong className="text-white">Application</strong>{" "}
              → <strong className="text-white">Local Storage</strong>.
            </li>
            <li>
              Copy the rows for <code className="text-emerald-200">token</code>,{" "}
              <code className="text-emerald-200">ssdk</code>, and{" "}
              <code className="text-emerald-200">uudid</code> (you can select
              and copy all rows at once).
            </li>
            <li>
              Click <strong className="text-white">Smart Paste all 3 keys</strong>{" "}
              (or paste into any Step 1 field) — all 3 keys fill automatically.
            </li>
          </ol>
        </div>
      </div>
    </details>
  );
}

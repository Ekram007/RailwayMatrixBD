export default function HowToUse() {
  return (
    <details className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-emerald-50">
      <summary className="cursor-pointer font-medium text-sm">
        How to copy login keys
      </summary>
      <div className="grid gap-4 text-sm text-emerald-50/85 pt-3 pb-1">
        <p>
          Keys stay in <strong className="text-white">your browser only</strong>.
          The server never saves them. অন্য কেউ এই লিংক খুললে আপনার টোকেন পাবে
          না।
        </p>

        <div className="grid gap-2">
          <h3 className="font-semibold text-white">Desktop</h3>
          <ol className="list-decimal pl-5 grid gap-1">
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
              and log in.
            </li>
            <li>Press F12 (or right-click → Inspect).</li>
            <li>
              Go to <strong className="text-white">Application</strong> →{" "}
              <strong className="text-white">Local Storage</strong> → railway
              site.
            </li>
            <li>
              Copy <code className="text-emerald-200">token</code>,{" "}
              <code className="text-emerald-200">x-device-key</code> (SSDK),{" "}
              <code className="text-emerald-200">x-device-id</code> (UUDID).
            </li>
            <li>Paste them in Step 1 below, then Find Trains.</li>
          </ol>
        </div>

        <div className="grid gap-2">
          <h3 className="font-semibold text-white">Mobile</h3>
          <p>
            Phone browsers hide Local Storage. Easiest: copy keys on a computer.
          </p>
          <p>
            <strong className="text-white">Android:</strong> Kiwi Browser →
            railway site → ⋮ → Developer tools → Application → Local Storage.
          </p>
          <p>
            <strong className="text-white">iPhone:</strong> use a Mac + Safari
            Web Inspector, or copy from a computer.
          </p>
        </div>
      </div>
    </details>
  );
}

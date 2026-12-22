import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuthorizationStore } from "@/store/AuthorizationStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { addToast, Alert, Button, Input } from "@heroui/react";
import {
  Bookmark,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Pencil,
  Sparkles,
  Trash2,
} from "lucide-react";
import StepHeader from "@/ui/StepHeader";
import { isTauriRuntime } from "@/utils/http";
import {
  buildBookmarkletHref,
  parseAuthFromHash,
  parseBulkAuthText,
} from "@/utils/authImport";

const readClipboardText = async (): Promise<string> => {
  if (isTauriRuntime()) {
    const { readText } = await import("@tauri-apps/plugin-clipboard-manager");
    return (await readText()) || "";
  }
  if (typeof navigator !== "undefined" && navigator.clipboard?.readText) {
    return (await navigator.clipboard.readText()) || "";
  }
  throw new Error("Clipboard API unavailable");
};

export default function AuthorizationComponent() {
  const token = useAuthorizationStore((state) => state.token);
  const setToken = useAuthorizationStore((state) => state.setToken);
  const ssdk = useAuthorizationStore((state) => state.ssdk);
  const setSSDK = useAuthorizationStore((state) => state.setSSDK);
  const uudid = useAuthorizationStore((state) => state.uudid);
  const setUUDId = useAuthorizationStore((state) => state.setUUDId);
  const resetAuthData = useAuthorizationStore((state) => state.resetAuthData);
  const isAuthorized = Boolean(token && ssdk && uudid);
  const [isEditing, setIsEditing] = useState(!isAuthorized);
  const bookmarkletRef = useRef<HTMLAnchorElement | null>(null);

  const siteOrigin =
    typeof window !== "undefined" && window.location.origin.startsWith("http")
      ? window.location.origin
      : "https://railwaymatrixbd.onrender.com";

  const bookmarkletHref = useMemo(
    () => buildBookmarkletHref(siteOrigin),
    [siteOrigin]
  );

  useEffect(() => {
    if (bookmarkletRef.current) {
      bookmarkletRef.current.setAttribute("href", bookmarkletHref);
    }
  }, [bookmarkletHref, isEditing, isAuthorized]);

  const applyParsedAuth = useCallback(
    (raw: string, fallbackSetter?: (value: string) => void): boolean => {
      const parsed = parseBulkAuthText(raw);
      const matchedCount = [parsed.token, parsed.ssdk, parsed.uudid].filter(
        Boolean
      ).length;

      if (matchedCount >= 2 || (!fallbackSetter && matchedCount >= 1)) {
        if (parsed.token) setToken(parsed.token);
        if (parsed.ssdk) setSSDK(parsed.ssdk);
        if (parsed.uudid) setUUDId(parsed.uudid);

        const nextToken = parsed.token ?? token;
        const nextSsdk = parsed.ssdk ?? ssdk;
        const nextUudid = parsed.uudid ?? uudid;
        if (nextToken && nextSsdk && nextUudid) {
          setIsEditing(false);
        }

        addToast({
          title: `Imported ${matchedCount} of 3 keys`,
          description:
            matchedCount === 3
              ? "Token, SSDK, and UUDID are ready. You can Find Trains now."
              : "Remaining key can be pasted manually.",
          color: matchedCount === 3 ? "success" : "primary",
          timeout: 4000,
        });
        return true;
      }

      if (fallbackSetter) {
        fallbackSetter(raw);
        return true;
      }

      return false;
    },
    [setToken, setSSDK, setUUDId, token, ssdk, uudid]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const importFromCurrentHash = () => {
      if (!window.location.hash) return;
      const fromHash = parseAuthFromHash(window.location.hash);
      if (!fromHash) return;

      setToken(fromHash.token);
      setSSDK(fromHash.ssdk);
      setUUDId(fromHash.uudid);
      setIsEditing(false);

      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );

      addToast({
        title: "Connected with BD Railway",
        description:
          "Login keys imported from your railway session. Ready to Find Trains.",
        color: "success",
        timeout: 4500,
      });
    };

    importFromCurrentHash();
    window.addEventListener("hashchange", importFromCurrentHash);
    return () => window.removeEventListener("hashchange", importFromCurrentHash);
  }, [setToken, setSSDK, setUUDId]);

  const handlePaste = async (setter?: (value: string) => void) => {
    try {
      const text = await readClipboardText();
      if (!text.trim()) {
        addToast({
          title: "Clipboard is empty",
          description: "Copy your keys first, then click Paste.",
          color: "warning",
          timeout: 3000,
        });
        return;
      }
      const applied = applyParsedAuth(text, setter);
      if (!applied) {
        addToast({
          title: "Could not detect keys",
          description:
            "Copy the Local Storage rows (token, ssdk, uudid) from eticket.railway.gov.bd and try again.",
          color: "warning",
          timeout: 4500,
        });
      }
    } catch {
      addToast({
        title: "Clipboard permission blocked",
        description:
          "Browser blocked paste access. Click inside any field and press Ctrl+V / Cmd+V instead.",
        color: "warning",
        timeout: 4500,
      });
    }
  };

  const handleCopyBookmarklet = async () => {
    try {
      await navigator.clipboard.writeText(bookmarkletHref);
      addToast({
        title: "Bookmarklet copied",
        description:
          "Create a new browser bookmark and paste this as its URL. Click it while logged in to eticket.railway.gov.bd.",
        color: "success",
        timeout: 5000,
      });
    } catch {
      addToast({
        title: "Could not copy automatically",
        description:
          "Drag the 'Connect BD Railway' button directly to your bookmarks bar.",
        color: "warning",
        timeout: 4000,
      });
    }
  };

  if (isAuthorized && !isEditing) {
    return (
      <Card className="shadow-sm border-none ring-1 ring-emerald-200 dark:ring-emerald-800 bg-emerald-50 dark:bg-emerald-950/40">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Login details saved</p>
              <p className="text-xs text-emerald-800/70 dark:text-emerald-200/70 font-normal">
                Only in this browser — other visitors cannot use them
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="flat"
              startContent={<Pencil size={14} />}
              onPress={() => setIsEditing(true)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              color="danger"
              variant="light"
              startContent={<Trash2 size={14} />}
              onPress={resetAuthData}
            >
              Clear
            </Button>
          </div>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border-none ring-1 ring-zinc-200 dark:ring-white/10">
      <CardHeader>
        <StepHeader
          step="1"
          title="Login details"
          hint="Connect in 1 click with the bookmarklet, or smart-paste all 3 keys at once."
        />
      </CardHeader>
      <CardBody className="grid gap-3">
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 grid gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-emerald-900 dark:text-emerald-100">
              <p className="font-semibold text-sm flex items-center gap-1.5">
                <Bookmark size={15} />
                1-Click Connect (Bookmarklet)
              </p>
              <p className="text-emerald-800/80 dark:text-emerald-200/80 mt-0.5">
                Drag this button to your bookmarks bar once. Then log in to{" "}
                <a
                  href="https://eticket.railway.gov.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 font-medium"
                >
                  eticket.railway.gov.bd
                </a>{" "}
                and click the bookmark.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                ref={bookmarkletRef}
                onClick={(e) => {
                  e.preventDefault();
                  addToast({
                    title: "Drag to bookmarks bar",
                    description:
                      "Drag 'Connect BD Railway' to your bookmarks bar (or click Copy for mobile), then click it on eticket.railway.gov.bd.",
                    color: "primary",
                    timeout: 5000,
                  });
                }}
                draggable
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 cursor-grab active:cursor-grabbing shadow-sm"
              >
                <Bookmark size={14} />
                Connect BD Railway
              </a>
              <Button
                size="sm"
                variant="flat"
                startContent={<Copy size={14} />}
                onPress={handleCopyBookmarklet}
              >
                Copy code
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Or copy all rows from DevTools Local Storage and smart-paste once:
          </p>
          <Button
            size="sm"
            color="success"
            variant="flat"
            startContent={<Sparkles size={14} />}
            onPress={() => handlePaste()}
          >
            Smart Paste all 3 keys
          </Button>
        </div>

        <Input
          label="Token"
          type="password"
          value={token ?? ""}
          onChange={(e) => applyParsedAuth(e.target.value, setToken)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
              aria-label="Paste token"
              onPress={() => handlePaste(setToken)}
            >
              <ClipboardPaste size={18} />
            </Button>
          }
        />
        <Input
          label="SSDK (x-device-key)"
          type="password"
          value={ssdk ?? ""}
          onChange={(e) => applyParsedAuth(e.target.value, setSSDK)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
              aria-label="Paste SSDK"
              onPress={() => handlePaste(setSSDK)}
            >
              <ClipboardPaste size={18} />
            </Button>
          }
        />
        <Input
          label="UUDID (x-device-id)"
          type="password"
          value={uudid ?? ""}
          onChange={(e) => applyParsedAuth(e.target.value, setUUDId)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
              aria-label="Paste UUDID"
              onPress={() => handlePaste(setUUDId)}
            >
              <ClipboardPaste size={18} />
            </Button>
          }
        />
        <Alert color="default" variant="bordered">
          Saved only on this device’s browser. Opening the site on another
          phone or computer will not show your token.
        </Alert>
        {!isAuthorized && (
          <Alert color="warning" variant="bordered">
            Need the 3 keys? Use the 1-Click Bookmarklet above, or open “How to
            copy login keys” in the banner.
          </Alert>
        )}
        <div className="flex gap-2">
          {isAuthorized && (
            <Button variant="flat" onPress={() => setIsEditing(false)}>
              Done
            </Button>
          )}
          <Button
            color="danger"
            variant="light"
            startContent={<Trash2 size={16} />}
            onPress={resetAuthData}
          >
            Clear
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}

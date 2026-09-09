import { useState } from "react";
import { useAuthorizationStore } from "@/store/AuthorizationStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Alert, Button, Input } from "@heroui/react";
import { readText } from "@tauri-apps/plugin-clipboard-manager";
import { CheckCircle2, ClipboardPaste, Pencil, Trash2 } from "lucide-react";
import StepHeader from "@/ui/StepHeader";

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

  const handlePaste = async (setter: (value: string) => void) => {
    try {
      const text =
        typeof readText === "function"
          ? await readText()
          : await navigator.clipboard.readText();
      if (text) setter(text);
    } catch {
      // Browser may deny clipboard access until the user grants it.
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
          hint="Paste the 3 keys from your railway e-ticket login."
        />
      </CardHeader>
      <CardBody className="grid gap-3">
        <Input
          label="Token"
          type="password"
          value={token ?? ""}
          onChange={(e) => setToken(e.target.value)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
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
          onChange={(e) => setSSDK(e.target.value)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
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
          onChange={(e) => setUUDId(e.target.value)}
          endContent={
            <Button
              isIconOnly
              size="sm"
              variant="light"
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
            Need the 3 keys? Open “How to copy login keys” above. Desktop:
            F12 → Application → Local Storage.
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

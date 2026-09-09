import { useState } from "react";
import { useAuthorizationStore } from "@/store/AuthorizationStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Alert, Button, Input } from "@heroui/react";
import { readText } from "@tauri-apps/plugin-clipboard-manager";
import { CheckCircle2, ClipboardPaste, Pencil, Trash2 } from "lucide-react";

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
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle2 size={18} />
            <div>
              <p className="font-semibold">Login details saved</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-normal">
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
    <Card>
      <CardHeader className="flex-col items-start gap-1">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Step 1
        </p>
        <h2 className="text-lg font-semibold">Login details</h2>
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
            Need the 3 keys? Open “How to use” above. Desktop: F12 →
            Application → Local Storage. Mobile is harder — see that guide.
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

import { ArrowLeft, ArrowRight, Maximize2, Minus, X } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useState } from "react";
import ThemeToggleButton from "@/ui/ThemeToggleButton";
import { useNavigate } from "react-router-dom";
import { isTauriRuntime } from "@/utils/http";

export default function MenuBar() {
  const [isFullScreen, setIsFullScreen] = useState<boolean | null>(null);
  const navigate = useNavigate();
  const isTauri = isTauriRuntime();

  const startDraggingWindow = async () => {
    try {
      await getCurrentWindow().startDragging();
    } catch {
      // Browser has no native window drag.
    }
  };

  const hideWindow = async () => {
    try {
      await getCurrentWindow().minimize();
    } catch {
      // Ignore missing window APIs in the browser.
    }
  };

  const handleFullScreen = async () => {
    try {
      const screenStatus = await getCurrentWindow().isFullscreen();
      setIsFullScreen(screenStatus);
      if (isFullScreen) {
        await getCurrentWindow().setFullscreen(false);
        setIsFullScreen(false);
      } else {
        await getCurrentWindow().setFullscreen(true);
        setIsFullScreen(true);
      }
    } catch {
      // Ignore missing window APIs in the browser.
    }
  };

  const handleWindowClose = async () => {
    try {
      await getCurrentWindow().close();
    } catch {
      // Ignore missing window APIs in the browser.
    }
  };

  return (
    <header className="menu-bar fixed z-50 top-0 left-0 w-full h-11 px-3 flex items-center justify-between bg-zinc-900 text-white">
      <div className="flex items-center gap-3 min-w-0">
        {isTauri && (
          <div className="flex items-center gap-3">
            <X
              onClick={handleWindowClose}
              className="cursor-pointer w-4"
            />
            <Minus onClick={hideWindow} className="cursor-pointer w-4" />
            <Maximize2
              onClick={handleFullScreen}
              className="cursor-pointer w-4"
            />
          </div>
        )}
        <p
          className={`text-sm font-medium truncate ${isTauri ? "cursor-grab" : ""}`}
          onMouseDown={isTauri ? startDraggingWindow : undefined}
        >
          Railway Matrix BD
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="p-1 opacity-80 hover:opacity-100"
          onClick={() => navigate(-1)}
          aria-label="Back"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          type="button"
          className="p-1 opacity-80 hover:opacity-100"
          onClick={() => navigate(1)}
          aria-label="Forward"
        >
          <ArrowRight size={18} />
        </button>
        <ThemeToggleButton />
      </div>
    </header>
  );
}

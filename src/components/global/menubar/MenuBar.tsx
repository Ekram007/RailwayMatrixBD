import { Maximize2, Minus, X } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useState } from "react";
import ThemeToggleButton from "@/ui/ThemeToggleButton";
import BrandMark from "@/ui/BrandMark";
import { isTauriRuntime } from "@/utils/http";

export default function MenuBar() {
  const [isFullScreen, setIsFullScreen] = useState<boolean | null>(null);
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
    <header className="menu-bar fixed z-50 top-0 left-0 w-full h-14 px-4 flex items-center justify-between bg-emerald-950/90 text-white backdrop-blur border-b border-white/5">
      <div className="flex items-center gap-3 min-w-0">
        {isTauri && (
          <div className="flex items-center gap-3">
            <X onClick={handleWindowClose} className="cursor-pointer w-4" />
            <Minus onClick={hideWindow} className="cursor-pointer w-4" />
            <Maximize2
              onClick={handleFullScreen}
              className="cursor-pointer w-4"
            />
          </div>
        )}
        <BrandMark
          compact
          draggable={isTauri}
          onMouseDown={isTauri ? startDraggingWindow : undefined}
        />
      </div>
      <ThemeToggleButton />
    </header>
  );
}

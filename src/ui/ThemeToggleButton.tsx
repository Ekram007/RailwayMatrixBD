import useThemeStore from "@/store/themeStore";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggleButton() {
  const dark = useThemeStore((state) => state.dark);
  const toggleDark = useThemeStore((state) => state.toggleDark);

  return (
    <button
      type="button"
      onMouseUp={toggleDark}
      className="grid h-8 w-8 place-items-center rounded-full text-current hover:bg-white/10"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun className="w-5" /> : <Moon className="w-5" />}
    </button>
  );
}

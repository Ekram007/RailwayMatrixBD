import BrandMark from "@/ui/BrandMark";
import ThemeToggleButton from "@/ui/ThemeToggleButton";

export default function MobileMenuBar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-emerald-950/95 text-white backdrop-blur border-b border-white/5">
      <BrandMark compact />
      <ThemeToggleButton />
    </header>
  );
}

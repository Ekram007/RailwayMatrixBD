import ThemeToggleButton from "@/ui/ThemeToggleButton";

export default function MobileMenuBar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-12 bg-zinc-900 text-white">
      <p className="text-sm font-medium">Railway Matrix BD</p>
      <ThemeToggleButton />
    </header>
  );
}

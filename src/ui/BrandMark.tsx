import { TrainFront } from "lucide-react";

type BrandMarkProps = {
  compact?: boolean;
  draggable?: boolean;
  onMouseDown?: () => void | Promise<void>;
};

export default function BrandMark({
  compact = false,
  draggable = false,
  onMouseDown,
}: BrandMarkProps) {
  return (
    <div
      className={`flex items-center gap-2.5 min-w-0 ${draggable ? "cursor-grab" : ""}`}
      onMouseDown={onMouseDown}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-500 text-emerald-950">
        <TrainFront size={18} />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="text-sm font-semibold truncate">Railway Matrix BD</p>
        {!compact && (
          <p className="text-[11px] text-emerald-200/80 truncate">
            Bangladesh Railway seat finder
          </p>
        )}
      </div>
    </div>
  );
}

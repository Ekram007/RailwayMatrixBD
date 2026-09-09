type StepHeaderProps = {
  step: string;
  title: string;
  hint?: string;
};

export default function StepHeader({ step, title, hint }: StepHeaderProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">
        {step}
      </span>
      <div>
        <h2 className="text-lg font-semibold leading-tight">{title}</h2>
        {hint && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}

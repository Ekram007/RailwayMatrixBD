import { useTrainStore } from "@/store/trainStore";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { isEmpty } from "lodash";
import { useEffect } from "react";

export default function TrainInformation() {
  const trainInformaton = useTrainStore((state) => state.trainInformaton);
  const calculateOffDays = useTrainStore((state) => state.calculateOffDays);
  const offDays = useTrainStore((state) => state.offDays);

  useEffect(() => {
    if (trainInformaton) {
      calculateOffDays();
    }
  }, [trainInformaton]);

  if (!trainInformaton) return null;

  return (
    <Card className="w-full shadow-sm border-none ring-1 ring-zinc-200 dark:ring-white/10">
      <CardHeader className="font-semibold">{trainInformaton.train_name}</CardHeader>

      {(!isEmpty(trainInformaton.days) || !isEmpty(offDays)) && (
        <CardBody className="grid gap-4">
          {!isEmpty(trainInformaton.days) && (
            <div className="grid gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                On days
              </p>
              <div className="flex flex-wrap gap-2">
                {trainInformaton.days.map((day, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 px-3 py-1 text-sm font-medium"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
          )}

          {isEmpty(offDays) ? (
            <p className="text-sm text-emerald-700 dark:text-emerald-300">
              No off day found
            </p>
          ) : (
            <div className="grid gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                Off day
              </p>
              <div className="flex flex-wrap gap-2">
                {offDays.map((day, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200 px-3 py-1 text-sm font-medium"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardBody>
      )}

      <CardFooter className="text-sm text-zinc-500 dark:text-zinc-400">
        Total duration: {trainInformaton.total_duration} hours
      </CardFooter>
    </Card>
  );
}

import { useTrainStore } from "@/store/trainStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import clsx from "clsx";

export default function UserTrainListComponent() {
  const userTrainList = useTrainStore((state) => state.userTrainList);
  const setUserTrainName = useTrainStore((state) => state.setUserTrainName);
  const userTrainName = useTrainStore((state) => state.userTrainName);
  const extractTrainModel = useTrainStore((state) => state.extractTrainModel);

  return (
    <Card className="shadow-sm border-none ring-1 ring-zinc-200 dark:ring-white/10">
      <CardHeader>
        <h2 className="font-semibold">Available trains</h2>
      </CardHeader>
      <CardBody>
        <ul className="grid gap-2">
          {userTrainList.map((train, index) => (
            <li
              key={index}
              onClick={() => {
                setUserTrainName(train);
                extractTrainModel(train);
              }}
              className={clsx(
                "cursor-pointer rounded-xl px-3 py-2.5 text-sm ring-1 ring-zinc-200 dark:ring-white/10 hover:bg-emerald-50 dark:hover:bg-emerald-950/40",
                {
                  "bg-emerald-600 text-white font-semibold ring-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-600":
                    userTrainName === train,
                }
              )}
            >
              {train}
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}

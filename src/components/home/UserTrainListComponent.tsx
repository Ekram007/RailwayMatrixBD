import { useTrainStore } from "@/store/trainStore";
import { Card, CardBody, CardHeader } from "@heroui/card";
import clsx from "clsx";

export default function UserTrainListComponent() {
  const userTrainList = useTrainStore((state) => state.userTrainList);
  const setUserTrainName = useTrainStore((state) => state.setUserTrainName);
  const userTrainName = useTrainStore((state) => state.userTrainName);
  const extractTrainModel = useTrainStore((state) => state.extractTrainModel);

  return (
    <Card>
      <CardHeader>
        <h2 className="font-semibold">Available trains</h2>
      </CardHeader>
      <CardBody>
        <ul className="grid gap-1">
          {userTrainList.map((train, index) => (
            <li
              key={index}
              onClick={() => {
                setUserTrainName(train);
                extractTrainModel(train);
              }}
              className={clsx(
                "cursor-pointer rounded-lg px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800",
                {
                  "bg-green-50 text-green-700 font-semibold dark:bg-green-950 dark:text-green-300":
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

import { useTrainStore } from "@/store/trainStore";
import { Button } from "@heroui/react";
import { isEmpty } from "lodash";
import RouteInformation from "./RouteInformation";
import { ChevronDown, ChevronUp } from "lucide-react";
import TrainInformation from "./TrainInformation";

export default function TrainDetails() {
  const userTrainRouteInformationList = useTrainStore(
    (state) => state.userTrainRouteInformationList
  );
  const showRouteInformation = useTrainStore(
    (state) => state.showRouteInformation
  );
  const setShowRouteInformation = useTrainStore(
    (state) => state.setShowRouteInformation
  );
  const trainInformaton = useTrainStore((state) => state.trainInformaton);

  if (!trainInformaton) return null;

  return (
    <section className="grid gap-3">
      <TrainInformation />
      <Button
        color={showRouteInformation ? "default" : "primary"}
        variant="flat"
        className="w-fit justify-self-center"
        onPress={() => setShowRouteInformation(!showRouteInformation)}
      >
        {showRouteInformation ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        {showRouteInformation ? "Hide stops" : "Show stops"}
      </Button>
      {showRouteInformation && !isEmpty(userTrainRouteInformationList) && (
        <RouteInformation />
      )}
    </section>
  );
}

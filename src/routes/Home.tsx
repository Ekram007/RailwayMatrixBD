import LoginComponent from "@/components/home/AuthorizationComponent";
import HowToUse from "@/components/home/HowToUse";
import MatrixBox from "@/components/home/MatrixBox";
import SegmentedRoute from "@/components/home/SegmentedRoute";
import TicketNotFound from "@/components/home/TicketNotFound";
import TicketNumber from "@/components/home/TicketNumber";
import TrainDetails from "@/components/home/TrainDetails";
import TrainForm from "@/components/home/TrainForm";
import { useMatrixStore } from "@/store/matrixStore";
import { useTrainStore } from "@/store/trainStore";
import { isEmpty } from "lodash";

export default function Home() {
  const showTicketFoundBox = useMatrixStore((state) => state.showTicketFoundBox);
  const showTicketNotFoundBox = useMatrixStore(
    (state) => state.showTicketNotFoundBox
  );
  const routeList = useTrainStore((state) => state.routeList);
  const trainInformation = useTrainStore((state) => state.trainInformaton);

  return (
    <main className="w-full px-4 py-8 grid gap-6">
      <div className="w-full max-w-xl mx-auto grid gap-6">
        <header>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Search trains, then check seats slowly between stations.
          </p>
        </header>

        <HowToUse />
        <LoginComponent />
        <TrainForm />
        {trainInformation && <TrainDetails />}
        {showTicketNotFoundBox && <TicketNotFound />}
        {showTicketFoundBox && <TicketNumber />}
        {!isEmpty(routeList) && showTicketFoundBox && <SegmentedRoute />}
      </div>
      <MatrixBox />
    </main>
  );
}

import LoginComponent from "@/components/home/AuthorizationComponent";
import SiteIntro from "@/components/home/SiteIntro";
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
    <main className="relative w-full px-4 py-8 md:py-10 grid gap-6">
      <div className="w-full max-w-2xl mx-auto grid gap-5">
        <SiteIntro />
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

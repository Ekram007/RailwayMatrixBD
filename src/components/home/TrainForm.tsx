import { addToast, Alert, Button, Card, CardBody, CardHeader } from "@heroui/react";
import OriginStationDropDown from "./OriginStationDropdown";
import DestinationStationDropDown from "./DestinationStationDropDown";
import DatePickerComponent from "./DatePickerComponent";
import { useTrainStore } from "@/store/trainStore";
import { isEmpty } from "lodash";
import UserTrainListComponent from "./UserTrainListComponent";
import UserTrainListEmptyAlert from "./UserTrainListEmptyAlert";
import LoaderComponent from "./LoaderComponent";
import { useJourneyStore } from "@/store/journeyStore";
import MannualTrainSelection from "./MannualTrainSelection";
import { useAuthorizationStore } from "@/store/AuthorizationStore";

export default function TrainForm() {
  const userTrainList = useTrainStore((state) => state.userTrainList);
  const token = useAuthorizationStore((state) => state.token);
  const ssdk = useAuthorizationStore((state) => state.ssdk);
  const uudid = useAuthorizationStore((state) => state.uudid);
  const isAuthorized = Boolean(token && ssdk && uudid);

  const hasTrainBeenSearchedOnce = useTrainStore(
    (state) => state.hasTrainBeenSearchedOnce
  );
  const isTrainFetchingLoading = useTrainStore(
    (state) => state.isTrainFetchingLoading
  );
  const journeyDate = useJourneyStore((state) => state.journeyDate);
  const originStation = useJourneyStore((state) => state.originStation);
  const destinationStation = useJourneyStore(
    (state) => state.destinationStation
  );
  const userTrainName = useTrainStore((state) => state.userTrainName);
  const fetchUserTrainInformation = useTrainStore(
    (state) => state.fetchUserTrainInformation
  );
  const validateAndFetchTrain = useTrainStore(
    (state) => state.validateAndFetchTrain
  );

  const hasSameStations =
    Boolean(originStation && destinationStation) &&
    originStation === destinationStation;

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader className="flex-col items-start gap-1">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Step 2
          </p>
          <h2 className="text-lg font-semibold">Find trains</h2>
        </CardHeader>
        <CardBody className="grid gap-3">
          <OriginStationDropDown />
          <DestinationStationDropDown />
          <DatePickerComponent />
          {hasSameStations && (
            <Alert color="warning">
              Origin and destination must be different.
            </Alert>
          )}
          <Button
            variant="shadow"
            color="primary"
            className="font-semibold h-12"
            isDisabled={!isAuthorized}
            onPress={() => {
              validateAndFetchTrain();
            }}
          >
            {isAuthorized ? "Find Trains" : "Add login details first"}
          </Button>
        </CardBody>
      </Card>

      {isTrainFetchingLoading && <LoaderComponent />}
      {!isEmpty(userTrainList) && <UserTrainListComponent />}
      {!isTrainFetchingLoading &&
        hasTrainBeenSearchedOnce &&
        isEmpty(userTrainList) && <UserTrainListEmptyAlert />}

      <Card>
        <CardHeader className="flex-col items-start gap-1">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Step 3
          </p>
          <h2 className="text-lg font-semibold">Check seats</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Pick a train, then search one route at a time.
          </p>
        </CardHeader>
        <CardBody className="grid gap-3">
          <MannualTrainSelection />
          {userTrainName && (
            <p className="text-sm text-green-600 dark:text-green-400">
              Selected: {userTrainName}
            </p>
          )}
          <Button
            color="danger"
            className="font-semibold h-12"
            isDisabled={!isAuthorized}
            onPress={() => {
              if (userTrainName && journeyDate) {
                fetchUserTrainInformation();
                return;
              }
              addToast({
                title: "Train or date missing",
                description: "Select a train and keep the journey date set.",
                color: "danger",
                timeout: 3000,
              });
            }}
          >
            {isAuthorized ? "Find Tickets" : "Add login details first"}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}

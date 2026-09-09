import { Alert } from "@heroui/alert";

export default function UserTrainListEmptyAlert() {
  return (
    <Alert color="warning" variant="bordered">
      No train found on this route. You can still pick a train manually below.
    </Alert>
  );
}

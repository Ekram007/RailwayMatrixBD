import { useMatrixStore } from "@/store/matrixStore";
import { Alert } from "@heroui/alert";

export default function TicketNumber() {
  const numberOfTicketFound = useMatrixStore(
    (state) => state.numberOfTicketFound
  );

  return (
    <Alert color="success" variant="bordered">
      Seats found on {numberOfTicketFound} route
      {numberOfTicketFound === 1 ? "" : "s"}.
    </Alert>
  );
}

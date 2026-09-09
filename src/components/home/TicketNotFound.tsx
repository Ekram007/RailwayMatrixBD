import { Alert } from "@heroui/alert";

export default function TicketNotFound() {
  return (
    <Alert color="danger" variant="bordered">
      No seats found on this search.
    </Alert>
  );
}

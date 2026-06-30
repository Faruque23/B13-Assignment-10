import { DashboardPageTemplate } from "../../../components/dashboard/DashboardContentShell";

export default function MyBookedTicketsPage() {
  return (
    <DashboardPageTemplate
      title="My Booked Tickets"
      description="This section will show booking cards with status, countdown, quantity, and total cost."
    />
  );
}

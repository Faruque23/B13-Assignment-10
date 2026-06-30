import { DashboardPageTemplate } from "../../../components/dashboard/DashboardContentShell";

export default function TransactionHistoryPage() {
  return (
    <DashboardPageTemplate
      title="Transaction History"
      description="Stripe transaction IDs, amount, ticket title, and payment dates will be listed here."
    />
  );
}

import { transactionHistory } from "../../../data/dashboardUserData";

export default function TransactionHistoryPage() {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Transaction History</h1>
      <p className="mt-2 text-sm text-slate-600">
        Stripe payments linked to your accepted and completed bookings.
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-soft text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Transaction ID</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Ticket Title</th>
              <th className="px-4 py-3 font-semibold">Payment Date</th>
            </tr>
          </thead>
          <tbody>
            {transactionHistory.map((item) => (
              <tr key={item.id} className="border-t border-slate-200">
                <td className="px-4 py-3 font-mono text-xs text-slate-700">{item.id}</td>
                <td className="px-4 py-3 font-semibold text-brand-strong">BDT {item.amount}</td>
                <td className="px-4 py-3 text-slate-700">{item.ticketTitle}</td>
                <td className="px-4 py-3 text-slate-700">
                  {new Date(item.date).toLocaleString("en-BD")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

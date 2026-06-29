import { getOrders } from "@/lib/data";

export default async function AccountOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="glass-card gold-border overflow-hidden">
      <div className="border-b border-white/5 px-6 py-4">
        <h2 className="font-display text-xl font-semibold text-white">My Orders</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-black/30">
              <th className="px-6 py-3 text-left text-silver-muted">Product</th>
              <th className="px-6 py-3 text-left text-silver-muted">Qty</th>
              <th className="px-6 py-3 text-left text-silver-muted">Status</th>
              <th className="px-6 py-3 text-left text-silver-muted">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-silver-muted">No orders yet. Order via WhatsApp from any product page.</td></tr>
            ) : orders.map((o) => (
              <tr key={o.id} className="border-b border-white/5">
                <td className="px-6 py-4 text-white">{o.product_name}</td>
                <td className="px-6 py-4">{o.quantity}</td>
                <td className="px-6 py-4"><span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs capitalize text-gold">{o.status}</span></td>
                <td className="px-6 py-4 text-silver-muted">{new Date(o.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

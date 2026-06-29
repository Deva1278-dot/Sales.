import { getOrders } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const statusVariant: Record<string, "default" | "offer" | "trending" | "lowStock"> = {
  pending: "trending",
  confirmed: "default",
  dispatched: "offer",
  cancelled: "lowStock",
};

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Orders</h1>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/5 bg-black/50">
              <th className="px-4 py-3 text-left text-silver-muted">Product</th>
              <th className="px-4 py-3 text-left text-silver-muted">Qty</th>
              <th className="px-4 py-3 text-left text-silver-muted">Colour</th>
              <th className="px-4 py-3 text-left text-silver-muted">Customer</th>
              <th className="px-4 py-3 text-left text-silver-muted">Status</th>
              <th className="px-4 py-3 text-left text-silver-muted">Date</th>
            </tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-white/5">
                  <td className="px-4 py-3 text-white">{o.product_name}</td>
                  <td className="px-4 py-3">{o.quantity}</td>
                  <td className="px-4 py-3">{o.color}</td>
                  <td className="px-4 py-3">
                    <p className="text-white">{o.customer_name}</p>
                    <p className="text-xs text-silver-muted">{o.customer_phone}</p>
                  </td>
                  <td className="px-4 py-3"><Badge variant={statusVariant[o.status]}>{o.status}</Badge></td>
                  <td className="px-4 py-3 text-silver-muted">{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

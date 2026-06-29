import { getCustomers } from "@/lib/data";

export default async function AdminCustomersPage() {
  const customers = await getCustomers();

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Customers</h1>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/5 bg-black/50">
              <th className="px-4 py-3 text-left text-silver-muted">Name</th>
              <th className="px-4 py-3 text-left text-silver-muted">Shop</th>
              <th className="px-4 py-3 text-left text-silver-muted">Phone</th>
              <th className="px-4 py-3 text-left text-silver-muted">City</th>
              <th className="px-4 py-3 text-left text-silver-muted">Joined</th>
            </tr></thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-white/5">
                  <td className="px-4 py-3 text-white">{c.name}</td>
                  <td className="px-4 py-3">{c.shop_name}</td>
                  <td className="px-4 py-3">{c.phone}</td>
                  <td className="px-4 py-3">{c.city}</td>
                  <td className="px-4 py-3 text-silver-muted">{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

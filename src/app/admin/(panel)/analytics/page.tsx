import { getDashboardAnalytics, getAllProductsAdmin, getOrders } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Package, ShoppingCart, Users, Layers, FolderOpen } from "lucide-react";

export default async function AdminAnalyticsPage() {
  const [analytics, products, orders] = await Promise.all([
    getDashboardAnalytics(),
    getAllProductsAdmin(),
    getOrders(),
  ]);

  const categoryBreakdown = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const statusBreakdown = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Analytics</h1>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { label: "Total Revenue", value: formatPrice(analytics.totalRevenue), icon: BarChart3 },
          { label: "Total Orders", value: analytics.totalOrders, icon: ShoppingCart },
          { label: "Total Customers", value: analytics.totalCustomers, icon: Users },
          { label: "Visible Products", value: `${analytics.visibleProducts}/${analytics.totalProducts}`, icon: Package },
          { label: "Collections", value: analytics.totalCollections, icon: Layers },
          { label: "Categories", value: analytics.totalCategories, icon: FolderOpen },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="flex items-center gap-4 p-6">
              <item.icon className="h-8 w-8 text-gold" />
              <div>
                <p className="text-xl font-bold text-white">{item.value}</p>
                <p className="text-sm text-silver-muted">{item.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="border-b border-white/5 px-6 py-4"><h2 className="font-semibold text-white">Products by Category</h2></div>
          <div className="p-6 space-y-3">
            {Object.entries(categoryBreakdown).map(([cat, count]) => (
              <div key={cat} className="flex items-center gap-3">
                <span className="w-28 text-sm capitalize text-silver-muted">{cat.replace("-", " ")}</span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${(count / products.length) * 100}%` }} />
                </div>
                <span className="text-sm text-white w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="border-b border-white/5 px-6 py-4"><h2 className="font-semibold text-white">Order Status</h2></div>
          <div className="p-6 space-y-3">
            {Object.entries(statusBreakdown).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <span className="text-sm capitalize text-silver-muted">{status}</span>
                <span className="rounded-full bg-gold/20 px-3 py-1 text-sm text-gold">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="border-b border-white/5 px-6 py-4"><h2 className="font-semibold text-white">Inventory Health</h2></div>
          <div className="grid gap-4 p-6 sm:grid-cols-3">
            <div className="text-center"><p className="text-3xl font-bold text-emerald-400">{products.filter((p) => p.stock > 10).length}</p><p className="text-sm text-silver-muted">Well Stocked</p></div>
            <div className="text-center"><p className="text-3xl font-bold text-amber-400">{analytics.lowStock}</p><p className="text-sm text-silver-muted">Low Stock</p></div>
            <div className="text-center"><p className="text-3xl font-bold text-red-400">{analytics.outOfStock}</p><p className="text-sm text-silver-muted">Out of Stock</p></div>
          </div>
        </Card>
      </div>
    </div>
  );
}

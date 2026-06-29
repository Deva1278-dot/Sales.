import { CategoriesManager } from "@/components/admin/CategoriesManager";

export default function AdminCategoriesPage() {
  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-bold text-white">Categories</h1>
      <p className="mb-8 text-sm text-silver-muted">Manage category visibility, order, and details</p>
      <CategoriesManager />
    </div>
  );
}

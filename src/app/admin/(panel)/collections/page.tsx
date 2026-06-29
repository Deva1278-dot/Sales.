import { CollectionsManager } from "@/components/admin/CollectionsManager";

export default function AdminCollectionsPage() {
  return (
    <div>
      <h1 className="mb-8 font-display text-2xl font-bold text-white">Collections</h1>
      <CollectionsManager />
    </div>
  );
}

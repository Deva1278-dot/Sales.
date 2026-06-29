import { SettingsForm } from "@/components/admin/SettingsForm";

export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="mb-2 font-display text-2xl font-bold text-white">Website Settings</h1>
      <p className="mb-8 text-sm text-silver-muted">Edit your website content without coding</p>
      <SettingsForm />
    </div>
  );
}

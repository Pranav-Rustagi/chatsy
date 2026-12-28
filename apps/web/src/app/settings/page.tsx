import { Settings } from "lucide-react";
import { EmptyState } from "@/components/state-view";

export default function SettingsPage() {
  return (
    <>
      <header className="flex h-14 shrink-0 items-center border-b border-border px-4 md:hidden">
        <h1 className="text-lg font-semibold">Settings</h1>
      </header>
      <EmptyState
        icon={Settings}
        title="Nothing to configure yet"
        description="Settings will appear here soon."
      />
    </>
  );
}

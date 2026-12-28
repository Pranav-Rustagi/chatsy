import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { EmptyState, ShellFallback } from "@/components/state-view";
import { Inbox } from "lucide-react";

export default function RequestsLayout({ children }: LayoutProps<"/requests">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AppShell
        rail={<NavItems />}
        mobileNav={<NavItems bottom />}
        sidebarLabel="Requests"
        sidebar={
          <>
            <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
              <h1 className="text-lg font-semibold">Requests</h1>
            </header>
            <EmptyState
              icon={Inbox}
              title="No message requests"
              description="Messages from people you have not chatted with appear here."
            />
          </>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}

import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { EmptyState, ShellFallback } from "@/components/state-view";
import { MessageCircle } from "lucide-react";

export default function ChatsLayout({ children }: LayoutProps<"/chats">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AppShell
        rail={<NavItems />}
        mobileNav={<NavItems bottom />}
        sidebarLabel="Conversations"
        paneLabel="Chat"
        sidebar={
          <>
            <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
              <h1 className="text-lg font-semibold">Chats</h1>
            </header>
            <EmptyState
              icon={MessageCircle}
              title="No conversations yet"
              description="Start a new chat to see it here."
            />
          </>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}

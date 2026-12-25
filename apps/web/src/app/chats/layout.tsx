import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";

export default function ChatsLayout({ children }: LayoutProps<"/chats">) {
  return (
    <Suspense>
      <AppShell
        rail={<NavItems />}
        mobileNav={<NavItems bottom />}
        sidebarLabel="Conversations"
        paneLabel="Chat"
        sidebar={
          <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
            <h1 className="text-lg font-semibold">Chats</h1>
          </header>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}

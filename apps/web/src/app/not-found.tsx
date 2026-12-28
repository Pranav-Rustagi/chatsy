import { SearchX } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/state-view";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1">
      <EmptyState
        icon={SearchX}
        title="Page not found"
        description="This page does not exist or has moved."
      >
        <Button asChild>
          <Link href="/chats">Back to chats</Link>
        </Button>
      </EmptyState>
    </main>
  );
}

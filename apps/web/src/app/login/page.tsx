import { LogIn } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/state-view";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <main className="flex flex-1">
      <EmptyState
        icon={LogIn}
        title="Sign in"
        description="Sign-in is coming soon."
      >
        <Button asChild variant="outline">
          <Link href="/chats">Continue to chats</Link>
        </Button>
      </EmptyState>
    </main>
  );
}

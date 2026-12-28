import { MessageCircle } from "lucide-react";
import { EmptyState } from "@/components/state-view";

export default function ChatsPage() {
  return (
    <EmptyState
      icon={MessageCircle}
      title="Select a chat"
      description="Choose a conversation to start messaging."
    />
  );
}

import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import {
  EmptyState,
  ErrorState,
  ListSkeleton,
  PaneSkeleton,
  ShellFallback,
} from "@/components/state-view";

it("renders an empty state with title and description", () => {
  render(<EmptyState title="Nothing here" description="Add something." />);
  expect(
    screen.getByRole("heading", { name: "Nothing here" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Add something.")).toBeInTheDocument();
});

it("announces errors and retries on click", () => {
  const onRetry = vi.fn();
  render(<ErrorState title="Broken" onRetry={onRetry} />);
  expect(screen.getByRole("alert")).toHaveTextContent("Broken");
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(onRetry).toHaveBeenCalledOnce();
});

it.each([
  ["list", <ListSkeleton key="l" label="Loading chats" />, "Loading chats"],
  ["pane", <PaneSkeleton key="p" label="Loading chat" />, "Loading chat"],
  ["shell", <ShellFallback key="s" />, "Loading Chatsy"],
])("exposes the %s loading state as a polite status", (_, ui, name) => {
  render(ui);
  const status = screen.getByRole("status");
  expect(status).toHaveAttribute("aria-live", "polite");
  expect(status).toHaveTextContent(name);
  expect(screen.getAllByRole("status")).toHaveLength(1);
});

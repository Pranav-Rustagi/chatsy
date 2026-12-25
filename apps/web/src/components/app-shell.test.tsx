import { render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { AppShell } from "@/components/app-shell";
import { PaneHeader } from "@/components/pane-header";

const segment = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useSelectedLayoutSegment: segment }));

function renderShell() {
  render(
    <AppShell rail={<span>rail</span>} sidebar={<span>sidebar</span>}>
      <span>pane</span>
    </AppShell>,
  );
}

beforeEach(() => segment.mockReset());

it("renders rail, sidebar and pane slots", () => {
  segment.mockReturnValue(null);
  renderShell();
  expect(screen.getByRole("navigation")).toHaveTextContent("rail");
  expect(screen.getByRole("complementary")).toHaveTextContent("sidebar");
  expect(screen.getByRole("main")).toHaveTextContent("pane");
});

it("shows the list on mobile when no chat is selected", () => {
  segment.mockReturnValue(null);
  renderShell();
  expect(screen.getByRole("complementary")).toHaveClass("flex");
  expect(screen.getByRole("main")).toHaveClass("hidden");
});

it("shows the pane on mobile when a chat is selected", () => {
  segment.mockReturnValue("abc");
  renderShell();
  expect(screen.getByRole("complementary")).toHaveClass("hidden");
  expect(screen.getByRole("main")).toHaveClass("flex");
});

it("links the mobile back control to the chat list", () => {
  render(<PaneHeader />);
  expect(screen.getByRole("link", { name: "Back to chats" })).toHaveAttribute(
    "href",
    "/chats",
  );
});

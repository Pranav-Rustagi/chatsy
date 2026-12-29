import { screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { AppShell } from "@/components/app-shell";
import { PaneHeader } from "@/components/pane-header";
import { PaneSkeleton } from "@/components/state-view";
import { renderWithIntl } from "@/test/intl";

const segment = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useSelectedLayoutSegment: segment }));

function renderShell() {
  renderWithIntl(
    <AppShell
      rail={<span>rail</span>}
      sidebar={<span>sidebar</span>}
      sidebarLabel="Conversations"
      paneLabel="Chat"
    >
      <span>pane</span>
    </AppShell>,
  );
}

beforeEach(() => segment.mockReset());

it("renders rail, sidebar and pane slots", () => {
  segment.mockReturnValue(null);
  renderShell();
  expect(screen.getByRole("navigation")).toHaveTextContent("rail");
  expect(screen.getAllByRole("main")).toHaveLength(1);
  expect(
    screen.getByRole("region", { name: "Conversations" }),
  ).toHaveTextContent("sidebar");
  expect(screen.getByRole("region", { name: "Chat" })).toHaveTextContent(
    "pane",
  );
});

it("leaves the pane unnamed when no pane label is given", () => {
  segment.mockReturnValue(null);
  renderWithIntl(
    <AppShell
      rail={<span>rail</span>}
      sidebar={<span>sidebar</span>}
      sidebarLabel="Settings"
    >
      <span>pane</span>
    </AppShell>,
  );
  expect(screen.getByRole("region", { name: "Settings" })).toBeInTheDocument();
  expect(screen.getAllByRole("region")).toHaveLength(1);
  expect(screen.queryByRole("region", { name: "Conversations" })).toBeNull();
});

it("shows the list on mobile when no chat is selected", () => {
  segment.mockReturnValue(null);
  renderShell();
  expect(screen.getByRole("region", { name: "Conversations" })).toHaveClass(
    "flex",
  );
  expect(screen.getByRole("region", { name: "Chat" })).toHaveClass("hidden");
});

it("shows the pane on mobile when a chat is selected", () => {
  segment.mockReturnValue("abc");
  renderShell();
  expect(screen.getByRole("region", { name: "Conversations" })).toHaveClass(
    "hidden",
  );
  expect(screen.getByRole("region", { name: "Chat" })).toHaveClass("flex");
});

it("links the mobile back control to the chat list", () => {
  renderWithIntl(<PaneHeader />);
  expect(screen.getByRole("link", { name: "Back to chats" })).toHaveAttribute(
    "href",
    "/chats",
  );
});

it("keeps loading and error panes visible on mobile index routes", () => {
  segment.mockReturnValue(null);
  renderWithIntl(
    <AppShell
      rail={<span>rail</span>}
      sidebar={<span>sidebar</span>}
      sidebarLabel="Conversations"
      paneLabel="Chat"
    >
      <PaneSkeleton label="Loading chat" />
    </AppShell>,
  );
  expect(screen.getByRole("region", { name: "Chat" })).toHaveClass(
    "has-[[data-pane-state]]:flex",
  );
  expect(screen.getByRole("region", { name: "Conversations" })).toHaveClass(
    "group-has-[[data-pane-state]]/shell:max-md:hidden",
  );
  expect(screen.getByRole("status")).toHaveAttribute("data-pane-state");
});

it("shows the app logo linking to chats in the rail", () => {
  segment.mockReturnValue(null);
  renderShell();
  expect(screen.getByRole("link", { name: "Chatsy" })).toHaveAttribute(
    "href",
    "/chats",
  );
});

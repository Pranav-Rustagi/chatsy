import { screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { NavItems } from "@/components/nav-items";
import { TooltipProvider } from "@/components/ui/tooltip";
import { renderWithIntl } from "@/test/intl";

const pathname = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ usePathname: pathname }));

function renderNav(bottom = false) {
  renderWithIntl(
    <TooltipProvider>
      <NavItems bottom={bottom} />
    </TooltipProvider>,
  );
}

beforeEach(() => pathname.mockReturnValue("/chats"));

it("lists Chats, Viora and Settings in order", () => {
  renderNav();
  const names = within(screen.getByRole("list"))
    .getAllByRole("listitem")
    .map((li) => li.firstElementChild?.getAttribute("aria-label"));
  expect(names).toEqual(["Chats", "Viora, coming soon", "Settings"]);
});

it("links Chats and Settings and hides Calls", () => {
  renderNav();
  expect(screen.getByRole("link", { name: "Chats" })).toHaveAttribute(
    "href",
    "/chats",
  );
  expect(screen.getByRole("link", { name: "Settings" })).toHaveAttribute(
    "href",
    "/settings",
  );
  expect(screen.queryByLabelText(/calls/i)).toBeNull();
});

it("shows Viora disabled without a link target", () => {
  renderNav();
  const viora = screen.getByLabelText("Viora, coming soon");
  expect(viora).toHaveAttribute("aria-disabled", "true");
  expect(viora).not.toHaveAttribute("href");
  expect(viora).not.toHaveAttribute("tabindex");
});

it("marks the current route active", () => {
  pathname.mockReturnValue("/settings");
  renderNav();
  expect(screen.getByRole("link", { name: "Settings" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(screen.getByRole("link", { name: "Chats" })).not.toHaveAttribute(
    "aria-current",
  );
});

it("keeps Chats active inside a conversation", () => {
  pathname.mockReturnValue("/chats/abc");
  renderNav();
  expect(screen.getByRole("link", { name: "Chats" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

it("shows the soon caption in the mobile bottom bar", () => {
  renderNav(true);
  expect(screen.getByRole("link", { name: "Chats" })).toHaveTextContent(
    "Chats",
  );
  expect(screen.getByRole("link", { name: "Settings" })).toHaveTextContent(
    "Settings",
  );
  const viora = screen.getByLabelText("Viora, coming soon");
  expect(viora).toHaveTextContent("Viora · Soon");
  expect(viora).toHaveAttribute("aria-disabled", "true");
});

it("shows plain captions in the desktop rail", () => {
  renderNav();
  expect(screen.getByRole("link", { name: "Chats" })).toHaveTextContent(
    "Chats",
  );
  expect(screen.getByLabelText("Viora, coming soon")).toHaveTextContent(
    /^Viora$/,
  );
});

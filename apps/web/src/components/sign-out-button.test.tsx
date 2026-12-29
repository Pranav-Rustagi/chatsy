import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SignOutButton } from "@/components/sign-out-button";
import { renderWithIntl } from "@/test/intl";

const signOut = vi.hoisted(() => vi.fn());
vi.mock("@/app/settings/actions", () => ({ signOut }));

describe("SignOutButton", () => {
  it("renders a 44px control and signs out on submit", async () => {
    renderWithIntl(<SignOutButton />);
    const button = screen.getByRole("button", { name: "Sign out" });
    expect(button).toHaveClass("h-11", "rounded-control");
    fireEvent.click(button);
    await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
  });
});

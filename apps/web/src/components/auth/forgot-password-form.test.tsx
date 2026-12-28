import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { renderWithIntl } from "@/test/intl";

const auth = vi.hoisted(() => ({ resetPasswordForEmail: vi.fn() }));
const push = vi.hoisted(() => vi.fn());

vi.mock("@/lib/supabase/client", () => ({ createClient: () => ({ auth }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function submit(email: string) {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: email },
  });
  fireEvent.click(screen.getByRole("button", { name: "Send code" }));
}

beforeEach(() => vi.clearAllMocks());

describe("forgot password", () => {
  it("validates the email", async () => {
    renderWithIntl(<ForgotPasswordForm />);
    submit("nope");
    expect(
      await screen.findByText("Enter a valid email address."),
    ).toBeVisible();
    expect(auth.resetPasswordForEmail).not.toHaveBeenCalled();
  });

  it("posts the form and keeps credentials out of the URL", () => {
    const { container } = renderWithIntl(<ForgotPasswordForm />);
    expect(container.querySelector("form")).toHaveAttribute("method", "post");
  });

  it.each([
    ["an existing account", { error: null }],
    ["an unknown account", { error: { code: "user_not_found", status: 400 } }],
    [
      "any other failure",
      { error: { code: "unexpected_failure", status: 500 } },
    ],
  ])("always continues the same way for %s", async (_, response) => {
    auth.resetPasswordForEmail.mockResolvedValue(response);
    renderWithIntl(<ForgotPasswordForm />);
    submit("a@b.co");
    await waitFor(() =>
      expect(push).toHaveBeenCalledWith("/reset-password?email=a%40b.co"),
    );
  });

  it("shows a rate-limit message", async () => {
    auth.resetPasswordForEmail.mockResolvedValue({
      error: { code: "over_email_send_rate_limit", status: 429 },
    });
    renderWithIntl(<ForgotPasswordForm />);
    submit("a@b.co");
    expect(
      await screen.findByText(
        "Too many attempts. Wait a moment and try again.",
      ),
    ).toBeVisible();
    expect(push).not.toHaveBeenCalled();
  });
});

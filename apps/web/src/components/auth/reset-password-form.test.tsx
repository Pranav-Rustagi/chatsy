import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { renderWithIntl } from "@/test/intl";

const auth = vi.hoisted(() => ({
  verifyOtp: vi.fn(),
  updateUser: vi.fn(),
  getUser: vi.fn(),
  signOut: vi.fn(),
  resetPasswordForEmail: vi.fn(),
}));

vi.mock("@/lib/supabase/client", () => ({ createClient: () => ({ auth }) }));

function type(label: RegExp | string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function fill(code = "123456", password = "abcdefg1", confirm = password) {
  type("Reset code", code);
  type(/^New password$/, password);
  type("Confirm password", confirm);
  fireEvent.click(screen.getByRole("button", { name: "Reset password" }));
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.useRealTimers();
  auth.getUser.mockResolvedValue({ data: { user: { email: "a@b.co" } } });
});

describe("reset password", () => {
  it("prefills the email and uses the right autofill tokens", () => {
    const { container } = renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    expect(screen.getByLabelText("Email")).toHaveValue("a@b.co");
    expect(screen.getByLabelText("Reset code")).toHaveAttribute(
      "autocomplete",
      "one-time-code",
    );
    expect(screen.getByLabelText(/^New password$/)).toHaveAttribute(
      "autocomplete",
      "new-password",
    );
    expect(container.querySelector("form")).toHaveAttribute("method", "post");
  });

  it("validates code and password rules without calling Supabase", async () => {
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill("12", "abcdefgh", "other");
    expect(await screen.findByText("Enter the 6-digit code.")).toBeVisible();
    expect(screen.getByText("Include at least one number.")).toBeVisible();
    expect(screen.getByText("Passwords do not match.")).toBeVisible();
    expect(auth.verifyOtp).not.toHaveBeenCalled();
  });

  it("shows a neutral error for a bad code", async () => {
    auth.verifyOtp.mockResolvedValue({
      error: { code: "otp_expired", status: 403 },
    });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill();
    expect(
      await screen.findByText(/That code is invalid or has expired/),
    ).toBeVisible();
    expect(auth.updateUser).not.toHaveBeenCalled();
  });

  it("shows a rate-limit message", async () => {
    auth.verifyOtp.mockResolvedValue({ error: { status: 429 } });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill();
    expect(
      await screen.findByText(
        "Too many attempts. Wait a moment and try again.",
      ),
    ).toBeVisible();
  });

  it("updates the password, signs out and offers sign-in", async () => {
    auth.verifyOtp.mockResolvedValue({ error: null });
    auth.updateUser.mockResolvedValue({ error: null });
    auth.signOut.mockResolvedValue({ error: null });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill();
    expect(await screen.findByText("Password updated")).toBeVisible();
    expect(auth.verifyOtp).toHaveBeenCalledWith({
      email: "a@b.co",
      token: "123456",
      type: "recovery",
    });
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "abcdefg1" });
    expect(auth.signOut).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Go to sign in" })).toHaveAttribute(
      "href",
      "/login",
    );
  });

  it("does not verify the used code again when the update is retried", async () => {
    auth.verifyOtp.mockResolvedValue({ error: null });
    auth.updateUser
      .mockResolvedValueOnce({ error: { message: "weak" } })
      .mockResolvedValueOnce({ error: null });
    auth.signOut.mockResolvedValue({ error: null });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill();
    await waitFor(() => expect(auth.updateUser).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Reset password" }),
      ).toBeEnabled(),
    );
    fireEvent.click(screen.getByRole("button", { name: "Reset password" }));
    expect(await screen.findByText("Password updated")).toBeVisible();
    expect(auth.verifyOtp).toHaveBeenCalledTimes(1);
    expect(auth.updateUser).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["email", "Email", "c@d.co"],
    ["code", "Reset code", "654321"],
  ])(
    "verifies again when the %s changes after a failed update",
    async (_n, label, value) => {
      auth.verifyOtp.mockResolvedValue({ error: null });
      auth.updateUser.mockResolvedValueOnce({ error: { message: "weak" } });
      renderWithIntl(<ResetPasswordForm email="a@b.co" />);
      fill();
      await waitFor(() => expect(auth.updateUser).toHaveBeenCalledTimes(1));
      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: "Reset password" }),
        ).toBeEnabled(),
      );
      type(label, value);
      if (label === "Email")
        auth.getUser.mockResolvedValue({ data: { user: { email: value } } });
      auth.updateUser.mockResolvedValue({ error: null });
      auth.signOut.mockResolvedValue({ error: null });
      fireEvent.click(screen.getByRole("button", { name: "Reset password" }));
      expect(await screen.findByText("Password updated")).toBeVisible();
      expect(auth.verifyOtp).toHaveBeenCalledTimes(2);
    },
  );

  it("does not update a different signed-in account", async () => {
    auth.verifyOtp.mockResolvedValue({ error: null });
    auth.getUser.mockResolvedValue({ data: { user: { email: "x@y.co" } } });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    fill();
    expect(
      await screen.findByText(/That code is invalid or has expired/),
    ).toBeVisible();
    expect(auth.updateUser).not.toHaveBeenCalled();
  });

  it("enables resend only after the cooldown and restarts it", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderWithIntl(<ResetPasswordForm email="a@b.co" />);
    expect(
      screen.getByRole("button", { name: "Resend code in 60s" }),
    ).toBeDisabled();
    for (let i = 0; i < 60; i++)
      await act(() => vi.advanceTimersByTimeAsync(1000));
    auth.resetPasswordForEmail.mockResolvedValue({ error: null });
    await act(async () =>
      fireEvent.click(screen.getByRole("button", { name: "Resend code" })),
    );
    await waitFor(() =>
      expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("a@b.co"),
    );
    expect(
      screen.getByText("If an account exists, we sent a new code."),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Resend code in 60s" }),
    ).toBeDisabled();
  });
});

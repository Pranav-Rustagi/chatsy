import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SignUpFlow } from "@/components/auth/sign-up-flow";
import { renderWithIntl } from "@/test/intl";

const auth = vi.hoisted(() => ({
  signUp: vi.fn(),
  verifyOtp: vi.fn(),
  resend: vi.fn(),
}));
const push = vi.hoisted(() => vi.fn());

vi.mock("@/lib/supabase/client", () => ({ createClient: () => ({ auth }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function type(label: RegExp | string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

async function reachOtp() {
  auth.signUp.mockResolvedValue({
    data: { user: { identities: [{}] } },
    error: null,
  });
  renderWithIntl(<SignUpFlow />);
  type("Email", "a@b.co");
  type(/^Password$/, "abcdefg1");
  type("Confirm password", "abcdefg1");
  fireEvent.click(screen.getByRole("button", { name: "Create account" }));
  await screen.findByLabelText("Verification code");
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.useRealTimers();
});

describe("sign up", () => {
  it("shows inline validation errors and does not call Supabase", async () => {
    renderWithIntl(<SignUpFlow />);
    type("Email", "nope");
    type(/^Password$/, "short");
    type("Confirm password", "other");
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(
      await screen.findByText("Enter a valid email address."),
    ).toBeVisible();
    expect(screen.getByText("Use at least 8 characters.")).toBeVisible();
    expect(screen.getByText("Passwords do not match.")).toBeVisible();
    expect(auth.signUp).not.toHaveBeenCalled();
  });

  it("never submits credentials in the URL without JavaScript", () => {
    const { container } = renderWithIntl(<SignUpFlow />);
    expect(container.querySelector("form")).toHaveAttribute("method", "post");
  });

  it("toggles password visibility", () => {
    renderWithIntl(<SignUpFlow />);
    const input = screen.getAllByLabelText(/^Password$/)[0];
    expect(input).toHaveAttribute("type", "password");
    fireEvent.click(
      screen.getAllByRole("button", { name: "Show password" })[0],
    );
    expect(input).toHaveAttribute("type", "text");
  });

  it("moves to the OTP step after a successful sign up", async () => {
    await reachOtp();
    expect(auth.signUp).toHaveBeenCalledWith({
      email: "a@b.co",
      password: "abcdefg1",
    });
    expect(screen.getByLabelText("Verification code")).toHaveAttribute(
      "autocomplete",
      "one-time-code",
    );
  });

  it.each([
    [
      "an obfuscated duplicate response",
      { data: { user: { identities: [] } }, error: null },
    ],
    [
      "a user_already_exists error",
      { data: { user: null }, error: { code: "user_already_exists" } },
    ],
  ])("shows the same next step for %s", async (_, response) => {
    auth.signUp.mockResolvedValue(response);
    renderWithIntl(<SignUpFlow />);
    type("Email", "a@b.co");
    type(/^Password$/, "abcdefg1");
    type("Confirm password", "abcdefg1");
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByLabelText("Verification code")).toBeVisible();
  });
});

describe("otp verification", () => {
  it("keeps only digits from pasted text", async () => {
    await reachOtp();
    type("Verification code", "12 34-56789");
    expect(screen.getByLabelText("Verification code")).toHaveValue("123456");
  });

  it("rejects an incomplete code inline", async () => {
    await reachOtp();
    type("Verification code", "123");
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(await screen.findByText("Enter the 6-digit code.")).toBeVisible();
    expect(auth.verifyOtp).not.toHaveBeenCalled();
  });

  it("shows a neutral error for an invalid or expired code", async () => {
    await reachOtp();
    auth.verifyOtp.mockResolvedValue({
      error: { code: "otp_expired", status: 403 },
    });
    type("Verification code", "123456");
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(
      await screen.findByText(
        "That code is invalid or has expired. Request a new one if needed.",
      ),
    ).toBeVisible();
    expect(push).not.toHaveBeenCalled();
  });

  it.each([
    [{}, "/onboarding"],
    [{ onboarded: true }, "/chats"],
  ])("redirects after a correct code (%j)", async (metadata, route) => {
    await reachOtp();
    auth.verifyOtp.mockResolvedValue({
      data: { user: { user_metadata: metadata } },
      error: null,
    });
    type("Verification code", "123456");
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    await waitFor(() => expect(push).toHaveBeenCalledWith(route));
    expect(auth.verifyOtp).toHaveBeenCalledWith({
      email: "a@b.co",
      token: "123456",
      type: "signup",
    });
  });

  it("enables resend only after the cooldown and restarts it", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    await reachOtp();
    expect(
      screen.getByRole("button", { name: "Resend code in 60s" }),
    ).toBeDisabled();
    for (let i = 0; i < 60; i++)
      await act(() => vi.advanceTimersByTimeAsync(1000));
    const resend = screen.getByRole("button", { name: "Resend code" });
    expect(resend).toBeEnabled();
    auth.resend.mockResolvedValue({ error: null });
    await act(async () => fireEvent.click(resend));
    expect(auth.resend).toHaveBeenCalledWith({
      type: "signup",
      email: "a@b.co",
    });
    expect(screen.getByText("A new code was sent.")).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Resend code in 60s" }),
    ).toBeDisabled();
  });
});

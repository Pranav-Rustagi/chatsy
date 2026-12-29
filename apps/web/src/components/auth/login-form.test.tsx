import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginForm } from "@/components/auth/login-form";
import { renderWithIntl } from "@/test/intl";

const auth = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signInWithOAuth: vi.fn(),
}));
const push = vi.hoisted(() => vi.fn());

vi.mock("@/lib/supabase/client", () => ({ createClient: () => ({ auth }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function type(label: RegExp | string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function submit(email = "a@b.co", password = "whatever1") {
  type("Email", email);
  type(/^Password$/, password);
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

beforeEach(() => vi.clearAllMocks());

describe("login", () => {
  it("validates inline without calling Supabase", async () => {
    renderWithIntl(<LoginForm />);
    submit("nope", "");
    expect(
      await screen.findByText("Enter a valid email address."),
    ).toBeVisible();
    expect(screen.getByText("Enter a password.")).toBeVisible();
    expect(auth.signInWithPassword).not.toHaveBeenCalled();
  });

  it("uses autofill tokens, post method and links", () => {
    const { container } = renderWithIntl(<LoginForm />);
    expect(container.querySelector("form")).toHaveAttribute("method", "post");
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "autocomplete",
      "username",
    );
    expect(screen.getByLabelText(/^Password$/)).toHaveAttribute(
      "autocomplete",
      "current-password",
    );
    expect(
      screen.getByRole("link", { name: "Forgot password?" }),
    ).toHaveAttribute("href", "/forgot-password");
    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/signup");
  });

  it.each([
    ["an unknown email", { code: "invalid_credentials", status: 400 }],
    ["a wrong password", { code: "invalid_credentials", status: 400 }],
    ["an unconfirmed email", { code: "email_not_confirmed", status: 400 }],
  ])("shows one neutral error for %s", async (_, error) => {
    auth.signInWithPassword.mockResolvedValue({ data: {}, error });
    renderWithIntl(<LoginForm />);
    submit();
    expect(
      await screen.findByText("Incorrect email or password."),
    ).toBeVisible();
    expect(push).not.toHaveBeenCalled();
  });

  it("shows a rate-limit message", async () => {
    auth.signInWithPassword.mockResolvedValue({
      data: {},
      error: { code: "over_request_rate_limit", status: 429 },
    });
    renderWithIntl(<LoginForm />);
    submit();
    expect(
      await screen.findByText(
        "Too many attempts. Wait a moment and try again.",
      ),
    ).toBeVisible();
  });

  it.each([
    [{}, "/onboarding"],
    [{ onboarded: true }, "/chats"],
  ])("routes after sign-in (%j)", async (metadata, route) => {
    auth.signInWithPassword.mockResolvedValue({
      data: { user: { user_metadata: metadata } },
      error: null,
    });
    renderWithIntl(<LoginForm />);
    submit();
    await waitFor(() => expect(push).toHaveBeenCalledWith(route));
    expect(auth.signInWithPassword).toHaveBeenCalledWith({
      email: "a@b.co",
      password: "whatever1",
    });
  });

  it("returns onboarded users to the requested page", async () => {
    auth.signInWithPassword.mockResolvedValue({
      data: { user: { user_metadata: { onboarded: true } } },
      error: null,
    });
    renderWithIntl(<LoginForm next="/settings" />);
    submit();
    await waitFor(() => expect(push).toHaveBeenCalledWith("/settings"));
  });

  it("starts Google OAuth with the callback redirect", async () => {
    auth.signInWithOAuth.mockResolvedValue({ error: null });
    renderWithIntl(<LoginForm />);
    fireEvent.click(
      screen.getByRole("button", { name: "Continue with Google" }),
    );
    await waitFor(() =>
      expect(auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      }),
    );
  });

  it("reports a failed Google start and a failed callback", async () => {
    auth.signInWithOAuth.mockResolvedValue({ error: { message: "x" } });
    const { unmount } = renderWithIntl(<LoginForm />);
    fireEvent.click(
      screen.getByRole("button", { name: "Continue with Google" }),
    );
    expect(
      await screen.findByText("Google sign-in did not complete. Try again."),
    ).toBeVisible();
    unmount();
    renderWithIntl(<LoginForm oauthFailed />);
    expect(
      screen.getByText("Google sign-in did not complete. Try again."),
    ).toBeVisible();
  });
});

import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AppTitle } from "@/components/app-title";

it("renders the app name as a heading", () => {
  render(<AppTitle />);
  expect(screen.getByRole("heading", { name: "Chatsy" })).toBeInTheDocument();
});

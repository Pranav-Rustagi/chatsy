import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AppTitle } from "@/components/app-title";
import { renderWithIntl } from "@/test/intl";

it("renders the app name as a heading", () => {
  renderWithIntl(<AppTitle />);
  expect(screen.getByRole("heading", { name: "Chatsy" })).toBeInTheDocument();
});

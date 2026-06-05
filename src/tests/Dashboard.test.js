import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

test("renders dashboard heading", () => {
  render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );

  expect(
    screen.getByText(/Student Dashboard/i)
  ).toBeInTheDocument();
});
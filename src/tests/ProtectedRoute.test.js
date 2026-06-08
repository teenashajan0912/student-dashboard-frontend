import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  Navigate: ({ to }) => <div>Redirect:{to}</div>,
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("redirects to login when no token", () => {
    render(
      <MemoryRouter>
        <ProtectedRoute allowedRoles={["admin"]}>
          <div>Protected</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(screen.getByText("Redirect:/")).toBeInTheDocument();
  });

  test("redirects to dashboard for invalid role", () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "student");

    render(
      <MemoryRouter>
        <ProtectedRoute allowedRoles={["admin"]}>
          <div>Protected</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Redirect:/dashboard")
    ).toBeInTheDocument();
  });

  test("renders children for valid role", () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "admin");

    render(
      <MemoryRouter>
        <ProtectedRoute allowedRoles={["admin"]}>
          <div>Protected Content</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(
      screen.getByText("Protected Content")
    ).toBeInTheDocument();
  });
});
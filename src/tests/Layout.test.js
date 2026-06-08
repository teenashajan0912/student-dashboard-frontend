import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "../components/Layout";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  Outlet: () => <div>Outlet Content</div>,
}));

describe("Layout", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("shows dashboard menu", () => {
    localStorage.setItem("role", "student");

    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
  });

  test("shows users menu for admin", () => {
    localStorage.setItem("role", "admin");

    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    expect(screen.getByText(/users/i)).toBeInTheDocument();
  });

  test("hides users menu for student", () => {
    localStorage.setItem("role", "student");

    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    expect(screen.queryByText(/users/i)).not.toBeInTheDocument();
  });

  test("logout clears storage and redirects", () => {
    localStorage.setItem("token", "abc");

    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /logout/i })
    );

    expect(localStorage.getItem("token")).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
});
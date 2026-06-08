import { render, screen, waitFor } from "@testing-library/react";
import AdminPanel from "../pages/AdminPanel";
import axios from "axios";

jest.mock("axios");

describe("AdminPanel", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("token", "fake-token");
    localStorage.setItem("role", "admin");

    axios.get.mockResolvedValue({
      data: [
        {
          id: 1,
          username: "john",
          email: "john@test.com",
          role: "student",
        },
      ],
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders admin panel title", async () => {
    render(<AdminPanel />);

    await waitFor(() => {
      expect(
        screen.getByText(/admin panel/i)
      ).toBeInTheDocument();
    });
  });

  test("shows access denied for non admin user", () => {
    localStorage.setItem("role", "student");

    render(<AdminPanel />);

    expect(
      screen.getByText(/access denied/i)
    ).toBeInTheDocument();
  });

  test("renders fetched user data", async () => {
    render(<AdminPanel />);

    expect(
      await screen.findByText("john")
    ).toBeInTheDocument();
  });

  test("renders role dropdown", async () => {
    render(<AdminPanel />);

    await screen.findByText("john");

    const select = document.querySelector("select");

    expect(select).toBeInTheDocument();
    expect(select.value).toBe("student");
  });

  test("renders delete button", async () => {
    render(<AdminPanel />);

    expect(
      await screen.findByText(/delete/i)
    ).toBeInTheDocument();
  });
});
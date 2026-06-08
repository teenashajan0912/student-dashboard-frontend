import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import axios from "axios";

jest.mock("axios");

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("jwt-decode", () => ({
  jwtDecode: () => ({
    role: "admin",
    sub: "testuser",
  }),
}));

describe("LoginPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders username and password fields", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  test("renders login button", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: /^login$/i })
    ).toBeInTheDocument();
  });

  test("renders sign up tab", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("tab", { name: /sign up/i })
    ).toBeInTheDocument();
  });

  test("allows typing username", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByLabelText(/username/i);

    fireEvent.change(usernameInput, {
      target: { value: "testuser" },
    });

    expect(usernameInput.value).toBe("testuser");
  });

  test("allows typing password", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const passwordInput = screen.getByLabelText(/password/i);

    fireEvent.change(passwordInput, {
      target: { value: "password123" },
    });

    expect(passwordInput.value).toBe("password123");
  });

  test("successful login", async () => {
    axios.post.mockResolvedValue({
      data: {
        access_token: "fake-token",
      },
    });

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "admin" },
    });

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "password" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /^login$/i })
    );

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
    });
  });

  test("failed login shows error", async () => {
    axios.post.mockRejectedValue({
      response: {
        data: {
          detail: "Invalid credentials",
        },
      },
    });

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "wrong" },
    });

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "wrong" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /^login$/i })
    );

    expect(
      await screen.findByText(/invalid credentials/i)
    ).toBeInTheDocument();
  });

  test("switches to signup tab", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("tab", { name: /sign up/i })
    );

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  test("successful signup", async () => {
    axios.post.mockResolvedValue({});

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("tab", { name: /sign up/i })
    );

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "newuser" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "password123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /sign up/i })
    );

    expect(
      await screen.findByText(/user created successfully/i)
    ).toBeInTheDocument();
  });

  test("failed signup shows error", async () => {
    axios.post.mockRejectedValue({
      response: {
        data: {
          detail: "Signup failed",
        },
      },
    });

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("tab", { name: /sign up/i })
    );

    fireEvent.change(screen.getByLabelText(/username/i), {
      target: { value: "newuser" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: "password123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /sign up/i })
    );

    expect(
      await screen.findByText(/signup failed/i)
    ).toBeInTheDocument();
  });
});
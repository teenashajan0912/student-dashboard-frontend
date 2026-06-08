import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import UsersPage from "../pages/UsersPage";
import axios from "axios";

jest.mock("axios");

beforeEach(() => {
  localStorage.setItem("token", "fake-token");
  localStorage.setItem("role", "admin");

  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders user data", async () => {
  axios.get.mockResolvedValue({
    data: {
      data: [
        {
          id: 1,
          username: "testuser",
          email: "test@test.com",
          role: "student",
        },
      ],
    },
  });

  render(<UsersPage />);

  expect(await screen.findByText("testuser")).toBeInTheDocument();
});

test("shows user management title", async () => {
  axios.get.mockResolvedValue({
    data: { data: [] },
  });

  render(<UsersPage />);

  expect(
    await screen.findByText(/user management panel/i)
  ).toBeInTheDocument();
});

test("filters users by search", async () => {
  axios.get.mockResolvedValue({
    data: {
      data: [
        {
          id: 1,
          username: "john",
          email: "john@test.com",
          role: "student",
        },
      ],
    },
  });

  render(<UsersPage />);

  await screen.findByText("john");

  fireEvent.change(
    screen.getByLabelText(/search users/i),
    { target: { value: "john" } }
  );

  expect(screen.getByText("john")).toBeInTheDocument();
});

test("handles fetch users error", async () => {
  axios.get.mockRejectedValue(new Error("API Error"));

  render(<UsersPage />);

  await waitFor(() => {
    expect(axios.get).toHaveBeenCalled();
  });
});
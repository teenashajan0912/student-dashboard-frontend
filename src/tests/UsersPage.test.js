import { render, screen, waitFor } from "@testing-library/react";
import UsersPage from "../pages/UsersPage";
import axios from "axios";

jest.mock("axios");

test("renders user management title", async () => {
  axios.get.mockResolvedValue({
    data: {
      data: []
    }
  });

  render(<UsersPage />);

  await waitFor(() => {
    expect(
      screen.getByText(/User Management Panel/i)
    ).toBeInTheDocument();
  });
});
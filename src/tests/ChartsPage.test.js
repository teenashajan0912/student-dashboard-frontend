global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ChartsPage from "../pages/ChartsPage";

test("renders charts dashboard", () => {
  render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: "/charts",
          state: {
            filteredStudents: [
              {
                Gender: "Male",
                Exam_Score: 80,
                Attendance: 90,
                Hours_Studied: 5,
                Physical_Activity: "High"
              }
            ]
          }
        }
      ]}
    >
      <ChartsPage />
    </MemoryRouter>
  );

  expect(
    screen.getByText(/charts dashboard/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/performance overview/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/physical activity distribution/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/study vs attendance/i)
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /back to table/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /reset/i })
  ).toBeInTheDocument();
});
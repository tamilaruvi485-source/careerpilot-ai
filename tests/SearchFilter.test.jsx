import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ApplicationTrackerView from "../src/components/ApplicationTrackerView.jsx";

async function addApplication(user, { company, jobTitle, date, status }) {
  await user.click(screen.getByRole("button", { name: /add application/i }));
  await user.type(screen.getByLabelText(/company/i), company);
  await user.type(screen.getByLabelText(/job title/i), jobTitle);
  await user.type(screen.getByLabelText(/applied date/i), date);
  if (status) {
    await user.selectOptions(screen.getByLabelText(/^status$/i), status);
  }
  await user.click(screen.getByRole("button", { name: /^add application$/i }));
}

describe("ApplicationTrackerView search & filter", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows the empty state when there are no applications", () => {
    render(<ApplicationTrackerView />);
    expect(screen.getByText(/no applications yet/i)).toBeInTheDocument();
  });

  it("filters applications by search term", async () => {
    const user = userEvent.setup();
    render(<ApplicationTrackerView />);

    await addApplication(user, {
      company: "Acme Corp",
      jobTitle: "Frontend Engineer",
      date: "2026-01-15",
    });
    await addApplication(user, {
      company: "Globex",
      jobTitle: "Backend Engineer",
      date: "2026-01-16",
    });

    await user.type(screen.getByLabelText(/search applications/i), "Globex");

    expect(screen.getByText("Globex")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corp")).not.toBeInTheDocument();
  });

  it("filters applications by status", async () => {
    const user = userEvent.setup();
    render(<ApplicationTrackerView />);

    await addApplication(user, {
      company: "Acme Corp",
      jobTitle: "Frontend Engineer",
      date: "2026-01-15",
      status: "Applied",
    });
    await addApplication(user, {
      company: "Globex",
      jobTitle: "Backend Engineer",
      date: "2026-01-16",
      status: "Interview",
    });

    await user.selectOptions(screen.getByLabelText(/filter by status/i), "Interview");

    expect(screen.getByText("Globex")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corp")).not.toBeInTheDocument();
  });

  it("shows a no-results empty state when filters match nothing", async () => {
    const user = userEvent.setup();
    render(<ApplicationTrackerView />);

    await addApplication(user, {
      company: "Acme Corp",
      jobTitle: "Frontend Engineer",
      date: "2026-01-15",
    });

    await user.type(screen.getByLabelText(/search applications/i), "Nonexistent Co");

    expect(screen.getByText(/no matching applications/i)).toBeInTheDocument();
  });
});
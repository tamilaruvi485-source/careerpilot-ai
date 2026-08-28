import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ApplicationList from "../src/components/ApplicationList.jsx";

const applications = [
  {
    id: "1",
    company: "Acme Corp",
    jobTitle: "Frontend Engineer",
    jobUrl: "https://acme.example.com",
    appliedDate: "2026-01-15",
    status: "Applied",
    notes: "",
  },
  {
    id: "2",
    company: "Globex",
    jobTitle: "React Developer",
    jobUrl: "",
    appliedDate: "2026-02-01",
    status: "Interview",
    notes: "Second round scheduled.",
  },
];

describe("ApplicationList", () => {
  it("renders one card per application", () => {
    render(
      <ApplicationList applications={applications} onEdit={() => {}} onDelete={() => {}} />
    );

    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getByText("Globex")).toBeInTheDocument();
    expect(screen.getByText("Frontend Engineer")).toBeInTheDocument();
    expect(screen.getByText("React Developer")).toBeInTheDocument();
  });

  it("renders status badges for each application", () => {
    render(
      <ApplicationList applications={applications} onEdit={() => {}} onDelete={() => {}} />
    );

    expect(screen.getByText("Applied")).toBeInTheDocument();
    expect(screen.getByText("Interview")).toBeInTheDocument();
  });

  it("renders notes only when present", () => {
    render(
      <ApplicationList applications={applications} onEdit={() => {}} onDelete={() => {}} />
    );

    expect(screen.getByText("Second round scheduled.")).toBeInTheDocument();
  });

  it("calls onEdit with the correct application when Edit is clicked", async () => {
    const handleEdit = vi.fn();
    render(
      <ApplicationList applications={applications} onEdit={handleEdit} onDelete={() => {}} />
    );

    const editButtons = screen.getAllByRole("button", { name: /edit application/i });
    editButtons[0].click();

    expect(handleEdit).toHaveBeenCalledWith(applications[0]);
  });
});
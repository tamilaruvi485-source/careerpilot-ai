import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ApplicationForm from "../src/components/ApplicationForm.jsx";

describe("ApplicationForm", () => {
  it("shows validation errors when required fields are empty", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <ApplicationForm initialData={null} onSubmit={handleSubmit} onCancel={() => {}} />
    );

    await user.click(screen.getByRole("button", { name: /add application/i }));

    expect(await screen.findByText(/company name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/job title is required/i)).toBeInTheDocument();
    expect(screen.getByText(/applied date is required/i)).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("rejects an invalid job URL", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <ApplicationForm initialData={null} onSubmit={handleSubmit} onCancel={() => {}} />
    );

    await user.type(screen.getByLabelText(/company/i), "Acme Corp");
    await user.type(screen.getByLabelText(/job title/i), "Frontend Engineer");
    await user.type(screen.getByLabelText(/job url/i), "not-a-url");
    await user.type(screen.getByLabelText(/applied date/i), "2026-01-15");

    await user.click(screen.getByRole("button", { name: /add application/i }));

    expect(await screen.findByText(/enter a valid url/i)).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("submits successfully with valid data", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <ApplicationForm initialData={null} onSubmit={handleSubmit} onCancel={() => {}} />
    );

    await user.type(screen.getByLabelText(/company/i), "Acme Corp");
    await user.type(screen.getByLabelText(/job title/i), "Frontend Engineer");
    await user.type(screen.getByLabelText(/applied date/i), "2026-01-15");

    await user.click(screen.getByRole("button", { name: /add application/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        company: "Acme Corp",
        jobTitle: "Frontend Engineer",
        appliedDate: "2026-01-15",
        status: "Applied",
      })
    );
  });

  it("calls onCancel when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const handleCancel = vi.fn();

    render(
      <ApplicationForm initialData={null} onSubmit={() => {}} onCancel={handleCancel} />
    );

    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(handleCancel).toHaveBeenCalledTimes(1);
  });
});
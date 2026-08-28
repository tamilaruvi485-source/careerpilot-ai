import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AiAnalyzerView from "../src/components/AiAnalyzerView.jsx";

const validJobDescription =
  "We are looking for a Frontend Engineer with strong React experience to join our growing team.";
const validSkills = "React, JavaScript, CSS, accessibility";

const mockResult = {
  matchScore: 78,
  requiredSkills: ["React", "TypeScript", "Testing"],
  strengths: ["React", "JavaScript"],
  missingSkills: ["TypeScript"],
  suggestions: ["Practice TypeScript basics", "Build a small testing project"],
  interviewQuestions: ["Describe a challenging React bug you fixed."],
};

beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("AiAnalyzerView", () => {
  it("shows validation errors for empty submission", async () => {
    const user = userEvent.setup();
    render(<AiAnalyzerView />);

    await user.click(screen.getByRole("button", { name: /analyze match/i }));

    expect(
      await screen.findByText(/please paste the full job description/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/please list at least a few of your skills/i)).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("shows a loading state, then renders structured results on success", async () => {
    let resolveFetch;
    global.fetch.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveFetch = resolve;
      })
    );

    const user = userEvent.setup();
    render(<AiAnalyzerView />);

    await user.type(screen.getByLabelText(/job description/i), validJobDescription);
    await user.type(screen.getByLabelText(/your skills/i), validSkills);
    await user.click(screen.getByRole("button", { name: /analyze match/i }));

    expect(screen.getByText(/analyzing the job description/i)).toBeInTheDocument();

    resolveFetch({ ok: true, json: async () => mockResult });

    await waitFor(() => {
      expect(screen.getByText("78")).toBeInTheDocument();
    });

    expect(screen.getAllByText("TypeScript").length).toBeGreaterThan(0);
    expect(screen.getByText(/practice typescript basics/i)).toBeInTheDocument();
  });

  it("shows a friendly error state with a retry option on API failure", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: "The AI service could not process this request." }),
    });

    const user = userEvent.setup();
    render(<AiAnalyzerView />);

    await user.type(screen.getByLabelText(/job description/i), validJobDescription);
    await user.type(screen.getByLabelText(/your skills/i), validSkills);
    await user.click(screen.getByRole("button", { name: /analyze match/i }));

    expect(
      await screen.findByText(/the ai service could not process this request/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
  });

  it("handles a network failure without crashing", async () => {
    global.fetch.mockRejectedValueOnce(new Error("Network down"));

    const user = userEvent.setup();
    render(<AiAnalyzerView />);

    await user.type(screen.getByLabelText(/job description/i), validJobDescription);
    await user.type(screen.getByLabelText(/your skills/i), validSkills);
    await user.click(screen.getByRole("button", { name: /analyze match/i }));

    expect(
      await screen.findByText(/could not reach the ai service/i)
    ).toBeInTheDocument();
  });
});
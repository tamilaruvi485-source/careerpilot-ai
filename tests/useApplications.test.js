import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useApplications } from "../src/hooks/useApplications.js";

const sampleData = {
  company: "Acme Corp",
  jobTitle: "Frontend Engineer",
  jobUrl: "https://acme.example.com/jobs/1",
  appliedDate: "2026-01-15",
  status: "Applied",
  notes: "Referred by a friend.",
};

describe("useApplications", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts with an empty list when localStorage is empty", () => {
    const { result } = renderHook(() => useApplications());
    expect(result.current.applications).toEqual([]);
  });

  it("adds a new application", () => {
    const { result } = renderHook(() => useApplications());

    act(() => {
      result.current.addApplication(sampleData);
    });

    expect(result.current.applications).toHaveLength(1);
    expect(result.current.applications[0].company).toBe("Acme Corp");
    expect(result.current.applications[0].id).toBeDefined();
  });

  it("persists applications to localStorage", () => {
    const { result } = renderHook(() => useApplications());

    act(() => {
      result.current.addApplication(sampleData);
    });

    const stored = JSON.parse(localStorage.getItem("careerpilot_applications"));
    expect(stored).toHaveLength(1);
    expect(stored[0].jobTitle).toBe("Frontend Engineer");
  });

  it("updates an existing application", () => {
    const { result } = renderHook(() => useApplications());

    act(() => {
      result.current.addApplication(sampleData);
    });

    const id = result.current.applications[0].id;

    act(() => {
      result.current.updateApplication(id, { ...sampleData, status: "Interview" });
    });

    expect(result.current.applications[0].status).toBe("Interview");
  });

  it("deletes an application", () => {
    const { result } = renderHook(() => useApplications());

    act(() => {
      result.current.addApplication(sampleData);
    });

    const id = result.current.applications[0].id;

    act(() => {
      result.current.deleteApplication(id);
    });

    expect(result.current.applications).toHaveLength(0);
  });

  it("recovers gracefully from corrupted localStorage data", () => {
    localStorage.setItem("careerpilot_applications", "not-valid-json");
    const { result } = renderHook(() => useApplications());
    expect(result.current.applications).toEqual([]);
  });
});
import { useState, useEffect } from "react";

const STORAGE_KEY = "careerpilot_applications";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to load applications from storage:", err);
    return [];
  }
}

function saveToStorage(applications) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (err) {
    console.error("Failed to save applications to storage:", err);
  }
}

function generateId() {
  return `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useApplications() {
  const [applications, setApplications] = useState(loadFromStorage);

  useEffect(() => {
    saveToStorage(applications);
  }, [applications]);

  function addApplication(data) {
    const newApplication = {
      id: generateId(),
      company: data.company.trim(),
      jobTitle: data.jobTitle.trim(),
      jobUrl: data.jobUrl.trim(),
      appliedDate: data.appliedDate,
      status: data.status,
      notes: data.notes.trim(),
    };
    setApplications((prev) => [newApplication, ...prev]);
  }

  function updateApplication(id, data) {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              company: data.company.trim(),
              jobTitle: data.jobTitle.trim(),
              jobUrl: data.jobUrl.trim(),
              appliedDate: data.appliedDate,
              status: data.status,
              notes: data.notes.trim(),
            }
          : app
      )
    );
  }

  function deleteApplication(id) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
  };
}
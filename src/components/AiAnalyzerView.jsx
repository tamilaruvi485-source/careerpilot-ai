import { useState } from "react";
import AiResultDisplay from "./AiResultDisplay.jsx";

function AiAnalyzerView() {
  const [jobDescription, setJobDescription] = useState("");
  const [userSkills, setUserSkills] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState("");

  function validate() {
    const newErrors = {};
    if (!jobDescription.trim() || jobDescription.trim().length < 30) {
      newErrors.jobDescription =
        "Please paste the full job description (at least 30 characters).";
    }
    if (!userSkills.trim()) {
      newErrors.userSkills = "Please list at least a few of your skills.";
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setApiError("");
    setResult(null);
    setStatus("loading");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription, userSkills }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setResult(data);
      setStatus("success");
    } catch (err) {
      console.error("Network error calling /api/analyze:", err);
      setApiError(
        "Could not reach the AI service. Check your connection and try again."
      );
      setStatus("error");
    }
  }

  function handleRetry() {
    setStatus("idle");
    setApiError("");
  }

  const isLoading = status === "loading";

  return (
    <section aria-labelledby="ai-heading" className="view-section">
      <div className="view-header">
        <h2 id="ai-heading">AI Career Analyzer</h2>
      </div>

      <p className="view-description">
        Paste a job description and your skills to get a match score,
        missing skills, preparation tips, and likely interview questions.
      </p>

      <form className="ai-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="job-description">
            Job Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="job-description"
            name="job-description"
            rows={8}
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={isLoading}
            aria-required="true"
            aria-invalid={Boolean(errors.jobDescription)}
            aria-describedby={
              errors.jobDescription ? "job-description-error" : undefined
            }
          />
          {errors.jobDescription && (
            <p id="job-description-error" className="field-error" role="alert">
              {errors.jobDescription}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="user-skills">
            Your Skills <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="user-skills"
            name="user-skills"
            rows={3}
            placeholder="e.g. React, JavaScript, communication, project management..."
            value={userSkills}
            onChange={(e) => setUserSkills(e.target.value)}
            disabled={isLoading}
            aria-required="true"
            aria-invalid={Boolean(errors.userSkills)}
            aria-describedby={errors.userSkills ? "user-skills-error" : undefined}
          />
          {errors.userSkills && (
            <p id="user-skills-error" className="field-error" role="alert">
              {errors.userSkills}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? "Analyzing..." : "Analyze Match"}
        </button>
      </form>

      <div aria-live="polite" className="ai-status-region">
        {status === "loading" && (
          <p className="ai-status ai-status-loading">
            <span className="spinner" aria-hidden="true" />
            Analyzing the job description against your skills...
          </p>
        )}

        {status === "error" && (
          <div className="ai-status ai-status-error" role="alert">
            <p>{apiError}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleRetry}>
              Try Again
            </button>
          </div>
        )}
      </div>

      {status === "success" && result && <AiResultDisplay result={result} />}
    </section>
  );
}

export default AiAnalyzerView;
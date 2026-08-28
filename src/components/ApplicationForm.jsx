import { useState, useEffect } from "react";

const STATUS_OPTIONS = ["Applied", "Interview", "Offer", "Rejected"];

const EMPTY_FORM = {
  company: "",
  jobTitle: "",
  jobUrl: "",
  appliedDate: "",
  status: "Applied",
  notes: "",
};

function ApplicationForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || "",
        jobTitle: initialData.jobTitle || "",
        jobUrl: initialData.jobUrl || "",
        appliedDate: initialData.appliedDate || "",
        status: initialData.status || "Applied",
        notes: initialData.notes || "",
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData]);

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!formData.company.trim()) {
      newErrors.company = "Company name is required.";
    }
    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = "Job title is required.";
    }
    if (!formData.appliedDate) {
      newErrors.appliedDate = "Applied date is required.";
    }
    if (formData.jobUrl.trim()) {
      try {
        new URL(formData.jobUrl.trim());
      } catch {
        newErrors.jobUrl = "Enter a valid URL (e.g. https://example.com).";
      }
    }
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  }

  return (
    <form
      className="application-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label={isEditing ? "Edit application" : "Add application"}
    >
      <div className="form-field">
        <label htmlFor="company">
          Company <span aria-hidden="true">*</span>
        </label>
        <input
          id="company"
          type="text"
          value={formData.company}
          onChange={(e) => handleChange("company", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "company-error" : undefined}
        />
        {errors.company && (
          <p id="company-error" className="field-error" role="alert">
            {errors.company}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="jobTitle">
          Job Title <span aria-hidden="true">*</span>
        </label>
        <input
          id="jobTitle"
          type="text"
          value={formData.jobTitle}
          onChange={(e) => handleChange("jobTitle", e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.jobTitle)}
          aria-describedby={errors.jobTitle ? "jobTitle-error" : undefined}
        />
        {errors.jobTitle && (
          <p id="jobTitle-error" className="field-error" role="alert">
            {errors.jobTitle}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="jobUrl">Job URL</label>
        <input
          id="jobUrl"
          type="url"
          placeholder="https://example.com/job-posting"
          value={formData.jobUrl}
          onChange={(e) => handleChange("jobUrl", e.target.value)}
          aria-invalid={Boolean(errors.jobUrl)}
          aria-describedby={errors.jobUrl ? "jobUrl-error" : undefined}
        />
        {errors.jobUrl && (
          <p id="jobUrl-error" className="field-error" role="alert">
            {errors.jobUrl}
          </p>
        )}
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="appliedDate">
            Applied Date <span aria-hidden="true">*</span>
          </label>
          <input
            id="appliedDate"
            type="date"
            value={formData.appliedDate}
            onChange={(e) => handleChange("appliedDate", e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.appliedDate)}
            aria-describedby={
              errors.appliedDate ? "appliedDate-error" : undefined
            }
          />
          {errors.appliedDate && (
            <p id="appliedDate-error" className="field-error" role="alert">
              {errors.appliedDate}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          rows={3}
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Save Changes" : "Add Application"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
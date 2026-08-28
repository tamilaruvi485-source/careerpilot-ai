import { useState, useMemo } from "react";
import EmptyState from "./EmptyState.jsx";
import ApplicationForm from "./ApplicationForm.jsx";
import ApplicationList from "./ApplicationList.jsx";
import SearchFilterBar from "./SearchFilterBar.jsx";
import { useApplications } from "../hooks/useApplications.js";

function ApplicationTrackerView() {
  const { applications, addApplication, updateApplication, deleteApplication } =
    useApplications();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredApplications = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesSearch =
        !term ||
        app.company.toLowerCase().includes(term) ||
        app.jobTitle.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  function openAddForm() {
    setEditingApplication(null);
    setIsFormOpen(true);
    setStatusMessage("");
  }

  function openEditForm(application) {
    setEditingApplication(application);
    setIsFormOpen(true);
    setStatusMessage("");
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingApplication(null);
  }

  function handleSubmit(formData) {
    if (editingApplication) {
      updateApplication(editingApplication.id, formData);
      setStatusMessage(
        `Updated application for ${formData.jobTitle} at ${formData.company}.`
      );
    } else {
      addApplication(formData);
      setStatusMessage(
        `Added application for ${formData.jobTitle} at ${formData.company}.`
      );
    }
    closeForm();
  }

  function handleDelete(application) {
    const confirmed = window.confirm(
      `Delete the application for "${application.jobTitle}" at "${application.company}"? This cannot be undone.`
    );
    if (confirmed) {
      deleteApplication(application.id);
      setStatusMessage(
        `Deleted application for ${application.jobTitle} at ${application.company}.`
      );
    }
  }

  const hasApplications = applications.length > 0;
  const hasFilteredResults = filteredApplications.length > 0;
  const isFiltering = searchTerm.trim() !== "" || statusFilter !== "All";

  return (
    <section aria-labelledby="tracker-heading" className="view-section">
      <div className="view-header">
        <h2 id="tracker-heading">Application Tracker</h2>
        {!isFormOpen && (
          <button type="button" className="btn btn-primary" onClick={openAddForm}>
            + Add Application
          </button>
        )}
      </div>

      <p className="view-description">
        Keep track of every job you apply to, its status, and your notes —
        all in one place.
      </p>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {isFormOpen && (
        <div className="form-panel">
          <h3 className="form-panel-title">
            {editingApplication ? "Edit Application" : "Add Application"}
          </h3>
          <ApplicationForm
            initialData={editingApplication}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </div>
      )}

      {hasApplications && !isFormOpen && (
        <SearchFilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      )}

      {!hasApplications && !isFormOpen && (
        <EmptyState
          icon="📄"
          title="No applications yet"
          message="Once you add your first job application, it will appear here."
        />
      )}

      {hasApplications && !isFormOpen && !hasFilteredResults && (
        <EmptyState
          icon="🔍"
          title="No matching applications"
          message={
            isFiltering
              ? "Try a different search term or status filter."
              : "No applications to show."
          }
        />
      )}

      {hasFilteredResults && !isFormOpen && (
        <ApplicationList
          applications={filteredApplications}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      )}
    </section>
  );
}

export default ApplicationTrackerView;
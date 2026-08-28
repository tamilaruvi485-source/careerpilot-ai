const STATUS_CLASS = {
    Applied: "badge-applied",
    Interview: "badge-interview",
    Offer: "badge-offer",
    Rejected: "badge-rejected",
  };
  
  function formatDate(dateString) {
    if (!dateString) return "";
  
    const date = new Date(dateString);
  
    if (Number.isNaN(date.getTime())) return dateString;
  
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
  
  function ApplicationCard({ application, onEdit, onDelete }) {
    const badgeClass =
      STATUS_CLASS[application.status] || "badge-applied";
  
    return (
      <li className="application-card">
        <div className="application-card-header">
          <div>
            <h3 className="application-card-title">
              {application.jobTitle}
            </h3>
  
            <p className="application-card-company">
              {application.company}
            </p>
          </div>
  
          <span className={`status-badge ${badgeClass}`}>
            {application.status}
          </span>
        </div>
  
        <p className="application-card-date">
          Applied on <strong>{formatDate(application.appliedDate)}</strong>
        </p>
  
        {application.notes && (
          <p className="application-card-notes">
            {application.notes}
          </p>
        )}
  
        {application.jobUrl && (
          <a
            href={application.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="application-card-link"
          >
            View job posting
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only">
              {" "}
              (opens in a new tab)
            </span>
          </a>
        )}
  
        <div className="application-card-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onEdit(application)}
            aria-label={`Edit application for ${application.jobTitle} at ${application.company}`}
          >
            Edit
          </button>
  
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(application)}
            aria-label={`Delete application for ${application.jobTitle} at ${application.company}`}
          >
            Delete
          </button>
        </div>
      </li>
    );
  }
  
  export default ApplicationCard;
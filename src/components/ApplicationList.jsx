import ApplicationCard from "./ApplicationCard.jsx";

function ApplicationList({ applications, onEdit, onDelete }) {
  return (
    <ul className="application-list">
      {applications.map((application) => (
        <ApplicationCard
          key={application.id}
          application={application}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default ApplicationList;
const STATUS_FILTERS = ["All", "Applied", "Interview", "Offer", "Rejected"];

function SearchFilterBar({ searchTerm, onSearchChange, statusFilter, onStatusFilterChange }) {
  return (
    <div className="search-filter-bar" role="search">
      <div className="form-field search-field">
        <label htmlFor="search-applications">Search applications</label>
        <input
          id="search-applications"
          type="text"
          placeholder="Search by company or job title..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="form-field filter-field">
        <label htmlFor="status-filter">Filter by status</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          {STATUS_FILTERS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default SearchFilterBar;
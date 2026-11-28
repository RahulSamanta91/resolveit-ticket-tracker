import React from "react";
import "../styles/searchFilter.css";

const SearchFilter = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <div className="search-filter">
      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search tickets by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Closed">Closed</option>
      </select>

      <button
        className="clear-filter-btn"
        onClick={() => {
          setSearchTerm("");
          setStatusFilter("All");
        }}
      >
        Clear Filters
      </button>
    </div>
  );
};

export default SearchFilter;

import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search..."
}) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />

      <button type="button" aria-label="Search">
        <FaSearch />
      </button>
    </div>
  );
};

export default SearchBar;

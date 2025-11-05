import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="max-w-xl p-3  mx-auto">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search by name or email..."
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default SearchBar;

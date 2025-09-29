import React from "react";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const SearchComponent: React.FC<SearchProps> = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3 py-1  bg-white border-0 rounded-md focus:outline-none focus:ring focus:ring-blue-500 ${className}`}
    />
  );
};

export default SearchComponent;

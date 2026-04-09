import React, { useState } from "react";

export default function SearchBar({ setQuery }) {
  const [input, setInput] = useState("");

  const Search = () => {
    if (input.trim() !== "") {
      setQuery(input);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search movies or TV shows..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={Search}>Search</button>
    </div>
  );
}
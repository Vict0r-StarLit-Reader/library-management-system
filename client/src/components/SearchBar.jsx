import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [term, setTerm] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(term.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [term, onSearch]);

  return (
    <div className="search-bar">
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search by book title or author..."
        aria-label="Search books"
      />
      {term && (
        <button type="button" className="clear-btn" onClick={() => setTerm('')}>
          Clear
        </button>
      )}
    </div>
  );
}
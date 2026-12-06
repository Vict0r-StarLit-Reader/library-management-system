import { useCallback, useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    async function loadGenres() {
      try {
        const res = await fetch(`${API_URL}/genres`);
        if (res.ok) {
          const data = await res.json();
          setGenres(Array.isArray(data) ? data : data.data ?? []);
        }
      } catch {
        // Non-blocking: catalog still renders if genres endpoint fails
      }
    }
    loadGenres();
  }, []);

  const handleSearch = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  return (
    <div className="home-page">
      <div className="catalog-controls">
        <SearchBar onSearch={handleSearch} />

        <div className="filter-group">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            aria-label="Filter by genre"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort books"
          >
            <option value="title">Sort: Title (A–Z)</option>
            <option value="author">Sort: Author (A–Z)</option>
          </select>
        </div>
      </div>

      <BookGrid genreId={selectedGenre} search={searchTerm} sortBy={sortBy} />
    </div>
  );
}
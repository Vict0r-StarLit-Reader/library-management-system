import { Link, Route, Routes } from 'react-router-dom';
import BookDetail from './components/BookDetail.jsx';
import HomePage from './components/HomePage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          Library Catalog
        </Link>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
    </div>
  );
}
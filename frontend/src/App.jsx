import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Pets from './pages/Pets';
import Schedule from './pages/Schedule';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="navbar">
          <Link to="/" className="brand">
            PawPlan
          </Link>
          <nav className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/pets">Pets</Link>
            <Link to="/schedule">Schedule</Link>
          </nav>
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/schedule" element={<Schedule />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

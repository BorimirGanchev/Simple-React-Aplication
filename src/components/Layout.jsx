import { Link, Outlet, useNavigate } from 'react-router-dom';
import { clearSession, getStoredUser } from '../utils/auth';

export default function Layout() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    const confirmed = window.confirm('Искате ли да излезете от профила?');

    if (!confirmed) {
      return;
    }

    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Course Project</p>
          <h1>React Posts Explorer</h1>
        </div>

        <div className="topbar-actions">
          <div className="user-chip">
            <span>Влязъл като:</span>
            <strong>{user?.email || 'Guest'}</strong>
          </div>
          <button className="ghost-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <nav className="nav-links">
        <Link to="/posts">Списък</Link>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

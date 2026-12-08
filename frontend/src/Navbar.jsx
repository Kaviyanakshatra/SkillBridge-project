
import "./Navbar.css";

function Navbar({ onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🎓</div>
        <h2>
          Skill<span>Bridge</span>
        </h2>
        <p>Learn · Connect · Grow</p>
      </div>

      <nav className="sidebar-nav">
        <a href="#top" className="sidebar-link active">
          <span>⌂</span>
          Dashboard
        </a>

        <a href="#skills" className="sidebar-link">
          <span>{"</>"}</span>
          My Skills
        </a>

        <a href="#mentors" className="sidebar-link">
          <span>♧</span>
          Find Mentors
        </a>

        <a href="#requests" className="sidebar-link">
          <span>▤</span>
          My Requests
        </a>

        <a href="#profile" className="sidebar-link">
          <span>♙</span>
          My Profile
        </a>
      </nav>

      <div className="sidebar-bottom">
        <button className="sidebar-logout" onClick={onLogout}>
          <span>⇥</span>
          Logout
        </button>

        <div className="sidebar-motivation">
          <div className="motivation-rocket">🚀</div>
          <h3>Keep Learning!</h3>
          <p>
            You're one step closer to your goals ✨
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;

import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="jt-navbar">
      <div className="jt-nav-inner">
        <NavLink className="jt-brand" to="/" onClick={() => setOpen(false)}>
          <span className="jt-brand-icon">📋</span>
          JobTracker
        </NavLink>

        <button
          className="jt-nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? "✕" : "☰"}
        </button>

        <ul className={`jt-nav-links${open ? " open" : ""}`}>
          <li>
            <NavLink to="/" end onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? "active" : ""}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/jobs" onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? "active" : ""}>
              Applications
            </NavLink>
          </li>
          <li>
            <NavLink to="/add-job" onClick={() => setOpen(false)}
              className={({ isActive }) => `jt-nav-cta${isActive ? " active" : ""}`}>
              + Add Job
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

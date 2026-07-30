// src/components/Sidebar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/signin");
  };

  if (!currentUser) return null;

  const initials = (currentUser.displayName || currentUser.email || "?")
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img 
          src="/Vendor-Credit-Logo.svg" 
          alt="Vendor Credit" 
          className="sidebar-logo-img"
        />
       
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/apply"
          className={({ isActive }) =>
            "sidebar-link" + (isActive ? " sidebar-link-active" : "")
          }
        >
          <span className="sidebar-icon">+</span>
          Apply for Loan
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) =>
            "sidebar-link" + (isActive ? " sidebar-link-active" : "")
          }
        >
          <span className="sidebar-icon">≡</span>
          Loan History
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="sidebar-avatar">{initials}</span>
          <span className="sidebar-user-email">{currentUser.email}</span>
        </div>
        <button onClick={handleSignOut} className="sidebar-signout">
          Sign Out
        </button>
      </div>
    </aside>
  );
}
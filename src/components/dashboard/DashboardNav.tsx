import { Link } from "react-router-dom";
import {
  ArrowLeft,
  LayoutDashboard,
  Activity,
  Settings,
  LogOut,
} from "lucide-react";

interface DashboardNavProps {
  user: any;
  onLogout: () => void;
}

export const DashboardNav = ({ user, onLogout }: DashboardNavProps) => {
  return (
    <nav className="dashboard-nav">
      <Link to="/" className="back-link">
        <ArrowLeft size={20} />
        <span>Home</span>
      </Link>

      <div
        className="nav-links"
        style={{ display: "flex", gap: "2rem", alignItems: "center" }}
      >
        <Link
          to="/dashboard"
          className="nav-link"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--primary)",
            fontWeight: "600",
            textDecoration: "none",
            borderBottom: "2px solid var(--primary)",
            paddingBottom: "0.2rem",
          }}
        >
          <LayoutDashboard size={18} /> Overview
        </Link>
        <Link
          to="#"
          className="nav-link hover-opacity"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--text-main)",
            opacity: "0.7",
            textDecoration: "none",
            transition: "opacity 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <Activity size={18} /> Analytics
        </Link>
        <Link
          to="#"
          className="nav-link hover-opacity"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--text-main)",
            opacity: "0.7",
            textDecoration: "none",
            transition: "opacity 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <Settings size={18} /> Settings
        </Link>
      </div>
      <div
        className="user-info"
        style={{ flexDirection: "row", alignItems: "center" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
          <span className="welcome-text">Welcome back,</span>
          <span className="user-name-large">{user?.name || "User"}</span>
        </div>
        <button
          onClick={onLogout}
          className="btn-logout"
          title="Logout"
          style={{ width: "36px", height: "36px", marginLeft: "12px" }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

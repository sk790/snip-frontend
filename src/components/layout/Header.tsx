import { Link, useLocation } from "react-router-dom";
import { LogOut, User as UserIcon, LayoutDashboard, Scissors } from "lucide-react";

interface HeaderProps {
  user: any;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const Header = ({ user, onLogout, onOpenAuth }: HeaderProps) => {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  // Different header for Dashboard
  if (isDashboard) {
    return null; // Dashboard has its own Nav for now, but we can unify later if needed
  }

  return (
    <div className="auth-header-btn">
      <div className="header-logo-container" style={{ position: 'absolute', left: '2rem', top: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
         <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Scissors className="hero-icon" size={32} />
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>Snip<span className="text-gradient">URL</span></span>
         </Link>
      </div>
      
      <div className="header-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user ? (
          <div className="user-profile">
            <Link to="/dashboard" className="btn-dashboard">
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>
            <span className="user-name">{user.name}</span>
            <button
              onClick={onLogout}
              className="btn-logout"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="btn-login"
          >
            <UserIcon size={18} />
            <span>Login</span>
          </button>
        )}
      </div>
    </div>
  );
};

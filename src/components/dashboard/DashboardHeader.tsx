import { Link } from "react-router-dom";
import { LayoutDashboard, Plus } from "lucide-react";

export const DashboardHeader = () => {
  return (
    <header className="dashboard-header-large">
      <div className="header-main">
        <div className="title-area">
          <LayoutDashboard size={40} className="header-icon" />
          <div>
            <h1>
              Link <span className="text-gradient">Analytics</span>
            </h1>
            <p className="header-subtitle">
              Manage and track your shortened URLs in real-time.
            </p>
          </div>
        </div>
        <Link to="/" className="btn-create-new">
          <Plus size={20} />
          <span>Create New Link</span>
        </Link>
      </div>
    </header>
  );
};

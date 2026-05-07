import { TrendingUp, ShieldCheck, Clock, Activity } from "lucide-react";

interface StatsGridProps {
  stats: {
    total: number;
    active: number;
    expired: number;
    protected: number;
  };
}

export const StatsGrid = ({ stats }: StatsGridProps) => {
  return (
    <div className="stats-grid-4">
      <div className="stat-card-premium glass-card">
        <div className="stat-icon-wrapper blue">
          <TrendingUp size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Total Links</span>
          <span className="stat-value">{stats.total}</span>
        </div>
      </div>
      <div className="stat-card-premium glass-card">
        <div className="stat-icon-wrapper green">
          <ShieldCheck size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Active</span>
          <span className="stat-value">{stats.active}</span>
        </div>
      </div>
      <div className="stat-card-premium glass-card">
        <div className="stat-icon-wrapper orange">
          <Clock size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Expired</span>
          <span className="stat-value">{stats.expired}</span>
        </div>
      </div>
      <div className="stat-card-premium glass-card">
        <div className="stat-icon-wrapper purple">
          <Activity size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-label">Password Protected</span>
          <span className="stat-value">{stats.protected}</span>
        </div>
      </div>
    </div>
  );
};

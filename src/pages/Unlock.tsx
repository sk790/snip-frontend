import { useState } from "react";
import { Shield, Loader2, ArrowRight, Eye, EyeOff, AlertCircle, LogOut, User as UserIcon } from "lucide-react";
import { urlApi } from "../api/urlApi";

interface UnlockProps {
  user: any;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const Unlock = ({ user, onLogout, onOpenAuth }: UnlockProps) => {
  const [unlockPassword, setUnlockPassword] = useState("");
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [unlockError, setUnlockError] = useState("");
  const [isUnlockPasswordVisible, setIsUnlockPasswordVisible] = useState(false);

  const queryParams = new URLSearchParams(window.location.search);
  const unlockCode = queryParams.get("unlock");

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockPassword) return;
    setUnlockLoading(true);
    setUnlockError("");
    try {
      const response = await urlApi.unlock(unlockCode,unlockPassword);
      window.location.href = response.data.originalUrl;
    } catch (err: any) {
      setUnlockError(err.response?.data?.error || "Incorrect password");
    } finally {
      setUnlockLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="auth-header-btn">
        {user ? (
          <div className="user-profile">
            <span className="user-name">{user.name}</span>
            <button onClick={onLogout} className="btn-logout" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button onClick={onOpenAuth} className="btn-login">
            <UserIcon size={18} />
            <span>Login</span>
          </button>
        )}
      </div>

      <header className="header">
        <h1 className="logo-text">
          <Shield size={48} strokeWidth={2.5} />
          Protected Link
        </h1>
        <p className="subtitle">Enter the password to access this URL.</p>
      </header>

      <div className="glass-card">
        <form onSubmit={handleUnlock} className="form-group">
          <div className="input-wrapper">
            <Shield className="input-icon" size={20} />
            <input
              type={isUnlockPasswordVisible ? "text" : "password"}
              className="url-input"
              placeholder="Enter password..."
              value={unlockPassword}
              onChange={(e) => setUnlockPassword(e.target.value)}
              disabled={unlockLoading}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setIsUnlockPasswordVisible(!isUnlockPasswordVisible)}
            >
              {isUnlockPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button
            type="submit"
            className="btn-primary"
            style={{ justifyContent: "center" }}
            disabled={!unlockPassword || unlockLoading}
          >
            {unlockLoading ? <Loader2 className="loading-icon" size={20} /> : <ArrowRight size={20} />}
            Unlock Link
          </button>
        </form>
        {unlockError && (
          <div className="error-message">
            <AlertCircle size={16} />
            {unlockError}
          </div>
        )}
      </div>
    </div>
  );
};

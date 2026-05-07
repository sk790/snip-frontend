import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { Unlock } from "./pages/Unlock";
import { AuthModal } from "./components/AuthModal";
import { ConfirmModal } from "./components/ConfirmModal";
import { Meteors } from "./components/Meteors";
import { AmbientOrbs } from "./components/AmbientOrbs";
import "./index.css";

function App() {
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const isUnlock = queryParams.has("unlock");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setLogoutModalOpen(false);
    window.location.href = "/";
  };

  return (
    <div className="app-main">
      <AmbientOrbs count={3} />
      <Meteors number={40} />
      <Routes>
        <Route
          path="/"
          element={
            isUnlock ? (
              <Unlock
                user={user}
                onLogout={() => setLogoutModalOpen(true)}
                onOpenAuth={() => setShowAuthModal(true)}
              />
            ) : (
              <Home
                user={user}
                onLogout={() => setLogoutModalOpen(true)}
                onOpenAuth={() => setShowAuthModal(true)}
              />
            )
          }
        />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(userData) => {
          setUser(userData);
          setShowAuthModal(false);
        }}
      />

      <ConfirmModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={handleLogout}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        confirmText="Logout"
        type="danger"
      />
    </div>
  );
}

export default App;

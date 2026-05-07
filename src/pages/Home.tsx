import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import { HeroSection } from "../components/home/HeroSection";
import { ShortenForm } from "../components/home/ShortenForm";
import { FeaturesSection } from "../components/home/FeaturesSection";
import {
  HistorySidebar,
  HistoryToggle,
} from "../components/home/HistorySidebar";
import { urlApi } from "../api/urlApi";

interface HomeProps {
  user: any;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const Home = ({ user, onLogout, onOpenAuth }: HomeProps) => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [generateQrCode, setGenerateQrCode] = useState(false);
  const [showCustomLink, setShowCustomLink] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [customUrlCode, setCustomUrlCode] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const [copiedHistoryIndex, setCopiedHistoryIndex] = useState<number | null>(
    null,
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved === null ? true : JSON.parse(saved);
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(340);
  const isResizing = useRef(false);

  useEffect(() => {
    localStorage.setItem("sidebarOpen", JSON.stringify(isSidebarOpen));
  }, [isSidebarOpen]);
  useEffect(() => {
    const fetchUserUrls = async () => {
      if (user) {
        const response = await urlApi.getUrls({});
        setHistory(response.data.urls || []);
      }
    };
    fetchUserUrls();
  }, [user]);

  const handleHistoryCopy = (shortUrl: string, index: number) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedHistoryIndex(index);
    setTimeout(() => setCopiedHistoryIndex(null), 2000);
  };

  const startResizing = useCallback((_: React.MouseEvent) => {
    isResizing.current = true;
    document.body.style.cursor = "ew-resize";
    document.body.style.userSelect = "none";
  }, []);

  const stopResizing = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = "default";
    document.body.style.userSelect = "auto";
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizing.current) {
      const newWidth = e.clientX;
      if (newWidth >= 280 && newWidth <= 800) {
        setSidebarWidth(newWidth);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", resize);
    window.addEventListener("mouseup", stopResizing);
    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [resize, stopResizing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    setError("");
    setShortUrl("");
    setCopied(false);

    try {
      let formattedUrl = url;
      if (!/^https?:\/\//i.test(formattedUrl)) {
        formattedUrl = `https://${formattedUrl}`;
      }

      const response = await urlApi.shorten({
        originalUrl: formattedUrl,
        startDate: showAdvanced ? startDate : undefined,
        expiresAt: showAdvanced ? expiresAt : undefined,
        password: showPassword ? password : undefined,
        customUrlCode: showCustomLink ? customUrlCode : undefined,
        isQr: generateQrCode,
      });
      setShortUrl(response.data.shortUrl);
      if (history.length === 0) setIsSidebarOpen(true);
      setHistory((prev) => [
        {
          originalUrl: formattedUrl,
          shortUrl: response.data.shortUrl,
          urlCode: response.data.urlCode,
          createdAt: new Date(),
        },
        ...prev,
      ]);
    } catch (err: any) {
      setError(
        err.response?.data?.error || "Failed to shorten URL. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className=""
      style={{
        paddingLeft:
          isSidebarOpen && history.length > 0
            ? `calc(${sidebarWidth}px)`
            : "0px",
        width: "100%",
        transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div className="auth-header-btn">
        {user ? (
          <div className="user-profile">
            <Link to="/dashboard" className="btn-dashboard">
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>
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

      <HeroSection />

      <ShortenForm
        url={url}
        setUrl={setUrl}
        handleSubmit={handleSubmit}
        loading={loading}
        showCustomLink={showCustomLink}
        setShowCustomLink={setShowCustomLink}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
        generateQrCode={generateQrCode}
        setGenerateQrCode={setGenerateQrCode}
        startDate={startDate}
        setStartDate={setStartDate}
        expiresAt={expiresAt}
        setExpiresAt={setExpiresAt}
        customUrlCode={customUrlCode}
        setCustomUrlCode={setCustomUrlCode}
        password={password}
        setPassword={setPassword}
        isPasswordVisible={isPasswordVisible}
        setIsPasswordVisible={setIsPasswordVisible}
        error={error}
        shortUrl={shortUrl}
        copyToClipboard={copyToClipboard}
        copied={copied}
      />

      <FeaturesSection />

      <footer className="footer">
        <p>
          &copy; {new Date().getFullYear()} SnipURL. Crafted with ❤️ for
          seamless sharing.
        </p>
      </footer>

      {history.length > 0 && !isSidebarOpen && (
        <HistoryToggle
          historyCount={history.length}
          onClick={() => setIsSidebarOpen(true)}
        />
      )}

      <HistorySidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        history={history}
        sidebarWidth={sidebarWidth}
        startResizing={startResizing}
        handleHistoryCopy={handleHistoryCopy}
        copiedHistoryIndex={copiedHistoryIndex}
        user={user}
        handleDeleteClick={() => {}} // Handle delete if needed
      />
    </div>
  );
};

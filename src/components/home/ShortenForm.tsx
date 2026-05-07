import {
  Loader2,
  Sparkles,
  Link as LinkIcon,
  Shield,
  Calendar,
  QrCode,
  Clock,
  EyeOff,
  Eye,
  AlertCircle,
  Check,
  Copy,
} from "lucide-react";
import DatePicker from "react-datepicker";
import { QRCodeSVG } from "qrcode.react";

interface ShortenFormProps {
  url: string;
  setUrl: (url: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  showCustomLink: boolean;
  setShowCustomLink: (show: boolean) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  showAdvanced: boolean;
  setShowAdvanced: (show: boolean) => void;
  generateQrCode: boolean;
  setGenerateQrCode: (gen: boolean) => void;
  startDate: Date | null;
  setStartDate: (date: Date | null) => void;
  expiresAt: Date | null;
  setExpiresAt: (date: Date | null) => void;
  customUrlCode: string;
  setCustomUrlCode: (code: string) => void;
  password: string;
  setPassword: (pass: string) => void;
  isPasswordVisible: boolean;
  setIsPasswordVisible: (vis: boolean) => void;
  error: string;
  shortUrl: string;
  copyToClipboard: () => void;
  copied: boolean;
}

export const ShortenForm = ({
  url,
  setUrl,
  handleSubmit,
  loading,
  showCustomLink,
  setShowCustomLink,
  showPassword,
  setShowPassword,
  showAdvanced,
  setShowAdvanced,
  generateQrCode,
  setGenerateQrCode,
  startDate,
  setStartDate,
  expiresAt,
  setExpiresAt,
  customUrlCode,
  setCustomUrlCode,
  password,
  setPassword,
  isPasswordVisible,
  setIsPasswordVisible,
  error,
  shortUrl,
  copyToClipboard,
  copied,
}: ShortenFormProps) => {
  return (
    <div className="glass-card">
      <form onSubmit={handleSubmit} className="form-group-horizontal">
        <div className="input-wrapper-horizontal">
          <input
            type="text"
            className="url-input-horizontal"
            placeholder="Paste your URL here... (e.g. https://mysite.com/very-long-page)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="btn-primary-horizontal"
          disabled={!url || loading}
        >
          {loading ? (
            <Loader2 className="loading-icon" size={20} />
          ) : (
            <Sparkles size={20} />
          )}
          Shorten Now
        </button>
      </form>

      <div className="options-grid">
        <div
          className={`option-card ${showCustomLink ? "active" : ""}`}
          onClick={() => setShowCustomLink(!showCustomLink)}
        >
          <div className="option-icon link-icon">
            <LinkIcon size={24} />
          </div>
          <span>Custom Link</span>
        </div>
        <div
          className={`option-card ${showPassword ? "active" : ""}`}
          onClick={() => setShowPassword(!showPassword)}
        >
          <div className="option-icon shield-icon">
            <Shield size={24} />
          </div>
          <span>Password Protection</span>
        </div>
        <div
          className={`option-card ${showAdvanced ? "active" : ""}`}
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <div className="option-icon calendar-icon">
            <Calendar size={24} />
          </div>
          <span>Set Expiration</span>
        </div>
        <div
          className={`option-card ${generateQrCode ? "active" : ""}`}
          onClick={() => setGenerateQrCode(!generateQrCode)}
        >
          <div className="option-icon qr-icon">
            <QrCode size={24} />
          </div>
          <span>Generate QR Code</span>
        </div>
      </div>

      {showAdvanced && (
        <div className="advanced-options">
          <div className="input-wrapper">
            <Clock className="input-icon" size={20} />
            <DatePicker
              selected={startDate}
              onChange={(date: Date | null) => setStartDate(date)}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MMMM d, yyyy h:mm aa"
              placeholderText="Optional: Set a start date and time"
              className="url-input"
              minDate={new Date()}
              disabled={loading}
              isClearable
            />
          </div>

          <div className="input-wrapper">
            <Calendar className="input-icon" size={20} />
            <DatePicker
              selected={expiresAt}
              onChange={(date: Date | null) => setExpiresAt(date)}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MMMM d, yyyy h:mm aa"
              placeholderText="Optional: Set an expiry date and time"
              className="url-input"
              minDate={new Date()}
              disabled={loading}
              isClearable
            />
          </div>
        </div>
      )}

      {showCustomLink && (
        <div className="advanced-options">
          <div className="input-wrapper">
            <LinkIcon className="input-icon" size={20} />
            <div className="url-prefix-container">
              <span className="url-prefix-text">{import.meta.env.VITE_BASE_URL}/</span>
              <input
                type="text"
                className="url-input-prefixed"
                placeholder="my-cool-link"
                value={customUrlCode}
                onChange={(e) => setCustomUrlCode(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>
        </div>
      )}

      {showPassword && (
        <div className="advanced-options">
          <div className="input-wrapper">
            <Shield className="input-icon" size={20} />
            <input
              type={isPasswordVisible ? "text" : "password"}
              className="url-input"
              placeholder="Enter password to protect this link"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            >
              {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {shortUrl && (
        <div className="result-container">
          <h3 className="result-title">Your shortened URL is ready:</h3>
          <div className="short-url-box">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="short-url-link"
            >
              {shortUrl}
            </a>
            <button
              onClick={copyToClipboard}
              className="btn-icon"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check
                  size={20}
                  className="success-message"
                  style={{ margin: 0 }}
                />
              ) : (
                <Copy size={20} />
              )}
            </button>
          </div>
          {copied && (
            <div className="success-message">
              <Check size={14} /> Copied to clipboard!
            </div>
          )}

          {generateQrCode && (
            <div className="qr-code-container">
              <h4 className="qr-title">Scan QR Code</h4>
              <div className="qr-box">
                <QRCodeSVG
                  value={shortUrl}
                  size={150}
                  fgColor="#ffffff"
                  bgColor="transparent"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

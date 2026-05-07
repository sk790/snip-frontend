import { useState } from "react";
import axios from "axios";
import { X, Save, Link as LinkIcon, Shield, Calendar, Clock, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface EditUrlModalProps {
  isOpen: boolean;
  onClose: () => void;
  urlData: any;
  onUpdate: () => void;
}

export const EditUrlModal = ({ isOpen, onClose, urlData, onUpdate }: EditUrlModalProps) => {
  if (!isOpen || !urlData) return null;

  const [url, setUrl] = useState(urlData.originalUrl);
  const [customUrlCode, setCustomUrlCode] = useState(urlData.urlCode);
  const [startDate, setStartDate] = useState<Date | null>(urlData.startDate ? new Date(urlData.startDate) : null);
  const [expiresAt, setExpiresAt] = useState<Date | null>(urlData.expiresAt ? new Date(urlData.expiresAt) : null);
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [generateQrCode, setGenerateQrCode] = useState(urlData.isQr);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:3000/api/urls/${urlData._id}`,
        {
          originalUrl: url,
          customUrlCode,
          startDate,
          expiresAt,
          password: password || undefined,
          isQr: generateQrCode,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onUpdate();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to update URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="analytics-modal glass-card" style={{ maxWidth: "600px" }}>
        <div className="modal-header">
          <h2 style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-light)" }}>
            <Save size={28} /> Edit Link
          </h2>
          <button onClick={onClose} className="btn-icon-small">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-group" style={{ marginTop: "1rem" }}>
          <div className="input-wrapper">
            <LinkIcon className="input-icon" size={20} />
            <input
              type="text"
              className="url-input"
              placeholder="Original URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div className="input-wrapper">
            <LinkIcon className="input-icon" size={20} />
            <div className="url-prefix-container">
              <span className="url-prefix-text">http://localhost:3000/</span>
              <input
                type="text"
                className="url-input-prefixed"
                placeholder="custom-code"
                value={customUrlCode}
                onChange={(e) => setCustomUrlCode(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="input-wrapper">
              <Clock className="input-icon" size={20} />
              <DatePicker
                selected={startDate}
                onChange={(date: Date | null) => setStartDate(date)}
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                placeholderText="Start Date"
                className="url-input"
                isClearable
              />
            </div>
            <div className="input-wrapper">
              <Calendar className="input-icon" size={20} />
              <DatePicker
                selected={expiresAt}
                onChange={(date: Date | null) => setExpiresAt(date)}
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                placeholderText="Expiry Date"
                className="url-input"
                isClearable
              />
            </div>
          </div>

          <div className="input-wrapper">
            <Shield className="input-icon" size={20} />
            <input
              type={isPasswordVisible ? "text" : "password"}
              className="url-input"
              placeholder="Update Password (leave blank to keep current)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            >
              {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="options-toggle">
            <label className="toggle-label">
              <input
                type="checkbox"
                className="toggle-checkbox"
                checked={generateQrCode}
                onChange={(e) => setGenerateQrCode(e.target.checked)}
              />
              <span>Update QR Code</span>
            </label>
          </div>

          {error && <div className="error-message"><AlertCircle size={16} /> {error}</div>}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "1rem", justifyContent: "center" }}
            disabled={loading}
          >
            {loading ? <Loader2 className="loading-icon" size={20} /> : <Save size={20} />}
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

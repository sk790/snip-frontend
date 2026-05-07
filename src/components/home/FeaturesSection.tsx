import { Shield, Clock, QrCode } from "lucide-react";

export const FeaturesSection = () => {
  return (
    <div className="features-section">
      <div className="feature-item">
        <div className="feature-icon">
          <Shield size={28} />
        </div>
        <h3>Secure & Private</h3>
        <p>
          Protect your links with robust passwords to ensure only authorized
          users can access your shared content.
        </p>
      </div>
      <div className="feature-item">
        <div className="feature-icon">
          <Clock size={28} />
        </div>
        <h3>Time-Bound Links</h3>
        <p>
          Set precise start and expiration dates for your campaigns. Control
          exactly when your audience can click.
        </p>
      </div>
      <div className="feature-item">
        <div className="feature-icon">
          <QrCode size={28} />
        </div>
        <h3>Instant QR Codes</h3>
        <p>
          Generate highly scannable QR codes for your short links instantly.
          Perfect for offline marketing and print.
        </p>
      </div>
    </div>
  );
};

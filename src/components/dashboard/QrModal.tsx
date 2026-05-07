import { X, QrCode, Download } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export const QrModal = ({ isOpen, onClose, url }: QrModalProps) => {
  if (!isOpen) return null;

  const downloadQR = () => {
    const svg = document.querySelector(".qr-modal-content svg") as SVGElement;
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "qr-code.png";
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 2000 }}>
      <div
        className="modal-content glass-card qr-modal-content"
        style={{ maxWidth: "400px", textAlign: "center", padding: "2.5rem" }}
      >
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div
          className="qr-header"
          style={{
            marginBottom: "2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <div
            className="qr-icon-wrapper"
            style={{
              width: "60px",
              height: "60px",
              background: "rgba(102, 252, 241, 0.1)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--primary)",
              marginBottom: "0.5rem",
            }}
          >
            <QrCode size={32} />
          </div>
          <h2 style={{ fontSize: "1.5rem", margin: 0 }}>QR Code</h2>
          <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>
            Scan to open the shortened link
          </p>
        </div>

        <div
          className="qr-display-area"
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "20px",
            display: "inline-block",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            marginBottom: "2rem",
          }}
        >
          <QRCodeSVG
            value={url}
            size={200}
            level="H"
            includeMargin={true}
            imageSettings={{
              src: "/logo.png",
              x: undefined,
              y: undefined,
              height: 24,
              width: 24,
              excavate: true,
            }}
          />
        </div>

        <div className="qr-actions" style={{ display: "grid", gap: "1rem" }}>
          <button
            onClick={downloadQR}
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center" }}
          >
            <Download size={20} /> Download PNG
          </button>
          <p
            style={{
              fontSize: "0.8rem",
              opacity: 0.5,
              wordBreak: "break-all",
              marginTop: "0.5rem",
            }}
          >
            {url}
          </p>
        </div>
      </div>
    </div>
  );
};

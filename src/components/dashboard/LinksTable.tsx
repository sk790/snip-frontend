import {
  Check,
  Copy,
  ShieldCheck,
  Clock,
  QrCode,
  Edit3,
  TrendingUp,
  Calendar,
  Activity,
  ExternalLink,
  Trash2,
} from "lucide-react";

interface LinksTableProps {
  urls: any[];
  copiedIndex: number | null;
  handleCopy: (shortUrl: string, index: number) => void;
  setQrModalUrl: (url: string) => void;
  setQrModalOpen: (open: boolean) => void;
  setAnalyticsCode: (code: string) => void;
  handleDeleteClick: (id: string) => void;
  handleEditClick: (url: any) => void;
}

export const LinksTable = ({
  urls,
  copiedIndex,
  handleCopy,
  setQrModalUrl,
  setQrModalOpen,
  setAnalyticsCode,
  handleDeleteClick,
  handleEditClick,
}: LinksTableProps) => {
  return (
    <div className="table-wrapper">
      <table className="premium-table">
        <thead>
          <tr>
            <th>Original URL</th>
            <th>Short Code</th>
            <th>Type</th>
            <th>Clicks</th>
            <th>Status</th>
            <th>Created At</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((url, index) => {
            const isExpired =
              url.expiresAt && new Date(url.expiresAt) < new Date();
            return (
              <tr key={url._id}>
                <td className="url-td">
                  <div className="url-display" title={url.originalUrl}>
                    {url.originalUrl}
                  </div>
                </td>
                <td>
                  <div className="code-display">
                    <code>{url.urlCode}</code>
                    <button
                      onClick={() => handleCopy(url.shortUrl, index)}
                      className="btn-copy-mini"
                    >
                      {copiedIndex === index ? (
                        <Check size={14} className="text-success" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </div>
                </td>
                <td>
                  <div
                    className="type-tags"
                    style={{
                      display: "flex",
                      gap: "6px",
                      flexWrap: "wrap",
                    }}
                  >
                    {url.password && (
                      <span
                        className="type-tag"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          background: "rgba(168, 85, 247, 0.1)",
                          color: "#a855f7",
                          padding: "2px 8px",
                          borderRadius: "6px",
                          fontSize: "0.7rem",
                          fontWeight: "600",
                          border: "1px solid rgba(168, 85, 247, 0.2)",
                        }}
                      >
                        <ShieldCheck size={12} /> PROTECTED
                      </span>
                    )}
                    {url.expiresAt && (
                      <span
                        className="type-tag"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          background: "rgba(249, 115, 22, 0.1)",
                          color: "#f97316",
                          padding: "2px 8px",
                          borderRadius: "6px",
                          fontSize: "0.7rem",
                          fontWeight: "600",
                          border: "1px solid rgba(249, 115, 22, 0.2)",
                        }}
                      >
                        <Clock size={12} /> EXPIRY
                      </span>
                    )}
                    {url.isQr && (
                      <span
                        className="type-tag"
                        onClick={() => {
                          setQrModalUrl(url.shortUrl);
                          setQrModalOpen(true);
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          background: "rgba(34, 197, 94, 0.1)",
                          color: "#22c55e",
                          padding: "2px 8px",
                          borderRadius: "6px",
                          fontSize: "0.7rem",
                          fontWeight: "600",
                          border: "1px solid rgba(34, 197, 94, 0.2)",
                          cursor: "pointer",
                        }}
                        title="Click to view QR Code"
                      >
                        <QrCode size={12} /> QR
                      </span>
                    )}
                    {url.isCustom && (
                      <span
                        className="type-tag"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          background: "rgba(236, 72, 153, 0.1)",
                          color: "#ec4899",
                          padding: "2px 8px",
                          borderRadius: "6px",
                          fontSize: "0.7rem",
                          fontWeight: "600",
                          border: "1px solid rgba(236, 72, 153, 0.2)",
                        }}
                      >
                        <Edit3 size={12} /> CUSTOM
                      </span>
                    )}
                    {!url.password &&
                      !url.expiresAt &&
                      !url.isQr &&
                      !url.isCustom && (
                        <span
                          className="type-tag"
                          style={{
                            background: "rgba(255, 255, 255, 0.05)",
                            color: "rgba(255, 255, 255, 0.4)",
                            padding: "2px 8px",
                            borderRadius: "6px",
                            fontSize: "0.7rem",
                            fontWeight: "600",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                          }}
                        >
                          NORMAL
                        </span>
                      )}
                  </div>
                </td>
                <td>
                  <div
                    className="clicks-display"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontWeight: "600",
                    }}
                  >
                    <TrendingUp size={14} className="text-primary" />
                    {url.clicks || 0}
                  </div>
                </td>
                <td>
                  <span
                    className={`status-badge ${isExpired ? "expired" : "active"}`}
                  >
                    {isExpired ? "Expired" : "Active"}
                  </span>
                </td>
                <td>
                  <div className="date-display">
                    <Calendar size={14} />
                    {new Date(url.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td style={{ textAlign: "right" }}>
                  <div className="actions-row">
                    <button
                      onClick={() => setAnalyticsCode(url.urlCode)}
                      className="btn-action"
                      title="View Analytics"
                    >
                      <Activity size={18} />
                    </button>
                    <button
                      onClick={() => handleEditClick(url)}
                      className="btn-action"
                      title="Edit Link"
                    >
                      <Edit3 size={18} />
                    </button>
                    <a
                      href={url.shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-action"
                      title="Open Link"
                    >
                      <ExternalLink size={18} />
                    </a>
                    <button
                      onClick={() => handleDeleteClick(url._id)}
                      className="btn-action btn-delete"
                      title="Delete Link"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

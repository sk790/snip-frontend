import { X, Copy, Check, Trash2, History } from "lucide-react";

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  history: any[];
  sidebarWidth: number;
  startResizing: (e: React.MouseEvent) => void;
  handleHistoryCopy: (shortUrl: string, index: number) => void;
  copiedHistoryIndex: number | null;
  user: any;
  handleDeleteClick: (id: string) => void;
}

export const HistorySidebar = ({
  isOpen,
  onClose,
  history,
  sidebarWidth,
  startResizing,
  handleHistoryCopy,
  copiedHistoryIndex,
  user,
  handleDeleteClick,
}: HistorySidebarProps) => {
  if (!isOpen || history.length === 0) return null;

  return (
    <aside className="history-sidebar" style={{ width: `${sidebarWidth}px` }}>
      <div className="sidebar-resizer" onMouseDown={startResizing} />
      <div className="history-header">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <h3>Recent Links</h3>
          <span className="history-badge">{history.length}</span>
        </div>
        <button
          className="btn-icon-small"
          onClick={onClose}
          title="Close Sidebar"
        >
          <X size={20} />
        </button>
      </div>
      <div className="history-list">
        {history.map((item, index) => (
          <div key={index} className="history-item">
            <p className="history-original" title={item.originalUrl}>
              {item.originalUrl.length > 30
                ? item.originalUrl.substring(0, 30) + "..."
                : item.originalUrl}
            </p>
            <div className="history-short-row">
              <a
                href={item.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="history-short-link"
              >
                {item.shortUrl}
              </a>
              <button
                onClick={() => handleHistoryCopy(item.shortUrl, index)}
                className={`history-copy-btn ${copiedHistoryIndex === index ? "copied" : ""}`}
                title="Copy"
              >
                {copiedHistoryIndex === index ? (
                  <Check
                    size={16}
                    className="success-message"
                    style={{ margin: 0 }}
                  />
                ) : (
                  <Copy size={16} />
                )}
              </button>
              {user && item._id && (
                <button
                  onClick={() => handleDeleteClick(item._id)}
                  className="history-copy-btn"
                  title="Delete Link"
                  style={{
                    marginLeft: "4px",
                    color: "var(--error)",
                  }}
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export const HistoryToggle = ({
  historyCount,
  onClick,
}: {
  historyCount: number;
  onClick: () => void;
}) => {
  return (
    <button className="history-toggle-btn" onClick={onClick} title="Open History">
      <History size={24} />
      <span key={historyCount} className="history-toggle-badge badge-bounce">
        {historyCount}
      </span>
    </button>
  );
};

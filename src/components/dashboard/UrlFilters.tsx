import { Search, ChevronDown } from "lucide-react";
import { RefObject } from "react";

interface UrlFiltersProps {
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  typeFilter: string;
  setTypeFilter: (type: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  isTypeDropdownOpen: boolean;
  setIsTypeDropdownOpen: (open: boolean) => void;
  typeDropdownRef: RefObject<HTMLDivElement>;
}

export const UrlFilters = ({
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
  searchTerm,
  setSearchTerm,
  isTypeDropdownOpen,
  setIsTypeDropdownOpen,
  typeDropdownRef,
}: UrlFiltersProps) => {
  return (
    <div className="container-header">
      <h2 className="section-title">My Links</h2>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div
          className="filter-group-premium"
          style={{
            display: "flex",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "12px",
            padding: "4px",
          }}
        >
          {["all", "active", "expired"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                background:
                  statusFilter === status ? "var(--primary)" : "transparent",
                color: statusFilter === status ? "black" : "white",
                cursor: "pointer",
                fontWeight: "600",
                transition: "0.3s",
              }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div
          className="custom-select-container"
          ref={typeDropdownRef}
          style={{ width: "160px", margin: 0 }}
        >
          <div
            className="custom-select-trigger"
            onClick={() => setIsTypeDropdownOpen(!isTypeDropdownOpen)}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "10px 16px",
            }}
          >
            <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>
              {typeFilter === "all"
                ? "All Types"
                : typeFilter.charAt(0).toUpperCase() + typeFilter.slice(1)}
            </span>
            <ChevronDown
              size={16}
              style={{
                transform: isTypeDropdownOpen
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
                transition: "0.3s",
                opacity: 0.5,
              }}
            />
          </div>
          {isTypeDropdownOpen && (
            <div
              className="custom-select-options"
              style={{
                width: "100%",
                top: "calc(100% + 8px)",
                zIndex: 100,
              }}
            >
              {[
                { value: "all", label: "All Types" },
                { value: "protected", label: "Protected" },
                { value: "expiry", label: "With Expiry" },
                { value: "qr", label: "QR Links" },
                { value: "custom", label: "Custom Links" },
                { value: "normal", label: "Normal" },
              ].map((opt) => (
                <div
                  key={opt.value}
                  className={`custom-select-option ${typeFilter === opt.value ? "active" : ""}`}
                  onClick={() => {
                    setTypeFilter(opt.value);
                    setIsTypeDropdownOpen(false);
                  }}
                  style={{ padding: "10px 16px", fontSize: "0.9rem" }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="search-bar-premium">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search links by URL or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

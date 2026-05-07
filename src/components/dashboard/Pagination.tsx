import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { RefObject } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  limit: number;
  setLimit: (limit: number) => void;
  setCurrentPage: (page: number | ((prev: number) => number)) => void;
  isLimitDropdownOpen: boolean;
  setIsLimitDropdownOpen: (open: boolean) => void;
  dropdownRef: RefObject<HTMLDivElement>;
}

export const Pagination = ({
  currentPage,
  totalPages,
  limit,
  setLimit,
  setCurrentPage,
  isLimitDropdownOpen,
  setIsLimitDropdownOpen,
  dropdownRef,
}: PaginationProps) => {
  return (
    <div
      className="pagination-premium"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        marginTop: "2rem",
        paddingBottom: "1rem",
      }}
    >
      <div
        className="pagination-info"
        style={{
          color: "rgba(255,255,255,0.4)",
          fontSize: "0.85rem",
          display: "flex",
          alignItems: "center",
          gap: "2rem",
        }}
      >
        <span>
          Showing Page {currentPage} of {totalPages || 1}
        </span>

        <div style={{ position: "relative" }} ref={dropdownRef}>
          <button
            onClick={() => setIsLimitDropdownOpen(!isLimitDropdownOpen)}
            className="custom-select-trigger"
            style={{
              background: "rgba(255,255,255,0.05)",
              color: "var(--primary)",
              border: "1px solid rgba(102, 252, 241, 0.2)",
              borderRadius: "10px",
              padding: "6px 16px",
              display: "flex",
              alignItems: "center",
              gap: "0.8rem",
              cursor: "pointer",
              fontWeight: "700",
              transition: "all 0.3s ease",
              minWidth: "80px",
              justifyContent: "space-between",
            }}
          >
            <span>{limit}</span>
            <ChevronDown
              size={14}
              style={{
                transform: isLimitDropdownOpen
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
                transition: "0.3s",
              }}
            />
          </button>

          {isLimitDropdownOpen && (
            <div
              style={{
                position: "absolute",
                bottom: "calc(100% + 10px)",
                background: "#1a1d23",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "14px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                zIndex: 1000,
                overflow: "hidden",
                animation: "fadeInUp 0.2s ease-out",
                backdropFilter: "blur(20px)",
              }}
            >
              {[5, 10, 20, 50, 100].map((val) => (
                <div
                  key={val}
                  onClick={() => {
                    setLimit(val);
                    setIsLimitDropdownOpen(false);
                  }}
                  className={`custom-select-option ${limit === val ? "active" : ""}`}
                >
                  {val}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <button
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="btn-pagination"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="page-numbers">
          {[...Array(totalPages || 1)].map((_, i) => {
            const pageNum = i + 1;
            // Basic logic to show only few page numbers
            if (
              pageNum === 1 ||
              pageNum === totalPages ||
              (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
            ) {
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`btn-page ${currentPage === pageNum ? "active" : ""}`}
                >
                  {pageNum}
                </button>
              );
            } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
              return (
                <span key={pageNum} className="pagination-ellipsis">
                  ...
                </span>
              );
            }
            return null;
          })}
        </div>

        <button
          onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages || totalPages === 0}
          className="btn-pagination"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

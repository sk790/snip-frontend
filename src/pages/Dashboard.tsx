import { useEffect, useState, useRef } from "react";
import { AlertCircle } from "lucide-react";
import { AnalyticsModal } from "../components/AnalyticsModal";
import { ConfirmModal } from "../components/ConfirmModal";
import { AmbientOrbs } from "../components/AmbientOrbs";
import { DashboardNav } from "../components/dashboard/DashboardNav";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { StatsGrid } from "../components/dashboard/StatsGrid";
import { UrlFilters } from "../components/dashboard/UrlFilters";
import { LinksTable } from "../components/dashboard/LinksTable";
import { Pagination } from "../components/dashboard/Pagination";
import { QrModal } from "../components/dashboard/QrModal";
import { EditUrlModal } from "../components/dashboard/EditUrlModal";
import { urlApi } from "../api/urlApi";

export const Dashboard = () => {
  const [urls, setUrls] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [analyticsCode, setAnalyticsCode] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [backendStats, setBackendStats] = useState({
    total: 0,
    active: 0,
    expired: 0,
    protected: 0,
  });
  const [limit, setLimit] = useState(10);
  const [isLimitDropdownOpen, setIsLimitDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrModalUrl, setQrModalUrl] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingUrl, setEditingUrl] = useState<any>(null);
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);
  const typeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsLimitDropdownOpen(false);
      }
      if (
        typeDropdownRef.current &&
        !typeDropdownRef.current.contains(event.target as Node)
      ) {
        setIsTypeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchUrls = async () => {
    setLoading(true);
    const data = await urlApi.getUrls({
      status: statusFilter === "all" ? "" : statusFilter,
      search: searchTerm,
      type: typeFilter === "all" ? "" : typeFilter,
      page: currentPage,
      limit: limit,
    });
    setUrls(data.data.urls);
    setTotalPages(data.data.pages);
    setBackendStats(data.data.stats);
    setLoading(false);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));

    const timeoutId = setTimeout(() => {
      fetchUrls();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [statusFilter, searchTerm, currentPage, limit, typeFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, searchTerm, limit, typeFilter]);

  const handleCopy = (shortUrl: string, index: number) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDeleteClick = (id: string) => {
    setDeletingId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    setIsDeleting(true);
    await urlApi.deleteUrl(deletingId);
    setUrls((prev) => prev.filter((u) => u._id !== deletingId));
    setDeleteModalOpen(false);
    setDeletingId(null);
    setIsDeleting(false);
  };

  const handleLogoutClick = () => {
    setLogoutModalOpen(true);
  };

  const handleEditClick = (url: any) => {
    setEditingUrl(url);
    setEditModalOpen(true);
  };

  const handleUpdate = () => {
    fetchUrls();
  };

  const confirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLogoutModalOpen(false);
    window.location.href = "/";
  };

  return (
    <div className="dashboard-page">
      <AmbientOrbs count={2} />

      <div className="dashboard-content">
        <DashboardNav user={user} onLogout={handleLogoutClick} />

        <DashboardHeader />

        <StatsGrid stats={backendStats} />

        <div className="links-container-full glass-card">
          <UrlFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            isTypeDropdownOpen={isTypeDropdownOpen}
            setIsTypeDropdownOpen={setIsTypeDropdownOpen}
            typeDropdownRef={typeDropdownRef}
          />

          {loading ? (
            <div className="loading-state-full">
              <div className="spinner-large"></div>
              <span>Fetching your data...</span>
            </div>
          ) : urls.length === 0 ? (
            <div className="empty-state-full">
              <AlertCircle size={48} className="empty-icon" />
              <p>
                {searchTerm
                  ? "No results found for your search."
                  : "You haven't created any links yet."}
              </p>
            </div>
          ) : (
            <LinksTable
              urls={urls}
              copiedIndex={copiedIndex}
              handleCopy={handleCopy}
              setQrModalUrl={setQrModalUrl}
              setQrModalOpen={setQrModalOpen}
              setAnalyticsCode={setAnalyticsCode}
              handleDeleteClick={handleDeleteClick}
              handleEditClick={handleEditClick}
            />
          )}

          {urls.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              limit={limit}
              setLimit={setLimit}
              setCurrentPage={setCurrentPage}
              isLimitDropdownOpen={isLimitDropdownOpen}
              setIsLimitDropdownOpen={setIsLimitDropdownOpen}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
      </div>

      <EditUrlModal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setEditingUrl(null);
        }}
        urlData={editingUrl}
        onUpdate={handleUpdate}
      />

      <AnalyticsModal
        isOpen={!!analyticsCode}
        onClose={() => setAnalyticsCode(null)}
        urlCode={analyticsCode || ""}
      />

      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Link"
        message="Are you sure you want to delete this link? This action cannot be undone and all analytics data will be lost."
        confirmText={isDeleting ? "Deleting..." : "Delete Link"}
        type="danger"
      />

      <ConfirmModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={confirmLogout}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        confirmText="Logout"
        type="danger"
      />

      <QrModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        url={qrModalUrl}
      />
    </div>
  );
};

import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { 
  Lightbulb, 
  Search, 
  ExternalLink, 
  Eye, 
  Trash2, 
  X, 
  User, 
  Mail,
  Tag,
  Link as LinkIcon, 
  MessageSquareQuote
} from "lucide-react";
import { INITIAL_ARTICLE_REQUESTS } from "../../data/adminData";

const STATUS_OPTIONS = ["All", "Pending Review", "Approved", "In Research", "Published"];

const getStatusBadge = (status) => {
  switch (status) {
    case "Approved":
      return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
    case "In Research":
      return "bg-purple-500/10 text-purple-400 border-purple-500/30";
    case "Published":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    case "Pending Review":
    default:
      return "bg-amber-500/10 text-amber-400 border-amber-500/30";
  }
};

export default function AdminArticleRequests() {
  const [requests, setRequests] = useState(INITIAL_ARTICLE_REQUESTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Close modal when pressing Escape & prevent body background scrolling
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedRequest(null);
    };

    if (selectedRequest) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedRequest]);

  const filteredRequests = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return requests.filter((req) => {
      const matchesSearch =
        req.courseName.toLowerCase().includes(term) ||
        req.topicArea.toLowerCase().includes(term) ||
        req.userName.toLowerCase().includes(term) ||
        req.userEmail.toLowerCase().includes(term) ||
        req.message.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" || req.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this community request?")) {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      if (selectedRequest?.id === id) {
        setSelectedRequest(null);
      }
    }
  };

  const handleUpdateStatus = (id, newStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    if (selectedRequest?.id === id) {
      setSelectedRequest((prev) => ({ ...prev, status: newStatus }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-orange-400" />
            Community Article Requests
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Review topics and technical questions suggested by platform learners.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-[#111115] border border-white/10 text-gray-300">
            Total Requests: <strong className="text-white">{requests.length}</strong>
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by topic, area, user name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111115] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                statusFilter === status
                  ? "bg-orange-500 text-white font-bold shadow-sm"
                  : "bg-[#111115] border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Requests List Table */}
      <div className="bg-[#111115] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-16 px-4">
            <Lightbulb className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-white mb-1">No Requests Found</h3>
            <p className="text-xs text-gray-400">
              There are currently no community topic requests matching your filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-[#18181f] text-[10px] uppercase font-bold text-gray-400 tracking-wider border-b border-white/10">
                <tr>
                  <th className="py-3.5 px-4">Article / Topic Name</th>
                  <th className="py-3.5 px-4">Topic Area</th>
                  <th className="py-3.5 px-4">User Name</th>
                  <th className="py-3.5 px-4">User Email ID</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRequests.map((req) => (
                  <tr
                    key={req.id}
                    className="hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="py-4 px-4 font-semibold text-white max-w-[280px]">
                      <div className="line-clamp-2 leading-relaxed">
                        {req.courseName}
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-300">
                        <Tag className="w-3 h-3 text-orange-400 shrink-0" />
                        <span>{req.topicArea}</span>
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap font-medium text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-[10px] font-bold text-orange-400 shrink-0">
                          {req.userName.charAt(0)}
                        </div>
                        <span className="truncate max-w-[140px]">{req.userName}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap text-gray-400">
                      <span className="inline-flex items-center gap-1.5 text-xs text-gray-300">
                        <Mail className="w-3.5 h-3.5 text-orange-400/80 shrink-0" />
                        <span>{req.userEmail}</span>
                      </span>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold border ${getStatusBadge(req.status)}`}>
                        {req.status}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(req)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/25 hover:bg-orange-500 hover:text-white text-orange-400 font-semibold transition-all cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(req.id)}
                          title="Delete Request"
                          className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/10 hover:text-red-400 text-gray-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: View Request & Message Details */}
      {selectedRequest && createPortal(
        <RequestDetailModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onUpdateStatus={handleUpdateStatus}
        />,
        document.body
      )}
    </div>
  );
}

// Dedicated Modal Subcomponent
function RequestDetailModal({ request, onClose, onUpdateStatus }) {
  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 pt-24 sm:pt-28 pb-8 bg-black/85 backdrop-blur-md overflow-y-auto transition-opacity"
      onClick={onClose}
    >
      <div 
        className="bg-[#111116] border border-white/15 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Orange Accent Stripe */}
        <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400" />

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#16161d]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm font-bold text-white">Community Article Request Details</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadge(request.status)}`}>
                  {request.status}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5 flex items-center gap-2">
                <span>Submitted on {request.submittedDate}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-red-500/15 text-gray-400 hover:text-red-400 border border-white/10 transition-colors cursor-pointer"
            title="Close Modal (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Requested By User & Metadata */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Requested Article / Topic
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white mt-1 leading-snug">
                  {request.courseName}
                </h4>
              </div>

              {/* User Profile Card */}
              <div className="p-3.5 rounded-xl bg-[#17171e] border border-white/5 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Requested By Learner
                </span>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center font-bold text-orange-400 text-sm shrink-0">
                    {request.userName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {request.userName}
                    </div>
                    <div className="text-[11px] text-gray-400 flex items-center gap-1 truncate mt-0.5">
                      <Mail className="w-3 h-3 text-gray-500 shrink-0" />
                      <span className="truncate">{request.userEmail}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 space-y-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Topic Area / Category
                    </span>
                    <p className="text-xs text-gray-200 font-medium flex items-center gap-1.5 mt-0.5">
                      <Tag className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span>{request.topicArea}</span>
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Reference Link / Resource
                    </span>
                    {request.courseLink ? (
                      <a
                        href={request.courseLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1 mt-0.5 truncate hover:underline"
                      >
                        <LinkIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{request.courseLink}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 ml-0.5" />
                      </a>
                    ) : (
                      <p className="text-xs text-gray-500 mt-0.5">No reference link provided</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Status Switcher Buttons */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                Update Request Status
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {["Pending Review", "Approved", "In Research", "Published"].map((status) => (
                  <button
                    type="button"
                    key={status}
                    onClick={() => onUpdateStatus(request.id, status)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer text-center ${
                      request.status === status
                        ? "bg-orange-500 text-white font-bold shadow-md shadow-orange-500/20"
                        : "bg-[#17171e] hover:bg-white/5 text-gray-400 hover:text-white border border-white/5"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Full Learner Message */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div className="h-full flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5 mb-1.5">
                <MessageSquareQuote className="w-4 h-4" />
                Why this article? (Learner Note / Requirements)
              </span>
              <div className="p-4 rounded-xl bg-[#17171e] border border-white/10 text-xs sm:text-[13px] text-gray-200 leading-relaxed italic flex-1">
                "{request.message}"
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/5">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

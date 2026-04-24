import axios from "axios";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EditJob from "./EditJob";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [editJobId, setEditJobId] = useState(null);

  useEffect(() => { fetchJobs(); }, []);

  async function fetchJobs() {
    setLoading(true);
    try {
      const r = await axios.get("http://localhost:4001/jobs");
      setJobs(r.data.jobs || []);
    } catch {
      toast.error("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      const r = await axios.delete(`http://localhost:4001/jobs/${id}`);
      toast.success(r.data.msg || "Deleted");
      fetchJobs();
    } catch (e) {
      toast.error(e.response?.data?.msg || "Failed to delete");
    }
  }

  const filtered = jobs.filter(job => {
    const q = search.toLowerCase();
    const matchSearch =
      job.companyName.toLowerCase().includes(q) ||
      job.role.toLowerCase().includes(q) ||
      (job.candidateName && job.candidateName.toLowerCase().includes(q));
    const matchStatus = statusFilter === "All" || job.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusClass = (s) =>
    s === "Applied" ? "applied" : s === "Interview" ? "interview" : s === "Rejected" ? "rejected" : "selected";

  return (
    <div className="jt-page">
      <ToastContainer position="top-right" theme="dark" />
      <div className="jt-page-inner">

        <div className="jt-page-header">
          <div>
            <h1 className="jt-page-title">Applications</h1>
            <p className="jt-page-sub">
              {filtered.length} of {jobs.length} application{jobs.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="jt-toolbar">
          <div className="jt-search-wrap">
            <span className="jt-search-icon">🔍</span>
            <input
              className="jt-input jt-search-input"
              type="text"
              placeholder="Search company, role or candidate…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="jt-select"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>
        </div>

        {/* Cards */}
        <div className="jt-cards-grid">
          {loading ? (
            <div className="jt-loading"><div className="jt-spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="jt-empty">
              <div className="jt-empty-icon">📭</div>
              <p>{search || statusFilter !== "All" ? "No results match your filters." : "No applications yet."}</p>
            </div>
          ) : (
            filtered.map(job => (
              <div className="jt-card" key={job._id}>
                <div className="jt-card-header">
                  <div>
                    <p className="jt-card-company">{job.companyName}</p>
                    <p className="jt-card-role">{job.role}</p>
                  </div>
                  <span className={`jt-badge ${statusClass(job.status)}`}>{job.status}</span>
                </div>

                <div className="jt-card-meta">
                  <div className="jt-meta-item">
                    <span className="jt-meta-key">Location</span>
                    <span className="jt-meta-val">{job.location || "—"}</span>
                  </div>
                  <div className="jt-meta-item">
                    <span className="jt-meta-key">Salary</span>
                    <span className="jt-meta-val">{job.salary ? `${Number(job.salary).toLocaleString()}` : "—"}</span>
                  </div>
                  <div className="jt-meta-item">
                    <span className="jt-meta-key">Applied</span>
                    <span className="jt-meta-val">
                      {job.appliedDate ? new Date(job.appliedDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                    </span>
                  </div>
                  <div className="jt-meta-item">
                    <span className="jt-meta-key">Type</span>
                    <span className="jt-meta-val">{job.jobType || "—"}</span>
                  </div>
                  {job.hrName && (
                    <div className="jt-meta-item">
                      <span className="jt-meta-key">HR</span>
                      <span className="jt-meta-val">{job.hrName}</span>
                    </div>
                  )}
                  {job.source && (
                    <div className="jt-meta-item">
                      <span className="jt-meta-key">Source</span>
                      <span className="jt-meta-val">{job.source}</span>
                    </div>
                  )}
                </div>

                {job.candidateName && (
                  <div style={{ background:"var(--color-surface-2)", border:"1px solid var(--color-border)", borderRadius:"var(--radius-sm)", padding:"10px 12px", marginBottom:12 }}>
                    <div style={{ fontSize:11, color:"var(--color-text-3)", textTransform:"uppercase", letterSpacing:"0.5px", fontWeight:600, marginBottom:4 }}>Candidate</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"var(--color-text)" }}>{job.candidateName}</div>
                    {job.candidatePhone && <div style={{ fontSize:12, color:"var(--color-text-3)", marginTop:2 }}>{job.candidatePhone}</div>}
                    {job.candidateEmail && <div style={{ fontSize:12, color:"var(--color-text-3)", marginTop:2 }}>{job.candidateEmail}</div>}
                  </div>
                )}

                {job.notes && (
                  <p className="jt-card-notes">{job.notes}</p>
                )}

                <div className="jt-card-actions">
                  <button className="jt-btn jt-btn-warning jt-btn-sm" style={{ flex: 1 }}
                    onClick={() => setEditJobId(job._id)}>
                    Edit
                  </button>
                  <button className="jt-btn jt-btn-danger jt-btn-sm" style={{ flex: 1 }}
                    onClick={() => handleDelete(job._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {editJobId && (
          <EditJob
            jobId={editJobId}
            onClose={() => setEditJobId(null)}
            onUpdated={fetchJobs}
          />
        )}
      </div>
    </div>
  );
}

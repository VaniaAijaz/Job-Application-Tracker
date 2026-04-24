import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:4001/jobs")
      .then(r => setJobs(r.data.jobs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total     = jobs.length;
  const applied   = jobs.filter(j => j.status === "Applied").length;
  const interview = jobs.filter(j => j.status === "Interview").length;
  const rejected  = jobs.filter(j => j.status === "Rejected").length;
  const selected  = jobs.filter(j => j.status === "Selected").length;

  const pct = (n) => total > 0 ? Math.round((n / total) * 100) : 0;

  const stats = [
    { key: "total",     label: "Total",     value: total,     icon: "▣" },
    { key: "applied",   label: "Applied",   value: applied,   icon: "↑" },
    { key: "interview", label: "Interview", value: interview, icon: "◈" },
    { key: "rejected",  label: "Rejected",  value: rejected,  icon: "✕" },
    { key: "selected",  label: "Selected",  value: selected,  icon: "✓" },
  ];

  const progress = [
    { label: "Applied",   value: applied,   color: "#3b82f6" },
    { label: "Interview", value: interview, color: "#f59e0b" },
    { label: "Rejected",  value: rejected,  color: "#ef4444" },
    { label: "Selected",  value: selected,  color: "#10b981" },
  ];

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const statusClass = (s) =>
    s === "Applied" ? "applied" : s === "Interview" ? "interview" : s === "Rejected" ? "rejected" : "selected";

  if (loading) {
    return (
      <div className="jt-page">
        <div className="jt-page-inner">
          <div className="jt-loading"><div className="jt-spinner" /></div>
        </div>
      </div>
    );
  }

  return (
    <div className="jt-page">
      <div className="jt-page-inner">

        <div className="jt-page-header">
          <div>
            <h1 className="jt-page-title">Overview</h1>
            <p className="jt-page-sub">
              {total === 0 ? "No applications yet — add your first one." : `Tracking ${total} application${total !== 1 ? "s" : ""}`}
            </p>
          </div>
          <button className="jt-btn jt-btn-primary" onClick={() => navigate("/add-job")}>
            + Add Application
          </button>
        </div>

        {/* Stat cards */}
        <div className="jt-stats-grid">
          {stats.map(s => (
            <div className={`jt-stat-card ${s.key}`} key={s.key}>
              <div className="jt-stat-icon">{s.icon}</div>
              <div className="jt-stat-value">{s.value}</div>
              <div className="jt-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress breakdown */}
        {total > 0 && (
          <div className="jt-progress-section">
            <p className="jt-section-title">Breakdown</p>
            {progress.map(p => (
              <div className="jt-progress-row" key={p.label}>
                <span className="jt-progress-label">{p.label}</span>
                <div className="jt-progress-bar-wrap">
                  <div
                    className="jt-progress-bar-fill"
                    style={{ width: `${pct(p.value)}%`, background: p.color }}
                  />
                </div>
                <span className="jt-progress-count">{p.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Recent activity */}
        {recentJobs.length > 0 && (
          <div className="jt-progress-section">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <p className="jt-section-title" style={{ margin: 0 }}>Recent Activity</p>
              <button className="jt-btn jt-btn-ghost jt-btn-sm" onClick={() => navigate("/jobs")}>
                View all →
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {recentJobs.map(job => (
                <div key={job._id} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid var(--color-border)",
                  gap: 12
                }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text)", marginBottom: 2 }}>
                      {job.companyName}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--color-text-3)" }}>{job.role}</div>
                  </div>
                  <span className={`jt-badge ${statusClass(job.status)}`}>{job.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

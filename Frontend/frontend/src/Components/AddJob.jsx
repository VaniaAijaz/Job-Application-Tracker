import axios from "axios";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const empty = {
  companyName: "", role: "", status: "Applied", location: "",
  salary: "", appliedDate: "", notes: "", jobType: "Full-time",
  source: "LinkedIn", hrName: "", hrEmail: "",
  candidateName: "", candidatePhone: "", candidateEmail: "",
};

export default function AddJob() {
  const [formData, setFormData] = useState(empty);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.companyName || !formData.role || !formData.appliedDate) {
      toast.error("Company name, role and applied date are required");
      return;
    }
    setLoading(true);
    try {
      const r = await axios.post("http://localhost:4001/jobs", formData);
      toast.success(r.data.msg || "Application added");
      setFormData(empty);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="jt-page">
      <ToastContainer position="top-right" theme="dark" />
      <div className="jt-page-inner">

        <div className="jt-page-header">
          <div>
            <h1 className="jt-page-title">Add Application</h1>
            <p className="jt-page-sub">Log a new job application to your tracker.</p>
          </div>
        </div>

        <div className="jt-form-card">
          <form onSubmit={handleSubmit}>

            <p className="jt-form-section-label">Position</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">Company Name *</label>
                <input className="jt-input" name="companyName" value={formData.companyName}
                  onChange={handleChange} placeholder="e.g. Stripe" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Role *</label>
                <input className="jt-input" name="role" value={formData.role}
                  onChange={handleChange} placeholder="e.g. Frontend Engineer" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Status</label>
                <select className="jt-select" name="status" value={formData.status} onChange={handleChange}>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Selected">Selected</option>
                </select>
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Job Type</label>
                <select className="jt-select" name="jobType" value={formData.jobType} onChange={handleChange}>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>
            </div>

            <div className="jt-form-divider" />
            <p className="jt-form-section-label">Details</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">Location</label>
                <input className="jt-input" name="location" value={formData.location}
                  onChange={handleChange} placeholder="e.g. Remote / Karachi" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Salary</label>
                <input className="jt-input" type="number" name="salary" value={formData.salary}
                  onChange={handleChange} placeholder="e.g. 80000" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Applied Date *</label>
                <input className="jt-input" type="date" name="appliedDate" value={formData.appliedDate}
                  onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Source</label>
                <input className="jt-input" name="source" value={formData.source}
                  onChange={handleChange} placeholder="e.g. LinkedIn, Referral" />
              </div>
            </div>

            <div className="jt-form-divider" />
            <p className="jt-form-section-label">Candidate</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">Candidate Name</label>
                <input className="jt-input" name="candidateName" value={formData.candidateName}
                  onChange={handleChange} placeholder="e.g. Ali Hassan" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Phone Number</label>
                <input className="jt-input" name="candidatePhone" value={formData.candidatePhone}
                  onChange={handleChange} placeholder="e.g. +92 300 1234567" />
              </div>
              <div className="jt-form-group full">
                <label className="jt-label">Candidate Email</label>
                <input className="jt-input" type="email" name="candidateEmail" value={formData.candidateEmail}
                  onChange={handleChange} placeholder="e.g. ali@gmail.com" />
              </div>
            </div>

            <div className="jt-form-divider" />
            <p className="jt-form-section-label">Contact</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">HR Name</label>
                <input className="jt-input" name="hrName" value={formData.hrName}
                  onChange={handleChange} placeholder="e.g. Sara Ahmed" />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">HR Email</label>
                <input className="jt-input" type="email" name="hrEmail" value={formData.hrEmail}
                  onChange={handleChange} placeholder="e.g. sara@company.com" />
              </div>
              <div className="jt-form-group full">
                <label className="jt-label">Notes</label>
                <textarea className="jt-input jt-textarea" name="notes" value={formData.notes}
                  onChange={handleChange} placeholder="Interview notes, follow-up reminders…" />
              </div>
            </div>

            <div className="jt-form-divider" />
            <button type="submit" className="jt-btn jt-btn-primary jt-btn-full" disabled={loading}>
              {loading ? "Saving…" : "Add Application"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

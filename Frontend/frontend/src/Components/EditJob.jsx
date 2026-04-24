import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function EditJob({ jobId, onClose, onUpdated }) {
  const [formData, setFormData] = useState({
    companyName: "", role: "", status: "Applied", location: "",
    salary: "", appliedDate: "", notes: "", jobType: "Full-time",
    source: "LinkedIn", hrName: "", hrEmail: "",
    candidateName: "", candidatePhone: "", candidateEmail: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchJob = useCallback(async () => {
    try {
      const r = await axios.get(`http://localhost:4001/jobs/${jobId}`);
      const j = r.data.job;
      setFormData({
        companyName: j.companyName || "",
        role: j.role || "",
        status: j.status || "Applied",
        location: j.location || "",
        salary: j.salary || "",
        appliedDate: j.appliedDate ? j.appliedDate.split("T")[0] : "",
        notes: j.notes || "",
        jobType: j.jobType || "Full-time",
        source: j.source || "LinkedIn",
        hrName: j.hrName || "",
        hrEmail: j.hrEmail || "",
        candidateName: j.candidateName || "",
        candidatePhone: j.candidatePhone || "",
        candidateEmail: j.candidateEmail || "",
      });
    } catch (e) {
      toast.error(e.response?.data?.msg || "Failed to load job");
    }
  }, [jobId]);

  useEffect(() => { fetchJob(); }, [fetchJob]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleUpdate(e) {
    e.preventDefault();
    if (!formData.companyName || !formData.role || !formData.appliedDate) {
      toast.error("Company name, role and applied date are required");
      return;
    }
    setLoading(true);
    try {
      const r = await axios.put(`http://localhost:4001/jobs/${jobId}`, formData);
      toast.success(r.data.msg || "Updated successfully");
      onUpdated();
      onClose();
    } catch (e) {
      toast.error(e.response?.data?.msg || "Failed to update");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="jt-modal-backdrop" onClick={onClose}>
      <div className="jt-modal" onClick={e => e.stopPropagation()}>

        <div className="jt-modal-header">
          <h2 className="jt-modal-title">Edit Application</h2>
          <button className="jt-modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="jt-modal-body">
          <form id="editForm" onSubmit={handleUpdate}>

            <p className="jt-form-section-label">Position</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">Company Name *</label>
                <input className="jt-input" name="companyName" value={formData.companyName} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Role *</label>
                <input className="jt-input" name="role" value={formData.role} onChange={handleChange} />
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
                <input className="jt-input" name="location" value={formData.location} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Salary</label>
                <input className="jt-input" type="number" name="salary" value={formData.salary} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Applied Date *</label>
                <input className="jt-input" type="date" name="appliedDate" value={formData.appliedDate} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Source</label>
                <input className="jt-input" name="source" value={formData.source} onChange={handleChange} />
              </div>
            </div>

            <div className="jt-form-divider" />
            <p className="jt-form-section-label">Candidate</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">Candidate Name</label>
                <input className="jt-input" name="candidateName" value={formData.candidateName} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">Phone Number</label>
                <input className="jt-input" name="candidatePhone" value={formData.candidatePhone} onChange={handleChange} />
              </div>
              <div className="jt-form-group full">
                <label className="jt-label">Candidate Email</label>
                <input className="jt-input" type="email" name="candidateEmail" value={formData.candidateEmail} onChange={handleChange} />
              </div>
            </div>

            <div className="jt-form-divider" />
            <p className="jt-form-section-label">Contact</p>
            <div className="jt-form-grid">
              <div className="jt-form-group">
                <label className="jt-label">HR Name</label>
                <input className="jt-input" name="hrName" value={formData.hrName} onChange={handleChange} />
              </div>
              <div className="jt-form-group">
                <label className="jt-label">HR Email</label>
                <input className="jt-input" type="email" name="hrEmail" value={formData.hrEmail} onChange={handleChange} />
              </div>
              <div className="jt-form-group full">
                <label className="jt-label">Notes</label>
                <textarea className="jt-input jt-textarea" name="notes" value={formData.notes} onChange={handleChange} />
              </div>
            </div>

          </form>
        </div>

        <div className="jt-modal-footer">
          <button type="button" className="jt-btn jt-btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" form="editForm" className="jt-btn jt-btn-primary" disabled={loading}>
            {loading ? "Saving…" : "Save Changes"}
          </button>
        </div>

      </div>
    </div>
  );
}

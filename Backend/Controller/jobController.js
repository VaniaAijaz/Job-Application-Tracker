const Job = require("../Models/jobModel");
const mongoose = require("mongoose");

// addJob
const addJob = async (req, res) => {
  try {
    let {
      companyName, role, status, location, salary, appliedDate,
      notes, jobType, source, hrName, hrEmail,
      candidateName, candidatePhone, candidateEmail,
    } = req.body;

    companyName = companyName?.trim();
    role = role?.trim();
    status = status?.trim();
    location = location?.trim();
    notes = notes?.trim();
    jobType = jobType?.trim();
    source = source?.trim();
    hrName = hrName?.trim();
    hrEmail = hrEmail?.trim();
    candidateName = candidateName?.trim();
    candidatePhone = candidatePhone?.trim();
    candidateEmail = candidateEmail?.trim();

    if (!companyName || !role || !appliedDate) {
      return res.status(400).json({ msg: "Company name, role, and applied date are required" });
    }

    const validStatuses = ["Applied", "Interview", "Rejected", "Selected"];
    const validJobTypes = ["Full-time", "Part-time", "Internship", "Remote", "Hybrid", "On-site"];

    if (status && !validStatuses.includes(status))
      return res.status(400).json({ msg: "Invalid status value" });

    if (jobType && !validJobTypes.includes(jobType))
      return res.status(400).json({ msg: "Invalid job type value" });

    if (salary && Number(salary) < 0)
      return res.status(400).json({ msg: "Salary cannot be negative" });

    const applied = new Date(appliedDate);
    if (isNaN(applied.getTime()))
      return res.status(400).json({ msg: "Invalid applied date" });

    if (hrEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(hrEmail))
        return res.status(400).json({ msg: "Invalid HR email format" });
    }

    if (candidateEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(candidateEmail))
        return res.status(400).json({ msg: "Invalid candidate email format" });
    }

    const alreadyExists = await Job.findOne({
      companyName: { $regex: `^${companyName}$`, $options: "i" },
      role: { $regex: `^${role}$`, $options: "i" },
      appliedDate: applied,
    });

    if (alreadyExists)
      return res.status(409).json({ msg: "This job application already exists" });

    const newJob = new Job({
      companyName, role,
      status: status || "Applied",
      location: location || "",
      salary: salary || null,
      appliedDate,
      notes: notes || "",
      jobType: jobType || "Full-time",
      source: source || "LinkedIn",
      hrName: hrName || "",
      hrEmail: hrEmail || "",
      candidateName: candidateName || "",
      candidatePhone: candidatePhone || "",
      candidateEmail: candidateEmail || "",
    });

    await newJob.save();
    return res.status(201).json({ msg: "Job application added successfully", job: newJob });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// getAllJobs
const getAllJobs = async (req, res) => {
  try {
    const { status, search } = req.query;
    let filter = {};

    if (status && status !== "All") filter.status = status;

    if (search) {
      filter.$or = [
        { companyName: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { candidateName: { $regex: search, $options: "i" } },
      ];
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ msg: "Jobs fetched successfully", totalJobs: jobs.length, jobs });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// getSingleJob
const getSingleJob = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ msg: "Invalid job ID" });

    const job = await Job.findById(id);
    if (!job) return res.status(404).json({ msg: "Job not found" });

    return res.status(200).json({ msg: "Job fetched successfully", job });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// updateJob
const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ msg: "Invalid job ID" });

    let {
      companyName, role, status, location, salary, appliedDate,
      notes, jobType, source, hrName, hrEmail,
      candidateName, candidatePhone, candidateEmail,
    } = req.body;

    companyName = companyName?.trim();
    role = role?.trim();
    status = status?.trim();
    location = location?.trim();
    notes = notes?.trim();
    jobType = jobType?.trim();
    source = source?.trim();
    hrName = hrName?.trim();
    hrEmail = hrEmail?.trim();
    candidateName = candidateName?.trim();
    candidatePhone = candidatePhone?.trim();
    candidateEmail = candidateEmail?.trim();

    if (!companyName || !role || !appliedDate)
      return res.status(400).json({ msg: "Company name, role, and applied date are required" });

    const validStatuses = ["Applied", "Interview", "Rejected", "Selected"];
    const validJobTypes = ["Full-time", "Part-time", "Internship", "Remote", "Hybrid", "On-site"];

    if (status && !validStatuses.includes(status))
      return res.status(400).json({ msg: "Invalid status value" });

    if (jobType && !validJobTypes.includes(jobType))
      return res.status(400).json({ msg: "Invalid job type value" });

    if (salary && Number(salary) < 0)
      return res.status(400).json({ msg: "Salary cannot be negative" });

    const applied = new Date(appliedDate);
    if (isNaN(applied.getTime()))
      return res.status(400).json({ msg: "Invalid applied date" });

    if (hrEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(hrEmail))
        return res.status(400).json({ msg: "Invalid HR email format" });
    }

    if (candidateEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(candidateEmail))
        return res.status(400).json({ msg: "Invalid candidate email format" });
    }

    const existingJob = await Job.findById(id);
    if (!existingJob) return res.status(404).json({ msg: "Job not found" });

    const duplicateJob = await Job.findOne({
      _id: { $ne: id },
      companyName: { $regex: `^${companyName}$`, $options: "i" },
      role: { $regex: `^${role}$`, $options: "i" },
      appliedDate: applied,
    });

    if (duplicateJob)
      return res.status(409).json({ msg: "Another application with same company, role and date already exists" });

    existingJob.companyName = companyName;
    existingJob.role = role;
    existingJob.status = status || existingJob.status;
    existingJob.location = location || "";
    existingJob.salary = salary || null;
    existingJob.appliedDate = appliedDate;
    existingJob.notes = notes || "";
    existingJob.jobType = jobType || "Full-time";
    existingJob.source = source || "LinkedIn";
    existingJob.hrName = hrName || "";
    existingJob.hrEmail = hrEmail || "";
    existingJob.candidateName = candidateName || "";
    existingJob.candidatePhone = candidatePhone || "";
    existingJob.candidateEmail = candidateEmail || "";

    await existingJob.save();
    return res.status(200).json({ msg: "Job updated successfully", job: existingJob });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

// deleteJob
const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ msg: "Invalid job ID" });

    const existingJob = await Job.findById(id);
    if (!existingJob) return res.status(404).json({ msg: "Job not found" });

    await Job.findByIdAndDelete(id);
    return res.status(200).json({ msg: "Job deleted successfully", deletedJob: existingJob });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

module.exports = { addJob, getAllJobs, getSingleJob, deleteJob, updateJob };

const mongo = require("mongoose");

let jobSchema = new mongo.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["Applied", "Interview", "Rejected", "Selected"],
      default: "Applied",
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    salary: {
      type: Number,
      default: null,
    },
    appliedDate: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Remote", "Hybrid", "On-site"],
      default: "Full-time",
    },
    source: {
      type: String,
      trim: true,
      default: "LinkedIn",
    },
    hrName: {
      type: String,
      trim: true,
      default: "",
    },
    hrEmail: {
      type: String,
      trim: true,
      default: "",
    },
    candidateName: {
      type: String,
      trim: true,
      default: "",
    },
    candidatePhone: {
      type: String,
      trim: true,
      default: "",
    },
    candidateEmail: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

let Job = mongo.model("Job", jobSchema);

module.exports = Job;

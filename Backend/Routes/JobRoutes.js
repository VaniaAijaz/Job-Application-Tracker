let exp = require("express");
const {
  addJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
} = require("../Controller/jobController");

let route = exp.Router();

route.post("/jobs", addJob);
route.get("/jobs", getAllJobs);
route.get("/jobs/:id", getSingleJob);
route.put("/jobs/:id", updateJob);
route.delete("/jobs/:id", deleteJob);

module.exports = route;

import mongoose from "mongoose";

const importLogSchema = new mongoose.Schema({
  fileName: String, // Feed URL
  timestamp: { type: Date, default: Date.now },
  totalFetched: Number,
  totalImported: Number,
  newJobs: Number,
  updatedJobs: Number,
  failedJobs: Number,
  status: String,
});

export default mongoose.model("ImportLog", importLogSchema);

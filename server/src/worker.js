import "dotenv/config";
import { connectDB } from "./config/db.js";
import "./queues/jobWorker.js";
import "./queues/redis.connection.js";

const startWorker = async () => {
  await connectDB();
  console.log("⚙️ Worker started");
};

startWorker();

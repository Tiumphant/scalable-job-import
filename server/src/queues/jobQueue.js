// src/queues/jobQueue.js
import Queue from "bull";
import { redisConfig } from "../config/redis.js";

export const jobQueue = new Queue("job-import-queue", {
  redis: redisConfig,
});

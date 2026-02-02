import Queue from "bull";
import Job from "../model/Job.js";
import ImportLog from "../model/ImportLog.js";
import { redisConfig } from "../config/redis.js";

const jobQueue = new Queue("job-import-queue", {
  redis: redisConfig,
});

jobQueue.process(async (job) => {
  const { feedUrl, jobs, importLogId } = job.data;

  let newJobs = 0;
  let updatedJobs = 0;
  let failedJobs = 0;

  for (const item of jobs) {
    try {
      const result = await Job.findOneAndUpdate(
        { externalId: item.guid },
        {
          title: item.title,
          company: item["dc:creator"],
          location: item.location,
          url: item.link,
          source: feedUrl,
        },
        { upsert: true, new: true },
      );

      result.createdAt.getTime() === result.updatedAt.getTime()
        ? newJobs++
        : updatedJobs++;
    } catch (err) {
      failedJobs++;
    }
  }

  await ImportLog.findByIdAndUpdate(importLogId, {
    newJobs,
    updatedJobs,
    failedJobs,
    totalImported: newJobs + updatedJobs,
    status: "COMPLETED",
  });
});

console.log("✅ Bull worker started");

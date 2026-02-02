import jobQueue from "../queues/jobQueue";

const enqueueJobs = async (jobs, sourceUrl, importLogId) => {
  for (const job of jobs) {
    await jobQueue.add(
      { job, sourceUrl, importLogId },
      {
        attempts: 3,
        backoff: { type: "exponential", delay: 3000 },
      },
    );
  }
};

export default enqueueJobs;

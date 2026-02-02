import { fetchJobsFromFeed } from "../services/jobFetch.service.js";
import ImportLog from "../model/ImportLog.js";
import { jobQueue } from "../queues/jobQueue.js";

export const startImport = async (req, res) => {
  const { url } = req.body;

  const jobs = await fetchJobsFromFeed(url);

  const log = await ImportLog.create({
    fileName: url,
    totalFetched: jobs.length,
    status: "PROCESSING",
  });

  await jobQueue.add("import", {
    feedUrl: url,
    jobs,
    importLogId: log._id,
  });

  res.json({ message: "Import started" });
};

export const importPending = async (req, res) => {
  // Example static feeds
  const feeds = [
    "https://jobicy.com/?feed=job_feed",
    "https://www.higheredjobs.com/rss/articleFeed.cfm",
  ];

  for (const url of feeds) {
    const jobs = await fetchJobsFromFeed(url);
    const log = await ImportLog.create({
      fileName: url,
      totalFetched: jobs.length,
      status: "PROCESSING",
    });

    await jobQueue.add("import", {
      feedUrl: url,
      jobs,
      importLogId: log._id,
    });
  }

  res.json({ message: "Pending imports queued" });
};

export const getImportLogs = async (req, res) => {
  const logs = await ImportLog.find().sort({ timestamp: -1 });
  res.json(logs);
};

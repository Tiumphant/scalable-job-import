import jobQueue from "../queues/jobQueue.js";
import Job from "../model/Job.js";
import ImportLog from "../model/ImportLog.js";

jobQueue.process(5, async (job) => {
  const { job: data, importLogId } = job.data;

  try {
    const existingJob = await Job.findOne({ externalId: data.guid });

    await Job.updateOne(
      { externalId: data.guid },
      {
        $set: {
          title: data.title,
          company: data["dc:creator"],
          location: data.location,
          url: data.link,
        },
      },
      { upsert: true },
    );

    if (existingJob) {
      await ImportLog.updateOne(
        { _id: importLogId },
        { $inc: { updatedJobs: 1 } },
      );
    } else {
      await ImportLog.updateOne({ _id: importLogId }, { $inc: { newJobs: 1 } });
    }
  } catch (err) {
    await ImportLog.updateOne(
      { _id: importLogId },
      {
        $push: {
          failedJobs: {
            externalId: data.guid,
            reason: err.message,
          },
        },
      },
    );
    throw err;
  }
});

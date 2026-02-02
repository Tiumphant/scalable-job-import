import Queue from "bull";

const jobQueue = new Queue("job-import", {
  redis: {
    host: "127.0.0.1",
    port: 6379,
  },
});

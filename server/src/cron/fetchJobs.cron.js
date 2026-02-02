import cron from "node-cron";
import axios from "axios";

cron.schedule("0 * * * *", async () => {
  await axios.post("http://localhost:5000/api/imports/pending");
});

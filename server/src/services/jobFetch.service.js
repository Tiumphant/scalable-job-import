import axios from "axios";
import xml2js from "xml2js";

export const fetchJobsFromFeed = async (url) => {
  const response = await axios.get(url);
  const parsed = await xml2js.parseStringPromise(response.data, {
    explicitArray: false,
  });

  const jobs = parsed?.rss?.channel?.item || [];
  return Array.isArray(jobs) ? jobs : [jobs];
};

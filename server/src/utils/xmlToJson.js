import axios from "axios";
import { parseStringPromise } from "xml2js";

export const importPendingFeeds = async (feedUrl) => {
  try {
    const { data } = await axios.get(feedUrl);

    // Option 1: non-strict parsing
    const result = await parseStringPromise(data, {
      strict: false,
      trim: true,
    });

    // now process result.items...
    return result;
  } catch (err) {
    console.error("XML parsing error:", err);
    throw err;
  }
};

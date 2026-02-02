// import express from "express";
// import {
//   createImport,
//   getImports,
//   getImportById,
//   updateImport,
//   deleteImport,
// } from "../controllers/importController.js";

// const router = express.Router();

// router.post("/imports", createImport);
// router.get("/imports", getImports);
// router.get("/imports/:id", getImportById);
// router.put("/imports/:id", updateImport);
// router.delete("/imports/:id", deleteImport);

// export default router;
import express from "express";
import {
  startImport,
  importPending,
  getImportLogs,
} from "../controllers/import.controller.js";

const router = express.Router();

router.post("/imports/start", startImport);
router.post("/imports/pending", importPending);
router.get("/imports", getImportLogs);

export default router;

import express from "express";
import {
} from "../controllers/photoController.js";
import { getAllPhotos } from "../controllers/photoController.js";
import { getPhotoById } from "../controllers/photoController.js";
import { updatePhoto } from "../controllers/photoController.js";
import { deletePhoto } from "../controllers/photoController.js";
import { uploadPhotos } from "../controllers/photoController.js";
import upload from "../middleware/Uploads.js";

const router = express.Router();

router.post("/upload", upload.array("photos", 10), uploadPhotos);

router.get("/", getAllPhotos);
router.get("/:id", getPhotoById);
router.put("/:id", updatePhoto);
router.delete("/:id", deletePhoto);

export default router;

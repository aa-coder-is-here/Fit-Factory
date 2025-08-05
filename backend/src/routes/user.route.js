import express from "express"
import protectedRoute from "../middlewares/protectedRoute.js"
import Profile from "../models/Profile.js";
import User from "../models/User.js";
import { getProfile, updateProfile, uploadProfileImage } from "../controllers/user.controller.js";
import upload from "../config/multer.js";

const router = express.Router();

router.use(protectedRoute);
router.get("/profile", getProfile)
router.put("/profile", updateProfile);
router.put("/profile/img", upload.single("image") , uploadProfileImage);

export default router
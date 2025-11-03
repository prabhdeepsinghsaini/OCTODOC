import express from "express";
import { sendMessage , getAllMessages } from "../controller/messageController.js";
import { isAdminAuthenticatedUser } from "../middlewares/auth.js";


const router = express.Router();


router.post("/send", sendMessage);
router.get("/getall",isAdminAuthenticatedUser, getAllMessages);

export default router;
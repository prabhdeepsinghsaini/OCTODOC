import express from "express";
import {
  deleteAppointment,
  getAllAppointments,
  postAppointment,
  updateAppointmentStatus,
} from "../controller/appointmentController.js";
import {
  isAdminAuthenticatedUser,isPatientAuthenticatedUser
} from "../middlewares/auth.js";

const router = express.Router();

router.post("/post",isPatientAuthenticatedUser, postAppointment);
router.get("/getall", isAdminAuthenticatedUser, getAllAppointments);
router.put("/update/:id", isAdminAuthenticatedUser, updateAppointmentStatus);
router.delete("/delete/:id", isAdminAuthenticatedUser, deleteAppointment);

export default router;
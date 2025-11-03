import express from 'express';
import { patientRegister ,login , addNewAdmin , getAllDoctors , getUserDetails, logoutAdmin ,logoutPatient  , addNewDoctor} from '../controller/userController.js';
import { isAdminAuthenticatedUser ,isPatientAuthenticatedUser , isUserAuthenticatedUser, isAuthenticatedUser  } from '../middlewares/auth.js';



const router = express.Router();

router.post("/patient/register" , patientRegister);
router.post("/login" , login);
router.post("/admin/addnew", addNewAdmin);
router.get("/doctors", getAllDoctors);
router.get("/admin/me", isAdminAuthenticatedUser , getUserDetails);
router.get("/patient/me", isUserAuthenticatedUser , getUserDetails);
router.get("/me", isAuthenticatedUser , getUserDetails);
router.get("/admin/logout", isAdminAuthenticatedUser , logoutAdmin);
router.get("/patient/logout", isPatientAuthenticatedUser , logoutPatient);
router.post("/doctor/addnew", isAdminAuthenticatedUser, addNewDoctor);


export default router;
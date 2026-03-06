import { Router } from "express";
import { AuthController } from "./auth.controller";
import { checkAuth } from "../../middleware/checkAuth";

const router = Router()

router.post('/register', AuthController.registerPatient)
router.post('/login', AuthController.LoginUser)
router.get('/me',checkAuth(),AuthController.getMe)
router.post('/refresh-token', AuthController.getNewToken)
router.post('/change-password',checkAuth(), AuthController.changePassword)
router.post('/logout',checkAuth(), AuthController.logoutUser)
router.post('/verify-email', AuthController.verifyEmail)
router.post('/forgot-password', AuthController.forgotPassword)
router.post('/reset-password', AuthController.resetPassword)

router.get("/login/google", AuthController.googleLogin);
router.get("/google/success", AuthController.googleLoginSuccess);
router.get("/oauth/error", AuthController.handleOAuthError);

export const AuthRoutes = router
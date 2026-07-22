import { Router } from "express";
import { AuthController } from "../controllers/authController";
import { authenticate, authorize } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const authController = new AuthController();

// POST /api/auth/login - Iniciar sesión
router.post("/login", asyncHandler(authController.login.bind(authController)));

// GET /api/auth/profile - Obtener perfil (requiere autenticación)
router.get(
  "/profile",
  authenticate,
  asyncHandler(authController.getProfile.bind(authController))
);

export default router;

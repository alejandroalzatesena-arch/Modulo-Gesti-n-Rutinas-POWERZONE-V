import { Response } from "express";
import { AuthRequest } from "../types";
import { AuthService } from "../services/authService";
import { loginSchema } from "../middleware/validations";

const authService = new AuthService();

export class AuthController {
  /**
   * POST /api/auth/login
   */
  async login(req: AuthRequest, res: Response) {
    const data = loginSchema.parse(req.body);
    const result = await authService.login(data.email, data.password);
    res.json({
      success: true,
      message: "Inicio de sesión exitoso",
      data: result,
    });
  }

  /**
   * GET /api/auth/profile
   */
  async getProfile(req: AuthRequest, res: Response) {
    const user = await authService.getProfile(req.user!.userId);
    res.json({
      success: true,
      message: "Perfil obtenido",
      data: user,
    });
  }
}

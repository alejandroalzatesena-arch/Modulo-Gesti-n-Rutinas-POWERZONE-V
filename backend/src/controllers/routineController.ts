import { Response } from "express";
import { AuthRequest } from "../types";
import { RoutineService } from "../services/routineService";
import {
  createRoutineSchema,
  updateRoutineSchema,
  routineFiltersSchema,
} from "../middleware/validations";

const routineService = new RoutineService();

export class RoutineController {
  /**
   * POST /api/routines
   * Crea una nueva rutina con ejercicios
   */
  async create(req: AuthRequest, res: Response) {
    const data = createRoutineSchema.parse(req.body);
    const routine = await routineService.create(data, req.user!.userId);

    res.status(201).json({
      success: true,
      message: "Rutina creada exitosamente",
      data: routine,
    });
  }

  /**
   * GET /api/routines
   * Lista rutinas con filtros
   */
  async findAll(req: AuthRequest, res: Response) {
    const filters = routineFiltersSchema.parse(req.query);
    const routines = await routineService.findAll(req.user!.userId, filters);

    res.json({
      success: true,
      message: "Rutinas obtenidas exitosamente",
      data: routines,
    });
  }

  /**
   * GET /api/routines/:id
   * Obtiene una rutina por ID
   */
  async findById(req: AuthRequest, res: Response) {
    const routine = await routineService.findById(req.params.id);

    res.json({
      success: true,
      message: "Rutina obtenida exitosamente",
      data: routine,
    });
  }

  /**
   * PUT /api/routines/:id
   * Actualiza una rutina
   */
  async update(req: AuthRequest, res: Response) {
    const data = updateRoutineSchema.parse(req.body);
    const routine = await routineService.update(
      req.params.id,
      data,
      req.user!.userId
    );

    res.json({
      success: true,
      message: "Rutina actualizada exitosamente",
      data: routine,
    });
  }

  /**
   * DELETE /api/routines/:id
   * Desactiva una rutina
   */
  async delete(req: AuthRequest, res: Response) {
    const result = await routineService.delete(req.params.id, req.user!.userId);

    res.json({
      success: true,
      message: result.message,
    });
  }
}

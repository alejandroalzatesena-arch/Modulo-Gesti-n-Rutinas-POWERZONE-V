import { Response } from "express";
import { AuthRequest } from "../types";
import { AssignmentService } from "../services/assignmentService";
import { assignRoutineSchema } from "../middleware/validations";

const assignmentService = new AssignmentService();

export class AssignmentController {
  /**
   * POST /api/routines/:routineId/assign
   * Asigna una rutina a uno o varios clientes
   */
  async assign(req: AuthRequest, res: Response) {
    const data = assignRoutineSchema.parse(req.body);
    const result = await assignmentService.assign(
      req.params.routineId,
      data.clientIds,
      req.user!.userId
    );

    res.status(201).json({
      success: true,
      message: `Rutina asignada a ${result.assigned} cliente(s)`,
      data: result,
    });
  }

  /**
   * GET /api/routines/:routineId/assignments
   * Obtiene las asignaciones de una rutina
   */
  async getByRoutine(req: AuthRequest, res: Response) {
    const assignments = await assignmentService.getByRoutine(
      req.params.routineId,
      req.user!.userId
    );

    res.json({
      success: true,
      message: "Asignaciones obtenidas exitosamente",
      data: assignments,
    });
  }

  /**
   * PATCH /api/assignments/:assignmentId/status
   * Actualiza el estado de una asignación
   */
  async updateStatus(req: AuthRequest, res: Response) {
    const { status } = req.body;

    if (!["ACTIVA", "COMPLETADA", "CANCELADA"].includes(status)) {
      res.status(400).json({
        success: false,
        message: "Estado inválido",
      });
      return;
    }

    const assignment = await assignmentService.updateStatus(
      req.params.assignmentId,
      status,
      req.user!.userId
    );

    res.json({
      success: true,
      message: "Estado actualizado exitosamente",
      data: assignment,
    });
  }

  /**
   * DELETE /api/assignments/:assignmentId
   * Elimina una asignación
   */
  async remove(req: AuthRequest, res: Response) {
    const result = await assignmentService.remove(
      req.params.assignmentId,
      req.user!.userId
    );

    res.json({
      success: true,
      message: result.message,
    });
  }
}

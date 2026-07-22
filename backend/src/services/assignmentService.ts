import { prisma } from "../utils/prisma";
import { AppError } from "../middleware/errorHandler";

export class AssignmentService {
  /**
   * Asigna una rutina a uno o varios clientes
   */
  async assign(routineId: string, clientIds: string[], trainerId: string) {
    // Verificar que la rutina existe y pertenece al entrenador
    const routine = await prisma.routine.findFirst({
      where: { id: routineId, trainerId },
    });

    if (!routine) {
      throw new AppError("Rutina no encontrada o no autorizado", 404);
    }

    if (routine.status !== "ACTIVA") {
      throw new AppError("Solo se pueden asignar rutinas activas", 400);
    }

    // Verificar que los clientes existan y sean clientes
    const clients = await prisma.user.findMany({
      where: {
        id: { in: clientIds },
        role: "CLIENTE",
      },
    });

    if (clients.length !== clientIds.length) {
      throw new AppError("Uno o más IDs de cliente son inválidos", 400);
    }

    // Crear asignaciones (ignorar duplicados)
    const assignments = await Promise.all(
      clientIds.map(async (clientId) => {
        try {
          return await prisma.assignment.create({
            data: { routineId, clientId },
            include: {
              routine: { select: { id: true, name: true } },
              client: { select: { id: true, name: true, email: true } },
            },
          });
        } catch {
          // Si ya existe la asignación, retornar null
          return null;
        }
      })
    );

    const created = assignments.filter(Boolean);
    return {
      assigned: created.length,
      skipped: clientIds.length - created.length,
      assignments: created,
    };
  }

  /**
   * Obtiene todas las asignaciones de una rutina
   */
  async getByRoutine(routineId: string, trainerId: string) {
    // Verificar que la rutina pertenece al entrenador
    const routine = await prisma.routine.findFirst({
      where: { id: routineId, trainerId },
    });

    if (!routine) {
      throw new AppError("Rutina no encontrada o no autorizado", 404);
    }

    const assignments = await prisma.assignment.findMany({
      where: { routineId },
      include: {
        client: {
          select: { id: true, name: true, email: true, phone: true },
        },
        routine: {
          select: { id: true, name: true, objective: true, level: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return assignments;
  }

  /**
   * Obtiene todas las rutinas asignadas a un cliente
   */
  async getByClient(clientId: string) {
    const assignments = await prisma.assignment.findMany({
      where: { clientId },
      include: {
        routine: {
          include: {
            exercises: { orderBy: { order: "asc" } },
            trainer: { select: { id: true, name: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return assignments;
  }

  /**
   * Cambia el estado de una asignación
   */
  async updateStatus(
    assignmentId: string,
    status: "ACTIVA" | "COMPLETADA" | "CANCELADA",
    trainerId: string
  ) {
    const assignment = await prisma.assignment.findUnique({
      where: { id: assignmentId },
      include: { routine: { select: { trainerId: true } } },
    });

    if (!assignment) {
      throw new AppError("Asignación no encontrada", 404);
    }

    if (assignment.routine.trainerId !== trainerId) {
      throw new AppError("No autorizado", 403);
    }

    const updated = await prisma.assignment.update({
      where: { id: assignmentId },
      data: { status },
      include: {
        client: { select: { id: true, name: true, email: true } },
        routine: { select: { id: true, name: true } },
      },
    });

    return updated;
  }

  /**
   * Elimina una asignación
   */
  async remove(assignmentId: string, trainerId: string) {
    const assignment = await prisma.assignment.findUnique({
      where: { id: assignmentId },
      include: { routine: { select: { trainerId: true } } },
    });

    if (!assignment) {
      throw new AppError("Asignación no encontrada", 404);
    }

    if (assignment.routine.trainerId !== trainerId) {
      throw new AppError("No autorizado", 403);
    }

    await prisma.assignment.delete({ where: { id: assignmentId } });

    return { message: "Asignación eliminada exitosamente" };
  }
}

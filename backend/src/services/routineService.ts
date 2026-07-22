import { Prisma } from "@prisma/client";
import { prisma } from "../utils/prisma";
import { AppError } from "../middleware/errorHandler";
import { CreateRoutineInput } from "../types";

export class RoutineService {
  /**
   * Crea una nueva rutina con ejercicios
   */
  async create(data: CreateRoutineInput, trainerId: string) {
    const routine = await prisma.routine.create({
      data: {
        name: data.name,
        objective: data.objective,
        description: data.description,
        duration: data.duration,
        level: data.level,
        trainerId,
        exercises: {
          create: data.exercises.map((ex) => ({
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            weight: ex.weight,
            restTime: ex.restTime,
            notes: ex.notes,
            order: ex.order,
          })),
        },
      },
      include: {
        exercises: { orderBy: { order: "asc" } },
        trainer: { select: { id: true, name: true, email: true } },
        _count: { select: { assignments: true } },
      },
    });

    return routine;
  }

  /**
   * Lista rutinas con filtros opcionales
   */
  async findAll(
    trainerId: string,
    filters?: {
      status?: string;
      objective?: string;
      level?: string;
      search?: string;
    }
  ) {
    const where: Prisma.RoutineWhereInput = { trainerId };

    if (filters?.status) {
      where.status = filters.status;
    }
    if (filters?.objective) {
      where.objective = filters.objective;
    }
    if (filters?.level) {
      where.level = filters.level;
    }
    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search } },
        { description: { contains: filters.search } },
      ];
    }

    const routines = await prisma.routine.findMany({
      where,
      include: {
        exercises: { orderBy: { order: "asc" } },
        trainer: { select: { id: true, name: true, email: true } },
        _count: { select: { assignments: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return routines;
  }

  /**
   * Obtiene una rutina por ID con todos sus detalles
   */
  async findById(id: string) {
    const routine = await prisma.routine.findUnique({
      where: { id },
      include: {
        exercises: { orderBy: { order: "asc" } },
        trainer: { select: { id: true, name: true, email: true } },
        assignments: {
          include: {
            client: {
              select: { id: true, name: true, email: true, phone: true },
            },
          },
          orderBy: { createdAt: "desc" },
        },
        _count: { select: { assignments: true } },
      },
    });

    if (!routine) {
      throw new AppError("Rutina no encontrada", 404);
    }

    return routine;
  }

  /**
   * Actualiza una rutina existente
   */
  async update(
    id: string,
    data: Partial<CreateRoutineInput> & { status?: string },
    trainerId: string
  ) {
    // Verificar que la rutina existe y pertenece al entrenador
    const existing = await prisma.routine.findFirst({
      where: { id, trainerId },
    });

    if (!existing) {
      throw new AppError("Rutina no encontrada o no autorizado", 404);
    }

    // Si se actualizan ejercicios, eliminar los anteriores y crear nuevos
    if (data.exercises) {
      await prisma.exercise.deleteMany({ where: { routineId: id } });
    }

    const routine = await prisma.routine.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.objective && { objective: data.objective }),
        ...(data.description && { description: data.description }),
        ...(data.duration && { duration: data.duration }),
        ...(data.level && { level: data.level }),
        ...(data.status && { status: data.status }),
        ...(data.exercises && {
          exercises: {
            create: data.exercises.map((ex) => ({
              name: ex.name,
              sets: ex.sets,
              reps: ex.reps,
              weight: ex.weight,
              restTime: ex.restTime,
              notes: ex.notes,
              order: ex.order,
            })),
          },
        }),
      },
      include: {
        exercises: { orderBy: { order: "asc" } },
        trainer: { select: { id: true, name: true, email: true } },
        _count: { select: { assignments: true } },
      },
    });

    return routine;
  }

  /**
   * Elimina una rutina (soft delete cambiando estado a INACTIVA)
   */
  async delete(id: string, trainerId: string) {
    const existing = await prisma.routine.findFirst({
      where: { id, trainerId },
    });

    if (!existing) {
      throw new AppError("Rutina no encontrada o no autorizado", 404);
    }

    await prisma.routine.update({
      where: { id },
      data: { status: "INACTIVA" },
    });

    return { message: "Rutina desactivada exitosamente" };
  }
}

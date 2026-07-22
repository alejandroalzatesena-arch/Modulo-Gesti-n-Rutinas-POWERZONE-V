import { z } from "zod";

// ============================================================
// Schemas de validación con Zod
// ============================================================

// Schema para login
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El email es requerido")
    .email("Formato de email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

// Schema para ejercicio
export const exerciseSchema = z.object({
  name: z.string().min(1, "El nombre del ejercicio es requerido"),
  sets: z.number().int().min(1, "Las series deben ser al menos 1"),
  reps: z.string().min(1, "Las repeticiones son requeridas"),
  weight: z.string().optional(),
  restTime: z
    .number()
    .int()
    .min(0, "El tiempo de descanso no puede ser negativo"),
  notes: z.string().optional(),
  order: z.number().int().min(1, "El orden debe ser mayor a 0"),
});

// Schema para crear rutina
export const createRoutineSchema = z.object({
  name: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  objective: z.enum(
    ["GANANCIA_MUSCULAR", "PERDIDA_PESO", "RESISTENCIA", "FLEXIBILIDAD", "REHABILITACION"],
    { message: "Objetivo inválido" }
  ),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede exceder 500 caracteres"),
  duration: z.number().int().min(1, "La duración debe ser al menos 1 semana"),
  level: z.enum(["PRINCIPIANTE", "INTERMEDIO", "AVANZADO"], {
    message: "Nivel inválido",
  }),
  exercises: z
    .array(exerciseSchema)
    .min(1, "Debe incluir al menos un ejercicio"),
});

// Schema para actualizar rutina
export const updateRoutineSchema = createRoutineSchema.partial().extend({
  status: z.enum(["ACTIVA", "INACTIVA", "BORRADOR"]).optional(),
});

// Schema para asignar rutina
export const assignRoutineSchema = z.object({
  clientIds: z
    .array(z.string().uuid("ID de cliente inválido"))
    .min(1, "Debe seleccionar al menos un cliente"),
  startDate: z.string().optional(),
});

// Schema de filtros para listar rutinas
export const routineFiltersSchema = z.object({
  status: z.enum(["ACTIVA", "INACTIVA", "BORRADOR"]).optional(),
  objective: z
    .enum(["GANANCIA_MUSCULAR", "PERDIDA_PESO", "RESISTENCIA", "FLEXIBILIDAD", "REHABILITACION"])
    .optional(),
  level: z.enum(["PRINCIPIANTE", "INTERMEDIO", "AVANZADO"]).optional(),
  search: z.string().optional(),
});

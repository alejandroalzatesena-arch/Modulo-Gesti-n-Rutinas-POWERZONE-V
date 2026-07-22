import { Request } from "express";

// Tipos de autenticación
export interface AuthPayload {
  userId: string;
  email: string;
  role: string;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}

// Tipos de respuesta estándar
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

// Enums como union types
export type UserRole = "ENTRENADOR" | "CLIENTE";
export type RoutineObjective =
  | "GANANCIA_MUSCULAR"
  | "PERDIDA_PESO"
  | "RESISTENCIA"
  | "FLEXIBILIDAD"
  | "REHABILITACION";
export type RoutineLevel = "PRINCIPIANTE" | "INTERMEDIO" | "AVANZADO";
export type RoutineStatus = "ACTIVA" | "INACTIVA" | "BORRADOR";
export type AssignmentStatus = "ACTIVA" | "COMPLETADA" | "CANCELADA";

// Tipos para creación de rutina
export interface CreateRoutineInput {
  name: string;
  objective: RoutineObjective;
  description: string;
  duration: number;
  level: RoutineLevel;
  exercises: CreateExerciseInput[];
}

export interface CreateExerciseInput {
  name: string;
  sets: number;
  reps: string;
  weight?: string;
  restTime: number;
  notes?: string;
  order: number;
}

// Tipos para asignación
export interface AssignRoutineInput {
  clientIds: string[];
  startDate?: string;
}

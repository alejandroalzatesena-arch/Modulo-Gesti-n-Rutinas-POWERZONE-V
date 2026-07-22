// ============================================================
// Tipos del frontend - PowerZone
// ============================================================

// Tipos de usuario
export interface User {
  id: string;
  name: string;
  email: string;
  role: "ENTRENADOR" | "CLIENTE";
  phone?: string;
  createdAt?: string;
}

// Tipos de ejercicio
export interface Exercise {
  id?: string;
  name: string;
  sets: number;
  reps: string;
  weight?: string;
  restTime: number;
  notes?: string;
  order: number;
}

// Tipos de rutina
export interface Routine {
  id: string;
  name: string;
  objective: RoutineObjective;
  description: string;
  duration: number;
  level: RoutineLevel;
  status: RoutineStatus;
  trainerId: string;
  createdAt: string;
  updatedAt: string;
  trainer: Pick<User, "id" | "name" | "email">;
  exercises: Exercise[];
  assignments?: Assignment[];
  _count?: { assignments: number };
}

// Tipos de asignación
export interface Assignment {
  id: string;
  routineId: string;
  clientId: string;
  startDate: string;
  endDate?: string;
  status: AssignmentStatus;
  createdAt: string;
  client: Pick<User, "id" | "name" | "email" | "phone">;
  routine?: Pick<Routine, "id" | "name" | "objective" | "level">;
}

// Tipo de cliente para la lista
export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt?: string;
  _count?: { assignments: number };
}

// Union types
export type RoutineObjective =
  | "GANANCIA_MUSCULAR"
  | "PERDIDA_PESO"
  | "RESISTENCIA"
  | "FLEXIBILIDAD"
  | "REHABILITACION";

export type RoutineLevel = "PRINCIPIANTE" | "INTERMEDIO" | "AVANZADO";
export type RoutineStatus = "ACTIVA" | "INACTIVA" | "BORRADOR";
export type AssignmentStatus = "ACTIVA" | "COMPLETADA" | "CANCELADA";

// Opciones para selects
export const OBJECTIVE_OPTIONS: { value: RoutineObjective; label: string }[] = [
  { value: "GANANCIA_MUSCULAR", label: "Ganancia Muscular" },
  { value: "PERDIDA_PESO", label: "Pérdida de Peso" },
  { value: "RESISTENCIA", label: "Resistencia" },
  { value: "FLEXIBILIDAD", label: "Flexibilidad" },
  { value: "REHABILITACION", label: "Rehabilitación" },
];

export const LEVEL_OPTIONS: { value: RoutineLevel; label: string }[] = [
  { value: "PRINCIPIANTE", label: "Principiante" },
  { value: "INTERMEDIO", label: "Intermedio" },
  { value: "AVANZADO", label: "Avanzado" },
];

export const STATUS_OPTIONS: { value: RoutineStatus; label: string }[] = [
  { value: "ACTIVA", label: "Activa" },
  { value: "INACTIVA", label: "Inactiva" },
  { value: "BORRADOR", label: "Borrador" },
];

// API response type
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
}

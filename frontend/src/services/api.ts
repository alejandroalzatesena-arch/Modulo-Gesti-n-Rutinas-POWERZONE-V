import axios from "axios";
import {
  Routine,
  Exercise,
  Assignment,
  Client,
  ApiResponse,
  RoutineObjective,
  RoutineLevel,
} from "../types";

// ============================================================
// Instancia de Axios configurada
// ============================================================
const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Interceptor: adjuntar token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("powerzone_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("powerzone_token");
      localStorage.removeItem("powerzone_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ============================================================
// Servicios de Autenticación
// ============================================================
export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post<ApiResponse<{ token: string; user: any }>>(
      "/auth/login",
      { email, password }
    );
    return data.data;
  },
};

// ============================================================
// Servicios de Rutinas
// ============================================================
export interface CreateRoutineData {
  name: string;
  objective: RoutineObjective;
  description: string;
  duration: number;
  level: RoutineLevel;
  exercises: Omit<Exercise, "id">[];
}

export const routineService = {
  async getAll(filters?: {
    status?: string;
    objective?: string;
    level?: string;
    search?: string;
  }) {
    const { data } = await api.get<ApiResponse<Routine[]>>("/routines", {
      params: filters,
    });
    return data.data;
  },

  async getById(id: string) {
    const { data } = await api.get<ApiResponse<Routine>>(`/routines/${id}`);
    return data.data;
  },

  async create(routineData: CreateRoutineData) {
    const { data } = await api.post<ApiResponse<Routine>>(
      "/routines",
      routineData
    );
    return data.data;
  },

  async update(id: string, routineData: Partial<CreateRoutineData>) {
    const { data } = await api.put<ApiResponse<Routine>>(
      `/routines/${id}`,
      routineData
    );
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<null>>(`/routines/${id}`);
    return data;
  },
};

// ============================================================
// Servicios de Asignaciones
// ============================================================
export const assignmentService = {
  async assign(routineId: string, clientIds: string[]) {
    const { data } = await api.post<
      ApiResponse<{
        assigned: number;
        skipped: number;
        assignments: Assignment[];
      }>
    >(`/routines/${routineId}/assign`, { clientIds });
    return data.data;
  },

  async getByRoutine(routineId: string) {
    const { data } = await api.get<ApiResponse<Assignment[]>>(
      `/routines/${routineId}/assignments`
    );
    return data.data;
  },

  async updateStatus(
    assignmentId: string,
    status: "ACTIVA" | "COMPLETADA" | "CANCELADA"
  ) {
    const { data } = await api.patch<ApiResponse<Assignment>>(
      `/clients/assignments/${assignmentId}/status`,
      { status }
    );
    return data.data;
  },

  async remove(assignmentId: string) {
    const { data } = await api.delete<ApiResponse<null>>(
      `/clients/assignments/${assignmentId}`
    );
    return data;
  },
};

// ============================================================
// Servicios de Clientes
// ============================================================
export const clientService = {
  async getAll(search?: string) {
    const { data } = await api.get<ApiResponse<Client[]>>("/clients", {
      params: { search },
    });
    return data.data;
  },

  async getById(id: string) {
    const { data } = await api.get<ApiResponse<Client & { assignments: any[] }>>(
      `/clients/${id}`
    );
    return data.data;
  },
};

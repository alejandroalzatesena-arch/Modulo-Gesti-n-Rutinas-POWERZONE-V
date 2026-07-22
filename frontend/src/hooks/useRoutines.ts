import { useState, useEffect, useCallback } from "react";
import { routineService, CreateRoutineData } from "../services/api";
import { Routine } from "../types";
import toast from "react-hot-toast";

export function useRoutines() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRoutines = useCallback(
    async (filters?: { status?: string; objective?: string; level?: string; search?: string }) => {
      setLoading(true);
      try {
        const data = await routineService.getAll(filters);
        setRoutines(data);
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.message || "Error al cargar rutinas");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const createRoutine = async (data: CreateRoutineData) => {
    try {
      const newRoutine = await routineService.create(data);
      setRoutines((prev) => [newRoutine, ...prev]);
      toast.success("Rutina creada exitosamente");
      return newRoutine;
    } catch (err: any) {
      const message = err.response?.data?.message || "Error al crear rutina";
      toast.error(message);
      throw err;
    }
  };

  const updateRoutine = async (id: string, data: Partial<CreateRoutineData>) => {
    try {
      const updated = await routineService.update(id, data);
      setRoutines((prev) => prev.map((r) => (r.id === id ? updated : r)));
      toast.success("Rutina actualizada exitosamente");
      return updated;
    } catch (err: any) {
      const message = err.response?.data?.message || "Error al actualizar rutina";
      toast.error(message);
      throw err;
    }
  };

  const deleteRoutine = async (id: string) => {
    try {
      await routineService.delete(id);
      setRoutines((prev) => prev.filter((r) => r.id !== id));
      toast.success("Rutina desactivada exitosamente");
    } catch (err: any) {
      const message = err.response?.data?.message || "Error al desactivar rutina";
      toast.error(message);
      throw err;
    }
  };

  useEffect(() => {
    fetchRoutines();
  }, [fetchRoutines]);

  return {
    routines,
    loading,
    error,
    fetchRoutines,
    createRoutine,
    updateRoutine,
    deleteRoutine,
  };
}

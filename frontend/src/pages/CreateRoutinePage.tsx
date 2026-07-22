import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { useRoutines } from "../hooks/useRoutines";
import ExerciseForm from "../components/ExerciseForm";
import {
  OBJECTIVE_OPTIONS,
  LEVEL_OPTIONS,
  Exercise,
  RoutineObjective,
  RoutineLevel,
} from "../types";

export default function CreateRoutinePage() {
  const navigate = useNavigate();
  const { createRoutine } = useRoutines();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    objective: "" as RoutineObjective | "",
    description: "",
    duration: 4,
    level: "" as RoutineLevel | "",
  });

  const [exercises, setExercises] = useState<Exercise[]>([]);

  const isValid =
    form.name.trim().length >= 3 &&
    form.objective !== "" &&
    form.description.trim().length >= 10 &&
    form.duration >= 1 &&
    form.level !== "" &&
    exercises.length > 0 &&
    exercises.every((ex) => ex.name.trim().length > 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    try {
      await createRoutine({
        name: form.name,
        objective: form.objective as RoutineObjective,
        description: form.description,
        duration: form.duration,
        level: form.level as RoutineLevel,
        exercises: exercises.map((ex) => ({
          ...ex,
          id: undefined,
        })),
      });
      navigate("/");
    } catch {
      // Error manejado en el hook
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Volver a rutinas</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Crear Nueva Rutina</h1>
        <p className="text-gray-500 mt-1">
          Diseña una rutina personalizada para tus clientes
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Información General */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Información General
          </h2>
          <div className="space-y-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de la rutina *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                placeholder="Ej: Fuerza Full Body"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Objetivo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Objetivo *
                </label>
                <select
                  value={form.objective}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      objective: e.target.value as RoutineObjective,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
                  required
                >
                  <option value="">Seleccionar objetivo</option>
                  {OBJECTIVE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nivel */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nivel *
                </label>
                <select
                  value={form.level}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      level: e.target.value as RoutineLevel,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
                  required
                >
                  <option value="">Seleccionar nivel</option>
                  {LEVEL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Duración */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duración (semanas) *
              </label>
              <input
                type="number"
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: parseInt(e.target.value) || 1 })
                }
                min="1"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                required
              />
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción *
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                placeholder="Describe el objetivo y enfoque de esta rutina..."
                required
              />
            </div>
          </div>
        </div>

        {/* Ejercicios */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <ExerciseForm exercises={exercises} onChange={setExercises} />
        </div>

        {/* Botones */}
        <div className="flex items-center justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!isValid || loading}
            className="flex items-center space-x-2 px-6 py-2.5 text-sm font-medium text-white bg-primary-600 rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>Crear Rutina</span>
          </button>
        </div>
      </form>
    </div>
  );
}

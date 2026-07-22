import { Plus, Trash2 } from "lucide-react";
import { Exercise } from "../types";

interface ExerciseFormProps {
  exercises: Exercise[];
  onChange: (exercises: Exercise[]) => void;
}

export default function ExerciseForm({ exercises, onChange }: ExerciseFormProps) {
  const addExercise = () => {
    onChange([
      ...exercises,
      {
        name: "",
        sets: 3,
        reps: "10-12",
        weight: "",
        restTime: 60,
        notes: "",
        order: exercises.length + 1,
      },
    ]);
  };

  const removeExercise = (index: number) => {
    const updated = exercises.filter((_, i) => i !== index);
    // Recalcular órdenes
    const reordered = updated.map((ex, i) => ({ ...ex, order: i + 1 }));
    onChange(reordered);
  };

  const updateExercise = (
    index: number,
    field: keyof Exercise,
    value: string | number
  ) => {
    const updated = [...exercises];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Ejercicios ({exercises.length})
        </h3>
        <button
          type="button"
          onClick={addExercise}
          className="flex items-center space-x-1 px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Agregar</span>
        </button>
      </div>

      {exercises.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-500">No hay ejercicios agregados</p>
          <p className="text-sm text-gray-400 mt-1">
            Haz clic en "Agregar" para añadir ejercicios
          </p>
        </div>
      )}

      {exercises.map((exercise, index) => (
        <div
          key={index}
          className="bg-gray-50 rounded-lg p-4 border border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">
              Ejercicio #{exercise.order}
            </span>
            <button
              type="button"
              onClick={() => removeExercise(index)}
              className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Nombre */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Nombre del ejercicio
              </label>
              <input
                type="text"
                value={exercise.name}
                onChange={(e) =>
                  updateExercise(index, "name", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                placeholder="Ej: Sentadilla con barra"
              />
            </div>

            {/* Series */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Series
              </label>
              <input
                type="number"
                value={exercise.sets}
                onChange={(e) =>
                  updateExercise(index, "sets", parseInt(e.target.value) || 1)
                }
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            </div>

            {/* Repeticiones */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Repeticiones
              </label>
              <input
                type="text"
                value={exercise.reps}
                onChange={(e) =>
                  updateExercise(index, "reps", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                placeholder="Ej: 10-12"
              />
            </div>

            {/* Peso */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Peso recomendado
              </label>
              <input
                type="text"
                value={exercise.weight || ""}
                onChange={(e) =>
                  updateExercise(index, "weight", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                placeholder="Ej: 60 kg"
              />
            </div>

            {/* Descanso */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Descanso (seg)
              </label>
              <input
                type="number"
                value={exercise.restTime}
                onChange={(e) =>
                  updateExercise(
                    index,
                    "restTime",
                    parseInt(e.target.value) || 0
                  )
                }
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            </div>

            {/* Notas */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Notas
              </label>
              <input
                type="text"
                value={exercise.notes || ""}
                onChange={(e) =>
                  updateExercise(index, "notes", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                placeholder="Instrucciones adicionales..."
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

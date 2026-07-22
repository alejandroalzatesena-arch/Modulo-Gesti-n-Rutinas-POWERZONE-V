import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Target,
  BarChart3,
  Users,
  Trash2,
  UserPlus,
  Play,
  Pause,
  Dumbbell,
  Timer,
  RotateCcw,
} from "lucide-react";
import { routineService } from "../services/api";
import { Routine } from "../types";
import LoadingSpinner from "../components/LoadingSpinner";
import ConfirmModal from "../components/ConfirmModal";
import { useRoutines } from "../hooks/useRoutines";
import toast from "react-hot-toast";

const objectiveLabels: Record<string, string> = {
  GANANCIA_MUSCULAR: "Ganancia Muscular",
  PERDIDA_PESO: "Pérdida de Peso",
  RESISTENCIA: "Resistencia",
  FLEXIBILIDAD: "Flexibilidad",
  REHABILITACION: "Rehabilitación",
};

const objectiveColors: Record<string, string> = {
  GANANCIA_MUSCULAR: "bg-blue-100 text-blue-800",
  PERDIDA_PESO: "bg-red-100 text-red-800",
  RESISTENCIA: "bg-green-100 text-green-800",
  FLEXIBILIDAD: "bg-purple-100 text-purple-800",
  REHABILITACION: "bg-yellow-100 text-yellow-800",
};

const levelLabels: Record<string, string> = {
  PRINCIPIANTE: "Principiante",
  INTERMEDIO: "Intermedio",
  AVANZADO: "Avanzado",
};

const levelColors: Record<string, string> = {
  PRINCIPIANTE: "bg-emerald-100 text-emerald-800",
  INTERMEDIO: "bg-orange-100 text-orange-800",
  AVANZADO: "bg-red-100 text-red-800",
};

const statusLabels: Record<string, string> = {
  ACTIVA: "Activa",
  INACTIVA: "Inactiva",
  BORRADOR: "Borrador",
};

const statusDotColors: Record<string, string> = {
  ACTIVA: "bg-green-500",
  INACTIVA: "bg-gray-400",
  BORRADOR: "bg-yellow-500",
};

export default function RoutineDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { deleteRoutine } = useRoutines();
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (!id) return;
    routineService
      .getById(id)
      .then(setRoutine)
      .catch(() => toast.error("Error al cargar rutina"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    await deleteRoutine(id);
    navigate("/");
  };

  if (loading) return <LoadingSpinner message="Cargando rutina..." />;
  if (!routine) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Volver a rutinas</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div
                className={`w-3 h-3 rounded-full ${statusDotColors[routine.status]}`}
              />
              <h1 className="text-2xl font-bold text-gray-900">
                {routine.name}
              </h1>
            </div>
            <p className="text-gray-500 max-w-2xl">{routine.description}</p>
          </div>

          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <Link
              to={`/rutinas/${routine.id}/asignar`}
              className="flex items-center space-x-1 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              <span>Asignar</span>
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center space-x-1 px-4 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-xl hover:bg-red-100 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <Target className="h-5 w-5 text-primary-500 mb-2" />
          <p className="text-xs text-gray-500">Objetivo</p>
          <span
            className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              objectiveColors[routine.objective]
            }`}
          >
            {objectiveLabels[routine.objective]}
          </span>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <BarChart3 className="h-5 w-5 text-orange-500 mb-2" />
          <p className="text-xs text-gray-500">Nivel</p>
          <span
            className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              levelColors[routine.level]
            }`}
          >
            {levelLabels[routine.level]}
          </span>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <Clock className="h-5 w-5 text-green-500 mb-2" />
          <p className="text-xs text-gray-500">Duración</p>
          <p className="text-sm font-semibold text-gray-900">
            {routine.duration} semanas
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <Users className="h-5 w-5 text-purple-500 mb-2" />
          <p className="text-xs text-gray-500">Asignados</p>
          <p className="text-sm font-semibold text-gray-900">
            {routine._count?.assignments || 0}
          </p>
        </div>
      </div>

      {/* Lista de ejercicios */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Ejercicios ({routine.exercises.length})
        </h2>
        <div className="space-y-3">
          {routine.exercises.map((exercise, index) => (
            <div
              key={exercise.id || index}
              className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-100"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-primary-700">
                  {exercise.order}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{exercise.name}</h3>
                <div className="flex flex-wrap gap-3 mt-1.5 text-sm text-gray-500">
                  <span className="flex items-center space-x-1">
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{exercise.sets} series</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Target className="h-3.5 w-3.5" />
                    <span>{exercise.reps} reps</span>
                  </span>
                  {exercise.weight && (
                    <span className="flex items-center space-x-1">
                      <Dumbbell className="h-3.5 w-3.5" />
                      <span>{exercise.weight}</span>
                    </span>
                  )}
                  <span className="flex items-center space-x-1">
                    <Timer className="h-3.5 w-3.5" />
                    <span>{exercise.restTime}s descanso</span>
                  </span>
                </div>
                {exercise.notes && (
                  <p className="text-xs text-gray-400 mt-1 italic">
                    {exercise.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clientes asignados */}
      {routine.assignments && routine.assignments.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Clientes Asignados ({routine.assignments.length})
          </h2>
          <div className="space-y-2">
            {routine.assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {assignment.client.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {assignment.client.email}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    assignment.status === "ACTIVA"
                      ? "bg-green-100 text-green-800"
                      : assignment.status === "COMPLETADA"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {assignment.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Desactivar Rutina"
        message="¿Estás seguro de desactivar esta rutina? Los clientes asignados perderán acceso a ella."
        confirmLabel="Desactivar"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}

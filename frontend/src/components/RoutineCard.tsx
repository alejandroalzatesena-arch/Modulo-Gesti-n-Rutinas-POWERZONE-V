import { Link } from "react-router-dom";
import { Clock, Target, BarChart3, Users, ChevronRight } from "lucide-react";
import { Routine } from "../types";

const objectiveColors: Record<string, string> = {
  GANANCIA_MUSCULAR: "bg-blue-100 text-blue-800",
  PERDIDA_PESO: "bg-red-100 text-red-800",
  RESISTENCIA: "bg-green-100 text-green-800",
  FLEXIBILIDAD: "bg-purple-100 text-purple-800",
  REHABILITACION: "bg-yellow-100 text-yellow-800",
};

const objectiveLabels: Record<string, string> = {
  GANANCIA_MUSCULAR: "Ganancia Muscular",
  PERDIDA_PESO: "Pérdida de Peso",
  RESISTENCIA: "Resistencia",
  FLEXIBILIDAD: "Flexibilidad",
  REHABILITACION: "Rehabilitación",
};

const levelColors: Record<string, string> = {
  PRINCIPIANTE: "bg-emerald-100 text-emerald-800",
  INTERMEDIO: "bg-orange-100 text-orange-800",
  AVANZADO: "bg-red-100 text-red-800",
};

const statusColors: Record<string, string> = {
  ACTIVA: "bg-green-500",
  INACTIVA: "bg-gray-400",
  BORRADOR: "bg-yellow-500",
};

interface RoutineCardProps {
  routine: Routine;
}

export default function RoutineCard({ routine }: RoutineCardProps) {
  return (
    <Link
      to={`/rutinas/${routine.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-primary-200 transition-all duration-200"
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <div
                className={`w-2.5 h-2.5 rounded-full ${statusColors[routine.status]}`}
              />
              <h3 className="font-semibold text-gray-900 text-lg">
                {routine.name}
              </h3>
            </div>
            <p className="text-sm text-gray-500 line-clamp-2">
              {routine.description}
            </p>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0 mt-1" />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              objectiveColors[routine.objective]
            }`}
          >
            {objectiveLabels[routine.objective]}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              levelColors[routine.level]
            }`}
          >
            {routine.level}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Target className="h-4 w-4" />
              <span>{routine.exercises.length} ejercicios</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{routine.duration} sem</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{routine._count?.assignments || 0} asignados</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

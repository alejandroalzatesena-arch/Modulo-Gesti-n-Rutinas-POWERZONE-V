import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Dumbbell } from "lucide-react";
import { useRoutines } from "../hooks/useRoutines";
import RoutineCard from "../components/RoutineCard";
import FilterBar from "../components/FilterBar";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

export default function RoutinesListPage() {
  const { routines, loading, fetchRoutines } = useRoutines();
  const [filters, setFilters] = useState<{
    search?: string;
    objective?: string;
    level?: string;
    status?: string;
  }>({});

  useEffect(() => {
    fetchRoutines(filters);
  }, [filters, fetchRoutines]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mis Rutinas</h1>
          <p className="text-gray-500 mt-1">
            {routines.length} rutina{routines.length !== 1 ? "s" : ""} en total
          </p>
        </div>
        <Link
          to="/rutinas/nueva"
          className="mt-4 sm:mt-0 inline-flex items-center space-x-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-sm"
        >
          <Plus className="h-5 w-5" />
          <span>Nueva Rutina</span>
        </Link>
      </div>

      {/* Filtros */}
      <div className="mb-6">
        <FilterBar filters={filters} onFilterChange={setFilters} />
      </div>

      {/* Contenido */}
      {loading ? (
        <LoadingSpinner message="Cargando rutinas..." />
      ) : routines.length === 0 ? (
        <EmptyState
          title="No hay rutinas"
          description={
            Object.values(filters).some(Boolean)
              ? "No se encontraron rutinas con los filtros aplicados"
              : "Crea tu primera rutina para comenzar"
          }
          icon={<Dumbbell className="h-8 w-8 text-gray-400" />}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {routines.map((routine) => (
            <RoutineCard key={routine.id} routine={routine} />
          ))}
        </div>
      )}
    </div>
  );
}

import { Search, X } from "lucide-react";
import {
  OBJECTIVE_OPTIONS,
  LEVEL_OPTIONS,
  STATUS_OPTIONS,
} from "../types";

interface FilterBarProps {
  filters: {
    search?: string;
    objective?: string;
    level?: string;
    status?: string;
  };
  onFilterChange: (filters: FilterBarProps["filters"]) => void;
}

export default function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const updateFilter = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value || undefined });
  };

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Búsqueda */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar rutinas..."
            value={filters.search || ""}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
        </div>

        {/* Objetivo */}
        <select
          value={filters.objective || ""}
          onChange={(e) => updateFilter("objective", e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
        >
          <option value="">Todos los objetivos</option>
          {OBJECTIVE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Nivel */}
        <select
          value={filters.level || ""}
          onChange={(e) => updateFilter("level", e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
        >
          <option value="">Todos los niveles</option>
          {LEVEL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Estado */}
        <select
          value={filters.status || ""}
          onChange={(e) => updateFilter("status", e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
        >
          <option value="">Todos los estados</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Limpiar filtros */}
        {hasFilters && (
          <button
            onClick={() =>
              onFilterChange({
                search: undefined,
                objective: undefined,
                level: undefined,
                status: undefined,
              })
            }
            className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="h-4 w-4" />
            <span>Limpiar</span>
          </button>
        )}
      </div>
    </div>
  );
}

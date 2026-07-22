import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Check, Search, UserPlus } from "lucide-react";
import { routineService, clientService, assignmentService } from "../services/api";
import { Routine, Client } from "../types";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import toast from "react-hot-toast";

export default function AssignRoutinePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      routineService.getById(id),
      clientService.getAll(),
    ])
      .then(([routineData, clientsData]) => {
        setRoutine(routineData);
        setClients(clientsData);
      })
      .catch(() => toast.error("Error al cargar datos"))
      .finally(() => setLoading(false));
  }, [id]);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(search.toLowerCase()) ||
      client.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleClient = (clientId: string) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleAssign = async () => {
    if (!id || selectedClients.length === 0) return;
    setSubmitting(true);
    try {
      const result = await assignmentService.assign(id, selectedClients);
      toast.success(
        `Rutina asignada a ${result.assigned} cliente(s)` +
          (result.skipped > 0 ? ` (${result.skipped} ya asignados)` : "")
      );
      navigate(`/rutinas/${id}`);
    } catch {
      toast.error("Error al asignar rutina");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Cargando datos..." />;
  if (!routine) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-1 text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Volver</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Asignar Rutina
        </h1>
        <p className="text-gray-500 mt-1">
          Asignar "<strong>{routine.name}</strong>" a clientes
        </p>
      </div>

      {/* Búsqueda */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar clientes por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
        </div>
      </div>

      {/* Lista de clientes */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredClients.length === 0 ? (
          <EmptyState
            title="No hay clientes"
            description={
              search
                ? "No se encontraron clientes con esa búsqueda"
                : "No hay clientes disponibles"
            }
          />
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredClients.map((client) => {
              const isSelected = selectedClients.includes(client.id);
              return (
                <button
                  key={client.id}
                  onClick={() => toggleClient(client.id)}
                  className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                    isSelected
                      ? "bg-primary-50 border-l-4 border-primary-500"
                      : "hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                >
                  <div>
                    <p className="font-medium text-gray-900">{client.name}</p>
                    <p className="text-sm text-gray-500">{client.email}</p>
                    {client.phone && (
                      <p className="text-xs text-gray-400">{client.phone}</p>
                    )}
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-primary-500 border-primary-500"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <Check className="h-4 w-4 text-white" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Botón de asignar */}
      {selectedClients.length > 0 && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-primary-600">
                {selectedClients.length}
              </span>{" "}
              cliente{selectedClients.length !== 1 ? "s" : ""} seleccionado
              {selectedClients.length !== 1 ? "s" : ""}
            </p>
            <button
              onClick={handleAssign}
              disabled={submitting}
              className="flex items-center space-x-2 px-5 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              <span>Asignar Rutina</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

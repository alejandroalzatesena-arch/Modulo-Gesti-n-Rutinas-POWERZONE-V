import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import Navbar from "./components/Navbar";
import LoadingSpinner from "./components/LoadingSpinner";
import LoginPage from "./pages/LoginPage";
import RoutinesListPage from "./pages/RoutinesListPage";
import CreateRoutinePage from "./pages/CreateRoutinePage";
import RoutineDetailPage from "./pages/RoutineDetailPage";
import AssignRoutinePage from "./pages/AssignRoutinePage";
import ClientsPage from "./pages/ClientsPage";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner message="Verificando sesión..." fullScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated && <Navbar />}
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <RoutinesListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rutinas/nueva"
          element={
            <ProtectedRoute>
              <CreateRoutinePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rutinas/:id"
          element={
            <ProtectedRoute>
              <RoutineDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rutinas/:id/asignar"
          element={
            <ProtectedRoute>
              <AssignRoutinePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clientes"
          element={
            <ProtectedRoute>
              <ClientsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

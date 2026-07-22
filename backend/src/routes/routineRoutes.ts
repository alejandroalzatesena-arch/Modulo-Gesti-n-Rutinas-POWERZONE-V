import { Router } from "express";
import { RoutineController } from "../controllers/routineController";
import { AssignmentController } from "../controllers/assignmentController";
import { authenticate, authorize } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const routineController = new RoutineController();
const assignmentController = new AssignmentController();

// Todas las rutas requieren autenticación y rol de entrenador
router.use(authenticate, authorize("ENTRENADOR"));

// ============================================================
// Rutas de Rutinas
// ============================================================

// GET /api/routines - Listar rutinas (con filtros)
router.get(
  "/",
  asyncHandler(routineController.findAll.bind(routineController))
);

// POST /api/routines - Crear rutina
router.post(
  "/",
  asyncHandler(routineController.create.bind(routineController))
);

// GET /api/routines/:id - Obtener detalle de rutina
router.get(
  "/:id",
  asyncHandler(routineController.findById.bind(routineController))
);

// PUT /api/routines/:id - Actualizar rutina
router.put(
  "/:id",
  asyncHandler(routineController.update.bind(routineController))
);

// DELETE /api/routines/:id - Desactivar rutina
router.delete(
  "/:id",
  asyncHandler(routineController.delete.bind(routineController))
);

// ============================================================
// Rutas de Asignaciones (anidadas bajo /api/routines)
// ============================================================

// POST /api/routines/:routineId/assign - Asignar rutina a clientes
router.post(
  "/:routineId/assign",
  asyncHandler(assignmentController.assign.bind(assignmentController))
);

// GET /api/routines/:routineId/assignments - Ver clientes asignados
router.get(
  "/:routineId/assignments",
  asyncHandler(
    assignmentController.getByRoutine.bind(assignmentController)
  )
);

export default router;

import { Router } from "express";
import { ClientController } from "../controllers/clientController";
import { AssignmentController } from "../controllers/assignmentController";
import { authenticate, authorize } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const clientController = new ClientController();
const assignmentController = new AssignmentController();

// Todas las rutas requieren autenticación
router.use(authenticate, authorize("ENTRENADOR"));

// GET /api/clients - Listar clientes
router.get(
  "/",
  asyncHandler(clientController.findAll.bind(clientController))
);

// GET /api/clients/:id - Detalle de cliente
router.get(
  "/:id",
  asyncHandler(clientController.findById.bind(clientController))
);

// ============================================================
// Rutas de Asignación independientes
// ============================================================

// PATCH /api/clients/assignments/:assignmentId/status - Actualizar estado
router.patch(
  "/assignments/:assignmentId/status",
  asyncHandler(assignmentController.updateStatus.bind(assignmentController))
);

// DELETE /api/clients/assignments/:assignmentId - Eliminar asignación
router.delete(
  "/assignments/:assignmentId",
  asyncHandler(assignmentController.remove.bind(assignmentController))
);

export default router;

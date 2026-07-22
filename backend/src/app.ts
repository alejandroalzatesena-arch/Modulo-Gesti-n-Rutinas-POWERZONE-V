import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import routineRoutes from "./routes/routineRoutes";
import clientRoutes from "./routes/clientRoutes";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();

// ============================================================
// Middleware globales
// ============================================================
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================================
// Rutas de la API
// ============================================================
app.use("/api/auth", authRoutes);
app.use("/api/routines", routineRoutes);
app.use("/api/clients", clientRoutes);

// Ruta de salud del servidor
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "PowerZone API funcionando correctamente",
    timestamp: new Date().toISOString(),
  });
});

// ============================================================
// Middleware de errores (al final de todas las rutas)
// ============================================================
app.use(errorHandler);

export default app;

import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

/**
 * Clase de error personalizada para errores controlados de la aplicación
 */
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Middleware global de manejo de errores
 * Captura errores de Zod, errores conocidos (AppError) y errores inesperados
 */
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error("❌ Error:", err.message);

  // Errores de validación Zod
  if (err instanceof ZodError) {
    const messages = err.errors.map((e) => `${e.path.join(".")}: ${e.message}`);
    res.status(400).json({
      success: false,
      message: "Error de validación",
      errors: messages,
    });
    return;
  }

  // Errores controlados de la aplicación
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Errores inesperados
  res.status(500).json({
    success: false,
    message: "Error interno del servidor",
  });
}

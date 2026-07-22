import { Request, Response, NextFunction } from "express";

/**
 * Wrapper para funciones async de Express
 * Captura errores y los pasa al middleware de errores
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}

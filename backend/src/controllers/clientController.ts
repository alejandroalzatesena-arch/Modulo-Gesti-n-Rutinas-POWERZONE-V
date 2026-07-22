import { Response } from "express";
import { AuthRequest } from "../types";
import { ClientService } from "../services/clientService";

const clientService = new ClientService();

export class ClientController {
  /**
   * GET /api/clients
   * Lista todos los clientes
   */
  async findAll(req: AuthRequest, res: Response) {
    const { search } = req.query;
    const clients = await clientService.findAll(search as string);

    res.json({
      success: true,
      message: "Clientes obtenidos exitosamente",
      data: clients,
    });
  }

  /**
   * GET /api/clients/:id
   * Obtiene un cliente con sus asignaciones
   */
  async findById(req: AuthRequest, res: Response) {
    const client = await clientService.findById(req.params.id);

    if (!client) {
      res.status(404).json({
        success: false,
        message: "Cliente no encontrado",
      });
      return;
    }

    res.json({
      success: true,
      message: "Cliente obtenido exitosamente",
      data: client,
    });
  }
}

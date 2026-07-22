import { prisma } from "../utils/prisma";

export class ClientService {
  /**
   * Obtiene todos los clientes disponibles
   */
  async findAll(search?: string) {
    const where = {
      role: "CLIENTE" as const,
      ...(search && {
        OR: [
          { name: { contains: search } },
          { email: { contains: search } },
        ],
      }),
    };

    const clients = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        _count: {
          select: { assignments: true },
        },
      },
      orderBy: { name: "asc" },
    });

    return clients;
  }

  /**
   * Obtiene un cliente por ID
   */
  async findById(id: string) {
    const client = await prisma.user.findFirst({
      where: { id, role: "CLIENTE" },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        assignments: {
          include: {
            routine: {
              include: {
                exercises: { orderBy: { order: "asc" } },
                trainer: { select: { id: true, name: true } },
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return client;
  }
}

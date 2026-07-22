import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Poblando base de datos...");

  // Crear contraseña hasheada
  const hashedPassword = await bcrypt.hash("123456", 10);

  // Crear entrenador
  const trainer = await prisma.user.upsert({
    where: { email: "entrenador@powerzone.com" },
    update: {},
    create: {
      email: "entrenador@powerzone.com",
      password: hashedPassword,
      name: "Carlos Mendoza",
      role: "ENTRENADOR",
      phone: "300-123-4567",
    },
  });

  // Crear clientes de prueba
  const clients = await Promise.all([
    prisma.user.upsert({
      where: { email: "ana@email.com" },
      update: {},
      create: {
        email: "ana@email.com",
        password: hashedPassword,
        name: "Ana García",
        role: "CLIENTE",
        phone: "301-234-5678",
      },
    }),
    prisma.user.upsert({
      where: { email: "pedro@email.com" },
      update: {},
      create: {
        email: "pedro@email.com",
        password: hashedPassword,
        name: "Pedro López",
        role: "CLIENTE",
        phone: "302-345-6789",
      },
    }),
    prisma.user.upsert({
      where: { email: "maria@email.com" },
      update: {},
      create: {
        email: "maria@email.com",
        password: hashedPassword,
        name: "María Rodríguez",
        role: "CLIENTE",
        phone: "303-456-7890",
      },
    }),
    prisma.user.upsert({
      where: { email: "jose@email.com" },
      update: {},
      create: {
        email: "jose@email.com",
        password: hashedPassword,
        name: "José Martínez",
        role: "CLIENTE",
        phone: "304-567-8901",
      },
    }),
    prisma.user.upsert({
      where: { email: "laura@email.com" },
      update: {},
      create: {
        email: "laura@email.com",
        password: hashedPassword,
        name: "Laura Sánchez",
        role: "CLIENTE",
        phone: "305-678-9012",
      },
    }),
  ]);

  // Crear rutina de ejemplo 1: Ganancia muscular
  const routine1 = await prisma.routine.upsert({
    where: { id: "routine-demo-1" },
    update: {},
    create: {
      id: "routine-demo-1",
      name: "Fuerza Full Body",
      objective: "GANANCIA_MUSCULAR",
      description:
        "Rutina completa de fuerza para todo el cuerpo. Ideal para intermedios que buscan aumentar masa muscular con ejercicios compuestos.",
      duration: 8,
      level: "INTERMEDIO",
      status: "ACTIVA",
      trainerId: trainer.id,
      exercises: {
        create: [
          {
            name: "Sentadilla con barra",
            sets: 4,
            reps: "8-10",
            weight: "60-80 kg",
            restTime: 90,
            notes: "Mantener espalda recta",
            order: 1,
          },
          {
            name: "Press de banca",
            sets: 4,
            reps: "8-10",
            weight: "50-70 kg",
            restTime: 90,
            notes: "Controlar la bajada",
            order: 2,
          },
          {
            name: "Remo con barra",
            sets: 4,
            reps: "10-12",
            weight: "40-60 kg",
            restTime: 60,
            notes: "Apretar escápulas",
            order: 3,
          },
          {
            name: "Press militar",
            sets: 3,
            reps: "10-12",
            weight: "30-40 kg",
            restTime: 60,
            notes: "No arquear la espalda",
            order: 4,
          },
          {
            name: "Peso muerto rumano",
            sets: 3,
            reps: "10-12",
            weight: "50-70 kg",
            restTime: 90,
            notes: "Flexionar caderas",
            order: 5,
          },
        ],
      },
    },
  });

  // Crear rutina de ejemplo 2: Pérdida de peso
  const routine2 = await prisma.routine.upsert({
    where: { id: "routine-demo-2" },
    update: {},
    create: {
      id: "routine-demo-2",
      name: "Quema Total",
      objective: "PERDIDA_PESO",
      description:
        "Circuito de alta intensidad para quemar grasa. Combina ejercicios de fuerza y cardio para maximizar la quema calórica.",
      duration: 6,
      level: "PRINCIPIANTE",
      status: "ACTIVA",
      trainerId: trainer.id,
      exercises: {
        create: [
          {
            name: "Burpees",
            sets: 3,
            reps: "12",
            weight: "Peso corporal",
            restTime: 45,
            notes: "Saltar alto",
            order: 1,
          },
          {
            name: "Mountain climbers",
            sets: 3,
            reps: "20",
            weight: "Peso corporal",
            restTime: 30,
            notes: "Rápido y controlado",
            order: 2,
          },
          {
            name: "Sentadilla con salto",
            sets: 3,
            reps: "15",
            weight: "Peso corporal",
            restTime: 45,
            notes: "Aterrizar suave",
            order: 3,
          },
          {
            name: "Flexiones",
            sets: 3,
            reps: "12-15",
            weight: "Peso corporal",
            restTime: 30,
            notes: "Core firme",
            order: 4,
          },
        ],
      },
    },
  });

  // Crear una asignación de ejemplo
  await prisma.assignment.upsert({
    where: { routineId_clientId: { routineId: routine1.id, clientId: clients[0].id } },
    update: {},
    create: {
      routineId: routine1.id,
      clientId: clients[0].id,
      status: "ACTIVA",
    },
  });

  await prisma.assignment.upsert({
    where: { routineId_clientId: { routineId: routine2.id, clientId: clients[1].id } },
    update: {},
    create: {
      routineId: routine2.id,
      clientId: clients[1].id,
      status: "ACTIVA",
    },
  });

  console.log("✅ Base de datos poblada exitosamente");
  console.log("📧 Entrenador: entrenador@powerzone.com / 123456");
  console.log("📧 Clientes: ana@email.com, pedro@email.com, etc. / 123456");
}

main()
  .catch((e) => {
    console.error("❌ Error al poblar la base de datos:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

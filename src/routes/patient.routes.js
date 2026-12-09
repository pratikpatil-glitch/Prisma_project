import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// 1. create patient
router.post("/", async (req, res) => {
  const { name, age, email, phone, village } = req.body;
  try {
    const patient = await prisma.patient.create({
      data: { name, age, email, phone, village },
    });
    res.status(201).json({ message: "patient is created", data: patient });
  } catch (error) {
    res
      .status(500)
      .json({ message: "patient not created", error: error.message });
  }
});

// 2. get all patient
router.get("/", async (req, res) => {
  // const allPatient = await prisma.patient.findMany();

  const [allPatient, count] = await Promise.all([
    prisma.patient.findMany(),
    prisma.patient.count(),
  ]);

  res.status(201).json({ count: count, data: allPatient });
});

// 3. get patient by id
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  const patient = await prisma.patient.findUnique({ where: { id } });

  if (!patient) {
    res.status(404).json({ message: "user not found !" });
  }

  res.status(201).json({ data: patient });
});

// 4. UPDATE PATIENT
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email, phone, village } = req.body;

  const patient = await prisma.patient.update({
    where: { id },
    data: { name, age, email, phone, village },
  });

  res.status(201).json({ message: "patient is updated", data: patient });
});

// 5. delete patient
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const patient = await prisma.patient.delete({
    where: { id },
  });

  res.status(201).json({ message: "user is deleted", data: patient });
});

// include: get patient with appointments
router.get("/relations/include", async (req, res) => {
  try {
    const patient = await prisma.patient.findMany({
      include: {
        appointments: true,
      },
    });

    res.status(200).json({ data: patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// select: select specfic patient and appointmnts filed
router.get("/relations/select", async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      select: {
        id: true,
        name: true,
        email: true,

        appointments: {
          select: {
            id: true,
            date: true,
            status: true,
          },
        },
      },
    });

    res.status(200).json({ data: patients });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// nested reads: get patient , appoin, doctors
router.get("/relations/nested-reads/:id", async (req, res) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: {
        id: Number(req.params.id),
      },
      include: {
        appointments: {
          include: {
            doctor: true,
          },
        },
      },
    });

    if (!patient) {
      return res.status(404).json({ message: "patient not found" });
    }

    res.status(200).json({ data: patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// create a appoinments for existing patient
router.post("/:id/appointments", async (req, res) => {
  try {
    const patient = await prisma.patient.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        appointments: {
          create: {
            date: new Date(req.body.date),
            status: req.body.status,
          },
        },
      },
      include: {
        appointments: true,
      },
    });

    res.status(201).json({ message: "appointments created", data: patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// nested uppdate: updated appon through patient
router.patch("/:patientId/appointments/:appointmentId", async (req, res) => {
  try {
    const patient = await prisma.patient.update({
      where: {
        id: Number(req.params.patientId),
      },
      data: {
        appointments: {
          update: {
            where: {
              id: Number(req.params.appointmentId),
            },
            data: {
              status: req.body.status,
            },
          },
        },
      },
      include: {
        appointments: true,
      },
    });

    res.status(200).json({
      message: "appointment updated",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// nested delete: delete app through patient
router.delete("/:patientId/appointments/:appointmentId", async (req, res) => {
  try {
    const patient = await prisma.patient.update({
      where: {
        id: Number(req.params.patientId),
      },
      data: {
        appointments: {
          delete: {
            id: Number(req.params.appointmentId),
          },
        },
      },
      include: {
        appointments: true,
      },
    });

    res.status(200).json({
      message: "appointment deleted",
      data: patient,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// 1. create patient
router.post("/", async (req, res) => {
  const { name, age, email } = req.body;
  try {
    const patient = await prisma.patient.create({ data: { name, age, email } });
    res.status(201).json({ message: "patient is created", data: patient });
  } catch (error) {
    res.status(500).json({ message: "patient not created" });
  }
});

// 2. get all patient
router.get("/", async (req, res) => {
  const allPatient = await prisma.patient.findMany();
  res.status(201).json({ data: allPatient });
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
  const { name, age, email } = req.body;

  const patient = await prisma.patient.update({
    where: { id },
    data: { name, age, email },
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

export default router;

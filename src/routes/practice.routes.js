import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// add patients
router.post("/addPatients", async (req, res) => {
  //   const { name, age, email, phone, village } = req.body;
  const patients = Array.isArray(req.body) ? req.body : [req.body];

  console.log(patients);

  try {
    const patient = await prisma.patient.createManyAndReturn({
      //   data: { name, age, email, phone },
      data: patients,
    });

    console.log("----> ", patient);
    res.status(201).json({ Message: "Patients is created", Data: patient });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ Message: "patients are not created", error: error.Message });
  }
});

// delete all patient
router.delete("/deleteAll", async (req, res) => {
  const patient = await prisma.patient.deleteMany();
  res.status(201).json({ message: "user is deleted", data: patient });
});

// add dcotors
router.post("/addDoctors", async (req, res) => {
  const doctors = Array.isArray(req.body) ? req.body : [req.body];

  console.log(doctors);

  try {
    const doctor = await prisma.doctor.createManyAndReturn({
      data: doctors,
    });

    console.log("----> ", doctor);
    res.status(201).json({ Message: "doctors is created", Data: doctor });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ Message: "doctors are not created", error: error.Message });
  }
});

// add appoinments
router.post("/addApp", async (req, res) => {
  const appoins = Array.isArray(req.body) ? req.body : [req.body];

  console.log(appoins);

  try {
    const appoin = await prisma.appointment.createManyAndReturn({
      data: appoins,
    });

    console.log("----> ", appoin);
    res.status(201).json({ Message: "doctors is created", Data: appoin });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ Message: "doctors are not created", error: error.Message });
  }
});

// delete all appoinments
router.delete("/deleteAllApp", async (req, res) => {
  const patient = await prisma.appointment.deleteMany();
  res.status(201).json({ message: "user is deleted", data: patient });
});

export default router;

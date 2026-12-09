import prisma from "../db/prisma.js";
import express from "express";

const router = express.Router();

// Connect: Connect existing doctor to appointment
router.patch("/:id/connect-doctor", async (req, res) => {
  console.log("appoinment id: ", req.params.id);
  console.log("doctor id: ", req.body.doctorId);

  try {
    const appointment = await prisma.appointment.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        doctor: {
          connect: {
            id: Number(req.body.doctorId),
          },
        },
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(200).json({
      message: "doctor connected",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// disconnect: disconnect existing doctor to appointment
router.patch("/:id/disconnect-doctor", async (req, res) => {
  console.log("appoinment id: ", req.params.id);
  console.log("doctor id: ", req.body.doctorId);

  try {
    const appointment = await prisma.appointment.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        doctor: {
          disconnect: true,
        },
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(200).json({
      message: "doctor disconnected",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", (req, res) => {
  res.json({
    message: "appoinment routes",
  });
});

export default router;

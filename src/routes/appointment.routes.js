import { Prisma } from "@prisma/client";
import prisma from "../db/prisma.js";
import express from "express";

const router = express.Router();

// Interactive transaction: create Appointment
router.post("/interactive", async (req, res) => {
  try {
    const { patientId, doctorId, date } = req.body;

    if (!patientId || !doctorId || !date) {
      return res
        .status(400)
        .json({ message: "please provide patientId, doctorId and date" });
    }

    const appoinment = await prisma.$transaction(
      async (tranClient) => {
        // find patient
        const patient = await tranClient.patient.findUnique({
          where: { id: patientId },
        });
        if (!patient) {
          throw new Error("Patient not found");
        }

        // check patient status
        if (!patient.isActive || patient.status !== "ACTIVE") {
          throw new Error("patient is inactive");
        }

        // find Doctor
        const doctor = await tranClient.doctor.findUnique({
          where: { id: doctorId },
        });
        if (!doctor) {
          throw new Error("Doctor not found");
        }

        // create Appointment
        const newAppointment = await tranClient.appointment.create({
          data: {
            date: new Date(date),
            status: "SCHEDULED",
            patientId,
            doctorId,
          },
        });

        return newAppointment;
      },
      {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      },
    );

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: appoinment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Sequential Transactions: create appointment and update the patient phone number in the same transaction.
router.post("/sequential", async (req, res) => {
  try {
    const { patientId, doctorId, date, phone } = req.body;

    const [updatedPatient, newAppointment] = await prisma.$transaction([
      // update patient
      prisma.patient.update({
        where: {
          id: patientId,
        },
        data: {
          phone: phone,
        },
      }),

      prisma.appointment.create({
        data: {
          date: date,
          status: "SCHEDULED",
          patientId: patientId,
          doctorId: doctorId,
        },
      }),
    ]);

    res.status(201).json({
      success: true,
      message: "patient updated and appointment created",
      data: {
        patient: updatedPatient,
        appoinment: newAppointment,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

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

//  Connect existing doctor or create new doctor
router.patch("/:id/connect-or-create-doctor", async (req, res) => {
  try {
    const { name, email, specialization } = req.body;

    const appointment = await prisma.appointment.update({
      where: {
        id: req.params.id,
      },
      data: {
        doctor: {
          connectOrCreate: {
            where: {
              email: email,
            },
            create: {
              name,
              email,
              specialization,
            },
          },
        },
      },
      include: {
        patient: true,
        doctor: true,
      },
    });

    res.status(200).json({
      message: "doctor connected or created",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

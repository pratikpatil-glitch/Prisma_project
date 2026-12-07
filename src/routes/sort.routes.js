import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// SORTING API
router.get("/", async (req, res) => {
  try {
    const { sortBy = "createdAt", order = "desc" } = req.query;

    // Allow only valid database fields
    const allowedValidFields = ["id", "name", "age", "email", "createdAt"];

    if (!allowedValidFields.includes(sortBy)) {
      return res.status(400).json({ message: "invalid sorting filed" });
    }

    const ASC_DESC = ["asc", "desc"];

    if (!ASC_DESC.includes(order)) {
      return res.status(400).json({
        message: "Order must be asc or desc",
      });
    }

    const patients = await prisma.patient.findMany({
      orderBy: {
        [sortBy]: order,
      },
    });

    console.log("patients: ", patients, "SORTBY: ", sortBy);

    res.status(200).json({
      total: patients.length,
      sortBy,
      order,
      data: patients,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

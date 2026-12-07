import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const patient = await prisma.patient.findMany({
    where: {
      name: { startsWith: "kr", mode: "insensitive" },
    },
  });

  res.json({
    patient,
  });
});

export default router;

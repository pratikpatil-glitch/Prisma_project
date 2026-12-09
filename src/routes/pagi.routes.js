import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);

  const skip = (page - 1) * limit;

  const totalPatients = await prisma.patient.count();

  const patients = await prisma.patient.findMany({
    skip: skip,
    take: limit,

    orderBy: {
      createdAt: "asc",
    },
  });

  const totalPage = Math.ceil(totalPatients / limit);

  res.status(200).json({
    success: true,
    pagination: {
      totalPatients,
      totalPage,
      currentPage: page,
      limit,
      hasNextPage: page < totalPage,
      hasPreviousPage: page > 1,
    },
    data: patients,
  });
});

export default router;

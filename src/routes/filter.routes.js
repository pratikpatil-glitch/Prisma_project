import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { name, age, minAge, maxAge, email, search, village } = req.query;

  const filters = [];

  if (name) {
    filters.push({ name: { contains: name, mode: "insensitive" } });
  }

  if (email) {
    filters.push({ email: { contains: email, mode: "insensitive" } });
  }

  if (search) {
    filters.push({
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ],
    });
  }

  const ageFilter = {};

  if (age !== undefined) {
    ageFilter.equals = Number(age);
  }

  if (minAge !== undefined) {
    ageFilter.gte = Number(minAge);
  }

  if (maxAge !== undefined) {
    ageFilter.lte = Number(maxAge);
  }

  if (Object.keys(ageFilter).length > 0) {
    filters.push({ age: ageFilter });
  }
  console.log("Entries of age filter: ", Object.entries(ageFilter));

  // const villageFilter = {};
  if (village) {
    const villageList = Array.isArray(village)
      ? village.map((v) => String(v).trim().filter(Boolean))
      : String(village)
          .split(",")
          .map((v) => v.trim())
          .filter(Boolean);

    if (villageList.length > 0) {
      filters.push({ village: { in: villageList, mode: "insensitive" } });
    }
  }

  const patients = await prisma.patient.findMany({ where: { AND: filters } });
  res.status(200).json({ count: patients.length, data: patients });
});

export default router;

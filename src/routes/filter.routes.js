import express from "express";
import prisma from "../db/prisma.js";

const router = express.Router();

// FILTERING API
router.get("/", async (req, res) => {
  try {
    const {
      name,
      email,
      age,
      minAge,
      maxAge,
      nameStartsWith,
      nameEndsWith,
      search,
    } = req.query;

    const filters = [];

    // GET http://localhost:3000/api/filter?name=Rahul
    if (name) {
      filters.push({
        name: {
          contains: name,
          mode: "insensitive",
        },
      });
    }

    // ?email=gmail.com
    if (email) {
      filters.push({ email: { contains: email, mode: "insensitive" } });
    }

    // ?nameStartsWith=Kr
    if (nameStartsWith) {
      filters.push({
        nameStartsWith: { contains: nameEndsWith, mode: "insensitive" },
      });
    }

    // Name ends with
    if (nameEndsWith) {
      filters.push({
        name: {
          endsWith: name,
          mode: "insensitive",
        },
      });
    }

    // Search name OR email
    if (search) {
      filters.push({
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      });
    }

    // Exact age and age range
    const ageFilter = {};

    // ?age=25
    if (age !== undefined) {
      ageFilter.equals = Number(age);
      console.log("age: ", ageFilter);
    }

    // ?minAge=25&maxAge=30
    if (minAge !== undefined) {
      ageFilter.gte = Number(minAge);
      console.log("min age: ", ageFilter);
    }
    if (maxAge !== undefined) {
      ageFilter.lte = Number(maxAge);
      console.log("max age: ", ageFilter);
    }

    if (Object.keys(ageFilter).length > 0) {
      filters.push({ age: ageFilter });
      console.log("main data: ", ageFilter, "--> ", filters);
    }

    const patients = await prisma.patient.findMany({
      where: {
        AND: filters,
      },
    });
    console.log("patients: ", patients);

    res.status(200).json({
      total: patients.length,
      data: patients,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

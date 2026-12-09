import express from "express";
import patientRoutes from "./routes/patient.routes.js";
import practiceRoutes from "./routes/practice.routes.js";
import filterRouts from "./routes/filter.routes.js";
import sortRoutes from "./routes/sort.routes.js";
import pagination from "./routes/pagi.routes.js";
import appoinments from "./routes/appointment.routes.js";

const app = express();

app.use(express.json());

app.use("/api/patients", patientRoutes);
app.use("/api/practice", practiceRoutes);
app.use("/api/filter", filterRouts);
app.use("/api/sort", sortRoutes);
app.use("/api/pagination", pagination);
app.use("/api/appointments", appoinments);

app.listen(process.env.PORT, () => {
  console.log(`server running at http://localhost:${process.env.PORT}`);
});

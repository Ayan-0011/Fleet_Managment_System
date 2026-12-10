const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const routes = require("./Routes/auth.routes");
const vehicleRoutes = require("./Routes/vehicale.routes");
const driverRouter = require("./Routes/Driver.routes");
const tripRouter = require("./Routes/trip.routes");
const FuelRouter = require("./Routes/fuel.Routes");
const MaintenanceRouter = require("./Routes/Maintenance.routes");

const app = express();
app.set("trust proxy", 1);

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://fleetops-management.vercel.app"
  ],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
}));


app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Fleet Management API is running" });
});

app.use("/api/auth", routes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/driver", driverRouter);
app.use("/api/trip", tripRouter);
app.use("/api/fuel", FuelRouter);
app.use("/api/maintenance", MaintenanceRouter);

module.exports = app;
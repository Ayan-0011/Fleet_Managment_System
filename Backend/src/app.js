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

const allowedOrigins = [
  "https://fleetops-management.vercel.app",
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests without an Origin header (e.g. health checks) are allowed.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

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

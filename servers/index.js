const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ==========================
// 📦 Temporary Storage
// ==========================
let alerts = [];

// ==========================
// 🚀 Test Route
// ==========================
app.get("/", (req, res) => {
  res.send("Emergency Alert Backend Running");
});

// ==========================
// 🚨 SOS API
// ==========================
app.post("/api/sos", (req, res) => {
  console.log("✅ API /api/sos HIT");

  const { latitude, longitude, mapLink, contacts } = req.body;

  if (!latitude || !longitude) {
    return res.status(400).json({
      status: "error",
      message: "Location is required",
    });
  }

  const alertData = {
    id: alerts.length + 1,
    latitude,
    longitude,
    mapLink,
    contacts: contacts || [],
    time: new Date().toLocaleString(),
  };

  alerts.push(alertData);

  console.log("🚨 SOS ALERT RECEIVED:");
  console.log(alertData);

  res.json({
    status: "success",
    message: "SOS alert saved successfully",
    data: alertData,
  });
});

// ==========================
// 📜 GET ALERT HISTORY
// ==========================
app.get("/api/alerts", (req, res) => {
  res.json({
    count: alerts.length,
    alerts: alerts,
  });
});

// ==========================
// 🚀 START SERVER
// ==========================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
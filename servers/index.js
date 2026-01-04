const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Emergency Alert Backend Running");
});

// SOS API
app.post("/api/sos", (req, res) => {
  console.log("✅ API /api/sos HIT");

  const { latitude, longitude, mapLink } = req.body;

  console.log("🚨 SOS ALERT RECEIVED");
  console.log("Latitude:", latitude);
  console.log("Longitude:", longitude);
  console.log("Map Link:", mapLink);

  res.json({
    status: "success",
    message: "SOS alert received successfully",
  });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

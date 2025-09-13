const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Dummy login route (we’ll expand later)
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "test@test.com" && password === "1234") {
    res.json({ token: "dummy-token" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Add vehicle → only owner
router.post("/add", auth("owner"), (req, res) => {
  // Normally you’d save vehicle to DB
  res.json({ message: "Vehicle added successfully" });
});

module.exports = router;

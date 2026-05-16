const express = require("express");
const router = express.Router();
const Package = require("../models/Package");
router.post("/", async (req, res) => {
  try {
    const { name, type, description, highlights, price } = req.body;

    if (!name || !price) return res.status(400).json({ error: "Name and price are required" });
    if (!["domestic", "international"].includes(type)) return res.status(400).json({ error: "Invalid type" });

    const newPackage = new Package({
      name,
      type,
      description,
      highlights,
      price: Number(price) // ensure price is a number
    });

    await newPackage.save();
    res.status(201).json(newPackage);
  } catch (err) {
    console.error("Error adding package:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// Get all Packages
router.get("/", async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching packages" });
  }
});

// Update Package
router.put("/:id", async (req, res) => {
  try {
    const updated = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Package not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error updating package" });
  }
});

// Delete Package
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Package.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Package not found" });
    res.json({ message: "Package deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error deleting package" });
  }
});

module.exports = router;

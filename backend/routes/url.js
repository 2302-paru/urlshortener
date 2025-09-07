const express = require("express");
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

const router = express.Router();

// POST /api/url/shorten
router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    const shortCode = nanoid(6);

    const newUrl = new Url({
      originalUrl: originalUrl.trim(),
      shortCode,
    });

    await newUrl.save();

    const base = `${req.protocol}://${req.get("host")}`;
    res.json({ shortCode, shortUrl: `${base}/${shortCode}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;

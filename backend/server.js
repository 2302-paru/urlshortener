const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const Url = require("./models/Url"); // Import model

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// Routes
const urlRoutes = require("./routes/url");
app.use("/api/url", urlRoutes);

// Redirect route
app.get("/:shortCode", async (req, res) => {
  try {
    const { shortCode } = req.params;
    const urlDoc = await Url.findOne({ shortCode });

    if (!urlDoc) {
      return res.status(404).send("❌ Short link not found");
    }

    urlDoc.clicks += 1;
    await urlDoc.save();

    // Ensure clean redirect (trim + add https if missing)
    const redirectUrl = /^https?:\/\//i.test(urlDoc.originalUrl.trim())
      ? urlDoc.originalUrl.trim()
      : `https://${urlDoc.originalUrl.trim()}`;

    return res.redirect(redirectUrl);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

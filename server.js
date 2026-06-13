const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.send("EventFlow Backend Running Successfully 🚀");
});

// MongoDB URI
const MONGO_URI =
  "mongodb+srv://event_user:Aswitha2425@cluster2.indboir.mongodb.net/eventflowdb?retryWrites=true&w=majority";

// MongoDB Connection
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:");
    console.error(err);
  });

// Activity Schema
const activitySchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Activity = mongoose.model("Activity", activitySchema);

// GET ALL ACTIVITIES
app.get("/api/activity", async (req, res) => {
  try {
    const activities = await Activity.find().sort({
      createdAt: -1,
    });

    res.json(activities);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// ADD ACTIVITY
app.post("/api/activity", async (req, res) => {
  try {
    const activity = new Activity({
      user: req.body.user,
      action: req.body.action,
    });

    const saved = await activity.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

// SEARCH ACTIVITY
app.get("/api/activity/search/:user", async (req, res) => {
  try {
    const activities = await Activity.find({
      user: {
        $regex: req.params.user,
        $options: "i",
      },
    });

    res.json(activities);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// DELETE ACTIVITY
app.delete("/api/activity/:id", async (req, res) => {
  try {
    const deleted = await Activity.findByIdAndDelete(
      req.params.id
    );

    if (!deleted) {
      return res.status(404).json({
        message: "Activity not found",
      });
    }

    res.json({
      message: "Activity deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// IMPORTANT FOR RENDER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
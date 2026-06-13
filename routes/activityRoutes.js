const express = require("express");
const router = express.Router();

const Activity = require("../models/Activity");


// GET ALL
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find();
    res.json(activities);
  } catch (err) {
    res.status(500).json(err);
  }
});


// ADD
router.post("/", async (req, res) => {
  try {
    const activity = new Activity({
      user: req.body.user,
      action: req.body.action,
    });

    const saved = await activity.save();

    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json(err);
  }
});


// SEARCH
router.get("/search/:user", async (req, res) => {
  try {

    const activities = await Activity.find({
      user: {
        $regex: req.params.user,
        $options: "i",
      },
    });

    res.json(activities);

  } catch (err) {
    res.status(500).json(err);
  }
});


// DELETE
router.delete("/:id", async (req, res) => {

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
      message: "Activity Deleted Successfully",
    });

  } catch (err) {

    res.status(500).json(err);

  }
});

module.exports = router;
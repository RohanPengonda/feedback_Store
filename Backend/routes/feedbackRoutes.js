import express from "express";
import feedback from "../modules/feedback.js";

const router = express.Router();

// get all feedbacks with optional search
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = { message: { $regex: search, $options: "i" } }; // case-insensitive search
    }

    const feedbacks = await feedback.find(query).sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch feedbacks" });
  }
});

// add new feedback 
router.post('/', async (req, res) => {
  try {
    const newFeedback = new feedback(req.body);
    const savedFeedback = await newFeedback.save();
    res.status(201).json(savedFeedback);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// // get all feedback
// router.get('/', async (req, res) => {
//   try {
//     const allFeedback = await feedback.find();
//     res.status(200).json(allFeedback);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });




export default router;
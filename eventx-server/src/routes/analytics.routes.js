import express from "express";
import User from "../models/User.js";

const router = express.Router();

// GET /api/analytics/summary
router.get("/summary", async (req, res) => {
   try {
      // --- Age Group Aggregation ---
      const ageGroups = await User.aggregate([
         {
            $bucket: {
               groupBy: "$age",
               boundaries: [0, 18, 25, 35, 45, 60, 100],
               default: "60+",
               output: { count: { $sum: 1 } },
            },
         },
      ]);
      const age = ageGroups.map((g) => ({
         name: `${g._id}`,
         value: g.count,
      }));

      // --- Gender Aggregation ---
      const genderGroups = await User.aggregate([
         { $group: { _id: "$gender", count: { $sum: 1 } } },
      ]);
      const gender = genderGroups.map((g) => ({
         name: g._id || "Unknown",
         value: g.count,
      }));

      // --- Location Aggregation ---
      const locationGroups = await User.aggregate([
         { $group: { _id: "$location", count: { $sum: 1 } } },
      ]);
      const location = locationGroups.map((g) => ({
         name: g._id || "Unknown",
         value: g.count,
      }));

      res.json({ age, gender, location });
   } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error fetching analytics data" });
   }
});

export default router;

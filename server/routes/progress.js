const express = require("express");
const Progress = require("../models/Progress");

const router = express.Router();

router.get("/:studentId", async (req, res) => {
    try {
        const progress = await Progress.findOne({
            studentId: req.params.studentId
        });

        if (!progress) {
            return res.json({
                studentId: req.params.studentId,
                completedMissions: [],
                artifacts: []
            });
        }

        res.json(progress);
    } catch (error) {
        console.error("Progress fetch error:", error);

        res.status(500).json({
            message: "Failed to fetch progress"
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const {
            studentId,
            completedMissions,
            artifacts
        } = req.body;

        if (!studentId) {
            return res.status(400).json({
                message: "studentId is required"
            });
        }

        const progress =
            await Progress.findOneAndUpdate(
                { studentId },

                {
                    studentId,
                    completedMissions:
                        completedMissions || [],
                    artifacts: artifacts || []
                },

                {
                    new: true,
                    upsert: true
                }
            );

        res.json(progress);
    } catch (error) {
        console.error("Progress save error:", error);

        res.status(500).json({
            message: "Failed to save progress"
        });
    }
});

module.exports = router;
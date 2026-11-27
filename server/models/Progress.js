const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
    {
        studentId: {
            type: String,
            required: true,
            unique: true
        },

        completedMissions: {
            type: [String],
            default: []
        },

        artifacts: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Progress",
    progressSchema
);
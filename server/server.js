const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const progressRoutes = require("./routes/progress");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "CodeVerse backend is running."
    });
});

app.get("/api", (req, res) => {
    res.json({
        message: "CodeVerse API is working."
    });
});

app.use("/api/progress", progressRoutes);

const MONGODB_URI =
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/codeverse";

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:",
            error
        );
    });
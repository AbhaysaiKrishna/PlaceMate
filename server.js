
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Job = require("./models/Job");
const Problem = require("./models/Problem");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
console.log("PLACE MATE UPDATED SERVER LOADED");

app.use("/api/problems-test", (req, res) => {
    res.json({ message: "DSA routes are loading!" });
});
console.log("TEST ROUTE REGISTERED");
// Home route
app.get("/", (req, res) => {
    res.send("Welcome to PlaceMate API!");
});

// Create a job application
app.post("/api/jobs", async (req, res) => {
    try {
        const job = await Job.create({
            company: req.body.company,
            role: req.body.role,
            location: req.body.location,
            status: req.body.status
        });

        res.status(201).json(job);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all job applications
app.get("/api/jobs", async (req, res) => {
    try {
        const jobs = await Job.find();
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get one job application
app.get("/api/jobs/:id", async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json(job);
    } catch (error) {
        res.status(400).json({ message: "Invalid job ID" });
    }
});

// Update a job application
app.put("/api/jobs/:id", async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            {
                company: req.body.company,
                role: req.body.role,
                location: req.body.location,
                status: req.body.status
            },
            { returnDocument: "after", runValidators: true }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json(job);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a job application
app.delete("/api/jobs/:id", async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        res.status(200).json({
            message: "Job application deleted successfully",
            job
        });
    } catch (error) {
        res.status(400).json({ message: "Invalid job ID" });
    }
});

// Create a DSA problem
app.post("/api/problems", async (req, res) => {
    try {
        const problem = await Problem.create(req.body);
        res.status(201).json(problem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all DSA problems
app.get("/api/problems", async (req, res) => {
    try {
        const problems = await Problem.find().sort({ createdAt: -1 });
        res.status(200).json(problems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update a DSA problem
app.put("/api/problems/:id", async (req, res) => {
    try {
        const problem = await Problem.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after", runValidators: true }
        );

        if (!problem) {
            return res.status(404).json({
                message: "Problem not found"
            });
        }

        res.status(200).json(problem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a DSA problem
app.delete("/api/problems/:id", async (req, res) => {
    try {
        const problem = await Problem.findByIdAndDelete(req.params.id);

        if (!problem) {
            return res.status(404).json({
                message: "Problem not found"
            });
        }

        res.status(200).json({
            message: "Problem deleted successfully",
            problem
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Start server after connecting to MongoDB
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully!");
        console.log("Registered routes:", app._router?.stack?.filter(r => r.route).map(r => r.route.path));

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

startServer();

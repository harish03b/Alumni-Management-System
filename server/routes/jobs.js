const express = require("express");
const path = require("path");
const multer = require("multer");

const Job = require("../models/Job");
const authenticateUser = require("../middleware/auth");

const router = express.Router();

// ===========================================
// Multer Configuration
// ===========================================

const storage = multer.diskStorage({

    destination(req, file, cb) {
        cb(null, path.join(__dirname, "../uploads"));
    },

    filename(req, file, cb) {

        cb(
            null,
            Date.now() + "-" + file.originalname
        );

    }

});

const upload = multer({ storage });


// ===========================================
// Post Job
// ===========================================

router.post(
    "/postjob",
    authenticateUser,
    upload.single("companyLogo"),
    async (req, res) => {

        try {

            const {

                jobTitle,
                companyName,
                jobLocation,
                jobDescription,
                qualifications,
                salaryRange,
                contactPerson,
                contactEmail,
                contactPhone,
                postingDuration

            } = req.body;

            const job = await Job.create({

                jobTitle,
                companyName,
                jobLocation,
                jobDescription,
                qualifications,
                salaryRange,
                contactPerson,
                contactEmail,
                contactPhone,
                postingDuration,

                companyLogo: req.file
                    ? `/uploads/${req.file.filename}`
                    : null

            });

            console.log("Job Posted:", job._id);

            if (req.headers.accept && req.headers.accept.includes("application/json")) {
                return res.status(201).json({
                    success: true,
                    message: "Job posted successfully",
                    job
                });
            }

            return res.redirect("/jobs-board");

        } catch (error) {

            console.error(error);

            if (req.headers.accept && req.headers.accept.includes("application/json")) {
                return res.status(500).json({
                    success: false,
                    message: "Unable to post job."
                });
            }

            return res.status(500).send("Unable to post job.");

        }

    }
);

// ===========================================
// Submit Job Application
// ===========================================

router.post(
    "/jobapply",
    upload.single("resume"),
    async (req, res) => {
        try {
            const fullName = req.body["full-name"];
            const email = req.body.email;

            if (!fullName || !email) {
                return res.status(400).json({
                    success: false,
                    message: "Full name and email are required."
                });
            }

            return res.status(201).json({
                success: true,
                message: "Job application submitted successfully.",
                applicant: fullName,
                resumeFile: req.file ? `/uploads/${req.file.filename}` : null
            });
        } catch (error) {
            console.error("Job Application Error:", error);
            return res.status(500).json({
                success: false,
                message: "Unable to submit job application."
            });
        }
    }
);


// ===========================================
// Get All Jobs
// ===========================================

router.get("/jobs", async (req, res) => {

    try {

        const jobs = await Job.find().sort({

            createdAt: -1

        });

        return res.json(jobs);

    } catch (error) {

        console.error(error);

        return res.status(500).send("Unable to fetch jobs.");

    }

});

module.exports = router;
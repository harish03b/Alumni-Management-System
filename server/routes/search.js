const express = require("express");

const User = require("../models/User");

const router = express.Router();


// ===========================================
// Search Users by Location
// ===========================================

router.post("/search", async (req, res) => {

    try {

        const locationTerm = (req.body.locationsearch || "").trim();
        const keywordTerm = (req.body.companysearch || "").trim();

        const query = {};

        if (locationTerm) {
            query.address = {
                $regex: locationTerm,
                $options: "i"
            };
        }

        if (keywordTerm) {
            query.$or = [
                { firstName: { $regex: keywordTerm, $options: "i" } },
                { lastName: { $regex: keywordTerm, $options: "i" } },
                { userType: { $regex: keywordTerm, $options: "i" } },
                { email: { $regex: keywordTerm, $options: "i" } },
                { address: { $regex: keywordTerm, $options: "i" } }
            ];
        }

        const users = await User.find(
            query,
            "firstName lastName userType email address"
        );

        return res.status(200).json(users);

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Search failed."

        });

    }

});


// ===========================================
// Get All Users
// ===========================================

router.get("/all-users", async (req, res) => {

    try {

        const users = await User.find(

            {},

            "firstName lastName userType email address"

        );

        return res.status(200).json(users);

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Unable to fetch users."

        });

    }

});

module.exports = router;
const jwt = require("jsonwebtoken");

const prefersJson = (req) =>
    req.xhr ||
    (req.headers.accept && req.headers.accept.includes("application/json")) ||
    req.is("application/json");

const authenticateUser = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            if (prefersJson(req)) {
                return res.status(401).json({
                    message: "Please login first.",
                    redirect: "/login"
                });
            }
            return res.redirect("/login");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();
    } catch (error) {
        console.error("Authentication Error:", error.message);

        if (prefersJson(req)) {
            return res.status(401).json({
                message: "Session expired. Please login again.",
                redirect: "/login"
            });
        }

        return res.redirect("/login");
    }
};

module.exports = authenticateUser;
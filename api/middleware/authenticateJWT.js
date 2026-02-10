const jwt = require("jsonwebtoken");
require("dotenv").config();
const jwtSecret = process.env.SECRET || 'fallback_secret';

const authenticateJWT = (req, res, next) => {
    const token = req.cookies.token; // Read token from cookies
    if (token) {
        jwt.verify(token, jwtSecret, {}, (err, user) => {
            if (err) return res.status(403).json("Token is not valid!"); // Forbidden if verify fails
            req.user = user;
            next();
        });
    } else {
        // If no token, we might want to return 401 Unauthorized or just proceed without user (depending on route)
        // For this app, protected routes should block. Let's return 401.
        return res.status(401).json("You are not authenticated!");
    }
};

module.exports = authenticateJWT;
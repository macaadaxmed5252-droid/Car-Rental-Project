const Client = require('../models/clientDB');

exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const userExist = await Client.findOne({ username });
        if (userExist) return res.status(422).json({ error: "User already exists" });

        const client = new Client({ username, password }); // Plain text password as requested
        await client.save();
        res.json(client);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const clientExist = await Client.findOne({ username });
        if (!clientExist) return res.json({ message: "User not found" });

        // Plain text comparison as requested
        if (password !== clientExist.password) {
            return res.json({ message: "Incorrect password" });
        }

        const jwt = require("jsonwebtoken");
        const jwtSecret = process.env.SECRET || 'fallback_secret';

        jwt.sign(
            { id: clientExist._id, username: clientExist.username, isAdmin: clientExist.isAdmin },
            jwtSecret,
            {},
            (err, token) => {
                if (err) throw err;
                res.cookie("token", token).json(clientExist);
            }
        );
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.logout = (req, res) => {
    res.cookie("token", "").json(true);
};

exports.checkAdmin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(403).json({ error: "Access denied. Admins only." });
    }
};

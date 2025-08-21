const jwt = require("jsonwebtoken");
const redis = require("../config/redis");

module.exports = async (req, res, next) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);


    const redisToken = await redis.get(`session:${decoded.id}`);
    if (!redisToken || redisToken !== token) {
      return res.status(401).json({ error: "Session expired" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};
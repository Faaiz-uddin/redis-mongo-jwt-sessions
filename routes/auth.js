const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controllers/authController");
const auth = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", auth, logout);


router.get("/profile", auth, (req, res) => {
  res.json({ message: "Welcome to your profile", user: req.user });
});



module.exports = router;
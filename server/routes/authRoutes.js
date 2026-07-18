const express = require("express");
const router = express.Router();

const {
  registerStudent,
  registerWarden,
  login,
} = require("../controllers/authController");


router.post("/register/student", registerStudent);

router.post("/register/warden", registerWarden);

router.post("/login", login);


module.exports = router;
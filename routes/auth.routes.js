const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/auth.controller");
const validateInput = require("../middleware/validateInput");

const router = express.Router();

router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  validateInput,
  register
);

router.post(
  "/login",
  body("email").isEmail(),
  body("password").exists(),
  validateInput,
  login
);

module.exports = router;

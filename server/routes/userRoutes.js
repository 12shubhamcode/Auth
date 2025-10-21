const express = require("express");
const userData = require("../controller/userController");
const userAuth = require("../middleware/userAuth");

const router = express.Router();

router.get("/data", userAuth, userData);

module.exports = router;

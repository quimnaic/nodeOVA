const express = require("express");
const router = express.Router();

const expertController = require("../controllers/expertController");

router.post("/evaluate", expertController.evaluate);

module.exports = router;
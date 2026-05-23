const express = require("express");
const promptController = require("../controllers/prompt-controller")
const routes = express.Router();


router.post("api/prompt", promptController.sendText);

module.exports = routes;
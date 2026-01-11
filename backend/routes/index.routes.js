const express = require("express");
const router = express.Router();

// Importa o controller
const indexController = require("../controllers/index.controller");

// Rota principal usando controller
router.get("/", indexController.home);

module.exports = router;

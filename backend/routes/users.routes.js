const express = require("express");
const router = express.Router();

const usersController = require("../controllers/users.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Criar usuário (aberto)
router.post("/", usersController.createUser);

// Listar usuários (PROTEGIDO)
router.get("/", authMiddleware, usersController.listUsers);

module.exports = router;

require("dotenv").config();

const express = require("express");
const app = express();

// Inicializa banco
require("./database/init");

// Rotas
const indexRoutes = require("./routes/index.routes");
const usersRoutes = require("./routes/users.routes");
const authRoutes = require("./routes/auth.routes");
const cors = require("cors");

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Rotas
app.use("/", indexRoutes);
app.use("/users", usersRoutes);
app.use("/auth", authRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

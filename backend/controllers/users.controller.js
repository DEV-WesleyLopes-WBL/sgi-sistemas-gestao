const db = require("../database/db");

// Criar usuário (aberto – apenas para testes)
function createUser(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Nome, email e senha são obrigatórios"
    });
  }

  const sql = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [name, email, password], function (err) {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    return res.status(201).json({
      success: true,
      message: "Usuário criado",
      data: { id: this.lastID }
    });
  });
}

// Listar usuários (protegido)
function listUsers(req, res) {
  const sql = `
    SELECT id, name, email, created_at
    FROM users
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    return res.json({
      success: true,
      data: rows
    });
  });
}

module.exports = { createUser, listUsers };

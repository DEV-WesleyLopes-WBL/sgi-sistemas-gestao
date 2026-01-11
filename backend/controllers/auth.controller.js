const db = require("../database/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Nome, email e senha são obrigatórios"
    });
  }

  const passwordHash = bcrypt.hashSync(password, 10);

  const sql = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.run(sql, [name, email, passwordHash], function (err) {
    if (err) {
      return res.status(400).json({
        success: false,
        message: "Email já cadastrado"
      });
    }

    return res.status(201).json({
      success: true,
      message: "Usuário registrado com sucesso"
    });
  });
}

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email e senha são obrigatórios"
    });
  }

  const sql = `SELECT * FROM users WHERE email = ?`;

  db.get(sql, [email], (err, user) => {
    if (err || !user) {
      return res.status(401).json({
        success: false,
        message: "Usuário ou senha inválidos"
      });
    }

    const passwordMatch = bcrypt.compareSync(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Usuário ou senha inválidos"
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      success: true,
      token
    });
  });
}

module.exports = { register, login };

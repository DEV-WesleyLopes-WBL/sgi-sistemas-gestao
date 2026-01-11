const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Token não fornecido"
    });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2) {
    return res.status(401).json({
      success: false,
      message: "Token mal formatado"
    });
  }

  const [scheme, token] = parts;
  if (scheme !== "Bearer") {
    return res.status(401).json({
      success: false,
      message: "Token mal formatado"
    });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({
        success: false,
        message: "Token inválido ou expirado"
      });
    }

    req.userId = decoded.id;
    next();
  });
}

module.exports = authMiddleware;

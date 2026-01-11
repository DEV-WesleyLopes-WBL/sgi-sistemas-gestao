// Controller principal da aplicação

function home(req, res) {
  res.json({
    message: "API SGI funcionando com controller 🚀",
    status: "ok"
  });
}

module.exports = {
  home
};

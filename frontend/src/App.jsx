import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./styles.css";

function App() {
  const [token, setToken] = useState(null);

  // 🔹 Ao carregar a aplicação, verifica se já existe token salvo
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  function handleLogin(token) {
    // 🔹 Salva token no navegador
    localStorage.setItem("token", token);
    setToken(token);
  }

  function handleLogout() {
    // 🔹 Remove token ao sair
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <div className="container">
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;

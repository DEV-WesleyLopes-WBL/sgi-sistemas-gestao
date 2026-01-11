import { useEffect, useState } from "react";
import { getUsers } from "../services/api";

function Dashboard({ token, onLogout }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      const result = await getUsers(token);
      if (result.success) {
        setUsers(result.data);
      }
    }

    loadUsers();
  }, [token]);

  return (
    <div>
      <div className="actions">
        <button onClick={onLogout}>Sair</button>
      </div>

      <h2>Usuários</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;

# SGI — Sistema de Gestão Interna

Projeto full stack desenvolvido com foco em aprendizado prático,
boas práticas e simulação de um sistema real utilizado em ambiente profissional.

O sistema possui autenticação, controle de acesso, API protegida e
front-end consumindo dados de forma segura.

---

## 🎯 Objetivo do Projeto

Este projeto foi criado para consolidar conhecimentos em:

- Desenvolvimento Full Stack
- Arquitetura cliente-servidor
- Autenticação com JWT
- Proteção de rotas
- Organização de código
- Boas práticas de segurança

---

## 🧱 Arquitetura

O sistema segue a arquitetura padrão de aplicações web modernas:

Frontend (React)
→ API REST (Node.js + Express)
→ Banco de Dados (SQLite)

O front-end nunca acessa o banco diretamente.
Toda comunicação é feita via API HTTP com autenticação.

---

## ⚙️ Tecnologias Utilizadas

### Backend
- Node.js
- Express
- SQLite
- JWT (jsonwebtoken)
- Bcrypt
- Dotenv
- CORS

### Frontend
- React
- Vite
- JavaScript
- CSS puro (sem framework)

---

## 🔐 Segurança

- Senhas não são armazenadas em texto puro
- Hash de senha utilizando bcrypt
- Autenticação baseada em JWT
- Rotas protegidas por middleware
- Token enviado via header Authorization (Bearer)

---

## ✨ Funcionalidades

- Registro de usuários
- Login com autenticação segura
- Geração de token JWT
- Rotas protegidas
- Listagem de usuários autenticados
- Logout no front-end

---

## ▶️ Como Executar o Projeto

### Backend
```bash
cd backend
npm install
node server.js

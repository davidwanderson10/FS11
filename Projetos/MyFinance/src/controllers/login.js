const express = require('express');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(express.json());

// Em produção, guarde esta chave em uma variável de ambiente (.env)
const SECRET_KEY = process.env.JWT;

// 1. ROTA DE LOGIN (Gera o Token)
async function login(req, res) {
  const { usuario, senha } = req.body;

  // Exemplo simples de validação (substitua pela consulta ao seu banco de dados)
  if (usuario === 'admin' && senha === '1234') {
    const payload = { id: 1, usuario: 'admin', role: 'gerente' };

    // Assina e gera o token com expiração de 1 hora
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '5h' });

    return res.json({ token });
  }

  return res.status(401).json({ erro: 'Credenciais inválidas' });
};

module.exports = {
    login

};
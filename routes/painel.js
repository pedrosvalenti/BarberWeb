import express from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile('painel.html', { root: 'views' });
});

router.post('/agendar', async (req, res) => {
  const { cliente_nome, data, hora, servico } = req.body;
  await db.query(
    'INSERT INTO agendamentos (barbeiro_id, cliente_nome, data, hora, servico) VALUES (?, ?, ?, ?, ?)',
    [1, cliente_nome, data, hora, servico]
  );
  res.send('Agendamento cadastrado com sucesso!');
});

router.get('/agendamentos', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM agendamentos ORDER BY data, hora');
  res.json(rows);
});

router.post('/barbeiro', async (req, res) => {
  const { nome, email, senha } = req.body;
  const hash = await bcrypt.hash(senha, 10);
  await db.query('INSERT INTO barbeiros (nome, email, senha) VALUES (?, ?, ?)', [nome, email, hash]);
  res.send('Novo barbeiro cadastrado!');
});

export default router;

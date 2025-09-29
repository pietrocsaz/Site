const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT  3000;

 Middleware
app.use(bodyParser.urlencoded({ extended true }));
app.use(express.static('public'));

 Database
const db = new sqlite3.Database('.database.sqlite');
db.serialize(() = {
  db.run(`CREATE TABLE IF NOT EXISTS links (
    id TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    password TEXT NOT NULL
  )`);
});

 Página inicial
app.get('', (req, res) = {
  res.sendFile(path.join(__dirname, 'publicindex.html'));
});

 Criar link curto
app.post('shorten', (req, res) = {
  const { url, password } = req.body;
  const id = crypto.randomBytes(3).toString('hex');  gera 6 caracteres

  db.run(
    'INSERT INTO links (id, url, password) VALUES (, , )',
    [id, url, password],
    (err) = {
      if (err) return res.send('Erro ao criar link.');
      res.send(`Link criado a href=${id}${req.protocol}${req.get('host')}${id}a`);
    }
  );
});

 Redirecionar com senha
app.get('id', (req, res) = {
  const { id } = req.params;
  res.send(`
    form method=POST action=${id}
      input type=password name=password placeholder=Senha required 
      button type=submitAcessarbutton
    form
  `);
});

app.post('id', (req, res) = {
  const { id } = req.params;
  const { password } = req.body;

  db.get('SELECT url, password FROM links WHERE id = ', [id], (err, row) = {
    if (!row) return res.send('Link não encontrado.');
    if (row.password !== password) return res.send('Senha incorreta.');
    res.redirect(row.url);
  });
});

 Start server
app.listen(PORT, () = console.log(`Servidor rodando na porta ${PORT}`));

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Rota para GET do HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: Salvar dados do formulário
app.post('/api/formulario', (req, res) => {
  const { nome, setor, tamanho_camisa } = req.body;

  if (!nome || !setor || !tamanho_camisa) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
  }

  const sql = 'INSERT INTO formularios (nome, setor, tamanho_camisa) VALUES (?, ?, ?)';
  
  db.run(sql, [nome, setor, tamanho_camisa], function(err) {
    if (err) {
      console.error('Erro ao inserir:', err);
      return res.status(500).json({ erro: 'Erro ao salvar dados' });
    }
    
    res.json({
      sucesso: true,
      id: this.lastID,
      mensagem: 'Formulário salvo com sucesso!'
    });
  });
});

// API: Obter todos os registros
app.get('/api/formularios', (req, res) => {
  db.all('SELECT * FROM formularios ORDER BY data_criacao DESC', [], (err, rows) => {
    if (err) {
      console.error('Erro ao obter dados:', err);
      return res.status(500).json({ erro: 'Erro ao buscar dados' });
    }
    
    res.json(rows);
  });
});

// API: Obter um registro específico
app.get('/api/formulario/:id', (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM formularios WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Erro ao obter dados:', err);
      return res.status(500).json({ erro: 'Erro ao buscar dados' });
    }
    
    if (!row) {
      return res.status(404).json({ erro: 'Registro não encontrado' });
    }
    
    res.json(row);
  });
});

// API: Deletar um registro
app.delete('/api/formulario/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM formularios WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Erro ao deletar:', err);
      return res.status(500).json({ erro: 'Erro ao deletar registro' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ erro: 'Registro não encontrado' });
    }
    
    res.json({ sucesso: true, mensagem: 'Registro deletado com sucesso!' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

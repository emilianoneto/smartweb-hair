const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

db.run(`
CREATE TABLE IF NOT EXISTS agendamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT,
    telefone TEXT,
    servico TEXT,
    data TEXT
)
`);

app.post('/agendar', (req, res) => {
    const { cliente, telefone, servico, data } = req.body;

    db.run(
        `INSERT INTO agendamentos (cliente, telefone, servico, data)
         VALUES (?, ?, ?, ?)`,
        [cliente, telefone, servico, data],
        (err) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({ mensagem: 'Agendamento realizado!' });
        }
    );
});

app.get('/agendamentos', (req, res) => {
    db.all(`SELECT * FROM agendamentos`, [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});

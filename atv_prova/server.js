const express = require("express");
const cors = require("cors");
const db = require("./dp");

const app = express();
app.use(express.json());
app.use(cors());


app.post("/livros", (req, res) => {
  const { titulo, autor, categoria, paginas, tempo_leitura, nota, resenha } = req.body;

  const sql = `
    INSERT INTO livro (titulo, autor, categoria, paginas, tempo_leitura, nota, resenha)
    VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [titulo, autor, categoria, paginas, tempo_leitura, nota, resenha], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao registrar livro." });
    } else {
      res.json({ message: "Livro registrado com sucesso!" });
    }
  });
});


app.get("/livros", (req, res) => {
  const sql = "SELECT * FROM livro";
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar livros." });
    } else {
      res.json(results);
    }
  });
});


app.listen(3000, () => console.log("🚀 Servidor rodando em http://localhost:3000"));

import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
const pool = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "senai",
  database: "devhub",
});

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Olá Mundo");
});

//endpoint lista os registros de leitura 
app.get('/listar_registros')

//endpoint registro de livros
app.post('/registro')

//endpoint login de usuario
app.get("/login", async (req, res) => {
    try {
      const { body } = req;
      const [results] = await pool.query(
        "INSERT INTO lgs(nome, email, senha) VALUES (?, ?, ?)",
        [
            body.nome,
            body.email,
            body.senha
            
        ]
      );
      const [usuarioCriado] = await pool.query(
        "SELECT * FROM usuario WHERE id=?",
        results.insertId
      );
      res.status(201).json(usuarioCriado);
    } catch (error) {
      console.log(error);
    }
  });

app.listen(3000, () => {
    console.log(`Servidor rodando na porta: http://localhost:3000`);
});


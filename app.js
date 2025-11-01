import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
const pool = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "senai",
  database: "cosimha",
});

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Olá Mundo");
});

app.get("/usuario", async (req, res) => {
  const [results] = await pool.query("SELECT * FROM usuario");
  res.send(results);
});

app.get("/usuario/:id", async (req, res) => {
  const { id } = req.params;
  const [results] = await pool.query(
    "SELECT * FROM usuario WHERE id=?",
    id
  );
  res.send(results);
});

app.post("/usuario", async (req, res) => {
  try {
    const { body } = req;
    const [results] = await pool.query(
      "INSERT INTO usuario (nome,idade) VALUES (?,?)",
      [body.nome, body.idade]
    );

    const [usuarioCriado] = await pool.query(
      "Select * from usuario WHERE id=?",
      results.insertId
    );

    return res.status(201).json(usuarioCriado);
  } catch (error) {
    console.log(error);
  }
});

app.delete("/usuario/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await pool.query(
      "DELETE FROM usuario WHERE id=?",
      id
    );
    res.status(200).send("Usuário deletado!", results);
  } catch (error) {
    console.log(error);
  }
});

app.get("/receitas", (req, res) => {
  res.send("Olá Mundo");
});

app.post("/receitas",async (req, res) => {
  try {
    const { body } = req;
    const [receitas] = await pool.query(
      "INSERT INTO receitas (titulo, categoria, descricao, tempo_preparo, tempo_cozimento, rendimento_porcoes, ) VALUES(?,?,?,?,?,?)"
      [body.nome, body.idade]
    );

    const [crearReceita] = await pool.query(
      "Select * from usuario WHERE id=?",
      results.insertId
    );

    return res.status(201).json(crearReceita);
  } catch (error) {
    console.log(error);
  }
});

app.listen(3000, () => {
  console.log(`Servidor rodando na porta: 3000`);
});
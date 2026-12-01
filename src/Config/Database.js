import sqlite3 from "sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
const caminhoBanco = path.join(pastaAtual, "..", "..", "database.sqlite");

const db = new sqlite3.Database(caminhoBanco, (error) => {
  if (error) {
    console.error("Erro ao conectar ao banco de dados:", error.message);
  } else {
    console.log("Conectado ao banco de dados com sucesso.");
  }
});

db.serialize(() => {
  db.run("PRAGMA foreign_keys = ON");

  db.run(`
    CREATE TABLE IF NOT EXISTS turma (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS aluno (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      matricula TEXT NOT NULL UNIQUE,
      turma_id INTEGER NOT NULL,
      FOREIGN KEY (turma_id) REFERENCES turma (id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS disciplina (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      turma_id INTEGER NOT NULL,
      FOREIGN KEY (turma_id) REFERENCES turma (id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS presenca (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      aluno_id INTEGER NOT NULL,
      disciplina_id INTEGER NOT NULL,
      data TEXT NOT NULL,
      presente INTEGER NOT NULL CHECK (presente IN (0, 1)),
      UNIQUE (aluno_id, disciplina_id, data),
      FOREIGN KEY (aluno_id) REFERENCES aluno (id),
      FOREIGN KEY (disciplina_id) REFERENCES disciplina (id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS avaliacao (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      aluno_id INTEGER NOT NULL,
      disciplina_id INTEGER NOT NULL,
      titulo TEXT NOT NULL,
      nota REAL NOT NULL CHECK (nota >= 0 AND nota <= 10),
      FOREIGN KEY (aluno_id) REFERENCES aluno (id),
      FOREIGN KEY (disciplina_id) REFERENCES disciplina (id)
    )
  `);
});

export default db;

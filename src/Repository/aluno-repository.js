import db from "../Config/Database.js";

function createalunoRepository(dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO aluno (nome, matricula, turma_id) VALUES (?, ?, ?)",
      [dados.nome, dados.matricula, dados.turma_id],
      function (error) {
        if (error) {
          reject(error);
        } else {
          resolve({ id: this.lastID, ...dados });
        }
      }
    );
  });
}

function readalunoRepository() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM aluno ORDER BY id", [], (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

function readalunoByIdRepository(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM aluno WHERE id = ?", [id], (error, linha) => {
      if (error) {
        reject(error);
      } else {
        resolve(linha);
      }
    });
  });
}

function updatealunoRepository(id, dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE aluno SET nome = ?, matricula = ?, turma_id = ? WHERE id = ?",
      [dados.nome, dados.matricula, dados.turma_id, id],
      function (error) {
        if (error) {
          reject(error);
        } else if (this.changes === 0) {
          resolve(null);
        } else {
          resolve({ id: Number(id), ...dados });
        }
      }
    );
  });
}

function deletealunoRepository(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM aluno WHERE id = ?", [id], function (error) {
      if (error) {
        reject(error);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ message: "aluno excluído com sucesso!" });
      }
    });
  });
}

export default {
  createalunoRepository,
  readalunoRepository,
  readalunoByIdRepository,
  updatealunoRepository,
  deletealunoRepository,
};

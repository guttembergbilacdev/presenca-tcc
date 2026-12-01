import db from "../Config/Database.js";

function createavaliacaoRepository(dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO avaliacao (aluno_id, disciplina_id, titulo, nota) VALUES (?, ?, ?, ?)",
      [dados.aluno_id, dados.disciplina_id, dados.titulo, dados.nota],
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

function readavaliacaoRepository() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM avaliacao ORDER BY id", [], (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

function readavaliacaoByIdRepository(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM avaliacao WHERE id = ?", [id], (error, linha) => {
      if (error) {
        reject(error);
      } else {
        resolve(linha);
      }
    });
  });
}

function updateavaliacaoRepository(id, dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE avaliacao SET aluno_id = ?, disciplina_id = ?, titulo = ?, nota = ? WHERE id = ?",
      [dados.aluno_id, dados.disciplina_id, dados.titulo, dados.nota, id],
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

function deleteavaliacaoRepository(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM avaliacao WHERE id = ?", [id], function (error) {
      if (error) {
        reject(error);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ message: "avaliação excluída com sucesso!" });
      }
    });
  });
}

export default {
  createavaliacaoRepository,
  readavaliacaoRepository,
  readavaliacaoByIdRepository,
  updateavaliacaoRepository,
  deleteavaliacaoRepository,
};

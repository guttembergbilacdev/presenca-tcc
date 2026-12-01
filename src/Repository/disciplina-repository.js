import db from "../Config/Database.js";

function createdisciplinaRepository(dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO disciplina (nome, turma_id) VALUES (?, ?)",
      [dados.nome, dados.turma_id],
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

function readdisciplinaRepository() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM disciplina ORDER BY id", [], (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

function readdisciplinaByIdRepository(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM disciplina WHERE id = ?", [id], (error, linha) => {
      if (error) {
        reject(error);
      } else {
        resolve(linha);
      }
    });
  });
}

function updatedisciplinaRepository(id, dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE disciplina SET nome = ?, turma_id = ? WHERE id = ?",
      [dados.nome, dados.turma_id, id],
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

function deletedisciplinaRepository(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM disciplina WHERE id = ?", [id], function (error) {
      if (error) {
        reject(error);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ message: "disciplina excluída com sucesso!" });
      }
    });
  });
}

export default {
  createdisciplinaRepository,
  readdisciplinaRepository,
  readdisciplinaByIdRepository,
  updatedisciplinaRepository,
  deletedisciplinaRepository,
};

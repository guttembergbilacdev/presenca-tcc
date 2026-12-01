import db from "../Config/Database.js";

function createturmaRepository(dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO turma (nome) VALUES (?)",
      [dados.nome],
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

function readturmaRepository() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM turma ORDER BY id", [], (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

function readturmaByIdRepository(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM turma WHERE id = ?", [id], (error, linha) => {
      if (error) {
        reject(error);
      } else {
        resolve(linha);
      }
    });
  });
}

function updateturmaRepository(id, dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE turma SET nome = ? WHERE id = ?",
      [dados.nome, id],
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

function deleteturmaRepository(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM turma WHERE id = ?", [id], function (error) {
      if (error) {
        reject(error);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ message: "turma excluída com sucesso!" });
      }
    });
  });
}

export default {
  createturmaRepository,
  readturmaRepository,
  readturmaByIdRepository,
  updateturmaRepository,
  deleteturmaRepository,
};

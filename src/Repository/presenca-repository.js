import db from "../Config/Database.js";

function createpresencaRepository(dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO presenca (aluno_id, disciplina_id, data, presente) VALUES (?, ?, ?, ?)",
      [dados.aluno_id, dados.disciplina_id, dados.data, dados.presente],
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

function readpresencaRepository() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM presenca ORDER BY id", [], (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

function readpresencaByIdRepository(id) {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM presenca WHERE id = ?", [id], (error, linha) => {
      if (error) {
        reject(error);
      } else {
        resolve(linha);
      }
    });
  });
}

function updatepresencaRepository(id, dados) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE presenca SET aluno_id = ?, disciplina_id = ?, data = ?, presente = ? WHERE id = ?",
      [dados.aluno_id, dados.disciplina_id, dados.data, dados.presente, id],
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

function deletepresencaRepository(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM presenca WHERE id = ?", [id], function (error) {
      if (error) {
        reject(error);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ message: "presença excluída com sucesso!" });
      }
    });
  });
}

export default {
  createpresencaRepository,
  readpresencaRepository,
  readpresencaByIdRepository,
  updatepresencaRepository,
  deletepresencaRepository,
};

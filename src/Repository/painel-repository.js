import db from "../Config/Database.js";

function readpainelRepository(turmaId) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT
        a.id,
        a.nome,
        a.matricula,
        t.nome AS turma,
        (SELECT COUNT(*) FROM presenca p WHERE p.aluno_id = a.id) AS total_aulas,
        (SELECT COUNT(*) FROM presenca p WHERE p.aluno_id = a.id AND p.presente = 0) AS faltas,
        (SELECT ROUND(AVG(v.nota), 1) FROM avaliacao v WHERE v.aluno_id = a.id) AS media
      FROM aluno a
      JOIN turma t ON t.id = a.turma_id
    `;
    const parametros = [];

    if (turmaId) {
      sql += " WHERE a.turma_id = ?";
      parametros.push(turmaId);
    }
    sql += " ORDER BY a.nome";

    db.all(sql, parametros, (error, linhas) => {
      if (error) {
        reject(error);
      } else {
        resolve(linhas);
      }
    });
  });
}

export default { readpainelRepository };

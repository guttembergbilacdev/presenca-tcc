import db from "./Config/Database.js";

const rodar = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.run(sql, params, function (error) { error ? reject(error) : resolve(this.lastID); })
  );
const buscar = (sql) =>
  new Promise((resolve, reject) => db.get(sql, [], (error, linha) => (error ? reject(error) : resolve(linha))));

async function semear() {
  const { total } = await buscar("SELECT COUNT(*) AS total FROM turma");
  if (total > 0) {
    console.log("O banco já tem dados. Nada foi alterado. (Para recomeçar, apague o arquivo database.sqlite.)");
    return;
  }

  const t1 = await rodar("INSERT INTO turma (nome) VALUES (?)", ["1º Ano A"]);
  const t2 = await rodar("INSERT INTO turma (nome) VALUES (?)", ["1º Ano B"]);

  const alunos = [
    ["Ana Souza", "2026001", t1], ["Bruno Lima", "2026002", t1], ["Carla Mendes", "2026003", t1],
    ["Diego Alves", "2026004", t2], ["Elisa Rocha", "2026005", t2], ["Felipe Costa", "2026006", t2],
  ];
  const alunoIds = [];
  for (const [nome, matricula, turma] of alunos) {
    alunoIds.push(await rodar("INSERT INTO aluno (nome, matricula, turma_id) VALUES (?, ?, ?)", [nome, matricula, turma]));
  }

  const d1 = await rodar("INSERT INTO disciplina (nome, turma_id) VALUES (?, ?)", ["Matemática", t1]);
  const d2 = await rodar("INSERT INTO disciplina (nome, turma_id) VALUES (?, ?)", ["Matemática", t2]);

  const faltas = [0, 3, 1, 2, 0, 4];
  const notas = [[9, 8.5], [7, 6.5], [5, 5.5], [8, 7], [4, 3.5], [8, 9]];
  const datas = ["2026-03-02", "2026-03-04", "2026-03-09", "2026-03-11", "2026-03-16", "2026-03-18", "2026-03-23", "2026-03-25"];

  for (let i = 0; i < alunoIds.length; i++) {
    const disciplina = alunos[i][2] === t1 ? d1 : d2;
    for (let aula = 0; aula < datas.length; aula++) {
      const presente = aula < faltas[i] ? 0 : 1;
      await rodar("INSERT INTO presenca (aluno_id, disciplina_id, data, presente) VALUES (?, ?, ?, ?)",
        [alunoIds[i], disciplina, datas[aula], presente]);
    }
    await rodar("INSERT INTO avaliacao (aluno_id, disciplina_id, titulo, nota) VALUES (?, ?, ?, ?)", [alunoIds[i], disciplina, "Prova 1", notas[i][0]]);
    await rodar("INSERT INTO avaliacao (aluno_id, disciplina_id, titulo, nota) VALUES (?, ?, ?, ?)", [alunoIds[i], disciplina, "Trabalho 1", notas[i][1]]);
  }
  console.log("Dados de exemplo criados: 2 turmas, 6 alunos, 2 disciplinas, 48 presenças e 12 notas.");
}

semear()
  .catch((error) => console.error("Erro no seed:", error.message))
  .finally(() => db.close());

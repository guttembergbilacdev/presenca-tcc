import painelRepository from "../Repository/painel-repository.js";
import { FREQUENCIA_MINIMA, MEDIA_APROVACAO, MEDIA_RECUPERACAO } from "../Config/regras.js";
import erroHttp from "../Util/erro-http.js";

async function readpainelService(turmaId) {
  if (turmaId !== undefined && (!Number.isInteger(Number(turmaId)) || Number(turmaId) <= 0)) {
    throw erroHttp(400, "O parâmetro 'turma_id' deve ser um número inteiro maior que zero.");
  }

  const alunos = await painelRepository.readpainelRepository(turmaId);

  return alunos.map((aluno) => {
    const percentual =
      aluno.total_aulas > 0
        ? Math.round(((aluno.total_aulas - aluno.faltas) / aluno.total_aulas) * 1000) / 10
        : null;

    const alerta = percentual !== null && percentual < FREQUENCIA_MINIMA;

    let situacao;
    if (aluno.media === null) {
      situacao = "Sem notas";
    } else if (alerta) {
      situacao = "Reprovado por falta";
    } else if (aluno.media >= MEDIA_APROVACAO) {
      situacao = "Aprovado";
    } else if (aluno.media >= MEDIA_RECUPERACAO) {
      situacao = "Recuperação";
    } else {
      situacao = "Reprovado";
    }

    return { ...aluno, percentual_presenca: percentual, alerta_frequencia: alerta, situacao };
  });
}

export default { readpainelService };

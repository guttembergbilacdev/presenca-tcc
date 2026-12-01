import presencaRepository from "../Repository/presenca-repository.js";
import erroHttp from "../Util/erro-http.js";

function validarpresenca(corpo) {
  if (!corpo || typeof corpo !== "object") {
    throw erroHttp(400, "Envie um JSON no Body da requisição.");
  }

  if (!Number.isInteger(Number(corpo.aluno_id)) || Number(corpo.aluno_id) <= 0) {
    throw erroHttp(400, "O campo 'aluno_id' (id do aluno) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  if (!Number.isInteger(Number(corpo.disciplina_id)) || Number(corpo.disciplina_id) <= 0) {
    throw erroHttp(400, "O campo 'disciplina_id' (id da disciplina) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  if (typeof corpo.data !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(corpo.data)) {
    throw erroHttp(400, "O campo 'data' (data da aula) é obrigatório no formato AAAA-MM-DD, ex.: 2026-03-10.");
  }

  if (![0, 1].includes(Number(corpo.presente)) || corpo.presente === "" || corpo.presente === null || corpo.presente === undefined) {
    throw erroHttp(400, "O campo 'presente' (presença (1 = presente, 0 = falta)) deve ser 1 ou 0.");
  }

  return {
    aluno_id: Number(corpo.aluno_id),
    disciplina_id: Number(corpo.disciplina_id),
    data: corpo.data.trim(),
    presente: Number(corpo.presente),
  };
}

async function createpresencaService(corpo) {
  const dados = validarpresenca(corpo);
  return await presencaRepository.createpresencaRepository(dados);
}

async function readpresencaService() {
  return await presencaRepository.readpresencaRepository();
}

async function readpresencaByIdService(id) {
  const registro = await presencaRepository.readpresencaByIdRepository(id);
  if (!registro) {
    throw erroHttp(404, "Presença não encontrada (id " + id + ").");
  }
  return registro;
}

async function updatepresencaService(id, corpo) {
  const dados = validarpresenca(corpo);
  const atualizado = await presencaRepository.updatepresencaRepository(id, dados);
  if (!atualizado) {
    throw erroHttp(404, "Presença não encontrada (id " + id + ").");
  }
  return atualizado;
}

async function deletepresencaService(id) {
  const resultado = await presencaRepository.deletepresencaRepository(id);
  if (!resultado) {
    throw erroHttp(404, "Presença não encontrada (id " + id + ").");
  }
  return resultado;
}

export default {
  createpresencaService,
  readpresencaService,
  readpresencaByIdService,
  updatepresencaService,
  deletepresencaService,
};

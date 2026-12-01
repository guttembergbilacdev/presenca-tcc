import avaliacaoRepository from "../Repository/avaliacao-repository.js";
import erroHttp from "../Util/erro-http.js";

function validaravaliacao(corpo) {
  if (!corpo || typeof corpo !== "object") {
    throw erroHttp(400, "Envie um JSON no Body da requisição.");
  }

  if (!Number.isInteger(Number(corpo.aluno_id)) || Number(corpo.aluno_id) <= 0) {
    throw erroHttp(400, "O campo 'aluno_id' (id do aluno) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  if (!Number.isInteger(Number(corpo.disciplina_id)) || Number(corpo.disciplina_id) <= 0) {
    throw erroHttp(400, "O campo 'disciplina_id' (id da disciplina) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  if (typeof corpo.titulo !== "string" || corpo.titulo.trim() === "") {
    throw erroHttp(400, "O campo 'titulo' (título da avaliação (ex.: Prova 1)) é obrigatório e deve ser um texto.");
  }

  if (corpo.nota === "" || corpo.nota === null || corpo.nota === undefined || Number.isNaN(Number(corpo.nota)) || Number(corpo.nota) < 0 || Number(corpo.nota) > 10) {
    throw erroHttp(400, "O campo 'nota' (nota (0 a 10)) é obrigatório e deve ficar entre 0 e 10.");
  }

  return {
    aluno_id: Number(corpo.aluno_id),
    disciplina_id: Number(corpo.disciplina_id),
    titulo: corpo.titulo.trim(),
    nota: Number(corpo.nota),
  };
}

async function createavaliacaoService(corpo) {
  const dados = validaravaliacao(corpo);
  return await avaliacaoRepository.createavaliacaoRepository(dados);
}

async function readavaliacaoService() {
  return await avaliacaoRepository.readavaliacaoRepository();
}

async function readavaliacaoByIdService(id) {
  const registro = await avaliacaoRepository.readavaliacaoByIdRepository(id);
  if (!registro) {
    throw erroHttp(404, "Avaliação não encontrada (id " + id + ").");
  }
  return registro;
}

async function updateavaliacaoService(id, corpo) {
  const dados = validaravaliacao(corpo);
  const atualizado = await avaliacaoRepository.updateavaliacaoRepository(id, dados);
  if (!atualizado) {
    throw erroHttp(404, "Avaliação não encontrada (id " + id + ").");
  }
  return atualizado;
}

async function deleteavaliacaoService(id) {
  const resultado = await avaliacaoRepository.deleteavaliacaoRepository(id);
  if (!resultado) {
    throw erroHttp(404, "Avaliação não encontrada (id " + id + ").");
  }
  return resultado;
}

export default {
  createavaliacaoService,
  readavaliacaoService,
  readavaliacaoByIdService,
  updateavaliacaoService,
  deleteavaliacaoService,
};

import disciplinaRepository from "../Repository/disciplina-repository.js";
import erroHttp from "../Util/erro-http.js";

function validardisciplina(corpo) {
  if (!corpo || typeof corpo !== "object") {
    throw erroHttp(400, "Envie um JSON no Body da requisição.");
  }

  if (typeof corpo.nome !== "string" || corpo.nome.trim() === "") {
    throw erroHttp(400, "O campo 'nome' (nome da disciplina) é obrigatório e deve ser um texto.");
  }

  if (!Number.isInteger(Number(corpo.turma_id)) || Number(corpo.turma_id) <= 0) {
    throw erroHttp(400, "O campo 'turma_id' (id da turma) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  return {
    nome: corpo.nome.trim(),
    turma_id: Number(corpo.turma_id),
  };
}

async function createdisciplinaService(corpo) {
  const dados = validardisciplina(corpo);
  return await disciplinaRepository.createdisciplinaRepository(dados);
}

async function readdisciplinaService() {
  return await disciplinaRepository.readdisciplinaRepository();
}

async function readdisciplinaByIdService(id) {
  const registro = await disciplinaRepository.readdisciplinaByIdRepository(id);
  if (!registro) {
    throw erroHttp(404, "Disciplina não encontrada (id " + id + ").");
  }
  return registro;
}

async function updatedisciplinaService(id, corpo) {
  const dados = validardisciplina(corpo);
  const atualizado = await disciplinaRepository.updatedisciplinaRepository(id, dados);
  if (!atualizado) {
    throw erroHttp(404, "Disciplina não encontrada (id " + id + ").");
  }
  return atualizado;
}

async function deletedisciplinaService(id) {
  const resultado = await disciplinaRepository.deletedisciplinaRepository(id);
  if (!resultado) {
    throw erroHttp(404, "Disciplina não encontrada (id " + id + ").");
  }
  return resultado;
}

export default {
  createdisciplinaService,
  readdisciplinaService,
  readdisciplinaByIdService,
  updatedisciplinaService,
  deletedisciplinaService,
};

import turmaRepository from "../Repository/turma-repository.js";
import erroHttp from "../Util/erro-http.js";

function validarturma(corpo) {
  if (!corpo || typeof corpo !== "object") {
    throw erroHttp(400, "Envie um JSON no Body da requisição.");
  }

  if (typeof corpo.nome !== "string" || corpo.nome.trim() === "") {
    throw erroHttp(400, "O campo 'nome' (nome da turma) é obrigatório e deve ser um texto.");
  }

  return {
    nome: corpo.nome.trim(),
  };
}

async function createturmaService(corpo) {
  const dados = validarturma(corpo);
  return await turmaRepository.createturmaRepository(dados);
}

async function readturmaService() {
  return await turmaRepository.readturmaRepository();
}

async function readturmaByIdService(id) {
  const registro = await turmaRepository.readturmaByIdRepository(id);
  if (!registro) {
    throw erroHttp(404, "Turma não encontrada (id " + id + ").");
  }
  return registro;
}

async function updateturmaService(id, corpo) {
  const dados = validarturma(corpo);
  const atualizado = await turmaRepository.updateturmaRepository(id, dados);
  if (!atualizado) {
    throw erroHttp(404, "Turma não encontrada (id " + id + ").");
  }
  return atualizado;
}

async function deleteturmaService(id) {
  const resultado = await turmaRepository.deleteturmaRepository(id);
  if (!resultado) {
    throw erroHttp(404, "Turma não encontrada (id " + id + ").");
  }
  return resultado;
}

export default {
  createturmaService,
  readturmaService,
  readturmaByIdService,
  updateturmaService,
  deleteturmaService,
};

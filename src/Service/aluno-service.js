import alunoRepository from "../Repository/aluno-repository.js";
import erroHttp from "../Util/erro-http.js";

function validaraluno(corpo) {
  if (!corpo || typeof corpo !== "object") {
    throw erroHttp(400, "Envie um JSON no Body da requisição.");
  }

  if (typeof corpo.nome !== "string" || corpo.nome.trim() === "") {
    throw erroHttp(400, "O campo 'nome' (nome do aluno) é obrigatório e deve ser um texto.");
  }

  if (typeof corpo.matricula !== "string" || corpo.matricula.trim() === "") {
    throw erroHttp(400, "O campo 'matricula' (matrícula) é obrigatório e deve ser um texto.");
  }

  if (!Number.isInteger(Number(corpo.turma_id)) || Number(corpo.turma_id) <= 0) {
    throw erroHttp(400, "O campo 'turma_id' (id da turma) é obrigatório e deve ser um número inteiro maior que zero.");
  }

  return {
    nome: corpo.nome.trim(),
    matricula: corpo.matricula.trim(),
    turma_id: Number(corpo.turma_id),
  };
}

async function createalunoService(corpo) {
  const dados = validaraluno(corpo);
  return await alunoRepository.createalunoRepository(dados);
}

async function readalunoService() {
  return await alunoRepository.readalunoRepository();
}

async function readalunoByIdService(id) {
  const registro = await alunoRepository.readalunoByIdRepository(id);
  if (!registro) {
    throw erroHttp(404, "Aluno não encontrado (id " + id + ").");
  }
  return registro;
}

async function updatealunoService(id, corpo) {
  const dados = validaraluno(corpo);
  const atualizado = await alunoRepository.updatealunoRepository(id, dados);
  if (!atualizado) {
    throw erroHttp(404, "Aluno não encontrado (id " + id + ").");
  }
  return atualizado;
}

async function deletealunoService(id) {
  const resultado = await alunoRepository.deletealunoRepository(id);
  if (!resultado) {
    throw erroHttp(404, "Aluno não encontrado (id " + id + ").");
  }
  return resultado;
}

export default {
  createalunoService,
  readalunoService,
  readalunoByIdService,
  updatealunoService,
  deletealunoService,
};

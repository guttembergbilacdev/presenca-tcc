import alunoService from "../Service/aluno-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/aluno-controller.js";

async function createalunoController(req, res) {
  try {
    const criado = await alunoService.createalunoService(req.body);
    res.status(201).json(criado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readalunoController(req, res) {
  try {
    const lista = await alunoService.readalunoService();
    res.status(200).json(lista);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readalunoByIdController(req, res) {
  try {
    const registro = await alunoService.readalunoByIdService(req.params.id);
    res.status(200).json(registro);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function updatealunoController(req, res) {
  try {
    const atualizado = await alunoService.updatealunoService(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function deletealunoController(req, res) {
  try {
    const resultado = await alunoService.deletealunoService(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default {
  createalunoController,
  readalunoController,
  readalunoByIdController,
  updatealunoController,
  deletealunoController,
};

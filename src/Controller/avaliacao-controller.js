import avaliacaoService from "../Service/avaliacao-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/avaliacao-controller.js";

async function createavaliacaoController(req, res) {
  try {
    const criado = await avaliacaoService.createavaliacaoService(req.body);
    res.status(201).json(criado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readavaliacaoController(req, res) {
  try {
    const lista = await avaliacaoService.readavaliacaoService();
    res.status(200).json(lista);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readavaliacaoByIdController(req, res) {
  try {
    const registro = await avaliacaoService.readavaliacaoByIdService(req.params.id);
    res.status(200).json(registro);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function updateavaliacaoController(req, res) {
  try {
    const atualizado = await avaliacaoService.updateavaliacaoService(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function deleteavaliacaoController(req, res) {
  try {
    const resultado = await avaliacaoService.deleteavaliacaoService(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default {
  createavaliacaoController,
  readavaliacaoController,
  readavaliacaoByIdController,
  updateavaliacaoController,
  deleteavaliacaoController,
};

import turmaService from "../Service/turma-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/turma-controller.js";

async function createturmaController(req, res) {
  try {
    const criado = await turmaService.createturmaService(req.body);
    res.status(201).json(criado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readturmaController(req, res) {
  try {
    const lista = await turmaService.readturmaService();
    res.status(200).json(lista);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readturmaByIdController(req, res) {
  try {
    const registro = await turmaService.readturmaByIdService(req.params.id);
    res.status(200).json(registro);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function updateturmaController(req, res) {
  try {
    const atualizado = await turmaService.updateturmaService(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function deleteturmaController(req, res) {
  try {
    const resultado = await turmaService.deleteturmaService(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default {
  createturmaController,
  readturmaController,
  readturmaByIdController,
  updateturmaController,
  deleteturmaController,
};

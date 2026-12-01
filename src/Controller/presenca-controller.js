import presencaService from "../Service/presenca-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/presenca-controller.js";

async function createpresencaController(req, res) {
  try {
    const criado = await presencaService.createpresencaService(req.body);
    res.status(201).json(criado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readpresencaController(req, res) {
  try {
    const lista = await presencaService.readpresencaService();
    res.status(200).json(lista);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readpresencaByIdController(req, res) {
  try {
    const registro = await presencaService.readpresencaByIdService(req.params.id);
    res.status(200).json(registro);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function updatepresencaController(req, res) {
  try {
    const atualizado = await presencaService.updatepresencaService(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function deletepresencaController(req, res) {
  try {
    const resultado = await presencaService.deletepresencaService(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default {
  createpresencaController,
  readpresencaController,
  readpresencaByIdController,
  updatepresencaController,
  deletepresencaController,
};

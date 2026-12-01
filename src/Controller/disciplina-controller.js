import disciplinaService from "../Service/disciplina-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/disciplina-controller.js";

async function createdisciplinaController(req, res) {
  try {
    const criado = await disciplinaService.createdisciplinaService(req.body);
    res.status(201).json(criado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readdisciplinaController(req, res) {
  try {
    const lista = await disciplinaService.readdisciplinaService();
    res.status(200).json(lista);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function readdisciplinaByIdController(req, res) {
  try {
    const registro = await disciplinaService.readdisciplinaByIdService(req.params.id);
    res.status(200).json(registro);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function updatedisciplinaController(req, res) {
  try {
    const atualizado = await disciplinaService.updatedisciplinaService(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

async function deletedisciplinaController(req, res) {
  try {
    const resultado = await disciplinaService.deletedisciplinaService(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default {
  createdisciplinaController,
  readdisciplinaController,
  readdisciplinaByIdController,
  updatedisciplinaController,
  deletedisciplinaController,
};

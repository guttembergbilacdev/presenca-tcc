import painelService from "../Service/painel-service.js";
import responderErro from "../Util/responder-erro.js";

const ARQUIVO = "Controller/painel-controller.js";

async function readpainelController(req, res) {
  try {
    const painel = await painelService.readpainelService(req.query.turma_id);
    res.status(200).json(painel);
  } catch (error) {
    responderErro(res, error, ARQUIVO);
  }
}

export default { readpainelController };

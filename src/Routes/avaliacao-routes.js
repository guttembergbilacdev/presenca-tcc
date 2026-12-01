import { Router } from "express";
import avaliacaoController from "../Controller/avaliacao-controller.js";

const router = Router();

router.post("/avaliacao", avaliacaoController.createavaliacaoController);
router.get("/avaliacao", avaliacaoController.readavaliacaoController);
router.get("/avaliacao/:id", avaliacaoController.readavaliacaoByIdController);
router.put("/avaliacao/:id", avaliacaoController.updateavaliacaoController);
router.delete("/avaliacao/:id", avaliacaoController.deleteavaliacaoController);

export default router;

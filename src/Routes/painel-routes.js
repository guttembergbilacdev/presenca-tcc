import { Router } from "express";
import painelController from "../Controller/painel-controller.js";

const router = Router();

router.get("/painel/alunos", painelController.readpainelController);

export default router;

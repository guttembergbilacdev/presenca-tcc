import { Router } from "express";
import alunoController from "../Controller/aluno-controller.js";

const router = Router();

router.post("/aluno", alunoController.createalunoController);
router.get("/aluno", alunoController.readalunoController);
router.get("/aluno/:id", alunoController.readalunoByIdController);
router.put("/aluno/:id", alunoController.updatealunoController);
router.delete("/aluno/:id", alunoController.deletealunoController);

export default router;

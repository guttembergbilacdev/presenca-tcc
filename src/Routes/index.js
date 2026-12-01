import { Router } from "express";
import turmaRoutes from "./turma-routes.js";
import alunoRoutes from "./aluno-routes.js";
import disciplinaRoutes from "./disciplina-routes.js";
import presencaRoutes from "./presenca-routes.js";
import avaliacaoRoutes from "./avaliacao-routes.js";
import painelRoutes from "./painel-routes.js";

const router = Router();

router.use(turmaRoutes);
router.use(alunoRoutes);
router.use(disciplinaRoutes);
router.use(presencaRoutes);
router.use(avaliacaoRoutes);
router.use(painelRoutes);

export default router;

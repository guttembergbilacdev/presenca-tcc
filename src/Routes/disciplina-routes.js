import { Router } from "express";
import disciplinaController from "../Controller/disciplina-controller.js";

const router = Router();

router.post("/disciplina", disciplinaController.createdisciplinaController);
router.get("/disciplina", disciplinaController.readdisciplinaController);
router.get("/disciplina/:id", disciplinaController.readdisciplinaByIdController);
router.put("/disciplina/:id", disciplinaController.updatedisciplinaController);
router.delete("/disciplina/:id", disciplinaController.deletedisciplinaController);

export default router;

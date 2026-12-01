import { Router } from "express";
import turmaController from "../Controller/turma-controller.js";

const router = Router();

router.post("/turma", turmaController.createturmaController);
router.get("/turma", turmaController.readturmaController);
router.get("/turma/:id", turmaController.readturmaByIdController);
router.put("/turma/:id", turmaController.updateturmaController);
router.delete("/turma/:id", turmaController.deleteturmaController);

export default router;

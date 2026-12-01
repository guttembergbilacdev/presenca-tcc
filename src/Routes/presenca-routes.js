import { Router } from "express";
import presencaController from "../Controller/presenca-controller.js";

const router = Router();

router.post("/presenca", presencaController.createpresencaController);
router.get("/presenca", presencaController.readpresencaController);
router.get("/presenca/:id", presencaController.readpresencaByIdController);
router.put("/presenca/:id", presencaController.updatepresencaController);
router.delete("/presenca/:id", presencaController.deletepresencaController);

export default router;

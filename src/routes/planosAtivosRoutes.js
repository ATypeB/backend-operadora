import { Router } from "express";
import { verificarPlanoAtivo } from "../controllers/planosAtivosController.js";
const router = Router();
router.get("/planosativos/:codass", verificarPlanoAtivo);
export default router;

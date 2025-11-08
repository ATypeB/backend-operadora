import { Router } from "express";
import { registrarPagamento } from "../controllers/faturamentoController.js";
const router = Router();
router.post("/registrarpagamento", registrarPagamento);
export default router;

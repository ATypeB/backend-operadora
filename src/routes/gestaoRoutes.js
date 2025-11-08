import { Router } from "express";
import * as controller from "../controllers/gestaoController.js";
const router = Router();

router.get("/clientes", controller.listarClientes);
router.get("/planos", controller.listarPlanos);
router.post("/assinaturas", controller.criarAssinatura);
router.patch("/planos/:idPlano", controller.atualizarCustoPlano);
router.get("/assinaturas/:tipo", controller.listarAssinaturasPorTipo);
router.get("/asscli/:codcli", controller.listarAssinaturasPorCliente);
router.get("/assinaturaplano/:codplano", controller.listarAssinaturasPorPlano);

export default router;

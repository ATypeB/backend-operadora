import express from "express";
import cors from "cors";
import Redis from "ioredis";
import prisma from "./src/database/db.js";
import gestaoRoutes from "./src/routes/gestaoRoutes.js";
import faturamentoRoutes from "./src/routes/faturamentoRoutes.js";
import planosAtivosRoutes from "./src/routes/planosAtivosRoutes.js";
import "./src/events/subscriber.js"; // subscriber to Redis events (clears cache, updates DB)

const app = express();
app.use(cors());
app.use(express.json());

app.use("/gerenciaplanos", gestaoRoutes);
app.use("/", faturamentoRoutes);
app.use("/", planosAtivosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Servico unificado rodando na porta ${PORT}`));

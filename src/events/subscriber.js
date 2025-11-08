import Redis from "ioredis";
import prisma from "../database/db.js";
import cache from "../cache/cache.js";

const sub = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379
});
sub.subscribe("pagamento-event");
sub.on("message", async (channel, message) => {
  try {
    const evento = JSON.parse(message);
    if (evento.tipo === "PagamentoPlanoServicoGestao") {
      const codAss = evento.dados.codAss;
      const dataPagamento = new Date(evento.dados.data);
      // Atualiza dataUltimoPagamento e, se necessário, ajusta fimFidelidade
      const assinatura = await prisma.assinatura.findUnique({ where: { id: codAss } });
      if (assinatura) {
        await prisma.assinatura.update({
          where: { id: codAss },
          data: { dataUltimoPagamento: dataPagamento }
        });
        console.log(`[Gestao] Atualizada assinatura ${codAss} com dataPagamento ${dataPagamento.toISOString()}`);
      }
    }
    if (evento.tipo === "PagamentoPlanoServicoPlanosAtivos") {
      const codAss = evento.dados.codAss;
      cache.delete(codAss);
      console.log(`[PlanosAtivos] Cache invalidada para assinatura ${codAss}`);
    }
  } catch (err) {
    console.error("Erro ao processar evento:", err);
  }
});

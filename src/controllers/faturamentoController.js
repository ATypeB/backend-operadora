import publisher from "../events/publisher.js";

export async function registrarPagamento(req, res) {
  const { dia, mes, ano, codAss, valorPago } = req.body;
  const data = new Date(ano, mes - 1, dia);

  const eventoGestao = {
    tipo: "PagamentoPlanoServicoGestao",
    dados: { codAss, valorPago, data: data.toISOString() },
  };
  const eventoPlanosAtivos = {
    tipo: "PagamentoPlanoServicoPlanosAtivos",
    dados: { codAss, valorPago, data: data.toISOString() },
  };

  await publisher.publish("pagamento-event", JSON.stringify(eventoGestao));
  await publisher.publish("pagamento-event", JSON.stringify(eventoPlanosAtivos));

  res.status(201).json({ mensagem: "Pagamento registrado e eventos emitidos." });
}

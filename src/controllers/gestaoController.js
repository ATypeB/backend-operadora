import prisma from "../database/db.js";

export async function listarClientes(req, res) {
  const clientes = await prisma.cliente.findMany();
  res.json(clientes);
}

export async function listarPlanos(req, res) {
  const planos = await prisma.plano.findMany();
  res.json(planos);
}

export async function criarAssinatura(req, res) {
  const { codCli, codPlano, custoFinal, descricao } = req.body;
  const hoje = new Date();
  const fim = new Date(hoje);
  fim.setDate(fim.getDate() + 365);

  const assinatura = await prisma.assinatura.create({
    data: {
      codCli,
      codPlano,
      inicioFidelidade: hoje,
      fimFidelidade: fim,
      custoFinal,
      descricao,
      status: "ATIVO",
    },
  });
  res.status(201).json(assinatura);
}

export async function atualizarCustoPlano(req, res) {
  const { idPlano } = req.params;
  const { custoMensal } = req.body;
  const plano = await prisma.plano.update({
    where: { id: Number(idPlano) },
    data: { custoMensal },
  });
  res.json(plano);
}

export async function listarAssinaturasPorTipo(req, res) {
  const tipo = req.params.tipo.toUpperCase();
  const assinaturas = await prisma.assinatura.findMany();
  const filtradas =
    tipo === "TODOS" ? assinaturas : assinaturas.filter(a => a.status === tipo);
  res.json(filtradas);
}

export async function listarAssinaturasPorCliente(req, res) {
  const codcli = Number(req.params.codcli);
  const assinaturas = await prisma.assinatura.findMany({ where: { codCli: codcli } });
  res.json(assinaturas);
}

export async function listarAssinaturasPorPlano(req, res) {
  const codplano = Number(req.params.codplano);
  const assinaturas = await prisma.assinatura.findMany({ where: { codPlano: codplano } });
  res.json(assinaturas);
}

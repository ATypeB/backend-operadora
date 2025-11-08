import cache from "../cache/cache.js";
import fetch from "node-fetch";

export async function verificarPlanoAtivo(req, res) {
  const codass = Number(req.params.codass);
  if (cache.has(codass)) {
    return res.json({ ativo: cache.get(codass) });
  }
  // Consulta local ao endpoint de assinaturas (mesmo serviço)
  const response = await fetch(`http://localhost:3000/gerenciaplanos/assinaturas/TODOS`);
  const assinaturas = await response.json();
  const assinatura = assinaturas.find(a => a.id === codass || a.codigo === codass);
  if (!assinatura) return res.json({ ativo: false });
  const ativo = assinatura.status === "ATIVO";
  cache.set(codass, ativo);
  res.json({ ativo });
}

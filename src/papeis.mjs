// Papéis: o que cada cor faz na tela, em cada grupo e tema. Os componentes só usam papéis.
const traco = (cor, d, l) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${cor.replace('#', '%23')}' stroke-width='${l}'%3E%3Cpath d='${d}'/%3E%3C/svg%3E")`
const certo = c => traco(c, 'M5 12.5l4.5 4.5L19 7', 3.4), seta = c => traco(c, 'M6 9l6 6 6-6', 2)
export function papeis(t, grupo, tema) {
  const g = t.grupos[grupo], n = t.neutros, e = g.escuro
  return tema === 'claro'
    ? { pagina: g.palida, cartao: n.superficie, campo: n.superficie, texto: n.texto, 'texto-2': n['texto-2'], linha: n.linha, borda: n.borda, neutro: n.neutro,
        titulo: g.fundo, topo: g.fundo, acao: g.principal, 'acao-forte': g.fundo, 'acao-texto': '#FFFFFF', suave: g.suave, 'suave-texto': g.fundo,
        recado: t.marca.noite, 'recado-texto': '#FFFFFF', ...t.avisos }
    : { ...e, campo: e.pagina, neutro: e.linha, topo: g.fundo, recado: e.texto, 'recado-texto': t.marca.noite, ...t['avisos-escuro'] }
}
export const extras = (p, tema) => ({ certo: certo(p['acao-texto']), seta: seta(p['texto-2']), 'ver-claro': tema === 'claro' ? 'inline-block' : 'none', 'ver-escuro': tema === 'claro' ? 'none' : 'inline-block' })

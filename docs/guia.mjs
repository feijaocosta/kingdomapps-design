// Gera docs/index.html: a documentação completa em um arquivo só, que abre sem internet.
import { readFileSync as r, writeFileSync as w } from 'node:fs'
import nomes from '../src/interface.mjs'
import { papeis } from '../src/papeis.mjs'
import paginas from './paginas.mjs'
const raiz = new URL('..', import.meta.url).pathname, l = f => r(raiz + f, 'utf8')
const t = JSON.parse(l('src/tokens.json')), v = JSON.parse(l('package.json')).version
const b64 = f => r(raiz + f).toString('base64'), svg = f => 'data:image/svg+xml;base64,' + b64(f)
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] }
const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
const i = n => `<svg class="ka-i" aria-hidden="true"><use xlink:href="#ka-${n}"></use></svg>`
const app = (v, id) => svg(`dist/icones/${v}/${id}.svg`), logo = (n, alt) => `<img src="${svg(`dist/logo/${n}.svg`)}" alt="${alt}">`
const P = paginas({ papeis, t, i, app, logo, con, interfaceNomes: Object.keys(nomes) })
const secoes = [...new Set(P.map(p => p.sec))]
const css = l('dist/ka.css').replace(/url\(fontes\/([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64('dist/fontes/' + f)})`)
const repr = { ministerio: 'semear', leitura: 'biblos', negocios: 'vitrine', criar: 'quadro' }
const icones = Object.fromEntries(Object.entries(repr).map(([g, a]) => [g, { nome: t.apps[a].nome, fundo: app('fundo', a), claro: app('claro', a), escuro: app('escuro', a) }]))
const inicio = `<section class="pg" id="inicio"><div class="capa">${logo('horizontal-negativo', 'Kingdom Apps')}<h1>Design system</h1><p>Uma casa, quatro grupos, quinze apps. Tudo o que é preciso para desenhar e construir qualquer um deles.</p></div>
<div class="in">${secoes.map(s => `<h2>${s}</h2><div class="cartas">${P.filter(p => p.sec === s).map(p => `<a class="ka-cartao" href="#${p.id}"><b class="ka-titulo ka-titulo-3">${p.nome}</b><span>${p.frase.split(/(?<=\.) /)[0]}</span></a>`).join('')}</div>`).join('')}</div></section>`
w(raiz + 'docs/index.html', `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kingdom Apps: design system</title><meta name="description" content="Cores, ícones, componentes e telas prontas dos apps Kingdom Apps."><link rel="canonical" href="https://id.kingdomapps.net/"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Kingdom Apps"><meta property="og:url" content="https://id.kingdomapps.net/"><meta property="og:title" content="Kingdom Apps: design system"><meta property="og:description" content="Cores, ícones, componentes e telas prontas dos apps Kingdom Apps."><meta property="og:image" content="https://id.kingdomapps.net/og-image.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#2B1E5C"><link rel="icon" href="${svg('dist/logo/avatar.svg')}">
<style>${css}</style><style>${l('docs/guia.css')}</style></head>
<body class="ka" data-ka-grupo="ministerio" data-ka-tema="auto">${l('dist/interface.svg')}
<a class="pula" href="#conteudo">Pular para o conteúdo</a>
<header class="barra"><button type="button" class="ka-botao-icone" id="abre" aria-label="Abrir índice" aria-expanded="false" aria-controls="indice">${i('menu')}</button><a class="casa" href="#inicio" aria-label="Design system, início">${logo('simbolo', '').replace('<img','<img class="ka-so-claro"')}${logo('simbolo-negativo', '').replace('<img','<img class="ka-so-escuro"')}<span>Design system</span></a>
<label class="troca"><span>Ver exemplos em</span><select id="grupo">${Object.entries(t.grupos).map(([k, g]) => `<option value="${k}">${g.nome}</option>`).join('')}</select></label><div class="temas"><button type="button" id="tema" aria-label="Usar modo escuro">${i('lua')}</button></div></header>
<nav id="indice" aria-label="Índice"><label class="so" for="busca">Buscar no índice</label><input class="ka-entrada" id="busca" type="search" placeholder="Buscar">
${secoes.map(s => `<div class="sec"><p>${s}</p>${P.filter(p => p.sec === s).map(p => `<a href="#${p.id}">${p.nome}</a>`).join('')}</div>`).join('')}<p id="nada" hidden>Nada com esse nome.</p><p class="ver">Versão ${v} · <a href="https://kingdomapps.net/">kingdomapps.net</a></p></nav>
<main id="conteudo" tabindex="-1">${inicio}
${P.map((p, n) => `<section class="pg" id="${p.id}"><div class="in"><p class="trilha">${p.sec}</p><h1>${p.nome}</h1><p class="frase">${p.frase}</p>${p.corpo}<div class="viz">${n ? `<a href="#${P[n - 1].id}"><span>Anterior</span>${P[n - 1].nome}</a>` : '<i></i>'}${P[n + 1] ? `<a href="#${P[n + 1].id}"><span>Próxima</span>${P[n + 1].nome}</a>` : ''}</div></div></section>`).join('\n')}</main>
<script>${l('dist/ka.js')}</script><script>var KA_ICONES=${JSON.stringify(icones)};${l('docs/guia.js')}</script></body></html>`)
console.log('documentação:', P.length, 'páginas')

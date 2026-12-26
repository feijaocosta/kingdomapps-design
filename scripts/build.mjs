import {readFileSync as r,writeFileSync as w,mkdirSync,rmSync,cpSync} from 'node:fs'
import {papeis,extras} from '../src/papeis.mjs'
import icones from '../src/icones.mjs'
const raiz=new URL('..',import.meta.url).pathname
const t=JSON.parse(r(raiz+'src/tokens.json','utf8')),v=JSON.parse(r(raiz+'package.json','utf8')).version
rmSync(raiz+'dist',{recursive:true,force:true}); for(const p of ['fundo','claro','escuro'])mkdirSync(raiz+'dist/icones/'+p,{recursive:true})
cpSync(raiz+'assets/logo',raiz+'dist/logo',{recursive:true}); cpSync(raiz+'assets/fonts',raiz+'dist/fontes',{recursive:true})
const vars=(o,p='')=>Object.entries(o).map(([k,x])=>`  --ka-${p}${k}: ${x};`).join('\n')
const grupo=g=>['fundo','principal','suave','palida'].map(k=>`  --ka-g-${k}: ${g[k]};`).join('\n')
const corpo=(id,tema)=>{const p=papeis(t,id,tema);return `  color-scheme: ${tema==='claro'?'light':'dark'};\n`+grupo(t.grupos[id])+'\n'+vars(p)+'\n'+vars(extras(p,tema))}
let css=`/* Kingdom Apps design v${v}. Gerado por scripts/build.mjs: edite src/, não este arquivo. */
@font-face{font-family:"Manrope";src:url(fontes/manrope-800.woff2) format("woff2");font-weight:800;font-display:swap}
@font-face{font-family:"Inter";src:url(fontes/inter-var.woff2) format("woff2");font-weight:400 700;font-display:swap}
:root {
${vars(t.marca)}
${vars(t.espaco,'espaco-')}
${vars(t.raio,'raio-')}
${vars(t.letra,'letra-')}
${vars(t.sombra,'sombra-')}
${vars(t.tempo,'tempo-')}
  --ka-fonte-titulo: "Manrope", system-ui, -apple-system, sans-serif;
  --ka-fonte-texto: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
${corpo('ministerio','claro')}
}
`
const alvos=id=>[`[data-ka-grupo="${id}"]`,...Object.entries(t.apps).filter(([,a])=>a.grupo===id).map(([a])=>`[data-ka-app="${a}"]`)]
const com=(tema,id,dentro)=>alvos(id).flatMap(s=>dentro?[`[data-ka-tema="${tema}"]${s}`,`[data-ka-tema="${tema}"] ${s}`]:[`[data-ka-tema="${tema}"]${s}`]).join(',\n')
const ids=Object.keys(t.grupos)
for(const id of ids)css+=`${alvos(id).join(',\n')} {\n${corpo(id,'claro')}\n}\n`
const escuro=tema=>`[data-ka-tema="${tema}"] {\n${corpo('ministerio','escuro')}\n}\n`+ids.map(id=>`${com(tema,id,true)} {\n${corpo(id,'escuro')}\n}\n`).join('')
css+=escuro('escuro')+`@media (prefers-color-scheme: dark) {\n${escuro('auto')}}\n`
css+=ids.map(id=>`${com('claro',id,false)} {\n${corpo(id,'claro')}\n}\n`).join('')
w(raiz+'dist/tokens.css',css); w(raiz+'dist/ka.css',css+r(raiz+'src/componentes.css','utf8'))
// recolhe um polígono convexo em d unidades
export function recolher(txt,d){
  const P=txt.split(' ').map(p=>p.split(',').map(Number)),n=P.length
  let A=0;for(let i=0;i<n;i++){const[a,b]=P[i],[c,e]=P[(i+1)%n];A+=a*e-c*b}
  const s=A>0?1:-1,L=P.map((p,i)=>{const q=P[(i+1)%n],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y);return{x,y,px:p[0]-s*y/l*d,py:p[1]+s*x/l*d}})
  return P.map((_,i)=>{const a=L[(i+n-1)%n],b=L[i],D=a.x*b.y-a.y*b.x,k=((b.px-a.px)*b.y-(b.py-a.py)*b.x)/D;return[a.px+k*a.x,a.py+k*a.y].map(z=>+z.toFixed(2)).join(',')}).join(' ')
}
const m=t.marca
for(const [id,a] of Object.entries(t.apps)){
  const g=t.grupos[a.grupo],des=c=>icones[id].map(([k,p,o,d=.9])=>`<polygon fill="${c[k]}"${o&&o<1?` opacity="${o}"`:''} points="${recolher(p,d)}"/>`).join('')
  const neg={a:m.ouro,b:m['ouro-2'],c:m.damasco},pos={a:g.fundo,b:g.principal,c:g.fundo}
  const svg=x=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>${a.nome}</title>${x}</svg>\n`
  w(raiz+`dist/icones/fundo/${id}.svg`,svg(`<rect width="100" height="100" rx="23" fill="${g.fundo}"/><g transform="translate(15 15) scale(.7)">${des(neg)}</g>`))
  w(raiz+`dist/icones/claro/${id}.svg`,svg(des(pos))); w(raiz+`dist/icones/escuro/${id}.svg`,svg(des(neg)))
}
import interfaceIcones from '../src/interface.mjs'
w(raiz+'dist/interface.svg',`<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${Object.entries(interfaceIcones).map(([k,d])=>`<symbol id="ka-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><path d="${d}"/></symbol>`).join('')}</svg>\n`)
cpSync(raiz+'src/ka.js',raiz+'dist/ka.js')
// O mesmo arquivo vai no pacote e em https://id.kingdomapps.net/analytics.js
cpSync(raiz+'src/analytics.js',raiz+'dist/analytics.js'); cpSync(raiz+'src/analytics.js',raiz+'docs/analytics.js')
console.log('ok',Object.keys(t.apps).length,'apps')

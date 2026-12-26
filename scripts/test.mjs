import {readFileSync as r,existsSync as e} from 'node:fs'
const raiz=new URL('..',import.meta.url).pathname,t=JSON.parse(r(raiz+'src/tokens.json','utf8'))
import {papeis} from '../src/papeis.mjs'
let ruim=0;const ok=(c,m)=>{if(!c){ruim++;console.log('FALHOU',m)}}
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const con=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)}
const par=(a,b,m,min=4.5)=>ok(con(a,b)>=min,`${m}: ${con(a,b).toFixed(2)}`)
for(const id of Object.keys(t.grupos))for(const tema of ['claro','escuro']){
  const p=papeis(t,id,tema),x=(a,b,min)=>par(p[a],p[b],`${id} ${tema}: ${a} em ${b}`,min)
  for(const f of ['pagina','cartao','campo']){x('texto',f);x('texto-2',f);x('titulo',f);x('acao',f);x('borda',f,3)}
  x('acao-texto','acao');x('acao-texto','acao-forte');x('suave-texto','suave');x('texto-2','neutro');x('recado-texto','recado')
  for(const k of ['sucesso','alerta','erro'])x(k,k+'-fundo');x('erro','cartao');x('erro','pagina')
  for(const c of ['perigo','perigo-forte','topo'])par('#FFFFFF',p[c],`${id} ${tema}: branco em ${c}`)
  par(t.marca.ouro,p.topo,id+' ícone',3);par(t.marca.damasco,p.topo,id+' destaque',3)
}
par(t.marca.noite,t.marca.ouro,'botão ouro')
for(const [id,a] of Object.entries(t.apps)){ok(t.grupos[a.grupo],id+' sem grupo');for(const p of ['fundo','claro','escuro'])ok(e(raiz+`dist/icones/${p}/${id}.svg`)&&!/NaN|Infinity/.test(r(raiz+`dist/icones/${p}/${id}.svg`,'utf8')),id+' ícone '+p)}
const css=r(raiz+'dist/ka.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'')
for(const x of [/color-mix/,/[^-]gap:/,/:is\(/,/[^-]inset:/,/oklch/,/aspect-ratio/])ok(!x.test(css),'recurso novo demais: '+x)
const ga=r(raiz+'src/analytics.js','utf8')
for(const f of ['dist/analytics.js','docs/analytics.js'])ok(r(raiz+f,'utf8')===ga,f+' diferente de src')
for(const x of [/=>/,/\b(let|const)\b/,/`/,/innerHTML/,/setAttribute\('style/])ok(!x.test(ga),'analytics.js: recurso novo demais ou inseguro '+x)
console.log(ruim?ruim+' falhas':'tudo certo');process.exit(ruim?1:0)

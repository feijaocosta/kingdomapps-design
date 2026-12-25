import {readFileSync as r,existsSync as e} from 'node:fs'
const raiz=new URL('..',import.meta.url).pathname,t=JSON.parse(r(raiz+'src/tokens.json','utf8'))
let ruim=0;const ok=(c,m)=>{if(!c){ruim++;console.log('FALHOU',m)}}
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const con=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)}
const par=(a,b,m,min=4.5)=>ok(con(a,b)>=min,`${m}: ${con(a,b).toFixed(2)}`)
for(const [id,g] of Object.entries(t.grupos)){par('#FFFFFF',g.principal,id+' botão');par(g.principal,g.palida,id+' botão de linha');par(g.fundo,g.suave,id+' etiqueta');par(t.neutros['texto-2'],g.palida,id+' apoio');par(t.marca.ouro,g.fundo,id+' ícone',3);par(t.marca.damasco,g.fundo,id+' destaque',3)}
par(t.marca.noite,t.marca.ouro,'botão ouro')
for(const k of ['sucesso','alerta','erro'])par(t.avisos[k],t.avisos[k+'-fundo'],k)
for(const [id,a] of Object.entries(t.apps)){ok(t.grupos[a.grupo],id+' sem grupo');for(const p of ['fundo','claro','escuro'])ok(e(raiz+`dist/icones/${p}/${id}.svg`)&&!/NaN|Infinity/.test(r(raiz+`dist/icones/${p}/${id}.svg`,'utf8')),id+' ícone '+p)}
const css=r(raiz+'dist/ka.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'')
for(const x of [/color-mix/,/[^-]gap:/,/:is\(/,/[^-]inset:/,/oklch/,/aspect-ratio/])ok(!x.test(css),'recurso novo demais: '+x)
console.log(ruim?ruim+' falhas':'tudo certo');process.exit(ruim?1:0)

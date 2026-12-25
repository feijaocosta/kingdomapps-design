(function(d){
var b=d.body,pg=[].slice.call(d.querySelectorAll('.pg')),ln=[].slice.call(d.querySelectorAll('#indice a')),ab=d.getElementById('abre');b.className+=' js'
function menu(x){b.classList[x?'add':'remove']('indice');ab.setAttribute('aria-expanded',x?'true':'false');ab.setAttribute('aria-label',x?'Fechar índice':'Abrir índice')}
function vai(id,foco){var a=d.getElementById(id);if(pg.indexOf(a)<0){id='inicio';a=pg[0]}
pg.forEach(function(p){p.classList[p===a?'add':'remove']('vista')});ln.forEach(function(l){if(l.getAttribute('href')==='#'+id)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current')})
menu(false);window.scrollTo(0,0);if(foco)d.getElementById('conteudo').focus()}
d.addEventListener('click',function(e){var x=e.target;while(x&&x.nodeName!=='A'&&x.nodeName!=='BUTTON')x=x.parentNode
if(!x||!x.getAttribute)return
var h=x.getAttribute('href');if(h&&h.charAt(0)==='#'){e.preventDefault();var id=h.slice(1);if(id==='conteudo')return d.getElementById(id).focus();if(!id)return;vai(id,true);try{history.pushState(null,'',h)}catch(_){}}
if(x===ab)menu(!b.classList.contains('indice'))
if(x.classList.contains('ka-filtro'))x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')==='true'?'false':'true')
if(x.classList.contains('copia'))copia(x.parentNode.querySelector('code').textContent,'Código copiado')
if(x.hasAttribute('data-copia'))copia(x.getAttribute('data-copia'),x.getAttribute('data-copia')+' copiado')})
function copia(s,m){var a=d.createElement('textarea'),ok=false;a.value=s;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;opacity:0';b.appendChild(a);a.select();a.setSelectionRange(0,s.length);try{ok=d.execCommand('copy')}catch(_){}b.removeChild(a);ka.recado(ok?m:'Não deu para copiar. Selecione o texto e copie.')}
d.getElementById('grupo').addEventListener('change',function(){var g=KA_ICONES[this.value];b.setAttribute('data-ka-grupo',this.value)
;[].forEach.call(d.querySelectorAll('img[data-icone]'),function(m){m.src=g[m.getAttribute('data-icone')]});[].forEach.call(d.querySelectorAll('[data-nome]'),function(n){n.textContent=g.nome})})
var bt=d.getElementById('tema'),mq=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)')
function escuro(){var x=b.getAttribute('data-ka-tema');return x==='escuro'||(x==='auto'&&mq&&mq.matches)}
function rotulo(){var e=escuro();bt.setAttribute('aria-label',e?'Usar modo claro':'Usar modo escuro');bt.querySelector('use').setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',e?'#ka-sol':'#ka-lua')}
try{var sv=localStorage.getItem('ka-tema');if(sv==='claro'||sv==='escuro')b.setAttribute('data-ka-tema',sv)}catch(_){}
bt.addEventListener('click',function(){var n=escuro()?'claro':'escuro';b.setAttribute('data-ka-tema',n);try{localStorage.setItem('ka-tema',n)}catch(_){}rotulo()})
if(mq&&mq.addListener)mq.addListener(rotulo);rotulo()
d.getElementById('busca').addEventListener('input',function(){var q=limpa(this.value),n=0;function limpa(s){s=s.toLowerCase();return s.normalize?s.normalize('NFD').replace(/[\u0300-\u036f]/g,''):s}
ln.forEach(function(l){var a=d.getElementById(l.getAttribute('href').slice(1)),s=limpa(l.textContent+' '+(q.length>2?a.textContent:'')).indexOf(q)>=0;l.hidden=!s;if(s)n++});d.getElementById('nada').hidden=n>0})
window.addEventListener('load',function(){setTimeout(function(){window.scrollTo(0,0)},0)})
window.addEventListener('popstate',function(){vai(location.hash.slice(1))});vai(location.hash.slice(1))
})(document)

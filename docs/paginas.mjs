// Conteúdo da documentação. Cada exemplo é mostrado ao vivo e vira o próprio código exibido.
export default function ({ t, i, app, logo, con, interfaceNomes }) {
  const P = [], pg = (sec, id, nome, frase, corpo) => P.push({ sec, id, nome, frase, corpo })
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const ex = (nome, desc, html, cls = '') => `<div class="ex"><h3>${nome}</h3>${desc ? `<p>${desc}</p>` : ''}<div class="palco ${cls}">${html}</div><details><summary>Ver código</summary><div class="cod"><button type="button" class="copia">Copiar</button><pre tabindex="0"><code>${esc(html.replace(/src="data:[^"]+"/g, 'src="icones/…"').trim())}</code></pre></div></details></div>`
  const cod = s => `<div class="cod"><button type="button" class="copia">Copiar</button><pre tabindex="0"><code>${esc(s.trim())}</code></pre></div>`
  const tab = (cab, ls) => `<div class="ka-tabela-rolagem" tabindex="0" role="region" aria-label="Tabela: ${cab[0]}"><table class="ka-tabela"><thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${ls.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  const par = (sim, st, nao, nt) => `<div class="par"><div class="faz"><div class="palco">${sim}</div><p><b>Faça</b>${st}</p></div><div class="nfaz"><div class="palco">${nao}</div><p><b>Evite</b>${nt}</p></div></div>`
  const h = s => `<h2>${s}</h2>`, p = s => `<p>${s}</p>`, ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`
  const c = s => `<code>${s}</code>`
  const G = Object.entries(t.grupos), A = Object.entries(t.apps)
  const topo = (id, extra = '') => `<header class="ka-topo">\n  <a class="ka-app" href="#">\n    <img data-icone="escuro" src="${app('escuro', id)}" alt="">\n    <span><span class="ka-app-nome" data-nome>${t.apps[id].nome}</span><span class="ka-app-casa">Kingdom Apps</span></span>\n  </a>${extra}\n</header>`

  /* ---------- Fundamentos ---------- */
  pg('Fundamentos', 'marca', 'Marca', 'O símbolo reúne doze facetas em torno da cruz. Dele saem as cores, os ícones e a assinatura de cada app.',
    h('Versões do logo') + `<div class="logos"><div style="background:#fff">${logo('horizontal', 'Logo horizontal')}</div><div style="background:#2B1E5C">${logo('horizontal-negativo', 'Logo horizontal negativo')}</div><div style="background:#F5F3FA">${logo('simbolo', 'Símbolo')}</div><div style="background:#16122B">${logo('simbolo-negativo', 'Símbolo negativo')}</div></div>` +
    tab(['Versão', 'Quando usar'], [['Horizontal', 'Sites, documentos e rodapés com fundo claro'], ['Horizontal negativo', 'Fundo índigo ou noite'], ['Símbolo', 'Espaço pequeno, onde o nome já aparece por perto'], ['Avatar', 'Foto de perfil em redes sociais']]) +
    h('Espaço e tamanho mínimo') + ul(['Deixe em volta do logo um espaço livre igual à metade da largura do símbolo.', 'Logo horizontal: pelo menos 120 px de largura na tela.', 'Símbolo: pelo menos 24 px.']) +
    h('Assinatura dos apps') + p('Cada app tem nome e ícone próprios. A ligação com a casa vem escrita logo abaixo do nome.') + `<div class="palco sem">${topo('biblos')}</div>` +
    par(`<div style="background:#2B1E5C;padding:22px;border-radius:12px">${logo('horizontal-negativo', '')}</div>`, 'Use a versão negativa sobre fundo escuro.', `<div style="background:#2B1E5C;padding:22px;border-radius:12px">${logo('horizontal', '')}</div>`, 'A versão de fundo claro some no índigo.') +
    par(`<div style="padding:22px">${logo('horizontal', '')}</div>`, 'Mantenha a proporção original.', `<div style="padding:22px"><div style="transform:scale(1,1.7)">${logo('horizontal', '')}</div></div>`, 'Não estique, incline nem troque as cores.') +
    h('Quem fica fora') + p('Letris, Bíblia lida por elas e Kingdom Kids têm identidade própria. O Mastery é um projeto externo. Nenhum deles usa este sistema.'))

  const bloco = (n, hex, sobre) => `<button type="button" class="cor" data-copia="${hex}" style="background:${hex};color:${sobre}"><b>${n}</b><span>${hex}</span></button>`
  const sobre = hex => con('#FFFFFF', hex) > 4.5 ? '#fff' : '#16122B'
  pg('Fundamentos', 'cores', 'Cores', 'O ouro é da casa e aparece em todos os apps. A cor de fundo diz a que grupo o app pertence.',
    p('Toque em uma cor para copiar o código.') + h('Da casa') + `<div class="cores">${Object.entries(t.marca).map(([n, x]) => bloco(n, x, sobre(x))).join('')}</div>` +
    h('Por grupo') + G.map(([, g]) => `<h3>${g.nome}</h3><div class="cores quatro">${['fundo', 'principal', 'suave', 'palida'].map(k => bloco(k, g[k], sobre(g[k]))).join('')}</div>`).join('') +
    h('Função de cada tom') + tab(['Variável', 'Onde usar'], [[c('--ka-g-fundo'), 'Topo do app, títulos e ícone do app'], [c('--ka-g-principal'), 'Botões, links e item selecionado'], [c('--ka-g-suave'), 'Etiquetas, avatares e avisos neutros'], [c('--ka-g-palida'), 'Fundo da página']]) +
    p('O app escolhe o grupo uma vez, e as variáveis acompanham. Por isso o código do app nunca cita o hexadecimal.') + cod('<body class="ka" data-ka-app="biblos">') +
    h('Avisos') + p('Iguais em todos os grupos, para que erro e sucesso tenham sempre a mesma cara.') + `<div class="cores tres">${['sucesso', 'alerta', 'erro'].map(k => bloco(k, t.avisos[k], '#fff')).join('')}${['sucesso', 'alerta', 'erro'].map(k => bloco(k + '-fundo', t.avisos[k + '-fundo'], t.avisos[k])).join('')}</div>` +
    h('Contraste') + p('Texto comum precisa de 4,5 ou mais. Os testes do repositório conferem estes pares.') + tab(['Par', ...G.map(([, g]) => g.nome)], [['Branco no principal', ...G.map(([, g]) => con('#FFFFFF', g.principal).toFixed(1).replace('.', ','))], ['Principal na pálida', ...G.map(([, g]) => con(g.principal, g.palida).toFixed(1).replace('.', ','))], ['Fundo na suave', ...G.map(([, g]) => con(g.fundo, g.suave).toFixed(1).replace('.', ','))], ['Ouro no fundo (ícones)', ...G.map(([, g]) => con(t.marca.ouro, g.fundo).toFixed(1).replace('.', ','))]]) +
    par('<span class="ka-botao ka-botao-ouro">Quero conhecer</span>', 'Sobre o ouro, texto noite.', '<span class="ka-botao" style="background:#E8B04B;color:#fff">Quero conhecer</span>', 'Branco sobre ouro não dá leitura.'))

  pg('Fundamentos', 'letras', 'Letras', 'Manrope nos títulos, Inter em todo o resto. As duas já vêm no pacote e não dependem do Google Fonts.',
    h('Escala') + `<div class="palco escala">${[['ka-display', 'Display', 'Uma obra que cresce'], ['ka-titulo-1', 'Título 1', 'Campanhas da igreja'], ['ka-titulo-2', 'Título 2', 'Nova campanha'], ['ka-titulo-3', 'Título 3', 'Missões 2027']].map(([k, n, s]) => `<div><span>${n}</span><p class="ka-titulo ${k}">${s}</p></div>`).join('')}<div><span>Texto</span><p style="margin:0">Acompanhe as contribuições e veja quanto falta para a meta.</p></div><div><span>Apoio</span><p class="ka-texto-apoio" style="margin:0">Atualizado hoje às 14h</p></div></div>` +
    tab(['Estilo', 'Classe', 'Tamanho', 'Uso'], [['Display', c('ka-titulo ka-display'), '40 px', 'Página de divulgação'], ['Título 1', c('ka-titulo ka-titulo-1'), '32 px', 'Nome da página'], ['Título 2', c('ka-titulo ka-titulo-2'), '24 px', 'Seção ou janela'], ['Título 3', c('ka-titulo ka-titulo-3'), '19 px', 'Cartão'], ['Texto', 'padrão', '16 px', 'Leitura e campos'], ['Apoio', c('ka-texto-apoio'), '14 px', 'Data, legenda e ajuda']]) +
    ul(['Uma linha de leitura tem no máximo 70 caracteres.', 'O nível do título (h1, h2) segue a ordem do conteúdo. O tamanho vem da classe.', 'Campos usam 16 px: abaixo disso o iPhone dá zoom sozinho ao tocar.', 'Abaixo de 14 px, só os rótulos da navegação inferior e a assinatura no topo, com 13 px.']))

  pg('Fundamentos', 'espaco', 'Espaço e grade', 'Oito medidas resolvem quase tudo. Quanto mais próximos dois elementos, mais relação têm entre si.',
    h('Escala') + `<div class="esp">${Object.entries(t.espaco).map(([k, x]) => `<div><code>--ka-espaco-${k}</code><i style="width:${x}"></i><span>${x}</span></div>`).join('')}</div>` +
    h('Onde usar') + tab(['Medida', 'Uso'], [['4 e 8 px', 'Entre ícone e texto, entre etiquetas'], ['12 e 16 px', 'Dentro de itens de lista e avisos'], ['24 e 32 px', 'Entre cartões e entre grupos de campos'], ['48 e 72 px', 'Entre seções de uma página']]) +
    h('Larguras de tela') + tab(['Tela', 'Margem lateral', 'Conteúdo'], [['Celular, até 639 px', '16 a 20 px', 'Uma coluna'], ['Tablet, 640 a 959 px', '24 px', 'Até duas colunas'], ['Computador, 960 px ou mais', '32 px', 'Até 1160 px de largura; formulários até 560 px']]) +
    p('Comece pelo celular e só acrescente colunas quando houver espaço.'))

  pg('Fundamentos', 'forma', 'Forma e elevação', 'Os cantos dizem o que o elemento é. A sombra diz se ele está acima da página.',
    h('Cantos') + `<div class="formas">${[['p', 'Campos e avisos'], ['m', 'Tabelas'], ['g', 'Cartões e janelas'], ['pilula', 'Botões e etiquetas']].map(([k, u]) => `<div><i style="border-radius:var(--ka-raio-${k})"></i><b>${t.raio[k]}</b><span>${u}</span><code>--ka-raio-${k}</code></div>`).join('')}</div>` +
    h('Elevação') + `<div class="formas somb">${[['1', 'Destaque leve'], ['2', 'Cartão ao passar o mouse'], ['3', 'Janelas e recados']].map(([k, u]) => `<div><i style="box-shadow:var(--ka-sombra-${k})"></i><b>Nível ${k}</b><span>${u}</span><code>--ka-sombra-${k}</code></div>`).join('')}</div>` +
    p('Um cartão parado não tem sombra: a linha fina já o separa do fundo.'))

  pg('Fundamentos', 'icones-app', 'Ícones dos apps', 'Cada app tem um ícone só dele, montado com as mesmas facetas do símbolo.',
    G.map(([id, g]) => `<h3>${g.nome}</h3><div class="apps">${A.filter(([, a]) => a.grupo === id).map(([k, a]) => `<div><img src="${app('fundo', k)}" alt="">${a.nome}</div>`).join('')}</div>`).join('') +
    h('Três versões') + `<div class="tresv" ><div><img src="${app('fundo', 'biblos')}" alt=""><b>fundo</b><span>Ícone na tela do celular, loja e favicon</span></div><div style="background:#0E3F2F;color:#fff"><img src="${app('escuro', 'biblos')}" alt=""><b>escuro</b><span>No topo do app, sobre a cor do grupo</span></div><div><img src="${app('claro', 'biblos')}" alt=""><b>claro</b><span>Sobre branco, em documentos e telas vazias</span></div></div>` +
    h('Como desenhar um novo') + ul(['Grade de 100 × 100, só com triângulos e quadriláteros de lados retos.', 'Dois tons de ouro, alternando faceta clara e escura.', 'Um único destaque em damasco: é o lugar que a cruz ocupa no símbolo.', 'O vão entre as facetas é aberto pelo sistema. Desenhe os lados encostados.', 'O objeto precisa ser reconhecido a 32 px. Se precisar de legenda, simplifique.']) +
    p(`Os desenhos ficam em ${c('src/icones.mjs')}. Ao rodar o build, as três versões saem prontas.`))

  pg('Fundamentos', 'icones-interface', 'Ícones de interface', 'Desenhos de linha para ações e navegação. Têm cantos retos, para conversar com as facetas.',
    `<div class="iface">${interfaceNomes.map(n => `<div>${i(n)}<span>${n}</span></div>`).join('')}</div>` +
    h('Como usar') + p(`Inclua o conteúdo de ${c('dist/interface.svg')} uma vez no início da página. Depois, chame pelo nome. A cor acompanha o texto.`) + cod(`<svg class="ka-i" aria-hidden="true">\n  <use xlink:href="#ka-busca"></use>\n</svg>`) +
    par(`<button class="ka-botao">${i('mais')}Adicionar</button>`, 'Junte ícone e palavra nas ações importantes.', `<button class="ka-botao" aria-label="Exemplo de botão sem texto">${i('filtro')}</button>`, 'Um ícone sozinho obriga a pessoa a adivinhar.'))

  pg('Fundamentos', 'movimento', 'Movimento', 'O movimento mostra o que mudou. Se a pessoa precisa esperar por ele, está lento demais.',
    tab(['Variável', 'Duração', 'Uso'], [[c('--ka-tempo-rapido'), '120 ms', 'Resposta ao toque'], [c('--ka-tempo-medio'), '200 ms', 'Recados e sombra de cartões'], [c('--ka-tempo-lento'), '320 ms', 'Barra de progresso']]) +
    ul(['Anime uma coisa por vez.', 'Nada fica se mexendo sozinho, exceto o sinal de carregamento.', 'Quem pede menos movimento no aparelho não vê animação. O pacote já respeita isso.']))

  pg('Fundamentos', 'escrita', 'Escrita', 'Os apps falam como quem atende bem na recepção: claro, próximo e sem enrolar.',
    ul(['Trate a pessoa por "você".', 'Botão começa com verbo e diz o resultado: "Salvar campanha", e não "OK".', 'Só a primeira letra maiúscula em títulos e botões.', 'A mesma ação tem o mesmo nome do começo ao fim. O botão "Publicar" gera o recado "Publicado".', 'Fale do que a pessoa conhece, e não de como o sistema funciona por dentro.']) +
    h('Mensagens de erro') + p('Diga o que aconteceu e o que fazer agora. Não culpe a pessoa nem peça desculpas em excesso.') +
    tab(['Em vez de', 'Escreva'], [['Erro 422: entrada inválida', 'Falta o DDD no telefone. Exemplo: 11 91234-5678'], ['Ops! Algo deu errado :(', 'Não conseguimos salvar. Confira a internet e tente de novo.'], ['Tem certeza?', 'Excluir a campanha "Missões 2027"?'], ['Nenhum registro encontrado', 'Você ainda não adicionou livros.']]) +
    h('Datas, horas e valores') + tab(['Tipo', 'Formato'], [['Data', '25 de dezembro de 2026, ou 25/12/2026 em tabelas'], ['Hora', '18h30'], ['Dinheiro', 'R$ 1.250,00']]))

  pg('Fundamentos', 'acessibilidade', 'Acessibilidade', 'O irmão de 70 anos, quem usa leitor de tela e quem está no sol com o celular velho usam o mesmo app.',
    h('O que o pacote já faz') + ul(['Contraste conferido por teste em todos os grupos.', 'Botões e campos com 48 px de altura; filtros com 40 px.', 'Contorno dourado em quem está selecionado pelo teclado.', 'Janelas prendem o teclado, fecham com Esc e devolvem a pessoa ao ponto de partida.', 'CSS sem recursos novos demais, para abrir em iPhone antigo.']) +
    h('O que cabe a cada app') + ul([`Todo campo tem ${c('label')}. O texto de exemplo dentro do campo não substitui o rótulo.`, `Botão só com ícone leva ${c('aria-label')}.`, 'A cor nunca é a única pista: junte texto ou ícone.', `Imagem com informação tem ${c('alt')}; imagem decorativa leva ${c('alt=""')}.`, 'Teste a tela só com o teclado e com a letra do celular no maior tamanho.']) +
    par('<span class="ka-selo ka-selo-erro">Vencido</span>', 'O texto diz o estado; a cor reforça.', '<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:#A3221B"></span>', 'Uma bolinha vermelha não diz nada a quem não distingue cores.'))

  /* ---------- Componentes ---------- */
  pg('Componentes', 'botoes', 'Botões', 'Botões fazem coisas: salvam, enviam, abrem. Para levar a outra página no meio de um texto, use um link.',
    ex('Ênfase', 'Escolha pelo peso da ação. Cada tela tem uma ação principal.', `<div class="ka-acoes">\n  <button class="ka-botao">Salvar campanha</button>\n  <button class="ka-botao ka-botao-linha">Visualizar</button>\n  <button class="ka-botao ka-botao-texto">Cancelar</button>\n</div>`) +
    tab(['Tipo', 'Classe', 'Quando usar'], [['Principal', c('ka-botao'), 'A ação que a pessoa veio fazer. Uma por tela'], ['Linha', c('ka-botao-linha'), 'Ação alternativa'], ['Texto', c('ka-botao-texto'), 'Cancelar, ver mais, ações discretas'], ['Ouro', c('ka-botao-ouro'), 'Convite em página de divulgação'], ['Perigo', c('ka-botao-perigo'), 'Confirmar algo que não tem volta']]) +
    ex('Ouro', 'O convite da casa. Funciona melhor sobre a cor de fundo do grupo.', `<div class="ka-cartao ka-cartao-forte">\n  <p class="ka-titulo ka-titulo-2">Organize seu próximo evento</p>\n  <p class="ka-apoio" style="margin:8px 0 18px">Convide, acompanhe e saiba quem vai.</p>\n  <a class="ka-botao ka-botao-ouro" href="#">Quero conhecer</a>\n</div>`) +
    ex('Com ícone', 'O ícone vem antes do texto e reforça a ação.', `<div class="ka-acoes">\n  <button class="ka-botao">${i('mais')}Adicionar livro</button>\n  <button class="ka-botao ka-botao-linha">${i('compartilhar')}Compartilhar</button>\n</div>`) +
    ex('Só ícone', 'Para ações conhecidas e repetidas, como em cada linha de uma lista.', `<button class="ka-botao-icone" aria-label="Editar">${i('editar')}</button>\n<button class="ka-botao-icone" aria-label="Copiar link">${i('copiar')}</button>\n<button class="ka-botao-icone" aria-label="Excluir">${i('lixeira')}</button>`) +
    ex('Estados', 'Durante o envio, troque o texto e desative o botão para evitar toque duplo.', `<div class="ka-acoes">\n  <button class="ka-botao">Enviar</button>\n  <button class="ka-botao ka-girando" disabled>Enviando</button>\n  <button class="ka-botao" disabled>Enviar</button>\n</div>`) +
    ex('Largura total', 'No celular, no fim de um formulário.', `<button class="ka-botao ka-botao-largo">Criar conta</button>`) +
    par('<button class="ka-botao">Publicar</button> <button class="ka-botao ka-botao-texto">Cancelar</button>', 'Deixe claro qual é a ação principal.', '<button class="ka-botao">Publicar</button> <button class="ka-botao">Cancelar</button>', 'Dois botões iguais disputam a atenção.') +
    h('Medidas') + tab(['Parte', 'Valor'], [['Altura mínima', '48 px'], ['Espaço lateral', '22 px'], ['Texto', 'Inter 700, 16 px'], ['Entre botões', '8 px']]))

  pg('Componentes', 'campos', 'Campos de texto', 'Peça só o que vai usar. Cada campo a mais é uma chance de a pessoa desistir.',
    ex('Campo com ajuda', 'O rótulo fica sempre visível, acima do campo.', `<div class="ka-campo">\n  <label class="ka-rotulo" for="cp-tel">WhatsApp</label>\n  <input class="ka-entrada" id="cp-tel" type="tel" placeholder="11 91234-5678" aria-describedby="cp-tel-a">\n  <p class="ka-campo-ajuda" id="cp-tel-a">Com DDD. Usamos só para confirmar a presença.</p>\n</div>`) +
    ex('Com erro', 'Mostre depois que a pessoa sair do campo, e não enquanto ela digita.', `<div class="ka-campo ka-campo-erro">\n  <label class="ka-rotulo" for="cp-err">E-mail</label>\n  <input class="ka-entrada" id="cp-err" type="email" value="maria@gmail" aria-invalid="true" aria-describedby="cp-err-a">\n  <p class="ka-campo-ajuda" id="cp-err-a">Falta o final do e-mail, como em maria@gmail.com</p>\n</div>`) +
    ex('Lista de opções', 'A partir de seis opções. Com menos, use escolha única.', `<div class="ka-campo">\n  <label class="ka-rotulo" for="cp-tipo">Tipo de organização</label>\n  <select class="ka-entrada" id="cp-tipo">\n    <option>Igreja</option>\n    <option>Ministério</option>\n    <option>Empresa</option>\n  </select>\n</div>`) +
    ex('Texto longo', '', `<div class="ka-campo">\n  <label class="ka-rotulo" for="cp-obs">Observações <span class="ka-texto-apoio">(opcional)</span></label>\n  <textarea class="ka-entrada" id="cp-obs"></textarea>\n</div>`) +
    ex('Desativado', 'Explique por que está bloqueado.', `<div class="ka-campo">\n  <label class="ka-rotulo" for="cp-des">Endereço do site</label>\n  <input class="ka-entrada" id="cp-des" value="minhaigreja.kingdomapps.net" disabled>\n  <p class="ka-campo-ajuda">O endereço não muda depois de publicado.</p>\n</div>`) +
    ul([`Use o tipo certo (${c('tel')}, ${c('email')}, ${c('number')}): o celular abre o teclado adequado.`, 'Marque os campos opcionais, e não os obrigatórios.', `Ligue a mensagem ao campo com ${c('aria-describedby')}.`]))

  pg('Componentes', 'escolhas', 'Escolhas', 'Três controles parecidos com funções diferentes. O que decide é quantas respostas valem e quando elas passam a valer.',
    tab(['Controle', 'Quando usar'], [['Várias escolhas', 'Zero ou mais opções'], ['Escolha única', 'Exatamente uma, entre duas e cinco opções visíveis'], ['Chave', 'Liga ou desliga, e vale na hora, sem botão de salvar']]) +
    ex('Várias escolhas', '', `<fieldset class="ka-grupo">\n  <legend class="ka-rotulo">Receber avisos por</legend>\n  <label class="ka-opcao"><input type="checkbox" checked>WhatsApp</label>\n  <label class="ka-opcao"><input type="checkbox">E-mail</label>\n</fieldset>`) +
    ex('Escolha única', 'Já deixe marcada a opção mais comum.', `<fieldset class="ka-grupo">\n  <legend class="ka-rotulo">Frequência da doação</legend>\n  <label class="ka-opcao"><input type="radio" name="es-freq" checked>Todo mês</label>\n  <label class="ka-opcao"><input type="radio" name="es-freq">Uma vez só</label>\n</fieldset>`) +
    ex('Chave', '', `<label class="ka-opcao"><input type="checkbox" role="switch" checked>Mostrar meu nome no grupo</label>\n<label class="ka-opcao"><input type="checkbox" role="switch">Página pública</label>`) +
    p('A linha inteira é tocável, porque o texto está dentro do mesmo rótulo.'))

  pg('Componentes', 'cartoes', 'Cartões', 'Um cartão junta o que pertence a um único assunto. Se tudo vira cartão, nada se destaca.',
    ex('Básico', '', `<div class="ka-cartao">\n  <h4 class="ka-titulo ka-titulo-3">Você educa de acordo com o que adora</h4>\n  <p class="ka-apoio" style="margin:4px 0 14px">Filipe Fontes</p>\n  <span class="ka-etiqueta">educação</span><span class="ka-etiqueta">adoração</span>\n</div>`) +
    ex('Que abre outra página', 'O cartão inteiro é o link. Não coloque outros botões dentro dele.', `<a class="ka-cartao" href="#">\n  <h4 class="ka-titulo ka-titulo-3">Culto de Páscoa</h4>\n  <p class="ka-apoio">128 confirmados de 200 convites</p>\n</a>`) +
    ex('Forte', 'Um por tela, para o número ou o convite mais importante.', `<div class="ka-cartao ka-cartao-forte">\n  <p class="ka-apoio">Arrecadado este mês</p>\n  <p class="ka-titulo ka-titulo-1">R$ 4.820,00</p>\n</div>`) +
    ul(['Título, apoio e ação, nessa ordem.', 'Nunca um cartão dentro de outro.', 'Para muitos itens iguais, a lista se lê mais rápido.']))

  const linha = (av, n, s, fim = '') => `  <li>\n    <a class="ka-item" href="#">\n      ${av}\n      <span class="ka-item-texto"><strong>${n}</strong><span>${s}</span></span>\n      ${fim}\n    </a>\n  </li>`
  pg('Componentes', 'listas', 'Listas', 'Para percorrer muitos itens do mesmo tipo. O nome vem primeiro; o detalhe, embaixo.',
    ex('Com pessoa e estado', '', `<ul class="ka-lista">\n${linha('<span class="ka-avatar" aria-hidden="true">AL</span>', 'Ana Lima', 'Confirmou para 3 pessoas', '<span class="ka-selo ka-selo-sucesso">Vai</span>')}\n${linha('<span class="ka-avatar" aria-hidden="true">JS</span>', 'João Souza', 'Convite enviado ontem', '<span class="ka-selo">Aguardando</span>')}\n</ul>`) +
    ex('Com ícone', '', `<ul class="ka-lista">\n${linha(i('livro'), 'Meus livros', '12 livros')}\n${linha(i('coracao'), 'Trechos favoritos', '48 trechos')}\n</ul>`) +
    tab(['Medida', 'Valor'], [['Altura mínima da linha', '64 px'], ['Espaço interno', '12 px em cima e embaixo, 16 px dos lados'], ['Avatar', '40 px']]) +
    p('Acima de 30 itens, ofereça busca ou filtro.'))

  pg('Componentes', 'etiquetas', 'Etiquetas, filtros e selos', 'Parecidos no tamanho, diferentes na função: a etiqueta classifica, o filtro responde ao toque, o selo mostra um estado.',
    ex('Etiquetas', 'Assuntos e categorias. Não respondem ao toque.', `<span class="ka-etiqueta">família</span><span class="ka-etiqueta">oração</span><span class="ka-etiqueta">ensino</span>`) +
    ex('Filtros', 'Toque para ligar e desligar.', `<button class="ka-filtro" aria-pressed="true">Todos</button><button class="ka-filtro" aria-pressed="false">Lendo</button><button class="ka-filtro" aria-pressed="false">Terminados</button>`) +
    ex('Selos', 'Uma ou duas palavras.', `<span class="ka-selo ka-selo-sucesso">Pago</span>\n<span class="ka-selo ka-selo-alerta">Vence hoje</span>\n<span class="ka-selo ka-selo-erro">Recusado</span>\n<span class="ka-selo">Rascunho</span>\n<span class="ka-selo ka-selo-ouro">Novo</span>`))

  pg('Componentes', 'avisos', 'Avisos e recados', 'O aviso fica na página até ser resolvido. O recado passa e some sozinho.',
    ex('Avisos', 'Ficam perto do que explicam.', `<div class="ka-aviso ka-aviso-info" style="margin-bottom:10px">${i('info')}<span>Os convidados recebem o convite em até 5 minutos.</span></div>\n<div class="ka-aviso ka-aviso-sucesso" style="margin-bottom:10px">${i('certo')}<span>Pagamento confirmado.</span></div>\n<div class="ka-aviso ka-aviso-alerta" style="margin-bottom:10px">${i('alerta')}<span>Este item está sem foto.</span></div>\n<div class="ka-aviso ka-aviso-erro" role="alert">${i('erro')}<span>Não conseguimos cobrar o cartão. Confira os dados ou use Pix.</span></div>`) +
    ex('Recado', 'Confirma algo que deu certo. Some em 5 segundos.', `<button class="ka-botao" data-ka-recado="Campanha salva">Salvar campanha</button>`) + cod("ka.recado('Campanha salva')") +
    ul(['Erro nunca vai em recado: a pessoa pode não ver a tempo.', 'Não use os dois para a mesma coisa.', `Os avisos de erro levam ${c('role="alert"')}, para o leitor de tela anunciar na hora.`]))

  pg('Componentes', 'topo', 'Topo do app', 'Diz em que app a pessoa está e a leva de volta ao início.',
    ex('Padrão', 'O nome do app e, abaixo, a casa.', topo('biblos'), 'sem') +
    ex('Com ação', 'Uma ação à direita, no máximo duas.', topo('biblos', `\n  <button class="ka-botao-icone" aria-label="Abrir menu">${i('menu')}</button>`), 'sem') +
    ul(['O fundo é sempre a cor do grupo.', `O ícone é a versão ${c('escuro')}.`, 'A altura mínima é de 64 px.']))

  pg('Componentes', 'navegacao', 'Navegação', 'Dois jeitos de trocar de lugar: a barra inferior muda de área do app; as abas mudam a visão dentro da mesma página.',
    ex('Barra inferior', 'De três a cinco destinos, no celular.', `<nav class="ka-rodape" aria-label="Principal">\n  <a href="#" aria-current="page">${i('casa')}Início</a>\n  <a href="#">${i('livro')}Livros</a>\n  <a href="#">${i('busca')}Buscar</a>\n  <a href="#">${i('pessoa')}Conta</a>\n</nav>`, 'sem') +
    ex('Abas', 'As setas do teclado também funcionam.', `<div class="ka-abas" role="tablist" aria-label="Convidados" data-ka-abas>\n  <button class="ka-aba" role="tab" id="ab-1" aria-controls="ab-p1" aria-selected="true">Vão</button>\n  <button class="ka-aba" role="tab" id="ab-2" aria-controls="ab-p2" aria-selected="false" tabindex="-1">Aguardando</button>\n  <button class="ka-aba" role="tab" id="ab-3" aria-controls="ab-p3" aria-selected="false" tabindex="-1">Não vão</button>\n</div>\n<div id="ab-p1" role="tabpanel" aria-labelledby="ab-1"><p>128 pessoas confirmaram.</p></div>\n<div id="ab-p2" role="tabpanel" aria-labelledby="ab-2" hidden><p>52 pessoas ainda não responderam.</p></div>\n<div id="ab-p3" role="tabpanel" aria-labelledby="ab-3" hidden><p>20 pessoas não poderão ir.</p></div>`) +
    ul(['Rótulos de uma palavra, sempre visíveis.', 'A barra inferior não guarda ações como "Adicionar": use um botão na página.']))

  pg('Componentes', 'janelas', 'Janelas', 'A janela interrompe. Só vale quando a pessoa precisa decidir algo antes de continuar.',
    ex('Confirmação', 'O título pergunta e o botão repete o verbo.', `<button class="ka-botao ka-botao-linha" data-ka-abre="jn-excluir">Excluir campanha</button>\n\n<div class="ka-janela" id="jn-excluir" role="dialog" aria-modal="true" aria-labelledby="jn-titulo" hidden>\n  <div class="ka-janela-caixa">\n    <h4 class="ka-titulo ka-titulo-2" id="jn-titulo">Excluir "Missões 2027"?</h4>\n    <p class="ka-apoio" style="margin:10px 0 22px">Os 34 registros de doação também serão apagados. Isso não tem volta.</p>\n    <div class="ka-acoes">\n      <button class="ka-botao ka-botao-linha" data-ka-fecha>Manter campanha</button>\n      <button class="ka-botao ka-botao-perigo" data-ka-fecha>Excluir campanha</button>\n    </div>\n  </div>\n</div>`) +
    p(`Precisa do ${c('ka.js')}. ${c('data-ka-abre')} recebe o id da janela; ${c('data-ka-fecha')} fecha. Esc e o toque fora também fecham.`) +
    ul(['Nada de janela para dizer que deu certo: use um recado.', 'Nunca abra uma janela por cima de outra.', 'O botão que mantém tudo como está vem primeiro.']))

  pg('Componentes', 'tabelas', 'Tabelas', 'Para comparar valores entre linhas. No celular, a tabela rola para o lado sem levar a página junto.',
    ex('Padrão', 'Texto à esquerda, números à direita.', `<div class="ka-tabela-rolagem" tabindex="0" role="region" aria-label="Doações recentes">\n  <table class="ka-tabela">\n    <thead><tr><th scope="col">Data</th><th scope="col">Campanha</th><th scope="col">Estado</th><th scope="col" class="ka-numero">Valor</th></tr></thead>\n    <tbody>\n      <tr><td>20/12/2026</td><td>Missões 2027</td><td><span class="ka-selo ka-selo-sucesso">Pago</span></td><td class="ka-numero">R$ 150,00</td></tr>\n      <tr><td>18/12/2026</td><td>Reforma do salão</td><td><span class="ka-selo ka-selo-alerta">Pendente</span></td><td class="ka-numero">R$ 80,00</td></tr>\n    </tbody>\n  </table>\n</div>`) +
    p('Se a pessoa só vai abrir um item, e não comparar, prefira uma lista.'))

  pg('Componentes', 'carregamento', 'Carregamento', 'Mostre que o app está trabalhando e, quando der, quanto falta.',
    tab(['Espera', 'O que mostrar'], [['Menos de 1 segundo', 'Nada'], ['1 a 10 segundos', 'Esqueleto da página ou botão girando'], ['Mais de 10 segundos', 'Barra de progresso e o que está acontecendo']]) +
    ex('Progresso', '', `<p class="ka-rotulo" id="pr-r">Transcrevendo a pregação: 60%</p>\n<div class="ka-progresso" role="progressbar" aria-labelledby="pr-r" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"><span style="width:60%"></span></div>`) +
    ex('Esqueleto', 'Imita o formato do que vai chegar.', `<div class="ka-cartao" role="status" aria-label="Carregando livros">\n  <div class="ka-osso" style="width:70%"></div>\n  <div class="ka-osso" style="width:40%"></div>\n  <div class="ka-osso" style="width:55%;margin-bottom:0"></div>\n</div>`) +
    ex('No botão', '', `<button class="ka-botao ka-girando" disabled>Salvando</button>`))

  /* ---------- Padrões ---------- */
  const fone = s => `<div class="fone">${s}</div>`
  pg('Telas prontas', 'formulario', 'Formulário', 'Uma coluna, um assunto por bloco e o botão no fim, onde a pessoa termina de ler.',
    ex('Criar campanha', '', fone(`${topo('semear')}\n<form style="padding:20px" onsubmit="return false">\n  <h4 class="ka-titulo ka-titulo-2" style="margin-bottom:18px">Nova campanha</h4>\n  <div class="ka-campo">\n    <label class="ka-rotulo" for="fm-n">Nome da campanha</label>\n    <input class="ka-entrada" id="fm-n" value="Missões 2027">\n  </div>\n  <div class="ka-campo">\n    <label class="ka-rotulo" for="fm-m">Meta por mês</label>\n    <input class="ka-entrada" id="fm-m" inputmode="decimal" placeholder="R$ 0,00" aria-describedby="fm-ma">\n    <p class="ka-campo-ajuda" id="fm-ma">Aparece na página da campanha.</p>\n  </div>\n  <label class="ka-opcao" style="margin-bottom:12px"><input type="checkbox" checked>Aceitar doação única</label>\n  <button class="ka-botao ka-botao-largo" data-ka-recado="Campanha criada">Criar campanha</button>\n</form>`), 'centro') +
    ul(['Se passar de oito campos, divida em etapas.', 'Ao falhar, mantenha o que foi digitado e leve a pessoa ao primeiro erro.']))

  pg('Telas prontas', 'lista-busca', 'Lista com busca', 'A tela mais comum dos apps: encontrar, filtrar e abrir.',
    ex('Meus livros', '', fone(`${topo('biblos')}\n<div style="padding:20px">\n  <h4 class="ka-titulo ka-titulo-2" style="margin-bottom:14px">Meus livros</h4>\n  <label class="ka-rotulo" for="lb-b">Buscar por título ou autor</label>\n  <input class="ka-entrada" id="lb-b" type="search" style="margin-bottom:14px">\n  <button class="ka-filtro" aria-pressed="true">Todos</button><button class="ka-filtro" aria-pressed="false">Emprestados</button>\n  <ul class="ka-lista" style="margin-top:6px">\n${linha(i('livro'), 'Você educa de acordo com o que adora', 'Filipe Fontes')}\n${linha(i('livro'), 'As sete leis do ensino', 'John Milton Gregory', '<span class="ka-selo">Emprestado</span>')}\n  </ul>\n</div>\n<nav class="ka-rodape" aria-label="Áreas do app">\n  <a href="#" aria-current="page">${i('livro')}Livros</a>\n  <a href="#">${i('busca')}Trechos</a>\n  <a href="#">${i('pessoa')}Conta</a>\n</nav>`), 'centro'))

  pg('Telas prontas', 'vazio', 'Tela vazia', 'A primeira tela que muita gente vê. Explique para que serve e ofereça o primeiro passo.',
    ex('Primeiro uso', '', `<div class="ka-vazio">\n  <img data-icone="claro" src="${app('claro', 'biblos')}" alt="">\n  <h4 class="ka-titulo ka-titulo-2">Seu primeiro livro começa aqui</h4>\n  <p class="ka-apoio">Adicione um livro e guarde os trechos que você grifou.</p>\n  <button class="ka-botao">${i('mais')}Adicionar livro</button>\n</div>`) +
    ex('Busca sem resultado', 'Repita o que foi buscado e mostre a saída.', `<div class="ka-vazio">\n  <h4 class="ka-titulo ka-titulo-3">Nenhum trecho com "gratidão"</h4>\n  <p class="ka-apoio">Confira a escrita ou busque por outra palavra.</p>\n  <button class="ka-botao ka-botao-linha">Limpar busca</button>\n</div>`))

  pg('Telas prontas', 'entrar', 'Entrar', 'A porta do app. Quanto menos coisa, melhor.',
    ex('Código por e-mail', 'Dispensa senha e funciona em celular antigo.', fone(`<div style="padding:36px 22px;text-align:center">\n  <img data-icone="fundo" src="${app('fundo', 'sentinelas')}" alt="" style="width:84px;margin:0 auto 18px;display:block">\n  <h4 class="ka-titulo ka-titulo-1" data-nome>Sentinelas</h4>\n  <p class="ka-apoio" style="margin:6px 0 26px">Um app Kingdom Apps</p>\n  <form style="text-align:left" onsubmit="return false">\n    <div class="ka-campo">\n      <label class="ka-rotulo" for="en-e">Seu e-mail</label>\n      <input class="ka-entrada" id="en-e" type="email" autocomplete="email" aria-describedby="en-a">\n      <p class="ka-campo-ajuda" id="en-a">Enviaremos um código de 6 números.</p>\n    </div>\n    <button class="ka-botao ka-botao-largo">Receber código</button>\n  </form>\n</div>`), 'centro'))

  pg('Telas prontas', 'divulgacao', 'Página de divulgação', 'Para apresentar um app a quem ainda não conhece. É aqui que o botão ouro aparece.',
    ex('Abertura', 'Diga o que o app resolve, com um só convite.', `<div style="background:var(--ka-g-fundo);color:#fff;padding:36px 24px">\n  <img data-icone="escuro" src="${app('escuro', 'rsvp')}" alt="" style="width:72px;display:block;margin-bottom:20px">\n  <p class="ka-titulo ka-display" style="color:#fff">Saiba quem vem antes de comprar o bolo</p>\n  <p style="margin:14px 0 24px;font-size:18px">Envie os convites e acompanhe as confirmações em um só lugar.</p>\n  <a class="ka-botao ka-botao-ouro" href="#">Quero conhecer</a>\n</div>`, 'sem'))

  /* ---------- Usar ---------- */
  pg('Usar nos apps', 'instalar', 'Instalar', 'O pacote é só CSS, SVG e um JavaScript pequeno e opcional. Funciona com React, Laravel, PHP puro ou HTML.',
    h('Com npm') + cod('npm install github:DONO/kingdomapps-design#semver:^0.2.0') + cod("import '@kingdomapps/design/ka.css'\nimport '@kingdomapps/design/ka.js' // só para janelas, abas e recados") +
    h('Sem npm') + p(`Copie a pasta ${c('dist/')} para o projeto e inclua os arquivos.`) + cod('<link rel="stylesheet" href="/ka/ka.css">\n<script src="/ka/ka.js" defer></script>') +
    h('Escolher o app') + p('Uma linha define a cor do grupo em toda a página.') + cod('<body class="ka" data-ka-app="semear">') +
    tab(['App', 'Grupo', 'Atributo'], A.map(([k, a]) => [a.nome, t.grupos[a.grupo].nome, c(`data-ka-app="${k}"`)])) +
    h('O que vem no pacote') + tab(['Arquivo', 'Conteúdo'], [[c('ka.css'), 'Tudo: cores, letras e componentes'], [c('tokens.css'), 'Só cores, letras e medidas, sem componentes'], [c('ka.js'), 'Janelas, abas e recados'], [c('interface.svg'), 'Ícones de interface'], [c('icones/'), 'Ícones dos apps, em três versões'], [c('logo/'), 'Logos do Kingdom Apps']]))

  pg('Usar nos apps', 'versoes', 'Atualizar', 'Os apps recebem as mudanças por versão. Assim um erro aqui não derruba todos de uma vez.',
    tab(['Mudança', 'Versão', 'Como chega aos apps'], [['Ajuste de cor, espaço ou ícone', c('0.2.x'), 'Sozinha, depois dos testes de cada app'], ['Componente novo ou mudança que pode quebrar tela', c('0.x.0'), 'Você aprova app por app']]) +
    p('A atualização automática é ligada em cada app quando ele entra no sistema.') +
    h('Para mudar algo') + `<ol><li>Edite os arquivos em ${c('src/')}. Nunca mexa em ${c('dist/')}, que é gerada.</li><li>Rode ${c('npm run build')} e ${c('npm test')}.</li><li>Confira esta documentação nos quatro grupos.</li><li>Suba a versão e crie a tag.</li></ol>` +
    h('O que entra aqui') + ul(['Se só um app usa, fica no app.', 'Se dois apps precisam, vem para cá.', 'Um app novo entra com nome, grupo e ícone.']))
  return P
}

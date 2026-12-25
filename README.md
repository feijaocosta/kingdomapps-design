# Kingdom Apps: design system

Fonte única de cores, letras, ícones e componentes dos apps Kingdom Apps.

**Seguem este sistema:** Semear, RSVP, Selecta, Escriba, Atalaia, Sentinelas, Biblos, Ahavah, Bereia+, Vitrine, Kerux Ads, Cantina Digital, Cardápio, Quadro Fade e QR Code Maker.

**Têm identidade própria:** Letris, Bíblia lida por elas e Kingdom Kids. O Mastery é um projeto externo.

## Documentação

**https://id.kingdomapps.net**

Também dá para abrir `docs/index.html` direto: é um arquivo só, que funciona sem internet e traz fundamentos, componentes, telas prontas e código.

## Usar em um app

Funciona com React, Laravel, PHP puro ou HTML, porque é só CSS e SVG.

```sh
npm install github:feijaocosta/kingdomapps-design#semver:^0.3.0
```

```js
import '@kingdomapps/design/ka.css'
import '@kingdomapps/design/ka.js' // só para janelas, abas e recados
```

```html
<body class="ka" data-ka-app="biblos" data-ka-tema="auto">
  <a class="ka-botao">Adicionar grifo</a>
</body>
```

`data-ka-app` escolhe a cor do grupo sozinho. `data-ka-tema` aceita `auto`, `claro` ou `escuro`. Sem npm, copie a pasta `dist/` para o app.

Para usar só as cores e letras, sem os componentes, importe `tokens.css`.

## Regras

- Nos apps, use os papéis (`--ka-pagina`, `--ka-cartao`, `--ka-texto`, `--ka-acao`…) e nunca o código da cor. É isso que faz o modo escuro funcionar.
- O que for só de um app fica no app. Se dois apps precisarem, vem para cá.
- Botão ouro (`ka-botao-ouro`): um por tela, para a ação principal de divulgação.
- Ícones: `fundo` para ícone de app, `escuro` sobre a cor do grupo, `claro` sobre branco.

## Alterar

1. Edite `src/tokens.json`, `src/componentes.css`, `src/icones.mjs` ou `src/interface.mjs`. Nunca edite `dist/`.
2. Rode `npm run build` (gera `dist/` e a documentação) e `npm test`.
3. Suba a versão no `package.json` e crie a tag (`v0.3.1`).

| Mudança | Versão | Como chega aos apps |
|---|---|---|
| Ajuste de cor, espaço ou ícone | 0.3.x | Automática, depois de ligada em cada app |
| Componente novo ou mudança que pode quebrar tela | 0.x.0 | Revisar app por app |

Os testes conferem o contraste das cores, se cada app tem ícone e se o CSS evita recursos que não abrem em iPhone antigo.

## Licenças

Manrope e Inter seguem a SIL Open Font License 1.1 (veja `assets/fonts/LICENSE.md`). O nome, os logos e os ícones são do Kingdom Apps e não podem ser usados em outros produtos.

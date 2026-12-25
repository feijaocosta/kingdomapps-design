# Kingdom Apps: design system

Fonte única de cores, letras, ícones e componentes dos apps Kingdom Apps.

**Seguem este sistema:** Semear, RSVP, Selecta, Escriba, Atalaia, Sentinelas, Biblos, Ahavah, Bereia+, Vitrine, Kerux Ads, Cantina Digital, Cardápio, Quadro Fade e QR Code Maker.

**Têm identidade própria:** Letris, Bíblia lida por elas e Kingdom Kids. O Mastery é um projeto externo.

## Usar em um app

Funciona com React, Laravel, PHP puro ou HTML, porque é só CSS e SVG.

```sh
npm install github:DONO/kingdomapps-design#semver:^0.1.0
```

```js
import '@kingdomapps/design/ka.css'
```

```html
<body class="ka" data-ka-app="biblos">
  <a class="ka-botao">Adicionar grifo</a>
</body>
```

`data-ka-app` escolhe a cor do grupo sozinho. Sem npm, copie a pasta `dist/` para o app.

Para usar só as cores e letras, sem os componentes, importe `tokens.css`.

## Regras

- Nos apps, use as variáveis `--ka-g-*` (cor do grupo) e nunca o código da cor.
- O que for só de um app fica no app. Se dois apps precisarem, vem para cá.
- Botão ouro (`ka-botao-ouro`): um por tela, para a ação principal de divulgação.
- Ícones: `fundo` para ícone de app, `escuro` sobre a cor do grupo, `claro` sobre branco.

## Alterar

1. Edite `src/tokens.json`, `src/componentes.css` ou `src/icones.mjs`. Nunca edite `dist/`.
2. Rode `npm run build`, `npm test` e `node docs/guia.mjs`.
3. Suba a versão no `package.json` e crie a tag (`v0.1.1`).

| Mudança | Versão | Como chega aos apps |
|---|---|---|
| Ajuste de cor, espaço ou ícone | 0.1.x | Atualização automática |
| Componente novo ou mudança que pode quebrar tela | 0.x.0 | Revisar app por app |

Os testes conferem o contraste das cores, se cada app tem ícone e se o CSS evita recursos que não abrem em iPhone antigo.

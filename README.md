# CS2 Config Manager

App desktop local para configurar o Counter-Strike 2 (CS2) por interface grafica, gerando `autoexec.cfg` e editando os arquivos reais do usuario (userdata).

## Principais recursos
- Edicao de binds, HUD, video, mouse, crosshair, viewmodel, audio e opcoes de jogo.
- Importa configuracoes reais de `userdata\<steamid>\730\local\cfg`.
- Gera e salva `autoexec.cfg` na pasta do jogo.
- Salva video/binds diretamente nos arquivos do usuario.
- Perfis locais com export/import em JSON.
- Totalmente offline, sem backend.

## Estrutura
- `src/` UI e logica.
- `src/lib/` parsers, leitura/escrita de arquivos e gerador do autoexec.
- `src/sections/` telas do app.
- `public/cvars.base.json` base de cvars por categoria.
- `docs/wiki/` wiki local (guia e comandos).
- `src-tauri/` bootstrap do Tauri.

## Requisitos
- Node.js 18+
- Rust (via rustup)
- WebView2 (Windows)

## Rodar em dev
```bash
npm install
npm run tauri:dev
```

## Build Windows
```bash
npm run tauri:build
```
Saida do instalador em `src-tauri/target/release/bundle`.

## Como usar (fluxo rapido)
1. Em **Config**, selecione as pastas corretas:
   - **cfg do jogo**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
   - **userdata**: `...\userdata\<steamid>\730\local\cfg`
2. Clique em **Importar do usuario** para carregar os arquivos reais.
3. Ajuste as abas (Crosshair, Video, Mouse etc).
4. Clique em **Salvar Video/Binds** para gravar nos arquivos do usuario.
5. Clique em **Gerar autoexec** para criar/atualizar `autoexec.cfg`.

## Wiki local
A documentacao detalhada esta em `docs/wiki`:
- `docs/wiki/README.md` (indice)
- `docs/wiki/app-guide.md`
- `docs/wiki/commands.md`

## Observacoes
- O app valida caminhos para evitar salvar no lugar errado.
- O autoexec nao mexe nos arquivos de userdata e vice-versa.
- A base de cvars pode ser expandida em `public/cvars.base.json`.

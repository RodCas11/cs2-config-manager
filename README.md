# CS2 Config Manager

<div align="center">
  <img src="imgs/app.png" alt="CS2 Config Manager" width="860" />

  <h3>Config manager desktop 100% local para CS2</h3>
  <p>
    Gere <code>autoexec.cfg</code>, edite configs reais do usuario e mantenha presets organizados.
  </p>

  <p>
    <a href="README.md">Português</a> · <a href="README.en.md">English</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Tauri-2.x-24C8DB?logo=tauri&logoColor=white" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
    <img src="https://img.shields.io/badge/Windows-10%2B-0078D6?logo=windows&logoColor=white" />
  </p>

  <p>
    <a href="#quickstart">Quickstart</a> ·
    <a href="#features">Features</a> ·
    <a href="#estrutura">Estrutura</a> ·
    <a href="#build">Build</a> ·
    <a href="#contribuidores">Contribuidores</a> ·
    <a href="#wiki">Wiki</a>
  </p>
</div>

---

## Visao
**CS2 Config Manager** e um app local para configurar CS2 de forma visual e simples, com foco em:
- **Arquivo real do usuario** (userdata) como fonte de verdade.
- **Autoexec separado** da pasta do jogo.
- **Fluxo claro**: abrir → ajustar → salvar → jogar.

## Features
- Binds, HUD, Video (arquivo real), Mouse, Crosshair, Viewmodel, Audio e Jogo.
- Importacao de configs reais (`cs2_user_convars_*.vcfg`, `cs2_user_keys_*.vcfg`, `cs2_video*`).
- Geracao de `autoexec.cfg` com preview e blocos organizados.
- Perfis locais + export/import em JSON.
- Presets rapidos para video e gameplay.
- 100% offline, sem backend, sem telemetria.

## Quickstart
1. Em **Config**, selecione as pastas corretas:
   - **cfg do jogo**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
   - **userdata**: `...\userdata\<steamid>\730\local\cfg`
2. Clique em **Importar do usuario** para carregar os arquivos reais.
3. Ajuste as abas (Crosshair, Video, Mouse etc).
4. Clique em **Salvar Video/Binds** para gravar em `userdata`.
5. Clique em **Gerar autoexec** para criar/atualizar `autoexec.cfg`.

## Estrutura
- `src/` UI e logica.
- `src/lib/` parsers, leitura/escrita de arquivos e gerador do autoexec.
- `src/sections/` telas do app.
- `public/cvars.base.json` base de cvars por categoria.
- `docs/wiki/` wiki local (guia e comandos).
- `src-tauri/` bootstrap do Tauri.

## Arquivos que o app usa
**Pasta do jogo (cfg)**
- `autoexec.cfg`
- `config.cfg`

**Pasta do usuario (userdata)**
- `cs2_user_convars_*.vcfg`
- `cs2_user_keys_*.vcfg`
- `cs2_video` ou `cs2_video.txt`
- `cs2_machine_convars.vcfg`

## Requisitos
- Node.js 18+
- Rust (via rustup)
- WebView2 (Windows)

## Rodar em dev
```bash
npm install
npm run tauri:dev
```

## Build
```bash
npm run tauri:build
```
Saida do instalador em `src-tauri/target/release/bundle`.

## Contribuidores
- **Versao do release**: altere em `src-tauri/tauri.conf.json` no campo `version`.
- O workflow de release usa essa versao para criar a tag `vX.Y.Z`.

## Wiki
- GitHub Wiki: `https://github.com/RodCas11/cs2-config-manager/wiki`
- Conteudo local espelhado em `docs/wiki/`

## FAQ rapido
**Por que existem duas pastas?**
- `cfg` do jogo: onde fica `autoexec.cfg`.
- `userdata`: onde o CS2 salva as configs reais do usuario.

**Autoexec mexe nas configs reais?**
- Nao. O autoexec e salvo apenas na pasta do jogo.

**Salvei video e nao mudou no jogo**
- Verifique se a pasta `userdata` esta correta e se voce clicou em **Salvar Video/Binds**.

## Licenca
MIT

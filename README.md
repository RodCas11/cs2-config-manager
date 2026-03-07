# CS2 Config Manager

<div align="center">
  <img src="imgs/app.png" alt="CS2 Config Manager" width="840" />

  **Config manager desktop 100% local para CS2**

  Gere `autoexec.cfg`, edite arquivos reais do usuario e mantenha seus presets organizados.

  `Tauri 2` • `React` • `TypeScript` • `Windows`
</div>

---

## Por que este app
- **Controle real**: edita os arquivos reais do CS2 em `userdata\<steamid>\730\local\cfg`.
- **Fluxo simples**: abrir → ajustar → salvar → jogar.
- **Sem gambiarra**: separa `autoexec.cfg` (pasta do jogo) e configs reais do usuario (userdata).
- **Totalmente offline**: sem login, sem telemetria, sem backend.

## Features
- Binds, HUD, Video (arquivo real), Mouse, Crosshair, Viewmodel, Audio e Jogo.
- Importacao de configs reais (`cs2_user_convars_*.vcfg`, `cs2_user_keys_*.vcfg`, `cs2_video*`).
- Geracao de `autoexec.cfg` com preview e blocos organizados.
- Perfis locais + export/import em JSON.
- Presets rapidos para ajuste de video e gameplay.

## Screenshot
![CS2 Config Manager](imgs/app.png)

## Quickstart
1. Em **Config**, selecione as pastas corretas:
   - **cfg do jogo**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
   - **userdata**: `...\userdata\<steamid>\730\local\cfg`
2. Clique em **Importar do usuario** para carregar os arquivos reais.
3. Ajuste as abas (Crosshair, Video, Mouse etc).
4. Clique em **Salvar Video/Binds** para gravar em `userdata`.
5. Clique em **Gerar autoexec** para criar/atualizar `autoexec.cfg`.

## Estrutura do projeto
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

## Build Windows
```bash
npm run tauri:build
```
Saida do instalador em `src-tauri/target/release/bundle`.

## Wiki
- **GitHub Wiki**: `https://github.com/RodCas11/cs2-config-manager/wiki`
- Conteudo local espelhado em `docs/wiki/`

## FAQ rapido
**Por que existem duas pastas?**
- `cfg` do jogo: onde fica `autoexec.cfg`.
- `userdata`: onde o CS2 salva as configs reais do usuario.

**Autoexec mexe nas configs reais?**
- Nao. O autoexec e salvo apenas na pasta do jogo.

**Salvei video e nao mudou no jogo**
- Verifique se a pasta `userdata` esta correta e se voce clicou em **Salvar Video/Binds**.

## Roadmap curto
- Mais presets oficiais.
- Mais validacoes por categoria.
- Melhor preview visual de crosshair e viewmodel.

## Licenca
MIT

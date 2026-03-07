# Guia do app

## Pastas corretas
- **cfg do jogo**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
- **userdata**: `...\userdata\<steamid>\730\local\cfg`

Essas duas pastas sao diferentes. O autoexec vai para a pasta do jogo. As configs reais do usuario ficam em userdata.

## Fluxo recomendado
1. Em **Config**, selecione as duas pastas.
2. Clique em **Importar do usuario** para carregar binds, convars e video.
3. Ajuste as abas (Video, Crosshair, Mouse, HUD, etc).
4. Clique em **Salvar Video/Binds** para gravar em userdata.
5. Clique em **Gerar autoexec** para gravar `autoexec.cfg` na pasta do jogo.

## Audio boost
- **Segurar**: aumenta o volume enquanto a tecla estiver pressionada.
- **Alternar**: alterna entre volume normal e volume boost a cada press.

Se voce usar `mwheelup`/`mwheeldown`, use **Alternar** (o wheel nao tem evento de soltar).

## Solucao de problemas
- **Nao salva video**: confira se a pasta userdata esta correta.
- **Autoexec no lugar errado**: confira se a pasta cfg do jogo esta correta.
- **Extra muito grande**: atualize a base de cvars em `public/cvars.base.json`.

# CS2 Config Manager

<div align="center">
  <img src="imgs/app.png" alt="CS2 Config Manager" width="860" />

  <h3>100% local desktop config manager for CS2</h3>
  <p>
    Generate <code>autoexec.cfg</code>, edit real user configs and keep presets organized.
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
    <a href="#structure">Structure</a> ·
    <a href="#build">Build</a> ·
    <a href="#contributors">Contributors</a> ·
    <a href="#wiki">Wiki</a>
  </p>
</div>

---

## Overview
**CS2 Config Manager** is a local app to configure CS2 with a clean UI, focused on:
- **Real user files** (userdata) as source of truth.
- **Autoexec separated** from game folder.
- **Clear flow**: open → adjust → save → play.

## Features
- Binds, HUD, Video (real file), Mouse, Crosshair, Viewmodel, Audio and Game.
- Import real configs (`cs2_user_convars_*.vcfg`, `cs2_user_keys_*.vcfg`, `cs2_video*`).
- Generate `autoexec.cfg` with preview and organized blocks.
- Local profiles + JSON export/import.
- Quick presets for video and gameplay.
- 100% offline, no backend, no telemetry.

## Quickstart
1. In **Config**, select the correct folders:
   - **game cfg**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
   - **userdata**: `...\userdata\<steamid>\730\local\cfg`
2. Click **Import user** to load real files.
3. Adjust tabs (Crosshair, Video, Mouse, etc).
4. Click **Save Video/Binds** to write to `userdata`.
5. Click **Generate autoexec** to create/update `autoexec.cfg`.

## Structure
- `src/` UI and logic.
- `src/lib/` parsers, file I/O and autoexec generator.
- `src/sections/` app screens.
- `public/cvars.base.json` cvar base by category.
- `docs/wiki/` local wiki (guide and commands).
- `src-tauri/` Tauri bootstrap.

## Files used by the app
**Game folder (cfg)**
- `autoexec.cfg`
- `config.cfg`

**User folder (userdata)**
- `cs2_user_convars_*.vcfg`
- `cs2_user_keys_*.vcfg`
- `cs2_video` or `cs2_video.txt`
- `cs2_machine_convars.vcfg`

## Requirements
- Node.js 18+
- Rust (via rustup)
- WebView2 (Windows)

## Dev
```bash
npm install
npm run tauri:dev
```

## Build
```bash
npm run tauri:build
```
Installer output: `src-tauri/target/release/bundle`.

## Contributors
- **Release version**: update `src-tauri/tauri.conf.json` at the `version` field.
- The release workflow uses this value to create tag `vX.Y.Z`.

## Wiki
- GitHub Wiki: `https://github.com/RodCas11/cs2-config-manager/wiki`
- Local mirror in `docs/wiki/`

## Quick FAQ
**Why two folders?**
- `cfg` (game folder): `autoexec.cfg` lives here.
- `userdata`: where CS2 stores the real user configs.

**Does autoexec change user files?**
- No. Autoexec is saved only in game cfg.

**Video saved but not applied**
- Check if `userdata` folder is correct and you clicked **Save Video/Binds**.

## License
MIT

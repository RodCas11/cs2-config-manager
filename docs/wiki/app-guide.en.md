# App Guide (EN)

## Correct folders
- **game cfg**: `...\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg`
- **userdata**: `...\userdata\<steamid>\730\local\cfg`

These two folders are different. Autoexec goes to the game folder. Real user configs live in userdata.

## Recommended flow
1. In **Config**, select both folders.
2. Click **Import user** to load real files.
3. Adjust tabs (Video, Crosshair, Mouse, etc).
4. Click **Save Video/Binds** to write to userdata.
5. Click **Generate autoexec** to write `autoexec.cfg` in the game cfg folder.

## Audio boost
- **Hold**: raises volume while the key is pressed.
- **Toggle**: switches between normal and boost each press.

If you use `mwheelup`/`mwheeldown`, use **Toggle** (wheel has no release event).

## Troubleshooting
- **Video not saved**: check if userdata path is correct.
- **Autoexec in wrong place**: check if game cfg path is correct.
- **Extra too big**: update cvar base in `public/cvars.base.json`.

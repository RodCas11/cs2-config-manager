import { exists, readTextFile, readDir, stat } from "@tauri-apps/plugin-fs";

const DRIVES = ["C:", "D:", "E:"];

export async function guessCs2CfgPath(): Promise<string | null> {
  const baseCandidates = [
    "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg",
    "C:\\Program Files\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg",
    "C:\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg"
  ];

  for (const path of baseCandidates) {
    if (await exists(path)) return path;
  }

  for (const drive of DRIVES) {
    const root = `${drive}\\Steam`;
    const cfg = `${root}\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg`;
    if (await exists(cfg)) return cfg;
    const vdf = `${root}\\steamapps\\libraryfolders.vdf`;
    if (!(await exists(vdf))) continue;
    try {
      const content = await readTextFile(vdf);
      const paths = Array.from(content.matchAll(/"path"\s+"([^"]+)"/g)).map(
        (match) => match[1].replace(/\\\\/g, "\\")
      );
      for (const lib of paths) {
        const cfgPath = `${lib}\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg`;
        if (await exists(cfgPath)) return cfgPath;
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function guessCs2UserCfgPath(): Promise<string | null> {
  const roots = [
    "C:\\Program Files (x86)\\Steam\\userdata",
    "C:\\Program Files\\Steam\\userdata",
    "C:\\Steam\\userdata",
    "D:\\Steam\\userdata",
    "E:\\Steam\\userdata"
  ];

  const candidates: { path: string; mtime: number }[] = [];

  for (const root of roots) {
    if (!(await exists(root))) continue;
    const users = await readDir(root, { recursive: false });
    for (const user of users) {
      if (!user.path) continue;
      const cfgPath = `${user.path}\\730\\local\\cfg`;
      if (await exists(cfgPath)) {
        try {
          const info = await stat(cfgPath);
          candidates.push({ path: cfgPath, mtime: info.mtime?.getTime() ?? 0 });
        } catch {
          candidates.push({ path: cfgPath, mtime: 0 });
        }
      }
    }
  }

  if (!candidates.length) return null;
  candidates.sort((a, b) => b.mtime - a.mtime);
  return candidates[0].path;
}

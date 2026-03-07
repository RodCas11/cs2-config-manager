import { exists, readDir, readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { Bind } from "./profile";
import { KeyValuesFile, parseKeyValuesFile, serializeKeyValuesFile } from "./keyvalues";
import { VideoCfg, parseVideoCfg, serializeVideoCfg } from "./videoCfg";

export type UserCfgData = {
  keys?: KeyValuesFile;
  convars?: KeyValuesFile;
  video?: VideoCfg;
  keysFileName?: string;
  convarsFileName?: string;
  videoFileName?: string;
};

export type UserCfgWriteResult = {
  keysPath?: string;
  convarsPath?: string;
  videoPath?: string;
};

const KEY_FILES = [
  "cs2_user_keys_0_slot0.vcfg",
  "cs2_user_keys_0_slot1.vcfg",
  "cs2_user_keys_0_slot0.vcfg_lastloaded"
];

const CONVAR_FILES = [
  "cs2_user_convars_0_slot0.vcfg",
  "cs2_user_convars_0_slot1.vcfg",
  "cs2_user_convars_0_slot0.vcfg_lastloaded",
  "cs2_machine_convars.vcfg"
];

const VIDEO_FILES = ["cs2_video", "video.cfg", "cs2_video.txt"];

export async function readUserCfg(dir: string): Promise<UserCfgData> {
  const data: UserCfgData = {};

  const keysFileName = await pickFile(dir, KEY_FILES);
  if (keysFileName) {
    const text = await readTextFile(`${dir}\\${keysFileName}`);
    data.keys = parseKeyValuesFile(text, "cs2_user_keys");
    data.keysFileName = keysFileName;
  }

  const convarsFileName = await pickFile(dir, CONVAR_FILES);
  if (convarsFileName) {
    const text = await readTextFile(`${dir}\\${convarsFileName}`);
    data.convars = parseKeyValuesFile(text, "cs2_user_convars");
    data.convarsFileName = convarsFileName;
  }

  const videoFileName = await findExistingFileName(dir, VIDEO_FILES);
  if (videoFileName) {
    const text = await readTextFile(`${dir}\\${videoFileName}`);
    data.video = parseVideoCfg(text);
    data.videoFileName = videoFileName;
  }

  return data;
}

export function extractBinds(file?: KeyValuesFile): Bind[] {
  if (!file) return [];
  const ignores = new Set(["version", "name", "binding", "settings"]);
  return Object.entries(file.values)
    .filter(([key, value]) => !ignores.has(key) && value && !key.includes("."))
    .map(([key, value]) => ({ key, command: value }));
}

export function extractConvars(file?: KeyValuesFile): Record<string, string> {
  if (!file) return {};
  const values: Record<string, string> = {};
  for (const [key, value] of Object.entries(file.values)) {
    if (!key || key.includes(" ")) continue;
    values[key] = value;
  }
  return values;
}

export async function writeUserCfg(
  dir: string,
  binds: Bind[],
  convars: Record<string, string>,
  videoCfg: VideoCfg | null,
  meta: UserCfgData
) : Promise<UserCfgWriteResult> {
  const result: UserCfgWriteResult = {};
  const keysName = meta.keysFileName ?? "cs2_user_keys_0_slot0.vcfg";
  const convarsName = meta.convarsFileName ?? "cs2_user_convars_0_slot0.vcfg";
  const videoName = await resolveVideoFileName(dir, meta);

  if (binds.length) {
    const path = `${dir}\\${keysName}`;
    const keysFile: KeyValuesFile = {
      root: meta.keys?.root ?? "cs2_user_keys",
      values: binds.reduce<Record<string, string>>((acc, bind) => {
        if (bind.key && bind.command) acc[bind.key] = bind.command;
        return acc;
      }, {})
    };
    await writeTextFile(path, serializeKeyValuesFile(keysFile));
    result.keysPath = path;
  }

  if (Object.keys(convars).length) {
    const path = `${dir}\\${convarsName}`;
    const convarFile: KeyValuesFile = {
      root: meta.convars?.root ?? "cs2_user_convars",
      values: convars
    };
    await writeTextFile(path, serializeKeyValuesFile(convarFile));
    result.convarsPath = path;
  }

  if (videoCfg) {
    const path = `${dir}\\${videoName}`;
    await writeTextFile(path, serializeVideoCfg(videoCfg));
    result.videoPath = path;
  }

  return result;
}

async function pickFile(dir: string, files: string[]): Promise<string | null> {
  for (const name of files) {
    if (await exists(`${dir}\\${name}`)) return name;
  }
  return null;
}

async function resolveVideoFileName(dir: string, meta: UserCfgData): Promise<string> {
  if (meta.videoFileName) return meta.videoFileName;

  const existing = await findExistingFileName(dir, VIDEO_FILES);
  if (existing) return existing;

  return "cs2_video.txt";
}

async function findExistingFileName(dir: string, candidates: string[]): Promise<string | null> {
  try {
    const entries = await readDir(dir);
    const lowerMap = new Map<string, string>();
    for (const entry of entries) {
      if (!entry.name) continue;
      lowerMap.set(entry.name.toLowerCase(), entry.name);
    }
    for (const name of candidates) {
      const found = lowerMap.get(name.toLowerCase());
      if (found) return found;
    }
  } catch {
    // fallback below
  }

  return await pickFile(dir, candidates);
}



import { appDataDir, join } from "@tauri-apps/api/path";
import { readTextFile, writeTextFile, mkdir, readDir, remove } from "@tauri-apps/plugin-fs";
import { Profile, createEmptyProfile } from "./profile";
import type { Lang } from "./i18n";

const SETTINGS_FILE = "settings.json";
const PROFILES_DIR = "profiles";

type Settings = {
  cfgPath?: string | null;
  userCfgPath?: string | null;
  language?: Lang;
};

function isTauri() {
  return typeof window !== "undefined" && "__TAURI__" in window;
}

async function ensureRootDir() {
  const root = await join(await appDataDir(), "cs2-config-manager");
  await mkdir(root, { recursive: true });
  return root;
}

export async function loadSettings(): Promise<Settings | null> {
  if (!isTauri()) return JSON.parse(localStorage.getItem("cs2cm_settings") ?? "null");
  const root = await ensureRootDir();
  try {
    const raw = await readTextFile(await join(root, SETTINGS_FILE));
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function saveSettings(settings: Settings) {
  if (!isTauri()) {
    localStorage.setItem("cs2cm_settings", JSON.stringify(settings));
    return;
  }
  const root = await ensureRootDir();
  await writeTextFile(await join(root, SETTINGS_FILE), JSON.stringify(settings, null, 2));
}

export async function listProfiles(): Promise<Profile[]> {
  if (!isTauri()) {
    const raw = localStorage.getItem("cs2cm_profiles");
    return raw ? (JSON.parse(raw) as Profile[]) : [createEmptyProfile("Default")];
  }

  const root = await ensureRootDir();
  const dir = await join(root, PROFILES_DIR);
  await mkdir(dir, { recursive: true });
  const entries = await readDir(dir, { recursive: false });
  const profiles: Profile[] = [];

  for (const entry of entries) {
    if (!entry.name || !entry.path.endsWith(".json")) continue;
    try {
      const raw = await readTextFile(entry.path);
      profiles.push(JSON.parse(raw));
    } catch {
      continue;
    }
  }

  return profiles.length ? profiles : [createEmptyProfile("Default")];
}

export async function loadProfile(id: string): Promise<Profile | null> {
  const profiles = await listProfiles();
  return profiles.find((p) => p.id === id) ?? null;
}

export async function saveProfile(profile: Profile) {
  if (!isTauri()) {
    const profiles = await listProfiles();
    const next = profiles.filter((p) => p.id !== profile.id).concat(profile);
    localStorage.setItem("cs2cm_profiles", JSON.stringify(next));
    return;
  }

  const root = await ensureRootDir();
  const dir = await join(root, PROFILES_DIR);
  await mkdir(dir, { recursive: true });
  const filePath = await join(dir, `${profile.id}.json`);
  await writeTextFile(filePath, JSON.stringify(profile, null, 2));
}

export async function deleteProfile(id: string) {
  if (!isTauri()) {
    const profiles = await listProfiles();
    const next = profiles.filter((p) => p.id !== id);
    localStorage.setItem("cs2cm_profiles", JSON.stringify(next));
    return;
  }
  const root = await ensureRootDir();
  const dir = await join(root, PROFILES_DIR);
  const filePath = await join(dir, `${id}.json`);
  await remove(filePath);
}

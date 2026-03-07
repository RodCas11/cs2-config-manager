import { KeyValuesFile, parseKeyValuesFile, serializeKeyValuesFile } from "./keyvalues";

export type VideoCfg = KeyValuesFile;

export function parseVideoCfg(text: string): VideoCfg {
  return parseKeyValuesFile(text, "video.cfg");
}

export function serializeVideoCfg(cfg: VideoCfg): string {
  return serializeKeyValuesFile(cfg);
}

export function mergeVideoCfg(base: VideoCfg | null, overrides: VideoCfg | null): VideoCfg | null {
  if (!base && !overrides) return null;
  if (!base) return overrides;
  if (!overrides) return base;
  return {
    root: overrides.root || base.root,
    values: { ...base.values, ...overrides.values }
  };
}

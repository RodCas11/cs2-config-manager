import { Bind, CvarsBase, Profile } from "./profile";

export function buildAutoexec(profile: Profile, base?: CvarsBase | null): string {
  const lines: string[] = [];
  lines.push("// Autoexec gerado pelo CS2 Config Manager");
  lines.push("// Atualizado em " + new Date(profile.updatedAt).toLocaleString());
  lines.push("");

  lines.push("// BINDS");
  const bindMap = new Map<string, string>();
  profile.binds.forEach((bind) => {
    if (bind.key && bind.command) bindMap.set(bind.key, bind.command);
  });
  if (bindMap.size === 0) lines.push("// (sem binds)");
  bindMap.forEach((command, key) => {
    lines.push(`bind "${key}" "${command}"`);
  });

  const boostKey = profile.values.cs2cm_audio_boost_key?.trim();
  if (boostKey) {
    const boostOn = profile.values.cs2cm_audio_boost_on ?? "1.0";
    const boostOff = profile.values.cs2cm_audio_boost_off ?? profile.values.volume ?? "0.6";
    const rawMode = (profile.values.cs2cm_audio_boost_mode ?? "hold").toLowerCase();
    const isWheel = boostKey.includes("wheel") || boostKey.startsWith("mwheel");
    const mode = isWheel ? "toggle" : (rawMode === "toggle" ? "toggle" : "hold");
    lines.push("");
    lines.push("// AUDIO BOOST");
    if (mode === "toggle") {
      lines.push(`alias volboost_on "volume ${boostOn}; alias volboost_toggle volboost_off"`);
      lines.push(`alias volboost_off "volume ${boostOff}; alias volboost_toggle volboost_on"`);
      lines.push(`alias volboost_toggle "volboost_on"`);
      lines.push(`bind "${boostKey}" "volboost_toggle"`);
    } else {
      lines.push(`alias +volboost "volume ${boostOn}"`);
      lines.push(`alias -volboost "volume ${boostOff}"`);
      lines.push(`bind "${boostKey}" "+volboost"`);
    }
  }

  const knownNames = new Set<string>();
  if (base) {
    base.categories.forEach((cat) => cat.items.forEach((item) => knownNames.add(item.name)));
  }

  if (base) {
    base.categories
      .filter((cat) => cat.id !== "binds")
      .forEach((cat) => {
        lines.push("");
        lines.push(`// ${cat.label.toUpperCase()}`);
        const entries = cat.items.filter((item) => profile.values[item.name] !== undefined);
        if (entries.length === 0) {
          lines.push("// (sem alteracoes)");
        } else {
          entries.forEach((item) => {
            lines.push(`${item.name} ${formatValue(profile.values[item.name])}`);
          });
        }
      });
  }

  const extraKeys = Object.keys(profile.values).filter((key) => !knownNames.has(key) && !key.startsWith("cs2cm_"));
  if (extraKeys.length) {
    lines.push("");
    lines.push("// EXTRAS");
    extraKeys.forEach((key) => {
      lines.push(`${key} ${formatValue(profile.values[key])}`);
    });
  }

  if (profile.customLines.length) {
    lines.push("");
    lines.push("// COMANDOS CUSTOMIZADOS");
    profile.customLines.forEach((line) => {
      if (line.trim()) lines.push(line.trim());
    });
  }

  lines.push("");
  lines.push("host_writeconfig");
  return lines.join("\n");
}

export function parseAutoexec(content: string): {
  values: Record<string, string>;
  binds: Bind[];
  customLines: string[];
} {
  const values: Record<string, string> = {};
  const binds: Bind[] = [];
  const customLines: string[] = [];

  const lines = content.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("#")) continue;

    if (trimmed.startsWith("alias +volboost")) {
      const match = trimmed.match(/^alias\s+\+volboost\s+"?volume\s+([\d.]+)"?/);
      if (match) values.cs2cm_audio_boost_on = match[1];
      continue;
    }
    if (trimmed.startsWith("alias -volboost")) {
      const match = trimmed.match(/^alias\s+-volboost\s+"?volume\s+([\d.]+)"?/);
      if (match) values.cs2cm_audio_boost_off = match[1];
      continue;
    }
    if (trimmed.startsWith("alias volboost_toggle")) {
      values.cs2cm_audio_boost_mode = "toggle";
      continue;
    }

    if (trimmed.startsWith("bind ")) {
      const match = trimmed.match(/^bind\s+"?([^"\s]+)"?\s+"?(.+?)"?$/);
      if (match) {
        if (match[2].includes("+volboost")) {
          values.cs2cm_audio_boost_key = match[1];
          values.cs2cm_audio_boost_mode = "hold";
        }
        if (match[2].includes("volboost_toggle")) {
          values.cs2cm_audio_boost_key = match[1];
          values.cs2cm_audio_boost_mode = "toggle";
        }
        binds.push({ key: match[1], command: match[2] });
        continue;
      }
    }

    const parts = trimmed.split(/\s+/);
    const name = parts.shift();
    if (!name) {
      customLines.push(trimmed);
      continue;
    }

    const rest = parts.join(" ");
    if (!rest) {
      customLines.push(trimmed);
      continue;
    }

    values[name] = stripQuotes(rest);
  }

  return { values, binds, customLines };
}

function stripQuotes(value: string): string {
  return value.replace(/^"(.+)"$/, "$1");
}

function formatValue(value: string): string {
  if (value.includes(" ") || value.includes(";")) {
    return `"${value}"`;
  }
  return value;
}

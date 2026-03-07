export type KeyValuesFile = {
  root: string;
  values: Record<string, string>;
};

export function parseKeyValuesFile(text: string, defaultRoot: string): KeyValuesFile {
  const rootMatch = text.match(/"([^"]+)"\s*\{/);
  const root = rootMatch ? rootMatch[1] : defaultRoot;
  return { root, values: parseKeyValuePairs(text) };
}

export function parseKeyValuePairs(text: string): Record<string, string> {
  const values: Record<string, string> = {};
  const regex = /"([^"]+)"\s+"([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    values[match[1]] = match[2];
  }
  return values;
}

export function serializeKeyValuesFile(file: KeyValuesFile): string {
  const lines: string[] = [];
  lines.push(`"${file.root}"`);
  lines.push("{");
  const keys = Object.keys(file.values).sort();
  for (const key of keys) {
    lines.push(`\t"${key}"\t\t"${file.values[key]}"`);
  }
  lines.push("}");
  return lines.join("\n");
}

export type CvarType = "bool" | "int" | "float" | "string" | "command" | "bind";

export type CvarDef = {
  name: string;
  description: string;
  type: CvarType;
  default?: string;
  range?: [number, number];
  category: string;
  notes?: string;
};

export type CvarCategory = {
  id: string;
  label: string;
  description: string;
  items: CvarDef[];
};

export type CvarsBase = {
  version: string;
  categories: CvarCategory[];
};

export type Bind = {
  key: string;
  command: string;
  description?: string;
};

export type Profile = {
  id: string;
  name: string;
  updatedAt: string;
  values: Record<string, string>;
  binds: Bind[];
  customLines: string[];
  notes?: string;
};

export function createEmptyProfile(name: string): Profile {
  return {
    id: makeId(),
    name,
    updatedAt: new Date().toISOString(),
    values: {},
    binds: [],
    customLines: []
  };
}

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `p_${Math.random().toString(36).slice(2, 10)}`;
}

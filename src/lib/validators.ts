import { CvarDef } from "./profile";

export function validateValue(def: CvarDef, value: string): string | null {
  if (def.type === "int" || def.type === "float") {
    const num = Number(value);
    if (Number.isNaN(num)) return "Valor nao e numero.";
    if (def.range && (num < def.range[0] || num > def.range[1])) {
      return `Valor fora do intervalo ${def.range[0]}-${def.range[1]}.`;
    }
  }
  return null;
}

import { CvarsBase } from "./profile";

export async function loadCvarsBase(): Promise<CvarsBase> {
  const res = await fetch("/cvars.base.json");
  if (!res.ok) throw new Error("Base de cvars nao encontrada");
  return res.json();
}

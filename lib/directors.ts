import { boardStatus } from "@/lib/boardStatus";

const SUFFIXES = new Set(["jr", "sr", "ii", "iii", "iv"]);

function surname(name: string): string {
  const words = name
    .toLowerCase()
    .replace(/[^a-z\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !SUFFIXES.has(w));
  return words[words.length - 1] ?? "";
}

export function currentDirectors(): string[] {
  return boardStatus.board.map((p) => p.name);
}

export function matchDirector(typedName: string): string | null {
  const last = surname(typedName);
  if (!last) return null;
  return currentDirectors().find((d) => surname(d) === last) ?? null;
}

// True when a portal identity belongs to someone who has stepped down.
// A current director with the same surname is never blocked.
export function isFormerDirector(name: string | null | undefined): boolean {
  if (!name) return false;
  const last = surname(name);
  if (!last || matchDirector(name)) return false;
  return boardStatus.formerDirectors.some((p) => surname(p.name) === last);
}

interface Term {
  name: string;
  from: number;
  to: number | null;
  left: string | null;
}

// Everyone who has served, current directors first, with their terms of office.
function roster(): Term[] {
  return [
    ...boardStatus.board.map((p) => ({ name: p.name, from: Date.parse(p.since), to: null, left: null })),
    ...boardStatus.formerDirectors.map((p) => ({
      name: p.name,
      from: Date.parse(p.since),
      to: Date.parse(p.until),
      left: p.left,
    })),
  ];
}

function inOffice(t: Term, at: number): boolean {
  return t.from <= at && (t.to === null || at < t.to);
}

// The director a signature belongs to, if that person was in office when it was made.
export function directorAt(typedName: string, atIso: string): { name: string; left: string | null } | null {
  const last = surname(typedName);
  const at = Date.parse(atIso);
  if (!last || Number.isNaN(at)) return null;
  const t = roster().find((d) => surname(d.name) === last && inOffice(d, at));
  return t ? { name: t.name, left: t.left } : null;
}

export function directorsInOfficeAt(atIso: string): string[] {
  const at = Date.parse(atIso);
  return roster()
    .filter((d) => inOffice(d, at))
    .map((d) => d.name);
}

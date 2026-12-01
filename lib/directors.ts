import { boardStatus } from "@/lib/boardStatus";

const SUFFIXES = new Set(["jr", "sr", "ii", "iii", "iv"]);

// A person is matched by first initial and surname ("Josh" and "Joshua
// Behrenbrinker" match; "Dylan Vega" and "Ricardo A. Vega Jr." do not).
function personKey(name: string): string {
  const words = name
    .toLowerCase()
    .replace(/[^a-z\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !SUFFIXES.has(w));
  if (words.length === 0) return "";
  return `${words[0][0]}:${words[words.length - 1]}`;
}

// True when two names belong to the same person (first initial and surname).
export function samePerson(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false;
  const ka = personKey(a);
  return ka !== "" && ka === personKey(b);
}

// The former director a name belongs to, if any (never a current director).
export function formerDirector(name: string): { name: string; left: string } | null {
  if (!isFormerDirector(name)) return null;
  const key = personKey(name);
  const p = boardStatus.formerDirectors.find((d) => personKey(d.name) === key);
  return p ? { name: p.name, left: p.left } : null;
}

export function currentDirectors(): string[] {
  return boardStatus.board.map((p) => p.name);
}

export function matchDirector(typedName: string): string | null {
  const key = personKey(typedName);
  if (!key) return null;
  return currentDirectors().find((d) => personKey(d) === key) ?? null;
}

// True when a portal identity belongs to someone who has stepped down.
// A current director is never blocked.
export function isFormerDirector(name: string | null | undefined): boolean {
  if (!name) return false;
  const key = personKey(name);
  if (!key || matchDirector(name)) return false;
  return boardStatus.formerDirectors.some((p) => personKey(p.name) === key);
}

interface Term {
  name: string;
  from: number;
  to: number | null;
  left: string | null;
}

// Everyone who has served, with their terms of office.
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
  const key = personKey(typedName);
  const at = Date.parse(atIso);
  if (!key || Number.isNaN(at)) return null;
  const t = roster().find((d) => personKey(d.name) === key && inOffice(d, at));
  return t ? { name: t.name, left: t.left } : null;
}

export function directorsInOfficeAt(atIso: string): string[] {
  const at = Date.parse(atIso);
  return roster()
    .filter((d) => inOffice(d, at))
    .map((d) => d.name);
}

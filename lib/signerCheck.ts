import type { BoardSession } from "@/lib/session";
import { matchDirector, samePerson } from "@/lib/directors";

// A signature or vote must come from the person it names: their own portal
// link (not the shared password), and a typed name that matches that link.
// Board actions that need the directors' signatures also need a director in office.
export function signerError(
  session: BoardSession,
  typedName: string,
  needsDirector: boolean
): string | null {
  if (session.kind !== "invite" || !session.name) {
    return "To sign or vote, open the personal portal link from your email. The shared password can read the portal but cannot sign.";
  }
  if (!samePerson(typedName, session.name)) {
    return `This portal link belongs to ${session.name}. Type your own full legal name, or open your own link.`;
  }
  if (needsDirector && !matchDirector(typedName)) {
    return "Only directors in office sign or vote on board actions. If you are joining the board, sign your Consent to Serve.";
  }
  return null;
}

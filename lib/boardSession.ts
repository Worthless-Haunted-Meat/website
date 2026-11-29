import { cookies } from "next/headers";
import { isFormerDirector } from "@/lib/directors";
import { readSession, sessionSecret, SESSION_COOKIE, type BoardSession } from "@/lib/session";

export async function getBoardSession(): Promise<BoardSession | null> {
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value, sessionSecret());
  if (!session || isFormerDirector(session.name)) return null;
  return session;
}

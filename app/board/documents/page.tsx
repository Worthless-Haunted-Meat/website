import type { Metadata } from "next";
import Link from "next/link";
import { getBoardSession } from "@/lib/boardSession";
import { FileText, PenLine } from "lucide-react";
import BoardTabs from "@/components/BoardTabs";
import { listBoardDocs, type BoardDocMeta } from "@/lib/boardDocs";
import { getLedgerView } from "@/lib/ledgerStatus";
import { formatLedgerTime } from "@/lib/ledgerFormat";

// One line under each document saying where it stands.
function badge(doc: BoardDocMeta, adoptedAt: string | null | undefined): { text: string; tone: string } | null {
  if (doc.withdrawn) return { text: "Withdrawn", tone: "text-[#888888]" };
  if (!doc.signable) return { text: "Reference", tone: "text-[#888888]" };
  if (doc.signedBy === "individual") return { text: "Signed by the person accepting", tone: "text-[#e74c3c]" };
  if (adoptedAt) return { text: `Adopted ${formatLedgerTime(adoptedAt)}`, tone: "text-[#7fbf7f]" };
  return { text: "Awaiting directors' signatures", tone: "text-[#e0b050]" };
}

export const metadata: Metadata = {
  title: "Board Documents",
  description: "Governance documents for Worthless Haunted Meat board members and candidates.",
};

export default async function BoardDocumentsPage() {
  const docs = listBoardDocs();
  const inviteName = (await getBoardSession())?.name ?? null;
  const adopted = new Map((await getLedgerView()).docs.map((d) => [d.meta.slug, d.adoptedAt]));

  return (
    <div className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-medium tracking-widest uppercase text-[#888888] mb-6">
          Board Portal
        </p>
        <BoardTabs activeHref="/board/documents" />

        <h1
          className="font-syne font-extrabold text-[#f5f0e8] leading-tight mb-6"
          style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
        >
          Board Documents
        </h1>
        <p className="text-[#888888] text-lg leading-relaxed mb-12">
          {inviteName ? `${inviteName}: ` : ""}
          Board actions take effect when every director in office has signed. A Consent to
          Serve is signed by the person joining the board or taking an office. Withdrawn and
          reference documents are kept for the record.
        </p>

        <div className="flex flex-col gap-4">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/board/documents/${doc.slug}`}
              className="border border-[#222222] hover:border-[#e74c3c] rounded-md p-6 transition-colors group"
            >
              <div className="flex items-start gap-4">
                {doc.signable && !doc.withdrawn ? (
                  <PenLine className="w-5 h-5 text-[#e74c3c] mt-1 shrink-0" strokeWidth={1.75} />
                ) : (
                  <FileText className="w-5 h-5 text-[#888888] mt-1 shrink-0" strokeWidth={1.75} />
                )}
                <div>
                  <h2 className="font-syne font-bold text-[#f5f0e8] text-xl mb-1 group-hover:text-[#e74c3c] transition-colors">
                    {doc.title}
                  </h2>
                  <p className="text-[#888888] leading-relaxed">{doc.description}</p>
                  {(() => {
                    const b = badge(doc, adopted.get(doc.slug));
                    return b ? (
                      <p className={`text-xs font-medium tracking-widest uppercase mt-3 ${b.tone}`}>{b.text}</p>
                    ) : null;
                  })()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

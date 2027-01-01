import {Check} from 'lucide-react';
import type {LocalizedContent} from '../data/content';

interface VerificationGuideProps {
  instructions: LocalizedContent['instructionsSection'];
  documents: LocalizedContent['documentsSection'];
  checkedIds: Record<string, boolean>;
  onToggleDoc: (id: string) => void;
  onResetDocs: () => void;
}

export function VerificationGuide({
  instructions,
  documents,
  checkedIds,
  onToggleDoc,
  onResetDocs,
}: VerificationGuideProps) {
  const completedCount = documents.items.filter((item) => checkedIds[item.id]).length;
  const totalCount = documents.items.length;
  const allReady = completedCount === totalCount;

  return (
    <>
      <section
        id="instructions"
        className="border-t border-[#D8DFDA] py-14 md:py-16 scroll-mt-20 print-break-inside-avoid"
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#141A17] text-balance">
            {instructions.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4B5550]">
            {instructions.subheading}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {instructions.steps.map((step) => (
            <li
              key={step.number}
              className="border-t border-[#D8DFDA] pt-5 flex flex-col gap-2"
            >
              <span className="font-mono text-sm font-medium text-[#006B3C] tabular-nums">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-[#141A17] leading-snug">
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#4B5550]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="documents"
        className="border-t border-[#D8DFDA] py-14 md:py-16 scroll-mt-20 print-break-inside-avoid"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#141A17] text-balance">
              {documents.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4B5550]">
              {documents.subheading}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm shrink-0">
            <span
              className={`font-medium tabular-nums ${
                allReady ? 'text-[#006B3C]' : 'text-[#4B5550]'
              }`}
            >
              {allReady
                ? documents.allReadyMessage
                : documents.progressLabel(completedCount, totalCount)}
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetDocs}
                className="text-sm text-[#4B5550] underline underline-offset-4 hover:text-[#141A17] transition-colors cursor-pointer no-print whitespace-nowrap shrink-0"
              >
                {documents.clearButton}
              </button>
            )}
          </div>
        </div>

        <ul className="mt-8 border-t border-[#D8DFDA] divide-y divide-[#D8DFDA]">
          {documents.items.map((item) => {
            const isChecked = Boolean(checkedIds[item.id]);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => onToggleDoc(item.id)}
                  className="w-full py-5 flex items-start gap-4 text-start hover:bg-[#EEF2EF] px-2 -mx-2 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C]"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-5 h-5 shrink-0 rounded border flex items-center justify-center transition-colors ${
                      isChecked
                        ? 'bg-[#006B3C] border-[#006B3C] text-white'
                        : 'bg-white border-[#9AA59F] text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[15px] font-semibold transition-colors ${
                        isChecked ? 'text-[#004F2C]' : 'text-[#141A17]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-[#4B5550]">
                      {item.note}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

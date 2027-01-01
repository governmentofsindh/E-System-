import {useState} from 'react';
import {REGIONAL_OFFICES, type LocalizedContent} from '../data/content';

interface OfficeDirectoryProps {
  content: LocalizedContent['officesSection'];
}

export function OfficeDirectory({content}: OfficeDirectoryProps) {
  const [selectedId, setSelectedId] = useState<string>(REGIONAL_OFFICES[0].id);
  const activeOffice =
    REGIONAL_OFFICES.find((office) => office.id === selectedId) ?? REGIONAL_OFFICES[0];

  return (
    <section
      id="offices"
      className="border-t border-[#D8DFDA] py-14 md:py-16 scroll-mt-20 print-break-inside-avoid"
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#141A17] text-balance">
          {content.heading}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4B5550]">
          {content.subheading}
        </p>
      </div>

      <div className="mt-8 no-print">
        <p className="text-xs font-medium text-[#4B5550] mb-3">{content.selectRegionLabel}</p>
        <div
          role="tablist"
          aria-label={content.selectRegionLabel}
          className="inline-flex flex-wrap gap-1.5 p-1 bg-[#E9EEEB] rounded-lg"
        >
          {REGIONAL_OFFICES.map((office) => {
            const active = office.id === selectedId;
            return (
              <button
                key={office.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(office.id)}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C] ${
                  active
                    ? 'bg-white text-[#141A17] shadow-sm'
                    : 'text-[#4B5550] hover:text-[#141A17]'
                }`}
              >
                {office.region}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 bg-white border border-[#D8DFDA] rounded-lg p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 pb-5 border-b border-[#E5EAE7]">
          <h3 className="text-xl font-serif font-semibold text-[#141A17]">
            {activeOffice.officeName}
          </h3>
          <span className="text-sm text-[#006B3C] font-medium shrink-0">
            {activeOffice.region}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 text-sm">
          <div>
            <dt className="text-xs text-[#4B5550]">{content.deskLabel}</dt>
            <dd className="mt-1 text-[15px] font-medium text-[#141A17]">{activeOffice.wing}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#4B5550]">{content.addressLabel}</dt>
            <dd className="mt-1 text-[15px] font-medium text-[#141A17]">{activeOffice.address}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#4B5550]">{content.hoursLabel}</dt>
            <dd className="mt-1 text-[15px] font-medium text-[#141A17] tabular-nums">
              {activeOffice.hours}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#4B5550]">{content.breakLabel}</dt>
            <dd className="mt-1 text-[15px] font-medium text-[#141A17] tabular-nums">
              {activeOffice.fridayBreak}
            </dd>
          </div>
        </dl>

        <p className="mt-6 pt-4 border-t border-[#E5EAE7] text-sm text-[#4B5550]">
          {content.holidayNote}
        </p>
      </div>
    </section>
  );
}

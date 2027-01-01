import {useRef, useState} from 'react';
import {Download, Loader2, Shield, Smartphone} from 'lucide-react';
import {ErrorNotice, type DownloadErrorState} from './components/ErrorNotice';
import {OfficeDirectory} from './components/OfficeDirectory';
import {VerificationGuide} from './components/VerificationGuide';
import {CONTENT, type Language} from './data/content';

const LOGO_SRC = '/assets/aistudio/download_df8cb874.jpg';
const LANGUAGES: Language[] = ['en', 'sd', 'ur'];

function generateReferenceCode(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `GS-ESYS-${num}`;
}

function formatCurrentTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return new Date().toLocaleString();
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [employeeId, setEmployeeId] = useState('');
  const [checkingPlatform, setCheckingPlatform] = useState<'Android' | 'iOS' | null>(null);
  const [downloadError, setDownloadError] = useState<DownloadErrorState | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [logoFailed, setLogoFailed] = useState(false);

  const errorContainerRef = useRef<HTMLDivElement | null>(null);
  const lastPlatformRef = useRef<'Android' | 'iOS'>('Android');

  const t = CONTENT[lang];

  const triggerDownloadAttempt = (platform: 'Android' | 'iOS') => {
    if (checkingPlatform) return;
    lastPlatformRef.current = platform;
    setCheckingPlatform(platform);

    window.setTimeout(() => {
      setCheckingPlatform(null);
      setDownloadError({
        referenceCode: generateReferenceCode(),
        platform,
        employeeId,
        timestamp: formatCurrentTime(),
      });

      window.requestAnimationFrame(() => {
        errorContainerRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      });
    }, 650);
  };

  const handleToggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetDocs = () => {
    setCheckedDocs({});
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div dir={t.dir} className="min-h-screen flex flex-col bg-[#F6F7F6] text-[#141A17]">
      {/* Official accent rule */}
      <div className="h-1 bg-[#006B3C] w-full no-print" aria-hidden="true" />

      {/* Top Navigation Bar (strict 3-zone contract) */}
      <header className="bg-white border-b border-[#D8DFDA] no-print">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[17px] font-serif font-semibold tracking-tight text-[#141A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C] rounded-sm"
          >
            {!logoFailed ? (
              <img
                src={LOGO_SRC}
                alt="Official Emblem of the Government of Sindh"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="w-8 h-8 object-contain mix-blend-multiply shrink-0"
              />
            ) : (
              <span className="w-8 h-8 rounded bg-[#EEF5F1] text-[#006B3C] flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4" aria-hidden="true" />
              </span>
            )}
            <span>{t.govTitle}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5550]"
          >
            <a
              href="#download"
              className="hover:text-[#006B3C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.download}
            </a>
            <a
              href="#instructions"
              className="hover:text-[#006B3C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.instructions}
            </a>
            <a
              href="#documents"
              className="hover:text-[#006B3C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.documents}
            </a>
            <a
              href="#offices"
              className="hover:text-[#006B3C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.offices}
            </a>
          </nav>

          <a
            href="#offices"
            className="px-4 py-2 text-sm font-medium text-white bg-[#006B3C] hover:bg-[#004F2C] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C]"
          >
            {t.officeHoursCta}
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Official Centered Emblem Masthead */}
        <section className="bg-white border-b border-[#D8DFDA]">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-12 md:py-14 flex flex-col items-center text-center">
            {!logoFailed ? (
              <div className="w-24 h-24 md:w-28 md:h-28 mb-5 flex items-center justify-center">
                <img
                  src={LOGO_SRC}
                  alt="Government of Sindh Official Seal"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
            ) : (
              <div className="w-20 h-20 mb-5 rounded-full bg-[#EEF5F1] text-[#006B3C] flex items-center justify-center">
                <Shield className="w-10 h-10" aria-hidden="true" />
              </div>
            )}

            <p className="text-xs md:text-[13px] font-medium text-[#006B3C] tracking-wide">
              {t.heroKicker}
            </p>
            <h1 className="mt-2.5 text-[clamp(2rem,4vw,3.1rem)] font-serif font-semibold text-[#141A17] leading-[1.15] text-balance max-w-3xl">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-[15px] md:text-base leading-relaxed text-[#4B5550] max-w-2xl">
              {t.heroSubtitle}
            </p>

            {/* Language Selector (English / Sindhi / Urdu) */}
            <div
              role="group"
              aria-label="Language"
              className="mt-7 inline-flex items-center gap-1 p-1 bg-[#EEF2EF] rounded-lg no-print"
            >
              {LANGUAGES.map((code) => {
                const active = code === lang;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C] ${
                      active
                        ? 'bg-white text-[#141A17] shadow-sm'
                        : 'text-[#4B5550] hover:text-[#141A17]'
                    }`}
                  >
                    {CONTENT[code].langName}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content Container */}
        <div className="max-w-[1160px] mx-auto px-5 md:px-8">
          {/* Application Download Section */}
          <section id="download" className="py-12 md:py-16 scroll-mt-20">
            <div className="bg-white border border-[#D8DFDA] rounded-lg p-6 md:p-10">
              <div className="pb-6 border-b border-[#E5EAE7]">
                <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#141A17]">
                  {t.downloadSection.heading}
                </h2>
                <p className="mt-2 text-sm text-[#4B5550]">
                  {t.downloadSection.metaLine}
                </p>
              </div>

              {/* Optional Employee Reference Input */}
              <div className="mt-6 max-w-md no-print">
                <label
                  htmlFor="employee-ref"
                  className="block text-sm font-medium text-[#141A17]"
                >
                  {t.downloadSection.employeeIdLabel}
                </label>
                <input
                  id="employee-ref"
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder={t.downloadSection.employeeIdPlaceholder}
                  autoComplete="off"
                  className="mt-2 w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#BFC8C2] rounded-md text-[#141A17] placeholder:text-[#78827D] focus:border-[#006B3C] focus:outline-2 focus:outline-offset-0 focus:outline-[#006B3C]/20"
                />
                <p className="mt-1.5 text-xs text-[#4B5550]">
                  {t.downloadSection.employeeIdHint}
                </p>
              </div>

              {/* Platform Download Options */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 no-print">
                {/* Android */}
                <div className="border border-[#D8DFDA] rounded-lg p-6 flex flex-col justify-between gap-6 bg-[#FAFBF9]">
                  <div>
                    <div className="flex items-center gap-3 text-[#006B3C]">
                      <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-[#141A17]">
                        {t.downloadSection.androidTitle}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-[#4B5550]">
                      {t.downloadSection.androidMeta}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={checkingPlatform !== null}
                    onClick={() => triggerDownloadAttempt('Android')}
                    className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#006B3C] hover:bg-[#004F2C] disabled:opacity-70 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C]"
                  >
                    {checkingPlatform === 'Android' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{t.downloadSection.checkingLabel}</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>{t.downloadSection.androidButton}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* iOS */}
                <div className="border border-[#D8DFDA] rounded-lg p-6 flex flex-col justify-between gap-6 bg-[#FAFBF9]">
                  <div>
                    <div className="flex items-center gap-3 text-[#006B3C]">
                      <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-[#141A17]">
                        {t.downloadSection.iosTitle}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-[#4B5550]">
                      {t.downloadSection.iosMeta}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={checkingPlatform !== null}
                    onClick={() => triggerDownloadAttempt('iOS')}
                    className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#141A17] bg-white border border-[#9AA59F] hover:bg-[#EEF2EF] disabled:opacity-70 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3C]"
                  >
                    {checkingPlatform === 'iOS' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{t.downloadSection.checkingLabel}</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>{t.downloadSection.iosButton}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message Display */}
              <div ref={errorContainerRef} className="mt-8">
                {downloadError ? (
                  <ErrorNotice
                    content={t.errorPanel}
                    error={downloadError}
                    onRetry={() => triggerDownloadAttempt(lastPlatformRef.current)}
                    onPrint={handlePrint}
                  />
                ) : (
                  <p className="text-sm leading-relaxed text-[#4B5550] border-t border-[#E5EAE7] pt-5">
                    {t.downloadSection.preNotice}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Verification Steps & Required Documents Checklist */}
          <VerificationGuide
            instructions={t.instructionsSection}
            documents={t.documentsSection}
            checkedIds={checkedDocs}
            onToggleDoc={handleToggleDoc}
            onResetDocs={handleResetDocs}
          />

          {/* Regional Office Directory */}
          <OfficeDirectory content={t.officesSection} />
        </div>
      </main>

      {/* Institutional Footer */}
      <footer className="bg-white border-t border-[#D8DFDA] mt-4">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-[#4B5550]">
          <div>
            <p className="font-medium text-[#141A17]">{t.footer.copyright}</p>
            <p className="mt-1 text-xs">{t.footer.department}</p>
          </div>
          <p className="text-xs max-w-md md:text-end leading-relaxed">
            {t.footer.notice}
          </p>
        </div>
      </footer>
    </div>
  );
}

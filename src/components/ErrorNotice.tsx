import {useState} from 'react';
import {AlertOctagon, Check, Copy, Printer, RotateCcw} from 'lucide-react';
import type {LocalizedContent} from '../data/content';

export interface DownloadErrorState {
  referenceCode: string;
  platform: 'Android' | 'iOS';
  employeeId: string;
  timestamp: string;
}

interface ErrorNoticeProps {
  content: LocalizedContent['errorPanel'];
  error: DownloadErrorState;
  onRetry: () => void;
  onPrint: () => void;
}

export function ErrorNotice({content, error, onRetry, onPrint}: ErrorNoticeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(error.referenceCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = error.referenceCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="animate-panel-enter print-break-inside-avoid border border-[#E8B4B4] bg-[#FEF2F2] rounded-lg p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0 mt-0.5 text-[#991B1B]" aria-hidden="true">
          <AlertOctagon className="w-6 h-6" strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wide text-[#991B1B] font-mono">
            {content.label}
          </p>
          <h3 className="mt-1.5 text-xl md:text-2xl font-serif font-semibold text-[#5C1111] text-balance leading-snug">
            {content.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#451414] max-w-3xl">
            {content.message}
          </p>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#5C1D1D] max-w-3xl">
            {content.subMessage}
          </p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 border-t border-[#F0CBCB] pt-5 text-sm">
            <div>
              <dt className="text-xs text-[#7F2929]">{content.refLabel}</dt>
              <dd className="mt-1 font-mono font-medium text-[#451414] tabular-nums">
                {error.referenceCode}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7F2929]">{content.platformLabel}</dt>
              <dd className="mt-1 font-medium text-[#451414]">{error.platform}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#7F2929]">{content.employeeLabel}</dt>
              <dd className="mt-1 font-mono text-[#451414] tabular-nums truncate">
                {error.employeeId.trim() ? error.employeeId.trim() : content.notProvided}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7F2929]">{content.timeLabel}</dt>
              <dd className="mt-1 font-mono text-[#451414] tabular-nums">{error.timestamp}</dd>
            </div>
          </dl>

          <div className="mt-6 pt-5 border-t border-[#F0CBCB] flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-[#D9A3A3] bg-white text-[#6B1717] hover:bg-[#FCE8E8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B]"
            >
              {copied ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? content.copied : content.copyRef}</span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#991B1B] text-white hover:bg-[#7F1D1D] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B]"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{content.printButton}</span>
            </button>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border border-transparent text-[#6B1717] hover:bg-[#FDE2E2] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991B1B]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{content.retryButton}</span>
            </button>

            <a
              href="#instructions"
              className="text-sm font-medium text-[#6B1717] underline underline-offset-4 hover:text-[#451414] transition-colors ms-auto whitespace-nowrap shrink-0"
            >
              {content.jumpToSteps}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

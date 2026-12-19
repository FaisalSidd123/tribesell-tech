export function SectionLabel({ children, tone = 'light', className = '' }) {
  const textColor = tone === 'dark' ? 'text-white/70' : 'text-[#5F6878]';
  const lineColor = tone === 'dark' ? 'bg-white/40' : 'bg-[#5F6878]/60';

  return (
    <div
      className={`inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] leading-none ${textColor} ${className}`}
    >
      <span className={`w-6 h-px shrink-0 ${lineColor}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

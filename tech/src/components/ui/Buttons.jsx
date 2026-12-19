import { ArrowRight } from 'lucide-react';
import { smoothScrollTo } from '../../animations/scrollHelpers';

export function PrimaryButton({
  children,
  href,
  onClick,
  target,
  rel,
  showArrow = true,
  className = '',
  type = 'button',
  disabled = false,
  size = 'md',
  variant = 'red', // 'red' | 'white'
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-5 py-2.5 text-sm min-h-[42px]'
      : size === 'lg'
      ? 'px-7 py-3.5 text-[15px] sm:text-base min-h-[52px]'
      : 'px-6 py-3 text-[15px] min-h-[46px]';

  const colorClass =
    variant === 'white'
      ? 'bg-white text-[#D7263D] hover:bg-[#F5F6F8]'
      : 'bg-[#D7263D] text-white hover:bg-[#B91D32]';

  const baseClass = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${sizeClass} ${colorClass} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      )}
    </>
  );

  if (href) {
    const isHash = href.startsWith('#');
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={(e) => {
          if (isHash) {
            e.preventDefault();
            smoothScrollTo(href);
          }
          onClick?.(e);
        }}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function SecondaryButton({
  children,
  href,
  onClick,
  target,
  rel,
  tone = 'light', // 'light' | 'dark'
  className = '',
  size = 'md',
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-5 py-2.5 text-sm min-h-[42px]'
      : size === 'lg'
      ? 'px-7 py-3.5 text-[15px] sm:text-base min-h-[52px]'
      : 'px-6 py-3 text-[15px] min-h-[46px]';

  const toneClass =
    tone === 'dark'
      ? 'border border-white/40 text-white hover:bg-white/10'
      : 'border border-[#0F1724]/20 text-[#0F1724] hover:border-[#0F1724] hover:bg-[#F5F6F8]';

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${sizeClass} ${toneClass} ${className}`;

  if (href) {
    const isHash = href.startsWith('#');
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={(e) => {
          if (isHash) {
            e.preventDefault();
            smoothScrollTo(href);
          }
          onClick?.(e);
        }}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.23-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
    </svg>
  );
}

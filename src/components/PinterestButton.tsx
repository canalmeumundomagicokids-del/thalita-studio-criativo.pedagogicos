import { PINTEREST_URL } from '../utils/pricing.ts';

interface PinterestIconProps {
  className?: string;
}

export function PinterestIcon({ className = 'w-4 h-4' }: PinterestIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.356 9.318-.087-.79-.166-2.005.035-2.868.181-.78 1.172-4.969 1.172-4.969s-.299-.599-.299-1.484c0-1.39.806-2.428 1.81-2.428.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
    </svg>
  );
}

interface PinterestButtonProps {
  compactMobile?: boolean;
  size?: 'sm' | 'md';
}

export function PinterestButton({
  compactMobile = false,
  size = 'md',
}: PinterestButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'h-8 sm:h-9 px-2.5 sm:px-3 text-xs gap-1'
      : 'min-h-[42px] px-4 py-2 text-xs sm:text-sm gap-2';

  return (
    <a
      href={PINTEREST_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Pinterest oficial Thalita Studio Criativo"
      aria-label="Pinterest oficial Thalita Studio Criativo"
      className={`inline-flex items-center justify-center rounded-full bg-[#E60023] hover:bg-[#C8001E] text-white font-['Fredoka'] font-bold shadow-[0_3px_10px_rgba(230,0,35,0.28)] transition-all hover:scale-102 shrink-0 whitespace-nowrap ${sizeClasses}`}
    >
      <PinterestIcon className={size === 'sm' ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
      <span className={compactMobile ? 'hidden sm:inline' : 'inline'}>Pinterest</span>
    </a>
  );
}

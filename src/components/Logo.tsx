/** MEN SPACE wordmark: thin "MEN", light "SPACE", hairline underneath (matches the Instagram logo). */
export function Logo({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const text = size === 'lg' ? 'text-[34px] sm:text-[40px]' : 'text-[22px] sm:text-[26px]';
  return (
    <span className={`inline-flex flex-col items-stretch leading-none ${className}`} aria-label="MEN SPACE">
      <span className={`font-logo tracking-[0.02em] ${text}`} aria-hidden="true">
        <span className="font-extralight text-[#BDBDBD]">MEN</span>
        <span className="font-light text-[#F5F5F5]">SPACE</span>
      </span>
      <span className="mt-[0.28em] mx-[0.35em] h-px bg-[#8C8C8C]" aria-hidden="true" />
    </span>
  );
}

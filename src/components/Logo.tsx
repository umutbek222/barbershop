export function Logo({
  className = '',
  size = 'md',
  tone = 'light',
}: {
  className?: string;
  size?: 'md' | 'lg';
  tone?: 'light' | 'dark';
}) {
  const text = size === 'lg' ? 'text-[34px] sm:text-[40px]' : 'text-[17px] min-[360px]:text-[20px] sm:text-[22px]';
  const men = tone === 'light' ? 'text-white/75' : 'text-[#5C5E62]';
  const space = tone === 'light' ? 'text-white' : 'text-[#171A20]';
  const line = tone === 'light' ? 'bg-white/60' : 'bg-[#8C8C8C]';
  return (
    <span className={`inline-flex flex-col items-stretch leading-none ${className}`} aria-label="MEN SPACE">
      <span className={`font-logo tracking-[0.02em] transition-colors ${text}`} aria-hidden="true">
        <span className={`font-extralight ${men}`}>MEN</span>
        <span className={`font-light ${space}`}>SPACE</span>
      </span>
      <span className={`mt-[0.28em] mx-[0.35em] h-px transition-colors ${line}`} aria-hidden="true" />
    </span>
  );
}

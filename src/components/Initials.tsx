/** Первые буквы имени: «Билал бей» → «ББ», «Данил» → «Д» (как в Altegio). */
export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** Фото мастера, а если фото нет — кружок/карточка с буквами. */
export function BarberAvatar({
  name,
  image,
  className = '',
  textClass = 'text-[16px]',
  dark,
}: {
  name: string;
  image?: string;
  className?: string;
  textClass?: string;
  dark?: boolean;
}) {
  if (image) {
    return <img src={image} alt={name} className={`object-cover object-top ${className}`} />;
  }
  return (
    <span
      role="img"
      aria-label={name}
      className={`inline-flex items-center justify-center font-medium select-none ${
        dark ? 'bg-gradient-to-br from-[#2A2D34] to-[#171A20] text-white' : 'bg-[#E4E4E4] text-[#171A20]'
      } ${textClass} ${className}`}
    >
      {initials(name)}
    </span>
  );
}

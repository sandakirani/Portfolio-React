interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        {eyebrow}
      </div>
      <h2 className="font-['Playfair_Display'] font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-stone-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

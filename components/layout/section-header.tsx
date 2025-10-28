interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="space-y-3 text-center sm:text-right">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-secondary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      {description ? <p className="text-lg text-gray-600 leading-8">{description}</p> : null}
    </div>
  );
}

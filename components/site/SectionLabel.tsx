/** Small mono uppercase label, optionally with something on the right. */
export function SectionLabel({
  children,
  right,
  className = 'text-muted border-line',
  as: Tag = 'p',
  id,
}: {
  children: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
  as?: 'p' | 'h2' | 'h3';
  id?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b pb-4 ${className}`}
    >
      <Tag id={id} className="label-mono">
        {children}
      </Tag>
      {right && <span className="label-mono">{right}</span>}
    </div>
  );
}

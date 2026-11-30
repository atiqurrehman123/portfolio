/**
 * Renders `text` with one phrase (`accent`) set in italic serif.
 * If the phrase isn't found, the text is rendered as is.
 */
export function Accent({
  text,
  accent,
  className = 'text-accent',
}: {
  text: string;
  accent?: string;
  className?: string;
}) {
  const i = accent ? text.indexOf(accent) : -1;
  if (!accent || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <em className={`serif-accent ${className}`}>{accent}</em>
      {text.slice(i + accent.length)}
    </>
  );
}

/** "echo9.ai" -> echo9 + italic ".ai". Names without a TLD are unchanged. */
export function ProjectName({
  name,
  className = '',
}: {
  name: string;
  className?: string;
}) {
  const m = /^(.+?)(\.[a-z]{2,})$/i.exec(name);
  if (!m) return <>{name}</>;
  return (
    <>
      {m[1]}
      <em className={`serif-accent ${className}`}>{m[2]}</em>
    </>
  );
}

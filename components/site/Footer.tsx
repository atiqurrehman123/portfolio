import { PORTFOLIO_DATA } from '@/components/portfolio/data';

export function Footer() {
  const { personalInfo } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-10 text-[15px] text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {personalInfo.name}
        </p>
        <p>Designed and built by me · Next.js</p>
        <a href="#top" className="link-u w-fit text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

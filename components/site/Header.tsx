import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { personalInfo, navigation, footer } = PORTFOLIO_DATA;

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-line bg-bg"
    >
      <div className="wrap flex h-16 items-center gap-4 md:h-[72px] md:gap-6">
        <Link
          href="/"
          className="whitespace-nowrap text-[18px] font-semibold tracking-[-0.03em] text-ink sm:text-[20px] md:text-[24px]"
        >
          {personalInfo.name}
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-8 text-[15px]">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link text-ink">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 md:ml-4">
          <ThemeToggle />
          <a
            href={footer.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-bg transition-opacity hover:opacity-85 sm:px-5 sm:text-[15px]"
          >
            Book a call
          </a>
        </div>
      </div>

      {/* Phones and small tablets: the section links get their own row. */}
      <nav aria-label="Main" className="border-t border-line md:hidden">
        <ul className="wrap flex items-center gap-7 text-[15px]">
          {navigation.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link block py-3 text-ink">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

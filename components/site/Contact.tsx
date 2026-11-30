import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { Accent } from './Accent';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { footer, personalInfo, contact, sections } = PORTFOLIO_DATA;
  const whatsapp = `https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(personalInfo.whatsappMessage)}`;

  const links = [
    { name: 'WhatsApp', href: whatsapp },
    { name: 'LinkedIn', href: personalInfo.linkedin },
    { name: 'GitHub', href: personalInfo.github },
    { name: 'Upwork', href: personalInfo.upwork },
    { name: 'Fiverr', href: personalInfo.fiverr },
  ];

  return (
    <section
      id={sections.contact.id}
      aria-labelledby="contact-title"
      className="py-20 md:py-40"
    >
      <div className="wrap">
        <h2 id="contact-title" className="display max-w-[12ch] text-ink" data-reveal>
          <Accent text={footer.title} accent={footer.accent} />
        </h2>
        <p className="mt-8 max-w-[560px] text-[18px] md:mt-10 md:text-[19px] leading-[1.7] text-text-2">
          {footer.description}
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="link-u mt-10 inline-block break-all md:mt-12 text-[clamp(24px,3.4vw,44px)] font-medium tracking-[-0.03em] text-ink"
        >
          {personalInfo.email}
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={footer.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-7 py-3.5 text-[16px] font-medium text-bg transition-opacity hover:opacity-85"
          >
            {footer.ctaLabel}
          </a>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[16px]">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-u inline-block py-2 text-ink">
                  {l.name} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 md:mt-28 md:gap-12 md:pt-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <h3 className="text-[28px] font-medium leading-tight tracking-[-0.035em] text-ink">
              {contact.heading}
            </h3>
            <p className="mt-4 text-text-2">{contact.description}</p>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

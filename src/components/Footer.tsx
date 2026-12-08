import { STUDIO_INFO } from '../data/studioData';
import { DIRECT_EMAIL_URL, DIRECT_WHATSAPP_URL } from '../utils/enquiry';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#141413] border-t border-[#E4DDD0] dark:border-[#2D2B27] py-14">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E4DDD0] dark:border-[#2D2B27]">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-sm text-[#57524B] dark:text-[#ABA498] leading-relaxed max-w-md">
              {STUDIO_INFO.description}
            </p>
            <p className="font-display italic text-base text-[#9A6F3B] dark:text-[#C6985C]">
              &ldquo;{STUDIO_INFO.tagline}&rdquo;
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#181715] dark:text-[#F5F2EC] mb-4">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#57524B] dark:text-[#ABA498] hover:text-[#9A6F3B] dark:hover:text-[#C6985C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#181715] dark:text-[#F5F2EC] mb-4">
              STUDIO CONTACT
            </h3>
            <div className="space-y-2.5 text-sm text-[#57524B] dark:text-[#ABA498]">
              <p className="font-semibold text-[#181715] dark:text-[#F5F2EC]">
                {STUDIO_INFO.owner} — {STUDIO_INFO.profession}
              </p>
              <p>
                <a
                  href={DIRECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A6F3B] dark:hover:text-[#C6985C] transition-colors tabular-nums"
                >
                  WhatsApp: {STUDIO_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={DIRECT_EMAIL_URL}
                  className="hover:text-[#9A6F3B] dark:hover:text-[#C6985C] transition-colors"
                >
                  Email: {STUDIO_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57524B] dark:text-[#ABA498]">
          <p>
            &copy; {year} {STUDIO_INFO.companyDisplayName}. All rights reserved.
          </p>
          <p>Led by {STUDIO_INFO.owner} · Civil Engineer &amp; Freelance Architectural Designer</p>
        </div>
      </div>
    </footer>
  );
}

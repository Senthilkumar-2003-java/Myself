import FruitStickerFooter from '@/components/ui/fruit-sticker-footer';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <FruitStickerFooter
      headline="Thank You,"
      farewells={['bye!', 'cheers!', 'later!', 'ciao!']}
      lines={[
        'Full Stack Developer & AI Engineer.',
        "Let's build something great together!",
      ]}
      email={personalInfo.email}
      links={[
        { label: 'GitHub', href: personalInfo.githubUrl },
        { label: 'LinkedIn', href: personalInfo.linkedinUrl },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
      ]}
      name="Senthilkumar"
      year={currentYear}
      accent="#FF4D29"
      background="#F4F1EC"
      ink="#141414"
      muted="#5C574F"
      height="82svh"
      onLinkClick={(_label, href) => {
        if (href && href.startsWith('#') && href.length > 1) {
          scrollToSection(href.slice(1));
        }
      }}
      onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    />
  );
}

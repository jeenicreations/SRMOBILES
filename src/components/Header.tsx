import React, { useEffect, useState } from 'react';
import type { SiteCopy } from '../data/translations';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { BrandWordmark, CloseIcon, MenuIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  lang: Language;
  copy: SiteCopy['nav'];
  onChangeLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, copy, onChangeLang }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: '#shop', label: copy.shop },
    { href: '#repairs', label: copy.repairs },
    { href: '#accessories', label: copy.accessories },
    { href: '#about', label: copy.about },
    { href: '#visit', label: copy.visit },
  ];

  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage(lang));

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <div className="container header-inner">
        <a href="#top" className="header-brand" aria-label="SR MOBILES">
          <BrandWordmark />
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'te' ? 'is-active' : ''}`}
              aria-pressed={lang === 'te'}
              onClick={() => onChangeLang('te')}
            >
              తెలుగు
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-header-wa"
          >
            <WhatsAppIcon size={18} />
            <span className="btn-header-wa-text">{copy.whatsappCta}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav-list">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

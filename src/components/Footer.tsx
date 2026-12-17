import React from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import type { SiteCopy } from '../data/translations';
import { BrandWordmark } from './Icons';

interface FooterProps {
  copy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
}

export const Footer: React.FC<FooterProps> = ({ copy, navCopy }) => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <BrandWordmark inverted />
          <p className="footer-tagline">{copy.tagline}</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#shop">{navCopy.shop}</a>
          <a href="#repairs">{navCopy.repairs}</a>
          <a href="#accessories">{navCopy.accessories}</a>
          <a href="#about">{navCopy.about}</a>
          <a href="#visit">{navCopy.visit}</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>{copy.rights}</span>
        <span>
          WhatsApp: {BUSINESS_CONFIG.whatsappDisplay} · {BUSINESS_CONFIG.founderName}
        </span>
      </div>
    </footer>
  );
};

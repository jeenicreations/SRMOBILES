import React from 'react';
import type { SiteCopy } from '../data/translations';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { HeroPhoneStage } from './HeroPhoneStage';
import { MapPinIcon, WhatsAppIcon } from './Icons';

interface HeroProps {
  lang: Language;
  copy: SiteCopy['hero'];
}

export const Hero: React.FC<HeroProps> = ({ lang, copy }) => {
  const generalWaUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage(lang));

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-location">
            <MapPinIcon />
            <span>{copy.location}</span>
          </p>

          <h1 className="hero-headline">{copy.headline}</h1>

          <p className="hero-supporting">{copy.supporting}</p>

          <div className="hero-actions">
            <a href="#shop" className="btn btn-primary">
              {copy.primaryCta}
            </a>
            <a href="#repairs" className="btn btn-secondary">
              {copy.secondaryCta}
            </a>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-wa"
            >
              <WhatsAppIcon size={18} />
              <span>{copy.quickWhatsapp}</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroPhoneStage copy={copy} />
        </div>
      </div>
    </section>
  );
};

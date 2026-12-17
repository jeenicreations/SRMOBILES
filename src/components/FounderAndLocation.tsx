import React, { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import type { SiteCopy } from '../data/translations';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import {
  CheckIcon,
  ClockTowerArc,
  CopyIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons';

interface FounderAndLocationProps {
  lang: Language;
  founderCopy: SiteCopy['founder'];
  visitCopy: SiteCopy['visit'];
}

export const FounderAndLocation: React.FC<FounderAndLocationProps> = ({
  lang,
  founderCopy,
  visitCopy,
}) => {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const generalWaUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage(lang));

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.whatsappDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-HTTPS or restricted clipboards
      const input = document.createElement('input');
      input.value = BUSINESS_CONFIG.whatsappDisplay;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <section id="about" className="section section-founder">
        <div className="container founder-grid">
          <div className="founder-portrait-col">
            <div className="founder-portrait-frame">
              {!portraitFailed ? (
                <img
                  src={BUSINESS_CONFIG.founderPortraitPath}
                  alt={founderCopy.altText}
                  width={400}
                  height={500}
                  className="founder-portrait-img"
                  loading="lazy"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div
                  className="founder-portrait-fallback"
                  role="img"
                  aria-label={founderCopy.altText}
                >
                  <svg
                    width="72"
                    height="72"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect width="64" height="64" rx="14" fill="#0B1424" />
                    <rect
                      x="3"
                      y="3"
                      width="58"
                      height="58"
                      rx="11.5"
                      stroke="#C2CAD6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M26.5 22.5c-1.8-1.4-4.2-2.1-6.9-2.1-4.3 0-7.1 2.2-7.1 5.4 0 3.3 2.5 4.7 6.8 5.6l2.4.5c3.2.7 4.7 1.8 4.7 3.9 0 2.6-2.4 4.3-6.1 4.3-3.1 0-5.8-1.1-7.8-3.1l-2.3 2.9c2.4 2.4 5.9 3.7 10 3.7 6 0 10.1-3.1 10.1-7.9 0-4.1-2.7-6.3-7.6-7.3l-2.4-.5c-2.8-.6-4-1.5-4-3.1 0-1.7 1.6-2.8 4.1-2.8 2.1 0 4 .6 5.4 1.8l1.7-1.3zm8.2-1.8v22.6h3.9v-9.4h4.7l5.3 9.4h4.4l-5.8-10c2.9-.9 4.7-3.1 4.7-6.1 0-4-2.9-6.5-7.7-6.5h-9.5zm3.9 3.4h5.3c2.8 0 4.4 1.3 4.4 3.4 0 2.2-1.6 3.5-4.4 3.5h-5.3v-6.9z"
                      fill="#F6F7FA"
                    />
                    <circle cx="51" cy="14" r="3" fill="#214DCE" />
                  </svg>
                  <span className="fallback-founder-name">{founderCopy.name}</span>
                  <span className="fallback-founder-role">{founderCopy.role}</span>
                </div>
              )}
            </div>
          </div>

          <div className="founder-copy-col">
            <span className="section-eyebrow">{founderCopy.eyebrow}</span>
            <h2 className="section-title">{founderCopy.heading}</h2>

            <div className="founder-identity">
              <p className="founder-name">{founderCopy.name}</p>
              <p className="founder-role">{founderCopy.role}</p>
            </div>

            <blockquote className="founder-bio">“{founderCopy.bio}”</blockquote>
          </div>
        </div>
      </section>

      <section id="visit" className="section section-visit">
        <div className="container">
          <div className="visit-card">
            {/* Subtle repeated clock-tower arc motif */}
            <div className="visit-arc-decor" aria-hidden="true">
              <ClockTowerArc variant="location" />
            </div>

            <div className="visit-content">
              <div className="visit-header">
                <span className="section-eyebrow">{visitCopy.eyebrow}</span>
                <h2 className="section-title">{visitCopy.heading}</h2>
              </div>

              <div className="visit-details-grid">
                <div className="visit-detail-item">
                  <span className="visit-detail-label">{visitCopy.addressLabel}</span>
                  <p className="visit-detail-value">
                    <strong>{BUSINESS_CONFIG.shopName}</strong>
                    <br />
                    {BUSINESS_CONFIG.address[lang]}
                  </p>
                </div>

                <div className="visit-detail-item">
                  <span className="visit-detail-label">{visitCopy.whatsappLabel}</span>
                  <div className="visit-number-row">
                    <span className="visit-wa-number">{BUSINESS_CONFIG.whatsappDisplay}</span>
                    <button
                      type="button"
                      className="btn-copy-inline"
                      onClick={handleCopyNumber}
                    >
                      {copied ? <CheckIcon /> : <CopyIcon />}
                      <span>{copied ? visitCopy.copiedNumber : visitCopy.copyNumber}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="visit-actions">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-whatsapp-action"
                >
                  <WhatsAppIcon size={18} />
                  <span>{visitCopy.chatBtn}</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <MapPinIcon />
                  <span>{visitCopy.mapBtn}</span>
                </a>
              </div>

              <p className="visit-disclaimer">{visitCopy.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

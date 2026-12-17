import React, { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import type { SiteCopy } from '../data/translations';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { CheckIcon, CopyIcon, WhatsAppIcon } from './Icons';

interface MobileStickyBarProps {
  lang: Language;
  copy: SiteCopy['stickyBar'];
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ lang, copy }) => {
  const [copied, setCopied] = useState(false);
  const waUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage(lang));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.whatsappDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = BUSINESS_CONFIG.whatsappDisplay;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mobile-sticky-wa" role="region" aria-label="Quick WhatsApp contact">
      <div className="mobile-sticky-inner">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-sticky-wa-btn"
        >
          <WhatsAppIcon size={18} />
          <span>{copy.whatsappLabel}</span>
        </a>
        <button
          type="button"
          className="mobile-sticky-copy-btn"
          onClick={handleCopy}
          aria-label={copy.copyLabel}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>{copied ? copy.copiedLabel : BUSINESS_CONFIG.whatsappDisplay}</span>
        </button>
      </div>
    </div>
  );
};

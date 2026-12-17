import React, { useState } from 'react';
import { ACCESSORIES } from '../data/repairsAndAccessories';
import type { SiteCopy } from '../data/translations';
import {
  buildAccessoryEnquiryMessage,
  buildWhatsAppUrl,
  type AccessoryId,
  type Language,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

interface AccessoriesSectionProps {
  lang: Language;
  copy: SiteCopy['accessories'];
}

export const AccessoriesSection: React.FC<AccessoriesSectionProps> = ({ lang, copy }) => {
  const [selectedId, setSelectedId] = useState<AccessoryId>('guard');
  const [phoneModel, setPhoneModel] = useState('');

  const draftMessage = buildAccessoryEnquiryMessage(lang, {
    accessory: selectedId,
    model: phoneModel,
  });

  const waUrl = buildWhatsAppUrl(draftMessage);

  return (
    <section id="accessories" className="section section-accessories">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.heading}</h2>
          <p className="section-subtitle">{copy.subheading}</p>
        </div>

        <div className="accessories-grid">
          {ACCESSORIES.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`accessory-card ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="accessory-card-top">
                  <span className="brand-example-tag">{copy.exampleTag}</span>
                  {isSelected && <span className="accessory-selected-pill">{copy.selectedTag}</span>}
                </div>
                <div className="accessory-card-media">
                  <img
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    width={400}
                    height={280}
                    loading="lazy"
                  />
                </div>
                <div className="accessory-card-body">
                  <h3 className="accessory-card-title">{item.title[lang]}</h3>
                  <p className="accessory-card-subtitle">{item.subtitle[lang]}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="accessory-enquiry-bar">
          <div className="accessory-input-wrap">
            <label htmlFor="accessory-phone-model" className="field-label">
              {copy.modelLabel}
            </label>
            <input
              id="accessory-phone-model"
              type="text"
              className="field-control"
              value={phoneModel}
              onChange={(e) => setPhoneModel(e.target.value)}
              placeholder={copy.modelPlaceholder}
            />
          </div>

          <div className="accessory-action-wrap">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-whatsapp-action"
            >
              <WhatsAppIcon size={18} />
              <span>{copy.checkFitBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

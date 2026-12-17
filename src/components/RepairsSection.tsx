import React, { useState } from 'react';
import { REPAIR_CATEGORIES } from '../data/repairsAndAccessories';
import type { SiteCopy } from '../data/translations';
import {
  buildRepairEnquiryMessage,
  buildWhatsAppUrl,
  type Language,
  type RepairIssueId,
} from '../utils/whatsapp';
import { RepairIssueIcon, WhatsAppIcon } from './Icons';

interface RepairsSectionProps {
  lang: Language;
  copy: SiteCopy['repairs'];
}

export const RepairsSection: React.FC<RepairsSectionProps> = ({ lang, copy }) => {
  const [selectedIssue, setSelectedIssue] = useState<RepairIssueId | null>(null);
  const [model, setModel] = useState('');
  const [details, setDetails] = useState('');
  const [showModelError, setShowModelError] = useState(false);
  const [showIssueError, setShowIssueError] = useState(false);

  const draftMessage =
    selectedIssue && model.trim()
      ? buildRepairEnquiryMessage(lang, {
          model: model.trim(),
          issue: selectedIssue,
          details,
        })
      : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!selectedIssue) {
      setShowIssueError(true);
      valid = false;
    } else {
      setShowIssueError(false);
    }

    if (!model.trim()) {
      setShowModelError(true);
      valid = false;
    } else {
      setShowModelError(false);
    }

    if (!valid || !selectedIssue) return;

    const msg = buildRepairEnquiryMessage(lang, {
      model: model.trim(),
      issue: selectedIssue,
      details,
    });
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="repairs" className="section section-repairs">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.heading}</h2>
          <p className="section-subtitle">{copy.subheading}</p>
        </div>

        <form className="repairs-layout" onSubmit={handleSubmit} noValidate>
          <div className="repair-issues-wrap">
            <span className="field-label" id="repair-issue-label">
              {copy.issueGroupLabel} <span aria-hidden="true">*</span>
            </span>
            <div
              className="repair-issue-grid"
              role="group"
              aria-labelledby="repair-issue-label"
            >
              {REPAIR_CATEGORIES.map((cat) => {
                const isSelected = selectedIssue === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`repair-issue-btn ${isSelected ? 'is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedIssue(cat.id);
                      setShowIssueError(false);
                    }}
                  >
                    <span className="repair-issue-icon">
                      <RepairIssueIcon issue={cat.id} />
                    </span>
                    <span className="repair-issue-text">
                      <span className="repair-issue-title">{cat.label[lang]}</span>
                      <span className="repair-issue-hint">{cat.hint[lang]}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            {showIssueError && (
              <p className="field-error" role="alert">
                {copy.errNoIssue}
              </p>
            )}
          </div>

          <div className="repair-form-card">
            <div className="field-group">
              <label htmlFor="repair-model" className="field-label">
                {copy.modelLabel} <span aria-hidden="true">*</span>
              </label>
              <input
                id="repair-model"
                type="text"
                className={`field-control ${showModelError ? 'has-error' : ''}`}
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  if (e.target.value.trim()) setShowModelError(false);
                }}
                placeholder={copy.modelPlaceholder}
                aria-invalid={showModelError}
                aria-describedby={showModelError ? 'repair-model-err' : undefined}
                required
              />
              {showModelError && (
                <p id="repair-model-err" className="field-error" role="alert">
                  {copy.errNoModel}
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="repair-details" className="field-label">
                {copy.detailsLabel}
              </label>
              <textarea
                id="repair-details"
                className="field-control field-textarea"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={copy.detailsPlaceholder}
              />
            </div>

            {draftMessage && (
              <div className="draft-preview-box">
                <span className="draft-preview-label">{copy.draftPreviewLabel}</span>
                <p className="draft-preview-text">{draftMessage}</p>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-whatsapp-action btn-full">
              <WhatsAppIcon size={18} />
              <span>{copy.submitBtn}</span>
            </button>

            <p className="repair-disclaimer">{copy.disclaimer}</p>
          </div>
        </form>
      </div>
    </section>
  );
};

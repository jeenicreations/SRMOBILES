import React, { useMemo, useRef, useState } from 'react';
import { BRANDS, BUDGET_PRESETS, STORAGE_OPTIONS, type BrandOption } from '../data/brands';
import { CONFIRMED_STOCK, type StockItem } from '../data/inventory';
import type { SiteCopy } from '../data/translations';
import {
  buildPhoneEnquiryMessage,
  buildWhatsAppUrl,
  formatRupeeBudget,
  type Language,
} from '../utils/whatsapp';
import { CloseIcon, SearchIcon, WhatsAppIcon } from './Icons';

interface ShopSectionProps {
  lang: Language;
  copy: SiteCopy['shop'];
}

export const ShopSection: React.FC<ShopSectionProps> = ({ lang, copy }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllBrands, setShowAllBrands] = useState(false);

  // Compact enquiry panel state (preserved across language switches & WhatsApp visits)
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelMode, setPanelMode] = useState<'brand' | 'budget'>('brand');
  const [selectedBrandId, setSelectedBrandId] = useState<string>('apple');
  const [customBrand, setCustomBrand] = useState('');
  const [modelInput, setModelInput] = useState('');
  const [storage, setStorage] = useState('');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const [showNeedInputError, setShowNeedInputError] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleBrands = useMemo(() => {
    if (normalizedQuery) {
      return BRANDS.filter((b) => {
        if (b.id === 'other') return false;
        const nameMatch = b.name.toLowerCase().includes(normalizedQuery);
        const keywordMatch = b.keywords.some((kw) => kw.includes(normalizedQuery) || normalizedQuery.includes(kw));
        return nameMatch || keywordMatch;
      });
    }
    if (showAllBrands) {
      return BRANDS;
    }
    // Prominent 7 brands + "Other brand" for balanced 2x4 / 4x2 grid
    return BRANDS.filter((b) => b.featured || b.id === 'other');
  }, [normalizedQuery, showAllBrands]);

  const activeBrand: BrandOption | undefined = useMemo(
    () => (panelMode === 'brand' ? BRANDS.find((b) => b.id === selectedBrandId) : undefined),
    [panelMode, selectedBrandId],
  );

  const focusPanel = () => {
    window.requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleSelectBrand = (brand: BrandOption) => {
    setPanelMode('brand');
    setSelectedBrandId(brand.id);
    setShowNeedInputError(false);
    // If user typed a specific model in the search bar (e.g. "iPhone 13"), prefill it cleanly
    const q = searchQuery.trim();
    if (q && q.toLowerCase() !== brand.name.toLowerCase() && !brand.name.toLowerCase().includes(q.toLowerCase())) {
      setModelInput(q);
    }
    setPanelOpen(true);
    focusPanel();
  };

  const handleAskTypedModel = () => {
    setPanelMode('brand');
    setSelectedBrandId('other');
    setCustomBrand('');
    setModelInput(searchQuery.trim());
    setShowNeedInputError(false);
    setPanelOpen(true);
    focusPanel();
  };

  const handleOpenBudgetShortcut = () => {
    setPanelMode('budget');
    setShowNeedInputError(false);
    setPanelOpen(true);
    focusPanel();
  };

  const draftMessage = useMemo(() => {
    return buildPhoneEnquiryMessage(lang, {
      brandName: panelMode === 'brand' && activeBrand?.id !== 'other' ? activeBrand?.name : '',
      customBrand: panelMode === 'brand' && activeBrand?.id === 'other' ? customBrand : '',
      model: modelInput,
      storage,
      budget,
      notes,
    });
  }, [lang, panelMode, activeBrand, customBrand, modelInput, storage, budget, notes]);

  const canSendPhoneEnquiry = Boolean(
    (panelMode === 'brand' && activeBrand && activeBrand.id !== 'other') ||
      customBrand.trim() ||
      modelInput.trim() ||
      budget.trim(),
  );

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSendPhoneEnquiry) {
      setShowNeedInputError(true);
      return;
    }
    setShowNeedInputError(false);
    window.open(buildWhatsAppUrl(draftMessage), '_blank', 'noopener,noreferrer');
  };

  const buildStockWhatsappUrl = (item: StockItem) => {
    const msg = buildPhoneEnquiryMessage(lang, {
      brandName: item.brand,
      model: item.model,
      storage: item.storage,
      budget: item.priceInr ? String(item.priceInr) : '',
    });
    return buildWhatsAppUrl(msg);
  };

  return (
    <section id="shop" className="section section-shop">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{copy.eyebrow}</span>
          <h2 className="section-title">{copy.heading}</h2>
          <p className="section-subtitle">{copy.subheading}</p>
        </div>

        {/* Confirmed in-store stock (renders only when owner supplies verified stock records) */}
        {CONFIRMED_STOCK.length > 0 && (
          <div className="confirmed-stock-block">
            <div className="confirmed-stock-head">
              <div>
                <h3 className="confirmed-stock-title">{copy.confirmedStockTitle}</h3>
                <p className="confirmed-stock-note">{copy.confirmedStockNote}</p>
              </div>
            </div>
            <div className="confirmed-stock-grid">
              {CONFIRMED_STOCK.map((item) => (
                <article key={item.id} className="stock-card">
                  {item.photo && (
                    <div className="stock-card-media">
                      <img
                        src={item.photo}
                        alt={`${item.brand} ${item.model}`}
                        width={320}
                        height={240}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="stock-card-body">
                    <span className="stock-card-brand">{item.brand}</span>
                    <h4 className="stock-card-model">{item.model}</h4>
                    <dl className="stock-card-specs">
                      {item.storage && (
                        <div>
                          <dt>{copy.storageLabel}</dt>
                          <dd>{item.storage}</dd>
                        </div>
                      )}
                      {(item.condition || item.conditionTe) && (
                        <div>
                          <dt>Condition</dt>
                          <dd>{lang === 'te' && item.conditionTe ? item.conditionTe : item.condition}</dd>
                        </div>
                      )}
                      {typeof item.priceInr === 'number' && (
                        <div>
                          <dt>Price</dt>
                          <dd className="stock-price">{formatRupeeBudget(String(item.priceInr))}</dd>
                        </div>
                      )}
                    </dl>
                    {item.notes && <p className="stock-card-notes">{item.notes}</p>}
                    <a
                      href={buildStockWhatsappUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <WhatsAppIcon size={16} />
                      <span>{copy.confirmedStockAsk}</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Search + Budget shortcut bar */}
        <div className="shop-toolbar">
          <div className="search-field-wrap">
            <label htmlFor="brand-model-search" className="sr-only">
              {copy.searchLabel}
            </label>
            <span className="search-icon-slot">
              <SearchIcon />
            </span>
            <input
              id="brand-model-search"
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label={copy.clearSearch}
              >
                {copy.clearSearch}
              </button>
            )}
          </div>

          <button
            type="button"
            className="btn btn-budget-shortcut"
            onClick={handleOpenBudgetShortcut}
          >
            {copy.budgetShortcut}
          </button>
        </div>

        {/* Compact inline enquiry panel */}
        {panelOpen && (
          <div
            ref={panelRef}
            className="enquiry-panel"
            role="region"
            aria-label={panelMode === 'budget' ? copy.panelBudgetTitle : copy.panelTitle}
          >
            <div className="enquiry-panel-header">
              <div>
                <h3 className="enquiry-panel-title">
                  {panelMode === 'budget' ? copy.panelBudgetTitle : copy.panelTitle}
                </h3>
                <p className="enquiry-panel-note">{copy.shopConfirmNote}</p>
              </div>
              <button
                type="button"
                className="panel-close-btn"
                aria-label={copy.panelClose}
                onClick={() => setPanelOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <form className="enquiry-form" onSubmit={handleSubmitEnquiry} noValidate>
              <div className="enquiry-fields-grid">
                <div className="field-group">
                  <label htmlFor="enquiry-brand" className="field-label">
                    {copy.brandLabel}
                  </label>
                  <select
                    id="enquiry-brand"
                    className="field-control"
                    value={panelMode === 'budget' ? '' : selectedBrandId}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        setPanelMode('budget');
                      } else {
                        setPanelMode('brand');
                        setSelectedBrandId(val);
                      }
                      setShowNeedInputError(false);
                    }}
                  >
                    <option value="">{copy.budgetShortcut}</option>
                    {BRANDS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {lang === 'te' ? b.nameTe : b.name}
                      </option>
                    ))}
                  </select>
                </div>

                {panelMode === 'brand' && selectedBrandId === 'other' && (
                  <div className="field-group">
                    <label htmlFor="enquiry-custom-brand" className="field-label">
                      {copy.customBrandLabel}
                    </label>
                    <input
                      id="enquiry-custom-brand"
                      type="text"
                      className="field-control"
                      value={customBrand}
                      onChange={(e) => {
                        setCustomBrand(e.target.value);
                        setShowNeedInputError(false);
                      }}
                      placeholder={copy.customBrandPlaceholder}
                    />
                  </div>
                )}

                <div className="field-group">
                  <label htmlFor="enquiry-model" className="field-label">
                    {copy.modelLabel}
                  </label>
                  <input
                    id="enquiry-model"
                    type="text"
                    className="field-control"
                    value={modelInput}
                    onChange={(e) => {
                      setModelInput(e.target.value);
                      setShowNeedInputError(false);
                    }}
                    placeholder={
                      activeBrand ? activeBrand.modelPlaceholder[lang] : copy.modelPlaceholder
                    }
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="enquiry-budget" className="field-label">
                    {copy.budgetLabel}
                  </label>
                  <input
                    id="enquiry-budget"
                    type="text"
                    inputMode="numeric"
                    className="field-control"
                    value={budget}
                    onChange={(e) => {
                      setBudget(e.target.value);
                      setShowNeedInputError(false);
                    }}
                    placeholder={copy.budgetPlaceholder}
                  />
                  <div className="chip-row" aria-label={copy.budgetLabel}>
                    {BUDGET_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`chip-btn ${budget.replace(/[₹,\s]/g, '') === preset ? 'is-selected' : ''}`}
                        onClick={() => {
                          setBudget(preset);
                          setShowNeedInputError(false);
                        }}
                      >
                        {formatRupeeBudget(preset)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">{copy.storageLabel}</span>
                <div className="chip-row" role="group" aria-label={copy.storageLabel}>
                  <button
                    type="button"
                    className={`chip-btn ${storage === '' ? 'is-selected' : ''}`}
                    onClick={() => setStorage('')}
                  >
                    {copy.storageAny}
                  </button>
                  {STORAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`chip-btn ${storage === opt ? 'is-selected' : ''}`}
                      onClick={() => setStorage(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="enquiry-notes" className="field-label">
                  {copy.notesLabel}
                </label>
                <input
                  id="enquiry-notes"
                  type="text"
                  className="field-control"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                />
              </div>

              {showNeedInputError && (
                <p className="field-error" role="alert">
                  {copy.validationNeedInput}
                </p>
              )}

              <div className="draft-preview-box">
                <span className="draft-preview-label">{copy.draftPreviewLabel}</span>
                <p className="draft-preview-text">{draftMessage}</p>
              </div>

              <div className="enquiry-submit-row">
                <button type="submit" className="btn btn-primary btn-whatsapp-action">
                  <WhatsAppIcon size={18} />
                  <span>{copy.checkWhatsappBtn}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Illustrative brand gallery */}
        <p className="example-gallery-note">{copy.exampleSectionNote}</p>

        {visibleBrands.length > 0 ? (
          <div id="brand-gallery-grid" className="brand-grid">
            {visibleBrands.map((brand) => {
              const isSelected =
                panelOpen && panelMode === 'brand' && selectedBrandId === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  className={`brand-card ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectBrand(brand)}
                >
                  <span className="brand-example-tag">{copy.exampleBadge}</span>
                  <div className="brand-card-media">
                    <img
                      src={brand.image}
                      alt={brand.imageAlt[lang]}
                      width={240}
                      height={280}
                      loading="lazy"
                    />
                  </div>
                  <div className="brand-card-info">
                    <span className="brand-card-name">
                      {lang === 'te' ? brand.nameTe : brand.name}
                    </span>
                    <span className="brand-card-family">{brand.familyLabel[lang]}</span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="no-match-box" role="status">
            <h3 className="no-match-title">{copy.noMatchTitle}</h3>
            <p className="no-match-body">
              {copy.noMatchBody} <strong>“{searchQuery.trim()}”</strong>
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAskTypedModel}
            >
              <WhatsAppIcon size={18} />
              <span>{copy.askAboutTyped}</span>
            </button>
          </div>
        )}

        {!normalizedQuery && (
          <div className="brand-expand-row">
            <button
              type="button"
              className="btn btn-secondary"
              aria-expanded={showAllBrands}
              aria-controls="brand-gallery-grid"
              onClick={() => setShowAllBrands((prev) => !prev)}
            >
              {showAllBrands ? copy.showFeaturedBrands : copy.showAllBrands}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

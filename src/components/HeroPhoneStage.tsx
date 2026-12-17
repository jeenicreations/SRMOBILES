import React, { Suspense, useCallback, useEffect, useState } from 'react';
import type { SiteCopy } from '../data/translations';
import { ClockTowerArc } from './Icons';
import type { PhoneFacing } from './PhoneShowcase3D';

const PhoneShowcase3D = React.lazy(() => import('./PhoneShowcase3D'));

interface HeroPhoneStageProps {
  copy: SiteCopy['hero'];
}

function shouldUseInteractive3D(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (nav.connection?.saveData) {
      return false;
    }
    if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 2) {
      return false;
    }
    if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) {
      return false;
    }
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export const HeroPhoneStage: React.FC<HeroPhoneStageProps> = ({ copy }) => {
  const [facing, setFacing] = useState<PhoneFacing>('back');
  const [can3D, setCan3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const [has3DError, setHas3DError] = useState(false);

  useEffect(() => {
    setCan3D(shouldUseInteractive3D());
  }, []);

  const handleReady = useCallback(() => {
    setIs3DReady(true);
  }, []);

  const handleError = useCallback(() => {
    setHas3DError(true);
    setCan3D(false);
  }, []);

  const show3D = can3D && !has3DError;
  const posterSrc =
    facing === 'front' ? '/images/hero-phone-front.svg' : '/images/hero-phone-back.svg';

  return (
    <div className="hero-stage">
      {/* Understated brushed-metal clock tower arc behind the handset */}
      <ClockTowerArc variant="hero" />

      <div className="hero-phone-viewport">
        {/* Sharp static local poster shown immediately and used as fallback */}
        <img
          src={posterSrc}
          alt={copy.staticNote}
          width={360}
          height={480}
          className={`hero-phone-poster ${show3D && is3DReady ? 'is-hidden' : ''}`}
          decoding="async"
        />

        {show3D && (
          <Suspense fallback={null}>
            <PhoneShowcase3D
              facing={facing}
              onFacingChange={setFacing}
              onReady={handleReady}
              onError={handleError}
              viewerLabel={copy.viewerLabel}
            />
          </Suspense>
        )}

        {/* Ground contact shadow under the handset */}
        <div className="hero-phone-shadow" aria-hidden="true" />
      </div>

      <div className="hero-phone-controls">
        <div className="phone-view-toggle" role="group" aria-label={copy.viewerLabel}>
          <button
            type="button"
            className={`view-btn ${facing === 'front' ? 'is-active' : ''}`}
            aria-pressed={facing === 'front'}
            onClick={() => setFacing('front')}
          >
            {copy.frontBtn}
          </button>
          <button
            type="button"
            className={`view-btn ${facing === 'back' ? 'is-active' : ''}`}
            aria-pressed={facing === 'back'}
            onClick={() => setFacing('back')}
          >
            {copy.backBtn}
          </button>
        </div>

        <span className="drag-hint">
          {show3D && is3DReady ? copy.dragHint : copy.staticNote}
        </span>
      </div>
    </div>
  );
};

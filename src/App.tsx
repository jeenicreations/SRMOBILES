import React, { useEffect, useState } from 'react';
import { AccessoriesSection } from './components/AccessoriesSection';
import { Footer } from './components/Footer';
import { FounderAndLocation } from './components/FounderAndLocation';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { RepairsSection } from './components/RepairsSection';
import { ShopSection } from './components/ShopSection';
import { TRANSLATIONS } from './data/translations';
import type { Language } from './utils/whatsapp';

const LANG_STORAGE_KEY = 'sr_mobiles_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'te' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === 'te' ? 'te' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const copy = TRANSLATIONS[lang];

  return (
    <div className="site-shell">
      <Header lang={lang} copy={copy.nav} onChangeLang={setLang} />

      <main id="main-content">
        <Hero lang={lang} copy={copy.hero} />
        <ShopSection lang={lang} copy={copy.shop} />
        <RepairsSection lang={lang} copy={copy.repairs} />
        <AccessoriesSection lang={lang} copy={copy.accessories} />
        <FounderAndLocation
          lang={lang}
          founderCopy={copy.founder}
          visitCopy={copy.visit}
        />
      </main>

      <Footer copy={copy.footer} navCopy={copy.nav} />
      <MobileStickyBar lang={lang} copy={copy.stickyBar} />
    </div>
  );
};

export default App;

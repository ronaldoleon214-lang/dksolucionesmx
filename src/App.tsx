import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { KpaxSection } from './components/KpaxSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { QuoteSection } from './components/QuoteSection';
import { Reveal } from './components/Reveal';
import { RentCalculator } from './components/RentCalculator';
import { ProductsCatalog } from './components/ProductsCatalog';
import { ProductsTeaser } from './components/ProductsTeaser';
import { ServiceIncludesSection } from './components/ServiceIncludesSection';
import { ServicesSection } from './components/ServicesSection';

const QUOTE_STORAGE_KEY = 'dk-quote-skus';
const isProductsPage = window.location.pathname.replace(/\/+$/, '') === '/productos';

function loadStoredSkus(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(QUOTE_STORAGE_KEY) ?? '{}') as Record<string, number>;
  } catch {
    return {};
  }
}

export function App() {
  const [selectedService, setSelectedService] = useState(
    isProductsPage ? 'Venta de equipos nuevos y seminuevos' : 'Renta de equipos multifuncionales',
  );
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [selectedSkus, setSelectedSkus] = useState<Record<string, number>>(loadStoredSkus);

  useEffect(() => {
    sessionStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(selectedSkus));
  }, [selectedSkus]);

  useEffect(() => {
    if (isProductsPage) document.title = 'Equipos y consumibles | DK Soluciones';
    const hash = window.location.hash.slice(1);
    if (hash && !isProductsPage) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
  }, []);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const quoteCount = Object.values(selectedSkus).reduce((acc, qty) => acc + qty, 0);

  function handleAddProduct(product: { sku: string }) {
    setSelectedSkus((prev) => ({
      ...prev,
      [product.sku]: (prev[product.sku] ?? 0) + 1,
    }));
  }

  function handleUpdateQty(sku: string, delta: number) {
    setSelectedSkus((prev) => {
      const nextQty = (prev[sku] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[sku];
        return copy;
      }
      return { ...prev, [sku]: nextQty };
    });
  }

  function handleClearSkus() {
    setSelectedSkus({});
  }

  function handleSelectPlan(service: string, notes: string) {
    setSelectedService(service);
    setPrefilledNotes(notes);
  }

  return (
    <div className="min-h-screen bg-white text-[#0c131f]">
      <Navbar quoteCount={quoteCount} />
      <main>
        {isProductsPage ? (
          <>
            <section className="bg-[#0c131f] py-10 text-white sm:py-12">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <a href="/" className="text-xs font-semibold text-[#8ba5d2] hover:text-white">
                  ← Volver al inicio
                </a>
                <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                  Equipos y consumibles
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[#d1dbed] sm:text-base">
                  Multifuncionales nuevos y seminuevos, tóner y tintas. Agrega lo que necesites y
                  te enviamos tu cotización.
                </p>
              </div>
            </section>
            <ProductsCatalog selectedSkus={selectedSkus} onAddProduct={handleAddProduct} />
          </>
        ) : (
          <>
            <Hero />
            <Reveal>
              <RentCalculator onSelectPlan={handleSelectPlan} />
            </Reveal>
            <Reveal>
              <ServicesSection onSelectService={setSelectedService} />
            </Reveal>
            <Reveal>
              <ServiceIncludesSection />
            </Reveal>
            <Reveal>
              <ProductsTeaser />
            </Reveal>
            <Reveal>
              <KpaxSection />
            </Reveal>
            <Reveal>
              <AboutSection />
            </Reveal>
          </>
        )}
        <Reveal>
          <QuoteSection
            selectedService={selectedService}
            onChangeService={setSelectedService}
            prefilledNotes={prefilledNotes}
            selectedSkus={selectedSkus}
            onUpdateQty={handleUpdateQty}
            onClearSkus={handleClearSkus}
          />
        </Reveal>
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;

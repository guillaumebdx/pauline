import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { products } from './data/products';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AutresProduits from './components/AutresProduits';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function App() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [gender, setGender] = useState('all');
  const [gamme, setGamme] = useState('all');
  const [famille, setFamille] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const debounceRef = useRef(null);

  const handleSearch = useCallback((value) => {
    setSearch(value);
    if (value.trim()) {
      setGender('all');
      setGamme('all');
      setFamille('all');
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(value);
    }, 200);
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(debouncedSearch.trim());

    return products.filter((p) => {
      if (gender !== 'all' && p.gender !== gender) return false;
      if (gamme !== 'all' && p.gamme !== gamme) return false;
      if (famille !== 'all' && p.famille !== famille) return false;

      if (q) {
        const haystack = normalize(
          [
            p.ref,
            p.name,
            p.famille,
            p.inspiration,
            ...(p.correspondances || []),
            ...(p.facettes || []),
          ].join(' ')
        );
        return haystack.includes(q);
      }

      return true;
    });
  }, [debouncedSearch, gender, gamme, famille]);

  const familleOptions = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (gender !== 'all' && p.gender !== gender) return;
      if (gamme !== 'all' && p.gamme !== gamme) return;
      set.add(p.famille);
    });
    return [...set].sort();
  }, [gender, gamme]);

  useEffect(() => {
    if (famille !== 'all' && !familleOptions.includes(famille)) {
      setFamille('all');
    }
  }, [familleOptions, famille]);

  return (
    <div className="min-h-screen bg-[#0F0F10]">
      <Header />

      <main className="max-w-6xl mx-auto px-6 pt-12 pb-24">
        <div className="space-y-8 mb-16">
          <SearchBar value={search} onChange={handleSearch} />
          <FilterBar
            gender={gender}
            onGenderChange={setGender}
            gamme={gamme}
            onGammeChange={setGamme}
            familleOptions={familleOptions}
            famille={famille}
            onFamilleChange={setFamille}
            resultCount={filtered.length}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-3xl text-[#C6A75E]/60 mb-3">Aucun résultat</p>
            <p className="text-sm text-[#B8B4AA]/40">
              Essayez avec d'autres termes ou modifiez les filtres.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.ref}
                product={product}
                index={i}
                onClick={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </main>

      <AutresProduits />
      <ContactSection />
      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 flex items-center justify-center rounded-full bg-[#C6A75E] text-[#0F0F10] shadow-lg hover:bg-[#E7C98F] transition-colors cursor-pointer"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;

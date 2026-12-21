import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { INITIAL_PRODUCTS } from './data/initialProducts.ts';
import { CATEGORY_FILTERS } from './types.ts';
import type { CartItem, FilterOption, Product } from './types.ts';
import { AnnouncementTopBar } from './components/AnnouncementTopBar.tsx';
import { Header } from './components/Header.tsx';
import { DynamicProductCarousel } from './components/DynamicProductCarousel.tsx';
import { InfiniteMarqueeProductsBar } from './components/InfiniteMarqueeProductsBar.tsx';
import { AnimatedBenefitsBanner } from './components/AnimatedBenefitsBanner.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { CategoryFilterBar } from './components/CategoryFilterBar.tsx';
import { BenefitsBar } from './components/BenefitsBar.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ProductDetailModal } from './components/ProductDetailModal.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CustomBannerCarousel } from './components/CustomBannerCarousel.tsx';
import type { PromoBannerItem } from './components/ImageBannerManager.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';
import { Footer } from './components/Footer.tsx';
import {
  PersonalizationBanner,
  PersonalizationPopup,
} from './components/PersonalizationSectionAndPopup.tsx';
import { TrustAndStorySections } from './components/TrustAndStorySections.tsx';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton.tsx';
import {
  getLocalProducts,
  getLocalBanners,
  getLocalFounderPhoto,
  getLocalInstitutionalBanner,
  fetchStoreProducts,
  fetchStoreBanners,
  fetchStoreFounderPhoto,
  fetchStoreInstitutionalBanner,
  saveLocalProducts,
  saveLocalBanners,
  saveLocalFounderPhoto,
  saveLocalInstitutionalBanner,
} from './services/storeSync.ts';

const CART_STORAGE_KEY = 'thalita_criativa_cart_v2';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function matchesCategoryFilter(product: Product, filter: FilterOption): boolean {
  if (filter === 'TODOS' || filter === 'Todos os Produtos') return true;

  const normCat = normalizeText(product.category);

  if (filter === 'ALFABETIZAÇÃO') {
    return (
      normCat.includes('alfabetiz') ||
      normalizeText(product.name).includes('alfabetiz') ||
      normalizeText(product.name).includes('letras')
    );
  }
  if (filter === 'AUTISMO / TEA') {
    return (
      normCat.includes('tea') ||
      normCat.includes('autis') ||
      normalizeText(product.name).includes('tea') ||
      normalizeText(product.name).includes('autismo') ||
      normalizeText(product.name).includes('pecs') ||
      normalizeText(product.name).includes('musical') ||
      normalizeText(product.name).includes('opostos')
    );
  }
  if (filter === 'ROTINA VISUAL') {
    return (
      normCat.includes('rotina') ||
      normalizeText(product.name).includes('rotina') ||
      normalizeText(product.name).includes('quadro')
    );
  }
  if (filter === 'COORDENAÇÃO MOTORA') {
    return (
      normCat.includes('motora') ||
      normalizeText(product.name).includes('motora') ||
      normalizeText(product.name).includes('grafomotor') ||
      normalizeText(product.name).includes('areia')
    );
  }
  if (filter === 'PAREAMENTO') {
    return (
      normCat.includes('pareamento') ||
      normalizeText(product.name).includes('pareamento') ||
      normalizeText(product.name).includes('associacao')
    );
  }
  if (filter === 'CORES E FORMAS') {
    return (
      normCat.includes('cores') ||
      normCat.includes('formas') ||
      normalizeText(product.name).includes('cores') ||
      normalizeText(product.name).includes('formas') ||
      normalizeText(product.name).includes('quebra-cabeca') ||
      normalizeText(product.name).includes('numeros')
    );
  }
  if (filter === 'VIDA DIÁRIA (AVDs)') {
    return (
      normCat.includes('vida diaria') ||
      normCat.includes('avd') ||
      normalizeText(product.name).includes('vida diaria') ||
      normalizeText(product.name).includes('avds') ||
      normalizeText(product.name).includes('ambientes')
    );
  }
  if (filter === 'INGLÊS LÚDICO') {
    return (
      normCat.includes('ingles') ||
      normalizeText(product.name).includes('ingles')
    );
  }
  if (filter === 'MATERIAIS EM PDF') {
    return (
      normCat.includes('pdf') ||
      normalizeText(product.name).includes('pdf') ||
      normalizeText(product.finishDetails).includes('pdf')
    );
  }

  return normCat === normalizeText(filter);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [products, setProducts] = useState<Product[]>(() => getLocalProducts());
  const [banners, setBanners] = useState<PromoBannerItem[]>(() => getLocalBanners());
  const [founderPhoto, setFounderPhoto] = useState<string | null>(() => getLocalFounderPhoto());
  const [institutionalBanner, setInstitutionalBanner] = useState<string | null>(() =>
    getLocalInstitutionalBanner()
  );
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage error
    }
    return [];
  });

  const catalogRef = useRef<HTMLElement | null>(null);

  const handleSyncStore = async () => {
    try {
      const [fetchedProducts, fetchedBanners, fetchedFounderPhoto, fetchedInstitutionalBanner] =
        await Promise.all([
          fetchStoreProducts(),
          fetchStoreBanners(),
          fetchStoreFounderPhoto(),
          fetchStoreInstitutionalBanner(),
        ]);
      if (Array.isArray(fetchedProducts) && fetchedProducts.length > 0) {
        setProducts(fetchedProducts);
        saveLocalProducts(fetchedProducts);
      }
      if (Array.isArray(fetchedBanners)) {
        setBanners(fetchedBanners);
        saveLocalBanners(fetchedBanners);
      }
      if (fetchedFounderPhoto !== undefined) {
        setFounderPhoto(fetchedFounderPhoto);
        saveLocalFounderPhoto(fetchedFounderPhoto);
      }
      if (fetchedInstitutionalBanner !== undefined) {
        setInstitutionalBanner(fetchedInstitutionalBanner);
        saveLocalInstitutionalBanner(fetchedInstitutionalBanner);
      }
    } catch (err) {
      console.warn('Store sync warning:', err);
    }
  };

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let active = true;
    handleSyncStore();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage error
    }
  }, [cartItems]);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAdminRoute = pathname.startsWith('/admin');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORY_FILTERS) {
      counts[cat] = 0;
    }
    for (const prod of products) {
      for (const cat of CATEGORY_FILTERS) {
        if (matchesCategoryFilter(prod, cat)) {
          counts[cat] = (counts[cat] || 0) + 1;
        }
      }
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return products.filter((product) => {
      const matchesCategory = matchesCategoryFilter(product, selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        normalizeText(product.name).includes(q) ||
        normalizeText(product.category).includes(q) ||
        normalizeText(product.description).includes(q)
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const handleAddToCart = (product: Product, childName?: string) => {
    const normalizedChild = childName?.trim() || '';
    const cartItemId = `${product.id}__${normalizedChild.toLowerCase()}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          product,
          quantity: 1,
          ...(normalizedChild ? { childName: normalizedChild } : {}),
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleExploreCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#3E2F26]">
      <AnnouncementTopBar />
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdminRoute={isAdminRoute}
        onNavigateHome={() => navigate('/')}
      />

      {isAdminRoute ? (
        <AdminPanel
          products={products}
          onProductsUpdated={(updated) => {
            setProducts(updated);
            saveLocalProducts(updated);
          }}
          banners={banners}
          onBannersUpdated={(updated) => {
            setBanners(updated);
            saveLocalBanners(updated);
          }}
          founderPhoto={founderPhoto}
          onFounderPhotoUpdated={(url) => {
            setFounderPhoto(url);
            saveLocalFounderPhoto(url);
          }}
          institutionalBanner={institutionalBanner}
          onInstitutionalBannerUpdated={(url) => {
            setInstitutionalBanner(url);
            saveLocalInstitutionalBanner(url);
          }}
          onBackToStore={() => navigate('/')}
          onSyncStore={handleSyncStore}
        />
      ) : (
        <main className="flex-1">
          {/* Carrossel de Categorias Circulares logo abaixo do cabeçalho */}
          <CategoryFilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            totalCount={products.length}
          />

          {/* Faixa Contínua de Produtos no Topo (Marquee Infinito de Ponta a Ponta) */}
          <InfiniteMarqueeProductsBar
            products={products}
            onViewDetails={setSelectedProduct}
          />

          {/* Faixa de Benefícios com ícones finos */}
          <BenefitsBar />

          {/* Faixa Animada de 3 Banners Visuais de Entrega e Benefícios */}
          <AnimatedBenefitsBanner />

          {/* Banner Principal / Carrossel de Banners Personalizados */}
          {banners.length > 0 ? (
            <CustomBannerCarousel banners={banners} />
          ) : (
            <HeroBanner
              onExploreCatalog={handleExploreCatalog}
              founderPhoto={founderPhoto}
              institutionalBanner={institutionalBanner}
            />
          )}

          {/* Carrossel Dinâmico de Produtos Reais Passando Automaticamente */}
          <DynamicProductCarousel
            products={products}
            onAddToCart={(p) => handleAddToCart(p)}
            onViewDetails={setSelectedProduct}
          />

          {/* Grade de Produtos */}
          <section
            ref={catalogRef}
            aria-label="Catálogo de recursos pedagógicos"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 sm:mb-8 pb-3 border-b border-[#FFB36B]/20">
              <div>
                <h2 className="font-['Fredoka'] text-2xl sm:text-3xl font-bold text-[#3E2F26]">
                  {selectedCategory === 'TODOS' || selectedCategory === 'Todos os Produtos'
                    ? 'Todos os Recursos Pedagógicos'
                    : selectedCategory}
                </h2>
                <p className="font-['Nunito'] text-xs sm:text-sm text-[#7A685D] mt-0.5 tabular-nums">
                  Exibindo {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'recurso' : 'recursos'}
                  {searchQuery.trim() ? ` para "${searchQuery.trim()}"` : ''}
                </p>
              </div>

              {(selectedCategory !== 'TODOS' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('TODOS');
                    setSearchQuery('');
                  }}
                  className="self-start sm:self-auto text-xs sm:text-sm font-['Fredoka'] font-bold text-[#FF85B3] hover:underline cursor-pointer"
                >
                  Mostrar todos os recursos
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-16 px-4 text-center rounded-3xl bg-[#FFFFFF] border-2 border-[#FFB36B]/20 shadow-xs">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#FFF0F6] border border-[#FF85B3]/30 flex items-center justify-center text-[#FF85B3] mb-3">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-['Fredoka'] text-base font-bold text-[#3E2F26]">
                  Nenhum recurso encontrado
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#7A685D] max-w-md mx-auto font-['Nunito']">
                  Não encontramos materiais com os filtros selecionados. Tente outro termo ou veja todas as categorias pedagógicas.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('TODOS');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold cursor-pointer transition-all shadow-xs"
                >
                  Ver todos os recursos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p)}
                    onViewDetails={setSelectedProduct}
                  />
                ))}
              </div>
            )}
          </section>

          <PersonalizationBanner />
          <TrustAndStorySections
            founderPhoto={founderPhoto}
            institutionalBanner={institutionalBanner}
          />
        </main>
      )}

      <Footer onNavigateAdmin={() => navigate('/admin')} />

      {!isAdminRoute && <FloatingWhatsAppButton />}
      <PersonalizationPopup disabled={isAdminRoute} />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

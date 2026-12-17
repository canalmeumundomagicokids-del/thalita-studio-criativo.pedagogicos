import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { INITIAL_PRODUCTS } from './data/initialProducts.ts';
import { SKILL_CATEGORIES } from './types.ts';
import type { CartItem, FilterOption, Product } from './types.ts';
import { Header } from './components/Header.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { CategoryFilterBar } from './components/CategoryFilterBar.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ProductDetailModal } from './components/ProductDetailModal.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';
import { Footer } from './components/Footer.tsx';
import {
  PersonalizationBanner,
  PersonalizationPopup,
} from './components/PersonalizationSectionAndPopup.tsx';
import { TrustAndStorySections } from './components/TrustAndStorySections.tsx';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton.tsx';

const CART_STORAGE_KEY = 'thalita_criativa_cart_v1';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('Todos os Produtos');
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
      // ignore invalid storage
    }
    return [];
  });

  const catalogRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // Initial catalog already populated immediately
      });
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
    for (const cat of SKILL_CATEGORIES) {
      counts[cat] = 0;
    }
    for (const prod of products) {
      counts[prod.category] = (counts[prod.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos os Produtos' || product.category === selectedCategory;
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
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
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
          onProductsUpdated={setProducts}
          onBackToStore={() => navigate('/')}
        />
      ) : (
        <main className="flex-1">
          <HeroBanner onExploreCatalog={handleExploreCatalog} />

          <CategoryFilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            totalCount={products.length}
            categoryCounts={categoryCounts}
          />

          <section
            ref={catalogRef}
            aria-label="Vitrine de recursos pedagógicos"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedCategory === 'Todos os Produtos'
                    ? 'Todos os Recursos Pedagógicos'
                    : selectedCategory}
                </h2>
                <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
                  Exibindo {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'recurso' : 'recursos'}
                  {searchQuery.trim() ? ` para "${searchQuery.trim()}"` : ''}
                </p>
              </div>

              {(selectedCategory !== 'Todos os Produtos' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todos os Produtos');
                    setSearchQuery('');
                  }}
                  className="self-start sm:self-auto text-sm font-semibold text-sky-700 hover:underline cursor-pointer"
                >
                  Mostrar todos os produtos
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-16 px-4 text-center rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-sky-600 mb-3">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Nenhum recurso encontrado
                </h3>
                <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto">
                  Não encontramos materiais com os filtros selecionados. Tente outro termo ou veja todas as habilidades.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todos os Produtos');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 cursor-pointer"
                >
                  Ver todos os produtos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <TrustAndStorySections />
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

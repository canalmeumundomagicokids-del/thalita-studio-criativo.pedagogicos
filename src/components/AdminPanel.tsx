import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  Edit3,
  Eye,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { OFFICIAL_CATEGORIES } from '../types.ts';
import type { Product, StoreCategory } from '../types.ts';
import { formatBRL } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';
import { BatchPhotoImporter } from './BatchPhotoImporter.tsx';
import { ImageBannerManager } from './ImageBannerManager.tsx';
import type { PromoBannerItem } from './ImageBannerManager';
import { FounderPhotoManager } from './FounderPhotoManager.tsx';
import { InstitutionalBannerManager } from './InstitutionalBannerManager.tsx';
import { TestimonialsManager } from './TestimonialsManager.tsx';
import type { Testimonial } from './TestimonialsSection.tsx';
import {
  isSupabaseConfigured,
  saveProductToStore,
  deleteProductFromStore,
  saveLocalProducts,
} from '../services/storeSync.ts';

interface AdminPanelProps {
  products: Product[];
  onProductsUpdated: (products: Product[]) => void;
  banners: PromoBannerItem[];
  onBannersUpdated: (banners: PromoBannerItem[]) => void;
  founderPhoto?: string | null;
  onFounderPhotoUpdated?: (url: string | null) => void;
  institutionalBanner?: string | null;
  onInstitutionalBannerUpdated?: (url: string | null) => void;
  testimonials?: Testimonial[];
  onTestimonialsUpdated?: (items: Testimonial[]) => void;
  onBackToStore: () => void;
  onSyncStore?: () => Promise<void>;
}

const SESSION_KEY = 'thalita_admin_pwd';

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 700;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Falha ao processar imagem'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.onerror = () => reject(new Error('Arquivo de imagem inválido'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Erro ao ler arquivo'));
    reader.readAsDataURL(file);
  });
}

export function AdminPanel({
  products,
  onProductsUpdated,
  banners,
  onBannersUpdated,
  founderPhoto = null,
  onFounderPhotoUpdated,
  institutionalBanner = null,
  onInstitutionalBannerUpdated,
  testimonials = [],
  onTestimonialsUpdated,
  onBackToStore,
  onSyncStore,
}: AdminPanelProps) {
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return window.sessionStorage.getItem(SESSION_KEY) || '';
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(window.sessionStorage.getItem(SESSION_KEY));
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<StoreCategory>('Autismo / TEA');
  const [priceInput, setPriceInput] = useState('');
  const [description, setDescription] = useState('');
  const [pedagogicalObjective, setPedagogicalObjective] = useState('');
  const [allowPersonalization, setAllowPersonalization] = useState(true);
  const [imageUrl, setImageUrl] = useState('');

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(''), 3000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setAuthError(data.error || 'Senha incorreta (padrão: thalita123).');
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, passwordInput);
      setAdminPassword(passwordInput);
      setIsAuthenticated(true);
      setPasswordInput('');
    } catch {
      setAuthError('Não foi possível conectar ao servidor.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setAdminPassword('');
    setIsAuthenticated(false);
  };

  const openCreateForm = () => {
    setEditingId(null);
    setName('');
    setCategory('Alfabetização');
    setPriceInput('');
    setDescription('');
    setPedagogicalObjective('');
    setAllowPersonalization(true);
    setImageUrl('');
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category as StoreCategory);
    setPriceInput(product.price.toFixed(2).replace('.', ','));
    setDescription(product.description);
    setPedagogicalObjective(product.pedagogicalObjective);
    setAllowPersonalization(product.allowPersonalization);
    setImageUrl(product.imageUrl || '');
    setFormError('');
    setShowForm(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setImageUrl(compressed);
      setFormError('');
    } catch {
      setFormError('Não foi possível carregar essa foto. Tente outro arquivo.');
    }
  };

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const normalizedPrice = Number(priceInput.replace(/\./g, '').replace(',', '.'));
    if (!name.trim() || !Number.isFinite(normalizedPrice) || normalizedPrice <= 0 || !description.trim()) {
      setFormError('Preencha o nome do recurso, um preço válido e a descrição pedagógica.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        category,
        price: normalizedPrice,
        description: description.trim(),
        pedagogicalObjective: pedagogicalObjective.trim() || 'Recurso pedagógico plastificado para apoiar pais, professores e terapeutas.',
        finishDetails: 'Material plastificado resistente em Polaseal com cantos arredondados e alta durabilidade.',
        allowPersonalization,
        imageUrl: imageUrl.trim(),
      };

      const result = await saveProductToStore(
        payload,
        Boolean(editingId),
        editingId || undefined,
        adminPassword
      );

      onProductsUpdated(result.products);
      setShowForm(false);
      showToast('✅ Produto atualizado e publicado na loja!');
    } catch {
      setFormError('Erro de conexão ao salvar o produto.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const updated = await deleteProductFromStore(id, products, adminPassword);
      onProductsUpdated(updated);
      setConfirmDeleteId(null);
      showToast('Recurso removido do catálogo.');
    } catch {
      setFormError('Não foi possível excluir este item.');
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-[75vh] bg-[#FFF9F5] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#FFFFFF] rounded-3xl border-2 border-[#FFB36B]/25 p-6 sm:p-8 shadow-[0_6px_20px_rgba(255,133,179,0.08)]">
          <div className="w-12 h-12 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/35 text-[#FF85B3] flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 stroke-[2.2]" />
          </div>
          <h1 className="font-['Fredoka'] text-2xl font-bold text-[#3E2F26]">
            Painel do Ateliê Candy ✨
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#7A685D] font-['Nunito']">
            Digite a senha para gerenciar produtos, preços e fotos (Padrão: <code className="bg-[#FFF9F5] px-1.5 py-0.5 rounded border border-[#FFB36B]/30 font-bold text-[#FF85B3]">thalita123</code>).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-['Fredoka'] font-bold text-[#3E2F26] mb-1.5"
              >
                Senha de acesso
              </label>
              <input
                id="admin-password"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Digite thalita123"
                required
                className="w-full h-11 px-3.5 rounded-xl border border-[#FFB36B]/35 text-sm text-[#3E2F26] focus:outline-none focus:border-[#FF85B3] focus:ring-2 focus:ring-[#FF85B3]/20"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-rose-600 font-['Nunito']">{authError}</p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full min-h-[46px] rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all cursor-pointer disabled:opacity-60 shadow-xs hover:scale-101"
            >
              {isLoggingIn ? 'Verificando...' : 'Entrar no Painel'}
            </button>

            <button
              type="button"
              onClick={onBackToStore}
              className="w-full min-h-[42px] rounded-full border border-[#FFB36B]/30 text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:bg-[#FFF9F5] cursor-pointer flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para a Loja</span>
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[75vh] bg-[#FFF9F5] py-6 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#FFFFFF] p-5 rounded-3xl border-2 border-[#FFB36B]/20 shadow-xs">
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-xs font-['Fredoka'] font-bold text-[#FF85B3] hover:underline cursor-pointer mb-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para o Catálogo</span>
            </button>
            <h1 className="font-['Fredoka'] text-2xl sm:text-3xl font-bold text-[#3E2F26]">
              Painel de Gestão Pedagógica ✨
            </h1>
            <p className="text-xs sm:text-sm text-[#7A685D] font-['Nunito']">
              {products.length} {products.length === 1 ? 'recurso cadastrado' : 'recursos cadastrados'} na vitrine
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openCreateForm}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold cursor-pointer shadow-xs transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Recurso</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border border-[#FFB36B]/30 bg-white text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:bg-[#FFF9F5] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>

        {/* Connection & Verification Status Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border border-[#EADFD3] shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isSupabaseConfigured ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              ></span>
              <span
                className={`relative inline-flex rounded-full h-3 w-3 ${
                  isSupabaseConfigured ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              ></span>
            </span>
            <span className="text-xs sm:text-sm font-['Fredoka'] font-semibold text-[#3E2F26]">
              {isSupabaseConfigured
                ? '🟢 Conectado ao Banco Online • Visível para Todos os Clientes'
                : '🟡 Modo Local • Configure o Supabase na Vercel para sincronizar em outros aparelhos'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onSyncStore && (
              <button
                type="button"
                disabled={isSyncing}
                onClick={async () => {
                  setIsSyncing(true);
                  try {
                    await onSyncStore();
                    showToast('🔄 Vitrine sincronizada com sucesso com o banco de dados!');
                  } finally {
                    setIsSyncing(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8F7FF] text-[#0096C7] hover:bg-[#d0f0fd] text-xs font-['Fredoka'] font-bold cursor-pointer transition-all border border-[#00B4D8]/30 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? 'Sincronizando...' : '🔄 Sincronizar Vitrine'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF0F6] text-[#FF85B3] hover:bg-[#ffe3ee] text-xs font-['Fredoka'] font-bold cursor-pointer transition-all border border-[#FF85B3]/30"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>👁️ Abrir Vitrine do Cliente</span>
            </button>
          </div>
        </div>

        {toastMessage && (
          <div
            className={`flex items-center gap-2 p-3.5 rounded-2xl text-white text-xs sm:text-sm font-['Fredoka'] font-bold shadow-xs ${
              toastMessage.startsWith('⚠️')
                ? 'bg-amber-500'
                : toastMessage.startsWith('✅')
                  ? 'bg-emerald-600'
                  : 'bg-[#FF85B3]'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        <BatchPhotoImporter
          adminPassword={adminPassword}
          products={products}
          onBatchSaved={(updatedProducts, summaryMsg) => {
            saveLocalProducts(updatedProducts);
            onProductsUpdated(updatedProducts);
            showToast(summaryMsg);
          }}
          onAuthExpired={handleLogout}
        />

        <ImageBannerManager
          banners={banners}
          adminPassword={adminPassword}
          onBannersUpdated={(updatedBanners) => {
            onBannersUpdated(updatedBanners);
            showToast('Banners promocionais atualizados com sucesso!');
          }}
        />

        <InstitutionalBannerManager
          institutionalBanner={institutionalBanner}
          adminPassword={adminPassword}
          onBannerUpdated={(newBannerUrl) => {
            onInstitutionalBannerUpdated?.(newBannerUrl);
          }}
          showToast={showToast}
        />

        <FounderPhotoManager
          founderPhoto={founderPhoto}
          adminPassword={adminPassword}
          onPhotoUpdated={(newPhotoUrl) => {
            onFounderPhotoUpdated?.(newPhotoUrl);
          }}
          showToast={showToast}
        />

        <TestimonialsManager
          testimonials={testimonials}
          adminPassword={adminPassword}
          onTestimonialsUpdated={(updated) => {
            onTestimonialsUpdated?.(updated);
          }}
          showToast={showToast}
        />

        {showForm && (
          <section className="bg-[#FFFFFF] rounded-2xl border border-[#C57B57]/40 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EADFD3]">
              <h2 className="font-serif text-xl font-bold text-[#3E2F26]">
                {editingId ? 'Editar Recurso Pedagógico' : 'Adicionar Novo Recurso'}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Fechar formulário"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#7A685D] hover:bg-[#FBF8F3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                    Nome do recurso pedagógico *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Livro de Pareamento e Emoções"
                    required
                    className="w-full h-10 px-3.5 rounded-xl border border-[#EADFD3] text-sm text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                    Seletor Único de Categoria *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as StoreCategory)}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#EADFD3] bg-white text-sm text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                  >
                    {OFFICIAL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                    Preço Integral (R$) *
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder="Ex: 60,00"
                    required
                    className="w-full h-10 px-3.5 rounded-xl border border-[#EADFD3] text-sm text-[#3E2F26] tabular-nums focus:outline-none focus:border-[#C57B57]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                    Descrição Pedagógica *
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Explique como o recurso auxilia no desenvolvimento da criança..."
                    required
                    className="w-full p-3 rounded-xl border border-[#EADFD3] text-sm text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                    Objetivo Pedagógico Detalhado (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={pedagogicalObjective}
                    onChange={(e) => setPedagogicalObjective(e.target.value)}
                    placeholder="Exibido ao clicar em Ver Detalhes..."
                    className="w-full p-3 rounded-xl border border-[#EADFD3] text-sm text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-xs font-bold text-[#3E2F26]">
                    Foto do Produto (Compressão leve 600px JPEG)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#FBF8F3] border border-[#EADFD3] text-[#3E2F26] text-xs font-bold hover:bg-white hover:border-[#C57B57] cursor-pointer shrink-0">
                      <Camera className="w-4 h-4 text-[#C57B57]" />
                      <span>Escolher foto (celular/PC)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>

                    <input
                      type="text"
                      value={imageUrl.startsWith('data:') ? '' : imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder={
                        imageUrl.startsWith('data:')
                          ? 'Foto otimizada em 600px JPEG carregada ✓'
                          : 'Ou cole a URL da imagem'
                      }
                      className="flex-1 h-10 px-3.5 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                    />
                  </div>
                  {imageUrl && (
                    <div className="flex items-center gap-3 pt-1">
                      <img
                        src={imageUrl}
                        alt="Prévia"
                        className="w-20 h-16 object-cover rounded-lg border border-[#EADFD3]"
                      />
                      <button
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Remover foto
                      </button>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#3E2F26] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowPersonalization}
                      onChange={(e) => setAllowPersonalization(e.target.checked)}
                      className="w-4 h-4 accent-[#C57B57] rounded"
                    />
                    <span>Permitir personalização com o nome da criança</span>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-rose-600">{formError}</p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] px-6 py-2 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold cursor-pointer disabled:opacity-60 shadow-xs transition-all hover:scale-102"
                >
                  {saving
                    ? 'Salvando...'
                    : editingId
                    ? 'Salvar Alterações'
                    : 'Publicar Recurso'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="min-h-[44px] px-5 py-2 rounded-xl border border-[#EADFD3] text-[#7A685D] text-xs font-bold hover:bg-[#FBF8F3] cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#FFFFFF] rounded-2xl border border-[#EADFD3] p-4 flex gap-3.5 items-start shadow-2xs"
            >
              <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 border border-[#EADFD3] bg-[#FBF8F3]">
                <ProductVisual
                  name={product.name}
                  category={product.category}
                  imageUrl={product.imageUrl}
                  illustrationKey={product.illustrationKey}
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B88E4A]">
                  {product.category}
                </p>
                <h3 className="text-xs sm:text-sm font-bold text-[#3E2F26] leading-snug line-clamp-2">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-black text-[#C57B57] tabular-nums">
                  {formatBRL(product.price)}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(product)}
                    className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-[#FBF8F3] border border-[#EADFD3] text-[#3E2F26] text-xs font-bold hover:border-[#C57B57] hover:text-[#C57B57] cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar / Foto</span>
                  </button>

                  {confirmDeleteId === product.id ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        className="min-h-[34px] px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#EADFD3] text-xs font-bold text-[#7A685D] cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(product.id)}
                      className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Excluir</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

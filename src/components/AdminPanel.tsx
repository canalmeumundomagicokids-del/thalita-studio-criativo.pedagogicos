import { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  Edit3,
  Lock,
  LogOut,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../types.ts';
import type { Product, SkillCategory } from '../types.ts';
import { formatBRL } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';
import { BatchPhotoImporter } from './BatchPhotoImporter.tsx';

interface AdminPanelProps {
  products: Product[];
  onProductsUpdated: (products: Product[]) => void;
  onBackToStore: () => void;
}

const SESSION_KEY = 'thalita_admin_pwd';

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Falha ao processar imagem'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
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
  onBackToStore,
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

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Rotinas para Autistas');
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
        setAuthError(data.error || 'Senha incorreta.');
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
    setCategory(product.category);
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
        pedagogicalObjective: pedagogicalObjective.trim(),
        allowPersonalization,
        imageUrl: imageUrl.trim(),
      };

      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
        }
        setFormError(data.error || 'Erro ao salvar o recurso.');
        return;
      }

      onProductsUpdated(data.products);
      setShowForm(false);
      showToast(editingId ? 'Recurso atualizado com sucesso!' : 'Novo recurso adicionado à vitrine!');
    } catch {
      setFormError('Erro de conexão ao salvar o produto.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-password': adminPassword,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) handleLogout();
        return;
      }
      onProductsUpdated(data.products);
      setConfirmDeleteId(null);
      showToast('Recurso removido do catálogo.');
    } catch {
      setFormError('Não foi possível excluir este item.');
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-[75vh] bg-sky-50/40 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Painel Administrativo
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Digite a senha para adicionar, editar preços, trocar fotos ou excluir recursos pedagógicos.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Senha de acesso
              </label>
              <input
                id="admin-password"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Digite a senha do painel"
                required
                className="w-full h-12 px-4 rounded-xl border border-slate-200 text-base text-slate-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            {authError && (
              <p className="text-sm font-medium text-rose-600">{authError}</p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full min-h-[48px] rounded-xl bg-[#C84335] text-white text-sm font-bold hover:bg-[#B4382B] transition-colors cursor-pointer disabled:opacity-60"
            >
              {isLoggingIn ? 'Verificando...' : 'Entrar no Painel'}
            </button>

            <button
              type="button"
              onClick={onBackToStore}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer flex items-center justify-center gap-2"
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
    <main className="min-h-[75vh] bg-slate-50/60 py-6 sm:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer mb-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para o Catálogo</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Gerenciar Recursos Pedagógicos
            </h1>
            <p className="text-sm text-slate-600">
              {products.length} {products.length === 1 ? 'recurso cadastrado' : 'recursos cadastrados'} na vitrine
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openCreateForm}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#C84335] text-white text-sm font-bold hover:bg-[#B4382B] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Recurso</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>

        {toastMessage && (
          <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold shadow-sm">
            <Check className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        <BatchPhotoImporter
          adminPassword={adminPassword}
          products={products}
          onBatchSaved={(updatedProducts, summaryMsg) => {
            onProductsUpdated(updatedProducts);
            showToast(summaryMsg);
          }}
          onAuthExpired={handleLogout}
        />

        {showForm && (
          <section className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <h2 className="text-lg font-extrabold text-slate-900">
                {editingId ? 'Editar Recurso Pedagógico' : 'Adicionar Novo Recurso'}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Fechar formulário"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Nome do recurso pedagógico *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Painel Sensorial das Vogais em Velcro"
                    required
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Categoria de Habilidade *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SkillCategory)}
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Preço no Cartão (R$) *
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder="Ex: 49,90"
                    required
                    className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 tabular-nums focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Descrição Pedagógica *
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Explique rapidamente como o recurso ajuda a criança..."
                    required
                    className="w-full p-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Objetivo Pedagógico Detalhado (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={pedagogicalObjective}
                    onChange={(e) => setPedagogicalObjective(e.target.value)}
                    placeholder="Exibido ao clicar em Ver Detalhes..."
                    className="w-full p-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-sm font-bold text-slate-800">
                    Foto do Produto (Celular ou Link)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 text-sm font-semibold hover:bg-sky-100 cursor-pointer shrink-0">
                      <Camera className="w-4 h-4" />
                      <span>Escolher foto do celular</span>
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
                          ? 'Foto carregada do dispositivo ✓'
                          : 'Ou cole o link da foto (opcional)'
                      }
                      className="flex-1 h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  {imageUrl && (
                    <div className="flex items-center gap-3 pt-1">
                      <img
                        src={imageUrl}
                        alt="Pré-visualização"
                        className="w-20 h-16 object-cover rounded-lg border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Remover foto personalizada
                      </button>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowPersonalization}
                      onChange={(e) => setAllowPersonalization(e.target.checked)}
                      className="w-4 h-4 accent-sky-600 rounded"
                    />
                    <span>Permitir personalização com o nome da criança</span>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-sm font-medium text-rose-600">{formError}</p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                >
                  {saving
                    ? 'Salvando...'
                    : editingId
                    ? 'Salvar Alterações'
                    : 'Publicar Recurso na Vitrine'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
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
              className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-3.5 items-start"
            >
              <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                <ProductVisual
                  name={product.name}
                  category={product.category}
                  imageUrl={product.imageUrl}
                  illustrationKey={product.illustrationKey}
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-sky-700">
                  {product.category}
                </p>
                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm font-extrabold text-emerald-700 tabular-nums">
                  {formatBRL(product.price)}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditForm(product)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 text-xs font-bold hover:bg-sky-100 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar / Foto</span>
                  </button>

                  {confirmDeleteId === product.id ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                      >
                        Confirmar exclusão
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(product.id)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 cursor-pointer"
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

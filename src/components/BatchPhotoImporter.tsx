import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ImagePlus,
  Loader2,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { OFFICIAL_CATEGORIES } from '../types.ts';
import type { Product, StoreCategory } from '../types.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface BatchPhotoImporterProps {
  adminPassword: string;
  products: Product[];
  onBatchSaved: (products: Product[], summaryMessage: string) => void;
  onAuthExpired: () => void;
}

interface BatchDraftItem {
  draftId: string;
  fileName: string;
  imageDataUrl: string;
  action: 'replace' | 'create';
  targetProductId: string;
  confidence: 'alta' | 'media' | 'baixa';
  reason: string;
  name: string;
  category: StoreCategory;
  priceInput: string;
  description: string;
  pedagogicalObjective: string;
  analysisError?: string;
}

async function optimizePhotoViaCanvas(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Falha ao otimizar imagem'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error(`Arquivo inválido: ${file.name}`));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error(`Erro ao ler ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export function BatchPhotoImporter({
  adminPassword,
  products,
  onBatchSaved,
  onAuthExpired,
}: BatchPhotoImporterProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progressCurrent, setProgressCurrent] = useState(0);
  const [progressTotal, setProgressTotal] = useState(0);
  const [draftItems, setDraftItems] = useState<BatchDraftItem[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [globalError, setGlobalError] = useState('');

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) {
      setGlobalError('Selecione arquivos de imagem válidos (JPG, PNG, WEBP).');
      return;
    }

    setGlobalError('');
    setIsAnalyzing(true);
    setProgressCurrent(0);
    setProgressTotal(files.length);

    const newDrafts: BatchDraftItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setProgressCurrent(i + 1);

      try {
        const optimizedDataUrl = await optimizePhotoViaCanvas(file);

        const res = await fetch('/api/admin/analyze-photo', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': adminPassword,
          },
          body: JSON.stringify({
            imageDataUrl: optimizedDataUrl,
            fileName: file.name,
          }),
        });

        if (res.status === 401) {
          onAuthExpired();
          setIsAnalyzing(false);
          return;
        }

        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.analysis) {
          newDrafts.push({
            draftId: `draft-${Date.now()}-${i}`,
            fileName: file.name,
            imageDataUrl: optimizedDataUrl,
            action: 'create',
            targetProductId: products[0]?.id || '',
            confidence: 'baixa',
            reason: 'Identificação visual assistida. Escolha abaixo se deseja substituir um item existente ou criar um novo recurso.',
            name: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '),
            category: 'Autismo / TEA',
            priceInput: '60,00',
            description:
              'Material pedagógico plastificado resistente feito com carinho para estimular o desenvolvimento infantil e a autonomia.',
            pedagogicalObjective:
              'Recurso visual e tátil com velcro durável para apoiar pais, professores e terapeutas.',
            analysisError: data.error || 'Serviço de análise visual.',
          });
          continue;
        }

        const analysis = data.analysis as {
          matchedProductId: string | null;
          confidence: 'alta' | 'media' | 'baixa';
          reason: string;
          suggestedName: string;
          suggestedCategory: StoreCategory;
          suggestedDescription: string;
          suggestedObjective: string;
        };

        const matchedProduct = analysis.matchedProductId
          ? products.find((p) => p.id === analysis.matchedProductId)
          : undefined;

        newDrafts.push({
          draftId: `draft-${Date.now()}-${i}`,
          fileName: file.name,
          imageDataUrl: optimizedDataUrl,
          action: matchedProduct ? 'replace' : 'create',
          targetProductId: matchedProduct?.id || products[0]?.id || '',
          confidence: analysis.confidence,
          reason: analysis.reason,
          name: matchedProduct ? matchedProduct.name : analysis.suggestedName,
          category: (matchedProduct ? matchedProduct.category : analysis.suggestedCategory) as StoreCategory,
          priceInput: matchedProduct
            ? matchedProduct.price.toFixed(2).replace('.', ',')
            : '60,00',
          description: matchedProduct ? matchedProduct.description : analysis.suggestedDescription,
          pedagogicalObjective: matchedProduct
            ? matchedProduct.pedagogicalObjective
            : analysis.suggestedObjective,
        });
      } catch (err) {
        setGlobalError(
          err instanceof Error ? err.message : 'Erro ao processar uma das imagens.'
        );
      }
    }

    setDraftItems((prev) => [...prev, ...newDrafts]);
    setIsAnalyzing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const updateDraft = (draftId: string, patch: Partial<BatchDraftItem>) => {
    setDraftItems((prev) =>
      prev.map((item) => {
        if (item.draftId !== draftId) return item;
        const next = { ...item, ...patch };
        if (patch.action === 'replace' && !patch.targetProductId) {
          const fallbackProd = products.find((p) => p.id === next.targetProductId) || products[0];
          if (fallbackProd) {
            next.targetProductId = fallbackProd.id;
            next.name = fallbackProd.name;
            next.priceInput = fallbackProd.price.toFixed(2).replace('.', ',');
          }
        }
        if (patch.targetProductId) {
          const chosen = products.find((p) => p.id === patch.targetProductId);
          if (chosen) {
            next.name = chosen.name;
            next.priceInput = chosen.price.toFixed(2).replace('.', ',');
          }
        }
        if (patch.action === 'create' && item.action === 'replace') {
          next.priceInput = '60,00';
        }
        return next;
      })
    );
  };

  const removeDraft = (draftId: string) => {
    setDraftItems((prev) => prev.filter((item) => item.draftId !== draftId));
  };

  const handlePublishAll = async () => {
    if (draftItems.length === 0) return;
    setGlobalError('');
    setIsPublishing(true);

    try {
      const payloadItems = draftItems.map((item) => {
        const parsedPrice = Number(item.priceInput.replace(/\./g, '').replace(',', '.'));
        return {
          action: item.action,
          targetProductId: item.action === 'replace' ? item.targetProductId : undefined,
          imageUrl: item.imageDataUrl,
          name: item.name.trim(),
          category: item.category,
          price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : 60.0,
          description: item.description.trim(),
          pedagogicalObjective: item.pedagogicalObjective.trim(),
        };
      });

      const res = await fetch('/api/admin/batch-import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ items: payloadItems }),
      });

      if (res.status === 401) {
        onAuthExpired();
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setGlobalError(data.error || 'Não foi possível salvar o lote na vitrine.');
        return;
      }

      const parts: string[] = [];
      if (data.replacedCount > 0) {
        parts.push(
          `${data.replacedCount} ${data.replacedCount === 1 ? 'foto atualizada' : 'fotos atualizadas'}`
        );
      }
      if (data.createdCount > 0) {
        parts.push(
          `${data.createdCount} ${data.createdCount === 1 ? 'novo recurso criado' : 'novos recursos criados'}`
        );
      }

      setDraftItems([]);
      onBatchSaved(
        data.products,
        parts.length > 0
          ? `Lote publicado: ${parts.join(' e ')} na vitrine!`
          : 'Catálogo atualizado com sucesso!'
      );
    } catch {
      setGlobalError('Erro de conexão ao publicar o lote.');
    } finally {
      setIsPublishing(false);
    }
  };

  const replaceCount = draftItems.filter((d) => d.action === 'replace').length;
  const createCount = draftItems.filter((d) => d.action === 'create').length;

  return (
    <section
      aria-label="Importador Inteligente de Fotos em Lote"
      className="bg-[#FFFFFF] rounded-2xl border border-[#EADFD3] p-5 sm:p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C57B57]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Otimização Leve 600px JPEG + Inteligência Visual</span>
          </div>
          <h2 className="font-serif text-lg sm:text-xl font-bold text-[#3E2F26]">
            📸 Importar Fotos do Ateliê (Individual ou em Lote)
          </h2>
          <p className="text-xs sm:text-sm text-[#7A685D] max-w-2xl leading-relaxed">
            Selecione uma ou várias fotos de materiais pedagógicos. Cada foto é compactada
            automaticamente em formato JPEG leve (600px) e você confere na hora antes de salvar na vitrine.
          </p>
        </div>

        <div className="shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFilesSelected(e.target.files)}
            className="sr-only"
            id="batch-photo-input"
          />
          <label
            htmlFor="batch-photo-input"
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer w-full md:w-auto ${
              isAnalyzing
                ? 'bg-slate-200 text-slate-500 pointer-events-none'
                : 'bg-[#C57B57] text-white hover:bg-[#AC623F]'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  Processando {progressCurrent} de {progressTotal}...
                </span>
              </>
            ) : (
              <>
                <ImagePlus className="w-4 h-4" />
                <span>Selecionar Fotos em Lote</span>
              </>
            )}
          </label>
        </div>
      </div>

      {isAnalyzing && (
        <div className="p-4 rounded-xl bg-[#FBF8F3] border border-[#EADFD3] space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#3E2F26]">
            <span>Compactando imagens para 600px e identificando recursos...</span>
            <span className="tabular-nums">
              {progressCurrent} / {progressTotal}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#EADFD3] overflow-hidden">
            <div
              className="h-full bg-[#C57B57] transition-all duration-300"
              style={{
                width: `${progressTotal > 0 ? Math.round((progressCurrent / progressTotal) * 100) : 0}%`,
              }}
            />
          </div>
        </div>
      )}

      {globalError && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-700">
          {globalError}
        </div>
      )}

      {draftItems.length > 0 && (
        <div className="space-y-4 pt-2 border-t border-[#EADFD3]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FBF8F3] p-4 rounded-xl border border-[#EADFD3]">
            <div>
              <h3 className="text-sm font-bold text-[#3E2F26]">
                Conferência do Lote ({draftItems.length}{' '}
                {draftItems.length === 1 ? 'foto pronta' : 'fotos prontas'})
              </h3>
              <p className="text-xs text-[#7A685D] mt-0.5">
                {replaceCount} para substituir foto existente · {createCount} para criar novo recurso
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDraftItems([])}
                disabled={isPublishing}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[#EADFD3] bg-white text-[#7A685D] text-xs font-bold hover:bg-[#FBF8F3] cursor-pointer"
              >
                Limpar Lote
              </button>
              <button
                type="button"
                onClick={handlePublishAll}
                disabled={isPublishing || isAnalyzing}
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-5 py-1.5 rounded-xl bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
              >
                {isPublishing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publicando...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Salvar Tudo na Vitrine</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {draftItems.map((item, idx) => {
              const targetProduct = products.find((p) => p.id === item.targetProductId);

              return (
                <div
                  key={item.draftId}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#EADFD3] p-4 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#EADFD3]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-black text-[#3E2F26]">
                        Foto {idx + 1}
                      </span>
                      <span className="text-[#EADFD3]" aria-hidden="true">·</span>
                      {item.action === 'replace' && targetProduct ? (
                        <span className="text-xs sm:text-sm font-bold text-[#C57B57]">
                          Substituirá a imagem de &ldquo;{targetProduct.name}&rdquo;
                        </span>
                      ) : (
                        <span className="text-xs sm:text-sm font-bold text-[#B88E4A]">
                          Novo Recurso Pedagógico
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeDraft(item.draftId)}
                      className="self-start sm:self-auto inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Ignorar</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <p className="text-[10px] font-bold text-[#7A685D] mb-1">
                            Foto compactada (600px JPEG)
                          </p>
                          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#EADFD3] bg-[#FBF8F3]">
                            <img
                              src={item.imageDataUrl}
                              alt={item.fileName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>

                        {item.action === 'replace' && targetProduct && (
                          <>
                            <ArrowRight className="w-4 h-4 text-[#7A685D] shrink-0 mt-4" />
                            <div className="flex-1">
                              <p className="text-[10px] font-bold text-[#7A685D] mb-1">
                                Imagem anterior
                              </p>
                              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#EADFD3] bg-[#FBF8F3] opacity-80">
                                <ProductVisual
                                  name={targetProduct.name}
                                  category={targetProduct.category}
                                  imageUrl={targetProduct.imageUrl}
                                  illustrationKey={targetProduct.illustrationKey}
                                />
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <p className="text-xs text-[#7A685D] leading-relaxed">
                        {item.reason}
                      </p>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => updateDraft(item.draftId, { action: 'replace' })}
                          className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                            item.action === 'replace'
                              ? 'bg-[#C57B57] text-white border-[#C57B57]'
                              : 'bg-[#FBF8F3] text-[#3E2F26] border-[#EADFD3] hover:bg-white'
                          }`}
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Substituir foto de produto existente</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => updateDraft(item.draftId, { action: 'create' })}
                          className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                            item.action === 'create'
                              ? 'bg-[#B88E4A] text-white border-[#B88E4A]'
                              : 'bg-[#FBF8F3] text-[#3E2F26] border-[#EADFD3] hover:bg-white'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Cadastrar novo recurso</span>
                        </button>
                      </div>

                      {item.action === 'replace' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-8">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Produto que receberá a nova foto
                            </label>
                            <select
                              value={item.targetProductId}
                              onChange={(e) =>
                                updateDraft(item.draftId, { targetProductId: e.target.value })
                              }
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] bg-white text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                            >
                              {products.map((p) => (
                                <option key={p.id} value={p.id}>
                                  [{p.category}] {p.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="sm:col-span-4">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Preço (R$)
                            </label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={item.priceInput}
                              onChange={(e) =>
                                updateDraft(item.draftId, { priceInput: e.target.value })
                              }
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] tabular-nums focus:outline-none focus:border-[#C57B57]"
                            />
                          </div>

                          <div className="sm:col-span-12">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Título do produto (ajuste se desejar)
                            </label>
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => updateDraft(item.draftId, { name: e.target.value })}
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-12">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Título do Novo Recurso
                            </label>
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => updateDraft(item.draftId, { name: e.target.value })}
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                            />
                          </div>

                          <div className="sm:col-span-8">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Seletor Único de Categoria
                            </label>
                            <select
                              value={item.category}
                              onChange={(e) =>
                                updateDraft(item.draftId, {
                                  category: e.target.value as StoreCategory,
                                })
                              }
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] bg-white text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                            >
                              {OFFICIAL_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="sm:col-span-4">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Preço Integral (R$)
                            </label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={item.priceInput}
                              onChange={(e) =>
                                updateDraft(item.draftId, { priceInput: e.target.value })
                              }
                              className="w-full h-9 px-3 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] tabular-nums focus:outline-none focus:border-[#C57B57]"
                            />
                          </div>

                          <div className="sm:col-span-12">
                            <label className="block text-xs font-bold text-[#3E2F26] mb-1">
                              Descrição Pedagógica
                            </label>
                            <textarea
                              rows={2}
                              value={item.description}
                              onChange={(e) =>
                                updateDraft(item.draftId, { description: e.target.value })
                              }
                              className="w-full p-2.5 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] focus:outline-none focus:border-[#C57B57]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handlePublishAll}
              disabled={isPublishing || isAnalyzing}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
            >
              {isPublishing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publicando na vitrine...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Salvar Tudo na Vitrine</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

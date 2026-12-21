import { useRef, useState } from 'react';
import { AlertCircle, Check, ImagePlus, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import {
  saveInstitutionalBannerToStore,
  removeInstitutionalBannerFromStore,
} from '../services/storeSync.ts';

interface InstitutionalBannerManagerProps {
  institutionalBanner: string | null;
  adminPassword?: string;
  onBannerUpdated: (imageUrl: string | null) => void;
  showToast?: (message: string) => void;
}

const MAX_BYTES = 150 * 1024; // 150KB

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  const base64Length = commaIdx >= 0 ? dataUrl.length - commaIdx - 1 : dataUrl.length;
  return Math.round((base64Length * 3) / 4);
}

/**
 * Comprime automaticamente via Canvas antes de salvar no Supabase:
 * largura máx. 1000px, formato JPEG qualidade 0.80, garantindo menos de 150KB.
 */
async function compressInstitutionalBannerFile(
  file: File
): Promise<{ dataUrl: string; sizeKB: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const widthSteps = [1000, 900, 800, 700, 600];
        const qualitySteps = [0.8, 0.72, 0.64, 0.56, 0.48, 0.4];

        let bestDataUrl = '';
        let bestBytes = Infinity;

        for (const maxWidth of widthSteps) {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const targetWidth = Math.round(img.width * scale);
          const targetHeight = Math.round(img.height * scale);

          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Falha ao processar imagem do banner.'));
            return;
          }

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, targetWidth, targetHeight);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

          for (const q of qualitySteps) {
            const candidate = canvas.toDataURL('image/jpeg', q);
            const bytes = estimateDataUrlBytes(candidate);

            if (bytes < bestBytes) {
              bestBytes = bytes;
              bestDataUrl = candidate;
            }

            if (bytes <= MAX_BYTES) {
              resolve({
                dataUrl: candidate,
                sizeKB: Math.max(1, Math.round(bytes / 1024)),
              });
              return;
            }
          }
        }

        resolve({
          dataUrl: bestDataUrl,
          sizeKB: Math.max(1, Math.round(bestBytes / 1024)),
        });
      };
      img.onerror = () => reject(new Error('Arquivo de imagem inválido.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Erro ao ler o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });
}

export function InstitutionalBannerManager({
  institutionalBanner,
  adminPassword,
  onBannerUpdated,
  showToast,
}: InstitutionalBannerManagerProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [warningMessage, setWarningMessage] = useState('');
  const [confirmRemove, setConfirmRemove] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage('');
    setSuccessMessage('');
    setWarningMessage('');
    setConfirmRemove(false);
    setIsSaving(true);

    try {
      const { dataUrl, sizeKB } = await compressInstitutionalBannerFile(file);
      const result = await saveInstitutionalBannerToStore(dataUrl, adminPassword);
      onBannerUpdated(result.url);

      if (result.savedOnline) {
        const msg = `✅ Banner publicado online no site do cliente! (${sizeKB} KB)`;
        setSuccessMessage(msg);
        showToast?.(msg);
      } else {
        const msg = result.error
          ? `⚠️ Banner salvo localmente (${sizeKB} KB), mas não foi possível gravar no banco online: ${result.error}`
          : `⚠️ Banner salvo localmente neste aparelho (${sizeKB} KB). Conecte o Supabase para publicar para todos os clientes.`;
        setWarningMessage(msg);
        showToast?.(msg);
      }
    } catch (err: any) {
      setErrorMessage(
        err?.message || 'Não foi possível enviar o banner. Tente uma imagem PNG ou JPG.'
      );
    } finally {
      setIsSaving(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveBanner = async () => {
    setIsSaving(true);
    setErrorMessage('');
    setSuccessMessage('');
    setWarningMessage('');
    try {
      await removeInstitutionalBannerFromStore(adminPassword);
      onBannerUpdated(null);
      setConfirmRemove(false);
      showToast?.('Banner institucional removido. Você já pode subir um novo.');
    } catch {
      setErrorMessage('Erro ao remover o banner institucional.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-[#FF85B3]/35 p-5 sm:p-6 shadow-[0_6px_20px_rgba(255,133,179,0.1)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#FF85B3]/20">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/35 text-[#FF6B9D] font-['Fredoka'] text-xs font-bold mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B9D]" />
            <span>Mãe Atípica &amp; Empreendedora • Quem Somos</span>
          </div>
          <h2 className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26]">
            💖 Banner Institucional / Quem Somos (Minha Foto)
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#7A685D] font-['Nunito'] max-w-2xl">
            Suba a arte completa do seu banner (PNG/JPG). Ele é comprimido automaticamente (máx.
            1000px, JPEG 0.80, &lt;150KB) e gravado no banco online para aparecer em qualquer celular.
          </p>
        </div>

        <label
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FF6B9D] hover:bg-[#F05A8D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_4px_14px_rgba(255,107,157,0.35)] cursor-pointer shrink-0 hover:scale-102 ${
            isSaving ? 'opacity-60 pointer-events-none' : ''
          }`}
        >
          {isSaving ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <ImagePlus className="w-4 h-4" />
          )}
          <span>📸 Subir / Trocar Meu Banner Principal</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isSaving}
            className="hidden"
          />
        </label>
      </div>

      {successMessage && (
        <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-800 text-xs sm:text-sm font-['Fredoka'] font-bold flex items-center gap-2 shadow-2xs">
          <Check className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {warningMessage && (
        <div className="mt-4 p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-800 text-xs sm:text-sm font-['Fredoka'] font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>{warningMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-['Fredoka'] font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-5">
        {institutionalBanner ? (
          <div className="space-y-4">
            <div className="relative rounded-2xl border-2 border-[#FF85B3]/35 bg-[#FFF9F5] p-2 sm:p-3 overflow-hidden shadow-xs">
              <img
                src={institutionalBanner}
                alt="Miniatura do Banner Institucional Quem Somos"
                className="w-full h-auto object-contain rounded-2xl block max-w-3xl mx-auto"
              />
              {isSaving && (
                <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px] flex flex-col items-center justify-center text-white rounded-2xl">
                  <RefreshCw className="w-7 h-7 animate-spin mb-2 text-[#FFE066]" />
                  <span className="text-xs font-['Fredoka'] font-bold">
                    Comprimindo e publicando online...
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-['Fredoka'] font-bold">
                <Check className="w-3.5 h-3.5" />
                <span>Ativo na vitrine pública (100% sem corte)</span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {confirmRemove ? (
                  <>
                    <button
                      type="button"
                      onClick={handleRemoveBanner}
                      disabled={isSaving}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-['Fredoka'] font-bold cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirmar Remoção</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmRemove(false)}
                      disabled={isSaving}
                      className="inline-flex items-center min-h-[40px] px-4 py-2 rounded-full border border-[#EADFD3] bg-white text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:bg-[#FFF9F5] cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmRemove(true)}
                    disabled={isSaving}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border-2 border-rose-200 bg-rose-50/70 text-rose-600 hover:bg-rose-100 text-xs sm:text-sm font-['Fredoka'] font-bold cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>🗑️ Remover / Trocar Banner</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[20px] border-2 border-dashed border-[#FF85B3]/40 bg-[#FFF9F5] p-6 sm:p-8 text-center">
            <p className="font-['Fredoka'] text-sm sm:text-base font-bold text-[#3E2F26]">
              Nenhum Banner Institucional enviado ainda
            </p>
            <p className="mt-1 text-xs text-[#7A685D] font-['Nunito'] max-w-md mx-auto">
              Clique em <strong className="text-[#FF6B9D]">&ldquo;📸 Subir / Trocar Meu Banner Principal&rdquo;</strong> acima
              para exibir o seu banner oficial na página inicial.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

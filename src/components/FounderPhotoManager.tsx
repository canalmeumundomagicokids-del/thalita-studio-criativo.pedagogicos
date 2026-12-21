import { useState, useRef } from 'react';
import { Camera, Check, RefreshCw, Trash2, User, Sparkles, AlertCircle } from 'lucide-react';
import { saveFounderPhotoToStore, removeFounderPhotoFromStore } from '../services/storeSync.ts';

interface FounderPhotoManagerProps {
  founderPhoto: string | null;
  adminPassword?: string;
  onPhotoUpdated: (photoUrl: string | null) => void;
  showToast?: (message: string) => void;
}

/**
 * Processa a foto original da usuária mantendo nitidez máxima,
 * sem aplicar filtros, vinhetas ou alterações no rosto.
 */
async function processFounderPhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Redimensiona proporcionalmente apenas se a foto for gigantesca (>1400px),
        // preservando 100% das cores e detalhes do rosto sem nenhum filtro.
        const maxDimension = 1400;
        let targetWidth = img.width;
        let targetHeight = img.height;

        if (img.width > maxDimension || img.height > maxDimension) {
          if (img.width >= img.height) {
            targetWidth = maxDimension;
            targetHeight = Math.round((img.height / img.width) * maxDimension);
          } else {
            targetHeight = maxDimension;
            targetWidth = Math.round((img.width / img.height) * maxDimension);
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Falha ao processar canvas'));
          return;
        }

        // Desenho direto sem filtros de cor ou distorções
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Gera JPEG de alta fidelidade (0.92) mantendo a nitidez perfeita
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Formato de foto inválido'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Erro ao ler arquivo da galeria'));
    reader.readAsDataURL(file);
  });
}

export function FounderPhotoManager({
  founderPhoto,
  adminPassword,
  onPhotoUpdated,
  showToast,
}: FounderPhotoManagerProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage('');
    setIsUploading(true);

    try {
      const processedUrl = await processFounderPhotoFile(file);
      await saveFounderPhotoToStore(processedUrl, adminPassword);
      onPhotoUpdated(processedUrl);
      showToast?.('✅ Foto da fundadora salva com sucesso! Visível na seção Quem Somos da vitrine.');
    } catch (err: any) {
      setErrorMessage(err?.message || 'Não foi possível carregar a imagem. Tente outro arquivo JPG ou PNG.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemovePhoto = async () => {
    if (!window.confirm('Deseja realmente remover a foto da fundadora da vitrine?')) {
      return;
    }
    setIsUploading(true);
    try {
      await removeFounderPhotoFromStore(adminPassword);
      onPhotoUpdated(null);
      showToast?.('Foto da fundadora removida da vitrine.');
    } catch {
      setErrorMessage('Erro ao remover a foto.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-[#FFB36B]/25 p-5 sm:p-6 shadow-[0_4px_16px_rgba(255,133,179,0.06)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#FFB36B]/20">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/30 text-[#FF85B3] font-['Fredoka'] text-xs font-bold mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FF85B3]" />
            <span>Seção Institucional Quem Somos</span>
          </div>
          <h2 className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26]">
            📸 Foto da Fundadora (Seção Quem Somos)
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#7A685D] font-['Nunito'] max-w-2xl">
            Suba sua foto original direto da galeria do celular ou computador. Ela será exibida em
            formato quadrado com moldura Candy Colors e cantos arredondados na vitrine pública.
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="mt-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-['Fredoka'] font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col md:flex-row items-center gap-6">
        {/* Enquadramento Quadrado Fiel (280x280 na vitrine, aqui 200x200 no painel) */}
        <div className="relative shrink-0">
          <div className="p-2 rounded-[28px] bg-gradient-to-tr from-[#FFE066] via-[#FF85B3] to-[#80D4FF] shadow-[0_8px_24px_rgba(255,133,179,0.18)]">
            <div className="p-1 rounded-[24px] bg-white">
              <div className="w-48 h-48 sm:w-52 sm:h-52 aspect-square rounded-[20px] overflow-hidden bg-gradient-to-br from-[#FFF0F6] to-[#FFF9F5] border-2 border-[#FF85B3]/30 flex items-center justify-center relative">
                {founderPhoto ? (
                  <img
                    src={founderPhoto}
                    alt="Foto da Fundadora Thalita"
                    className="w-full h-full object-cover rounded-[20px]"
                    style={{ objectPosition: 'center top' }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#FFF0F6] border-2 border-[#FF85B3]/30 flex items-center justify-center text-[#FF85B3] mb-2 shadow-inner">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="font-['Fredoka'] font-bold text-xs text-[#3E2F26]">
                      Sem foto cadastrada
                    </span>
                    <span className="font-['Caveat'] text-xs text-[#FF85B3] font-bold mt-0.5">
                      Suba a sua foto original!
                    </span>
                  </div>
                )}

                {isUploading && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-3 rounded-[20px]">
                    <RefreshCw className="w-7 h-7 animate-spin mb-2 text-[#FFE066]" />
                    <span className="text-xs font-['Fredoka'] font-bold">Salvando foto...</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {founderPhoto && (
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#25D366] text-white text-[11px] font-['Fredoka'] font-bold flex items-center gap-1 shadow-xs whitespace-nowrap">
              <Check className="w-3.5 h-3.5" />
              <span>Ativa na Vitrine</span>
            </div>
          )}
        </div>

        {/* Controles de Ação e Upload */}
        <div className="flex-1 w-full space-y-3.5">
          <div className="bg-[#FFF9F5] rounded-2xl border border-[#FFB36B]/25 p-4 space-y-2">
            <h3 className="font-['Fredoka'] font-bold text-sm text-[#3E2F26] flex items-center gap-2">
              <span>💖 Enquadramento Centrado no Rosto</span>
            </h3>
            <p className="text-xs text-[#7A685D] leading-relaxed font-['Nunito']">
              A foto enviada é processada em alta definição preservando o tom natural, nitidez e
              iluminação original do seu rosto. Na vitrine, ela recebe a moldura dupla em Candy Colors
              (rosa chiclete e douradinho suave) com cantos arredondados.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_4px_14px_rgba(255,133,179,0.35)] cursor-pointer hover:scale-102 ${
                isUploading ? 'opacity-60 pointer-events-none' : ''
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>
                {founderPhoto ? '📸 Trocar Foto da Fundadora' : '📸 Subir Minha Foto Original da Galeria'}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isUploading}
                className="hidden"
              />
            </label>

            {founderPhoto && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                disabled={isUploading}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 text-xs sm:text-sm font-['Fredoka'] font-semibold cursor-pointer transition-all disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                <span>Excluir Foto</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#7A685D] font-['Nunito']">
            💡 Dica: Você pode tirar uma foto agora pelo celular ou selecionar da galeria.
          </p>
        </div>
      </div>
    </section>
  );
}

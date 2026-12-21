import React, { useState } from 'react';

export interface PromoBannerItem {
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
  order?: number;
}

interface ImageBannerManagerProps {
  banners: PromoBannerItem[];
  adminPassword: string;
  onBannersUpdated: (banners: PromoBannerItem[]) => void;
}

export const ImageBannerManager: React.FC<ImageBannerManagerProps> = ({
  banners,
  adminPassword,
  onBannersUpdated,
}) => {
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Compress image helper (max width 1200px)
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxWidth = 1200;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas context failed'));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          resolve(dataUrl);
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      let currentBanners = [...banners];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const compressedDataUrl = await compressImage(file);

        const res = await fetch('/api/banners', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': adminPassword,
          },
          body: JSON.stringify({
            imageUrl: compressedDataUrl,
            title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
            subtitle: 'Recursos pedagógicos plastificados para todas as crianças',
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Erro ao enviar banner.');
        }

        const data = await res.json();
        currentBanners = data.banners;
      }

      onBannersUpdated(currentBanners);
      setSuccessMsg(`✅ ${files.length} banner(s) enviado(s) e otimizado(s) com sucesso!`);
      e.target.value = '';
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao enviar imagens.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteBanner = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este banner promocional?')) return;

    try {
      const res = await fetch(`/api/banners/${id}`, {
        method: 'DELETE',
        headers: {
          'x-admin-password': adminPassword,
        },
      });

      if (!res.ok) {
        throw new Error('Erro ao excluir banner.');
      }

      const data = await res.json();
      onBannersUpdated(data.banners);
      setSuccessMsg('🗑️ Banner removido com sucesso.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao excluir banner.');
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= banners.length) return;

    const copy = [...banners];
    const [moved] = copy.splice(index, 1);
    copy.splice(newIndex, 0, moved);

    const bannerIds = copy.map((b) => b.id);

    try {
      const res = await fetch('/api/banners/reorder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ bannerIds }),
      });

      if (!res.ok) throw new Error('Erro ao reordenar banners.');

      const data = await res.json();
      onBannersUpdated(data.banners);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao reordenar.');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EADFD3] mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold font-['Fredoka'] text-[#3E2F26] flex items-center gap-2">
            <span>🖼️</span> Banners Promocionais da Vitrine (Upload de Imagens)
          </h3>
          <p className="text-sm text-[#7A685D] mt-1">
            Envie imagens PNG ou JPG (comprimidas automaticamente para 1200px). Quando houver banners cadastrados, eles substituirão o carrossel padrão no topo da loja.
          </p>
        </div>

        <label className={`cursor-pointer bg-[#FF6B9D] hover:bg-[#ff5288] text-white font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm ${uploading ? 'opacity-60 cursor-not-allowed' : ''}`}>
          <span>📸</span>
          <span>{uploading ? 'Otimizando e Enviando...' : 'Subir Imagens de Banner'}</span>
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={handleFilesSelected}
          />
        </label>
      </div>

      {errorMsg && (
        <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4 text-sm font-medium border border-red-200">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl mb-4 text-sm font-medium border border-emerald-200">
          {successMsg}
        </div>
      )}

      {banners.length === 0 ? (
        <div className="text-center py-10 bg-[#FFF9F5] rounded-xl border-2 border-dashed border-[#EADFD3] px-4">
          <span className="text-3xl block mb-2">🖼️</span>
          <p className="font-['Fredoka'] font-semibold text-[#3E2F26]">Nenhum banner promocional cadastrado ainda.</p>
          <p className="text-xs text-[#7A685D] mt-1 max-w-md mx-auto">
            Clique no botão acima para adicionar banners em destaque que passarão automaticamente na vitrine principal da loja.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className="bg-[#FFF9F5] border border-[#EADFD3] rounded-xl p-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/9] bg-gray-100 rounded-lg overflow-hidden mb-3 border border-gray-200">
                <img
                  src={banner.imageUrl}
                  alt={banner.title || `Banner ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-[#3E2F26]/80 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  #{index + 1}
                </span>
              </div>

              <div>
                <p className="font-['Fredoka'] font-bold text-sm text-[#3E2F26] truncate">
                  {banner.title || `Banner ${index + 1}`}
                </p>
                <p className="text-xs text-[#7A685D] truncate mt-0.5">
                  {banner.subtitle || 'Destaque da loja'}
                </p>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#EADFD3]">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="Mover para esquerda/cima"
                    disabled={index === 0}
                    onClick={() => handleMove(index, 'up')}
                    className="p-1.5 rounded-lg bg-white border border-[#EADFD3] text-[#3E2F26] disabled:opacity-30 hover:bg-[#E8F7FF] transition-all text-xs"
                  >
                    ◀️
                  </button>
                  <button
                    type="button"
                    title="Mover para direita/baixo"
                    disabled={index === banners.length - 1}
                    onClick={() => handleMove(index, 'down')}
                    className="p-1.5 rounded-lg bg-white border border-[#EADFD3] text-[#3E2F26] disabled:opacity-30 hover:bg-[#E8F7FF] transition-all text-xs"
                  >
                    ▶️
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteBanner(banner.id)}
                  className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                >
                  <span>🗑️</span> Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import { Lock, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_URL,
  WHATSAPP_QUOTE_URL,
} from '../utils/pricing.ts';
import { PinterestButton } from './PinterestButton.tsx';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#FFB36B]/25 text-[#3E2F26] pb-20 sm:pb-10">
      {/* Faixa Candy Colors */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF85B3] via-[#FFE066] to-[#80D4FF]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-8 text-center space-y-4">
        <div className="space-y-1.5">
          <p className="font-['Fredoka'] font-bold text-xl sm:text-2xl text-[#FF6B9D]">
            Thalita Studio Criativo
          </p>
          <p className="text-xs sm:text-sm text-[#4A4E69] font-['Nunito'] max-w-md mx-auto leading-relaxed">
            Recursos pedagógicos plastificados feitos com amor de mãe para transformar o aprendizado. 💖
          </p>
        </div>

        {/* Botões diretos e limpos */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <a
            href={WHATSAPP_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 fill-white text-[#25D366] shrink-0" />
            <span>WhatsApp</span>
          </a>

          <PinterestButton size="md" />

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-95 text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-xs hover:scale-102 whitespace-nowrap"
          >
            <span aria-hidden="true">📸</span>
            <span>Instagram</span>
          </a>
        </div>

        <div className="pt-3 border-t border-[#FFB36B]/20 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-[#7A685D] font-['Fredoka']">
          <span>© {new Date().getFullYear()} Thalita Studio Criativo</span>
          <button
            type="button"
            onClick={onNavigateAdmin}
            className="inline-flex items-center gap-1 text-[#7A685D] hover:text-[#FF6B9D] cursor-pointer transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>Área Restrita (/admin)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

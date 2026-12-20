import { Lock, MapPin, MessageCircle, Package } from 'lucide-react';
import {
  INSTAGRAM_URL,
  PINTEREST_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHATSAPP_QUOTE_URL,
} from '../utils/pricing.ts';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#EADFD3] text-[#3E2F26] pb-24 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-serif font-bold text-xl text-[#C57B57]">
                Thalita
              </span>
              <span className="text-[10px] font-extrabold tracking-widest text-[#7A685D] uppercase">
                STUDIO CRIATIVO
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-[#7A685D] leading-relaxed">
              Materiais pedagógicos plastificados artesanais com acabamento de alta resistência em Polaseal,
              cantos arredondados e velcro resistente — desenvolvidos com amor para crianças autistas (TEA),
              famílias, escolas e terapeutas.
            </p>
            <div className="flex items-center gap-3 mt-3.5 text-xs font-bold text-[#7A685D]">
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C57B57] transition-colors"
              >
                📌 Pinterest
              </a>
              <span>·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C57B57] transition-colors"
              >
                📸 @big.artes.digitais
              </a>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <h3 className="font-bold text-[#3E2F26]">Prazo de Confecção e Pagamento</h3>
            <p className="flex items-start gap-2 text-[#7A685D] leading-relaxed">
              <Package className="w-4 h-4 text-[#C57B57] shrink-0 mt-0.5" />
              <span>
                📦 Produto Físico Artesanal: Confecção em até 10 dias úteis + prazo dos Correios
                para todo o Brasil (ou retirada em São Mateus - SP).
              </span>
            </p>
            <p className="flex items-start gap-2 text-[#7A685D] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#B88E4A] shrink-0 mt-0.5" />
              <span>
                ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50% entrada + 50% na entrega): valor
                integral acima de R$ 100,00 • 💳 Link de Pagamento (cartão de crédito).
              </span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-[#3E2F26]">Atendimento pelo WhatsApp</h3>
            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#C57B57] text-white text-xs sm:text-sm font-bold hover:bg-[#AC623F] transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A685D] hover:text-[#C57B57] cursor-pointer transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Painel Administrativo (/admin)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#EADFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7A685D]">
          <p>
            © {new Date().getFullYear()} Thalita Studio Criativo • Materiais Pedagógicos. Todos os direitos reservados.
          </p>
          <p className="tabular-nums">
            ⚡ Pix 5% OFF · 🤝 Pix 2x acima de R$ 100 · 💳 Link de Pagamento
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Lock, MapPin, MessageCircle, Package } from 'lucide-react';
import {
  INSTAGRAM_URL,
  PINTEREST_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_QUOTE_URL,
} from '../utils/pricing.ts';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#FFB36B]/20 text-[#3E2F26] pb-24 sm:pb-14">
      {/* Faixa sutil Candy Colors no rodapé */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF85B3] via-[#FFE066] via-[#8CE9D4] to-[#80D4FF]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-['Fredoka'] font-bold text-2xl text-[#FF85B3]">
                Thalita
              </span>
              <span className="font-['Fredoka'] text-xs font-semibold tracking-wider text-[#FFB36B] uppercase">
                STUDIO CRIATIVO • PEDAGÓGICOS
              </span>
            </div>
            <p className="font-['Caveat'] text-base text-[#FF85B3] font-bold">
              ✨ Carinho, inclusão e desenvolvimento em cada detalhe.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#7A685D] leading-relaxed font-['Nunito']">
              Materiais pedagógicos plastificados artesanais com acabamento de alta resistência em Polaseal,
              cantos arredondados e velcro resistente — desenvolvidos com amor para crianças autistas (TEA),
              famílias, escolas e terapeutas.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-3.5 text-xs font-['Fredoka'] font-semibold text-[#7A685D]">
              <a
                href="#quem-somos"
                className="hover:text-[#FF85B3] transition-colors text-[#FF85B3]"
              >
                💖 Quem Somos
              </a>
              <span>·</span>
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF85B3] transition-colors"
              >
                📌 Pinterest
              </a>
              <span>·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#80D4FF] transition-colors"
              >
                📸 @big.artes.digitais
              </a>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <h3 className="font-['Fredoka'] font-bold text-[#3E2F26]">Prazo de Confecção e Pagamento</h3>
            <p className="flex items-start gap-2 text-[#7A685D] leading-relaxed font-['Nunito']">
              <Package className="w-4 h-4 text-[#80D4FF] shrink-0 mt-0.5 stroke-[2.2]" />
              <span>
                📦 Produto Físico Artesanal: Confecção em até 10 dias úteis + prazo dos Correios
                para todo o Brasil (ou retirada em São Mateus - SP).
              </span>
            </p>
            <p className="flex items-start gap-2 text-[#7A685D] leading-relaxed font-['Nunito']">
              <MapPin className="w-4 h-4 text-[#48CDB0] shrink-0 mt-0.5 stroke-[2.2]" />
              <span>
                ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50% entrada + 50% na entrega): valor
                integral acima de R$ 100,00 • 💳 Link de Pagamento no cartão.
              </span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-['Fredoka'] text-xs sm:text-sm font-bold text-[#3E2F26]">Atendimento pelo WhatsApp</h3>
            {/* Botão em Verde Oficial do WhatsApp #25D366 */}
            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="inline-flex items-center gap-1.5 text-xs font-['Fredoka'] font-semibold text-[#7A685D] hover:text-[#FF85B3] cursor-pointer transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Painel Administrativo (/admin)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#FFB36B]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7A685D] font-['Fredoka']">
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

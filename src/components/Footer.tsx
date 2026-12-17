import { Lock, MapPin, MessageCircle, Package } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../utils/pricing.ts';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/80 text-slate-700 pb-20 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Thalita Criativa • Recursos Pedagógicos
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              Fabricação artesanal plastificada com acabamento resistente em Polaseal, cantos
              arredondados e velcro durável — recursos educativos pensados para crianças autistas
              (TEA), pais, escolas, fonoaudiólogos e terapeutas.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-bold text-slate-900">Prazo de Confecção e Pagamento</h3>
            <p className="flex items-start gap-2 text-slate-600 leading-relaxed">
              <Package className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>
                📦 Produto Físico Artesanal: Confecção em até 10 dias úteis + prazo dos Correios
                para todo o Brasil (ou retirada em São Mateus - SP).
              </span>
            </p>
            <p className="flex items-start gap-2 text-slate-600 leading-relaxed">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50% entrada + 50% na entrega): valor
                integral acima de R$ 100,00 • 💳 Link de Pagamento (cartão com taxa da operadora).
              </span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Fale com a Thalita</h3>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Olá, Thalita Criativa! Gostaria de saber mais sobre os recursos pedagógicos.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Painel Administrativo (/admin)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Thalita Criativa • Recursos Pedagógicos. Todos os direitos
            reservados.
          </p>
          <p>⚡ Pix à vista 5% OFF · 🤝 Pix 2x acima de R$ 100 · 💳 Link de Pagamento</p>
        </div>
      </div>
    </footer>
  );
}

import { FileText, MessageCircle, Truck } from 'lucide-react';
import { WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

export function BenefitsBar() {
  return (
    <section
      aria-label="Benefícios e Diferenciais Candy Colors"
      className="w-full bg-[#FFF9F5] border-b border-[#FFB36B]/20 py-3 text-[#3E2F26]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4 text-xs sm:text-[13px] font-['Fredoka'] font-semibold">
          {/* Benefício 1 */}
          <a
            href={WHATSAPP_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center md:justify-start gap-2.5 py-1 px-2 rounded-xl hover:text-[#25D366] transition-colors group"
          >
            <span className="w-7 h-7 rounded-full bg-[#EAFBF3] border border-[#25D366]/40 flex items-center justify-center text-[#25D366] shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
              <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
            </span>
            <span className="text-center md:text-left">
              💬 Atendimento 100% personalizado pelo WhatsApp
            </span>
          </a>

          {/* Benefício 2 */}
          <div className="flex items-center justify-center gap-2.5 py-1 px-2">
            <span className="w-7 h-7 rounded-full bg-[#FFF6EE] border border-[#FFB36B]/40 flex items-center justify-center text-[#FFB36B] shrink-0 shadow-2xs">
              <Truck className="w-3.5 h-3.5 stroke-[2.2]" />
            </span>
            <span className="text-center">
              🚚 Envio para todo o Brasil (Materiais Plastificados e Encadernados)
            </span>
          </div>

          {/* Benefício 3 */}
          <div className="flex items-center justify-center md:justify-end gap-2.5 py-1 px-2">
            <span className="w-7 h-7 rounded-full bg-[#F0FAFF] border border-[#80D4FF]/40 flex items-center justify-center text-[#80D4FF] shrink-0 shadow-2xs">
              <FileText className="w-3.5 h-3.5 stroke-[2.2]" />
            </span>
            <span className="text-center md:text-right">
              📄 Opção de Apostilas Digitais em PDF
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

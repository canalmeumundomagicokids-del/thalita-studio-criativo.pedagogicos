import { FileText, MessageCircle, Truck } from 'lucide-react';
import { WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

export function BenefitsBar() {
  return (
    <section
      aria-label="Benefícios e Diferenciais"
      className="w-full bg-[#F6EDE4]/60 border-b border-[#EADFD3] py-3 text-[#3E2F26]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4 text-xs sm:text-[13px] font-bold">
          {/* Benefício 1 */}
          <a
            href={WHATSAPP_QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center md:justify-start gap-2.5 py-1 px-2 rounded-lg hover:text-[#C57B57] transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-[#FFFFFF] border border-[#EADFD3] flex items-center justify-center text-[#C57B57] shrink-0 shadow-2xs">
              <MessageCircle className="w-3.5 h-3.5" />
            </span>
            <span className="text-center md:text-left">
              💬 Atendimento 100% personalizado pelo WhatsApp
            </span>
          </a>

          {/* Benefício 2 */}
          <div className="flex items-center justify-center gap-2.5 py-1 px-2">
            <span className="w-7 h-7 rounded-full bg-[#FFFFFF] border border-[#EADFD3] flex items-center justify-center text-[#B88E4A] shrink-0 shadow-2xs">
              <Truck className="w-3.5 h-3.5" />
            </span>
            <span className="text-center">
              🚚 Envio para todo o Brasil (Materiais Plastificados e Encadernados)
            </span>
          </div>

          {/* Benefício 3 */}
          <div className="flex items-center justify-center md:justify-end gap-2.5 py-1 px-2">
            <span className="w-7 h-7 rounded-full bg-[#FFFFFF] border border-[#EADFD3] flex items-center justify-center text-[#C57B57] shrink-0 shadow-2xs">
              <FileText className="w-3.5 h-3.5" />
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

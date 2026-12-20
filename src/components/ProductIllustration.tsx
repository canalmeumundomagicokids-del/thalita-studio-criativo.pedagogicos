import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { IllustrationKey, SkillCategory } from '../types.ts';

interface ProductVisualProps {
  name: string;
  category: SkillCategory;
  imageUrl?: string;
  illustrationKey?: IllustrationKey;
  className?: string;
}

const CATEGORY_BACKDROP: Record<string, string> = {
  'Alfabetização': 'bg-[#FBF8F3]',
  'Autismo / TEA': 'bg-[#FBF8F3]',
  'Rotina Visual': 'bg-[#FBF8F3]',
  'Coordenação Motora': 'bg-[#FBF8F3]',
  'Pareamento': 'bg-[#FBF8F3]',
  'Cores e Formas': 'bg-[#FBF8F3]',
  'Vida Diária (AVDs)': 'bg-[#FBF8F3]',
  'Inglês Lúdico': 'bg-[#FBF8F3]',
  'Materiais em PDF': 'bg-[#FBF8F3]',
  'Rotinas para Autistas': 'bg-[#FBF8F3]',
  'Cognição': 'bg-[#FBF8F3]',
  'Linguagem': 'bg-[#FBF8F3]',
  'Coordenação motora': 'bg-[#FBF8F3]',
  'Sócio emocional': 'bg-[#FBF8F3]',
  'Ciências': 'bg-[#FBF8F3]',
};

function CustomPedagogicalSvg({ illustrationKey }: { illustrationKey: IllustrationKey }) {
  switch (illustrationKey) {
    case 'comunicacao_alternativa':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF8FF" />
          <rect x="34" y="28" width="332" height="244" rx="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
          <rect x="50" y="42" width="300" height="34" rx="10" fill="#0EA5E9" />
          <text x="200" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            EU QUERO / PRECISO
          </text>
          {[
            { x: 54, y: 92, bg: '#FEF3C7', stroke: '#F59E0B', label: 'ÁGUA', icon: 'drop' },
            { x: 154, y: 92, bg: '#DCFCE7', stroke: '#10B981', label: 'COMIDA', icon: 'apple' },
            { x: 254, y: 92, bg: '#E0F2FE', stroke: '#0284C7', label: 'BANHEIRO', icon: 'bath' },
            { x: 54, y: 180, bg: '#FFE4E6', stroke: '#F43F5E', label: 'PAUSA', icon: 'pause' },
            { x: 154, y: 180, bg: '#F3E8FF', stroke: '#9333EA', label: 'BRINCAR', icon: 'blocks' },
            { x: 254, y: 180, bg: '#FEF9C3', stroke: '#CA8A04', label: 'AJUDA', icon: 'hand' },
          ].map((card) => (
            <g key={card.label} transform={`translate(${card.x}, ${card.y})`}>
              <rect width="88" height="74" rx="12" fill={card.bg} stroke={card.stroke} strokeWidth="2" />
              <circle cx="44" cy="11" r="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              {card.icon === 'drop' && (
                <path d="M44 20 C35 32 34 41 44 45 C54 41 53 32 44 20 Z" fill="#38BDF8" />
              )}
              {card.icon === 'apple' && (
                <g>
                  <circle cx="44" cy="34" r="11" fill="#EF4444" />
                  <path d="M44 23 Q48 17 52 20" stroke="#16A34A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </g>
              )}
              {card.icon === 'bath' && (
                <g>
                  <rect x="33" y="25" width="22" height="16" rx="4" fill="#0EA5E9" />
                  <circle cx="44" cy="33" r="4" fill="#FFFFFF" />
                </g>
              )}
              {card.icon === 'pause' && (
                <g>
                  <rect x="36" y="23" width="6" height="20" rx="2" fill="#F43F5E" />
                  <rect x="46" y="23" width="6" height="20" rx="2" fill="#F43F5E" />
                </g>
              )}
              {card.icon === 'blocks' && (
                <g>
                  <rect x="31" y="28" width="12" height="12" rx="2" fill="#A855F7" />
                  <rect x="45" y="28" width="12" height="12" rx="2" fill="#FBBF24" />
                  <rect x="38" y="18" width="12" height="10" rx="2" fill="#34D399" />
                </g>
              )}
              {card.icon === 'hand' && (
                <circle cx="44" cy="33" r="11" fill="#F59E0B" />
              )}
              <text x="44" y="64" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {card.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'aprendendo_nome':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFBEB" />
          <rect x="30" y="26" width="340" height="248" rx="18" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="3" />
          <rect x="48" y="44" width="76" height="84" rx="12" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="86" cy="76" r="16" fill="#38BDF8" opacity="0.35" />
          <circle cx="86" cy="72" r="8" fill="#0284C7" />
          <path d="M72 95 C72 86 100 86 100 95" fill="#0284C7" />
          <text x="86" y="116" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="700">FOTO</text>

          <text x="142" y="64" fill="#1E293B" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            MEU NOME É:
          </text>
          {[
            { letter: 'L', bg: '#DBEAFE', border: '#3B82F6' },
            { letter: 'U', bg: '#DCFCE7', border: '#10B981' },
            { letter: 'C', bg: '#FEF3C7', border: '#F59E0B' },
            { letter: 'A', bg: '#FFE4E6', border: '#F43F5E' },
            { letter: 'S', bg: '#E0E7FF', border: '#6366F1' },
          ].map((item, idx) => (
            <g key={item.letter} transform={`translate(${142 + idx * 42}, 78)`}>
              <rect width="36" height="44" rx="8" fill={item.bg} stroke={item.border} strokeWidth="2" />
              <circle cx="18" cy="8" r="2.5" fill="#FFFFFF" />
              <text x="18" y="31" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                {item.letter}
              </text>
            </g>
          ))}

          <rect x="48" y="148" width="304" height="54" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="64" y1="184" x2="336" y2="184" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="179" textAnchor="middle" fill="#CBD5E1" fontSize="22" fontWeight="700" letterSpacing="10">
            L U C A S
          </text>

          <rect x="48" y="218" width="210" height="34" rx="8" fill="#FEF9C3" />
          <text x="153" y="239" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">
            APAGUE E ESCREVA · VELCRO MÓVEL
          </text>
          <g transform="translate(274, 224) rotate(-8)">
            <rect width="74" height="14" rx="7" fill="#F26B5B" />
            <rect x="60" y="2" width="12" height="10" rx="3" fill="#1E293B" />
          </g>
        </svg>
      );

    case 'numeros_quantidades':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#ECFDF5" />
          <rect x="28" y="26" width="344" height="248" rx="18" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="3" />
          <text x="200" y="58" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            NÚMEROS E QUANTIDADES · 1 AO 20
          </text>
          {[
            { num: '1', dots: 1, color: '#38BDF8', bg: '#E0F2FE', x: 48, y: 78 },
            { num: '2', dots: 2, color: '#34D399', bg: '#D1FAE5', x: 156, y: 78 },
            { num: '3', dots: 3, color: '#FBBF24', bg: '#FEF3C7', x: 264, y: 78 },
            { num: '4', dots: 4, color: '#FB7185', bg: '#FFE4E6', x: 48, y: 172 },
            { num: '5', dots: 5, color: '#60A5FA', bg: '#DBEAFE', x: 156, y: 172 },
            { num: '20', dots: 6, color: '#10B981', bg: '#ECFDF5', x: 264, y: 172 },
          ].map((tile) => (
            <g key={tile.num} transform={`translate(${tile.x}, ${tile.y})`}>
              <rect width="90" height="78" rx="12" fill={tile.bg} stroke={tile.color} strokeWidth="2" />
              <text x="22" y="34" fill="#0F172A" fontSize="22" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                {tile.num}
              </text>
              <g transform="translate(46, 16)">
                {Array.from({ length: tile.dots }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(i % 2) * 16 + 8}
                    cy={Math.floor(i / 2) * 15 + 8}
                    r="5.5"
                    fill={tile.color}
                  />
                ))}
              </g>
              <circle cx="45" cy="66" r="4" fill="#FFFFFF" stroke="#CBD5E1" />
            </g>
          ))}
        </svg>
      );

    case 'estimulo_fala':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FEFCE8" />
          <rect x="28" y="24" width="344" height="252" rx="18" fill="#FFFFFF" stroke="#FDE047" strokeWidth="3" />
          {[
            { x: 48, y: 48, title: 'BO - LA', word: 'BOLA', color: '#0EA5E9', bg: '#E0F2FE' },
            { x: 208, y: 48, title: 'PA - TO', word: 'PATO', color: '#F59E0B', bg: '#FEF3C7' },
            { x: 48, y: 162, title: 'SOPRO', word: 'PENINHA', color: '#10B981', bg: '#D1FAE5' },
            { x: 208, y: 162, title: 'FONEMA /F/', word: 'FOCA', color: '#F26B5B', bg: '#FFE4E6' },
          ].map((c, idx) => (
            <g key={c.word} transform={`translate(${c.x}, ${c.y})`}>
              <rect width="144" height="96" rx="14" fill={c.bg} stroke={c.color} strokeWidth="2" />
              <rect x="12" y="12" width="120" height="24" rx="6" fill="#FFFFFF" />
              <text x="72" y="28" textAnchor="middle" fill={c.color} fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                {c.title}
              </text>
              {idx === 0 && <circle cx="44" cy="64" r="16" fill="#38BDF8" />}
              {idx === 1 && <ellipse cx="44" cy="65" rx="16" ry="12" fill="#FBBF24" />}
              {idx === 2 && (
                <path d="M28 66 Q44 48 60 64 Q44 74 28 66 Z" fill="#34D399" />
              )}
              {idx === 3 && <circle cx="44" cy="64" r="15" fill="#FB7185" />}
              <text x="98" y="68" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                {c.word}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'escrevendo_letras':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF6FF" />
          <rect x="30" y="26" width="340" height="248" rx="18" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
          <rect x="48" y="42" width="304" height="32" rx="8" fill="#38BDF8" />
          <text x="200" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            CURSIVA &amp; BASTÃO · APAGUE E ESCREVA
          </text>
          <g transform="translate(54, 94)">
            <rect width="136" height="114" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <text x="68" y="56" textAnchor="middle" fill="#0EA5E9" fontSize="42" fontWeight="800">Aa</text>
            <line x1="16" y1="88" x2="120" y2="88" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.5" />
            <text x="68" y="104" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="600">LETRA BASTÃO</text>
          </g>
          <g transform="translate(210, 94)">
            <rect width="136" height="114" rx="12" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
            <text x="68" y="56" textAnchor="middle" fill="#D97706" fontSize="40" fontStyle="italic" fontWeight="700">Aa</text>
            <line x1="16" y1="88" x2="120" y2="88" stroke="#F59E0B" strokeDasharray="4 4" strokeWidth="1.5" />
            <text x="68" y="104" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="600">LETRA CURSIVA</text>
          </g>
          <g transform="translate(76, 232)">
            <rect width="200" height="16" rx="8" fill="#10B981" />
            <rect x="180" y="2" width="32" height="12" rx="4" fill="#1E293B" />
            <circle cx="236" cy="8" r="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'tracados_labirintos':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F0F9FF" />
          <rect x="30" y="26" width="340" height="248" rx="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
          <text x="200" y="58" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
            TRAÇADOS, LABIRINTOS E PINÇA
          </text>
          <circle cx="72" cy="100" r="14" fill="#FBBF24" />
          <path d="M96 100 Q136 74 176 100 T256 100 T326 100" fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <circle cx="332" cy="100" r="12" fill="#34D399" />

          <circle cx="72" cy="160" r="14" fill="#FB7185" />
          <path d="M96 160 L146 138 L196 182 L246 138 L296 182 L326 160" fill="none" stroke="#F26B5B" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <circle cx="332" cy="160" r="12" fill="#0EA5E9" />

          <rect x="56" y="204" width="288" height="46" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
          <path d="M84 227 C120 205 160 248 200 227 C240 205 280 248 316 227" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'baralho_expressoes':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFF1F2" />
          {[
            { x: 42, y: 42, rot: -5, bg: '#FEF9C3', stroke: '#FACC15', label: 'ALEGRIA', mood: 'happy' },
            { x: 146, y: 34, rot: 0, bg: '#E0F2FE', stroke: '#38BDF8', label: 'EMPATIA', mood: 'kind' },
            { x: 250, y: 42, rot: 5, bg: '#DCFCE7', stroke: '#34D399', label: 'CALMA', mood: 'calm' },
          ].map((card) => (
            <g key={card.label} transform={`translate(${card.x}, ${card.y}) rotate(${card.rot})`}>
              <rect width="108" height="160" rx="14" fill="#FFFFFF" stroke={card.stroke} strokeWidth="3" />
              <rect x="10" y="10" width="88" height="106" rx="10" fill={card.bg} />
              <circle cx="54" cy="64" r="28" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
              <circle cx="44" cy="58" r="3.5" fill="#1E293B" />
              <circle cx="64" cy="58" r="3.5" fill="#1E293B" />
              {card.mood === 'happy' && (
                <path d="M42 70 Q54 84 66 70" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
              )}
              {card.mood === 'kind' && (
                <path d="M44 72 Q54 79 64 72" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
              )}
              {card.mood === 'calm' && (
                <line x1="45" y1="73" x2="63" y2="73" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              )}
              <text x="54" y="140" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="800">
                {card.label}
              </text>
            </g>
          ))}
          <rect x="56" y="228" width="288" height="36" rx="10" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="2" />
          <text x="200" y="250" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="700">
            EXPRESSÕES FACIAIS &amp; COMBINADOS
          </text>
        </svg>
      );

    case 'animais_fazenda':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#ECFDF5" />
          <rect x="28" y="26" width="344" height="248" rx="18" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="3" />
          <rect x="44" y="42" width="312" height="118" rx="14" fill="#E0F2FE" />
          <path d="M44 134 Q140 110 230 132 T356 128 L356 160 L44 160 Z" fill="#86EFAC" />
          <rect x="76" y="84" width="70" height="54" rx="4" fill="#EF4444" />
          <polygon points="70,84 111,54 152,84" fill="#B91C1C" />
          <rect x="102" y="108" width="18" height="30" fill="#FEF3C7" />
          <circle cx="316" cy="70" r="16" fill="#FACC15" />

          {[
            { x: 52, label: 'VACA', bg: '#F8FAFC', stroke: '#94A3B8', spot: '#1E293B' },
            { x: 156, label: 'PORCO', bg: '#FFE4E6', stroke: '#FB7185', spot: '#F43F5E' },
            { x: 260, label: 'PATO', bg: '#FEF9C3', stroke: '#FACC15', spot: '#F59E0B' },
          ].map((animal) => (
            <g key={animal.label} transform={`translate(${animal.x}, 178)`}>
              <rect width="88" height="76" rx="12" fill={animal.bg} stroke={animal.stroke} strokeWidth="2" />
              <circle cx="44" cy="10" r="3.5" fill="#FFFFFF" stroke="#CBD5E1" />
              <circle cx="44" cy="36" r="15" fill={animal.spot} opacity="0.85" />
              <text x="44" y="66" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="800">
                {animal.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'estacoes_clima':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F0FDF4" />
          <rect x="28" y="26" width="344" height="248" rx="18" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="3" />
          <text x="200" y="56" textAnchor="middle" fill="#166534" fontSize="14" fontWeight="800">
            ESTAÇÕES, CLIMA &amp; CORPO HUMANO
          </text>
          {[
            { x: 48, y: 74, bg: '#FEF9C3', stroke: '#FACC15', title: 'SOL / VERÃO', color: '#EAB308' },
            { x: 206, y: 74, bg: '#E0F2FE', stroke: '#38BDF8', title: 'CHUVA / INVERNO', color: '#0284C7' },
            { x: 48, y: 170, bg: '#FFEDD5', stroke: '#FB923C', title: 'OUTONO', color: '#EA580C' },
            { x: 206, y: 170, bg: '#DCFCE7', stroke: '#34D399', title: 'CORPO HUMANO', color: '#059669' },
          ].map((box, idx) => (
            <g key={box.title} transform={`translate(${box.x}, ${box.y})`}>
              <rect width="146" height="82" rx="12" fill={box.bg} stroke={box.stroke} strokeWidth="2" />
              {idx === 0 && <circle cx="36" cy="40" r="16" fill={box.color} />}
              {idx === 1 && (
                <g>
                  <rect x="20" y="28" width="34" height="16" rx="8" fill={box.color} />
                  <line x1="28" y1="50" x2="25" y2="58" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="38" y1="50" x2="35" y2="58" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              )}
              {idx === 2 && <ellipse cx="36" cy="40" rx="14" ry="18" fill={box.color} />}
              {idx === 3 && (
                <g>
                  <circle cx="36" cy="28" r="8" fill={box.color} />
                  <rect x="28" y="38" width="16" height="22" rx="6" fill={box.color} />
                </g>
              )}
              <text x="98" y="45" textAnchor="middle" fill="#1E293B" fontSize="10" fontWeight="800">
                {box.title}
              </text>
              <circle cx="132" cy="14" r="3.5" fill="#FFFFFF" stroke="#CBD5E1" />
            </g>
          ))}
        </svg>
      );

    case 'opostos_ilustrado':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FDF4FF" />
          <rect x="28" y="24" width="344" height="252" rx="18" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="3" />
          <rect x="48" y="40" width="304" height="34" rx="10" fill="#9333EA" />
          <text x="200" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            LIVRO DOS OPOSTOS ILUSTRADO
          </text>
          <g transform="translate(48, 92)">
            <rect width="142" height="162" rx="14" fill="#FEF9C3" stroke="#FACC15" strokeWidth="2.5" />
            <circle cx="71" cy="58" r="28" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
            <circle cx="61" cy="52" r="3.5" fill="#1E293B" />
            <circle cx="81" cy="52" r="3.5" fill="#1E293B" />
            <path d="M58 66 Q71 78 84 66" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="71" cy="14" r="4" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="71" y="128" textAnchor="middle" fill="#854D0E" fontSize="15" fontWeight="800">ALEGRE</text>
            <text x="71" y="146" textAnchor="middle" fill="#A16207" fontSize="11" fontWeight="600">DIA / SOL</text>
          </g>
          <g transform="translate(210, 92)">
            <rect width="142" height="162" rx="14" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="71" cy="58" r="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <circle cx="61" cy="52" r="3.5" fill="#1E293B" />
            <circle cx="81" cy="52" r="3.5" fill="#1E293B" />
            <path d="M58 72 Q71 62 84 72" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="71" cy="14" r="4" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="71" y="128" textAnchor="middle" fill="#075985" fontSize="15" fontWeight="800">TRISTE</text>
            <text x="71" y="146" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="600">NOITE / CHUVA</text>
          </g>
        </svg>
      );

    case 'fichario_pecs':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF8FF" />
          <rect x="34" y="24" width="332" height="252" rx="18" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
          <rect x="34" y="24" width="28" height="252" rx="10" fill="#0284C7" />
          {[56, 108, 160, 212].map((y) => (
            <circle key={y} cx="48" cy={y} r="7" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          ))}
          <text x="210" y="54" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
            FICHÁRIO PECS A5 · COMUNICAÇÃO
          </text>
          {[
            { x: 80, y: 72, bg: '#FEF3C7', border: '#F59E0B', title: 'EU QUERO' },
            { x: 170, y: 72, bg: '#DCFCE7', border: '#10B981', title: 'ÁGUA' },
            { x: 260, y: 72, bg: '#FFE4E6', border: '#F43F5E', title: 'BRINCAR' },
            { x: 80, y: 146, bg: '#E0E7FF', border: '#6366F1', title: 'AJUDA' },
            { x: 170, y: 146, bg: '#FCE7F3', border: '#EC4899', title: 'BANHEIRO' },
            { x: 260, y: 146, bg: '#E0F2FE', border: '#0EA5E9', title: 'MAIS' },
          ].map((tile) => (
            <g key={tile.title} transform={`translate(${tile.x}, ${tile.y})`}>
              <rect width="78" height="62" rx="10" fill={tile.bg} stroke={tile.border} strokeWidth="2" />
              <circle cx="39" cy="11" r="3.5" fill="#FFFFFF" stroke="#CBD5E1" />
              <rect x="22" y="20" width="34" height="18" rx="5" fill={tile.border} opacity="0.25" />
              <text x="39" y="52" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800">
                {tile.title}
              </text>
            </g>
          ))}
          <rect x="80" y="224" width="258" height="36" rx="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
          <rect x="92" y="231" width="70" height="22" rx="6" fill="#FEF3C7" stroke="#F59E0B" />
          <rect x="170" y="231" width="70" height="22" rx="6" fill="#DCFCE7" stroke="#10B981" />
          <text x="127" y="245" textAnchor="middle" fill="#1E293B" fontSize="9" fontWeight="800">EU QUERO</text>
          <text x="205" y="245" textAnchor="middle" fill="#1E293B" fontSize="9" fontWeight="800">ÁGUA</text>
        </svg>
      );
  }
}

export function ProductVisual({
  name,
  category,
  imageUrl,
  illustrationKey,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${CATEGORY_BACKDROP[category]} ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (illustrationKey) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${CATEGORY_BACKDROP[category]} ${className}`}>
        <CustomPedagogicalSvg illustrationKey={illustrationKey} />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center p-6 text-center ${CATEGORY_BACKDROP[category]} ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-sky-600 mb-3">
        <BookOpen className="w-7 h-7" />
      </div>
      <p className="text-xs font-semibold text-slate-600 line-clamp-2 max-w-[180px]">{name}</p>
    </div>
  );
}

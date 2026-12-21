import { useState } from 'react';
import { Check, Edit3, Plus, Trash2, X } from 'lucide-react';
import type { Testimonial } from './TestimonialsSection.tsx';
import { saveTestimonialsToStore } from '../services/storeSync.ts';

interface TestimonialsManagerProps {
  testimonials: Testimonial[];
  adminPassword?: string;
  onTestimonialsUpdated: (items: Testimonial[]) => void;
  showToast?: (message: string) => void;
}

export function TestimonialsManager({
  testimonials,
  adminPassword,
  onTestimonialsUpdated,
  showToast,
}: TestimonialsManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [roleTag, setRoleTag] = useState('Mãe Atípica');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [formError, setFormError] = useState('');

  const openAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setRoleTag('Mãe Atípica');
    setName('');
    setRole('');
    setText('');
    setRating(5);
    setFormError('');
  };

  const openEdit = (item: Testimonial) => {
    setIsAdding(false);
    setEditingId(item.id);
    setRoleTag(item.roleTag || '');
    setName(item.name || '');
    setRole(item.role || '');
    setText(item.text || '');
    setRating(item.rating ?? 5);
    setFormError('');
  };

  const closeForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormError('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setFormError('Preencha o nome e o texto do depoimento.');
      return;
    }

    setSaving(true);
    setFormError('');

    try {
      let updated: Testimonial[];
      if (editingId) {
        updated = testimonials.map((item) =>
          item.id === editingId
            ? {
                ...item,
                roleTag: roleTag.trim() || 'Cliente',
                name: name.trim(),
                role: role.trim(),
                text: text.trim(),
                rating,
              }
            : item
        );
      } else {
        const newItem: Testimonial = {
          id: `test-${Math.random().toString(36).substring(2, 9)}`,
          roleTag: roleTag.trim() || 'Cliente',
          name: name.trim(),
          role: role.trim(),
          text: text.trim(),
          rating,
        };
        updated = [...testimonials, newItem];
      }

      const result = await saveTestimonialsToStore(updated, adminPassword);
      onTestimonialsUpdated(result.testimonials);
      closeForm();
      showToast?.(
        result.savedOnline
          ? '✅ Depoimentos atualizados e salvos online!'
          : '✅ Depoimentos salvos neste navegador.'
      );
    } catch {
      setFormError('Não foi possível salvar o depoimento.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    try {
      const updated = testimonials.filter((item) => item.id !== id);
      const result = await saveTestimonialsToStore(updated, adminPassword);
      onTestimonialsUpdated(result.testimonials);
      setConfirmDeleteId(null);
      showToast?.('Depoimento removido.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-[#FFB36B]/25 p-5 sm:p-6 shadow-[0_4px_16px_rgba(255,133,179,0.06)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#FFB36B]/20">
        <div>
          <h2 className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26]">
            ⭐ Depoimentos (Quem Usa e Recomenda)
          </h2>
          <p className="text-xs sm:text-sm text-[#7A685D] font-['Nunito']">
            Edite ou adicione relatos de mães, professoras e clínicas exibidos acima do rodapé.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold cursor-pointer shrink-0 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Depoimento</span>
        </button>
      </div>

      {(isAdding || editingId) && (
        <form
          onSubmit={handleSave}
          className="p-4 rounded-2xl bg-[#FFF9F5] border-2 border-[#FF85B3]/30 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-['Fredoka'] font-bold text-sm text-[#3E2F26]">
              {editingId ? 'Editar Depoimento' : 'Novo Depoimento'}
            </h3>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Fechar"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#7A685D] hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={roleTag}
              onChange={(e) => setRoleTag(e.target.value)}
              placeholder="Selo (Ex: Mãe Atípica)"
              className="h-10 px-3 rounded-xl border border-[#EADFD3] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#FF85B3]"
            />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome (Ex: Camila S.) *"
              required
              className="h-10 px-3 rounded-xl border border-[#EADFD3] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#FF85B3]"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Detalhe (Ex: Mãe do Lucas, 4 anos)"
              className="h-10 px-3 rounded-xl border border-[#EADFD3] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#FF85B3]"
            />
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escreva o depoimento aqui... *"
            required
            rows={3}
            className="w-full p-3 rounded-xl border border-[#EADFD3] bg-white text-xs sm:text-sm focus:outline-none focus:border-[#FF85B3]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs font-['Fredoka'] font-bold text-[#3E2F26]">
              <span>Estrelas:</span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="h-9 px-2 rounded-lg border border-[#EADFD3] bg-white text-xs"
              >
                {[5, 4, 3].map((n) => (
                  <option key={n} value={n}>
                    {'⭐'.repeat(n)} ({n})
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeForm}
                className="px-4 py-2 rounded-full border border-[#EADFD3] bg-white text-[#7A685D] text-xs font-['Fredoka'] font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-['Fredoka'] font-bold cursor-pointer disabled:opacity-60"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{saving ? 'Salvando...' : 'Salvar Depoimento'}</span>
              </button>
            </div>
          </div>

          {formError && <p className="text-xs text-rose-600 font-semibold">{formError}</p>}
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#EADFD3] bg-[#FFF9F5] p-3.5 flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-['Fredoka'] font-bold text-[#FF6B9D] uppercase">
                  {item.roleTag}
                </span>
                <span className="text-[11px]">{'⭐'.repeat(item.rating ?? 5)}</span>
              </div>
              <p className="text-xs text-[#4A4E69] font-['Nunito'] leading-relaxed">
                &ldquo;{item.text}&rdquo;
              </p>
              <p className="mt-2 font-['Fredoka'] text-xs font-bold text-[#3E2F26]">
                {item.name}
                {item.role ? <span className="font-normal text-[#7A685D]"> ({item.role})</span> : null}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#EADFD3]">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#80D4FF]/50 text-[#0099E6] text-[11px] font-['Fredoka'] font-bold cursor-pointer hover:bg-[#F0FAFF]"
              >
                <Edit3 className="w-3 h-3" />
                <span>Editar</span>
              </button>

              {confirmDeleteId === item.id ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    disabled={saving}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-['Fredoka'] font-bold cursor-pointer"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2 py-1 text-[11px] text-[#7A685D] font-['Fredoka'] cursor-pointer"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(item.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-rose-200 text-rose-600 text-[11px] font-['Fredoka'] font-bold cursor-pointer hover:bg-rose-50"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Excluir</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

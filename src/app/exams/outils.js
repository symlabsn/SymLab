// Libellés communs au catalogue et à la page d'un sujet.
export const MATIERES = { maths: 'Mathématiques', pc: 'Sciences physiques', svt: 'SVT' };

const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
export const pts = (n) => `${fmt(n)} pt${n > 1 ? 's' : ''}`;
export const note = fmt;
export const minutes = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}` : `${m} min`);
export const examLabel = (item) => (item.exam === 'bfem' ? 'BFEM' : `BAC ${(item.series || []).join('-')}`);

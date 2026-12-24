// Texte d'étiquette précédé d'un repère de couleur (le texte reste blanc, donc lisible).
export const Pastille = ({ c, children }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
    <span style={{ width: 10, height: 10, borderRadius: 3, background: c, border: '1px solid #fff' }} />
    {children}
  </span>
);

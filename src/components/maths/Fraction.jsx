// Fraction écrite sur deux lignes, sans KaTeX (léger, utilisable dans les widgets).
export default function Fraction({ n, d }) {
  return (
    <span className="fraction" role="math" aria-label={`${n} sur ${d}`}>
      <span aria-hidden="true">{n}</span>
      <span aria-hidden="true">{d}</span>
    </span>
  );
}

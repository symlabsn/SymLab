// Fraction écrite avec une barre horizontale, avec son signe devant.
export default function Frac({ q }) {
  if (q.d === 1) return <span className="at-f">{`${q.n < 0 ? '−' : ''}${Math.abs(q.n)}`}</span>;
  return (
    <span className="at-f">
      {q.n < 0 && <span>−</span>}
      <span className="at-f-pile">
        <span>{Math.abs(q.n)}</span>
        <span>{q.d}</span>
      </span>
    </span>
  );
}

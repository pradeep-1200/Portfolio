export default function SectionHead({ n, label, title, em, id, className = '' }) {
  return (
    <div className={className} style={{ marginBottom: '2.5rem' }}>
      <p className="section-subtitle" style={{ marginBottom: '0.85rem' }}>
        {n} — {label}
      </p>
      <h2 id={id} className="section-title">
        {title}
        {em ? (
          <>
            {' '}
            <span className="serif-em">{em}</span>
          </>
        ) : null}
      </h2>
    </div>
  );
}

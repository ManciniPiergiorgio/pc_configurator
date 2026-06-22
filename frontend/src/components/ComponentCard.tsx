export function ComponentCard({ title, specs, price, onSelect }) {
  return (
    <div className="component-card-compact" onClick={onSelect}>
      <div className="component-card-left">
        <strong className="component-title">{title}</strong>
        <span className="component-specs">{specs}</span>
      </div>

      <div className="component-card-right">
        <span className="component-price">{price} €</span>
        <button className="component-btn">Seleziona</button>
      </div>
    </div>
  );
}

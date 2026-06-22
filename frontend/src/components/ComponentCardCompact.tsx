interface Props {
  title: string;
  specs: string[];
  price: number;
  onSelect: () => void;
}

export function ComponentCardCompact({ title, specs, price, onSelect }: Props) {
  return (
    <div className="component-row" onClick={onSelect}>
      <span className="component-text">
        <strong>{title}</strong>

        {specs.length > 0 && " -- " + specs.join(" -- ")}

        {price > 0 && (
          <>
            {" -- "}
            <strong>{price}€</strong>
          </>
        )}
      </span>
    </div>
  );
}

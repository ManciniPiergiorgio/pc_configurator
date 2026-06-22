type Props = {
  family?: string;
  cpu?: string;
  motherboard?: string;
  ram?: string;
  gpu?: string;
  storage?: string;
  psu?: string;
  caseName?: string;
};

export function PartialSummary(props: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "15px",
        background: "#f7f7f7"
      }}
    >
      <h3>Componenti già selezionati</h3>

      <ul>
        {props.family && (
          <li>
            <strong>Famiglia:</strong> {props.family}
          </li>
        )}
        {props.cpu && (
          <li>
            <strong>CPU:</strong> {props.cpu}
          </li>
        )}
        {props.motherboard && (
          <li>
            <strong>Motherboard:</strong> {props.motherboard}
          </li>
        )}
        {props.ram && (
          <li>
            <strong>RAM:</strong> {props.ram}
          </li>
        )}
        {props.gpu && (
          <li>
            <strong>GPU:</strong> {props.gpu}
          </li>
        )}
        {props.storage && (
          <li>
            <strong>Storage:</strong> {props.storage}
          </li>
        )}
        {props.psu && (
          <li>
            <strong>PSU:</strong> {props.psu}
          </li>
        )}
        {props.caseName && (
          <li>
            <strong>Case:</strong> {props.caseName}
          </li>
        )}
      </ul>
    </div>
  );
}

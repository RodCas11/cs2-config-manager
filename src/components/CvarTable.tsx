import { CvarDef } from "../lib/profile";

export default function CvarTable({
  rows,
  values,
  onChange
}: {
  rows: CvarDef[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Valor</th>
          <th>Descricao</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>{row.name}</td>
            <td>
              <input
                value={values[row.name] ?? row.default ?? ""}
                onChange={(e) => onChange(row.name, e.target.value)}
              />
            </td>
            <td>{row.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

import { CvarDef } from "../lib/profile";
import { useI18n } from "../lib/i18n";

export default function CvarTable({
  rows,
  values,
  onChange
}: {
  rows: CvarDef[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  return (
    <table className="table">
      <thead>
        <tr>
          <th>{lang === "pt" ? "Nome" : "Name"}</th>
          <th>{lang === "pt" ? "Valor" : "Value"}</th>
          <th>{lang === "pt" ? "Descricao" : "Description"}</th>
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

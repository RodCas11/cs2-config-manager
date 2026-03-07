import { useEffect, useState } from "react";

export default function PresetsSection({
  onApply
}: {
  onApply: (values: Record<string, string>) => void;
}) {
  const [presets, setPresets] = useState<
    { id: string; name: string; values: Record<string, string> }[]
  >([]);

  useEffect(() => {
    fetch("/presets.json")
      .then((res) => res.json())
      .then((data) => setPresets(data.presets ?? []));
  }, []);

  return (
    <div className="grid-2">
      {presets.map((preset) => (
        <div key={preset.id} className="card" style={{ boxShadow: "none" }}>
          <h4>{preset.name}</h4>
          <button className="btn-primary" onClick={() => onApply(preset.values)}>
            Aplicar
          </button>
        </div>
      ))}
    </div>
  );
}

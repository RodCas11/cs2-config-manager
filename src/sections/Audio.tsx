import { useEffect, useState } from "react";
import FormRow from "../components/FormRow";

function normalizeKey(event: KeyboardEvent): string {
  if (event.code.startsWith("Key")) return event.code.slice(3).toLowerCase();
  if (event.code.startsWith("Digit")) return event.code.slice(5);
  if (event.code === "Space") return "space";
  if (event.code === "Escape") return "escape";
  if (event.code.startsWith("Arrow")) return event.code.replace("Arrow", "").toLowerCase();
  return event.key.toLowerCase();
}

export default function AudioSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const [listening, setListening] = useState(false);

  useEffect(() => {
    if (!listening) return;
    const handler = (event: KeyboardEvent) => {
      event.preventDefault();
      const key = normalizeKey(event);
      onChange("cs2cm_audio_boost_key", key);
      setListening(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [listening, onChange]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="grid-2">
        <FormRow label="Volume geral (volume)">
          <input
            value={values.volume ?? "0.6"}
            onChange={(e) => onChange("volume", e.target.value)}
          />
        </FormRow>
        <FormRow label="VOIP volume (voice_scale)">
          <input
            value={values.voice_scale ?? "0.5"}
            onChange={(e) => onChange("voice_scale", e.target.value)}
          />
        </FormRow>
        <FormRow label="Audio latency (snd_mixahead)">
          <input
            value={values.snd_mixahead ?? "0.025"}
            onChange={(e) => onChange("snd_mixahead", e.target.value)}
          />
        </FormRow>
        <FormRow label="Headphone EQ (snd_headphone_eq)">
          <select
            value={values.snd_headphone_eq ?? "1"}
            onChange={(e) => onChange("snd_headphone_eq", e.target.value)}
          >
            <option value="1">Ligado</option>
            <option value="0">Desligado</option>
          </select>
        </FormRow>
        <FormRow label="Voice activation (voice_vox)">
          <select
            value={values.voice_vox ?? "0"}
            onChange={(e) => onChange("voice_vox", e.target.value)}
          >
            <option value="1">Ligado</option>
            <option value="0">Desligado</option>
          </select>
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>Boost de audio</h4>
        <div className="grid-2">
          <FormRow label="Modo do boost">
            <select
              value={values.cs2cm_audio_boost_mode ?? "hold"}
              onChange={(e) => onChange("cs2cm_audio_boost_mode", e.target.value)}
            >
              <option value="hold">Segurar</option>
              <option value="toggle">Alternar</option>
            </select>
          </FormRow>
          <FormRow label="Tecla do boost">
            <div className="inline">
              <input
                value={values.cs2cm_audio_boost_key ?? ""}
                placeholder="ex: mouse4"
                onChange={(e) => onChange("cs2cm_audio_boost_key", e.target.value)}
              />
              <button
                className={listening ? "btn-primary" : "btn-ghost"}
                onClick={() => setListening(true)}
              >
                {listening ? "Pressione uma tecla" : "Capturar tecla"}
              </button>
            </div>
          </FormRow>
          <FormRow label="Volume ao segurar">
            <input
              value={values.cs2cm_audio_boost_on ?? "1.0"}
              onChange={(e) => onChange("cs2cm_audio_boost_on", e.target.value)}
            />
          </FormRow>
          <FormRow label="Volume ao soltar">
            <input
              value={values.cs2cm_audio_boost_off ?? values.volume ?? "0.6"}
              onChange={(e) => onChange("cs2cm_audio_boost_off", e.target.value)}
            />
          </FormRow>
        </div>
      </div>
    </div>
  );
}

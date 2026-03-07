import { useEffect, useState } from "react";
import FormRow from "../components/FormRow";
import { useI18n } from "../lib/i18n";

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
  const { lang } = useI18n();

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
        <FormRow label={lang === "pt" ? "Volume geral (volume)" : "Master volume (volume)"}>
          <input
            value={values.volume ?? "0.6"}
            onChange={(e) => onChange("volume", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "VOIP volume (voice_scale)" : "VOIP volume (voice_scale)"}>
          <input
            value={values.voice_scale ?? "0.5"}
            onChange={(e) => onChange("voice_scale", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Audio latency (snd_mixahead)" : "Audio latency (snd_mixahead)"}>
          <input
            value={values.snd_mixahead ?? "0.025"}
            onChange={(e) => onChange("snd_mixahead", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Headphone EQ (snd_headphone_eq)" : "Headphone EQ (snd_headphone_eq)"}>
          <select
            value={values.snd_headphone_eq ?? "1"}
            onChange={(e) => onChange("snd_headphone_eq", e.target.value)}
          >
            <option value="1">{lang === "pt" ? "Ligado" : "On"}</option>
            <option value="0">{lang === "pt" ? "Desligado" : "Off"}</option>
          </select>
        </FormRow>
        <FormRow label={lang === "pt" ? "Voice activation (voice_vox)" : "Voice activation (voice_vox)"}>
          <select
            value={values.voice_vox ?? "0"}
            onChange={(e) => onChange("voice_vox", e.target.value)}
          >
            <option value="1">{lang === "pt" ? "Ligado" : "On"}</option>
            <option value="0">{lang === "pt" ? "Desligado" : "Off"}</option>
          </select>
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>{lang === "pt" ? "Boost de audio" : "Audio boost"}</h4>
        <div className="grid-2">
          <FormRow label={lang === "pt" ? "Modo do boost" : "Boost mode"}>
            <select
              value={values.cs2cm_audio_boost_mode ?? "hold"}
              onChange={(e) => onChange("cs2cm_audio_boost_mode", e.target.value)}
            >
              <option value="hold">{lang === "pt" ? "Segurar" : "Hold"}</option>
              <option value="toggle">{lang === "pt" ? "Alternar" : "Toggle"}</option>
            </select>
          </FormRow>
          <FormRow label={lang === "pt" ? "Tecla do boost" : "Boost key"}>
            <div className="inline">
              <input
                value={values.cs2cm_audio_boost_key ?? ""}
                placeholder={lang === "pt" ? "ex: mouse4" : "e.g.: mouse4"}
                onChange={(e) => onChange("cs2cm_audio_boost_key", e.target.value)}
              />
              <button
                className={listening ? "btn-primary" : "btn-ghost"}
                onClick={() => setListening(true)}
              >
                {listening ? (lang === "pt" ? "Pressione uma tecla" : "Press a key") : (lang === "pt" ? "Capturar tecla" : "Capture key")}
              </button>
            </div>
          </FormRow>
          <FormRow label={lang === "pt" ? "Volume ao segurar" : "Volume when held"}>
            <input
              value={values.cs2cm_audio_boost_on ?? "1.0"}
              onChange={(e) => onChange("cs2cm_audio_boost_on", e.target.value)}
            />
          </FormRow>
          <FormRow label={lang === "pt" ? "Volume ao soltar" : "Volume when released"}>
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

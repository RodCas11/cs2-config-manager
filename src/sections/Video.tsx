import { useMemo } from "react";
import FormRow from "../components/FormRow";
import { VideoCfg } from "../lib/videoCfg";

const ASPECT_OPTIONS = [
  { value: "0", label: "4:3" },
  { value: "1", label: "16:9" },
  { value: "2", label: "16:10" },
  { value: "3", label: "21:9" }
];

const REFRESH_OPTIONS = [
  { value: "0", label: "Auto" },
  { value: "60", label: "60 Hz" },
  { value: "120", label: "120 Hz" },
  { value: "144", label: "144 Hz" },
  { value: "165", label: "165 Hz" },
  { value: "240", label: "240 Hz" }
];

const QUALITY = [
  { value: "0", label: "Baixo" },
  { value: "1", label: "Medio" },
  { value: "2", label: "Alto" },
  { value: "3", label: "Muito alto" }
];

const SHADOWS = [
  { value: "0", label: "Muito baixo" },
  { value: "1", label: "Baixo" },
  { value: "2", label: "Alto" },
  { value: "3", label: "Muito alto" }
];

const MSAA = [
  { value: "0", label: "Nenhum" },
  { value: "2", label: "MSAA 2x" },
  { value: "4", label: "MSAA 4x" },
  { value: "8", label: "MSAA 8x" }
];

const TEXTURE_FILTER = [
  { value: "0", label: "Bilinear" },
  { value: "1", label: "Trilinear" },
  { value: "2", label: "Anisotropico 2x" },
  { value: "3", label: "Anisotropico 4x" },
  { value: "4", label: "Anisotropico 8x" },
  { value: "5", label: "Anisotropico 16x" }
];

const FSR = [
  { value: "0", label: "Desativado" },
  { value: "1", label: "Qualidade" },
  { value: "2", label: "Balanceado" },
  { value: "3", label: "Desempenho" }
];

const HDR = [
  { value: "0", label: "Desativado" },
  { value: "1", label: "Qualidade" },
  { value: "2", label: "Balanceado" },
  { value: "3", label: "Desempenho" }
];

const AO = [
  { value: "0", label: "Desativado" },
  { value: "1", label: "Baixo" },
  { value: "2", label: "Alto" }
];

const DISPLAY_MODE = [
  { value: "fullscreen", label: "Fullscreen" },
  { value: "borderless", label: "Sem borda" },
  { value: "windowed", label: "Janela" }
];

export default function VideoSection({
  videoCfg,
  onChange
}: {
  videoCfg: VideoCfg | null;
  onChange: (key: string, value: string) => void;
}) {
  const values = videoCfg?.values ?? {};

  const resolutionOptions = useMemo(() => {
    const width = Number(values["setting.defaultres"] ?? 1280);
    const height = Number(values["setting.defaultresheight"] ?? 960);
    const aspect = values["setting.aspectratiomode"] ?? "1";
    const list = aspect === "0"
      ? [[1600, 1200], [1440, 1080], [1280, 960], [1024, 768], [800, 600]]
      : [[2560, 1440], [1920, 1080], [1600, 900], [1366, 768], [1280, 720], [1024, 576]];
    const current = `${width}x${height}`;
    return { list, current };
  }, [values]);

  const displayMode = useMemo(() => {
    const fullscreen = values["setting.fullscreen"] ?? "1";
    const borderless = values["setting.nowindowborder"] ?? "0";
    if (fullscreen === "1") return "fullscreen";
    if (borderless === "1") return "borderless";
    return "windowed";
  }, [values]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="grid-2">
        <FormRow label="Resolucao">
          <select
            value={resolutionOptions.current}
            onChange={(e) => {
              const [w, h] = e.target.value.split("x").map(Number);
              onChange("setting.defaultres", String(w));
              onChange("setting.defaultresheight", String(h));
            }}
          >
            {resolutionOptions.list.map(([w, h]) => (
              <option key={`${w}x${h}`} value={`${w}x${h}`}>{w}x{h}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label="Aspect ratio">
          <select
            value={values["setting.aspectratiomode"] ?? "1"}
            onChange={(e) => onChange("setting.aspectratiomode", e.target.value)}
          >
            {ASPECT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label="Modo de exibicao">
          <select
            value={displayMode}
            onChange={(e) => {
              const mode = e.target.value;
              if (mode === "fullscreen") {
                onChange("setting.fullscreen", "1");
                onChange("setting.nowindowborder", "0");
              } else if (mode === "borderless") {
                onChange("setting.fullscreen", "0");
                onChange("setting.nowindowborder", "1");
              } else {
                onChange("setting.fullscreen", "0");
                onChange("setting.nowindowborder", "0");
              }
            }}
          >
            {DISPLAY_MODE.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label="Refresh rate">
          <select
            value={values["setting.refreshrate_numerator"] ?? "0"}
            onChange={(e) => {
              const rate = e.target.value;
              onChange("setting.refreshrate_numerator", rate);
              onChange("setting.refreshrate_denominator", rate === "0" ? "0" : "1");
            }}
          >
            {REFRESH_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label="VSync">
          <select
            value={values["setting.mat_vsync"] ?? "0"}
            onChange={(e) => onChange("setting.mat_vsync", e.target.value)}
          >
            <option value="1">Ativado</option>
            <option value="0">Desativado</option>
          </select>
        </FormRow>

        <FormRow label="Monitor">
          <input
            value={values["setting.monitor_index"] ?? "0"}
            onChange={(e) => onChange("setting.monitor_index", e.target.value)}
          />
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>Avancado</h4>
        <div className="grid-2">
          <FormRow label="Shader quality">
            <select
              value={values["setting.shaderquality"] ?? "0"}
              onChange={(e) => onChange("setting.shaderquality", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="Texture filtering">
            <select
              value={values["setting.r_texturefilteringquality"] ?? "2"}
              onChange={(e) => onChange("setting.r_texturefilteringquality", e.target.value)}
            >
              {TEXTURE_FILTER.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="MSAA">
            <select
              value={values["setting.msaa_samples"] ?? "0"}
              onChange={(e) => onChange("setting.msaa_samples", e.target.value)}
            >
              {MSAA.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="CMAA2">
            <select
              value={values["setting.r_csgo_cmaa_enable"] ?? "0"}
              onChange={(e) => onChange("setting.r_csgo_cmaa_enable", e.target.value)}
            >
              <option value="1">Ativado</option>
              <option value="0">Desativado</option>
            </select>
          </FormRow>

          <FormRow label="Sombras">
            <select
              value={values["setting.videocfg_shadow_quality"] ?? "2"}
              onChange={(e) => onChange("setting.videocfg_shadow_quality", e.target.value)}
            >
              {SHADOWS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="Sombras dinamicas">
            <select
              value={values["setting.videocfg_dynamic_shadows"] ?? "1"}
              onChange={(e) => onChange("setting.videocfg_dynamic_shadows", e.target.value)}
            >
              <option value="1">Todas</option>
              <option value="0">Desativado</option>
            </select>
          </FormRow>

          <FormRow label="Texturas">
            <select
              value={values["setting.videocfg_texture_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_texture_detail", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="Particulas">
            <select
              value={values["setting.videocfg_particle_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_particle_detail", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="Occlusao de ambiente">
            <select
              value={values["setting.videocfg_ao_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_ao_detail", e.target.value)}
            >
              {AO.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="HDR">
            <select
              value={values["setting.videocfg_hdr_detail"] ?? "3"}
              onChange={(e) => onChange("setting.videocfg_hdr_detail", e.target.value)}
            >
              {HDR.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="FSR">
            <select
              value={values["setting.videocfg_fsr_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_fsr_detail", e.target.value)}
            >
              {FSR.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="Baixa latencia">
            <select
              value={values["setting.r_low_latency"] ?? "0"}
              onChange={(e) => onChange("setting.r_low_latency", e.target.value)}
            >
              <option value="1">Ativado</option>
              <option value="0">Desativado</option>
            </select>
          </FormRow>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from "react";
import FormRow from "../components/FormRow";
import { VideoCfg } from "../lib/videoCfg";
import { useI18n } from "../lib/i18n";

const ASPECT_OPTIONS = [
  { value: "0", pt: "4:3", en: "4:3" },
  { value: "1", pt: "16:9", en: "16:9" },
  { value: "2", pt: "16:10", en: "16:10" },
  { value: "3", pt: "21:9", en: "21:9" }
];

const REFRESH_OPTIONS = [
  { value: "0", pt: "Auto", en: "Auto" },
  { value: "60", pt: "60 Hz", en: "60 Hz" },
  { value: "120", pt: "120 Hz", en: "120 Hz" },
  { value: "144", pt: "144 Hz", en: "144 Hz" },
  { value: "165", pt: "165 Hz", en: "165 Hz" },
  { value: "240", pt: "240 Hz", en: "240 Hz" }
];

const QUALITY = [
  { value: "0", pt: "Baixo", en: "Low" },
  { value: "1", pt: "Medio", en: "Medium" },
  { value: "2", pt: "Alto", en: "High" },
  { value: "3", pt: "Muito alto", en: "Very high" }
];

const SHADOWS = [
  { value: "0", pt: "Muito baixo", en: "Very low" },
  { value: "1", pt: "Baixo", en: "Low" },
  { value: "2", pt: "Alto", en: "High" },
  { value: "3", pt: "Muito alto", en: "Very high" }
];

const MSAA = [
  { value: "0", pt: "Nenhum", en: "None" },
  { value: "2", pt: "MSAA 2x", en: "MSAA 2x" },
  { value: "4", pt: "MSAA 4x", en: "MSAA 4x" },
  { value: "8", pt: "MSAA 8x", en: "MSAA 8x" }
];

const TEXTURE_FILTER = [
  { value: "0", pt: "Bilinear", en: "Bilinear" },
  { value: "1", pt: "Trilinear", en: "Trilinear" },
  { value: "2", pt: "Anisotropico 2x", en: "Anisotropic 2x" },
  { value: "3", pt: "Anisotropico 4x", en: "Anisotropic 4x" },
  { value: "4", pt: "Anisotropico 8x", en: "Anisotropic 8x" },
  { value: "5", pt: "Anisotropico 16x", en: "Anisotropic 16x" }
];

const FSR = [
  { value: "0", pt: "Desativado", en: "Off" },
  { value: "1", pt: "Qualidade", en: "Quality" },
  { value: "2", pt: "Balanceado", en: "Balanced" },
  { value: "3", pt: "Desempenho", en: "Performance" }
];

const HDR = [
  { value: "0", pt: "Desativado", en: "Off" },
  { value: "1", pt: "Qualidade", en: "Quality" },
  { value: "2", pt: "Balanceado", en: "Balanced" },
  { value: "3", pt: "Desempenho", en: "Performance" }
];

const AO = [
  { value: "0", pt: "Desativado", en: "Off" },
  { value: "1", pt: "Baixo", en: "Low" },
  { value: "2", pt: "Alto", en: "High" }
];

const DISPLAY_MODE = [
  { value: "fullscreen", pt: "Fullscreen", en: "Fullscreen" },
  { value: "borderless", pt: "Sem borda", en: "Borderless" },
  { value: "windowed", pt: "Janela", en: "Windowed" }
];

export default function VideoSection({
  videoCfg,
  onChange
}: {
  videoCfg: VideoCfg | null;
  onChange: (key: string, value: string) => void;
}) {
  const { lang } = useI18n();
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
        <FormRow label={lang === "pt" ? "Resolucao" : "Resolution"}>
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

        <FormRow label={lang === "pt" ? "Aspect ratio" : "Aspect ratio"}>
          <select
            value={values["setting.aspectratiomode"] ?? "1"}
            onChange={(e) => onChange("setting.aspectratiomode", e.target.value)}
          >
            {ASPECT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label={lang === "pt" ? "Modo de exibicao" : "Display mode"}>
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
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label={lang === "pt" ? "Refresh rate" : "Refresh rate"}>
          <select
            value={values["setting.refreshrate_numerator"] ?? "0"}
            onChange={(e) => {
              const rate = e.target.value;
              onChange("setting.refreshrate_numerator", rate);
              onChange("setting.refreshrate_denominator", rate === "0" ? "0" : "1");
            }}
          >
            {REFRESH_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>

        <FormRow label="VSync">
          <select
            value={values["setting.mat_vsync"] ?? "0"}
            onChange={(e) => onChange("setting.mat_vsync", e.target.value)}
          >
            <option value="1">{lang === "pt" ? "Ativado" : "On"}</option>
            <option value="0">{lang === "pt" ? "Desativado" : "Off"}</option>
          </select>
        </FormRow>

        <FormRow label={lang === "pt" ? "Monitor" : "Monitor"}>
          <input
            value={values["setting.monitor_index"] ?? "0"}
            onChange={(e) => onChange("setting.monitor_index", e.target.value)}
          />
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>{lang === "pt" ? "Avancado" : "Advanced"}</h4>
        <div className="grid-2">
          <FormRow label={lang === "pt" ? "Shader quality" : "Shader quality"}>
            <select
              value={values["setting.shaderquality"] ?? "0"}
              onChange={(e) => onChange("setting.shaderquality", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Texture filtering" : "Texture filtering"}>
            <select
              value={values["setting.r_texturefilteringquality"] ?? "2"}
              onChange={(e) => onChange("setting.r_texturefilteringquality", e.target.value)}
            >
              {TEXTURE_FILTER.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="MSAA">
            <select
              value={values["setting.msaa_samples"] ?? "0"}
              onChange={(e) => onChange("setting.msaa_samples", e.target.value)}
            >
              {MSAA.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="CMAA2">
            <select
              value={values["setting.r_csgo_cmaa_enable"] ?? "0"}
              onChange={(e) => onChange("setting.r_csgo_cmaa_enable", e.target.value)}
            >
              <option value="1">{lang === "pt" ? "Ativado" : "On"}</option>
              <option value="0">{lang === "pt" ? "Desativado" : "Off"}</option>
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Sombras" : "Shadows"}>
            <select
              value={values["setting.videocfg_shadow_quality"] ?? "2"}
              onChange={(e) => onChange("setting.videocfg_shadow_quality", e.target.value)}
            >
              {SHADOWS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Sombras dinamicas" : "Dynamic shadows"}>
            <select
              value={values["setting.videocfg_dynamic_shadows"] ?? "1"}
              onChange={(e) => onChange("setting.videocfg_dynamic_shadows", e.target.value)}
            >
              <option value="1">{lang === "pt" ? "Todas" : "All"}</option>
              <option value="0">{lang === "pt" ? "Desativado" : "Off"}</option>
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Texturas" : "Textures"}>
            <select
              value={values["setting.videocfg_texture_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_texture_detail", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Particulas" : "Particles"}>
            <select
              value={values["setting.videocfg_particle_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_particle_detail", e.target.value)}
            >
              {QUALITY.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Occlusao de ambiente" : "Ambient occlusion"}>
            <select
              value={values["setting.videocfg_ao_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_ao_detail", e.target.value)}
            >
              {AO.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="HDR">
            <select
              value={values["setting.videocfg_hdr_detail"] ?? "3"}
              onChange={(e) => onChange("setting.videocfg_hdr_detail", e.target.value)}
            >
              {HDR.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label="FSR">
            <select
              value={values["setting.videocfg_fsr_detail"] ?? "0"}
              onChange={(e) => onChange("setting.videocfg_fsr_detail", e.target.value)}
            >
              {FSR.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>

          <FormRow label={lang === "pt" ? "Baixa latencia" : "Low latency"}>
            <select
              value={values["setting.r_low_latency"] ?? "0"}
              onChange={(e) => onChange("setting.r_low_latency", e.target.value)}
            >
              <option value="1">{lang === "pt" ? "Ativado" : "On"}</option>
              <option value="0">{lang === "pt" ? "Desativado" : "Off"}</option>
            </select>
          </FormRow>
        </div>
      </div>
    </div>
  );
}

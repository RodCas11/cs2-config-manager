import FormRow from "../components/FormRow";
import { useI18n } from "../lib/i18n";

const HUD_COLORS = [
  { value: "0", labelPt: "Padrao", labelEn: "Default" },
  { value: "1", labelPt: "Branco", labelEn: "White" },
  { value: "2", labelPt: "Azul claro", labelEn: "Light blue" },
  { value: "3", labelPt: "Azul", labelEn: "Blue" },
  { value: "4", labelPt: "Roxo", labelEn: "Purple" },
  { value: "5", labelPt: "Vermelho", labelEn: "Red" },
  { value: "6", labelPt: "Laranja", labelEn: "Orange" },
  { value: "7", labelPt: "Amarelo", labelEn: "Yellow" },
  { value: "8", labelPt: "Verde", labelEn: "Green" },
  { value: "9", labelPt: "Aqua", labelEn: "Aqua" }
];

export default function HudSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  return (
    <div className="grid-2">
      <FormRow label={lang === "pt" ? "HUD scale (cl_hud_scale)" : "HUD scale (cl_hud_scale)"}>
        <input
          value={values.cl_hud_scale ?? "0.85"}
          onChange={(e) => onChange("cl_hud_scale", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "HUD color (cl_hud_color)" : "HUD color (cl_hud_color)"}>
        <select
          value={values.cl_hud_color ?? "0"}
          onChange={(e) => onChange("cl_hud_color", e.target.value)}
        >
          {HUD_COLORS.map((color) => (
            <option key={color.value} value={color.value}>
              {lang === "pt" ? color.labelPt : color.labelEn}
            </option>
          ))}
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Radar scale (cl_radar_scale)" : "Radar scale (cl_radar_scale)"}>
        <input
          value={values.cl_radar_scale ?? "0.35"}
          onChange={(e) => onChange("cl_radar_scale", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Radar centralizado (cl_radar_always_centered)" : "Radar centered (cl_radar_always_centered)"}>
        <select
          value={values.cl_radar_always_centered ?? "0"}
          onChange={(e) => onChange("cl_radar_always_centered", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Radar rotaciona (cl_radar_rotate)" : "Radar rotates (cl_radar_rotate)"}>
        <select
          value={values.cl_radar_rotate ?? "1"}
          onChange={(e) => onChange("cl_radar_rotate", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Radar icons (cl_radar_icon_scale_min)" : "Radar icons (cl_radar_icon_scale_min)"}>
        <input
          value={values.cl_radar_icon_scale_min ?? "0.6"}
          onChange={(e) => onChange("cl_radar_icon_scale_min", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Mostrar alvo (hud_showtargetid)" : "Show target id (hud_showtargetid)"}>
        <select
          value={values.hud_showtargetid ?? "1"}
          onChange={(e) => onChange("hud_showtargetid", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Mostrar loadout (cl_showloadout)" : "Show loadout (cl_showloadout)"}>
        <select
          value={values.cl_showloadout ?? "1"}
          onChange={(e) => onChange("cl_showloadout", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Inventario radial imediato (cl_inventory_radial_immediate_select)" : "Instant radial select (cl_inventory_radial_immediate_select)"}>
        <select
          value={values.cl_inventory_radial_immediate_select ?? "0"}
          onChange={(e) => onChange("cl_inventory_radial_immediate_select", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Inventario radial tap (cl_inventory_radial_tap_to_cycle)" : "Radial tap to cycle (cl_inventory_radial_tap_to_cycle)"}>
        <select
          value={values.cl_inventory_radial_tap_to_cycle ?? "1"}
          onChange={(e) => onChange("cl_inventory_radial_tap_to_cycle", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
      <FormRow label={lang === "pt" ? "Safezone X (safezonex)" : "Safezone X (safezonex)"}>
        <input
          value={values.safezonex ?? "0.95"}
          onChange={(e) => onChange("safezonex", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Safezone Y (safezoney)" : "Safezone Y (safezoney)"}>
        <input
          value={values.safezoney ?? "0.95"}
          onChange={(e) => onChange("safezoney", e.target.value)}
        />
      </FormRow>
    </div>
  );
}

import FormRow from "../components/FormRow";

const HUD_COLORS = [
  { value: "0", label: "Padrao" },
  { value: "1", label: "Branco" },
  { value: "2", label: "Azul claro" },
  { value: "3", label: "Azul" },
  { value: "4", label: "Roxo" },
  { value: "5", label: "Vermelho" },
  { value: "6", label: "Laranja" },
  { value: "7", label: "Amarelo" },
  { value: "8", label: "Verde" },
  { value: "9", label: "Aqua" }
];

export default function HudSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div className="grid-2">
      <FormRow label="HUD scale (cl_hud_scale)">
        <input
          value={values.cl_hud_scale ?? "0.85"}
          onChange={(e) => onChange("cl_hud_scale", e.target.value)}
        />
      </FormRow>
      <FormRow label="HUD color (cl_hud_color)">
        <select
          value={values.cl_hud_color ?? "0"}
          onChange={(e) => onChange("cl_hud_color", e.target.value)}
        >
          {HUD_COLORS.map((color) => (
            <option key={color.value} value={color.value}>
              {color.label}
            </option>
          ))}
        </select>
      </FormRow>
      <FormRow label="Radar scale (cl_radar_scale)">
        <input
          value={values.cl_radar_scale ?? "0.35"}
          onChange={(e) => onChange("cl_radar_scale", e.target.value)}
        />
      </FormRow>
      <FormRow label="Radar centralizado (cl_radar_always_centered)">
        <select
          value={values.cl_radar_always_centered ?? "0"}
          onChange={(e) => onChange("cl_radar_always_centered", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Radar rotaciona (cl_radar_rotate)">
        <select
          value={values.cl_radar_rotate ?? "1"}
          onChange={(e) => onChange("cl_radar_rotate", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Radar icons (cl_radar_icon_scale_min)">
        <input
          value={values.cl_radar_icon_scale_min ?? "0.6"}
          onChange={(e) => onChange("cl_radar_icon_scale_min", e.target.value)}
        />
      </FormRow>
      <FormRow label="Mostrar alvo (hud_showtargetid)">
        <select
          value={values.hud_showtargetid ?? "1"}
          onChange={(e) => onChange("hud_showtargetid", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Mostrar loadout (cl_showloadout)">
        <select
          value={values.cl_showloadout ?? "1"}
          onChange={(e) => onChange("cl_showloadout", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Inventario radial imediato (cl_inventory_radial_immediate_select)">
        <select
          value={values.cl_inventory_radial_immediate_select ?? "0"}
          onChange={(e) => onChange("cl_inventory_radial_immediate_select", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Inventario radial tap (cl_inventory_radial_tap_to_cycle)">
        <select
          value={values.cl_inventory_radial_tap_to_cycle ?? "1"}
          onChange={(e) => onChange("cl_inventory_radial_tap_to_cycle", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
      <FormRow label="Safezone X (safezonex)">
        <input
          value={values.safezonex ?? "0.95"}
          onChange={(e) => onChange("safezonex", e.target.value)}
        />
      </FormRow>
      <FormRow label="Safezone Y (safezoney)">
        <input
          value={values.safezoney ?? "0.95"}
          onChange={(e) => onChange("safezoney", e.target.value)}
        />
      </FormRow>
    </div>
  );
}

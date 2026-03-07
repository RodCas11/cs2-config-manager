import FormRow from "../components/FormRow";

const BOOL_OPTIONS = [
  { value: "1", label: "Sim" },
  { value: "0", label: "Nao" }
];

export default function GameSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="grid-2">
        <FormRow label="Nome (name)">
          <input
            value={values.name ?? ""}
            onChange={(e) => onChange("name", e.target.value)}
          />
        </FormRow>
        <FormRow label="Console (con_enable)">
          <select
            value={values.con_enable ?? "1"}
            onChange={(e) => onChange("con_enable", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label="Abrir menu compra com USE (cl_use_opens_buy_menu)">
          <select
            value={values.cl_use_opens_buy_menu ?? "0"}
            onChange={(e) => onChange("cl_use_opens_buy_menu", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label="Nao mostrar msg comunidade (player_nevershow_communityservermessage)">
          <select
            value={values.player_nevershow_communityservermessage ?? "0"}
            onChange={(e) => onChange("player_nevershow_communityservermessage", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label="Ultimo time (player_teamplayedlast)">
          <input
            value={values.player_teamplayedlast ?? "0"}
            onChange={(e) => onChange("player_teamplayedlast", e.target.value)}
          />
        </FormRow>
        <FormRow label="Skill (skill)">
          <input
            value={values.skill ?? "1"}
            onChange={(e) => onChange("skill", e.target.value)}
          />
        </FormRow>
        <FormRow label="Crouch method (option_duck_method)">
          <select
            value={values.option_duck_method ?? "0"}
            onChange={(e) => onChange("option_duck_method", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label="Walk method (option_speed_method)">
          <select
            value={values.option_speed_method ?? "0"}
            onChange={(e) => onChange("option_speed_method", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>Compra</h4>
        <div className="grid-2">
          <FormRow label="CT next round low (cl_buymenu_ct_nextround_low)">
            <input
              value={values.cl_buymenu_ct_nextround_low ?? "1400"}
              onChange={(e) => onChange("cl_buymenu_ct_nextround_low", e.target.value)}
            />
          </FormRow>
          <FormRow label="CT next round high (cl_buymenu_ct_nextround_high)">
            <input
              value={values.cl_buymenu_ct_nextround_high ?? "5000"}
              onChange={(e) => onChange("cl_buymenu_ct_nextround_high", e.target.value)}
            />
          </FormRow>
          <FormRow label="T next round low (cl_buymenu_t_nextround_low)">
            <input
              value={values.cl_buymenu_t_nextround_low ?? "1400"}
              onChange={(e) => onChange("cl_buymenu_t_nextround_low", e.target.value)}
            />
          </FormRow>
          <FormRow label="T next round high (cl_buymenu_t_nextround_high)">
            <input
              value={values.cl_buymenu_t_nextround_high ?? "5000"}
              onChange={(e) => onChange("cl_buymenu_t_nextround_high", e.target.value)}
            />
          </FormRow>
          <FormRow label="Donate key (cl_buywheel_donate_key)">
            <input
              value={values.cl_buywheel_donate_key ?? "0"}
              onChange={(e) => onChange("cl_buywheel_donate_key", e.target.value)}
            />
          </FormRow>
          <FormRow label="Buywheel sem numeros (cl_buywheel_nonumberpurchasing)">
            <select
              value={values.cl_buywheel_nonumberpurchasing ?? "0"}
              onChange={(e) => onChange("cl_buywheel_nonumberpurchasing", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
        </div>
      </div>
    </div>
  );
}

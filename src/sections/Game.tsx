import FormRow from "../components/FormRow";
import { useI18n } from "../lib/i18n";

const BOOL_OPTIONS = [
  { value: "1", pt: "Sim", en: "Yes" },
  { value: "0", pt: "Nao", en: "No" }
];

export default function GameSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  const l = (pt: string, en: string) => (lang === "pt" ? pt : en);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="grid-2">
        <FormRow label={l("Nome (name)", "Name (name)")}>
          <input
            value={values.name ?? ""}
            onChange={(e) => onChange("name", e.target.value)}
          />
        </FormRow>
        <FormRow label={l("Console (con_enable)", "Console (con_enable)")}>
          <select
            value={values.con_enable ?? "1"}
            onChange={(e) => onChange("con_enable", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={l("Abrir menu compra com USE (cl_use_opens_buy_menu)", "Open buy menu with USE (cl_use_opens_buy_menu)")}>
          <select
            value={values.cl_use_opens_buy_menu ?? "0"}
            onChange={(e) => onChange("cl_use_opens_buy_menu", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={l("Nao mostrar msg comunidade (player_nevershow_communityservermessage)", "Hide community message (player_nevershow_communityservermessage)")}>
          <select
            value={values.player_nevershow_communityservermessage ?? "0"}
            onChange={(e) => onChange("player_nevershow_communityservermessage", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={l("Ultimo time (player_teamplayedlast)", "Last team (player_teamplayedlast)")}>
          <input
            value={values.player_teamplayedlast ?? "0"}
            onChange={(e) => onChange("player_teamplayedlast", e.target.value)}
          />
        </FormRow>
        <FormRow label={l("Skill (skill)", "Skill (skill)")}>
          <input
            value={values.skill ?? "1"}
            onChange={(e) => onChange("skill", e.target.value)}
          />
        </FormRow>
        <FormRow label={l("Crouch method (option_duck_method)", "Crouch method (option_duck_method)")}>
          <select
            value={values.option_duck_method ?? "0"}
            onChange={(e) => onChange("option_duck_method", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={l("Walk method (option_speed_method)", "Walk method (option_speed_method)")}>
          <select
            value={values.option_speed_method ?? "0"}
            onChange={(e) => onChange("option_speed_method", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
            ))}
          </select>
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>{l("Compra", "Buy")}</h4>
        <div className="grid-2">
          <FormRow label={l("CT next round low (cl_buymenu_ct_nextround_low)", "CT next round low (cl_buymenu_ct_nextround_low)")}>
            <input
              value={values.cl_buymenu_ct_nextround_low ?? "1400"}
              onChange={(e) => onChange("cl_buymenu_ct_nextround_low", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("CT next round high (cl_buymenu_ct_nextround_high)", "CT next round high (cl_buymenu_ct_nextround_high)")}>
            <input
              value={values.cl_buymenu_ct_nextround_high ?? "5000"}
              onChange={(e) => onChange("cl_buymenu_ct_nextround_high", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("T next round low (cl_buymenu_t_nextround_low)", "T next round low (cl_buymenu_t_nextround_low)")}>
            <input
              value={values.cl_buymenu_t_nextround_low ?? "1400"}
              onChange={(e) => onChange("cl_buymenu_t_nextround_low", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("T next round high (cl_buymenu_t_nextround_high)", "T next round high (cl_buymenu_t_nextround_high)")}>
            <input
              value={values.cl_buymenu_t_nextround_high ?? "5000"}
              onChange={(e) => onChange("cl_buymenu_t_nextround_high", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Donate key (cl_buywheel_donate_key)", "Donate key (cl_buywheel_donate_key)")}>
            <input
              value={values.cl_buywheel_donate_key ?? "0"}
              onChange={(e) => onChange("cl_buywheel_donate_key", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Buywheel sem numeros (cl_buywheel_nonumberpurchasing)", "Buywheel without numbers (cl_buywheel_nonumberpurchasing)")}>
            <select
              value={values.cl_buywheel_nonumberpurchasing ?? "0"}
              onChange={(e) => onChange("cl_buywheel_nonumberpurchasing", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
        </div>
      </div>
    </div>
  );
}

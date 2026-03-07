import FormRow from "../components/FormRow";
import CrosshairPreview from "../components/CrosshairPreview";
import { useI18n } from "../lib/i18n";

const CROSSHAIR_STYLE = [
  { value: "0", pt: "Padrao", en: "Default" },
  { value: "1", pt: "Classico", en: "Classic" },
  { value: "2", pt: "Classico Dinamico", en: "Classic Dynamic" },
  { value: "3", pt: "Classico Estatico", en: "Classic Static" },
  { value: "4", pt: "Classico Estendido", en: "Classic Extended" },
  { value: "5", pt: "Custom", en: "Custom" }
];

const BOOL_OPTIONS = [
  { value: "1", pt: "Sim", en: "Yes" },
  { value: "0", pt: "Nao", en: "No" }
];

function toHex(value: number) {
  return Math.max(0, Math.min(255, value)).toString(16).padStart(2, "0");
}

export default function CrosshairSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  const l = (pt: string, en: string) => (lang === "pt" ? pt : en);

  const size = Number(values.cl_crosshairsize ?? 3);
  const gap = Number(values.cl_crosshairgap ?? -2);
  const thickness = Number(values.cl_crosshairthickness ?? 1);
  const alphaValue = Number(values.cl_crosshairalpha ?? 255);

  const r = Number(values.cl_crosshaircolor_r ?? 255);
  const g = Number(values.cl_crosshaircolor_g ?? 0);
  const b = Number(values.cl_crosshaircolor_b ?? 255);
  const rgbColor = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  const color = values.cl_crosshaircolor?.startsWith("#") ? values.cl_crosshaircolor : rgbColor;
  const alpha = Math.min(1, alphaValue / 255);

  return (
    <div className="split">
      <div>
        <div className="grid-2">
          <FormRow label={l("Tamanho (cl_crosshairsize)", "Size (cl_crosshairsize)")}>
            <input
              value={values.cl_crosshairsize ?? "3"}
              onChange={(e) => onChange("cl_crosshairsize", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Gap (cl_crosshairgap)", "Gap (cl_crosshairgap)")}>
            <input
              value={values.cl_crosshairgap ?? "-2"}
              onChange={(e) => onChange("cl_crosshairgap", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Espessura (cl_crosshairthickness)", "Thickness (cl_crosshairthickness)")}>
            <input
              value={values.cl_crosshairthickness ?? "1"}
              onChange={(e) => onChange("cl_crosshairthickness", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Alpha (cl_crosshairalpha)", "Alpha (cl_crosshairalpha)")}>
            <input
              value={values.cl_crosshairalpha ?? "255"}
              onChange={(e) => onChange("cl_crosshairalpha", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Usar alpha (cl_crosshairusealpha)", "Use alpha (cl_crosshairusealpha)")}>
            <select
              value={values.cl_crosshairusealpha ?? "1"}
              onChange={(e) => onChange("cl_crosshairusealpha", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Estilo (cl_crosshairstyle)", "Style (cl_crosshairstyle)")}>
            <select
              value={values.cl_crosshairstyle ?? "4"}
              onChange={(e) => onChange("cl_crosshairstyle", e.target.value)}
            >
              {CROSSHAIR_STYLE.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Dot (cl_crosshairdot)", "Dot (cl_crosshairdot)")}>
            <select
              value={values.cl_crosshairdot ?? "0"}
              onChange={(e) => onChange("cl_crosshairdot", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("T Crosshair (cl_crosshair_t)", "T Crosshair (cl_crosshair_t)")}>
            <select
              value={values.cl_crosshair_t ?? "0"}
              onChange={(e) => onChange("cl_crosshair_t", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Outline (cl_crosshair_drawoutline)", "Outline (cl_crosshair_drawoutline)")}>
            <select
              value={values.cl_crosshair_drawoutline ?? "1"}
              onChange={(e) => onChange("cl_crosshair_drawoutline", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Outline thickness (cl_crosshair_outlinethickness)", "Outline thickness (cl_crosshair_outlinethickness)")}>
            <input
              value={values.cl_crosshair_outlinethickness ?? "0"}
              onChange={(e) => onChange("cl_crosshair_outlinethickness", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Fixed gap (cl_fixedcrosshairgap)", "Fixed gap (cl_fixedcrosshairgap)")}>
            <input
              value={values.cl_fixedcrosshairgap ?? "3"}
              onChange={(e) => onChange("cl_fixedcrosshairgap", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Gap usa arma (cl_crosshairgap_useweaponvalue)", "Use weapon gap (cl_crosshairgap_useweaponvalue)")}>
            <select
              value={values.cl_crosshairgap_useweaponvalue ?? "0"}
              onChange={(e) => onChange("cl_crosshairgap_useweaponvalue", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Recoil (cl_crosshair_recoil)", "Recoil (cl_crosshair_recoil)")}>
            <select
              value={values.cl_crosshair_recoil ?? "0"}
              onChange={(e) => onChange("cl_crosshair_recoil", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label={l("Sniper width (cl_crosshair_sniper_width)", "Sniper width (cl_crosshair_sniper_width)")}>
            <input
              value={values.cl_crosshair_sniper_width ?? "1"}
              onChange={(e) => onChange("cl_crosshair_sniper_width", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Dynamic split dist (cl_crosshair_dynamic_splitdist)", "Dynamic split dist (cl_crosshair_dynamic_splitdist)")}>
            <input
              value={values.cl_crosshair_dynamic_splitdist ?? "3"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitdist", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Dynamic maxdist ratio (cl_crosshair_dynamic_maxdist_splitratio)", "Dynamic maxdist ratio (cl_crosshair_dynamic_maxdist_splitratio)")}>
            <input
              value={values.cl_crosshair_dynamic_maxdist_splitratio ?? "0"}
              onChange={(e) => onChange("cl_crosshair_dynamic_maxdist_splitratio", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Dynamic alpha inner (cl_crosshair_dynamic_splitalpha_innermod)", "Dynamic alpha inner (cl_crosshair_dynamic_splitalpha_innermod)")}>
            <input
              value={values.cl_crosshair_dynamic_splitalpha_innermod ?? "0"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitalpha_innermod", e.target.value)}
            />
          </FormRow>
          <FormRow label={l("Dynamic alpha outer (cl_crosshair_dynamic_splitalpha_outermod)", "Dynamic alpha outer (cl_crosshair_dynamic_splitalpha_outermod)")}>
            <input
              value={values.cl_crosshair_dynamic_splitalpha_outermod ?? "1"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitalpha_outermod", e.target.value)}
            />
          </FormRow>
        </div>

        <div className="card" style={{ boxShadow: "none" }}>
          <h4 style={{ marginTop: 0 }}>{l("Cor da mira", "Crosshair color")}</h4>
          <div className="grid-2">
            <FormRow label={l("Modo (cl_crosshaircolor)", "Mode (cl_crosshaircolor)")}>
              <select
                value={values.cl_crosshaircolor ?? "5"}
                onChange={(e) => onChange("cl_crosshaircolor", e.target.value)}
              >
                <option value="0">{l("Vermelho", "Red")}</option>
                <option value="1">{l("Verde", "Green")}</option>
                <option value="2">{l("Amarelo", "Yellow")}</option>
                <option value="3">{l("Azul", "Blue")}</option>
                <option value="4">{l("Ciano", "Cyan")}</option>
                <option value="5">{l("Custom", "Custom")}</option>
              </select>
            </FormRow>
            <FormRow label="R (cl_crosshaircolor_r)">
              <input
                value={values.cl_crosshaircolor_r ?? "255"}
                onChange={(e) => onChange("cl_crosshaircolor_r", e.target.value)}
              />
            </FormRow>
            <FormRow label="G (cl_crosshaircolor_g)">
              <input
                value={values.cl_crosshaircolor_g ?? "0"}
                onChange={(e) => onChange("cl_crosshaircolor_g", e.target.value)}
              />
            </FormRow>
            <FormRow label="B (cl_crosshaircolor_b)">
              <input
                value={values.cl_crosshaircolor_b ?? "255"}
                onChange={(e) => onChange("cl_crosshaircolor_b", e.target.value)}
              />
            </FormRow>
            <FormRow label={l("Usar cor no ironsight (cl_ironsight_usecrosshaircolor)", "Use crosshair color on ironsight (cl_ironsight_usecrosshaircolor)")}>
              <select
                value={values.cl_ironsight_usecrosshaircolor ?? "0"}
                onChange={(e) => onChange("cl_ironsight_usecrosshaircolor", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label={l("Ironsight dot scale (cl_ironsight_dot_scale)", "Ironsight dot scale (cl_ironsight_dot_scale)")}>
              <input
                value={values.cl_ironsight_dot_scale ?? "1"}
                onChange={(e) => onChange("cl_ironsight_dot_scale", e.target.value)}
              />
            </FormRow>
          </div>
        </div>

        <div className="card" style={{ boxShadow: "none" }}>
          <h4 style={{ marginTop: 0 }}>{l("Crosshair de granadas", "Grenade crosshair")}</h4>
          <div className="grid-2">
            <FormRow label={l("Manter crosshair (cl_grenadecrosshair_keepusercrosshair)", "Keep user crosshair (cl_grenadecrosshair_keepusercrosshair)")}>
              <select
                value={values.cl_grenadecrosshair_keepusercrosshair ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_keepusercrosshair", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Flash (cl_grenadecrosshair_flash)">
              <select
                value={values.cl_grenadecrosshair_flash ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_flash", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Smoke (cl_grenadecrosshair_smoke)">
              <select
                value={values.cl_grenadecrosshair_smoke ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_smoke", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label={l("Molotov/Fire (cl_grenadecrosshair_fire)", "Molotov/Fire (cl_grenadecrosshair_fire)")}>
              <select
                value={values.cl_grenadecrosshair_fire ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_fire", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label={l("Explosivo (cl_grenadecrosshair_explosive)", "Explosive (cl_grenadecrosshair_explosive)")}>
              <select
                value={values.cl_grenadecrosshair_explosive ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_explosive", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Decoy (cl_grenadecrosshair_decoy)">
              <select
                value={values.cl_grenadecrosshair_decoy ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_decoy", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{l(opt.pt, opt.en)}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label={l("Delay Flash (cl_grenadecrosshairdelay_flash)", "Delay Flash (cl_grenadecrosshairdelay_flash)")}>
              <input
                value={values.cl_grenadecrosshairdelay_flash ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_flash", e.target.value)}
              />
            </FormRow>
            <FormRow label={l("Delay Smoke (cl_grenadecrosshairdelay_smoke)", "Delay Smoke (cl_grenadecrosshairdelay_smoke)")}>
              <input
                value={values.cl_grenadecrosshairdelay_smoke ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_smoke", e.target.value)}
              />
            </FormRow>
            <FormRow label={l("Delay Fire (cl_grenadecrosshairdelay_fire)", "Delay Fire (cl_grenadecrosshairdelay_fire)")}>
              <input
                value={values.cl_grenadecrosshairdelay_fire ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_fire", e.target.value)}
              />
            </FormRow>
            <FormRow label={l("Delay Explosivo (cl_grenadecrosshairdelay_explosive)", "Delay Explosive (cl_grenadecrosshairdelay_explosive)")}>
              <input
                value={values.cl_grenadecrosshairdelay_explosive ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_explosive", e.target.value)}
              />
            </FormRow>
            <FormRow label={l("Delay Decoy (cl_grenadecrosshairdelay_decoy)", "Delay Decoy (cl_grenadecrosshairdelay_decoy)")}>
              <input
                value={values.cl_grenadecrosshairdelay_decoy ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_decoy", e.target.value)}
              />
            </FormRow>
          </div>
        </div>
      </div>

      <div>
        <CrosshairPreview
          size={size}
          gap={gap}
          thickness={thickness}
          alpha={alpha}
          color={color}
        />
      </div>
    </div>
  );
}

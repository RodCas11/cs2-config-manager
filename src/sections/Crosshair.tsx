import FormRow from "../components/FormRow";
import CrosshairPreview from "../components/CrosshairPreview";

const CROSSHAIR_STYLE = [
  { value: "0", label: "Padrao" },
  { value: "1", label: "Classico" },
  { value: "2", label: "Classico Dinamico" },
  { value: "3", label: "Classico Estatico" },
  { value: "4", label: "Classico Estendido" },
  { value: "5", label: "Custom" }
];

const BOOL_OPTIONS = [
  { value: "1", label: "Sim" },
  { value: "0", label: "Nao" }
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
          <FormRow label="Tamanho (cl_crosshairsize)">
            <input
              value={values.cl_crosshairsize ?? "3"}
              onChange={(e) => onChange("cl_crosshairsize", e.target.value)}
            />
          </FormRow>
          <FormRow label="Gap (cl_crosshairgap)">
            <input
              value={values.cl_crosshairgap ?? "-2"}
              onChange={(e) => onChange("cl_crosshairgap", e.target.value)}
            />
          </FormRow>
          <FormRow label="Thickness (cl_crosshairthickness)">
            <input
              value={values.cl_crosshairthickness ?? "1"}
              onChange={(e) => onChange("cl_crosshairthickness", e.target.value)}
            />
          </FormRow>
          <FormRow label="Alpha (cl_crosshairalpha)">
            <input
              value={values.cl_crosshairalpha ?? "255"}
              onChange={(e) => onChange("cl_crosshairalpha", e.target.value)}
            />
          </FormRow>
          <FormRow label="Usar alpha (cl_crosshairusealpha)">
            <select
              value={values.cl_crosshairusealpha ?? "1"}
              onChange={(e) => onChange("cl_crosshairusealpha", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Estilo (cl_crosshairstyle)">
            <select
              value={values.cl_crosshairstyle ?? "4"}
              onChange={(e) => onChange("cl_crosshairstyle", e.target.value)}
            >
              {CROSSHAIR_STYLE.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Dot (cl_crosshairdot)">
            <select
              value={values.cl_crosshairdot ?? "0"}
              onChange={(e) => onChange("cl_crosshairdot", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="T Crosshair (cl_crosshair_t)">
            <select
              value={values.cl_crosshair_t ?? "0"}
              onChange={(e) => onChange("cl_crosshair_t", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Outline (cl_crosshair_drawoutline)">
            <select
              value={values.cl_crosshair_drawoutline ?? "1"}
              onChange={(e) => onChange("cl_crosshair_drawoutline", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Outline thickness (cl_crosshair_outlinethickness)">
            <input
              value={values.cl_crosshair_outlinethickness ?? "0"}
              onChange={(e) => onChange("cl_crosshair_outlinethickness", e.target.value)}
            />
          </FormRow>
          <FormRow label="Fixed gap (cl_fixedcrosshairgap)">
            <input
              value={values.cl_fixedcrosshairgap ?? "3"}
              onChange={(e) => onChange("cl_fixedcrosshairgap", e.target.value)}
            />
          </FormRow>
          <FormRow label="Gap usa arma (cl_crosshairgap_useweaponvalue)">
            <select
              value={values.cl_crosshairgap_useweaponvalue ?? "0"}
              onChange={(e) => onChange("cl_crosshairgap_useweaponvalue", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Recoil (cl_crosshair_recoil)">
            <select
              value={values.cl_crosshair_recoil ?? "0"}
              onChange={(e) => onChange("cl_crosshair_recoil", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Sniper width (cl_crosshair_sniper_width)">
            <input
              value={values.cl_crosshair_sniper_width ?? "1"}
              onChange={(e) => onChange("cl_crosshair_sniper_width", e.target.value)}
            />
          </FormRow>
          <FormRow label="Dynamic split dist (cl_crosshair_dynamic_splitdist)">
            <input
              value={values.cl_crosshair_dynamic_splitdist ?? "3"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitdist", e.target.value)}
            />
          </FormRow>
          <FormRow label="Dynamic maxdist ratio (cl_crosshair_dynamic_maxdist_splitratio)">
            <input
              value={values.cl_crosshair_dynamic_maxdist_splitratio ?? "0"}
              onChange={(e) => onChange("cl_crosshair_dynamic_maxdist_splitratio", e.target.value)}
            />
          </FormRow>
          <FormRow label="Dynamic alpha inner (cl_crosshair_dynamic_splitalpha_innermod)">
            <input
              value={values.cl_crosshair_dynamic_splitalpha_innermod ?? "0"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitalpha_innermod", e.target.value)}
            />
          </FormRow>
          <FormRow label="Dynamic alpha outer (cl_crosshair_dynamic_splitalpha_outermod)">
            <input
              value={values.cl_crosshair_dynamic_splitalpha_outermod ?? "1"}
              onChange={(e) => onChange("cl_crosshair_dynamic_splitalpha_outermod", e.target.value)}
            />
          </FormRow>
        </div>

        <div className="card" style={{ boxShadow: "none" }}>
          <h4 style={{ marginTop: 0 }}>Cor da mira</h4>
          <div className="grid-2">
            <FormRow label="Modo (cl_crosshaircolor)">
              <select
                value={values.cl_crosshaircolor ?? "5"}
                onChange={(e) => onChange("cl_crosshaircolor", e.target.value)}
              >
                <option value="0">Vermelho</option>
                <option value="1">Verde</option>
                <option value="2">Amarelo</option>
                <option value="3">Azul</option>
                <option value="4">Ciano</option>
                <option value="5">Custom</option>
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
            <FormRow label="Usar cor na mira de ironsight (cl_ironsight_usecrosshaircolor)">
              <select
                value={values.cl_ironsight_usecrosshaircolor ?? "0"}
                onChange={(e) => onChange("cl_ironsight_usecrosshaircolor", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Ironsight dot scale (cl_ironsight_dot_scale)">
              <input
                value={values.cl_ironsight_dot_scale ?? "1"}
                onChange={(e) => onChange("cl_ironsight_dot_scale", e.target.value)}
              />
            </FormRow>
          </div>
        </div>

        <div className="card" style={{ boxShadow: "none" }}>
          <h4 style={{ marginTop: 0 }}>Crosshair de granadas</h4>
          <div className="grid-2">
            <FormRow label="Manter crosshair (cl_grenadecrosshair_keepusercrosshair)">
              <select
                value={values.cl_grenadecrosshair_keepusercrosshair ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_keepusercrosshair", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Flash (cl_grenadecrosshair_flash)">
              <select
                value={values.cl_grenadecrosshair_flash ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_flash", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Smoke (cl_grenadecrosshair_smoke)">
              <select
                value={values.cl_grenadecrosshair_smoke ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_smoke", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Molotov/Fire (cl_grenadecrosshair_fire)">
              <select
                value={values.cl_grenadecrosshair_fire ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_fire", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Explosivo (cl_grenadecrosshair_explosive)">
              <select
                value={values.cl_grenadecrosshair_explosive ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_explosive", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Decoy (cl_grenadecrosshair_decoy)">
              <select
                value={values.cl_grenadecrosshair_decoy ?? "1"}
                onChange={(e) => onChange("cl_grenadecrosshair_decoy", e.target.value)}
              >
                {BOOL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </FormRow>
            <FormRow label="Delay Flash (cl_grenadecrosshairdelay_flash)">
              <input
                value={values.cl_grenadecrosshairdelay_flash ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_flash", e.target.value)}
              />
            </FormRow>
            <FormRow label="Delay Smoke (cl_grenadecrosshairdelay_smoke)">
              <input
                value={values.cl_grenadecrosshairdelay_smoke ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_smoke", e.target.value)}
              />
            </FormRow>
            <FormRow label="Delay Fire (cl_grenadecrosshairdelay_fire)">
              <input
                value={values.cl_grenadecrosshairdelay_fire ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_fire", e.target.value)}
              />
            </FormRow>
            <FormRow label="Delay Explosivo (cl_grenadecrosshairdelay_explosive)">
              <input
                value={values.cl_grenadecrosshairdelay_explosive ?? "2"}
                onChange={(e) => onChange("cl_grenadecrosshairdelay_explosive", e.target.value)}
              />
            </FormRow>
            <FormRow label="Delay Decoy (cl_grenadecrosshairdelay_decoy)">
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

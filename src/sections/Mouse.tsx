import FormRow from "../components/FormRow";
import { useI18n } from "../lib/i18n";

const BOOL_OPTIONS = [
  { value: "1", pt: "Sim", en: "Yes" },
  { value: "0", pt: "Nao", en: "No" }
];

export default function MouseSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="grid-2">
        <FormRow label={lang === "pt" ? "Sensibilidade (sensitivity)" : "Sensitivity (sensitivity)"}>
          <input
            value={values.sensitivity ?? "1.2"}
            onChange={(e) => onChange("sensitivity", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Zoom sensitivity (zoom_sensitivity_ratio)" : "Zoom sensitivity (zoom_sensitivity_ratio)"}>
          <input
            value={values.zoom_sensitivity_ratio ?? "1.0"}
            onChange={(e) => onChange("zoom_sensitivity_ratio", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Raw input (m_rawinput)" : "Raw input (m_rawinput)"}>
          <select
            value={values.m_rawinput ?? "1"}
            onChange={(e) => onChange("m_rawinput", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label="m_pitch">
          <input
            value={values.m_pitch ?? "0.022"}
            onChange={(e) => onChange("m_pitch", e.target.value)}
          />
        </FormRow>
        <FormRow label="m_yaw">
          <input
            value={values.m_yaw ?? "0.022"}
            onChange={(e) => onChange("m_yaw", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Sensitivity Y scale (sensitivity_y_scale)" : "Sensitivity Y scale (sensitivity_y_scale)"}>
          <input
            value={values.sensitivity_y_scale ?? "1.0"}
            onChange={(e) => onChange("sensitivity_y_scale", e.target.value)}
          />
        </FormRow>
        <FormRow label={lang === "pt" ? "Debounce zoom (cl_debounce_zoom)" : "Debounce zoom (cl_debounce_zoom)"}>
          <select
            value={values.cl_debounce_zoom ?? "1"}
            onChange={(e) => onChange("cl_debounce_zoom", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={lang === "pt" ? "Auto rezoom (cl_sniper_auto_rezoom)" : "Auto rezoom (cl_sniper_auto_rezoom)"}>
          <select
            value={values.cl_sniper_auto_rezoom ?? "1"}
            onChange={(e) => onChange("cl_sniper_auto_rezoom", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>
        <FormRow label={lang === "pt" ? "Usar scancode (input_button_code_is_scan_code_scd)" : "Use scancode (input_button_code_is_scan_code_scd)"}>
          <select
            value={values.input_button_code_is_scan_code_scd ?? "1"}
            onChange={(e) => onChange("input_button_code_is_scan_code_scd", e.target.value)}
          >
            {BOOL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
            ))}
          </select>
        </FormRow>
      </div>

      <div className="card" style={{ boxShadow: "none" }}>
        <h4 style={{ marginTop: 0 }}>{lang === "pt" ? "Joystick (opcional)" : "Joystick (optional)"}</h4>
        <div className="grid-2">
          <FormRow label="joy_movement_stick">
            <select
              value={values.joy_movement_stick ?? "0"}
              onChange={(e) => onChange("joy_movement_stick", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_forward_sensitivity">
            <input
              value={values.joy_forward_sensitivity ?? "1"}
              onChange={(e) => onChange("joy_forward_sensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_side_sensitivity">
            <input
              value={values.joy_side_sensitivity ?? "1"}
              onChange={(e) => onChange("joy_side_sensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_pitch_sensitivity">
            <input
              value={values.joy_pitch_sensitivity ?? "3"}
              onChange={(e) => onChange("joy_pitch_sensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_yaw_sensitivity">
            <input
              value={values.joy_yaw_sensitivity ?? "3"}
              onChange={(e) => onChange("joy_yaw_sensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_yawsensitivity">
            <input
              value={values.joy_yawsensitivity ?? "-1"}
              onChange={(e) => onChange("joy_yawsensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_pitchsensitivity">
            <input
              value={values.joy_pitchsensitivity ?? "1"}
              onChange={(e) => onChange("joy_pitchsensitivity", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_response_move">
            <input
              value={values.joy_response_move ?? "9"}
              onChange={(e) => onChange("joy_response_move", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_response_look">
            <input
              value={values.joy_response_look ?? "0"}
              onChange={(e) => onChange("joy_response_look", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_circle_correct_mode">
            <input
              value={values.joy_circle_correct_mode ?? "1"}
              onChange={(e) => onChange("joy_circle_correct_mode", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_circle_correct_mode_vehicle">
            <input
              value={values.joy_circle_correct_mode_vehicle ?? "2"}
              onChange={(e) => onChange("joy_circle_correct_mode_vehicle", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisx_deadzone">
            <input
              value={values.joy_axisx_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisx_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisy_deadzone">
            <input
              value={values.joy_axisy_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisy_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisz_deadzone">
            <input
              value={values.joy_axisz_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisz_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisu_deadzone">
            <input
              value={values.joy_axisu_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisu_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisv_deadzone">
            <input
              value={values.joy_axisv_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisv_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisr_deadzone">
            <input
              value={values.joy_axisr_deadzone ?? "0.15"}
              onChange={(e) => onChange("joy_axisr_deadzone", e.target.value)}
            />
          </FormRow>
          <FormRow label="joy_axisx_relative">
            <select
              value={values.joy_axisx_relative ?? "0"}
              onChange={(e) => onChange("joy_axisx_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_axisy_relative">
            <select
              value={values.joy_axisy_relative ?? "0"}
              onChange={(e) => onChange("joy_axisy_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_axisz_relative">
            <select
              value={values.joy_axisz_relative ?? "0"}
              onChange={(e) => onChange("joy_axisz_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_axisu_relative">
            <select
              value={values.joy_axisu_relative ?? "0"}
              onChange={(e) => onChange("joy_axisu_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_axisv_relative">
            <select
              value={values.joy_axisv_relative ?? "0"}
              onChange={(e) => onChange("joy_axisv_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
          <FormRow label="joy_axisr_relative">
            <select
              value={values.joy_axisr_relative ?? "0"}
              onChange={(e) => onChange("joy_axisr_relative", e.target.value)}
            >
              {BOOL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{lang === "pt" ? opt.pt : opt.en}</option>
              ))}
            </select>
          </FormRow>
        </div>
      </div>
    </div>
  );
}

import FormRow from "../components/FormRow";
import { useI18n } from "../lib/i18n";

export default function ViewmodelSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  const { lang } = useI18n();
  return (
    <div className="grid-2">
      <FormRow label={lang === "pt" ? "Viewmodel FOV (viewmodel_fov)" : "Viewmodel FOV (viewmodel_fov)"}>
        <input
          value={values.viewmodel_fov ?? "68"}
          onChange={(e) => onChange("viewmodel_fov", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Offset X (viewmodel_offset_x)" : "Offset X (viewmodel_offset_x)"}>
        <input
          value={values.viewmodel_offset_x ?? "2.5"}
          onChange={(e) => onChange("viewmodel_offset_x", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Offset Y (viewmodel_offset_y)" : "Offset Y (viewmodel_offset_y)"}>
        <input
          value={values.viewmodel_offset_y ?? "0"}
          onChange={(e) => onChange("viewmodel_offset_y", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Offset Z (viewmodel_offset_z)" : "Offset Z (viewmodel_offset_z)"}>
        <input
          value={values.viewmodel_offset_z ?? "-1.5"}
          onChange={(e) => onChange("viewmodel_offset_z", e.target.value)}
        />
      </FormRow>
      <FormRow label={lang === "pt" ? "Mao esquerda (cl_prefer_lefthanded)" : "Left hand (cl_prefer_lefthanded)"}>
        <select
          value={values.cl_prefer_lefthanded ?? "0"}
          onChange={(e) => onChange("cl_prefer_lefthanded", e.target.value)}
        >
          <option value="1">{lang === "pt" ? "Sim" : "Yes"}</option>
          <option value="0">{lang === "pt" ? "Nao" : "No"}</option>
        </select>
      </FormRow>
    </div>
  );
}

import FormRow from "../components/FormRow";

export default function ViewmodelSection({
  values,
  onChange
}: {
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div className="grid-2">
      <FormRow label="Viewmodel FOV (viewmodel_fov)">
        <input
          value={values.viewmodel_fov ?? "68"}
          onChange={(e) => onChange("viewmodel_fov", e.target.value)}
        />
      </FormRow>
      <FormRow label="Offset X (viewmodel_offset_x)">
        <input
          value={values.viewmodel_offset_x ?? "2.5"}
          onChange={(e) => onChange("viewmodel_offset_x", e.target.value)}
        />
      </FormRow>
      <FormRow label="Offset Y (viewmodel_offset_y)">
        <input
          value={values.viewmodel_offset_y ?? "0"}
          onChange={(e) => onChange("viewmodel_offset_y", e.target.value)}
        />
      </FormRow>
      <FormRow label="Offset Z (viewmodel_offset_z)">
        <input
          value={values.viewmodel_offset_z ?? "-1.5"}
          onChange={(e) => onChange("viewmodel_offset_z", e.target.value)}
        />
      </FormRow>
      <FormRow label="Mao esquerda (cl_prefer_lefthanded)">
        <select
          value={values.cl_prefer_lefthanded ?? "0"}
          onChange={(e) => onChange("cl_prefer_lefthanded", e.target.value)}
        >
          <option value="1">Sim</option>
          <option value="0">Nao</option>
        </select>
      </FormRow>
    </div>
  );
}

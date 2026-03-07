import { Profile } from "../lib/profile";
import { useI18n } from "../lib/i18n";

export default function ProfilesSection({
  profiles,
  currentId,
  onSelect,
  onDelete
}: {
  profiles: Profile[];
  currentId: string;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const { lang } = useI18n();
  return (
    <div className="grid-2">
      {profiles.map((profile) => (
        <div key={profile.id} className="card" style={{ boxShadow: "none" }}>
          <h4>{profile.name}</h4>
          <div className="inline">
            <button className="btn-ghost" onClick={() => onSelect(profile.id)}>
              {profile.id === currentId ? (lang === "pt" ? "Ativo" : "Active") : (lang === "pt" ? "Carregar" : "Load")}
            </button>
            <button className="btn-warn" onClick={() => onDelete(profile.id)}>
              {lang === "pt" ? "Excluir" : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

import { Profile } from "../lib/profile";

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
  return (
    <div className="grid-2">
      {profiles.map((profile) => (
        <div key={profile.id} className="card" style={{ boxShadow: "none" }}>
          <h4>{profile.name}</h4>
          <div className="inline">
            <button className="btn-ghost" onClick={() => onSelect(profile.id)}>
              {profile.id === currentId ? "Ativo" : "Carregar"}
            </button>
            <button className="btn-warn" onClick={() => onDelete(profile.id)}>
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

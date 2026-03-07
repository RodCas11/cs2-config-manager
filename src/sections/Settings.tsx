export default function SettingsSection({
  cfgPath,
  userCfgPath,
  onDetect,
  onChoose,
  onDetectUserCfg,
  onChooseUserCfg,
  onLoadAutoexec,
  onLoadConfig,
  onImportUser,
  onGenerateAutoexec
}: {
  cfgPath: string | null;
  userCfgPath: string | null;
  onDetect: () => void;
  onChoose: () => void;
  onDetectUserCfg: () => void;
  onChooseUserCfg: () => void;
  onLoadAutoexec: () => void;
  onLoadConfig: () => void;
  onImportUser: () => void;
  onGenerateAutoexec: () => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="notice">
        Pasta cfg (game): {cfgPath ?? "Nao configurada"}
        <div style={{ marginTop: 6, color: "#6a5e52" }}>
          Tipico: C:\Program Files (x86)\Steam\steamapps\common\Counter-Strike Global Offensive\game\csgo\cfg
          (ou D:\Steam\steamapps\..., E:\Steam\steamapps\...)
        </div>
      </div>
      <div className="inline">
        <button className="btn-ghost" onClick={onDetect}>Detectar cfg</button>
        <button className="btn-ghost" onClick={onChoose}>Selecionar cfg</button>
        <button className="btn-ghost" onClick={onLoadAutoexec}>Ler autoexec</button>
        <button className="btn-ghost" onClick={onLoadConfig}>Ler config.cfg</button>
        <button className="btn-primary" onClick={onGenerateAutoexec}>Gerar autoexec</button>
      </div>
      <div className="notice">
        Pasta userdata: {userCfgPath ?? "Nao configurada"}
        <div style={{ marginTop: 6, color: "#6a5e52" }}>
          Tipico: C:\Program Files (x86)\Steam\userdata\&lt;steamid&gt;\730\local\cfg
        </div>
      </div>
      <div className="inline">
        <button className="btn-ghost" onClick={onDetectUserCfg}>Detectar userdata</button>
        <button className="btn-ghost" onClick={onChooseUserCfg}>Selecionar userdata</button>
        <button className="btn-primary" onClick={onImportUser}>Importar do usuario</button>
      </div>
    </div>
  );
}

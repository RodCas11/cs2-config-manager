import { useI18n } from "../lib/i18n";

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
  const { t } = useI18n();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="notice">
        {t("settings.cfgPath")}: {cfgPath ?? t("common.notConfigured")}
        <div style={{ marginTop: 6, color: "#6a5e52" }}>
          {t("settings.cfgTip")}
        </div>
      </div>
      <div className="inline">
        <button className="btn-ghost" onClick={onDetect}>{t("settings.detectCfg")}</button>
        <button className="btn-ghost" onClick={onChoose}>{t("settings.selectCfg")}</button>
        <button className="btn-ghost" onClick={onLoadAutoexec}>{t("settings.loadAutoexec")}</button>
        <button className="btn-ghost" onClick={onLoadConfig}>{t("settings.loadConfig")}</button>
        <button className="btn-primary" onClick={onGenerateAutoexec}>{t("settings.generateAutoexec")}</button>
      </div>
      <div className="notice">
        {t("settings.userPath")}: {userCfgPath ?? t("common.notConfigured")}
        <div style={{ marginTop: 6, color: "#6a5e52" }}>
          {t("settings.userTip")}
        </div>
      </div>
      <div className="inline">
        <button className="btn-ghost" onClick={onDetectUserCfg}>{t("settings.detectUser")}</button>
        <button className="btn-ghost" onClick={onChooseUserCfg}>{t("settings.selectUser")}</button>
        <button className="btn-primary" onClick={onImportUser}>{t("settings.importUser")}</button>
      </div>
    </div>
  );
}

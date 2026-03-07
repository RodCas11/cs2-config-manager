import { useEffect, useMemo, useState } from "react";
import { loadCvarsBase } from "./lib/cvars";
import {
  createEmptyProfile,
  Profile,
  CvarsBase,
  Bind
} from "./lib/profile";
import {
  loadSettings,
  saveSettings,
  listProfiles,
  loadProfile,
  saveProfile,
  deleteProfile
} from "./lib/storage";
import { buildAutoexec, parseAutoexec } from "./lib/autoexec";
import { guessCs2CfgPath, guessCs2UserCfgPath } from "./lib/cs2Path";
import { validateValue } from "./lib/validators";
import { readUserCfg, extractBinds, extractConvars, writeUserCfg, UserCfgData } from "./lib/userCfg";
import { VideoCfg, mergeVideoCfg } from "./lib/videoCfg";
import { I18nContext, createTranslator, Lang } from "./lib/i18n";
import Sidebar from "./components/Sidebar";
import SectionHeader from "./components/SectionHeader";
import BindsSection from "./sections/Binds";
import HudSection from "./sections/Hud";
import VideoSection from "./sections/Video";
import MouseSection from "./sections/Mouse";
import CrosshairSection from "./sections/Crosshair";
import ViewmodelSection from "./sections/Viewmodel";
import AudioSection from "./sections/Audio";
import GameSection from "./sections/Game";
import AdvancedSection from "./sections/Advanced";
import AutoexecPreview from "./components/AutoexecPreview";
import PresetsSection from "./sections/Presets";
import ProfilesSection from "./sections/Profiles";
import SettingsSection from "./sections/Settings";
import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile, exists } from "@tauri-apps/plugin-fs";
import { join } from "@tauri-apps/api/path";

const SECTION_IDS = [
  "binds",
  "hud",
  "video",
  "mouse",
  "crosshair",
  "viewmodel",
  "game",
  "audio",
  "advanced",
  "presets",
  "profiles",
  "settings"
] as const;

type SectionId = typeof SECTION_IDS[number];

type Section = {
  id: SectionId;
  label: string;
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("binds");
  const [cvarsBase, setCvarsBase] = useState<CvarsBase | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [cfgPath, setCfgPath] = useState<string | null>(null);
  const [userCfgPath, setUserCfgPath] = useState<string | null>(null);
  const [userCfgMeta, setUserCfgMeta] = useState<UserCfgData | null>(null);
  const [videoCfg, setVideoCfg] = useState<VideoCfg | null>(null);
  const [lang, setLang] = useState<Lang>("pt");

  const t = useMemo(() => createTranslator(lang), [lang]);

  const sections: Section[] = useMemo(() => ([
    { id: "binds", label: t("sections.binds") },
    { id: "hud", label: t("sections.hud") },
    { id: "video", label: t("sections.video") },
    { id: "mouse", label: t("sections.mouse") },
    { id: "crosshair", label: t("sections.crosshair") },
    { id: "viewmodel", label: t("sections.viewmodel") },
    { id: "game", label: t("sections.game") },
    { id: "audio", label: t("sections.audio") },
    { id: "advanced", label: t("sections.advanced") },
    { id: "presets", label: t("sections.presets") },
    { id: "profiles", label: t("sections.profiles") },
    { id: "settings", label: t("sections.settings") }
  ]), [t]);

  useEffect(() => {
    loadCvarsBase()
      .then(setCvarsBase)
      .catch(() => setStatus(t("status.loadCvarsFail")));
  }, [t]);

  useEffect(() => {
    const init = async () => {
      const settings = await loadSettings();
      if (settings?.cfgPath) setCfgPath(settings.cfgPath);
      if (settings?.userCfgPath) setUserCfgPath(settings.userCfgPath);
      if (settings?.language) setLang(settings.language);

      const storedProfiles = await listProfiles();
      if (storedProfiles.length === 0) {
        const base = createEmptyProfile("Default");
        await saveProfile(base);
        setProfiles([base]);
        setProfile(base);
        return;
      }

      setProfiles(storedProfiles);
      setProfile(storedProfiles[0]);
    };

    init().catch(() => setStatus(t("status.initFail")));
  }, [t]);

  const autoexecPreview = useMemo(() => {
    if (!profile) return "";
    return buildAutoexec(profile, cvarsBase);
  }, [profile, cvarsBase]);

  const updateValue = (name: string, value: string) => {
    if (!profile) return;
    setProfile({
      ...profile,
      values: { ...profile.values, [name]: value },
      updatedAt: new Date().toISOString()
    });
  };

  const updateBind = (index: number, next: Bind) => {
    if (!profile) return;
    const binds = [...profile.binds];
    binds[index] = next;
    setProfile({ ...profile, binds, updatedAt: new Date().toISOString() });
  };

  const addBind = () => {
    if (!profile) return;
    setProfile({
      ...profile,
      binds: [...profile.binds, { key: "", command: "" }],
      updatedAt: new Date().toISOString()
    });
  };

  const removeBind = (index: number) => {
    if (!profile) return;
    const binds = profile.binds.filter((_, i) => i !== index);
    setProfile({ ...profile, binds, updatedAt: new Date().toISOString() });
  };

  const persistProfile = async () => {
    if (!profile) return;
    await saveProfile(profile);
    const updated = await listProfiles();
    setProfiles(updated);
    setStatus(t("status.profileSaved"));
  };

  const saveAsProfile = async () => {
    if (!profile) return;
    const name = prompt(t("dialog.newProfile"));
    if (!name) return;
    const next = { ...profile, id: crypto.randomUUID(), name };
    await saveProfile(next);
    const updated = await listProfiles();
    setProfiles(updated);
    setProfile(next);
    setStatus(t("status.profileSavedAs"));
  };

  const resetProfile = () => {
    if (!profile) return;
    const reset = createEmptyProfile(profile.name);
    setProfile({ ...reset, id: profile.id, name: profile.name });
    setStatus(t("status.profileReset"));
  };

  const removeProfile = async (id: string) => {
    await deleteProfile(id);
    const updated = await listProfiles();
    setProfiles(updated);
    setProfile(updated[0] || createEmptyProfile("Default"));
  };

  const selectProfile = async (id: string) => {
    const loaded = await loadProfile(id);
    if (loaded) setProfile(loaded);
  };

  const importProfile = async () => {
    const selection = await open({
      title: t("dialog.importProfile"),
      filters: [{ name: "JSON", extensions: ["json"] }]
    });
    if (!selection || Array.isArray(selection)) return;
    const json = await readTextFile(selection);
    const data = JSON.parse(json) as Profile;
    const next = { ...data, id: crypto.randomUUID(), updatedAt: new Date().toISOString() };
    await saveProfile(next);
    const updated = await listProfiles();
    setProfiles(updated);
    setProfile(next);
  };

  const exportProfile = async () => {
    if (!profile) return;
    const target = await save({
      title: t("dialog.exportProfile"),
      defaultPath: `${profile.name}.json`,
      filters: [{ name: "JSON", extensions: ["json"] }]
    });
    if (!target) return;
    await writeTextFile(target, JSON.stringify(profile, null, 2));
    setStatus(t("status.profileExported"));
  };

  const normalizePath = (input: string) => input.replace(/\//g, "\\").toLowerCase();
  const isGameCfgPath = (input: string | null) => {
    if (!input) return false;
    const p = normalizePath(input);
    return p.includes("\\steamapps\\common\\counter-strike global offensive\\game\\csgo\\cfg");
  };
  const isUserCfgPath = (input: string | null) => {
    if (!input) return false;
    const p = normalizePath(input);
    return p.includes("\\userdata\\") && p.includes("\\730\\local\\cfg");
  };

  const detectCfgPath = async () => {
    const guess = await guessCs2CfgPath();
    if (guess && isGameCfgPath(guess)) {
      setCfgPath(guess);
      await saveSettings({ cfgPath: guess, userCfgPath, language: lang });
      setStatus(t("status.cfgDetected"));
      return;
    }
    setStatus(t("status.cfgInvalid"));
  };

  const chooseCfgPath = async () => {
    const selected = await open({ directory: true, title: t("settings.selectCfg") });
    if (!selected || Array.isArray(selected)) return;
    if (!isGameCfgPath(selected)) {
      setStatus(t("status.cfgInvalid"));
      return;
    }
    setCfgPath(selected);
    await saveSettings({ cfgPath: selected, userCfgPath, language: lang });
    setStatus(t("status.cfgSaved"));
  };

  const detectUserCfgPath = async () => {
    const guess = await guessCs2UserCfgPath();
    if (guess && isUserCfgPath(guess)) {
      setUserCfgPath(guess);
      await saveSettings({ cfgPath, userCfgPath: guess, language: lang });
      setStatus(t("status.userDetected"));
      return;
    }
    setStatus(t("status.userInvalid"));
  };

  const chooseUserCfgPath = async () => {
    const selected = await open({ directory: true, title: t("settings.selectUser") });
    if (!selected || Array.isArray(selected)) return;
    if (!isUserCfgPath(selected)) {
      setStatus(t("status.userInvalid"));
      return;
    }
    setUserCfgPath(selected);
    await saveSettings({ cfgPath, userCfgPath: selected, language: lang });
    setStatus(t("status.userSaved"));
  };

  const loadAutoexec = async () => {
    if (!cfgPath) return;
    const autoexecPath = await join(cfgPath, "autoexec.cfg");
    if (!(await exists(autoexecPath))) {
      setStatus(t("status.autoexecMissing"));
      return;
    }
    const content = await readTextFile(autoexecPath);
    const parsed = parseAutoexec(content);
    if (profile) {
      setProfile({
        ...profile,
        values: { ...profile.values, ...parsed.values },
        binds: parsed.binds.length ? parsed.binds : profile.binds,
        customLines: parsed.customLines.length ? parsed.customLines : profile.customLines,
        updatedAt: new Date().toISOString()
      });
    }
    setStatus(t("status.autoexecLoaded"));
  };

  const loadConfigCfg = async () => {
    if (!cfgPath) return;
    const configPath = await join(cfgPath, "config.cfg");
    if (!(await exists(configPath))) {
      setStatus(t("status.configMissing"));
      return;
    }
    const content = await readTextFile(configPath);
    const parsed = parseAutoexec(content);
    if (profile) {
      setProfile({
        ...profile,
        values: { ...profile.values, ...parsed.values },
        binds: parsed.binds.length ? parsed.binds : profile.binds,
        customLines: parsed.customLines.length ? parsed.customLines : profile.customLines,
        updatedAt: new Date().toISOString()
      });
    }
    setStatus(t("status.configLoaded"));
  };

  const importUserFiles = async () => {
    if (!userCfgPath) return;
    const data = await readUserCfg(userCfgPath);
    setUserCfgMeta(data);
    if (data.video) setVideoCfg(data.video);
    if (profile) {
      const binds = extractBinds(data.keys);
      const convars = extractConvars(data.convars);
      setProfile({
        ...profile,
        binds: binds.length ? binds : profile.binds,
        values: { ...profile.values, ...convars },
        updatedAt: new Date().toISOString()
      });
    }
    setStatus(t("status.userImported"));
  };

  const validateBeforeSave = () => {
    if (!cvarsBase || !profile) return true;
    const issues: string[] = [];
    cvarsBase.categories.forEach((cat) => {
      cat.items.forEach((item) => {
        const value = profile.values[item.name];
        if (value === undefined) return;
        const error = validateValue(item, value);
        if (error) issues.push(`${item.name}: ${error}`);
      });
    });
    if (issues.length > 0) {
      const proceed = confirm(
        `${t("confirm.invalidValues")}${issues.slice(0, 8).join("\n")}${t("confirm.invalidValuesTail")}`
      );
      return proceed;
    }
    return true;
  };

  const saveAutoexec = async (): Promise<boolean> => {
    if (!cfgPath || !profile) {
      setStatus(t("status.needCfg"));
      return false;
    }
    if (!isGameCfgPath(cfgPath)) {
      setStatus(t("status.cfgInvalid2"));
      return false;
    }
    if (!validateBeforeSave()) return false;

    const autoexecPath = await join(cfgPath, "autoexec.cfg");
    const backupPath = await join(
      cfgPath,
      `autoexec.backup.${new Date().toISOString().replace(/[:.]/g, "-")}.cfg`
    );

    try {
      if (await exists(autoexecPath)) {
        const current = await readTextFile(autoexecPath);
        await writeTextFile(backupPath, current);
      }
      await writeTextFile(autoexecPath, autoexecPreview);
      setStatus(`${t("status.autoexecSaved")} ${autoexecPath}.`);
      return true;
    } catch (err) {
      console.error("Falha ao salvar autoexec", err);
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(`${t("status.autoexecSaveFail")} ${msg}`);
      return false;
    }
  };

  const saveUserFiles = async () => {
    if (!userCfgPath || !profile) {
      setStatus(t("status.needUser"));
      return;
    }
    if (!isUserCfgPath(userCfgPath)) {
      setStatus(t("status.userInvalid2"));
      return;
    }

    try {
      const liveMeta = userCfgMeta ?? await readUserCfg(userCfgPath);
      const mergedVideo = mergeVideoCfg(liveMeta.video ?? null, videoCfg);
      const result = await writeUserCfg(userCfgPath, profile.binds, profile.values, mergedVideo, liveMeta);
      setUserCfgMeta(liveMeta);
      const details = result.videoPath ? ` ${t("status.userSavedFilesWithPath")} ${result.videoPath}` : "";
      setStatus(`${t("status.userSavedFiles")}${details}`);
    } catch (err) {
      console.error("Falha ao salvar userdata", err);
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(`${t("status.userSaveFail")} ${msg}`);
    }
  };

  const setLanguage = async (next: Lang) => {
    setLang(next);
    await saveSettings({ cfgPath, userCfgPath, language: next });
  };

  if (!profile || !cvarsBase) {
    return (
      <div className="main">
        <div className="card">{t("app.loading")}</div>
      </div>
    );
  }

  return (
    <I18nContext.Provider value={{ lang, t, setLang: setLanguage }}>
      <div className="app-shell">
        <Sidebar
          sections={sections}
          active={activeSection}
          onSelect={setActiveSection}
        />
        <main className="main">
          <div className="topbar">
            <div>
              <h2 className="section-title">{profile.name}</h2>
              <p className="section-sub">{t("app.updatedAt")} {new Date(profile.updatedAt).toLocaleString()}</p>
            </div>
            <div className="actions">
              <button className="btn-ghost" onClick={persistProfile}>{t("actions.saveProfile")}</button>
              <button className="btn-ghost" onClick={saveAsProfile}>{t("actions.saveAs")}</button>
              <button className="btn-ghost" onClick={resetProfile}>{t("actions.restore")}</button>
              <button className="btn-ghost" onClick={exportProfile}>{t("actions.export")}</button>
              <button className="btn-ghost" onClick={importProfile}>{t("actions.import")}</button>
              <button className="btn-primary" onClick={saveUserFiles}>{t("actions.saveUserFiles")}</button>
              <button
                className={lang === "pt" ? "btn-primary" : "btn-ghost"}
                onClick={() => setLanguage("pt")}
                title={t("lang.pt")}
              >
                🇧🇷
              </button>
              <button
                className={lang === "en" ? "btn-primary" : "btn-ghost"}
                onClick={() => setLanguage("en")}
                title={t("lang.en")}
              >
                🇬🇧
              </button>
            </div>
          </div>

          {status && <div className="notice">{status}</div>}

          {activeSection === "binds" && (
            <section className="card">
              <SectionHeader title={t("sections.binds")} subtitle={t("sub.binds")} />
              <BindsSection
                binds={profile.binds}
                onAdd={addBind}
                onRemove={removeBind}
                onChange={updateBind}
              />
            </section>
          )}

          {activeSection === "hud" && (
            <section className="card">
              <SectionHeader title={t("sections.hud")} subtitle={t("sub.hud")} />
              <HudSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "video" && (
            <section className="card">
              <SectionHeader title={t("sections.video")} subtitle={t("sub.video")} />
              <VideoSection
                videoCfg={videoCfg}
                onChange={(key, value) => {
                  setVideoCfg((prev) => {
                    const next = prev ?? { root: "video.cfg", values: {} };
                    return { ...next, values: { ...next.values, [key]: value } };
                  });
                }}
              />
            </section>
          )}

          {activeSection === "mouse" && (
            <section className="card">
              <SectionHeader title={t("sections.mouse")} subtitle={t("sub.mouse")} />
              <MouseSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "crosshair" && (
            <section className="card">
              <SectionHeader title={t("sections.crosshair")} subtitle={t("sub.crosshair")} />
              <CrosshairSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "viewmodel" && (
            <section className="card">
              <SectionHeader title={t("sections.viewmodel")} subtitle={t("sub.viewmodel")} />
              <ViewmodelSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "game" && (
            <section className="card">
              <SectionHeader title={t("sections.game")} subtitle={t("sub.game")} />
              <GameSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "audio" && (
            <section className="card">
              <SectionHeader title={t("sections.audio")} subtitle={t("sub.audio")} />
              <AudioSection values={profile.values} onChange={updateValue} />
            </section>
          )}

          {activeSection === "advanced" && (
            <section className="card">
              <SectionHeader title={t("sections.advanced")} subtitle={t("sub.advanced")} />
              <AdvancedSection
                cvarsBase={cvarsBase}
                values={profile.values}
                customLines={profile.customLines}
                onChange={updateValue}
                onCustomLinesChange={(next) =>
                  setProfile({ ...profile, customLines: next, updatedAt: new Date().toISOString() })
                }
              />
            </section>
          )}

          {activeSection === "presets" && (
            <section className="card">
              <SectionHeader title={t("sections.presets")} subtitle={t("sub.presets")} />
              <PresetsSection
                onApply={(values) =>
                  setProfile({ ...profile, values: { ...profile.values, ...values } })
                }
              />
            </section>
          )}

          {activeSection === "profiles" && (
            <section className="card">
              <SectionHeader title={t("sections.profiles")} subtitle={t("sub.profiles")} />
              <ProfilesSection
                profiles={profiles}
                currentId={profile.id}
                onSelect={selectProfile}
                onDelete={removeProfile}
              />
            </section>
          )}

          {activeSection === "settings" && (
            <section className="card">
              <SectionHeader title={t("sections.settings")} subtitle={t("sub.settings")} />
              <SettingsSection
                cfgPath={cfgPath}
                userCfgPath={userCfgPath}
                onDetect={detectCfgPath}
                onChoose={chooseCfgPath}
                onDetectUserCfg={detectUserCfgPath}
                onChooseUserCfg={chooseUserCfgPath}
                onLoadAutoexec={loadAutoexec}
                onLoadConfig={loadConfigCfg}
                onImportUser={importUserFiles}
                onGenerateAutoexec={saveAutoexec}
              />
            </section>
          )}

          <section className="card">
            <SectionHeader title={t("autoexec.title")} subtitle={t("sub.autoexec")} />
            <AutoexecPreview content={autoexecPreview} />
          </section>
        </main>
      </div>
    </I18nContext.Provider>
  );
}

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

const SECTIONS = [
  { id: "binds", label: "Binds" },
  { id: "hud", label: "HUD" },
  { id: "video", label: "Video" },
  { id: "mouse", label: "Mouse" },
  { id: "crosshair", label: "Crosshair" },
  { id: "viewmodel", label: "Viewmodel" },
  { id: "game", label: "Jogo" },
  { id: "audio", label: "Audio" },
  { id: "advanced", label: "Avancado" },
  { id: "presets", label: "Presets" },
  { id: "profiles", label: "Perfis" },
  { id: "settings", label: "Config" }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("binds");
  const [cvarsBase, setCvarsBase] = useState<CvarsBase | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [cfgPath, setCfgPath] = useState<string | null>(null);
  const [userCfgPath, setUserCfgPath] = useState<string | null>(null);
  const [userCfgMeta, setUserCfgMeta] = useState<UserCfgData | null>(null);
  const [videoCfg, setVideoCfg] = useState<VideoCfg | null>(null);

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

  useEffect(() => {
    loadCvarsBase()
      .then(setCvarsBase)
      .catch(() => setStatus("Falha ao carregar base de cvars."));
  }, []);

  useEffect(() => {
    const init = async () => {
      const settings = await loadSettings();
      if (settings?.cfgPath) setCfgPath(settings.cfgPath);
      if (settings?.userCfgPath) setUserCfgPath(settings.userCfgPath);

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

    init().catch(() => setStatus("Falha ao iniciar armazenamento local."));
  }, []);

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
    setStatus("Perfil salvo com sucesso.");
  };

  const saveAsProfile = async () => {
    if (!profile) return;
    const name = prompt("Nome do novo perfil:");
    if (!name) return;
    const next = { ...profile, id: crypto.randomUUID(), name };
    await saveProfile(next);
    const updated = await listProfiles();
    setProfiles(updated);
    setProfile(next);
    setStatus("Perfil salvo como novo.");
  };

  const resetProfile = () => {
    if (!profile) return;
    const reset = createEmptyProfile(profile.name);
    setProfile({ ...reset, id: profile.id, name: profile.name });
    setStatus("Perfil restaurado para o padrao.");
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
      title: "Importar perfil",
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
      title: "Exportar perfil",
      defaultPath: `${profile.name}.json`,
      filters: [{ name: "JSON", extensions: ["json"] }]
    });
    if (!target) return;
    await writeTextFile(target, JSON.stringify(profile, null, 2));
    setStatus("Perfil exportado.");
  };

  const detectCfgPath = async () => {
    const guess = await guessCs2CfgPath();
    if (guess && isGameCfgPath(guess)) {
      setCfgPath(guess);
      await saveSettings({ cfgPath: guess, userCfgPath });
      setStatus("Pasta cfg localizada automaticamente.");
      return;
    }
    setStatus("Nao foi possivel localizar cfg automaticamente. Selecione manualmente.");
  };

  const chooseCfgPath = async () => {
    const selected = await open({ directory: true, title: "Selecione a pasta cfg" });
    if (!selected || Array.isArray(selected)) return;
    if (!isGameCfgPath(selected)) {
      setStatus("Pasta cfg invalida. Selecione ...\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg");
      return;
    }
    setCfgPath(selected);
    await saveSettings({ cfgPath: selected, userCfgPath });
    setStatus("Pasta cfg salva.");
  };

  const detectUserCfgPath = async () => {
    const guess = await guessCs2UserCfgPath();
    if (guess && isUserCfgPath(guess)) {
      setUserCfgPath(guess);
      await saveSettings({ cfgPath, userCfgPath: guess });
      setStatus("Pasta userdata localizada automaticamente.");
      return;
    }
    setStatus("Nao foi possivel localizar userdata automaticamente.");
  };

  const chooseUserCfgPath = async () => {
    const selected = await open({ directory: true, title: "Selecione a pasta userdata/cfg" });
    if (!selected || Array.isArray(selected)) return;
    if (!isUserCfgPath(selected)) {
      setStatus("Pasta userdata invalida. Selecione ...\\userdata\\<steamid>\\730\\local\\cfg");
      return;
    }
    setUserCfgPath(selected);
    await saveSettings({ cfgPath, userCfgPath: selected });
    setStatus("Pasta userdata salva.");
  };

  const loadAutoexec = async () => {
    if (!cfgPath) return;
    const autoexecPath = await join(cfgPath, "autoexec.cfg");
    if (!(await exists(autoexecPath))) {
      setStatus("Nenhum autoexec.cfg encontrado.");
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
    setStatus("Autoexec carregado.");
  };

  const loadConfigCfg = async () => {
    if (!cfgPath) return;
    const configPath = await join(cfgPath, "config.cfg");
    if (!(await exists(configPath))) {
      setStatus("Nenhum config.cfg encontrado.");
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
    setStatus("config.cfg carregado.");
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
    setStatus("Arquivos do usuario importados.");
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
        `Valores fora do padrao detectados:\n\n${issues.slice(0, 8).join("\n")}\n\nContinuar mesmo assim?`
      );
      return proceed;
    }
    return true;
  };

  const saveAutoexec = async (): Promise<boolean> => {
    if (!cfgPath || !profile) {
      setStatus("Defina a pasta cfg antes de gerar o autoexec.");
      return false;
    }
    if (!isGameCfgPath(cfgPath)) {
      setStatus("Pasta cfg invalida. Configure a pasta do jogo antes de gerar o autoexec.");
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
      setStatus(`Autoexec gerado em ${autoexecPath}.`);
      return true;
    } catch (err) {
      console.error("Falha ao salvar autoexec", err);
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(`Falha ao salvar autoexec: ${msg}`);
      return false;
    }
  };

  const saveUserFiles = async () => {
    if (!userCfgPath || !profile) {
      setStatus("Defina a pasta userdata antes de salvar video/binds.");
      return;
    }
    if (!isUserCfgPath(userCfgPath)) {
      setStatus("Pasta userdata invalida. Configure ...\\userdata\\<steamid>\\730\\local\\cfg");
      return;
    }

    try {
      const liveMeta = userCfgMeta ?? await readUserCfg(userCfgPath);
      const mergedVideo = mergeVideoCfg(liveMeta.video ?? null, videoCfg);
      const result = await writeUserCfg(userCfgPath, profile.binds, profile.values, mergedVideo, liveMeta);
      setUserCfgMeta(liveMeta);
      const details = result.videoPath ? ` Video salvo em: ${result.videoPath}` : "";
      setStatus(`Arquivos do usuario atualizados (video/binds).${details}`);
    } catch (err) {
      console.error("Falha ao salvar userdata", err);
      const msg = err instanceof Error ? err.message : String(err);
      setStatus(`Falha ao salvar arquivos do usuario: ${msg}`);
    }
  };

  if (!profile || !cvarsBase) {
    return (
      <div className="main">
        <div className="card">Carregando base e perfis...</div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        sections={SECTIONS}
        active={activeSection}
        onSelect={setActiveSection}
      />
      <main className="main">
        <div className="topbar">
          <div>
            <h2 className="section-title">{profile.name}</h2>
            <p className="section-sub">Atualizado em {new Date(profile.updatedAt).toLocaleString()}</p>
          </div>
          <div className="actions">
            <button className="btn-ghost" onClick={persistProfile}>Salvar Perfil</button>
            <button className="btn-ghost" onClick={saveAsProfile}>Salvar Como</button>
            <button className="btn-ghost" onClick={resetProfile}>Restaurar Padrao</button>
            <button className="btn-ghost" onClick={exportProfile}>Exportar</button>
            <button className="btn-ghost" onClick={importProfile}>Importar</button>
            <button className="btn-primary" onClick={saveUserFiles}>Salvar Video/Binds</button>
          </div>
        </div>

        {status && <div className="notice">{status}</div>}

        {activeSection === "binds" && (
          <section className="card">
            <SectionHeader title="Binds" subtitle="Configure suas teclas rapidamente." />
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
            <SectionHeader title="HUD" subtitle="Radar, escala e elementos visuais." />
            <HudSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "video" && (
          <section className="card">
            <SectionHeader title="Video" subtitle="Baseado no arquivo real do usuario." />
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
            <SectionHeader title="Mouse" subtitle="Sensibilidade e raw input." />
            <MouseSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "crosshair" && (
          <section className="card">
            <SectionHeader title="Crosshair" subtitle="Ajuste preciso e preview." />
            <CrosshairSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "viewmodel" && (
          <section className="card">
            <SectionHeader title="Viewmodel" subtitle="Posicao e FOV da arma." />
            <ViewmodelSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "game" && (
          <section className="card">
            <SectionHeader title="Jogo" subtitle="Compra e opcoes gerais." />
            <GameSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "audio" && (
          <section className="card">
            <SectionHeader title="Audio" subtitle="Volume e comunicacao." />
            <AudioSection values={profile.values} onChange={updateValue} />
          </section>
        )}

        {activeSection === "advanced" && (
          <section className="card">
            <SectionHeader title="Avancado" subtitle="Cvars completas e comandos extras." />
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
            <SectionHeader title="Presets" subtitle="Perfis prontos para carregar." />
            <PresetsSection
              onApply={(values) =>
                setProfile({ ...profile, values: { ...profile.values, ...values } })
              }
            />
          </section>
        )}

        {activeSection === "profiles" && (
          <section className="card">
            <SectionHeader title="Perfis" subtitle="Gerencie varios perfis locais." />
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
            <SectionHeader title="Config" subtitle="Pastas reais do CS2 e importacao." />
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
          <SectionHeader title="Autoexec Preview" subtitle="Veja o arquivo final antes de salvar." />
          <AutoexecPreview content={autoexecPreview} />
        </section>
      </main>
    </div>
  );
}

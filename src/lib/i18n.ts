import { createContext, useContext } from "react";

export type Lang = "pt" | "en";

type Dict = Record<string, string>;

type I18nValue = {
  lang: Lang;
  t: (key: string) => string;
  setLang: (lang: Lang) => void;
};

const STRINGS: Record<Lang, Dict> = {
  pt: {
    "app.title": "CS2 Config Manager",
    "app.updatedAt": "Atualizado em",
    "app.loading": "Carregando base e perfis...",

    "actions.saveProfile": "Salvar Perfil",
    "actions.saveAs": "Salvar Como",
    "actions.restore": "Restaurar Padrao",
    "actions.export": "Exportar",
    "actions.import": "Importar",
    "actions.saveUserFiles": "Salvar Video/Binds",

    "sections.binds": "Binds",
    "sections.hud": "HUD",
    "sections.video": "Video",
    "sections.mouse": "Mouse",
    "sections.crosshair": "Crosshair",
    "sections.viewmodel": "Viewmodel",
    "sections.game": "Jogo",
    "sections.audio": "Audio",
    "sections.advanced": "Avancado",
    "sections.presets": "Presets",
    "sections.profiles": "Perfis",
    "sections.settings": "Config",

    "sub.binds": "Configure suas teclas rapidamente.",
    "sub.hud": "Radar, escala e elementos visuais.",
    "sub.video": "Baseado no arquivo real do usuario.",
    "sub.mouse": "Sensibilidade e raw input.",
    "sub.crosshair": "Ajuste preciso e preview.",
    "sub.viewmodel": "Posicao e FOV da arma.",
    "sub.game": "Compra e opcoes gerais.",
    "sub.audio": "Volume e comunicacao.",
    "sub.advanced": "Cvars completas e comandos extras.",
    "sub.presets": "Perfis prontos para carregar.",
    "sub.profiles": "Gerencie varios perfis locais.",
    "sub.settings": "Pastas reais do CS2 e importacao.",
    "sub.autoexec": "Veja o arquivo final antes de salvar.",

    "autoexec.title": "Autoexec Preview",

    "status.loadCvarsFail": "Falha ao carregar base de cvars.",
    "status.initFail": "Falha ao iniciar armazenamento local.",
    "status.profileSaved": "Perfil salvo com sucesso.",
    "status.profileSavedAs": "Perfil salvo como novo.",
    "status.profileReset": "Perfil restaurado para o padrao.",
    "status.profileExported": "Perfil exportado.",
    "status.cfgDetected": "Pasta cfg localizada automaticamente.",
    "status.cfgInvalid": "Pasta cfg invalida. Selecione ...\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg",
    "status.cfgSaved": "Pasta cfg salva.",
    "status.userDetected": "Pasta userdata localizada automaticamente.",
    "status.userInvalid": "Pasta userdata invalida. Selecione ...\\userdata\\<steamid>\\730\\local\\cfg",
    "status.userSaved": "Pasta userdata salva.",
    "status.autoexecMissing": "Nenhum autoexec.cfg encontrado.",
    "status.configMissing": "Nenhum config.cfg encontrado.",
    "status.autoexecLoaded": "Autoexec carregado.",
    "status.configLoaded": "config.cfg carregado.",
    "status.userImported": "Arquivos do usuario importados.",
    "status.needCfg": "Defina a pasta cfg antes de gerar o autoexec.",
    "status.cfgInvalid2": "Pasta cfg invalida. Configure a pasta do jogo antes de gerar o autoexec.",
    "status.autoexecSaved": "Autoexec gerado em",
    "status.autoexecSaveFail": "Falha ao salvar autoexec:",
    "status.needUser": "Defina a pasta userdata antes de salvar video/binds.",
    "status.userInvalid2": "Pasta userdata invalida. Configure ...\\userdata\\<steamid>\\730\\local\\cfg",
    "status.userSavedFiles": "Arquivos do usuario atualizados (video/binds).",
    "status.userSavedFilesWithPath": "Video salvo em:",
    "status.userSaveFail": "Falha ao salvar arquivos do usuario:",

    "dialog.importProfile": "Importar perfil",
    "dialog.exportProfile": "Exportar perfil",
    "dialog.newProfile": "Nome do novo perfil:",

    "confirm.invalidValues": "Valores fora do padrao detectados:\n\n",
    "confirm.invalidValuesTail": "\n\nContinuar mesmo assim?",

    "settings.cfgPath": "Pasta cfg (game)",
    "settings.userPath": "Pasta userdata",
    "settings.detectCfg": "Detectar cfg",
    "settings.selectCfg": "Selecionar cfg",
    "settings.loadAutoexec": "Ler autoexec",
    "settings.loadConfig": "Ler config.cfg",
    "settings.generateAutoexec": "Gerar autoexec",
    "settings.detectUser": "Detectar userdata",
    "settings.selectUser": "Selecionar userdata",
    "settings.importUser": "Importar do usuario",
    "settings.cfgTip": "Tipico: C:\\Program Files (x86)\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg (ou D:\\Steam\\steamapps\\..., E:\\Steam\\steamapps\\...)" ,
    "settings.userTip": "Tipico: C:\\Program Files (x86)\\Steam\\userdata\\<steamid>\\730\\local\\cfg",

    "common.notConfigured": "Nao configurada",

    "lang.pt": "Português",
    "lang.en": "English"
  },
  en: {
    "app.title": "CS2 Config Manager",
    "app.updatedAt": "Updated at",
    "app.loading": "Loading base and profiles...",

    "actions.saveProfile": "Save Profile",
    "actions.saveAs": "Save As",
    "actions.restore": "Restore Default",
    "actions.export": "Export",
    "actions.import": "Import",
    "actions.saveUserFiles": "Save Video/Binds",

    "sections.binds": "Binds",
    "sections.hud": "HUD",
    "sections.video": "Video",
    "sections.mouse": "Mouse",
    "sections.crosshair": "Crosshair",
    "sections.viewmodel": "Viewmodel",
    "sections.game": "Game",
    "sections.audio": "Audio",
    "sections.advanced": "Advanced",
    "sections.presets": "Presets",
    "sections.profiles": "Profiles",
    "sections.settings": "Config",

    "sub.binds": "Configure your keys quickly.",
    "sub.hud": "Radar, scale and visuals.",
    "sub.video": "Based on the real user file.",
    "sub.mouse": "Sensitivity and raw input.",
    "sub.crosshair": "Precise tuning and preview.",
    "sub.viewmodel": "Weapon position and FOV.",
    "sub.game": "Buy menu and general options.",
    "sub.audio": "Volume and communication.",
    "sub.advanced": "Full cvars and extra commands.",
    "sub.presets": "Ready profiles to apply.",
    "sub.profiles": "Manage local profiles.",
    "sub.settings": "Real CS2 folders and import.",
    "sub.autoexec": "Preview the final file before saving.",

    "autoexec.title": "Autoexec Preview",

    "status.loadCvarsFail": "Failed to load cvars base.",
    "status.initFail": "Failed to init local storage.",
    "status.profileSaved": "Profile saved successfully.",
    "status.profileSavedAs": "Profile saved as new.",
    "status.profileReset": "Profile restored to default.",
    "status.profileExported": "Profile exported.",
    "status.cfgDetected": "Game cfg folder detected.",
    "status.cfgInvalid": "Invalid cfg folder. Select ...\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg",
    "status.cfgSaved": "Game cfg folder saved.",
    "status.userDetected": "Userdata folder detected.",
    "status.userInvalid": "Invalid userdata folder. Select ...\\userdata\\<steamid>\\730\\local\\cfg",
    "status.userSaved": "Userdata folder saved.",
    "status.autoexecMissing": "No autoexec.cfg found.",
    "status.configMissing": "No config.cfg found.",
    "status.autoexecLoaded": "Autoexec loaded.",
    "status.configLoaded": "config.cfg loaded.",
    "status.userImported": "User files imported.",
    "status.needCfg": "Set cfg folder before generating autoexec.",
    "status.cfgInvalid2": "Invalid cfg folder. Configure the game folder first.",
    "status.autoexecSaved": "Autoexec generated at",
    "status.autoexecSaveFail": "Failed to save autoexec:",
    "status.needUser": "Set userdata folder before saving video/binds.",
    "status.userInvalid2": "Invalid userdata folder. Configure ...\\userdata\\<steamid>\\730\\local\\cfg",
    "status.userSavedFiles": "User files updated (video/binds).",
    "status.userSavedFilesWithPath": "Video saved at:",
    "status.userSaveFail": "Failed to save user files:",

    "dialog.importProfile": "Import profile",
    "dialog.exportProfile": "Export profile",
    "dialog.newProfile": "New profile name:",

    "confirm.invalidValues": "Out-of-range values detected:\n\n",
    "confirm.invalidValuesTail": "\n\nContinue anyway?",

    "settings.cfgPath": "Game cfg folder",
    "settings.userPath": "Userdata folder",
    "settings.detectCfg": "Detect cfg",
    "settings.selectCfg": "Select cfg",
    "settings.loadAutoexec": "Load autoexec",
    "settings.loadConfig": "Load config.cfg",
    "settings.generateAutoexec": "Generate autoexec",
    "settings.detectUser": "Detect userdata",
    "settings.selectUser": "Select userdata",
    "settings.importUser": "Import user",
    "settings.cfgTip": "Typical: C:\\Program Files (x86)\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg (or D:\\Steam\\steamapps\\..., E:\\Steam\\steamapps\\...)",
    "settings.userTip": "Typical: C:\\Program Files (x86)\\Steam\\userdata\\<steamid>\\730\\local\\cfg",

    "common.notConfigured": "Not configured",

    "lang.pt": "Portuguese",
    "lang.en": "English"
  }
};

export const I18nContext = createContext<I18nValue>({
  lang: "pt",
  t: (key: string) => STRINGS.pt[key] ?? key,
  setLang: () => {}
});

export function useI18n() {
  return useContext(I18nContext);
}

export function createTranslator(lang: Lang) {
  const dict = STRINGS[lang];
  return (key: string) => dict[key] ?? key;
}

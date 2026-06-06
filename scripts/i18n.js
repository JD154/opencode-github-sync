#!/usr/bin/env node
// i18n.js — Minimal i18n for OpenCode sync scripts
// Detects OS language and provides translations (zh / en).

"use strict";

function detectLocale() {
  // Unix-like: LANG / LC_ALL
  const envLang = process.env.LANG || process.env.LC_ALL || process.env.LC_MESSAGES;
  if (envLang) return envLang;

  // Windows / modern Node.js fallback
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    if (locale) return locale;
  } catch {
    // ignore
  }

  return "en";
}

function getLang() {
  const locale = detectLocale();
  const lang = locale.split(/[-_.]/)[0].toLowerCase();
  return lang === "zh" ? "zh" : "en";
}

const translations = {
  en: {
    // Common
    syncComplete: "Sync complete!",
    upToDate: "Already up to date",
    configFiles: "Config files",
    sessionData: "Session data",
    configAndSessions: "Config and sessions",
    installingDeps: "Installing dependencies...",
    installFailed: "Failed to install @inquirer/select:",
    scriptNotFound: "Script not found:",
    failed: "failed",
    exitedWithCode: "exited with code",
    cancelled: "Cancelled",
    unknownAction: "Unknown action:",
    helpTitle: "OpenCode Sync Help",
    commonCommands: "Common Commands",
    interactivePush: "Interactive Push",
    interactivePull: "Interactive Pull",
    forcePush: "Force Push (overwrite remote)",
    forcePull: "Force Pull (overwrite local)",
    showStatus: "Show sync status",
    notes: "Notes",
    restartRequired: "Restart OpenCode for changes to take effect",
    // Menu
    onlyConfig: "Only Config",
    onlySessions: "Only Sessions",
    all: "All",
    quit: "Quit",
    whatToSync: "What do you want to sync?",
    // Status
    statusTitle: "OpenCode Sync Status",
    configSection: "Config",
    sessionSection: "Sessions",
    lastSync: "Last sync",
    noCommits: "No commits yet",
    localChanges: "local changes detected",
    clean: "Current clean, no local changes",
    dbSize: "Database size",
    migrations: "Migrations",
    local: "Local",
    remote: "Remote",
    noRecords: "No records",
    migrationAutoRepair: "Migration auto-repair: restored %s local records (remote db is older)",
    migrationAutoRepairHint: "GitHub repo has fewer migration records, local records will be auto-repaired on pull",
    migrationRepairFailed: "Migration repair failed:",
    // Push / Pull
    checkingStatus: "Checking status...",
    pushing: "Pushing...",
    pulling: "Pulling...",
    stagingFiles: "Staging files from %s directories...",
    staged: "Staged",
    committed: "Committed:",
    fileChanges: "file changes",
    firstPush: "Pushed to GitHub repo (first push)",
    pushed: "Pushed to GitHub repo (rebase, no conflict)",
    forcePushed: "Force pushed to GitHub repo (force-with-lease)",
    pushFailed: "Push failed:",
    forcePushFailed: "Force push failed:",
    rebaseConflict: "Rebase conflict, use --force to force push",
    pullComplete: "Pull complete:",
    firstPull: "First pull complete:",
    pulled: "Pulled from GitHub:",
    fetchFailed: "Fetch failed:",
    fetching: "Fetching from GitHub...",
    resetFailed: "Reset failed:",
    stashFailed: "Stash failed:",
    stashConflict: "Stash pop conflict",
    stashConflictHint: "Manual fix:",
    stashConflictHint2: "or use: opencode-pull-force",
    useForce: "Use --force to overwrite local changes",
    repoEmpty: "GitHub repo is empty, please push from another device first",
    notInitialized: "Not initialized, please run push or pull first.",
    needsRestart: "Restart OpenCode for changes to take effect",
    // Launcher
    scriptsUpdated: "Scripts updated from remote",
    updateFailed: "Failed to update scripts:",
    fetchFailedOffline: "Fetch failed (offline?), skipping self-update",
    installingDepsLauncher: "Installing dependencies...",
    depsInstalled: "Dependencies installed",
    npmInstallFailed: "npm install failed:",
    coreScriptNotFound: "Core script not found:",
    runPullFirst: "Run a pull first, or reinstall the sync scripts.",
    // Process
    processesTerminated: "All background processes closed",
    processesFound: "Found %s running OpenCode process(es), trying to close... (%s/%s)",
    failedToTerminate: "Failed to terminate OpenCode after %s attempts.",
    remainingPids: "Remaining PIDs:",
    closeManually: "Please close OpenCode manually and retry.",
    allProcessesTerminated: "All OpenCode processes terminated.",
    opencodeRunning: "OpenCode is running (PID: %s)",
    noOpencodeRunning: "No OpenCode processes running",
    // SQLite
    backupFailed: "Backup of %s failed, aborting.",
    integrityFailed: "%s backup integrity check failed, aborting.",
    sqliteBackupFailed: "SQLite backup failed:",
    // Misc
    unknownCommand: "Unknown command:",
    availableCommands: "Available commands: push, pull, status",
    mustRunOutside: "Must run outside of OpenCode (script will terminate related processes).",
    commitFailed: "Commit failed:",
    envNotSet: "SYNC_REMOTE_URL environment variable is not set.",
    setRemoteUrl: "Set it to your GitHub repo URL, e.g.:",
    configDirMissing: "Config directory does not exist:",
    // Help
    usage: "Usage:",
    commands: "Commands:",
    options: "Options:",
    syncDirectories: "Sync directories:",
    pushCmdDesc: "Push config to GitHub",
    pullCmdDesc: "Pull config from GitHub",
    statusCmdDesc: "View sync status and local changes",
    forcePushDesc: "push: force push on rebase conflict",
    forcePullDesc: "pull: discard local changes (auto-stash by default)",
    sessionsUsage: "Usage: node sync-sessions.js <push|pull|status> [--force]",
    // Git
    initRepo: "Initializing git repo:",
    remote: "Remote:",
    fetchFailedInit: "Fetch failed (%s), starting from empty repo",
    // Stats
    filesAdded: "files added",
    filesModified: "files modified",
    filesDeleted: "files deleted",
    filesRenamed: "files renamed",
  },

  zh: {
    // Common
    syncComplete: "同步完成！",
    upToDate: "已是最新",
    configFiles: "配置文件",
    sessionData: "会话数据",
    configAndSessions: "配置和会话",
    installingDeps: "正在安装依赖...",
    installFailed: "安装 @inquirer/select 失败：",
    scriptNotFound: "脚本不存在：",
    failed: "失败",
    exitedWithCode: "退出码",
    cancelled: "已取消",
    unknownAction: "未知命令：",
    helpTitle: "OpenCode Sync 帮助",
    commonCommands: "常用命令",
    interactivePush: "交互式 Push",
    interactivePull: "交互式 Pull",
    forcePush: "强制 Push（覆盖远端）",
    forcePull: "强制 Pull（覆盖本地）",
    showStatus: "查看同步状态",
    notes: "说明",
    restartRequired: "需要重启 OpenCode 生效",
    // Menu
    onlyConfig: "仅配置",
    onlySessions: "仅会话",
    all: "全部",
    quit: "退出",
    whatToSync: "你想同步什么？",
    // Status
    statusTitle: "OpenCode Sync 状态",
    configSection: "配置",
    sessionSection: "会话",
    lastSync: "上次同步",
    noCommits: "暂无提交记录",
    localChanges: "检测到本地改动",
    clean: "当前干净，没有本地改动",
    dbSize: "数据库大小",
    migrations: "迁移记录",
    local: "本地",
    remote: "GitHub",
    noRecords: "无记录",
    migrationAutoRepair: "Migration auto-repair: 回补了 %s 条本地记录（远端数据库较旧）",
    migrationAutoRepairHint: "GitHub repo 迁移记录更少，Pull 时会自动回补本地记录",
    migrationRepairFailed: "Migration repair failed: ",
    // Push / Pull
    checkingStatus: "正在检查状态...",
    pushing: "正在 Push...",
    pulling: "正在 Pull...",
    stagingFiles: "正在从 %s 个目录暂存文件...",
    staged: "已暂存",
    committed: "已提交：",
    fileChanges: "个文件变更",
    firstPush: "已 Push 到 GitHub repo（首次 Push）",
    pushed: "已 Push 到 GitHub repo（rebase，无冲突）",
    forcePushed: "已强制 Push 到 GitHub repo（force-with-lease）",
    pushFailed: "Push 失败：",
    forcePushFailed: "强制 Push 失败：",
    rebaseConflict: "Rebase 冲突，请使用 --force 强制 Push",
    pullComplete: "Pull 完成：",
    firstPull: "首次 Pull 完成：",
    pulled: "已从 GitHub Pull：",
    fetchFailed: "Fetch 失败：",
    fetching: "正在从 GitHub Fetch...",
    resetFailed: "Reset 失败：",
    stashFailed: "Stash 失败：",
    stashConflict: "Stash 恢复冲突",
    stashConflictHint: "手动处理：",
    stashConflictHint2: "或使用：opencode-pull-force",
    useForce: "请使用 --force 强制覆盖本地更改",
    repoEmpty: "GitHub repo 为空，请先在其他设备上 Push",
    notInitialized: "尚未初始化，请先执行 push 或 pull。",
    needsRestart: "需要重启 OpenCode 生效",
    // Launcher
    scriptsUpdated: "Scripts updated from remote",
    updateFailed: "Failed to update scripts:",
    fetchFailedOffline: "Fetch failed (offline?), skipping self-update",
    installingDepsLauncher: "正在安装依赖...",
    depsInstalled: "Dependencies installed",
    npmInstallFailed: "npm install failed:",
    coreScriptNotFound: "Core script not found:",
    runPullFirst: "Run a pull first, or reinstall the sync scripts.",
    // Process
    processesTerminated: "所有后台进程已关闭",
    processesFound: "发现 %s 个运行中的 OpenCode 进程，正在尝试关闭... (%s/%s)",
    failedToTerminate: "无法终止 OpenCode（已尝试 %s 次）。",
    remainingPids: "剩余 PID：",
    closeManually: "请手动关闭 OpenCode 后重试。",
    allProcessesTerminated: "所有 OpenCode 进程已终止。",
    opencodeRunning: "检测到 OpenCode 正在运行（PID: %s）",
    noOpencodeRunning: "当前干净，没有正在运行的 OpenCode 进程",
    // SQLite
    backupFailed: "%s 备份失败，中止。",
    integrityFailed: "%s 备份完整性检查失败，中止。",
    sqliteBackupFailed: "SQLite backup failed: ",
    // Misc
    unknownCommand: "未知命令：",
    availableCommands: "可用命令：push, pull, status",
    mustRunOutside: "必须在 OpenCode 外部运行（脚本会终止相关进程）。",
    commitFailed: "Commit 失败：",
    envNotSet: "SYNC_REMOTE_URL 环境变量未设置。",
    setRemoteUrl: "设置为你的 GitHub repo URL，例如：",
    configDirMissing: "配置目录不存在：",
    // Help
    usage: "用法：",
    commands: "命令：",
    options: "选项：",
    syncDirectories: "同步目录：",
    pushCmdDesc: "Push 配置到 GitHub",
    pullCmdDesc: "从 GitHub Pull 配置",
    statusCmdDesc: "查看同步状态和本地改动",
    forcePushDesc: "push: rebase 冲突时强制 Push",
    forcePullDesc: "pull: 丢弃本地改动（默认自动 stash）",
    sessionsUsage: "用法：node sync-sessions.js <push|pull|status> [--force]",
    // Git
    initRepo: "正在初始化 git 仓库：",
    remote: "远端：",
    fetchFailedInit: "Fetch 失败（%s），从空仓库开始",
    // Stats
    filesAdded: "新增文件",
    filesModified: "修改文件",
    filesDeleted: "删除文件",
    filesRenamed: "重命名文件",
  },
};

function t(key, ...args) {
  const lang = getLang();
  let str = translations[lang]?.[key] || translations.en[key] || key;
  if (args.length) {
    let i = 0;
    str = str.replace(/%s/g, () => args[i++] ?? "");
  }
  return str;
}

module.exports = { t, getLang, detectLocale };

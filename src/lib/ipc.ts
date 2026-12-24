import { invoke } from "@tauri-apps/api/core";

export type Combinator = "all" | "any";

export type Condition =
  | { type: "extension"; anyOf: string[] }
  | { type: "nameContains"; text: string }
  | { type: "nameMatchesGlob"; pattern: string }
  | { type: "nameMatchesRegex"; pattern: string }
  | { type: "largerThan"; bytes: number }
  | { type: "smallerThan"; bytes: number }
  | { type: "olderThan"; days: number }
  | { type: "newerThan"; days: number }
  | { type: "inSubfolder"; name: string };

export type Action =
  | { type: "moveTo"; folder: string; subfolder?: string; rename?: string }
  | { type: "copyTo"; folder: string; subfolder?: string; rename?: string }
  | { type: "renameTo"; template: string }
  | { type: "trash" };

export interface Rule {
  id: string;
  name: string;
  enabled: boolean;
  combinator: Combinator;
  conditions: Condition[];
  actions: Action[];
}

export type ChangeKind = "move" | "copy" | "trash";

export interface PlannedChange {
  kind: ChangeKind;
  source: string;
  destination: string | null;
}

export interface BatchReport {
  batch: string;
  applied: number;
  skipped: number;
  failed: number;
  needsManualRestore: number;
  notInTrash: number;
  alreadyGone: number;
  notRecycled: number;
}

export type FailureReason = "noRecycleBin" | "tooBigForRecycleBin";

export type ErrorCode =
  | "forbiddenFolder"
  | "notAFolder"
  | "folderNotFound"
  | "invalidRule"
  | "systemDestination"
  | "historyUnavailable"
  | "executionFailed"
  | "rulesUnreachable"
  | "rulesMalformed"
  | "watchFailed"
  | "planChanged"
  | "invalidPattern"
  | "unavailable";

export interface IpcError {
  code: ErrorCode;
  message: string;
  detail?: string;
}

export function isIpcError(value: unknown): value is IpcError {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return typeof candidate.code === "string" && typeof candidate.message === "string";
}

export function simulate(rules: Rule[], folders: string[]): Promise<PlannedChange[]> {
  return invoke<PlannedChange[]>("simulate", { rules, folders });
}

export function organize(rules: Rule[], folders: string[], expected: PlannedChange[]): Promise<BatchReport> {
  return invoke<BatchReport>("organize", { rules, folders, expected });
}

export function undo(batch: string): Promise<BatchReport> {
  return invoke<BatchReport>("undo", { batch });
}

export function interrupted(): Promise<PlannedChange[]> {
  return invoke<PlannedChange[]>("interrupted");
}

export interface ActivityEntry {
  batch: string;
  done: number;
  undone: number;
  failed: number;
  skipped: number;
  recordedAt: number;
  origin: "manual" | "watch" | null;
  folder: string | null;
}

export function loadRules(): Promise<Rule[]> {
  return invoke<Rule[]>("load_rules");
}

export function saveRules(rules: Rule[]): Promise<void> {
  return invoke<void>("save_rules", { rules });
}

export function activity(limit = 50): Promise<ActivityEntry[]> {
  return invoke<ActivityEntry[]>("activity", { limit });
}

export function startWatching(folders: string[]): Promise<void> {
  return invoke<void>("start_watching", { folders });
}

export function stopWatching(): Promise<void> {
  return invoke<void>("stop_watching");
}

export function watchedFolders(): Promise<string[]> {
  return invoke<string[]>("watched_folders");
}

export function settleInterrupted(): Promise<number> {
  return invoke<number>("settle_interrupted");
}

export type Collision = "suffix" | "skip" | "ask";

export type Language = "auto" | "es" | "en";

export interface Settings {
  folders: string[];
  watched: string[];
  onCollision: Collision;
  language: Language;
}

export function loadSettings(): Promise<Settings> {
  return invoke<Settings>("load_settings");
}

export function saveSettings(settings: Settings): Promise<void> {
  return invoke<void>("save_settings", { settings });
}

export interface RecordedChange {
  id: number;
  kind: ChangeKind;
  source: string;
  destination: string | null;
  state: string;
  undoable: boolean;
  reason: FailureReason | null;
}

export function operations(batch: string): Promise<RecordedChange[]> {
  return invoke<RecordedChange[]>("operations", { batch });
}

export function undoOperation(id: number): Promise<BatchReport> {
  return invoke<BatchReport>("undo_operation", { id });
}

export function resolveConflicts(batch: string, keepBoth: boolean): Promise<BatchReport> {
  return invoke<BatchReport>("resolve_conflicts", { batch, keepBoth });
}

export function checkPattern(kind: "glob" | "regex", pattern: string): Promise<void> {
  return invoke<void>("check_pattern", { kind, pattern });
}

export interface RuleExample {
  change: PlannedChange | null;
  takenBy: string | null;
}

export function exampleForRule(rule: Rule, earlier: Rule[], folders: string[]): Promise<RuleExample> {
  return invoke<RuleExample>("example_for_rule", { rule, earlier, folders });
}

export interface FolderStatus {
  folder: string;
  state: "ok" | "unavailable" | "forbidden";
}

export function folderStatus(folders: string[]): Promise<FolderStatus[]> {
  return invoke<FolderStatus[]>("folder_status", { folders });
}

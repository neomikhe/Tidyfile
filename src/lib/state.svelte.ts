import { listen, type UnlistenFn } from "@tauri-apps/api/event";
import {
  activity,
  interrupted,
  isIpcError,
  loadRules,
  loadSettings,
  organize,
  saveRules,
  saveSettings,
  settleInterrupted,
  simulate,
  startWatching,
  stopWatching,
  undo,
  undoOperation,
  operations as operationsIn,
  resolveConflicts,
  folderStatus,
  watchedFolders,
  exampleForRule,
  type Language,
  type RuleExample,
  type ActivityEntry,
  type Collision,
  type PlannedChange,
  type BatchReport,
  type FolderStatus,
  type RecordedChange,
  type Rule,
} from "./ipc";
import { describeError } from "./i18n/errors";
import { applyLanguage } from "./i18n/index.svelte";
import { isIncomplete, logicChanged } from "./factories";
import { latestOnly } from "./latest";

type ExampleProblem = "failed" | "systemDestination";

export type ExampleResult = RuleExample | ExampleProblem | null;

type ExampleRequest = { draft: Rule; earlier: Rule[]; folders: string[] };

async function askForExample(request: ExampleRequest): Promise<RuleExample | ExampleProblem> {
  try {
    return await exampleForRule(request.draft, request.earlier, request.folders);
  } catch (error) {
    return isIpcError(error) && error.code === "systemDestination" ? "systemDestination" : "failed";
  }
}

function withNamed(known: string[], payload: unknown, field: "file" | "rule"): string[] {
  const name = (payload as Record<string, unknown> | null)?.[field];
  return typeof name === "string" && !known.includes(name) ? [...known, name] : known;
}

export type SaveOutcome = "added" | "updated" | "deactivated";

export type Status = { kind: "idle" } | { kind: "working" } | { kind: "problem"; error: unknown };

function flip(rule: Rule): Rule {
  return { ...rule, enabled: !rule.enabled };
}

function isPlanChanged(problem: unknown): boolean {
  return isIpcError(problem) && problem.code === "planChanged";
}

type StoredFile = "rules" | "settings";


type UndoNotices = Pick<BatchReport, "needsManualRestore" | "notInTrash" | "failed" | "alreadyGone" | "notRecycled">;

const NOTHING_TO_REPORT: UndoNotices = {
  needsManualRestore: 0,
  notInTrash: 0,
  failed: 0,
  alreadyGone: 0,
  notRecycled: 0,
};

export class Workspace {
  rules = $state<Rule[]>([]);
  folders = $state<string[]>([]);
  preview = $state<PlannedChange[] | null>(null);
  history = $state<ActivityEntry[]>([]);
  status = $state<Status>({ kind: "idle" });
  watched = $state<string[]>([]);
  unfinished = $state<PlannedChange[]>([]);
  onCollision = $state<Collision>("suffix");
  expanded = $state<string | null>(null);
  details = $state<RecordedChange[]>([]);
  folderStates = $state<FolderStatus[]>([]);
  manualRestore = $state(0);
  notInTrash = $state(0);
  couldNotPutBack = $state(0);
  alreadyGone = $state(0);
  notRecycled = $state(0);
  bouncing = $state<string[]>([]);
  refusedRules = $state<string[]>([]);
  lastRun = $state<BatchReport | null>(null);
  previewChanged = $state(false);
  private loadFailure = $state<{ error: unknown } | null>(null);
  refusedFolder = $state<string | null>(null);
  language = $state<Language>("auto");
  deactivatedRule = $state<string | null>(null);
  private unreadable = $state<StoredFile[]>([]);
  watchingUnknown = $state(true);
  private storedWatched: string[] = [];
  private unlisten: UnlistenFn[] = [];
  private example = latestOnly(askForExample);

  get enabledRules(): Rule[] {
    return this.rules.filter((rule) => rule.enabled);
  }

  get canRun(): boolean {
    return (
      this.folders.length > 0 &&
      this.enabledRules.length > 0 &&
      this.preview !== null &&
      this.status.kind !== "working"
    );
  }

  async initialise(): Promise<void> {
    applyLanguage(this.language);
    await this.attempt(() => this.loadEverything());
    await this.refreshPreview();
    this.unlisten = [
      await listen("tidied", () => {
        void this.afterAutomaticTidy();
      }),
      await listen("loopStopped", ({ payload }) => {
        this.bouncing = withNamed(this.bouncing, payload, "file");
      }),
      await listen("destinationRefused", ({ payload }) => {
        this.refusedRules = withNamed(this.refusedRules, payload, "rule");
      }),
    ];
  }

  dismissBouncing(): void {
    this.bouncing = [];
  }

  dismissRefusedRules(): void {
    this.refusedRules = [];
  }

  private async loadEverything(): Promise<void> {
    const problems: unknown[] = [];
    await this.settle(problems, "rules", async () => {
      this.rules = await loadRules();
    });
    await this.settle(problems, "settings", () => this.applySettings());
    await this.settle(problems, null, async () => {
      this.history = await activity();
      this.unfinished = await interrupted();
    });
    await this.settle(problems, null, async () => {
      this.watched = await watchedFolders();
      this.watchingUnknown = false;
    });
    if (problems.length > 0) {
      this.loadFailure = { error: problems[0] };
      throw problems[0];
    }
  }

  private async applySettings(): Promise<void> {
    const settings = await loadSettings();
    this.folders = settings.folders.filter((folder, index, all) => all.indexOf(folder) === index);
    this.onCollision = settings.onCollision;
    this.language = settings.language ?? "auto";
    this.storedWatched = settings.watched;
    applyLanguage(this.language);
    this.folderStates = await folderStatus(settings.folders);
  }

  // WHY: a file that could not be read has no copy set aside, so saving would destroy it
  private async settle(problems: unknown[], file: StoredFile | null, load: () => Promise<void>): Promise<void> {
    try {
      await load();
    } catch (problem) {
      problems.push(problem);
      if (file !== null && isIpcError(problem) && problem.code === "rulesUnreachable") {
        this.unreadable = [...this.unreadable, file];
      }
    }
  }

  get savesBlocked(): boolean {
    return this.unreadable.length > 0;
  }

  get loadProblem(): string | null {
    return this.loadFailure === null ? null : describeError(this.loadFailure.error);
  }

  get problem(): string | null {
    return this.status.kind === "problem" ? describeError(this.status.error) : null;
  }

  async acknowledgeUnfinished(): Promise<void> {
    await this.attempt(async () => {
      await settleInterrupted();
      this.unfinished = await interrupted();
      this.history = await activity();
    });
  }

  dispose(): void {
    this.unlisten.forEach((stop) => stop());
    this.unlisten = [];
  }

  isWatched(folder: string): boolean {
    return this.watched.includes(folder);
  }

  async setWatched(folder: string, active: boolean): Promise<void> {
    // WHY: starting watching replaces every running session, so an unknown list would silently drop some
    if (this.watchingUnknown) {
      return;
    }
    const next = active
      ? [...this.watched, folder]
      : this.watched.filter((kept) => kept !== folder);
    await this.attempt(async () => {
      if (next.length === 0) {
        await stopWatching();
      } else {
        await startWatching(next);
      }
      this.watched = next;
    });
    await this.rememberSettings();
  }

  private async afterAutomaticTidy(): Promise<void> {
    await this.attempt(async () => {
      this.history = await activity();
      if (this.folders.length > 0) {
        this.preview = await simulate(this.enabledRules, this.folders);
      }
    });
  }

  async toggle(id: string): Promise<void> {
    this.deactivatedRule = null;
    await this.replace(this.rules.map((rule) => (rule.id === id ? flip(rule) : rule)));
  }

  async saveRule(draft: Rule, original: Rule | null): Promise<SaveOutcome> {
    const outcome = this.outcomeOf(draft, original);
    const saved = outcome === "updated" ? draft : { ...draft, enabled: false };
    this.deactivatedRule = outcome === "deactivated" ? saved.name : null;
    this.forgetPreview();
    const rules =
      original === null
        ? [...this.rules, saved]
        : this.rules.map((rule) => (rule.id === saved.id ? saved : rule));
    await this.replace(rules);
    return outcome;
  }

  // WHY: CLAUDE.md §6.1 — an edited rule must be simulated again before the watcher may act on it
  private outcomeOf(draft: Rule, original: Rule | null): SaveOutcome {
    if (original === null) {
      return "added";
    }
    const watching = this.watched.length > 0 || this.watchingUnknown;
    return original.enabled && watching && logicChanged(original, draft) ? "deactivated" : "updated";
  }

  async exampleFor(draft: Rule): Promise<ExampleResult> {
    if (this.folders.length === 0 || isIncomplete(draft)) {
      return null;
    }
    const position = this.rules.findIndex((rule) => rule.id === draft.id);
    const before = position === -1 ? this.rules : this.rules.slice(0, position);
    return this.example({ draft, earlier: before.filter((rule) => rule.enabled), folders: this.folders });
  }

  async setLanguage(language: Language): Promise<void> {
    this.language = language;
    applyLanguage(language);
    await this.rememberSettings();
  }

  private forgetPreview(): void {
    this.preview = null;
    this.lastRun = null;
    this.previewChanged = false;
  }

  async remove(id: string): Promise<void> {
    await this.replace(this.rules.filter((rule) => rule.id !== id));
  }

  private async replace(rules: Rule[]): Promise<void> {
    if (this.unreadable.includes("rules")) {
      return;
    }
    this.rules = rules;
    await this.attempt(() => saveRules(rules));
    await this.refreshPreview();
  }

  async addFolder(picked: string): Promise<void> {
    this.refusedFolder = null;
    if (this.folders.includes(picked)) {
      return;
    }
    const state = await this.checkNewFolder(picked);
    if (state === null || this.folders.includes(picked)) {
      return;
    }
    if (state === "forbidden") {
      this.refusedFolder = picked;
      return;
    }
    this.folders = [...this.folders, picked];
    this.preview = null;
    await this.rememberSettings();
    await this.refreshFolderStates();
    await this.refreshPreview();
  }

  private async checkNewFolder(folder: string): Promise<FolderStatus["state"] | null> {
    let state: FolderStatus["state"] | null = null;
    await this.attempt(async () => {
      const [checked] = await folderStatus([folder]);
      state = checked?.state ?? null;
    });
    return state;
  }

  dismissRefusal(): void {
    this.refusedFolder = null;
  }

  async removeFolder(folder: string): Promise<void> {
    if (this.watchingUnknown) {
      return;
    }
    this.refusedFolder = null;
    this.folders = this.folders.filter((kept) => kept !== folder);
    if (this.isWatched(folder)) {
      await this.setWatched(folder, false);
    }
    this.preview = null;
    await this.rememberSettings();
    await this.refreshPreview();
  }

  async setCollision(policy: Collision): Promise<void> {
    this.onCollision = policy;
    await this.rememberSettings();
  }

  stateOf(folder: string): string {
    return this.folderStates.find((entry) => entry.folder === folder)?.state ?? "ok";
  }

  async refreshFolderStates(): Promise<void> {
    const folders = this.folders;
    await this.attempt(async () => {
      this.folderStates = await folderStatus(folders);
      if (this.watchingUnknown) {
        this.watched = await watchedFolders();
        this.watchingUnknown = false;
      }
    });
  }

  private async rememberSettings(): Promise<void> {
    if (this.unreadable.includes("settings")) {
      return;
    }
    const snapshot = {
      folders: this.folders,
      watched: this.watchingUnknown ? this.storedWatched : this.watched,
      onCollision: this.onCollision,
      language: this.language,
    };
    await this.attempt(() => saveSettings(snapshot));
  }

  async refreshPreview(): Promise<void> {
    if (this.folders.length === 0) {
      return;
    }
    const folders = this.folders;
    await this.attempt(async () => {
      this.preview = await simulate(this.enabledRules, folders);
      this.previewChanged = false;
    });
  }

  async run(): Promise<void> {
    const shown = this.preview;
    if (shown === null || this.folders.length === 0) {
      return;
    }
    const rules = this.enabledRules;
    const folders = this.folders;
    this.lastRun = null;
    this.previewChanged = false;
    await this.attempt(async () => {
      try {
        this.previewChanged = !(await this.tidyAsShown(rules, folders, shown));
      } finally {
        this.history = await activity();
      }
      this.preview = await simulate(this.enabledRules, folders);
    });
  }

  private async tidyAsShown(rules: Rule[], folders: string[], shown: PlannedChange[]): Promise<boolean> {
    try {
      this.lastRun = await organize(rules, folders, shown);
      return true;
    } catch (problem) {
      if (isPlanChanged(problem)) {
        return false;
      }
      throw problem;
    }
  }

  async expand(batch: string): Promise<void> {
    if (this.expanded === batch) {
      this.expanded = null;
      this.details = [];
      return;
    }
    this.expanded = batch;
    await this.attempt(async () => {
      this.details = await operationsIn(batch);
    });
  }

  async decideConflicts(batch: string, keepBoth: boolean): Promise<void> {
    await this.attempt(async () => {
      await resolveConflicts(batch, keepBoth);
      this.history = await activity();
      if (this.expanded === batch) {
        this.details = await operationsIn(batch);
      }
      await this.refreshPreview();
    });
  }

  async revertOne(id: number): Promise<void> {
    await this.attempt(async () => {
      this.noteUndo(NOTHING_TO_REPORT);
      this.noteUndo(await undoOperation(id));
      this.history = await activity();
      if (this.expanded !== null) {
        this.details = await operationsIn(this.expanded);
      }
      if (this.folders.length > 0) {
        this.preview = await simulate(this.enabledRules, this.folders);
      }
    });
  }

  async revert(batch: string): Promise<void> {
    await this.attempt(async () => {
      this.noteUndo(NOTHING_TO_REPORT);
      this.noteUndo(await undo(batch));
      this.history = await activity();
      if (this.expanded !== null) {
        this.details = await operationsIn(this.expanded);
      }
      if (this.folders.length > 0) {
        this.preview = await simulate(this.enabledRules, this.folders);
      }
    });
  }

  private noteUndo(report: UndoNotices): void {
    this.manualRestore = report.needsManualRestore;
    this.notInTrash = report.notInTrash;
    this.notRecycled = report.notRecycled;
    this.couldNotPutBack = Math.max(report.failed - report.notRecycled, 0);
    this.alreadyGone = report.alreadyGone;
  }

  private inFlight = 0;
  private failure: { error: unknown } | null = null;

  private async attempt(work: () => Promise<void>): Promise<void> {
    this.inFlight += 1;
    this.status = { kind: "working" };
    try {
      await work();
    } catch (error) {
      this.preview = null;
      this.failure = { error };
    } finally {
      this.inFlight -= 1;
      if (this.inFlight === 0) {
        this.status =
          this.failure === null ? { kind: "idle" } : { kind: "problem", error: this.failure.error };
        this.failure = null;
      }
    }
  }
}

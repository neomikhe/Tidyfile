import { isIpcError, type ErrorCode } from "../ipc";
import { t, type MessageKey } from "./index.svelte";

type RuleErrorCode = "invalidRule" | "systemDestination";

const RULE_MESSAGES: Record<RuleErrorCode, { named: MessageKey; unnamed: MessageKey }> = {
  invalidRule: { named: "error.invalidRule", unnamed: "error.invalidRuleUnnamed" },
  systemDestination: { named: "error.systemDestination", unnamed: "error.systemDestinationUnnamed" },
};

const MESSAGES: Record<Exclude<ErrorCode, RuleErrorCode>, MessageKey> = {
  forbiddenFolder: "error.forbiddenFolder",
  notAFolder: "error.notAFolder",
  folderNotFound: "error.folderNotFound",
  historyUnavailable: "error.historyUnavailable",
  executionFailed: "error.executionFailed",
  rulesUnreachable: "error.rulesUnreachable",
  rulesMalformed: "error.rulesMalformed",
  watchFailed: "error.watchFailed",
  planChanged: "error.planChanged",
  invalidPattern: "error.invalidPattern",
  unavailable: "error.unavailable",
};

function isKnown(code: string): code is keyof typeof MESSAGES {
  return Object.hasOwn(MESSAGES, code);
}

function isAboutARule(code: string): code is RuleErrorCode {
  return Object.hasOwn(RULE_MESSAGES, code);
}

export function describeError(error: unknown): string {
  if (!isIpcError(error)) {
    return t("error.generic");
  }
  if (isAboutARule(error.code)) {
    const { named, unnamed } = RULE_MESSAGES[error.code];
    return error.detail ? t(named, { rule: error.detail }) : t(unnamed);
  }
  return isKnown(error.code) ? t(MESSAGES[error.code]) : t("error.generic");
}

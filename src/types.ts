// Public type surface for @screenplan/contracts.
//
// Most types are generated from the JSON schemas in @screenplan/contracts-schemas
// (see scripts/codegen.mjs). This file is the curated barrel: it re-exports the
// generated types and adds the small runtime constants that the schemas can't
// express (e.g. `SCRIPT_ACTION_NAMES` for iteration at runtime).

export * from "./_generated/common";
export * from "./_generated/event-status";
export * from "./_generated/script-action-artifacts";
export * from "./_generated/script-action-data";
export * from "./_generated/script-action";
export * from "./_generated/script-action-log";
export * from "./_generated/script-status";
// `script.ts` also re-emits `ScriptAction` because the Script schema $refs it;
// re-export only the script-specific names to avoid a duplicate identifier.
export type { Script, ScriptActionRow, ScriptProps, AgentToolManifest, AgentToolValueSchema } from "./_generated/script";
export type { HostNotes, HostNotesDocId, HostNotesAuthor, HostNotesChange, HostNotesPointer } from "./_generated/host-notes";

// ---- name aliases so the public surface stays stable ----
// Generator names follow $defs keys; aliases give consumers domain-meaningful
// names (and shield them from generator-rename churn).
export type { ChildStub as ScriptActionLogChildStub } from "./_generated/script-action-log";
export type { SequenceItem as EventSequenceItem } from "./_generated/event-status";
export type { FileSlot as ArtifactFileSlot } from "./_generated/script-action-artifacts";
// `ScriptMeta` is the inline shape of `Script['meta']` — re-derive it here
// since the schema doesn't promote it to a $def.
export type ScriptMeta = import("./_generated/script").Script["scriptMeta"];

// ---- runtime constants (not derivable from schema) ----

export const SCRIPT_ACTION_NAMES = [
  "jointAction",
  "clickAction",
  "mouseScrollAction",
  "declareScene",
  "conditionalStatement",
  "shellScript",
  "logAction",
  "sleepStatement",
  "variableAssignment",
  "timeAction",
  "randomVariable",
  "scriptReference",
  "dragLocationSource",
  "dragLocationTarget",
  "detectObject",
  "keyboardAction",
  "searchPatternStartAction",
  "searchPatternContinueAction",
  "searchPatternEndAction",
  "randomizerAction",
  "jsonFileAction",
  "exceptionAction",
  "navigateAction",
  "ImageToTextAction",
  "imageToTextAction",
  "scale",
  "sendMessageAction",
  "codeBlock",
  "forLoopAction",
  "configurationAction",
  "ADBConfigurationAction",
  "colorCompareAction",
  "returnStatement",
  "imageTransformationAction",
  "countToThresholdAction",
  "dataPersistenceAction",
  "fileIOAction",
  "maskMergeAction",
  "mouseMoveAction",
  "mouseInteractionAction",
  "userPromptAction",
  "calendarAction",
  "userSecretManagementAction",
  "interactDeviceAction",
  /** Up to interface version 23; migrateV23ToV24 renames it interactDeviceAction. */
  "interactApplicationAction",
] as const;

export type ScriptActionName = (typeof SCRIPT_ACTION_NAMES)[number];

/** @deprecated fileIOAction is now dataPersistenceAction; use DataPersistenceActionData. */
export type FileIOActionData = import("./_generated/script-action-data").DataPersistenceActionData;

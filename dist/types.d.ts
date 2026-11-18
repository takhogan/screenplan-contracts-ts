export * from "./_generated/common";
export * from "./_generated/event-status";
export * from "./_generated/script-action-artifacts";
export * from "./_generated/script-action-data";
export * from "./_generated/script-action";
export * from "./_generated/script-action-log";
export * from "./_generated/script-status";
export type { Script, ScriptActionRow, ScriptProps, AgentToolManifest, AgentToolValueSchema } from "./_generated/script";
export type { HostNotes, HostNotesDocId, HostNotesAuthor, HostNotesChange, HostNotesPointer } from "./_generated/host-notes";
export type { ChildStub as ScriptActionLogChildStub } from "./_generated/script-action-log";
export type { SequenceItem as EventSequenceItem } from "./_generated/event-status";
export type { FileSlot as ArtifactFileSlot } from "./_generated/script-action-artifacts";
export type ScriptMeta = import("./_generated/script").Script["scriptMeta"];
export declare const SCRIPT_ACTION_NAMES: readonly ["jointAction", "clickAction", "mouseScrollAction", "declareScene", "conditionalStatement", "shellScript", "logAction", "sleepStatement", "variableAssignment", "timeAction", "randomVariable", "scriptReference", "dragLocationSource", "dragLocationTarget", "detectObject", "keyboardAction", "searchPatternStartAction", "searchPatternContinueAction", "searchPatternEndAction", "randomizerAction", "jsonFileAction", "exceptionAction", "navigateAction", "ImageToTextAction", "imageToTextAction", "scale", "sendMessageAction", "codeBlock", "forLoopAction", "configurationAction", "ADBConfigurationAction", "colorCompareAction", "returnStatement", "imageTransformationAction", "countToThresholdAction", "dataPersistenceAction", "fileIOAction", "maskMergeAction", "mouseMoveAction", "mouseInteractionAction", "userPromptAction", "calendarAction", "userSecretManagementAction", "interactDeviceAction", "interactApplicationAction"];
export type ScriptActionName = (typeof SCRIPT_ACTION_NAMES)[number];
/** @deprecated fileIOAction is now dataPersistenceAction; use DataPersistenceActionData. */
export type FileIOActionData = import("./_generated/script-action-data").DataPersistenceActionData;

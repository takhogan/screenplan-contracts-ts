/**
 * passed: the script's root ended SUCCESS. failed: it ended FAILURE (error.code SCRIPT_FAILED). error: the run could not run or was stopped by an error (error.code says which). The rest name the stop.
 */
export type RunResultStatus = "passed" | "failed" | "timed_out" | "cancelled" | "needs_approval" | "needs_user" | "error";
/**
 * PLUGIN_UNAVAILABLE: the script holds a pluginAction whose plugin is not installed on the host, or is installed but not on its allowlist; the script failed to load and no action ran. The message names the plugin and the script. VERSION_TOO_NEW: a script the run loads is in a newer script format than this engine runs; no action ran. The message names both formats.
 */
export type RunErrorCode = "SCRIPT_FAILED" | "TIMEOUT" | "CANCELLED" | "NEEDS_APPROVAL" | "NEEDS_USER" | "DEVICE_UNAVAILABLE" | "SCRIPT_NOT_FOUND" | "INPUT_INVALID" | "PLUGIN_UNAVAILABLE" | "VERSION_TOO_NEW" | "ENGINE_ERROR";
/**
 * run-result.json: the machine-readable result of one script run, written by the engine beside outputs.json in every run folder however the run ends, and printed by `screenplan run --json`. The one run contract the CLI, the host's run routes, MCP and the adapters return.
 */
/**
 * run-result.json: the machine-readable result of one script run, written by the engine beside outputs.json in every run folder however the run ends, and printed by `screenplan run --json`. The one run contract the CLI, the host's run routes, MCP and the adapters return.
 */
export interface RunResult {
    /**
     * The document's version.
     */
    version: 1;
    status: RunResultStatus;
    /**
     * The code `screenplan run` exits with for this result: 0 passed, 1 failed or engine error, 2 invalid invocation, 3 needs approval, 4 needs the user, 5 timed out, 6 device unavailable, 7 cancelled. The controller's entry point (script-engine) keeps its own exit codes.
     */
    exitCode: number;
    script: {
        /**
         * The script's name (its folder's name).
         */
        name: string | null;
        /**
         * The script's id (its folder's id.txt), or null.
         */
        id?: string | null;
        /**
         * The script version's commit: the git commit of a folder run from a path, or the host's version commit; null when unknown.
         */
        commit?: string | null;
        /**
         * The folder run from a path, or null for a library script.
         */
        path?: string | null;
        [k: string]: unknown;
    };
    /**
     * The run's id (script-engine --script-id).
     */
    runId?: string | null;
    /**
     * The run's device bindings, slot → device as bound (adb:SERIAL, pikvm:NAME, host, file:PATH, sim:PACK). The key "*" is a device bound to every slot (a bare file: or sim:).
     */
    devices: {
        [k: string]: string;
    };
    startedAt: string | null;
    endedAt: string | null;
    /**
     * The script's outputs, as outputs.json's "outputs": a value json.dumps takes as it is ("json"), else its repr ("repr"). Secrets are always repr'd, redacted.
     */
    outputs: {
        [k: string]: RunOutput;
    };
    error: null | RunError;
    /**
     * needs_approval.json's content when the run stopped for a secret's approval: {status, secret, script, action}.
     */
    needsApproval: {} | null;
    /**
     * needs_user.json's content when the run stopped at a prompt with nobody to ask: {status, script, action, message, promptType}.
     */
    needsUser?: {} | null;
    /**
     * Who started the run: cli, controller, or what the starter names (schedule, an agent, an API key's name, a trigger).
     */
    startedBy: string | null;
    /**
     * The run folder's absolute path on the machine that ran it.
     */
    runFolder?: string | null;
    engine?: {
        name?: string;
        version?: string;
        [k: string]: unknown;
    };
    [k: string]: unknown;
}
export interface RunOutput {
    type: "json" | "repr";
    value: unknown;
}
export interface RunError {
    code: RunErrorCode;
    message: string;
    /**
     * The failing action, "{actionName}-{actionGroup}", when known.
     */
    action?: string | null;
    [k: string]: unknown;
}

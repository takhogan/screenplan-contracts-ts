/**
 * What the scheduler grammar checker answers for an event's text, the same from every entry point: the controller's MCP tool check_event, the studio editor, the backend's refusal of an event with errors (HTTP 400, {error: 'invalid-event', result}), ScriptEngine's calendarAction and the two CLIs. Produced by screenplan_contracts.event_grammar (Python) and @screenplan/script-actions scheduler-grammar-v2 (TypeScript), which agree on the conformance corpus in fixtures/event-grammar/. Each code, with its severity and message template, is listed in event-grammar-builtins.json. Lines are 1-based; columns are 1-based and counted in Unicode code points; the end is exclusive.
 */
/**
 * What the scheduler grammar checker answers for an event's text, the same from every entry point: the controller's MCP tool check_event, the studio editor, the backend's refusal of an event with errors (HTTP 400, {error: 'invalid-event', result}), ScriptEngine's calendarAction and the two CLIs. Produced by screenplan_contracts.event_grammar (Python) and @screenplan/script-actions scheduler-grammar-v2 (TypeScript), which agree on the conformance corpus in fixtures/event-grammar/. Each code, with its severity and message template, is listed in event-grammar-builtins.json. Lines are 1-based; columns are 1-based and counted in Unicode code points; the end is exclusive.
 */
export interface EventCheckResult {
    /**
     * True when there are no errors; warnings don't block.
     */
    ok: boolean;
    /**
     * Always 2: every event is grammar 2, with or without the optional `# ScreenPlan event (grammar 2)` header. 1 is no longer answered (it was text without the header, read as grammar 1, which no longer runs).
     */
    grammar: 1 | 2;
    errors: Diagnostic[];
    warnings: Diagnostic[];
    /**
     * Checks the context level couldn't run (a host that didn't answer, a source that couldn't be read): skipped, never guessed.
     */
    unchecked: {
        code: string;
        message: string;
        [k: string]: unknown;
    }[];
    /**
     * What the event will run, in order: empty when the grammar level found errors.
     */
    outline: Step[];
}
export interface Diagnostic {
    /**
     * Stable kebab-case code, the same in TypeScript and Python (event-grammar-builtins.json diagnostics).
     */
    code: string;
    line: number;
    column: number;
    endLine: number;
    endColumn: number;
    message: string;
    /**
     * When there is exactly one obvious correction: the text that replaces the diagnostic's range.
     */
    fix?: {
        replace: string;
        label: string;
    };
}
export interface Step {
    type: "script" | "command" | "variable" | "sequence";
    /**
     * The line of the statement (for an else branch or a finally block, of its first statement).
     */
    line: number;
    /**
     * For a sequence: what made it.
     */
    kind?: "with" | "def" | "for" | "iteration" | "branch" | "finally";
    /**
     * A command's built-in, a variable's name, or a sequence's header as written (onDestroy for the finally block).
     */
    name?: string;
    /**
     * A script step's Workspace.Script.
     */
    call?: string;
    workspace?: string;
    script?: string;
    /**
     * The keyword arguments a script call passes: all it receives.
     */
    inputs?: string[];
    /**
     * A command's or a def call's arguments, as written.
     */
    args?: string;
    /**
     * A variable's value, as written.
     */
    value?: string;
    /**
     * An if command's condition, as written.
     */
    condition?: string;
    branches?: Step[];
    /**
     * A with sequence's contexts, in order.
     */
    context?: {
        name: string;
        args: string;
    }[];
    /**
     * A with sequence whose contexts include parallel().
     */
    parallel?: boolean;
    steps?: Step[];
}

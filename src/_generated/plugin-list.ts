// AUTO-GENERATED from plugin-list.schema.json — do not edit by hand. Run `npm run codegen`.

/**
 * The plugin actions a host's engine has: `screenplan plugins list --json`, the engine's agent tool list-plugins, and the controller's GET /api/plugins. Source of truth: ScriptEngine/plugins.py (describe_plugins). A plugin not on the allowlist is listed from its package metadata only: the engine never imports it, so its title, targets and schema are null until it is allowed.
 */
/**
 * The plugin actions a host's engine has: `screenplan plugins list --json`, the engine's agent tool list-plugins, and the controller's GET /api/plugins. Source of truth: ScriptEngine/plugins.py (describe_plugins). A plugin not on the allowlist is listed from its package metadata only: the engine never imports it, so its title, targets and schema are null until it is allowed.
 */
export interface PluginList {
  version: 1;
  /**
   * The allowlist the listing was made with: "*" (every installed plugin), or the names allowed (empty: none).
   */
  allowlist: "*" | string[];
  /**
   * The extra folders the engine looked for plugins in (SCREENPLAN_PLUGIN_PATH, {data root}/plugins), those that exist.
   */
  pluginPath?: string[];
  plugins: PluginEntry[];
  [k: string]: unknown;
}
export interface PluginEntry {
  /**
   * pluginAction's actionData.plugin.
   */
  name: string;
  /**
   * The Python distribution that provides it.
   */
  distribution?: string | null;
  version?: string | null;
  /**
   * The distribution's License-Expression (or License).
   */
  license?: string | null;
  /**
   * module:attribute
   */
  entryPoint?: string | null;
  allowed: boolean;
  title?: string | null;
  description?: string | null;
  /**
   * none: the action runs on targetSystem none; device: on a device slot.
   */
  targets?: ("none" | "device")[] | null;
  /**
   * JSON Schema (draft 2020-12) of the action's params, with ScreenPlan's x-screenplan-input, x-screenplan-secret and x-screenplan-widget keywords.
   */
  schema?: {} | null;
  /**
   * Why an allowed plugin could not be loaded, or the other packages claiming its name.
   */
  error?: string | null;
  [k: string]: unknown;
}

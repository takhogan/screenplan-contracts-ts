// AUTO-GENERATED from script-status.schema.json — do not edit by hand. Run `npm run codegen`.

/**
 * Entry shape used in running_scripts.json and completed_scripts.json (Script-Engine-Controller queues, read by script-studio host-data service).
 */
/**
 * Entry shape used in running_scripts.json and completed_scripts.json (Script-Engine-Controller queues, read by script-studio host-data service).
 */
export interface ScriptStatus {
  /**
   * UUID assigned when the script enters the queue.
   */
  script_id: string;
  /**
   * Script name, or null for legacy/system entries that lacked a name.
   */
  script_name: string | null;
  /**
   * Status used in Script-Engine-Controller queue files (running_scripts/completed_scripts).
   */
  status: string;
  /**
   * Format: `<H>h<M>m`, e.g. "0h30m".
   */
  script_duration: string;
  /**
   * UTC "YYYY-MM-DD HH:MM:SS" — null until the script starts.
   */
  start_time_str?: string | null;
  end_time_str?: string | null;
  log_level?: string;
  notification_level?: string;
  /**
   * Either a structured object or a legacy device-id string (e.g. 'avd:Small_Phone_API_34'), or null.
   */
  device_details?:
    | {
        [k: string]: unknown;
      }
    | string
    | null;
  /**
   * Device slots: the run's bindings, slot to device id ({ "phone0": "avd:Pixel_7" }). The controller passes each as --device slot=id. device_details, when set alongside, is a bare value for an older controller (its type's default slot).
   */
  device_bindings?: {
    [k: string]: string;
  } | null;
  system_script?: boolean;
  /**
   * Script constants/arguments. TODO: tighten once arg shape is finalized.
   */
  args?: unknown[];
  parallel?: boolean;
  /**
   * Set by ScriptScheduler restartDeviceOnCrash(): the controller runs the engine with --restart-device-on-crash, restarting the device when reconnecting to it fails.
   */
  restart_device_on_crash?: boolean;
  script_log_folder?: string | null;
  /**
   * UI-only field added by script-studio. Should not be relied on server-side.
   */
  showDetails?: boolean;
  [k: string]: unknown;
}

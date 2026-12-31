export type ProgrammingLanguage = "python";
export type BoundType = "fullScreen" | "fullWindow" | "customBounds";
export type TargetContext = "screen" | "searchArea" | "detectResult";
/**
 * @minItems 2
 * @maxItems 2
 */
export type Point2D = [number, number];
/**
 * @minItems 2
 * @maxItems 2
 */
export type Rect2D = [Point2D, Point2D];
/**
 * @minItems 3
 * @maxItems 3
 */
export type RGB = [number, number, number];
/**
 * On-disk persisted image reference. At interfaceVersion >= 21 this is null on the action's actionData; the file lives under `assets/` and is registered in the action's `actionAssets[]`. At older versions it is a relative path string pointing into `actions/N-row/M-{actionName}/assets/...`. Authoring-time Blob/ImageData is unloaded to either form before serialisation.
 */
export type ImageRef = string | null;
export type CanvasShape = {
    shape: "circle";
    shapeX: number;
    shapeY: number;
    radius: number;
    fillType: "fill";
    [k: string]: unknown;
} | {
    shape: "rectangle";
    shapeX: number;
    shapeY: number;
    width: number;
    height: number;
    fillType: "fill";
    [k: string]: unknown;
};
export type CanvasShapeRows = CanvasShape[][];
export type ClickActionData = DetectTypeData & RandomVariableTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    pointList?: Point2D[];
    icon?: ImageRef;
    inputExpression?: string | null;
    clickCount?: number | string;
    mouseButton?: "left" | "right";
    postActionDelay?: string | number;
    [k: string]: unknown;
};
export type MouseScrollActionData = DetectTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    pointList?: Point2D[];
    icon?: ImageRef;
    inputExpression?: string | null;
    scrollDistance?: number | string;
    [k: string]: unknown;
};
export type DeclareSceneData = DetectTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    location?: Point2D;
    searchArea?: Rect2D;
    boundType?: BoundType;
    icon?: ImageRef;
    /**
     * @minItems 2
     * @maxItems 2
     */
    maskLocation?: [Point2D, Point2D] | null;
    [k: string]: unknown;
};
export type RandomVariableData = RandomVariableTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    [k: string]: unknown;
};
export type DragLocationData = DetectTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    pointList?: Point2D[];
    icon?: ImageRef;
    inputExpression?: string | null;
    dragType?: "slow" | "fast" | null;
    postActionDelay?: string | number;
    [k: string]: unknown;
};
export type DetectObjectData = DetectTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    searchArea?: Rect2D;
    maxMatches?: number | string;
    heightScale?: string | number;
    widthScale?: string | number;
    [k: string]: unknown;
};
export type KeyboardActionData = RandomVariableTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    keyboardExpression?: string;
    keyboardActionType?: "keyPress" | "keyDown" | "keyUp" | "hotkey";
    postActionDelay?: string | number;
    [k: string]: unknown;
};
export type MouseInteractionActionData = RandomVariableTypeData & {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    sourceDetectTypeData?: DetectTypeData;
    sourcePointList?: Point2D[] | string;
    clickCount?: number | string;
    mouseButton?: "left" | "right";
    postActionDelay?: string | number;
    scrollDistance?: number | string;
    mouseActionType?: "click" | "mouseDown" | "mouseUp" | "scroll";
    betweenClickDelay?: boolean;
    randomVariableTypeData?: RandomVariableTypeData;
    [k: string]: unknown;
};
/**
 * Per-subtype `actionData` payload schemas for every ScriptAction subtype. Mirrors the TypeScript ActionData union in script-studio's editor/interfaces/script-action-types.ts. On-disk representations differ from authoring-time types: (1) at interfaceVersion >= 21 (flat-assets format), Blob/SafeUrl/ImageData fields and JSON-asset fields (e.g. sourcePointList) are persisted as null on the action — the file lives under `assets/` and is registered in the per-action `actionAssets` array; (2) at older interfaceVersion, those fields hold relative file-path strings pointing into the legacy `actions/N-row/M-action/assets/...` tree; (3) historic scripts may carry legacy fields no longer authored, so each subtype keeps additionalProperties:true and a small `required` list.
 */
/**
 * Per-subtype `actionData` payload schemas for every ScriptAction subtype. Mirrors the TypeScript ActionData union in script-studio's editor/interfaces/script-action-types.ts. On-disk representations differ from authoring-time types: (1) at interfaceVersion >= 21 (flat-assets format), Blob/SafeUrl/ImageData fields and JSON-asset fields (e.g. sourcePointList) are persisted as null on the action — the file lives under `assets/` and is registered in the per-action `actionAssets` array; (2) at older interfaceVersion, those fields hold relative file-path strings pointing into the legacy `actions/N-row/M-action/assets/...` tree; (3) historic scripts may carry legacy fields no longer authored, so each subtype keeps additionalProperties:true and a small `required` list.
 */
export interface ScriptActionData {
    [k: string]: unknown;
}
/**
 * Distribution sampling parameters. Newer fields (normalDist* /uniformDist*) coexist with legacy fields (min/max/mean/stddev/distType) on disk.
 */
export interface RandomVariableTypeData {
    distributionType?: "uniform" | "normal";
    normalDistMin?: number | string;
    normalDistMax?: number | string;
    normalDistMean?: number | string;
    normalDistStdDev?: number | string;
    uniformDistMin?: number | string;
    uniformDistMax?: number | string;
    outputVarName?: string;
    [k: string]: unknown;
}
export interface DetectTypeImageMaskPair {
    detectType?: string;
    pairIndex?: number;
    img?: ImageRef;
    mask?: ImageRef;
    containedAreaMask?: ImageRef;
    icon?: ImageRef;
    centerPoint?: Point2D;
    sourceScreenWidth?: number;
    sourceScreenHeight?: number;
    [k: string]: unknown;
}
/**
 * One capture: floating and/or fixed positive examples. Some legacy entries carry the bare DetectTypeImageMaskPair shape directly.
 */
export interface DetectTypePositiveExamplePair {
    type?: string;
    floatingObject?: DetectTypeImageMaskPair;
    fixedObject?: DetectTypeImageMaskPair;
    [k: string]: unknown;
}
/**
 * Detector configuration shared by detectObject, click/drag/mouse-* actions, etc. Image fields persist as relative paths or null.
 */
export interface DetectTypeData {
    icon?: ImageRef;
    detectorName?: "pixelDifference" | "logisticClassifier" | "convNet";
    includeContainedAreaInOutput?: boolean;
    excludeMatchedAreaFromOutput?: boolean;
    threshold?: number | string;
    inputExpression?: string | null;
    outputVarName?: string;
    resuseScreenshotBetweenActions?: boolean;
    useColor?: boolean;
    useOriginalImageOnly?: boolean;
    useImageRescaledToScreenOnly?: boolean;
    detectorMode?: "training" | "active" | "inactive";
    srcImg?: ImageRef;
    srcShape?: CanvasShapeRows;
    srcScaleFactor?: number;
    positiveExamples?: DetectTypePositiveExamplePair[];
    negativeExamples?: DetectTypeImageMaskPair[];
    /**
     * @minItems 2
     * @maxItems 2
     */
    sceneLocation?: [Point2D, Point2D] | null;
    /**
     * @minItems 2
     * @maxItems 2
     */
    maskLocation?: [Point2D, Point2D] | null;
    matchMode?: "firstMatch" | "bestMatch";
    detectActionType?: "floatingObject" | "fixedObject";
    skipDetection?: boolean;
    [k: string]: unknown;
}
export interface ConditionalStatementData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    condition: string;
    conditionLanguage?: ProgrammingLanguage;
    [k: string]: unknown;
}
export interface JointActionData {
    [k: string]: unknown;
}
export interface ShellScriptActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    cwd?: string;
    shellScript: string;
    awaitScript?: boolean;
    pipeOutputVarName?: string | null;
    returnCodeOutputVarName?: string | null;
    openInNewWindow?: boolean;
    [k: string]: unknown;
}
export interface LogActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    logType?: "logVariable" | "logImage";
    logValue?: string;
    logFile?: string;
    [k: string]: unknown;
}
export interface SleepStatementData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    inputExpression?: string | number;
    [k: string]: unknown;
}
export interface VariableAssignmentData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    outputVarName?: string;
    inputExpression?: string;
    expressionLanguage?: ProgrammingLanguage;
    inputParser?: "eval" | "jsonload";
    setIfNull?: boolean;
    [k: string]: unknown;
}
export interface TimeActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    timeActionType?: "getCurrentDateTime";
    timezone?: "local" | "utc";
    outputVarName?: string;
    [k: string]: unknown;
}
export interface ScriptReferenceData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    /**
     * The called script: a ScreenPlan name (see script.schema.json scriptName).
     */
    scriptName: string;
    scriptAttributes?: ("searchAreaErrorHandler" | "searchAreaObjectHandler" | "searchAreaExcluded")[];
    branchingBehavior?: "firstMatch" | "attemptAllBranches";
    runMode?: "run" | "runOne" | "runToFailure";
    actionOrder?: "sequential" | "random";
    scriptMaxActionAttempts?: string | number;
    onOutOfActionAttempts?: string;
    libraryScript?: boolean;
    /**
     * Interface version 23+: which parent slot each of the child script's slots runs on, { childSlot: parentSlot }, e.g. { "device0": "tablet0" }. A child slot it leaves out maps to the parent slot of the same name. A parent slot may be 'host'; a child's host is never mapped. The parent slots it uses count as used by the parent (props.devices).
     */
    deviceMap?: {
        [k: string]: string | "host";
    };
    postActionDelay?: string | number;
    [k: string]: unknown;
}
/**
 * @deprecated
 * DEPRECATED: searchPattern* actions are deprecated. Schema retained for loading legacy scripts; do not author new uses.
 */
export interface SearchPatternStartActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    searchPatternID: string;
    searchPatterns?: string[];
    searchPatternProbabilities?: number[];
    inputExpression?: string | null;
    draggableArea?: ImageRef;
    gridMode?: "training" | "active" | "inactive";
    [k: string]: unknown;
}
/**
 * @deprecated
 * DEPRECATED: searchPattern* actions are deprecated. Schema retained for loading legacy scripts; do not author new uses.
 */
export interface SearchPatternContinueActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    searchPatternID: string;
    gridMode?: "training" | "active" | "inactive";
    recordSearchAreaMap?: boolean;
    [k: string]: unknown;
}
/**
 * @deprecated
 * DEPRECATED: searchPattern* actions are deprecated. Schema retained for loading legacy scripts; do not author new uses.
 */
export interface SearchPatternEndActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    searchPatternID: string;
    gridMode?: "training" | "active" | "inactive";
    generateSearchAreaMap?: boolean;
    [k: string]: unknown;
}
export interface RandomizerActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    randomizerBehavior?: "randomizer" | "randomQueue";
    preferences?: string;
    [k: string]: unknown;
}
export interface JSONFileActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    mode?: "read" | "write";
    fileName?: string;
    varName?: string;
    fileContents?: string;
    [k: string]: unknown;
}
export interface ExceptionActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    exceptionMessage?: string;
    takeScreenshot?: boolean;
    exceptionID?: string;
    exitProgram?: boolean;
    [k: string]: unknown;
}
export interface NavigateActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    inputExpression?: string;
    maxNavigateAttempts?: number | string;
    [k: string]: unknown;
}
export interface ImageToTextActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    targetContext?: TargetContext;
    inputExpression?: string;
    outputVarName?: string;
    /**
     * The OCR engine. easyOCR is the name before format 25, which migrates it to paddleOCR; an engine that meets it runs paddleOCR with modelSize small.
     */
    conversionEngine?: "tesseractOCR" | "paddleOCR" | "easyOCR";
    /**
     * paddleOCR only: the model size, small when missing. The engine picks the models for each size.
     */
    modelSize?: "small" | "medium" | "high";
    characterWhiteList?: string;
    targetType?: "character" | "word" | "sentence" | "page" | "rawLine";
    runMode?: "normal" | "debug";
    increaseContrast?: boolean;
    invertColors?: boolean;
    blur?: "false" | "medianBlur" | "gaussianBlur" | "bilateralFilter";
    binarize?: "false" | "regular" | "adaptive";
    makeBorder?: boolean;
    [k: string]: unknown;
}
export interface ScaleData {
    dataRows?: number[][];
    sourceWidth?: number;
    sourceHeight?: number;
    dataLabels?: {
        heightLabels?: number[];
        widthLabels?: number[];
        [k: string]: unknown;
    };
    xCoefficient?: number;
    useXCoefficient?: boolean;
    yCoefficient?: number;
    useYCoefficient?: boolean;
    constantTerm?: number;
    scaleTarget?: "height" | "width";
    [k: string]: unknown;
}
export interface SendMessageActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem?: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    subject?: string;
    messagingProvider?: "viber" | "email";
    inputExpression?: string;
    messageType?: "image" | "text";
    messagingChannelName?: string;
    [k: string]: unknown;
}
export interface CodeBlockActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    codeBlock?: string;
    interpreter?: "python";
    async?: boolean;
    expandedVisualization?: boolean;
    expandedWidthCols?: number;
    expandedHeightRows?: number;
    [k: string]: unknown;
}
export interface ForLoopActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    forVariables?: string;
    inVariables?: string;
    operatorType?: "startLoop" | "endLoop";
    [k: string]: unknown;
}
export interface ConfigurationActionData {
    configurationType: string;
    [k: string]: unknown;
}
export interface ADBConfigurationData {
    configurationType: "adb";
    adbPath?: string;
    emulatorType?: "bluestacks";
    deviceName?: string;
    windowName?: string;
    adbPort?: string | number;
    emulatorPath?: string;
    autoDetectAdbPort?: boolean;
    /**
     * adb up to interface version 22; from 23 a slot, whose bound device must be an adb device (checked at run start).
     */
    targetSystem?: "adb" | string;
    [k: string]: unknown;
}
export interface ColorCompareActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem?: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    icon?: ImageRef;
    inputExpression?: string;
    outputVarName?: string;
    threshold?: number | string;
    referenceColor?: RGB;
    referenceImage?: string;
    compareMode?: "mean" | "mode";
    sourceDetectTypeData?: DetectTypeData;
    [k: string]: unknown;
}
export interface ReturnStatementActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem?: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    returnStatementType?: "exitIteration" | "exitScript" | "exitProgram";
    returnStatus?: "success" | "failure";
    [k: string]: unknown;
}
export interface ImageTransformationActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    transformationType?: "blur" | "binarize" | "antialias" | "resize" | "erode" | "dilate" | "convertColor";
    inputExpression?: string;
    outputVarName?: string;
    blurType?: "false" | "medianBlur" | "gaussianBlur" | "bilateralFilter";
    blurKernelSize?: number | string;
    binarizeType?: "false" | "regular" | "adaptive";
    antialiasScaleFactor?: number | string;
    resizeScaleFactor?: number | string;
    erodeKernelSize?: number | string;
    erodeIterations?: number | string;
    dilateKernelSize?: number | string;
    dilateIterations?: number | string;
    convertColorType?: "none" | "BGRtoGrayScale" | "invert";
    [k: string]: unknown;
}
export interface CountToThresholdActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    counterVarName?: string;
    counterThreshold?: string | number;
    incrementBy?: string | number;
    initialValue?: string | number;
    thresholdType?: "counter" | "timer";
    counterThresholdSeconds?: string | number;
    resetCounterAfterBreached?: boolean;
    [k: string]: unknown;
}
/**
 * dataPersistenceAction (formerly fileIOAction, which still loads and runs with this same data). Reads or writes an image, text, JSON or SQLite file. A relative filePath resolves under the script's assets folder, scriptAssets/{workspace}/{scriptName}/ in the controller's data root, which the engine creates on first use. For sqlite, inputExpression evaluates to the SQL query to run; a write may instead give an object, {table, values} (a dict or a list of dicts, inserted as rows, the table created from their keys if missing) or {query, params}. A read stores its rows, a list of dicts, in outputVarName.
 */
export interface DataPersistenceActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    fileActionType?: "w" | "r" | "wb" | "rb" | "a";
    fileType?: "image" | "text" | "json" | "sqlite";
    inputExpression?: string;
    outputVarName?: string;
    filePath?: string;
    async?: boolean;
    [k: string]: unknown;
}
export interface MaskMergeActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    leftInputExpression?: string;
    rightInputExpression?: string;
    joinLeftAt?: "angle" | "topLeft" | "top" | "topRight" | "right" | "bottomRight" | "bottom" | "bottomLeft" | "left";
    joinLeftAngle?: string | number;
    joinRightAt?: "angle" | "topLeft" | "top" | "topRight" | "right" | "bottomRight" | "bottom" | "bottomLeft" | "left";
    joinRightAngle?: string | number;
    leftMaskPositioning?: "floating" | "fixed";
    rightMaskPositioning?: "floating" | "fixed";
    includeLeftMask?: boolean;
    includeRightMask?: boolean;
    includeSpaceBetween?: boolean;
    fillSpaceBetweenUsing?: "horizontalOverlap" | "verticalOverlap" | "linear";
    fillAccordingToBoundariesOf?: "leftMask" | "rightMask" | "both";
    outputVarName?: string;
    [k: string]: unknown;
}
export interface MouseMoveActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem?: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    dragMouse?: boolean;
    releaseMouseOnCompletion?: boolean;
    sourceDetectTypeData?: DetectTypeData;
    targetDetectTypeData?: DetectTypeData;
    sourcePointList?: Point2D[] | string;
    targetPointList?: Point2D[] | string;
    postActionDelay?: string | number;
    [k: string]: unknown;
}
export interface UserPromptActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem?: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    promptMethod?: "web";
    promptMessage?: string;
    promptType?: "text" | "yesno" | "okcancel";
    defaultValue?: string;
    timeoutSeconds?: string;
    outputVarName?: string;
    [k: string]: unknown;
}
export interface CalendarActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    calendarActionType?: "create" | "update" | "delete" | "list";
    calendarId?: string;
    eventTitle?: string;
    eventDescription?: string;
    eventStart?: string;
    eventEnd?: string;
    searchListStart?: string;
    searchListEnd?: string;
    outputVarName?: string;
    [k: string]: unknown;
}
export interface UserSecretManagementActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    inputExpression?: string;
    outputVarName?: string;
    secretName?: string;
    userSecretActionType?: "getSecret" | "updateSecret";
    [k: string]: unknown;
}
/**
 * interactDeviceAction: starts or stops an application on the targetSystem device, or the device itself. Up to interface version 23 the action was interactApplicationAction, with actionType start, stop or list; migrateV23ToV24 renames it and maps start to startApplication and stop to stopApplication.
 */
export interface InteractDeviceActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    actionType?: "startApplication" | "stopApplication" | "startDevice" | "stopDevice" | "start" | "stop" | "list";
    /**
     * For startApplication: an activity on adb, arguments on a desktop. Unused otherwise.
     */
    actionPayload?: string;
    /**
     * For startApplication and stopApplication: a package on adb, a program or process name on a desktop. Unused for startDevice and stopDevice.
     */
    applicationName?: string;
    [k: string]: unknown;
}
/**
 * pluginAction: runs a plugin action, a Python package with an entry point in the group screenplan.actions (ScriptEngine docs/plugins.md). The plugin gives a JSON Schema for its params; the editor builds the action's form from it, so a new plugin needs no editor release. A host runs only the plugins installed there and on its allowlist; a script holding a pluginAction for any other fails to load with PLUGIN_UNAVAILABLE, naming the plugin.
 */
export interface PluginActionData {
    /**
     * actionData.targetSystem. From interface version 23, the slot the action acts on (SlotName), 'host' (always this controller's own screen, never bound), 'none' (no device) or '' (= device0). Up to version 22, a SystemName driver type; readers migrate those (python and kvm to desktop0, or python to host in a script that mixes python and kvm; adb and ios to phone0).
     */
    targetSystem: string | ("host" | "none" | "") | ("python" | "adb" | "kvm" | "ios" | "none");
    /**
     * The plugin's name: its entry point's name, and the name on the allowlist.
     */
    plugin: string;
    /**
     * The plugin's own actionData, checked at run time against the installed plugin's schema. A property its schema marks x-screenplan-input expression holds a Python expression, template holds text with {expression} parts; any other holds the value itself. Never a secret's value: a property marked x-screenplan-secret names a secret, read through the secret lookup when the action runs.
     */
    params?: {
        [k: string]: unknown;
    };
    /**
     * The variable the plugin's output goes to; blank for none. An accessibility locator's output is a match in detectObject's shape, so a mouse action whose input expression names this variable clicks on it.
     */
    outputVarName?: string;
    /**
     * The plugin's params schema as the editor last read it from a host: a copy, so the form can be shown with no host. The engine always uses the installed plugin's own.
     */
    pluginSchema?: {} | null;
    /**
     * The plugin's version the editor last saw. Informational.
     */
    pluginVersion?: string | null;
    [k: string]: unknown;
}

(() => {
    const SG = window.StreamGuardContent;

    SG.config = {
        enabled: true,
        dryRun: true,
        detectToxic: true,
        detectSpam: true,
        timeoutDurations: [1, 10, 30, 60],
        defaultSeverity: 2,
        offenseWindowMs: 15 * 60 * 1000,
        spamWindowMs: 60 * 1000,
        duplicateRenderWindowMs: 2500,
        repeatedMessageLimit: 3,
        spamSeverity: 2,
        maxStoredLogs: 200,
        trustedUsers: [],
        panelCollapsed: false,
        panelPosition: null,
    };

    SG.storageKey = "aparat_auto_moderation_state_v1";
    SG.extensionStorageKey = "state";
})();

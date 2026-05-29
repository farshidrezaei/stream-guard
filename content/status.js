(() => {
    const SG = window.StreamGuardContent;

    SG.getStatus = () => ({
        enabled: SG.config.enabled,
        dryRun: SG.config.dryRun,
        detectToxic: SG.config.detectToxic,
        detectSpam: SG.config.detectSpam,
        panelCollapsed: SG.config.panelCollapsed,
        panelPosition: SG.config.panelPosition,
        timeoutDurations: SG.config.timeoutDurations,
        trustedUsers: SG.config.trustedUsers,
        storedUsers: Object.keys(SG.storedState.users || {}).length,
        storedLogs: SG.storedState.logs?.length || 0,
        recentUsers: SG.recentUserMessages.size,
        bannedUsers: SG.getBannedUsers().slice(0, 12),
        logs: (SG.storedState.logs || []).slice(0, 12),
        systemEvents: SG.systemEvents.slice(0, 12),
    });
})();

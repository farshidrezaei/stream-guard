(() => {
    const SG = window.StreamGuardContent;

    SG.persistModerationLog = log => {
        SG.storedState.logs ||= [];
        SG.storedState.logs.unshift(log);
        SG.storedState.logs = SG.storedState.logs.slice(0, SG.config.maxStoredLogs);
        SG.saveStoredState();
        SG.updatePanel?.();
    };
})();

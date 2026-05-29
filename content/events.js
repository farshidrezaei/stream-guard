(() => {
    const SG = window.StreamGuardContent;

    SG.reportSystemEvent = (type, detail = "") => {
        SG.systemEvents.unshift({
            type,
            detail,
            timestamp: new Date().toISOString(),
        });
        SG.systemEvents.splice(12);
        SG.updatePanel?.();
    };
})();

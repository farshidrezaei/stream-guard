(() => {
    const root = typeof window !== "undefined" ? window : globalThis;
    const controllerKey = Symbol.for("streamguard.controller");

    if (root[controllerKey]?.destroy) {
        root[controllerKey].destroy();
    }

    root.StreamGuardContent = {
        root,
        controllerKey,
        handledMessages: new WeakSet(),
        handledMessageSignatures: new Map(),
        userOffenses: new Map(),
        recentUserMessages: new Map(),
        systemEvents: [],
        banQueue: Promise.resolve(),
        cleanup: [],
    };
})();

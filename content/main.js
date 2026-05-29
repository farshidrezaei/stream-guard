(() => {
    const SG = window.StreamGuardContent;
    const root = SG.root;

    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (!(node instanceof HTMLElement)) return;

                SG.getMessageNodes(node).forEach(SG.handleMessageNode);
            });
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
    });

    const cleanupTimer = setInterval(SG.cleanupRecentUserMessages, 10 * 1000);
    const panelTimer = setInterval(SG.updatePanel, 2000);

    SG.cleanup.push(() => observer.disconnect());
    SG.cleanup.push(() => clearInterval(cleanupTimer));
    SG.cleanup.push(() => clearInterval(panelTimer));
    SG.cleanup.push(() => root.document?.getElementById("streamguard-panel")?.remove());
    SG.cleanup.push(() => root.document?.getElementById("streamguard-style")?.remove());

    root[SG.controllerKey] = {
        destroy() {
            SG.cleanup.splice(0).forEach(cleanup => cleanup());
            delete root[SG.controllerKey];
        },
    };

    SG.loadExtensionState();
    SG.createPanel();
})();

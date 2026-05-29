(() => {
    const SG = window.StreamGuardContent;
    const root = SG.root;

    if (!root.chrome?.runtime?.onMessage) return;

    const onMessage = (message, sender, sendResponse) => {
        if (message?.scope !== "streamguard") return false;

        try {
            if (message.type === "get-status") {
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "set-config") {
                Object.entries(message.patch || {}).forEach(([key, value]) => {
                    if (Object.prototype.hasOwnProperty.call(SG.config, key)) {
                        SG.config[key] = value;
                    }
                });
                SG.saveConfig();
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "add-trusted") {
                const username = String(message.username || "").trim();
                if (username && !SG.config.trustedUsers.includes(username)) {
                    SG.config.trustedUsers.push(username);
                    SG.saveConfig();
                }
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "remove-trusted") {
                const username = String(message.username || "").trim();
                SG.config.trustedUsers = SG.config.trustedUsers.filter(user =>
                    SG.normalize(user) !== SG.normalize(username)
                );
                SG.saveConfig();
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "clear-logs") {
                SG.storedState.logs = [];
                SG.saveStoredState();
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "reset-session") {
                SG.recentUserMessages.clear();
                SG.userOffenses.clear();
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            if (message.type === "reset-storage") {
                SG.storedState.settings = {};
                SG.storedState.users = {};
                SG.storedState.logs = [];
                SG.saveStoredState();
                SG.updatePanel?.();
                sendResponse({
                    ok: true,
                    status: SG.getStatus(),
                });
                return false;
            }

            sendResponse({
                ok: false,
                error: "Unknown message type",
            });
            return false;
        } catch (error) {
            sendResponse({
                ok: false,
                error: error?.message || String(error),
            });
            return false;
        }
    };

    root.chrome.runtime.onMessage.addListener(onMessage);
    SG.cleanup.push(() => root.chrome.runtime.onMessage.removeListener(onMessage));
})();

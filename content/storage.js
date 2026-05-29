(() => {
    const SG = window.StreamGuardContent;

    SG.canUseLocalStorage = () => {
        try {
            return typeof localStorage !== "undefined";
        } catch (e) {
            return false;
        }
    };

    SG.canUseChromeStorage = () => Boolean(SG.root.chrome?.storage?.local);

    SG.chromeStorageGet = key => new Promise((resolve, reject) => {
        try {
            const request = SG.root.chrome.storage.local.get(key, result => {
                const error = SG.root.chrome.runtime?.lastError;
                if (error) reject(error);
                else resolve(result);
            });

            if (request?.then) request.then(resolve, reject);
        } catch (error) {
            reject(error);
        }
    });

    SG.chromeStorageSet = data => new Promise((resolve, reject) => {
        try {
            const request = SG.root.chrome.storage.local.set(data, () => {
                const error = SG.root.chrome.runtime?.lastError;
                if (error) reject(error);
                else resolve();
            });

            if (request?.then) request.then(resolve, reject);
        } catch (error) {
            reject(error);
        }
    });

    SG.loadStoredState = () => {
        const emptyState = {
            settings: {},
            users: {},
            logs: [],
        };

        if (!SG.canUseLocalStorage()) return emptyState;

        try {
            return JSON.parse(localStorage.getItem(SG.storageKey)) || emptyState;
        } catch (e) {
            SG.reportSystemEvent("storage_error", "خواندن تنظیمات ذخیره‌شده ناموفق بود.");
            return emptyState;
        }
    };

    SG.saveStoredState = () => {
        if (SG.canUseChromeStorage()) {
            SG.chromeStorageSet({
                [SG.extensionStorageKey]: SG.storedState,
            }).catch(() => {
                SG.reportSystemEvent("storage_error", "ذخیره در storage اکستنشن ناموفق بود.");
            });
        }

        if (!SG.canUseLocalStorage()) return;

        try {
            localStorage.setItem(SG.storageKey, JSON.stringify(SG.storedState));
        } catch (e) {
            SG.reportSystemEvent("storage_error", "ذخیره تنظیمات ناموفق بود.");
        }
    };

    SG.loadExtensionState = async () => {
        if (!SG.canUseChromeStorage()) return;

        try {
            const result = await SG.chromeStorageGet(SG.extensionStorageKey);
            const extensionState = result?.[SG.extensionStorageKey];

            if (!extensionState || typeof extensionState !== "object") return;

            Object.assign(SG.storedState, {
                settings: extensionState.settings || {},
                users: extensionState.users || {},
                logs: extensionState.logs || [],
            });
            Object.assign(SG.config, SG.storedState.settings || {});
            SG.saveStoredState();
            SG.updatePanel?.();
        } catch (e) {
            SG.reportSystemEvent("storage_error", "خواندن storage اکستنشن ناموفق بود.");
        }
    };

    SG.saveConfig = () => {
        SG.storedState.settings = {
            enabled: SG.config.enabled,
            dryRun: SG.config.dryRun,
            detectToxic: SG.config.detectToxic,
            detectSpam: SG.config.detectSpam,
            timeoutDurations: SG.config.timeoutDurations,
            trustedUsers: SG.config.trustedUsers,
            panelCollapsed: SG.config.panelCollapsed,
            panelPosition: SG.config.panelPosition,
        };

        SG.saveStoredState();
    };

    SG.storedState = SG.loadStoredState();
    Object.assign(SG.config, SG.storedState.settings || {});
})();

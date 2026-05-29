(() => {
    const SG = window.StreamGuardContent;
    const root = SG.root;

    const handlePanelAction = button => {
        const action = button.dataset.action;

        if (action === "toggle-panel") SG.config.panelCollapsed = !SG.config.panelCollapsed;
        if (action === "toggle-enabled") SG.config.enabled = !SG.config.enabled;
        if (action === "toggle-toxic") SG.config.detectToxic = !SG.config.detectToxic;
        if (action === "toggle-spam") SG.config.detectSpam = !SG.config.detectSpam;
        if (action === "toggle-mode") {
            if (SG.config.dryRun && !root.confirm?.("بن واقعی فعال شود؟")) return;
            SG.config.dryRun = !SG.config.dryRun;
        }
        if (action === "add-trusted") {
            const username = root.prompt?.("نام کاربری مطمئن را وارد کن:");
            if (username?.trim() && !SG.config.trustedUsers.includes(username.trim())) {
                SG.config.trustedUsers.push(username.trim());
            }
        }
        if (action === "remove-trusted") {
            const username = button.dataset.user;
            SG.config.trustedUsers = SG.config.trustedUsers.filter(user =>
                SG.normalize(user) !== SG.normalize(username)
            );
        }
        if (action === "clear-logs") {
            SG.storedState.logs = [];
        }
        if (action === "reset-session") {
            SG.recentUserMessages.clear();
            SG.userOffenses.clear();
        }
        if (action === "reset-storage") {
            if (root.confirm?.("همه لاگ‌ها و سابقه بن‌ها پاک شود؟")) {
                SG.storedState.users = {};
                SG.storedState.logs = [];
            }
        }

        SG.saveConfig();
        SG.saveStoredState();
        SG.renderPanel();
    };

    const attachPanelDrag = panel => {
        let dragState = null;

        panel.addEventListener("pointerdown", event => {
            const handle = event.target.closest("[data-drag-handle]");
            const button = event.target.closest("button");

            if (!handle || button) return;

            const rect = panel.getBoundingClientRect();
            dragState = {
                startX: event.clientX,
                startY: event.clientY,
                left: rect.left,
                top: rect.top,
            };

            panel.setPointerCapture?.(event.pointerId);
            event.preventDefault();
        });

        panel.addEventListener("pointermove", event => {
            if (!dragState) return;

            const nextLeft = dragState.left + event.clientX - dragState.startX;
            const nextTop = dragState.top + event.clientY - dragState.startY;
            const maxLeft = root.innerWidth - panel.offsetWidth - 8;
            const maxTop = root.innerHeight - panel.offsetHeight - 8;

            panel.style.left = `${Math.max(8, Math.min(nextLeft, maxLeft))}px`;
            panel.style.top = `${Math.max(8, Math.min(nextTop, maxTop))}px`;
            panel.style.right = "auto";
            panel.style.bottom = "auto";
        });

        panel.addEventListener("pointerup", () => {
            if (!dragState) return;

            SG.config.panelPosition = {
                left: Number.parseInt(panel.style.left, 10) || 18,
                top: Number.parseInt(panel.style.top, 10) || 18,
            };
            dragState = null;
            SG.saveConfig();
        });

        panel.addEventListener("pointercancel", () => {
            dragState = null;
        });
    };

    SG.createPanel = () => {
        if (!root.document || root.document.getElementById("streamguard-panel")) return;

        SG.injectPanelStyles();

        const panel = root.document.createElement("div");
        panel.id = "streamguard-panel";

        if (SG.config.panelPosition) {
            panel.style.left = `${SG.config.panelPosition.left}px`;
            panel.style.top = `${SG.config.panelPosition.top}px`;
            panel.style.right = "auto";
            panel.style.bottom = "auto";
        }

        panel.addEventListener("click", event => {
            const button = event.target.closest("button[data-action]");
            if (button) handlePanelAction(button);
        });

        attachPanelDrag(panel);
        root.document.body.appendChild(panel);
        SG.renderPanel();
    };
})();

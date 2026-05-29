const els = {
    offline: document.getElementById("offline"),
    modeBadge: document.getElementById("modeBadge"),
    statusDot: document.getElementById("statusDot"),
    statusEnabled: document.getElementById("statusEnabled"),
    statusCopy: document.getElementById("statusCopy"),
    recentUsers: document.getElementById("recentUsers"),
    storedLogs: document.getElementById("storedLogs"),
    storedUsers: document.getElementById("storedUsers"),
    toggleEnabled: document.getElementById("toggleEnabled"),
    toggleToxic: document.getElementById("toggleToxic"),
    toggleSpam: document.getElementById("toggleSpam"),
    toggleDryRun: document.getElementById("toggleDryRun"),
    trustedForm: document.getElementById("trustedForm"),
    trustedInput: document.getElementById("trustedInput"),
    trustedList: document.getElementById("trustedList"),
    logs: document.getElementById("logs"),
    systemEvents: document.getElementById("systemEvents"),
    clearLogs: document.getElementById("clearLogs"),
    resetSession: document.getElementById("resetSession"),
    resetStorage: document.getElementById("resetStorage"),
    tabs: [...document.querySelectorAll("[data-tab]")],
    panels: [...document.querySelectorAll("[data-panel]")],
};

let activeTabId = null;
let currentStatus = null;

function reasonLabel(reason) {
    const labels = {
        spam: "اسپم",
        toxic: "فحش",
        dry_run: "تست",
        timeout: "بن",
        repeated_message_spam: "پیام تکراری",
        exact_word: "کلمه مستقیم",
        compact_match: "دور زدن با فاصله/علامت",
        repeated_letters: "تکرار حروف",
        short_word_separated: "کلمه کوتاه شکسته",
    };

    return labels[reason] || reason || "-";
}

function moderationActionLabel(log) {
    if (log.action === "dry_run") return `پیشنهاد ${log.timeoutMinutes} دقیقه`;
    if (log.action === "timeout") return `بن ${log.timeoutMinutes} دقیقه`;
    if (log.action === "timeout_attempt") return `تلاش برای بن ${log.timeoutMinutes} دقیقه`;
    if (log.action === "action_failed") return "اقدام ناموفق";
    if (log.action === "trusted_skip") return "رد شد - کاربر مطمئن";

    return reasonLabel(log.action);
}

function moderationReasonSummary(log) {
    if (log.primaryReason === "spam") {
        return `اسپم - ${log.spamRepeatCount || 0} تکرار`;
    }

    return `${reasonLabel(log.primaryReason)} - ${escapeHtml((log.matchedWords || []).join("، "))}`;
}

function systemEventLabel(type) {
    const labels = {
        storage_error: "خطای ذخیره‌سازی",
        action_error: "خطای عملیات",
        queue_error: "خطای صف",
        trusted_skip: "کاربر مطمئن",
    };

    return labels[type] || type || "-";
}

function formatTime(timestamp) {
    if (!timestamp) return "-";

    try {
        return new Intl.DateTimeFormat("fa-IR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        }).format(new Date(timestamp));
    } catch (error) {
        return new Date(timestamp).toLocaleTimeString();
    }
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function setOffline(isOffline) {
    els.offline.hidden = !isOffline;
    document.body.classList.toggle("is-offline", isOffline);
}

function renderToggle(button, value) {
    button.classList.toggle("on", Boolean(value));
    button.querySelector("b").textContent = value ? "روشن" : "خاموش";
}

function render(status) {
    currentStatus = status;
    setOffline(false);

    els.modeBadge.textContent = status.dryRun ? "تست امن" : "بن واقعی";
    els.modeBadge.className = `badge ${status.dryRun ? "dry" : "real"}`;
    els.statusDot.classList.toggle("on", status.enabled);
    els.statusEnabled.textContent = status.enabled ? "فعال" : "متوقف";
    els.statusCopy.textContent = status.enabled
        ? "پایش پیام‌های جدید در تب فعال روشن است."
        : "پایش پیام‌ها متوقف شده است.";
    els.recentUsers.textContent = status.recentUsers;
    els.storedLogs.textContent = status.storedLogs;
    els.storedUsers.textContent = status.storedUsers;

    renderToggle(els.toggleToxic, status.detectToxic);
    renderToggle(els.toggleSpam, status.detectSpam);

    els.toggleDryRun.textContent = status.dryRun ? "فعال کردن بن واقعی" : "برگشت به حالت تست";
    els.toggleDryRun.classList.toggle("danger", !status.dryRun);

    els.trustedList.innerHTML = status.trustedUsers.length
        ? status.trustedUsers.map(user => `
            <button class="chip" type="button" data-user="${escapeHtml(user)}">
                ${escapeHtml(user)} <span>×</span>
            </button>
        `).join("")
        : `<div class="empty">کاربر مطمئنی ثبت نشده است.</div>`;

    els.logs.innerHTML = status.logs.length
        ? status.logs.map(log => `
            <article class="list-item">
                <div>
                    <strong>${escapeHtml(log.username)}</strong>
                    <small>${moderationReasonSummary(log)}</small>
                </div>
                <div class="list-meta">
                    <strong>${moderationActionLabel(log)}</strong>
                    <small>${formatTime(log.timestamp)}</small>
                </div>
            </article>
        `).join("")
        : `<div class="empty">هنوز تشخیصی ثبت نشده است.</div>`;

    els.systemEvents.innerHTML = status.systemEvents?.length
        ? status.systemEvents.map(event => `
            <article class="event-item">
                <div>
                    <strong>${systemEventLabel(event.type)}</strong>
                    <small>${escapeHtml(event.detail)}</small>
                </div>
                <small>${formatTime(event.timestamp)}</small>
            </article>
        `).join("")
        : `<div class="empty">خطای قابل نمایش ثبت نشده است.</div>`;
}

async function getActiveTab() {
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
    });

    activeTabId = tab?.id || null;
    return tab;
}

async function send(type, payload = {}) {
    if (!activeTabId) await getActiveTab();
    if (!activeTabId) throw new Error("No active tab");

    const response = await chrome.tabs.sendMessage(activeTabId, {
        scope: "streamguard",
        type,
        ...payload,
    });

    if (!response?.ok) {
        throw new Error(response?.error || "StreamGuard is not available on this tab");
    }

    return response.status;
}

async function refresh() {
    try {
        const tab = await getActiveTab();
        const isAparat = /^https:\/\/(www\.)?aparat\.com\//.test(tab?.url || "");

        if (!isAparat) {
            setOffline(true);
            return;
        }

        render(await send("get-status"));
    } catch (error) {
        setOffline(true);
    }
}

async function patchConfig(patch) {
    render(await send("set-config", { patch }));
}

function withStatus(callback) {
    if (!currentStatus) return;
    callback();
}

els.tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const name = tab.dataset.tab;

        els.tabs.forEach(item => item.classList.toggle("is-active", item === tab));
        els.panels.forEach(panel => {
            panel.classList.toggle("is-active", panel.dataset.panel === name);
        });
    });
});

els.toggleEnabled.addEventListener("click", () => withStatus(() => {
    patchConfig({ enabled: !currentStatus.enabled }).catch(() => setOffline(true));
}));

els.toggleToxic.addEventListener("click", () => withStatus(() => {
    patchConfig({ detectToxic: !currentStatus.detectToxic }).catch(() => setOffline(true));
}));

els.toggleSpam.addEventListener("click", () => withStatus(() => {
    patchConfig({ detectSpam: !currentStatus.detectSpam }).catch(() => setOffline(true));
}));

els.toggleDryRun.addEventListener("click", () => withStatus(() => {
    if (currentStatus.dryRun && !confirm("بن واقعی فعال شود؟")) return;
    patchConfig({ dryRun: !currentStatus.dryRun }).catch(() => setOffline(true));
}));

els.trustedForm.addEventListener("submit", event => {
    event.preventDefault();
    const username = els.trustedInput.value.trim();
    if (!username) return;

    send("add-trusted", { username })
        .then(status => {
            els.trustedInput.value = "";
            render(status);
        })
        .catch(() => setOffline(true));
});

els.trustedList.addEventListener("click", event => {
    const chip = event.target.closest("[data-user]");
    if (!chip) return;

    send("remove-trusted", { username: chip.dataset.user })
        .then(render)
        .catch(() => setOffline(true));
});

els.clearLogs.addEventListener("click", () => {
    send("clear-logs").then(render).catch(() => setOffline(true));
});

els.resetSession.addEventListener("click", () => {
    send("reset-session").then(render).catch(() => setOffline(true));
});

els.resetStorage.addEventListener("click", () => {
    if (!confirm("همه لاگ‌ها و سابقه بن‌ها پاک شود؟")) return;
    send("reset-storage").then(render).catch(() => setOffline(true));
});

refresh();

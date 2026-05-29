(() => {
    const SG = window.StreamGuardContent;
    const root = SG.root;
    const iconUrl = root.chrome?.runtime?.getURL
        ? root.chrome.runtime.getURL("assets/icons/icon48.png")
        : "";

    const toggleButton = (label, isActive, action) => `
        <button class="sg-toggle ${isActive ? "is-active" : ""}" data-action="${action}">
            <span>${label}</span>
            <b><i></i>${isActive ? "روشن" : "خاموش"}</b>
        </button>
    `;

    const trustedUsersHtml = () => SG.config.trustedUsers.length
        ? SG.config.trustedUsers.map(user => `
            <button class="sg-tag" data-action="remove-trusted" data-user="${SG.escapeHtml(user)}">
                ${SG.escapeHtml(user)} <span>×</span>
            </button>
        `).join("")
        : `<span class="sg-empty">کاربری ثبت نشده است.</span>`;

    const logsHtml = logs => logs.length
        ? logs.map(log => `
            <article class="sg-row">
                <div>
                    <strong>${SG.escapeHtml(log.username)}</strong>
                    <small>${SG.moderationReasonSummary(log)}</small>
                </div>
                <div class="sg-row-meta">
                    <b>${SG.moderationActionLabel(log)}</b>
                    <span>${SG.formatTime(log.timestamp)}</span>
                </div>
            </article>
        `).join("")
        : `<div class="sg-empty-box">هنوز تشخیصی ثبت نشده است.</div>`;

    const systemEventsHtml = () => SG.systemEvents.length
        ? SG.systemEvents.slice(0, 4).map(event => `
            <article class="sg-row">
                <div>
                    <strong>${SG.systemEventLabel(event.type)}</strong>
                    <small>${SG.escapeHtml(event.detail)}</small>
                </div>
                <div class="sg-row-meta">
                    <span>${SG.formatTime(event.timestamp)}</span>
                </div>
            </article>
        `).join("")
        : `<div class="sg-empty-box">خطای قابل نمایش ثبت نشده است.</div>`;

    SG.renderPanel = () => {
        const panel = root.document?.getElementById("streamguard-panel");
        if (!panel) return;

        const logs = (SG.storedState.logs || []).slice(0, 8);
        const bannedUsers = SG.getBannedUsers().slice(0, 10);
        const healthLabel = SG.systemEvents.length ? SG.systemEventLabel(SG.systemEvents[0].type) : "پایدار";

        panel.innerHTML = `
            <div class="sg-card ${SG.config.panelCollapsed ? "is-collapsed" : ""}" dir="rtl">
                <div class="sg-header" data-drag-handle="true">
                    <div class="sg-brand">
                        <img class="sg-logo" src="${iconUrl}" alt="" aria-hidden="true">
                        <div>
                            <div class="sg-kicker">StreamGuard</div>
                            <h2>کنترل زنده چت</h2>
                        </div>
                    </div>
                    <div class="sg-header-actions">
                        <div class="sg-pill ${SG.config.dryRun ? "is-dry" : "is-real"}">
                            ${SG.config.dryRun ? "تست امن" : "بن واقعی"}
                        </div>
                        <button class="sg-icon-btn" data-action="toggle-panel" title="${SG.config.panelCollapsed ? "باز کردن" : "بستن"}">
                            ${SG.config.panelCollapsed ? "+" : "×"}
                        </button>
                    </div>
                </div>

                <div class="sg-body">
                    <div class="sg-health ${SG.systemEvents.length ? "has-event" : ""}">
                        <span></span>
                        <strong>${healthLabel}</strong>
                        <small>${SG.systemEvents[0]?.detail ? SG.escapeHtml(SG.systemEvents[0].detail) : "کنترل‌ها از رابط اکستنشن انجام می‌شود."}</small>
                    </div>

                    <div class="sg-metrics">
                        <div><span>وضعیت</span><b>${SG.config.enabled ? "فعال" : "متوقف"}</b></div>
                        <div><span>کاربر فعال</span><b>${SG.recentUserMessages.size}</b></div>
                        <div><span>لاگ</span><b>${SG.storedState.logs?.length || 0}</b></div>
                        <div><span>سابقه</span><b>${bannedUsers.length}</b></div>
                    </div>

                    <div class="sg-controls">
                        ${toggleButton("کل سیستم", SG.config.enabled, "toggle-enabled")}
                        ${toggleButton("فحش", SG.config.detectToxic, "toggle-toxic")}
                        ${toggleButton("اسپم", SG.config.detectSpam, "toggle-spam")}
                        <button class="sg-action ${SG.config.dryRun ? "" : "is-danger"}" data-action="toggle-mode">
                            ${SG.config.dryRun ? "فعال کردن بن واقعی" : "برگشت به Dry Run"}
                        </button>
                    </div>

                    <section class="sg-section">
                        <div class="sg-section-title">
                            <h3>کاربران مطمئن</h3>
                            <button data-action="add-trusted">افزودن</button>
                        </div>
                        <div class="sg-tags">${trustedUsersHtml()}</div>
                    </section>

                    <section class="sg-section">
                        <div class="sg-section-title">
                            <h3>آخرین تشخیص‌ها</h3>
                            <button data-action="clear-logs">پاک کردن</button>
                        </div>
                        <div class="sg-list">${logsHtml(logs)}</div>
                    </section>

                    <section class="sg-section">
                        <div class="sg-section-title">
                            <h3>سلامت سیستم</h3>
                            <span>${SG.systemEvents.length ? `${SG.systemEvents.length} مورد` : "بدون خطا"}</span>
                        </div>
                        <div class="sg-list is-compact">${systemEventsHtml()}</div>
                    </section>

                    <footer class="sg-footer">
                        <button data-action="refresh">رفرش</button>
                        <button data-action="reset-session">پاک‌سازی موقت</button>
                        <button data-action="reset-storage" class="is-danger-text">ریست</button>
                    </footer>
                </div>
            </div>
        `;
    };

    SG.updatePanel = () => SG.renderPanel();
})();

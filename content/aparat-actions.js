(() => {
    const SG = window.StreamGuardContent;

    SG.autoBan = async (messageNode, username, text, decision) => {
        let moderationLog = null;
        const markActionFailed = () => {
            if (!moderationLog) return;

            moderationLog.action = "action_failed";
            SG.saveStoredState();
            SG.updatePanel?.();
        };

        try {
            moderationLog = {
                username,
                message: text,
                matchedWords: decision.matches.map(match => match.matchedWord),
                reasons: decision.matches.map(match => match.reason),
                baseSeverity: decision.baseSeverity,
                severity: decision.severity,
                offenseCount: decision.offenseCount,
                persistentPenaltyLevel: decision.persistentPenaltyLevel,
                userHistoryBoost: decision.userHistoryBoost,
                spamRepeatCount: decision.spamRepeatCount,
                primaryReason: decision.primaryReason,
                action: SG.config.dryRun ? "dry_run" : "timeout_attempt",
                timeoutMinutes: decision.timeoutMinutes,
                timestamp: new Date().toISOString(),
            };

            SG.persistModerationLog(moderationLog);

            if (SG.config.dryRun) return;

            if (SG.isTrustedUser(username)) {
                moderationLog.action = "trusted_skip";
                SG.saveStoredState();
                SG.updatePanel?.();
                SG.reportSystemEvent("trusted_skip", `${username} در لیست مطمئن است.`);
                return;
            }

            const usernameBtn = SG.getMessageUsernameElement(messageNode);

            if (!usernameBtn) {
                markActionFailed();
                SG.reportSystemEvent("action_error", "دکمه نام کاربری در پیام پیدا نشد.");
                return;
            }

            usernameBtn.click();
            await SG.sleep(500);

            const blockBtn = document.querySelector('button[aria-label="block"]');

            if (!blockBtn) {
                markActionFailed();
                SG.reportSystemEvent("action_error", "دکمه block در رابط Aparat پیدا نشد.");
                return;
            }

            blockBtn.click();
            await SG.sleep(500);

            const timeoutBtn = [...document.querySelectorAll("button.timeout-btn")]
                .find(btn => SG.hasStandaloneNumber(btn.innerText, decision.timeoutMinutes));

            if (!timeoutBtn) {
                markActionFailed();
                SG.reportSystemEvent("action_error", `گزینه timeout ${decision.timeoutMinutes} دقیقه پیدا نشد.`);
                return;
            }

            timeoutBtn.click();
            SG.recordPersistentTimeout(username, decision);
            moderationLog.action = "timeout";
            SG.saveStoredState();
            SG.updatePanel?.();
        } catch (e) {
            markActionFailed();
            SG.reportSystemEvent("action_error", "اجرای action ناموفق بود.");
        }
    };

    SG.queueAutoBan = (messageNode, username, text, decision) => {
        SG.banQueue = SG.banQueue
            .then(() => SG.autoBan(messageNode, username, text, decision))
            .catch(() => {
                SG.reportSystemEvent("queue_error", "صف اجرای action متوقف شد.");
            });
    };
})();

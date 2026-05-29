(() => {
    const SG = window.StreamGuardContent;

    SG.formatTime = timestamp => {
        if (!timestamp) return "-";

        try {
            return new Intl.DateTimeFormat("fa-IR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            }).format(new Date(timestamp));
        } catch (e) {
            return new Date(timestamp).toLocaleTimeString();
        }
    };

    SG.reasonLabel = reason => {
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
    };

    SG.systemEventLabel = type => {
        const labels = {
            storage_error: "خطای ذخیره‌سازی",
            action_error: "خطای عملیات",
            queue_error: "خطای صف",
            trusted_skip: "کاربر مطمئن",
        };

        return labels[type] || type || "-";
    };

    SG.moderationActionLabel = log => {
        if (log.action === "dry_run") return `پیشنهاد ${log.timeoutMinutes} دقیقه`;
        if (log.action === "timeout") return `بن ${log.timeoutMinutes} دقیقه`;
        if (log.action === "timeout_attempt") return `تلاش برای بن ${log.timeoutMinutes} دقیقه`;
        if (log.action === "action_failed") return "اقدام ناموفق";
        if (log.action === "trusted_skip") return "رد شد - کاربر مطمئن";

        return SG.reasonLabel(log.action);
    };

    SG.moderationReasonSummary = log => {
        if (log.primaryReason === "spam") {
            return `اسپم - ${log.spamRepeatCount || 0} تکرار`;
        }

        return `${SG.reasonLabel(log.primaryReason)} - ${SG.escapeHtml((log.matchedWords || []).join("، "))}`;
    };
})();

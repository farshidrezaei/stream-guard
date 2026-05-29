(() => {
    const SG = window.StreamGuardContent;

    SG.getTimeoutMinutes = severity => {
        const index = Math.max(
            0,
            Math.min(severity - 1, SG.config.timeoutDurations.length - 1)
        );

        return SG.config.timeoutDurations[index];
    };

    SG.createMatch = (rule, reason) => ({
        matchedWord: rule.word,
        reason,
        severity: rule.severity ?? SG.config.defaultSeverity,
    });

    SG.findToxicMatches = text => {
        const normalized = SG.normalize(text);
        const compacted = SG.compact(text);
        const dedupedCompacted = SG.removeRepeatedLetters(compacted);
        const words = normalized.split(" ");
        const matches = [];
        const seenWords = new Set();

        for (const rule of SG.toxicRules) {
            const normalizedBad = SG.normalize(rule.word);
            let reason = null;

            if (words.includes(normalizedBad)) {
                reason = "exact_word";
            }

            const compactedBad = normalizedBad.replace(/\s/g, "");

            if (!reason && compactedBad.length < 3 && SG.hasSeparatedShortWord(normalized, compactedBad)) {
                reason = "short_word_separated";
            }

            if (!reason && compactedBad.length >= 3 && compacted.includes(compactedBad)) {
                reason = "compact_match";
            }

            if (!reason && compactedBad.length >= 3 && dedupedCompacted.includes(compactedBad)) {
                reason = "repeated_letters";
            }

            if (reason && !seenWords.has(rule.word)) {
                matches.push(SG.createMatch(rule, reason));
                seenWords.add(rule.word);
            }
        }

        return matches;
    };

    SG.buildModerationDecision = (username, text, matches, spamInfo) => {
        const effectiveMatches = [...matches];

        if (spamInfo?.isSpam) {
            effectiveMatches.push({
                matchedWord: "[spam]",
                reason: "repeated_message_spam",
                severity: SG.config.spamSeverity,
                repeatCount: spamInfo.repeatCount,
            });
        }

        const highestSeverity = Math.max(
            ...effectiveMatches.map(match => match.severity)
        );
        const offense = SG.recordUserOffense(username);
        const repeatedOffenseBoost = Math.min(offense.count - 1, 2);
        const multiMatchBoost = effectiveMatches.length >= 2 ? 1 : 0;
        const persistentPenaltyBoost = SG.getPersistentUser(username).penaltyLevel || 0;
        const userHistoryBoost = Math.max(repeatedOffenseBoost, persistentPenaltyBoost);
        const finalSeverity = Math.min(
            4,
            highestSeverity + userHistoryBoost + multiMatchBoost
        );

        return {
            matches: effectiveMatches,
            offenseCount: offense.count,
            persistentPenaltyLevel: persistentPenaltyBoost,
            userHistoryBoost,
            spamRepeatCount: spamInfo?.repeatCount || 0,
            severity: finalSeverity,
            baseSeverity: highestSeverity,
            timeoutMinutes: SG.getTimeoutMinutes(finalSeverity),
            primaryReason: spamInfo?.isSpam ? "spam" : "toxic",
        };
    };
})();

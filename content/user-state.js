(() => {
    const SG = window.StreamGuardContent;

    SG.getUserOffense = username => {
        const normalizedUsername = SG.normalize(username);
        const now = Date.now();
        const current = SG.userOffenses.get(normalizedUsername);

        if (!current || now - current.lastSeenAt > SG.config.offenseWindowMs) {
            return {
                count: 0,
                lastSeenAt: now,
            };
        }

        return current;
    };

    SG.recordUserOffense = username => {
        const normalizedUsername = SG.normalize(username);
        const offense = SG.getUserOffense(username);
        const updated = {
            count: offense.count + 1,
            lastSeenAt: Date.now(),
        };

        SG.userOffenses.set(normalizedUsername, updated);
        return updated;
    };

    SG.getPersistentUser = username => {
        const normalizedUsername = SG.normalize(username);

        SG.storedState.users ||= {};
        SG.storedState.users[normalizedUsername] ||= {
            penaltyLevel: 0,
            totalTimeouts: 0,
            lastTimeoutAt: 0,
            lastReason: "",
        };

        return SG.storedState.users[normalizedUsername];
    };

    SG.recordPersistentTimeout = (username, decision) => {
        const user = SG.getPersistentUser(username);

        user.penaltyLevel = Math.min(user.penaltyLevel + 1, SG.config.timeoutDurations.length - 1);
        user.totalTimeouts += 1;
        user.lastTimeoutAt = Date.now();
        user.lastReason = decision.primaryReason;
        user.lastTimeoutMinutes = decision.timeoutMinutes;
        user.lastMatchedWords = decision.matches.map(match => match.matchedWord);

        SG.saveStoredState();
        return user;
    };

    SG.getBannedUsers = () => Object.entries(SG.storedState.users || {})
        .filter(([, user]) => user.totalTimeouts > 0)
        .sort(([, a], [, b]) => b.lastTimeoutAt - a.lastTimeoutAt)
        .map(([username, user]) => ({
            username,
            ...user,
        }));

    SG.isTrustedUser = username => {
        const normalizedUsername = SG.normalize(username);

        return SG.config.trustedUsers.some(user =>
            SG.normalize(user) === normalizedUsername
        );
    };
})();

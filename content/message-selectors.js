(() => {
    const SG = window.StreamGuardContent;

    const isInsideReplay = element => Boolean(
        element.closest(".replay-box, .message-replay, .replay-text, .replay-user")
    );

    SG.getMessageUsernameElement = messageNode => {
        const usernameCandidates = [...messageNode.querySelectorAll(".message__username")]
            .filter(element => !isInsideReplay(element));

        return usernameCandidates.find(element =>
            element.dataset.id && element.dataset.id === messageNode.id
        ) || usernameCandidates.find(element =>
            element.closest(".user-with-badge")
        ) || usernameCandidates[0] || null;
    };

    SG.getMessageTextElement = messageNode => {
        const directText = [...messageNode.children]
            .find(element => element.classList?.contains("message__text"));

        if (directText && !isInsideReplay(directText)) return directText;

        return [...messageNode.querySelectorAll(".message__text")]
            .find(element => !isInsideReplay(element)) || null;
    };

    SG.getElementText = element => String(element?.textContent || element?.innerText || "").trim();
})();

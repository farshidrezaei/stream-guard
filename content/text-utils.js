(() => {
    const SG = window.StreamGuardContent;

    SG.sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

    SG.normalize = text => String(text ?? "")
        .toLowerCase()
        .replace(/0/g, "o")
        .replace(/1/g, "i")
        .replace(/3/g, "e")
        .replace(/4/g, "a")
        .replace(/5/g, "s")
        .replace(/7/g, "t")
        .replace(/@/g, "a")
        .replace(/\$/g, "s")
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/ـ/g, "")
        .replace(/\u200c/g, " ")
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();

    SG.compact = text => SG.normalize(text).replace(/\s/g, "");
    SG.removeRepeatedLetters = text => String(text ?? "").replace(/(\p{L})\1+/gu, "$1");
    SG.escapeRegExp = text => String(text ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    SG.hasSeparatedShortWord = (normalized, compactedBad) => {
        const separatedLetters = compactedBad
            .split("")
            .map(SG.escapeRegExp)
            .join("\\s*");

        return new RegExp(`(^|\\s)${separatedLetters}(\\s|$)`, "u").test(normalized);
    };

    SG.toPersianDigits = value => {
        const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
        return String(value).replace(/\d/g, digit => persianDigits[Number(digit)]);
    };

    SG.hasStandaloneNumber = (text, number) => {
        const escapedNumber = SG.escapeRegExp(String(number));
        const escapedPersianNumber = SG.escapeRegExp(SG.toPersianDigits(number));

        return new RegExp(`(^|\\D)(${escapedNumber}|${escapedPersianNumber})(\\D|$)`, "u")
            .test(text);
    };

    SG.escapeHtml = value => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
})();

(() => {
    const SG = window.StreamGuardContent;
    const root = SG.root;

    SG.injectPanelStyles = () => {
        if (!root.document || root.document.getElementById("streamguard-style")) return;

        const style = root.document.createElement("style");
        style.id = "streamguard-style";
        style.textContent = `
            #streamguard-panel {
                position: fixed;
                right: 18px;
                bottom: 18px;
                z-index: 2147483647;
                width: min(440px, calc(100vw - 24px));
                color: #f8fafc;
                font-family: Tahoma, Arial, sans-serif;
                user-select: none;
            }
            #streamguard-panel * { box-sizing: border-box; }
            #streamguard-panel button {
                cursor: pointer;
                border: 0;
                border-radius: 8px;
                background: rgba(255, 255, 255, 0.07);
                color: #f8fafc;
                font: inherit;
                font-size: 11px;
                transition: background 0.15s ease, transform 0.15s ease;
            }
            #streamguard-panel button:hover {
                background: rgba(255, 255, 255, 0.12);
                transform: translateY(-1px);
            }
            .sg-card {
                overflow: hidden;
                border: 1px solid rgba(148, 163, 184, 0.28);
                border-radius: 8px;
                background: linear-gradient(150deg, rgba(15, 23, 42, 0.94), rgba(17, 24, 39, 0.92));
                box-shadow: 0 18px 60px rgba(2, 6, 23, 0.45);
                padding: 10px;
                backdrop-filter: blur(10px);
            }
            .sg-card.is-collapsed { width: 440px; }
            .sg-card.is-collapsed .sg-body { display: none; }
            .sg-header,
            .sg-brand,
            .sg-header-actions,
            .sg-section-title,
            .sg-row,
            .sg-footer {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            .sg-header { cursor: grab; }
            .sg-header:active { cursor: grabbing; }
            .sg-logo {
                width: 38px;
                height: 38px;
                border-radius: 8px;
                object-fit: cover;
                box-shadow: 0 0 0 1px rgba(148, 163, 184, 0.18);
            }
            .sg-kicker {
                color: #93c5fd;
                font-size: 10px;
                font-weight: 800;
            }
            .sg-header h2,
            .sg-section h3 {
                margin: 0;
                color: #ffffff;
            }
            .sg-header h2 {
                margin-top: 2px;
                font-size: 15px;
            }
            .sg-pill {
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 8px;
                padding: 7px 9px;
                font-size: 11px;
                font-weight: 900;
                white-space: nowrap;
            }
            .sg-pill.is-dry {
                color: #fde68a;
                background: rgba(180, 83, 9, 0.22);
            }
            .sg-pill.is-real {
                color: #fecaca;
                background: rgba(185, 28, 28, 0.24);
            }
            .sg-icon-btn {
                width: 32px;
                height: 32px;
                padding: 0 !important;
                font-size: 16px !important;
                font-weight: 900 !important;
            }
            .sg-health {
                display: grid;
                grid-template-columns: auto auto 1fr;
                align-items: center;
                gap: 8px;
                margin-top: 12px;
                border: 1px solid rgba(34, 197, 94, 0.25);
                border-radius: 8px;
                background: rgba(34, 197, 94, 0.08);
                padding: 9px;
            }
            .sg-health.has-event {
                border-color: rgba(251, 191, 36, 0.28);
                background: rgba(251, 191, 36, 0.08);
            }
            .sg-health span {
                width: 9px;
                height: 9px;
                border-radius: 999px;
                background: #22c55e;
            }
            .sg-health.has-event span { background: #f59e0b; }
            .sg-health strong {
                font-size: 12px;
                white-space: nowrap;
            }
            .sg-health small {
                min-width: 0;
                color: rgba(248, 250, 252, 0.68);
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .sg-metrics {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 8px;
                margin: 12px 0;
            }
            .sg-metrics div,
            .sg-row,
            .sg-empty-box {
                border: 1px solid rgba(148, 163, 184, 0.14);
                border-radius: 8px;
                background: rgba(15, 23, 42, 0.52);
            }
            .sg-metrics div {
                display: flex;
                min-height: 58px;
                flex-direction: column;
                justify-content: space-between;
                padding: 8px;
            }
            .sg-metrics b { font-size: 17px; }
            .sg-metrics span,
            .sg-row small,
            .sg-row-meta span,
            .sg-section-title span,
            .sg-empty {
                color: rgba(248, 250, 252, 0.62);
                font-size: 11px;
            }
            .sg-controls {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 8px;
            }
            .sg-toggle {
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-height: 42px;
                border: 1px solid rgba(148, 163, 184, 0.12) !important;
                padding: 10px;
            }
            .sg-toggle.is-active {
                border-color: rgba(34, 197, 94, 0.30) !important;
                background: rgba(34, 197, 94, 0.13) !important;
            }
            .sg-toggle b {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                color: #86efac;
                font-size: 10px;
            }
            .sg-toggle b i {
                width: 7px;
                height: 7px;
                border-radius: 999px;
                background: #64748b;
            }
            .sg-toggle.is-active b i { background: #22c55e; }
            .sg-action {
                grid-column: span 2;
                min-height: 42px;
                background: rgba(14, 165, 233, 0.16) !important;
                font-weight: 900 !important;
            }
            .sg-action.is-danger {
                background: rgba(239, 68, 68, 0.18) !important;
            }
            .sg-section { margin-top: 12px; }
            .sg-section-title { margin-bottom: 8px; }
            .sg-section-title h3 { font-size: 13px; }
            .sg-section-title button,
            .sg-footer button { padding: 7px 9px; }
            .sg-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
            }
            .sg-tag {
                padding: 7px 9px;
                background: rgba(34, 197, 94, 0.14) !important;
            }
            .sg-tag span {
                margin-right: 6px;
                color: #fca5a5;
                font-weight: 900;
            }
            .sg-list {
                display: grid;
                gap: 8px;
                max-height: 138px;
                overflow: auto;
                padding-left: 4px;
            }
            .sg-list.is-compact { max-height: 106px; }
            .sg-row { padding: 8px; }
            .sg-row strong,
            .sg-row small,
            .sg-row-meta b,
            .sg-row-meta span { display: block; }
            .sg-row-meta {
                text-align: left;
                white-space: nowrap;
            }
            .sg-row-meta b { color: #86efac; }
            .sg-empty-box {
                color: rgba(248, 250, 252, 0.62);
                padding: 10px;
                text-align: center;
                font-size: 11px;
            }
            .sg-footer {
                margin-top: 10px;
                gap: 6px;
            }
            .is-danger-text { color: #fecaca !important; }
            @media (max-width: 520px) {
                #streamguard-panel {
                    right: 10px;
                    bottom: 10px;
                    width: min(360px, calc(100vw - 20px));
                }
                .sg-metrics {
                    grid-template-columns: repeat(2, 1fr);
                }
            }
        `;

        root.document.head.appendChild(style);
    };
})();

<p align="center">
  <img src="assets/icons/icon128.png" alt="لوگوی StreamGuard" width="96" height="96">
</p>

# StreamGuard

[English](README.md)

اکستنشن کروم برای moderation خودکار چت‌های Aparat با داشبورد popup، پنل شناور داخل صفحه، تشخیص فحش، تشخیص اسپم تکراری، trusted users و لاگ قابل مشاهده داخل UI.

## اسکرین‌شات‌ها

| داشبورد popup | پنل شناور |
| --- | --- |
| ![داشبورد popup استریم‌گارد](docs/popup.png) | ![پنل شناور استریم‌گارد](docs/floating.png) |

## اوپن سورس

StreamGuard تحت [لایسنس MIT](LICENSE) منتشر می‌شود.

قبل از مشارکت، [راهنمای مشارکت](CONTRIBUTING.md)، [کد رفتاری](CODE_OF_CONDUCT.md) و [سیاست امنیتی](SECURITY.md) را بخوان. برای کمک عمومی [Support](SUPPORT.md) و برای تغییرات نسخه‌ها [Changelog](CHANGELOG.md) را ببین.

## وضعیت پروژه

- نوع پروژه: Chrome Extension با Manifest V3
- پلتفرم هدف: `aparat.com` و `www.aparat.com`
- build step: ندارد
- dependency خارجی: ندارد
- مسیر کنترل کاربر: popup و پنل شناور داخل صفحه
- مسیر کنسولی عمومی: ندارد

## نصب در Chrome

1. آدرس `chrome://extensions` را باز کن.
2. گزینه `Developer mode` را روشن کن.
3. روی `Load unpacked` بزن.
4. همین پوشه پروژه را انتخاب کن.
5. یک صفحه Aparat را باز یا refresh کن.

## استفاده

- حالت پیش‌فرض `Dry Run` است و فقط تشخیص‌ها را در UI لاگ می‌کند.
- از popup اکستنشن یا پنل شناور داخل صفحه می‌توانی سیستم، تشخیص فحش، تشخیص اسپم و حالت بن واقعی را کنترل کنی.
- کاربران مطمئن در لیست trusted قرار می‌گیرند و از action واقعی رد می‌شوند.
- کنترل عمومی کنسولی حذف شده و مدیریت از رابط خود اکستنشن انجام می‌شود.

## مستندات

- [راهنمای AI Agentها](docs/AI_AGENT_GUIDE.md)
- [معماری](docs/ARCHITECTURE.md)
- [نقشه ماژول‌ها](docs/MODULE_MAP.md)
- [راهنمای توسعه](docs/DEVELOPMENT.md)
- [چک‌لیست تست دستی](docs/TESTING.md)
- [راهنمای تغییر قوانین تشخیص](docs/RULES_GUIDE.md)
- [نکات انتشار](docs/RELEASE_CHECKLIST.md)
- [فیچرهای آینده](docs/FUTURE_FEATURES.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## فایل‌های اصلی

- `manifest.json`: تعریف اکستنشن Manifest V3
- `content/`: ماژول‌های content script شامل dictionary، config، text utils، detector، spam، storage، actionهای Aparat، پنل شناور، runtime bridge و bootstrap
- `popup/popup.html`: رابط popup
- `popup/popup.css`: استایل popup
- `popup/popup.js`: ارتباط popup با content script

## لایسنس

MIT. فایل [LICENSE](LICENSE) را ببین.

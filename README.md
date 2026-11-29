# پنل دانش‌آموز | مدرسه من

رابط کاربری فارسی و راست‌چین برای پنل دانش‌آموز سامانه مدیریت مدرسه. این نسخه فقط با **HTML و Tailwind CSS v4** ساخته شده و هیچ JavaScript اختصاصی در صفحات ندارد.

## بخش‌ها
- داشبورد
- برنامه هفتگی
- نمرات و کارنامه
- حضور و غیاب
- تکالیف
- اطلاعیه‌های مدرسه
- پروفایل دانش‌آموز

## اجرای پروژه در سیستم
پیش‌نیاز: Node.js و npm

```bash
npm install
npm run build
```

سپس فایل `index.html` را باز کنید یا پوشه را با Live Server اجرا کنید.

برای توسعه و ساخت مجدد CSS هنگام تغییر کلاس‌ها:

```bash
npm run watch
```

## انتشار در GitHub Pages
Workflow آماده در مسیر `.github/workflows/pages.yml` قرار دارد. پس از push به شاخه `main`، GitHub Actions فایل CSS را با Tailwind می‌سازد و سایت را روی GitHub Pages منتشر می‌کند. در تنظیمات مخزن، بخش **Settings → Pages → Source** را روی **GitHub Actions** قرار دهید.

## پالت رنگی
| نام | کد |
|---|---|
| Ice White | `#E0F7FA` |
| Dark Teal | `#006064` |
| Deep Teal | `#00838F` |
| Turquoise | `#26C6DA` |
| Light Cyan | `#B2EBF2` |
| Aqua | `#4DD0E1` |

## ساختار
```text
student-portal-tailwind/
├── index.html
├── schedule.html
├── grades.html
├── attendance.html
├── homework.html
├── announcements.html
├── profile.html
├── package.json
├── src/input.css
├── assets/tailwind.css  # با npm run build ساخته می‌شود
└── .github/workflows/pages.yml
```

## نکته درباره داده‌ها
اطلاعات دانش‌آموز، نمرات، حضور و غیاب و تکالیف در این نسخه نمونه هستند. این پروژه فرانت‌اند است و به دیتابیس، API یا سیستم ورود واقعی متصل نیست. برای جلوگیری از استفاده از JavaScript، جابه‌جایی بین بخش‌ها با لینک و صفحه‌های HTML جداگانه انجام می‌شود. فرم‌ها و داده‌ها در این نسخه قابلیت ذخیره‌سازی ندارند.

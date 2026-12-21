# Lutalica Phone Bridge — سایت معرفی و دانلود

سایت استاتیک، مدرن و کاملاً آفلاین (بدون CDN، فونت یا اسکریپت خارجی) برای معرفی و دانلود
`PhoneBridge.exe`. آماده‌ی انتشار روی GitHub Pages با دامنه‌ی `bridge.lutalica.ir`.

## ساختار

```text
bridge-site/
  index.html              صفحه‌ی اصلی (فارسی، RTL)
  styles.css              استایل‌ها + فونت‌های لوکال
  script.js               ستاره‌ها، تایپ‌دمو، کاراکتر بامزه، منوی موبایل
  favicon.svg
  manifest.webmanifest
  CNAME                   bridge.lutalica.ir
  .nojekyll
  assets/
    fonts/                Bitcount, Pixelify Sans, Vazirmatn
    img/                  لوگوها، پس‌زمینه، فریم QR، فریم‌های کاراکتر...
    stars.js
  downloads/
    PhoneBridge.exe       فایلی که کاربران دانلود می‌کنند
```

## پیش‌نمایش لوکال

از داخل پوشه‌ی `bridge-site` اجرا کن:

```powershell
python -m http.server 8080
```

بعد `http://127.0.0.1:8080/` را باز کن.

## انتشار روی GitHub Pages

1. یک ریپازیتوری عمومی جدید بساز (مثلاً `phone-bridge-site`).
2. **محتوای داخل پوشه‌ی `bridge-site`** را در ریشه‌ی شاخه‌ی `main` قرار بده (نه خود پوشه را):
   ```powershell
   cd C:\Users\lutalica\Desktop\test\bridge-site
   git init
   git add .
   git commit -m "release: Phone Bridge landing site"
   git branch -M main
   git remote add origin https://github.com/<username>/phone-bridge-site.git
   git push -u origin main
   ```
3. در GitHub: **Settings → Pages → Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)` → Save
4. چند دقیقه بعد سایت روی `https://<username>.github.io/phone-bridge-site/` بالا می‌آید.
   فایل `CNAME` از قبل داخل پروژه هست و دامنه را `bridge.lutalica.ir` تنظیم می‌کند.
5. **DNS دامنه‌ی `lutalica.ir`** (در پنل ثبت دامنه / DNS):
   - یک رکورد `CNAME` بساز: `Host = bridge` → `Value = <username>.github.io`
   - اگر از Cloudflare استفاده می‌کنی، اول `DNS only` (ابر خاکستری) بگذار تا گواهی GitHub تأیید شود.
6. در GitHub → Settings → Pages → Custom domain: `bridge.lutalica.ir` را وارد و ذخیره کن؛
   بعد از آماده شدن DNS گزینه‌ی **Enforce HTTPS** را فعال کن.

> اگر بعداً خواستی زیردامنه‌ی دیگری بذاری، فقط `CNAME` و همین مراحل DNS را عوض کن.

## انتشار نسخه‌ی جدید اپ

هر وقت `PhoneBridge.exe` جدید ساختی (`phone-bridge\dist\PhoneBridge.exe`):

1. فایل جدید را جایگزین کن:
   ```powershell
   Copy-Item C:\Users\lutalica\Desktop\test\phone-bridge\dist\PhoneBridge.exe `
             C:\Users\lutalica\Desktop\test\bridge-site\downloads\PhoneBridge.exe -Force
   ```
2. شماره‌ی نسخه را در `index.html` به‌روز کن (سه جا: `v1.3.0` در hero و پنجره‌ی ماکاپ،
   و `نسخه 1.3.0` در بخش دانلود). حجم را هم اگر تغییر کرد به‌روز کن.
3. تغییرات را commit و push کن؛ GitHub Pages خودش سایت جدید را منتشر می‌کند.

## اتصال آپدیت خودکار اپ (مرحله‌ی بعد)

سایت آماده است که فایل `update.json` هم کنارش قرار بگیرد تا آدرس آپدیت بشود:
`https://bridge.lutalica.ir/update.json`.
وقتی خواستیم آپدیت خودکار را فعال کنیم، فایل exe و `update.json` را در همین سایت قرار
می‌دهیم و `DEFAULT_UPDATE_URL` داخل `phone-bridge/version.py` را روی همان آدرس ست می‌کنیم.

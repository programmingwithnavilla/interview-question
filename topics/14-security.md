# Web Security

## 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

> ورود درست فقط مشخص می‌کنه کاربر کیست. اینکه همین کاربر حق دیدن فاکتور شمارهٔ ۴۲ رو دارد تصمیم جداگانه‌ای است. اولی احراز هویت و دومی کنترل دسترسی است.

در GET سفارش، شناسهٔ کاربر و tenant رو از هویت معتبر می‌گیرم و دسترسی به همان سفارش رو می‌سنجم. برای کاربر دیگر تست عدم دسترسی می‌نویسم.

**Follow-up questions** #1314 چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟ · #1315 چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟

**کلیدواژه‌ها** authn authz احراز هویت مجوز RBAC ABAC IDOR BOLA

## 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

> صرف اینکه payload رو می‌تونم بخوانم دلیل معتبر بودن JWT نیست. با کتابخانهٔ استاندارد امضا، الگوریتم مجاز، صادرکننده، مخاطب و زمان اعتبار رو بررسی می‌کنم. دادهٔ محرمانه رو هم داخل payload معمولی نمی‌ذارم.

برای خروج کاربر، نشست تمدید رو باطل می‌کنم. اگر لغو آنی access لازم است، بررسی وضعیت نشست یا فهرست ابطال هم نیاز است. فقط decode کردن اعتبارسنجی نیست.

**Follow-up questions** #1339 چرا Claim مربوط به audience در JWT را بررسی کنیم؟ · #1340 بررسی issuer در JWT چه چیزی را مشخص می‌کند؟

**کلیدواژه‌ها** access refresh token session revoke توکن انقضا امضا

## 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

> CORS مشخص می‌کنه کد مرورگر از کدام مبدأ اجازهٔ خواندن پاسخ رو دارد. در CSRF مرورگر کاربر بدون قصد او درخواست معتبر می‌فرستد. در XSS کد ناخواسته در خود صفحه اجرا می‌شه. این سه مسئله کنترل‌های متفاوتی می‌خواهند.

برای نشست کوکی‌محور از Secure و HttpOnly، SameSite متناسب و کنترل CSRF استفاده می‌کنم. برای XSS رمزگذاری متناسب خروجی و سیاست CSP لایهٔ دفاعی‌اند. CORS جای کنترل دسترسی API نیست.

**Follow-up questions** #1362 آیا CORS هویت Client API را احراز می‌کند؟ · #1364 CSRF چه زمانی یک خطر محسوب می‌شود؟

**کلیدواژه‌ها** same origin cookie httponly samesite csrf token مرورگر

## 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

> برای بررسی رمز نیازی ندارم متن اصلی رو پس بگیرم. با کتابخانهٔ معتبر مخصوص گذرواژه مثل Argon2id و salt تصادفی جدا برای هر ثبت، هش رو نگه می‌دارم. هزینهٔ محاسبه رو روی سخت‌افزار سرویس تنظیم می‌کنم.

اگر هزینهٔ مناسب با زمان تغییر کرد، در ورود موفق بعدی rehash می‌کنم. رمز خام، توکن و اطلاعات حساس رو لاگ نمی‌کنم.

**Follow-up questions** #1329 پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟ · #1319 چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟

**کلیدواژه‌ها** password hashing salt argon2id bcrypt پسورد هش

## 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

> مقدار فیلترها رو با پارامتر به Query می‌دم. برای نام ستون sort از قبل مشخص می‌کنم مثلاً فقط date و amount به کدام ستون‌ها نگاشت شوند. اگر رشتهٔ SQL رو از ورودی خام بسازیم، داشتن ORM به‌تنهایی محافظت نمی‌کنه.

در گزارش سفارش‌ها فقط گزینه‌های زمان و مبلغ رو به نام ستون‌های ثابت نگاشت می‌کنم. استفاده از ORM با رشتهٔ SQL ساخته‌شده از ورودی خام همچنان خطرناک است.

**Follow-up questions** #1376 چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟ · #1374 تفاوت Validation و Sanitization چیست؟

**کلیدواژه‌ها** parameterized query bind allowlist تزریق اس کیو ال

## 1314. Authentication design — When should you require step-up authentication?

**Scenario** حساب کاربر عادی و مدیر مالی سطح خطر متفاوت دارند.

چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟

> برای تغییر حساس مثل تغییر حساب تسویه، تازگی هویت و عامل قوی‌تر می‌خوام.

**Follow-up questions** #1315 چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟ · #1316 چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

## 1315. Authentication design — What makes factors independent?

چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟

> دو عامل از دسته‌های مستقل مثل دانش و مالکیت باشن. دو رمز هر دو دانش‌اند.

**Follow-up questions** #1314 چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟ · #1316 چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

## 1316. Authentication design — Why support phishing-resistant sign-in?

چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

> اعتبارنامهٔ وابسته به مبدأ مانند passkey خطر استفاده از اعتبار در مبدأ دیگر رو کاهش می‌ده.

**Follow-up questions** #1315 چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟ · #1317 چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟

## 1317. Authentication design — Why protect account recovery equally?

چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟

> بازیابی ضعیف می‌تونه تمام تضمین ورود معمول رو از بین ببرد.

**Follow-up questions** #1316 چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟ · #1318 چطور قابل اعتماد بودن فرایند ورود را اندازه بگیریم؟

## 1318. Authentication design — How do you measure login reliability?

چطور قابل اعتماد بودن فرایند ورود را اندازه بگیریم؟

> نرخ موفقیت، تأخیر و خطای روش‌های مجاز رو بدون ثبت اعتبارنامه می‌سنجم.

**Follow-up questions** #1317 چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟ · #1316 چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

## 1319. Password handling — Why hash instead of reversible storage?

**Scenario** تیم سیاست تازهٔ ذخیره و بازیابی گذرواژه رو طراحی می‌کنه.

چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟

> برای بررسی گذرواژه نیازی به بازگرداندن متن اصلی نیست. کتابخانهٔ مخصوص گذرواژه رو استفاده می‌کنم.

**Follow-up questions** #1320 Salt در هش گذرواژه چه کاربردی دارد؟ · #1321 چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

## 1320. Password handling — What is a salt for?

Salt در هش گذرواژه چه کاربردی دارد؟

> مقدار تصادفی یکتای هر ثبت باعث می‌شه گذرواژهٔ برابر نمایش ذخیره‌شدهٔ یکسان نداشته باشه.

**Follow-up questions** #1319 چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟ · #1321 چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

## 1321. Password handling — How do you upgrade password settings?

چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

> پس از احراز موفق، کتابخانه نیاز به بازثبت با پارامترهای تازه رو بررسی می‌کنه.

**Follow-up questions** #1320 Salt در هش گذرواژه چه کاربردی دارد؟ · #1322 چرا استفاده از Password Manager را پشتیبانی کنیم؟

## 1322. Password handling — Why allow password managers?

چرا استفاده از Password Manager را پشتیبانی کنیم؟

> تولید و ورود گذرواژه‌های قوی و متمایز رو برای هر سرویس ساده می‌کنن.

**Follow-up questions** #1321 چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟ · #1323 چه اطلاعاتی هرگز در Telemetry احراز هویت ثبت نشوند؟

## 1323. Password handling — What should never enter telemetry?

چه اطلاعاتی هرگز در Telemetry احراز هویت ثبت نشوند؟

> گذرواژه، کد ورود، توکن نشست و بدنهٔ خام فرم ورود.

**Follow-up questions** #1322 چرا استفاده از Password Manager را پشتیبانی کنیم؟ · #1321 چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

## 1324. Account recovery — Why use a generic reset response?

**Scenario** کاربر درخواست بازنشانی رمز می‌ده و ایمیل چند دقیقه دیر می‌رسد.

چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟

> نشانی ثبت‌شده و ثبت‌نشده رو با نتیجهٔ ظاهری مشابه پاسخ می‌دم تا عضویت افراد افشا نشود.

**Follow-up questions** #1325 Reset Token به چه اطلاعاتی وابسته باشد؟ · #1328 چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

## 1325. Account recovery — What should a reset token be bound to?

Reset Token به چه اطلاعاتی وابسته باشد؟

> کاربر مشخص، هدف بازنشانی، انقضای کوتاه و مصرف یک‌باره.

**Follow-up questions** #1324 چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟ · #1328 چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

## 1326. Account recovery — How do you enforce one-time use?

چطور استفاده یک‌باره از Reset Token را تضمین کنیم؟

> مصرف توکن و تغییر اعتبار رو در عملیات اتمیک با شرط مصرف‌نشده ثبت می‌کنم.

**Follow-up questions** #1325 Reset Token به چه اطلاعاتی وابسته باشد؟ · #1327 بعد از تغییر رمز با نشست‌های فعال چه کنیم؟

## 1327. Account recovery — What happens to active sessions?

بعد از تغییر رمز با نشست‌های فعال چه کنیم؟

> طبق خطر، نشست‌های قبلی رو باطل و به صاحب حساب اطلاع مستقل می‌دم.

**Follow-up questions** #1326 چطور استفاده یک‌باره از Reset Token را تضمین کنیم؟ · #1328 چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

## 1328. Account recovery — Why rate-limit reset delivery?

چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

> اگر ارسال پیام بازیابی سقف نداشته باشه، ممکنه صندوق کاربر پر از پیام ناخواسته شود و سهمیهٔ ارسال بقیه هم مصرف شود.

**Follow-up questions** #1325 Reset Token به چه اطلاعاتی وابسته باشد؟ · #1324 چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟

## 1329. Session cookies — What does HttpOnly protect?

**Scenario** سامانهٔ وب روی HTTPS نشست خود رو در کوکی نگه می‌دارد.

پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟

> دسترسی مستقیم اسکریپت صفحه به مقدار کوکی رو محدود می‌کنه. جلوی تمام اثرهای XSS رو نمی‌گیره.

**Example** مثلاً برای نشست وب با سیاست متناسب می‌شه کوکی زیر رو تنظیم کرد. HttpOnly مانع ارسال خودکار کوکی همراه درخواست نیست.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

**Follow-up questions** #1330 پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟ · #1331 SameSite چه رفتاری را کنترل می‌کند؟

## 1330. Session cookies — What does Secure enforce?

پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟

> مرورگر کوکی رو فقط روی اتصال امن مشمول قواعد آن ارسال می‌کنه.

**Follow-up questions** #1329 پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟ · #1331 SameSite چه رفتاری را کنترل می‌کند؟

## 1331. Session cookies — What does SameSite control?

SameSite چه رفتاری را کنترل می‌کند؟

> ارسال کوکی در درخواست‌های بین‌سایتی رو بر اساس سیاست انتخابی محدود می‌کنه.

**Follow-up questions** #1329 پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟ · #1330 پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟

## 1332. Session cookies — Why regenerate a session ID after login?

چرا بعد از Login شناسه Session را عوض کنیم؟

> نشست معتبر جدید رو از شناسهٔ پیش از احراز جدا می‌کنه.

**Follow-up questions** #1329 پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟ · #1331 SameSite چه رفتاری را کنترل می‌کند؟

## 1333. Session cookies — Absolute timeout or idle timeout?

تفاوت Absolute Timeout و Idle Timeout در Session چیست؟

> idle timeout بعد از مدتی بی‌فعالیتی نشست رو می‌بندد. absolute timeout حتی اگر کاربر همچنان فعال باشه، برای عمر کل نشست سقف می‌گذارد.

**Follow-up questions** #1329 پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟ · #1332 چرا بعد از Login شناسه Session را عوض کنیم؟

## 1334. Token lifecycle — Why separate access and refresh tokens?

**Scenario** برنامهٔ موبایل access کوتاه و refresh بلندتر دارد.

چرا Access Token و Refresh Token را جدا کنیم؟

> توکن دارای کاربرد روزمره عمر محدود دارد و اعتبار تمدید فقط به مسیر مربوط ارائه می‌شه.

**Follow-up questions** #1335 Refresh Token Rotation چیست؟ · #1337 چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

## 1335. Token lifecycle — What is refresh rotation?

Refresh Token Rotation چیست؟

> پس از تمدید، اعتبار تازه صادر و قبلی در ذخیره‌سازی کنترل‌شده از اعتبار خارج می‌شه.

**Example** برای دو درخواست هم‌زمان موبایل فقط یک تمدید انجام می‌دم و نتیجه رو به هر دو درخواست می‌رسانم تا تلاش مجدد با اعتبار قدیمی باعث خروج اشتباهی کاربر نشود.

**Follow-up questions** #1334 چرا Access Token و Refresh Token را جدا کنیم؟ · #1337 چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

## 1336. Token lifecycle — What if a rotated token reappears?

اگر Refresh Token قبلی دوباره استفاده شد چه کنیم؟

> طبق سیاست تشخیص استفادهٔ مجدد خانوادهٔ نشست رو تعلیق و احراز دوباره درخواست می‌کنم.

**Follow-up questions** #1335 Refresh Token Rotation چیست؟ · #1337 چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

## 1337. Token lifecycle — How do concurrent refresh requests interact?

چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

> در کلاینت تمدید رو یکپارچه و در سرور تغییر وضعیت رو اتمیک می‌کنم تا مسابقه رخ ندهد.

**Follow-up questions** #1335 Refresh Token Rotation چیست؟ · #1334 چرا Access Token و Refresh Token را جدا کنیم؟

## 1338. Token lifecycle — Where should mobile credentials live?

Credential اپ موبایل را کجا نگه داریم؟

> در فضای امن فراهم‌شدهٔ سیستم‌عامل با حداقل عمر و دسترسی لازم.

**Follow-up questions** #1335 Refresh Token Rotation چیست؟ · #1337 چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

## 1339. JWT validation — Why validate audience?

**Scenario** دو سرویس داخلی از یک صادرکننده توکن می‌گیرن ولی مخاطب‌های متفاوت دارند.

چرا Claim مربوط به audience در JWT را بررسی کنیم؟

> توکن معتبر برای سرویس دیگر نباید دسترسی به API فعلی ایجاد کند.

**Follow-up questions** #1340 بررسی issuer در JWT چه چیزی را مشخص می‌کند؟ · #1341 فرق exp و nbf در JWT چیست؟

## 1340. JWT validation — What does issuer validation establish?

بررسی issuer در JWT چه چیزی را مشخص می‌کند؟

> اعتماد به صادرکنندهٔ پیکربندی‌شده و تطابق دقیق هویت آن.

**Follow-up questions** #1339 چرا Claim مربوط به audience در JWT را بررسی کنیم؟ · #1341 فرق exp و nbf در JWT چیست؟

## 1341. JWT validation — How do exp and nbf differ?

فرق exp و nbf در JWT چیست؟

> exp پایان اعتبار توکن است و nbf می‌گوید از چه زمانی می‌شه آن رو پذیرفت. برای اختلاف ساعت سرورها فقط حاشیهٔ کوتاه و مشخصی در نظر می‌گیرم.

**Follow-up questions** #1340 بررسی issuer در JWT چه چیزی را مشخص می‌کند؟ · #1342 کلید اعتبارسنجی JWT را از کجا بگیریم؟

## 1342. JWT validation — Where should verification keys originate?

کلید اعتبارسنجی JWT را از کجا بگیریم؟

> از تنظیمات مورد اعتماد صادرکننده و کتابخانهٔ استاندارد با پشتیبانی گردش کلید.

**Follow-up questions** #1341 فرق exp و nbf در JWT چیست؟ · #1343 چرا Claimهای اضافی را از Token حذف کنیم؟

## 1343. JWT validation — Why minimize token claims?

چرا Claimهای اضافی را از Token حذف کنیم؟

> محتوای اضافی ممکنه برای دارنده خواندنی، پرحجم یا تا پایان اعتبار کهنه باشه.

**Follow-up questions** #1342 کلید اعتبارسنجی JWT را از کجا بگیریم؟ · #1341 فرق exp و nbf در JWT چیست؟

## 1344. OAuth and OIDC — OAuth or OpenID Connect?

**Scenario** یک وب‌اپ می‌خواد ورود سازمانی و دسترسی محدود به تقویم داشته باشه.

تفاوت OAuth و OpenID Connect چیست؟

> OAuth برای تفویض دسترسی و OIDC برای لایهٔ هویت و ورود روی آن است.

**Example** شناسهٔ کارمند رو با نتیجهٔ اعتبارسنجی OIDC می‌گیرم. برای خواندن تقویم از access token مخصوص API با مجوز محدود خواندن استفاده می‌کنم.

**Follow-up questions** #1345 تفاوت ID Token و Access Token چیست؟ · #1346 چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

## 1345. OAuth and OIDC — ID token or access token?

تفاوت ID Token و Access Token چیست؟

> ID token برای این است که کلاینت OIDC بداند چه کسی وارد شده. برای فراخوانی API باید access token معتبر برای همان API رو فرستاد.

**Follow-up questions** #1344 تفاوت OAuth و OpenID Connect چیست؟ · #1346 چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

## 1346. OAuth and OIDC — Why use authorization code with PKCE?

چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

> مبادلهٔ کد رو به همان کلاینت آغازکننده پیوند می‌ده. از کتابخانهٔ به‌روز استفاده می‌کنم.

**Follow-up questions** #1344 تفاوت OAuth و OpenID Connect چیست؟ · #1345 تفاوت ID Token و Access Token چیست؟

## 1347. OAuth and OIDC — Why constrain redirect URIs?

چرا Redirect URI را محدود کنیم؟

> نتیجهٔ جریان باید فقط به مقصد دقیق از پیش ثبت‌شده برگردد.

**Follow-up questions** #1344 تفاوت OAuth و OpenID Connect چیست؟ · #1346 چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

## 1348. OAuth and OIDC — What are state and nonce for?

پراپرتی‌های state و nonce چه کاربردی دارند؟

> state پاسخ رو با جریان درخواست مرتبط و nonce توکن هویت رو به احراز آغازشده پیوند می‌ده.

**Follow-up questions** #1344 تفاوت OAuth و OpenID Connect چیست؟ · #1347 چرا Redirect URI را محدود کنیم؟

## 1349. Authorization models — When does RBAC suffice?

**Scenario** مدیر شعبه فقط برای همان شعبه و تا سقف مبلغ مجاز حق تأیید دارد.

چه زمانی RBAC برای کنترل دسترسی کافی است؟

> وقتی دسترسی با نقش مشخص می‌شه RBAC کافیه. مثلاً اپراتور سفارش رو می‌خواند ولی فقط مدیر می‌تونه آن رو لغو کند.

**Follow-up questions** #1350 چه زمانی ABAC انتخاب مناسب‌تری است؟ · #1351 اصل Least Privilege چیست؟

## 1350. Authorization models — When does ABAC fit better?

چه زمانی ABAC انتخاب مناسب‌تری است؟

> وقتی ویژگی کاربر، منبع و محیط مثل شعبه و مبلغ در تصمیم دخیل‌اند.

**Follow-up questions** #1349 چه زمانی RBAC برای کنترل دسترسی کافی است؟ · #1351 اصل Least Privilege چیست؟

## 1351. Authorization models — What is least privilege?

اصل Least Privilege چیست؟

> فقط عملیات و داده و مدت دسترسی لازم برای مسئولیت مشخص رو مجاز می‌کنم.

**Follow-up questions** #1350 چه زمانی ABAC انتخاب مناسب‌تری است؟ · #1352 Deny by Default در Authorization چیست؟

## 1352. Authorization models — What does deny by default mean?

Deny by Default در Authorization چیست؟

> اگر قاعدهٔ معتبر اجازه ندهد یا تصمیم معلوم نباشه عملیات مجاز نیست.

**Follow-up questions** #1351 اصل Least Privilege چیست؟ · #1353 چرا ایجاد و تأیید عملیات حساس مالی را جدا کنیم؟

## 1353. Authorization models — Why separate approval and initiation?

چرا ایجاد و تأیید عملیات حساس مالی را جدا کنیم؟

> برای تغییر مالی پرخطر یک فرد نباید به‌تنهایی هم سازنده و هم تأییدکننده باشه.

**Follow-up questions** #1352 Deny by Default در Authorization چیست؟ · #1351 اصل Least Privilege چیست؟

## 1354. Object authorization — Why is an opaque ID insufficient?

**Scenario** کاربر در چند سازمان عضو است و امکان دریافت فاکتور PDF دارد.

چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟

> دانستن یا ندانستن شناسه جای بررسی مجوز روی خود فاکتور رو نمی‌گیره.

**Follow-up questions** #1355 Tenant Isolation را کجای سیستم بررسی کنیم؟ · #1356 چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

## 1355. Object authorization — Where do you enforce tenant isolation?

Tenant Isolation را کجای سیستم بررسی کنیم؟

> در تمام مسیرهای خواندن و نوشتن از جمله query، کش، job و دریافت فایل.

**Example** در پرس‌وجوی فاکتور، سازمان تأییدشده هم جزو شرط است. فایل خصوصی و کلید cache نیز به همان سازمان محدود می‌شن.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

**Follow-up questions** #1354 چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟ · #1356 چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

## 1356. Object authorization — How do you scope list endpoints?

چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

> پیش از Pagination و شمارش، داده رو به سازمان و سطح مجاز محدود می‌کنم.

**Follow-up questions** #1355 Tenant Isolation را کجای سیستم بررسی کنیم؟ · #1357 چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟

## 1357. Object authorization — How do you prevent excessive property exposure?

چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟

> DTO خروجی رو با فهرست مجاز فیلدهای همان نقش می‌سازم.

**Follow-up questions** #1355 Tenant Isolation را کجای سیستم بررسی کنیم؟ · #1356 چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

## 1358. Object authorization — How do you test revoked access?

چطور قطع دسترسی کاربر را تست کنیم؟

> با دادهٔ ساختگی پس از تغییر عضویت، دسترسی مجدد به فهرست و فایل باید رد شود.

**Follow-up questions** #1355 Tenant Isolation را کجای سیستم بررسی کنیم؟ · #1357 چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟

## 1359. Browser boundaries — What is an origin?

**Scenario** رابط مدیریت و API مبدأ متفاوت دارند و از کوکی نشست استفاده می‌کنن.

Origin در مرورگر چیست؟

> ترکیب scheme، نام میزبان و پورت. تفاوت هر یک مبدأ رو تغییر می‌ده.

**Follow-up questions** #1363 چه زمانی Vary: Origin بفرستیم؟ · #1360 درخواست Preflight در CORS چیست؟

## 1360. Browser boundaries — What is a preflight?

درخواست Preflight در CORS چیست؟

> مرورگر پیش از برخی درخواست‌های بین‌مبدأ با OPTIONS مجاز بودن روش و سرآیندها رو می‌پرسد.

**Follow-up questions** #1359 Origin در مرورگر چیست؟ · #1361 چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟

## 1361. Browser boundaries — Why specify explicit credentialed origins?

چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟

> برای درخواست دارای اعتبار، مبدأ مجاز باید دقیق کنترل شود و ستاره جای آن رو نمی‌گیره.

**Follow-up questions** #1360 درخواست Preflight در CORS چیست؟ · #1362 آیا CORS هویت Client API را احراز می‌کند؟

## 1362. Browser boundaries — Does CORS authenticate API clients?

آیا CORS هویت Client API را احراز می‌کند؟

> نه. سازوکار مرورگر برای دسترسی به پاسخ است. هویت و مجوز سمت سرور لازم‌اند.

**Follow-up questions** #1361 چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟ · #1363 چه زمانی Vary: Origin بفرستیم؟

## 1363. Browser boundaries — When should Vary Origin be sent?

چه زمانی Vary: Origin بفرستیم؟

> وقتی پاسخ اشتراکی بسته به Origin درخواست تغییر می‌کنه.

**Follow-up questions** #1359 Origin در مرورگر چیست؟ · #1362 آیا CORS هویت Client API را احراز می‌کند؟

## 1364. CSRF protection — When is CSRF relevant?

**Scenario** فرم ویرایش حساب با کوکی خودکار مرورگر احراز می‌شه.

CSRF چه زمانی یک خطر محسوب می‌شود؟

> وقتی مرورگر اعتبار رو خودکار همراه درخواست تغییر‌دهنده می‌فرستد.

**Follow-up questions** #1365 Anti-CSRF Token چطور محافظت می‌کند؟ · #1366 چرا GET نباید باعث تغییر وضعیت شود؟

## 1365. CSRF protection — How does an anti-CSRF token help?

Anti-CSRF Token چطور محافظت می‌کند؟

> درخواست تغییر باید مقدار معتبر مرتبط با نشست رو همراه داشته باشه و سرور آن رو کنترل کند.

**Follow-up questions** #1364 CSRF چه زمانی یک خطر محسوب می‌شود؟ · #1366 چرا GET نباید باعث تغییر وضعیت شود؟

## 1366. CSRF protection — Why keep GET free of state changes?

چرا GET نباید باعث تغییر وضعیت شود؟

> مرورگر و پیش‌خوان‌ها ممکنه بدون قصد تغییر کاربر درخواست GET ایجاد کنند.

**Follow-up questions** #1365 Anti-CSRF Token چطور محافظت می‌کند؟ · #1367 آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟

## 1367. CSRF protection — Is SameSite enough on its own?

آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟

> برای عملیات حساس آن رو با توکن مناسب یا کنترل مبدأ طبق معماری ترکیب می‌کنم.

**Follow-up questions** #1366 چرا GET نباید باعث تغییر وضعیت شود؟ · #1368 Origin درخواست را کجا بررسی کنیم؟

## 1368. CSRF protection — Where do you check request origin?

Origin درخواست را کجا بررسی کنیم؟

> در مرز مورد اعتماد سمت سرور با مقایسهٔ دقیق فهرست مبدأهای مجاز.

**Follow-up questions** #1367 آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟ · #1366 چرا GET نباید باعث تغییر وضعیت شود؟

## 1369. Output safety — Why does escaping depend on context?

**Scenario** نام و توضیحات ثبت‌شدهٔ مشتری در پنل پشتیبانی نمایش داده می‌شه.

چرا Escape کردن داده به Context خروجی وابسته است؟

> متن HTML، ویژگی و URL قواعد متفاوتی دارند و باید encoder همان زمینه استفاده شود.

**Follow-up questions** #1370 روش امن نمایش متن ساده کاربر چیست؟ · #1371 اگر کاربر نیاز به Rich Text دارد چه کنیم؟

## 1370. Output safety — What is a safe default for plain text?

روش امن نمایش متن ساده کاربر چیست؟

> نمایش به عنوان متن با سازوکار escaping فریم‌ورک یا textContent.

**Follow-up questions** #1371 اگر کاربر نیاز به Rich Text دارد چه کنیم؟ · #1369 چرا Escape کردن داده به Context خروجی وابسته است؟

## 1371. Output safety — What if users need rich text?

اگر کاربر نیاز به Rich Text دارد چه کنیم؟

> با پاک‌ساز نگهداری‌شده و سیاست مجاز محدود، HTML لازم رو پالایش می‌کنم.

**Follow-up questions** #1370 روش امن نمایش متن ساده کاربر چیست؟ · #1372 Content Security Policy چه لایه‌ای اضافه می‌کند؟

## 1372. Output safety — What does CSP add?

Content Security Policy چه لایه‌ای اضافه می‌کند؟

> منابع و شیوه‌های اجرای محتوای صفحه رو محدود می‌کنه و لایهٔ تکمیلی است.

**Follow-up questions** #1371 اگر کاربر نیاز به Rich Text دارد چه کنیم؟ · #1373 چطور لینک واردشده توسط کاربر را بررسی کنیم؟

## 1373. Output safety — How do you handle user-provided links?

چطور لینک واردشده توسط کاربر را بررسی کنیم؟

> ساختار و scheme مجاز رو اعتبارسنجی و سپس برای محل نمایش درست کدگذاری می‌کنم.

**Follow-up questions** #1372 Content Security Policy چه لایه‌ای اضافه می‌کند؟ · #1371 اگر کاربر نیاز به Rich Text دارد چه کنیم؟

## 1374. Input validation — Validation or sanitization?

**Scenario** API ساخت محصول قیمت، نام، نوع و ویژگی‌های اختیاری می‌گیره.

تفاوت Validation و Sanitization چیست؟

> اعتبارسنجی مشخص می‌کنه مثلاً تعداد سفارش عدد مثبت هست یا نه. پاک‌سازی داده رو برای مصرف مشخص تغییر می‌ده، مثل حذف قالب‌بندی غیرمجاز از یک متن غنی.

**Follow-up questions** #1376 چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟ · #1375 محدودیت حجم ورودی در کدام لایه اعمال شود؟

## 1375. Input validation — Where should size limits apply?

محدودیت حجم ورودی در کدام لایه اعمال شود؟

> قبل از پردازش پرهزینه در gateway و برنامه با سقف مناسب هر نوع درخواست.

**Follow-up questions** #1376 چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟ · #1374 تفاوت Validation و Sanitization چیست؟

## 1376. Input validation — Why allowlist writable properties?

چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟

> تا فیلدهای مدیریتی و مالکیت از ورودی عمومی به مدل ذخیره‌شونده راه نیابند.

**Example** در فرم ویرایش نام و عکس، نقش فعلی باید حتی با وجود فیلد اضافهٔ role دست‌نخورده بماند. تست رو با مقایسهٔ مقدار ذخیره‌شده می‌نویسم.

**Follow-up questions** #1375 محدودیت حجم ورودی در کدام لایه اعمال شود؟ · #1377 چطور نام ستون Sort پویا را مدیریت کنیم؟

## 1377. Input validation — How should dynamic sort fields work?

چطور نام ستون Sort پویا را مدیریت کنیم؟

> گزینهٔ عمومی رو به نام ستون و جهت ثابت از فهرست مجاز نگاشت می‌کنم.

**Follow-up questions** #1376 چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟ · #1378 چرا با وجود اعتبارسنجی برنامه Constraint دیتابیس لازم است؟

## 1378. Input validation — Why retain database constraints?

چرا با وجود اعتبارسنجی برنامه Constraint دیتابیس لازم است؟

> همهٔ نویسنده‌ها و رقابت‌های هم‌زمان الزاماً از یک اعتبارسنج برنامه عبور نمی‌کنن.

**Follow-up questions** #1376 چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟ · #1377 چطور نام ستون Sort پویا را مدیریت کنیم؟

## 1379. File safety — Why distrust a supplied MIME type?

**Scenario** متقاضی یک سند برای بررسی پشتیبانی آپلود می‌کنه.

چرا MIME Type ارسالی هنگام Upload را به‌تنهایی معتبر ندانیم؟

> نوع اعلامی به‌تنهایی محتوای واقعی رو اثبات نمی‌کنه. نوع، ساختار و سیاست مجاز رو بررسی می‌کنم.

**Follow-up questions** #1380 نام فایل ذخیره‌شده را چطور تعیین کنیم؟ · #1381 فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

## 1380. File safety — How do you choose a storage filename?

نام فایل ذخیره‌شده را چطور تعیین کنیم؟

> نام داخلی تولیدشدهٔ سرویس و metadata نمایشی جدا، بدون تکیه به مسیر ورودی.

**Follow-up questions** #1379 چرا MIME Type ارسالی هنگام Upload را به‌تنهایی معتبر ندانیم؟ · #1381 فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

## 1381. File safety — Where should unreviewed files live?

فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

> در محل خصوصی جدا از اجرای برنامه با دسترسی محدود تا پایان بررسی.

**Follow-up questions** #1380 نام فایل ذخیره‌شده را چطور تعیین کنیم؟ · #1382 چطور دسترسی به دانلود فایل را بررسی کنیم؟

## 1382. File safety — How do you authorize download?

چطور دسترسی به دانلود فایل را بررسی کنیم؟

> مجوز جاری روی سند رو بررسی و فقط در صورت نیاز نشانی محدود و زمان‌دار صادر می‌کنم.

**Follow-up questions** #1381 فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟ · #1383 چرا منابع پردازش بعد از آپلود را محدود کنیم؟

## 1383. File safety — Why bound processing after upload?

چرا منابع پردازش بعد از آپلود را محدود کنیم؟

> تبدیل و پردازش هم ممکنه حافظه و CPU زیاد مصرف کند. زمان و حجم خروجی رو محدود می‌کنم.

**Follow-up questions** #1382 چطور دسترسی به دانلود فایل را بررسی کنیم؟ · #1381 فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

## 1384. Outbound requests — Why avoid arbitrary destination URLs?

**Scenario** سرویس فاکتور از تأمین‌کنندهٔ شناخته‌شده لوگو دریافت می‌کنه.

چرا مقصد URL دلخواه برای درخواست خروجی سرویس خطرناک است؟

> مقصد رو به ارائه‌دهندهٔ مجاز و نیاز واقعی محدود می‌کنم تا سرور واسطهٔ دسترسی ناخواسته نشود.

**Follow-up questions** #1385 Egress Policy کجا کمک می‌کند؟ · #1386 چرا Redirect درخواست سمت سرور را کنترل کنیم؟

## 1385. Outbound requests — Where does egress policy help?

Egress Policy کجا کمک می‌کند؟

> در سطح شبکه ارتباط سرویس رو به مقصدها و پروتکل‌های ضروری محدود می‌کنه.

**Follow-up questions** #1384 چرا مقصد URL دلخواه برای درخواست خروجی سرویس خطرناک است؟ · #1386 چرا Redirect درخواست سمت سرور را کنترل کنیم؟

## 1386. Outbound requests — Why control redirects on server requests?

چرا Redirect درخواست سمت سرور را کنترل کنیم؟

> مقصد نهایی هم باید مشمول همان محدودیت‌های مقصد اولیه باشه.

**Follow-up questions** #1385 Egress Policy کجا کمک می‌کند؟ · #1387 فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟

## 1387. Outbound requests — What limits should a fetch have?

فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟

> مهلت اتصال و دریافت، سقف بایت و نوع محتوای مجاز.

**Follow-up questions** #1386 چرا Redirect درخواست سمت سرور را کنترل کنیم؟ · #1388 Credential سرویس خارجی را چطور مدیریت کنیم؟

## 1388. Outbound requests — How do you handle provider credentials?

Credential سرویس خارجی را چطور مدیریت کنیم؟

> فقط برای مقصد مورد اعتماد و با کمترین scope، بدون انتقال بین مقصدها یا ثبت در لاگ.

**Follow-up questions** #1387 فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟ · #1386 چرا Redirect درخواست سمت سرور را کنترل کنیم؟

## 1389. Secrets management — Why separate environment credentials?

**Scenario** چند سرویس در محیط توسعه و تولید به اعتبار بانک نیاز دارند.

چرا Credential محیط‌های توسعه و تولید جدا باشند؟

> خرابی یا دسترسی توسعه نباید به حساب تولید سرایت کند.

**Follow-up questions** #1391 چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟ · #1390 Secret برنامه از چه مسیری به سرویس برسد؟

## 1390. Secrets management — Where should application secrets be delivered?

Secret برنامه از چه مسیری به سرویس برسد؟

> از مدیر اسرار به هویت اجرای مجاز با مسیر کنترل‌شده و قابل حسابرسی.

**Follow-up questions** #1389 چرا Credential محیط‌های توسعه و تولید جدا باشند؟ · #1391 چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟

## 1391. Secrets management — Why prefer short-lived credentials?

چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟

> پنجرهٔ استفادهٔ ناخواسته و نیاز به نگهداری اعتبار ثابت رو کم می‌کنه.

**Follow-up questions** #1389 چرا Credential محیط‌های توسعه و تولید جدا باشند؟ · #1390 Secret برنامه از چه مسیری به سرویس برسد؟

## 1392. Secrets management — What is the first response to a disclosed key?

اولین اقدام هنگام لو رفتن یک کلید دسترسی چیست؟

> مطابق برنامهٔ رخداد اعتبار رو لغو یا جایگزین، دامنهٔ اثر رو بررسی و شواهد رو حفظ می‌کنم.

**Follow-up questions** #1391 چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟ · #1393 چطور موفق بودن Rotation را تأیید کنیم؟

## 1393. Secrets management — How do you verify rotation?

چطور موفق بودن Rotation را تأیید کنیم؟

> سلامت سرویس با نسخهٔ تازه و توقف مصرف اعتبار قبلی رو پیش از پایان تغییر تأیید می‌کنم.

**Follow-up questions** #1392 اولین اقدام هنگام لو رفتن یک کلید دسترسی چیست؟ · #1391 چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟

## 1394. Security logging — What belongs in an audit event?

**Scenario** برای تغییر نقش مدیر باید بعداً بتوان مسیر تصمیم رو بازسازی کرد.

در Audit Event چه اطلاعاتی ثبت کنیم؟

> عامل، عملیات، منبع، زمان، نتیجه و شناسهٔ ارتباطی با حداقل دادهٔ لازم.

**Follow-up questions** #1395 چرا همه Headerهای درخواست را ذخیره نکنیم؟ · #1396 چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

## 1395. Security logging — Why avoid complete request headers?

چرا همه Headerهای درخواست را ذخیره نکنیم؟

> سرآیند ممکنه شامل کوکی و توکن دسترسی باشه. فقط موارد مجاز ثبت می‌شن.

**Follow-up questions** #1394 در Audit Event چه اطلاعاتی ثبت کنیم؟ · #1396 چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

## 1396. Security logging — How do you preserve log integrity?

چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

> مسیر ثبت مستقل، کنترل تغییر، دسترسی محدود و نگهداری متناسب با نیاز حسابرسی.

**Follow-up questions** #1395 چرا همه Headerهای درخواست را ذخیره نکنیم؟ · #1397 چه رویدادی باید هشدار امنیتی ایجاد کند؟

## 1397. Security logging — What should trigger an alert?

چه رویدادی باید هشدار امنیتی ایجاد کند؟

> تغییر نقش حساس غیرمنتظره یا الگوی غیرعادی شکست مجوز همراه زمینهٔ کافی برای اقدام.

**Follow-up questions** #1396 چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟ · #1398 چرا ساعت سرویس‌ها را همگام کنیم؟

## 1398. Security logging — Why synchronize clocks?

چرا ساعت سرویس‌ها را همگام کنیم؟

> تا بتوان ترتیب رخدادهای چند سرویس رو با شناسهٔ مشترک و زمان قابل مقایسه بازسازی کرد.

**Follow-up questions** #1397 چه رویدادی باید هشدار امنیتی ایجاد کند؟ · #1396 چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

## 1399. Supply chain — What does a lockfile guarantee?

**Scenario** کتابخانهٔ پرکاربرد پروژه به‌روزرسانی اصلاحی دریافت کرده است.

Lockfile چه چیزی را تضمین می‌کند؟

> نسخه‌های حل‌شده رو برای نصب قابل تکرار مشخص می‌کنه. تضمین امنیت همهٔ بسته‌ها نیست.

**Follow-up questions** #1400 SBOM چیست؟ · #1401 چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

## 1400. Supply chain — What is an SBOM?

SBOM چیست؟

> فهرست اجزا و نسخه‌های موجود در خروجی برای شناسایی سریع وابستگی تحت تأثیر.

**Follow-up questions** #1399 Lockfile چه چیزی را تضمین می‌کند؟ · #1401 چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

## 1401. Supply chain — How do you prioritize a dependency fix?

چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

> قرارگیری در مسیر واقعی، سطح اثر، دسترسی، اطلاعیهٔ رسمی و امکان اصلاح رو می‌سنجم.

**Follow-up questions** #1400 SBOM چیست؟ · #1402 چرا سطح دسترسی CI را محدود کنیم؟

## 1402. Supply chain — Why isolate CI permissions?

چرا سطح دسترسی CI را محدود کنیم؟

> وظیفهٔ تست نباید به انتشار تولید یا اعتبار عملیاتی غیرضروری دسترسی داشته باشه.

**Follow-up questions** #1401 چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟ · #1403 چطور Image اصلاح‌شده امنیتی را منتشر کنیم؟

## 1403. Supply chain — How do you ship a patched image?

چطور Image اصلاح‌شده امنیتی را منتشر کنیم؟

> ساخت دوباره از نسخهٔ اصلاح‌شده، تست، بررسی artifact و انتشار تدریجی با مسیر بازگشت.

**Follow-up questions** #1402 چرا سطح دسترسی CI را محدود کنیم؟ · #1401 چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

## 1404. Threat modeling — What is a trust boundary?

**Scenario** قبل از عرضهٔ سرویس پرداخت، تیم مرز مرورگر، API، صف و بانک رو بازبینی می‌کنه.

Trust Boundary چیست؟

> نقطه‌ای که بین دو طرف با سطح اعتماد متفاوت داده منتقل و نیاز به کنترل ایجاد می‌شه.

**Follow-up questions** #1405 در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟ · #1406 چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

## 1405. Threat modeling — Which assets need explicit protection?

در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟

> اعتبار، دادهٔ شخصی، صحت مبلغ و وضعیت پرداخت و دسترس‌پذیری مسیر اصلی.

**Follow-up questions** #1404 Trust Boundary چیست؟ · #1406 چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

## 1406. Threat modeling — How do you prioritize controls?

چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

> بر اساس احتمال، پیامد برای کاربر و پوشش موجود، ابتدا خطرهای پراثر و قابل اقدام رو می‌گیرم.

**Follow-up questions** #1405 در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟ · #1407 چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟

## 1407. Threat modeling — How do you verify a control in CI?

چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟

> برای نقش و دادهٔ نمونه، رفتار مجاز و رد مورد غیرمجاز رو در آزمون مستقل ثبت می‌کنم.

**Follow-up questions** #1406 چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟ · #1408 Residual Risk چیست؟

## 1408. Threat modeling — What is residual risk?

Residual Risk چیست؟

> بخشی از خطر که پس از کنترل‌ها باقی مانده و باید صاحب تصمیم، دلیل و زمان بازبینی داشته باشه.

**Follow-up questions** #1407 چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟ · #1406 چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

## 1610. What is the difference between Authentication and Authorization?

فرق Authentication و Authorization چیست؟

> Authentication هویت کاربر را تأیید می‌کند، درحالی‌که Authorization مشخص می‌کند کاربر پس از احراز هویت اجازه انجام چه عملیات و دسترسی به چه منابعی را دارد. مثلاً Login موفق به معنی مجاز بودن کاربر برای مشاهده تمام اسناد نیست. بررسی Authorization باید در سمت Backend و متناسب با منبع و عملیات انجام شود.

**Follow-up questions** #1630 What is Multi-Factor Authentication? · #1631 What is Role-Based Access Control?

**کلیدواژه‌ها** Authentication Authorization Identity Access Control Permissions

---

## 1611. What is the difference between Encryption, Hashing, and Encoding?

فرق Encryption و Hashing و Encoding چیست؟

> Encryption داده را با استفاده از کلید به فرمتی غیرقابل خواندن تبدیل می‌کند و امکان بازیابی آن با کلید مناسب وجود دارد. Hashing یک تبدیل یک‌طرفه است و برای ذخیره پسورد از الگوریتم‌هایی مانند Argon2 استفاده می‌کنیم. Encoding صرفاً تغییر فرمت داده برای انتقال یا ذخیره‌سازی است و هدف امنیتی ندارد؛ مانند Base64.

**Follow-up questions** #1632 What is AES-GCM? · #1633 What is a Digital Signature?

**کلیدواژه‌ها** Encryption Hashing Encoding AES Argon2 Base64

---

## 1612. What is SQL Injection and how can you prevent it?

حمله SQL Injection چیست و چگونه از آن جلوگیری می‌کنید؟

> SQL Injection زمانی اتفاق می‌افتد که ورودی کنترل‌نشده کاربر وارد ساختار Query شود و مهاجم بتواند منطق اجرای SQL را تغییر دهد. مهم‌ترین راهکار جلوگیری، استفاده از Parameterized Queries و Prepared Statements است. همچنین باید سطح دسترسی Database User را محدود کنیم و از ساخت Query با String Concatenation اجتناب کنیم.

**Follow-up questions** #1634 What are Prepared Statements? · #1635 Can ORM completely prevent SQL Injection?

**کلیدواژه‌ها** SQL Injection Parameterized Query Prepared Statement ORM Database

---

## 1613. What is Cross-Site Scripting (XSS)?

حمله XSS چیست و چه انواعی دارد؟

> XSS آسیب‌پذیری‌ای است که مهاجم از طریق آن می‌تواند اسکریپت مخرب را در مرورگر قربانی اجرا کند. سه نوع اصلی آن Stored XSS، Reflected XSS و DOM-based XSS هستند. برای جلوگیری باید از Output Encoding، Sanitization، Content Security Policy و روش‌های امن نمایش داده استفاده کنیم. در React خروجی معمولی JSX به‌صورت پیش‌فرض Escape می‌شود، اما استفاده ناامن از dangerouslySetInnerHTML همچنان می‌تواند خطرناک باشد.

**Follow-up questions** #1636 What is Content Security Policy? · #1637 What is the difference between XSS and CSRF?

**کلیدواژه‌ها** XSS Stored Reflected DOM CSP Sanitization

---

## 1614. What is Cross-Site Request Forgery (CSRF)?

حمله CSRF چیست و چگونه از آن جلوگیری می‌کنید؟

> CSRF حمله‌ای است که در آن مهاجم کاربر احراز هویت‌شده را فریب می‌دهد تا بدون اطلاع خودش درخواستی به یک سرویس ارسال کند. این حمله معمولاً زمانی خطرناک است که مرورگر اعتبارنامه‌هایی مانند Cookie را به‌صورت خودکار همراه درخواست ارسال کند. برای جلوگیری از آن می‌توان از CSRF Token، تنظیم SameSite برای Cookie و بررسی Origin استفاده کرد. HttpOnly به‌تنهایی جلوی CSRF را نمی‌گیرد.

**Follow-up questions** #1638 What is the SameSite Cookie attribute? · #1639 Why does HttpOnly not prevent CSRF?

**کلیدواژه‌ها** CSRF Cookie SameSite Origin CSRF Token

---

## 1615. How does JWT work and how does it differ from Session-based Authentication?

JWT چگونه کار می‌کند و چه تفاوتی با Session دارد؟

> JWT ساختاری برای انتقال Claims بین دو طرف است و از سه بخش Header، Payload و Signature تشکیل می‌شود. سرور با بررسی Signature و Claims اعتبار Token را تأیید می‌کند. در Session-based Authentication وضعیت نشست معمولاً سمت سرور نگهداری می‌شود، اما JWT می‌تواند بدون نگهداری Session در هر درخواست اعتبارسنجی شود. بااین‌حال ابطال فوری JWT نیازمند مکانیزم تکمیلی است و JWT همیشه انتخاب بهتری نسبت به Session نیست.

**Follow-up questions** #1640 What is JWT Signature Validation? · #1641 How can you revoke a JWT?

**کلیدواژه‌ها** JWT Session Stateless Claims Signature Authentication

---

## 1616. What is the difference between Access Token and Refresh Token?

تفاوت Access Token و Refresh Token چیست؟

> Access Token برای دسترسی به APIها استفاده می‌شود و معمولاً عمر کوتاهی دارد. Refresh Token برای دریافت Access Token جدید استفاده می‌شود و معمولاً اعتبار طولانی‌تری دارد. برای امنیت بیشتر باید Refresh Token را به‌صورت امن نگهداری کنیم، از Rotation استفاده کنیم و امکان Revoke کردن آن را فراهم کنیم. همچنین باید استفاده مجدد از Token باطل‌شده را شناسایی کنیم.

**Follow-up questions** #1642 What is Refresh Token Rotation? · #1643 How do you detect Refresh Token Reuse?

**کلیدواژه‌ها** Access Token Refresh Token Rotation Revoke Token Expiration

---

## 1617. What is the difference between RBAC, ABAC, and ACL?

تفاوت RBAC و ABAC و ACL چیست؟

> RBAC دسترسی را بر اساس نقش کاربر تعیین می‌کند. ABAC بر اساس ویژگی‌های کاربر، منبع، عملیات و شرایط محیطی تصمیم‌گیری می‌کند. ACL نیز برای هر منبع، لیستی از کاربران یا گروه‌ها و مجوزهای آن‌ها نگهداری می‌کند. در یک سامانه مدیریت اسناد می‌توان از RBAC برای مجوزهای کلی و ABAC برای بررسی مالکیت، سازمان و وضعیت سند استفاده کرد.

**Follow-up questions** #1644 What is Policy-Based Access Control? · #1645 How would you implement Authorization in a multi-tenant system?

**کلیدواژه‌ها** RBAC ABAC ACL Policy Authorization Multi-Tenancy

---

## 1618. What is the Principle of Least Privilege?

اصل حداقل سطح دسترسی چیست؟

> این اصل بیان می‌کند هر کاربر، سرویس یا پردازش باید فقط به حداقل منابع و مجوزهای موردنیاز برای انجام وظیفه خود دسترسی داشته باشد. مثلاً سرویس Document نباید دسترسی کامل به دیتابیس Payment داشته باشد. این اصل را می‌توان با Database Permissions، Kubernetes RBAC، Service Account و Network Policies پیاده‌سازی کرد.

**Follow-up questions** #1646 What is Privilege Escalation? · #1647 How does Least Privilege reduce the Blast Radius?

**کلیدواژه‌ها** Least Privilege RBAC Service Account IAM Blast Radius

---

## 1619. Why is using SHA256 for password storage insecure?

چرا استفاده از SHA256 برای ذخیره پسورد ناامن است؟

> SHA256 یک الگوریتم Hash سریع و عمومی است. این سرعت باعث می‌شود مهاجم بتواند تعداد زیادی Hash را برای حدس زدن پسوردها محاسبه کند. برای ذخیره پسورد بهتر است از الگوریتم‌های اختصاصی مانند Argon2id، bcrypt یا scrypt استفاده کنیم. Salt برای هر پسورد مقدار تصادفی و منحصربه‌فردی ایجاد می‌کند و Pepper یک مقدار محرمانه اضافی است که باید جدا از دیتابیس نگهداری شود.

**Follow-up questions** #1648 What is Salt and Pepper? · #1649 What is the difference between bcrypt and Argon2?

**کلیدواژه‌ها** SHA256 Argon2 bcrypt Salt Pepper Password Hashing

---

## 1620. What is Broken Access Control?

آسیب‌پذیری Broken Access Control چیست؟

> زمانی اتفاق می‌افتد که سیستم نتواند مجوزهای دسترسی کاربران را به‌درستی کنترل کند. مثلاً کاربر A با تغییر شناسه سند در URL بتواند سند کاربر B را مشاهده کند. این حالت یکی از نمونه‌های IDOR است. برای جلوگیری باید مالکیت منبع و مجوز کاربر در Backend بررسی شود. استفاده از UUID به‌تنهایی مشکل را حل نمی‌کند.

**Follow-up questions** #1650 What is IDOR? · #1651 What is Horizontal and Vertical Privilege Escalation?

**کلیدواژه‌ها** Broken Access Control IDOR Ownership Authorization

---

## 1621. What is Rate Limiting and how does it differ from Throttling?

Rate Limiting چیست و چه تفاوتی با Throttling دارد؟

> Rate Limiting تعداد درخواست‌های مجاز را در یک بازه زمانی مشخص محدود می‌کند. Throttling نرخ پردازش یا ارسال درخواست‌ها را کنترل می‌کند و می‌تواند باعث تأخیر یا کاهش سرعت پردازش شود. در معماری Distributed باید از یک منبع مشترک مانند Redis استفاده کنیم تا محدودیت بین تمام Instanceها هماهنگ باشد. الگوریتم‌هایی مانند Token Bucket و Sliding Window برای این کار استفاده می‌شوند.

**Follow-up questions** #1652 What is Token Bucket Algorithm? · #1653 How do you implement Distributed Rate Limiting with Redis?

**کلیدواژه‌ها** Rate Limiting Throttling Redis Token Bucket Sliding Window

---

## 1622. What is CORS and does it protect against server-side attacks?

CORS چیست و آیا جلوی حملات سمت سرور را می‌گیرد؟

> CORS مکانیزمی مبتنی بر HTTP Header است که مشخص می‌کند مرورگر اجازه دارد پاسخ درخواست‌های Cross-Origin را در اختیار JavaScript قرار دهد یا خیر. این مکانیزم مبتنی بر Same-Origin Policy است و به‌تنهایی ابزار کنترل دسترسی Backend محسوب نمی‌شود. حتی با تنظیم صحیح CORS باید Authentication و Authorization مستقل از آن در سمت سرور انجام شوند.

**Follow-up questions** #1654 What is Same-Origin Policy? · #1655 What is a CORS Preflight Request?

**کلیدواژه‌ها** CORS SOP Origin Preflight HTTP Headers

---

## 1623. What is Server-Side Request Forgery (SSRF)?

حمله SSRF چیست؟

> SSRF زمانی اتفاق می‌افتد که مهاجم بتواند Backend را وادار کند به URL یا منابعی درخواست ارسال کند که نباید به آن‌ها دسترسی داشته باشد. مثلاً یک API دریافت URL می‌تواند برای دسترسی به سرویس‌های داخلی یا Metadata زیرساخت مورد سوءاستفاده قرار بگیرد. برای جلوگیری باید از Allowlist، اعتبارسنجی مقصد، مسدود کردن IPهای خصوصی و محدود کردن Egress Network استفاده کنیم.

**Follow-up questions** #1656 What is DNS Rebinding? · #1657 How can Network Policies prevent SSRF?

**کلیدواژه‌ها** SSRF URL Validation DNS Rebinding Egress Allowlist

---

## 1624. How does TLS protect data in transit?

TLS چگونه از اطلاعات در حال انتقال محافظت می‌کند؟

> TLS پروتکلی برای ایجاد ارتباط امن بین دو سیستم است و سه ویژگی اصلی محرمانگی، یکپارچگی و احراز هویت را فراهم می‌کند. در TLS Handshake طرفین پارامترهای ارتباط و کلیدهای موردنیاز را توافق می‌کنند. Certificate نیز برای تأیید هویت سرور استفاده می‌شود. HTTPS در واقع پروتکل HTTP است که روی TLS اجرا می‌شود.

**Follow-up questions** #1658 What happens during TLS Handshake? · #1659 What is the role of Certificate Authority?

**کلیدواژه‌ها** TLS HTTPS Handshake Certificate CA Encryption

---

## 1625. What is a Man-in-the-Middle (MITM) attack?

حمله MITM چیست؟

> MITM زمانی اتفاق می‌افتد که مهاجم بتواند در مسیر ارتباط دو طرف قرار بگیرد و اطلاعات را شنود یا دست‌کاری کند. استفاده از TLS معتبر، بررسی Certificate، فعال‌سازی HSTS و جلوگیری از اتصال به Certificateهای نامعتبر از راهکارهای مقابله هستند. اگر کلاینت Certificate را به‌درستی اعتبارسنجی نکند، حتی استفاده از TLS هم ممکن است در برابر برخی حملات بی‌اثر شود.

**Follow-up questions** #1660 What is HSTS? · #1661 What is Certificate Pinning?

**کلیدواژه‌ها** MITM TLS HSTS Certificate Validation Certificate Pinning

---

## 1626. What is Secrets Management?

مدیریت اطلاعات محرمانه چیست؟

> Secrets Management فرآیند ذخیره‌سازی، دسترسی، چرخش و مدیریت اطلاعات حساس مانند API Key، Password و Private Key است. قرار دادن این اطلاعات در Git خطرناک است، چون ممکن است حتی بعد از حذف فایل در تاریخچه Repository باقی بمانند. بهتر است از ابزارهایی مانند Vault یا Secret Manager استفاده کنیم و دسترسی به Secretها را محدود و قابل Audit کنیم.

**Follow-up questions** #1662 What is Secret Rotation? · #1663 How do Kubernetes Secrets work?

**کلیدواژه‌ها** Secrets Management Vault Secret Rotation Kubernetes IAM

---

## 1627. How do you prevent lateral movement after a Kubernetes service is compromised?

اگر یکی از سرویس‌های Kubernetes مورد نفوذ قرار بگیرد، چگونه از گسترش حمله جلوگیری می‌کنید؟

> هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement است. برای این کار از Network Policies جهت محدود کردن ارتباط Podها، RBAC برای محدود کردن مجوزها، Service Account مجزا برای هر سرویس و Secret Management برای محافظت از اطلاعات حساس استفاده می‌کنیم. همچنین اجرای Container با کاربر غیر Root، حذف Capabilities غیرضروری و استفاده از mTLS برای ارتباط سرویس‌ها اهمیت دارد.

**Follow-up questions** #1664 What is Kubernetes RBAC? · #1665 What is Network Segmentation?

**کلیدواژه‌ها** Kubernetes Security Network Policy RBAC mTLS Blast Radius

---

## 1628. What is the difference between Vulnerability, Threat, and Risk?

تفاوت Vulnerability و Threat و Risk چیست؟

> Vulnerability یک ضعف یا آسیب‌پذیری در سیستم است. Threat عامل یا شرایطی است که می‌تواند از این ضعف سوءاستفاده کند. Risk احتمال وقوع یک اتفاق نامطلوب همراه با میزان تأثیر آن است. مثلاً SQL Injection یک Vulnerability است، مهاجمی که قصد سوءاستفاده از آن را دارد Threat محسوب می‌شود و احتمال افشای اطلاعات مشتریان Risk است.

**Follow-up questions** #1666 What is CVSS? · #1667 How do you prioritize security risks?

**کلیدواژه‌ها** Vulnerability Threat Risk CVSS Impact Likelihood

---

## 1629. How would you prevent privilege escalation after an account compromise?

اگر یک حساب کاربری مورد نفوذ قرار بگیرد، چگونه از گسترش نفوذ جلوگیری می‌کنید؟

> ابتدا باید دامنه نفوذ و فعالیت‌های مشکوک را شناسایی کنیم و در صورت نیاز حساب، Session و Tokenهای مربوطه را مسدود یا باطل کنیم. سپس با استفاده از Least Privilege، Authorization، MFA، Network Segmentation و Audit Logging از گسترش دسترسی جلوگیری می‌کنیم. همچنین باید امکان تشخیص رفتار غیرعادی و اجرای Incident Response را فراهم کنیم. هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement است.

**Follow-up questions** #1668 What is Defense in Depth? · #1669 What is Zero Trust Architecture?

**کلیدواژه‌ها** Privilege Escalation Defense in Depth Zero Trust Incident Response Audit Logging

---

برای مطالعهٔ بیشتر · [REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Passwords](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [File uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

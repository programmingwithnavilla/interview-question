# Web Security

## 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

> ورود درست فقط مشخص می‌کند کاربر کیست. اینکه همین کاربر حق دیدن فاکتور شمارهٔ ۴۲ را دارد تصمیم جداگانه‌ای است. اولی احراز هویت و دومی کنترل دسترسی است.

در GET سفارش، شناسهٔ کاربر و tenant را از هویت معتبر می‌گیرم و دسترسی به همان سفارش را می‌سنجم. برای کاربر دیگر تست عدم دسترسی می‌نویسم.

**کلیدواژه‌ها** authn authz احراز هویت مجوز RBAC ABAC IDOR BOLA

## 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

> صرف اینکه payload را می‌توانم بخوانم دلیل معتبر بودن JWT نیست. با کتابخانهٔ استاندارد امضا، الگوریتم مجاز، صادرکننده، مخاطب و زمان اعتبار را بررسی می‌کنم. دادهٔ محرمانه را هم داخل payload معمولی نمی‌گذارم.

برای خروج کاربر، نشست تمدید را باطل می‌کنم. اگر لغو آنی access لازم است، بررسی وضعیت نشست یا فهرست ابطال هم نیاز است. فقط decode کردن اعتبارسنجی نیست.

**کلیدواژه‌ها** access refresh token session revoke توکن انقضا امضا

## 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

> CORS مشخص می‌کند کد مرورگر از کدام مبدأ اجازهٔ خواندن پاسخ را دارد. در CSRF مرورگر کاربر بدون قصد او درخواست معتبر می‌فرستد. در XSS کد ناخواسته در خود صفحه اجرا می‌شود. این سه مسئله کنترل‌های متفاوتی می‌خواهند.

برای نشست کوکی‌محور از Secure و HttpOnly، SameSite متناسب و کنترل CSRF استفاده می‌کنم. برای XSS رمزگذاری متناسب خروجی و سیاست CSP لایهٔ دفاعی‌اند. CORS جای کنترل دسترسی API نیست.

**کلیدواژه‌ها** same origin cookie httponly samesite csrf token مرورگر

## 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

> برای بررسی رمز نیازی ندارم متن اصلی را پس بگیرم. با کتابخانهٔ معتبر مخصوص گذرواژه مثل Argon2id و salt تصادفی جدا برای هر ثبت، هش را نگه می‌دارم. هزینهٔ محاسبه را روی سخت‌افزار سرویس تنظیم می‌کنم.

اگر هزینهٔ مناسب با زمان تغییر کرد، در ورود موفق بعدی rehash می‌کنم. رمز خام، توکن و اطلاعات حساس را لاگ نمی‌کنم.

**کلیدواژه‌ها** password hashing salt argon2id bcrypt پسورد هش

## 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

> مقدار فیلترها را با پارامتر به کوئری می‌دهم. برای نام ستون sort از قبل مشخص می‌کنم مثلاً فقط date و amount به کدام ستون‌ها نگاشت شوند. اگر رشتهٔ SQL را از ورودی خام بسازیم، داشتن ORM به‌تنهایی محافظت نمی‌کند.

در گزارش سفارش‌ها فقط گزینه‌های زمان و مبلغ را به نام ستون‌های ثابت نگاشت می‌کنم. استفاده از ORM با رشتهٔ SQL ساخته‌شده از ورودی خام همچنان خطرناک است.

**کلیدواژه‌ها** parameterized query bind allowlist تزریق اس کیو ال

## 1314. Authentication design — When should you require step-up authentication?

**Scenario** حساب کاربر عادی و مدیر مالی سطح خطر متفاوت دارند.

چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟

> برای تغییر حساس مثل تغییر حساب تسویه، تازگی هویت و عامل قوی‌تر می‌خواهم.

## 1315. Authentication design — What makes factors independent?

چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟

> دو عامل از دسته‌های مستقل مثل دانش و مالکیت باشند. دو رمز هر دو دانش‌اند.

## 1316. Authentication design — Why support phishing-resistant sign-in?

چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

> اعتبارنامهٔ وابسته به مبدأ مانند passkey خطر استفاده از اعتبار در مبدأ دیگر را کاهش می‌دهد.

## 1317. Authentication design — Why protect account recovery equally?

چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟

> بازیابی ضعیف می‌تواند تمام تضمین ورود معمول را از بین ببرد.

## 1318. Authentication design — How do you measure login reliability?

چطور قابل اعتماد بودن فرایند ورود را اندازه بگیریم؟

> نرخ موفقیت، تأخیر و خطای روش‌های مجاز را بدون ثبت اعتبارنامه می‌سنجم.

## 1319. Password handling — Why hash instead of reversible storage?

**Scenario** تیم سیاست تازهٔ ذخیره و بازیابی گذرواژه را طراحی می‌کند.

چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟

> برای بررسی گذرواژه نیازی به بازگرداندن متن اصلی نیست. کتابخانهٔ مخصوص گذرواژه را استفاده می‌کنم.

## 1320. Password handling — What is a salt for?

Salt در هش گذرواژه چه کاربردی دارد؟

> مقدار تصادفی یکتای هر ثبت باعث می‌شود گذرواژهٔ برابر نمایش ذخیره‌شدهٔ یکسان نداشته باشد.

## 1321. Password handling — How do you upgrade password settings?

چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

> پس از احراز موفق، کتابخانه نیاز به بازثبت با پارامترهای تازه را بررسی می‌کند.

## 1322. Password handling — Why allow password managers?

چرا استفاده از Password Manager را پشتیبانی کنیم؟

> تولید و ورود گذرواژه‌های قوی و متمایز را برای هر سرویس ساده می‌کنند.

## 1323. Password handling — What should never enter telemetry?

چه اطلاعاتی هرگز در Telemetry احراز هویت ثبت نشوند؟

> گذرواژه، کد ورود، توکن نشست و بدنهٔ خام فرم ورود.

## 1324. Account recovery — Why use a generic reset response?

**Scenario** کاربر درخواست بازنشانی رمز می‌دهد و ایمیل چند دقیقه دیر می‌رسد.

چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟

> نشانی ثبت‌شده و ثبت‌نشده را با نتیجهٔ ظاهری مشابه پاسخ می‌دهم تا عضویت افراد افشا نشود.

## 1325. Account recovery — What should a reset token be bound to?

Reset Token به چه اطلاعاتی وابسته باشد؟

> کاربر مشخص، هدف بازنشانی، انقضای کوتاه و مصرف یک‌باره.

## 1326. Account recovery — How do you enforce one-time use?

چطور استفاده یک‌باره از Reset Token را تضمین کنیم؟

> مصرف توکن و تغییر اعتبار را در عملیات اتمیک با شرط مصرف‌نشده ثبت می‌کنم.

## 1327. Account recovery — What happens to active sessions?

بعد از تغییر رمز با نشست‌های فعال چه کنیم؟

> طبق خطر، نشست‌های قبلی را باطل و به صاحب حساب اطلاع مستقل می‌دهم.

## 1328. Account recovery — Why rate-limit reset delivery?

چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

> اگر ارسال پیام بازیابی سقف نداشته باشد، ممکن است صندوق کاربر پر از پیام ناخواسته شود و سهمیهٔ ارسال بقیه هم مصرف شود.

## 1329. Session cookies — What does HttpOnly protect?

**Scenario** سامانهٔ وب روی HTTPS نشست خود را در کوکی نگه می‌دارد.

پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟

> دسترسی مستقیم اسکریپت صفحه به مقدار کوکی را محدود می‌کند. جلوی تمام اثرهای XSS را نمی‌گیرد.

**Example** مثلاً برای نشست وب با سیاست متناسب می‌توان کوکی زیر را تنظیم کرد. HttpOnly مانع ارسال خودکار کوکی همراه درخواست نیست.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

## 1330. Session cookies — What does Secure enforce?

پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟

> مرورگر کوکی را فقط روی اتصال امن مشمول قواعد آن ارسال می‌کند.

## 1331. Session cookies — What does SameSite control?

SameSite چه رفتاری را کنترل می‌کند؟

> ارسال کوکی در درخواست‌های بین‌سایتی را بر اساس سیاست انتخابی محدود می‌کند.

## 1332. Session cookies — Why regenerate a session ID after login?

چرا بعد از Login شناسه Session را عوض کنیم؟

> نشست معتبر جدید را از شناسهٔ پیش از احراز جدا می‌کند.

## 1333. Session cookies — Absolute timeout or idle timeout?

تفاوت Absolute Timeout و Idle Timeout در Session چیست؟

> idle timeout بعد از مدتی بی‌فعالیتی نشست را می‌بندد. absolute timeout حتی اگر کاربر همچنان فعال باشد، برای عمر کل نشست سقف می‌گذارد.

## 1334. Token lifecycle — Why separate access and refresh tokens?

**Scenario** برنامهٔ موبایل access کوتاه و refresh بلندتر دارد.

چرا Access Token و Refresh Token را جدا کنیم؟

> توکن دارای کاربرد روزمره عمر محدود دارد و اعتبار تمدید فقط به مسیر مربوط ارائه می‌شود.

## 1335. Token lifecycle — What is refresh rotation?

Refresh Token Rotation چیست؟

> پس از تمدید، اعتبار تازه صادر و قبلی در ذخیره‌سازی کنترل‌شده از اعتبار خارج می‌شود.

**Example** برای دو درخواست هم‌زمان موبایل فقط یک تمدید انجام می‌دهم و نتیجه را به هر دو درخواست می‌رسانم تا تلاش مجدد با اعتبار قدیمی باعث خروج اشتباهی کاربر نشود.

## 1336. Token lifecycle — What if a rotated token reappears?

اگر Refresh Token قبلی دوباره استفاده شد چه کنیم؟

> طبق سیاست تشخیص استفادهٔ مجدد خانوادهٔ نشست را تعلیق و احراز دوباره درخواست می‌کنم.

## 1337. Token lifecycle — How do concurrent refresh requests interact?

چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

> در کلاینت تمدید را یکپارچه و در سرور تغییر وضعیت را اتمیک می‌کنم تا مسابقه رخ ندهد.

## 1338. Token lifecycle — Where should mobile credentials live?

Credential اپ موبایل را کجا نگه داریم؟

> در فضای امن فراهم‌شدهٔ سیستم‌عامل با حداقل عمر و دسترسی لازم.

## 1339. JWT validation — Why validate audience?

**Scenario** دو سرویس داخلی از یک صادرکننده توکن می‌گیرند ولی مخاطب‌های متفاوت دارند.

چرا Claim مربوط به audience در JWT را بررسی کنیم؟

> توکن معتبر برای سرویس دیگر نباید دسترسی به API فعلی ایجاد کند.

## 1340. JWT validation — What does issuer validation establish?

بررسی issuer در JWT چه چیزی را مشخص می‌کند؟

> اعتماد به صادرکنندهٔ پیکربندی‌شده و تطابق دقیق هویت آن.

## 1341. JWT validation — How do exp and nbf differ?

فرق exp و nbf در JWT چیست؟

> exp پایان اعتبار توکن است و nbf می‌گوید از چه زمانی می‌توان آن را پذیرفت. برای اختلاف ساعت سرورها فقط حاشیهٔ کوتاه و مشخصی در نظر می‌گیرم.

## 1342. JWT validation — Where should verification keys originate?

کلید اعتبارسنجی JWT را از کجا بگیریم؟

> از تنظیمات مورد اعتماد صادرکننده و کتابخانهٔ استاندارد با پشتیبانی گردش کلید.

## 1343. JWT validation — Why minimize token claims?

چرا Claimهای اضافی را از Token حذف کنیم؟

> محتوای اضافی ممکن است برای دارنده خواندنی، پرحجم یا تا پایان اعتبار کهنه باشد.

## 1344. OAuth and OIDC — OAuth or OpenID Connect?

**Scenario** یک وب‌اپ می‌خواهد ورود سازمانی و دسترسی محدود به تقویم داشته باشد.

تفاوت OAuth و OpenID Connect چیست؟

> OAuth برای تفویض دسترسی و OIDC برای لایهٔ هویت و ورود روی آن است.

**Example** شناسهٔ کارمند را با نتیجهٔ اعتبارسنجی OIDC می‌گیرم. برای خواندن تقویم از access token مخصوص API با مجوز محدود خواندن استفاده می‌کنم.

## 1345. OAuth and OIDC — ID token or access token?

تفاوت ID Token و Access Token چیست؟

> ID token برای این است که کلاینت OIDC بداند چه کسی وارد شده. برای فراخوانی API باید access token معتبر برای همان API را فرستاد.

## 1346. OAuth and OIDC — Why use authorization code with PKCE?

چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

> مبادلهٔ کد را به همان کلاینت آغازکننده پیوند می‌دهد. از کتابخانهٔ به‌روز استفاده می‌کنم.

## 1347. OAuth and OIDC — Why constrain redirect URIs?

چرا Redirect URI را محدود کنیم؟

> نتیجهٔ جریان باید فقط به مقصد دقیق از پیش ثبت‌شده برگردد.

## 1348. OAuth and OIDC — What are state and nonce for?

پراپرتی‌های state و nonce چه کاربردی دارند؟

> state پاسخ را با جریان درخواست مرتبط و nonce توکن هویت را به احراز آغازشده پیوند می‌دهد.

## 1349. Authorization models — When does RBAC suffice?

**Scenario** مدیر شعبه فقط برای همان شعبه و تا سقف مبلغ مجاز حق تأیید دارد.

چه زمانی RBAC برای کنترل دسترسی کافی است؟

> وقتی دسترسی با نقش مشخص می‌شود RBAC کافی است. مثلاً اپراتور سفارش را می‌خواند ولی فقط مدیر می‌تواند آن را لغو کند.

## 1350. Authorization models — When does ABAC fit better?

چه زمانی ABAC انتخاب مناسب‌تری است؟

> وقتی ویژگی کاربر، منبع و محیط مثل شعبه و مبلغ در تصمیم دخیل‌اند.

## 1351. Authorization models — What is least privilege?

اصل Least Privilege چیست؟

> فقط عملیات و داده و مدت دسترسی لازم برای مسئولیت مشخص را مجاز می‌کنم.

## 1352. Authorization models — What does deny by default mean?

Deny by Default در Authorization چیست؟

> اگر قاعدهٔ معتبر اجازه ندهد یا تصمیم معلوم نباشد عملیات مجاز نیست.

## 1353. Authorization models — Why separate approval and initiation?

چرا ایجاد و تأیید عملیات حساس مالی را جدا کنیم؟

> برای تغییر مالی پرخطر یک فرد نباید به‌تنهایی هم سازنده و هم تأییدکننده باشد.

## 1354. Object authorization — Why is an opaque ID insufficient?

**Scenario** کاربر در چند سازمان عضو است و امکان دریافت فاکتور PDF دارد.

چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟

> دانستن یا ندانستن شناسه جای بررسی مجوز روی خود فاکتور را نمی‌گیرد.

## 1355. Object authorization — Where do you enforce tenant isolation?

Tenant Isolation را کجای سیستم بررسی کنیم؟

> در تمام مسیرهای خواندن و نوشتن از جمله query، کش، job و دریافت فایل.

**Example** در پرس‌وجوی فاکتور، سازمان تأییدشده هم جزو شرط است. فایل خصوصی و کلید cache نیز به همان سازمان محدود می‌شوند.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

## 1356. Object authorization — How do you scope list endpoints?

چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

> پیش از صفحه‌بندی و شمارش، داده را به سازمان و سطح مجاز محدود می‌کنم.

## 1357. Object authorization — How do you prevent excessive property exposure?

چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟

> DTO خروجی را با فهرست مجاز فیلدهای همان نقش می‌سازم.

## 1358. Object authorization — How do you test revoked access?

چطور قطع دسترسی کاربر را تست کنیم؟

> با دادهٔ ساختگی پس از تغییر عضویت، دسترسی مجدد به فهرست و فایل باید رد شود.

## 1359. Browser boundaries — What is an origin?

**Scenario** رابط مدیریت و API مبدأ متفاوت دارند و از کوکی نشست استفاده می‌کنند.

Origin در مرورگر چیست؟

> ترکیب scheme، نام میزبان و پورت. تفاوت هر یک مبدأ را تغییر می‌دهد.

## 1360. Browser boundaries — What is a preflight?

درخواست Preflight در CORS چیست؟

> مرورگر پیش از برخی درخواست‌های بین‌مبدأ با OPTIONS مجاز بودن روش و سرآیندها را می‌پرسد.

## 1361. Browser boundaries — Why specify explicit credentialed origins?

چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟

> برای درخواست دارای اعتبار، مبدأ مجاز باید دقیق کنترل شود و ستاره جای آن را نمی‌گیرد.

## 1362. Browser boundaries — Does CORS authenticate API clients?

آیا CORS هویت Client API را احراز می‌کند؟

> نه. سازوکار مرورگر برای دسترسی به پاسخ است. هویت و مجوز سمت سرور لازم‌اند.

## 1363. Browser boundaries — When should Vary Origin be sent?

چه زمانی Vary: Origin بفرستیم؟

> وقتی پاسخ اشتراکی بسته به Origin درخواست تغییر می‌کند.

## 1364. CSRF protection — When is CSRF relevant?

**Scenario** فرم ویرایش حساب با کوکی خودکار مرورگر احراز می‌شود.

CSRF چه زمانی یک خطر محسوب می‌شود؟

> وقتی مرورگر اعتبار را خودکار همراه درخواست تغییر‌دهنده می‌فرستد.

## 1365. CSRF protection — How does an anti-CSRF token help?

Anti-CSRF Token چطور محافظت می‌کند؟

> درخواست تغییر باید مقدار معتبر مرتبط با نشست را همراه داشته باشد و سرور آن را کنترل کند.

## 1366. CSRF protection — Why keep GET free of state changes?

چرا GET نباید باعث تغییر وضعیت شود؟

> مرورگر و پیش‌خوان‌ها ممکن است بدون قصد تغییر کاربر درخواست GET ایجاد کنند.

## 1367. CSRF protection — Is SameSite enough on its own?

آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟

> برای عملیات حساس آن را با توکن مناسب یا کنترل مبدأ طبق معماری ترکیب می‌کنم.

## 1368. CSRF protection — Where do you check request origin?

Origin درخواست را کجا بررسی کنیم؟

> در مرز مورد اعتماد سمت سرور با مقایسهٔ دقیق فهرست مبدأهای مجاز.

## 1369. Output safety — Why does escaping depend on context?

**Scenario** نام و توضیحات ثبت‌شدهٔ مشتری در پنل پشتیبانی نمایش داده می‌شود.

چرا Escape کردن داده به Context خروجی وابسته است؟

> متن HTML، ویژگی و URL قواعد متفاوتی دارند و باید encoder همان زمینه استفاده شود.

## 1370. Output safety — What is a safe default for plain text?

روش امن نمایش متن ساده کاربر چیست؟

> نمایش به عنوان متن با سازوکار escaping فریم‌ورک یا textContent.

## 1371. Output safety — What if users need rich text?

اگر کاربر نیاز به Rich Text دارد چه کنیم؟

> با پاک‌ساز نگهداری‌شده و سیاست مجاز محدود، HTML لازم را پالایش می‌کنم.

## 1372. Output safety — What does CSP add?

Content Security Policy چه لایه‌ای اضافه می‌کند؟

> منابع و شیوه‌های اجرای محتوای صفحه را محدود می‌کند و لایهٔ تکمیلی است.

## 1373. Output safety — How do you handle user-provided links?

چطور لینک واردشده توسط کاربر را بررسی کنیم؟

> ساختار و scheme مجاز را اعتبارسنجی و سپس برای محل نمایش درست کدگذاری می‌کنم.

## 1374. Input validation — Validation or sanitization?

**Scenario** API ساخت محصول قیمت، نام، نوع و ویژگی‌های اختیاری می‌گیرد.

تفاوت Validation و Sanitization چیست؟

> اعتبارسنجی مشخص می‌کند مثلاً تعداد سفارش عدد مثبت هست یا نه. پاک‌سازی داده را برای مصرف مشخص تغییر می‌دهد، مثل حذف قالب‌بندی غیرمجاز از یک متن غنی.

## 1375. Input validation — Where should size limits apply?

محدودیت حجم ورودی در کدام لایه اعمال شود؟

> قبل از پردازش پرهزینه در gateway و برنامه با سقف مناسب هر نوع درخواست.

## 1376. Input validation — Why allowlist writable properties?

چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟

> تا فیلدهای مدیریتی و مالکیت از ورودی عمومی به مدل ذخیره‌شونده راه نیابند.

**Example** در فرم ویرایش نام و عکس، نقش فعلی باید حتی با وجود فیلد اضافهٔ role دست‌نخورده بماند. تست را با مقایسهٔ مقدار ذخیره‌شده می‌نویسم.

## 1377. Input validation — How should dynamic sort fields work?

چطور نام ستون Sort پویا را مدیریت کنیم؟

> گزینهٔ عمومی را به نام ستون و جهت ثابت از فهرست مجاز نگاشت می‌کنم.

## 1378. Input validation — Why retain database constraints?

چرا با وجود اعتبارسنجی برنامه Constraint دیتابیس لازم است؟

> همهٔ نویسنده‌ها و رقابت‌های هم‌زمان الزاماً از یک اعتبارسنج برنامه عبور نمی‌کنند.

## 1379. File safety — Why distrust a supplied MIME type?

**Scenario** متقاضی یک سند برای بررسی پشتیبانی آپلود می‌کند.

چرا MIME Type ارسالی هنگام Upload را به‌تنهایی معتبر ندانیم؟

> نوع اعلامی به‌تنهایی محتوای واقعی را اثبات نمی‌کند. نوع، ساختار و سیاست مجاز را بررسی می‌کنم.

## 1380. File safety — How do you choose a storage filename?

نام فایل ذخیره‌شده را چطور تعیین کنیم؟

> نام داخلی تولیدشدهٔ سرویس و metadata نمایشی جدا، بدون تکیه به مسیر ورودی.

## 1381. File safety — Where should unreviewed files live?

فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

> در محل خصوصی جدا از اجرای برنامه با دسترسی محدود تا پایان بررسی.

## 1382. File safety — How do you authorize download?

چطور دسترسی به دانلود فایل را بررسی کنیم؟

> مجوز جاری روی سند را بررسی و فقط در صورت نیاز نشانی محدود و زمان‌دار صادر می‌کنم.

## 1383. File safety — Why bound processing after upload?

چرا منابع پردازش بعد از آپلود را محدود کنیم؟

> تبدیل و پردازش هم ممکن است حافظه و CPU زیاد مصرف کند. زمان و حجم خروجی را محدود می‌کنم.

## 1384. Outbound requests — Why avoid arbitrary destination URLs?

**Scenario** سرویس فاکتور از تأمین‌کنندهٔ شناخته‌شده لوگو دریافت می‌کند.

چرا مقصد URL دلخواه برای درخواست خروجی سرویس خطرناک است؟

> مقصد را به ارائه‌دهندهٔ مجاز و نیاز واقعی محدود می‌کنم تا سرور واسطهٔ دسترسی ناخواسته نشود.

## 1385. Outbound requests — Where does egress policy help?

Egress Policy کجا کمک می‌کند؟

> در سطح شبکه ارتباط سرویس را به مقصدها و پروتکل‌های ضروری محدود می‌کند.

## 1386. Outbound requests — Why control redirects on server requests?

چرا Redirect درخواست سمت سرور را کنترل کنیم؟

> مقصد نهایی هم باید مشمول همان محدودیت‌های مقصد اولیه باشد.

## 1387. Outbound requests — What limits should a fetch have?

فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟

> مهلت اتصال و دریافت، سقف بایت و نوع محتوای مجاز.

## 1388. Outbound requests — How do you handle provider credentials?

Credential سرویس خارجی را چطور مدیریت کنیم؟

> فقط برای مقصد مورد اعتماد و با کمترین scope، بدون انتقال بین مقصدها یا ثبت در لاگ.

## 1389. Secrets management — Why separate environment credentials?

**Scenario** چند سرویس در محیط توسعه و تولید به اعتبار بانک نیاز دارند.

چرا Credential محیط‌های توسعه و تولید جدا باشند؟

> خرابی یا دسترسی توسعه نباید به حساب تولید سرایت کند.

## 1390. Secrets management — Where should application secrets be delivered?

Secret برنامه از چه مسیری به سرویس برسد؟

> از مدیر اسرار به هویت اجرای مجاز با مسیر کنترل‌شده و قابل حسابرسی.

## 1391. Secrets management — Why prefer short-lived credentials?

چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟

> پنجرهٔ استفادهٔ ناخواسته و نیاز به نگهداری اعتبار ثابت را کم می‌کند.

## 1392. Secrets management — What is the first response to a disclosed key?

اولین اقدام هنگام لو رفتن یک کلید دسترسی چیست؟

> مطابق برنامهٔ رخداد اعتبار را لغو یا جایگزین، دامنهٔ اثر را بررسی و شواهد را حفظ می‌کنم.

## 1393. Secrets management — How do you verify rotation?

چطور موفق بودن Rotation را تأیید کنیم؟

> سلامت سرویس با نسخهٔ تازه و توقف مصرف اعتبار قبلی را پیش از پایان تغییر تأیید می‌کنم.

## 1394. Security logging — What belongs in an audit event?

**Scenario** برای تغییر نقش مدیر باید بعداً بتوان مسیر تصمیم را بازسازی کرد.

در Audit Event چه اطلاعاتی ثبت کنیم؟

> عامل، عملیات، منبع، زمان، نتیجه و شناسهٔ ارتباطی با حداقل دادهٔ لازم.

## 1395. Security logging — Why avoid complete request headers?

چرا همه Headerهای درخواست را ذخیره نکنیم؟

> سرآیند ممکن است شامل کوکی و توکن دسترسی باشد. فقط موارد مجاز ثبت می‌شوند.

## 1396. Security logging — How do you preserve log integrity?

چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

> مسیر ثبت مستقل، کنترل تغییر، دسترسی محدود و نگهداری متناسب با نیاز حسابرسی.

## 1397. Security logging — What should trigger an alert?

چه رویدادی باید هشدار امنیتی ایجاد کند؟

> تغییر نقش حساس غیرمنتظره یا الگوی غیرعادی شکست مجوز همراه زمینهٔ کافی برای اقدام.

## 1398. Security logging — Why synchronize clocks?

چرا ساعت سرویس‌ها را همگام کنیم؟

> تا بتوان ترتیب رخدادهای چند سرویس را با شناسهٔ مشترک و زمان قابل مقایسه بازسازی کرد.

## 1399. Supply chain — What does a lockfile guarantee?

**Scenario** کتابخانهٔ پرکاربرد پروژه به‌روزرسانی اصلاحی دریافت کرده است.

Lockfile چه چیزی را تضمین می‌کند؟

> نسخه‌های حل‌شده را برای نصب قابل تکرار مشخص می‌کند. تضمین امنیت همهٔ بسته‌ها نیست.

## 1400. Supply chain — What is an SBOM?

SBOM چیست؟

> فهرست اجزا و نسخه‌های موجود در خروجی برای شناسایی سریع وابستگی تحت تأثیر.

## 1401. Supply chain — How do you prioritize a dependency fix?

چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

> قرارگیری در مسیر واقعی، سطح اثر، دسترسی، اطلاعیهٔ رسمی و امکان اصلاح را می‌سنجم.

## 1402. Supply chain — Why isolate CI permissions?

چرا سطح دسترسی CI را محدود کنیم؟

> وظیفهٔ تست نباید به انتشار تولید یا اعتبار عملیاتی غیرضروری دسترسی داشته باشد.

## 1403. Supply chain — How do you ship a patched image?

چطور Image اصلاح‌شده امنیتی را منتشر کنیم؟

> ساخت دوباره از نسخهٔ اصلاح‌شده، تست، بررسی artifact و انتشار تدریجی با مسیر بازگشت.

## 1404. Threat modeling — What is a trust boundary?

**Scenario** قبل از عرضهٔ سرویس پرداخت، تیم مرز مرورگر، API، صف و بانک را بازبینی می‌کند.

Trust Boundary چیست؟

> نقطه‌ای که بین دو طرف با سطح اعتماد متفاوت داده منتقل و نیاز به کنترل ایجاد می‌شود.

## 1405. Threat modeling — Which assets need explicit protection?

در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟

> اعتبار، دادهٔ شخصی، صحت مبلغ و وضعیت پرداخت و دسترس‌پذیری مسیر اصلی.

## 1406. Threat modeling — How do you prioritize controls?

چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

> بر اساس احتمال، پیامد برای کاربر و پوشش موجود، ابتدا خطرهای پراثر و قابل اقدام را می‌گیرم.

## 1407. Threat modeling — How do you verify a control in CI?

چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟

> برای نقش و دادهٔ نمونه، رفتار مجاز و رد مورد غیرمجاز را در آزمون مستقل ثبت می‌کنم.

## 1408. Threat modeling — What is residual risk?

Residual Risk چیست؟

> بخشی از خطر که پس از کنترل‌ها باقی مانده و باید صاحب تصمیم، دلیل و زمان بازبینی داشته باشد.

---

برای مطالعهٔ بیشتر · [REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Passwords](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [File uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

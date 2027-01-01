# Web Security

## 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

> Authentication مشخص می‌کنه Caller کیه، مثلاً با Password، MFA یا Token معتبر. Authorization بعد از شناخت هویت تصمیم می‌گیره اون Identity برای Action روی Resource مشخص چه مجوزی داره. حتی کاربر Authenticateشده ممکنه اجازه دسترسی نداشته باشه.

**Example** در NestJS AuthGuard هویت رو Validate می‌کنه و Policy/Guard مالکیت Order و Tenant رو بررسی می‌کنه. نبود هویت معمولاً 401 و نبود مجوز 403 هست.

**Follow-up** RBAC، ABAC، ACL، 401/403 و BOLA.

**کلیدواژه‌ها** authn authz احراز هویت مجوز RBAC ABAC IDOR BOLA

## 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

> JWT رو فقط Decode نمی‌کنم؛ Signature با Key و Algorithm مورداعتماد، issuer، audience، exp و nbf طبق Policy بررسی می‌شن. Token باید برای همون API و نوع دسترسی صادر شده باشه. برای Revocation فوری Access Token کوتاه‌عمر یا کنترل Server-side در نظر می‌گیرم.

**Example** API پرداخت فقط Token صادرشده از IdP معتبر و Audience payment-api رو می‌پذیره. Payload حساس هم داخل JWT معمولی نمی‌ذارم.

**Follow-up** JWS/JWE، JWKS، Key Rotation، Clock Skew، OAuth/OIDC.

**کلیدواژه‌ها** access refresh token session revoke توکن انقضا امضا

## 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

> CORS تعیین می‌کنه مرورگر اجازه خواندن Response Cross-origin رو داره. CSRF سوءاستفاده از Credential خودکار مرورگر برای درخواست ناخواسته‌ست. XSS اجرای محتوای Script مخرب در Context سایت قربانیه. هرکدوم کنترل متفاوت داره.

**Example** در Cookie Session از CSRF Token و SameSite، برای XSS از Context-aware Encoding و Sanitization، و برای CORS از Origin Allowlist استفاده می‌کنم.

**Follow-up** SOP، preflight، CSP، HttpOnly، Origin Check.

**کلیدواژه‌ها** same origin cookie httponly samesite csrf token مرورگر

## 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

> پسورد رو با Password Hashing اختصاصی مثل Argon2id و Salt تصادفی منحصر به‌فرد ذخیره می‌کنم. Work Factor رو با Benchmark انتخاب می‌کنم تا Brute Force پرهزینه و Login قابل تحمل باشه. SHA256 سریع برای این کار کافی نیست. در صورت نیاز Pepper جدا از DB در Secret Manager می‌مونه.

**Example** در Login Hash رو با Library معتبر Verify می‌کنم و در صورت قدیمی بودن پارامترها بعد Login موفق Rehash انجام می‌دم.

```ts
import * as argon2 from 'argon2';
const hash = await argon2.hash(password, { type: argon2.argon2id });
const valid = await argon2.verify(hash, submittedPassword);
// Store hash; benchmark memory/time cost under expected login load.
```

**Follow-up** Argon2id، bcrypt، Salt، Pepper، Rate Limit و Credential Stuffing.

**کلیدواژه‌ها** password hashing salt argon2id bcrypt پسورد هش

## 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

> برای SQL Injection باید ساختار Query از Value ورودی جدا باشه. از Parameterized Query یا QueryBuilder با Placeholder استفاده می‌کنم و برای نام Column/Sort که Parameter Value نیست از Allowlist. ORM در صورت Raw String Concatenation همچنان ممکنه آسیب‌پذیر باشه.

**Example** repository.createQueryBuilder('u').where('u.email = :email',{email}) مقدار رو پارامتری می‌فرسته و Database User مجوز محدود داره.

```ts
const columns = { name: 'u.name', created: 'u.createdAt' } as const;
const sort = input.sort === 'name' ? columns.name : columns.created;
return repository.createQueryBuilder('u')
  .where('u.email = :email', { email: input.email })
  .orderBy(sort, input.direction === 'ASC' ? 'ASC' : 'DESC')
  .getMany();
```

**Follow-up** Prepared Statements، dynamic identifiers، Least Privilege و Validation.

**کلیدواژه‌ها** parameterized query bind allowlist تزریق اس کیو ال

## 1314. Authentication design — When should you require step-up authentication?

چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟

> Step-up Authentication یعنی برای عملیات پرریسک سطح اطمینان هویت رو دوباره بالا ببریم، حتی اگر Session معتبر باشه. معیار می‌تونه حساسیت Action، Device جدید یا زمان آخرین MFA باشه. Step-up برای عملیاتی با اثر حساس یا افزایش ریسک، احراز هویت تازه و قوی‌تر درخواست می‌کند. سطح اطمینان session و زمان آخرین احراز هویت را بررسی می‌کنم.

**Example** برای اضافه کردن حساب بانکی مقصد بعد از Login عادی، MFA یا Passkey جدید درخواست می‌کنم.

**Follow-up** Reauthentication، AAL، Risk-based authentication، session age.

## 1315. Authentication design — What makes factors independent?

چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟

> فاکتورهای MFA باید تا حد ممکن مستقل باشن تا افشای یک Factor همه کنترل‌ها رو بی‌اثر نکنه. Knowledge، Possession و Inherence دسته‌های رایجن. دو Password هر دو Knowledge هستن. عامل‌ها باید بر مبنای دسته مستقل مانند دانستن، داشتن یا ویژگی زیستی باشند تا افشای یک عامل موجب افشای عامل دیگر نشود.

**Example** Password و Hardware Security Key مستقل‌تر از Password و PIN مشابه روی همون Session هستن.

**Follow-up** MFA، WebAuthn، TOTP، factor independence.

## 1316. Authentication design — Why support phishing-resistant sign-in?

چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟

> Phishing-resistant Authentication از روش‌هایی مثل WebAuthn استفاده می‌کنه که Credential به Origin معتبر و Challenge وابسته‌ست و Secret قابل کپی برای سایت جعلی ارسال نمی‌شه. روش‌هایی با اتصال cryptographic به origin مانند WebAuthn در برابر سرقت credential توسط سایت مشابه مقاوم‌اند. مسیر recovery هم اهمیت دارد.

**Example** برای ادمین مالی Passkey یا Security Key با رویه بازیابی امن فعال می‌کنم.

**Follow-up** FIDO2، Public-key credential، Origin binding، Recovery.

## 1317. Authentication design — Why protect account recovery equally?

چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟

> Account Recovery مسیر جایگزین ورود محسوب می‌شه، پس اگر ضعیف‌تر باشه مهاجم MFA رو از همین مسیر دور می‌زنه. Recovery باید تأیید هویت، Rate Limit، Audit و Session Revocation مناسب داشته باشه. Recovery می‌تواند حساب را بدون مسیر login معمولی دوباره در اختیار فرد قرار دهد. اثبات مالکیت، محدودیت نرخ و اعلان تغییر حساس اهمیت دارند.

**Example** برای بازیابی حساب ادمین Banking کنترل اضافی و Notification به کانال قبلی می‌ذارم.

**Follow-up** Recovery codes، Social engineering، Step-up Authentication.

## 1318. Authentication design — How do you measure login reliability?

چطور قابل اعتماد بودن فرایند ورود را اندازه بگیریم؟

> Reliability ورود رو با نرخ موفقیت Login معتبر، Latency، Errorهای Provider و Failureهای MFA می‌سنجم. تلاش نامعتبر مهاجم رو از خطای زیرساخت جدا می‌کنم تا Alert معنی‌دار باشه. موفقیت login، latency، خطای provider و نرخ challenge ناموفق را جدا بر اساس مسیر و شرایط بررسی می‌کنم. telemetry شامل credential نمی‌شود.

**Example** اگر Login success افت کرد، Trace IdP و DB، 5xx و Latency رو بررسی می‌کنم بدون ثبت Password یا Token.

**Follow-up** SLI/SLO، Auth telemetry، Privacy و Alerting.

## 1319. Password handling — Why hash instead of reversible storage?

چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟

> پسورد فقط باید Verify بشه و نیازی به بازیابی متن اصلی نیست. Password Hash با Salt و Cost مناسب در صورت نشت DB حدس زدن Password رو پرهزینه‌تر می‌کنه. Encryption قابل رمزگشایی برای ذخیره معمول پسورد ریسک اضافه داره.

**Example** کاربر Password رو وارد می‌کنه و Argon2id verify با Hash ذخیره‌شده انجام می‌شه.

**Follow-up** Salt، Pepper، password hashing vs encryption.

## 1320. Password handling — What is a salt for?

Salt در هش گذرواژه چه کاربردی دارد؟

> Salt مقدار تصادفی و یکتا برای هر Password Hash هست که باعث می‌شه پسورد یکسان Hash متفاوت داشته باشه و Rainbow Table مشترک مفید نباشه. Salt محرمانه نیست و می‌تونه همراه Hash ذخیره بشه. Salt تصادفی و یکتا باعث می‌شود رمز یکسان hash یکسان نداشته باشد و precomputation مشترک بی‌اثرتر شود. Salt همراه hash نگه داشته می‌شود.

**Example** دو کاربر Password مشابه دارن ولی Library برای هر کدوم Salt جدید تولید می‌کنه.

**Follow-up** Randomness، Pepper، KDF، offline guessing.

## 1321. Password handling — How do you upgrade password settings?

چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟

> پارامتر Password Hash رو نسخه‌بندی می‌کنم و در Login موفق اگر Hash با Cost یا Algorithm قدیمی ساخته شده، در همون فرصت Rehash می‌کنم. برای انتقال امن Migration بدون دسترسی به Plaintext رایجه. پارامترهای الگوریتم را همراه hash ذخیره می‌کنم و پس از verify موفق با تنظیمات جدید rehash می‌کنم. هزینه را روی سخت‌افزار واقعی می‌سنجم.

**Example** حساب‌های bcrypt پس از Login موفق به Argon2id منتقل می‌شن و برای حساب‌های غیرفعال Policy Reset تعریف می‌کنم.

**Follow-up** needsRehash، cost calibration، credential migration.

## 1322. Password handling — Why allow password managers?

چرا استفاده از Password Manager را پشتیبانی کنیم؟

> Password Manager کمک می‌کنه کاربر Password طولانی و یکتا برای هر سرویس داشته باشه. مانع Paste یا Autofill نمی‌شم و از قواعد مؤثر Password Policy و MFA استفاده می‌کنم. Password manager تولید credential قوی و یکتا و کاهش reuse را تسهیل می‌کند. فرم باید paste و autofill استاندارد را پشتیبانی کند.

**Example** در فرم Login اجازه Paste هست و Password از Log و Analytics حذف می‌شه.

**Follow-up** Credential stuffing، breached password screening، MFA.

## 1323. Password handling — What should never enter telemetry?

چه اطلاعاتی هرگز در Telemetry احراز هویت ثبت نشوند؟

> Password، Token، API Key، Session Cookie و داده حساس نباید وارد Telemetry معمول بشن. Redaction در ورودی Logging و Collector انجام می‌دم و Sampleهای خطا رو بازبینی می‌کنم. Password، token، session ID، recovery secret و داده حساس مشابه از log، trace و error report حذف یا redact می‌شوند.

**Example** در Logger NestJS Authorization و Cookie Header حذف می‌شن و فقط requestId و Error Code ثبت می‌شن.

**Follow-up** PII، Structured logging، Redaction، data retention.

## 1324. Account recovery — Why use a generic reset response?

چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟

> پاسخ Reset عمومی مانع Account Enumeration از تفاوت Message یا Status می‌شه. زمان پاسخ و Rate Limit هم باید طوری طراحی بشن که وضعیت وجود حساب به شکل ساده لو نره. پیام و status و در حد امکان الگوی پاسخ مشابه باعث محدود شدن account enumeration می‌شود. پردازش ارسال خارج از مسیر پاسخ کمک می‌کند.

**Example** برای ایمیل موجود و ناموجود پاسخ 202 با متن یکسان می‌دم؛ ارسال فقط در صورت وجود حساب در Background انجام می‌شه.

**Follow-up** Enumeration، timing، rate limit و notification.

## 1325. Account recovery — What should a reset token be bound to?

Reset Token به چه اطلاعاتی وابسته باشد؟

> Reset Token باید تصادفی، کوتاه‌عمر و وابسته به Account، Purpose و یک بار استفاده باشه. Hash Token رو ذخیره می‌کنم تا DB leak مستقیم Token قابل استفاده نده. Token با entropy کافی به حساب، هدف reset و تاریخ انقضا متصل می‌شود و نسخه hash شده سمت سرور نگه داشته می‌شود.

**Example** در درخواست Reset، tokenHash و expiresAt برای userId ذخیره می‌شه و فقط همان Flow قادر به Consume هست.

**Follow-up** Token entropy، expiry، one-time use.

## 1326. Account recovery — How do you enforce one-time use?

چطور استفاده یک‌باره از Reset Token را تضمین کنیم؟

> Consume کردن Reset Token باید با شرط unused و expiry در یک عملیات اتمیک انجام بشه تا درخواست همزمان نتونه دوبار از Token استفاده کنه. مصرف token باید atomic و هم‌زمان با تغییر credential یا state مربوط انجام شود. check و update جداگانه race ایجاد می‌کنند.

**Example** UPDATE روی Reset Token با WHERE used_at IS NULL و expires_at > now اجرا و تغییر Password در همون Transaction انجام می‌شه.

**Follow-up** Race condition، unique constraint، transaction.

## 1327. Account recovery — What happens to active sessions?

بعد از تغییر رمز با نشست‌های فعال چه کنیم؟

> بعد از Reset Password باید Session و Refresh Tokenهای قبلی طبق ریسک و Policy ابطال بشن، چون ممکنه دست مهاجم باشن. کاربر رو از تغییر مطلع می‌کنم و Access Token کوتاه‌عمر کمک می‌کنه. پس از reset ناشی از احتمال compromise، sessionهای قبلی و refresh tokenها را طبق سیاست امنیتی revoke می‌کنم و به کاربر اعلان می‌دهم.

**Example** Session store حساب رو حذف و Token Familyها رو Revoke می‌کنم. برای عملیات حساس Session Version کنترل می‌شه.

**Follow-up** Session revocation، Refresh rotation، password reset.

## 1328. Account recovery — Why rate-limit reset delivery?

چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟

> Rate Limit درخواست Reset به ازای Account و IP جلوی Spam، Abuse و مصرف سرویس Email/SMS رو می‌گیره. پاسخ عمومی و Backoff مناسب مانع Enumeration ساده می‌شه. محدودیت حساب، IP و سایر شاخص‌های abuse از ایمیل یا SMS bombing و هزینه بی‌دلیل جلوگیری می‌کند. پیام پاسخ همچنان عمومی است.

**Example** برای هر Account تعداد ارسال محدود و فاصله زمانی بین Emailها می‌ذارم ولی راه Recovery مشروع رو حفظ می‌کنم.

**Follow-up** Abuse prevention، email cost، enumeration.

## 1329. Session cookies — What does HttpOnly protect?

پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟

> HttpOnly مانع دسترسی مستقیم JavaScript مرورگر به Cookie از document.cookie می‌شه. Cookie همچنان همراه Request ارسال می‌شه، پس XSS می‌تونه Action انجام بده و CSRF هم باید کنترل بشه. HttpOnly مانع دسترسی JavaScript عادی به مقدار Cookie می‌شود. مرورگر همچنان cookie را به درخواست واجد شرایط پیوست می‌کند.

**Example** Session Cookie رو HttpOnly و Secure می‌ذارم و برای تغییر State CSRF Token بررسی می‌کنم.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

**Follow-up** Cookie flags، XSS، CSRF، SameSite.

## 1330. Session cookies — What does Secure enforce?

پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟

> Secure به مرورگر می‌گه Cookie فقط از طریق اتصال امن ارسال بشه، با استثناهای محیط localhost در بعضی Browserها. برای Session تولیدی HTTPS لازمه. Secure ارسال cookie را به کانال امن و قواعد ویژه محیط محلی محدود می‌کند. HTTPS انتها به انتها و HSTS مرتبط‌اند.

**Example** Cookie ورود Production با Secure تنظیم می‌شه و Gateway درخواست HTTP رو به HTTPS هدایت می‌کنه.

**Follow-up** HTTPS، HSTS، SameSite=None و cookie transport.

## 1331. Session cookies — What does SameSite control?

SameSite چه رفتاری را کنترل می‌کند؟

> SameSite مشخص می‌کنه Cookie در Context Cross-site چطور ارسال بشه. Strict محدودترین، Lax برای برخی Navigation امن و None برای Cross-site همراه Secure استفاده می‌شه. Site و Origin مفاهیم یکسانی نیستن. SameSite رفتار ارسال cookie در درخواست‌های cross-site را مطابق Strict، Lax یا None کنترل می‌کند. انتخاب mode به جریان login و CSRF وابسته است.

**Example** برای Session پنل Lax و CSRF Token می‌ذارم. Flow SSO ممکنه تنظیم متفاوتی نیاز داشته باشه.

**Follow-up** CSRF، site vs origin، SameSite=None.

## 1332. Session cookies — Why regenerate a session ID after login?

چرا بعد از Login شناسه Session را عوض کنیم؟

> Session Rotation بعد از Login یا Privilege Change جلوی Session Fixation رو می‌گیره. شناسه قبلی نباید بعد از Authenticate شدن ارزش Session جدید رو داشته باشه. پس از تغییر سطح دسترسی، شناسه جدید مانع باقی ماندن session ID از قبل تعیین‌شده می‌شود. شناسه پیشین باید invalid شود.

**Example** Session ناشناس سبد خرید رو بعد Login با ID تازه و حفظ داده لازم جایگزین می‌کنم.

**Follow-up** Session fixation، regeneration، logout.

## 1333. Session cookies — Absolute timeout or idle timeout?

تفاوت Absolute Timeout و Idle Timeout در Session چیست؟

> Absolute Timeout حداکثر طول عمر Session رو حتی با فعالیت مداوم مشخص می‌کنه. Idle Timeout بعد از مدت بی‌فعالیتی Session رو منقضی می‌کنه. ترکیب هر دو برای سطح ریسک مناسب مفیده. Idle timeout با عدم فعالیت و absolute timeout با حداکثر عمر جلسه کار می‌کند. ترکیب آن‌ها پنجره سوءاستفاده را محدود می‌کند.

**Example** برای Admin Panel بعد از ۱۵ دقیقه Idle و سقف زمانی Policy سازمان Reauthentication نیاز داریم.

**Follow-up** Session age، idle timeout، step-up.

## 1334. Token lifecycle — Why separate access and refresh tokens?

چرا Access Token و Refresh Token را جدا کنیم؟

> Access Token برای Resource API و کوتاه‌عمره. Refresh Token فقط برای دریافت Access جدید از Authorization Server استفاده می‌شه و باید محافظت و قابل Revoke باشه. جدا کردن عمرها ریسک افشای Access Token رو محدود می‌کنه.

**Example** API سفارش Refresh Token دریافت نمی‌کنه؛ Endpoint مخصوص Token اون رو Consume و Rotate می‌کنه.

**Follow-up** OAuth، token audience، Rotation، session management.

## 1335. Token lifecycle — What is refresh rotation?

Refresh Token Rotation چیست؟

> Refresh Rotation یعنی با هر استفاده موفق یک Refresh Token جدید صادر و قبلی نامعتبر بشه. State Token Family سمت Server برای تشخیص Reuse و Revoke نگه‌داری می‌شه. Refresh rotation با هر استفاده، refresh token جدید صادر و قبلی را مصرف‌شده می‌کند. reuse detection و سیاست token family ضروری هستند.

**Example** در Transaction، tokenHash قبلی با usedAt علامت‌گذاری و Refresh جدید ایجاد می‌شه.

**Follow-up** Token family، concurrency، reuse detection.

## 1336. Token lifecycle — What if a rotated token reappears?

اگر Refresh Token قبلی دوباره استفاده شد چه کنیم؟

> اگر Refresh Token مصرف‌شده دوباره ارسال بشه، ممکنه نشانه سرقت یا Race مشروع باشه. طبق Policy Reuse رو ثبت، Token Family رو Revoke و ورود دوباره درخواست می‌کنم؛ Client باید Refresh همزمان رو کنترل کنه.

**Example** بعد از استفاده Refresh A و صدور B، ارسال دوباره A هشدار ایجاد و Session مرتبط رو Invalid می‌کنه.

**Follow-up** Rotation، reuse detection، grace period trade-off.

## 1337. Token lifecycle — How do concurrent refresh requests interact?

چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

> دو Refresh همزمان ممکنه یک Token قدیمی رو مصرف کنن. Server باید Compare-and-set یا Lock داشته باشه تا فقط یکی موفق بشه. Client می‌تونه Single-flight Refresh داشته باشه تا Race مشروع کم بشه. دو refresh هم‌زمان با token یکسان می‌توانند race ایجاد کنند. سمت client refresh را single-flight و سمت سرور rotation را atomic می‌کنم.

**Example** اگر ۵ API همزمان 401 گرفتن، یک Refresh مشترک انجام و بعد درخواست‌ها با Access جدید Retry می‌شن.

**Follow-up** Atomic consumption، token family، race condition.

## 1338. Token lifecycle — Where should mobile credentials live?

Credential اپ موبایل را کجا نگه داریم؟

> Credential موبایل رو در Secure Storage سیستم‌عامل مثل Keychain/Keystore نگه می‌دارم و از ذخیره Plaintext در Log یا فایل عمومی پرهیز می‌کنم. Access کوتاه‌عمر و Revoke سمت Server هم لازمه. Credential حساس را با امکانات حفاظت‌شده سیستم‌عامل و کنترل عمر token نگه می‌دارم. از log و storage عمومی جلوگیری می‌کنم.

**Example** Refresh Token در Secure Storage و Access Token در حافظه نگه‌داری می‌شه طبق Threat Model دستگاه.

**Follow-up** Keychain، Android Keystore، rooted device، rotation.

## 1339. JWT validation — Why validate audience?

چرا Claim مربوط به audience در JWT را بررسی کنیم؟

> Audience مشخص می‌کنه Token برای کدوم Resource یا API صادر شده. API باید aud موردانتظار رو Validate کنه تا Token معتبر یک سرویس دیگر قابل استفاده نباشه. aud گیرنده مجاز token را مشخص می‌کند. Resource Server باید token را برای audience مورد انتظار خودش اعتبارسنجی کند.

**Example** Token با aud=profile-api در payment-api رد می‌شه حتی اگر Signature معتبر باشه.

**Follow-up** aud claim، issuer، scopes و token substitution.

## 1340. JWT validation — What does issuer validation establish?

بررسی issuer در JWT چه چیزی را مشخص می‌کند؟

> Issuer هویت Authorization Server مورد اعتماد رو مشخص می‌کنه. Validation باید همراه Key معتبر همان Issuer انجام بشه. صرف وجود Claim iss اعتباری ایجاد نمی‌کنه. iss هویت صادرکننده را مشخص می‌کند و با پیکربندی trusted issuer بررسی می‌شود. امضا و سایر claims نیز باید اعتبارسنجی شوند.

**Example** API فقط iss تنظیم‌شده IdP شرکت و JWKS متعلق به اون را می‌پذیره.

**Follow-up** iss، JWKS، OIDC Discovery، trust configuration.

## 1341. JWT validation — How do exp and nbf differ?

فرق exp و nbf در JWT چیست؟

> exp بعد از اون زمان Token نباید معتبر باشه و nbf قبل از اون زمان Token قابل قبول نیست. این Claimها باید با زمان معتبر و Clock Skew محدود طبق Policy بررسی بشن. exp آخرین زمان اعتبار و nbf زودترین زمان پذیرش است. ساعت همگام و tolerance محدود برای اختلاف ساعت قابل استفاده است.

**Example** Token منقضی پرداخت 401 می‌گیره و Client Refresh Flow رو اجرا می‌کنه.

**Follow-up** iat، NumericDate، clock skew، token lifetime.

## 1342. JWT validation — Where should verification keys originate?

کلید اعتبارسنجی JWT را از کجا بگیریم؟

> Verification Key باید از Trust Configuration یا JWKS مورد اعتماد Issuer بیاد، نه URL کنترل‌شده توسط Token یا کاربر. Algorithm Allowlist و Rotation رو هم مدیریت می‌کنم. کلیدها از trust configuration و JWKS معتبر issuer شناخته‌شده دریافت می‌شوند. alg باید محدود و key rotation و cache مدیریت شوند.

**Example** از JWKS Cache IdP شرکت استفاده می‌کنم و kid ناشناس رو با Refresh محدود بررسی می‌کنم.

**Follow-up** JWK، kid، Algorithm confusion، key rotation.

## 1343. JWT validation — Why minimize token claims?

چرا Claimهای اضافی را از Token حذف کنیم؟

> JWT معمولی JWS Payload رمزنگاری‌شده نداره و Claims از سمت Client قابل Decode هستن. مقدار اضافه هم حجم Header و ناسازگاری Permissionهای قدیمی رو زیاد می‌کنه. فقط Claims لازم رو می‌ذارم. JWT امضاشده معمولاً payload قابل خواندن دارد و افزایش claims هم header و هم ریسک stale data را زیاد می‌کند.

**Example** در Access Token userId، aud و scope قرار می‌دم، نه اطلاعات بانکی و Permissionهای بسیار متغیر.

**Follow-up** JWS/JWE، privacy، token size، stale claims.

## 1344. OAuth and OIDC — OAuth or OpenID Connect?

تفاوت OAuth و OpenID Connect چیست؟

> OAuth 2.0 چارچوب Authorization برای دسترسی Delegated به Resource هست. OIDC لایه Identity روی OAuth اضافه می‌کنه و ID Token برای شناخت هویت Client ارائه می‌ده. OAuth برای delegated authorization و OIDC لایه احراز هویت با ID Token و قواعد اعتبارسنجی مشخص فراهم می‌کند.

**Example** برای ورود با IdP از OIDC استفاده می‌کنم و Access Token جدا API سفارش رو می‌خونه.

**Follow-up** Authorization Code، ID Token، scopes، PKCE.

## 1345. OAuth and OIDC — ID token or access token?

تفاوت ID Token و Access Token چیست؟

> ID Token برای Client و نتیجه Authentication هست. Access Token برای Resource Server و Authorization به API صادر می‌شه. API نباید ID Token رو به‌عنوان Access Token بپذیره مگر قرارداد خاص درست طراحی شده باشه.

**Example** Frontend ID Token رو برای Session identity استفاده می‌کنه و API فقط Access Token با Audience خودش رو قبول می‌کنه.

**Follow-up** OIDC، audience، nonce، token purpose.

## 1346. OAuth and OIDC — Why use authorization code with PKCE?

چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

> Authorization Code + PKCE Code Verifier تصادفی و Challenge وابسته ایجاد می‌کنه تا Code سرقت‌شده بدون Verifier قابل Exchange نباشه. برای Public Client اهمیت زیادی داره و Redirect URI validation هم ضروریه.

**Example** SPA بعد از Redirect کد رو همراه verifier به Token Endpoint می‌فرسته.

**Follow-up** S256، OAuth Authorization Code، state، redirect URI.

## 1347. OAuth and OIDC — Why constrain redirect URIs?

چرا Redirect URI را محدود کنیم؟

> Redirect URI باید دقیقاً از مقصدهای ثبت‌شده و معتبر انتخاب بشه تا Authorization Code به Endpoint مهاجم نره. Wildcard گسترده و Open Redirect خطر ایجاد می‌کنن. Redirect URI دقیق و از پیش مجاز، احتمال ارسال code یا token به مقصد مهاجم را محدود می‌کند. flow عمومی به PKCE نیز نیاز دارد.

**Example** IdP فقط https://app.example.com/auth/callback ثبت‌شده رو می‌پذیره.

**Follow-up** Open redirect، PKCE، state، client configuration.

## 1348. OAuth and OIDC — What are state and nonce for?

پراپرتی‌های state و nonce چه کاربردی دارند؟

> state برای اتصال Authorization Response به درخواست اولیه و مقابله با CSRF در Flow کاربرد داره. nonce در OIDC کمک می‌کنه ID Token به درخواست Authentication مرتبط بشه و Replay تشخیص داده بشه. state پاسخ را به درخواست authorization و context client مرتبط می‌کند و nonce در OIDC token هویت را به درخواست مربوط پیوند می‌دهد.

**Example** مقادیر تصادفی رو در Session موقت ذخیره و بعد callback با مقدار مورد انتظار تطبیق می‌دم.

**Follow-up** OIDC nonce، PKCE، CSRF، replay.

## 1349. Authorization models — When does RBAC suffice?

چه زمانی RBAC برای کنترل دسترسی کافی است؟

> RBAC وقتی مناسبه که مجموعه نقش و Permissionهای ثابت قابل مدیریت داشته باشیم. برای Resource ownership و Contextهای پیچیده ممکنه Policy تکمیلی نیاز داشته باشه. RBAC مجوزها را به role نسبت می‌دهد و برای مسئولیت‌های نسبتاً پایدار مناسب است. object ownership و tenant ممکن است بررسی تکمیلی بخواهند.

**Example** Viewer فقط read و Editor write داره؛ اما tenantId سند با حساب هم بررسی می‌شه.

**Follow-up** Role hierarchy، ABAC، object authorization.

## 1350. Authorization models — When does ABAC fit better?

چه زمانی ABAC انتخاب مناسب‌تری است؟

> ABAC وقتی مفیده که تصمیم به ویژگی‌های User، Resource، Action یا محیط بستگی داشته باشه و Roleها به‌تنهایی باعث Role Explosion بشن. ABAC تصمیم را از attributeهای subject، resource، action و environment می‌سازد. policy باید قابل تست و audit باشد.

**Example** کاربر Finance فقط Invoice مربوط به سازمان خودش و زیر سقف تأیید مشخص رو Approve می‌کنه.

**Follow-up** Policy engine، PDP/PEP، RBAC، context.

## 1351. Authorization models — What is least privilege?

اصل Least Privilege چیست؟

> Least Privilege یعنی Identity فقط مجوز موردنیاز و برای مدت لازم داشته باشه. سطح User، Service Account، DB Role و CI Token رو جدا بررسی می‌کنم. هر user یا service فقط حداقل permission لازم با scope و زمان مناسب دریافت می‌کند. کاهش privilege سطح آسیب compromise را کم می‌کند.

**Example** Read-only Report Service نباید DELETE روی جدول Payment یا دسترسی Admin Kubernetes داشته باشه.

**Follow-up** IAM، RBAC، Blast Radius، short-lived credentials.

## 1352. Authorization models — What does deny by default mean?

Deny by Default در Authorization چیست؟

> Deny by default یعنی Access تا زمانی که Policy صریح اجازه نداده رد بشه. با اضافه شدن Endpoint یا Resource جدید مجوز ناخواسته به وجود نمیاد. اگر policy صراحتاً action را مجاز نکند درخواست رد می‌شود. خطای policy یا داده ناقص نیز باید امن مدیریت شود.

**Example** در NestJS Guard سراسری فعال و فقط Route عمومی صریح با Metadata مجاز می‌شه.

**Follow-up** Default deny، fail-closed، public route metadata.

## 1353. Authorization models — Why separate approval and initiation?

چرا ایجاد و تأیید عملیات حساس مالی را جدا کنیم؟

> Separation of Duties وظایف حساس رو بین Identityهای مستقل تقسیم می‌کنه تا یک حساب نتونه تمام Process پرریسک رو به‌تنهایی انجام بده. Separation of duties امکان تکمیل عملیات حساس توسط یک actor بدون کنترل را کاهش می‌دهد. approval باید مستقل و ثبت‌شده باشد.

**Example** ثبت درخواست پرداخت و Approve نهایی توسط دو کاربر مجاز متفاوت انجام می‌شه.

**Follow-up** Maker-checker، audit، privilege separation.

## 1354. Object authorization — Why is an opaque ID insufficient?

چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟

> UUID یا Opaque ID حدس زدن شناسه رو سخت‌تر می‌کنه اما Authorization رو جایگزین نمی‌کنه. هر درخواست Resource باید با Identity، Action و Scope بررسی بشه. شناسه غیرقابل حدس فقط enumeration را دشوار می‌کند. object-level authorization باید برای هر دسترسی بر اساس actor و policy بررسی شود.

**Example** کاربر با لینک لو رفته سند دیگر نباید صرفاً به خاطر داشتن UUID اجازه Download بگیره.

```ts
const document = await repository.findOneBy({
  id: documentId,
  tenantId: principal.tenantId,
});
if (!document || !policy.canRead(principal, document)) {
  throw new NotFoundException();
}
return documentDto(document);
```

**Follow-up** BOLA/IDOR، Resource ownership، Tenant isolation.

## 1355. Object authorization — Where do you enforce tenant isolation?

Tenant Isolation را کجای سیستم بررسی کنیم؟

> Tenant Isolation رو در API/Service و Data Access با Scope قطعی tenantId بررسی می‌کنم و در صورت نیاز DB Row-level Security لایه اضافه می‌ده. tenantId ورودی کاربر به‌تنهایی Trust نمی‌شه. Tenant scope باید از context احراز هویت معتبر استخراج و در query و write اعمال شود. دفاع تکمیلی در DB مثل RLS ممکن است لازم باشد.

**Example** Repository سفارش فقط با tenantId استخراج‌شده از هویت معتبر Query می‌زنه.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

**Follow-up** RLS، claims، multi-tenancy، Authorization.

## 1356. Object authorization — How do you scope list endpoints?

چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

> List Endpoint باید Scope Authorization رو در خود Query اعمال کنه، نه بعد از دریافت همه داده. Pagination و Count هم باید روی همون فیلتر باشن. List باید پیش از pagination و aggregation روی داده مجاز فیلتر شود. count و search نیز باید همان scope را رعایت کنند.

**Example** GET /orders فقط Orderهای tenant کاربر رو query و total رو هم محدود محاسبه می‌کنه.

**Follow-up** Query scoping، Pagination، BOLA، data leaks.

## 1357. Object authorization — How do you prevent excessive property exposure?

چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟

> برای جلوگیری از Excessive Data Exposure خروجی رو با DTO یا Projection Allowlist می‌کنم. Entity کامل ممکنه Password Hash، اطلاعات داخلی یا داده Tenant دیگر داشته باشه. Response DTO و projection allowlist خروجی را به فیلدهای مجاز نقش و عملیات محدود می‌کنند.

**Example** در Response User فقط id، name و فیلدهای مجاز رو Select می‌کنم و Hash اصلاً Serialize نمی‌شه.

**Follow-up** BOPLA، DTO، field-level authorization.

## 1358. Object authorization — How do you test revoked access?

چطور قطع دسترسی کاربر را تست کنیم؟

> بعد از تغییر یا Revoke مجوز باید بررسی کنم Session/Token و Cache Policy باعث دسترسی قدیمی نشن. تست با Identity قبلاً مجاز و Resource مشخص انجام می‌شه. سناریوی دسترسی مجاز، revoke membership و تلاش مجدد را در integration test قرار می‌دهم. درباره cache یا JWT stale نیز سیاست مشخص می‌خواهم.

**Example** کاربر از Group مالی حذف شده؛ Request بعدی Download فاکتور باید رد بشه و Cache Permission Invalid بشه.

**Follow-up** Revocation، authorization cache، token expiry.

## 1359. Browser boundaries — What is an origin?

Origin در مرورگر چیست؟

> Origin از Scheme، Host و Port تشکیل می‌شه. دو URL با Port یا Protocol متفاوت ممکنه Cross-origin باشن حتی اگر Subdomain یا Site مشترک داشته باشن. Origin از scheme، host و port تشکیل می‌شود. تغییر هر مورد origin متفاوت است، حتی اگر نام دامنه مشابه باشد.

**Example** https://app.example.com و https://api.example.com Origin متفاوت دارن و برای Fetch Browser CORS لازم می‌شه.

**Follow-up** Same-Origin Policy، schemeful site، CORS.

## 1360. Browser boundaries — What is a preflight?

درخواست Preflight در CORS چیست؟

> Preflight یک OPTIONS Request مرورگر برای بررسی مجاز بودن Method/Headerهای Cross-origin خاصه. Server با CORS Headerهای مناسب پاسخ می‌ده و Browser در صورت پذیرش Request اصلی رو می‌فرسته. مرورگر برای بعضی درخواست‌های cross-origin ابتدا OPTIONS همراه origin و method یا headerهای مورد نظر می‌فرستد. پاسخ policy را تعیین می‌کند.

**Example** PATCH با Authorization Header از UI جدا باعث Preflight می‌شه؛ Gateway باید OPTIONS رو درست پاسخ بده.

**Follow-up** Access-Control-Allow-Methods/Headers، max-age، SOP.

## 1361. Browser boundaries — Why specify explicit credentialed origins?

چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟

> در Credentialed CORS نمی‌تونم wildcard را به‌عنوان Origin مجاز برای خواندن Response همراه Credential استفاده کنم. Origin باید دقیق و از Allowlist معتبر انتخاب بشه. هنگام CORS credentialed، wildcard origin مجاز نیست و origin باید مطابق allowlist باشد. کنترل دسترسی سمت سرور همچنان لازم است.

**Example** Cookie Session پنل فقط برای https://app.example.com اجازه Credentialed CORS داره، نه هر Origin ارسال‌شده.

**Follow-up** Allow-Credentials، Vary Origin، Origin validation.

## 1362. Browser boundaries — Does CORS authenticate API clients?

آیا CORS هویت Client API را احراز می‌کند؟

> CORS Policy مرورگره و Client غیرمرورگری می‌تونه مستقیماً API رو فراخوانی کنه. Authentication و Authorization در Backend لازمه و CORS فقط تعامل Browser رو کنترل می‌کنه. CORS سیاست مرورگر برای دسترسی JavaScript cross-origin است. clientهای غیرمرورگری به آن مقید نیستند و endpoint به auth مستقل نیاز دارد.

**Example** curl می‌تونه حتی بدون CORS Header به /orders Request بده اما Token و Policy معتبر همچنان نیاز داره.

**Follow-up** SOP، origin spoofing، API authentication.

## 1363. Browser boundaries — When should Vary Origin be sent?

چه زمانی Vary: Origin بفرستیم؟

> اگر Response CORS بسته به Origin درخواست تغییر می‌کنه، Vary: Origin کمک می‌کنه Cache پاسخ Origin متفاوت رو اشتباه Reuse نکنه. وقتی پاسخ CORS بر اساس Origin درخواست تغییر می‌کند، Vary: Origin از reuse اشتباه توسط cache مشترک جلوگیری می‌کند.

**Example** CDN برای UI شرکت A و B Response متفاوت CORS داره؛ Vary رو در Header اضافه می‌کنم.

**Follow-up** HTTP caching، CDN، Access-Control-Allow-Origin.

## 1364. CSRF protection — When is CSRF relevant?

CSRF چه زمانی یک خطر محسوب می‌شود؟

> CSRF زمانی مطرحه که Browser Credential مثل Session Cookie رو خودکار همراه Request به سایت هدف بفرسته و Action بدون قصد کاربر اجرا بشه. CORS خواندن Response رو محدود می‌کنه ولی ارسال بعضی Requestها ممکنه انجام بشه.

**Example** برای تغییر Email با Cookie Session، CSRF Token و Origin Check می‌ذارم.

**Follow-up** SameSite، synchronizer token، XSS bypass.

## 1365. CSRF protection — How does an anti-CSRF token help?

Anti-CSRF Token چطور محافظت می‌کند؟

> Anti-CSRF Token مقداری غیرقابل حدسه که Request معتبر باید در Field یا Header ارسال کنه و Server با Session یا Policy مربوطه Validate می‌کنه. توکن unpredictable و مرتبط با session یا درخواست به عملیات دارای تغییر state اضافه می‌شود و سرور آن را verify می‌کند.

**Example** برای POST تغییر حساب، Token از Session صادر و در Header X-CSRF-Token بررسی می‌شه.

**Follow-up** Synchronizer token، signed double-submit، Origin.

## 1366. CSRF protection — Why keep GET free of state changes?

چرا GET نباید باعث تغییر وضعیت شود؟

> GET طبق HTTP Semantic باید Safe باشه و نباید Action تغییردهنده State تجاری اجرا کنه. Browser، crawler و prefetch ممکنه GET رو خودکار فراخوانی کنن. GET و سایر روش‌های safe برای retrieval تعریف می‌شوند. تغییر state از طریق link می‌تواند با navigation یا prefetch ناخواسته اجرا شود.

**Example** حذف سفارش رو با DELETE یا POST مناسب و Authorization/CSRF اجرا می‌کنم، نه لینک GET /delete.

**Follow-up** HTTP safety، idempotency، CSRF و caching.

## 1367. CSRF protection — Is SameSite enough on its own?

آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟

> SameSite ریسک CSRF رو کم می‌کنه ولی همه معماری‌ها و حالت‌های Cross-site را پوشش نمی‌ده. XSS در Origin معتبر هم می‌تونه محدودیت‌ها رو دور بزنه. برای عملیات حساس کنترل Token و Origin اضافه می‌کنم. SameSite دفاع تکمیلی است و پوشش به حالت cookie، مرورگر و ساختار site وابسته است. برای عملیات حساس token یا origin verification مناسب است.

**Example** SSO با Cookie خاص ممکنه SameSite=None نیاز داشته باشه؛ CSRF Token و Origin Allowlist رو حفظ می‌کنم.

**Follow-up** SameSite modes، CSRF token، SOP.

## 1368. CSRF protection — Where do you check request origin?

Origin درخواست را کجا بررسی کنیم؟

> Origin یا در شرایط لازم Referer رو برای Actionهای تغییردهنده State با Origin مجاز مقایسه می‌کنم و حالت نبودن Header رو طبق Threat Model Fail-closed یا با کنترل Token مدیریت می‌کنم. برای درخواست state-changing در سرور، Origin را با origin مجاز مقایسه می‌کنم و در نبود آن طبق سیاست Referer را بررسی می‌کنم.

**Example** برای POST حساس در پنل، فقط Origin واقعی UI رو قبول می‌کنم و CSRF Token رو Validate می‌کنم.

**Follow-up** Origin Header، Referer، proxy trusted headers.

## 1369. Output safety — Why does escaping depend on context?

چرا Escape کردن داده به Context خروجی وابسته است؟

> Output Encoding باید برای Context مقصد باشه. HTML Text، Attribute، JS، CSS و URL قواعد متفاوت دارن. Encoding اشتباه ممکنه ورودی رو در Sink خطرناک قابل اجرا بذاره. HTML text، attribute، JavaScript و URL قواعد escaping و parsing متفاوت دارند. استفاده از API امن متناسب با context ریسک XSS را کم می‌کند.

**Example** در Template نام کاربر به شکل Text Escape می‌شه ولی URL لینک باید Scheme Allowlist و Encoding مناسب داشته باشه.

**Follow-up** Context-aware escaping، XSS، Sanitization.

## 1370. Output safety — What is a safe default for plain text?

روش امن نمایش متن ساده کاربر چیست؟

> برای Text معمول از API یا Frameworkی استفاده می‌کنم که خروجی رو به عنوان Text Render کنه. textContent در DOM و JSX عادی React مناسب هستن. HTML خام باید Sanitization جدا داشته باشه. داده متن ساده را از طریق escaping خودکار template یا API امن textContent render می‌کنم. از sinkهای HTML خام پرهیز می‌کنم.

**Example** توضیح محصول رو با <span>{description}</span> نمایش می‌دم و مستقیم innerHTML اختصاص نمی‌دم.

**Follow-up** DOM sinks، React escaping، CSP.

## 1371. Output safety — What if users need rich text?

اگر کاربر نیاز به Rich Text دارد چه کنیم؟

> برای Rich Text، Sanitizer معتبر با Allowlist Tag/Attribute و Scheme URL استفاده می‌کنم. Encoding ساده همه HTML را متن می‌کنه و هدف Rich Text متفاوت هست. Policy Sanitizer باید به‌روز باشه. Rich text را با sanitizer شناخته‌شده و allowlist تگ و attribute مورد نیاز پاک می‌کنم. URL schemeها و خروجی ویرایشگر نیز بررسی می‌شوند.

**Example** برای Comment HTML فقط Tagهای مجاز Markdown/Formatting رو نگه می‌دارم و Script، Event Handler و URL خطرناک حذف می‌شن.

**Follow-up** DOMPurify، Trusted Types، CSP، sanitization.

## 1372. Output safety — What does CSP add?

Content Security Policy چه لایه‌ای اضافه می‌کند؟

> CSP Policy مرورگر برای محدود کردن منابع اجرایی و ارتباطیه. با nonce/hash و script-src مناسب احتمال اجرای Script غیرمجاز کم می‌شه. باید در کنار Output Encoding و رفع XSS باشه. CSP منابع script و رفتارهای اجرای کد را طبق policy محدود می‌کند. nonce یا hash مناسب و reportها به دفاع چندلایه کمک می‌کنند.

**Example** ابتدا CSP Report-Only رو برای UI ارزیابی و بعد Policy سخت‌گیرانه متناسب با Scriptهای مجاز فعال می‌کنم.

**Follow-up** script-src، nonce، strict-dynamic، report-only.

## 1373. Output safety — How do you handle user-provided links?

چطور لینک واردشده توسط کاربر را بررسی کنیم؟

> برای لینک کاربر URL رو با Parser معتبر بررسی و Schemeهای مجاز مثل https رو Allow می‌کنم. نمایش URL در HTML یا استفاده به‌عنوان Destination Server قواعد جدا داره. URL را parse کرده و scheme و در صورت نیاز host را allowlist می‌کنم. encoding و context خروجی را هم بررسی می‌کنم.

**Example** در Profile لینک وب‌سایت فقط URL https معتبر پذیرفته می‌شه و در UI Attribute encoding رعایت می‌شه.

**Follow-up** URL scheme، XSS، open redirect، SSRF.

## 1374. Input validation — Validation or sanitization?

تفاوت Validation و Sanitization چیست؟

> Validation بررسی می‌کنه ورودی قرارداد نوع، Range و ساختار رو داره. Sanitization محتوا رو طبق Policy Transform یا حذف می‌کنه. هر کدوم در Boundary مناسب و بر اساس Context استفاده می‌شن. Validation ورودی را با قواعد type، domain و length قبول یا رد می‌کند. Sanitization تبدیل کنترل‌شده داده برای context مشخص است.

**Example** DTO برای age عدد معتبر می‌خواد، Rich Text Sanitizer هم Tagهای غیرمجاز رو حذف می‌کنه.

**Follow-up** Schema validation، encoding، type coercion.

## 1375. Input validation — Where should size limits apply?

محدودیت حجم ورودی در کدام لایه اعمال شود؟

> Size Limit بهتره در Gateway و Application قبل از Parsing یا Allocation سنگین و در Endpoint فایل هم اعمال بشه. برای محتوای فشرده Deflate/Zip Bomb و اندازه پس از Decode رو هم در نظر می‌گیرم. حد حجم را در edge، parser و لایه عملیات واقعی اعمال می‌کنم. فایل فشرده و streaming نیز سقف حجم خروجی و زمان نیاز دارند.

**Example** برای JSON API سقف Body و برای Upload سقف Stream و زمان پردازش تعیین می‌کنم.

**Follow-up** 413، streaming، DoS prevention، compression.

## 1376. Input validation — Why allowlist writable properties?

چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟

> Writable Property Allowlist برای جلوگیری از Mass Assignment لازمه، چون Entity ممکنه فیلد role، ownerId یا status داخلی داشته باشه. فقط Fieldهای مجاز را از DTO به Domain Command Map می‌کنم. DTO و فهرست فیلدهای قابل نوشتن از mass assignment جلوگیری می‌کند. permission تغییر هر فیلد حساس نیز لازم است.

**Example** PATCH profile فقط name و avatar می‌گیره و حتی اگر role=admin ارسال شد اعمال نمی‌شه.

**Follow-up** Mass assignment، DTO whitelist، BOPLA.

## 1377. Input validation — How should dynamic sort fields work?

چطور نام ستون Sort پویا را مدیریت کنیم؟

> برای Sort Field نمی‌تونم همیشه Parameter Binding مقدار رو جایگزین Identifier SQL کنم. یک Mapping مجاز از نام API به ستون معتبر تعریف و Direction رو Enum می‌کنم. نام فیلد و جهت sort از enum معتبر به query expression ثابت map می‌شوند. پارامتر binding برای value استفاده می‌شود.

**Example** sort=createdAt به order.created_at نگاشت می‌شه و ASC/DESC از مقادیر ثابت انتخاب می‌شن.

**Follow-up** SQL injection، identifiers، allowlist، QueryBuilder.

## 1378. Input validation — Why retain database constraints?

چرا با وجود اعتبارسنجی برنامه Constraint دیتابیس لازم است؟

> Constraintهای DB از Invariant داده در همه Pathها و Race Conditionها محافظت می‌کنن. Validation برنامه پیام خطای خوب می‌ده ولی بین بررسی و Write ممکنه وضعیت تغییر کنه. Validation برنامه تجربه خطای مناسب می‌دهد و DB constraint در برابر race، jobها و نویسندگان دیگر invariant را حفظ می‌کند.

**Example** برای Email یکتا هم DTO Validate و هم UNIQUE Constraint روی DB می‌ذارم.

**Follow-up** Unique، Foreign Key، CHECK، Transaction.

## 1379. File safety — Why distrust a supplied MIME type?

چرا MIME Type ارسالی هنگام Upload را به‌تنهایی معتبر ندانیم؟

> MIME ارسال‌شده توسط Client قابل تغییر هست. باید نوع واقعی داده با Magic Bytes/Parser مناسب و Allowlist بررسی بشه، اما این هم تضمین بی‌خطر بودن فایل نیست. MIME اعلامی client قابل جعل است. نوع واقعی، signature و parser مناسب به همراه سیاست allowlist بررسی می‌شوند.

**Example** برای Upload تصویر Content Type، اندازه و Decode معتبر رو بررسی و فایل رو در مسیر ایزوله ذخیره می‌کنم.

**Follow-up** File signature، polyglot files، malware scanning.

## 1380. File safety — How do you choose a storage filename?

نام فایل ذخیره‌شده را چطور تعیین کنیم؟

> نام فایل ذخیره‌شده رو خود Server با ID امن می‌سازه و نام اصلی فقط Metadata قابل نمایش هست. از استفاده Path کنترل‌شده کاربر جلوگیری می‌کنم. نام ذخیره‌سازی را با شناسه تولیدشده سمت سرور تعیین می‌کنم و نام اصلی را metadata در نظر می‌گیرم. مسیر فایل نباید از ورودی خام ساخته شود.

**Example** فایل قرارداد با UUID در Object Storage ثبت می‌شه و OriginalFilename با Encoding مناسب نمایش داده می‌شه.

**Follow-up** Path traversal، object storage key، content disposition.

## 1381. File safety — Where should unreviewed files live?

فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟

> فایل‌های تأییدنشده رو در Quarantine با دسترسی خصوصی ذخیره می‌کنم و بعد از بررسی Type، Size و Scan به فضای قابل استفاده منتقل می‌کنم. Status فایل در DB قابل ردیابیه. فایل بررسی‌نشده در quarantine خصوصی با دسترسی محدود قرار می‌گیرد. بعد از اسکن و validation وضعیت انتشار تغییر می‌کند.

**Example** Uploaded invoice تا پایان Scan برای Download دیگران در دسترس نیست.

**Follow-up** Quarantine bucket، scanning، asynchronous processing.

## 1382. File safety — How do you authorize download?

چطور دسترسی به دانلود فایل را بررسی کنیم؟

> Download باید Authorization روی Resource و مالکیت رو بررسی کنه و بعد Stream یا Signed URL محدود صادر کنه. داشتن Object Key به معنی مجوز نیست. مالکیت و مجوز resource را سمت سرور بررسی می‌کنم. signed URL کوتاه‌عمر بعد از authorization می‌تواند انتقال فایل را انجام دهد.

**Example** API فایل Tenant رو بررسی می‌کنه و URL کوتاه‌عمر برای همون Object صادر می‌کنه.

**Follow-up** Signed URL، Content-Disposition، BOLA، private bucket.

## 1383. File safety — Why bound processing after upload?

چرا منابع پردازش بعد از آپلود را محدود کنیم؟

> پردازش فایل بعد از Upload ممکنه CPU، RAM یا Disk زیاد مصرف کنه. محدودیت ابعاد/حجم پس از Decode، Time Limit و Worker جدا برای Isolation در نظر می‌گیرم. Parser و decoder ممکن است CPU یا حافظه زیادی مصرف کنند. محدودیت ابعاد، decompressed size، زمان و sandbox لازم‌اند.

**Example** تصویر کوچک ظاهری ممکنه ابعاد Decode بسیار بزرگ داشته باشه. Worker با Memory limit و سقف Pixel پردازش می‌کنه.

**Follow-up** Zip bomb، CPU limits، sandbox، backpressure.

## 1384. Outbound requests — Why avoid arbitrary destination URLs?

چرا مقصد URL دلخواه برای درخواست خروجی سرویس خطرناک است؟

> URL کنترل‌شده کاربر می‌تونه Backend رو به مقصد خصوصی یا Metadata زیرساخت هدایت کنه. برای قابلیت Fetch ترجیحاً مقصدهای مجاز صریح و اعتبارسنجی مقصد واقعی استفاده می‌کنم. URL دلخواه می‌تواند درخواست به شبکه خصوصی، metadata یا سرویس داخلی بسازد. مقصد مجاز، DNS و IP نهایی را با کنترل شبکه بررسی می‌کنم.

**Example** برای Import تصویر فقط Hostهای معتبر تعریف می‌شن و مسیر Redirect و DNS/IP نهایی بررسی می‌شه.

**Follow-up** SSRF، DNS rebinding، allowlist، egress.

## 1385. Outbound requests — Where does egress policy help?

Egress Policy کجا کمک می‌کند؟

> Egress Policy لایه شبکه‌ایه که اتصال خروجی سرویس رو به مقصدهای لازم محدود می‌کنه. اگر Validation داخل برنامه شکست خورد، ریسک دسترسی به شبکه خصوصی کاهش پیدا می‌کنه. کنترل egress لایه مستقل برای محدود کردن پروتکل و مقصدهای قابل دسترسی سرویس ایجاد می‌کند. policy برنامه نیز ضروری است.

**Example** Image Fetcher فقط از طریق Proxy مجاز به Internet می‌ره و به شبکه DB/Metadata دسترسی نداره.

**Follow-up** Kubernetes NetworkPolicy، egress proxy، firewall.

## 1386. Outbound requests — Why control redirects on server requests?

چرا Redirect درخواست سمت سرور را کنترل کنیم؟

> Redirect ممکنه URL ابتدا مجاز رو به مقصد ممنوع هدایت کنه. Fetch Server-side باید Redirect خودکار رو Disable یا هر Hop و IP واقعی رو مجدداً Validate کنه. Redirect ممکن است مقصد مجاز اولیه را به IP یا host غیرمجاز تغییر دهد. هر hop را دوباره validate یا redirect را غیرفعال می‌کنم.

**Example** URL تصویر دامنه مجاز به آدرس سرویس داخلی Redirect می‌ده؛ Client سرور Redirect رو رد می‌کنه.

**Follow-up** SSRF، DNS pinning، redirect policy.

## 1387. Outbound requests — What limits should a fetch have?

فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟

> برای Fetch خارجی Deadline/Timeout، حداکثر اندازه Response، تعداد Redirect و Concurrency محدود می‌ذارم تا درخواست کند یا بزرگ منابع رو اشباع نکنه. Cancellation واقعی رو با API سازگار اعمال می‌کنم. Deadline اتصال و خواندن، محدودیت تعداد redirect و حداکثر response bytes از مصرف نامحدود منابع جلوگیری می‌کنند.

**Example** Import URL از fetch با AbortSignal استفاده می‌کنه و Stream بعد سقف تعیین‌شده قطع می‌شه.

**Follow-up** AbortController، Backpressure، rate limit و response size.

## 1388. Outbound requests — How do you handle provider credentials?

Credential سرویس خارجی را چطور مدیریت کنیم؟

> Credential سرویس بیرونی رو فقط به مقصد مورداعتماد و Scope لازم می‌فرستم. Headerهای Authorization رو در Redirect یا Proxy غیرمجاز Forward نمی‌کنم و Secret در Log نمیاد. Credential provider در secret store قرار می‌گیرد و فقط به مقصد مشخص ارسال می‌شود. headerهای حساس هنگام خطا یا redirect حفاظت می‌شوند.

**Example** Token API بانک فقط به Base URL ثابت و مسیرهای مجاز Payment Service ارسال می‌شه.

**Follow-up** Secret scope، redirects، TLS، credential forwarding.

## 1389. Secrets management — Why separate environment credentials?

چرا Credential محیط‌های توسعه و تولید جدا باشند؟

> Credential جدا برای Production، Staging و Dev جلوی دسترسی محیط کم‌امنیت‌تر به داده حساس Production رو می‌گیره. هر Environment Policy و Rotation مستقل داره. credential جدا برای dev، staging و production سطح آسیب و دسترسی متقاطع را محدود می‌کند. scope و مالک هر secret مشخص می‌شود.

**Example** CI تست از DB User تست استفاده می‌کنه و به Secret دیتابیس Production دسترسی نداره.

**Follow-up** Environment isolation، IAM، least privilege.

## 1390. Secrets management — Where should application secrets be delivered?

Secret برنامه از چه مسیری به سرویس برسد؟

> Secrets رو از Secret Manager یا Workload Identity به سرویس می‌رسونم، با دسترسی حداقلی و Audit. از Commit، Image Layer و Log کردن Secret جلوگیری می‌کنم. Env Injection در صورت استفاده با کنترل Exposure انجام می‌شه.

**Example** Pod با Service Account اختصاصی Credential کوتاه‌عمر DB رو از Vault می‌گیره.

**Follow-up** Vault، KMS، workload identity، rotation.

## 1391. Secrets management — Why prefer short-lived credentials?

چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟

> Credential کوتاه‌عمر زمان قابل سوءاستفاده بعد از Leak رو محدود می‌کنه و نیاز به Secret ثابت در فایل را کاهش می‌ده. باید Renewal و Expiry Failure رو طراحی کنم. Credential کوتاه‌عمر پنجره سوءاستفاده را محدود می‌کند و با identity workload و renewal خودکار مدیریت می‌شود.

**Example** Worker با Temporary Cloud Credential فقط دسترسی Bucket خودش رو برای زمان محدود داره.

**Follow-up** STS، dynamic secret، token expiration.

## 1392. Secrets management — What is the first response to a disclosed key?

اولین اقدام هنگام لو رفتن یک کلید دسترسی چیست؟

> در افشای Key ابتدا Revoke/Rotate می‌کنم و بعد دامنه استفاده، Logs و سیستم‌های وابسته رو بررسی می‌کنم. حذف از Git History به‌تنهایی Key رو نامعتبر نمی‌کنه. کلید افشاشده را با توجه به اثر عملیاتی سریع revoke یا rotate کرده و دسترسی مشکوک، محل انتشار و وابستگی‌ها را بررسی می‌کنم.

**Example** API Key لو رفته در Repository رو غیرفعال، Secret جدید Deploy و درخواست‌های مشکوک رو Audit می‌کنم.

**Follow-up** Incident response، secret scanning، blast radius.

## 1393. Secrets management — How do you verify rotation?

چطور موفق بودن Rotation را تأیید کنیم؟

> Rotation موفق فقط ساخت Key جدید نیست. باید مصرف‌کننده‌ها روی Credential جدید کار کنن، Key قدیمی پس از Transition نامعتبر بشه و Error/Alert بررسی بشه. استفاده واقعی از کلید جدید، سلامت سرویس و رد credential قدیمی را آزمایش می‌کنم. وابستگی فراموش‌شده و audit را بررسی می‌کنم.

**Example** در DB Password Rotation اتصال‌های جدید با Password تازه Validate می‌شن و قبلی بعد از Drain باطل می‌شه.

**Follow-up** Dual-key rotation، rollback، credential expiry.

## 1394. Security logging — What belongs in an audit event?

در Audit Event چه اطلاعاتی ثبت کنیم؟

> Audit Event باید Actor، Action، Resource، Outcome، Timestamp و Correlation ID معتبر داشته باشه. برای تغییر حساس مقدار مناسب و دلیل ثبت می‌کنم و از Secret/PII اضافه پرهیز می‌کنم. actor، action، target، outcome، timestamp و correlation ID با حداقل داده حساس ثبت می‌شوند. برای عملیات حساس audit غیرقابل تغییر اهمیت دارد.

**Example** در Approve Payment شناسه Approver، Payment ID، Status قبل و بعد و requestId ثبت می‌شه.

**Follow-up** Audit trail، integrity، retention، access control.

## 1395. Security logging — Why avoid complete request headers?

چرا همه Headerهای درخواست را ذخیره نکنیم؟

> Header کامل ممکنه Authorization، Cookie، API Key و اطلاعات شخصی داشته باشه. Logging رو با Allowlist فیلدهای لازم و Redaction طراحی می‌کنم. Header ممکن است Authorization، Cookie، API key یا PII داشته باشد. فقط فیلدهای allowlist و نسخه redact شده ثبت می‌شوند.

**Example** به‌جای dump request.headers فقط content-type، requestId و Agent خلاصه ثبت می‌کنم.

**Follow-up** PII، data minimization، Structured logging.

## 1396. Security logging — How do you preserve log integrity?

چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟

> Log Integrity با دسترسی محدود Write/Read، Centralized append-oriented storage و در صورت نیاز Tamper-evident control محافظت می‌شه. Actor عادی نباید بتونه Audit خودش رو حذف کنه. ارسال به مقصد کنترل‌شده با permission محدود، retention و کنترل tampering به تحقیق حادثه کمک می‌کند.

**Example** Audit پرداخت به Storage با Retention Policy و IAM مستقل از Application ارسال می‌شه.

**Follow-up** Immutable logs، WORM، SIEM، retention.

## 1397. Security logging — What should trigger an alert?

چه رویدادی باید هشدار امنیتی ایجاد کند؟

> Alert باید بر اساس Risk و الگوی قابل اقدام مثل Login Failure غیرعادی، Permission Change، Reuse Token یا Export حجیم باشه. Threshold و Context برای کاهش False Positive مهمه. هشدار روی الگوهای abuse، تغییر privilege، استفاده credential مشکوک و رخدادهای با impact بالا تعریف می‌شود. rate و context false positive را کم می‌کنند.

**Example** چند تلاش Approve از Identity جدید خارج از زمان عادی باعث بررسی و Step-up می‌شه.

**Follow-up** SIEM، anomaly detection، incident triage.

## 1398. Security logging — Why synchronize clocks?

چرا ساعت سرویس‌ها را همگام کنیم؟

> زمان هماهنگ برای مرتب کردن رویدادهای سرویس‌ها و Incident Timeline ضروریه. UTC Timestamp و Clock Sync به تحلیل Trace و Token Expiry کمک می‌کنه. Timestamp دقیق و timezone استاندارد ارتباط رویدادهای چند سرویس را ممکن می‌کند. drift ساعت نیز مقدار اعتبار token را تحت تأثیر می‌گذارد.

**Example** Audit Gateway و DB از زمان UTC و Trace ID استفاده می‌کنن تا ترتیب رویداد پرداخت قابل بررسی باشه.

**Follow-up** NTP، clock skew، correlation، distributed causality.

## 1399. Supply chain — What does a lockfile guarantee?

Lockfile چه چیزی را تضمین می‌کند؟

> Lockfile نسخه و اطلاعات Resolution وابستگی‌ها رو Pin می‌کنه و Build تکرارپذیرتر می‌شه. به‌تنهایی نبود آسیب‌پذیری یا اعتماد به Package رو تضمین نمی‌کنه. Lockfile نسخه و اطلاعات integrity dependency tree را برای نصب بازتولیدپذیر تثبیت می‌کند. امنیت بسته‌های pin شده همچنان باید بررسی شود.

**Example** در CI از npm ci و Lockfile Review همراه Audit و SCA استفاده می‌کنم.

**Follow-up** Dependency integrity، npm ci، supply chain.

## 1400. Supply chain — What is an SBOM?

SBOM چیست؟

> SBOM فهرست اجزای نرم‌افزاری و نسخه‌های مستقیم و Transitive محصوله. کمک می‌کنه هنگام CVE معلوم بشه کدوم Artifact یا سرویس متأثره. SBOM فهرست اجزا و نسخه‌های نرم‌افزار، dependencyها و شناسه build را برای asset tracking و پاسخ به آسیب‌پذیری فراهم می‌کند.

**Example** برای Image Production یک SBOM تولید و همراه Digest نگه می‌دارم تا آسیب‌پذیری Library سریع پیدا بشه.

**Follow-up** CycloneDX، SPDX، SCA، provenance.

## 1401. Supply chain — How do you prioritize a dependency fix?

چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟

> برای اولویت Fix وابستگی فقط CVSS رو نمی‌بینم؛ Reachability مسیر آسیب‌پذیر، Exposure سرویس، Exploitability، Asset impact و Fix available رو بررسی می‌کنم. شدت آسیب‌پذیری، reachability مسیر آسیب، exposure سرویس و availability patch را کنار هم می‌سنجم. نسخه جدید باید تست شود.

**Example** CVE در HTTP Parser عمومی که مستقیم اینترنتی هست اولویت بالاتری از Dependency Dev-only غیرقابل دسترس داره.

**Follow-up** CVSS، EPSS، exploitability، compensating controls.

## 1402. Supply chain — Why isolate CI permissions?

چرا سطح دسترسی CI را محدود کنیم؟

> CI روی کد PR غیرقابل اعتماد ممکنه اجرا بشه. Jobها Permission و Secretهای حداقلی داشته باشن و Deploy Credential فقط در Stage/Branch تأییدشده فعال باشه. Pipeline و job خارجی را با حداقل token scope و تفکیک محیط اجرا می‌کنم. کد PR غیرقابل اعتماد نباید secret deploy دریافت کند.

**Example** PR Fork فقط تست اجرا می‌کنه و به Token Deploy Production دسترسی نداره.

**Follow-up** CI isolation، ephemeral runner، OIDC، branch protection.

## 1403. Supply chain — How do you ship a patched image?

چطور Image اصلاح‌شده امنیتی را منتشر کنیم؟

> برای Patch Image، Dependency/Base Image رو Update، Build جدید و Scan/Test می‌کنم و Artifact immutable با Digest جدید منتشر می‌کنم. Rollout و قابلیت Revert سازگار رو بررسی می‌کنم. نسخه base یا dependency را patch و image جدید build می‌کنم، scan و test می‌گیرم و digest جدید را rollout می‌کنم.

**Example** برای CVE روی Node Base Image، Dockerfile/Lockfile اصلاح و Canary Release زیر Metrics اجرا می‌شه.

**Follow-up** Image scanning، digest، SBOM، rollout.

## 1404. Threat modeling — What is a trust boundary?

Trust Boundary چیست؟

> Trust Boundary جاییه که سطح Trust، Identity یا Privilege تغییر می‌کنه؛ داده عبوری باید Authenticate، Authorize و Validate بشه. شبکه داخلی به‌تنهایی اعتماد ایجاد نمی‌کنه. Trust boundary نقطه عبور داده یا کنترل بین ناحیه‌هایی با سطح اعتماد متفاوت است. authentication، validation و authorization در این مرزها تعیین می‌شوند.

**Example** مرز Browser به Gateway و Gateway به Payment Service رو جدا با Policy مشخص بررسی می‌کنم.

**Follow-up** Threat modeling، data flow diagram، Zero Trust.

## 1405. Threat modeling — Which assets need explicit protection?

در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟

> Assetهای مهم بر اساس ارزش تجاری، حساسیت داده و پیامد از دست رفتن مشخص می‌شن. Credential، داده شخصی، Balance و Audit Trail نیاز به سطح حفاظت مناسب دارن. دارایی بر اساس confidentiality، integrity و availability و اثر کسب‌وکار اولویت‌بندی می‌شود.

**Example** در Payment Service Ledger، Signing Key و Customer PII رو با کنترل‌های متفاوت حفاظت می‌کنم.

**Follow-up** Asset inventory، classification، confidentiality/integrity/availability.

## 1406. Threat modeling — How do you prioritize controls?

چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟

> Controlها رو بر اساس احتمال و Impact حمله، Exposure و هزینه/اثربخشی انتخاب می‌کنم. اول مسیرهای پرریسک مثل Access Control، Injection و Secret leakage رو پوشش می‌دم. احتمال، قابلیت exploit، exposure و impact را در کنار هزینه و اثربخشی کنترل ارزیابی می‌کنم. مالک و روش بررسی هر کنترل مشخص است.

**Example** برای API اسناد چندمستاجری، Tenant Isolation و Audit قبل از بهینه‌سازی کنترل‌های کم‌ریسک اولویت دارن.

**Follow-up** Risk assessment، STRIDE، defense in depth.

## 1407. Threat modeling — How do you verify a control in CI?

چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟

> برای کنترل امنیتی Test قابل تکرار در CI می‌نویسم که رفتار را روی سناریوی مثبت و منفی بررسی کنه. Static/Dynamic Scan کمک می‌کنه ولی Test Domain-specific مهمه. کنترل را با تست مثبت و منفی، regression و policy gate قابل اجرا می‌کنم. نتیجه test باید failure واضح داشته باشد.

**Example** در E2E کاربر Tenant A درخواست ID متعلق به Tenant B می‌ده و Response مناسب و نبود Side Effect رو Assert می‌کنم.

**Follow-up** SAST/DAST، contract test، authorization regression.

## 1408. Threat modeling — What is residual risk?

Residual Risk چیست؟

> Residual Risk ریسکیه که بعد از Controlهای اعمال‌شده باقی می‌مونه. باید قابل‌فهم ثبت، مالک و بازه بررسی داشته باشه و طبق سیاست سازمان پذیرفته یا کاهش داده بشه. Residual risk خطر باقی‌مانده پس از اجرای کنترل‌هاست. باید ثبت، دارای مالک و طبق سیاست پذیرفته یا کاهش یابد.

**Example** با Rate Limit و MFA ریسک تصاحب حساب کم می‌شه اما Recovery مسیر حساس باقی می‌مونه و کنترل و Monitor می‌خواد.

**Follow-up** Risk acceptance، mitigation، risk owner، review cadence.

## 1706. What is the difference between Authentication and Authorization?

فرق Authentication و Authorization چیست؟

> Authentication هویت کاربر رو تأیید می‌کنه، درحالی‌که Authorization مشخص می‌کنه کاربر پس از احراز هویت اجازه انجام چه عملیات و دسترسی به چه منابعی رو داره. مثلاً Login موفق به معنی مجاز بودن کاربر برای مشاهده تمام اسناد نیست. بررسی Authorization باید در سمت Backend و متناسب با منبع و عملیات انجام شود.

**Example** در API سفارش JWT هویت کاربر رو مشخص می‌کنه و Guard/Policy بررسی می‌کنه کاربر اجازه دسترسی به Order همان Tenant رو داره.

**Follow-up** What is Multi-Factor Authentication? · What is Role-Based Access Control?

**کلیدواژه‌ها** Authentication Authorization Identity Access Control Permissions

## 1707. What is the difference between Encryption, Hashing, and Encoding?

فرق Encryption و Hashing و Encoding چیست؟

> Encryption داده رو با استفاده از کلید به فرمتی غیرقابل خواندن تبدیل می‌کنه و امکان بازیابی آن با کلید مناسب وجود داره. Hashing یک تبدیل یک‌طرفه است و برای ذخیره پسورد از الگوریتم‌هایی مانند Argon2 استفاده می‌کنیم. Encoding صرفاً تغییر فرمت داده برای انتقال یا ذخیره‌سازی است و هدف امنیتی نداره؛ مانند Base64.

**Example** رمز دیتابیس قابل بازیابی رو Encryption، پسورد حساب رو Argon2id و داده Binary در JSON رو Base64 می‌کنم.

**Follow-up** What is AES-GCM? · What is a Digital Signature?

**کلیدواژه‌ها** Encryption Hashing Encoding AES Argon2 Base64

## 1708. What is SQL Injection and how can you prevent it?

حمله SQL Injection چیست و چگونه از آن جلوگیری می‌کنید؟

> SQL Injection زمانی اتفاق می‌افتد که ورودی کنترل‌نشده کاربر وارد ساختار Query شود و مهاجم بتواند منطق اجرای SQL رو تغییر دهد. مهم‌ترین راهکار جلوگیری، استفاده از Parameterized Queries و Prepared Statements هست. همچنین باید سطح دسترسی Database User رو محدود کنیم و از ساخت Query با String Concatenation اجتناب کنیم.

**Example** در TypeORM از where("user.email = :email", {email}) استفاده می‌کنم. برای Sort Field از Allowlist استفاده می‌کنم.

**Follow-up** What are Prepared Statements? · Can ORM completely prevent SQL Injection?

**کلیدواژه‌ها** SQL Injection Parameterized Query Prepared Statement ORM Database

## 1709. What is Cross-Site Scripting (XSS)?

حمله XSS چیست و چه انواعی دارد؟

> XSS آسیب‌پذیری‌ای است که مهاجم از طریق آن می‌شهد اسکریپت مخرب رو در مرورگر قربانی اجرا کند. سه نوع اصلی آن Stored XSS، Reflected XSS و DOM-based XSS هستن. برای جلوگیری باید از Output Encoding، Sanitization، Content Security Policy و روش‌های امن نمایش داده استفاده کنیم. در React خروجی معمولی JSX به‌صورت پیش‌فرض Escape می‌شه، اما استفاده ناامن از dangerouslySetInnerHTML همچنان می‌شهد خطرناک باشد.

**Example** در React توضیح سفارش رو به صورت Text Render می‌کنم و اگر Rich Text لازم شد Sanitizer معتبر و CSP می‌ذارم.

**Follow-up** What is Content Security Policy? · What is the difference between XSS and CSRF?

**کلیدواژه‌ها** XSS Stored Reflected DOM CSP Sanitization

## 1710. What is Cross-Site Request Forgery (CSRF)?

حمله CSRF چیست و چگونه از آن جلوگیری می‌کنید؟

> CSRF حمله‌ای است که در آن مهاجم کاربر احراز هویت‌شده رو فریب می‌دهد تا بدون اطلاع خودش درخواستی به یک سرویس ارسال کند. این حمله معمولاً زمانی خطرناک است که مرورگر اعتبارنامه‌هایی مانند Cookie رو به‌صورت خودکار همراه درخواست ارسال کند. برای جلوگیری از آن می‌شه از CSRF Token، تنظیم SameSite برای Cookie و بررسی Origin استفاده کرد. HttpOnly به‌تنهایی جلوی CSRF رو نمی‌گیره.

**Example** در تغییر Email با Cookie Session از CSRF Token و Origin Check استفاده می‌کنم و GET رو بدون تغییر State نگه می‌دارم.

**Follow-up** What is the SameSite Cookie attribute? · Why does HttpOnly not prevent CSRF?

**کلیدواژه‌ها** CSRF Cookie SameSite Origin CSRF Token

## 1711. How does JWT work and how does it differ from Session-based Authentication?

JWT چگونه کار می‌کند و چه تفاوتی با Session دارد؟

> JWT ساختاری برای انتقال Claims بین دو طرف است و از سه بخش Header، Payload و Signature تشکیل می‌شه. سرور با بررسی Signature و Claims اعتبار Token رو تأیید می‌کنه. در Session-based Authentication وضعیت نشست معمولاً سمت سرور نگهداری می‌شه، اما JWT می‌شهد بدون نگهداری Session در هر درخواست اعتبارسنجی شود. بااین‌حال ابطال فوری JWT نیازمند مکانیزم تکمیلی است و JWT همیشه انتخاب بهتری نسبت به Session نیست.

**Example** برای API بین سرویس‌ها JWT با issuer/audience معتبر و کوتاه‌عمر مناسب هست؛ پنل داخلی می‌تونه Session Redis با Revoke ساده داشته باشه.

**Follow-up** What is JWT Signature Validation? · How can you revoke a JWT?

**کلیدواژه‌ها** JWT Session Stateless Claims Signature Authentication

## 1712. What is the difference between Access Token and Refresh Token?

تفاوت Access Token و Refresh Token چیست؟

> Access Token برای دسترسی به APIها استفاده می‌شه و معمولاً عمر کوتاهی داره. Refresh Token برای دریافت Access Token جدید استفاده می‌شه و معمولاً اعتبار طولانی‌تری داره. برای امنیت بیشتر باید Refresh Token رو به‌صورت امن نگهداری کنیم، از Rotation استفاده کنیم و امکان Revoke کردن آن رو فراهم کنیم. همچنین باید استفاده مجدد از Token باطل‌شده رو شناسایی کنیم.

**Example** در Refresh endpoint توکن قبلی رو اتمیک Consume و توکن تازه صادر می‌کنم؛ Reuse مشکوک باعث Revoke خانواده می‌شه.

**Follow-up** What is Refresh Token Rotation? · How do you detect Refresh Token Reuse?

**کلیدواژه‌ها** Access Token Refresh Token Rotation Revoke Token Expiration

## 1713. What is the difference between RBAC, ABAC, and ACL?

تفاوت RBAC و ABAC و ACL چیست؟

> RBAC دسترسی رو بر اساس نقش کاربر تعیین می‌کنه. ABAC بر اساس ویژگی‌های کاربر، منبع، عملیات و شرایط محیطی تصمیم‌گیری می‌کنه. ACL نیز برای هر منبع، لیستی از کاربران یا گروه‌ها و مجوزهای آن‌ها نگهداری می‌کنه. در یک سامانه مدیریت اسناد می‌شه از RBAC برای مجوزهای کلی و ABAC برای بررسی مالکیت، سازمان و وضعیت سند استفاده کرد.

**Example** در سیستم اسناد Role Editor دسترسی کلی می‌ده، ABAC tenantId و وضعیت سند رو می‌سنجه و ACL اشتراک سند خاص رو تعیین می‌کنه.

**Follow-up** What is Policy-Based Access Control? · How would you implement Authorization in a multi-tenant system?

**کلیدواژه‌ها** RBAC ABAC ACL Policy Authorization Multi-Tenancy

## 1714. What is the Principle of Least Privilege?

اصل حداقل سطح دسترسی چیست؟

> این اصل بیان می‌کنه هر کاربر، سرویس یا پردازش باید فقط به حداقل منابع و مجوزهای موردنیاز برای انجام وظیفه خود دسترسی داشته باشد. مثلاً سرویس Document نباید دسترسی کامل به دیتابیس Payment داشته باشد. این اصل رو می‌شه با Database Permissions، Kubernetes RBAC، Service Account و Network Policies پیاده‌سازی کرد.

**Example** Notification فقط به Queue خودش دسترسی Publish/Consume داره و Database User اون به جدول Payment دسترسی نداره.

**Follow-up** What is Privilege Escalation? · How does Least Privilege reduce the Blast Radius?

**کلیدواژه‌ها** Least Privilege RBAC Service Account IAM Blast Radius

## 1715. Why is using SHA256 for password storage insecure?

چرا استفاده از SHA256 برای ذخیره پسورد ناامن است؟

> SHA256 یک الگوریتم Hash سریع و عمومی هست. این سرعت باعث می‌شه مهاجم بتواند تعداد زیادی Hash رو برای حدس زدن پسوردها محاسبه کند. برای ذخیره پسورد بهتر است از الگوریتم‌های اختصاصی مانند Argon2id، bcrypt یا scrypt استفاده کنیم. Salt برای هر پسورد مقدار تصادفی و منحصربه‌فردی ایجاد می‌کنه و Pepper یک مقدار محرمانه اضافی است که باید جدا از دیتابیس نگهداری شود.

**Example** برای Password جدید Argon2id با Salt خودکار و Cost تنظیم‌شده انتخاب می‌کنم و Hash قدیمی رو بعد Login موفق Upgrade می‌کنم.

**Follow-up** What is Salt and Pepper? · What is the difference between bcrypt and Argon2?

**کلیدواژه‌ها** SHA256 Argon2 bcrypt Salt Pepper Password Hashing

## 1716. What is Broken Access Control?

آسیب‌پذیری Broken Access Control چیست؟

> زمانی اتفاق می‌افتد که سیستم نتواند مجوزهای دسترسی کاربران رو به‌درستی کنترل کند. مثلاً کاربر A با تغییر شناسه سند در URL بتواند سند کاربر B رو مشاهده کند. این حالت یکی از نمونه‌های IDOR هست. برای جلوگیری باید مالکیت منبع و مجوز کاربر در Backend بررسی شود. استفاده از UUID به‌تنهایی مشکل رو حل نمی‌کنه.

**Example** در GET /orders/:id علاوه بر معتبر بودن Token شرط tenantId و مالکیت رو در Service/Query بررسی می‌کنم.

**Follow-up** What is IDOR? · What is Horizontal and Vertical Privilege Escalation?

**کلیدواژه‌ها** Broken Access Control IDOR Ownership Authorization

## 1717. What is Rate Limiting and how does it differ from Throttling?

Rate Limiting چیست و چه تفاوتی با Throttling دارد؟

> Rate Limiting تعداد درخواست‌های مجاز رو در یک بازه زمانی مشخص محدود می‌کنه. Throttling نرخ پردازش یا ارسال درخواست‌ها رو کنترل می‌کنه و می‌شهد باعث تأخیر یا کاهش سرعت پردازش شود. در معماری Distributed باید از یک منبع مشترک مانند Redis استفاده کنیم تا محدودیت بین تمام Instanceها هماهنگ باشد. الگوریتم‌هایی مانند Token Bucket و Sliding Window برای این کار استفاده می‌شوند.

**Example** در Login نرخ Request به ازای IP و Account رو محدود می‌کنم و Worker ارسال Email رو با Concurrency جدا کنترل می‌کنم.

**Follow-up** What is Token Bucket Algorithm? · How do you implement Distributed Rate Limiting with Redis?

**کلیدواژه‌ها** Rate Limiting Throttling Redis Token Bucket Sliding Window

## 1718. What is CORS and does it protect against server-side attacks?

CORS چیست و آیا جلوی حملات سمت سرور را می‌گیرد؟

> CORS مکانیزمی مبتنی بر HTTP Header است که مشخص می‌کنه مرورگر اجازه داره پاسخ درخواست‌های Cross-Origin رو در اختیار JavaScript قرار دهد یا خیر. این مکانیزم مبتنی بر Same-Origin Policy است و به‌تنهایی ابزار کنترل دسترسی Backend محسوب نمی‌شه. حتی با تنظیم صحیح CORS باید Authentication و Authorization مستقل از آن در سمت سرور انجام شوند.

**Example** در API داخلی فقط Origin دقیق پنل رو Allow می‌کنم و Credentials و Vary: Origin رو متناسب تنظیم می‌کنم؛ Authorization در Backend اجرا می‌شه.

**Follow-up** What is Same-Origin Policy? · What is a CORS Preflight Request?

**کلیدواژه‌ها** CORS SOP Origin Preflight HTTP Headers

## 1719. What is Server-Side Request Forgery (SSRF)?

حمله SSRF چیست؟

> SSRF زمانی اتفاق می‌افتد که مهاجم بتواند Backend رو وادار کند به URL یا منابعی درخواست ارسال کند که نباید به آن‌ها دسترسی داشته باشد. مثلاً یک API دریافت URL می‌شهد برای دسترسی به سرویس‌های داخلی یا Metadata زیرساخت مورد سوءاستفاده قرار بگیرد. برای جلوگیری باید از Allowlist، اعتبارسنجی مقصد، مسدود کردن IPهای خصوصی و محدود کردن Egress Network استفاده کنیم.

**Example** برای Image Import مقصدهای مجاز، DNS/IP مقصد واقعی و Redirectها رو بررسی و Egress شبکه رو محدود می‌کنم.

**Follow-up** What is DNS Rebinding? · How can Network Policies prevent SSRF?

**کلیدواژه‌ها** SSRF URL Validation DNS Rebinding Egress Allowlist

## 1720. How does TLS protect data in transit?

TLS چگونه از اطلاعات در حال انتقال محافظت می‌کند؟

> TLS پروتکلی برای ایجاد ارتباط امن بین دو سیستم است و سه ویژگی اصلی محرمانگی، یکپارچگی و احراز هویت رو فراهم می‌کنه. در TLS Handshake طرفین پارامترهای ارتباط و کلیدهای موردنیاز رو توافق می‌کنن. Certificate نیز برای تأیید هویت سرور استفاده می‌شه. HTTPS در واقع پروتکل HTTP است که روی TLS اجرا می‌شه.

**Example** در Client پرداخت Certificate Chain و Hostname رو Validate می‌کنم و TLS Termination رو در Gateway با ارتباط امن بالادست طراحی می‌کنم.

**Follow-up** What happens during TLS Handshake? · What is the role of Certificate Authority?

**کلیدواژه‌ها** TLS HTTPS Handshake Certificate CA Encryption

## 1721. What is a Man-in-the-Middle (MITM) attack?

حمله MITM چیست؟

> MITM زمانی اتفاق می‌افتد که مهاجم بتواند در مسیر ارتباط دو طرف قرار بگیرد و اطلاعات رو شنود یا دست‌کاری کند. استفاده از TLS معتبر، بررسی Certificate، فعال‌سازی HSTS و جلوگیری از اتصال به Certificateهای نامعتبر از راهکارهای مقابله هستن. اگر کلاینت Certificate رو به‌درستی اعتبارسنجی نکند، حتی استفاده از TLS هم ممکن است در برابر برخی حملات بی‌اثر شود.

**Example** اگر Certificate اشتباه باشه Client اتصال رو Reject می‌کنه؛ validate کردن هویت مقصد برای جلوگیری از MITM مهمه.

**Follow-up** What is HSTS? · What is Certificate Pinning?

**کلیدواژه‌ها** MITM TLS HSTS Certificate Validation Certificate Pinning

## 1722. What is Secrets Management?

مدیریت اطلاعات محرمانه چیست؟

> Secrets Management فرآیند ذخیره‌سازی، دسترسی، چرخش و مدیریت اطلاعات حساس مانند API Key، Password و Private Key هست. قرار دادن این اطلاعات در Git خطرناک است، چون ممکن است حتی بعد از حذف فایل در تاریخچه Repository باقی بمانند. بهتر است از ابزارهایی مانند Vault یا Secret Manager استفاده کنیم و دسترسی به Secretها رو محدود و قابل Audit کنیم.

**Example** Database Password رو از Secret Manager با Workload Identity دریافت می‌کنم. Env var ممکنه در Diagnostics یا Process Dump افشا بشه؛ Logging رو Redact می‌کنم.

**Follow-up** What is Secret Rotation? · How do Kubernetes Secrets work?

**کلیدواژه‌ها** Secrets Management Vault Secret Rotation Kubernetes IAM

## 1723. How do you prevent lateral movement after a Kubernetes service is compromised?

اگر یکی از سرویس‌های Kubernetes مورد نفوذ قرار بگیرد، چگونه از گسترش حمله جلوگیری می‌کنید؟

> هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement هست. برای این کار از Network Policies جهت محدود کردن ارتباط Podها، RBAC برای محدود کردن مجوزها، Service Account مجزا برای هر سرویس و Secret Management برای محافظت از اطلاعات حساس استفاده می‌کنیم. همچنین اجرای Container با کاربر غیر Root، حذف Capabilities غیرضروری و استفاده از mTLS برای ارتباط سرویس‌ها اهمیت داره.

**Example** Pod آسیب‌دیده فقط به سرویس‌های مجاز از طریق NetworkPolicy و Service Account محدود دسترسی داره؛ Privileged و Mount غیرضروری ممنوعه.

**Follow-up** What is Kubernetes RBAC? · What is Network Segmentation?

**کلیدواژه‌ها** Kubernetes Security Network Policy RBAC mTLS Blast Radius

## 1724. What is the difference between Vulnerability, Threat, and Risk?

تفاوت Vulnerability و Threat و Risk چیست؟

> Vulnerability یک ضعف یا آسیب‌پذیری در سیستم هست. Threat عامل یا شرایطی است که می‌شهد از این ضعف سوءاستفاده کند. Risk احتمال وقوع یک اتفاق نامطلوب همراه با میزان تأثیر آن هست. مثلاً SQL Injection یک Vulnerability است، مهاجمی که قصد سوءاستفاده از آن رو داره Threat محسوب می‌شه و احتمال افشای اطلاعات مشتریان Risk هست.

**Example** SQL Injection در API عمومی با امکان دسترسی به جدول مشتری Risk بالاتری از ضعف مشابه در محیط ایزوله تست داره.

**Follow-up** What is CVSS? · How do you prioritize security risks?

**کلیدواژه‌ها** Vulnerability Threat Risk CVSS Impact Likelihood

## 1725. How would you prevent privilege escalation after an account compromise?

اگر یک حساب کاربری مورد نفوذ قرار بگیرد، چگونه از گسترش نفوذ جلوگیری می‌کنید؟

> ابتدا باید دامنه نفوذ و فعالیت‌های مشکوک رو شناسایی کنیم و در صورت نیاز حساب، Session و Tokenهای مربوطه رو مسدود یا باطل کنیم. سپس با استفاده از Least Privilege، Authorization، MFA، Network Segmentation و Audit Logging از گسترش دسترسی جلوگیری می‌کنیم. همچنین باید امکان تشخیص رفتار غیرعادی و اجرای Incident Response رو فراهم کنیم. هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement هست.

**Example** حساب افشاشده رو Suspend و Sessionها رو Revoke می‌کنم، Audit Trail رو حفظ و Permissionهای استفاده‌شده رو بررسی می‌کنم تا Incident Scope مشخص بشه.

**Follow-up** What is Defense in Depth? · What is Zero Trust Architecture?

**کلیدواژه‌ها** Privilege Escalation Defense in Depth Zero Trust Incident Response Audit Logging

## 1803. What is Encryption and when should you use it?

Encryption چیست و چه کاربردی دارد؟

> Encryption داده رو با Key به Ciphertext تبدیل می‌کنه تا فقط طرف دارای Key مناسب بتونه اون رو Decrypt کنه. برای داده حساس قابل بازیابی از Authenticated Encryption مثل AES-GCM و مدیریت درست Key و Nonce استفاده می‌کنم. برای پسورد معمولاً Password Hashing لازمه.

**Example** شماره حساب موردنیاز سرویس رو با KMS-managed Key رمزنگاری می‌کنم و دسترسی Decrypt رو محدود می‌کنم.

**Follow-up** Symmetric/Asymmetric، AES-GCM، KMS، Key Rotation و Nonce.

**کلیدواژه‌ها** encryption encrypt decrypt AES confidentiality

## 1804. What is Hashing and what does it guarantee?

Hashing چیست و چه کاربردی دارد؟

> Hash Function از ورودی یک Digest می‌سازه و برای بررسی Integrity، Content Addressing و مقایسه Fingerprint استفاده می‌شه. Hash معمولی Key نداره و قابل Decrypt نیست، ولی داده کم‌تنوع ممکنه با Guess پیدا بشه. برای Password از Argon2id با Salt و برای Authenticity از HMAC یا Signature استفاده می‌کنم.

**Example** Hash فایل آپلودشده رو با Digest مورد انتظار مقایسه می‌کنم. برای تأیید اصالت Webhook از HMAC با Secret استفاده می‌کنم.

**Follow-up** Collision، Preimage، SHA-256، HMAC و Password Hashing.

**کلیدواژه‌ها** hashing hash digest SHA256 HMAC

## 1805. What is Encoding and how does it differ from Encryption?

Encoding چیست و با Encryption چه تفاوتی دارد؟

> Encoding نمایش داده رو برای انتقال، ذخیره یا سازگاری تغییر می‌ده. فرایند معمولاً با قواعد عمومی قابل Decode هست و Key محرمانه لازم نداره. Encryption با Key محرمانگی فراهم می‌کنه. Encoding مثل UTF-8 یا Base64 خودش کنترل امنیتی نیست.

**Example** برای انتقال Binary در JSON از Base64 استفاده می‌کنم. برای محرمانه موندن همون داده اول Encryption مناسب انجام می‌دم.

**Follow-up** UTF-8، URL Encoding، Base64، Context-aware Output Encoding.

**کلیدواژه‌ها** encoding decoding encryption

## 1806. What is Base64 and does it protect secrets?

Base64 چیست و آیا اطلاعات محرمانه را محافظت می‌کند؟

> Base64 روشی برای نمایش Byteها با حروف قابل انتقال در Text هست. هر سه Byte معمولاً به چهار کاراکتر تبدیل می‌شن و Data بزرگ‌تر می‌شه. Decode با الگوریتم عمومی انجام می‌شه؛ برای Secret باید Encryption و Access Control داشته باشیم.

**Example** یک فایل کوچک رو در JSON با Buffer.from(bytes).toString('base64') منتقل می‌کنم. برای فایل بزرگ Stream مناسب‌تره.

**Follow-up** Base64url، Padding، JSON، JWT Payload و Encoding.

**کلیدواژه‌ها** base64 base64url encoding binary

## 1807. What is Session-based Authentication?

Session-based Authentication چیست و چگونه کار می‌کند؟

> بعد از احراز هویت Server یک Session ID تصادفی ایجاد می‌کنه و State مربوط به کاربر رو در Session Store نگه می‌داره. Client شناسه رو معمولاً در Cookie با HttpOnly، Secure و SameSite مناسب ارسال می‌کنه. Server Session و Policy انقضا رو بررسی می‌کنه و Logout می‌تونه با حذف Session انجام بشه.

**Example** در چند Pod از Redis Session Store مشترک استفاده می‌کنم و بعد از Login Session ID رو Rotate می‌کنم.

**Follow-up** Session Fixation، CSRF، Cookie flags، Idle/Absolute timeout.

**کلیدواژه‌ها** session based authentication session cookie Redis

## 1808. What is RBAC?

RBAC یا Role-Based Access Control چیست؟

> RBAC Permissionها رو به Role و Roleها رو به Identity اختصاص می‌ده. هنگام Request، Authorization Policy بررسی می‌کنه Roleهای کاربر اجازه Action موردنظر رو دارن. برای مالکیت Resource باید Scope یا Policy اضافی بررسی بشه.

**Example** Role Editor می‌تونه Draft رو ویرایش کنه، ولی فقط سند مربوط به Tenant خودش رو. Role alone مالکیت رو تضمین نمی‌کنه.

**Follow-up** Permission، Role hierarchy، ABAC، Deny by default.

**کلیدواژه‌ها** RBAC role based access control

## 1809. What is ABAC?

ABAC یا Attribute-Based Access Control چیست؟

> ABAC بر اساس Attributeهای Subject، Resource، Action و Environment تصمیم Authorization می‌گیره. برای سیاست‌هایی که نقش ثابت کافی نیست مفیده. Evaluation باید در Server با Attributeهای معتبر و Policy قابل آزمون انجام بشه.

**Example** کاربر اجازه دانلود سند رو فقط وقتی داره که tenantId برابر Tenant سند، Classification مجاز و حساب فعال باشه.

**Follow-up** Policy Engine، RBAC، Subject/Resource attributes، Audit.

**کلیدواژه‌ها** ABAC attribute based access control

## 1810. What is an Access Control List (ACL)?

ACL یا Access Control List چیست؟

> ACL برای یک Resource مشخص فهرست Principalها و Permissionهای اون‌ها رو نگه می‌داره. برای اشتراک‌گذاری دقیق Resource مناسب هست و در مقیاس زیاد باید Query و Revocation رو مدیریت کرد. ACL لیستی از principalها و مجوزهای action مربوط به resource است. برای sharing مبتنی بر object مناسب است و بررسی inheritance یا deny به مدل بستگی دارد.

**Example** در Document Service سند ۱۰۱ برای User A خواندنی و برای Group Finance قابل ویرایشه. Server ACL و Tenant رو بررسی می‌کنه.

**Follow-up** RBAC، ABAC، Object-level Authorization، Permission inheritance.

**کلیدواژه‌ها** ACL access control list authorization

## 1811. What is Rate Limiting?

Rate Limiting در API چیست؟

> Rate Limiting حداکثر تعداد درخواست در بازه زمانی یا نرخ مجاز رو بر اساس User، IP یا Tenant تعیین می‌کنه. برای چند Instance از Store مشترک یا Gateway استفاده می‌کنم و الگوریتم Token Bucket یا Sliding Window رو مطابق Burst Policy انتخاب می‌کنم.

**Example** برای Login محدودیت جدا برای Account و IP می‌ذارم و پاسخ 429 و Retry-After مناسب می‌دم.

**Follow-up** Token Bucket، Sliding Window، Redis atomicity، DDoS و Quota.

**کلیدواژه‌ها** rate limiting rate limit 429 token bucket

## 1812. What is Throttling and when should it be used?

Throttling چیست و چه تفاوتی با Rate Limiting دارد؟

> Throttling نرخ اجرای کار یا پذیرش درخواست رو کنترل می‌کنه تا ظرفیت سیستم پر نشه. بسته به طراحی ممکنه درخواست Delay، Queue یا Reject بشه. Rate Limiting معمولاً سقف مجاز رو تعریف می‌کنه. این دو اصطلاح در بعضی سیستم‌ها همپوشانی دارن.

**Example** برای API Partner سقف ۱۰۰ RPS می‌ذارم و Consumer پردازش Background رو با Concurrency محدود Throttle می‌کنم.

**Follow-up** Rate Limit، Backpressure، Queue، Load Shedding.

**کلیدواژه‌ها** throttling rate limit concurrency

## 1813. What are Stored, Reflected and DOM-based XSS?

تفاوت Stored XSS، Reflected XSS و DOM-based XSS چیست؟

> Stored XSS وقتی داده مخرب ذخیره و بعد در صفحه اجرا بشه رخ می‌ده. Reflected XSS ورودی رو در Response بدون Encoding مناسب بازتاب می‌ده. DOM-based از جریان داده کنترل‌نشده به Sink خطرناک در Browser ناشی می‌شه. در React خروجی متنی معمول Escape می‌شه ولی HTML خام و URL نیاز به کنترل دارن.

**Example** در نمایش توضیح سفارش از متن عادی استفاده می‌کنم. اگر Rich Text لازمه Sanitizer معتبر با Allowlist و CSP اضافه می‌کنم.

**Follow-up** Output Encoding، Sanitization، CSP، DOM Sink و HttpOnly.

**کلیدواژه‌ها** stored reflected DOM based XSS React Next.js

## 1814. What is Same-Origin Policy and how does CORS relate to it?

Same-Origin Policy چیست و چه ارتباطی با CORS دارد؟

> Same-Origin Policy رفتار دسترسی JavaScript مرورگر به منابع Origin دیگر رو محدود می‌کنه. CORS پروتکل Headerهای HTTP هست که Server اجازه خواندن Cross-origin Response رو به Browser اعلام می‌کنه. Server-side authorization همچنان ضروریه. برای Credentialed Request باید Origin مشخص و معتبر رو Allow کنم.

**Example** Dashboard روی app.example.com به API روی api.example.com نیاز داره. فقط Origin مجاز رو Allow می‌کنم و Cookie policy جدا تنظیم می‌شه.

**Follow-up** Preflight، Access-Control-Allow-Origin، Credentials، Vary Origin و CSRF.

**کلیدواژه‌ها** same origin policy CORS origin

## 1815. What is Defense in Depth?

Defense in Depth چیست؟

> Defense in Depth یعنی کنترل‌های مستقل در چند سطح طراحی کنم تا شکست یک کنترل به نفوذ کامل تبدیل نشه. Application Authorization، شبکه محدود، Least Privilege روی DB و Service Account و Audit هرکدوم بخشی از ریسک رو پوشش می‌دن.

**Example** اگر Token کاربر سرقت شد، Object Authorization جلوی دسترسی Tenant دیگه و Network Policy جلوی ارتباط سرویس با دیتابیس‌های نامرتبط رو می‌گیره.

**Follow-up** Least Privilege، Segmentation، MFA، Monitoring و Incident Response.

**کلیدواژه‌ها** defense in depth layered security

## 1816. What is Zero Trust in service-to-service security?

Zero Trust در معماری Distributed System چیست؟

> Zero Trust یعنی اعتماد رو فقط به موقعیت شبکه یا داخلی بودن Service گره نزنم. هر هویت سرویس باید Authenticate بشه و Authorization بر اساس Resource و Action با حداقل مجوز انجام بشه. Credentials کوتاه‌عمر و Policy متناسب با Context کمک می‌کنه.

**Example** Payment Service در Kubernetes با Workload Identity و mTLS به Ledger وصل می‌شه و Service Account فقط اجازه ثبت Ledger لازم رو داره.

**Follow-up** mTLS، Workload Identity، Policy Enforcement، Least Privilege.

**کلیدواژه‌ها** zero trust service to service mTLS

## 1817. What is TLS and how does it differ from HTTPS?

TLS چیست و TLS با HTTPS چه تفاوتی دارد؟

> TLS برای ارتباط امن Transport، Encryption، Integrity و Authentication طرف مقابل با Certificate فراهم می‌کنه. HTTPS یعنی HTTP روی TLS. Client باید Certificate Chain، Expiry و Hostname رو Validate کنه. TLS از Logic امنیتی Application مثل Authorization بی‌نیاز نمی‌کنه.

**Example** در API پرداخت HTTPS و TLS معتبر می‌ذارم و میان سرویس‌های حساس mTLS رو در صورت نیاز استفاده می‌کنم.

**Follow-up** CA، Certificate Validation، Handshake، mTLS، HSTS.

**کلیدواژه‌ها** TLS HTTPS certificate CA integrity confidentiality

## 1832. How do Encryption, Hashing, Encoding and Base64 differ?

تفاوت Encryption، Hashing، Encoding و Base64 چیست و هرکدام کجا کاربرد دارند؟

> Encryption با Key داده رو برای محرمانگی به Ciphertext تبدیل می‌کنه و با Key مناسب قابل Decrypt هست. Hashing یک Digest از داده می‌سازه و برای Integrity یا Fingerprint کاربرد داره؛ برای Password از KDF کند مثل Argon2id استفاده می‌کنم. Encoding نمایش داده رو تغییر می‌ده تا قابل انتقال یا پردازش باشه. Base64 یک نوع Encoding باینری به Text هست و Key محرمانه نداره، پس امنیت ایجاد نمی‌کنه.

**Example** برای نگه‌داری داده قابل بازیابی از AES-GCM و مدیریت Key استفاده می‌کنم؛ برای Password از Argon2id با Salt و برای انتقال Binary در JSON از Base64. برای بررسی اصالت پیام با Secret از HMAC کمک می‌گیرم.

**Follow-up** AES-GCM، SHA-256، Argon2id، HMAC، Digital Signature و Base64url در JWT.

**کلیدواژه‌ها** encryption hashing encoding base64 تفاوت رمزنگاری هش

## 1994. How do cookies, server-side sessions and bearer tokens differ?

تفاوت Cookie، Session و Bearer Token چیست؟

> Cookie مکانیزم نگهداری و ارسال خودکار داده توسط مرورگر است. Session وضعیت کاربر را معمولاً در سمت سرور با یک شناسه نگهداری می‌کند. Bearer Token به دارنده اجازهٔ استفاده از مجوز مشخص می‌دهد و اغلب در Authorization Header ارسال می‌شود. هم Cookie و هم Token به محافظت و مدیریت عمر نیاز دارند.

**Example** مرورگر Cookie امن HttpOnly برای شناسه نشست می‌فرستد؛ یک کلاینت سرویس‌به‌سرویس می‌تواند Authorization Bearer داشته باشد. روش انتقال و مدل وضعیت دو تصمیم جدا هستند.

**Follow-up** cookie، session، bearer token، HTTP header، CSRF.

**کلیدواژه‌ها** cookie، session، bearer token، HTTP header، CSRF

## 1997. How do you design refresh-token rotation with concurrent requests?

چطور برای سرویس مبتنی بر OAuth، Refresh Token Rotation را در حضور درخواست‌های همزمان طراحی می‌کنی؟

> برای توکن‌ها شناسهٔ خانواده و وضعیت مصرف تعریف می‌کنم. مصرف توکن قدیمی و صدور توکن جدید باید با تغییر وضعیت اتمی انجام شود. برای دو درخواست همزمان، سیاست صریح دربارهٔ نتیجهٔ درخواست دوم و تشخیص استفادهٔ مجدد دارم تا هم Replay کنترل شود و هم Race عادی باعث لغو بی‌دلیل نشود. رخدادها را ثبت و قابلیت لغو خانواده را فراهم می‌کنم.

**Example** دو Tab هم‌زمان Refresh می‌زنند. یک تغییر اتمیک فقط یک توکن جانشین معتبر صادر می‌کند و درخواست هم‌زمان با سیاست کنترل‌شده بررسی می‌شود.

**Follow-up** refresh token rotation، token family، race condition، reuse detection.

**کلیدواژه‌ها** refresh token rotation، token family، race condition، reuse detection

## 2004. How do you set shared security standards across many backend services?

چطور برای ۲۰ سرویس استاندارد امنیتی مشترک تعریف می‌کنی بدون اینکه مانع سرعت تیم‌ها شوی؟

> قرارداد مشترک احراز هویت، مجوزدهی سطح منبع، مدیریت Secret، اعتبارسنجی مرز ورودی، پاک‌سازی لاگ و سیاست وابستگی تعریف می‌کنم. ابزار و کتابخانهٔ آمادهٔ قابل استفاده در CI ارائه می‌دهم و الزامات پرریسک را خودکار می‌کنم. برای استثناها مالک، دلیل و تاریخ انقضا تعیین می‌کنم. میزان پوشش، زمان اصلاح آسیب‌پذیری و حادثه‌های واقعی را برای بهبود استاندارد می‌سنجم.

**Example** یک قالب CI برای secret scan و dependency scan و تست Authorization فراهم می‌کنم و استثناها تاریخ بازبینی دارند.

**Follow-up** security governance، paved road، security gate، least privilege.

**کلیدواژه‌ها** security governance، paved road، security gate، least privilege

## 2005. How do you design tenant isolation for data and shared resources?

برای یک پلتفرم چندمستاجری چه مدل جداسازی داده و منابع طراحی می‌کنی؟

> دسته‌های ریسک، الزامات قراردادی، حجم Tenant و هزینهٔ عملیات را مشخص می‌کنم. جداسازی می‌تواند از Schema یا پایگاه دادهٔ مشترک با کنترل Tenant تا منابع اختصاصی متفاوت باشد. Tenant Context معتبر، قیدهای داده، Cache Key، Jobها و سهمیهٔ منابع باید همسو باشند. تست Cross-Tenant، پایش همسایهٔ پرمصرف، Audit و مسیر مهاجرت Tenant نیز تعیین می‌شوند.

**Example** Tenant عادی روی DB مشترک با Tenant Filter و سهمیه کار می‌کند، ولی Tenant حساس می‌تواند منابع و Backup اختصاصی داشته باشد.

**Follow-up** multi tenant، tenant isolation، noisy neighbor، quotas، audit.

**کلیدواژه‌ها** multi tenant، tenant isolation، noisy neighbor، quotas، audit

## 2006. How do you design an organization-wide remediation after a data breach?

بعد از افشای داده در یک سرویس، چگونه برنامهٔ اصلاح سازمانی طراحی می‌کنی؟

> پس از مهار، حفظ شواهد و هماهنگی با مالکان امنیت و حریم خصوصی، علت مستقیم و کنترل‌های شکست‌خورده را مشخص می‌کنم. اصلاح را به کنترل‌های قابل تست مانند مجوزدهی سطح شیء و تست منفی تبدیل می‌کنم. سامانه‌های مشابه را هدفمند بررسی می‌کنم، مالک و زمان اصلاح تعیین کرده و با تمرین Incident، پایش و Audit تحقق آن را می‌سنجم.

**Example** بعد از مهار نشت سفارش، کنترل مجوز سطح منبع را در قالب مشترک اضافه و سرویس‌های مشابه را با تست Cross-Tenant بررسی می‌کنم.

**Follow-up** incident response، data breach، root cause، audit، remediation.

**کلیدواژه‌ها** incident response، data breach، root cause، audit، remediation

## 2052. How do CSRF, XSS, SSRF and SQL injection differ and how do defenses complement each other?

تفاوت CSRF، XSS، SSRF و SQL Injection را توضیح دهید. برای هرکدام یک مسیر دفاعی چندلایه در یک backend مدرن ارائه کنید.

> XSS اجرای JavaScript غیرمجاز در مرورگر است که با Output Encoding، Sanitization و CSP کاهش می‌یابد. CSRF از اعتبار مرورگر قربانی برای درخواست ناخواسته استفاده می‌کند و با SameSite، CSRF Token و Origin Validation کنترل می‌شود. SSRF سرور را به درخواست مقصد ناخواسته وادار می‌کند؛ مقصد مجاز، اعتبارسنجی DNS/IP، کنترل Redirect و Egress ضروری است. SQL Injection ورودی را به دستور SQL تبدیل می‌کند و دفاع اصلی Query پارامتری و Allowlist شناسه‌هاست. Least Privilege، Logging و تست منفی مکمل همه این کنترل‌ها هستند. CORS جای کنترل CSRF یا Authorization سرور را نمی‌گیرد.

**Example** ورودی URL تصویر را Allowlist می‌کنم، فیلد HTML را Sanitization می‌کنم، تغییر سفارش CSRF Protection دارد و Query دیتابیس با پارامتر اجرا می‌شود.

**Follow-up** CSRF، XSS، SSRF، SQL injection، defense in depth، secure backend.

**کلیدواژه‌ها** CSRF، XSS، SSRF، SQL injection، defense in depth، secure backend

## 2053. How do you protect a public API from credential stuffing and volumetric abuse?

یک API عمومی در معرض credential stuffing و حملات حجمی است. طراحی دفاعی شامل rate limit چندبعدی، account lockout امن، bot detection، WAF، audit و جلوگیری از denial of service ارائه کنید.

> ابتدا حمله ورود با credential reuse را از حمله حجمی تفکیک می‌کنم. در لایه Edge از DDoS Protection، WAF و محدودیت ظرفیت و در Login از Rate Limit چندبعدی Account/IP/Device، تشخیص رفتار Bot، MFA و بررسی گذرواژه افشاشده استفاده می‌کنم. پاسخ ورود نباید وجود حساب را افشا کند. Lockout طولانی بر اساس Account می‌تواند علیه کاربر واقعی به DoS تبدیل شود، پس Backoff، Challenge و مسیر بازیابی امن لازم است. Audit را بدون ثبت Password انجام می‌دهم و false positive، نرخ موفقیت کاربران و مصرف منابع را می‌سنجم.

**Example** تلاش‌های زیاد از IPهای پراکنده روی حساب یک مشتری باعث Challenge و Backoff همان حساب می‌شوند، در حالی که محدودیت Edge حمله حجمی را پیش از رسیدن به API دفع می‌کند.

**Follow-up** credential stuffing، bot detection، WAF، DDoS، MFA، account lockout.

**کلیدواژه‌ها** credential stuffing، bot detection، WAF، DDoS، MFA، account lockout

## 2057. How do you design centralized authentication for multiple microservices?

چگونه برای چندین Microservice سیستم احراز هویت امن و متمرکز طراحی می‌کنید؟

> یک Identity Provider بر پایه OIDC/OAuth2 مسئول Login، MFA و صدور Token است. Gateway می‌تواند اعتبار اولیه Token را بررسی کند، ولی هر Resource Server باید Signature، Issuer، Audience، Expiration و مجوز منبع را خودش یا با Policy معتبر بررسی کند. برای ارتباط سرویس‌به‌سرویس از هویت ماشین، توکن محدود به Audience/Scope و در صورت نیاز mTLS استفاده می‌کنم. Access Token را کوتاه‌عمر، Refresh Token را تحت Rotation و Session قابل ابطال نگه می‌دارم. JWKS Cache، Key Rotation، Redundancy مرکز Identity و سیاست خرابی آن را طراحی و Audit را متمرکز می‌کنم.

**Example** Gateway توکن کاربر را بررسی می‌کند و Payment Service علاوه بر Signature و Audience، مجوز عملیات روی همان سفارش را کنترل می‌کند.

**Follow-up** OIDC، OAuth2، identity provider، JWT، mTLS، key rotation.

**کلیدواژه‌ها** OIDC، OAuth2، identity provider، JWT، mTLS، key rotation

## 2058. How do you respond to stolen access and refresh tokens?

اگر Access Token و Refresh Token کاربران به سرقت بروند، چگونه حادثه را مدیریت می‌کنید؟

> ابتدا محدوده کاربران، Token Family و منبع احتمالی افشا را با Audit و حفظ شواهد شناسایی می‌کنم. Refresh Tokenهای آسیب‌دیده را Revoke و Sessionها را نامعتبر می‌کنم. برای Access Token کوتاه‌عمر، بسته به تهدید و معماری از Denylist، Token Version، Introspection یا محدودیت اضطراری در Resource Server استفاده می‌کنم. اگر Signing Key افشا شده باشد، Key Rotation کنترل‌شده و رد کلید قبلی لازم است. از صدور مجدد امن با MFA و اطلاع‌رسانی مناسب استفاده و مسیر نشت را اصلاح می‌کنم. Replay Detection، لاگ بدون Token و تست ابطال باید اعتبار اقدام را نشان دهند.

**Example** اگر یک Refresh Token در Log دیده شود، خانواده مربوط را باطل می‌کنم و Access Tokenهای هنوز معتبر را در مسیرهای حساس رد می‌کنم. نیازی به تعویض Signing Key در نبود شواهد افشای آن نیست.

**Follow-up** token theft، refresh token revocation، token family، incident response، reuse detection.

**کلیدواژه‌ها** token theft، refresh token revocation، token family، incident response، reuse detection

## 2069. How do encryption, hashing, encoding and Base64 differ?

تفاوت Encryption، Hashing، Encoding و Base64 چیست؟

> Encryption برای محرمانگی و بازیابی داده با کلید طراحی می‌شود. Hashing خروجی ثابت و یک‌طرفه برای Fingerprint یا بررسی یکپارچگی تولید می‌کند و برای Password باید الگوریتم اختصاصی مثل Argon2id استفاده شود. Encoding شکل نمایش داده را تغییر می‌دهد و معمولاً بدون کلید قابل برگشت است. Base64 یکی از روش‌های Encoding برای تبدیل Byteها به متن قابل حمل است و محافظت امنیتی فراهم نمی‌کند. برای یکپارچگی احراز هویت‌شده از MAC یا Signature مناسب استفاده می‌کنم و Hash تنها جلوی تغییر عمدی توسط مهاجم را تضمین نمی‌کند.

**Example** اطلاعاتی که باید بازیابی شود Encrypt می‌شود، پسورد با Salt و Argon2id Hash می‌شود و نمایش فایل کوچک در JSON می‌تواند Base64 باشد.

**Follow-up** encryption، hashing، encoding، Base64، Argon2id، confidentiality.

**کلیدواژه‌ها** encryption، hashing، encoding، Base64، Argon2id، confidentiality
---
برای مطالعهٔ بیشتر · [REST](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) · [Passwords](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [File uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

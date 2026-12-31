# Testing

## 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

> برای تخفیف، فرمول را بدون دیتابیس تست می‌کنم. این unit است. وقتی می‌خواهم مطمئن شوم خطای درج باعث rollback می‌شود به دیتابیس واقعی نیاز دارم. این integration است. اگر از POST شروع کنم و در آخر وضعیت سفارش را از API بخوانم، کل مسیر را E2E تست کرده‌ام.

برای ثبت سفارش، محاسبهٔ تخفیف واحد، rollback روی PostgreSQL واقعی یکپارچه و درخواست HTTP تا خواندن وضعیت ثبت‌شده انتها به انتهاست.

**کلیدواژه‌ها** تست واحد یکپارچه انتها به انتها jest supertest test pyramid

## 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

> مهم‌ترین تستم این است که بعد از commit و قبل از ACK مصرف‌کننده را در محیط تست متوقف کنم. وقتی پیام دوباره رسید باید فقط یک فاکتور وجود داشته باشد. حالت پیام خراب، ترتیب معکوس و شکست قبل از commit را هم جدا تست می‌کنم.

مصرف‌کننده را بعد از commit و قبل از ACK متوقف می‌کنم. پس از تحویل مجدد باید هنوز یک سطر فاکتور وجود داشته باشد و پیام از حالت معوق خارج شود.

**کلیدواژه‌ها** duplicate retry crash ack integration test idempotency

## 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

> اگر فقط جواب از قبل تعیین‌شدهٔ درگاه را بدهم Stub دارم. اگر بررسی کنم برداشت دقیقاً یک بار صدا زده شده، از Mock برای بررسی تعامل استفاده کرده‌ام. مخزن حافظه‌ای که واقعاً ذخیره و بازیابی می‌کند یک Fake است.

در تست Checkout پاسخ رد پرداخت را stub می‌کنم و می‌سنجم ارسال کالا فراخوانی نشده باشد. رفتار قفل و تراکنش را روی fake حافظه‌ای نتیجه‌گیری نمی‌کنم.

**کلیدواژه‌ها** spy jest mock provider override بدل تست

## 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

> اول همان تست را تنها، بعد در کنار بقیه و با ترتیب متفاوت اجرا می‌کنم. اگر مشکل از زمان‌بندی صف باشد، به جای sleep ثابت، تا یک مهلت معین منتظر ثبت واقعی نتیجه می‌مانم. برای هر تست هم دادهٔ مستقل می‌سازم.

به‌جای خواب ثابت برای پردازش صف، با مهلت محدود منتظر شرط ثبت فاکتور می‌مانم و برای هر تست دادهٔ مستقل می‌سازم.

**کلیدواژه‌ها** flaky test ci race condition timer

## 1409. Test strategy — How do you prioritize tests by risk?

**Scenario** تیم کوچک باید checkout را با زمان محدود CI و هزینهٔ بالای اشتباه مالی پوشش دهد.

چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

> اثر مالی، فراوانی استفاده، احتمال تغییر و سابقهٔ خرابی را مبنای ترتیب قرار می‌دهم.

## 1410. Test strategy — What belongs in a fast pull request suite?

چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟

> قواعد واحد، قراردادها و مسیرهای یکپارچهٔ حیاتی باید بازخورد سریع و پایدار بدهند.

## 1411. Test strategy — Why avoid an E2E-only strategy?

چرا فقط به تست E2E متکی نباشیم؟

> راه‌اندازی سنگین، تشخیص علت دشوار و حساسیت به زیرساخت سرعت بازخورد را کاهش می‌دهد.

## 1412. Test strategy — When is integration more valuable than a unit test?

چه زمانی Integration Test از Unit Test مفیدتر است؟

> وقتی رفتار مورد نظر به SQL، تراکنش، تنظیمات DI یا قرارداد واقعی چند جزء وابسته است.

## 1413. Test strategy — How do you choose critical journeys?

چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟

> مسیر موفق و شکست‌های مهمی را انتخاب می‌کنم که مستقیماً به اعتماد و درآمد کاربر مربوط‌اند.

## 1414. Test strategy — What makes a test maintainable?

چه چیزی یک تست را قابل نگهداری می‌کند؟

> یک رفتار قابل نام‌گذاری، ورودی معلوم، نتیجهٔ روشن و وابستگی کم به جزئیات داخلی.

## 1415. Test case design — What is boundary value analysis?

**Scenario** تخفیف برای مبلغ حداقل ۵۰۰ و حداکثر سه مصرف در ماه مجاز است.

Boundary Value Analysis در تست چیست؟

> یک مقدار قبل، روی مرز و یک مقدار بعد مثل ۴۹۹،۵۰۰ و ۵۰۱ را می‌سنجم.

**Example** در مبلغ ۵۰۰، کاربر با دو مصرف قبلی باید مجاز و کاربر با سه مصرف قبلی غیرمجاز باشد. حالت اول را روی ۴۹۹ هم اجرا می‌کنم تا مرز مبلغ مستقل تست شود.

## 1416. Test case design — How do equivalence classes reduce test count?

Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟

> ورودی‌های با رفتار یکسان را گروه و برای هر گروه نماینده انتخاب می‌کنم.

## 1417. Test case design — When is a decision table useful?

چه زمانی Decision Table برای تست مفید است؟

> برای ترکیب نوع مشتری، مبلغ و شمار مصرف، انتظار هر ترکیب مهم را صریح می‌نویسم.

## 1418. Test case design — How do you test rule precedence?

چطور اولویت اجرای چند قانون را تست کنیم؟

> ورودی با دو تخلف هم‌زمان می‌سازم و ترتیب خطای قراردادی یا فهرست خطا را می‌سنجم.

## 1419. Test case design — What does a negative test prove?

تست منفی چه چیزی را ثابت می‌کند؟

> درخواست نامعتبر باید رد شود و تغییر ناخواسته مانند مصرف سهمیه رخ ندهد.

## 1420. Unit tests — What is Arrange Act Assert?

**Scenario** محاسبهٔ مبلغ نهایی به نرخ مالیات، تخفیف و ساعت وابسته است.

Arrange Act Assert چیست؟

> داده و وابستگی، اجرای رفتار و بررسی نتیجه را به سه بخش روشن تقسیم می‌کنم.

## 1421. Unit tests — Why inject a clock?

چرا زمان را به شکل Clock تزریق کنیم؟

> زمان مرزی را بدون تغییر ساعت سیستم یا انتظار واقعی قابل تکرار می‌کند.

## 1422. Unit tests — Should private methods be tested directly?

آیا متدهای Private را مستقیماً تست کنیم؟

> رفتار عمومی را تست می‌کنم. منطق مستقل پیچیده را در صورت نیاز به جزء قابل آزمون استخراج می‌کنم.

## 1423. Unit tests — When is interaction verification useful?

چه زمانی بررسی فراخوانی وابستگی مفید است؟

> وقتی خود ارسال دستور مثل فقط یک درخواست برداشت جزو قرارداد است.

## 1424. Unit tests — Why avoid exact assertions on incidental calls?

چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟

> بازآرایی داخلی بدون تغییر رفتار نباید تست‌های نامرتبط را خراب کند.

## 1425. Jest mocks — How do you model successive outcomes?

**Scenario** درگاه آزمایشی بار اول خطا و بار دوم نتیجهٔ موفق برمی‌گرداند.

چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

> نتیجه‌های یک‌بارمصرف را به ترتیب تعریف و تعداد تلاش را بررسی می‌کنم.

```js
const pay = jest.fn().mockRejectedValueOnce(new Error('timeout')).mockResolvedValueOnce('ok')
```

## 1426. Jest mocks — What does mockClear remove?

mockClear چه چیزی را پاک می‌کند؟

> تاریخچهٔ فراخوانی‌ها و نتایج را پاک می‌کند و پیاده‌سازی را نگه می‌دارد.

## 1427. Jest mocks — How does mockReset differ?

تفاوت mockReset و mockClear چیست؟

> تاریخچه و پیاده‌سازی mock را به وضعیت خالی بازمی‌گرداند.

## 1428. Jest mocks — When is mockRestore appropriate?

چه زمانی mockRestore کاربرد دارد؟

> اگر با jest.spyOn موقتاً رفتار یک متد را عوض کرده‌ام، با mockRestore پیاده‌سازی اصلی را برمی‌گردانم تا تست بعدی همان بدل قبلی را نبیند.

## 1429. Jest mocks — Does spyOn call the original implementation?

آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟

> به‌طور پیش‌فرض بله، برای جلوگیری از اثر بیرونی پیاده‌سازی تست را جایگزین می‌کنم.

## 1430. Async tests — Why await an async assertion?

**Scenario** سرویس پس از ۵۰۰ms دوباره تلاش می‌کند و نهایتاً خطای مشخصی می‌دهد.

چرا Assertion ناهم‌زمان را await کنیم؟

> تا runner پیش از تعیین تکلیف Promise تست را موفق تلقی نکند.

## 1431. Async tests — How do you test a rejected promise?

چطور Promise ردشده را در Jest تست کنیم؟

> با rejects و انتظار خطای مورد نظر، assertion را await یا return می‌کنم.

```js
await expect(service.load('missing')).rejects.toThrow('not found')
```

## 1432. Async tests — Why avoid mixing done and returned promises?

چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

> دو مسیر پایان می‌توانند نتیجهٔ متناقض یا پایان چندباره ایجاد کنند.

## 1433. Async tests — How do fake timers help?

Fake Timer چه کمکی به تست می‌کند؟

> به‌جای خواب واقعی زمان کنترل‌شده را جلو می‌برم و تعداد تلاش را می‌سنجم.

## 1434. Async tests — Why can pending promises remain after advancing timers?

چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟

> صف microtask و timer یکسان نیستند. از پیشروی async و انتظار تکمیل واقعی کار استفاده می‌کنم.

## 1435. Nest testing module — What does compile do?

**Scenario** CheckoutService به یک token پرداخت و یک Repository تزریقی نیاز دارد.

compile در TestingModule نست چه کاری انجام می‌دهد؟

> ماژول تست را می‌سازد و وابستگی‌های ثبت‌شده را برای استفاده آماده می‌کند.

## 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

> پیش از compile همان token تزریق را با overrideProvider و useValue جایگزین می‌کنم.

**Example** در تست زیر درگاه واقعی فراخوانی نمی‌شود. درخواست ردشده را هم با خروجی ناموفق مدل می‌کنم و مطمئن می‌شوم سفارش به paid نرفته است.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

## 1437. Nest testing module — How do you replace a TypeORM repository?

چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

> با getRepositoryToken برای همان Entity و اتصال، بدل سازگار ثبت می‌کنم.

## 1438. Nest testing module — When is module.resolve needed?

چه زمانی به module.resolve نیاز داریم؟

> برای provider وابسته به request یا transient از resolve با زمینهٔ مناسب استفاده می‌کنم.

## 1439. Nest testing module — When can a test skip TestingModule?

چه زمانی تست Nest می‌تواند بدون TestingModule انجام شود؟

> اگر فقط رفتار کلاس و سازندهٔ ساده مهم است، نمونه را با وابستگی‌های کنترل‌شده مستقیم می‌سازم.

## 1440. Nest HTTP tests — How do you start a Nest test application?

**Scenario** POST سفارش باید DTO را بررسی و برای کاربر ناشناس خطای مناسب ایجاد کند.

چطور Nest Application را برای تست راه‌اندازی کنیم؟

> از ماژول compileشده createNestApplication می‌گیرم، تنظیمات مشترک را اعمال و init را await می‌کنم.

**Example** پیکربندی مشترک اعتبارسنجی و پیشوند مسیر را از bootstrap استخراج و هم در تولید و هم در تست اجرا می‌کنم.

```ts
const mod = await Test.createTestingModule({ imports: [AppModule] }).compile()
const app = mod.createNestApplication()
configureApp(app)
await app.init()
// Run requests against app.getHttpServer()
await app.close()
```

## 1441. Nest HTTP tests — Why mirror global pipes from main?

چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟

> تنظیمات تابع bootstrap ممکن است در تست خودکار تکرار نشود و ورودی نامعتبر عبور کند.

## 1442. Nest HTTP tests — What does Supertest exercise?

Supertest چه لایه‌هایی را تست می‌کند؟

> درخواست HTTP روی سرور تست، مسیر، middleware، اعتبارسنجی و پاسخ نهایی.

## 1443. Nest HTTP tests — When should you override a guard?

چه زمانی Guard را در تست Override کنیم؟

> برای ایزوله کردن منطق غیرمرتبط با هویت. مسیر اصلی احراز را جدا با Guard واقعی تست می‌کنم.

## 1444. Nest HTTP tests — How do you prevent open handles?

چطور جلوی باقی‌ماندن Open Handleها در تست را بگیریم؟

> app.close و بستن اتصال‌ها، worker و timerهای ساخته‌شده را در cleanup منتظر می‌مانم.

## 1445. Database integration — Why use the production database engine?

**Scenario** پروژهٔ تولید PostgreSQL است و تست محلی با SQLite رفتار متفاوتی نشان داده است.

چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟

> نوع‌ها، قفل، isolation و SQL اختصاصی ممکن است در موتور جایگزین معنای متفاوتی داشته باشند.

## 1446. Database integration — How do test containers help?

Testcontainers چه کمکی می‌کند؟

> نسخهٔ مشخص موتور را با محیط موقت مستقل و قابل تکرار برای suite اجرا می‌کنند.

## 1447. Database integration — How do you prepare the schema?

چطور Schema دیتابیس تست را آماده کنیم؟

> migration واقعی را روی دیتابیس خالی اجرا و دادهٔ حداقل موردنیاز را درج می‌کنم.

## 1448. Database integration — When does rollback-based cleanup fail?

چه زمانی پاک‌سازی تست با Rollback کافی نیست؟

> وقتی کد آزمون روی اتصال دیگری commit می‌کند، rollback تراکنش تست آن را پاک نمی‌کند.

## 1449. Database integration — How do parallel workers avoid collisions?

چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

> برای هر worker schema یا دیتابیس جدا و دادهٔ دارای شناسهٔ مستقل می‌سازم.

## 1450. Race condition tests — How do you force a reproducible race?

**Scenario** دو خریدار برای آخرین کالا و دو worker برای یک رویداد هم‌زمان اقدام می‌کنند.

چطور یک Race Condition قابل بازتولید ایجاد کنیم؟

> دو اتصال مستقل را با مانع همگام‌سازی تا نقطهٔ رقابت می‌رسانم و سپس آزاد می‌کنم.

## 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

> فقط یک رزرو موفق، موجودی صفر و نبود سفارش اضافی را از وضعیت نهایی می‌خوانم.

**Example** با موجودی اولیهٔ ۱ و دو درخواست متفاوت، یک درخواست موفق و یکی باید با تعارض تمام شود. سپس شمار رزرو و مانده را با یک اتصال مستقل می‌خوانم.

## 1452. Race condition tests — Why inspect persisted state after a conflict?

چرا بعد از Conflict وضعیت ماندگار دیتابیس را هم بررسی کنیم؟

> پاسخ HTTP ناموفق لزوماً نبود اثر نیمه‌کاره در دیتابیس را ثابت نمی‌کند.

## 1453. Race condition tests — How do you test idempotency under concurrency?

چطور Idempotency را تحت هم‌زمانی تست کنیم؟

> چند درخواست با کلید و بدنهٔ یکسان می‌فرستم و دقیقاً یک اثر نهایی انتظار دارم.

## 1454. Race condition tests — How do you test optimistic locking?

چطور Optimistic Locking را تست کنیم؟

> دو نسخهٔ یکسان می‌خوانم. پس از ذخیرهٔ اولی، دومی باید تعارض بدهد و مقدار اول حفظ شود.

## 1455. Migration tests — Why test from a populated schema?

**Scenario** ستون جدید از دادهٔ قدیمی پر می‌شود و نسخهٔ قبلی برنامه در rollout هنوز فعال است.

چرا Migration را روی Schema دارای داده تست کنیم؟

> جدول خالی مشکل دادهٔ ناسازگار، تکراری یا فاقد مقدار لازم را نشان نمی‌دهد.

## 1456. Migration tests — How do you verify a backfill?

چطور صحت Backfill را بررسی کنیم؟

> تعداد تهی‌ها، تطبیق نمونه‌ها و مجموع‌های مالی قبل و بعد را می‌سنجم.

## 1457. Migration tests — How do you simulate interrupted migration?

چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

> در محیط آزمایشی اجرا را بعد از چند دسته قطع و ادامهٔ بدون اثر مضاعف را بررسی می‌کنم.

## 1458. Migration tests — How do you test backward compatibility?

چطور Backward Compatibility تغییر Schema را تست کنیم؟

> نسخهٔ قبلی و جدید را با schema گسترش‌یافته روی مسیرهای خواندن و نوشتن اجرا می‌کنم.

## 1459. Migration tests — How do you evaluate lock impact?

چطور تأثیر قفل DDL را بررسی کنیم؟

> همراه داده و بار مشابه تولید، مدت انتظار و قفل و نرخ خطا را اندازه می‌گیرم.

## 1460. API contract tests — What is a consumer-driven contract?

**Scenario** اپ قدیمی انتظار دارد مبلغ عددی و تاریخ همیشه دارای timezone باشد.

Consumer-Driven Contract Test چیست؟

> مصرف‌کننده نمونهٔ تعامل و انتظار لازم را تعریف می‌کند و ارائه‌دهنده آن را روی سرویس خود اجرا می‌کند.

**Example** مصرف‌کننده برای GET فاکتور نمونهٔ مورد انتظار با مبلغ عددی و تاریخ منطقه‌دار ثبت می‌کند. خروجی متنی مبلغ باید در CI ارائه‌دهنده شکست بخورد.

## 1461. API contract tests — What does OpenAPI validation catch?

اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟

> اختلاف ساختاری مسیر، نوع درخواست، پاسخ و فیلدهای لازم با قرارداد اعلام‌شده.

## 1462. API contract tests — What can schema validation miss?

Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

> تغییر معنایی مثل تبدیل ریال به تومان با نوع عددی یکسان.

## 1463. API contract tests — How do you test optional fields?

چطور فیلدهای Optional قرارداد API را تست کنیم؟

> نمونهٔ غایب، null در صورت مجاز بودن و مقدار معتبر را جدا اجرا می‌کنم.

## 1464. API contract tests — When should a provider change be blocked?

چه زمانی باید تغییر Provider در CI متوقف شود؟

> وقتی نسخهٔ مصرف‌کنندهٔ هنوز فعال طبق قرارداد معتبر دیگر کار نمی‌کند.

## 1465. Message tests — How do you test backward event compatibility?

**Scenario** یک سرویس OrderPaid را دریافت و رسید صادر می‌کند.

چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟

> payload نسخهٔ قبلی را از fixture معتبر به مصرف‌کنندهٔ جدید می‌دهم.

## 1466. Message tests — How do you test message reordering?

چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

> نسخهٔ بالاتر را زودتر می‌فرستم و کنترل می‌کنم وضعیت نهایی به عقب برنگردد.

## 1467. Message tests — What should a poison-message test check?

تست Poison Message چه چیزهایی را بررسی کند؟

> تعداد تلاش محدود، ثبت علت و رسیدن به مسیر خطا بدون توقف پیام‌های سالم.

## 1468. Message tests — How do you test an outbox relay?

چطور Outbox Relay را تست کنیم؟

> در محیط تست ارسال موفق را از ثبت موفقیت جدا می‌کنم و تحمل انتشار مجدد را می‌سنجم.

## 1469. Message tests — Why test with an actual broker?

چرا با Broker واقعی تست بگیریم؟

> binding، prefetch، بازتحویل و گروه مصرف در mock ساده ممکن است بازنمایی نشوند.

## 1470. Property-based testing — What is a property?

**Scenario** تابع مرتب‌سازی باید روی آرایه‌های خالی، تکراری و اعداد منفی درست عمل کند.

Property در Property-Based Testing چیست؟

> قاعده‌ای که برای تمام ورودی‌های معتبر باید صادق باشد، مثل نزولی نبودن زوج‌های مجاور در خروجی صعودی.

## 1471. Property-based testing — Why test permutation preservation?

چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟

> خروجی می‌تواند مرتب ولی ناقص باشد. تعداد تکرار هر مقدار باید حفظ شود.

## 1472. Property-based testing — What is shrinking?

Shrinking در Property-Based Testing چیست؟

> ابزار ورودی شکست‌خورده را تا نمونهٔ ساده‌تری که هنوز خطا را نشان می‌دهد کوچک می‌کند.

## 1473. Property-based testing — Why keep the random seed?

چرا Random Seed تست را نگه داریم؟

> اگر تست روی یکی از داده‌های تصادفی شکست بخورد، با seed می‌توانم همان ورودی را دوباره تولید کنم و نمونهٔ خطادار را برای تست رگرسیون نگه دارم.

## 1474. Property-based testing — What is a metamorphic test?

Metamorphic Test چیست؟

> رابطهٔ نتایج تحت تغییر ورودی را می‌سنجم. مرتب‌سازی مجدد خروجی نباید آن را تغییر دهد.

## 1475. Coverage — Line or branch coverage?

**Scenario** پروژه پوشش خط ۹۵٪ دارد اما مسیر برگشت پرداخت خطا داشته است.

تفاوت Line Coverage و Branch Coverage چیست؟

> اجرای خط نشان نمی‌دهد هر دو مسیر شرط یا تمام گزینه‌های تصمیم آزموده شده‌اند.

## 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

> اجرای مسیر بدون assertion درست، صحت نتیجه را ثابت نمی‌کند.

**Example** اگر assert فقط وجود پاسخ را بسنجد، حذف کنترل مبلغ ممکن است با وجود پوشش کامل خطوط کشف نشود. حالت مبلغ متفاوت و بررسی ماندهٔ واقعی لازم است.

## 1477. Coverage — What is mutation testing?

Mutation Testing چیست؟

> تغییر کوچک کنترل‌شده در منطق ایجاد و بررسی می‌شود که آیا تست اشتباه را کشف می‌کند.

## 1478. Coverage — What does a surviving mutant suggest?

باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

> ممکن است انتظار تست ناکافی، ورودی ناقص یا تغییر از نظر رفتاری معادل باشد.

## 1479. Coverage — Which coverage gate matters most?

کدام معیار Coverage اهمیت بیشتری دارد؟

> مسیرهای پرریسک و شاخه‌های تغییرکرده را کنار کیفیت assertion و سابقهٔ خطا می‌سنجم.

## 1480. Load tests — What does a smoke load test validate?

**Scenario** پیش از فروش ویژه، بار عادی ۵۰۰ و پیک ۴هزار درخواست در ثانیه انتظار می‌رود.

Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟

> در نرخ کم، درستی سناریو، داده و ابزار اندازه‌گیری را قبل از اجرای بزرگ بررسی می‌کند.

## 1481. Load tests — What does a stress test find?

Stress Test چه چیزی را مشخص می‌کند؟

> نقطهٔ اشباع و نحوهٔ شکست و بازیابی پس از فشار بالاتر از ظرفیت.

## 1482. Load tests — Why run a spike test?

چرا Spike Test انجام دهیم؟

> در فروش ویژه ظرف چند ثانیه بار از ۵۰۰ به ۴۰۰۰ درخواست می‌رسد. با spike test می‌بینم قبل از آماده شدن پادهای جدید چند درخواست خطا می‌گیرند و صف چقدر رشد می‌کند.

## 1483. Load tests — What does a soak test reveal?

Soak Test چه مشکلاتی را آشکار می‌کند؟

> نشت حافظه، رشد تدریجی صف و خستگی منابع در اجرای طولانی.

## 1484. Load tests — How do you define pass criteria?

چطور معیار قبولی Load Test را تعریف کنیم؟

> نرخ پاسخ موفق، صدک تأخیر و صحت نهایی سفارش‌ها را در بار و بازهٔ مشخص الزام می‌کنم.

## 1485. Resilience tests — How do you validate timeout handling?

**Scenario** در محیط آزمایش، درگاه گاهی کند می‌شود یا بعد از ثبت پاسخ را قطع می‌کند.

چطور مدیریت Timeout را تست کنیم؟

> تأخیر کنترل‌شدهٔ بیشتر از مهلت می‌دهم و پایان درخواست و آزاد شدن منابع را می‌سنجم.

## 1486. Resilience tests — How do you test a circuit breaker?

چطور Circuit Breaker را تست کنیم؟

> توالی خطا، رد سریع، عبور آزمایشی و بازگشت به سلامت را با ساعت کنترل‌شده اجرا می‌کنم.

## 1487. Resilience tests — What does a retry budget test assert?

تست Retry Budget چه چیزی را بررسی کند؟

> تعداد تلاش و مدت کل نباید از سقف عبور کند یا اثر قبلی را تکرار کند.

## 1488. Resilience tests — How do you verify graceful degradation?

چطور Graceful Degradation را بررسی کنیم؟

> وابستگی اختیاری را در تست خارج و سلامت قابلیت اصلی و صداقت دادهٔ جایگزین را می‌سنجم.

## 1489. Resilience tests — How do you limit experiment impact?

چطور تأثیر آزمایش خرابی را محدود کنیم؟

> محیط ایزوله، دامنهٔ کوچک، معیار توقف و بازگردانی مشخص پیش از آزمایش تعیین می‌کنم.

## 1490. Time and locale tests — Why fix the test timezone?

**Scenario** اشتراک در پایان ماه محلی منقضی می‌شود و گزارش به UTC ذخیره می‌شود.

چرا Timezone تست را ثابت کنیم؟

> اگر تاریخ را بر اساس ساعت محلی ماشین بسازیم، تستی که روی لپ‌تاپ قبول شده ممکن است نزدیک نیمه‌شب روی CI رد شود. منطقهٔ زمانی تست را صریح تعیین می‌کنم.

## 1491. Time and locale tests — Which date boundaries matter?

کدام مرزهای زمانی و تقویمی در تست مهم‌اند؟

> آغاز و پایان ماه، سال کبیسه و تغییر ساعت منطقه را در صورت کاربرد جدا بررسی می‌کنم.

## 1492. Time and locale tests — How do you test exact expiration?

چطور لحظه دقیق Expiration را تست کنیم؟

> یک لحظه قبل، دقیقاً روی زمان انقضا و بلافاصله بعد را با قاعدهٔ قرارداد می‌سنجم.

## 1493. Time and locale tests — Why test Unicode normalization?

چرا Unicode Normalization را تست کنیم؟

> ی و ک عربی و فارسی و نیم‌فاصله ممکن است کلید جست‌وجو و نتیجه را تغییر دهند.

## 1494. Time and locale tests — How do you test currency rounding?

چطور گرد کردن مبلغ را تست کنیم؟

> مقادیر مرزی را با واحد و سیاست گردکردن توافق‌شده و نوع دقیق مالی مقایسه می‌کنم.

## 1495. Test isolation — What is a shared fixture hazard?

**Scenario** تست‌ها تنها اجرا می‌شوند ولی در suite یا با تغییر ترتیب گاهی می‌شکنند.

خطر Fixture مشترک در تست چیست؟

> تغییر دادهٔ مشترک توسط یک تست انتظار تست بعد را بدون وابستگی آشکار عوض می‌کند.

## 1496. Test isolation — beforeEach or beforeAll?

تفاوت beforeEach و beforeAll چیست؟

> با beforeEach برای هر تست وضعیت تازه می‌سازم. beforeAll را برای راه‌اندازی پرهزینه‌ای مثل بالا آوردن دیتابیس تست به کار می‌برم، به شرطی که دادهٔ هر تست از بقیه جدا باشد.

## 1497. Test isolation — Why randomize test order occasionally?

چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

> وابستگی ناخواسته به ترتیب و مقدار باقی‌مانده از تست دیگر را نمایان می‌کند.

## 1498. Test isolation — How do you isolate environment variables?

چطور Environment Variableها را در تست ایزوله کنیم؟

> مقدار اصلی را ذخیره و بعد از تست حتی در مسیر خطا بازمی‌گردانم.

## 1499. Test isolation — Why avoid retry as the only fix?

چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟

> اجرای دوباره علت ناپایداری را پنهان می‌کند. نرخ و شرایط شکست را ثبت و علت را رفع می‌کنم.

## 1500. Quality leadership — What is the first regression test?

**Scenario** یک خطای تولید از درخواست تکراری ایجاد شده است و تیم به برنامهٔ پیشگیری نیاز دارد.

بعد از یک باگ Production اولین Regression Test چه باشد؟

> کمترین سناریوی بازتولید را در سطحی می‌نویسم که اثر اشتباه را واقعاً نشان دهد.

## 1501. Quality leadership — How do you validate the fix itself?

چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟

> همان تست باید روی نسخهٔ معیوب شکست و روی اصلاح موفق شود.

## 1502. Quality leadership — How do you reduce a slow suite?

چطور Suite کند تست را سریع‌تر کنیم؟

> زمان هر گروه را اندازه می‌گیرم، setup اضافی را کم و تست‌های مستقل را موازی می‌کنم.

## 1503. Quality leadership — When should a flaky test be quarantined?

چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟

> موقت، با مالک و مهلت اصلاح و پوشش جایگزین برای رفتار حیاتی.

## 1504. Quality leadership — What should a test review look for?

در بازبینی کد Test به چه چیزهایی توجه کنیم؟

> رفتار روشن، شکست قابل تشخیص، استقلال، ورودی مرزی و ارتباط با خطر واقعی را می‌سنجم.

---

برای مطالعهٔ بیشتر · [Nest Testing](https://docs.nestjs.com/fundamentals/testing) · [Jest](https://jestjs.io/docs/mock-function-api)

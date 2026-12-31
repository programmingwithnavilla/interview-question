# Testing

## 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

> برای تخفیف، فرمول رو بدون دیتابیس تست می‌کنم. این unit است. وقتی می‌خوام مطمئن شوم خطای درج باعث rollback می‌شه به دیتابیس واقعی نیاز دارم. این integration است. اگر از POST شروع کنم و در آخر وضعیت سفارش رو از API بخوانم، کل مسیر رو E2E تست کرده‌ام.

برای ثبت سفارش، محاسبهٔ تخفیف واحد، rollback روی PostgreSQL واقعی یکپارچه و درخواست HTTP تا خواندن وضعیت ثبت‌شده انتها به انتهاست.

**Follow-up questions** #1412 چه زمانی Integration Test از Unit Test مفیدتر است؟ · #1409 چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

**کلیدواژه‌ها** تست واحد یکپارچه انتها به انتها jest supertest test pyramid

## 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

> مهم‌ترین تستم این است که بعد از commit و قبل از ACK مصرف‌کننده رو در محیط تست متوقف کنم. وقتی پیام دوباره رسید باید فقط یک فاکتور وجود داشته باشه. حالت پیام خراب، ترتیب معکوس و شکست قبل از commit رو هم جدا تست می‌کنم.

مصرف‌کننده رو بعد از commit و قبل از ACK متوقف می‌کنم. پس از تحویل مجدد باید هنوز یک سطر فاکتور وجود داشته باشه و پیام از حالت معوق خارج شود.

**Follow-up questions** #1465 چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟ · #1466 چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

**کلیدواژه‌ها** duplicate retry crash ack integration test idempotency

## 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

> اگر فقط جواب از قبل تعیین‌شدهٔ درگاه رو بدهم Stub دارم. اگر بررسی کنم برداشت دقیقاً یک بار صدا زده شده، از Mock برای بررسی تعامل استفاده کرده‌ام. مخزن حافظه‌ای که واقعاً ذخیره و بازیابی می‌کنه یک Fake است.

در تست Checkout پاسخ رد پرداخت رو stub می‌کنم و می‌سنجم ارسال کالا فراخوانی نشده باشه. رفتار قفل و تراکنش رو روی fake حافظه‌ای نتیجه‌گیری نمی‌کنم.

**Follow-up questions** #1427 تفاوت mockReset و mockClear چیست؟ · #1425 چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

**کلیدواژه‌ها** spy jest mock provider override بدل تست

## 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

> اول همان تست رو تنها، بعد در کنار بقیه و با ترتیب متفاوت اجرا می‌کنم. اگر مشکل از زمان‌بندی صف باشه، به جای sleep ثابت، تا یک مهلت معین منتظر ثبت واقعی نتیجه می‌مانم. برای هر تست هم دادهٔ مستقل می‌سازم.

به‌جای خواب ثابت برای پردازش صف، با مهلت محدود منتظر شرط ثبت فاکتور می‌مانم و برای هر تست دادهٔ مستقل می‌سازم.

**Follow-up questions** #1503 چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟ · #1490 چرا Timezone تست را ثابت کنیم؟

**کلیدواژه‌ها** flaky test ci race condition timer

## 1409. Test strategy — How do you prioritize tests by risk?

**Scenario** تیم کوچک باید checkout رو با زمان محدود CI و هزینهٔ بالای اشتباه مالی پوشش دهد.

چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

> اثر مالی، فراوانی استفاده، احتمال تغییر و سابقهٔ خرابی رو مبنای ترتیب قرار می‌دم.

**Follow-up questions** #1410 چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟ · #1411 چرا فقط به تست E2E متکی نباشیم؟

## 1410. Test strategy — What belongs in a fast pull request suite?

چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟

> قواعد واحد، قراردادها و مسیرهای یکپارچهٔ حیاتی باید بازخورد سریع و پایدار بدهند.

**Follow-up questions** #1409 چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟ · #1411 چرا فقط به تست E2E متکی نباشیم؟

## 1411. Test strategy — Why avoid an E2E-only strategy?

چرا فقط به تست E2E متکی نباشیم؟

> راه‌اندازی سنگین، تشخیص علت دشوار و حساسیت به زیرساخت سرعت بازخورد رو کاهش می‌ده.

**Follow-up questions** #1410 چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟ · #1412 چه زمانی Integration Test از Unit Test مفیدتر است؟

## 1412. Test strategy — When is integration more valuable than a unit test?

چه زمانی Integration Test از Unit Test مفیدتر است؟

> وقتی رفتار مورد نظر به SQL، تراکنش، تنظیمات DI یا قرارداد واقعی چند جزء وابسته است.

**Follow-up questions** #1411 چرا فقط به تست E2E متکی نباشیم؟ · #1413 چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟

## 1413. Test strategy — How do you choose critical journeys?

چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟

> مسیر موفق و شکست‌های مهمی رو انتخاب می‌کنم که مستقیماً به اعتماد و درآمد کاربر مربوط‌اند.

**Follow-up questions** #1412 چه زمانی Integration Test از Unit Test مفیدتر است؟ · #1414 چه چیزی یک تست را قابل نگهداری می‌کند؟

## 1414. Test strategy — What makes a test maintainable?

چه چیزی یک تست را قابل نگهداری می‌کند؟

> یک رفتار قابل نام‌گذاری، ورودی معلوم، نتیجهٔ روشن و وابستگی کم به جزئیات داخلی.

**Follow-up questions** #1413 چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟ · #1412 چه زمانی Integration Test از Unit Test مفیدتر است؟

## 1415. Test case design — What is boundary value analysis?

**Scenario** تخفیف برای مبلغ حداقل ۵۰۰ و حداکثر سه مصرف در ماه مجاز است.

Boundary Value Analysis در تست چیست؟

> یک مقدار قبل، روی مرز و یک مقدار بعد مثل ۴۹۹،۵۰۰ و ۵۰۱ رو می‌سنجم.

**Example** در مبلغ ۵۰۰، کاربر با دو مصرف قبلی باید مجاز و کاربر با سه مصرف قبلی غیرمجاز باشه. حالت اول رو روی ۴۹۹ هم اجرا می‌کنم تا مرز مبلغ مستقل تست شود.

**Follow-up questions** #1416 Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟ · #1417 چه زمانی Decision Table برای تست مفید است؟

## 1416. Test case design — How do equivalence classes reduce test count?

Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟

> ورودی‌های با رفتار یکسان رو گروه و برای هر گروه نماینده انتخاب می‌کنم.

**Follow-up questions** #1415 Boundary Value Analysis در تست چیست؟ · #1417 چه زمانی Decision Table برای تست مفید است؟

## 1417. Test case design — When is a decision table useful?

چه زمانی Decision Table برای تست مفید است؟

> برای ترکیب نوع مشتری، مبلغ و شمار مصرف، انتظار هر ترکیب مهم رو صریح می‌نویسم.

**Follow-up questions** #1415 Boundary Value Analysis در تست چیست؟ · #1416 Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟

## 1418. Test case design — How do you test rule precedence?

چطور اولویت اجرای چند قانون را تست کنیم؟

> ورودی با دو تخلف هم‌زمان می‌سازم و ترتیب خطای قراردادی یا فهرست خطا رو می‌سنجم.

**Follow-up questions** #1415 Boundary Value Analysis در تست چیست؟ · #1417 چه زمانی Decision Table برای تست مفید است؟

## 1419. Test case design — What does a negative test prove?

تست منفی چه چیزی را ثابت می‌کند؟

> درخواست نامعتبر باید رد شود و تغییر ناخواسته مانند مصرف سهمیه رخ ندهد.

**Follow-up questions** #1415 Boundary Value Analysis در تست چیست؟ · #1418 چطور اولویت اجرای چند قانون را تست کنیم؟

## 1420. Unit tests — What is Arrange Act Assert?

**Scenario** محاسبهٔ مبلغ نهایی به نرخ مالیات، تخفیف و ساعت وابسته است.

Arrange Act Assert چیست؟

> داده و وابستگی، اجرای رفتار و بررسی نتیجه رو به سه بخش روشن تقسیم می‌کنم.

**Follow-up questions** #1421 چرا زمان را به شکل Clock تزریق کنیم؟ · #1422 آیا متدهای Private را مستقیماً تست کنیم؟

## 1421. Unit tests — Why inject a clock?

چرا زمان را به شکل Clock تزریق کنیم؟

> زمان مرزی رو بدون تغییر ساعت سیستم یا انتظار واقعی قابل تکرار می‌کنه.

**Follow-up questions** #1420 Arrange Act Assert چیست؟ · #1422 آیا متدهای Private را مستقیماً تست کنیم؟

## 1422. Unit tests — Should private methods be tested directly?

آیا متدهای Private را مستقیماً تست کنیم؟

> رفتار عمومی رو تست می‌کنم. منطق مستقل پیچیده رو در صورت نیاز به جزء قابل آزمون استخراج می‌کنم.

**Follow-up questions** #1421 چرا زمان را به شکل Clock تزریق کنیم؟ · #1423 چه زمانی بررسی فراخوانی وابستگی مفید است؟

## 1423. Unit tests — When is interaction verification useful?

چه زمانی بررسی فراخوانی وابستگی مفید است؟

> وقتی خود ارسال دستور مثل فقط یک درخواست برداشت جزو قرارداد است.

**Follow-up questions** #1422 آیا متدهای Private را مستقیماً تست کنیم؟ · #1424 چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟

## 1424. Unit tests — Why avoid exact assertions on incidental calls?

چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟

> بازآرایی داخلی بدون تغییر رفتار نباید تست‌های نامرتبط رو خراب کند.

**Follow-up questions** #1423 چه زمانی بررسی فراخوانی وابستگی مفید است؟ · #1422 آیا متدهای Private را مستقیماً تست کنیم؟

## 1425. Jest mocks — How do you model successive outcomes?

**Scenario** درگاه آزمایشی بار اول خطا و بار دوم نتیجهٔ موفق برمی‌گرداند.

چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

> نتیجه‌های یک‌بارمصرف رو به ترتیب تعریف و تعداد تلاش رو بررسی می‌کنم.

```js
const pay = jest.fn().mockRejectedValueOnce(new Error('timeout')).mockResolvedValueOnce('ok')
```

**Follow-up questions** #1426 mockClear چه چیزی را پاک می‌کند؟ · #1427 تفاوت mockReset و mockClear چیست؟

## 1426. Jest mocks — What does mockClear remove?

mockClear چه چیزی را پاک می‌کند؟

> تاریخچهٔ فراخوانی‌ها و نتایج رو پاک می‌کنه و پیاده‌سازی رو نگه می‌دارد.

**Follow-up questions** #1425 چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟ · #1427 تفاوت mockReset و mockClear چیست؟

## 1427. Jest mocks — How does mockReset differ?

تفاوت mockReset و mockClear چیست؟

> تاریخچه و پیاده‌سازی mock رو به وضعیت خالی بازمی‌گرداند.

**Follow-up questions** #1426 mockClear چه چیزی را پاک می‌کند؟ · #1428 چه زمانی mockRestore کاربرد دارد؟

## 1428. Jest mocks — When is mockRestore appropriate?

چه زمانی mockRestore کاربرد دارد؟

> اگر با jest.spyOn موقتاً رفتار یک متد رو عوض کرده‌ام، با mockRestore پیاده‌سازی اصلی رو برمی‌گردانم تا تست بعدی همان بدل قبلی رو نبیند.

**Follow-up questions** #1427 تفاوت mockReset و mockClear چیست؟ · #1429 آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟

## 1429. Jest mocks — Does spyOn call the original implementation?

آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟

> به‌طور پیش‌فرض بله، برای جلوگیری از اثر بیرونی پیاده‌سازی تست رو جایگزین می‌کنم.

**Follow-up questions** #1428 چه زمانی mockRestore کاربرد دارد؟ · #1427 تفاوت mockReset و mockClear چیست؟

## 1430. Async tests — Why await an async assertion?

**Scenario** سرویس پس از ۵۰۰ms دوباره تلاش می‌کنه و نهایتاً خطای مشخصی می‌ده.

چرا Assertion ناهم‌زمان را await کنیم؟

> تا runner پیش از تعیین تکلیف Promise تست رو موفق تلقی نکند.

**Follow-up questions** #1431 چطور Promise ردشده را در Jest تست کنیم؟ · #1432 چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

## 1431. Async tests — How do you test a rejected promise?

چطور Promise ردشده را در Jest تست کنیم؟

> با rejects و انتظار خطای مورد نظر، assertion رو await یا return می‌کنم.

```js
await expect(service.load('missing')).rejects.toThrow('not found')
```

**Follow-up questions** #1430 چرا Assertion ناهم‌زمان را await کنیم؟ · #1432 چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

## 1432. Async tests — Why avoid mixing done and returned promises?

چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

> دو مسیر پایان می‌تونن نتیجهٔ متناقض یا پایان چندباره ایجاد کنند.

**Follow-up questions** #1434 چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟ · #1431 چطور Promise ردشده را در Jest تست کنیم؟

## 1433. Async tests — How do fake timers help?

Fake Timer چه کمکی به تست می‌کند؟

> به‌جای خواب واقعی زمان کنترل‌شده رو جلو می‌برم و تعداد تلاش رو می‌سنجم.

**Follow-up questions** #1434 چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟ · #1432 چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

## 1434. Async tests — Why can pending promises remain after advancing timers?

چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟

> صف microtask و timer یکسان نیستن. از پیشروی async و انتظار تکمیل واقعی کار استفاده می‌کنم.

**Follow-up questions** #1433 Fake Timer چه کمکی به تست می‌کند؟ · #1432 چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

## 1435. Nest testing module — What does compile do?

**Scenario** CheckoutService به یک token پرداخت و یک Repository تزریقی نیاز دارد.

compile در TestingModule نست چه کاری انجام می‌دهد؟

> ماژول تست رو می‌سازد و وابستگی‌های ثبت‌شده رو برای استفاده آماده می‌کنه.

**Follow-up questions** #1436 چطور Payment Provider را در تست Nest جایگزین کنیم؟ · #1437 چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

## 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

> پیش از compile همان token تزریق رو با overrideProvider و useValue جایگزین می‌کنم.

**Example** در تست زیر درگاه واقعی فراخوانی نمی‌شه. درخواست ردشده رو هم با خروجی ناموفق مدل می‌کنم و مطمئن می‌شوم سفارش به paid نرفته است.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

**Follow-up questions** #1437 چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟ · #1435 compile در TestingModule نست چه کاری انجام می‌دهد؟

## 1437. Nest testing module — How do you replace a TypeORM repository?

چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

> با getRepositoryToken برای همان Entity و اتصال، بدل سازگار ثبت می‌کنم.

**Follow-up questions** #1436 چطور Payment Provider را در تست Nest جایگزین کنیم؟ · #1438 چه زمانی به module.resolve نیاز داریم؟

## 1438. Nest testing module — When is module.resolve needed?

چه زمانی به module.resolve نیاز داریم؟

> برای provider وابسته به request یا transient از resolve با زمینهٔ مناسبهفاده می‌کنم.

**Follow-up questions** #1436 چطور Payment Provider را در تست Nest جایگزین کنیم؟ · #1437 چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

## 1439. Nest testing module — When can a test skip TestingModule?

چه زمانی تست Nest می‌تواند بدون TestingModule انجام شود؟

> اگر فقط رفتار کلاس و سازندهٔ ساده مهمه، نمونه رو با وابستگی‌های کنترل‌شده مستقیم می‌سازم.

**Follow-up questions** #1436 چطور Payment Provider را در تست Nest جایگزین کنیم؟ · #1438 چه زمانی به module.resolve نیاز داریم؟

## 1440. Nest HTTP tests — How do you start a Nest test application?

**Scenario** POST سفارش باید DTO رو بررسی و برای کاربر ناشناس خطای مناسب ایجاد کند.

چطور Nest Application را برای تست راه‌اندازی کنیم؟

> از ماژول compileشده createNestApplication می‌گیرم، تنظیمات مشترک رو اعمال و init رو await می‌کنم.

**Example** پیکربندی مشترک اعتبارسنجی و پیشوند مسیر رو از bootstrap استخراج و هم در تولید و هم در تست اجرا می‌کنم.

```ts
const mod = await Test.createTestingModule({ imports: [AppModule] }).compile()
const app = mod.createNestApplication()
configureApp(app)
await app.init()
// Run requests against app.getHttpServer()
await app.close()
```

**Follow-up questions** #1441 چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟ · #1442 Supertest چه لایه‌هایی را تست می‌کند؟

## 1441. Nest HTTP tests — Why mirror global pipes from main?

چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟

> تنظیمات تابع bootstrap ممکنه در تست خودکار تکرار نشود و ورودی نامعتبر عبور کند.

**Follow-up questions** #1440 چطور Nest Application را برای تست راه‌اندازی کنیم؟ · #1442 Supertest چه لایه‌هایی را تست می‌کند؟

## 1442. Nest HTTP tests — What does Supertest exercise?

Supertest چه لایه‌هایی را تست می‌کند؟

> درخواست HTTP روی سرور تست، مسیر، middleware، اعتبارسنجی و پاسخ نهایی.

**Follow-up questions** #1440 چطور Nest Application را برای تست راه‌اندازی کنیم؟ · #1441 چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟

## 1443. Nest HTTP tests — When should you override a guard?

چه زمانی Guard را در تست Override کنیم؟

> برای ایزوله کردن منطق غیرمرتبط با هویت. مسیر اصلی احراز رو جدا با Guard واقعی تست می‌کنم.

**Follow-up questions** #1440 چطور Nest Application را برای تست راه‌اندازی کنیم؟ · #1442 Supertest چه لایه‌هایی را تست می‌کند؟

## 1444. Nest HTTP tests — How do you prevent open handles?

چطور جلوی باقی‌ماندن Open Handleها در تست را بگیریم؟

> app.close و بستن اتصال‌ها، worker و timerهای ساخته‌شده رو در cleanup منتظر می‌مانم.

**Follow-up questions** #1440 چطور Nest Application را برای تست راه‌اندازی کنیم؟ · #1443 چه زمانی Guard را در تست Override کنیم؟

## 1445. Database integration — Why use the production database engine?

**Scenario** پروژهٔ تولید PostgreSQL است و تست محلی با SQLite رفتار متفاوتی نشان داده است.

چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟

> نوع‌ها، قفل، isolation و SQL اختصاصی ممکنه در موتور جایگزین معنای متفاوتی داشته باشن.

**Follow-up questions** #1446 Testcontainers چه کمکی می‌کند؟ · #1447 چطور Schema دیتابیس تست را آماده کنیم؟

## 1446. Database integration — How do test containers help?

Testcontainers چه کمکی می‌کند؟

> نسخهٔ مشخص موتور رو با محیط موقت مستقل و قابل تکرار برای suite اجرا می‌کنن.

**Follow-up questions** #1445 چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟ · #1447 چطور Schema دیتابیس تست را آماده کنیم؟

## 1447. Database integration — How do you prepare the schema?

چطور Schema دیتابیس تست را آماده کنیم؟

> migration واقعی رو روی دیتابیس خالی اجرا و دادهٔ حداقل موردنیاز رو درج می‌کنم.

**Follow-up questions** #1446 Testcontainers چه کمکی می‌کند؟ · #1448 چه زمانی پاک‌سازی تست با Rollback کافی نیست؟

## 1448. Database integration — When does rollback-based cleanup fail?

چه زمانی پاک‌سازی تست با Rollback کافی نیست؟

> وقتی کد آزمون روی اتصال دیگری commit می‌کنه، rollback تراکنش تست آن رو پاک نمی‌کنه.

**Follow-up questions** #1447 چطور Schema دیتابیس تست را آماده کنیم؟ · #1449 چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

## 1449. Database integration — How do parallel workers avoid collisions?

چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

> برای هر worker schema یا دیتابیس جدا و دادهٔ دارای شناسهٔ مستقل می‌سازم.

**Follow-up questions** #1448 چه زمانی پاک‌سازی تست با Rollback کافی نیست؟ · #1447 چطور Schema دیتابیس تست را آماده کنیم؟

## 1450. Race condition tests — How do you force a reproducible race?

**Scenario** دو خریدار برای آخرین کالا و دو worker برای یک رویداد هم‌زمان اقدام می‌کنن.

چطور یک Race Condition قابل بازتولید ایجاد کنیم؟

> دو اتصال مستقل رو با مانع همگام‌سازی تا نقطهٔ رقابت می‌رسانم و سپس آزاد می‌کنم.

**Follow-up questions** #1451 تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟ · #1452 چرا بعد از Conflict وضعیت ماندگار دیتابیس را هم بررسی کنیم؟

## 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

> فقط یک رزرو موفق، موجودی صفر و نبود سفارش اضافی رو از وضعیت نهایی می‌خوانم.

**Example** با موجودی اولیهٔ ۱ و دو درخواست متفاوت، یک درخواست موفق و یکی باید با تعارض تمام شود. سپس شمار رزرو و مانده رو با یک اتصال مستقل می‌خوانم.

**Follow-up questions** #1453 چطور Idempotency را تحت هم‌زمانی تست کنیم؟ · #1454 چطور Optimistic Locking را تست کنیم؟

## 1452. Race condition tests — Why inspect persisted state after a conflict?

چرا بعد از Conflict وضعیت ماندگار دیتابیس را هم بررسی کنیم؟

> پاسخ HTTP ناموفق لزوماً نبود اثر نیمه‌کاره در دیتابیس رو ثابت نمی‌کنه.

**Follow-up questions** #1451 تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟ · #1453 چطور Idempotency را تحت هم‌زمانی تست کنیم؟

## 1453. Race condition tests — How do you test idempotency under concurrency?

چطور Idempotency را تحت هم‌زمانی تست کنیم؟

> چند درخواست با کلید و بدنهٔ یکسان می‌فرستم و دقیقاً یک اثر نهایی انتظار دارم.

**Follow-up questions** #1451 تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟ · #1454 چطور Optimistic Locking را تست کنیم؟

## 1454. Race condition tests — How do you test optimistic locking?

چطور Optimistic Locking را تست کنیم؟

> دو نسخهٔ یکسان می‌خوانم. پس از ذخیرهٔ اولی، دومی باید تعارض بدهد و مقدار اول حفظ شود.

**Follow-up questions** #1451 تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟ · #1453 چطور Idempotency را تحت هم‌زمانی تست کنیم؟

## 1455. Migration tests — Why test from a populated schema?

**Scenario** ستون جدید از دادهٔ قدیمی پر می‌شه و نسخهٔ قبلی برنامه در rollout هنوز فعال است.

چرا Migration را روی Schema دارای داده تست کنیم؟

> جدول خالی مشکل دادهٔ ناسازگار، تکراری یا فاقد مقدار لازم رو نشان نمی‌ده.

**Follow-up questions** #1458 چطور Backward Compatibility تغییر Schema را تست کنیم؟ · #1456 چطور صحت Backfill را بررسی کنیم؟

## 1456. Migration tests — How do you verify a backfill?

چطور صحت Backfill را بررسی کنیم؟

> تعداد تهی‌ها، تطبیق نمونه‌ها و مجموع‌های مالی قبل و بعد رو می‌سنجم.

**Follow-up questions** #1455 چرا Migration را روی Schema دارای داده تست کنیم؟ · #1457 چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

## 1457. Migration tests — How do you simulate interrupted migration?

چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

> در محیط آزمایشی اجرا رو بعد از چند دسته قطع و ادامهٔ بدون اثر مضاعف رو بررسی می‌کنم.

**Follow-up questions** #1456 چطور صحت Backfill را بررسی کنیم؟ · #1458 چطور Backward Compatibility تغییر Schema را تست کنیم؟

## 1458. Migration tests — How do you test backward compatibility?

چطور Backward Compatibility تغییر Schema را تست کنیم؟

> نسخهٔ قبلی و جدید رو با schema گسترش‌یافته روی مسیرهای خواندن و نوشتن اجرا می‌کنم.

**Follow-up questions** #1455 چرا Migration را روی Schema دارای داده تست کنیم؟ · #1457 چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

## 1459. Migration tests — How do you evaluate lock impact?

چطور تأثیر قفل DDL را بررسی کنیم؟

> همراه داده و بار مشابه تولید، مدت انتظار و قفل و نرخ خطا رو اندازه می‌گیرم.

**Follow-up questions** #1458 چطور Backward Compatibility تغییر Schema را تست کنیم؟ · #1457 چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

## 1460. API contract tests — What is a consumer-driven contract?

**Scenario** اپ قدیمی انتظار دارد مبلغ عددی و تاریخ همیشه دارای timezone باشه.

Consumer-Driven Contract Test چیست؟

> مصرف‌کننده نمونهٔ تعامل و انتظار لازم رو تعریف می‌کنه و ارائه‌دهنده آن رو روی سرویس خود اجرا می‌کنه.

**Example** مصرف‌کننده برای GET فاکتور نمونهٔ مورد انتظار با مبلغ عددی و تاریخ منطقه‌دار ثبت می‌کنه. خروجی متنی مبلغ باید در CI ارائه‌دهنده شکست بخورد.

**Follow-up questions** #1461 اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟ · #1462 Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

## 1461. API contract tests — What does OpenAPI validation catch?

اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟

> اختلاف ساختاری مسیر، نوع درخواست، پاسخ و فیلدهای لازم با قرارداد اعلام‌شده.

**Follow-up questions** #1462 Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟ · #1460 Consumer-Driven Contract Test چیست؟

## 1462. API contract tests — What can schema validation miss?

Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

> تغییر معنایی مثل تبدیل ریال به تومان با نوع عددی یکسان.

**Follow-up questions** #1461 اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟ · #1460 Consumer-Driven Contract Test چیست؟

## 1463. API contract tests — How do you test optional fields?

چطور فیلدهای Optional قرارداد API را تست کنیم؟

> نمونهٔ غایب، null در صورت مجاز بودن و مقدار معتبر رو جدا اجرا می‌کنم.

**Follow-up questions** #1460 Consumer-Driven Contract Test چیست؟ · #1462 Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

## 1464. API contract tests — When should a provider change be blocked?

چه زمانی باید تغییر Provider در CI متوقف شود؟

> وقتی نسخهٔ مصرف‌کنندهٔ هنوز فعال طبق قرارداد معتبر دیگر کار نمی‌کنه.

**Follow-up questions** #1460 Consumer-Driven Contract Test چیست؟ · #1463 چطور فیلدهای Optional قرارداد API را تست کنیم؟

## 1465. Message tests — How do you test backward event compatibility?

**Scenario** یک سرویس OrderPaid رو دریافت و رسید صادر می‌کنه.

چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟

> payload نسخهٔ قبلی رو از fixture معتبر به مصرف‌کنندهٔ جدید می‌دم.

**Follow-up questions** #1466 چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟ · #1467 تست Poison Message چه چیزهایی را بررسی کند؟

## 1466. Message tests — How do you test message reordering?

چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

> نسخهٔ بالاتر رو زودتر می‌فرستم و کنترل می‌کنم وضعیت نهایی به عقب برنگردد.

**Follow-up questions** #1465 چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟ · #1467 تست Poison Message چه چیزهایی را بررسی کند؟

## 1467. Message tests — What should a poison-message test check?

تست Poison Message چه چیزهایی را بررسی کند؟

> تعداد تلاش محدود، ثبت علت و رسیدن به مسیر خطا بدون توقف پیام‌های سالم.

**Follow-up questions** #1466 چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟ · #1468 چطور Outbox Relay را تست کنیم؟

## 1468. Message tests — How do you test an outbox relay?

چطور Outbox Relay را تست کنیم؟

> در محیط تست ارسال موفق رو از ثبت موفقیت جدا می‌کنم و تحمل انتشار مجدد رو می‌سنجم.

**Follow-up questions** #1467 تست Poison Message چه چیزهایی را بررسی کند؟ · #1469 چرا با Broker واقعی تست بگیریم؟

## 1469. Message tests — Why test with an actual broker?

چرا با Broker واقعی تست بگیریم؟

> binding، prefetch، بازتحویل و گروه مصرف در mock ساده ممکنه بازنمایی نشوند.

**Follow-up questions** #1468 چطور Outbox Relay را تست کنیم؟ · #1467 تست Poison Message چه چیزهایی را بررسی کند؟

## 1470. Property-based testing — What is a property?

**Scenario** تابع مرتب‌سازی باید روی آرایه‌های خالی، تکراری و اعداد منفی درست عمل کند.

Property در Property-Based Testing چیست؟

> قاعده‌ای که برای تمام ورودی‌های معتبر باید صادق باشه، مثل نزولی نبودن زوج‌های مجاور در خروجی صعودی.

**Follow-up questions** #1471 چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟ · #1472 Shrinking در Property-Based Testing چیست؟

## 1471. Property-based testing — Why test permutation preservation?

چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟

> خروجی می‌تونه مرتب ولی ناقص باشه. تعداد تکرار هر مقدار باید حفظ شود.

**Follow-up questions** #1474 Metamorphic Test چیست؟ · #1470 Property در Property-Based Testing چیست؟

## 1472. Property-based testing — What is shrinking?

Shrinking در Property-Based Testing چیست؟

> ابزار ورودی شکست‌خورده رو تا نمونهٔ ساده‌تری که هنوز خطا رو نشان می‌ده کوچک می‌کنه.

**Follow-up questions** #1471 چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟ · #1473 چرا Random Seed تست را نگه داریم؟

## 1473. Property-based testing — Why keep the random seed?

چرا Random Seed تست را نگه داریم؟

> اگر تست روی یکی از داده‌های تصادفی شکست بخورد، با seed می‌تونم همان ورودی رو دوباره تولید کنم و نمونهٔ خطادار رو برای تست رگرسیون نگه دارم.

**Follow-up questions** #1472 Shrinking در Property-Based Testing چیست؟ · #1474 Metamorphic Test چیست؟

## 1474. Property-based testing — What is a metamorphic test?

Metamorphic Test چیست؟

> رابطهٔ نتایج تحت تغییر ورودی رو می‌سنجم. مرتب‌سازی مجدد خروجی نباید آن رو تغییر دهد.

**Follow-up questions** #1471 چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟ · #1473 چرا Random Seed تست را نگه داریم؟

## 1475. Coverage — Line or branch coverage?

**Scenario** پروژه پوشش خط ۹۵٪ دارد اما مسیر برگشت پرداخت خطا داشته است.

تفاوت Line Coverage و Branch Coverage چیست؟

> اجرای خط نشان نمی‌ده هر دو مسیر شرط یا تمام گزینه‌های تصمیم آزموده شده‌اند.

**Follow-up questions** #1476 چرا Coverage بالا ممکن است گمراه‌کننده باشد؟ · #1477 Mutation Testing چیست؟

## 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

> اجرای مسیر بدون assertion درست، صحت نتیجه رو ثابت نمی‌کنه.

**Example** اگر assert فقط وجود پاسخ رو بسنجد، حذف کنترل مبلغ ممکنه با وجود پوشش کامل خطوط کشف نشود. حالت مبلغ متفاوت و بررسی ماندهٔ واقعی لازم است.

**Follow-up questions** #1475 تفاوت Line Coverage و Branch Coverage چیست؟ · #1477 Mutation Testing چیست؟

## 1477. Coverage — What is mutation testing?

Mutation Testing چیست؟

> تغییر کوچک کنترل‌شده در منطق ایجاد و بررسی می‌شه که آیا تست اشتباه رو کشف می‌کنه.

**Follow-up questions** #1476 چرا Coverage بالا ممکن است گمراه‌کننده باشد؟ · #1478 باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

## 1478. Coverage — What does a surviving mutant suggest?

باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

> ممکنه انتظار تست ناکافی، ورودی ناقص یا تغییر از نظر رفتاری معادل باشه.

**Follow-up questions** #1476 چرا Coverage بالا ممکن است گمراه‌کننده باشد؟ · #1477 Mutation Testing چیست؟

## 1479. Coverage — Which coverage gate matters most?

کدام معیار Coverage اهمیت بیشتری دارد؟

> مسیرهای پرریسک و شاخه‌های تغییرکرده رو کنار کیفیت assertion و سابقهٔ خطا می‌سنجم.

**Follow-up questions** #1476 چرا Coverage بالا ممکن است گمراه‌کننده باشد؟ · #1478 باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

## 1480. Load tests — What does a smoke load test validate?

**Scenario** پیش از فروش ویژه، بار عادی ۵۰۰ و پیک ۴هزار درخواست در ثانیه انتظار می‌رود.

Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟

> در نرخ کم، درستی سناریو، داده و ابزار اندازه‌گیری رو قبل از اجرای بزرگ بررسی می‌کنه.

**Follow-up questions** #1481 Stress Test چه چیزی را مشخص می‌کند؟ · #1482 چرا Spike Test انجام دهیم؟

## 1481. Load tests — What does a stress test find?

Stress Test چه چیزی را مشخص می‌کند؟

> نقطهٔ اشباع و نحوهٔ شکست و بازیابی پس از فشار بالاتر از ظرفیت.

**Follow-up questions** #1480 Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟ · #1482 چرا Spike Test انجام دهیم؟

## 1482. Load tests — Why run a spike test?

چرا Spike Test انجام دهیم؟

> در فروش ویژه ظرف چند ثانیه بار از ۵۰۰ به ۴۰۰۰ درخواست می‌رسد. با spike test می‌بینم قبل از آماده شدن Podهای جدید چند درخواست خطا می‌گیرن و صف چقدر رشد می‌کنه.

**Follow-up questions** #1481 Stress Test چه چیزی را مشخص می‌کند؟ · #1483 Soak Test چه مشکلاتی را آشکار می‌کند؟

## 1483. Load tests — What does a soak test reveal?

Soak Test چه مشکلاتی را آشکار می‌کند؟

> Memory Leak، رشد تدریجی صف و خستگی منابع در اجرای طولانی.

**Follow-up questions** #1482 چرا Spike Test انجام دهیم؟ · #1481 Stress Test چه چیزی را مشخص می‌کند؟

## 1484. Load tests — How do you define pass criteria?

چطور معیار قبولی Load Test را تعریف کنیم؟

> نرخ پاسخ موفق، صدک تأخیر و صحت نهایی سفارش‌ها رو در بار و بازهٔ مشخص الزام می‌کنم.

**Follow-up questions** #1483 Soak Test چه مشکلاتی را آشکار می‌کند؟ · #1482 چرا Spike Test انجام دهیم؟

## 1485. Resilience tests — How do you validate timeout handling?

**Scenario** در محیط آزمایش، درگاه گاهی کند می‌شه یا بعد از ثبت پاسخ رو قطع می‌کنه.

چطور مدیریت Timeout را تست کنیم؟

> تأخیر کنترل‌شدهٔ بیشتر از مهلت می‌دم و پایان درخواست و آزاد شدن منابع رو می‌سنجم.

**Follow-up questions** #1486 چطور Circuit Breaker را تست کنیم؟ · #1487 تست Retry Budget چه چیزی را بررسی کند؟

## 1486. Resilience tests — How do you test a circuit breaker?

چطور Circuit Breaker را تست کنیم؟

> توالی خطا، رد سریع، عبور آزمایشی و بازگشت به سلامت رو با ساعت کنترل‌شده اجرا می‌کنم.

**Follow-up questions** #1487 تست Retry Budget چه چیزی را بررسی کند؟ · #1485 چطور مدیریت Timeout را تست کنیم؟

## 1487. Resilience tests — What does a retry budget test assert?

تست Retry Budget چه چیزی را بررسی کند؟

> تعداد تلاش و مدت کل نباید از سقف عبور کند یا اثر قبلی رو تکرار کند.

**Follow-up questions** #1486 چطور Circuit Breaker را تست کنیم؟ · #1488 چطور Graceful Degradation را بررسی کنیم؟

## 1488. Resilience tests — How do you verify graceful degradation?

چطور Graceful Degradation را بررسی کنیم؟

> وابستگی اختیاری رو در تست خارج و سلامت قابلیت اصلی و صداقت دادهٔ جایگزین رو می‌سنجم.

**Follow-up questions** #1487 تست Retry Budget چه چیزی را بررسی کند؟ · #1489 چطور تأثیر آزمایش خرابی را محدود کنیم؟

## 1489. Resilience tests — How do you limit experiment impact?

چطور تأثیر آزمایش خرابی را محدود کنیم؟

> محیط ایزوله، دامنهٔ کوچک، معیار توقف و بازگردانی مشخص پیش از آزمایش تعیین می‌کنم.

**Follow-up questions** #1488 چطور Graceful Degradation را بررسی کنیم؟ · #1487 تست Retry Budget چه چیزی را بررسی کند؟

## 1490. Time and locale tests — Why fix the test timezone?

**Scenario** اشتراک در پایان ماه محلی منقضی می‌شه و گزارش به UTC ذخیره می‌شه.

چرا Timezone تست را ثابت کنیم؟

> اگر تاریخ رو بر اساس ساعت محلی ماشین بسازیم، تستی که روی لپ‌تاپ قبول شده ممکنه نزدیک نیمه‌شب روی CI رد شود. منطقهٔ زمانی تست رو صریح تعیین می‌کنم.

**Follow-up questions** #1492 چطور لحظه دقیق Expiration را تست کنیم؟ · #1493 چرا Unicode Normalization را تست کنیم؟

## 1491. Time and locale tests — Which date boundaries matter?

کدام مرزهای زمانی و تقویمی در تست مهم‌اند؟

> آغاز و پایان ماه، سال کبیسه و تغییر ساعت منطقه رو در صورت کاربرد جدا بررسی می‌کنم.

**Follow-up questions** #1490 چرا Timezone تست را ثابت کنیم؟ · #1492 چطور لحظه دقیق Expiration را تست کنیم؟

## 1492. Time and locale tests — How do you test exact expiration?

چطور لحظه دقیق Expiration را تست کنیم؟

> یک لحظه قبل، دقیقاً روی زمان انقضا و بلافاصله بعد رو با قاعدهٔ قرارداد می‌سنجم.

**Follow-up questions** #1493 چرا Unicode Normalization را تست کنیم؟ · #1490 چرا Timezone تست را ثابت کنیم؟

## 1493. Time and locale tests — Why test Unicode normalization?

چرا Unicode Normalization را تست کنیم؟

> ی و ک عربی و فارسی و نیم‌فاصله ممکنه کلید جست‌وجو و نتیجه رو تغییر دهند.

**Follow-up questions** #1492 چطور لحظه دقیق Expiration را تست کنیم؟ · #1494 چطور گرد کردن مبلغ را تست کنیم؟

## 1494. Time and locale tests — How do you test currency rounding?

چطور گرد کردن مبلغ را تست کنیم؟

> مقادیر مرزی رو با واحد و سیاست گردکردن توافق‌شده و نوع دقیق مالی مقایسه می‌کنم.

**Follow-up questions** #1493 چرا Unicode Normalization را تست کنیم؟ · #1492 چطور لحظه دقیق Expiration را تست کنیم؟

## 1495. Test isolation — What is a shared fixture hazard?

**Scenario** تست‌ها تنها اجرا می‌شن ولی در suite یا با تغییر ترتیب گاهی می‌شکنند.

خطر Fixture مشترک در تست چیست؟

> تغییر دادهٔ مشترک توسط یک تست انتظار تست بعد رو بدون وابستگی آشکار عوض می‌کنه.

**Follow-up questions** #1496 تفاوت beforeEach و beforeAll چیست؟ · #1497 چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

## 1496. Test isolation — beforeEach or beforeAll?

تفاوت beforeEach و beforeAll چیست؟

> با beforeEach برای هر تست وضعیت تازه می‌سازم. beforeAll رو برای راه‌اندازی پرهزینه‌ای مثل بالا آوردن دیتابیس تست به کار می‌برم، به شرطی که دادهٔ هر تست از بقیه جدا باشه.

**Follow-up questions** #1495 خطر Fixture مشترک در تست چیست؟ · #1497 چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

## 1497. Test isolation — Why randomize test order occasionally?

چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

> وابستگی ناخواسته به ترتیب و مقدار باقی‌مانده از تست دیگر رو نمایان می‌کنه.

**Follow-up questions** #1496 تفاوت beforeEach و beforeAll چیست؟ · #1498 چطور Environment Variableها را در تست ایزوله کنیم؟

## 1498. Test isolation — How do you isolate environment variables?

چطور Environment Variableها را در تست ایزوله کنیم؟

> مقدار اصلی رو ذخیره و بعد از تست حتی در مسیر خطا بازمی‌گردانم.

**Follow-up questions** #1497 چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟ · #1499 چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟

## 1499. Test isolation — Why avoid retry as the only fix?

چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟

> اجرای دوباره علت ناپایداری رو پنهان می‌کنه. نرخ و شرایط شکست رو ثبت و علت رو رفع می‌کنم.

**Follow-up questions** #1498 چطور Environment Variableها را در تست ایزوله کنیم؟ · #1497 چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

## 1500. Quality leadership — What is the first regression test?

**Scenario** یک خطای تولید از درخواست تکراری ایجاد شده است و تیم به برنامهٔ پیشگیری نیاز دارد.

بعد از یک باگ Production اولین Regression Test چه باشد؟

> کمترین سناریوی بازتولید رو در سطحی می‌نویسم که اثر اشتباه رو واقعاً نشان دهد.

**Follow-up questions** #1503 چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟ · #1504 در بازبینی کد Test به چه چیزهایی توجه کنیم؟

## 1501. Quality leadership — How do you validate the fix itself?

چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟

> همان تست باید روی نسخهٔ معیوب شکست و روی اصلاح موفق شود.

**Follow-up questions** #1500 بعد از یک باگ Production اولین Regression Test چه باشد؟ · #1502 چطور Suite کند تست را سریع‌تر کنیم؟

## 1502. Quality leadership — How do you reduce a slow suite?

چطور Suite کند تست را سریع‌تر کنیم؟

> زمان هر گروه رو اندازه می‌گیرم، setup اضافی رو کم و تست‌های مستقل رو موازی می‌کنم.

**Follow-up questions** #1501 چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟ · #1503 چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟

## 1503. Quality leadership — When should a flaky test be quarantined?

چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟

> موقت، با مالک و مهلت اصلاح و پوشش جایگزین برای رفتار حیاتی.

**Follow-up questions** #1504 در بازبینی کد Test به چه چیزهایی توجه کنیم؟ · #1500 بعد از یک باگ Production اولین Regression Test چه باشد؟

## 1504. Quality leadership — What should a test review look for?

در بازبینی کد Test به چه چیزهایی توجه کنیم؟

> رفتار روشن، شکست قابل تشخیص، استقلال، ورودی مرزی و ارتباط با خطر واقعی رو می‌سنجم.

**Follow-up questions** #1503 چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟ · #1500 بعد از یک باگ Production اولین Regression Test چه باشد؟

---

برای مطالعهٔ بیشتر · [Nest Testing](https://docs.nestjs.com/fundamentals/testing) · [Jest](https://jestjs.io/docs/mock-function-api)

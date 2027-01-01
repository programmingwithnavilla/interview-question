# Testing

## 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

> وقتی Test Strategy طراحی می‌کنم، اول مشخص می‌کنم هر نوع Test چه ریسکی رو باید پوشش بده. Unit Test روی یک Function یا Service و Business Rule اون با Dependencyهای کنترل‌شده تمرکز داره. Integration Test تعامل واقعی اجزا مثل DataSource، Transaction یا Message Broker رو بررسی می‌کنه. E2E Test از ورودی واقعی سیستم مثل HTTP Request تا نتیجه‌ای که Client می‌بینه ادامه پیدا می‌کنه. ترکیب این سه به من Feedback سریع برای تغییرات کوچک و اطمینان از رفتار واقعی سیستم می‌ده.

**Example** در Checkout ده‌ها حالت تخفیف رو Unit تست می‌کنم، رزرو موجودی همزمان و Rollback رو با PostgreSQL واقعی Integration می‌زنم و چند سناریوی اصلی مثل ثبت و پرداخت سفارش رو از HTTP تا وضعیت نهایی سفارش E2E بررسی می‌کنم.

**Follow-up** Test Pyramid، Testcontainers، Supertest، Mocking.

**کلیدواژه‌ها** تست واحد یکپارچه انتها به انتها jest supertest test pyramid

## 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

> در Message Consumer مهم‌ترین مسئله اینه که Redelivery یا Crash باعث دوباره انجام شدن Business Operation نشه. برای حالت عادی قرارداد پیام و نتیجه Transaction رو بررسی می‌کنم. بعد پیام تکراری، Failure قبل از Commit، Failure بعد از Commit و قبل از ACK، Timeout و Poison Message رو با Broker واقعی شبیه‌سازی می‌کنم. در تست Idempotency صرفاً تعداد ACKها رو نمی‌شمرم؛ State نهایی دیتابیس و Side Effectهای واقعی باید درست باشن.

**Example** برای Invoice Consumer یک eventId مشخص Publish می‌کنم. بعد از Commit و قبل از ACK، اتصال Worker رو قطع می‌کنم. پیام بعد از اتصال دوباره تحویل داده می‌شه ولی Unique Constraint یا Inbox اجازه نمی‌ده Invoice دوم ساخته بشه. پیام خراب هم طبق Retry Policy به DLQ می‌ره.

**Follow-up** At-least-once، Idempotency، DLQ، real broker.

**کلیدواژه‌ها** duplicate retry crash ack integration test idempotency

## 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

> Mock، Stub و Fake همه نوعی Test Double هستن و کاربردهای متفاوتی دارن. Stub پاسخ قابل پیش‌بینی تولید می‌کنه تا مسیر خاصی رو تست کنم. Mock اجازه می‌ده تعامل و انتظارم از Callها رو بررسی کنم. Fake یک Implementation ساده ولی دارای رفتار واقعی محدوده. در Jest یک jest.fn می‌تونه هم Stub باشه هم Mock، بسته به اینکه فقط پاسخ می‌ده یا روی فراخوانی‌هاش Assertion می‌ذارم.

**Example** برای Checkout، بانک Stub خطای InsufficientBalance می‌ده، Mock بررسی می‌کنه ShipmentGateway صدا زده نشده و Fake Repository سفارش‌ها رو در حافظه نگه می‌داره. رفتار Lock و Unique Constraint رو جدا با دیتابیس واقعی تست می‌کنم.

**Follow-up** Spy، Test Double، jest.fn، Integration Test.

**کلیدواژه‌ها** spy jest mock provider override بدل تست

## 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

> Flaky Test یعنی بدون تغییر منطقی در کد، یک بار Pass و یک بار Fail بشه. اول Failureهای CI، Seed، زمان اجرا و ترتیب تست‌ها رو نگه می‌دارم و تست رو هم مستقل و هم در Suite تکرار می‌کنم. معمولاً علت Race Condition، زمان واقعی، Shared State یا Dependency غیرقابل پیش‌بینیه. به جای زیاد کردن Sleep، منتظر شرط واقعی با Timeout مشخص می‌مونم و Fixture، Clock و منابع هر Test رو مستقل می‌کنم.

**Example** در تست Message Consumer به جای sleep ثابت یک ثانیه، تا Deadline مشخص بررسی می‌کنم Invoice با eventId همان تست ایجاد شده باشه. برای جلوگیری از تداخل Workerهای موازی، ID یکتا و منابع مجزا تعریف می‌کنم.

**Follow-up** Test isolation، fake timers، race condition، quarantine.

**کلیدواژه‌ها** flaky test ci race condition timer

## 1409. Test strategy — How do you prioritize tests by risk?

چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

> برای Risk-based Testing به احتمال وقوع باگ و اثر شکست اون روی کسب‌وکار نگاه می‌کنم. در یک سیستم پرداخت، Duplicate Charge یا تغییر غیرمجاز موجودی ریسک بیشتری از نام یک فیلد تزئینی داره. بنابراین قبل از رسیدن به درصد Coverage هدف، Invariantهای مالی، Authorization، Transaction و Contractهای پرترافیک رو شناسایی می‌کنم. موارد کم‌ریسک هم باید با هزینه متناسب پوشش داده بشن.

**Example** برای Checkout اول Duplicate Payment و Stock Invariant و بعد ظاهر جزئی Response رو پوشش می‌دم.

**Follow-up** Risk-based testing، coverage، critical journey.

## 1410. Test strategy — What belongs in a fast pull request suite?

چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟

> PR Pipeline باید در زمان قابل قبول به Developer Feedback قابل اعتماد بده. معمولاً Typecheck، Lint، Unit و Contract Testها رو روی هر PR اجرا می‌کنم و Integrationهای مرتبط با DB و Message Broker رو هم به عنوان Gate اضافه می‌کنم. تست‌های طولانی‌تر مثل Soak و Chaos برنامه اجرای جدا دارن. اگر یک E2E حیاتی برای انتشار لازمه، حذفش صرفاً به خاطر کندی تصمیم درستی نیست؛ محیط و Fixture اون رو بهینه می‌کنم.

**Example** هر PR در Payment قواعد حسابداری، Migration compatibility و API Contract رو Validate می‌کنه.

**Follow-up** CI gate، test parallelization، smoke vs full suite.

## 1411. Test strategy — Why avoid an E2E-only strategy?

چرا فقط به تست E2E متکی نباشیم؟

> E2E Test بخش زیادی از Wiring برنامه رو پوشش می‌ده ولی راه‌اندازی دیتابیس، سرویس‌های جانبی، داده و شبکه باعث افزایش زمان و پیچیدگی Failure می‌شه. برای پیدا کردن خطای یک Business Rule بهتره تست تا حد ممکن نزدیک اون Rule باشه. ترکیب Unit و Integration کمک می‌کنه Developer سریع‌تر علت باگ رو پیدا کنه و E2E رو برای رفتارهایی نگه داریم که از چند Boundary عبور می‌کنن.

**Example** به‌جای E2E برای ده‌ها حالت Discount، همه Ruleها Unit و فقط چند Journey سفارش E2E می‌شن.

**Follow-up** Test Pyramid، feedback loop، maintainability.

## 1412. Test strategy — When is integration more valuable than a unit test?

چه زمانی Integration Test از Unit Test مفیدتر است؟

> اگر هدف بررسی رفتار واقعی Infrastructure باشه، Integration Test ارزش بیشتری داره. با Mock می‌تونم مشخص کنم Repository چه پاسخی بده ولی نمی‌تونم صحت Unique Constraint، Isolation Level یا رفتار واقعی Query رو از اون نتیجه بگیرم. برای همین Application Logic رو با Unit Test و اثر Transaction و SQL رو با Database Engine واقعی آزمایش می‌کنم. همین قاعده برای RabbitMQ و Serialization پیام هم صدق می‌کنه.

**Example** برای Unique Constraint در ثبت Idempotency Key از PostgreSQL واقعی تحت Concurrency استفاده می‌کنم.

**Follow-up** Testcontainers، Transaction isolation، database constraint.

## 1413. Test strategy — How do you choose critical journeys?

چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟

> برای انتخاب Critical Journey ابتدا مسیرهای اصلی Product، Incidentهای قبلی و آسیب تجاری Failure رو بررسی می‌کنم. در هر Journey علاوه بر Happy Path، حالت‌هایی مثل خطای بانک، دسترسی نامعتبر و Retry رو در نظر می‌گیرم. هدف اینه که چند سناریوی E2E داشته باشیم که واقعاً نشان بدن فعالیت مهم کاربر انجام شده؛ هر ترکیب کوچک ورودی رو در لایه سریع‌تر تست می‌کنم.

**Example** در فروشگاه Login، رزرو موجودی، Payment و تأیید سفارش چهار مسیر حیاتی E2E هستن.

**Follow-up** User journey، risk، failure paths، acceptance criteria.

## 1414. Test strategy — What makes a test maintainable?

چه چیزی یک تست را قابل نگهداری می‌کند؟

> یک Test قابل نگه‌داری باید با دیدن نام و Assertionش مشخص کنه چه رفتاری رو تضمین می‌کنه. از Fixtureهای کوچک و معنادار استفاده می‌کنم و Test رو به جزئیات قابل تغییر Implementation وابسته نمی‌کنم. اگر Fixture تکراری شد از Test Data Builder کمک می‌گیرم، به شرط اینکه داده مهم برای فهم تست مخفی نشه. پیام Failure باید تفاوت خروجی واقعی و موردانتظار رو واضح کنه.

**Example** نام تست when payment declined order remains pending دقیق‌تر از test checkout general هست.

**Follow-up** AAA، assertions، test data builder، behavior testing.

## 1415. Test case design — What is boundary value analysis?

Boundary Value Analysis در تست چیست؟

> Boundary Value Analysis رو برای ورودی‌هایی به کار می‌برم که محدوده معتبر مشخص دارن. احتمال اشتباه‌های Off-by-one، شرط < و <= یا خطای Rounding در دو طرف مرز زیاده. مقدار دقیق مرز، یک واحد قبل و یک واحد بعد رو بر اساس نوع داده بررسی می‌کنم. علاوه بر خروجی معتبر، خطای کنترل‌شده و نداشتن Side Effect برای ورودی نامعتبر رو هم Assert می‌کنم.

**Example** برای محدودیت quantity بین ۱ و ۱۰۰، مقدارهای ۰،۱،۲،۹۹،۱۰۰ و ۱۰۱ رو تست می‌کنم.

**Follow-up** Equivalence partition، inclusive/exclusive bounds، validation.

## 1416. Test case design — How do equivalence classes reduce test count?

Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟

> Equivalence Partitioning یعنی ورودی‌ها رو بر اساس رفتار مورد انتظار به گروه‌هایی تقسیم کنم تا برای هر مقدار یک تست مجزا لازم نباشه. از هر گروه یک یا چند نماینده می‌گیرم و مرز Valid و Invalid رو جدا با Boundary Value Analysis بررسی می‌کنم. این تقسیم‌بندی باید از Business Rule بیاد؛ اگر دو کد تخفیف فعال رفتار متفاوتی دارن، در یک گروه قرارشون نمی‌دم.

**Example** برای Discount Code کلاس معتبر فعال، منقضی، ناشناخته و ورودی malformed دارم و از هرکدوم نمونه می‌زنم.

**Follow-up** Boundary value، partitioning، negative tests.

## 1417. Test case design — When is a decision table useful?

چه زمانی Decision Table برای تست مفید است؟

> Decision Table برای Policyهایی مفیده که چند شرط همزمان روی نتیجه تأثیر می‌ذارن. ستون‌ها رو از شرط و Action می‌سازم و هر ردیف معنادار رو به Test Case تبدیل می‌کنم. اول حالت‌های ناممکن و اولویت قوانین رو مشخص می‌کنم تا تست‌ها گمراه‌کننده نشن. این جدول در Review با Product خیلی کمک می‌کنه چون اختلاف برداشت از Requirement قبل از پیاده‌سازی مشخص می‌شه.

**Example** قانون Refund بر اساس status، زمان گذشته و نوع Payment جدول تصمیم داره؛ Test هر Row رو پوشش می‌ده.

**Follow-up** Rule precedence، condition/action، combinatorial testing.

## 1418. Test case design — How do you test rule precedence?

چطور اولویت اجرای چند قانون را تست کنیم؟

> وقتی چند Rule روی یک ورودی Match بشن، قبل از تست قرارداد اولویت رو مشخص می‌کنم. مثلاً تخفیف VIP و Campaign می‌تونن با هم جمع بشن، بزرگ‌ترینشون انتخاب بشه یا یکی دیگری رو Override کنه. برای هر Rule به تنهایی و حالت همزمان Test Case می‌ذارم و رفتار Default رو هم بررسی می‌کنم. اگر ترتیب اجرای Implementation مهم نیست، Assertion رو روی مبلغ نهایی قرار می‌دم.

**Example** اگر Code تخفیف با کمپین VIP هم‌زمان فعال باشه، تست می‌کنم طبق Policy فقط بزرگ‌ترین تخفیف اعمال بشه.

**Follow-up** Decision table، conflict resolution، business invariant.

## 1419. Test case design — What does a negative test prove?

تست منفی چه چیزی را ثابت می‌کند؟

> Negative Test یعنی ورودی یا درخواست نامعتبر رو عمداً وارد سیستم کنم تا مطمئن بشم به شکل کنترل‌شده Reject می‌شه. در Backend فقط Status Code اهمیت نداره؛ باید بررسی کنم عملیات حساس انجام نشده، داده تغییر نکرده و اطلاعات داخلی سیستم افشا نشده. این تست در Authorization، Validation، Duplicate Request و Failure مسیرهای مالی اهمیت زیادی داره.

**Example** کاربر Tenant دیگر DELETE سفارش می‌فرسته؛ 403/404 طبق قرارداد و باقی موندن Record رو Assert می‌کنم.

**Follow-up** Authorization، error contract، side effects.

## 1420. Unit tests — What is Arrange Act Assert?

Arrange Act Assert چیست؟

> Arrange / Act / Assert یک ساختار ساده برای خواناتر شدن Test هست. در Arrange داده‌ها، Dependencyها و وضعیت اولیه رو آماده می‌کنم. در Act یک رفتار اصلی رو اجرا می‌کنم و در Assert نتیجه قابل مشاهده و Side Effect مهم رو بررسی می‌کنم. این ساختار کمک می‌کنه Test چند هدف نامرتبط نداشته باشه و Developer با دیدن Failure سریع سناریو رو بفهمه.

**Example** Arrange: PaymentGateway mock reject. Act: checkout. Assert: وضعیت Order تغییر نکنه و Shipment صدا زده نشه.

**Follow-up** Given When Then، assertion scope، setup.

## 1421. Unit tests — Why inject a clock?

چرا زمان را به شکل Clock تزریق کنیم؟

> اگر Business Logic مستقیماً Date.now رو بخونه، نتیجه تست با گذر زمان عوض می‌شه و بررسی دقیق مرز Expiry دشواره. یک Clock کوچک تزریق می‌کنم تا در Production زمان واقعی و در Test زمان ثابت داشته باشم. برای تست Timer و Scheduling می‌شه از Fake Timer استفاده کرد، ولی برای Ruleهای Domain معمولاً Clock تزریقی Dependency شفاف‌تری داره.

**Example** ExpirationService از Clock.now() استفاده می‌کنه و Test زمان ثابت قبل/بعد exp رو می‌ده.

**Follow-up** Dependency Injection، fake clock، jest.setSystemTime.

## 1422. Unit tests — Should private methods be tested directly?

آیا متدهای Private را مستقیماً تست کنیم؟

> در بیشتر موارد رفتار Public API کلاس رو تست می‌کنم چون همون قرارداد مورد انتظار مصرف‌کننده‌ست. Private Method باید بتونه در Refactoring تغییر کنه بدون اینکه Test سالم بشکنه. اگر Method خصوصی منطق پیچیده و مسئولیت مستقلی داره، مثل PricingRule، استخراجش به یک Component با Contract مشخص رو بررسی می‌کنم تا تست مستقیم اون معنی‌دار باشه.

**Example** به‌جای فراخوانی private calculateTax، نتیجه Checkout مبلغ نهایی رو Assert می‌کنم.

**Follow-up** Encapsulation، public contract، refactoring.

## 1423. Unit tests — When is interaction verification useful?

چه زمانی بررسی فراخوانی وابستگی مفید است؟

> وقتی فراخوانی Dependency خودش بخشی از رفتار مورد انتظار باشه، Interaction Verification ارزش داره. مثلاً PaymentGateway نباید برای یک Idempotency Key دوبار Charge بشه. Jest Mock کمک می‌کنه آرگومان، تعداد Call یا عدم فراخوانی رو بررسی کنم. با این حال نتیجه نهایی Business Operation رو هم Assert می‌کنم؛ صرفاً یک Call Count نمی‌تونه موفقیت ثبت پرداخت در سیستم واقعی رو ثابت کنه.

**Example** در Duplicate Request می‌سنجم PaymentGateway.charge فقط یک بار صدا زده شده.

**Follow-up** Mock، spy، behavior vs implementation، idempotency.

## 1424. Unit tests — Why avoid exact assertions on incidental calls?

چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟

> اگر Test تعداد یا ترتیب فراخوانی تمام Methodهای داخلی رو Assert کنه، به Implementation فعلی گره می‌خوره. به محض اینکه Repository Callها رو Batch کنم یا Cache اضافه کنم، ممکنه تست‌ها Fail بشن در حالی که قرارداد و نتیجه تغییری نکرده. Assertion تعامل رو برای Side Effect مهم و محدودیتی که واقعاً در Requirement هست نگه می‌دارم؛ مثل حداکثر یک Charge.

**Example** اگر Service دو Repository Call رو به یک Query تبدیل کنه، Test باید نتیجه درست رو بسنجه نه تعداد Call داخلی.

**Follow-up** Behavior testing، brittle mocks، contract.

## 1425. Jest mocks — How do you model successive outcomes?

چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

> در Jest می‌تونم برای هر بار فراخوانی Mock یک نتیجه متفاوت تعیین کنم. برای Promiseها mockRejectedValueOnce و mockResolvedValueOnce به ترتیب Call مصرف می‌شن و برای رفتار سفارشی mockImplementationOnce دارم. اگر بعد از اون‌ها Mock دوباره صدا زده بشه، Default Implementation اجرا می‌شه. در تست Retry، تعداد Attempt، شرط توقف و تکرار نشدن Side Effect رو هم بررسی می‌کنم.

**Example** PaymentGateway ابتدا Timeout می‌ده و بار دوم Success؛ Retry Policy و تعداد Attempt رو Assert می‌کنم.

```js
const pay = jest.fn().mockRejectedValueOnce(new Error('timeout')).mockResolvedValueOnce('ok')
```

**Follow-up** jest.fn، mock results، retry test.

## 1426. Jest mocks — What does mockClear remove?

mockClear چه چیزی را پاک می‌کند؟

> mockClear فقط اطلاعات ثبت‌شده از فراخوانی Mock مثل calls، instances، contexts و results رو پاک می‌کنه. رفتار تعریف‌شده با mockImplementation یا mockReturnValue همچنان باقی می‌مونه. وقتی در چند Test یک Mock با رفتار یکسان دارم ولی می‌خوام Call Count هر Test از صفر شروع بشه، clearMocks یا mockClear گزینه مناسبیه. اگر رفتار Mock باید مستقل باشه، اون رو دوباره تعریف می‌کنم.

**Example** در beforeEach Call Count Mock Logger پاک می‌شه اما رفتار تعریف‌شده Service باقی می‌مونه.

**Follow-up** clearMocks، mockReset، mockRestore.

## 1427. Jest mocks — How does mockReset differ?

تفاوت mockReset و mockClear چیست؟

> mockReset علاوه بر پاک کردن تاریخچه Call، Implementation تعریف‌شده Mock رو هم Reset می‌کنه؛ بعد از اون Mock معمولاً undefined برمی‌گردونه تا رفتار تازه تعیین کنم. فرقش با mockClear اینه که clear فقط سابقه استفاده رو پاک می‌کنه. در beforeEach به نوع Reset دقت می‌کنم تا Defaultهای لازم Mock به‌طور ناخواسته حذف نشن.

**Example** اگر تست قبلی PaymentGateway رو Reject کرده، mockReset و Setup جدید جلوی انتقال Implementation ناخواسته رو می‌گیره.

**Follow-up** resetMocks، mockClear، mockRestore.

## 1428. Jest mocks — When is mockRestore appropriate?

چه زمانی mockRestore کاربرد دارد؟

> وقتی با jest.spyOn روی Method واقعی Spy ایجاد کردم و Implementation اون رو عوض کردم، mockRestore تاریخچه و رفتار Mock رو پاک می‌کنه و Method اصلی رو برمی‌گردونه. این موضوع برای جلوگیری از اثر یک Test روی Test بعدی مهمه. برای jest.fn مستقلی که خودم جایگزین کرده‌ام، بازگشت به Function اصلی نیازمند Restore کردن Reference توسط خودمه.

**Example** روی Date.now یا service.send موقتاً spy می‌ذارم و در afterEach mockRestore انجام می‌دم.

**Follow-up** restoreAllMocks، spyOn، property replacement.

## 1429. Jest mocks — Does spyOn call the original implementation?

آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟

> jest.spyOn به‌صورت پیش‌فرض فراخوانی Method اصلی رو ثبت می‌کنه و همون Implementation رو هم اجرا می‌کنه. اگر قرار باشه ارتباط خارجی برقرار نشه، با mockImplementation یا mockResolvedValue رفتار جایگزین تعریف می‌کنم. بعد از Test معمولاً mockRestore انجام می‌دم تا Mock روی بقیه Suite اثر نذاره.

**Example** در تست ارسال ایمیل، spyOn(mail,'send').mockResolvedValue(undefined) می‌ذارم تا ارسال واقعی انجام نشه.

**Follow-up** Mock implementation، call-through، restore.

## 1430. Async tests — Why await an async assertion?

چرا Assertion ناهم‌زمان را await کنیم؟

> Jest باید بدونه Test چه زمانی واقعاً تمام می‌شه. اگر Promise یا Assertion async رو Return یا await نکنم، Test ممکنه قبل از Resolve یا Reject شدن Pass گزارش بشه. بنابراین در Test async روی Promise و Assertionهای resolves/rejects از await استفاده می‌کنم. این اشتباه در تست Serviceهایی که خطای async می‌دن خیلی رایجه.

**Example** await expect(service.create(dto)).resolves.toMatchObject({status:'pending'}) اجرای واقعی Assertion رو تضمین می‌کنه.

**Follow-up** Async test، rejects/resolves، floating promise.

## 1431. Async tests — How do you test a rejected promise?

چطور Promise ردشده را در Jest تست کنیم؟

> برای تست Rejection یک Promise از await expect(operation()).rejects استفاده می‌کنم و پیام یا نوع Error مورد انتظار رو بررسی می‌کنم. اگر Promise اشتباهی Resolve بشه، همین Assertion Test رو Fail می‌کنه. در تست Failureهای Business، علاوه بر Error بررسی می‌کنم که وضعیت سفارش یا عملیات پرداخت ناخواسته تغییر نکرده باشه.

**Example** await expect(checkout(invalidOrder)).rejects.toThrow(InsufficientStockError) و State DB رو جدا بررسی می‌کنم.

```js
await expect(service.load('missing')).rejects.toThrow('not found')
```

**Follow-up** Error type، rejected promise، async assertion.

## 1432. Async tests — Why avoid mixing done and returned promises?

چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

> Jest برای پایان Test async می‌تونه از Promise برگشتی یا Callback به نام done استفاده کنه. وقتی هر دو روش رو همزمان به کار ببرم، زمان پایان مبهم می‌شه و Jest اون رو خطا گزارش می‌کنه. برای APIهای Promise-based از async/await استفاده می‌کنم و برای Callback قدیمی، done رو بعد از Assertion صدا می‌زنم و خطا رو به done تحویل می‌دم.

**Example** برای Callback قدیمی از done(error)، برای Nest Service async از await استفاده می‌کنم.

**Follow-up** Jest async test، timeout و unhandled rejection.

## 1433. Async tests — How do fake timers help?

Fake Timer چه کمکی به تست می‌کند؟

> Fake Timer به من اجازه می‌ده بدون منتظر موندن در زمان واقعی رفتار setTimeout، setInterval و زمان سیستم رو کنترل کنم. برای Retry با Backoff، Expiration و Debounce خیلی مفیده. باید دقت کنم که اگر Callback تایمر Promise بسازه، مراحل async اون هم اجرا بشه. پس در پایان Test از jest.useRealTimers استفاده می‌کنم تا زمان واقعی برای Suite بعدی برگرده.

**Example** jest.useFakeTimers و advanceTimersByTime برای Retry با Backoff، به‌جای sleep چند ثانیه‌ای.

**Follow-up** jest.setSystemTime، advanceTimersByTimeAsync، cleanup.

## 1434. Async tests — Why can pending promises remain after advancing timers?

چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟

> Timer Callback و Promise Continuation دو بخش متفاوت از زمان‌بندی JavaScript هستن. با جلو بردن Timer ممکنه setTimeout اجرا بشه ولی Promiseهایی که در Callback ایجاد شدن هنوز تکمیل نشده باشن. برای Fake Timerهای مدرن از advanceTimersByTimeAsync و await نتیجه Operation استفاده می‌کنم. Assertion رو وقتی انجام می‌دم که رفتار مورد آزمون واقعاً پایان یافته باشه.

**Example** Retry callback یک Promise ایجاد می‌کنه؛ await jest.advanceTimersByTimeAsync(delay) و بعد Assertion نتیجه می‌زنم.

**Follow-up** Microtasks، fake timers، pending promises.

## 1435. Nest testing module — What does compile do?

compile در TestingModule نست چه کاری انجام می‌دهد؟

> TestingModule در NestJS یک Container آزمایشی می‌سازه که Providerها رو بر اساس Token و Dependencyها Resolve می‌کنه. compile مرحله آماده‌سازی ماژول تست هست تا بتونم با module.get سرویس‌های Static Scope رو بگیرم یا Dependency رو قبلش Override کنم. برای تست HTTP بعد از compile یک NestApplication می‌سازم و init رو اجرا می‌کنم؛ این مرحله برای Wiring Routeها و Lifecycle کاربرد داره.

**Example** Test.createTestingModule با OrdersService و Mock Repository کامپایل می‌شه و get(OrdersService) Instance رو می‌ده.

**Follow-up** compile، module.get، module.resolve، overrideProvider.

## 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

> برای تست Checkout لازم نیست به بانک واقعی وصل بشم. با Test.createTestingModule ماژول سرویس رو می‌سازم و Injection Token درگاه پرداخت رو با overrideProvider و useValue به Test Double وصل می‌کنم. Override باید قبل از compile انجام بشه تا Container همون Instance آزمایشی رو تزریق کنه. بعد خروجی Checkout و تعامل مهم با Gateway رو Assert می‌کنم.

**Example** PAYMENT_GATEWAY را با jest.fn charge که Success/Failure کنترل‌شده می‌ده Override می‌کنم.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

**Follow-up** Custom provider، Injection Token، Mock factory.

## 1437. Nest testing module — How do you replace a TypeORM repository?

چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

> TypeORM Repository در NestJS با یک Injection Token ثبت می‌شه. در Unit Test از getRepositoryToken(Entity) استفاده می‌کنم تا همون Token رو به Fake یا Mock Repository وصل کنم. فقط رفتار Methodهای مورد استفاده مثل findOneBy و save رو کنترل می‌کنم. برای رفتار QueryBuilder، Transaction و Constraint، تست جدا با PostgreSQL واقعی می‌ذارم چون Repository Mock اون Semantics رو مدل نمی‌کنه.

**Example** در Unit OrdersService، getRepositoryToken(Order) با findOne و save mock ثبت می‌شه.

```ts
const repo = { findOne: jest.fn(), save: jest.fn() };
const module = await Test.createTestingModule({
  providers: [OrdersService, {
    provide: getRepositoryToken(Order), useValue: repo,
  }],
}).compile();
const service = module.get(OrdersService);
```

**Follow-up** TypeORM، Nest DI، Repository mock، Testcontainers.

## 1438. Nest testing module — When is module.resolve needed?

چه زمانی به module.resolve نیاز داریم؟

> module.get برای دسترسی به Providerهای Static مناسبه، اما Providerهای Request-scoped و Transient رو معمولاً با module.resolve می‌گیرم. resolve می‌تونه برای هر Context یک Dependency Subtree جدا بسازه. اگر لازم دارم چند Provider یک Request Scope مشترک داشته باشن، ContextId یکسان ایجاد و در صورت نیاز Request مربوط به اون رو ثبت می‌کنم. در نتیجه تست به رفتار واقعی Scope نزدیک‌تر می‌شه.

**Example** برای CurrentUserService با Scope.REQUEST Context تست تعریف می‌کنم و resolve می‌زنم.

**Follow-up** ContextIdFactory، Request Scope، Scope bubbling.

## 1439. Nest testing module — When can a test skip TestingModule?

چه زمانی تست Nest می‌تواند بدون TestingModule انجام شود؟

> اگر Service یک کلاس ساده با Dependencyهای مشخص در Constructor هست و من فقط Business Logic اون رو می‌سنجم، ساخت مستقیم با new و Mockهای کوچک معمولاً سریع‌تر و خواناتر از TestingModule هست. وقتی Provider Token، Scope، Dynamic Module یا Dependency Wiring اهمیت داره، از Container آزمایشی Nest استفاده می‌کنم. انتخاب رو بر مبنای Boundary مورد تست انجام می‌دم.

**Example** new CheckoutService(paymentStub, repositoryFake) بدون Bootstrap Nest برای تست Business Rule کافیه.

**Follow-up** DI، unit isolation، framework integration.

## 1440. Nest HTTP tests — How do you start a Nest test application?

چطور Nest Application را برای تست راه‌اندازی کنیم؟

> برای HTTP Test در NestJS ابتدا TestingModule رو Compile می‌کنم، بعد createNestApplication و app.init رو اجرا می‌کنم. تنظیمات مهم Production مثل ValidationPipe و Global Filter باید در تست هم برقرار باشن. Supertest روی HTTP Server برنامه Request می‌زنه و Status، Header و Body رو بررسی می‌کنه. پس از Suite هم app.close رو await می‌کنم تا منابع آزاد بشن.

**Example** با Supertest از app.getHttpServer برای درخواست POST /orders استفاده می‌کنم.

```ts
const mod = await Test.createTestingModule({ imports: [AppModule] }).compile()
const app = mod.createNestApplication()
configureApp(app)
await app.init()
// Run requests against app.getHttpServer()
await app.close()
```

**Follow-up** E2E setup، lifecycle، teardown.

## 1441. Nest HTTP tests — Why mirror global pipes from main?

چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟

> اگر Global ValidationPipe یا Filter فقط داخل main.ts تعریف شده باشه، ایجاد Test Application لزوماً اون تنظیمات رو اجرا نمی‌کنه. بهتره پیکربندی مشترک HTTP رو در یک Function قرار بدم و در Bootstrap و Test هر دو صدا بزنم. در غیر این صورت ممکنه DTO نامعتبر در Test پذیرفته بشه ولی Production اون رو Reject کنه و نتیجه تست نماینده رفتار واقعی نباشه.

**Example** ValidationPipe با whitelist و transform در Test App هم فعال می‌شه تا DTO invalid واقعاً Reject بشه.

**Follow-up** APP_PIPE، global filter، test parity.

## 1442. Nest HTTP tests — What does Supertest exercise?

Supertest چه لایه‌هایی را تست می‌کند؟

> Supertest اجازه می‌ده به HTTP Server برنامه درخواست واقعی بزنم و Routing، Middleware، Guard، Pipe، Controller و Serialization رو همراه هم بررسی کنم. میزان End-to-End بودن تست به Dependencyهایی بستگی داره که در برنامه واقعی یا Override شده‌اند. برای تست کامل مسیر سفارش باید Persistence و Authentication موردنیاز هم فعال باشن. در پایان Status و Body رو کنار State نهایی بررسی می‌کنم.

**Example** POST /orders با Payload نامعتبر باید 400 بده و Repository save فراخوانی نشه.

**Follow-up** HTTP integration، E2E، app.getHttpServer.

## 1443. Nest HTTP tests — When should you override a guard?

چه زمانی Guard را در تست Override کنیم؟

> Override کردن Guard زمانی مفیده که هدف Test بررسی منطق مستقل از Authentication باشه، مثلاً محاسبه قیمت برای کاربر مشخص. با Guard آزمایشی Context کنترل‌شده‌ای ایجاد می‌کنم تا تست به ساخت Token وابسته نباشه. برای Test امنیتی، Guard و Permission Policy واقعی باید فعال باشن و حالت نبود Token، Role نامعتبر و دسترسی به Resource متعلق به Tenant دیگر رو بررسی کنم.

**Example** در تست قیمت‌گذاری User Fake می‌دم، اما E2E Tenant Isolation از AuthGuard واقعی استفاده می‌کنه.

**Follow-up** overrideGuard، authorization test، security boundary.

## 1444. Nest HTTP tests — How do you prevent open handles?

چطور جلوی باقی‌ماندن Open Handleها در تست را بگیریم؟

> وقتی Jest بعد از تمام شدن Testها همچنان منتظر می‌مونه، معمولاً یک منبع فعال مثل HTTP Server، Connection Pool، Timer یا Broker Socket هنوز بازه. هر منبع رو در Teardown متناسب با Lifecycle مالک اون می‌بندم و Promise close رو await می‌کنم. از detectOpenHandles برای پیدا کردن علت کمک می‌گیرم. استفاده از forceExit ممکنه علامت مشکل رو پنهان کنه و Cleanup ناقص بمونه.

**Example** app.close، dataSource.destroy در صورت مالکیت اتصال و broker.close بعد Suite اجرا می‌شن.

**Follow-up** Jest detectOpenHandles، teardown، lifecycle hooks.

## 1445. Database integration — Why use the production database engine?

چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟

> Integration Test برای SQL باید رفتار Database واقعی پروژه رو بررسی کنه. PostgreSQL و SQLite در Typeها، Isolation، Lock، Constraint و Queryهای قابل پشتیبانی تفاوت دارن. اگر روی Production از SELECT FOR UPDATE، jsonb یا Unique Index خاص استفاده می‌کنم، تست روی PostgreSQL با Version نزدیک Production انجام می‌شه. برای Unit Test همچنان می‌تونم از Fake Repository سبک استفاده کنم.

**Example** SQLite Fake نمی‌تونه رفتار PostgreSQL SELECT FOR UPDATE یا Type jsonb رو ثابت کنه.

**Follow-up** Testcontainers، database compatibility، SQL semantics.

## 1446. Database integration — How do test containers help?

Testcontainers چه کمکی می‌کند؟

> Testcontainers در زمان Test یک Instance واقعی از Infrastructure مثل PostgreSQL یا RabbitMQ رو داخل Container راه‌اندازی می‌کنه. Migration واقعی و Connection برنامه رو روی همون Instance اجرا می‌کنم و پس از Suite اون رو Stop می‌کنم. این مدل وابستگی به یک دیتابیس مشترک Developerها رو کم می‌کنه و تست رفتار واقعی رو ممکن می‌کنه، به شرط اینکه محیط CI به Container Runtime دسترسی داشته باشه.

**Example** در beforeAll یک PostgreSQL Container راه می‌ندازم، Migration می‌زنم و پس از Suite Stop می‌کنم.

**Follow-up** Docker، ephemeral DB، readiness، CI.

## 1447. Database integration — How do you prepare the schema?

چطور Schema دیتابیس تست را آماده کنیم؟

> در تست‌های Integration Schema رو ترجیحاً با Migrationهای واقعی پروژه ایجاد می‌کنم تا اختلاف Schema تست و Production کمتر بشه. Data Fixture رو بعد از Migration وارد می‌کنم و برای هر Suite یا Worker یک فضای مستقل می‌سازم. اگر Migration از داده قدیمی به جدید داریم، باید یک Snapshot نماینده Version قبلی رو هم برای تست مسیر Upgrade آماده کنم.

**Example** برای Integration از DataSource.runMigrations روی DB خالی و تست جدا Upgrade از Schema قبلی استفاده می‌کنم.

**Follow-up** Migration history، seed fixtures، synchronize false.

## 1448. Database integration — When does rollback-based cleanup fail?

چه زمانی پاک‌سازی تست با Rollback کافی نیست؟

> Rollback بعد از هر Test فقط زمانی Cleanup کامل می‌ده که تغییرات مورد آزمون واقعاً در همان Transaction و Connection انجام شده باشن. APIیی که از Pool خودش Connection می‌گیره، Worker مستقل یا Side Effect بیرونی ممکنه خارج اون Transaction عمل کنه. برای چنین تستی از Schema یا Database مستقل، Truncate کنترل‌شده و Cleanup منبع خارجی استفاده می‌کنم.

**Example** تست End-to-end Order در Connection دیگری Commit می‌کنه؛ تراکنش Test قادر به Rollback اون نیست و DB/schema جدا لازم می‌شه.

**Follow-up** Transaction boundaries، truncation، test database.

## 1449. Database integration — How do parallel workers avoid collisions?

چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

> با اجرای تست‌ها به صورت Parallel، اگر همه Workerها از جدول، ID و Queue مشترک استفاده کنن، نتیجه Testها می‌تونه به ترتیب اجرا وابسته بشه. برای هر Worker Database یا Schema مستقل ایجاد می‌کنم و برای Event و Fixture شناسه یکتا می‌دم. ظرفیت دیتابیس تست رو هم در نظر می‌گیرم، چون افزایش Worker بدون محدودیت می‌تونه باعث Saturation و Flaky Test بشه.

**Example** برای هر Jest Worker از database suffix مبتنی بر JEST_WORKER_ID استفاده می‌کنم.

**Follow-up** Parallel tests، data isolation، testcontainers.

## 1450. Race condition tests — How do you force a reproducible race?

چطور یک Race Condition قابل بازتولید ایجاد کنیم؟

> برای تست Race Condition فقط دو بار فراخوانی Promise.all کافی نیست که مطمئن بشم هر دو عملیات به نقطه حساس رسیدن. یک Barrier یا Synchronization Point کنترل‌شده طراحی می‌کنم تا دو Transaction از Connectionهای جدا در زمان مورد نظر با هم رقابت کنن. بعد نتیجه هر دو و State نهایی Database رو بررسی می‌کنم، مثلاً موجودی منفی نباشه و فقط یک رزرو موفق وجود داشته باشه.

**Example** دو Transaction برای آخرین موجودی ابتدا Read می‌کنن و سپس تلاش Write همزمان انجام می‌دن.

**Follow-up** Race condition، barrier، locking، deterministic test.

## 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

> در تست فروش آخرین موجودی، باید Invariant دیتابیس رو ثابت کنم. دو Request همزمان برای یک کالای با stock=1 ارسال می‌کنم و مطابق قرارداد انتظار دارم یکی موفق و دیگری با Conflict یا خطای موجودی رد بشه. علاوه بر Response، از DB می‌خونم که stock صفر، تعداد رزرو معتبر یک و هیچ موجودی منفی وجود نداشته باشه. برای پوشش Race واقعی از Database Engine و Connectionهای مستقل استفاده می‌کنم.

**Example** با موجودی ۱ و ۱۰ Request concurrent فقط یک Reserve موفق، موجودی صفر و یک Order معتبر باید داشته باشیم.

```ts
const results = await Promise.allSettled(
  Array.from({ length: 10 }, () => service.reserve(productId, 1)),
);
expect(results.filter(r => r.status === 'fulfilled')).toHaveLength(1);
expect((await inventory.findOneByOrFail({ id: productId })).available).toBe(0);
expect(await reservations.countBy({ productId })).toBe(1);
```

**Follow-up** Atomic update، lock، transaction isolation.

## 1452. Race condition tests — Why inspect persisted state after a conflict?

چرا بعد از Conflict وضعیت ماندگار دیتابیس را هم بررسی کنیم؟

> Conflict Response به تنهایی کافی نیست چون ممکنه برنامه پس از تغییر بخشی از داده خطا برگردونه ولی Rollback درست انجام نشده باشه. بعد از Failure، وضعیت تمام موجودیت‌های درگیر رو مستقل از Cache یا Entity قبلی می‌خونم. در سناریوی پرداخت مثلاً Balance، Transaction و Order Status باید با هم سازگار بمونن. این Assertion به کشف Partial Commit کمک می‌کنه.

**Example** اگر Duplicate Payment با 409 رد شده، Assert می‌کنم فقط یک Debit و یک Event منطقی ایجاد شده.

**Follow-up** Persistent state، rollback، invariant.

## 1453. Race condition tests — How do you test idempotency under concurrency?

چطور Idempotency را تحت هم‌زمانی تست کنیم؟

> برای Idempotency تحت Concurrency، چند Request با Key و Payload یکسان رو همزمان می‌فرستم و بررسی می‌کنم فقط یک Business Effect ثبت شده باشه. پاسخ Requestهای دیگه باید طبق Contract مثل Replay نتیجه یا Conflict کنترل‌شده باشه. علاوه بر Rowهای DB، Side Effect بیرونی مثل Charge رو هم تحت Retry و Crash بررسی می‌کنم. همان Key با Payload متفاوت هم باید رفتار مشخص داشته باشه.

**Example** ۲۰ درخواست پرداخت همزمان با key=k1 می‌فرستم و تعداد Payment Record و Ledger Entry رو بررسی می‌کنم.

**Follow-up** Unique constraint، idempotency key scope، replay.

## 1454. Race condition tests — How do you test optimistic locking?

چطور Optimistic Locking را تست کنیم؟

> در Optimistic Locking فرض می‌کنم دو Caller یک Version از Entity رو خواندن. هر دو Update با شرط همان Version اجرا می‌کنن؛ یکی Version رو افزایش می‌ده و دیگری باید Conflict دریافت کنه. در تست با دو Connection یا دو داده خوانده‌شده مستقل این وضعیت رو ایجاد می‌کنم و بررسی می‌کنم تغییر دوم بدون اطلاع Caller تغییر اول رو Overwrite نکرده باشه.

**Example** Order با version=3 دو Update می‌گیره؛ اول Version 4 می‌شه و دومی Conflict یا Retry کنترل‌شده می‌گیره.

**Follow-up** Version column، compare-and-set، retry.

## 1455. Migration tests — Why test from a populated schema?

چرا Migration را روی Schema دارای داده تست کنیم؟

> Migration روی دیتابیس خالی فقط ساخت Schema از صفر رو بررسی می‌کنه. در Production داده موجود، Constraintهای قدیمی و Applicationهای نسخه قبلی داریم. برای همین از دیتابیس با Schema قبلی و Fixture شامل مقادیر مرزی، null و داده حجیم نماینده استفاده می‌کنم. بعد از Migration هم Schema و هم سازگاری داده و Queryهای اصلی رو Assert می‌کنم.

**Example** قبل Add Unique Constraint، DB قبلی با Emailهای Duplicate رو مهاجرت و رفتار اصلاح یا خطا رو Assert می‌کنم.

**Follow-up** Backfill، expand-contract، data compatibility.

## 1456. Migration tests — How do you verify a backfill?

چطور صحت Backfill را بررسی کنیم؟

> در تست Backfill باید علاوه بر تعداد Rowهای تغییرکرده، صحت Mapping قدیم به جدید و Invariant تجاری رو بررسی کنم. قبل و بعد از اجرا Count، مقدارهای null، نمونه رکورد و Aggregateهای مهم رو مقایسه می‌کنم. اگر Backfill مرحله‌ایه، اجرای مجدد هم باید رفتار مورد انتظار داشته باشه و داده قبلاً پردازش‌شده رو خراب نکنه.

**Example** اگر totalAmount جدید از itemها محاسبه می‌شه، برای Orderهای قدیم مقدار، null نبودن و جمع‌ها رو بررسی می‌کنم.

**Follow-up** Idempotent backfill، batch، checksum، migration.

## 1457. Migration tests — How do you simulate interrupted migration?

چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

> برای Migration یا Backfill طولانی، Failure وسط کار سناریوی واقعیه. در محیط تست اجرای Job رو بعد از چند Batch قطع می‌کنم و بعد با همان داده دوباره راه‌اندازیش می‌کنم. باید از Checkpoint معتبر یا عملیات Idempotent استفاده کنه و Duplicate یا Data Loss ایجاد نشه. در Migration Transactional هم بررسی می‌کنم Rollback موفقه و Schema در وضعیت سازگار باقی مونده.

**Example** Backfill چند Batch رو انجام و Process رو Stop می‌کنم؛ اجرای مجدد نباید دوباره اثر غیرصحیح ایجاد کنه.

**Follow-up** Checkpoint، transactions، resumable migration.

## 1458. Migration tests — How do you test backward compatibility?

چطور Backward Compatibility تغییر Schema را تست کنیم؟

> در Rolling Deployment ممکنه نسخه قدیمی و جدید برنامه همزمان با یک Schema کار کنن. برای تست Backward Compatibility اول Migration سازگار رو اجرا می‌کنم، سپس Read و Write نسخه قدیمی و جدید رو بررسی می‌کنم. حذف Column یا تغییر Contract رو بعد از اطمینان از خروج نسخه قدیمی انجام می‌دم. این الگوی Expand/Contract احتمال شکست Deploy و Rollback رو کمتر می‌کنه.

**Example** ابتدا Column جدید Nullable، سپس Dual Write، Backfill و در Release بعد Constraint/حذف Column قدیمی انجام می‌دم.

**Follow-up** Expand-contract، rolling deployment، rollback compatibility.

## 1459. Migration tests — How do you evaluate lock impact?

چطور تأثیر قفل DDL را بررسی کنیم؟

> Migration ممکنه از نظر داده درست باشه ولی به خاطر Lock طولانی باعث Timeout در Production بشه. روی Dataset نزدیک شرایط واقعی، همزمان Queryهای خواندن و نوشتن نماینده رو اجرا می‌کنم و Lock Wait، Duration و Error Rate رو اندازه می‌گیرم. برای تغییرات سنگین، Batch، Index قابل ساخت به روش مناسب Engine و زمان استقرار رو بر اساس اندازه‌گیری تعیین می‌کنم.

**Example** CREATE INDEX CONCURRENTLY را طبق محدودیت Transaction PostgreSQL و زیر Load تست می‌کنم.

**Follow-up** Lock timeout، DDL، migration window، statement timeout.

## 1460. API contract tests — What is a consumer-driven contract?

Consumer-Driven Contract Test چیست؟

> Consumer-driven Contract Testing یعنی تیم Consumer انتظار واقعی خودش از API یا Event Provider رو به شکل یک Contract قابل اجرا ثبت کنه. Provider در CI بررسی می‌کنه Implementation جدید هنوز اون انتظار رو برآورده می‌کنه. این روش برای تیم‌هایی که مستقل Deploy می‌کنن مفیده چون Breaking Change قبل از Release پیدا می‌شه. Health کل سیستم و رفتار واقعی Dependencyها همچنان با Integration و E2E سنجیده می‌شه.

**Example** Checkout انتظار transactionId و status از Payment API داره و Provider در CI Pact مربوطه رو اجرا می‌کنه.

**Follow-up** Pact، schema registry، provider verification.

## 1461. API contract tests — What does OpenAPI validation catch?

اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟

> OpenAPI Contract Validation ساختار Request و Response رو با Schema توافق‌شده مقایسه می‌کنه. Type فیلد، Required بودن، Enum، Format و ساختار Object می‌تونن بررسی بشن. اگر API ناگهان یک مبلغ Number رو به String تبدیل کنه، تست می‌تونه تغییر رو پیدا کنه. برای Ruleهای Business مثل صحیح بودن مبلغ مالیات باید Assertion رفتاری جدا داشته باشم.

**Example** اگر Response به‌جای amount:number رشته بده Contract Validation Fail می‌شه.

**Follow-up** Schema validation، contract test، semantic invariant.

## 1462. API contract tests — What can schema validation miss?

Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

> Schema Validation تضمین می‌کنه داده از نظر ساختار و Type قرارداد رو رعایت می‌کنه، ولی معنی رفتار رو به‌تنهایی نمی‌سنجه. ممکنه status یک String معتبر باشه اما پرداخت ردشده اشتباهاً paid برگرده. برای همین Contract Test رو با شرایط تجاری و Integration Test تکمیل می‌کنم و مقدارهای مرزی و Error Contract رو هم بررسی می‌کنم.

**Example** amount=1000 با Type number معتبره ولی اگر واحد از ریال به تومان عوض بشه رفتار پرداخت خراب می‌شه.

**Follow-up** Semantic compatibility، business rules، consumer contract.

## 1463. API contract tests — How do you test optional fields?

چطور فیلدهای Optional قرارداد API را تست کنیم؟

> در API Versioning معمولاً فیلد جدید Optional رو طوری اضافه می‌کنم که Client قدیمی همچنان کار کنه. در تست قرارداد حالت فیلد غایب، مقدار موجود و اگر Schema اجازه بده null رو از هم جدا می‌سنجم. Default Behavior باید مشخص باشه چون undefined و null ممکنه در Serialization و Business Logic معنی متفاوتی داشته باشن.

**Example** shippingAddress برای سفارش دیجیتال ارسال نمی‌شه و Client باید بدون Crash پاسخ رو پردازش کنه.

**Follow-up** JSON schema، nullable vs optional، backward compatibility.

## 1464. API contract tests — When should a provider change be blocked?

چه زمانی باید تغییر Provider در CI متوقف شود؟

> اگر Provider Change قراردادی رو که Consumer فعال بهش وابسته‌ست بشکنه، Pipeline باید Release اون رو متوقف کنه. وضعیت Contract باید همراه با Version و Consumerهای فعال مشخص باشه. برای تغییر ناسازگار می‌شه Version جدید، دوره Migration سازگار و هماهنگی خروج Clientهای قدیمی تعریف کرد. پس از تأیید Compatibility، Provider می‌تونه مستقل Deploy بشه.

**Example** حذف status از Payment Response تا وقتی Consumerها به نسخه جدید منتقل نشدن Block می‌شه.

**Follow-up** Contract gate، schema evolution، compatibility policy.

## 1465. Message tests — How do you test backward event compatibility?

چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟

> برای Event Evolution بررسی می‌کنم Consumer قدیمی با نسخه جدید پیام و Consumer جدید با Eventهای قبلی قابل پردازش در Broker یا Replay سازگار باشه. افزودن فیلد اختیاری معمولاً ساده‌تره، اما حذف یا تغییر معنی فیلد ممکنه Breaking Change باشه. Fixture چند Version، Schema Validation و پردازش واقعی Consumer رو در Suite می‌ذارم.

**Example** OrderCreated v1 بدون currency به مسیر Migration/Default معتبر می‌ره و v2 با currency پردازش می‌شه.

**Follow-up** Backward compatibility، schema version، upcasting.

## 1466. Message tests — How do you test message reordering?

چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

> در سیستم غیرهمزمان ممکنه به خاطر Retry، Partition یا Consumerهای موازی Eventها خارج از ترتیب مورد انتظار برسن. در تست پیام‌های یک Aggregate رو عمداً با ترتیب عوض‌شده و Duplicate Publish می‌کنم. بررسی می‌کنم Consumer بر اساس Version، Sequence یا Rule خودش وضعیت قدیمی رو روی وضعیت جدید اعمال نکنه و رفتار Event گمشده یا Gap مشخص باشه.

**Example** OrderPaid قبل OrderCreated می‌رسه؛ Consumer طبق قرارداد Deferred Processing یا State Version معتبر عمل می‌کنه.

**Follow-up** Ordering، partition key، deduplication، version.

## 1467. Message tests — What should a poison-message test check?

تست Poison Message چه چیزهایی را بررسی کند؟

> Poison Message پیامی هست که با تلاش‌های معمول قابل پردازش نیست؛ مثلاً Payload نامعتبر یا Version پشتیبانی‌نشده داره. در تست بررسی می‌کنم Consumer وارد Retry نامحدود نشه، پیام به DLQ یا مسیر Quarantine بره و اطلاعات لازم برای بررسی خطا ثبت بشه. اگر Failure دائمیه، نباید کل Queue یا Consumerهای سالم رو متوقف کنه.

**Example** Payload خراب OrderCreated باعث ثبت Error Reason و DLQ می‌شه و Consumer پیام بعدی سالم رو پردازش می‌کنه.

**Follow-up** DLQ، backoff، dead-lettering، poison message.

## 1468. Message tests — How do you test an outbox relay?

چطور Outbox Relay را تست کنیم؟

> در Transactional Outbox احتمال Crash بین Publish و علامت‌گذاری رکورد Outbox به‌عنوان sent وجود داره. در Test ثبت داده تجاری و Outbox رو در یک Transaction تأیید می‌کنم، بعد Broker Failure و Crash پیش از Mark Sent رو شبیه‌سازی می‌کنم. Relay باید دوباره تلاش کنه و Consumer Idempotent اثر تکراری ایجاد نکنه. این تست حداقل یک بار تحویل و بازیابی رو بررسی می‌کنه.

**Example** بعد Publish و قبل Mark sent Relay رو Stop می‌کنم؛ با Restart Event دوباره میاد ولی اثر تجاری یکیه.

**Follow-up** Transactional Outbox، polling، CDC، ACK.

## 1469. Message tests — Why test with an actual broker?

چرا با Broker واقعی تست بگیریم؟

> Mock Broker رفتار Publisher و Consumer Code رو قابل کنترل می‌کنه، اما Routing، ACK/NACK، Redelivery، Prefetch و DLQ واقعی به Broker وابسته‌ان. برای اثبات این ویژگی‌ها RabbitMQ یا Kafka واقعی را در Integration Test بالا می‌آرم. پیام رو Publish می‌کنم و با Timeout مشخص منتظر نتیجه می‌مونم؛ State نهایی و رفتار Failure مهم‌تر از صرفاً مشاهده Publish موفقه.

**Example** RabbitMQ Testcontainer با manual ACK می‌ذارم و قطع Consumer قبل ACK رو تست می‌کنم.

**Follow-up** Testcontainers، Kafka offsets، RabbitMQ DLX.

## 1470. Property-based testing — What is a property?

Property در Property-Based Testing چیست؟

> Property-based Testing به جای تعیین فقط چند ورودی ثابت، یک ویژگی عمومی از رفتار درست Function رو بیان می‌کنه و کتابخونه تعداد زیادی ورودی معتبر یا مرزی تولید می‌کنه. برای مثال مرتب‌سازی باید خروجی دارای ترتیب و همان Multiset ورودی داشته باشه. من Property رو از Invariant واقعی می‌گیرم تا ورودی‌های مختلف خطاهایی رو آشکار کنن که Example-based Test ممکنه جا بذاره.

**Example** برای Sort بررسی می‌کنم خروجی مرتب باشه و Multiset عناصر ورودی رو حفظ کنه.

**Follow-up** fast-check، arbitrary generator، shrinking.

## 1471. Property-based testing — Why test permutation preservation?

چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟

> در تست Sorting، صرفاً بررسی مرتب بودن خروجی کافی نیست؛ الگوریتمی که همیشه Array خالی برگردونه هم می‌تونه این شرط رو پاس کنه. باید طول و تعداد تکرار هر مقدار در خروجی با ورودی برابر باشه. به این خاصیت Permutation Preservation می‌گیم. با Property-based Testing هر دو Invariant رو روی Arrayهای تصادفی و دارای Duplicate تست می‌کنم.

**Example** برای [3,1,3] خروجی باید [1,3,3] باشه و هیچ عنصر حذف یا اضافه نشه.

**Follow-up** Multiset، sorting invariant، property-based tests.

## 1472. Property-based testing — What is shrinking?

Shrinking در Property-Based Testing چیست؟

> Shrinking در ابزار Property-based Testing به این معنیه که وقتی یک ورودی تصادفی Test رو Fail می‌کنه، ابزار تلاش می‌کنه نمونه کوچک‌تر و همچنان شکست‌خورده‌ای پیدا کنه. این کار پیدا کردن علت باگ رو راحت‌تر می‌کنه، مثلاً از یک Array صدعنصری به دو مقدار تکراری می‌رسیم. نمونه نهایی رو در صورت نیاز به Regression Test ثابت تبدیل می‌کنم.

**Example** Array تصادفی ۱۰۰تایی که Sort رو خراب کرده به [2,1] کوچک می‌شه و Off-by-one روشن‌تره.

**Follow-up** Counterexample، generator، fast-check.

## 1473. Property-based testing — Why keep the random seed?

چرا Random Seed تست را نگه داریم؟

> Property-based Test ورودی‌ها رو با Random Generator می‌سازه و Seed اجازه می‌ده همان توالی تولید دوباره اجرا بشه. وقتی CI Fail شد، Seed و مسیر Shrinking رو نگه می‌دارم تا باگ روی سیستم Developer قابل بازتولید باشه. Seed ثابت در همه اجراها می‌تونه تنوع رو کاهش بده، پس اجراهای متنوع همراه امکان Replay مفیدن.

**Example** fast-check Seed شکستخورده رو در CI Artifact نگه می‌دارم و با همون Seed دوباره اجرا می‌کنم.

**Follow-up** Reproducibility، shrinking، randomized testing.

## 1474. Property-based testing — What is a metamorphic test?

Metamorphic Test چیست؟

> Metamorphic Test وقتی مفیده که خروجی صحیح برای هر ورودی به سادگی قابل محاسبه نیست، اما رابطه بین دو اجرا رو می‌شناسیم. مثلاً اگر مقدارهای یک مجموعه رو با همون ضریب مثبت مقیاس بدیم، ترتیب نسبی باید ثابت بمونه. تست رابطه قابل پیش‌بینی بین خروجی‌ها رو بررسی می‌کنه و در کنار Exampleهای دارای نتیجه مشخص پوشش بیشتری می‌ده.

**Example** در Search، اضافه کردن فیلتر محدودکننده نباید تعداد Matchها رو بیشتر کنه.

**Follow-up** Property-based testing، oracle problem، invariants.

## 1475. Coverage — Line or branch coverage?

تفاوت Line Coverage و Branch Coverage چیست؟

> Line Coverage مشخص می‌کنه کدوم خط‌ها اجرا شدن، Branch Coverage بررسی می‌کنه مسیرهای تصمیم‌گیری مثل true و false یک if هم اجرا شدن یا نه. برای قوانین تجاری چندشاخه Branch Coverage معمولاً اطلاعات بیشتری می‌ده. اجرای همه Branchها همچنان تضمین نمی‌کنه مقادیر مرزی یا Assertion درست داریم؛ پوشش رو همراه کیفیت تست و Risk بررسی می‌کنم.

**Example** در شرط اعتبار Discount هر دو حالت expired و valid باید تست بشن، حتی اگر فقط یک خط باشن.

**Follow-up** Statement، function، branch، path coverage.

## 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

> Coverage درصد اجرای کده، نه درصد درست بودن رفتار. ممکنه Test تمام خط‌های یک Function رو اجرا کنه ولی حتی یک Assertion معنادار روی نتیجه نداشته باشه. برای Business Rule مهم، Boundary، خطا و اثر جانبی رو بررسی می‌کنم و کنار Coverage از Mutation Testing برای سنجش قدرت Assertion کمک می‌گیرم. افزایش عدد Coverage به تنهایی دلیل کافی برای Merge نیست.

**Example** تست Checkout تمام خط‌ها رو اجرا می‌کنه ولی مبلغ واقعی رو Assert نکرده. Mutation Testing این شکاف رو آشکار می‌کنه.

**Follow-up** Mutation score، assertion quality، risk.

## 1477. Coverage — What is mutation testing?

Mutation Testing چیست؟

> Mutation Testing به صورت کنترل‌شده تغییر کوچکی در کد ایجاد می‌کنه، مثلاً > رو به >= تبدیل می‌کنه، بعد Test Suite رو اجرا می‌کنه. اگر تست‌ها تغییر اشتباه رو پیدا کنن، Mutant کشته می‌شه. اگر همچنان Pass بشن، ممکنه Assertion یا Boundary Test ضعیف باشه. هزینه اجرا بالاتره، پس اول برای Domainهای حساس مثل Pricing و Authorization استفاده می‌کنم.

**Example** تغییر threshold تخفیف از >100 به >=100 باید با تست Boundary شکست بخوره.

**Follow-up** Stryker، killed/survived mutant، equivalent mutant.

## 1478. Coverage — What does a surviving mutant suggest?

باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

> Surviving Mutant یعنی تغییری که ابزار در کد ایجاد کرده باعث Fail شدن تست نشده. ابتدا بررسی می‌کنم آیا تغییر واقعاً رفتار قابل مشاهده متفاوتی داره؛ بعضی Mutantها معادل‌اند. اگر معادل نیست، Test مربوط به Rule یا Boundary گمشده رو اضافه می‌کنم. هدف بالاتر بردن کیفیت Assertion هست و صرفاً دنبال عدد Mutation Score نیستم.

**Example** اگر تغییر + به - در مبلغ Order از Test عبور کرد، Assertion محاسبه مبلغ و شرایط مرزی رو بررسی می‌کنم.

**Follow-up** Equivalent mutant، mutation score، test oracle.

## 1479. Coverage — Which coverage gate matters most?

کدام معیار Coverage اهمیت بیشتری دارد؟

> Coverage Gate باید بر اساس Risk و نوع Component تنظیم بشه. برای مثال Branchهای Authorization و Pricing حیاتی اهمیت بیشتری از Getter ساده دارن. می‌تونم Threshold کلی و Gate جدا برای فایل‌های حساس یا تغییرات جدید تعریف کنم. اگر پوشش بالا نتیجه تست‌های بی‌معنی بشه، هدف اصلی از بین می‌ره، پس در Review خروجی و Invariantهای Assertشده رو هم می‌بینم.

**Example** در Payment Domain پوشش Branch و Test Invariant سخت‌گیرانه‌تر و در Wiring trivial معیار متفاوت می‌ذارم.

**Follow-up** Coverage trend، changed lines، mutation testing.

## 1480. Load tests — What does a smoke load test validate?

Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟

> Smoke Load Test با بار کم و مدت کوتاه بررسی می‌کنه Script تست، Endpoint، Authentication و Metricها درست کار می‌کنن و یک Regression واضح وجود نداره. قبل از Stress یا Soak اجراش می‌کنم تا منابع رو برای تستی که از ابتدا تنظیمات اشتباه داره مصرف نکنم. Threshold ساده برای Error Rate و Latency تعریف می‌کنم.

**Example** ۱۰ Virtual User سفارش ثبت می‌کنن و Error Rate و Response correctness رو قبل Stress Test بررسی می‌کنم.

**Follow-up** k6، workload model، smoke test، baseline.

## 1481. Load tests — What does a stress test find?

Stress Test چه چیزی را مشخص می‌کند؟

> Stress Test بار رو مرحله‌به‌مرحله از ظرفیت معمول بالاتر می‌بره تا نقطه Saturation و رفتار سرویس بعد از اون مشخص بشه. همزمان Throughput، p95/p99، CPU، Connection Pool و Error Rate رو ثبت می‌کنم. بعد از کاهش بار بررسی می‌کنم سرویس Recovery داره و Queue یا Memory به وضعیت پایدار برمی‌گرده.

**Example** RPS Checkout رو تدریجی زیاد می‌کنم تا Pool DB یا CPU پر بشه و Load Shedding و Alert رو بررسی می‌کنم.

**Follow-up** Capacity، p95/p99، saturation، recovery.

## 1482. Load tests — Why run a spike test?

چرا Spike Test انجام دهیم؟

> Spike Test جهش ناگهانی بار و توان واکنش سیستم به اون رو شبیه‌سازی می‌کنه. مثلاً یک کمپین فروش می‌تونه در چند ثانیه ترافیک رو چند برابر کنه، قبل از اینکه HPA Podهای جدید رو Ready کنه. در تست زمان Scale-up، Queue Depth، Tail Latency و Load Shedding رو می‌سنجم و بررسی می‌کنم سرویس بعد از پایان Spike به وضعیت عادی برگرده.

**Example** فروش فلش از ۱۰۰ RPS به ۵۰۰۰ RPS می‌رسه؛ Error Rate و زمان بازگشت به ظرفیت سالم رو ثبت می‌کنم.

**Follow-up** HPA، burst traffic، Queue lag، backpressure.

## 1483. Load tests — What does a soak test reveal?

Soak Test چه مشکلاتی را آشکار می‌کند؟

> Soak Test بار نماینده رو برای مدت طولانی نگه می‌داره تا مشکل‌هایی که در چند دقیقه دیده نمی‌شن مشخص بشن. Memory Leak، Connection Leak، رشد Queue، چرخش Log و GC Pressure نمونه‌های رایجن. CPU، RSS، Heap پس از GC و Connection Count رو در طول زمان ثبت می‌کنم و دنبال روند غیرعادی می‌گردم.

**Example** API WebSocket رو چند ساعت با Connect/Disconnect تکراری اجرا می‌کنم و heapUsed و Listener count رو اندازه می‌گیرم.

**Follow-up** Endurance، resource leak، GC، steady state.

## 1484. Load tests — How do you define pass criteria?

چطور معیار قبولی Load Test را تعریف کنیم؟

> معیار موفقیت Load Test رو قبل از اجرا از SLO و نیاز تجاری تعیین می‌کنم. مثلاً ۵۰۰ Request در ثانیه با p95 زیر ۲۰۰ms، Error Rate کمتر از ۱٪ و منابع پایدار. برای Workload واقعی نسبت Read/Write، اندازه Payload و داده نماینده رو لحاظ می‌کنم. در گزارش هم Offered Load، Throughput واقعی و Failureها رو کنار هم قرار می‌دم تا نتیجه قابل مقایسه باشه.

**Example** در ۱۰۰۰ RPS انتظار p95 زیر Budget و خطای کنترل‌شده طبق SLO دارم و Pool DB Saturate نشه.

**Follow-up** Thresholds، SLO، load model، coordinated omission.

## 1485. Resilience tests — How do you validate timeout handling?

چطور مدیریت Timeout را تست کنیم؟

> برای تست Timeout یک Dependency کنترل‌شده ایجاد می‌کنم که دیرتر از Deadline جواب بده یا پاسخ نده. بررسی می‌کنم API در زمان مورد انتظار Error مناسب یا Fallback بده، Resourceهای معطل آزاد بشن و عملیات در صورت پشتیبانی Cancel بشه. برای Payment Timeout نتیجه نهایی رو هم بررسی می‌کنم چون ممکنه بانک عملیات رو انجام داده باشه ولی پاسخ به ما نرسیده باشه.

**Example** Payment Provider پاسخ نمی‌ده؛ Checkout باید در Budget مشخص با وضعیت قابل بازیابی خارج بشه و Connection آزاد بشه.

**Follow-up** AbortSignal، timeout budget، retry، resource cleanup.

## 1486. Resilience tests — How do you test a circuit breaker?

چطور Circuit Breaker را تست کنیم؟

> Circuit Breaker معمولاً بین حالت Closed، Open و Half-open تغییر می‌کنه. در Test ابتدا Failureهای کافی ایجاد می‌کنم تا Circuit باز بشه، بعد بررسی می‌کنم Call جدید به Dependency ارسال نشه و Error کنترل‌شده داده بشه. با Clock یا Fake Timer زمان Cooldown رو جلو می‌برم، Probe Half-open رو موفق یا ناموفق می‌کنم و State نهایی رو Assert می‌کنم.

**Example** ۵ خطای Provider باعث Open می‌شه؛ در بازه Open تماس شبکه جدید انجام نمی‌شه و Probe موفق Circuit رو می‌بنده.

**Follow-up** Closed/Open/Half-open، fake clock، failure threshold.

## 1487. Resilience tests — What does a retry budget test assert?

تست Retry Budget چه چیزی را بررسی کند؟

> Retry Budget مشخص می‌کنه تحت Failure حداکثر چه مقدار Retry مجاز داریم تا Retry Storm ایجاد نشه. در Test با Dependency کنترل‌شده Timeout و Transient Error تولید می‌کنم و تعداد Attempt، Backoff، Deadline و توقف پس از Budget رو می‌سنجم. برای عملیات مالی باید مطمئن بشم Retry با Idempotency Key مناسب انجام می‌شه.

**Example** Timeout شبکه دو بار Retry می‌شه ولی 400 Validation Error Retry نمی‌شه؛ کل زمان در Budget می‌مونه.

**Follow-up** Exponential backoff، jitter، retry storm، idempotency.

## 1488. Resilience tests — How do you verify graceful degradation?

چطور Graceful Degradation را بررسی کنیم؟

> Graceful Degradation یعنی وقتی یک Dependency غیرحیاتی در دسترس نیست، بخش اصلی سرویس تا حد قرارداد قابل استفاده بمونه. در Test مثلاً Recommendation Service رو خراب می‌کنم و بررسی می‌کنم Catalog هنوز Productهای معتبر برگردونه، وضعیت Fallback قابل مشاهده باشه و Deadline رعایت بشه. برای وابستگی حیاتی مثل تأیید پرداخت، Failure باید واضح و بدون اعلام موفقیت کاذب باشه.

**Example** اگر Recommendation Service Down باشه، خرید همچنان ممکنه و بخش پیشنهاد با Flag unavailable نمایش داده می‌شه.

**Follow-up** Fallback، optional dependency، partial response، SLO.

## 1489. Resilience tests — How do you limit experiment impact?

چطور تأثیر آزمایش خرابی را محدود کنیم؟

> در آزمایش Resilience، Failure رو با محدوده مشخص و کوچک ایجاد می‌کنم، مثلاً روی یک Instance در محیط نماینده. معیار توقف، وضعیت اولیه و مسیر Recovery رو قبل از اجرا تعیین می‌کنم. اگر Error Rate یا Queue Depth از Threshold عبور کرد، آزمایش متوقف می‌شه. هدف بررسی واقعی تحمل Failure و مشاهده اثر محدودش روی سرویسه.

**Example** در Staging فقط یک Worker رو قطع می‌کنم و Queue Lag و از دست نرفتن پیام رو می‌سنجم.

**Follow-up** Chaos engineering، blast radius، rollback، observability.

## 1490. Time and locale tests — Why fix the test timezone?

چرا Timezone تست را ثابت کنیم؟

> اگر Test به Timezone سیستم عامل وابسته باشه، تاریخ و Expiry ممکنه در CI و لپ‌تاپ Developer خروجی متفاوتی داشته باشن. برای سناریوهای عمومی زمان رو با UTC و Clock ثابت کنترل می‌کنم و رفتار Zone موردنیاز محصول رو جدا تست می‌کنم. در تست تاریخ محلی، تغییر ساعت تابستانی و روزهای مرزی هم باید پوشش داده بشن.

**Example** CI با TZ=UTC اجرا می‌شه و Billing Cutoff تهران با IANA Zone مشخص تست می‌شه.

**Follow-up** IANA time zones، UTC، DST، fake clock.

## 1491. Time and locale tests — Which date boundaries matter?

کدام مرزهای زمانی و تقویمی در تست مهم‌اند؟

> برای Date Logic، انتهای ماه، سال کبیسه، مرز نیمه شب و تغییر DST از حالت‌های مهم‌اند. اگر Business Rule بر اساس تاریخ محلیه، Zone رو صریح تعیین می‌کنم چون یک Day الزاماً همیشه ۲۴ ساعت محاسباتی در اون Zone نیست. از Clock کنترل‌شده و ورودی زمان مشخص استفاده می‌کنم تا Test قابل تکرار باشه.

**Example** Subscription ماهانه از ۳۱ ژانویه باید طبق قرارداد در فوریه Expire/renew بشه.

**Follow-up** Calendar arithmetic، timezone، leap year.

## 1492. Time and locale tests — How do you test exact expiration?

چطور لحظه دقیق Expiration را تست کنیم؟

> برای Expiry اول قرارداد رو دقیق می‌کنم که Resource در لحظه expiresAt معتبره یا منقضی. سپس با Clock Injectشده دقیقاً قبل، در لحظه و بعد از Expiry تست می‌زنم. Assertion روی وضعیت واقعی انجام می‌شه؛ مثلاً Refresh Token در مرز تعریف‌شده دیگه قابل مصرف نباشه، بدون اینکه Test منتظر زمان واقعی بمونه.

**Example** Token با exp=1000 در زمان 999 معتبر و در 1000 طبق Policy expired می‌شه.

**Follow-up** Fake Clock، clock skew، boundary values.

## 1493. Time and locale tests — Why test Unicode normalization?

چرا Unicode Normalization را تست کنیم؟

> دو رشته Unicode ممکنه از نظر ظاهر یکسان باشن ولی از Code Pointهای متفاوت ساخته شده باشن. اگر محصول نیاز به جست‌وجو یا یکتایی Normalized داره، قرارداد Normalization مثل NFC و قواعد زبان رو مشخص می‌کنم. ورودی ترکیبی، فاصله، اعداد و حروف عربی/فارسی رو در حالت نیاز تست می‌کنم و Storage و Search رو با همان قواعد مقایسه می‌کنم.

**Example** در نام کاربری، ی/ي و ک/ك را طبق Policy Normalize و Unique Constraint سازگار بررسی می‌کنم.

**Follow-up** NFC/NFKC، collation، canonicalization.

## 1494. Time and locale tests — How do you test currency rounding?

چطور گرد کردن مبلغ را تست کنیم؟

> در محاسبه مالی، Floating Point و Rounding می‌تونن اختلاف یک واحد کوچک ایجاد کنن. اول واحد پول و قانون Rounding تجاری رو مشخص می‌کنم و مبلغ رو با Integer Minor Unit یا Decimal مناسب مدل می‌کنم. در تست مقادیر نیمه، مالیات چند قلم، تخفیف و جمع نهایی رو می‌سنجم تا مجموع مبالغ ثبت‌شده با Ledger سازگار بمونه.

**Example** در تخفیف ۱۰ درصد روی چند مبلغ، Rounding per-line و per-invoice نتایج متفاوت می‌ده؛ Contract رو Assert می‌کنم.

**Follow-up** Rounding mode، decimal، financial invariants.

## 1495. Test isolation — What is a shared fixture hazard?

خطر Fixture مشترک در تست چیست؟

> Shared Fixture وقتی خطرناک می‌شه که چند Test روی همون Object، رکورد یا Config تغییر ایجاد کنن. در نتیجه ترتیب اجرا روی نتیجه اثر می‌ذاره و تست مستقل ممکنه Pass ولی در Suite Fail بشه. برای هر Test داده موردنیاز خودش رو ایجاد می‌کنم و اگر Fixture مشترک فقط Read-only هست، اجازه Mutation نمی‌دم.

**Example** هر Test Order ID جدا و Session تازه داره، پس حذف سفارش تست قبلی روی مورد بعد اثر نمی‌ذاره.

**Follow-up** Test isolation، beforeEach، data builder.

## 1496. Test isolation — beforeEach or beforeAll?

تفاوت beforeEach و beforeAll چیست؟

> beforeAll برای Resource نسبتاً سنگین مثل راه‌اندازی Database Testcontainer مناسبه، اما State متغیر تست‌ها رو در beforeEach Reset یا به صورت مستقل ایجاد می‌کنم. اگر هر تست از داده تمیز خودش استفاده کنه، بهتر می‌شه Parallel اجراش کرد. afterAll برای آزادسازی Resource مشترک و afterEach برای Cleanup حالت خاص Test کاربرد داره.

**Example** DB Container قبل Suite بالا میاد ولی Fixture سفارش پیش از هر Test از نو ساخته می‌شه.

**Follow-up** Teardown، fixture isolation، parallel workers.

## 1497. Test isolation — Why randomize test order occasionally?

چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

> اجرای Suite با ترتیب متفاوت کمک می‌کنه وابستگی ناخواسته به Test قبلی رو پیدا کنم. مثلاً Test B فقط وقتی بعد از Test A اجرا می‌شه Pass می‌کنه چون Record موردنیازش رو A ساخته. Randomization رو همراه Seed قابل Replay اجرا می‌کنم و به محض پیدا شدن وابستگی، Fixture و Cleanup رو مستقل می‌کنم.

**Example** اگر Test B فقط بعد A پاس می‌شه، ترتیب تصادفی مشکل Fixture یا Global State رو نشان می‌ده.

**Follow-up** Order dependence، seed، isolation.

## 1498. Test isolation — How do you isolate environment variables?

چطور Environment Variableها را در تست ایزوله کنیم؟

> تغییر process.env در یک Test می‌تونه روی Testهای بعدی و Moduleهایی که Config رو هنگام Import خونده‌اند اثر بذاره. قبل از Test مقدارهای موردنیاز رو کنترل می‌کنم و بعد از اون Config قبلی رو برمی‌گردونم. برای Serviceهای قابل تست، Config Dependency تزریقی یا Configuration Object مستقل معمولاً شفاف‌تر از تغییر Global State هست.

**Example** PAYMENT_MODE برای یک تست sandbox تنظیم و بعد از Test به مقدار قبلی یا حذف برمی‌گرده.

**Follow-up** process.env، ConfigService، module cache، cleanup.

## 1499. Test isolation — Why avoid retry as the only fix?

چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟

> Retry ممکنه Failure ناپایدار رو موقتاً کمتر نشون بده ولی علت اون رو حل نمی‌کنه. یک Test Flaky می‌تونه اعتماد تیم به CI رو کم کنه و باگ واقعی رو هم مخفی کنه. ابتدا Log، Seed، Timer و وضعیت Resourceها رو بررسی می‌کنم و Test رو قابل تکرار می‌کنم. Retry محدود در زمان تشخیص باید همراه گزارش Failure اولیه باشه.

**Example** به‌جای سه Retry برای تست Queue، Await شرط Persist و Fixture مستقل رو اصلاح می‌کنم.

**Follow-up** Flaky test، deterministic wait، quarantine.

## 1500. Quality leadership — What is the first regression test?

بعد از یک باگ Production اولین Regression Test چه باشد؟

> وقتی باگ واقعی گزارش می‌شه، اول مسیر بازتولید دقیقش رو پیدا می‌کنم و یک Test می‌نویسم که علت رو در مناسب‌ترین لایه نشان بده. قبل از Fix باید Fail بشه و بعد از اصلاح Pass بشه. اگر باگ ناشی از Race یا DB Constraint بود، Integration Test می‌نویسم تا صرفاً Mock کردن خروجی باعث پنهان شدنش نشه.

**Example** برای پرداخت دوباره بعد Timeout تست با دو Request همان Key می‌نویسم و فقط یک Debit رو Assert می‌کنم.

**Follow-up** Regression، failure reproduction، root cause.

## 1501. Quality leadership — How do you validate the fix itself?

چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟

> برای اینکه مطمئن بشم Regression Test واقعاً Fix رو بررسی می‌کنه، اون رو روی رفتار قبل از اصلاح اجرا می‌کنم و Failure مورد انتظار رو می‌بینم. سپس روی نسخه اصلاح‌شده Pass شدنش رو تأیید می‌کنم. حالت‌های مرزی و مسیر قبلاً سالم رو هم بررسی می‌کنم تا Fix باعث Regression تازه نشده باشه.

**Example** بعد رفع Overselling هم Concurrency موجودی صفر و هم فروش عادی با چند واحد رو تست می‌کنم.

**Follow-up** Red-green، regression test، boundary conditions.

## 1502. Quality leadership — How do you reduce a slow suite?

چطور Suite کند تست را سریع‌تر کنیم؟

> برای کم کردن زمان Suite ابتدا Time هر گروه تست و مصرف Resource رو اندازه می‌گیرم. راه‌اندازی مکرر Database، E2Eهای مشابه، Delayهای ثابت و Fixture سنگین معمولاً هزینه ایجاد می‌کنن. با حفظ استقلال داده، Resource سنگین رو در محدوده مناسب Reuse می‌کنم، تست‌های تکراری رو به لایه سریع‌تر منتقل می‌کنم و Parallelism رو بر اساس ظرفیت CI تنظیم می‌کنم.

**Example** به‌جای راه‌اندازی PostgreSQL برای هر Unit Test، Domain رو Unit و Integrationها رو با Container مشترک Isolated اجرا می‌کنم.

**Follow-up** Test profiling، sharding، caching، parallel execution.

## 1503. Quality leadership — When should a flaky test be quarantined?

چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟

> اگر Test Flaky Gate انتشار رو مرتب بی‌دلیل می‌شکنه، Quarantine موقت می‌تونه راهی برای ادامه کار تیم باشه. برای اون Issue، Owner، زمان بررسی و علت ثبت می‌کنم و Failureها همچنان قابل مشاهده می‌مونن. برای تست حیاتی Security یا Payment بدون پوشش جایگزین مناسب، حذف Gate می‌تونه ریسک زیادی ایجاد کنه و باید با رفع علت اولویت بالاتر بگیره.

**Example** تست خارجی ناپایدار رو موقتاً Gate نمی‌کنم ولی گزارش Run جدا و Contract Test پایدار رو حفظ می‌کنم.

**Follow-up** Flaky test policy، ownership، CI reporting.

## 1504. Quality leadership — What should a test review look for?

در بازبینی کد Test به چه چیزهایی توجه کنیم؟

> در Review یک Test بررسی می‌کنم آیا نام و داده‌ها سناریوی قابل فهمی دارن، Assertion واقعاً Contract یا Invariant مهم رو می‌سنجه و حالت‌های Failure و Boundary پوشش داده شدن. همچنین استقلال Test، مدیریت Resource و ارتباط Mock با رفتار واقعی رو نگاه می‌کنم. Test خوب تغییر سالم Implementation رو تحمل می‌کنه و باگ واقعی رو با پیام مشخص پیدا می‌کنه.

**Example** برای Test پرداخت فقط assert called کافی نیست؛ تعداد Debit، وضعیت Order و رفتار Duplicate رو بررسی می‌کنم.

**Follow-up** Test maintainability، negative case، assertions و coverage.

## 1818. How would you design a testing strategy for a large JavaScript backend?

برای پروژه بزرگ JavaScript و NestJS چه Testing Strategy طراحی می‌کنید؟

> برای پروژه بزرگ JavaScript و NestJS، اول Critical Journeyها و ریسک‌های معماری رو مشخص می‌کنم. Unit Test برای Business Rule و Domain Logic Feedback سریع می‌ده، Integration Test برای رفتار واقعی دیتابیس، Transaction و Broker لازمه، E2E مسیرهای حیاتی رو از HTTP تا نتیجه قابل مشاهده می‌سنجه و Contract Test جلوی Breaking Change بین تیم‌ها رو می‌گیره. در Mocking فقط Dependencyهای لازم رو کنترل می‌کنم. در CI/CD، Unit و Contract و Integrationهای حیاتی روی PR اجرا می‌شن؛ تست‌های سنگین‌تر مثل Load و Soak در Stage مناسب قبل انتشار یا دوره‌ای. Code Coverage رو برای کشف Gap و Branchهای حساس می‌بینم و کیفیت Assertion و زمان Feedback رو هم در تصمیم لحاظ می‌کنم.

**Example** در Checkout یک Unit Test برای DiscountPolicy و خطای مبلغ، Integration با PostgreSQL برای Stock و Rollback، RabbitMQ Test برای Redelivery و Idempotency، Contract Test برای Payment API و E2E کامل ثبت و پرداخت سفارش می‌نویسم. اگر Pipeline کند شد اول زمان و ارزش Failure هر Test رو اندازه می‌گیرم، نه اینکه همه تست‌های Integration رو حذف کنم.

**Follow-up** Test Pyramid، Testcontainers، Jest، Supertest، CI/CD، Coverage و Flaky Tests.

**کلیدواژه‌ها** testing strategy technical lead test pyramid unit integration e2e contract CI CD CI/CD test strategy contract coverage test pyramid jest supertest mocking risk based testing

## 1819. What is a Unit Test?

Unit Test چیست و در Backend چه چیزی را پوشش می‌دهد؟

> Unit Test رفتار یک واحد نرم‌افزار مثل Function، Class یا Service رو در شرایط قابل کنترل بررسی می‌کنه. برای مثال اگر CheckoutService به PaymentGateway وابسته باشه، اون Gateway رو با Mock یا Stub جایگزین می‌کنم تا بدون نیاز به بانک واقعی بتونم مسیرهای موفق و ناموفق رو تست کنم. Unit Test باید سریع، مستقل و قابل تکرار باشه. Assertion رو روی Business Rule و خروجی قابل مشاهده می‌ذارم تا Refactorهای داخلی بی‌دلیل Test رو خراب نکنن.

**Example** برای DiscountPolicy مبلغ ۱۰۰۰ با تخفیف ۱۰ درصد، مبلغ صفر و مبلغ نامعتبر رو تست می‌کنم. خود محاسبه به Database یا HTTP وابستگی نداره و هر Test چند میلی‌ثانیه طول می‌کشه.

```ts
describe('discount', () => {
  it('applies the eligible 10 percent discount', () => {
    expect(calculateTotal({ amount: 1000, eligible: true })).toBe(900);
  });
  it('rejects negative amounts', () => {
    expect(() => calculateTotal({ amount: -1, eligible: true })).toThrow();
  });
});
```

**Follow-up** Arrange Act Assert، Test Double، Pure Function، Boundary Value.

**کلیدواژه‌ها** unit test jest

## 1820. What is an Integration Test?

Integration Test چیست و چه زمانی ضروری است؟

> Integration Test بررسی می‌کنه چند Component و Dependency واقعی در کنار هم رفتار مورد انتظار رو دارن. ممکنه یک Repository به صورت Unit درست به نظر برسه ولی Query، Unique Constraint یا Transaction در PostgreSQL مشکل داشته باشه. به همین خاطر I/O مهم و Framework Wiring رو در این لایه با Engine واقعی، داده مشخص و Cleanup مستقل تست می‌کنم. این تست هزینه بیشتری داره ولی بخشی از ریسک معماری رو پوشش می‌ده که Unit Test نمی‌تونه.

**Example** در API رزرو موجودی PostgreSQL واقعی رو با Testcontainers اجرا می‌کنم و دو Transaction همزمان برای آخرین کالا می‌سازم. نتیجه باید یک رزرو موفق و موجودی صفر باشه و Update دوم از Invariant تخطی نکنه.

**Follow-up** Testcontainers، Transaction isolation، Fixtures و Cleanup.

**کلیدواژه‌ها** integration test database broker

## 1821. What is an End-to-End Test?

E2E Test چیست و چه محدودیت‌هایی دارد؟

> End-to-End Test مسیر کامل قابل مشاهده برای Client رو از Entry Point تا نتیجه نهایی سیستم بررسی می‌کنه. در یک NestJS Backend معمولاً Route، Guard، ValidationPipe، Service و Persistence واقعی درگیر هستن. این مدل تست اطمینان خوبی می‌ده، ولی به خاطر Startup و محیط وابسته کندتره و پیدا کردن علت Failure ممکنه سخت‌تر باشه. به همین دلیل E2E رو روی Journeyهای تجاری مهم نگه می‌دارم و Ruleهای جزئی رو در لایه‌های کوچک‌تر می‌سنجم.

**Example** با Supertest یک POST /orders با Token معتبر می‌زنم، سپس با GET وضعیت سفارش و ثبت شدنش رو بررسی می‌کنم. سناریوی Token نامعتبر و نبود موجودی رو جدا پوشش می‌دم.

```ts
const response = await request(app.getHttpServer())
  .post('/orders').set('Authorization', 'Bearer ' + token)
  .send({ productId: 10, quantity: 1 }).expect(201);
await request(app.getHttpServer())
  .get('/orders/' + response.body.id)
  .set('Authorization', 'Bearer ' + token)
  .expect(200).expect(res => expect(res.body.id).toBe(response.body.id));
```

**Follow-up** Test Pyramid، Test Environment، E2E vs Integration، Flaky Test.

**کلیدواژه‌ها** E2E end to end test supertest

## 1822. What is Contract Testing?

Contract Testing چیست و با Integration چه تفاوتی دارد؟

> Contract Testing برای بررسی توافق بین Consumer و Provider روی رفتار قابل مشاهده API یا Event هست. مثلاً تیم Checkout مشخص می‌کنه کدوم فیلدها و Statusهای Payment API برای پردازش سفارش ضروریه. با ابزاری مثل Pact، این انتظار ثبت و در CI سمت Provider Verify می‌شه تا قبل از Deploy تغییر ناسازگار رو پیدا کنیم. این روش ریسک توسعه مستقل تیم‌ها رو کمتر می‌کنه و با تست Integration واقعی تکمیل می‌شه.

**Example** Checkout انتظار داره پاسخ موفق Payment شامل transactionId و status باشه. اگر Provider نام transactionId رو تغییر بده یا نوع اون رو عوض کنه، قرارداد باید Fail بشه حتی اگر سرویس Payment در تست‌های داخلی خودش سالم باشه.

**Follow-up** Pact، OpenAPI، Schema evolution، Consumer-driven contract.

**کلیدواژه‌ها** contract testing consumer provider Pact

## 1823. What is Mocking and how does it differ from Stubbing?

Mocking چیست و با Stub یا Fake چه تفاوتی دارد؟

> Mocking یعنی Dependency مورد استفاده در Test رو با یک Test Double کنترل‌شده جایگزین کنم و در صورت نیاز تعامل با اون رو بررسی کنم. Stub مقدار یا Error از پیش تعیین‌شده می‌ده، Mock روی انتظار فراخوانی‌ها Assertion داره و Fake رفتار ساده‌ای شبیه Component واقعی ارائه می‌کنه. Jest با jest.fn و spyOn امکان این حالت‌ها رو می‌ده. برای انتخاب نوع Double اول مشخص می‌کنم هدف تست نتیجه Business Rule هست یا Side Effect مهم.

**Example** در Checkout، Stub بانک خطای رد پرداخت می‌ده تا مسیر Failure رو تست کنم. با Mock بررسی می‌کنم بعد از رد پرداخت Shipment صدا زده نشده و با Fake Repository وضعیت اولیه Order رو کنترل می‌کنم. Transaction واقعی رو در Integration جدا می‌سنجم.

**Follow-up** Spy، jest.fn، mockResolvedValue، Mock vs Integration.

**کلیدواژه‌ها** mock mocking stub fake spy Jest

## 1824. What does code coverage measure and what does it miss?

Code Coverage چیست و چرا درصد بالا کافی نیست؟

> Code Coverage به من نشون می‌ده چه Line، Statement، Function و Branchهایی هنگام اجرای Test لمس شدن. ممکنه Coverage صد درصد باشه ولی تست نتیجه اشتباه رو Assert نکرده باشه، پس این Metric رو برای پیدا کردن بخش‌های بدون تست استفاده می‌کنم. در مسیرهای مالی و امنیتی Branch Coverage، Boundary Test و Mutation Testing رو جدی‌تر می‌گیرم. Coverage Gate باید به کاهش Risk کمک کنه و با کیفیت Assertion بررسی بشه.

**Example** اگر تست تخفیف همه خط‌ها رو اجرا کنه ولی مبلغ نهایی رو بررسی نکنه، خطای ضرب در درصد همچنان ممکنه دیده نشه. مقدار دقیق مبلغ، حالت مرزی eligibility و خطای ورودی رو Assert می‌کنم.

**Follow-up** Line/Branch Coverage، Mutation Testing، Risk-based testing و CI.

**کلیدواژه‌ها** code coverage line branch mutation test

## 1825. What is a regression test and when do you add it?

Regression Test چیست و چه زمانی می‌نویسید؟

> Regression Test سناریوی باگی رو که قبلاً وجود داشته به یک Test قابل تکرار تبدیل می‌کنه تا در تغییرات بعدی دوباره برنگرده. اول باگ رو با داده و شرایط واقعی بازتولید می‌کنم و Test باید روی نسخه قبل از Fix شکست بخوره. بعد از اصلاح Pass می‌شه و حالت‌های اطراف سناریو رو هم بررسی می‌کنم. نزدیک‌ترین لایه‌ای رو انتخاب می‌کنم که علت واقعی باگ رو نشان بده.

**Example** برای باگ پرداخت تکراری بعد از Timeout، روی DB و Gateway آزمایشی دو درخواست با یک Key می‌فرستم و تعداد Transaction مالی موفق و وضعیت Order رو بررسی می‌کنم.

**Follow-up** Reproduction، Test isolation، Bug fix، Idempotency.

**کلیدواژه‌ها** regression test bug reproduction

## 1826. What is a test pyramid and how do you choose test levels?

Test Pyramid چیست و چطور تعداد انواع Test را تعیین می‌کنید؟

> Test Pyramid یک مدل برای تعادل بین سرعت Feedback و اطمینان از رفتار واقعی سیستمه. تعداد زیادی Unit Test سریع برای Ruleهای کوچک، Integration Test برای Boundaryهای مهم و E2E محدود برای Journeyهای حیاتی می‌ذارم. نسبت دقیق ثابت نیست؛ یک سرویس CRUD که بخش اصلی ریسکش SQL و Permission هست ممکنه Integration بیشتری از Domain Unit داشته باشه. معیار انتخاب هزینه نگه‌داری و Failure واقعی هر لایه‌ست.

**Example** در Banking API محاسبه کارمزد رو Unit تست می‌کنم، انتقال وجه و Transaction Rollback رو با دیتابیس واقعی Integration می‌زنم و ورود تا ثبت انتقال رو با چند E2E بررسی می‌کنم.

**Follow-up** Testing Trophy، Risk-based testing، Pipeline speed و Test maintainability.

**کلیدواژه‌ها** test pyramid testing strategy

## 1827. How do you test authentication and authorization in NestJS?

در NestJS چگونه Authentication و Authorization را تست می‌کنید؟

> برای Authentication ابتدا Guard و Token Validation رو در حالت معتبر، منقضی و نامعتبر بررسی می‌کنم. برای Authorization، Policy رو بر اساس هویت، Role، Tenant و Resource می‌سنجم. در HTTP Integration یا E2E از Guard واقعی استفاده می‌کنم تا Status مناسب مثل 401 و 403 یا 404 طبق سیاست مخفی‌سازی Resource و همچنین نداشتن Side Effect تأیید بشه. فقط Mock کردن Guard برای تست Security کافی نیست.

**Example** در سامانه مدیریت اسناد، کاربر Tenant A با Token معتبر تلاش می‌کنه سند Tenant B رو PATCH کنه. Response طبق سیاست دسترسی Reject می‌شه و بعد مستقیم از Repository بررسی می‌کنم title سند تغییری نکرده.

```ts
await request(app.getHttpServer())
  .patch('/documents/' + tenantBDocument.id)
  .set('Authorization', 'Bearer ' + tenantAToken)
  .send({ title: 'unauthorized change' })
  .expect(404); // resource-concealment policy
const after = await repository.findOneByOrFail({ id: tenantBDocument.id });
expect(after.title).toBe(tenantBDocument.title);
```

**Follow-up** JWT، RolesGuard، BOLA، Supertest، Global Guards.

**کلیدواژه‌ها** security testing auth guard authorization NestJS

## 1983. What is a Spy and how does it differ from a Stub and a Mock?

Spy در تست چیست و با Stub و Mock چه تفاوتی دارد؟

> Spy به من اجازه می‌ده تعامل با یک Function رو مشاهده کنم، مثلاً چند بار و با چه آرگومانی فراخوانی شده. در Jest، jest.spyOn به طور پیش‌فرض Implementation واقعی رو اجرا می‌کنه و می‌تونم رفتار اون رو هم Override کنم. Stub برای کنترل پاسخ و Mock برای تعریف و بررسی انتظار تعامل استفاده می‌شه. در عمل یک ابزار مثل jest.fn می‌تونه چند نقش داشته باشه، بنابراین هدف Test تعیین می‌کنه چه نوع Test Double نیاز دارم.

**Example** برای بررسی اینکه خطای اعتبارسنجی در سرویس سفارش ثبت شده، روی متد Logger Spy می‌ذارم. اگر خروجی واقعی Log مزاحم تست باشه، Implementationش رو Override می‌کنم و در finally رفتار اصلی رو برمی‌گردونم.

```js
const logger = { warn: message => console.warn(message) };
const spy = jest.spyOn(logger, 'warn').mockImplementation(() => {});
try {
  logger.warn('invalid order');
  expect(spy).toHaveBeenCalledWith('invalid order');
} finally {
  spy.mockRestore();
}
```

**Follow-up** Test Double، jest.spyOn، mockRestore، Interaction Verification و Mocking.

**کلیدواژه‌ها** spy test double jest spyOn stub mock استاب اسپای

## 1984. What is a test fixture and how should it be designed?

Test Fixture چیست و چطور داده‌های تست را مدیریت می‌کنیم؟

> Test Fixture وضعیت اولیه‌ایه که برای قابل تکرار شدن یک سناریو آماده می‌کنم، مثل رکوردهای دیتابیس، User، Token یا Fake Clock. Fixture باید به اندازه نیاز Test کوچک و قابل فهم باشه. اگر یک Dataset مشترک توسط چند Test تغییر کنه، احتمال Flaky Test و وابستگی به ترتیب اجرا بالا می‌ره. از Fixture Builder با Defaultهای واضح و Override داده مهم استفاده می‌کنم و Cleanup منابع رو بر اساس مالکیت هر Test انجام می‌دم.

**Example** برای تست دسترسی سند، یک Tenant و یک User متعلق به همون Tenant می‌سازم. تست دسترسی غیرمجاز Tenant دوم رو مستقل ایجاد می‌کنه. به کمک Builder فقط ویژگی‌هایی که روی سناریو اثر دارن رو مشخص می‌کنم و شناسه‌ها برای هر Test یکتا هستن.

**Follow-up** Test Data Builder، Test Isolation، beforeEach، Testcontainers و Teardown.

**کلیدواژه‌ها** test fixture setup teardown test data builder seed داده تست

## 2007. How do you fix a CI suite so slow that teams bypass tests?

مدت CI از ۵ به ۴۵ دقیقه رسیده و تیم‌ها به دور زدن تست‌ها روی آورده‌اند. چه تصمیمی می‌گیری؟

> زمان هر مرحله، صف، نرخ Flaky Test و میزان خطاهای فراریافته را اندازه می‌گیرم. تست‌های ضروری و سریع را در Merge Gate نگه می‌دارم، اجرای ایزوله را موازی و انتخاب تست را وابسته به تغییر می‌کنم. تست‌های گستردهٔ قبل از انتشار را حذف نمی‌کنم. با سنجهٔ زمان تحویل، پوشش ریسک و خطای واقعی اثربخشی سیاست را بررسی می‌کنم.

**Example** زمان PR را با Parallelism و تست هدفمند کم می‌کنم اما تست قرارداد و Gate ضروری برای مسیر پرداخت باقی می‌ماند.

**Follow-up** CI lead time، test gate، flaky tests، change impact، quality leadership.

**کلیدواژه‌ها** CI lead time، test gate، flaky tests، change impact، quality leadership

## 2008. How do you design a cross-team testing strategy for event-driven systems?

برای یک پلتفرم رویدادمحور چندتیمی چه راهبرد تست سرتاسری پیشنهاد می‌دهی؟

> تست واحد رفتار Handler، تست یکپارچگی DB/Broker و تست قرارداد Schema و معنا را پایه قرار می‌دهم. چند جریان بحرانی مانند سفارش تا پرداخت را سرتاسری بررسی می‌کنم. سناریوی پیام تکراری، تأخیر، ترتیب اشتباه و از کار افتادن مصرف‌کننده در نقاط حساس را آزمایش می‌کنم. مالکیت رخداد، هزینهٔ اجرا و خطاهای فراریافته معیار انتخاب تست هستند.

**Example** جریان OrderCreated تا PaymentConfirmed را با Broker و DB واقعی در محیط ایزوله تست می‌کنم و حالت Duplicate و Crash قبل ACK را هم اجرا می‌کنم.

**Follow-up** event driven testing، contract testing، broker، E2E، duplicate delivery.

**کلیدواژه‌ها** event driven testing، contract testing، broker، E2E، duplicate delivery

## 2009. How do you establish a responsible chaos engineering program?

چطور یک برنامهٔ Chaos Engineering مسئولانه راه‌اندازی می‌کنی؟

> برای هر آزمایش فرضیه، شاخص سلامت سیستم، دامنهٔ اثر، شرایط توقف و مسیر بازیابی را مشخص می‌کنم. از محیط ایزوله و خرابی‌های کنترل‌شده شروع می‌کنم و پس از شواهد کافی دامنه را گسترش می‌دهم. تجربهٔ کاربر و دادهٔ حساس در اولویت هستند و نتیجه باید به اقدام اصلاحی دارای مالک و مهلت منجر شود.

**Example** ابتدا قطع یک Replica در staging را آزمایش می‌کنم، سپس با SLO guardrail و توقف خودکار دامنه آزمایش Production را محدود می‌کنم.

**Follow-up** chaos engineering، blast radius، steady state، rollback، resilience.

**کلیدواژه‌ها** chaos engineering، blast radius، steady state، rollback، resilience

---
برای مطالعهٔ بیشتر · [Nest Testing](https://docs.nestjs.com/fundamentals/testing) · [Jest](https://jestjs.io/docs/mock-function-api)

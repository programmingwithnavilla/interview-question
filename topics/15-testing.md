# Testing

## 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

> Unit Test یک واحد منطق رو با Dependencyهای کنترل‌شده بررسی می‌کنه. Integration Test همکاری Componentها یا Infrastructure واقعی مثل DB و Broker رو می‌سنجه. E2E از Entry Point واقعی تا نتیجه قابل مشاهده پیش می‌ره. ترکیبشون بر اساس Risk و هزینه اجرای Test انتخاب می‌شه.

**Example** در Checkout، محاسبه Discount رو Unit، Rollback و Lock روی PostgreSQL رو Integration و ثبت سفارش از HTTP تا وضعیت نهایی رو E2E می‌زنم.

**Follow-up** Test Pyramid، Testcontainers، Supertest، Mocking.

**کلیدواژه‌ها** تست واحد یکپارچه انتها به انتها jest supertest test pyramid

## 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

> Consumer رو در حالت عادی، Duplicate Delivery، خرابی قبل/بعد Commit، Retry و Poison Message تست می‌کنم. مهم‌ترین Invariant اینه که هر Event منطقی فقط یک اثر تجاری ایجاد کنه، حتی اگر ACK از دست بره.

**Example** بعد از ثبت Invoice و قبل ACK، Worker رو در محیط تست Stop می‌کنم. با Redelivery باید فقط یک Invoice در DB وجود داشته باشه.

**Follow-up** At-least-once، Idempotency، DLQ، real broker.

**کلیدواژه‌ها** duplicate retry crash ack integration test idempotency

## 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

> Stub خروجی از پیش تعیین‌شده می‌ده، Mock برای بررسی Interaction/Expectation استفاده می‌شه و Fake یک Implementation ساده دارای رفتار واقعی محدوده. برای تست منطق Domain Test Double مناسب انتخاب می‌کنم و رفتار DB را با Fake استنتاج نمی‌کنم.

**Example** بانک Stub خطای رد پرداخت می‌ده و Mock بررسی می‌کنه Shipment فراخوانی نشده. Fake Repository حافظه برای Domain مناسب ولی تست Lock نیاز به DB واقعی داره.

**Follow-up** Spy، Test Double، jest.fn، Integration Test.

**کلیدواژه‌ها** spy jest mock provider override بدل تست

## 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

> برای Flaky Test اول الگوی Fail، Seed، زمان‌بندی، محیط و Shared State رو ثبت می‌کنم و تست رو تنها و همراه Suite و ترتیب متفاوت اجرا می‌کنم. Sleep ثابت رو با انتظار شرط واقعی و Deadline جایگزین، Clock و Fixture رو مستقل می‌کنم.

**Example** در Message Consumer به‌جای sleep(1000)، تا مدت محدود منتظر وجود سطر Invoice می‌مونم و برای هر Test eventId یکتا می‌سازم.

**Follow-up** Test isolation، fake timers، race condition، quarantine.

**کلیدواژه‌ها** flaky test ci race condition timer

## 1409. Test strategy — How do you prioritize tests by risk?

چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

> تست‌ها رو بر اساس احتمال شکست و Impact تجاری اولویت‌بندی می‌کنم. منطق مالی، امنیت، Transaction و Contract مسیرهای پرتکرار معمولاً Risk بالاتری دارن. سرعت Feedback و پوشش مسیرهای مرزی هم مهمه.

**Example** برای Checkout اول Duplicate Payment و Stock Invariant و بعد ظاهر جزئی Response رو پوشش می‌دم.

**Follow-up** Risk-based testing، coverage، critical journey.

## 1410. Test strategy — What belongs in a fast pull request suite?

چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟

> PR Suite باید سریع و قابل اتکا باشه و خطاهای پرهزینه رو زود پیدا کنه. Unit، Contract و چند Integration حیاتی به همراه Lint/Typecheck مناسبن. Load Testهای طولانی می‌تونن Stage جدا داشته باشن.

**Example** هر PR در Payment قواعد حسابداری، Migration compatibility و API Contract رو Validate می‌کنه.

**Follow-up** CI gate، test parallelization، smoke vs full suite.

## 1411. Test strategy — Why avoid an E2E-only strategy?

چرا فقط به تست E2E متکی نباشیم؟

> E2E-only هزینه محیط و زمان اجرا رو بالا می‌بره و علت شکست معمولاً دقیق مشخص نیست. ترکیب لایه‌ها کمک می‌کنه Domain Logic با Test سریع و Dependency واقعی در Integration پوشش داده بشه.

**Example** به‌جای E2E برای ده‌ها حالت Discount، همه Ruleها Unit و فقط چند Journey سفارش E2E می‌شن.

**Follow-up** Test Pyramid، feedback loop، maintainability.

## 1412. Test strategy — When is integration more valuable than a unit test?

چه زمانی Integration Test از Unit Test مفیدتر است؟

> Integration وقتی ارزش بیشتری داره که رفتار وابسته به Wiring یا Infrastructure واقعی باشه؛ مثل Transaction، Constraint، Serialization یا Query semantics. Mock چنین رفتارهایی رو دقیق ثابت نمی‌کنه.

**Example** برای Unique Constraint در ثبت Idempotency Key از PostgreSQL واقعی تحت Concurrency استفاده می‌کنم.

**Follow-up** Testcontainers، Transaction isolation، database constraint.

## 1413. Test strategy — How do you choose critical journeys?

چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟

> Critical Journey مسیرهایی هستن که شکستشون اثر مستقیم تجاری یا امنیتی داره. از Product Flow، داده استفاده و Incidentهای قبلی برای انتخاب اون‌ها کمک می‌گیرم.

**Example** در فروشگاه Login، رزرو موجودی، Payment و تأیید سفارش چهار مسیر حیاتی E2E هستن.

**Follow-up** User journey، risk، failure paths، acceptance criteria.

## 1414. Test strategy — What makes a test maintainable?

چه چیزی یک تست را قابل نگهداری می‌کند؟

> تست قابل نگه‌داری یک رفتار روشن و Fixture کوچک داره و روی نتیجه Observable تمرکز می‌کنه. به جزئیات داخلی شکننده وابسته نیست و Failure Message قابل فهمه.

**Example** نام تست when payment declined order remains pending دقیق‌تر از test checkout general هست.

**Follow-up** AAA، assertions، test data builder، behavior testing.

## 1415. Test case design — What is boundary value analysis?

Boundary Value Analysis در تست چیست؟

> Boundary Value Analysis ورودی نزدیک مرزهای معتبر و نامعتبر رو تست می‌کنه، چون Off-by-one و اشتباه مقایسه معمولاً اونجا رخ می‌دن.

**Example** برای محدودیت quantity بین ۱ و ۱۰۰، مقدارهای ۰،۱،۲،۹۹،۱۰۰ و ۱۰۱ رو تست می‌کنم.

**Follow-up** Equivalence partition، inclusive/exclusive bounds، validation.

## 1416. Test case design — How do equivalence classes reduce test count?

Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟

> Equivalence Class ورودی‌ها رو به گروه‌هایی تقسیم می‌کنه که انتظار رفتار یکسان دارن. از هر گروه نماینده می‌گیرم و مرزها رو جدا بررسی می‌کنم.

**Example** برای Discount Code کلاس معتبر فعال، منقضی، ناشناخته و ورودی malformed دارم و از هرکدوم نمونه می‌زنم.

**Follow-up** Boundary value، partitioning، negative tests.

## 1417. Test case design — When is a decision table useful?

چه زمانی Decision Table برای تست مفید است؟

> Decision Table برای Ruleهایی با ترکیب چند شرط و نتیجه متفاوت مناسبه. هر Row یک ترکیب معتبر و Action مورد انتظار داره و کمک می‌کنه حالت فراموش‌شده نداشته باشیم.

**Example** قانون Refund بر اساس status، زمان گذشته و نوع Payment جدول تصمیم داره؛ Test هر Row رو پوشش می‌ده.

**Follow-up** Rule precedence، condition/action، combinatorial testing.

## 1418. Test case design — How do you test rule precedence?

چطور اولویت اجرای چند قانون را تست کنیم؟

> وقتی چند Business Rule همزمان Match می‌شن، باید Priority و خروجی ترکیب مشخص باشه. Testها حالت تداخل Ruleها و رفتار Default رو بررسی می‌کنن.

**Example** اگر Code تخفیف با کمپین VIP هم‌زمان فعال باشه، تست می‌کنم طبق Policy فقط بزرگ‌ترین تخفیف اعمال بشه.

**Follow-up** Decision table، conflict resolution، business invariant.

## 1419. Test case design — What does a negative test prove?

تست منفی چه چیزی را ثابت می‌کند؟

> Negative Test بررسی می‌کنه ورودی یا وضعیت نامعتبر کنترل‌شده Reject بشه و Side Effect ناخواسته نداشته باشه. فقط Exception کافی نیست؛ State نهایی هم مهمه.

**Example** کاربر Tenant دیگر DELETE سفارش می‌فرسته؛ 403/404 طبق قرارداد و باقی موندن Record رو Assert می‌کنم.

**Follow-up** Authorization، error contract، side effects.

## 1420. Unit tests — What is Arrange Act Assert?

Arrange Act Assert چیست؟

> Arrange Act Assert ساختار Test رو به آماده‌سازی داده و Dependency، اجرای رفتار و بررسی خروجی تقسیم می‌کنه. باعث می‌شه هدف Test و علت Failure مشخص‌تر باشه.

**Example** Arrange: PaymentGateway mock reject. Act: checkout. Assert: وضعیت Order تغییر نکنه و Shipment صدا زده نشه.

**Follow-up** Given When Then، assertion scope، setup.

## 1421. Unit tests — Why inject a clock?

چرا زمان را به شکل Clock تزریق کنیم؟

> Clock Injectشده اجازه می‌ده منطق زمان بدون وابستگی به Date.now واقعی قابل کنترل باشه. Test می‌تونه مرز Expiry و Race زمان رو دقیق بازتولید کنه.

**Example** ExpirationService از Clock.now() استفاده می‌کنه و Test زمان ثابت قبل/بعد exp رو می‌ده.

**Follow-up** Dependency Injection، fake clock، jest.setSystemTime.

## 1422. Unit tests — Should private methods be tested directly?

آیا متدهای Private را مستقیماً تست کنیم؟

> Private Method جزئیات Implementation هست و تغییر Refactor نباید بی‌دلیل Testها رو بشکنه. رفتار Public Contract رو تست می‌کنم و اگر منطق Private مستقل پیچیده‌ست، استخراج Domain Component قابل تست رو بررسی می‌کنم.

**Example** به‌جای فراخوانی private calculateTax، نتیجه Checkout مبلغ نهایی رو Assert می‌کنم.

**Follow-up** Encapsulation، public contract، refactoring.

## 1423. Unit tests — When is interaction verification useful?

چه زمانی بررسی فراخوانی وابستگی مفید است؟

> Interaction Verification وقتی مناسبه که Call خودش بخشی از قرارداد اثر جانبی باشه، مثل برداشت پرداخت یک بار یا ارسال Event بعد موفقیت. تعداد یا ترتیب Callهای غیرضروری رو تثبیت نمی‌کنم.

**Example** در Duplicate Request می‌سنجم PaymentGateway.charge فقط یک بار صدا زده شده.

**Follow-up** Mock، spy، behavior vs implementation، idempotency.

## 1424. Unit tests — Why avoid exact assertions on incidental calls?

چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟

> Assert کردن Callهای داخلی که بخشی از Contract نیستن Test رو به پیاده‌سازی فعلی وابسته می‌کنه. Refactor سالم ممکنه Test رو Fail کنه با اینکه رفتار تغییر نکرده.

**Example** اگر Service دو Repository Call رو به یک Query تبدیل کنه، Test باید نتیجه درست رو بسنجه نه تعداد Call داخلی.

**Follow-up** Behavior testing، brittle mocks، contract.

## 1425. Jest mocks — How do you model successive outcomes?

چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

> در Jest با mockResolvedValueOnce/mockRejectedValueOnce یا mockImplementationOnce می‌تونم خروجی Callهای متوالی رو مشخص کنم و بعد Default Implementation داشته باشم.

**Example** PaymentGateway ابتدا Timeout می‌ده و بار دوم Success؛ Retry Policy و تعداد Attempt رو Assert می‌کنم.

```js
const pay = jest.fn().mockRejectedValueOnce(new Error('timeout')).mockResolvedValueOnce('ok')
```

**Follow-up** jest.fn، mock results، retry test.

## 1426. Jest mocks — What does mockClear remove?

mockClear چه چیزی را پاک می‌کند؟

> mockClear تاریخچه استفاده Mock مثل calls، instances، contexts و results رو پاک می‌کنه ولی Implementation فعلی رو حفظ می‌کنه.

**Example** در beforeEach Call Count Mock Logger پاک می‌شه اما رفتار تعریف‌شده Service باقی می‌مونه.

**Follow-up** clearMocks، mockReset، mockRestore.

## 1427. Jest mocks — How does mockReset differ?

تفاوت mockReset و mockClear چیست؟

> mockReset علاوه بر Call History، Implementation تنظیم‌شده Mock رو حذف و معمولاً Function خالی با خروجی undefined می‌ذاره. برای شروع Behavior کاملاً تازه کاربرد داره.

**Example** اگر تست قبلی PaymentGateway رو Reject کرده، mockReset و Setup جدید جلوی انتقال Implementation ناخواسته رو می‌گیره.

**Follow-up** resetMocks، mockClear، mockRestore.

## 1428. Jest mocks — When is mockRestore appropriate?

چه زمانی mockRestore کاربرد دارد؟

> mockRestore علاوه بر Reset، Implementation اصلی Mock ساخته‌شده با jest.spyOn رو برمی‌گردونه. برای jest.fn که دستی جایگزین شده باید Reference اصلی خودم Restore کنم.

**Example** روی Date.now یا service.send موقتاً spy می‌ذارم و در afterEach mockRestore انجام می‌دم.

**Follow-up** restoreAllMocks، spyOn، property replacement.

## 1429. Jest mocks — Does spyOn call the original implementation?

آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟

> jest.spyOn به‌طور پیش‌فرض متد اصلی رو فراخوانی می‌کنه و Call رو ثبت می‌کنه. اگر هدف جلوگیری از Side Effect باشه باید mockImplementation یا mockReturnValue مناسب تنظیم کنم.

**Example** در تست ارسال ایمیل، spyOn(mail,'send').mockResolvedValue(undefined) می‌ذارم تا ارسال واقعی انجام نشه.

**Follow-up** Mock implementation، call-through، restore.

## 1430. Async tests — Why await an async assertion?

چرا Assertion ناهم‌زمان را await کنیم؟

> Assertion Promise-based باید Await یا Return بشه تا Test Runner منتظر نتیجه بمونه. در غیر این صورت Test ممکنه قبل از Assertion Pass بشه یا Rejection بی‌مدیریت ایجاد کنه.

**Example** await expect(service.create(dto)).resolves.toMatchObject({status:'pending'}) اجرای واقعی Assertion رو تضمین می‌کنه.

**Follow-up** Async test، rejects/resolves، floating promise.

## 1431. Async tests — How do you test a rejected promise?

چطور Promise ردشده را در Jest تست کنیم؟

> برای تست Rejection در Jest از await expect(promise).rejects.toThrow(...) یا Assertion روی Error Contract استفاده می‌کنم. این الگو Fail می‌شه اگر Promise برخلاف انتظار Resolve بشه.

**Example** await expect(checkout(invalidOrder)).rejects.toThrow(InsufficientStockError) و State DB رو جدا بررسی می‌کنم.

```js
await expect(service.load('missing')).rejects.toThrow('not found')
```

**Follow-up** Error type، rejected promise، async assertion.

## 1432. Async tests — Why avoid mixing done and returned promises?

چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟

> Callback done و Promise Return دو قرارداد پایان Async Test هستن. مخلوط کردنشون باعث ابهام یا خطای Runner می‌شه. یکی رو متناسب با API انتخاب می‌کنم.

**Example** برای Callback قدیمی از done(error)، برای Nest Service async از await استفاده می‌کنم.

**Follow-up** Jest async test، timeout و unhandled rejection.

## 1433. Async tests — How do fake timers help?

Fake Timer چه کمکی به تست می‌کند؟

> Fake Timer اجازه می‌ده زمان منطقی Timerها بدون انتظار واقعی جلو بره و رفتار Timeout، Debounce یا Retry دقیق تست بشه. بعد Test باید real timers Restore بشن.

**Example** jest.useFakeTimers و advanceTimersByTime برای Retry با Backoff، به‌جای sleep چند ثانیه‌ای.

**Follow-up** jest.setSystemTime، advanceTimersByTimeAsync، cleanup.

## 1434. Async tests — Why can pending promises remain after advancing timers?

چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟

> Timer Queue و Promise Microtaskها رفتار جدا دارن. جلو بردن Timer synchronous ممکنه هنوز ادامه Promiseهای Async رو اجرا نکرده باشه. از API async مناسب Timer و await نتیجه استفاده می‌کنم.

**Example** Retry callback یک Promise ایجاد می‌کنه؛ await jest.advanceTimersByTimeAsync(delay) و بعد Assertion نتیجه می‌زنم.

**Follow-up** Microtasks، fake timers، pending promises.

## 1435. Nest testing module — What does compile do?

compile در TestingModule نست چه کاری انجام می‌دهد؟

> TestingModule.compile Dependency Graph Nest و Providerها رو Resolve و Module تست قابل استفاده می‌سازه. برای تست Wiring، DI و Override مناسب هست؛ برای تست Pure Function لازم نیست.

**Example** Test.createTestingModule با OrdersService و Mock Repository کامپایل می‌شه و get(OrdersService) Instance رو می‌ده.

**Follow-up** compile، module.get، module.resolve، overrideProvider.

## 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

> با overrideProvider(Token).useValue(mock) قبل از compile می‌تونم Provider واقعی رو با Test Double جایگزین کنم. Token باید همون Token واقعی DI باشه.

**Example** PAYMENT_GATEWAY را با jest.fn charge که Success/Failure کنترل‌شده می‌ده Override می‌کنم.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

**Follow-up** Custom provider، Injection Token، Mock factory.

## 1437. Nest testing module — How do you replace a TypeORM repository?

چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟

> برای Repository تزریق‌شده با @InjectRepository از Token تولیدشده با getRepositoryToken(Entity) و Mock مناسب استفاده می‌کنم. برای تست Query/Constraint از DB واقعی استفاده می‌کنم.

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

> module.get برای Provider static/Singleton مناسبه. برای Request-scoped یا Transient Provider از module.resolve با Context ID مناسب استفاده می‌کنیم تا Instance Scoped ساخته بشه.

**Example** برای CurrentUserService با Scope.REQUEST Context تست تعریف می‌کنم و resolve می‌زنم.

**Follow-up** ContextIdFactory، Request Scope، Scope bubbling.

## 1439. Nest testing module — When can a test skip TestingModule?

چه زمانی تست Nest می‌تواند بدون TestingModule انجام شود؟

> اگر Class رو با Constructor Dependencyهای ساده می‌تونم بسازم و هدف رفتار Domain هست، ساخت مستقیم Unit Test سریع‌تر و شفاف‌تره. TestingModule برای Wiring یا ویژگی Framework لازم می‌شه.

**Example** new CheckoutService(paymentStub, repositoryFake) بدون Bootstrap Nest برای تست Business Rule کافیه.

**Follow-up** DI، unit isolation، framework integration.

## 1440. Nest HTTP tests — How do you start a Nest test application?

چطور Nest Application را برای تست راه‌اندازی کنیم؟

> TestingModule رو Compile و createNestApplication می‌کنم، تنظیمات مشترک واقعی مثل Pipeها رو اعمال و app.init رو await می‌کنم. بعد از Test app.close انجام می‌دم.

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

> اگر Global Pipe یا Filter در main.ts تعریف شده باشه ولی Test App اون رو فعال نکنه، نتیجه Test با Production فرق می‌کنه. Bootstrap Config مشترک استخراج می‌کنم.

**Example** ValidationPipe با whitelist و transform در Test App هم فعال می‌شه تا DTO invalid واقعاً Reject بشه.

**Follow-up** APP_PIPE، global filter، test parity.

## 1442. Nest HTTP tests — What does Supertest exercise?

Supertest چه لایه‌هایی را تست می‌کند؟

> Supertest روی HTTP Server تست‌شده Request می‌فرسته و Routing، Middleware، Guard، Pipe، Controller و Serialization تنظیم‌شده رو پوشش می‌ده. Dependencyهای Overrideشده واقعی نیستن.

**Example** POST /orders با Payload نامعتبر باید 400 بده و Repository save فراخوانی نشه.

**Follow-up** HTTP integration، E2E، app.getHttpServer.

## 1443. Nest HTTP tests — When should you override a guard?

چه زمانی Guard را در تست Override کنیم؟

> Guard رو فقط وقتی Override می‌کنم که هدف تست Business Flow مستقل از Auth باشه و Context معتبر کنترل‌شده لازم دارم. برای تست Security Guard واقعی و Tokenهای مختلف باید فعال باشن.

**Example** در تست قیمت‌گذاری User Fake می‌دم، اما E2E Tenant Isolation از AuthGuard واقعی استفاده می‌کنه.

**Follow-up** overrideGuard، authorization test، security boundary.

## 1444. Nest HTTP tests — How do you prevent open handles?

چطور جلوی باقی‌ماندن Open Handleها در تست را بگیریم؟

> Open Handle معمولاً از Server، DB Connection، Timer، Socket یا Queue Worker باقی‌مونده میاد. در afterAll منابع ایجادشده رو await close/disconnect می‌کنم و علت رو با Diagnostics پیدا می‌کنم.

**Example** app.close، dataSource.destroy در صورت مالکیت اتصال و broker.close بعد Suite اجرا می‌شن.

**Follow-up** Jest detectOpenHandles، teardown، lifecycle hooks.

## 1445. Database integration — Why use the production database engine?

چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟

> رفتار DBها در Locking، Isolation، Type، Constraint و SQL فرق داره. برای Integration که به این ویژگی‌ها وابسته‌ست از همان Engine و Version نزدیک Production استفاده می‌کنم.

**Example** SQLite Fake نمی‌تونه رفتار PostgreSQL SELECT FOR UPDATE یا Type jsonb رو ثابت کنه.

**Follow-up** Testcontainers، database compatibility، SQL semantics.

## 1446. Database integration — How do test containers help?

Testcontainers چه کمکی می‌کند؟

> Testcontainers محیط وابستگی واقعی مثل PostgreSQL/Redis/Broker رو با Lifecycle تست راه‌اندازی می‌کنه. Isolation و تکرارپذیری بهتر می‌ده، به شرط مدیریت Image Version، Startup و Cleanup.

**Example** در beforeAll یک PostgreSQL Container راه می‌ندازم، Migration می‌زنم و پس از Suite Stop می‌کنم.

**Follow-up** Docker، ephemeral DB، readiness، CI.

## 1447. Database integration — How do you prepare the schema?

چطور Schema دیتابیس تست را آماده کنیم؟

> Schema تست باید از روش معتبر Release یعنی Migrationهای واقعی ساخته بشه تا ناسازگاری Schema پنهان نمونه. Fixtureها بعد از Migration وارد می‌شن.

**Example** برای Integration از DataSource.runMigrations روی DB خالی و تست جدا Upgrade از Schema قبلی استفاده می‌کنم.

**Follow-up** Migration history، seed fixtures، synchronize false.

## 1448. Database integration — When does rollback-based cleanup fail?

چه زمانی پاک‌سازی تست با Rollback کافی نیست؟

> Rollback-based Cleanup وقتی کافی نیست که کد تحت تست از Connection/Transaction جدا، Worker async یا Commit واقعی استفاده کنه. Cleanup باید همه اثرهای بیرون Transaction رو هم پوشش بده.

**Example** تست End-to-end Order در Connection دیگری Commit می‌کنه؛ تراکنش Test قادر به Rollback اون نیست و DB/schema جدا لازم می‌شه.

**Follow-up** Transaction boundaries، truncation، test database.

## 1449. Database integration — How do parallel workers avoid collisions?

چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

> Workerهای موازی نباید داده، Queue، Port یا Resource mutable مشترک با نام یکسان داشته باشن. Namespace یا DB/schema جدا و Fixture یکتا می‌ذارم.

**Example** برای هر Jest Worker از database suffix مبتنی بر JEST_WORKER_ID استفاده می‌کنم.

**Follow-up** Parallel tests، data isolation، testcontainers.

## 1450. Race condition tests — How do you force a reproducible race?

چطور یک Race Condition قابل بازتولید ایجاد کنیم؟

> برای Race قابل تکرار از Barrier یا Hook کنترل‌شده استفاده می‌کنم تا هر دو عملیات به نقطه حساس قبل Write برسن. سپس همزمان آزادشون می‌کنم و Invariant نهایی رو می‌سنجم.

**Example** دو Transaction برای آخرین موجودی ابتدا Read می‌کنن و سپس تلاش Write همزمان انجام می‌دن.

**Follow-up** Race condition، barrier، locking، deterministic test.

## 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

> تست فروش موجودی باید تعداد موفق‌ها، تعداد شکست کنترل‌شده و State نهایی رو بررسی کنه. موجودی نباید منفی و تعداد سفارش موفق نباید بیشتر از ظرفیت بشه.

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

> Response conflict نشون‌دهنده رفتار API هست ولی تضمین نمی‌کنه هیچ Side Effect قبلی باقی نمونده. بعد از شکست DB و Outbox و Ledger رو می‌سنجم.

**Example** اگر Duplicate Payment با 409 رد شده، Assert می‌کنم فقط یک Debit و یک Event منطقی ایجاد شده.

**Follow-up** Persistent state، rollback، invariant.

## 1453. Race condition tests — How do you test idempotency under concurrency?

چطور Idempotency را تحت هم‌زمانی تست کنیم؟

> برای Idempotency concurrency چند Request با همان Key و Payload رو همزمان می‌فرستم. نتیجه‌ها باید طبق قرارداد یک Operation منطقی رو نمایش بدن و اثر DB یا Provider یک بار باشه.

**Example** ۲۰ درخواست پرداخت همزمان با key=k1 می‌فرستم و تعداد Payment Record و Ledger Entry رو بررسی می‌کنم.

**Follow-up** Unique constraint، idempotency key scope، replay.

## 1454. Race condition tests — How do you test optimistic locking?

چطور Optimistic Locking را تست کنیم؟

> Optimistic Lock با Version یا شرط تغییر داده Conflict رو تشخیص می‌ده. Test دو خواندن Version یکسان و دو Update وابسته رو ایجاد می‌کنه و انتظار داره فقط یک تغییر موفق بشه.

**Example** Order با version=3 دو Update می‌گیره؛ اول Version 4 می‌شه و دومی Conflict یا Retry کنترل‌شده می‌گیره.

**Follow-up** Version column، compare-and-set، retry.

## 1455. Migration tests — Why test from a populated schema?

چرا Migration را روی Schema دارای داده تست کنیم؟

> Migration روی Schema خالی ممکنه سالم باشه ولی داده قدیمی، Nullها، Duplicateها یا Lock حجم بالا باعث Failure بشن. تست Upgrade از نسخه واقعی قبلی و Fixture نماینده ضروریه.

**Example** قبل Add Unique Constraint، DB قبلی با Emailهای Duplicate رو مهاجرت و رفتار اصلاح یا خطا رو Assert می‌کنم.

**Follow-up** Backfill، expand-contract، data compatibility.

## 1456. Migration tests — How do you verify a backfill?

چطور صحت Backfill را بررسی کنیم؟

> Backfill رو با بررسی تعداد Record، مقدارهای تبدیل‌شده و Invariantها و امکان Resume تست می‌کنم. فقط موفق بودن SQL کافی نیست.

**Example** اگر totalAmount جدید از itemها محاسبه می‌شه، برای Orderهای قدیم مقدار، null نبودن و جمع‌ها رو بررسی می‌کنم.

**Follow-up** Idempotent backfill، batch، checksum، migration.

## 1457. Migration tests — How do you simulate interrupted migration?

چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟

> Migration طولانی ممکنه وسط مسیر قطع بشه. تست باید Failure در مرحله مشخص، State نیمه‌کاره و اجرای Resume/Retry طبق طراحی رو بررسی کنه.

**Example** Backfill چند Batch رو انجام و Process رو Stop می‌کنم؛ اجرای مجدد نباید دوباره اثر غیرصحیح ایجاد کنه.

**Follow-up** Checkpoint، transactions، resumable migration.

## 1458. Migration tests — How do you test backward compatibility?

چطور Backward Compatibility تغییر Schema را تست کنیم؟

> برای Zero-downtime Migration نسخه قدیم و جدید Application باید در دوره انتقال با Schema سازگار کار کنن. Contract Test هر دو Version روی Schema میانی اجرا می‌کنم.

**Example** ابتدا Column جدید Nullable، سپس Dual Write، Backfill و در Release بعد Constraint/حذف Column قدیمی انجام می‌دم.

**Follow-up** Expand-contract، rolling deployment، rollback compatibility.

## 1459. Migration tests — How do you evaluate lock impact?

چطور تأثیر قفل DDL را بررسی کنیم؟

> تأثیر Lock Migration رو با حجم داده نزدیک Production، Queryهای concurrent و Monitor Lock/Latency اندازه می‌گیرم. نوع DDL و Transaction behavior مهمه.

**Example** CREATE INDEX CONCURRENTLY را طبق محدودیت Transaction PostgreSQL و زیر Load تست می‌کنم.

**Follow-up** Lock timeout، DDL، migration window، statement timeout.

## 1460. API contract tests — What is a consumer-driven contract?

Consumer-Driven Contract Test چیست؟

> Consumer-driven Contract انتظار واقعی Consumer از API/Event رو به صورت تست ذخیره می‌کنه. Provider این Contractها رو Verify می‌کنه تا تغییر ناسازگار قبل Release مشخص بشه.

**Example** Checkout انتظار transactionId و status از Payment API داره و Provider در CI Pact مربوطه رو اجرا می‌کنه.

**Follow-up** Pact، schema registry، provider verification.

## 1461. API contract tests — What does OpenAPI validation catch?

اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟

> OpenAPI Validation Method، Path، Status، Header و Shape/Type Request یا Response را با Contract مقایسه می‌کنه. این بررسی Drift ساختاری رو پیدا می‌کنه اما همه معنای تجاری رو نمی‌سنجه.

**Example** اگر Response به‌جای amount:number رشته بده Contract Validation Fail می‌شه.

**Follow-up** Schema validation، contract test، semantic invariant.

## 1462. API contract tests — What can schema validation miss?

Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

> Schema ممکنه Type و Fieldها رو درست بدونه ولی Semantics غلط باشه؛ مثلاً مبلغ عددی اما واحد اشتباه. تست Domain و Consumer Expectation برای این موارد لازمه.

**Example** amount=1000 با Type number معتبره ولی اگر واحد از ریال به تومان عوض بشه رفتار پرداخت خراب می‌شه.

**Follow-up** Semantic compatibility، business rules، consumer contract.

## 1463. API contract tests — How do you test optional fields?

چطور فیلدهای Optional قرارداد API را تست کنیم؟

> Optional Field باید در حالت absent، null در صورت مجاز، و مقدار معتبر تست بشه. Consumer نباید به حضور Field optional فرض اضافه داشته باشه.

**Example** shippingAddress برای سفارش دیجیتال ارسال نمی‌شه و Client باید بدون Crash پاسخ رو پردازش کنه.

**Follow-up** JSON schema، nullable vs optional، backward compatibility.

## 1464. API contract tests — When should a provider change be blocked?

چه زمانی باید تغییر Provider در CI متوقف شود؟

> اگر تغییر Provider Contract منتشرشده یا انتظار Consumer رو می‌شکنه باید CI Release رو متوقف کنه. تغییر Breaking نیاز به Versioning، Coordination یا دوره Migration داره.

**Example** حذف status از Payment Response تا وقتی Consumerها به نسخه جدید منتقل نشدن Block می‌شه.

**Follow-up** Contract gate، schema evolution، compatibility policy.

## 1465. Message tests — How do you test backward event compatibility?

چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟

> Consumer جدید رو با نمونه Event نسخه‌های قدیمی و Fieldهای جدید Optional اجرا می‌کنم. Compatibility باید بر اساس Contract و Schema Registry Policy مشخص باشه.

**Example** OrderCreated v1 بدون currency به مسیر Migration/Default معتبر می‌ره و v2 با currency پردازش می‌شه.

**Follow-up** Backward compatibility، schema version، upcasting.

## 1466. Message tests — How do you test message reordering?

چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

> برای Reordering Eventها توالی‌های مختلف رو با Version یا Sequence Number بازپخش می‌کنم و Invariant نهایی رو بررسی می‌کنم. نباید صرفاً ترتیب تحویل Broker رو ابدی فرض کنم.

**Example** OrderPaid قبل OrderCreated می‌رسه؛ Consumer طبق قرارداد Deferred Processing یا State Version معتبر عمل می‌کنه.

**Follow-up** Ordering، partition key، deduplication، version.

## 1467. Message tests — What should a poison-message test check?

تست Poison Message چه چیزهایی را بررسی کند؟

> Poison Message باید بعد از Retry محدود به DLQ/Failure State قابل مشاهده منتقل بشه و بقیه Queue رو Block نکنه. Test تعداد Retry، Metadata و عدم اثر تجاری نامعتبر رو بررسی می‌کنه.

**Example** Payload خراب OrderCreated باعث ثبت Error Reason و DLQ می‌شه و Consumer پیام بعدی سالم رو پردازش می‌کنه.

**Follow-up** DLQ، backoff، dead-lettering، poison message.

## 1468. Message tests — How do you test an outbox relay?

چطور Outbox Relay را تست کنیم؟

> Outbox Relay باید پس از Commit DB Event رو Publish کنه و Crash قبل/بعد Publish رو تحمل کنه. Duplicate ممکنه رخ بده، پس Consumer idempotent تست می‌شه.

**Example** بعد Publish و قبل Mark sent Relay رو Stop می‌کنم؛ با Restart Event دوباره میاد ولی اثر تجاری یکیه.

**Follow-up** Transactional Outbox، polling، CDC، ACK.

## 1469. Message tests — Why test with an actual broker?

چرا با Broker واقعی تست بگیریم؟

> Broker واقعی رفتار ACK، Redelivery، Ordering، Offset و Retry رو مشخص می‌کنه که Mock ساده بازتولید نمی‌کنه. برای Integration سناریوهای Failure از Broker واقعی Isolated استفاده می‌کنم.

**Example** RabbitMQ Testcontainer با manual ACK می‌ذارم و قطع Consumer قبل ACK رو تست می‌کنم.

**Follow-up** Testcontainers، Kafka offsets، RabbitMQ DLX.

## 1470. Property-based testing — What is a property?

Property در Property-Based Testing چیست؟

> Property-based Test به‌جای تعداد محدود مثال، یک Invariant رو برای ورودی‌های تولیدشده بررسی می‌کنه. Generator باید Domain معتبر و مرزهای لازم رو پوشش بده.

**Example** برای Sort بررسی می‌کنم خروجی مرتب باشه و Multiset عناصر ورودی رو حفظ کنه.

**Follow-up** fast-check، arbitrary generator، shrinking.

## 1471. Property-based testing — Why test permutation preservation?

چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟

> مرتب بودن به‌تنهایی کافی نیست؛ الگوریتمی که Array خالی برمی‌گردونه هم ممکنه شرط Sort رو Pass کنه. Permutation Preservation تضمین می‌کنه عناصر و تعداد تکرارها حفظ بشن.

**Example** برای [3,1,3] خروجی باید [1,3,3] باشه و هیچ عنصر حذف یا اضافه نشه.

**Follow-up** Multiset، sorting invariant، property-based tests.

## 1472. Property-based testing — What is shrinking?

Shrinking در Property-Based Testing چیست؟

> Shrinking بعد از Finding Failure ورودی بزرگ رو به نمونه کوچک‌تر و همچنان Fail تبدیل می‌کنه تا Root Cause راحت‌تر پیدا بشه.

**Example** Array تصادفی ۱۰۰تایی که Sort رو خراب کرده به [2,1] کوچک می‌شه و Off-by-one روشن‌تره.

**Follow-up** Counterexample، generator، fast-check.

## 1473. Property-based testing — Why keep the random seed?

چرا Random Seed تست را نگه داریم؟

> Seed ورودی Generator تصادفی رو قابل تکرار می‌کنه. همراه Counterexample و Version Test ثبتش می‌کنم تا Failure در CI محلی هم بازتولید بشه.

**Example** fast-check Seed شکستخورده رو در CI Artifact نگه می‌دارم و با همون Seed دوباره اجرا می‌کنم.

**Follow-up** Reproducibility، shrinking، randomized testing.

## 1474. Property-based testing — What is a metamorphic test?

Metamorphic Test چیست؟

> Metamorphic Testing رابطه شناخته‌شده بین خروجی چند اجرای مرتبط رو بررسی می‌کنه، حتی اگر Oracle خروجی دقیق سخت باشه.

**Example** در Search، اضافه کردن فیلتر محدودکننده نباید تعداد Matchها رو بیشتر کنه.

**Follow-up** Property-based testing، oracle problem، invariants.

## 1475. Coverage — Line or branch coverage?

تفاوت Line Coverage و Branch Coverage چیست؟

> Line Coverage اجرای خط‌ها رو می‌سنجه و Branch Coverage مسیرهای تصمیم مثل true/false رو. برای Business Rule چندشاخه، Branch داده بهتری درباره مسیرهای جاافتاده می‌ده.

**Example** در شرط اعتبار Discount هر دو حالت expired و valid باید تست بشن، حتی اگر فقط یک خط باشن.

**Follow-up** Statement، function، branch، path coverage.

## 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

> Coverage بالا فقط اجرای کد رو نشان می‌ده. اگر Assertion ضعیف باشه یا ورودی‌ها مرزهای مهم رو پوشش ندن تست همچنان می‌تونه باگ رو از دست بده.

**Example** تست Checkout تمام خط‌ها رو اجرا می‌کنه ولی مبلغ واقعی رو Assert نکرده. Mutation Testing این شکاف رو آشکار می‌کنه.

**Follow-up** Mutation score، assertion quality، risk.

## 1477. Coverage — What is mutation testing?

Mutation Testing چیست؟

> Mutation Testing تغییرهای کوچک مصنوعی در کد مثل عوض کردن > به >= ایجاد و Suite رو اجرا می‌کنه. اگر تست‌ها Fail بشن Mutant کشته شده و اگر Pass بشن ممکنه شکاف یا Mutant هم‌ارز داشته باشیم.

**Example** تغییر threshold تخفیف از >100 به >=100 باید با تست Boundary شکست بخوره.

**Follow-up** Stryker، killed/survived mutant، equivalent mutant.

## 1478. Coverage — What does a surviving mutant suggest?

باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟

> Surviving Mutant ممکنه یعنی تست روی رفتار تغییرکرده Assertion نداره یا Mutation از نظر رفتار واقعی Equivalent هست. مورد رو بررسی و فقط تست معنی‌دار اضافه می‌کنم.

**Example** اگر تغییر + به - در مبلغ Order از Test عبور کرد، Assertion محاسبه مبلغ و شرایط مرزی رو بررسی می‌کنم.

**Follow-up** Equivalent mutant، mutation score، test oracle.

## 1479. Coverage — Which coverage gate matters most?

کدام معیار Coverage اهمیت بیشتری دارد؟

> Coverage Gate رو با Risk Module و وضعیت فعلی Suite تنظیم می‌کنم. برای مسیر مالی یا امنیتی Branchهای مهم و Regression اولویت دارن. Threshold صرفاً عددی نباید باعث تست‌های بی‌معنا بشه.

**Example** در Payment Domain پوشش Branch و Test Invariant سخت‌گیرانه‌تر و در Wiring trivial معیار متفاوت می‌ذارم.

**Follow-up** Coverage trend، changed lines، mutation testing.

## 1480. Load tests — What does a smoke load test validate?

Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟

> Smoke Load Test با بار کوچک بررسی می‌کنه سناریو، Authentication، Dataset و ابزار Load Test درست کار می‌کنن. قبل اجرای بار سنگین خطای تنظیمات رو مشخص می‌کنه.

**Example** ۱۰ Virtual User سفارش ثبت می‌کنن و Error Rate و Response correctness رو قبل Stress Test بررسی می‌کنم.

**Follow-up** k6، workload model، smoke test، baseline.

## 1481. Load tests — What does a stress test find?

Stress Test چه چیزی را مشخص می‌کند؟

> Stress Test بار را بالاتر از ظرفیت معمول می‌بره تا نقطه Saturation، رفتار Failure و Recovery معلوم بشه. Metricهای Throughput، Latency و منابع رو کنار هم می‌سنجم.

**Example** RPS Checkout رو تدریجی زیاد می‌کنم تا Pool DB یا CPU پر بشه و Load Shedding و Alert رو بررسی می‌کنم.

**Follow-up** Capacity، p95/p99، saturation، recovery.

## 1482. Load tests — Why run a spike test?

چرا Spike Test انجام دهیم؟

> Spike Test افزایش ناگهانی و افت سریع بار رو شبیه‌سازی می‌کنه تا Cold Start، Autoscaling delay، Queue و Burst Policy رو بسنجیم.

**Example** فروش فلش از ۱۰۰ RPS به ۵۰۰۰ RPS می‌رسه؛ Error Rate و زمان بازگشت به ظرفیت سالم رو ثبت می‌کنم.

**Follow-up** HPA، burst traffic، Queue lag، backpressure.

## 1483. Load tests — What does a soak test reveal?

Soak Test چه مشکلاتی را آشکار می‌کند؟

> Soak Test بار نسبتاً ثابت رو برای مدت طولانی اجرا می‌کنه تا Memory Leak، Connection Leak، رشد Queue یا تغییر تدریجی Latency مشخص بشه.

**Example** API WebSocket رو چند ساعت با Connect/Disconnect تکراری اجرا می‌کنم و heapUsed و Listener count رو اندازه می‌گیرم.

**Follow-up** Endurance، resource leak، GC، steady state.

## 1484. Load tests — How do you define pass criteria?

چطور معیار قبولی Load Test را تعریف کنیم؟

> Pass Criteria باید قبل Test از SLO و هدف تجاری تعریف بشن؛ مثلاً RPS هدف، p95/p99، Error Rate، CPU/Memory و Queue Lag. فقط میانگین Latency کافی نیست.

**Example** در ۱۰۰۰ RPS انتظار p95 زیر Budget و خطای کنترل‌شده طبق SLO دارم و Pool DB Saturate نشه.

**Follow-up** Thresholds، SLO، load model، coordinated omission.

## 1485. Resilience tests — How do you validate timeout handling?

چطور مدیریت Timeout را تست کنیم؟

> برای Timeout رفتار Dependency کند یا بدون پاسخ رو با Test Double یا Fault Proxy می‌سازم و Deadline، Cancellation و پاسخ کنترل‌شده رو Assert می‌کنم.

**Example** Payment Provider پاسخ نمی‌ده؛ Checkout باید در Budget مشخص با وضعیت قابل بازیابی خارج بشه و Connection آزاد بشه.

**Follow-up** AbortSignal، timeout budget، retry، resource cleanup.

## 1486. Resilience tests — How do you test a circuit breaker?

چطور Circuit Breaker را تست کنیم؟

> Circuit Breaker رو با خطای واقعی کنترل‌شده از Closed به Open می‌برم و Fail-fast، Fallback و Half-open بعد Cooldown رو تست می‌کنم.

**Example** ۵ خطای Provider باعث Open می‌شه؛ در بازه Open تماس شبکه جدید انجام نمی‌شه و Probe موفق Circuit رو می‌بنده.

**Follow-up** Closed/Open/Half-open، fake clock، failure threshold.

## 1487. Resilience tests — What does a retry budget test assert?

تست Retry Budget چه چیزی را بررسی کند؟

> Retry Budget مشخص می‌کنه حداکثر چند بار و با چه Deadline/Backoff تلاش می‌کنیم. تست باید Attempt count، جلوگیری از Retry خطای Permanent و Idempotency رو بررسی کنه.

**Example** Timeout شبکه دو بار Retry می‌شه ولی 400 Validation Error Retry نمی‌شه؛ کل زمان در Budget می‌مونه.

**Follow-up** Exponential backoff، jitter، retry storm، idempotency.

## 1488. Resilience tests — How do you verify graceful degradation?

چطور Graceful Degradation را بررسی کنیم؟

> Graceful Degradation یعنی بخش غیرحیاتی در صورت Failure حذف یا Fallback بشه تا قابلیت اصلی باقی بمونه. تست باید کیفیت پاسخ ناقص و وضعیت Error قابل مشاهده رو بررسی کنه.

**Example** اگر Recommendation Service Down باشه، خرید همچنان ممکنه و بخش پیشنهاد با Flag unavailable نمایش داده می‌شه.

**Follow-up** Fallback، optional dependency، partial response، SLO.

## 1489. Resilience tests — How do you limit experiment impact?

چطور تأثیر آزمایش خرابی را محدود کنیم؟

> Resilience Experiment رو با Scope محدود، Hypothesis و Stop Condition مشخص اجرا می‌کنم. محیط تست یا Canary و Monitoring امکان مشاهده رفتار و توقف کنترل‌شده رو می‌ده.

**Example** در Staging فقط یک Worker رو قطع می‌کنم و Queue Lag و از دست نرفتن پیام رو می‌سنجم.

**Follow-up** Chaos engineering، blast radius، rollback، observability.

## 1490. Time and locale tests — Why fix the test timezone?

چرا Timezone تست را ثابت کنیم؟

> Timezone ثابت Test جلوی نتیجه متفاوت در دستگاه Developer و CI رو می‌گیره. در منطق وابسته به Local Time، Zoneهای مهم و DST رو جدا تست می‌کنم.

**Example** CI با TZ=UTC اجرا می‌شه و Billing Cutoff تهران با IANA Zone مشخص تست می‌شه.

**Follow-up** IANA time zones، UTC، DST، fake clock.

## 1491. Time and locale tests — Which date boundaries matter?

کدام مرزهای زمانی و تقویمی در تست مهم‌اند؟

> مرزهای آخر ماه/سال، Leap Day، تغییر DST، نیمه‌شب و Expiry دقیق اهمیت دارن. از Clock و Date Library مناسب به جای Date.now غیرقابل کنترل استفاده می‌کنم.

**Example** Subscription ماهانه از ۳۱ ژانویه باید طبق قرارداد در فوریه Expire/renew بشه.

**Follow-up** Calendar arithmetic، timezone، leap year.

## 1492. Time and locale tests — How do you test exact expiration?

چطور لحظه دقیق Expiration را تست کنیم؟

> Expiration Test شامل قبل، دقیقاً در مرز و بعد از زمان Expiry باید باشه. Contract مشخص می‌کنه Comparison inclusive یا exclusive هست.

**Example** Token با exp=1000 در زمان 999 معتبر و در 1000 طبق Policy expired می‌شه.

**Follow-up** Fake Clock، clock skew، boundary values.

## 1493. Time and locale tests — Why test Unicode normalization?

چرا Unicode Normalization را تست کنیم؟

> Unicode یک متن ظاهراً مشابه رو می‌تونه با Code Pointهای متفاوت نمایش بده. Normalization روی Search/Identity طبق قرارداد لازم می‌شه و باید موارد معادل و غیرمعادل رو تست کنم.

**Example** در نام کاربری، ی/ي و ک/ك را طبق Policy Normalize و Unique Constraint سازگار بررسی می‌کنم.

**Follow-up** NFC/NFKC، collation، canonicalization.

## 1494. Time and locale tests — How do you test currency rounding?

چطور گرد کردن مبلغ را تست کنیم؟

> محاسبه Money رو با واحد کوچک پول یا Decimal و Rounding Policy صریح انجام می‌دم. Test مبالغ کوچک، نیمه مرز و مجموع چند Item رو می‌سنجه.

**Example** در تخفیف ۱۰ درصد روی چند مبلغ، Rounding per-line و per-invoice نتایج متفاوت می‌ده؛ Contract رو Assert می‌کنم.

**Follow-up** Rounding mode، decimal، financial invariants.

## 1495. Test isolation — What is a shared fixture hazard?

خطر Fixture مشترک در تست چیست؟

> Fixture مشترک mutable ممکنه یک Test وضعیت دیگری رو تغییر بده و ترتیب اجرا مهم بشه. داده مستقل یا Cleanup قابل اعتماد باعث Test قابل تکرار می‌شه.

**Example** هر Test Order ID جدا و Session تازه داره، پس حذف سفارش تست قبلی روی مورد بعد اثر نمی‌ذاره.

**Follow-up** Test isolation، beforeEach، data builder.

## 1496. Test isolation — beforeEach or beforeAll?

تفاوت beforeEach و beforeAll چیست؟

> beforeAll برای Resource گران و بدون State مشکل‌ساز مثل Container مناسب هست. beforeEach برای داده و Mock reset مستقل هر Test. Resource مشترک باید Cleanup مناسب و Isolation داشته باشه.

**Example** DB Container قبل Suite بالا میاد ولی Fixture سفارش پیش از هر Test از نو ساخته می‌شه.

**Follow-up** Teardown، fixture isolation، parallel workers.

## 1497. Test isolation — Why randomize test order occasionally?

چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟

> ترتیب تصادفی Testها وابستگی پنهان به State باقی‌مونده رو آشکار می‌کنه. Seed باید ذخیره بشه تا Failure بازتولیدپذیر بمونه.

**Example** اگر Test B فقط بعد A پاس می‌شه، ترتیب تصادفی مشکل Fixture یا Global State رو نشان می‌ده.

**Follow-up** Order dependence، seed، isolation.

## 1498. Test isolation — How do you isolate environment variables?

چطور Environment Variableها را در تست ایزوله کنیم؟

> متغیر محیطی Global mutable هست و Test می‌تونه روی Test بعدی اثر بذاره. مقدار قبلی رو ذخیره و بعد Restore یا Config Injection جدا تعریف می‌کنم.

**Example** PAYMENT_MODE برای یک تست sandbox تنظیم و بعد از Test به مقدار قبلی یا حذف برمی‌گرده.

**Follow-up** process.env، ConfigService، module cache، cleanup.

## 1499. Test isolation — Why avoid retry as the only fix?

چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟

> Retry Test ممکنه Flaky Failure رو موقتاً پنهان کنه و کیفیت Feedback رو پایین بیاره. Root Cause و وضعیت Flaky باید قابل مشاهده و با مالک اصلاح بشه.

**Example** به‌جای سه Retry برای تست Queue، Await شرط Persist و Fixture مستقل رو اصلاح می‌کنم.

**Follow-up** Flaky test، deterministic wait، quarantine.

## 1500. Quality leadership — What is the first regression test?

بعد از یک باگ Production اولین Regression Test چه باشد؟

> اول Test بازتولید باگ Production رو بر اساس رفتار Observable و Risk می‌نویسم. باید قبل Fix Fail و بعد از Fix Pass بشه و علت واقعی رو پوشش بده.

**Example** برای پرداخت دوباره بعد Timeout تست با دو Request همان Key می‌نویسم و فقط یک Debit رو Assert می‌کنم.

**Follow-up** Regression، failure reproduction، root cause.

## 1501. Quality leadership — How do you validate the fix itself?

چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟

> برای Validate Fix تست بازتولید رو روی نسخه قبل و بعد اجرا می‌کنم. علاوه بر مسیر باگ، اثرهای جانبی و حالت‌های همسایه رو بررسی می‌کنم تا Fix فقط ورودی نمونه رو حل نکرده باشه.

**Example** بعد رفع Overselling هم Concurrency موجودی صفر و هم فروش عادی با چند واحد رو تست می‌کنم.

**Follow-up** Red-green، regression test، boundary conditions.

## 1502. Quality leadership — How do you reduce a slow suite?

چطور Suite کند تست را سریع‌تر کنیم؟

> Suite کند رو با زمان هر گروه Profile می‌کنم و Bottleneck مثل Startup مکرر، I/O و Fixture سنگین رو پیدا می‌کنم. Setup امن مشترک یا Parallelism محدود و Mock در Boundary مناسب کمک می‌کنه.

**Example** به‌جای راه‌اندازی PostgreSQL برای هر Unit Test، Domain رو Unit و Integrationها رو با Container مشترک Isolated اجرا می‌کنم.

**Follow-up** Test profiling، sharding، caching، parallel execution.

## 1503. Quality leadership — When should a flaky test be quarantined?

چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟

> Quarantine فقط برای Flaky Testی مناسبه که CI رو غیرقابل اتکا کرده و اصلاح فوری ممکن نیست. باید مالک، Issue، Deadline و پوشش جایگزین مسیر حیاتی داشته باشه. Failure همچنان قابل مشاهده بمونه.

**Example** تست خارجی ناپایدار رو موقتاً Gate نمی‌کنم ولی گزارش Run جدا و Contract Test پایدار رو حفظ می‌کنم.

**Follow-up** Flaky test policy، ownership، CI reporting.

## 1504. Quality leadership — What should a test review look for?

در بازبینی کد Test به چه چیزهایی توجه کنیم؟

> در Review Test بررسی می‌کنم سناریو به Risk واقعی مربوطه، Assertion نتیجه و State صحیح رو می‌سنجه، Fixture مستقل و Failure قابل فهمه. Test Mock پیچیده یا Sleep بی‌دلیل رو بازبینی می‌کنم.

**Example** برای Test پرداخت فقط assert called کافی نیست؛ تعداد Debit، وضعیت Order و رفتار Duplicate رو بررسی می‌کنم.

**Follow-up** Test maintainability، negative case، assertions و coverage.

## 1818. How would you design a testing strategy for a large JavaScript backend?

برای پروژه بزرگ JavaScript و NestJS چه Testing Strategy طراحی می‌کنید؟

> Testها رو بر اساس Risk و Boundary می‌چینم. Unit Test برای Domain Logic سریع و مستقل، Integration با دیتابیس و Broker واقعی برای Transaction و قرارداد، E2E برای Critical Journey و Contract Test برای Dependencyهای تیمی. Mock در Boundary بیرونی مفیده ولی رفتار DB واقعی رو با Mock نمی‌سنجم. در CI تست‌های سریع و حیاتی PR رو Block می‌کنن و Load/Chaos در Pipeline جدا اجرا می‌شن. Coverage ابزار تشخیص شکافه و Quality Assertion اهمیت بیشتری داره.

**Example** Checkout رو با Unit برای Discount، Integration برای Rollback و Idempotency، E2E برای ثبت سفارش و Contract Test برای Payment Provider پوشش می‌دم.

**Follow-up** Test Pyramid، Testcontainers، Jest، Supertest، CI/CD، Coverage و Flaky Tests.

**کلیدواژه‌ها** testing strategy technical lead test pyramid unit integration e2e contract CI CD

## 1819. What is a Unit Test?

Unit Test چیست و در Backend چه چیزی را پوشش می‌دهد؟

> Unit Test رفتار یک واحد قابل آزمون مثل Domain Function یا Service رو سریع بررسی می‌کنه. Dependencyهای بیرونی رو با Fake/Stub کنترل می‌کنم تا Business Rule در حالت موفق و خطا قابل تکرار باشه. از Mock بیش از اندازه برای جزئیات Implementation پرهیز می‌کنم.

**Example** محاسبه تخفیف و رد مبلغ نامعتبر Checkout رو بدون اتصال واقعی بانک یا دیتابیس تست می‌کنم.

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

> Integration Test همکاری چند Component یا Infrastructure واقعی رو بررسی می‌کنه. با دیتابیس، Framework DI یا Broker واقعی می‌تونم رفتارهایی مثل Constraint، Transaction و Serialization رو بسنجیم که Unit Test پوشش نمی‌ده.

**Example** برای رزرو موجودی تحت Concurrency از PostgreSQL واقعی در Testcontainer و دو Transaction همزمان استفاده می‌کنم.

**Follow-up** Testcontainers، Transaction isolation، Fixtures و Cleanup.

**کلیدواژه‌ها** integration test database broker

## 1821. What is an End-to-End Test?

E2E Test چیست و چه محدودیت‌هایی دارد؟

> E2E مسیر قابل مشاهده کاربر یا Client رو از Entry Point تا خروجی نهایی با Wiring واقعی سیستم بررسی می‌کنه. Coverage عمودی بالایی داره ولی اجرای آهسته‌تر و عیب‌یابی پیچیده‌تره، پس برای مسیرهای Critical نگهش می‌دارم.

**Example** با Supertest از HTTP POST /orders وارد می‌شم و با GET وضعیت Order و Persist شدنش رو بررسی می‌کنم.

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

> Contract Test بررسی می‌کنه Consumer و Provider روی ساختار و رفتار قابل مشاهده API یا Event توافق دارن. Consumer-driven Contract انتظار واقعی Consumer رو ثبت می‌کنه و Provider در CI Verify می‌کنه. برای تضمین عملکرد کل سیستم Integration/E2E هم لازمه.

**Example** Payment Service تضمین می‌کنه Response فیلد transactionId و status مورد انتظار Checkout رو ارائه می‌ده و تغییر ناسازگار CI رو Fail می‌کنه.

**Follow-up** Pact، OpenAPI، Schema evolution، Consumer-driven contract.

**کلیدواژه‌ها** contract testing consumer provider Pact

## 1823. What is Mocking and how does it differ from Stubbing?

Mocking چیست و با Stub یا Fake چه تفاوتی دارد؟

> Stub خروجی از پیش تعیین‌شده می‌ده، Mock برای بررسی تعامل و Call expectation کاربرد داره و Fake یک Implementation ساده اما دارای رفتار واقعی محدوده. Test Double مناسب رو بر اساس رفتار مورد آزمون انتخاب می‌کنم.

**Example** برای Checkout، بانک Stub خطای مشخص می‌ده، Mock بررسی می‌کنه Charge یک بار صدا زده شده و Fake Repository داده رو در حافظه نگه می‌داره.

**Follow-up** Spy، jest.fn، mockResolvedValue، Mock vs Integration.

**کلیدواژه‌ها** mock mocking stub fake spy Jest

## 1824. What does code coverage measure and what does it miss?

Code Coverage چیست و چرا درصد بالا کافی نیست؟

> Coverage نشون می‌ده چه Line، Branch، Function یا Statement اجرا شده. اجرای کد الزاماً Assertion درست یا بررسی همه حالت‌های خطرناک رو تضمین نمی‌کنه. Branch Coverage و Mutation Testing کمک می‌کنن شکاف‌ها رو بهتر ببینم و Coverage Gate رو متناسب با Risk بذارم.

**Example** ممکنه تمام خط‌های محاسبه تخفیف اجرا شده باشن ولی هیچ Assert روی مقدار نهایی نداشته باشیم. Boundary و نتیجه واقعی رو تست می‌کنم.

**Follow-up** Line/Branch Coverage، Mutation Testing، Risk-based testing و CI.

**کلیدواژه‌ها** code coverage line branch mutation test

## 1825. What is a regression test and when do you add it?

Regression Test چیست و چه زمانی می‌نویسید؟

> Regression Test سناریوی باگ قبلی رو بازتولید می‌کنه و رفتار صحیح پس از Fix رو Assert می‌کنه. ترجیح می‌دم نزدیک‌ترین لایه‌ای رو انتخاب کنم که علت باگ رو واقعی نشون می‌ده و قابل تکراره.

**Example** برای پرداخت تکراری بعد Timeout تست می‌نویسم که با دو Request همون Key فقط یک Transaction ثبت بشه. قبل Fix باید Fail و بعدش Pass کنه.

**Follow-up** Reproduction، Test isolation، Bug fix، Idempotency.

**کلیدواژه‌ها** regression test bug reproduction

## 1826. What is a test pyramid and how do you choose test levels?

Test Pyramid چیست و چطور تعداد انواع Test را تعیین می‌کنید؟

> Test Pyramid توصیه می‌کنه تعداد زیادی تست سریع Unit، تعداد متناسب Integration و تعداد محدود E2E برای مسیرهای مهم داشته باشیم. توزیع ثابت جهانی نداریم؛ سرویسی که بیشترش I/O و Contract هست ممکنه Integration بیشتری نیاز داشته باشه.

**Example** در Banking API قوانین مبلغ رو Unit تست می‌کنم، Transaction و Lock رو Integration و ورود تا پرداخت رو با چند E2E پوشش می‌دم.

**Follow-up** Testing Trophy، Risk-based testing، Pipeline speed و Test maintainability.

**کلیدواژه‌ها** test pyramid testing strategy

## 1827. How do you test authentication and authorization in NestJS?

در NestJS چگونه Authentication و Authorization را تست می‌کنید؟

> Guard و Policy رو در Unit با Context کنترل‌شده تست می‌کنم و Integration/E2E برای Token معتبر، expired، نبود Token، Role نامجاز و دسترسی به Resource Tenant دیگر می‌ذارم. Guard واقعی در تست امنیتی باید فعال باشه و رفتار 401/403 و نبود Side Effect بررسی بشه.

**Example** کاربر Tenant A حتی با ID معتبر سند Tenant B نباید بتونه اون رو بخونه یا تغییر بده. هم Response و هم State دیتابیس رو Assert می‌کنم.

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

---

برای مطالعهٔ بیشتر · [Nest Testing](https://docs.nestjs.com/fundamentals/testing) · [Jest](https://jestjs.io/docs/mock-function-api)

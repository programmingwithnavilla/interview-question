# Architecture — DDD, Data-driven & TDD

19 سؤال برای مرور Domain-driven Design، Data-driven Design/Decision Making، Test-driven Development و تصمیم‌های معماری در سیستم‌های بزرگ. در [HTML](index.html) از Architecture Essentials استفاده کن.

## CQRS and projections

### 2067. How do event sourcing and CQRS differ and when should they be combined?

تفاوت Event Sourcing و CQRS چیست و چه زمانی از آن‌ها استفاده می‌کنید؟

Event Sourcing روش نگهداری State است که رویدادهای تغییر را به عنوان مرجع اصلی ثبت و وضعیت را با Replay بازسازی می‌کند. CQRS روش تفکیک مدل Write و Read برای نیازهای متفاوت Query و Business Rule است. می‌توان CQRS را با دیتابیس معمولی و بدون Event Sourcing استفاده کرد یا Event Sourcing را بدون مدل خواندن مستقل پیاده کرد. ترکیب آن‌ها وقتی مفید است که تاریخچه قابل بازسازی، Audit یا چند Projection لازم باشد. هزینه‌ها شامل Schema Evolution، Versioning، Replay، Eventual Consistency و نگهداری مدل‌های مشتق‌شده است.

**Example** در سامانه حسابداری Eventهای مالی Append-only ثبت می‌شوند و Read Model گزارش از آن‌ها ساخته می‌شود؛ CRUD ساده معمولاً به چنین پیچیدگی‌ای نیاز ندارد.

**Follow-up** event sourcing، CQRS، event store، projection، replay، eventual consistency.

## Multi-tenancy

### 2054. How do shared schema, schema-per-tenant and database-per-tenant models compare?

برای multi-tenant SaaS، مدل shared database/shared schema، schema per tenant و database per tenant را از نظر isolation، هزینه، migration و عملیات مقایسه کنید.

در Shared Database/Shared Schema، ستون tenant_id و قیدهای Tenant-aware و در صورت امکان RLS برای جداسازی لازم است؛ هزینه و مهاجرت کمتر اما ریسک Query اشتباه بیشتر است. Schema-per-tenant مرز نام‌ها را بهتر می‌کند ولی تعداد Schema و Migrationها پیچیدگی ایجاد می‌کنند. Database-per-tenant جداسازی، Backup/Restore و ظرفیت اختصاصی بهتر دارد اما هزینه Provisioning، Pool و عملیات بالاتر است. هیچ مدلی جای Tenant Context معتبر، Authorization، Audit و تست Cross-Tenant را نمی‌گیرد. می‌توان Tenantها را بر اساس ریسک و ظرفیت به مدل متفاوت منتقل کرد.

**Example** Tenant کوچک را در Shared Schema با RLS و سهمیه نگه می‌دارم؛ برای مشتری با نیاز بازیابی مستقل ممکن است Database اختصاصی مناسب‌تر باشد.

**Follow-up** shared schema، schema per tenant، database per tenant، SaaS، RLS، isolation.

## Architecture decisions and governance

### 2018. What should an architecture decision record for a new microservice contain?

برای تصمیم دربارهٔ Microservice جدید یک ADR باید چه اطلاعاتی داشته باشد؟

مسئله، نیازهای کارکردی و غیرکارکردی، گزینه‌های جایگزین، فرض‌های ظرفیت، مرز مالکیت داده و اثر بر سازگاری و خرابی ثبت می‌شوند. نتیجه، Trade-off پذیرفته‌شده، هزینهٔ عملیاتی، روش مهاجرت، مسیر بازگشت و معیار بازبینی تصمیم را مشخص می‌کند. تصمیم باید قابل ارزیابی باشد، نه فقط توصیف فناوری انتخابی.

**Example** ADR جداسازی پرداخت را با گزینه Modular Monolith، نیاز مقیاس، اثر Consistency، هزینه تیم، معیار موفقیت و زمان بازبینی ثبت می‌کند.

**Follow-up** ADR، architecture decision record، trade off، service boundary.

### 2055. How do you migrate a legacy API contract without downtime using expand-contract?

یک سیستم باید APIهای قدیمی را بدون downtime به قرارداد جدید منتقل کند. راهبرد expand-contract، backward compatibility، versioning، dual read/write و حذف امن فیلد قدیمی را طراحی کنید.

ابتدا مصرف‌کنندگان نسخه قبلی و قراردادهای واقعی را شناسایی می‌کنم. در Expand فیلد و Schema جدید را سازگار اضافه می‌کنم و کد قدیم همچنان کار می‌کند. سپس Backfill نرخ‌دار و در صورت نیاز Dual Read/Write با مرجع حقیقت مشخص و سازوکار تطبیق انجام می‌دهم؛ Dual Write غیراتمیک می‌تواند داده را ناسازگار کند. با Feature Flag خواندن جدید را مرحله‌ای فعال و اختلاف خروجی و خطا را پایش می‌کنم. بعد از تأیید مهاجرت مصرف‌کنندگان و گذشت دوره سازگاری، در Contract فیلد قدیمی حذف می‌شود. Rollback کد و برگشت داده جداگانه طراحی می‌شوند.

**Example** برای تغییر amount از عدد اعشاری به amountMinor ابتدا ستون جدید را اضافه و Backfill می‌کنم، سپس مصرف‌کنندگان را نسخه‌به‌نسخه منتقل و فقط در پایان ستون قدیمی را حذف می‌کنم.

**Follow-up** expand contract، API versioning، backward compatibility، dual read، migration.

## DDD interview essentials

### 1941. What is Domain-Driven Design (DDD)?

Domain-Driven Design یا DDD چیست و در پروژه Backend چگونه اجرا می‌شود؟

DDD رویکردیه که طراحی نرم‌افزار رو حول Domain یا همون مسئله واقعی کسب‌وکار شکل می‌ده. به جای اینکه از ابتدا صرفاً جدول، Entity دیتابیس و Controller طراحی کنم، با افراد حوزه کسب‌وکار درباره قواعد و اصطلاحات مشترک صحبت می‌کنم و Modelی می‌سازم که رفتار واقعی سیستم رو بیان کنه. DDD در سطح Strategic به تعیین Bounded Contextها، Subdomainها و روابط بین اون‌ها می‌پردازه. در سطح Tactical از Entity، Value Object، Aggregate، Domain Service، Repository و Domain Event برای مدل کردن رفتار و حفظ Invariantها استفاده می‌کنم. هدف اینه که تغییر قواعد تجاری در بخش منسجم مربوطه مدیریت بشه و Framework یا دیتابیس منطق اصلی Domain رو تعیین نکنن.

**Example** در فروشگاه آنلاین، مفهوم سفارش در Context ثبت سفارش، انبار و پرداخت معانی متفاوتی داره. سفارش در OrderContext از pending به paid می‌ره، انبار مسئول Reserve و Release موجودیه و PaymentContext تراکنش مالی و وضعیت بانک رو مدیریت می‌کنه. بین Contextها با Contract و Event مشخص ارتباط می‌دم و هر Context مالک مدل خودش هست. این ساختار هم در Modular Monolith و هم Microservice قابل اجراست.

**Follow-up** Ubiquitous Language، Bounded Context، Core Domain، Aggregate Root، Domain Event، Context Map و Anti-corruption Layer.

### 1942. What is the difference between Strategic and Tactical DDD?

Strategic DDD و Tactical DDD چه تفاوتی دارند؟

Strategic Design در DDD کمک می‌کنه تصویر کلی کسب‌وکار، Subdomainها، مرز مدل‌ها و ارتباط بین Contextها رو مشخص کنم. سؤال اصلیش اینه که کدوم بخش چه مسئولیتی داره و مفاهیم هر بخش چه معنایی دارن. Tactical Design داخل یک Bounded Context، رفتار و قواعد اون Domain رو با الگوهایی مثل Entity، Value Object، Aggregate، Domain Service و Repository مدل می‌کنه. اگر فقط Entity و Repository تعریف کنیم اما مرز و زبان Domain روشن نباشه، بخش مهم Strategic DDD رو از دست دادیم. برای هر بخش CRUD ساده هم لزوماً به Tactical Patternهای کامل نیاز نداریم.

**Example** در سامانه بانکداری، Account، Payment و CustomerOnboarding Contextهای متفاوت دارن. تعیین مرزها Strategic Design هست. مدل کردن BankAccount Aggregate و قانون debit که اجازه برداشت نامعتبر نمی‌ده Tactical Design هست.

**Follow-up** Context Map، Subdomains، Ubiquitous Language، Aggregate، Domain Service و Domain Model.

### 1943. What is the difference between a Domain, Subdomain and Bounded Context?

تفاوت Domain، Subdomain و Bounded Context در DDD چیست؟

Domain حوزه مسئله یا فعالیت کسب‌وکاره. Subdomain یک بخش منطقی از اون حوزه‌ست که می‌تونه Core، Supporting یا Generic باشه. Core Domain مزیت اصلی کسب‌وکار رو می‌سازه و سرمایه‌گذاری Domain Modeling در اون ارزش بیشتری داره. Bounded Context مرزی در طراحی هست که داخلش یک Model و Ubiquitous Language معنای منسجم دارن. Subdomain به ساختار Business Problem و Bounded Context به مرز Solution Model مربوطه؛ ارتباطشون همیشه یک‌به‌یک نیست. Context ممکنه یک Module در Modular Monolith باشه و الزاماً Microservice نیست.

**Example** Domain فروشگاه شامل فروش، مدیریت موجودی، پرداخت و پشتیبانیه. سیستم توصیه شخصی ممکنه Core Domain اون محصول باشه و Email Delivery یک Generic Subdomain. OrderContext و ShippingContext هرکدوم مدل سفارش مخصوص نیازشون رو دارن.

**Follow-up** Core/Supporting/Generic Subdomain، Bounded Context، Context Mapping، Modular Monolith.

### 1944. What is Bounded Context and how would you identify it in a real DDD project?

Bounded Context چیست و چگونه مرز آن را در یک پروژه واقعی تعیین می‌کنید؟

Bounded Context مرز صریحیه که داخل اون مدل و اصطلاحات Domain معنای مشخص و سازگار دارن. برای تشخیصش با تیم کسب‌وکار Workflow، مسئولیت، Invariant و Change Pattern رو بررسی می‌کنم. هرجا یک کلمه مثل Customer یا Product در دو فرآیند معنی و Lifecycle متفاوتی داره، احتمالاً نیاز به مرز مدل داریم. Contextها با Contract مشخص ارتباط برقرار می‌کنن و Context Map نوع وابستگی‌ها رو ثبت می‌کنه. اندازه Context را بر اساس Cohesion و کسب‌وکار انتخاب می‌کنم، نه تعداد Table یا تعداد Endpoint.

**Example** Customer در بخش CRM شامل Profile و Campaign History هست، اما BillingCustomer فقط هویت، آدرس صورتحساب و وضعیت مالی موردنیاز رو داره. مدل مشترک بزرگ نمی‌سازم؛ Billing داده لازم رو با Event یا API Contract دریافت می‌کنه.

**Follow-up** Ubiquitous Language، Context Map، Anti-corruption Layer، Shared Kernel و Context Ownership.

### 1945. What is Ubiquitous Language in Domain-Driven Design?

Ubiquitous Language در DDD چیست و چرا در طراحی اهمیت دارد؟

Ubiquitous Language زبان مشترک توسعه‌دهنده‌ها و Domain Expertها در یک Bounded Context هست. اصطلاحات و رفتارهای تجاری باید در گفتگو، Test، Design و نام‌های Code معنای یکسانی داشته باشن. اگر تیم مالی از Settled و Authorized استفاده می‌کنه، بهتره State Model هم همون تفاوت رو بیان کنه تا یک Boolean سطحی مثل paid ابهام ایجاد نکنه. این زبان در هر Context تکامل پیدا می‌کنه و ممکنه معنی همون اصطلاح در Context دیگری متفاوت باشه.

**Example** در PaymentContext، requestAccepted یعنی بانک درخواست رو دریافت کرده اما settlementComplete یعنی انتقال مالی نهایی شده. وقتی این دو مفهوم در Code و Test مستقل هستن، OrderService به اشتباه با یک موفقیت HTTP سفارش رو تسویه‌شده اعلام نمی‌کنه.

**Follow-up** Domain Expert، Bounded Context، Event Storming، Domain Event Naming و Semantic Contract.

### 1946. How do Entity, Value Object, Aggregate and Aggregate Root differ in DDD?

تفاوت Entity، Value Object، Aggregate و Aggregate Root در DDD چیست؟

Entity یک Object با Identity و Lifecycle مشخصه که حتی با تغییر Propertyها هویتش باقی می‌مونه. Value Object با مقدار و ویژگی‌هاش معنا داره و معمولاً Immutable طراحی می‌شه؛ مثلاً Money با amount و currency. Aggregate مجموعه‌ای از Entity و Value Objectهاست که یک مرز Consistency و Invariant مشترک دارن. Aggregate Root نقطه ورود مجاز برای تغییر اون مرزه و اجزای بیرونی معمولاً با ID به اون اشاره می‌کنن. مرز Aggregate باید کوچک و متناسب با Invariant تجاری باشه تا Lock و Transaction بی‌جهت بزرگ نشن.

**Example** Order با orderId یک Entity و Aggregate Root هست، OrderItem می‌تونه Entity داخلی باشه و Money یک Value Object. برای تغییر تعداد کالا از order.changeQuantity استفاده می‌کنم تا مبلغ کل و قانون وضعیت سفارش همزمان حفظ بشن.

```ts
class Money {
  constructor(readonly amount: number, readonly currency: string) {
    if (!Number.isSafeInteger(amount) || amount < 0 || !currency) throw new Error('Invalid money');
  }
  add(other: Money) {
    if (this.currency !== other.currency) throw new Error('Currency mismatch');
    return new Money(this.amount + other.amount, this.currency);
  }
}
```

**Follow-up** Identity، Immutability، Value Equality، Domain Invariant، Aggregate Boundary و Repository.

### 1947. What are Domain Service, Application Service and Infrastructure Service in DDD?

Domain Service، Application Service و Infrastructure Service در DDD چه تفاوتی دارند؟

Domain Service رفتار تجارییه که به‌طور طبیعی متعلق به یک Entity یا Value Object نیست، مثلاً Policy محاسبه ریسک انتقال بین چند حساب. Application Service یک Use Case رو هماهنگ می‌کنه؛ Dependencyها، Repositoryها، Transaction Boundary و ترتیب اجرا را مدیریت می‌کنه و منطق اصلی Domain رو Delegate می‌کنه. Infrastructure Service جزئیات فنی مثل دیتابیس، ارسال ایمیل، SDK بانک یا Broker رو پیاده‌سازی می‌کنه. این تفکیک کمک می‌کنه Domain مستقل از NestJS و TypeORM قابل تست باشه و تغییر Provider روی Business Rule اثر کمتری بذاره.

**Example** در Checkout، PricingPolicy مبلغ معتبر رو حساب می‌کنه، CheckoutUseCase روند رزرو و ثبت Order رو مدیریت می‌کنه و TypeOrmOrderRepository و MellatGateway جزئیات Infrastructure رو پیاده‌سازی می‌کنن.

**Follow-up** Domain Model، Application Layer، Repository Port، Dependency Inversion، Clean Architecture و Anemic Model.

## Data-driven design and decisions

### 1948. What is Data-Driven Design or Data-Driven Architecture?

Data-driven Design یا Data-driven Architecture چیست و در طراحی Backend چه کاربردی دارد؟

Data-driven اصطلاح گسترده‌ایه. در طراحی معماری معمولاً یعنی ساختار سیستم رو با توجه ویژه به داده، Data Model، الگوی دسترسی، حجم، جریان داده و نیاز مصرف‌کننده‌ها تعیین کنیم. در این رویکرد بررسی می‌کنم داده از کجا تولید می‌شه، چگونه Validate و Persist می‌شه، چه Queryهایی روی اون داریم، چه حجم و Latency انتظار می‌ره و چه Consistency لازم داریم. بر اساس این موارد Database، Index، Partitioning، Stream، Cache یا Read Model انتخاب می‌کنم. برخلاف DDD که ابتدا زبان و قواعد Domain رو مدل می‌کنه، Data-driven مسیر تحلیل رو از نیازهای داده هم آغاز می‌کنه. می‌تونیم در یک سیستم هم Domain Model قوی و هم طراحی Data-driven برای مسیر Read و تحلیل داشته باشیم.

**Example** در سامانه تحلیل تراکنش با میلیون‌ها Event روزانه و گزارش‌های زمانی، اول الگوی Read/Write، Retention و Aggregate Queryها رو مشخص می‌کنم. داده خام به Event Streaming و Storage مناسب می‌ره و Projection گزارش در Read Model بهینه می‌شه. اما قواعد معتبر بودن پرداخت همچنان در Domain/Write Model کنترل می‌شن.

**Follow-up** Data Model، Access Pattern، OLTP/OLAP، Data Pipeline، CQRS، Schema-first Design و Data-driven Decision Making.

### 1949. How does data-driven decision making influence software architecture?

Data-driven Decision Making در تصمیم‌گیری معماری یک Technical Lead چگونه اجرا می‌شود؟

در تصمیم‌گیری Data-driven، انتخاب معماری رو با داده قابل اندازه‌گیری و شواهد واقعی بررسی می‌کنم. ابتدا مسئله و Hypothesis رو مشخص می‌کنم، مثلاً «تفکیک Worker گزارش باعث کاهش p99 سفارش می‌شه». Baseline، Metricهای مرتبط و معیار موفقیت رو تعریف و بعد Proof of Concept یا Canary محدود اجرا می‌کنم. اگر داده‌ها بهبود موردنظر رو نشون دادن و هزینه و پیچیدگی قابل قبول بود، تصمیم رو در ADR ثبت می‌کنم. Metricها رو با Context تجاری تفسیر می‌کنم، چون یک عدد مثل CPU پایین الزاماً به معنی تجربه کاربری خوب نیست.

**Example** قبل از تبدیل Monolith به Microservice، Trace نشون می‌ده مشکل اصلی Pool انتظار دیتابیسه نه Deployment Coupling. اول Query و Connection Pool رو بهینه می‌کنم و p95/Throughput و هزینه رو مقایسه می‌کنم. اگر Boundary مستقلی برای پردازش گزارش لازم بود، بعداً Worker یا سرویس جدا بررسی می‌شه.

**Follow-up** Baseline، Hypothesis، SLI/SLO، A/B/Canary، ADR، Trade-off و Cost of Complexity.

### 1950. What is data-driven or configuration-driven business logic?

Data-driven Business Logic چیست و چه تفاوتی با Hard-coded Business Rules دارد؟

گاهی Data-driven به طراحی Behavior قابل تنظیم از طریق Configuration یا Rules Data هم اشاره داره. به جای اینکه با هر تغییر ساده یک if جدید Deploy کنم، Ruleهای مجاز و پارامترها رو در ساختار داده نسخه‌دار ذخیره می‌کنم. Interpreter یا Policy Engine فقط عملیات از قبل تعریف‌شده و امن رو Evaluate می‌کنه. Schema Validation، Audit، Versioning و تست Ruleها خیلی مهمن. قوانین حساس Domain و Invariantها همچنان باید به شکل قابل اطمینان Enforce بشن؛ هر چیزی نباید قابل تغییر از پنل تنظیمات باشه.

**Example** مدیر فروشگاه می‌خواد درصد تخفیف VIP و حداقل مبلغ کمپین رو بدون Deploy تغییر بده. یک DiscountPolicy با Config معتبر شامل minAmount و percentage دارم و مقدار تخفیف فقط در محدوده مجاز اعمال می‌شه. فعلاً لازم نیست یک Rule Engine کامل و پیچیده بسازم.

```ts
type DiscountConfig = { minAmount: number; percent: number };
function discountFor(amount: number, config: DiscountConfig) {
  if (!Number.isSafeInteger(amount) || amount < 0 ||
      !Number.isFinite(config.minAmount) || config.minAmount < 0 ||
      !Number.isFinite(config.percent) || config.percent < 0 || config.percent > 100) {
    throw new Error('Invalid discount configuration');
  }
  return amount >= config.minAmount ? Math.round(amount * config.percent / 100) : 0;
}
```

**Follow-up** Rule Engine، Strategy، Specification، Schema Validation، Configuration Versioning و Audit.

### 1951. How do Domain-Driven Design and Data-Driven Design differ?

تفاوت Domain-driven Design و Data-driven Design چیست و کجا از هر دو استفاده می‌کنیم؟

DDD از فهم مسئله کسب‌وکار، زبان مشترک، Bounded Context و Invariantهای Domain شروع می‌کنه و Model رفتاری می‌سازه. Data-driven Design به معنی معماری داده‌محور از Data Model، Access Pattern، جریان داده، مقیاس و نیاز Queryها شروع می‌کنه. این دو الزاماً گزینه‌های ناسازگار نیستن. برای مسیر Write با قواعد پیچیده مثل سفارش یا پرداخت، DDD کمک می‌کنه Behavior و Consistency دقیق باشه؛ برای Read Model، Analytics یا جمع‌آوری Event، نیازهای داده و Query نقش بیشتری در معماری دارن. انتخاب صرفاً Database-first برای Domain پیچیده ممکنه Business Ruleها رو در CRUD Serviceهای پراکنده قرار بده.

**Example** در فروشگاه، Order Aggregate قانون قیمت و تغییر وضعیت رو حفظ می‌کنه. برای داشبورد مدیریتی، تعداد فروش بر اساس زمان و کالا رو با Projection و جدول تحلیلی مطابق Access Pattern طراحی می‌کنم. این دو مدل با Event و Contract مشخص هماهنگ می‌شن.

**Follow-up** Domain Model vs Data Model، CQRS، Anemic Domain Model، OLAP، Bounded Context و Eventual Consistency.

## Test-driven development and comparison

### 1952. What is Test-Driven Development (TDD)?

Test-Driven Development یا TDD چیست و چرخه Red، Green، Refactor چگونه است؟

TDD یک روش توسعه نرم‌افزاره که رفتار موردنیاز را قبل از Implementation با یک Test قابل اجرا مشخص می‌کنم. در مرحله Red ابتدا Test رفتار جدید رو می‌نویسم و انتظار دارم به علت نبود Behavior یا مشکل موردنظر Fail بشه. در مرحله Green حداقل Implementation لازم برای Pass کردن Test رو انجام می‌دم. در Refactor ساختار کد و تست رو بهبود می‌دم بدون اینکه رفتار تعریف‌شده عوض بشه. این چرخه رو با سناریوهای کوچک و Testهای سریع و قابل تکرار ادامه می‌دم. TDD تکنیک توسعه‌ست و روی طراحی معماری هم اثر داره چون Dependencyها، Contractها و Business Ruleها رو قابل تست‌تر می‌کنه.

**Example** برای قانون لغو Order، ابتدا تست می‌نویسم که سفارش shipped نباید cancel بشه. بعد پیاده‌سازی Rule رو اضافه می‌کنم تا Test Pass بشه. در ادامه تست لغو pending رو می‌نویسم و وقتی همه Pass شدن، منطق State Transition رو به Domain Aggregate منتقل یا Refactor می‌کنم.

**Follow-up** Red-Green-Refactor، Unit Test، Test-first، Dependency Injection، Mock/Fake و Regression Test.

### 1953. How would you apply TDD to a real backend feature?

چطور یک قابلیت واقعی Backend را با TDD از Test تا Implementation توسعه می‌دهید؟

از رفتار قابل مشاهده و Acceptance Criteria شروع می‌کنم و اون رو به سناریوهای کوچک تبدیل می‌کنم. برای هر Rule ابتدا یک Test مرتبط می‌نویسم و Fail شدنش رو بررسی می‌کنم، سپس Implementation کمینه و بعد Refactor انجام می‌دم. برای Business Logic از Unit Test سریع، برای Constraint و Transaction از Integration Test با دیتابیس واقعی و برای مسیرهای حیاتی از E2E کمک می‌گیرم. Mock را برای Boundary بیرونی مناسب می‌دونم، نه برای پنهان کردن رفتار Lock یا Database. هدف تصمیم‌گیری طراحی براساس رفتار قابل اثبات هست.

**Example** در ReserveInventory، ابتدا تست می‌کنم موجودی صفر باید Error بده، بعد تست رزرو یک واحد از موجودی ۲ را اضافه می‌کنم. منطق خالص را Unit تست می‌کنم. در مرحله بعد Integration Test با دو Connection همزمان می‌نویسم تا فقط یک درخواست برای موجودی ۱ موفق بشه.

```ts
describe('Inventory reservation', () => {
  it('rejects reservation when stock is zero', () => {
    expect(() => reserve(0, 1)).toThrow('Out of stock');
  });
  it('returns remaining stock after a valid reservation', () => {
    expect(reserve(2, 1)).toBe(1);
  });
});
// Red: run the first failing test before implementing reserve.
// Green: implement the smallest correct behavior, then refactor.
function reserve(stock: number, quantity: number) {
  if (!Number.isSafeInteger(stock) || stock < 0 ||
      !Number.isSafeInteger(quantity) || quantity <= 0) throw new Error('Invalid quantity');
  if (quantity > stock) throw new Error('Out of stock');
  return stock - quantity;
}
```

**Follow-up** Red-Green-Refactor، Unit/Integration Test، Testcontainers، Race Conditions، Test Doubles و Invariant Testing.

### 1954. What is the difference between TDD, BDD and ATDD?

تفاوت TDD، BDD و ATDD چیست؟

TDD با Testهای کوچک و چرخه Red-Green-Refactor توسعه و طراحی Implementation رو هدایت می‌کنه. BDD یا Behavior-Driven Development تمرکز رو روی رفتار قابل مشاهده از زبان کسب‌وکار و همکاری Developer، QA و Product می‌بره؛ معمولاً سناریوهای Given/When/Then برای فهم مشترک استفاده می‌شن. ATDD یا Acceptance Test-Driven Development قبل از پیاده‌سازی Acceptance Criteria و تست‌های پذیرش قابل توافق رو بین تیم مشخص می‌کنه. این روش‌ها می‌تونن کنار هم باشن؛ سناریوهای پذیرش سطح Feature رو هدایت می‌کنن و TDD Ruleهای داخلی رو توسعه می‌ده.

**Example** Product Owner می‌گه Given سفارش با موجودی صفر، When مشتری سفارش ثبت می‌کنه، Then سفارش ایجاد نشه و مبلغ کسر نشه. این سناریو BDD/Acceptance Test هست. Developer با TDD تست‌های کوچک ReserveStock، CreateOrder و rollback منطق داخلی رو انجام می‌ده.

**Follow-up** Given/When/Then، Acceptance Criteria، Test Pyramid، Contract Test، Unit Test و Collaboration.

### 1955. How can Domain-driven, Data-driven and Test-driven approaches be combined?

چطور Domain-driven، Data-driven و Test-driven را در یک پروژه واقعی کنار هم استفاده می‌کنید؟

این سه رویکرد به سه جنبه مهم طراحی و توسعه پاسخ می‌دن. DDD کمک می‌کنه Behavior کسب‌وکار، Bounded Context و Invariantها رو درست مدل کنم. Data-driven Design/Decision Making کمک می‌کنه مدل دسترسی داده و تصمیم‌های معماری رو بر اساس الگوی استفاده و شواهد واقعی تنظیم کنم. TDD کمک می‌کنه Behavior را مرحله‌ای با Test طراحی و پیاده‌سازی کنم. در پروژه پیچیده می‌تونم از DDD برای Write Domain، از رویکرد داده‌محور برای Query و Analytics و از TDD برای توسعه Rule و Use Case استفاده کنم. انتخاب سطح جزئیات هرکدوم به پیچیدگی Domain، Risk و Workload بستگی داره.

**Example** در فروشگاه، Order و Inventory Bounded Context مستقل دارن و قانون Overselling در Domain مشخص می‌شه. با TDD ابتدا سناریوی موجودی ناکافی و ثبت موفق رو پیاده می‌کنم و با Integration Test concurrency رو می‌سنجم. بعد با داده واقعی، Queryهای گزارش را با Index، Partitioning و Read Model بهینه می‌کنم. اگر p99 رشد کرد، تصمیم معماری رو بر اساس Trace و Benchmark تغییر می‌دم.

**Follow-up** DDD Strategic/Tactical، CQRS، Read/Write Model، Data-driven Metrics، TDD و Architecture Decision.

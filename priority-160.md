# Backend Interview Notes — 10 per Topic

از هر فصل ده سؤال برای مرور اولیه انتخاب شده است. اولویت‌ها بر اساس مثال‌های آزمون، بازخورد ارزیابی و کاربرد در تصمیم‌های فنی‌اند. شماره‌ها در همهٔ فایل‌ها یکسان‌اند.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

### 001. When should you use event-driven architecture?

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

Event-driven Architecture رو زمانی انتخاب می‌کنم که چند قابلیت مستقل باید به یک اتفاق کسب‌وکار واکنش نشون بدن، بدون اینکه Producer به نحوه اجرا یا نتیجه Consumerها وابسته باشه. Producer اتفاقی مثل OrderPaid رو منتشر می‌کنه و Consumerها هرکدوم مستقل مسئولیت خودشون رو انجام می‌دن. مزیت اصلی این معماری کاهش Temporal Coupling، افزایش Extensibility و امکان Scale مستقل Consumerهاست. در مقابل، باید چالش‌هایی مثل Eventual Consistency، مدیریت خطا، Message Ordering و Idempotency رو از ابتدا طراحی کنیم.

**Example** فرض کن بعد از پرداخت سفارش، انبار، حسابداری، سیستم امتیازدهی و Notification باید عملیات خودشون رو انجام بدن. به‌جای اینکه PaymentService مستقیماً تمام این سرویس‌ها رو فراخوانی کنه، یک Integration Event مثل OrderPaid منتشر می‌کنم و هر سرویس مستقل اون رو مصرف می‌کنه. در این حالت اضافه شدن Consumer جدید نیازی به تغییر PaymentService نداره.

**Follow-up** Event vs Command، Pub/Sub، Outbox، Idempotent Consumer و Saga.

### 002. How do queues, Pub/Sub and event streams differ?

فرق Queue با Pub/Sub و Event Stream چیست؟

تفاوت اصلی Queue، Pub/Sub و Event Stream در مدل مصرف پیام، چرخه عمر پیام و امکان Replay است. در Work Queue چند Consumer برای دریافت Job رقابت می‌کنن و هدف توزیع بار بین Workerهاست. پیام معمولاً بعد از پردازش موفق و ACK از صف حذف می‌شه، اما Retry ممکنه باعث پردازش تکراری بشه. در Pub/Sub یک Event به چند Subscription مستقل منتشر می‌شه تا سرویس‌های مختلف بتونن بدون وابستگی مستقیم به یکدیگر به اون واکنش نشون بدن. در Event Stream پیام‌ها در یک Append-only Log بر اساس سیاست Retention نگهداری می‌شن و مصرف پیام باعث حذف اون‌ها نمی‌شه. هر Consumer Group دارای Offset مستقله و می‌تونه در محدوده تاریخچه موجود، Eventها رو مجدداً پردازش کنه. این الگوها الزاماً از یکدیگر جدا نیستن و انتخاب بین اون‌ها به نیازهای Fan-out، Replay، Ordering، Delivery Guarantee و پیچیدگی عملیاتی بستگی داره.

**Example** برای تولید PDF از Work Queue، برای اطلاع‌رسانی رویداد OrderPaid به سرویس‌های مالی و انبار از Pub/Sub و برای بازسازی Read Model گزارش‌گیری از Event Stream مثل Kafka استفاده می‌کنم. البته این الگوها الزاماً از یکدیگر جدا نیستند و یک Message Broker می‌تواند چند الگو را پشتیبانی کند. در انتخاب نهایی، نیاز به Fan-out، Replay، Ordering، Delivery Guarantee و پیچیدگی عملیاتی را بررسی می‌کنم.

**Follow-up** Queue vs Topic، Consumer Group، Routing، Offset و Replay.

### 003. Kafka or RabbitMQ for a new service?

چه زمانی Kafka و چه زمانی RabbitMQ؟

Kafka و RabbitMQ هر دو Message Broker هستن ولی مدل عملیاتی متفاوتی دارن. Kafka برای Event Stream ماندگار، Throughput بالا، Consumer Groupهای مستقل و Replay مناسب هست. RabbitMQ در مدل Queue و Exchange برای Work Queue، Routing انعطاف‌پذیر و ACK پیام‌ها کاربرد ساده‌ای داره. انتخابم براساس حجم، Ordering، نیاز Replay، Latency و توان عملیاتی تیمه.

**Example** برای تاریخچه سفارش‌هایی که گزارش‌ها باید دوباره ازش ساخته بشن Kafka رو ارزیابی می‌کنم. برای تولید تصویر و PDF، RabbitMQ یا Job Queue می‌تونه نیاز رو با پیچیدگی کمتر پوشش بده.

**Follow-up** Kafka partition/offset، RabbitMQ Exchange/Binding، Retention، Quorum Queue و DLQ.

### 004. What do at-most-once, at-least-once and exactly-once guarantee?

سه تضمین تحویل پیام چه تفاوتی دارند؟

در At-most-once پیام حداکثر یک بار تحویل داده می‌شه، بنابراین احتمال از دست رفتن پیام وجود داره اما تحویل تکراری نداریم. در At-least-once پیام با مکانیزم‌هایی مثل ACK و Retry حداقل یک بار تحویل داده می‌شه، اما ممکنه چند بار دریافت بشه؛ بنابراین Consumer باید برای پردازش تکراری آماده باشه. در Exactly-once هدف اینه که اثر منطقی پردازش هر پیام در یک محدوده مشخص دقیقاً یک بار ثبت بشه، نه اینکه لزوماً کد Consumer فقط یک بار اجرا بشه. دستیابی به این تضمین نیازمند مکانیزم‌هایی مثل Idempotency، Deduplication یا Atomic Transaction است. تضمین Exactly-once در سطح Broker الزاماً به سیستم‌های خارجی منتقل نمی‌شه و برای تضمین End-to-End باید کل مسیر پردازش در نظر گرفته بشه.

**Example** در الگوی Consume-Process-Produce، تراکنش Kafka می‌تونه Offset پیام ورودی و رکوردهای خروجی رو به‌صورت Atomic با هم Commit کنه تا Consumerهای دارای read_committed خروجی پردازش تکراری رو مشاهده نکنن. اما اگر Consumer درخواست برداشت وجه رو به یک سرویس بانکی ارسال کنه و قبل از ثبت نتیجه دچار Crash بشه، پردازش مجدد پیام ممکنه باعث برداشت دوباره بشه. برای جلوگیری از این مشکل، باید از Idempotency Key با پشتیبانی سرویس پرداخت و مکانیزم استعلام و تطبیق نتیجه تراکنش (Reconciliation) استفاده کرد.

**Follow-up** Exactly-once semantics vs Effect-once، commit/ACK، Inbox و Transactional Outbox.

### 005. How do you prevent duplicate events from reducing stock twice?

اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟

در سیستم At-least-once از Idempotent Consumer استفاده می‌کنم. برای هر Event یک eventId پایدار داریم و Consumer ترکیب ConsumerName و eventId رو با Unique Constraint در Inbox ثبت می‌کنه. ثبت Inbox و تغییر موجودی باید در یک Transaction انجام بشن و ACK بعد از Commit ارسال بشه. در Retry اگر Event قبلا پردازش شده بود اثر رو دوباره اعمال نمی‌کنم.

**Example** اگه موجودی کم شده ولی Worker قبل از ACK Crash کنه، Broker پیام رو دوباره می‌فرسته. Unique Constraint روی Inbox اجازه کم کردن دوباره موجودی رو نمی‌ده.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

**Follow-up** Race Condition، اثر خارجی، Retention رکورد Inbox و Duplicate Payload.

### 006. How does the transactional outbox solve the dual-write problem?

چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

Transactional Outbox مشکل Dual Write رو حل می‌کنه. اگر اول DB رو Commit کنیم و بعد Event رو Publish کنیم، Crash بین این دو ممکنه رویداد رو گم کنه. در Outbox تغییر اصلی و رکورد Event رو در یک Transaction می‌نویسیم، بعد یک Relay یا CDC Changes ثبت‌شده رو به Broker می‌رسونه. احتمال انتشار تکراری هنوز وجود داره و Consumer باید Idempotent باشه.

**Example** در ایجاد سفارش، رکورد orders و outbox_events با هم Commit می‌شن. Relay پیام OrderPlaced رو منتشر می‌کنه و بعد از Confirm وضعیت ارسال رو ثبت می‌کنه. ریست شدن Relay پس از Publish ممکنه باعث Retry بشه.

**Follow-up** Inbox، CDC، Publisher Confirm، Event Ordering و مانیتور کردن سن Outbox.

### 007. How do you preserve event order per order ID in Kafka?

ترتیب پیام‌های یک سفارش را با چند مصرف‌کننده چطور حفظ کنیم؟

در Kafka ترتیب پیام‌ها در سطح Partition تضمین می‌شه، نه کل Topic. برای حفظ ترتیب Eventهای هر سفارش، از orderId به‌عنوان Partition Key استفاده می‌کنم تا تمام Eventهای مربوط به یک سفارش وارد یک Partition بشن. Consumerها رو در یک Consumer Group قرار می‌دم تا در هر لحظه هر Partition فقط به یک Consumer اختصاص داشته باشه. داخل Consumer هم پردازش پیام‌های مربوط به یک سفارش رو به‌صورت سری انجام می‌دم، ولی سفارش‌های مختلف می‌تونن به‌صورت موازی پردازش بشن. از اونجایی که Retry، پردازش Async و تغییر تعداد Partitionها ممکنه ترتیب پردازش رو تحت تأثیر قرار بدن، در سطح Business Logic هم از Event Version و Idempotency استفاده می‌کنم تا پیام‌های تکراری یا خارج از ترتیب باعث تغییر اشتباه وضعیت سفارش نشن.

**Example** فرض کن برای یک سفارش دو Event به نام OrderPlaced با Version 1 و OrderPaid با Version 2 داریم. هر دو رو با orderId یکسان منتشر می‌کنم تا وارد یک Partition بشن. اگر پردازش OrderPlaced به خطا بخوره، اجازه نمی‌دم OrderPaid قبل از پردازش موفق Event قبلی وضعیت سفارش رو تغییر بده. همچنین اگر به هر دلیلی Version 2 قبل از Version 1 به مرحله اعمال تغییرات برسه، Consumer اختلاف Version رو تشخیص می‌ده و پردازش اون رو تا اعمال Version قبلی به تعویق می‌اندازه. به این شکل هم ترتیب پردازش در سطح Kafka و هم سازگاری وضعیت سفارش در سطح Business Logic حفظ می‌شه.

**Follow-up** Partition Key، Offset، Rebalance، Ordering per aggregate و Retry topology.

### 008. How should retries and dead-letter queues handle a failing message?

وقتی پردازش پیام مرتب خطا می‌دهد چه کنیم؟

اول نوع Failure رو تشخیص می‌دم. Transient Error مثل 503 رو با Retry محدود، Exponential Backoff و Jitter دوباره امتحان می‌کنم. برای Permanent Error مثل Payload ناسازگار یا پایان Retry Budget، پیام رو به Dead Letter Queue می‌فرستم. با Correlation ID، تعداد تلاش و علت شکست رو قابل پیگیری می‌کنم.

**Example** برای درگاه پیامک که موقتاً قطع شده Retry با فاصله انجام می‌دم. اگر شناسه مشتری در Event نامعتبر باشه، تلاش فوری بی‌پایان فایده نداره و DLQ جلوی Block شدن صف رو می‌گیره.

**Follow-up** NACK و requeue، DLX، Poison Message، Retry Budget و Idempotency.

### 013. What if producers outpace consumers?

اگر نرخ ورود پیام بیشتر از مصرف باشد چه می‌کنید؟

وقتی Queue رشد می‌کنه، ابتدا Arrival Rate، Processing Rate و سن قدیمی‌ترین پیام رو بررسی می‌کنم تا گلوگاه معلوم بشه. اگر Worker ظرفیت کم داره Scale می‌کنم. اگر DB یا API مقصد اشباع شده، افزایش Worker مشکل رو شدیدتر می‌کنه. در این حالت Concurrency، Backpressure و Admission Control لازم هست.

**Example** ورودی ۱۲۰ پیام بر ثانیه و خروجی ۱۰۰ هست، پس هر دقیقه ۱۲۰۰ پیام اضافه می‌شه. اضافه کردن Worker فقط وقتی مؤثره که سرویس مقصد ظرفیت پردازش بیشتر داشته باشه.

**Follow-up** Consumer Lag، Queue Depth، Oldest Message Age، Prefetch و Autoscaling.

### 014. How does a saga coordinate a distributed transaction?

Saga برای تراکنش چند سرویس چگونه کار می‌کند؟

Saga برای هماهنگی یک Business Transaction بین چند سرویس مستقل استفاده می‌شه. هر سرویس Local Transaction خودش رو انجام می‌ده. اگر مرحله‌ای شکست قطعی بخوره، Compensating Action مراحل قبلی رو طبق قواعد دامنه جبران می‌کنه. می‌شه با Orchestration یا Choreography اون رو پیاده کرد.

**Example** برای سفارش اول کالا رزرو می‌شه، بعد Payment Processing انجام می‌شه و در نهایت ارسال شروع می‌شه. اگر پرداخت قطعا رد شد، رزرو با یک عملیات Idempotent آزاد می‌شه.

**Follow-up** Compensation failure، Unknown payment outcome، Outbox و Idempotency.

## [ORM, TypeORM and Prisma](topics/02-orm.md)

### 019. How do you generate, run and revert a TypeORM migration?

چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟

Migration در TypeORM یک روش Version-controlled برای مدیریت تغییرات Schema دیتابیس هست که امکان Review، اجرا و در صورت نیاز Revert کردن تغییرات رو فراهم می‌کنه. در TypeORM 0.3 ابتدا Entityها رو تغییر می‌دم و با استفاده از DataSource محیط توسعه، دستور migration:generate رو اجرا می‌کنم تا TypeORM براساس اختلاف بین Entityها و Schema فعلی دیتابیس، Migration موردنیاز رو تولید کنه. SQL تولیدشده در متدهای up و down رو حتماً بررسی می‌کنم، چون Migration تولیدشده لزوماً بهترین یا امن‌ترین روش اعمال تغییرات نیست. بعد Migration رو روی دیتابیس آزمایشی تست می‌کنم و در Deployment با دستور migration:run از طریق یک Job کنترل‌شده اجرا می‌کنم تا چند Instance برنامه هم‌زمان اقدام به اجرای Migration نکنن. برای بازگردوندن آخرین Migration اجراشده هم از migration:revert استفاده می‌کنم. البته در Production همیشه Revert بهترین انتخاب نیست، چون ممکنه باعث از دست رفتن داده‌ها بشه. به همین دلیل برای تغییرات حساس از الگوی Expand and Contract استفاده می‌کنم و synchronize رو در Production غیرفعال نگه می‌دارم.

**Example** فرض کن قراره فیلد trackingCode رو به Entity سفارش اضافه کنم و در نهایت اجباری باشه. ابتدا ستون رو به‌صورت Nullable اضافه می‌کنم، نسخه جدید برنامه رو منتشر می‌کنم و با Backfill داده‌های قبلی رو تکمیل می‌کنم. بعد از خروج تمام Instanceهای نسخه قدیمی و اطمینان از تکمیل داده‌ها، در یک Migration جداگانه Constraint مربوط به NOT NULL رو اعمال می‌کنم.

```bash
# Generate migration
npx typeorm-ts-node-commonjs migration:generate \
  src/migrations/AddTrackingCode -d src/data-source.ts

# Show migration status
npx typeorm-ts-node-commonjs migration:show \
  -d src/data-source.ts

# Run pending migrations
npx typeorm-ts-node-commonjs migration:run \
  -d src/data-source.ts

# Revert the last executed migration
npx typeorm-ts-node-commonjs migration:revert \
  -d src/data-source.ts
```

**Follow-up** generate vs create، run vs revert، DataSource، Expand-Contract و Zero-downtime migration.

### 020. How do you add a required column to 20 million rows without downtime?

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

برای اضافه کردن یک ستون اجباری به جدول بزرگ بدون ایجاد Downtime، از الگوی Expand and Contract استفاده می‌کنم و تغییرات رو در چند مرحله انجام می‌دم. ابتدا ستون رو به‌صورت Nullable اضافه می‌کنم تا نسخه فعلی برنامه همچنان بتونه بدون مشکل عملیات Insert و Update رو انجام بده. بعد نسخه جدید برنامه رو Deploy می‌کنم تا تمام Writerها مقدار ستون جدید رو ثبت کنن. وقتی مطمئن شدم نسخه‌های قدیمی دیگه در حال اجرا نیستن، داده‌های قبلی رو با یک Backfill دسته‌ای و Transactionهای کوتاه تکمیل می‌کنم تا باعث افزایش Database Load، Lock Contention و Replication Lag نشه. فرآیند Backfill رو هم به‌صورت Idempotent و Resumable طراحی می‌کنم تا در صورت توقف، امکان ادامه پردازش وجود داشته باشه. در نهایت بعد از اطمینان از تکمیل داده‌ها، Constraint مربوط به NOT NULL رو اعمال می‌کنم. در PostgreSQL برای جلوگیری از اسکن کامل جدول تحت قفل سنگین، ابتدا یک CHECK Constraint با NOT VALID ایجاد می‌کنم، سپس اون رو با VALIDATE CONSTRAINT اعتبارسنجی می‌کنم و بعد NOT NULL رو اعمال می‌کنم. البته این روش به معنی Zero Lock نیست و برای عملیات DDL همچنان قفل کوتاه‌مدت و تنظیم Lock Timeout رو در نظر می‌گیرم. اگر از همان اول ستون رو NOT NULL کنم، نسخهٔ قبلی برنامه ممکنه نتواند سفارش ثبت کند. ابتدا ستون رو nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی رو دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید رو اعمال می‌کنم.

**Example** فرض کن جدول Orders حدود ۲۰ میلیون رکورد داره و قراره ستون currency اجباری بشه. ابتدا ستون رو Nullable اضافه می‌کنم و بعد از انتشار نسخه جدید، با Backfill در Batchهای ۵۰۰۰ رکوردی، مقدار ارز رو از فاکتورهای معتبر استخراج می‌کنم و Database Load، Replication Lag و Lock Contention رو مانیتور می‌کنم. در نهایت با CHECK NOT VALID و سپس VALIDATE CONSTRAINT، داده‌ها رو اعتبارسنجی و NOT NULL رو با حداقل زمان قفل سنگین اعمال می‌کنم.

```sql
ALTER TABLE orders ADD COLUMN currency varchar(3);
-- Deploy new writers, backfill, then run in separate steps:
ALTER TABLE orders ADD CONSTRAINT currency_present CHECK (currency IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT currency_present;
ALTER TABLE orders ALTER COLUMN currency SET NOT NULL;
```

**Follow-up questions**

- [019. How do you generate, run and revert a TypeORM migration?](topics/02-orm.md#019-how-do-you-generate-run-and-revert-a-typeorm-migration-) · چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟
- [025. How do migration:create, migration:generate and rollback work?](topics/02-orm.md#025-how-do-migrationcreate-migrationgenerate-and-rollback-work) · فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟

### 021. How do you detect and fix N+1 queries in TypeORM?

مشکل N+1 را با مثال در TypeORM حل کنید.

N+1 وقتی اتفاق می‌افته که برای N رکورد اصلی ابتدا یک Query می‌زنیم و بعد برای هر رکورد به شکل جداگانه یک Query رابطه اجرا می‌کنیم. در نتیجه تعداد Queryها با اندازه لیست رشد می‌کنه. برای رفعش بسته به Cardinality رابطه از Join، Eager/Explicit Loading یا Batch Query استفاده می‌کنم و تعداد SQL و هزینهٔ واقعی اجرا رو اندازه می‌گیرم.

**Example** برای نمایش صد سفارش همراه نام مشتری اگر داخل حلقه برای هر سفارش Customer رو بخونم ممکنه ۱۰۱ Query بزنم. با Join یا خواندن یک Batch از شناسه مشتری‌ها و Map کردن نتیجه، تعداد رفت‌وبرگشت‌ها کم می‌شه.

```ts
const rows = await orders
  .createQueryBuilder("o")
  .leftJoin("o.customer", "c")
  .select(["o.id AS id", "c.name AS customer"])
  .where("o.status = :s", { s: "paid" })
  .getRawMany();
```

**Follow-up** Lazy Loading، QueryBuilder، Join Explosion، DataLoader و Pagination.

### 022. How do you reserve the last item safely in a TypeORM transaction?

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

اگر موجودی رو بخوانم و بعد کم کنم، دو خریدار ممکنه هر دو عدد یک رو ببینند. شرط stock > 0 رو داخل خود UPDATE می‌ذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو رو می‌سازم تا خطای درج، کاهش موجودی رو هم برگرداند.

**Example** در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId Unique Constraint دارد تا تکرار همان درخواست دوباره اثر نگذارد.

```ts
await ds.transaction(async (em) => {
  const r = await em
    .createQueryBuilder()
    .update(Product)
    .set({ stock: () => "stock - 1" })
    .where("id = :id AND stock > 0", { id })
    .execute();
  if (r.affected !== 1) throw new Error("sold out");
  await em.insert(Reservation, { productId: id, requestId });
});
```

**Follow-up questions**

- [027. When do you need a TypeORM QueryRunner?](topics/02-orm.md#027-when-do-you-need-a-typeorm-queryrunner) · چه وقت QueryRunner لازم است؟
- [249. Repository boundaries — Can one local transaction span two DataSources?](topics/02-orm.md#249-repository-boundaries--can-one-local-transaction-span-two-datasources) · آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

### 023. When do you use migrate dev, migrate deploy or db push in Prisma?

در Prisma فرق migrate dev و deploy و db push چیست؟

در Prisma برای محیط Development از prisma migrate dev استفاده می‌کنم تا تغییرات Schema به فایل Migration تبدیل و روی دیتابیس توسعه اعمال بشن. فایل Migration رو بازبینی و همراه کد Commit می‌کنم. در محیط Staging و Production از prisma migrate deploy در CI/CD Pipeline استفاده می‌کنم تا فقط Migrationهای Pending اجرا بشن. دستور prisma db push رو برای Prototyping یا محیط‌های آزمایشی موقت استفاده می‌کنم، چون Schema دیتابیس رو مستقیماً تغییر می‌ده و Migration History ایجاد نمی‌کنه.

**Example** برای اضافه کردن sku یکتا، ابتدا داده‌های تکراری رو پیدا می‌کنم و SQL تولیدی رو بازبینی می‌کنم. فایل migration رو با کد commit می‌کنم. تولید Prisma Client رو در build جداگانه انجام می‌دم.

```bash
npx prisma migrate dev --name add_sku --create-only
# Review migration.sql, then apply in development
npx prisma migrate dev
npx prisma generate
# Release job
npx prisma migrate deploy
```

**Follow-up questions**

- [153. How do you recover from a Prisma migration blocked by duplicate emails?](topics/02-orm.md#153-how-do-you-recover-from-a-prisma-migration-blocked-by-duplicate-emails) · وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟
- [306. Prisma failures — How do you handle P2002?](topics/02-orm.md#306-prisma-failures--how-do-you-handle-p2002) · با خطای P2002 در Prisma چه کنیم؟

### 024. When should you use optimistic or pessimistic locking?

قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

برای ویرایش پروفایل احتمال تعارض کم است. در UPDATE نسخهٔ قبلی رو شرط می‌ذارم و اگر ردیفی تغییر نکرد به کاربر خبر می‌دم. این حالت خوش‌بینانه است. وقتی برای تصمیم‌گیری باید چند مقدار رو بخوانم و همان لحظه تغییر بدهم، در یک تراکنش کوتاه Pessimistic Locking می‌گیرم.

**Example** دو کاربر نسخهٔ ۷ رو باز کرده‌اند. اولی به ۸ می‌رساند، دومی صفر ردیف می‌گیره و باید داده رو تازه کند. داشتن ستون version به‌تنهایی جای شرط UPDATE رو نمی‌گیره.

```sql
UPDATE profile SET name = $1, version = version + 1
WHERE id = $2 AND version = $3 RETURNING version;
```

**Follow-up questions**

- [022. How do you reserve the last item safely in a TypeORM transaction?](topics/02-orm.md#022-how-do-you-reserve-the-last-item-safely-in-a-typeorm-transaction-) · تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟
- [027. When do you need a TypeORM QueryRunner?](topics/02-orm.md#027-when-do-you-need-a-typeorm-queryrunner) · چه وقت QueryRunner لازم است؟

### 025. How do migration:create, migration:generate and rollback work?

فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟

در TypeORM تفاوت اصلی migration:create و migration:generate در نحوه تولید Migration هست. دستور migration:create یک فایل Migration خالی با متدهای up و down ایجاد می‌کنه که باید تغییرات موردنظر رو به‌صورت دستی داخل اون بنویسم. اما migration:generate براساس اختلاف بین Entityها و Schema فعلی دیتابیس، دستورات لازم رو به‌صورت خودکار تولید می‌کنه. معمولاً برای تغییرات ساده Schema از generate و برای Data Migration، Backfill یا تغییراتی که نیاز به کنترل دقیق SQL و نحوه Lock شدن جدول دارن، از create استفاده می‌کنم. در هر دو حالت قبل از اجرا، متدهای up و down رو بررسی و تست می‌کنم. اگر Migration اشتباه باشه و هنوز در محیط مشترک اجرا نشده باشه، اون رو اصلاح می‌کنم. اگر اجرا شده باشه، بسته به شرایط می‌تونم با migration:revert متد down آخرین Migration اجراشده رو اجرا کنم. اما در Production، اگر Revert باعث از دست رفتن داده یا ناسازگاری با نسخه فعلی برنامه بشه، ترجیح می‌دم یک Migration اصلاحی جدید ایجاد کنم و از رویکرد Roll Forward استفاده کنم. همچنین Migrationهایی که قبلاً در محیط‌های مشترک اجرا شدن رو تغییر نمی‌دم تا تاریخچه تغییرات دیتابیس بین محیط‌ها سازگار باقی بمونه.

**Example** فرض کن قراره ستون trackingCode رو به جدول Orders اضافه کنم. برای تغییر ساده Schema از migration:generate و برای انتقال داده از جدول Shipments با منطق اختصاصی از migration:create استفاده می‌کنم. اگر بعد از Deployment نوع داده اشتباه باشه و Revert باعث از دست رفتن اطلاعات بشه، با یک Migration اصلاحی و رویکرد Roll Forward مشکل رو برطرف می‌کنم.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

**Follow-up questions**

- [019. How do you generate, run and revert a TypeORM migration?](topics/02-orm.md#019-how-do-you-generate-run-and-revert-a-typeorm-migration-) · چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟
- [274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?](topics/02-orm.md#274-migration-deployment--why-can-create-index-concurrently-fail-inside-typeorm) · چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

### 027. When do you need a TypeORM QueryRunner?

چه وقت QueryRunner لازم است؟

وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشه QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال رو پس می‌دم. برای کار معمولی همان callback تراکنش خواناتر است. همه Queryهای داخل تراکنش باید از queryRunner.manager استفاده کنند؛ استفاده از Repository عمومی ممکن است عملیات را بیرون تراکنش ثبت کند. چرخه connect، startTransaction، commit/rollback و release را با finally کنترل می‌کنم.

**Example** برای عملیات ساده callback تراکنش کوتاه‌تر است. در این مثال دو درج باید با هم موفق شوند. فراموشی release می‌تونه pool رو تمام کند.

```ts
const qr = ds.createQueryRunner();
await qr.connect();
try {
  await qr.startTransaction();
  await qr.manager.insert(Order, order);
  await qr.manager.insert(Outbox, event);
  await qr.commitTransaction();
} catch (err) {
  if (qr.isTransactionActive) await qr.rollbackTransaction();
  throw err;
} finally {
  await qr.release();
}
```

**Follow-up questions**

- [022. How do you reserve the last item safely in a TypeORM transaction?](topics/02-orm.md#022-how-do-you-reserve-the-last-item-safely-in-a-typeorm-transaction-) · تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟
- [024. When should you use optimistic or pessimistic locking?](topics/02-orm.md#024-when-should-you-use-optimistic-or-pessimistic-locking-) · قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

### 028. Which side of a one-to-many relation owns the foreign key?

رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟

Foreign Key روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کنه. سمت OneToMany در Order کمک می‌کنه از روی سفارش به اقلامش برسیم. ManyToOne سمت مالک است چون هر Item به یک Order ارجاع دارد؛ JoinColumn نام Foreign Key را تعیین می‌کند و روی آن Index متناسب با Query بررسی می‌شود. OneToMany سمت معکوس رابطه است.

**Example** وقتی رابطهٔ چندبه‌چند از محصول به سفارش تعداد و قیمت زمان خرید دارد، OrderItem رو Entity مستقل می‌گیرم تا تغییر قیمت فردا فاکتور دیروز رو عوض نکند.

**Follow-up questions**

- [259. Relation ownership — Which side owns a one-to-one relation?](topics/02-orm.md#259-relation-ownership--which-side-owns-a-one-to-one-relation) · کدام سمت رابطه OneToOne مالک کلید خارجی است؟
- [251. Relation loading — What is lazy loading?](topics/02-orm.md#251-relation-loading--what-is-lazy-loading) · Lazy Loading چیست؟

### 153. How do you recover from a Prisma migration blocked by duplicate emails?

وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟

ابتدا مرحلهٔ شکست و تغییرات واقعاً اعمال‌شده رو با migration و schema مقایسه می‌کنم. تکراری‌ها رو با قاعدهٔ کسب‌وکار رفع می‌کنم. سپس یا مراحل ناقص رو برمی‌گردانم و دوباره اجرا می‌کنم یا تغییرات رو دستی تا وضعیت مطلوب کامل می‌کنم.

**Example** در Prisma، گزینهٔ --rolled-back در migrate resolve تاریخچه رو برای اجرای دوباره اصلاح می‌کنه و خودش DDL رو برنمی‌گرداند. --applied فقط پس از تطبیق کامل ساختار مناسبه. در مثال زیر قبل از ایجاد UNIQUE، برای هر ایمیل چندحسابی مالک معتبر تعیین می‌شه. بعد از اصلاح، نتیجهٔ Query باید خالی باشه.

```sql
SELECT email,COUNT(*) FROM users WHERE email IS NOT NULL
GROUP BY email HAVING COUNT(*)>1;
```

**Follow-up questions**

- [023. When do you use migrate dev, migrate deploy or db push in Prisma?](topics/02-orm.md#023-when-do-you-use-migrate-dev-migrate-deploy-or-db-push-in-prisma-) · در Prisma فرق migrate dev و deploy و db push چیست؟
- [306. Prisma failures — How do you handle P2002?](topics/02-orm.md#306-prisma-failures--how-do-you-handle-p2002) · با خطای P2002 در Prisma چه کنیم؟

## [Algorithms and Data Structures](topics/03-algorithms.md)

### 033. How do you implement binary search on a sorted array?

جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.

Binary Search برای آرایه‌ای که بر اساس همان Comparator مرتب شده استفاده می‌شود. دو اندیس left و right را روی بازه بسته نگه می‌دارم و عنصر mid را با هدف مقایسه می‌کنم. اگر برابر باشد پاسخ اندیس mid است؛ اگر مقدار هدف بزرگ‌تر از عنصر میانی باشد همه اندیس‌های سمت چپ و خود mid حذف می‌شوند و left=mid+1 می‌شود. برای مقدار کوچک‌تر right=mid-1 است. با این ناوردا در صورت وجود هدف، همیشه داخل بازه باقی می‌ماند و اندازه بازه هر بار حدود نصف می‌شود. زمان O(log n) و حافظه نسخه حلقه‌ای O(1) است. برای آرایه خالی یا هدف ناموجود -1 برمی‌گردانم؛ برای یافتن اولین تکرار باید Lower Bound استفاده شود.

**Example** در [2,5,8,12,16] با هدف ۱۲، اول mid=2 مقدار 8، سپس بازه [3,4] و mid=3 مقدار 12 بررسی می‌شود. نتیجه اندیس 3 است.

```js
function binary(a,x) {
  let l=0, r=a.length-1
  while(l<=r){
    const m=l+Math.floor((r-l)/2)
    if(a[m]===x) return m
    if(a[m]<x) l=m+1
    else r=m-1
  }
  return -1
}
```

**Follow-up questions**

- [039. How do you search a rotated sorted array in logarithmic time?](topics/03-algorithms.md#039-how-do-you-search-a-rotated-sorted-array-in-logarithmic-time-) · در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.
- [321. How do you find the insertion position in a sorted array?](topics/03-algorithms.md#321-how-do-you-find-the-insertion-position-in-a-sorted-array) · چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

### 034. Should you sort an array before searching it?

آرایه نامرتب است، برای سرچ اول مرتب کنیم؟

برای یک جست‌وجو روی Array نامرتب، Linear Search با زمان O(n) و فضای O(1) معمولاً ارزان‌تر از Sort مقایسه‌ای با زمان O(n log n) است. اگر q جست‌وجوی دقیق یا Range Query داشته باشم، یک بار Sort و سپس Binary Search هزینه O(n log n + q log n) ایجاد می‌کند، در حالی که پیمایش تکراری O(nq) است. اگر فقط membership یا Lookup دقیق نیاز باشد، HashSet یا Map با ساخت مورد انتظار O(n)، Lookup مورد انتظار O(1) و فضای O(n) مناسب‌تر است. داده مرتب برای بازه، نزدیک‌ترین مقدار، ترتیب خروجی و حافظه محدود ارزش دارد. هزینه Updateهای بعدی و نیاز به حفظ اندیس اصلی را هم در انتخاب لحاظ می‌کنم.

**Example** برای ۱۰هزار کد روی یک میلیون رکورد اگر فقط وجود کدها مهم است از Set استفاده می‌کنم؛ اگر بازه قیمت یا ترتیب نیاز باشد، Array مرتب و Binary Search مناسب‌تر است.

**Follow-up questions**

- [033. How do you implement binary search on a sorted array?](topics/03-algorithms.md#033-how-do-you-implement-binary-search-on-a-sorted-array-) · جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.
- [039. How do you search a rotated sorted array in logarithmic time?](topics/03-algorithms.md#039-how-do-you-search-a-rotated-sorted-array-in-logarithmic-time-) · در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

### 035. How do you sort numbers and use multiple sort keys in JavaScript?

مرتب‌سازی عددی و چندمعیاره در JavaScript چطور است؟

Array.sort در JavaScript به‌صورت پیش‌فرض مقادیر را به رشته تبدیل و مقایسه می‌کند، بنابراین ترتیب عددی لزوماً درست نیست. برای اعداد صعودی Comparator برابر a-b و برای نزولی b-a است. Comparator باید علامت منفی، صفر یا مثبت سازگار برگرداند و رابطه مقایسه Transitive باشد. در چند کلید، ابتدا معیار اصلی و در تساوی معیار دوم را اعمال می‌کنم. sort ورودی را تغییر می‌دهد؛ برای حفظ آن کپی یا toSorted در Runtime پشتیبان استفاده می‌کنم. Sort استاندارد JavaScript پایدار است، اما الگوریتم یا پیچیدگی دقیق مشخص نمی‌کند؛ در تحلیل معمول مرتب‌سازی مقایسه‌ای انتظار O(n log n) را لحاظ می‌کنم.

**Example** [10,2,1] با مرتب‌سازی عددی به [1,2,10] تبدیل می‌شود. در لیست سفارش ابتدا score نزولی و با تساوی id صعودی مقایسه می‌شود تا ترتیب قابل پیش‌بینی باشد.

```js
const nums = [10,2,1]
const sorted = [...nums].sort((a,b)=>a-b) // [1,2,10]
const rank = rows => [...rows].sort((a,b)=>b.score-a.score || a.id-b.id)
```

**Follow-up questions**

- [037. How do quicksort, merge sort and heapsort compare?](topics/03-algorithms.md#037-how-do-quicksort-merge-sort-and-heapsort-compare-) · Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.
- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) · ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

### 036. How do you find the first and last occurrence of a value?

اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

برای یافتن اولین و آخرین وقوع در Array مرتب، دو جست‌وجوی مرزی انجام می‌دهم. Lower Bound اولین اندیسی است که مقدار آن بزرگ‌تر یا مساوی x باشد و Upper Bound اولین اندیسی که مقدارش بزرگ‌تر از x است. بازه جست‌وجو را نیمه‌باز [left,right) نگه می‌دارم تا جواب بتواند n هم باشد. اگر Lower Bound و Upper Bound برابر شوند، هیچ وقوعی نداریم و -1,-1 برمی‌گردانم؛ در غیر این صورت بازه جواب از Lower Bound تا Upper Bound−1 است. تعداد وقوع هم تفاضل همین دو مرز است. زمان کل O(log n) و فضای O(1) است، حتی اگر هدف بارها تکرار شده باشد.

**Example** در [1,2,2,2,4] و x=2، Lower Bound=1 و Upper Bound=4 است. اولین اندیس 1، آخرین اندیس 3 و تعداد تکرار 3 می‌شود.

```js
function bound(a,x,upper=false){
  let l=0,r=a.length
  while(l<r){
    const m=Math.floor((l+r)/2)
    if(a[m]<x || (upper && a[m]===x)) l=m+1
    else r=m
  }
  return l
}
function range(a,x){
  const i=bound(a,x), j=bound(a,x,true)
  return i===j ? [-1,-1] : [i,j-1]
}
```

**Follow-up questions**

- [322. How do you find the last value below a threshold?](topics/03-algorithms.md#322-how-do-you-find-the-last-value-below-a-threshold) · چطور آخرین مقدار کوچک‌تر از یک آستانه را پیدا کنیم؟
- [321. How do you find the insertion position in a sorted array?](topics/03-algorithms.md#321-how-do-you-find-the-insertion-position-in-a-sorted-array) · چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

### 037. How do quicksort, merge sort and heapsort compare?

Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

Merge Sort آرایه را نصف و قسمت‌های مرتب را ادغام می‌کند. زمان آن در بهترین، میانگین و بدترین حالت O(n log n) است و برای پیاده‌سازی معمول روی Array به O(n) بافر نیاز دارد. Heap Sort ابتدا Max Heap می‌سازد و سپس ریشه را به انتهای بخش نامرتب می‌برد؛ زمان بدترین حالت O(n log n) و فضای اضافی نسخه In-place برابر O(1) است ولی معمولاً پایدار نیست. Quick Sort با Partition حول Pivot کار می‌کند، زمان مورد انتظار با Pivot تصادفی O(n log n) و بدترین حالت O(n²) است. نسخه In-place با Recursion معمولاً فضای پشته مورد انتظار O(log n) و بدترین O(n) دارد. Merge Sort پایدار، Quick Sort دارای Locality مناسب و Heap Sort دارای تضمین زمانی و فضای کم است.

**Example** برای مرتب‌سازی گزارش روی چند کلید مساوی از Stable Merge Sort و برای حافظه محدود با تضمین بدترین حالت از Heap Sort استفاده می‌کنم. برای داده RAM و Pivot مناسب Quick Sort اغلب سریع است.

**Follow-up questions**

- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) · ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟
- [042. How do you implement quicksort without Array.sort?](topics/03-algorithms.md#042-how-do-you-implement-quicksort-without-arraysort) · Quick Sort را بدون sort پیاده کنید.

### 038. How do you merge sorted arrays and implement merge sort?

ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

برای Merge دو Array مرتب با اندازه m و n، دو اشاره‌گر به ابتدای آن‌ها می‌گذارم و در هر مرحله کوچک‌ترین مقدار فعلی را وارد خروجی و اشاره‌گر همان طرف را جلو می‌برم. پس از اتمام یکی، باقی‌مانده طرف دیگر را یکجا اضافه می‌کنم. Invariant این است که خروجی همیشه مرتب و شامل کوچک‌ترین عناصر مصرف‌شده است. زمان Merge برابر O(m+n) و فضای خروجی O(m+n) است. Merge Sort داده را تا زیرآرایه‌های تک‌عضوی تقسیم و در هر سطح Merge خطی انجام می‌دهد؛ عمق O(log n)، زمان O(n log n) و اوج حافظه نسخه با بافر O(n) است. در تساوی ابتدا عنصر چپ انتخاب می‌شود تا پایداری حفظ شود.

**Example** ادغام [1,4] و [2,3] با مقایسه 1 و 2 شروع می‌شود و نتیجه [1,2,3,4] است. آرایه خالی بدون مقایسه اضافی به طرف دیگر Merge می‌شود.

```js
function merge(a,b){
  const out=[]
  let i=0,j=0
  while(i<a.length && j<b.length)
    out.push(a[i]<=b[j]?a[i++]:b[j++])
  return out.concat(a.slice(i),b.slice(j))
}
function mergeSort(a){
  if(a.length<2) return a.slice()
  const m=Math.floor(a.length/2)
  return merge(mergeSort(a.slice(0,m)), mergeSort(a.slice(m)))
}
```

**Follow-up questions**

- [037. How do quicksort, merge sort and heapsort compare?](topics/03-algorithms.md#037-how-do-quicksort-merge-sort-and-heapsort-compare-) · Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.
- [042. How do you implement quicksort without Array.sort?](topics/03-algorithms.md#042-how-do-you-implement-quicksort-without-arraysort) · Quick Sort را بدون sort پیاده کنید.

### 039. How do you search a rotated sorted array in logarithmic time?

در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

در آرایه مرتب صعودی چرخیده با عناصر یکتا، در هر بازه حداقل یکی از نیمه‌ها مرتب است. اگر a[left] <= a[mid]، نیمه چپ مرتب است و با مقایسه هدف با حدود آن تصمیم می‌گیرم کدام نیمه حذف شود؛ در غیر این صورت نیمه راست مرتب است. ابتدا برابری mid و هدف را بررسی می‌کنم. با حذف تقریباً نصف بازه در هر مرحله، زمان O(log n) و فضای O(1) است. اگر مقدار تکراری مجاز باشد، حالت a[left]=a[mid]=a[right] می‌تواند تشخیص نیمه مرتب را مبهم کند و نیاز به کوچک کردن تدریجی مرزها داشته باشد؛ در بدترین حالت زمان O(n) می‌شود. نسخه نمونه برای عناصر یکتا نوشته شده است.

**Example** در [4,5,6,7,0,1,2] با هدف صفر، نیمه چپ تا 7 مرتب است ولی صفر در آن قرار ندارد؛ بنابراین به نیمه راست می‌روم و اندیس 4 را پیدا می‌کنم.

```js
function rotated(a,x){
  let l=0,r=a.length-1
  while(l<=r){
    const m=Math.floor((l+r)/2)
    if(a[m]===x) return m
    if(a[l]<=a[m]){
      if(a[l]<=x && x<a[m]) r=m-1
      else l=m+1
    } else if(a[m]<x && x<=a[r]) l=m+1
    else r=m-1
  }
  return -1
}
```

**Follow-up questions**

- [033. How do you implement binary search on a sorted array?](topics/03-algorithms.md#033-how-do-you-implement-binary-search-on-a-sorted-array-) · جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.
- [321. How do you find the insertion position in a sorted array?](topics/03-algorithms.md#321-how-do-you-find-the-insertion-position-in-a-sorted-array) · چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟

### 040. How do you find the top 10 values in a stream?

ده مقدار بزرگ‌تر از جریان چند میلیون عدد را چگونه نگه داریم؟

برای پیدا کردن K مقدار بزرگ از Stream، یک Min Heap با حداکثر K عضو نگه می‌دارم. تا پر شدن Heap، هر عدد را درج می‌کنم. پس از آن ریشه کوچک‌ترین عضو Top K فعلی است و هر ورودی کوچک‌تر یا مساوی آن نمی‌تواند مجموعه برتر را تغییر دهد. اگر ورودی بزرگ‌تر باشد، ریشه را حذف و مقدار جدید را درج می‌کنم. هر درج یا حذف O(log K)، مجموع زمان O(n log(K+1)) و فضای O(K) است. اگر خروجی باید مرتب باشد، فقط K عضو نهایی را مرتب می‌کنم. برای K=0 خروجی خالی است و اگر کمتر از K مقدار برسد همه آن‌ها خروجی‌اند.

**Example** برای [5,1,9,7,2] و K=3، ابتدا Heap شامل 1،5،9 است. 7 جای 1 را می‌گیرد و 2 رد می‌شود؛ Top 3 نهایی 9،7،5 است.

```js
class AlgoHeap {
  constructor(compare = (a, b) => a - b) {
    this.items = [];
    this.compare = compare;
  }
  get size() { return this.items.length; }
  peek() { return this.items[0]; }

  push(value) {
    const a = this.items;
    a.push(value);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.compare(a[p], a[i]) <= 0) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  pop() {
    const a = this.items;
    if (!a.length) return undefined;
    const root = a[0], tail = a.pop();
    if (!a.length) return root;
    a[0] = tail;
    let i = 0;
    while (true) {
      const left = 2 * i + 1, right = left + 1;
      let best = i;
      if (left < a.length && this.compare(a[left], a[best]) < 0) best = left;
      if (right < a.length && this.compare(a[right], a[best]) < 0) best = right;
      if (best === i) break;
      [a[i], a[best]] = [a[best], a[i]];
      i = best;
    }
    return root;
  }
}

function topKValues(values, k) {
  if (!Number.isInteger(k) || k < 0) throw new RangeError("Invalid k");
  if (k === 0) return [];
  const heap = new AlgoHeap();
  for (const value of values) {
    if (heap.size < k) heap.push(value);
    else if (value > heap.peek()) {
      heap.pop();
      heap.push(value);
    }
  }
  const result = [];
  while (heap.size) result.push(heap.pop());
  return result.reverse();
}
```

**Follow-up questions**

- [401. How do you maintain the running median?](topics/03-algorithms.md#401-how-do-you-maintain-the-running-median) · چطور میانه اعداد یک جریان پیوسته را نگه داریم؟

### 041. How do you merge overlapping intervals?

بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟

برای ادغام Intervalها ابتدا آن‌ها را براساس Start مرتب می‌کنم. سپس آخرین بازه Mergeشده را نگه می‌دارم. در بازه بسته، اگر Start بعدی <= End فعلی باشد دو بازه هم‌پوشانی یا تلاقی دارند و End جدید برابر Max دو End است. در غیر این صورت بازه قبلی را نهایی و بازه جدید را اضافه می‌کنم. مرتب بودن Startها تضمین می‌کند لازم نیست به بازه‌های قبلی برگردم. زمان O(n log n) و فضای خروجی O(n) است؛ اگر ورودی از قبل مرتب باشد Sweep فقط O(n) است. برای بازه‌های نیمه‌باز [s,e) قانون تداخل Start < End است مگر اینکه بخواهم بازه‌های متصل را هم یکی کنم.

**Example** [1,6] و [2,3] و [5,8] با Merge به [1,8] تبدیل می‌شوند. در نیمه‌باز [1,2) و [2,3) جلسه‌ها تداخل واقعی ندارند.

```js
function intervals(rows){
  const out=[]
  for(const [s,e] of [...rows].sort((a,b)=>a[0]-b[0])){
    const last=out.at(-1)
    if(last && s<=last[1]) last[1]=Math.max(last[1],e)
    else out.push([s,e])
  }
  return out
}
```

**Follow-up questions**

- [360. How do you detect overlapping meetings?](topics/03-algorithms.md#360-how-do-you-detect-overlapping-meetings) · چطور تداخل بازه‌های زمانی جلسه‌ها را تشخیص دهیم؟
- [362. How do you maximize the number of non-overlapping jobs?](topics/03-algorithms.md#362-how-do-you-maximize-the-number-of-non-overlapping-jobs) · چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟

### 154. Why can sorted search results skip or repeat items between pages?

در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟

وقتی Pagination براساس Sort Key غیر یکتا، مانند قیمت یا Score، انجام شود ترتیب آیتم‌های مساوی ممکن است بین درخواست‌ها تغییر کند. برای ترتیب Total Order یک Tie-breaker یکتا مانند id اضافه می‌کنم و Cursor را با تمام مقادیر Sort آخرین آیتم می‌سازم. در Cursor/Keyset Pagination صفحه بعد با مقایسه ترتیب ترکیبی از همان موقعیت ادامه می‌یابد، برخلاف Offset که Insert/Delete قبل از صفحه می‌تواند جابه‌جایی ایجاد کند. اگر داده یا Score بین صفحات تغییر کند، ترتیب یکتا به‌تنهایی Snapshot ثابت ایجاد نمی‌کند؛ در Elasticsearch برای سازگاری نتیجه از Point-in-Time و search_after مطابق قرارداد استفاده می‌کنم. Query و Sort باید در صفحات ثابت باشند و اگر PIT استفاده می‌شود، شناسه تازه PIT و همه Sort Valueهای برگشتی از جمله Tie-breaker خودکار _shard_doc را در درخواست بعدی رعایت می‌کنم. Index روی کلیدهای Sort و نگه‌داشتن نسخه Cursor در طراحی مهم است.

**Example** ترتیب (price,id) برابر (100,7)، (100,9)، (120,2) است. پس از (100,7)، شرط price>100 کالای 9 را از دست می‌دهد؛ Cursor شامل 100 و 7 آن را در صفحه بعد نگه می‌دارد.

**Follow-up questions**

- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) · ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟
- [331. How do you sort a million integers between 0 and 100?](topics/03-algorithms.md#331-how-do-you-sort-a-million-integers-between-0-and-100) · چطور یک میلیون عدد صحیح بین صفر و صد را مرتب کنیم؟

## [Web Services and WebSockets](topics/04-web.md)

### 051. When should you use WebSocket, HTTP, SSE or long polling?

WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

برای ثبت سفارش یک درخواست HTTP کافیه. اگر فقط درصد پیشرفت رو از سرور می‌خوام SSE ساده است. برای چت که هر دو طرف مرتب پیام می‌فرستند WebSocket می‌خوام. در Long Polling سرور درخواست رو تا رسیدن خبر یا اتمام مهلت باز نگه می‌دارد و کلاینت دوباره درخواست می‌زند.

**Example** برای چت و تایپ زنده WebSocket، برای درصد پیشرفت خروجی اکسل SSE و برای ثبت درخواست ساخت خروجی POST مناسبه. در SSE با شناسهٔ رخداد و نگهداری تاریخچه می‌شه بعد از قطع از Last-Event-ID ادامه داد.

**Follow-up questions**

- [468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?](topics/04-web.md#468-websocket-lifecycle--how-does-the-http11-handshake-complete) · Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟
- [057. What is the difference between a socket, WebSocket and Socket.IO?](topics/04-web.md#057-what-is-the-difference-between-a-socket-websocket-and-socketio) · تفاوت socket و WebSocket و Socket.IO چیست؟

### 052. How do you scale Socket.IO across multiple pods?

چطور Socket.IO را روی چند Pod اجرا کنیم؟

در Socket.IO هر Pod فقط Connectionهای محلی خودش رو در اختیار داره. برای اینکه Broadcast یا Room Event به Clientهای متصل به سایر Podها هم برسه، از Adapter مشترک مثل Redis Adapter استفاده می‌کنم. اگر HTTP Long-polling فعاله، Sticky Session هم برای مسیریابی درخواست‌های یک Session به نمونه درست لازمه.

**Example** اگر کاربر A روی Pod اول و کاربر B روی Pod دوم متصل باشه، بدون Adapter پیام Room ممکنه فقط به A برسه. Redis Adapter انتشار بین نمونه‌ها رو هماهنگ می‌کنه. برای پیام‌های از دست‌رفته در زمان قطع اتصال، پیام رو در دیتابیس ذخیره می‌کنم.

**Follow-up** WebSocket-only transport، Redis Adapter، Sticky Session، Reconnect و Delivery Guarantee.

### 053. How does an idempotency key prevent a duplicate charge after a timeout?

پرداخت انجام شده ولی پاسخ POST گم شده، چطور جلوی برداشت دوم را می‌گیرید؟

Idempotency Key برای عملیات اثرگذار مثل پرداخت به ما اجازه می‌ده Retryهای مربوط به یک Intent رو با هم مرتبط کنیم. سرور ترکیب کاربر و کلید رو با Payload معتبر و نتیجه ماندگار نگه می‌داره. اگر Request قبلی موفق شده باشه، تلاش دوباره نتیجه همون عملیات رو می‌گیره. اگر نتیجه هنوز نامعلومه، اول با مرجع قبلی وضعیت رو تطبیق می‌دیم.

**Example** Client برای پرداخت سفارش ۴۲ یک Idempotency-Key تولید می‌کنه. اگه بعد از Commit پرداخت Response گم شد، دوباره با همون Key درخواست می‌فرسته و نباید برداشت دوم ایجاد بشه.

```http
POST /payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: invoice-82-attempt-1

{"invoiceId":82,"amount":45000,"currency":"IRR"}
```

**Follow-up** Unique Constraint، Race Condition، TTL رکورد Idempotency و Payload Conflict.

### 054. REST, GraphQL, gRPC or SOAP for an order service?

برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟

برای API عمومی سفارش معمولاً REST کافیه. اگر کلاینت‌ها ترکیب‌های متفاوتی از اطلاعات می‌خواهند GraphQL رو بررسی می‌کنم. بین دو سرویس داخلی با قرارداد مشخص و نیاز به streaming، gRPC مناسبه. برای اتصال به بانکی که WSDL داده، از SOAP استفاده می‌کنم.

**Example** برای صفحهٔ موبایل با سفارش و آدرس و اقلام، GraphQL تعداد رفت‌وبرگشت رو کم می‌کنه اما هزینهٔ resolver و N+1 رو باید محدود کرد. برای بانک دارای WSDL همان SOAP و برای ارتباط داخلی پرتعداد gRPC رو با تست تأخیر ارزیابی می‌کنم.

**Follow-up questions**

- [064. What makes a REST API stateless?](topics/04-web.md#064-what-makes-a-rest-api-stateless) · چرا REST را stateless می‌نامند؟
- [402. REST resource design — How should a create endpoint respond?](topics/04-web.md#402-rest-resource-design--how-should-a-create-endpoint-respond) · Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟

### 055. How would you design an API for a two-minute report job?

یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

لازم نیست اتصال کاربر رو دو دقیقه باز نگه دارم. درخواست رو ثبت می‌کنم و با 202 و آدرس پیگیری برمی‌گردانم. یک worker گزارش رو می‌سازد. کاربر با GET همان آدرس می‌بیند گزارش در صف است، تمام شده یا خطا خورده.

**Example** اگر پس از ثبت کار صف قطع شود، Outbox یا اسکن کارهای pending لازم است. با همان کلید درخواست job تکراری نمی‌سازم. مالکیت گزارش در هر GET کنترل و لینک دانلود زمان‌دار می‌شه.

```http
HTTP/1.1 202 Accepted
Location: /jobs/42
Retry-After: 5
Content-Type: application/json

{"id":42,"status":"queued"}
```

**Follow-up questions**

- [063. How do you evolve an API without breaking older clients?](topics/04-web.md#063-how-do-you-evolve-an-api-without-breaking-older-clients) · چگونه API را بدون شکستن کلاینت قدیمی تغییر می‌دهید؟
- [483. API gateway — What belongs in a gateway?](topics/04-web.md#483-api-gateway--what-belongs-in-a-gateway) · چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

### 056. How do you process payment webhooks reliably?

چطور Webhook درگاه را مطمئن دریافت می‌کنید؟

ابتدا اصالت پیام رو طبق مستند درگاه بررسی می‌کنم. شناسهٔ رویداد رو یکتا ذخیره می‌کنم و بعد پاسخ موفق می‌دم. قبل از تغییر وضعیت سفارش، مبلغ، مرجع و نتیجه رو با بانک تطبیق می‌دم. رسیدن دوبارهٔ همان پیام نباید باعث دو بار ارسال کالا شود.

**Example** اگر paid دوبار و pending دیرتر رسید، سفارش نباید دوبار ارسال شود یا به عقب برگردد. با جدول گذار وضعیت و Unique Constraint اثر این رو کنترل می‌کنم. در صورت شکست ذخیره‌سازی، موفقیت کاذب نمی‌دم.

**Follow-up questions**

- [055. How would you design an API for a two-minute report job?](topics/04-web.md#055-how-would-you-design-an-api-for-a-two-minute-report-job-) · یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.
- [062. How do you paginate a changing list of orders?](topics/04-web.md#062-how-do-you-paginate-a-changing-list-of-orders) · صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟

### 057. What is the difference between a socket, WebSocket and Socket.IO?

تفاوت socket و WebSocket و Socket.IO چیست؟

سوکت نقطهٔ ارتباط برنامه با شبکه است. WebSocket پروتکل تبادل دوطرفهٔ پیام روی یک اتصال ماندگار است. Socket.IO روی این ارتباط امکاناتی مثل room، رویداد و اتصال مجدد می‌ده و پروتکل خودش رو دارد. برای همین کلاینت خام WebSocket مستقیماً با آن کار نمی‌کنه.

**Example** کلاینت خام WebSocket مستقیماً با سرور Socket.IO سازگار نیست. در اتصال کلاسیک HTTP/1.1، WebSocket با درخواست Upgrade و پاسخ 101 شروع می‌شه.

**Follow-up questions**

- [052. How do you scale Socket.IO across multiple pods?](topics/04-web.md#052-how-do-you-scale-socketio-across-multiple-pods-) · چطور Socket.IO را روی چند Pod اجرا کنیم؟
- [051. When should you use WebSocket, HTTP, SSE or long polling?](topics/04-web.md#051-when-should-you-use-websocket-http-sse-or-long-polling-) · WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

### 059. Which HTTP methods are idempotent?

GET و POST و PUT و PATCH و DELETE کدام idempotent هستند؟

معیار idempotent بودن اثر نهایی چند درخواست یکسان است. GET و PUT و DELETE این ویژگی رو طبق معنای HTTP دارند. POST و PATCH الزاماً ندارند. مثلاً «تعداد رو ۳ کن» با تکرار تغییری نمی‌کنه ولی «۳ تا اضافه کن» هر بار نتیجه رو عوض می‌کنه.

**Example** تنظیم تعداد به ۳ می‌تونه PATCH تکرارپذیر باشه، افزودن ۳ نیست. اولین DELETE ممکنه 204 و دومی 404 بدهد اما وضعیت نهایی یکی است.

**Follow-up questions**

- [054. REST, GraphQL, gRPC or SOAP for an order service?](topics/04-web.md#054-rest-graphql-grpc-or-soap-for-an-order-service-) · برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟
- [064. What makes a REST API stateless?](topics/04-web.md#064-what-makes-a-rest-api-stateless) · چرا REST را stateless می‌نامند؟

### 060. When should an API return 400, 401, 403, 409, 422 or 429?

چه زمانی 400 یا 401 یا 403 یا 409 یا 422 یا 429 برگردانیم؟

اگر JSON خراب باشه 400، اگر هویت معتبر نباشه 401 و اگر کاربر شناخته‌شده مجوز نداشته باشه 403 می‌دم. تداخل با وضعیت فعلی مثل ایمیل تکراری 409 است. برای ورودی قابل خواندن با معنای نامعتبر 422 و برای عبور از سقف درخواست 429 مناسبه.

**Example** مثال ثبت کاربر با ایمیل تکراری 409 است. خرابی داخلی 500، پاسخ نامعتبر upstream در gateway کد 502، عدم آمادگی موقت 503 و timeout در gateway کد 504 می‌ده.

**Follow-up questions**

- [438. API retries — Which failures are retry candidates?](topics/04-web.md#438-api-retries--which-failures-are-retry-candidates) · کدام خطاهای API قابل Retry هستند؟
- [439. API retries — What should Retry-After contain?](topics/04-web.md#439-api-retries--what-should-retry-after-contain) · هدر Retry-After چه محتوایی داشته باشد؟

### 062. How do you paginate a changing list of orders?

صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟

برای صفحهٔ بعد، زمان و شناسهٔ آخرین سفارش صفحهٔ قبل رو به عنوان cursor نگه می‌دارم و ادامه رو از روی همین دو مقدار می‌خوانم. شناسه برای وقتی است که چند سفارش زمان یکسان دارند. در صفحه‌های عمیق دیگر لازم نیست مثل OFFSET هزاران ردیف اول رو رد کنیم.

**Example** اگر سه سفارش زمان یکسان دارند، زمان تنها باعث حذف نتیجه می‌شه. cursor باید به فیلتر و tenant محدود باشه. برای snapshot دقیق با ویرایش هم‌زمان به نسخهٔ ثابت داده نیاز است.

```sql
SELECT id,created_at FROM orders
WHERE customer_id=$1 AND (created_at,id)<($2,$3)
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up questions**

- [056. How do you process payment webhooks reliably?](topics/04-web.md#056-how-do-you-process-payment-webhooks-reliably-) · چطور Webhook درگاه را مطمئن دریافت می‌کنید؟
- [055. How would you design an API for a two-minute report job?](topics/04-web.md#055-how-would-you-design-an-api-for-a-two-minute-report-job-) · یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

## [System Design](topics/05-system.md)

### 065. How do you start a system design interview and estimate capacity?

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تونه منتظر بماند. بعد مسیر یک خواندن و یک نوشتن رو می‌کشم. از روی همین دو مسیر می‌شه فهمید کجا به Index، کش، صف یا نمونهٔ بیشتر نیاز داریم.

**Example** فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

**Follow-up questions**

- [488. Capacity estimation — What concurrency should you expect?](topics/05-system.md#488-capacity-estimation--what-concurrency-should-you-expect) · چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟
- [489. Capacity estimation — What is the read rate?](topics/05-system.md#489-capacity-estimation--what-is-the-read-rate) · نرخ خواندن را چطور حساب کنیم؟

### 066. How would you design a highly available order service?

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

در Vertical Scaling منابع سخت‌افزاری یک ماشین رو افزایش می‌دم، مثلاً CPU، RAM یا ظرفیت Disk رو بیشتر می‌کنم تا همون ماشین توان پردازش بالاتری داشته باشه. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و به‌تنهایی مشکل Single Point of Failure رو حل نمی‌کنه.در Horizontal Scaling به‌جای قوی‌تر کردن یک ماشین، تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. این روش ظرفیت پردازش و در صورت طراحی مناسب، Availability رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.در Replication نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن. معمولاً از Read Replica برای توزیع بار خواندن و از Replicaها برای High Availability و Failover استفاده می‌کنم. البته در Asynchronous Replication باید Replication Lag و احتمال خواندن داده قدیمی رو در نظر بگیرم. در معماری Primary-Replica معمولی، ظرفیت نوشتن مستقیماً افزایش پیدا نمی‌کنه.در Sharding داده‌ها براساس یک Shard Key بین چند دیتابیس مستقل تقسیم می‌شن و هر Shard بخشی از کل داده‌ها رو نگهداری می‌کنه. هدف افزایش ظرفیت ذخیره‌سازی و توزیع بار Read و Write هست. چالش اصلی انتخاب Shard Key مناسب، جلوگیری از Hot Shard و مدیریت Cross-Shard Query و Distributed Transaction هست.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up** SLA/SLO، RTO/RPO، Failure Domain، Quorum و Failover.

### 067. How do vertical scaling, horizontal scaling, replication and sharding differ?

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

**Vertical Scaling:** منابع سخت‌افزاری یک ماشین مثل CPU و RAM رو افزایش می‌دم. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و مشکل Single Point of Failure رو حل نمی‌کنه.
>
> **Horizontal Scaling:** تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. ظرفیت پردازش رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.
>
> **Replication:** نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن تا Read Scalability، High Availability و Failover فراهم بشه. در Asynchronous Replication باید Replication Lag رو در نظر بگیرم.
>
> **Sharding:** داده‌ها براساس یک Shard Key بین چند دیتابیس تقسیم می‌شن تا ظرفیت ذخیره‌سازی و بار Read و Write توزیع بشه. چالش اصلی انتخاب Shard Key، جلوگیری از Hot Shard و مدیریت Cross-Shard Transaction هست.
>
> **Difference:** در Vertical Scaling منابع ماشین رو افزایش می‌دم، در Horizontal Scaling تعداد ماشین‌ها رو بیشتر می‌کنم، در Replication داده‌ها رو تکثیر می‌کنم و در Sharding داده‌ها رو تقسیم می‌کنم.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up questions**

- [077. How do L4 and L7 load balancing differ?](topics/05-system.md#077-how-do-l4-and-l7-load-balancing-differ) · توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟
- [065. How do you start a system design interview and estimate capacity?](topics/05-system.md#065-how-do-you-start-a-system-design-interview-and-estimate-capacity-) · در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

### 068. How would you sell 100 tickets under 10,000 concurrent requests?

فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.

مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت رو در یک تراکنش انجام می‌دم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو رو عوض کند.

**Example** اگر پرداخت بعد از انقضا رسید، وضعیت رو خودکار به sold تغییر نمی‌دم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شه.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

**Follow-up questions**

- [520. Payment ledger — What invariant protects the ledger?](topics/05-system.md#520-payment-ledger--what-invariant-protects-the-ledger) · کدام قانون باید همیشه در دفتر مالی برقرار باشد؟
- [521. Payment ledger — How do you deduplicate a transfer?](topics/05-system.md#521-payment-ledger--how-do-you-deduplicate-a-transfer) · چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

### 069. How would you design a URL shortener at scale?

یک URL Shortener در مقیاس بالا طراحی کنید.

برای هر لینک شناسهٔ یکتا می‌سازم و نمایش Base62 آن رو به عنوان کد کوتاه می‌دم. موقع باز کردن لینک، اول کش و بعد جدول نگاشت رو می‌خوانم. اگر مقصد قابل تغییر باشه redirect موقت می‌دم. آمار کلیک رو جدا ثبت می‌کنم تا باز شدن لینک معطل نماند.

**Example** با ۱ میلیون لینک روزانه، در ۵ سال حدود ۱٫۸۲۵ میلیارد لینک داریم. فضای ۶ رقم Base62 حدود ۵۶٫۸ میلیارد است. این ظرفیت مانع تصادم کد تصادفی نمی‌شه و Unique Constraint لازم است. شمارش کلیک رو غیرهم‌زمان و مقصد رو از نظر سوءاستفاده کنترل می‌کنم.

**Follow-up questions**

- [525. Feed design — What is fan-out on write?](topics/05-system.md#525-feed-design--what-is-fan-out-on-write) · Fan-out on Write در Feed چیست؟
- [526. Feed design — What is fan-out on read?](topics/05-system.md#526-feed-design--what-is-fan-out-on-read) · Fan-out on Read چیست؟

### 070. How would you build a distributed rate limiter?

Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟

اگر روی هر Pod جدا سقف بگذارم، سهمیهٔ کاربر با تعداد Podها تغییر می‌کنه. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشه. اگر توکن نداشت 429 و زمان انتظار می‌دم.

**Example** با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکنه چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت رو محدود و برای خواندن عمومی سقف محلی موقت می‌ذارم.

**Follow-up questions**

- [550. Distributed cache topology — Why avoid modulo hashing on resize?](topics/05-system.md#550-distributed-cache-topology--why-avoid-modulo-hashing-on-resize) · چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟
- [551. Distributed cache topology — How does consistent hashing reduce movement?](topics/05-system.md#551-distributed-cache-topology--how-does-consistent-hashing-reduce-movement) · Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

### 071. Why might an order disappear immediately after a successful write?

کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟

اول نگاه می‌کنم نوشتن و خواندن از کدام دیتابیس بوده. ممکنه سفارش روی primary ثبت شده ولی replica هنوز به آن نرسیده باشه. برای نمایش بلافاصله بعد از خرید از primary می‌خوانم یا صبر می‌کنم تا replica به نسخهٔ ثبت‌شده برسد.

**Example** نمونهٔ مستند GitHub از رخداد نوامبر ۲۰۲۰ نشان می‌ده عقب‌ماندگی MySQL و افزایش Queryها باعث شد بخشی از درخواست‌های توکن GitHub App روی دادهٔ قدیمی شکست بخورد. سناریوی سفارش کاربرد همین درس است. retry بدون سقف بار رو بیشتر می‌کنه.

**Follow-up questions**

- [518. Consistency choices — When is last-write-wins unsafe?](topics/05-system.md#518-consistency-choices--when-is-last-write-wins-unsafe) · چه زمانی Last Write Wins خطرناک است؟
- [519. Consistency choices — Why snapshot order details?](topics/05-system.md#519-consistency-choices--why-snapshot-order-details) · چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

### 072. How does CAP apply during a network partition?

CAP را با قطع ارتباط دو ناحیه توضیح دهید.

وقتی ارتباط دو ناحیه قطع می‌شه، اگر هر دو آخرین صندلی رو بفروشند دیگر نمی‌تونیم یک وضعیت سازگار داشته باشیم. برای رزرو فقط سمت دارای حق نوشتن رو فعال نگه می‌دارم. برای شمارندهٔ لایک می‌شه هر دو سمت رو باز گذاشت و بعداً تغییرات رو ادغام کرد.

**Example** برای آخرین صندلی فقط سمت دارای حق نوشتن رزرو قطعی می‌ده. برای شمارندهٔ پسند هر دو سمت می‌تونن تغییر رو بپذیرند و بعد ادغام کنند. availability در CAP با درصد uptime یکسان نیست.

**Follow-up questions**

- [071. Why might an order disappear immediately after a successful write?](topics/05-system.md#071-why-might-an-order-disappear-immediately-after-a-successful-write) · کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟
- [515. Consistency choices — What is read-your-writes?](topics/05-system.md#515-consistency-choices--what-is-read-your-writes) · Read Your Writes چیست؟

### 073. How do RTO, RPO, SLO and SLA differ?

فرق RTO و RPO و SLO و SLA چیست؟

RTO مشخص می‌کنه بعد از یک اختلال، حداکثر در چه مدت‌زمانی باید سرویس رو بازیابی کنیم. RPO مشخص می‌کنه از دست رفتن داده‌های چه بازه زمانی قابل‌قبوله. SLI شاخصی هست که برای اندازه‌گیری کیفیت سرویس استفاده می‌کنیم، مثل Availability یا Latency. SLO هدف تیم برای اون شاخص در یک بازه زمانی مشخصه و SLA تعهد رسمی به مشتری هست که نقض اون ممکنه پیامد قراردادی یا مالی داشته باشه. معمولاً SLO رو سخت‌گیرانه‌تر از SLA تعیین می‌کنم تا قبل از نقض تعهد مشتری فرصت اصلاح داشته باشیم.

**Example** فرض کن RTO یک سرویس ۳۰ دقیقه و RPO اون ۵ دقیقه باشه. یعنی باید سرویس رو حداکثر ظرف ۳۰ دقیقه بازیابی کنیم و حداکثر از دست رفتن داده‌های ۵ دقیقه اخیر قابل‌قبوله. درصد درخواست‌های موفق رو به‌عنوان SLI اندازه می‌گیریم، هدف ماهانه ۹۹.۹۵٪ رو به‌عنوان SLO تعیین می‌کنیم و ۹۹.۹٪ رو به‌عنوان SLA به مشتری تعهد می‌دیم.

**Follow-up questions**

- [066. How would you design a highly available order service?](topics/05-system.md#066-how-would-you-design-a-highly-available-order-service-) · چطور High Availability برای سرویس سفارش طراحی می‌کنید؟
- [495. Multi-zone reliability — Can the fleet survive one zone loss?](topics/05-system.md#495-multi-zone-reliability--can-the-fleet-survive-one-zone-loss) · آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

### 076. How do you prevent cascading failures from a slow dependency?

اگر یک سرویس پایین‌دستی کند شود چطور جلوی خرابی زنجیره‌ای را می‌گیرید؟

نمی‌ذارم کندی یک سرویس تمام اتصال‌ها رو مصرف کند. برای هر وابستگی مهلت و سقف هم‌زمانی جدا می‌ذارم. اگر خطا ادامه داشت با circuit breaker موقتاً تماس رو قطع و بعد با چند درخواست محدود وضعیت رو امتحان می‌کنم.

**Example** برای صفحهٔ کالا پیشنهادهای شخصی رو می‌شه حذف کرد اما قیمت نامعتبر رو قطعی نشان نمی‌دم. سه لایه با سه تلاش در هر لایه ممکنه ۲۷ درخواست به مقصد بفرستند. retry رو در یک نقطه با بودجه محدود می‌کنم.

**Follow-up questions**

- [563. Dependency budgets — How do you isolate a slow provider?](topics/05-system.md#563-dependency-budgets--how-do-you-isolate-a-slow-provider) · چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟
- [560. Dependency budgets — How do serial dependencies affect availability?](topics/05-system.md#560-dependency-budgets--how-do-serial-dependencies-affect-availability) · وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟

## [NestJS](topics/06-nest.md)

### 078. How does dependency injection work in NestJS?

Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟

Dependency Injection یعنی مسئولیت ساخت و تأمین Dependencyها رو از خود کلاس می‌گیریم و به یک Container واگذار می‌کنیم. در NestJS وابستگی‌ها رو در Constructor تعریف می‌کنیم و IoC Container با استفاده از Provider و Token، Instance مناسب رو Resolve می‌کنه. این کار مدیریت Scope و Lifecycle رو متمرکز می‌کنه و بالا رفتن Testability و کاهش Coupling رو راحت‌تر می‌کنه، به‌خصوص وقتی وابستگی رو به یک Abstraction تعریف کنیم.

**Example** فرض کن CheckoutService به PaymentGateway نیاز داره. اگر خودش با new بانک مشخصی رو بسازه، عوض کردن بانک یا تست Checkout سخت می‌شه. با DI برای Production یک Real Gateway و برای تست یک Mock Provider به همون Token می‌دیم، بدون تغییر منطق CheckoutService.

```ts
const PAY = Symbol("PAY");
interface Gateway {
  pay(amount: number): Promise<string>;
}
@Injectable()
class Checkout {
  constructor(@Inject(PAY) private readonly gateway: Gateway) {}
  run(n: number) {
    return this.gateway.pay(n);
  }
}
// Module providers: [Checkout, { provide: PAY, useClass: BankGateway }]
// Test override: overrideProvider(PAY).useValue(fakeGateway)
```

**Follow-up** تفاوت DI با DIP و IoC، Injection Token، useClass، useValue، Scope و Circular Dependency.

### 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

در HTTP Request Lifecycle نست، Middleware اول Request رو آماده می‌کنه، بعد Guard تصمیم می‌گیره درخواست اجازه ادامه داره یا نه. Interceptor بخش Before رو اجرا می‌کنه و Pipeها ورودی Handler رو Validate/Transform می‌کنن، بعد Controller و Use Case اجرا می‌شن. Guard و مسیر ورود Interceptor از Global به Controller و Route هست و مسیر برگشت Interceptor معکوس اجرا می‌شه. Exception Filter برای Exception مدیریت‌نشده وارد عمل می‌شه و اولویت Filter از Route به Controller و Global هست؛ یک Exception به همه Filterها به شکل زنجیره‌ای تحویل داده نمی‌شه. Interceptor می‌تونه با Cache Response حتی Handler رو اجرا نکنه.

**Example** در ثبت سفارش Middleware یک Request ID می‌سازه، AuthGuard هویت رو چک می‌کنه، Interceptor زمان‌گیری رو شروع می‌کنه، ValidationPipe فیلدهای سفارش رو بررسی می‌کنه و بعد Controller متد CheckoutService رو صدا می‌زنه. چون Guard قبل از Pipe هست، تصمیم امنیتی Guard رو بر مبنای DTOیی که هنوز Transform نشده قرار نمی‌دم.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

**Follow-up** ترتیب Global → Controller → Route، برگشت Interceptor به ترتیب معکوس، Guard قبل از Pipe و Filter نزدیک‌تر به Handler.

### 080. How does NestJS order global, controller and route-level handlers?

در کدام سطح Guard و Pipe و Interceptor و Filter اجرا می‌شوند؟

NestJS برای Middleware، Guard و بیشتر اجزای ورودی Lifecycle از سطح عمومی به سطح اختصاصی حرکت می‌کنه. Guardها ابتدا Global، بعد Controller و بعد Route اجرا می‌شن. Interceptor در مسیر Request همین ترتیب و در مسیر Response ترتیب معکوس رو داره. Exception Filter از Route شروع می‌کنه، بعد Controller و در نهایت Global، چون نزدیک‌ترین Filter مرتبط اول فرصت رسیدگی داره.

**Example** اگر یک LoggingInterceptor سراسری و یک TransformInterceptor روی Controller داشته باشیم، Logging اول وارد می‌شه و آخر خارج می‌شه. برای خطایی که Filter خود Route رسیدگی کرده، Filter عمومی دوباره خودکار اجرا نمی‌شه.

**Follow-up** Pipeهای Global، Controller، Route و Parameter، ترتیب معکوس پارامترها در Pipeهای سطح Parameter، تفاوت Global Filter و APP_FILTER.

### 081. When should you use middleware, a guard, a pipe or an interceptor?

چه زمانی Middleware یا Guard یا Pipe یا Interceptor بنویسیم؟

هر کدوم از این کامپوننت‌ها مسئولیت مشخصی در Request Lifecycle دارن. Middleware برای کارهای عمومی قبل از Route Resolution مناسبه، Guard درباره مجاز بودن اجرای Handler تصمیم می‌گیره، Pipe ورودی Handler رو بررسی یا تبدیل می‌کنه و Interceptor دور اجرای Handler قرار می‌گیره تا نتیجه، زمان یا خطا رو مدیریت کنه.

**Example** برای حذف سفارش Request ID رو در Middleware می‌سازم، Role کاربر رو در Guard چک می‌کنم، ID رو با ParseIntPipe تبدیل می‌کنم و مدت اجرای Handler رو با Interceptor ثبت می‌کنم. قانون مالکیت خود سفارش رو هم در Use Case بررسی می‌کنم.

**Follow-up** ExecutionContext در Guard و Interceptor، ArgumentsHost در Filter، تفاوت Authentication و Authorization.

### 082. How do singleton, request and transient provider scopes differ?

Scope پیش‌فرض، Request و Transient چه تفاوتی دارند؟

Scope تعیین می‌کنه Container یک Provider رو چند بار و تا چه زمانی نگه داره. Singleton که حالت پیش‌فرض NestJS هست، یک Instance مشترک برای Provider ثبت‌شده می‌ده. Request Scope برای هر Request Context یک Instance می‌سازه و Transient Scope برای هر Consumer که وابستگی رو دریافت می‌کنه یک Instance جدا می‌ده. این انتخاب روی هزینه ساخت و State برنامه اثر داره.

**Example** Database Pool رو معمولا Singleton نگه می‌دارم، چون ساختن اتصال جدید برای هر Request هزینه داره. اگر Provider باید اطلاعات هویت همون درخواست رو نگه داره، Request Scope یا AsyncLocalStorage رو بررسی می‌کنم.

**Follow-up** Request Scope به Providerهای وابسته سرایت می‌کنه. Transient لزوماً به معنی Instance جدید در هر فراخوانی متد نیست.

### 083. When do you use useValue, useClass, useFactory and useExisting?

فرق useValue و useClass و useFactory و useExisting چیست؟

Custom Provider مشخص می‌کنه یک Injection Token چطور Resolve بشه. useValue یک مقدار یا Instance آماده مثل Mock ارائه می‌ده، useClass برای انتخاب Implementation و ساخت Instance توسط Container هست. useFactory وقتی مناسب‌تره که ساخت Dependency به Config، Dependencyهای دیگه یا Initialize کردن SDK وابسته باشه؛ Factory می‌تونه async باشه و Nest قبل از Resolve مصرف‌کننده منتظر نتیجه اون می‌مونه. useExisting یک Alias برای Provider موجود می‌سازه و در Scope Singleton هر دو Token به همون Instance اشاره می‌کنن. Factory طبق Scope اجرا می‌شه و مسئول آماده‌سازی Dependency و Lifecycle اون هست.

**Example** برای تست PaymentGateway از useValue با Mock استفاده می‌کنم، برای بانک واقعی useClass و برای ساخت Client از ConfigService متد useFactory رو می‌ذارم. دو Token که باید به همون Logger اشاره کنن با useExisting تعریف می‌شن.

```ts
const storageProvider = {
  provide: STORAGE_CLIENT,
  inject: [ConfigService],
  useFactory: (config: ConfigService) =>
    new StorageClient({
      endpoint: config.getOrThrow<string>("STORAGE_ENDPOINT"),
      timeoutMs: config.getOrThrow<number>("STORAGE_TIMEOUT_MS"),
    }),
};
// Register provider and inject it with @Inject(STORAGE_CLIENT).
```

**Follow-up** Async Factory، آرایه inject، Symbol Token و فرق useExisting با ثبت دوباره useClass.

### 084. How do you debug a NestJS dependency resolution error?

خطای Nest can't resolve dependencies را چطور بررسی می‌کنید؟

برای خطای Dependency Resolution در Nest اول اندیس پارامتر constructor و Token ناموفق رو از Error پیدا می‌کنم. بعد بررسی می‌کنم Provider در Module خودش ثبت شده، اگر بیرون مصرف می‌شه export شده و Module مصرف‌کننده آن Module رو import کرده باشه. برای Interface هم باید Token زمان اجرا داشته باشم. در نهایت Circular Dependency یا import اشتباه رو چک می‌کنم.

**Example** اگر CheckoutService در پارامتر دوم به PaymentGateway نیاز داره، بررسی می‌کنم PAYMENT_GATEWAY همون Symbol مشترکی باشه که در PaymentsModule ثبت و export شده و CheckoutModule اون Module رو import کرده.

**Follow-up** Module encapsulation، @Inject با Symbol، forwardRef و Circular Import در barrel file.

### 085. How does ValidationPipe work with DTOs?

ValidationPipe با DTO چه می‌کند؟

ValidationPipe ورودی خام رو قبل از Handler بر اساس DTO Class و Validation Decoratorها بررسی می‌کنه. whitelist:true فیلدهایی رو که Validation Decorator مجاز ندارن حذف می‌کنه؛ صرف تعریف Property در TypeScript کافی نیست و برای فیلد مجاز بدون Rule می‌تونم @Allow بذارم. forbidNonWhitelisted:true همراه whitelist به جای حذف، درخواست دارای فیلد غیرمجاز رو معمولاً با 400 رد می‌کنه. transform برای تبدیل ورودی به Instance DTO و Typeهای پشتیبانی‌شده کاربرد داره. برای ساختار Nested از @ValidateNested و @Type استفاده می‌کنم. این تنظیمات به جلوگیری از Mass Assignment کمک می‌کنن و Authorization روی Role و Tenant همچنان لازمه.

**Example** در CreateUserDto فقط email و name با Validator مجازن. اگر Client فیلد isAdmin=true رو بفرسته، با تنظیمات زیر درخواست 400 می‌گیره. Entity رو با DTO Mapping صریح می‌سازم و Role رو از Policy معتبر Server تعیین می‌کنم.

```ts
class CreateUserDto {
  @IsEmail() email!: string;
  @IsString() name!: string;
}
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

**Follow-up** DTO باید Class زمان اجرا باشه، IsOptional و null، ValidateNested و Type، کنترل فیلدهای خروجی با Serialization.

### 086. How do send and emit differ in NestJS microservices?

تفاوت send و emit در میکروسرویس Nest چیست؟

در NestJS Microservices، ClientProxy.send برای Request-Response هست و Handler مقصد رو با MessagePattern تعریف می‌کنیم. خروجی send یک Observable سرد است و برای ارسال و دریافت باید Subscribe یا firstValueFrom انجام بدیم. ClientProxy.emit برای انتشار Event با EventPattern هست و منتظر نتیجه تجاری Consumer نمی‌مونه.

**Example** برای استعلام قیمت پرداخت از send همراه Timeout استفاده می‌کنم چون ادامه Checkout به نتیجه بستگی داره. برای OrderPaid از emit استفاده می‌کنم تا سرویس‌های مستقل به رخداد واکنش نشون بدن.

**Follow-up** تفاوت Transportها، تضمین تحویل Broker، Observable، Timeout و Idempotency.

### 600. Request lifecycle — Does the guard see transformed DTO values?

آیا Guard مقدارهای تبدیل‌شده DTO را می‌بیند؟

Guard در HTTP Lifecycle قبل از Pipe اجرا می‌شه. بنابراین اگر روی DTO تبدیل Type یا Validation تعریف کرده باشیم، Guard نباید فرض کنه اون تغییرات قبلا اعمال شدن. برای تصمیم امنیتی از اطلاعات Auth و ورودی کنترل‌شده استفاده می‌کنم و اعتبارسنجی کامل داده رو به Pipeline مربوط می‌سپارم.

**Example** اگر route دارای id به شکل string باشه، Guard نمی‌تونه فرض کنه ParseIntPipe اون رو number کرده. برای مالکیت سفارش، ID رو به شکل مطمئن بررسی یا تصمیم رو در Use Case پس از Validation انجام می‌دم.

**Follow-up** Guard قبل از Pipe، ParseIntPipe و امنیت Object-Level.

## [JavaScript and Node.js](topics/07-javascript.md)

### 088. How do JavaScript Proxy and Reflect work?

Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟

Proxy در JavaScript یک واسطه روی Object هست که عملیات‌هایی مثل خواندن، نوشتن یا فراخوانی رو با Trap کنترل می‌کنه. Target منبع اصلی داده‌ست و Handler تعیین می‌کنه کدوم عملیات تغییر رفتار داشته باشه. Reflect کمک می‌کنه عملیات پیش‌فرض رو با Receiver درست انجام بدیم و از شکستن رفتار Object جلوگیری کنیم.

**Example** روی Object تنظیمات یک Proxy می‌ذارم تا در set مقدار نامعتبر قیمت رد بشه و بقیه تغییرات با Reflect.set روی Target اعمال بشن. این مکان مناسبی برای Metadata یا مشاهده تغییراته، اما مجوز دسترسی API باید در مرز درست کنترل بشه.

```js
const item = new Proxy({price:100},{
  set(target,key,value,receiver){
    if(key==='price' && (!Number.isFinite(value) || value<0))
      throw new RangeError('invalid price')
    return Reflect.set(target,key,value,receiver)
  }
})
item.price=120 // OK
// item.price=-1 throws RangeError
```

**Follow-up** Target، Handler، get/set Trap، Reflect و Proxy invariants.

### 089. How do you detect and prevent memory leaks in Node.js?

چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟

Memory Leak وقتی رخ می‌ده که Object دیگه موردنیاز برنامه نیست ولی هنوز از یک Reference زنده قابل دسترسیه، پس Garbage Collector نمی‌تونه اون رو آزاد کنه. برای تشخیص، یک بار کاری ثابت رو تکرار می‌کنم و روند heapUsed بعد از GC رو بررسی می‌کنم. با Heap Snapshot و Retaining Path دنبال Reference غیرضروری می‌گردم. رشد RSS همیشه به معنی نشتی JS Heap نیست.

**Example** در WebSocket، اگر برای هر Client یک Listener روی EventEmitter مشترک ثبت کنم ولی هنگام Disconnect حذفش نکنم، Listener می‌تونه Socket و داده‌های وابسته رو زنده نگه داره. در handleDisconnect با همون Reference از off استفاده و تعداد Listenerها رو پس از تکرار اتصال بررسی می‌کنم.

```js
function attach(socket,bus){
  const send = data => socket.emit('update',data)
  bus.on('update',send)
  socket.once('disconnect',()=>bus.off('update',send))
}
```

**Follow-up** heapUsed، RSS، external و arrayBuffers، Heap Snapshot و هزینه گرفتن Snapshot در Production.

### 091. In what order do synchronous code, promises and timers run?

ترتیب Promise و setTimeout و کد هم‌زمان چیست؟

وقتی کد روی Main Thread اجرا می‌شه، اول تمام دستورهای Synchronous روی Call Stack تموم می‌شن. بعد Runtime، Microtaskهای آماده مثل Promise.then رو پردازش می‌کنه و بعد وارد اجرای Timerها و Callbackهای I/O می‌شه. Delay صفر به معنی زمان اجرای قطعی نیست. یک Microtask Chain طولانی حتی می‌تونه رسیدگی به I/O رو عقب بندازه.

**Example** خروجی مثال زیر A، D، C، B هست. Promise.then جلوتر از Timer اجرا می‌شه. ترتیب setImmediate و setTimeout خارج از یک Context مشخص تضمین عمومی نداره.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**Follow-up** Microtask Queue، process.nextTick، libuv phases، Event Loop Lag.

### 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

Promise.all زمانی مناسبه که همه نتیجه‌ها لازم باشن و با اولین Rejection نتیجه کلی Reject می‌شه. allSettled نتیجه تک‌تک عملیات‌ها رو بعد از Settle شدن همه برمی‌گردونه. race اولین نتیجه موفق یا خطا و any اولین نتیجه موفق رو می‌ده. any در صورت شکست همه با AggregateError رد می‌شه. این متدها عملیات باقی‌مونده رو خودکار Cancel نمی‌کنن.

**Example** در داشبورد برای Profile و Orders مستقل از allSettled استفاده می‌کنم تا خطای یکی مانع نمایش بقیه نشه. برای Timeout درخواست از AbortController و برای تعداد زیاد عملیات از Concurrency Limit استفاده می‌کنم.

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب خروجی، Cancellation و Bounded Concurrency.

### 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی اگر Function بیرونی دیگه اجرا نشه. برای State خصوصی یا Callback مفیده. وقتی Closure رو در Listener یا Cache طولانی‌عمر نگه دارم، Referenceهای Captureشده هم ممکنه زنده بمونن و Memory Leak ایجاد کنن.

**Example** هر بار اجرای counter یک Binding مستقل می‌سازه. در یک EventEmitter مشترک Listenerهای وابسته به Socket رو هنگام Disconnect حذف می‌کنم تا Closureهای بلااستفاده نگه داشته نشن.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**Follow-up** Lexical Environment، Reachability، Garbage Collector و Retaining Path.

### 094. How does this differ in arrow functions and regular functions?

تفاوت this در تابع معمولی و arrow چیست؟

در Function معمولی مقدار this رو Call Site تعیین می‌کنه. وقتی Method رو از Object جدا می‌کنیم، Receiver ممکنه از دست بره. Arrow Function this رو از Lexical Scope بیرونی می‌گیره و call یا bind نمی‌تونه اون رو تغییر بده. Arrow Function همچنین Constructor نداره.

**Example** اگر service.run رو مستقیم به Queue Processor بدم، دسترسی به this.repository ممکنه خطا بده. از Wrapper مثل job => service.run(job) یا run.bind(service) استفاده می‌کنم.

**Follow-up** Call Site، Strict Mode، Explicit Binding، Lexical this و Function Identity.

### 095. How do shallow and deep copies differ?

فرق کپی سطحی و عمیق چیست؟

Shallow Copy یک Object جدید می‌سازه اما Reference مربوط به Propertyهای Nested همچنان مشترکه. Deep Copy ساختار داخلی رو هم مستقل می‌کنه. structuredClone برای نوع‌های قابل Clone مثل Date و Map و Cycle مناسبه، ولی Function و Prototype سفارشی Class رو به همون شکل حفظ نمی‌کنه.

**Example** در تغییر آدرس Order، Spread کردن Order کافی نیست. برای اصلاح city، Order و address رو جدا Spread می‌کنم تا نسخه اصلی Mutation نشه.

**Follow-up** Reference Identity، Structured Clone Algorithm، JSON serialization و Structural Sharing.

### 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

forEach خودش Synchronous Method هست و Promise برگشتی Callback async رو Await نمی‌کنه. بنابراین Function بیرونی ممکنه قبل از پایان عملیات Respond کنه و Rejection هم بدون Handler بمونه. برای اجرای ترتیبی از for...of با await و برای تعداد کم کار مستقل از Promise.all همراه map استفاده می‌کنم.

**Example** در ثبت ترتیب گردش حساب، بعد از هر عملیات منتظر نتیجه می‌مونم. برای ارسال ۵۰هزار ایمیل از Queue و Concurrency Limit استفاده می‌کنم تا سرویس بیرونی یا Connection Pool تحت فشار قرار نگیره.

**Follow-up** Promise.all، Async Iterator، Unhandled Rejection و Bounded Concurrency.

### 710. Memory management — What makes an object collectible?

چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟

Object زمانی برای Garbage Collection قابل جمع‌آوریه که دیگه از GC Rootها با Strong Reference قابل دسترسی نباشه. تعداد Reference به‌تنهایی معیار کافی نیست. موتور می‌تونه Cycleهای جدا افتاده رو هم جمع‌آوری کنه، اما زمان دقیق آزاد شدن حافظه مشخص نیست.

**Example** وقتی Request تمام شده و Listener و Timer و Cache به اون اشاره ندارن، Objectهای مربوط به Request می‌تونن جمع‌آوری بشن.

**Follow-up** Reachability، Mark-and-Sweep، Generation و Retaining Path.

### 716. Async control — How do you implement bounded concurrency?

چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟

برای محدود کردن Concurrency، تعداد کارهای In-flight رو ثابت نگه می‌دارم و با پایان هر کار، Job بعدی شروع می‌شه. می‌تونم از یک Worker Pool یا Semaphore و Libraryهایی مثل p-limit استفاده کنم. Error Policy و Cancellation باید مشخص باشن.

**Example** در Import فایل، حداکثر ۱۰ Validation یا Write فعال می‌ذارم و ظرفیت Connection Pool و Latency رو اندازه می‌گیرم تا Limit مناسب انتخاب بشه.

```js
async function bounded(ids, load) {
  let next = 0
  const out = new Array(ids.length)
  async function worker() {
    while (next < ids.length) {
      const i = next++
      out[i] = await load(ids[i])
    }
  }
  await Promise.all(Array.from({length: Math.min(ids.length,20)}, worker))
  return out
}
```

**Follow-up** Semaphore، Queue، Backpressure، Retry و Fairness.

## [Application Architecture](topics/08-architecture.md)

### 099. How would you apply domain-driven design to an online store?

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

برای اجرای DDD در فروشگاه از مدل کردن Domain و فهم Ruleها با افراد کسب‌وکار شروع می‌کنم. در Strategic DDD، Subdomainهایی مثل Ordering، Inventory، Payment و Shipping را شناسایی و Bounded Contextهای دارای مدل و Ubiquitous Language مستقل طراحی می‌کنم. در Tactical DDD، Entity، Value Object و Aggregate کمک می‌کنن رفتار و Invariant داخل مرز Consistency خودش حفظ بشه. Repository و Domain Event ارتباط Application را با Persistence و Contextهای دیگر مشخص می‌کنن. این مرزها می‌تونن ابتدا در Modular Monolith ایجاد بشن و در صورت نیاز جدا Deploy بشن.

**Example** Product در Context فروش قیمت و تخفیف داره ولی در Inventory از نظر SKU، موجودی و محل نگهداری مهمه. Order Aggregate قانون تغییر اقلام و مبلغ کل رو حفظ می‌کنه. ثبت Order و انتشار OrderCreated از Outbox باعث می‌شه Inventory و Payment با Contract مشخص واکنش بدن، بدون اینکه مستقیم Repository داخلی همدیگه رو تغییر بدن.

**Follow-up** Strategic و Tactical DDD، Bounded Context، Aggregate Root، Domain Event و Context Mapping.

### 100. How do you choose between a modular monolith and microservices?

Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟

Monolith و Microservices رو براساس مرز دامنه، اندازه تیم، نیاز به Deployment مستقل و Scale انتخاب می‌کنم. Modular Monolith می‌تونه در یک Process مرزهای Scope و مسئولیت مشخصی داشته باشه و عملیات ساده‌تری داره. Microservice استقلال Release و Scale یک قابلیت رو بیشتر می‌کنه، ولی هزینه Network، Data Consistency و Observability رو بالا می‌بره.

**Example** برای یک فروشگاه با تیم کوچک، ماژول‌های Orders، Inventory و Payments رو ابتدا در Modular Monolith نگه می‌دارم. اگر گزارش‌گیری بار CPU و چرخه انتشار مستقل پیدا کرد، اون رو مرحله‌ای با قرارداد و مالکیت داده مشخص جدا می‌کنم.

**Follow-up** Distributed Monolith، Strangler Fig، Database per Service و Saga.

### 101. What architecture suits a high-traffic Node.js and NestJS application?

معماری مناسب Node.js و NestJS برای بار بالا چیست؟

برای Architecture نود اول ماهیت Workload رو بررسی می‌کنم. API با I/O زیاد از Event Loop و عملیات ناهم‌زمان سود می‌بره، ولی کار CPU-bound روی همون Thread می‌تونه بقیه Requestها رو معطل کنه. API رو Stateless و ماژولار طراحی می‌کنم و کارهای سنگین رو بسته به دوام موردنیاز به Worker Thread، Process جدا یا Durable Queue می‌دم.

**Example** در فروشگاه ثبت سفارش و تراکنش موجودی کوتاهه، اما ساخت PDF فاکتور رو بعد از commit با Job Worker انجام می‌دم. معیارم Event Loop Delay، زمان Pool Wait، p95 و Lag صف هست.

**Follow-up** libuv، Worker Thread، Kubernetes Pods، Connection Pool و Backpressure.

### 102. How does a request flow through a layered architecture?

معماری لایه‌ای را با یک درخواست توضیح دهید.

در Layered Architecture مسئولیت‌ها رو به لایه‌هایی مثل Presentation، Application، Domain و Infrastructure تقسیم می‌کنیم. Controller قرارداد HTTP رو دریافت می‌کنه، Application Use Case رو هماهنگ می‌کنه، Domain قانون اصلی کسب‌وکار رو اجرا می‌کنه و Infrastructure جزئیات DB یا شبکه رو پیاده می‌کنه. مرز لایه‌ها باعث می‌شه تغییر فناوری با کمترین اثر روی منطق اصلی باشه.

**Example** برای لغو سفارش، Controller شناسه ورودی رو می‌گیره و Use Case سفارش رو از Repository می‌خونه. خود مدل Order بررسی می‌کنه آیا وضعیت فعلی اجازه cancel می‌ده و نتیجه توسط Repository ذخیره می‌شه.

**Follow-up** Layer vs Tier، Dependency Inversion، Clean Architecture و تست مستقل Domain.

### 103. How do entities, value objects and aggregate roots differ?

فرق Entity و Value Object و Aggregate Root چیست؟

Entity دارای Identity پایدار و Lifecycleه، پس با تغییر اطلاعاتش هویت اصلی حفظ می‌شه. Value Object با مقدار مشخص می‌شه و بهتره Immutable باشه، مثل Money با مبلغ و ارز. Aggregate مجموعه Entity و Value Objectهایی هست که باید Invariant تجاری مشترک رو در یک مرز Consistency حفظ کنن. Aggregate Root ورودی کنترل‌شده تغییر این مجموعه هست و بیرون مرز نباید فرزندها رو مستقیم Mutate کنیم. برای جلوگیری از Lock بزرگ، اندازه Aggregate رو بر اساس Ruleهای واقعی طراحی می‌کنم.

**Example** Order با orderId یک Entity و Aggregate Root هست. Money بر اساس amount/currency Value Object هست و OrderItem می‌تونه Entity داخلی باشه. برای تغییر quantity، order.changeQuantity(itemId, quantity) رو اجرا می‌کنم تا موجود بودن Item، وضعیت Order و مبلغ نهایی بررسی بشن.

**Follow-up** Identity، Value Equality، Immutability، Aggregate Boundary، Invariant و Repository.

### 104. How do clean and hexagonal architectures isolate business logic?

معماری Clean و Hexagonal چه کمکی می‌کنند؟

منطق خرید باید بتواند بدون اجرای Nest و اتصال به بانک تست شود. برای این کار هسته می‌گوید از درگاه چه می‌خواد و یک adapter بیرونی آن قرارداد رو با API واقعی بانک پیاده می‌کنه. در تست فقط adapter رو عوض می‌کنم.

**Example** Checkout به PaymentPort وابسته است. درگاه بانکی و fake تست دو adapter هستن. برای CRUD خیلی ساده، نگاشت و قرارداد اضافه رو فقط در مرزهایی می‌ذارم که تغییر یا تست مستقل ارزش دارد.

**Follow-up questions**

- [785. Hexagonal design — What is an inbound port?](topics/08-architecture.md#785-hexagonal-design--what-is-an-inbound-port) · Inbound Port در Hexagonal Architecture چیست؟
- [786. Hexagonal design — What is an outbound port?](topics/08-architecture.md#786-hexagonal-design--what-is-an-outbound-port) · Outbound Port چیست؟

### 105. When is CQRS worth the extra complexity?

CQRS چه زمانی ارزش دارد؟

وقتی مدل ثبت سفارش برای گزارش‌گیری دست‌وپاگیر شده، CQRS ارزش بررسی دارد. سفارش رو با قواعد کامل خودش ثبت می‌کنم ولی داشبورد از یک مدل خلاصه و بهینه برای خواندن می‌خواند. هر دو مدل حتی می‌تونن در یک دیتابیس باشن.

**Example** جدول تجمیعی فروش روزانه رو از رویداد سفارش می‌سازم. داشبورد چند ثانیه عقب می‌مونه. وضعیت قطعی پرداخت رو از منبع نوشتن می‌خوانم.

**Follow-up questions**

- [805. CQRS read models — What is a projection?](topics/08-architecture.md#805-cqrs-read-models--what-is-a-projection) · Projection در CQRS چیست؟
- [806. CQRS read models — How do you quantify staleness?](topics/08-architecture.md#806-cqrs-read-models--how-do-you-quantify-staleness) · چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟

### 106. How do you migrate away from a monolith incrementally?

مهاجرت تدریجی از مونولیت چگونه انجام می‌شود؟

از بخشی شروع می‌کنم که وابستگی کم و دلیل مشخص برای جداسازی دارد. مثلاً برای گزارش، اول خروجی قدیم و جدید رو روی یک داده مقایسه می‌کنم. بعد بخشی از ترافیک رو منتقل می‌کنم و تا اطمینان از صحت نتیجه راه برگشت رو باز می‌ذارم.

**Example** برای گزارش ابتدا خروجی دو مسیر رو روی دادهٔ یکسان مقایسه می‌کنم، سپس درصد مصرف‌کنندگان جدید رو بالا می‌برم. اگر اختلاف یا تأخیر از حد گذشت، مسیر خواندن رو برمی‌گردانم.

**Follow-up questions**

- [100. How do you choose between a modular monolith and microservices?](topics/08-architecture.md#100-how-do-you-choose-between-a-modular-monolith-and-microservices-) · Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟
- [795. Microservice boundaries — What is a distributed monolith?](topics/08-architecture.md#795-microservice-boundaries--what-is-a-distributed-monolith) · Distributed Monolith چیست؟

### 107. How do you resolve an architecture disagreement as a technical lead?

چگونه اختلاف فنی تیم روی انتخاب معماری را حل می‌کنید؟

اول روشن می‌کنم اختلاف سر چه چیزی است. مثلاً اگر انتخاب بین Kafka و صف معمولی است، نیاز به بازخوانی، حجم پیک و توان نگهداری تیم رو مشخص می‌کنیم. اگر هنوز ابهام داشتیم همان مورد پرریسک رو آزمایش می‌کنیم و دلیل تصمیم و زمان بازبینی رو در ADR می‌نویسیم.

**Example** برای اختلاف Kafka و صف ساده، نیاز به replay، ترتیب هر سفارش، نرخ پیک و زمان بازیابی رو تست می‌کنم. صاحب تصمیم و مهلت رو از ابتدا روشن می‌کنم.

**Follow-up questions**

- [829. Architecture decisions — How do you prioritize technical debt?](topics/08-architecture.md#829-architecture-decisions--how-do-you-prioritize-technical-debt) · چطور بدهی فنی را اولویت‌بندی کنیم؟
- [825. Architecture decisions — How do you compare build and buy?](topics/08-architecture.md#825-architecture-decisions--how-do-you-compare-build-and-buy) · چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟

### 795. Microservice boundaries — What is a distributed monolith?

Distributed Monolith چیست؟

اگر برای یک تغییر کوچک مجبورم چهار سرویس رو با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه رو می‌دم ولی هنوز استقلال انتشار ندارم. Distributed Monolith هزینه شبکه، خطای جزئی و استقرار چند Process را دارد ولی تغییر دامنه هنوز Lockstep است. مرزها، Data Ownership و جهت ارتباط را اصلاح و در صورت نیاز سرویس‌ها ادغام می‌کنم.

**Example** اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش رو جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

**Follow-up questions**

- [796. Microservice boundaries — When should services merge?](topics/08-architecture.md#796-microservice-boundaries--when-should-services-merge) · چه زمانی دو Microservice را با هم ادغام کنیم؟
- [797. Microservice boundaries — How small should a service be?](topics/08-architecture.md#797-microservice-boundaries--how-small-should-a-service-be) · مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

## [DevOps and Kubernetes](topics/09-devops.md)

### 108. How do you deploy a NestJS application across multiple Kubernetes pods?

چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟

در Kubernetes از Deployment برای تعریف Image و تعداد Replicaهای API استفاده می‌کنم، از Service برای مسیریابی به Podهای Ready و در صورت نیاز از Ingress برای مسیر ورودی استفاده می‌کنم. خود API باید Stateless باشه و Session، فایل و Job قابل بازیابی خارج از حافظه یک Pod نگه داشته بشن. منابع مشترک مثل DB Connection Pool رو هم با بیشترین تعداد Replica تنظیم می‌کنم.

**Example** سه Pod از NestJS Deploy می‌کنم. Session رو در Redis و فایل رو در Object Storage نگه می‌دارم. Migration یک Job جداست تا هم‌زمان در هر سه Pod اجرا نشه. HPA طبق بار واقعی تعداد نمونه رو تنظیم می‌کنه.

```bash
kubectl scale deployment/orders --replicas=3
kubectl rollout status deployment/orders
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

**Follow-up** Deployment، Service، HPA، Readiness، Migration Job و Connection Pool.

### 109. How do you manage zero-downtime deployment and rollback?

چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟

در انتشار تدریجی اول باید Pod جدید واقعاً آماده شود و بعد Pod قبلی از مدار خارج شود. اگر منابع کافی داشته باشم maxUnavailable رو صفر و maxSurge رو یک می‌ذارم. نسخهٔ قبلی باید با schema جدید هم کار کند تا برگشت به آن ممکن باشه.

**Example** دو نسخه باید با schema مشترک کار کنند. اگر p95 یا خطای 5xx بدتر شد انتشار رو متوقف و image رو برمی‌گردانم. rollback برنامه migration دیتابیس رو برنمی‌گرداند. در canary ابتدا سهم کوچکی از ترافیک رو می‌سنجم.

**Follow-up questions**

- [114. What should a Node.js CI/CD pipeline include?](topics/09-devops.md#114-what-should-a-nodejs-cicd-pipeline-include) · یک CI/CD مناسب تیم Node چه مراحلی دارد؟
- [907. CI quality gates — What should block a merge?](topics/09-devops.md#907-ci-quality-gates--what-should-block-a-merge) · چه چیزی باید جلوی Merge را در CI بگیرد؟

### 110. How do readiness, liveness and startup probes differ?

تفاوت readiness و liveness و startup probe چیست؟

readiness می‌گوید الان می‌شه به این Pod درخواست داد یا نه. اگر liveness چند بار پشت سر هم شکست بخورد، container دوباره راه‌اندازی می‌شه. startup برای برنامه‌ای است که بالا آمدنش طول می‌کشد تا دو بررسی دیگر زودتر از موعد شروع نشوند.

**Example** اگر دیتابیس مشترک قطع شود و liveness همه به آن متصل باشه، همه بی‌جهت restart می‌شن. زنده بودن پردازش رو از امکان ارائهٔ سرویس جدا می‌کنم.

**Follow-up questions**

- [108. How do you deploy a NestJS application across multiple Kubernetes pods?](topics/09-devops.md#108-how-do-you-deploy-a-nestjs-application-across-multiple-kubernetes-pods-) · چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟
- [113. How do images, containers, pods, Deployments and StatefulSets relate?](topics/09-devops.md#113-how-do-images-containers-pods-deployments-and-statefulsets-relate) · فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟

### 111. How does the Horizontal Pod Autoscaler choose a replica count?

HPA چگونه تعداد پاد را تغییر می‌دهد؟

HPA وضعیت فعلی رو با هدف مقایسه می‌کنه. مثلاً اگر چهار Pod به‌طور متوسط ۹۰٪ CPU درخواستی‌شان رو مصرف کنند و هدف ۶۰٪ باشه، برآورد اولیه شش Pod است. برای صفی که بیشتر منتظر شبکه است، سن پیام‌ها می‌تونه معیار بهتری از CPU باشه.

**Example** در تقریب ساده با ۴ Pod و مصرف ۹۰٪ در برابر هدف ۶۰٪، تعداد مطلوب سقف ۴ ضربدر ۹۰ تقسیم بر ۶۰ یعنی ۶ است. پنجرهٔ پایداری و حداقل و حداکثر روی نتیجه اثر دارند.

**Follow-up questions**

- [868. Autoscaling — How do you choose maxReplicas?](topics/09-devops.md#868-autoscaling--how-do-you-choose-maxreplicas) · چطور maxReplicas را تعیین کنیم؟
- [871. Autoscaling — What does a node autoscaler solve?](topics/09-devops.md#871-autoscaling--what-does-a-node-autoscaler-solve) · Node Autoscaler چه مشکلی را حل می‌کند؟

### 112. Why can adding pods exhaust database connections?

چرا با زیاد شدن Pod خطای اتصال دیتابیس می‌گیریم؟

با اضافه شدن هر Pod معمولاً یک pool جدید هم ساخته می‌شه. اگر ده Pod هرکدام ۳۰ اتصال باز کنند، یک DB با سقف ۲۰۰ جواب نمی‌ده. تعداد اتصال رو برای بیشترین تعداد Pod، از جمله زمان rollout، حساب می‌کنم و سهم workerها رو هم کنار می‌ذارم.

**Example** برای سقف ۲۰۰، رزرو ۴۰ برای سایر مصرف‌کنندگان و حداکثر ۱۰ پردازش API، سقف نظری هر pool برابر ۱۶ است. با زمان انتظار و توان واقعی DB معمولاً از عدد کوچک‌تر شروع می‌کنم.

**Follow-up questions**

- [111. How does the Horizontal Pod Autoscaler choose a replica count?](topics/09-devops.md#111-how-does-the-horizontal-pod-autoscaler-choose-a-replica-count) · HPA چگونه تعداد پاد را تغییر می‌دهد؟
- [862. Resource management — What does a resource request affect?](topics/09-devops.md#862-resource-management--what-does-a-resource-request-affect) · Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟

### 113. How do images, containers, pods, Deployments and StatefulSets relate?

فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟

image بستهٔ آمادهٔ اجراست و container نمونهٔ در حال اجرای آن. Kubernetes یک یا چند container رو در Pod زمان‌بندی می‌کنه. Deployment Podهای قابل جایگزینی رو مدیریت می‌کنه. وقتی هر نمونه هویت ثابت و دیسک خودش رو بخواهد، StatefulSet رو بررسی می‌کنم.

**Example** برای API بی‌حالت Deployment کافیه. StatefulSet برای عضو نیازمند هویت پایدار مفید است ولی خودش replication دیتابیس یا backup رو حل نمی‌کنه.

**Follow-up questions**

- [108. How do you deploy a NestJS application across multiple Kubernetes pods?](topics/09-devops.md#108-how-do-you-deploy-a-nestjs-application-across-multiple-kubernetes-pods-) · چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟
- [851. Service discovery — How does a Service find pods?](topics/09-devops.md#851-service-discovery--how-does-a-service-find-pods) · Service در Kubernetes چطور Podها را پیدا می‌کند؟

### 114. What should a Node.js CI/CD pipeline include?

یک CI/CD مناسب تیم Node چه مراحلی دارد؟

وابستگی‌ها رو از روی lockfile نصب می‌کنم، بررسی نوع و تست‌ها رو اجرا می‌کنم و image رو یک بار می‌سازم. همان image رو در محیط تست و تولید به کار می‌برم. بعد از انتشار هم یک مسیر واقعی مثل ثبت سفارش رو تست می‌کنم.

**Example** همان digest تست‌شده رو به تولید می‌برم. اگر ثبت سفارش آزمایشی یا SLO خراب شد انتشار متوقف می‌شه. تغییر schema رو از حذف نهایی ستون جدا می‌کنم.

**Follow-up questions**

- [109. How do you manage zero-downtime deployment and rollback?](topics/09-devops.md#109-how-do-you-manage-zero-downtime-deployment-and-rollback-) · چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟
- [907. CI quality gates — What should block a merge?](topics/09-devops.md#907-ci-quality-gates--what-should-block-a-merge) · چه چیزی باید جلوی Merge را در CI بگیرد؟

### 115. How do you troubleshoot CrashLoopBackOff?

اگر Pod در CrashLoopBackOff باشد چه می‌کنید؟

به جای اینکه مدام Pod رو restart کنم، اول علت خروج آخرین container، لاگ اجرای قبلی و رخدادهای Pod رو می‌خوانم. اگر OOMKilled بوده مصرف حافظه رو بررسی می‌کنم. اگر probe برنامه رو متوقف کرده، زمان شروع و مسیر سلامت رو می‌بینم.

**Example** اگر OOMKilled و رشد حافظه بعد از هر batch دیده شود، اندازهٔ batch و نگهداری مرجع رو بررسی می‌کنم. بالا بردن limit فقط ممکنه زمان بخرد.

```bash
kubectl describe pod orders-abc
kubectl logs orders-abc --previous
kubectl get events --sort-by=.metadata.creationTimestamp
```

**Follow-up questions**

- [917. Incident triage — Where do you check recent changes?](topics/09-devops.md#917-incident-triage--where-do-you-check-recent-changes) · در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟
- [918. Incident triage — How do you diagnose Pending?](topics/09-devops.md#918-incident-triage--how-do-you-diagnose-pending) · چطور علت وضعیت Pending پاد را پیدا کنیم؟

### 851. Service discovery — How does a Service find pods?

Service در Kubernetes چطور Podها را پیدا می‌کند؟

سرویس از روی اسم Deployment Podها رو پیدا نمی‌کنه. selector آن باید با label Podها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice رو بررسی می‌کنم. Selector سرویس labels را match می‌کند و EndpointSlice مقصدهای آماده را منعکس می‌کند. IP ثابت سرویس، تغییر IP Podها را پنهان می‌کند.

**Example** اگر label Pod app=orders و selector سرویس app=order باشه، با وجود سه Pod سالم مقصدی پیدا نمی‌شه. پس از تطبیق باید سه نشانی آماده ببینیم.

```bash
kubectl get pods --show-labels
kubectl get svc orders -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=orders
```

**Follow-up questions**

- [855. Service discovery — How do pods resolve another namespace?](topics/09-devops.md#855-service-discovery--how-do-pods-resolve-another-namespace) · Pod چطور نام Service در Namespace دیگر را Resolve کند؟
- [852. Service discovery — port or targetPort?](topics/09-devops.md#852-service-discovery--port-or-targetport) · فرق port و targetPort در Service چیست؟

### 904. Batch workloads — What does concurrencyPolicy Forbid do?

concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشه، اجرای بعدی هم‌زمان شروع نمی‌شه. دو CronJob جدا با این گزینه همدیگر رو متوقف نمی‌کنن. Forbid مانع اجرای هم‌زمان دو Job متعلق به همان CronJob می‌شود. اجرای نوبت بعدی ممکن است skip شود.

**Example** اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شه. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

**Follow-up questions**

- [903. Batch workloads — CronJob or a timer inside every pod?](topics/09-devops.md#903-batch-workloads--cronjob-or-a-timer-inside-every-pod) · CronJob بهتر است یا Timer داخل هر Pod؟
- [905. Batch workloads — Why should jobs be idempotent?](topics/09-devops.md#905-batch-workloads--why-should-jobs-be-idempotent) · چرا Job باید Idempotent باشد؟

## [Databases](topics/10-database.md)

### 116. How do you diagnose a slow query and choose an index?

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

اول Query کند رو از Trace یا pg_stat_statements با Parameter و Workload نماینده پیدا می‌کنم. EXPLAIN ANALYZE و BUFFERS رو بررسی می‌کنم تا بفهمم مشکل از Scan زیاد، Sort، Join، Cardinality Estimate یا I/O هست. Index رو بر اساس شرط WHERE، ترتیب ORDER BY، Selectivity و تعداد Row خروجی انتخاب می‌کنم. ایجاد Index هزینه Storage و Write داره، پس فقط با بررسی Plan و Benchmark قبل و بعد تصمیم می‌گیرم. اگر Table کوچک یا Query بخش بزرگی از داده رو بخواد ممکنه Seq Scan ارزان‌تر باشه.

**Example** برای آخرین ۲۰ سفارش یک مشتری، customer_id شرط Equality و created_at و id ترتیب قطعی نتایج رو می‌سازن. Composite Index مناسب رو در محیط کنترل‌شده ایجاد و p95 Query، Buffer read و اثر روی Insert رو مقایسه می‌کنم.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up** EXPLAIN ANALYZE، Composite Index، Covering Index، Selectivity، Cardinality Estimate و Write Amplification.

### 117. How does ACID apply to a bank transfer?

ACID را با انتقال پول توضیح دهید.

در انتقال وجه، Atomicity یعنی Debit و Credit با هم Commit یا Rollback بشن. Consistency یعنی بعد عملیات قواعدی مثل عدم موجودی منفی و توازن Ledger حفظ بشن. Isolation تعیین می‌کنه دو انتقال concurrent نتونن از یک موجودی دوبار خرج کنن؛ برای این کار Lock یا Conditional Update مناسب انتخاب می‌کنم. Durability یعنی پس از Commit موفق، تغییر طبق تضمین Storage و WAL در Recovery حفظ بشه. خود Transaction قانون موجودی غیرمنفی یا مبلغ مثبت رو تعریف نمی‌کنه؛ این قواعد رو در Schema و Domain مشخص و Enforce می‌کنم.

**Example** در انتقال از A به B، هر دو حساب رو به ترتیب ID قفل و موجودی A رو بررسی می‌کنم. سپس Debit، Credit و Transfer Record با شناسه یکتا ثبت می‌شن. اگر یک عملیات خطا بده، همه Rollback می‌شن و Retry همون شناسه انتقال نباید اثر جدید بسازه.

**Follow-up** Atomicity، Consistency، Isolation، Durability، Idempotency Key، Deadlock و WAL.

### 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

PostgreSQL چهار سطح استاندارد Isolation رو قبول می‌کنه، اما Read Uncommitted عملاً مثل Read Committed رفتار می‌کنه. Read Committed برای هر Statement Snapshot جدید می‌گیره و ممکنه دو SELECT یک Transaction داده متفاوت ببینن. Repeatable Read Snapshot باثبات داره و Dirty، Non-repeatable و Phantom Read معمول رو حذف می‌کنه، اما Write Skew ممکنه رخ بده. Serializable نتیجه Transactionهای موفق رو با یک ترتیب سری معتبر سازگار می‌کنه و در تعارض می‌تونه خطای Serialization Failure بده. برای انتخاب سطح باید Invariant، هزینه Contention و Retry رو بررسی کنم.

**Example** دو پزشک هر دو در Snapshot می‌بینن دیگری در شیفته و همزمان از شیفت خارج می‌شن. برای حفظ قانون حداقل یک پزشک، یا یک رکورد مشترک شیفت رو با ترتیب مناسب Lock می‌کنم یا از Serializable با Retry کامل Transaction و بررسی مجدد Rule استفاده می‌کنم.

**Follow-up** Dirty Read، Non-repeatable Read، Phantom Read، Lost Update، Write Skew، MVCC و SQLSTATE 40001.

### 119. How do deadlocks arise and how can you prevent them?

Deadlock چگونه ایجاد و مهار می‌شود؟

Deadlock چرخه انتظار بین Transactionهایی هست که هر کدوم Lock موردنیاز دیگری رو نگه داشتن. PostgreSQL چرخه رو تشخیص می‌ده و یکی از Transactionها رو با 40P01 Abort می‌کنه. گرفتن Lockها با ترتیب ثابت، کوتاه نگه داشتن Transaction و پرهیز از Network I/O داخل مرز Lock احتمال وقوع رو کم می‌کنه. اگر Deadlock رخ داد کل Transaction رو با تعداد Retry محدود و Backoff تکرار می‌کنم و Idempotency اثر تجاری رو حفظ می‌کنم. برای تشخیص، pg_stat_activity، pg_locks و Deadlock Log رو بررسی می‌کنم.

**Example** در انتقال A به B و B به A، هر دو Transaction حساب با ID کوچک‌تر رو اول با FOR UPDATE قفل می‌کنن. Lockها به ترتیب ثابت گرفته می‌شن و بعد از Commit آزاد می‌شن. در خطای 40P01، Caller با همون Transfer ID و Transaction تازه تلاش می‌کنه.

**Follow-up** Wait-for Graph، FOR UPDATE، SQLSTATE 40P01، lock_timeout، pg_blocking_pids و Retry Budget.

### 120. How do you choose between SQL and NoSQL?

SQL و NoSQL را چگونه انتخاب می‌کنید؟

از شکل داده و پرس‌وجوی اصلی شروع می‌کنم. دفتر مالی با قید و تراکنش و گزارش‌های چندجدولی معمولاً با SQL راحت‌تر است. اگر هر بار یک سند کامل با ساختار متغیر می‌خوانم، مدل سندی رو هم می‌سنجم. صرفاً زیاد بودن داده دلیل مهاجرت به NoSQL نیست.

**Example** برای دفترکل از قیود و تراکنش رابطه‌ای استفاده می‌کنم. برای مشخصات متفاوت کالا اول JSONB در همان DB رو می‌سنجم تا هزینهٔ دیتابیس دوم توجیه شود.

**Follow-up questions**

- [1019. Document modeling — Embed or reference?](topics/10-database.md#1019-document-modeling--embed-or-reference) · برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟
- [1020. Document modeling — Why avoid unbounded arrays?](topics/10-database.md#1020-document-modeling--why-avoid-unbounded-arrays) · چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟

### 121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?

تفاوت INNER JOIN و LEFT JOIN و شرط ON و WHERE چیست؟

با INNER JOIN مشتری بدون سفارش در خروجی نیست ولی با LEFT JOIN می‌مونه. نکته این است که اگر بعداً در WHERE شرط پرداخت‌شده بودن سفارش رو بگذارم دوباره آن مشتری حذف می‌شه. برای حفظ مشتری بی‌خرید شرط رو در ON می‌ذارم.

**Example** برای شمارش سفارش پرداخت‌شده حتی برای مشتری بدون خرید، فیلتر رو در ON و شمارش رو روی شناسهٔ سفارش می‌ذارم تا پاسخ صفر باشه.

```sql
SELECT c.id, COUNT(o.id) AS paid_count
FROM customers c LEFT JOIN orders o
ON o.customer_id=c.id AND o.status='paid'
GROUP BY c.id;
```

**Follow-up questions**

- [954. Join algorithms — When is a nested loop efficient?](topics/10-database.md#954-join-algorithms--when-is-a-nested-loop-efficient) · Nested Loop Join چه زمانی کارآمد است؟
- [955. Join algorithms — How does a hash join work?](topics/10-database.md#955-join-algorithms--how-does-a-hash-join-work) · Hash Join چطور عمل می‌کند؟

### 122. How do you find the latest order per customer?

چگونه آخرین سفارش هر مشتری را پیدا می‌کنید؟

برای هر مشتری با ROW_NUMBER سفارش‌ها رو از جدید به قدیم شماره می‌زنم و ردیف یک رو برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه رو هم می‌ذارم تا در صورت برابر بودن زمان، جواب قطعی باشه. از ROW_NUMBER با PARTITION BY customer_id و ORDER BY created_at DESC, id DESC استفاده می‌کنم تا تساوی timestamp هم قطعی باشد. PostgreSQL گزینه DISTINCT ON نیز دارد.

**Example** MAX زمان به‌تنهایی بقیهٔ ستون‌ها رو انتخاب نمی‌کنه و ممکنه چند سفارش زمان برابر داشته باشن. برای پذیرش همهٔ تساوی‌ها از RANK با زمان تنها استفاده می‌کنم.

```sql
WITH ranked AS (
 SELECT o.*, row_number() OVER (
   PARTITION BY customer_id ORDER BY created_at DESC,id DESC
 ) AS rn FROM orders o
) SELECT * FROM ranked WHERE rn=1;
```

**Follow-up questions**

- [972. Common SQL tasks — How do you find top three products per category?](topics/10-database.md#972-common-sql-tasks--how-do-you-find-top-three-products-per-category) · چطور سه محصول برتر هر دسته را پیدا کنیم؟
- [969. Common SQL tasks — How do you find duplicate emails?](topics/10-database.md#969-common-sql-tasks--how-do-you-find-duplicate-emails) · چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟

### 937. Index design — How do you order composite index columns?

ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟

برای آخرین سفارش‌های پرداخت‌شدهٔ یک شرکت، اول tenant_id و status رو که با تساوی فیلتر می‌شن می‌ذارم. بعد created_at و id رو به ترتیب نمایش اضافه می‌کنم. با EXPLAIN می‌بینم مرتب‌سازی اضافه حذف شده یا نه.

**Example** با شناسهٔ یکتا در انتهای ترتیب، دو سفارش هم‌زمان هم جای ثابت دارند. اگر بیشتر گزارش‌ها فیلتر status ندارند اثر ستون میانی رو در plan جدا بررسی می‌کنم.

```sql
CREATE INDEX orders_lookup ON orders
  (tenant_id, status, created_at DESC, id DESC);
```

**Follow-up questions**

- [938. Index design — What is a covering index?](topics/10-database.md#938-index-design--what-is-a-covering-index) · Covering Index چیست؟
- [939. Index design — What does INCLUDE add in PostgreSQL?](topics/10-database.md#939-index-design--what-does-include-add-in-postgresql) · پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

### 989. MVCC maintenance — What does MVCC provide?

MVCC چه قابلیتی فراهم می‌کند؟

با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تونه نسخهٔ قبلی معتبر رو ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه رو می‌بیند به سطح isolation بستگی دارد. MVCC نسخه‌های مختلف ردیف را برای snapshotها حفظ می‌کند. خوانندگان و نویسندگان معمولاً بدون قفل متقابل مستقیم کار می‌کنند.

**Example** اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر رو خوانده باشه، نشست دوم می‌تونه تغییر رو commit کند و نشست اول همچنان نسخهٔ قبلی رو ببیند.

**Follow-up questions**

- [990. MVCC maintenance — Why do dead tuples accumulate?](topics/10-database.md#990-mvcc-maintenance--why-do-dead-tuples-accumulate) · چرا Dead Tupleها جمع می‌شوند؟
- [991. MVCC maintenance — What does VACUUM reclaim?](topics/10-database.md#991-mvcc-maintenance--what-does-vacuum-reclaim) · VACUUM چه فضایی را آزاد می‌کند؟

### 1009. Replication — Logical or physical replication?

تفاوت Logical Replication و Physical Replication چیست؟

در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شن. در تکثیر منطقی می‌تونم مثلاً فقط تغییرات جدول فروش رو به سامانهٔ گزارش بفرستم. Physical replication تغییرات سطح WAL و ساختار فیزیکی را دنبال می‌کند. Logical replication امکان انتشار تغییرات جدول‌های منتخب بر اساس هویت ردیف را می‌دهد.

**Example** برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی رو بررسی می‌کنم.

**Follow-up questions**

- [1010. Replication — Synchronous or asynchronous commit?](topics/10-database.md#1010-replication--synchronous-or-asynchronous-commit) · فرق Synchronous Commit و Asynchronous Commit چیست؟
- [1011. Replication — How do you measure replica lag?](topics/10-database.md#1011-replication--how-do-you-measure-replica-lag) · چطور Replica Lag را اندازه بگیریم؟

## [Caching and Redis](topics/11-cache.md)

### 124. How does cache-aside work and how do you limit stale reads?

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

در Cache-aside مسئول مدیریت کش خود Application است. ابتدا Cache Key مناسب را بررسی می‌کنم و در Hit مقدار معتبر را برمی‌گردانم. در Miss از Database می‌خوانم و نتیجه را با TTL در Redis قرار می‌دهم. در مسیر Write ابتدا تغییر DB را Commit و سپس Cache Invalidation را انجام می‌دهم تا خواننده بعدی مقدار جدید را بگیرد. چون DB و Cache یک تراکنش مشترک ندارند، حذف کلید ممکن است شکست بخورد یا یک خواننده قدیمی مقدار قبلی را بعد از حذف دوباره ذخیره کند. برای کاهش ناسازگاری از Outbox و Retry پایدار، Version Check و TTL محدود استفاده می‌کنم. برای موجودی یا قیمت نهایی پرداخت، مرجع معتبر تصمیم‌گیری خود Database است.

**Example** برای price:tenant:42 ابتدا Redis را می‌خوانم. اگر موجود نبود از DB می‌گیرم و TTL کوتاه می‌گذارم. بعد از تغییر قیمت، Cache را با Event پایدار باطل می‌کنم و مبلغ سفارش را دوباره از DB اعتبارسنجی می‌کنم.

**Follow-up questions**

- [1030. Cache economics — How many database reads remain?](topics/11-cache.md#1030-cache-economics--how-many-database-reads-remain) · بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟
- [1029. Cache economics — How do you compute hit ratio?](topics/11-cache.md#1029-cache-economics--how-do-you-compute-hit-ratio) · Cache Hit Ratio را چطور حساب کنیم؟

### 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

Cache Stampede زمانی است که انقضا یا حذف یک کلید پرمصرف باعث شود تعداد زیادی درخواست هم‌زمان برای بازسازی همان کلید به مبدأ برسند. Cache Penetration درخواست مکرر یا تصادفی برای داده ناموجود است که دائماً Miss تولید می‌کند. Cache Avalanche زمانی رخ می‌دهد که تعداد زیادی کلید تقریباً هم‌زمان منقضی شوند یا کل Cache از دسترس خارج شود و ناگهان بار DB بالا برود. برای Stampede از Singleflight، Lock محدود و Stale-While-Revalidate، برای Penetration از Negative Cache، اعتبارسنجی و Bloom Filter، و برای Avalanche از TTL Jitter، Warmup تدریجی و Admission Control استفاده می‌کنم. همه این روش‌ها باید با سقف Staleness، Capacity و پایش Hit/Miss و DB هماهنگ باشند.

**Example** برای صفحه اصلی پربازدید فقط یک Refresh فعال می‌کنم؛ برای شناسه محصول ناموجود Cache منفی کوتاه دارم و TTL میلیون‌ها کلید را تصادفی پخش می‌کنم تا هم‌زمان منقضی نشوند.

**Follow-up questions**

- [1049. Stampede control — What does singleflight do?](topics/11-cache.md#1049-stampede-control--what-does-singleflight-do) · Singleflight چه کاری انجام می‌دهد؟
- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods) · آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

### 126. How do write-through and write-behind caching differ?

Write Through و Write Behind چه فرقی دارند؟

در Write-through نوشتن از مسیر Cache-aware انجام می‌شود و قبل از اعلام موفقیت، تغییر لازم در Storage اصلی هم ثبت می‌شود. این رویکرد خواندن بعدی را سریع‌تر می‌کند اما Write Latency به هر دو لایه وابسته است و شکست میان آن‌ها هنوز نیازمند طراحی Consistency است. در Write-behind یا Write-back، تغییر در Cache یا صف نوشتن پذیرفته می‌شود و بعداً به Storage اصلی منتقل می‌شود. این روش Batching و Throughput را بهتر می‌کند، ولی تأخیر ثبت، از دست رفتن تغییرات Pending و ترتیب عملیات ریسک‌های اصلی‌اند. اگر تحمل از دست رفتن داده کم باشد، مسیر Write باید Durable و دارای Checkpoint، Retry و Idempotency باشد. انتخاب بر اساس Invariant داده، RPO و نیاز پاسخ‌گویی انجام می‌شود.

**Example** برای شمارنده بازدید، افزایش‌ها را در Redis تجمیع و دوره‌ای Persist می‌کنم؛ در سیستم مالی مبلغ را قبل از پاسخ موفق در Ledger تراکنشی ثبت می‌کنم.

**Follow-up questions**

- [128. When should you use local caching or Redis?](topics/11-cache.md#128-when-should-you-use-local-caching-or-redis) · چه زمانی cache محلی و چه زمانی Redis؟
- [1033. Cache economics — When is caching a net loss?](topics/11-cache.md#1033-cache-economics--when-is-caching-a-net-loss) · چه زمانی هزینه کش از منفعتش بیشتر است؟

### 127. How do TTL, eviction, LRU and LFU differ?

تفاوت TTL و Eviction و LRU و LFU چیست؟

TTL مشخص می‌کند کلید پس از چه زمانی از نظر سیاست Expiration قابل استفاده نیست. Eviction حذف پیش از انقضا برای رعایت سقف حافظه Redis است و با Expiration تفاوت دارد. در LRU کلید کمتر اخیراً استفاده‌شده اولویت حذف دارد، در LFU کلید کم‌تکرارتر شانس حذف بیشتری دارد. Redis پیاده‌سازی تقریبی این سیاست‌ها را دارد. سیاست allkeys همه کلیدها و volatile فقط کلیدهای دارای Expiry را نامزد می‌کند. TTL را بر اساس تازگی و Eviction Policy را بر اساس الگوی دسترسی، maxmemory و قابلیت بازسازی داده تعیین می‌کنم؛ کلید دارای TTL از Eviction مصون نیست.

**Example** Cache محصولات قابل بازسازی را با allkeys-lfu و TTL مناسب نگه می‌دارم. Session یا State حساس را در Instance جدا با سیاست متناسب با دوام و هشدار ظرفیت قرار می‌دهم.

**Follow-up questions**

- [1105. Eviction policy — How does volatile-lru differ?](topics/11-cache.md#1105-eviction-policy--how-does-volatile-lru-differ) · تفاوت volatile-lru و allkeys-lru چیست؟
- [1107. Eviction policy — When does LFU beat LRU?](topics/11-cache.md#1107-eviction-policy--when-does-lfu-beat-lru) · LFU چه زمانی از LRU بهتر است؟

### 128. When should you use local caching or Redis?

چه زمانی cache محلی و چه زمانی Redis؟

Local Cache داخل حافظه هر Process یا Pod قرار دارد و دسترسی بدون رفت‌وبرگشت شبکه را فراهم می‌کند. برای داده کوچک، نسبتاً ثابت و قابل بازسازی مناسب است، ولی هر Instance نسخه جداگانه دارد و Invalidation سراسری دشوارتر است. Redis یک Cache مشترک شبکه‌ای است و برای هماهنگی بین Instanceها، TTL، ساختارهای داده و عملیات اتمیک مشترک مناسب‌تر است؛ هزینه Network Latency و Dependency جدید را اضافه می‌کند. برای Hot Keyها می‌توان L1 محلی جلوی L2 Redis قرار داد، به شرط تعیین TTL و نسخه معتبر. برای شمارنده سراسری یا Lock، حافظه محلی چند Pod نمی‌تواند هماهنگی مشترک تضمین کند.

**Example** فهرست استان‌ها را با LRU محلی نگه می‌دارم ولی Rate Limit کاربر را با INCR یا Lua در Redis مشترک اعمال می‌کنم. p95، Hit Ratio و حجم حافظه هر لایه را جدا می‌سنجم.

**Follow-up questions**

- [1122. Two-level caching — What happens if Redis goes down?](topics/11-cache.md#1122-two-level-caching--what-happens-if-redis-goes-down) · اگر Redis قطع شود چه می‌کنیم؟
- [126. How do write-through and write-behind caching differ?](topics/11-cache.md#126-how-do-write-through-and-write-behind-caching-differ) · Write Through و Write Behind چه فرقی دارند؟

### 1034. Cache keys — What belongs in the key?

چه اطلاعاتی در Cache Key قرار بگیرد؟

Cache Key باید تمام ابعاد مؤثر بر Representation را مشخص کند؛ Resource ID به تنهایی در سیستم چندمستاجری کافی نیست. Tenant معتبر، نسخه Schema، پارامترهای نرمال‌شده، ارز، زبان و Scope یا سطح دسترسی مؤثر را در صورت نیاز لحاظ می‌کنم. تعیین Tenant و Authorization باید سمت سرور انجام شود، نه با مقدار کنترل‌شده توسط Client. Keyها را قابل پیش‌بینی، دارای Namespace و بدون داده حساس خام طراحی می‌کنم. برای Migration قالب از Version Prefix و TTL استفاده می‌کنم و خطای Cross-Tenant را با تست بررسی می‌کنم.

**Example** price:v2:shop17:42:IRR:retail با price:v2:shop18:42:IRR:wholesale متفاوت است و هرکدام تنها پس از اعتبارسنجی Tenant و مجوز خوانده می‌شوند.

**Follow-up questions**

- [1036. Cache keys — How do you migrate key formats?](topics/11-cache.md#1036-cache-keys--how-do-you-migrate-key-formats) · چطور قالب Cache Key را مهاجرت دهیم؟
- [1038. Cache keys — What causes key explosion?](topics/11-cache.md#1038-cache-keys--what-causes-key-explosion) · چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

### 1047. Invalidation — What if invalidation delivery fails?

اگر پیام Invalidation نرسد چه کنیم؟

شکست Invalidation پس از Commit باعث می‌شود Database نسخه جدید و Cache نسخه قبلی داشته باشند. برای رفع Dual-write، درخواست Invalidation را در Transactional Outbox همراه تغییر DB ثبت می‌کنم و Worker آن را با Retry محدود، Backoff و Idempotency اجرا می‌کند. حذف یا به‌روز کردن باید نسبت به ترتیب نسخه‌ها امن باشد. TTL ماندن نسخه قدیمی را محدود می‌کند و برای عملیات حساس Read از مرجع معتبر انجام می‌شود. Lag، سن قدیمی‌ترین Outbox Event و نرخ خطای Invalidation را پایش و در صورت عبور از SLO هشدار می‌دهم.

**Example** اگر Redis هنگام ویرایش قیمت قطع باشد، Commit DB و Outbox انجام می‌شود. بعد از بازگشت Redis، Worker رویداد را دوباره انجام می‌دهد و نسخه قدیمی باطل می‌شود.

**Follow-up questions**

- [1046. Invalidation — When is namespace rotation cheaper?](topics/11-cache.md#1046-invalidation--when-is-namespace-rotation-cheaper) · چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟
- [1048. Invalidation — How do you reject a late stale fill?](topics/11-cache.md#1048-invalidation--how-do-you-reject-a-late-stale-fill) · چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

### 1049. Stampede control — What does singleflight do?

Singleflight چه کاری انجام می‌دهد؟

Singleflight درخواست‌های هم‌زمان برای یک Cache Key را روی یک عملیات Load مشترک جمع می‌کند. اولین درخواست Promise مربوط به خواندن DB را ایجاد و بقیه همان Promise را دریافت می‌کنند؛ پس از Success یا Error باید In-flight Entry پاک شود. این روش تعداد Queryها را در یک Process کاهش می‌دهد ولی بین Podهای مستقل به‌تنهایی هماهنگی ندارد. برای چند Pod از Lock محدود یا سازوکار مشترک مناسب استفاده می‌کنم و برای Waiterها Deadline، Error Handling و Fallback تعریف می‌کنم. تعداد عملیات فعال و بار DB را با تست هم‌زمانی بررسی می‌کنم.

**Example** اگر ۱۰۰۰ درخواست در یک Pod برای همان Key و با Load دویست میلی‌ثانیه‌ای برسند، فقط یک فراخوانی load انتظار می‌رود و همه نتیجه مشترک را دریافت می‌کنند.

```js
const inflight = new Map()
function oncePerKey(key,load) {
  if (!inflight.has(key)) {
    const pending = Promise.resolve().then(() => load(key))
      .finally(() => inflight.delete(key))
    inflight.set(key,pending)
  }
  return inflight.get(key)
}
```

**Follow-up questions**

- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods) · آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟
- [1051. Stampede control — How does stale-while-revalidate work?](topics/11-cache.md#1051-stampede-control--how-does-stale-while-revalidate-work) · Stale-While-Revalidate چطور عمل می‌کند؟

### 1079. Redis transactions — What does MULTI do?

دستور MULTI در Redis چه کاری انجام می‌دهد؟

MULTI Connection را در حالت Queue کردن فرمان‌ها قرار می‌دهد. EXEC فرمان‌های ثبت‌شده را پشت‌سرهم بدون Interleaving فرمان Client دیگر اجرا و نتیجه هر فرمان را برمی‌گرداند. DISCARD قبل از EXEC صف را لغو می‌کند. MULTI به‌تنهایی از تغییر داده‌ای که قبل از شروع Transaction خوانده‌ام محافظت نمی‌کند و Rollback خودکار برای همه خطاهای Runtime هم ندارد. برای تصمیم وابسته به مقدار قبلی، قبل از Read از WATCH استفاده می‌کنم یا شرط و تغییر را داخل Lua اجرا می‌کنم. Connection اختصاصی و کوتاه بودن Transaction مهم‌اند.

**Example** دو درخواست مقدار coupon:remaining برابر 1 را می‌خوانند. MULTI/DECR/EXEC هر دو را کم می‌کند؛ WATCH یا Lua شرط remaining>0 را برای جلوگیری از مصرف دوگانه اعمال می‌کند.

```text
WATCH coupon:remaining
GET coupon:remaining
# Only proceed if the returned value is > 0
MULTI
DECR coupon:remaining
EXEC
```

**Follow-up questions**

- [1080. Redis transactions — What does WATCH provide?](topics/11-cache.md#1080-redis-transactions--what-does-watch-provide) · WATCH در تراکنش Redis چه کاربردی دارد؟
- [1081. Redis transactions — How do you handle an aborted EXEC?](topics/11-cache.md#1081-redis-transactions--how-do-you-handle-an-aborted-exec) · اگر EXEC لغو شد چه کنیم؟

### 1095. Redis high availability — Does Sentinel shard keys?

آیا Sentinel کلیدها را Shard می‌کند؟

Sentinel برای Failover و کشف Primary در یک مجموعه Replication است. همه کلیدهای Dataset معمولاً در Primary و Replicaهای همان مجموعه وجود دارند و Sentinel بار Write یا حافظه را روی چند Shard تقسیم نمی‌کند. Redis Cluster فضا را به Hash Slot تقسیم و مالکیت آن‌ها را میان Primaryها توزیع می‌کند؛ هر Primary می‌تواند Replica برای HA داشته باشد. اگر حجم داده و Throughput از ظرفیت یک Primary عبور کند، Cluster یا Sharding طراحی‌شده مناسب‌تر است. انتخاب Client، عملیات چندکلیدی و هزینه Resharding را هم بررسی می‌کنم.

**Example** اگر Dataset در RAM یک سرور جا نمی‌شود، افزودن Sentinel بیشتر مشکل حافظه را حل نمی‌کند. Cluster با چند Primary و Replica برای هر Shard ظرفیت و Failover را جداگانه تأمین می‌کند.

**Follow-up questions**

- [1094. Redis high availability — What does Sentinel manage?](topics/11-cache.md#1094-redis-high-availability--what-does-sentinel-manage) · Redis Sentinel چه چیزی را مدیریت می‌کند؟
- [1096. Redis high availability — Can a replica return stale data?](topics/11-cache.md#1096-redis-high-availability--can-a-replica-return-stale-data) · آیا Replica می‌تواند داده قدیمی برگرداند؟

## [Design Patterns and Modular Architecture](topics/12-patterns.md)

### 129. How do you apply SOLID to a payment service?

SOLID را در یک مثال پرداخت توضیح دهید.

SOLID مجموعه پنج اصل طراحی نرم‌افزار است که هدف آن کاهش وابستگی بین اجزا و ساده‌تر کردن تغییرات آینده است. در یک سیستم پرداخت، SRP یعنی محاسبه مبلغ، پردازش پرداخت و ارسال رسید مسئولیت‌های جداگانه داشته باشند. OCP یعنی افزودن درگاه جدید با اضافه کردن پیاده‌سازی جدید ممکن باشد. LSP تضمین می‌کند همه درگاه‌ها قرارداد رفتاری مشترکی را رعایت کنند. ISP قابلیت‌هایی مانند پرداخت و بازپرداخت را در Interfaceهای متناسب با نیاز مصرف‌کننده قرار می‌دهد. DIP هم باعث می‌شود منطق پرداخت به Abstraction وابسته باشد و انتخاب درگاه واقعی خارج از Business Logic انجام شود. نتیجه این طراحی، امکان توسعه و تست مستقل هر بخش است.

**Example** Checkout فقط به PaymentGateway وابسته‌ست. MellatGateway و SamanGateway از طریق DI قابل جایگزینی هستن، Refund یک Capability جداست و محاسبه مبلغ و ارسال رسید هرکدوم مسئولیت مستقل دارن.

```ts
interface PaymentGateway {
  charge(amount: number): Promise<PaymentResult>;
}
interface RefundGateway {
  refund(transactionId: string): Promise<void>;
}
class CheckoutService {
  constructor(private readonly payment: PaymentGateway) {}
  checkout(amount: number) { return this.payment.charge(amount); }
}
// Register MellatGateway or a test double at the composition root.
```

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Testability.

### 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

Strategy برای تغییر الگوریتم یا رفتار یک عملیات طراحی شده است. Factory مسئول انتخاب و ساخت Object مناسب است و Adapter وظیفه تبدیل Interface ناسازگار به Interface موردنیاز سیستم را دارد. بنابراین Strategy مشخص می‌کند عملیات چگونه انجام شود، Factory مشخص می‌کند کدام پیاده‌سازی ساخته شود و Adapter ارتباط آن پیاده‌سازی را با یک سیستم یا کتابخانه خارجی ممکن می‌کند. این سه Pattern می‌توانند همزمان در یک سیستم استفاده شوند، چون هرکدام مسئله مستقلی را حل می‌کنند.

**Example** ShippingFactory بر اساس نوع ارسال، StandardShipping یا ExpressShipping Strategy انتخاب می‌کنه. PostAdapter درخواست داخلی CalculateShipping رو به فرمت API شرکت پست تبدیل می‌کنه.

**Follow-up** Strategy vs State، Factory Method، Abstract Factory، Ports and Adapters.

### 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

Decorator با قرار گرفتن دور یک Object، رفتار آن را گسترش می‌دهد و Interface اصلی را حفظ می‌کند. Proxy نیز نماینده Object اصلی است، اما هدف اصلی آن مدیریت نحوه دسترسی به Object است، مانند کنترل مجوز یا ایجاد آن در اولین استفاده. Facade یک Interface ساده‌تر و سطح بالاتر در اختیار مصرف‌کننده قرار می‌دهد تا برای انجام یک عملیات درگیر چندین Component داخلی نشود. از نظر ساختار، هر سه می‌توانند از Composition استفاده کنند. هدف و مسئولیتی که برای Wrapper تعریف شده است مشخص می‌کند کدام Pattern به کار رفته است.

**Example** LoggingPaymentGateway زمان و نتیجه پرداخت رو ثبت می‌کنه، AuthorizationProxy اجازه Download رو بررسی می‌کنه و CheckoutFacade هماهنگی Order و Payment رو پشت یک API تجاری می‌ذاره.

**Follow-up** Structural Patterns، Wrapper، Composition، Proxy Invariants و Coupling.

### 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

Module Boundary مشخص می‌کند کدام رفتار و داده تحت مالکیت یک Module است و کدام بخش از آن برای سایر Moduleها قابل استفاده است. اجزای داخلی Module باید بتوانند مستقل تغییر کنند و مصرف‌کنندگان بیرونی فقط از Public Interface آن استفاده کنند. در NestJS با imports و exports دسترسی Providerها را مشخص می‌کنیم، ولی برای حفظ کامل Boundary باید جهت Importها و دسترسی به Repositoryهای داخلی را هم کنترل کنیم. Lint Rule و Architecture Test می‌توانند این محدودیت‌ها را بررسی کنند. نتیجه این است که تغییر Schema یا Business Rule یک Module به سایر بخش‌های سیستم سرایت نمی‌کند.

**Example** OrdersModule به جای UPDATE مستقیم جدول Inventory، از reserve(productId, quantity) روی Public API انبار استفاده می‌کنه. تغییر ساختار داخلی انبار نباید OrdersService رو مجبور به تغییر کنه.

**Follow-up** Module Encapsulation، Cohesion، Dependency Inversion، Circular Dependency و DDD Bounded Context.

### 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

Observer یک رابطه مستقیم بین Subject و Observerهای ثبت‌شده روی آن ایجاد می‌کند. زمانی که وضعیت Subject تغییر می‌کند، Observerها از طریق Callback یا Listener مطلع می‌شوند. در Pub/Sub، Publisher پیام را به یک Topic یا کانال منتشر می‌کند و Subscriberها از طریق واسطی مثل Broker پیام را دریافت می‌کنند. Publisher نیازی به شناخت گیرنده‌ها ندارد. تفاوت مهم، میزان Coupling و نحوه تحویل پیام است. Observer برای ارتباطات داخلی یک Process رایج است، در حالی که Pub/Sub می‌تواند ارتباط بین سرویس‌های مستقل را پوشش دهد. دوام پیام، ترتیب و Retry به امکانات پیاده‌سازی بستگی دارد.

**Example** برای تغییر محلی Config از Observer/EventEmitter استفاده می‌کنم. برای ارسال Invoice بعد از OrderCreated بین سرویس‌ها از Broker، Outbox و Idempotent Consumer استفاده می‌کنم تا Crash باعث از دست رفتن Event نشه.

**Follow-up** EventEmitter، Pub/Sub، Broker، Fan-out، Delivery Semantics و Lifecycle.

### 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

Dependency Injection یک Mechanism است که تعیین می‌کند Class چگونه Dependency موردنیاز خود را دریافت کند. با انتقال مسئولیت ساخت وابستگی به یک Container یا Component بیرونی، Class می‌تواند بدون ساختن Dependency از آن استفاده کند. Dependency Inversion یک Design Principle از SOLID است که تعیین می‌کند لایه‌های High-level و Low-level به چه چیزی وابسته باشند. ممکن است یک Class از طریق Constructor یک Concrete Implementation دریافت کند و DI داشته باشد، اما همچنان به همان کلاس مشخص وابسته باشد. برای رعایت DIP، هر دو سمت به Abstraction وابسته می‌شوند و DI پیاده‌سازی مناسب را در زمان اجرا به مصرف‌کننده تحویل می‌دهد.

**Example** اگر Constructor به شکل `constructor(private gateway: MellatGateway)` باشه، NestJS می‌تونه همان کلاس رو تزریق کنه و DI رعایت شده. برای رعایت DIP، Type وابستگی رو PaymentGateway قرار می‌دم. چون Interface در Runtime جاوااسکریپت وجود نداره، یک Symbol به عنوان Injection Token تعریف می‌کنم و Container در Production سرویس بانک و در Test یک Mock رو با همون Token تحویل می‌ده. منطق CheckoutService ثابت می‌مونه و نیاز به نصب یا فراخوانی SDK بانک داخل Unit Test ندارم.

```ts
interface PaymentGateway {
  charge(amount: number): Promise<string>;
}
const PAYMENT_GATEWAY = Symbol('PAYMENT_GATEWAY');
@Injectable()
class CheckoutService {
  constructor(@Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway) {}
  charge(amount: number) { return this.gateway.charge(amount); }
}
// providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatGateway }]
```

**Follow-up** DI یعنی نحوه تأمین Dependency، DIP یعنی جهت Dependency در طراحی. IoC Container، Injection Token، Composition Root، Mock و Coupling موضوع‌های تکمیلی مهمن.

### 1154. State machine — How do you model allowed transitions?

چطور گذارهای مجاز State Machine را مدل کنیم؟

State Machine مدلی است که وضعیت‌های معتبر یک Object و مسیرهای مجاز تغییر بین آن‌ها را مشخص می‌کند. هر Transition از یک State مشخص و یک Action شروع می‌شود و باید شرایط لازم را بررسی کند تا به State بعدی برسد. اگر عملیات در وضعیت فعلی مجاز نباشد، سیستم خطای قابل پیش‌بینی برمی‌گرداند. علاوه بر مدل داخل حافظه، تغییر State و Side Effectهای وابسته باید در برابر درخواست‌های همزمان و Failure نیز سازگار باقی بمانند.

**Example** Order pending می‌تونه paid یا cancelled بشه. Order paid فقط با refund workflow به refunded می‌ره. مستقیم تغییر status از cancelled به paid رو رد می‌کنم.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

**Follow-up** Finite State Machine، Guards، Transition Table، optimistic locking.

### 1160. Factories — How does Factory Method vary construction?

Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟

Factory Method یک Method ایجاد محصول در یک Creator تعریف می‌کند و اجازه می‌دهد سازنده‌های مختلف نوع محصول واقعی را تغییر دهند. منطق اصلی Creator می‌تواند محصول را از طریق Interface مشترک استفاده کند و جزئیات ساخت آن به Factory Method واگذار شود. در پیاده‌سازی کلاسیک این تغییر با Override در Subclass انجام می‌شود. وقتی Variation محدود به نحوه ساخت Object است، یک Factory Function تزریقی نیز می‌تواند در TypeScript همان هدف طراحی را به شکل Composition دنبال کند.

**Example** ExportJobBase فرآیند Export رو اجرا می‌کنه و createWriter در CsvExportJob و JsonExportJob Writer متفاوت می‌سازه.

```ts
interface Writer { write(rows: Row[]): Promise<void> }
abstract class ExportJob {
  protected abstract createWriter(): Writer;
  async run(rows: Row[]) {
    await this.createWriter().write(rows);
  }
}
class CsvExportJob extends ExportJob {
  protected createWriter(): Writer { return new CsvWriter(); }
}
```

**Follow-up** Factory Method، Product Interface، Template Method، inheritance trade-off.

### 1200. Repository — What is Unit of Work?

Unit of Work چیست؟

Unit of Work الگویی برای هماهنگی مجموعه تغییراتی است که باید در یک واحد کاری ثبت شوند. این الگو مشخص می‌کند تغییرات مربوط به یک Use Case چگونه جمع‌آوری یا به یک Context مشترک متصل شوند و در نهایت همه با هم Commit یا در صورت Failure Rollback شوند. در ORMها نحوه پیاده‌سازی متفاوت است. در TypeORM وقتی چند Repository در یک Transaction کار می‌کنند، باید Transactional EntityManager یکسان را استفاده کنند. این مرز مانع ثبت بخشی از یک عملیات چندمرحله‌ای می‌شود.

**Example** در Checkout رزرو Inventory، ثبت Order و Outbox داخل یک DataSource.transaction انجام می‌شه. اگر یکی شکست خورد همه تغییرات DB Rollback می‌شن.

```ts
await dataSource.transaction(async manager => {
  const inventory = manager.getRepository(Inventory);
  const changed = await inventory.createQueryBuilder().update()
    .set({ available: () => 'available - 1' })
    .where('id = :id AND available > 0', { id: productId }).execute();
  if (changed.affected !== 1) throw new Error('Out of stock');
  await manager.getRepository(Order).insert(order);
  await manager.getRepository(OutboxEvent).insert(event);
});
```

**Follow-up** Unit of Work، transaction boundary، EntityManager، QueryRunner.

### 1204. Singleton — What does a process singleton guarantee?

Singleton در یک Process چه تضمینی می‌دهد؟

Singleton تضمین می‌کند در محدوده مشخصی از برنامه فقط یک Instance از Object مربوطه ساخته یا استفاده شود. در Node.js این محدوده معمولاً یک Process، Module Cache یا DI Container مشخص است. Worker Thread، Process و Pod دیگر محیط اجرایی مستقلی دارند و Singleton آن‌ها می‌تواند Instance جداگانه‌ای باشد. بنابراین باید محدوده Singleton را مشخص کنیم و برای هماهنگی بین Replicaها از یک سازوکار مشترک بیرون از حافظه Process استفاده کنیم.

**Example** ApiConfigService یک Singleton در Nest Context هست، اما سه Pod سه Instance مستقل دارن. برای Job یکتا به Coordination مشترک نیاز داریم.

**Follow-up** Singleton Scope، DI Lifecycle، cluster، distributed coordination.

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

اول مشخص می‌کنم کندی محدود به یک Endpoint، یک Pod یا کل سیستم هست و از چه زمانی شروع شده. p95/p99، Throughput و Error Rate رو کنار CPU، RSS، Heap، Event Loop Delay و وضعیت Connection Pool بررسی می‌کنم. با Distributed Trace زمان Request رو به Queue Wait، Database، Network و پردازش داخل Node تقسیم می‌کنم. اگر CPU یا Event Loop مسئله باشه CPU Profile می‌گیرم و اگر حافظه در حال رشده Heap Snapshot و مسیر Retention رو بررسی می‌کنم. بعد روی Bottleneck واقعی تغییر می‌دم و قبل و بعدش رو با Workload یکسان می‌سنجم.

**Example** فرض کن p99 ثبت سفارش از ۲۰۰ms به ۹۰۰ms رسیده. Trace نشون می‌ده Query فقط ۳۰ms طول می‌کشه ولی درخواست ۷۰۰ms منتظر Connection هست. Transactionهای طولانی و Pool Saturation رو اصلاح و تعداد Connectionهای هر Pod رو با ظرفیت DB هماهنگ می‌کنم. اگر کمبود ظرفیت تأیید شد، Scale Out رو بر اساس بار واقعی انتخاب می‌کنم.

**Follow-up** Profiling، APM، Event Loop Utilization، p99، Connection Pooling و Load Testing.

### 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

در Node.js کد JavaScript هر Event Loop روی Thread خودش اجرا می‌شه. libuv کارهای I/O غیرمسدودکننده شبکه رو با سیستم عامل مدیریت می‌کنه و برای بعضی عملیات مثل FS، Crypto و dns.lookup یک Thread Pool داره. Worker Threads برای اجرای JavaScript CPU-bound در Thread جدا و داخل همون Process کاربرد دارن و هر Worker V8 Isolate خودش رو داره. Cluster چند Process مستقل با حافظه و Event Loop مستقل ایجاد می‌کنه که می‌تونن ترافیک HTTP رو بین خودشون تقسیم کنن. در Kubernetes معمولاً چند Pod با Process مستقل هم این نقش Scale Out رو انجام می‌دن. در Vertical Scaling منابع CPU و RAM یک Instance رو افزایش می‌دم و برای استفاده از Coreهای بیشتر باید از Process یا Worker مناسب استفاده کنم. در Horizontal Scaling تعداد Instanceها رو زیاد می‌کنم و ترافیک رو با Load Balancer بین آن‌ها توزیع می‌کنم. برای API Stateless، Session و داده پایدار رو خارج از حافظه محلی نگه می‌دارم تا هر Instance بتونه درخواست بعدی رو پاسخ بده. برای سرویس Stateful، مالکیت و جابه‌جایی State، Replication و Consistency باید جدا طراحی بشه. ظرفیت DB، Cache، Broker و Poolها رو هم بررسی می‌کنم، چون افزایش Instanceهای API ممکنه Bottleneck رو به Dependency منتقل کنه.

**Example** برای گزارش‌گیری CPU-bound از Worker Pool محدود استفاده می‌کنم، اما برای سرویس HTTP پرترافیک چند Pod قرار می‌دم و Pool دیتابیس رو با تعداد Replicaها تنظیم می‌کنم. برای Query یا HTTP معمولی معمولاً Worker Thread اضافه لازم نیست.

**Follow-up** Worker Threads، Cluster، UV_THREADPOOL_SIZE، SharedArrayBuffer، IPC، Vertical Scaling، Horizontal Scaling، Stateless و Stateful.

### 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

وقتی فایل حجیم رو کامل در Buffer بخونم، حافظه هر Request متناسب با اندازه فایل رشد می‌کنه. Stream اجازه می‌ده داده رو در قطعه‌های کوچک دریافت و به مقصد ارسال کنم. Backpressure سرعت خواندن منبع رو با توان Writable هماهنگ می‌کنه تا صف داخلی نامحدود نشه. pipeline هم Error، پایان و Cleanup Streamها رو مدیریت می‌کنه. highWaterMark آستانه Buffering هست و برای سقف واقعی حافظه باید تعداد Streamهای همزمان و بافرهای همه مراحل رو در نظر بگیرم.

**Example** در API دانلود سند چند گیگابایتی از createReadStream و pipeline به HTTP Response استفاده می‌کنم. اگر Client کند باشه سرعت دریافت داده از Disk متناسب کم می‌شه و ۳GB وارد RAM Process نمی‌شه. برای قطع اتصال Client و خطای Stream هم Cleanup انجام می‌شه.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**Follow-up** Readable/Writable، highWaterMark، drain، pipeline، AbortSignal و Object Mode.

### 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

async/await باعث می‌شه Function بتونه هنگام انتظار برای Promise اجرای خودش رو موقتاً متوقف کنه و Thread آزاد بشه. اما کد Synchronous قبل و بعد از await روی همان Event Loop اجرا می‌شه. مثالش JSON.parse یا Loop سنگین داخل یک async Function هست که سایر Requestها رو تا پایان محاسبه معطل می‌کنه. برای CPU-bound سنگین Worker Thread یا Job مستقل در نظر می‌گیرم و برای محاسبه قابل تقسیم از Chunkهای محدود و Yield واقعی به Event Loop استفاده می‌کنم.

**Example** اگر یک Endpoint فایل JSON ۱۰۰MB رو parse کنه، async بودن Handler کمکی به آزاد شدن Thread هنگام parse نمی‌کنه. حجم ورودی رو محدود می‌کنم و Parse مرحله‌ای یا Worker متناسب با Workload ارزیابی می‌کنم.

**Follow-up** Call Stack، Microtask starvation، CPU-bound vs I/O-bound، Event Loop Delay.

### 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

Latency زمان تکمیل هر Request هست، Throughput تعداد Requestهای پردازش‌شده در واحد زمانه و Percentile مثل p99 رفتار کندترین بخش کاربران رو قابل مشاهده می‌کنه. p99 برابر مقداریه که حدود ۹۹ درصد نمونه‌ها حداکثر در اون زمان تکمیل شدن. Average ممکنه تعداد کمی Timeout یا Request خیلی کند رو پنهان کنه. در بررسی Performance معمولاً p50 و p95/p99 رو کنار Throughput و Error Rate می‌ذارم تا سرعت به قیمت افزایش خطا ارزیابی نشه.

**Example** در ۱۰۰هزار درخواست با p99=800ms تقریباً هزار مورد در Tail کند قرار دارن. اگر Throughput زیاد شده ولی p99 و Timeout بدتر شدن، ظرفیت واقعی مورد قبول SLO افزایش پیدا نکرده.

**Follow-up** Percentile، Tail Latency، RPS، Little's Law، Histogram و SLO.

### 1229. Event loop metrics — What is event loop delay?

Event Loop Delay چیست؟

Event Loop Delay یا Lag نشون می‌ده Event Loop چقدر دیر می‌تونه کار زمان‌بندی‌شده رو اجرا کنه. اگر یک Callback طولانی، GC Pause یا عملیات Sync داشته باشم، Timerها و I/O Callbackهای منتظر دیرتر اجرا می‌شن. در Node با monitorEventLoopDelay توزیع Delay رو ثبت می‌کنم و p95/p99 اون رو کنار CPU، ELU و Latency API بررسی می‌کنم. Delay بالا نشونه وجود فشار یا Blocking هست و برای پیدا کردن Function مشکل‌دار ممکنه به CPU Profile نیاز داشته باشم.

**Example** اگر p99 Event Loop Delay همزمان با p99 API بالا بره و CPU Profile یک JSON.parse سنگین نشون بده، Parsing یا اندازه ورودی رو کنترل می‌کنم.

**Follow-up** perf_hooks، histogram nanoseconds، ELU، GC pause و CPU profile.

### 1234. libuv pool — Which tasks commonly use the pool?

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

libuv Thread Pool در Node.js برای عملیات مشخصی مثل بخش زیادی از APIهای Async فایل، بعضی Cryptoها مثل pbkdf2 و scrypt، zlib و dns.lookup به کار می‌ره. Network Socket معمولاً از I/O غیرمسدودکننده سیستم عامل استفاده می‌کنه و برای هر Connection یک Worker نیاز نداره. این Pool در Process مشترکه و اندازه پیش‌فرض معمولاً چهار Thread هست. وقتی چند API سنگین همزمان ازش استفاده کنن باید Concurrency رو کنترل کنم.

**Example** اگر همزمان هزار pbkdf2 async انجام بدم، fs.readFile هم ممکنه به خاطر Queue Pool دیر شروع بشه.

**Follow-up** UV_THREADPOOL_SIZE، dns.lookup vs dns.resolve، crypto، fs.

### 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

heapUsed مقدار حافظه مصرفی Objectهای JavaScript داخل V8 Heap رو نشون می‌ده، heapTotal اندازه Heap تخصیص‌یافته و RSS کل حافظه Resident Process شامل Heap، Native Memory، Code و Stack رو شامل می‌شه. external و arrayBuffers هم برای بررسی Buffer و حافظه بیرون از Heap مهمن. اگر RSS رشد می‌کنه ولی heapUsed ثابت مونده، علاوه بر JS Objectها سراغ Buffer، Native Addon و Memory Allocator می‌رم.

**Example** در Upload بزرگ heapUsed ثابت ولی external و RSS بالا می‌رن. Stream Buffering و Retention Native Bufferها رو بررسی می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

**Follow-up** process.memoryUsage، external، arrayBuffers، fragmentation.

### 1269. Database bottlenecks — What is the first pool metric to inspect?

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

وقتی API کند شده و Trace زمان DB بالایی نشون می‌ده، قبل از تغییر Query زمان انتظار دریافت Connection از Pool رو از Query Execution Time جدا می‌کنم. Pool Wait، Active/Idle Connection و طول Transactionها می‌گن آیا ظرفیت Connection در اشغاله یا SQL واقعاً کند اجرا می‌شه. افزایش Pool بدون بررسی ظرفیت Database می‌تونه تعداد Queryهای رقابتی و Lock Wait رو بیشتر کنه.

**Example** در PostgreSQL Query p95=20ms ولی انتظار Pool=600ms هست. Long Transactionها و Client release رو بررسی می‌کنم قبل از افزایش max pool.

**Follow-up** Connection pooling، acquisition time، pg_stat_activity، saturation.

### 1284. Load testing — What is an open workload model?

Open Workload Model در تست بار چیست؟

در Open Workload Model نرخ شروع درخواست‌ها مستقل از سرعت پاسخ سرور تعیین می‌شه. اگر سرویس کند بشه، بار ورودی همچنان سعی می‌کنه با نرخ هدف وارد بشه و Queue و Overload دیده می‌شن. در Closed Model تعداد Userهای فعال مشخصه و هر User معمولاً بعد از پایان درخواست قبلی دوباره درخواست می‌ده. برای سرویس با RPS ورودی ثابت، Open Model نماینده بهتریه و Dropped Iteration رو هم گزارش می‌کنم.

**Example** در k6 از constant-arrival-rate برای ۱۰۰۰ RPS استفاده می‌کنم تا اگر API کند شد نرخ ورودی به شکل مصنوعی کم نشه؛ Dropped Iteration را هم بررسی می‌کنم.

**Follow-up** Open/closed workload، arrival rate، coordinated omission.

## [Web Security](topics/14-security.md)

### 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

Authentication مشخص می‌کنه Caller کیه، مثلاً با Password، MFA یا Token معتبر. Authorization بعد از شناخت هویت تصمیم می‌گیره اون Identity برای Action روی Resource مشخص چه مجوزی داره. حتی کاربر Authenticateشده ممکنه اجازه دسترسی نداشته باشه.

**Example** در NestJS AuthGuard هویت رو Validate می‌کنه و Policy/Guard مالکیت Order و Tenant رو بررسی می‌کنه. نبود هویت معمولاً 401 و نبود مجوز 403 هست.

**Follow-up** RBAC، ABAC، ACL، 401/403 و BOLA.

### 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

JWT رو فقط Decode نمی‌کنم؛ Signature با Key و Algorithm مورداعتماد، issuer، audience، exp و nbf طبق Policy بررسی می‌شن. Token باید برای همون API و نوع دسترسی صادر شده باشه. برای Revocation فوری Access Token کوتاه‌عمر یا کنترل Server-side در نظر می‌گیرم.

**Example** API پرداخت فقط Token صادرشده از IdP معتبر و Audience payment-api رو می‌پذیره. Payload حساس هم داخل JWT معمولی نمی‌ذارم.

**Follow-up** JWS/JWE، JWKS، Key Rotation، Clock Skew، OAuth/OIDC.

### 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

CORS تعیین می‌کنه مرورگر اجازه خواندن Response Cross-origin رو داره. CSRF سوءاستفاده از Credential خودکار مرورگر برای درخواست ناخواسته‌ست. XSS اجرای محتوای Script مخرب در Context سایت قربانیه. هرکدوم کنترل متفاوت داره.

**Example** در Cookie Session از CSRF Token و SameSite، برای XSS از Context-aware Encoding و Sanitization، و برای CORS از Origin Allowlist استفاده می‌کنم.

**Follow-up** SOP، preflight، CSP، HttpOnly، Origin Check.

### 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

پسورد رو با Password Hashing اختصاصی مثل Argon2id و Salt تصادفی منحصر به‌فرد ذخیره می‌کنم. Work Factor رو با Benchmark انتخاب می‌کنم تا Brute Force پرهزینه و Login قابل تحمل باشه. SHA256 سریع برای این کار کافی نیست. در صورت نیاز Pepper جدا از DB در Secret Manager می‌مونه.

**Example** در Login Hash رو با Library معتبر Verify می‌کنم و در صورت قدیمی بودن پارامترها بعد Login موفق Rehash انجام می‌دم.

```ts
import * as argon2 from 'argon2';
const hash = await argon2.hash(password, { type: argon2.argon2id });
const valid = await argon2.verify(hash, submittedPassword);
// Store hash; benchmark memory/time cost under expected login load.
```

**Follow-up** Argon2id، bcrypt، Salt، Pepper، Rate Limit و Credential Stuffing.

### 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

برای SQL Injection باید ساختار Query از Value ورودی جدا باشه. از Parameterized Query یا QueryBuilder با Placeholder استفاده می‌کنم و برای نام Column/Sort که Parameter Value نیست از Allowlist. ORM در صورت Raw String Concatenation همچنان ممکنه آسیب‌پذیر باشه.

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

### 1329. Session cookies — What does HttpOnly protect?

پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟

HttpOnly مانع دسترسی مستقیم JavaScript مرورگر به Cookie از document.cookie می‌شه. Cookie همچنان همراه Request ارسال می‌شه، پس XSS می‌تونه Action انجام بده و CSRF هم باید کنترل بشه. HttpOnly مانع دسترسی JavaScript عادی به مقدار Cookie می‌شود. مرورگر همچنان cookie را به درخواست واجد شرایط پیوست می‌کند.

**Example** Session Cookie رو HttpOnly و Secure می‌ذارم و برای تغییر State CSRF Token بررسی می‌کنم.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

**Follow-up** Cookie flags، XSS، CSRF، SameSite.

### 1335. Token lifecycle — What is refresh rotation?

Refresh Token Rotation چیست؟

Refresh Rotation یعنی با هر استفاده موفق یک Refresh Token جدید صادر و قبلی نامعتبر بشه. State Token Family سمت Server برای تشخیص Reuse و Revoke نگه‌داری می‌شه. Refresh rotation با هر استفاده، refresh token جدید صادر و قبلی را مصرف‌شده می‌کند. reuse detection و سیاست token family ضروری هستند.

**Example** در Transaction، tokenHash قبلی با usedAt علامت‌گذاری و Refresh جدید ایجاد می‌شه.

**Follow-up** Token family، concurrency، reuse detection.

### 1344. OAuth and OIDC — OAuth or OpenID Connect?

تفاوت OAuth و OpenID Connect چیست؟

OAuth 2.0 چارچوب Authorization برای دسترسی Delegated به Resource هست. OIDC لایه Identity روی OAuth اضافه می‌کنه و ID Token برای شناخت هویت Client ارائه می‌ده. OAuth برای delegated authorization و OIDC لایه احراز هویت با ID Token و قواعد اعتبارسنجی مشخص فراهم می‌کند.

**Example** برای ورود با IdP از OIDC استفاده می‌کنم و Access Token جدا API سفارش رو می‌خونه.

**Follow-up** Authorization Code، ID Token، scopes، PKCE.

### 1355. Object authorization — Where do you enforce tenant isolation?

Tenant Isolation را کجای سیستم بررسی کنیم؟

Tenant Isolation رو در API/Service و Data Access با Scope قطعی tenantId بررسی می‌کنم و در صورت نیاز DB Row-level Security لایه اضافه می‌ده. tenantId ورودی کاربر به‌تنهایی Trust نمی‌شه. Tenant scope باید از context احراز هویت معتبر استخراج و در query و write اعمال شود. دفاع تکمیلی در DB مثل RLS ممکن است لازم باشد.

**Example** Repository سفارش فقط با tenantId استخراج‌شده از هویت معتبر Query می‌زنه.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

**Follow-up** RLS، claims، multi-tenancy، Authorization.

### 1376. Input validation — Why allowlist writable properties?

چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟

Writable Property Allowlist برای جلوگیری از Mass Assignment لازمه، چون Entity ممکنه فیلد role، ownerId یا status داخلی داشته باشه. فقط Fieldهای مجاز را از DTO به Domain Command Map می‌کنم. DTO و فهرست فیلدهای قابل نوشتن از mass assignment جلوگیری می‌کند. permission تغییر هر فیلد حساس نیز لازم است.

**Example** PATCH profile فقط name و avatar می‌گیره و حتی اگر role=admin ارسال شد اعمال نمی‌شه.

**Follow-up** Mass assignment، DTO whitelist، BOPLA.

## [Testing](topics/15-testing.md)

### 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

وقتی Test Strategy طراحی می‌کنم، اول مشخص می‌کنم هر نوع Test چه ریسکی رو باید پوشش بده. Unit Test روی یک Function یا Service و Business Rule اون با Dependencyهای کنترل‌شده تمرکز داره. Integration Test تعامل واقعی اجزا مثل DataSource، Transaction یا Message Broker رو بررسی می‌کنه. E2E Test از ورودی واقعی سیستم مثل HTTP Request تا نتیجه‌ای که Client می‌بینه ادامه پیدا می‌کنه. ترکیب این سه به من Feedback سریع برای تغییرات کوچک و اطمینان از رفتار واقعی سیستم می‌ده.

**Example** در Checkout ده‌ها حالت تخفیف رو Unit تست می‌کنم، رزرو موجودی همزمان و Rollback رو با PostgreSQL واقعی Integration می‌زنم و چند سناریوی اصلی مثل ثبت و پرداخت سفارش رو از HTTP تا وضعیت نهایی سفارش E2E بررسی می‌کنم.

**Follow-up** Test Pyramid، Testcontainers، Supertest، Mocking.

### 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

در Message Consumer مهم‌ترین مسئله اینه که Redelivery یا Crash باعث دوباره انجام شدن Business Operation نشه. برای حالت عادی قرارداد پیام و نتیجه Transaction رو بررسی می‌کنم. بعد پیام تکراری، Failure قبل از Commit، Failure بعد از Commit و قبل از ACK، Timeout و Poison Message رو با Broker واقعی شبیه‌سازی می‌کنم. در تست Idempotency صرفاً تعداد ACKها رو نمی‌شمرم؛ State نهایی دیتابیس و Side Effectهای واقعی باید درست باشن.

**Example** برای Invoice Consumer یک eventId مشخص Publish می‌کنم. بعد از Commit و قبل از ACK، اتصال Worker رو قطع می‌کنم. پیام بعد از اتصال دوباره تحویل داده می‌شه ولی Unique Constraint یا Inbox اجازه نمی‌ده Invoice دوم ساخته بشه. پیام خراب هم طبق Retry Policy به DLQ می‌ره.

**Follow-up** At-least-once، Idempotency، DLQ، real broker.

### 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

Mock، Stub و Fake همه نوعی Test Double هستن و کاربردهای متفاوتی دارن. Stub پاسخ قابل پیش‌بینی تولید می‌کنه تا مسیر خاصی رو تست کنم. Mock اجازه می‌ده تعامل و انتظارم از Callها رو بررسی کنم. Fake یک Implementation ساده ولی دارای رفتار واقعی محدوده. در Jest یک jest.fn می‌تونه هم Stub باشه هم Mock، بسته به اینکه فقط پاسخ می‌ده یا روی فراخوانی‌هاش Assertion می‌ذارم.

**Example** برای Checkout، بانک Stub خطای InsufficientBalance می‌ده، Mock بررسی می‌کنه ShipmentGateway صدا زده نشده و Fake Repository سفارش‌ها رو در حافظه نگه می‌داره. رفتار Lock و Unique Constraint رو جدا با دیتابیس واقعی تست می‌کنم.

**Follow-up** Spy، Test Double، jest.fn، Integration Test.

### 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

Flaky Test یعنی بدون تغییر منطقی در کد، یک بار Pass و یک بار Fail بشه. اول Failureهای CI، Seed، زمان اجرا و ترتیب تست‌ها رو نگه می‌دارم و تست رو هم مستقل و هم در Suite تکرار می‌کنم. معمولاً علت Race Condition، زمان واقعی، Shared State یا Dependency غیرقابل پیش‌بینیه. به جای زیاد کردن Sleep، منتظر شرط واقعی با Timeout مشخص می‌مونم و Fixture، Clock و منابع هر Test رو مستقل می‌کنم.

**Example** در تست Message Consumer به جای sleep ثابت یک ثانیه، تا Deadline مشخص بررسی می‌کنم Invoice با eventId همان تست ایجاد شده باشه. برای جلوگیری از تداخل Workerهای موازی، ID یکتا و منابع مجزا تعریف می‌کنم.

**Follow-up** Test isolation، fake timers، race condition، quarantine.

### 1415. Test case design — What is boundary value analysis?

Boundary Value Analysis در تست چیست؟

Boundary Value Analysis رو برای ورودی‌هایی به کار می‌برم که محدوده معتبر مشخص دارن. احتمال اشتباه‌های Off-by-one، شرط < و <= یا خطای Rounding در دو طرف مرز زیاده. مقدار دقیق مرز، یک واحد قبل و یک واحد بعد رو بر اساس نوع داده بررسی می‌کنم. علاوه بر خروجی معتبر، خطای کنترل‌شده و نداشتن Side Effect برای ورودی نامعتبر رو هم Assert می‌کنم.

**Example** برای محدودیت quantity بین ۱ و ۱۰۰، مقدارهای ۰،۱،۲،۹۹،۱۰۰ و ۱۰۱ رو تست می‌کنم.

**Follow-up** Equivalence partition، inclusive/exclusive bounds، validation.

### 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

برای تست Checkout لازم نیست به بانک واقعی وصل بشم. با Test.createTestingModule ماژول سرویس رو می‌سازم و Injection Token درگاه پرداخت رو با overrideProvider و useValue به Test Double وصل می‌کنم. Override باید قبل از compile انجام بشه تا Container همون Instance آزمایشی رو تزریق کنه. بعد خروجی Checkout و تعامل مهم با Gateway رو Assert می‌کنم.

**Example** PAYMENT_GATEWAY را با jest.fn charge که Success/Failure کنترل‌شده می‌ده Override می‌کنم.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

**Follow-up** Custom provider، Injection Token، Mock factory.

### 1440. Nest HTTP tests — How do you start a Nest test application?

چطور Nest Application را برای تست راه‌اندازی کنیم؟

برای HTTP Test در NestJS ابتدا TestingModule رو Compile می‌کنم، بعد createNestApplication و app.init رو اجرا می‌کنم. تنظیمات مهم Production مثل ValidationPipe و Global Filter باید در تست هم برقرار باشن. Supertest روی HTTP Server برنامه Request می‌زنه و Status، Header و Body رو بررسی می‌کنه. پس از Suite هم app.close رو await می‌کنم تا منابع آزاد بشن.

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

### 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

در تست فروش آخرین موجودی، باید Invariant دیتابیس رو ثابت کنم. دو Request همزمان برای یک کالای با stock=1 ارسال می‌کنم و مطابق قرارداد انتظار دارم یکی موفق و دیگری با Conflict یا خطای موجودی رد بشه. علاوه بر Response، از DB می‌خونم که stock صفر، تعداد رزرو معتبر یک و هیچ موجودی منفی وجود نداشته باشه. برای پوشش Race واقعی از Database Engine و Connectionهای مستقل استفاده می‌کنم.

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

### 1460. API contract tests — What is a consumer-driven contract?

Consumer-Driven Contract Test چیست؟

Consumer-driven Contract Testing یعنی تیم Consumer انتظار واقعی خودش از API یا Event Provider رو به شکل یک Contract قابل اجرا ثبت کنه. Provider در CI بررسی می‌کنه Implementation جدید هنوز اون انتظار رو برآورده می‌کنه. این روش برای تیم‌هایی که مستقل Deploy می‌کنن مفیده چون Breaking Change قبل از Release پیدا می‌شه. Health کل سیستم و رفتار واقعی Dependencyها همچنان با Integration و E2E سنجیده می‌شه.

**Example** Checkout انتظار transactionId و status از Payment API داره و Provider در CI Pact مربوطه رو اجرا می‌کنه.

**Follow-up** Pact، schema registry، provider verification.

### 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

Coverage درصد اجرای کده، نه درصد درست بودن رفتار. ممکنه Test تمام خط‌های یک Function رو اجرا کنه ولی حتی یک Assertion معنادار روی نتیجه نداشته باشه. برای Business Rule مهم، Boundary، خطا و اثر جانبی رو بررسی می‌کنم و کنار Coverage از Mutation Testing برای سنجش قدرت Assertion کمک می‌گیرم. افزایش عدد Coverage به تنهایی دلیل کافی برای Merge نیست.

**Example** تست Checkout تمام خط‌ها رو اجرا می‌کنه ولی مبلغ واقعی رو Assert نکرده. Mutation Testing این شکاف رو آشکار می‌کنه.

**Follow-up** Mutation score، assertion quality، risk.

## [Git and Version Control](topics/16-git.md)

### 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

Merge تاریخچه دو Branch رو با حفظ Commitهای موجود ترکیب می‌کنه و در صورت نیاز Merge Commit می‌سازه. Rebase Commitهای Branch رو مجدداً روی Base جدید اعمال می‌کنه و Hash اون‌ها می‌تونه تغییر کنه. برای Branch شخصی مرتب‌سازی با Rebase و برای History مشترک طبق سیاست تیم Merge رو انتخاب می‌کنم.

**Example** قبل PR شاخه feature رو روی origin/main Rebase می‌کنم تا Conflictها حل بشن. روی Branch مشترک بدون هماهنگی History Rewrite انجام نمی‌دم.

**Follow-up** Fast-forward، Merge Commit، Conflict و force-with-lease.

### 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

Reset موقعیت Branch/HEAD و بر اساس Mode، Index و Working Tree رو تغییر می‌ده. Revert اثر Commit قبلی رو با Commit جدید معکوس می‌کنه. Restore مسیر فایل یا Index رو به نسخه مشخص برمی‌گردونه. برای تغییر منتشرشده Revert و برای اصلاح Commit محلی Reset مناسب‌تره.

**Example** برای حذف اثر Release خراب از git revert <hash> استفاده می‌کنم. برای Unstage فایل بدون حذف Editها از git restore --staged <file> استفاده می‌کنم.

**Follow-up** Soft/Mixed/Hard، reflog، revert merge و path-specific reset.

### 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

Cherry-pick تغییرات Commit انتخابی رو روی Branch فعلی اعمال می‌کنه و Commit جدید می‌سازه. Bisect با جستجوی دودویی بین Commit سالم و خراب منشأ Regression رو پیدا می‌کنه. هر دو با تست قابل تکرار و Context نسخه بهتر نتیجه می‌دن.

**Example** Fix امنیتی main رو روی release/2.x backport می‌کنم. اگر Latency API بعد یکی از ۳۰ Commit بالا رفته، Bisect رو با Benchmark پایدار اجرا می‌کنم.

**Follow-up** -x، git bisect run، good/bad، Conflict.

### 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

برای چند Release در روز Trunk-based Development با Branchهای کوتاه مدت، PR کوچک، CI اجباری و Feature Flag انتخاب مناسبیه. Main باید قابل Release باشه و Deploy با Tag یا Image Digest قابل Trace بمونه. برای چند نسخه تحت پشتیبانی می‌تونیم Release Branch محدود داشته باشیم.

**Example** تیم Orders و Payment هر روز Merge می‌کنن و قابلیت ناقص پشت Flag هست. Hotfix نسخه قبلی با Backport و تست مستقل منتشر می‌شه.

**Follow-up** GitFlow، Protected Branch، Merge Queue، Release Strategy.

### 1522. Remote tracking — What does pull do?

git pull چه کاری انجام می‌دهد؟

git pull معمولاً fetch و بعد Integration با Merge، Rebase یا Fast-forward طبق Argument/Config انجام می‌ده. ممکنه Conflict یا تغییر Working Tree ایجاد بشه. Pull ابتدا fetch می‌کند و بعد طبق گزینه یا config merge یا rebase یا fast-forward انجام می‌دهد. نتیجه می‌تواند conflict داشته باشد.

**Example** در Branch شخصی git pull --rebase و روی main با Policy linear history از git pull --ff-only استفاده می‌کنم.

**Follow-up** pull.rebase، ff-only، fetch، merge.

### 1531. Merge behavior — What is a fast-forward?

Fast-Forward Merge چیست؟

Fast-forward وقتی ممکنه که Tip Branch فعلی Ancestor مقصد باشه. Git Ref رو جلو می‌بره و Merge Commit جدید لازم نیست. وقتی branch مقصد ancestor مبدأ باشد کافی است ref مقصد جلو برود. merge commit جدید نیاز نیست.

**Example** وقتی main فقط عقب‌تر از feature هست و Commit مستقل جدید نداره، git merge --ff-only feature موفق می‌شه.

**Follow-up** Ancestor، merge --no-ff، Commit graph.

### 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

edit در Interactive Rebase بعد از اعمال Commit متوقف می‌شه تا فایل‌ها یا Message رو تغییر بدم یا Commit رو Split کنم. بعد amend و rebase --continue اجرا می‌شه. edit rebase را بعد از replay commit متوقف می‌کند تا تغییر یا split انجام شود. بعد از stage و amend با continue پیش می‌روم.

**Example** Commit بزرگ را برای جدا کردن Migration و Logic در Branch شخصی Split می‌کنم.

**Follow-up** reset، amend، rebase --continue و Reflog.

### 1554. Safe collaboration — Why is an explicit expected revision stronger?

چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟

Lease با Expected SHA صریح یک شرط Compare-and-swap روی Tip Remote ایجاد می‌کنه. Lease پیش‌فرض ممکنه تحت تأثیر Fetch پس‌زمینه به‌روز بشه، پس در Rewrite حساس مقدار مورد بررسی رو صریح نگه می‌دارم. Lease مبتنی بر expected SHA صریح به ref remote-tracking تغییرکرده توسط fetch پس‌زمینه وابسته نیست. SHA باید قبلاً بررسی شده باشد.

**Example** بعد از Fetch و Review، git push --force-with-lease=refs/heads/feature:<sha> origin feature استفاده می‌شه.

**Follow-up** Lease، Remote Ref، race condition، Force Push.

### 1557. Release rollback — How do you revert a merge conceptually?

چطور اثر یک Merge Commit را با revert برگردانیم؟

برای Revert کردن Merge Commit باید Mainline Parent رو مشخص کنم چون Git باید بدونه اثر Merge نسبت به کدوم Parent معکوس بشه. git revert -m 1 <merge> در حالت متداول Parent اول رو Base می‌گیره. برای merge commit باید parent اصلی با گزینه -m مشخص شود تا Git تغییر نسبت به آن parent را معکوس کند. اثر بر mergeهای آینده مهم است.

**Example** اول git show --no-patch --pretty=%P <merge> رو بررسی می‌کنم و بعد با Parent صحیح Revert و تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

**Follow-up** Merge parents، mainline، revert of revert.

### 1561. Recovery — What is the reflog?

Reflog چیست؟

Reflog تغییرهای قبلی Refهای محلی مثل HEAD و Branch Tip رو ثبت می‌کنه. برای یافتن Commit قبل از Reset یا Rebase مفیده، حتی وقتی Ref فعلی به اون Commit اشاره نداره. Reflog تغییر موقعیت refها مثل HEAD را به شکل محلی ثبت می‌کند. commitهای از دسترس branch خارج‌شده ممکن است موقتاً قابل یافتن باشند.

**Example** git reflog و git show HEAD@{2} رو بررسی و با git branch recovery <hash> Commit رو حفظ می‌کنم.

```bash
git reflog --date=iso
```

**Follow-up** Expiry، Garbage Collection، recovery و ORIG_HEAD.

## [TypeScript](topics/17-typescript.md)

### 090. How do TypeScript generics preserve type information?

Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟

Generic در TypeScript اجازه می‌ده رابطه Type ورودی و خروجی رو بدون از دست دادن Type Safety بیان کنیم. برخلاف any، Compiler می‌تونه نوع واقعی رو Infer کنه و با Constraintهایی مثل extends بررسی کنه Type ورودی قابلیت لازم رو داره. Generic در Runtime به‌تنهایی Validation داده ایجاد نمی‌کنه.

**Example** یک تابع getProperty<T, K extends keyof T> تعریف می‌کنم که Object و نام فیلد رو بگیره و مقدار از نوع T[K] رو برگردونه. اگر User فقط id و name داشته باشه، ارسال کلید amount در زمان Compile خطاست.

```ts
function pickField<T, K extends keyof T>(obj:T,key:K):T[K]{
  return obj[key]
}
const order = {id:42,status:'paid'}
const id = pickField(order,'id') // number
// pickField(order,'amount') // compile error
```

**Follow-up** Generic Constraint، keyof، Type Inference، Type Erasure و Runtime Validation.

### 096. How do unknown, any and never differ in TypeScript?

فرق unknown و any و never چیست؟

any عملاً بررسی Type رو برای اون مقدار کنار می‌ذاره. unknown یعنی Type فعلاً معلوم نیست و قبل از استفاده باید با Narrowing یا Validation مشخصش کنم. never مجموعه مقادیریه که هیچ عضو ممکن نداره و برای مسیرهای غیرقابل‌دسترسی یا Exhaustiveness استفاده می‌شه.

**Example** پاسخ سرویس بیرونی رو unknown می‌گیرم و Zod یا DTO Validation انجام می‌دم. برای switch روی وضعیت Order از never استفاده می‌کنم تا اضافه شدن وضعیت جدید بدون Handler خطای Compile بده.

**Follow-up** Type Guard، Exhaustive Check، Type Assertion و Runtime Validation.

### 097. When do you use interfaces, type aliases and utility types?

فرق interface و type و Utility Type چیست؟

Interface و type alias هر دو می‌تونن Contract ساختاری تعریف کنن. Interface قابلیت Declaration Merging داره و برای Object Contract مناسبه. type alias علاوه بر Object می‌تونه Union، Tuple و Type Transformation تعریف کنه. Utility Typeها مثل Pick و Partial از Type موجود Type جدید می‌سازن و تکرار Contract رو کم می‌کنن.

**Example** برای UpdateProfile فقط name و photo رو از User انتخاب می‌کنم و با Partial اختیاری‌شون می‌کنم. role و id از Contract آپدیت کنار می‌مونن و ورودی هم باید در Runtime اعتبارسنجی بشه.

```ts
type User = {id:number; name:string; photo:string; role:string}
type UpdateProfile = Partial<Pick<User,'name' | 'photo'>>
```

**Follow-up** Declaration Merging، Intersection vs extends، Utility Types و Type Erasure.

### 725. TypeScript generics — Why use two type parameters for map?

چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

با Generic مستقل T و U برای map، رابطه Type ورودی و خروجی رو به Compiler می‌گم. T از Array ورودی و U از نتیجه Mapper Infer می‌شه. لازم نیست هردو یک Type باشن و Type Safety حفظ می‌شه. نوع ورودی و نتیجه callback مستقل‌اند و inference جهت تبدیل را حفظ می‌کند. پارامتر خروجی باید از return callback تعیین شود.

**Example** در map<User,UserDto> ورودی از Repository میاد و خروجی DTO هست. اگر Mapper Property اجباری UserDto رو نده، Compiler خطا می‌ده.

**Follow-up** Generic Inference، Type Parameter، Generic Constraint و Array.map.

### 729. Type narrowing — What is a discriminated union?

Discriminated Union چیست؟

Discriminated Union چند شکل معتبر از داده رو با یک Property مشترک از نوع Literal مدل می‌کنه. TypeScript بعد از بررسی اون Discriminant می‌تونه Type هر Branch رو Narrow کنه. برای State Machine و نتیجه عملیات کاربرد زیادی داره.

**Example** PaymentResult رو با status برابر 'paid' و transactionId یا 'failed' و reason تعریف می‌کنم تا Branch موفق و ناموفق Contract جدا داشته باشن.

**Follow-up** Literal Types، Type Narrowing، Exhaustive switch و never.

### 736. Type transformations — How does a mapped type work?

Mapped Type در TypeScript چطور عمل می‌کند؟

Mapped Type روی Union از Keyها با in پیمایش می‌کنه و برای هر Key یک Property Type جدید می‌سازه. می‌تونم Modifierهایی مثل readonly و optional رو اضافه یا حذف کنم و با as Key Remapping انجام بدم. Mapped type روی کلیدهای union یا keyof T پیمایش کرده و نوع یا modifier هر property را تبدیل می‌کند. remapping با as نیز امکان تغییر نام کلید را می‌دهد.

**Example** برای تبدیل Model به یک Patch Contract، با الگوی [K in keyof T]?: T[K] همه Fieldها رو Optional می‌کنم. در پروژه واقعی Fieldهای مجاز رو هم جدا انتخاب می‌کنم.

**Follow-up** keyof، Indexed Access، Partial، Key Remapping و Conditional Types.

### 737. Type transformations — What does conditional infer extract?

infer در Conditional Type چه چیزی را استخراج می‌کند؟

infer داخل Conditional Type اجازه می‌ده بخشی از یک Type Pattern رو استخراج کنم. Compiler در صورت Match شدن Pattern، Type مربوطه رو Infer می‌کنه و در Branch مثبت در دسترسم می‌ذاره. infer در شاخه شرطی type مشخصی را از ساختار matching استخراج می‌کند. اگر match برقرار نشود شاخه fallback استفاده می‌شود.

**Example** برای استخراج نوع خروجی Function از T extends (...args:any[]) => infer R ? R : never استفاده می‌کنم. Utility Type استاندارد ReturnType همین نیاز رو پوشش می‌ده.

**Follow-up** Conditional Type، ReturnType، Parameters و Distributive Conditional Types.

### 739. Type safety — Why enable strictNullChecks?

چرا strictNullChecks را فعال کنیم؟

strictNullChecks باعث می‌شه null و undefined Typeهای مستقل داشته باشن و نتونم بدون بررسی اون‌ها رو در Type عادی استفاده کنم. این کمک می‌کنه مسیرهای داده غایب یا Relation اختیاری قبل از Runtime مشخص بشن.

**Example** repository.findOne ممکنه null برگردونه. قبل از دسترسی به user.id وضعیت نبود User رو مدیریت می‌کنم تا API خطای قابل کنترل بده.

**Follow-up** Narrowing، Optional Chaining، Non-null Assertion و Nullable Contract.

### 743. Type safety — Can TypeScript validate incoming JSON alone?

آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟

TypeScript Typeها رو هنگام Compile حذف می‌کنه و محتوای JSON ورودی رو در Runtime به‌طور خودکار بررسی نمی‌کنه. حتی اگر مقدار رو با Type مشخص دریافت کنم، ورودی نامعتبر هنوز می‌تونه وارد برنامه بشه. برای مرز HTTP، Queue یا API خارجی Schema Validation لازم دارم.

**Example** در NestJS با DTO و ValidationPipe یا Schema مثل Zod اعتبارسنجی می‌کنم و بعد داده معتبر رو به Domain Service پاس می‌دم.

**Follow-up** Type Erasure، DTO، ValidationPipe، Runtime Schema و unknown.

### 2079. How do you design a type-safe event bus using generic mapped contracts?

چگونه API نوع‌امن برای Event Handlerهای متفاوت با Generic و Mapped Type طراحی می‌کنید؟

نگاشتی از نام Event به Payload تعریف می‌کنم. مثلاً Events شامل created با id و deleted با id و reason است. تابع on<K extends keyof Events>(name: K, handler: (data: Events[K]) => Promise<void>) رابطه نام Event و Payload را حفظ می‌کند و emit هم همان K را برای Payload استفاده می‌کند. برای Registry از Mapped Type آرایه Handlerهای هر Event را مدل می‌کنم. در مرز Broker، رشته و داده خام را قبل از dispatch با Schema و Version معتبر می‌کنم؛ Type Safety فرآیند داخلی یک سرویس، داده سرویس دیگر را در Runtime معتبر نمی‌کند. سیاست خطا، ordering و unsubscribe نیز باید روشن باشد.

**Example** ثبت Handler برای deleted که reason را می‌خواند معتبر است، ولی emit('created', { reason: 'x' }) بدون id در Compile رد می‌شود.

```ts
type Events = {
  created: { id: string };
  deleted: { id: string; reason: string };
};
type Handler<K extends keyof Events> =
  (data: Events[K]) => Promise<void>;

interface EventBus {
  on<K extends keyof Events>(name: K, handler: Handler<K>): void;
  emit<K extends keyof Events>(name: K, payload: Events[K]): Promise<void>;
}

declare const bus: EventBus;
bus.on("deleted", async data => {
  console.log(data.reason);
});
bus.emit("created", { id: "42" });
// bus.emit("deleted", { id: "42" }); // compile error
```

**Follow-up** type safe event bus، generic، mapped type، event handler، payload schema.

# Backend Interview Notes — 50 Questions

با ۶۰ دقیقه زمان برای ۵۰ سؤال، سهم متوسط هر پاسخ ۷۲ ثانیه است. برای داشتن ۱۰ دقیقه وقت بازبینی، هر سؤال را در یک دقیقه جمع کن. برای نمونهٔ کامل روی پیوند مبحث بزن و شماره را جست‌وجو کن.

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

## [Caching and Redis](topics/11-cache.md)

### 124. How does cache-aside work and how do you limit stale reads?

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

در Cache-aside مسئول مدیریت کش خود Application است. ابتدا Cache Key مناسب را بررسی می‌کنم و در Hit مقدار معتبر را برمی‌گردانم. در Miss از Database می‌خوانم و نتیجه را با TTL در Redis قرار می‌دهم. در مسیر Write ابتدا تغییر DB را Commit و سپس Cache Invalidation را انجام می‌دهم تا خواننده بعدی مقدار جدید را بگیرد. چون DB و Cache یک تراکنش مشترک ندارند، حذف کلید ممکن است شکست بخورد یا یک خواننده قدیمی مقدار قبلی را بعد از حذف دوباره ذخیره کند. برای کاهش ناسازگاری از Outbox و Retry پایدار، Version Check و TTL محدود استفاده می‌کنم. برای موجودی یا قیمت نهایی پرداخت، مرجع معتبر تصمیم‌گیری خود Database است.

**Example** برای price:tenant:42 ابتدا Redis را می‌خوانم. اگر موجود نبود از DB می‌گیرم و TTL کوتاه می‌گذارم. بعد از تغییر قیمت، Cache را با Event پایدار باطل می‌کنم و مبلغ سفارش را دوباره از DB اعتبارسنجی می‌کنم.

**Follow-up questions**

- [1030. Cache economics — How many database reads remain?](topics/11-cache.md#1030-cache-economics--how-many-database-reads-remain) · بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟
- [1029. Cache economics — How do you compute hit ratio?](topics/11-cache.md#1029-cache-economics--how-do-you-compute-hit-ratio) · Cache Hit Ratio را چطور حساب کنیم؟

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

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

اول مشخص می‌کنم کندی محدود به یک Endpoint، یک Pod یا کل سیستم هست و از چه زمانی شروع شده. p95/p99، Throughput و Error Rate رو کنار CPU، RSS، Heap، Event Loop Delay و وضعیت Connection Pool بررسی می‌کنم. با Distributed Trace زمان Request رو به Queue Wait، Database، Network و پردازش داخل Node تقسیم می‌کنم. اگر CPU یا Event Loop مسئله باشه CPU Profile می‌گیرم و اگر حافظه در حال رشده Heap Snapshot و مسیر Retention رو بررسی می‌کنم. بعد روی Bottleneck واقعی تغییر می‌دم و قبل و بعدش رو با Workload یکسان می‌سنجم.

**Example** فرض کن p99 ثبت سفارش از ۲۰۰ms به ۹۰۰ms رسیده. Trace نشون می‌ده Query فقط ۳۰ms طول می‌کشه ولی درخواست ۷۰۰ms منتظر Connection هست. Transactionهای طولانی و Pool Saturation رو اصلاح و تعداد Connectionهای هر Pod رو با ظرفیت DB هماهنگ می‌کنم. اگر کمبود ظرفیت تأیید شد، Scale Out رو بر اساس بار واقعی انتخاب می‌کنم.

**Follow-up** Profiling، APM، Event Loop Utilization، p99، Connection Pooling و Load Testing.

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

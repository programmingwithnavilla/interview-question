# Backend Interview Notes — 10 per Topic

از هر فصل ده سؤال برای مرور اولیه انتخاب شده است. اولویت‌ها بر اساس مثال‌های آزمون، بازخورد ارزیابی و کاربرد در تصمیم‌های فنی‌اند. شماره‌ها در همهٔ فایل‌ها یکسان‌اند.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

### 001. When should you use event-driven architecture?

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

Event-driven Architecture رو وقتی انتخاب می‌کنم که چند قابلیت مستقل باید به یک اتفاق کسب‌وکار واکنش نشون بدن و لازم نباشه ناشر منتظر نتیجه همه اون‌ها بمونه. Producer اتفاقی مثل OrderPaid رو منتشر می‌کنه و Consumerها هر کدوم رفتار خودشون رو دارن. مزیت اصلی کاهش Temporal Coupling و امکان Scale مستقل هست. در عوض Eventual Consistency، مدیریت خطا، Ordering و Idempotency رو باید از ابتدا طراحی کنیم.

**Example** اگر بعد از پرداخت، انبار، حسابداری و سیستم امتیازدهی همگی باید کار کنن، یک Integration Event منتشر می‌کنم. اضافه شدن Consumer جدید نیازی به تغییر PaymentService نداره.

**Follow-up** Event vs Command، Pub/Sub، Outbox، Idempotent Consumer و Saga.

### 002. How do queues, Pub/Sub and event streams differ?

فرق Queue با Pub/Sub و Event Stream چیست؟

در Work Queue چند Consumer برای برداشتن کار از یک صف رقابت می‌کنن، بنابراین هدف اینه هر Job توسط یک Worker انجام بشه. Pub/Sub یک Event رو برای چند Subscription مستقل منتشر می‌کنه و Event Stream یک Log ماندگار و قابل Replay در اختیار Consumer Groupها می‌ذاره. انتخاب بستگی به نوع تحویل و نیاز به تاریخچه داره.

**Example** برای تولید PDF یک Queue کاری کافی هست. برای اینکه مالی و انبار هر دو از OrderPaid خبردار بشن Subscription مستقل می‌سازم. اگر مدل گزارش باید دوباره از تاریخچه ساخته بشه، Stream مثل Kafka مناسب‌تره.

**Follow-up** Queue vs Topic، Consumer Group، Routing، Offset و Replay.

### 003. Kafka or RabbitMQ for a new service?

چه زمانی Kafka و چه زمانی RabbitMQ؟

Kafka و RabbitMQ هر دو Message Broker هستن ولی مدل عملیاتی متفاوتی دارن. Kafka برای Event Stream ماندگار، Throughput بالا، Consumer Groupهای مستقل و Replay مناسب هست. RabbitMQ در مدل Queue و Exchange برای Work Queue، Routing انعطاف‌پذیر و ACK پیام‌ها کاربرد ساده‌ای داره. انتخابم براساس حجم، Ordering، نیاز Replay، Latency و توان عملیاتی تیمه.

**Example** برای تاریخچه سفارش‌هایی که گزارش‌ها باید دوباره ازش ساخته بشن Kafka رو ارزیابی می‌کنم. برای تولید تصویر و PDF، RabbitMQ یا Job Queue می‌تونه نیاز رو با پیچیدگی کمتر پوشش بده.

**Follow-up** Kafka partition/offset، RabbitMQ Exchange/Binding، Retention، Quorum Queue و DLQ.

### 004. What do at-most-once, at-least-once and exactly-once guarantee?

سه تضمین تحویل پیام چه تفاوتی دارند؟

At-most-once یعنی پیام ممکنه از دست بره ولی در محدوده تعریف‌شده دوباره تحویل داده نمی‌شه. At-least-once احتمال Duplicate Delivery رو می‌پذیره تا پیام با Retry قابل بازیابی باشه. Exactly-once باید محدوده مشخص داشته باشه، یعنی اثر پردازش در اون محدوده یک بار ثبت بشه. Broker به‌تنهایی اثر خارجی مثل عملیات بانکی رو Exactly-once نمی‌کنه.

**Example** تراکنش Kafka می‌تونه Offset ورودی و رکورد خروجی Kafka رو با هم Commit کنه. اما برای برداشت از بانک، Idempotency Key و استعلام نتیجه پرداخت مستقل لازم هست.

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

در Kafka ترتیب رکورد در محدوده هر Partition تضمین می‌شه. اگر ترتیب رو برای هر سفارش لازم داشته باشم، orderId رو Partition Key قرار می‌دم و پردازش Eventهای همون Key رو به شکل سری انجام می‌دم. اجرای موازی داخل Consumer، Retry و تغییر تعداد Partitionها ممکنه ترتیب اثر کسب‌وکار رو عوض کنن، پس Version رو هم بررسی می‌کنم.

**Example** برای OrderPlaced و OrderPaid یک سفارش، هر دو با Key یکسان منتشر می‌شن. اگر OrderPaid با Version 2 قبل از Version 1 به اثر نهایی برسه، مصرف‌کننده شکاف Version رو تشخیص می‌ده.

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

Migration در ORM یک تغییر Version-controlled و قابل بازبینی روی Schema دیتابیس هست. در TypeORM 0.3 ابتدا Entity رو تغییر می‌دم، بعد با DataSource محیط توسعه migration:generate رو اجرا می‌کنم. SQL داخل up و down رو بازبینی و روی DB آزمایشی تست می‌کنم. در Deployment، migration:run رو در یک Job کنترل‌شده اجرا می‌کنم و synchronize در Production خاموش می‌مونه.

**Example** برای افزودن فیلد trackingCode به Order، Migration SQL رو بررسی می‌کنم تا داده‌های قبلی از دست نرن. اگر ستون بزرگ یا الزامی باشه ابتدا Schema سازگار با هر دو نسخه برنامه می‌سازم و بعد Backfill و Constraint رو اعمال می‌کنم.

```bash
npx typeorm-ts-node-commonjs migration:generate ./src/migrations/AddTracking -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:show -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d ./src/data-source.ts
```

**Follow-up** generate vs create، run vs revert، DataSource، Expand-Contract و Zero-downtime migration.

### 020. How do you add a required column to 20 million rows without downtime?

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

اگر از همان اول ستون رو NOT NULL کنم، نسخهٔ قبلی برنامه ممکنه نتواند سفارش ثبت کند. ابتدا ستون رو nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی رو دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید رو اعمال می‌کنم.

**Example** در PostgreSQL برای کاهش زمان قفل سنگین از CHECK با NOT VALID و سپس VALIDATE جداگانه استفاده می‌کنم. برای هر batch نرخ lag و مدت قفل رو می‌سنجم. مقدار ارز رو از فاکتور معتبر می‌گیرم. DDL همچنان به قفل کوتاه نیاز دارد.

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
const rows = await orders.createQueryBuilder('o')
  .leftJoin('o.customer', 'c')
  .select(['o.id AS id', 'c.name AS customer'])
  .where('o.status = :s', { s: 'paid' })
  .getRawMany()
```

**Follow-up** Lazy Loading، QueryBuilder، Join Explosion، DataLoader و Pagination.

### 022. How do you reserve the last item safely in a TypeORM transaction?

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

اگر موجودی رو بخوانم و بعد کم کنم، دو خریدار ممکنه هر دو عدد یک رو ببینند. شرط stock > 0 رو داخل خود UPDATE می‌ذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو رو می‌سازم تا خطای درج، کاهش موجودی رو هم برگرداند.

**Example** در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId Unique Constraint دارد تا تکرار همان درخواست دوباره اثر نگذارد.

```ts
await ds.transaction(async em => {
  const r = await em.createQueryBuilder().update(Product)
    .set({ stock: () => 'stock - 1' })
    .where('id = :id AND stock > 0', { id }).execute()
  if (r.affected !== 1) throw new Error('sold out')
  await em.insert(Reservation, { productId: id, requestId })
})
```

**Follow-up questions**

- [027. When do you need a TypeORM QueryRunner?](topics/02-orm.md#027-when-do-you-need-a-typeorm-queryrunner) · چه وقت QueryRunner لازم است؟
- [249. Repository boundaries — Can one local transaction span two DataSources?](topics/02-orm.md#249-repository-boundaries--can-one-local-transaction-span-two-datasources) · آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

### 023. When do you use migrate dev, migrate deploy or db push in Prisma?

در Prisma فرق migrate dev و deploy و db push چیست؟

در توسعه با migrate dev تغییر مدل رو به فایل migration تبدیل می‌کنم. فایل رو بازبینی و همراه کد commit می‌کنم. در انتشار، migrate deploy فقط تغییرات معوق رو اجرا می‌کنه. db push برای نمونه‌سازی سریع مناسبه چون تاریخچهٔ migration نمی‌سازد.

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

وقتی SQL خاصی مثل اصلاح داده می‌خوام از migration:create برای فایل خالی استفاده می‌کنم. generate خودش از اختلاف مدل و دیتابیس SQL می‌سازد. revert فقط down آخرین migration اجراشده رو صدا می‌زند، پس باید از قبل بدانم برگشت چه بلایی سر داده می‌آورد.

**Example** اگر تغییر نام به DROP و ADD تبدیل شده، قبل از اجرا SQL رو اصلاح می‌کنم. بعد از انتشار روی چند محیط، اصلاح رو با migration جدید می‌دم. down دادهٔ حذف‌شده رو خودکار برنمی‌گرداند.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

**Follow-up questions**

- [019. How do you generate, run and revert a TypeORM migration?](topics/02-orm.md#019-how-do-you-generate-run-and-revert-a-typeorm-migration-) · چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟
- [274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?](topics/02-orm.md#274-migration-deployment--why-can-create-index-concurrently-fail-inside-typeorm) · چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

### 027. When do you need a TypeORM QueryRunner?

چه وقت QueryRunner لازم است؟

وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشه QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال رو پس می‌دم. برای کار معمولی همان callback تراکنش خواناتر است.

**Example** برای عملیات ساده callback تراکنش کوتاه‌تر است. در این مثال دو درج باید با هم موفق شوند. فراموشی release می‌تونه pool رو تمام کند.

```ts
const qr = ds.createQueryRunner()
await qr.connect()
try {
  await qr.startTransaction()
  await qr.manager.insert(Order, order)
  await qr.manager.insert(Outbox, event)
  await qr.commitTransaction()
} catch (err) {
  if (qr.isTransactionActive) await qr.rollbackTransaction()
  throw err
} finally { await qr.release() }
```

**Follow-up questions**

- [022. How do you reserve the last item safely in a TypeORM transaction?](topics/02-orm.md#022-how-do-you-reserve-the-last-item-safely-in-a-typeorm-transaction-) · تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟
- [024. When should you use optimistic or pessimistic locking?](topics/02-orm.md#024-when-should-you-use-optimistic-or-pessimistic-locking-) · قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

### 028. Which side of a one-to-many relation owns the foreign key?

رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟

Foreign Key روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کنه. سمت OneToMany در Order کمک می‌کنه از روی سفارش به اقلامش برسیم.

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

وسط آرایهٔ مرتب رو با عدد موردنظر مقایسه می‌کنم. اگر عدد بزرگ‌تر باشه می‌دانم سمت چپ و خود وسط دیگر جواب نیستن. هر بار نصف بازه حذف می‌شه، پس زمان O(log n) است و در نسخهٔ حلقه‌ای فقط O(1) حافظهٔ اضافه لازم دارم.

**Example** برای [2,5,8,12,16] و هدف ۱۲ ابتدا ۸ رو می‌بینم، سپس بازهٔ اندیس ۳ تا ۴ و پاسخ ۳. بازه بسته است و با mid±1 کوچک می‌شه. ورودی خالی یا نبود هدف، منفی یک می‌ده.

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

بستگی دارد چند بار قرار است جست‌وجو کنیم. برای یک بار، پیمایش O(n) از مرتب‌سازی مقایسه‌ای O(n log n) ارزان‌تر است. برای جست‌وجوهای بازه‌ای زیاد یک بار مرتب می‌کنم و بعد هر بار O(log n) هزینه می‌دم. اگر فقط وجود یک مقدار مهم باشه، Set هم گزینهٔ خوبی است.

**Example** برای عضویت دقیق ۱۰هزار کد در یک میلیون رکورد، با حافظهٔ کافی Set رو یک بار می‌سازم و هر بررسی به طور میانگین O(1) است. اگر اندیس اولیه مهمه Map از مقدار به فهرست اندیس‌ها می‌سازم.

**Follow-up questions**

- [033. How do you implement binary search on a sorted array?](topics/03-algorithms.md#033-how-do-you-implement-binary-search-on-a-sorted-array-) · جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.
- [039. How do you search a rotated sorted array in logarithmic time?](topics/03-algorithms.md#039-how-do-you-search-a-rotated-sorted-array-in-logarithmic-time-) · در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

### 035. How do you sort numbers and use multiple sort keys in JavaScript?

مرتب‌سازی عددی و چندمعیاره در JavaScript چطور است؟

در JavaScript sort بدون comparator اعداد رو مثل رشته مقایسه می‌کنه و ممکنه ۱۰ رو قبل از ۲ بگذارد. برای صعودی از (a,b) => a-b استفاده می‌کنم. اگر آرایهٔ اولیه باید بماند، اول یک کپی می‌گیرم.

**Example** در رتبه‌بندی، امتیاز بیشتر جلوتر و هنگام تساوی شناسهٔ کوچک‌تر جلوتر است. با کپی آرایه ورودی رو حفظ می‌کنم. استاندارد JS مرتب‌سازی پایدار می‌خواد ولی الگوریتم و پیچیدگی مشخصی تحمیل نمی‌کنه.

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

یک بار اولین خانه‌ای رو پیدا می‌کنم که مقدارش حداقل x است و بار دوم اولین خانه‌ای که از x بزرگ‌تر است. اگر این دو اندیس برابر باشن، x وجود ندارد. وگرنه اندیس دوم منهای یک آخرین وقوع است. هر دو جست‌وجو با هم O(log n) زمان می‌برند.

**Example** برای [1,2,2,2,4] و x=2 مرزها ۱ و ۴ هستن، پس جواب [1,3] است. بازه نیمه‌باز است و اگر مرزها برابر باشن هدف وجود ندارد. زمان O(log n) و حافظه O(1).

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

اگر ترتیب اقلام مساوی مهم باشه Merge Sort پایدار انتخاب خوبی است ولی برای آرایه بافر O(n) می‌خواد. Heap Sort زمان بدترین حالت O(n log n) و حافظهٔ کم دارد. Quick Sort معمولاً سریع است ولی با تقسیم‌های نامتوازن ممکنه به O(n²) برسد.

**Example** برای ادغام فایل‌های مرتب روی دیسک از Merge خارجی استفاده می‌کنم. برای حافظهٔ محدود Heap و اگر سرعت میانگین مهم باشه Quick با محور تصادفی مناسبه. Quick و Heap معمولاً پایدار نیستن. در Quick فضای پشته هم حساب می‌شه.

**Follow-up questions**

- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) · ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟
- [042. How do you implement quicksort without Array.sort?](topics/03-algorithms.md#042-how-do-you-implement-quicksort-without-arraysort) · Quick Sort را بدون sort پیاده کنید.

### 038. How do you merge sorted arrays and implement merge sort?

ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

برای ادغام، یک اشاره‌گر ابتدای هر آرایه می‌ذارم و هر بار کوچک‌تر رو برمی‌دارم. ادغام دو آرایه O(n+m) است. در Merge Sort آرایه رو تا بخش‌های تک‌عضوی نصف می‌کنیم و همین ادغام رو در هر سطح انجام می‌دیم. کل زمان O(n log n) می‌شه.

**Example** ادغام [1,4] و [2,3] خروجی [1,2,3,4] می‌ده. در تساوی، انتخاب از چپ ترتیب قبلی رو نگه می‌دارد. اوج حافظهٔ کمکی O(n) است. استفاده از shift تکراری ممکنه هزینهٔ جابه‌جایی اضافه کند.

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

نکته اینجاست که اگر مقادیر یکتا باشن، دست‌کم یکی از دو نیمه مرتب است. اول آن نیمه رو پیدا می‌کنم و می‌بینم هدف در محدوده‌اش هست یا نه. با حذف نیم دیگر در هر مرحله زمان O(log n) و حافظه O(1) می‌شه.

**Example** در [4,5,6,7,0,1,2] برای صفر، وسط ۷ است. بخش [4,7] مرتب است و صفر در آن نیست، پس به راست می‌روم و اندیس ۴ رو می‌یابم. با تکرارهای مبهم بدترین زمان می‌تونه خطی شود.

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

لازم نیست چند میلیون عدد رو مرتب کنم. یک min-heap ده‌تایی نگه می‌دارم. وقتی پر شد، ریشه کوچک‌ترین عدد بین ده عدد برتر است. فقط عددی که از ریشه بزرگ‌تر باشه وارد این جمع می‌شه. برای k عضو زمان O(n log k) و فضا O(k) است.

**Example** برای k=3 و ورودی [5,1,9,7,2] ابتدا ریشه ۱ است، ۷ جای آن می‌آید و ۲ رد می‌شه. نتیجه ۵،۷،۹ است. اگر خروجی مرتب بخواهند این k عضو رو جدا مرتب می‌کنم.

**Follow-up questions**

- [401. How do you maintain the running median?](topics/03-algorithms.md#401-how-do-you-maintain-the-running-median) · چطور میانه اعداد یک جریان پیوسته را نگه داریم؟

### 041. How do you merge overlapping intervals?

بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟

اول بازه‌ها رو بر اساس زمان شروع مرتب می‌کنم. اگر بازهٔ بعدی با آخرین بازهٔ خروجی تداخل داشت، پایان رو برابر بزرگ‌ترِ دو پایان می‌ذارم. وگرنه یک بازهٔ تازه به خروجی اضافه می‌کنم. هزینهٔ اصلی همان مرتب‌سازی است.

**Example** برای [1,6] و [2,3] و [5,8] پاسخ [1,8] است. جایگزینی سادهٔ پایان با ۳ اشتباه است. برای بازه‌های نیمه‌باز و تلاقی واقعی، از شرط کوچک‌ترِ اکید استفاده می‌کنم. زمان O(n log n) و خروجی O(n).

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

ترتیب فقط بر اساس قیمت یا امتیاز، میان کالاهای مساوی قطعی نیست. Unique Key دوم می‌ذارم و بعد از زوج مرتب آخر ادامه می‌دم. برای ثابت ماندن داده طی صفحات، snapshot لازم است.

**Example** در Elasticsearch برای Pagination عمیق از search_after با مقادیر sort آخرین نتیجه و در صورت نیاز PIT استفاده می‌شه. فرض کن کلیدها (100,7)، (100,9) و (120,2) باشن. بعد از اولی شرط قیمت بزرگ‌تر از ۱۰۰، کالای ۹ رو حذف می‌کنه. مقایسهٔ زوجی آن رو نگه می‌دارد. با PIT همهٔ مقادیر sort برگشتی از جمله کلید رفع تساوی رو منتقل می‌کنم.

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

High Availability یعنی سیستم در برابر خرابی‌های تعریف‌شده همچنان قابلیت پاسخ معتبر داشته باشه. برای API از Replicaهای Stateless در Failure Domainهای مختلف و Load Balancer استفاده می‌کنم. دیتابیس هم باید Replication، Failover و جلوگیری از Split Brain داشته باشه. ظرفیت بعد از خرابی و وابستگی‌های مشترک رو هم اندازه می‌گیرم.

**Example** اگه سه Zone داریم و بعد از خروج یک Zone ظرفیت سرویس به ۱۶۰۰ RPS می‌رسه اما پیک ۱۸۰۰ RPS هست، طرح با وجود Replica کافی نیست و باید ظرفیت یا سیاست Load Shedding رو اصلاح کنیم.

**Follow-up** SLA/SLO، RTO/RPO، Failure Domain، Quorum و Failover.

### 067. How do vertical scaling, horizontal scaling, replication and sharding differ?

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

اگر به همان ماشین CPU و RAM اضافه کنم مقیاس عمودی است. اگر تعداد ماشین‌ها رو بیشتر کنم افقی است. Replica کپی همان داده است و به خواندن و بازیابی کمک می‌کنه. در Sharding هر گره بخشی از داده رو نگه می‌دارد تا بار ذخیره و نوشتن پخش شود.

**Example** برای کاتالوگ با ۹۵٪ خواندن ابتدا plan و cache، سپس read replica رو بررسی می‌کنم. اگر نوشتن یک tenant بسیار داغ است، شارد صرفاً با tenantId فشار او رو پخش نمی‌کنه. کلید رو از الگوی بار انتخاب می‌کنم.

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

RTO می‌گوید تا چه مدت باید سرویس رو برگردانیم. RPO می‌گوید از دست رفتن دادهٔ چه بازه‌ای قابل قبول است. SLI چیزی است که می‌سنجیم، SLO هدف تیم برای آن شاخص است و SLA تعهدی است که به مشتری داده‌ایم.

**Example** برای RTO سی دقیقه و RPO پنج دقیقه باید بازیابی واقعی و به‌روز بودن log رو تست کرد. SLO زمانی ۹۹٫۹٪ در ۳۰ روز حدود ۴۳ دقیقه و ۱۲ ثانیه بودجهٔ قطعی دارد. در SLO مبتنی بر درخواست، بودجه با تعداد درخواست سنجیده می‌شه.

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
const PAY = Symbol('PAY')
interface Gateway { pay(amount: number): Promise<string> }
@Injectable()
class Checkout {
  constructor(@Inject(PAY) private readonly gateway: Gateway) {}
  run(n: number) { return this.gateway.pay(n) }
}
// Module providers: [Checkout, { provide: PAY, useClass: BankGateway }]
// Test override: overrideProvider(PAY).useValue(fakeGateway)
```

**Follow-up** تفاوت DI با DIP و IoC، Injection Token، useClass، useValue، Scope و Circular Dependency.

### 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

در HTTP Request Lifecycle نست، اول Middleware اجرا می‌شه، بعد Guardها تصمیم می‌گیرن Request اجازه ادامه داره یا نه. بعد بخش قبل از Handler در Interceptor اجرا می‌شه، Pipeها ورودی رو Transform و Validate می‌کنن و در نهایت متد Controller اجرا می‌شه. موقع برگشت Interceptorها به ترتیب معکوس اجرا می‌شن. Exception Filter فقط وقتی وارد عمل می‌شه که یک Exception مدیریت‌نشده بهش برسه.

**Example** در ثبت سفارش Middleware یک Request ID می‌سازه، AuthGuard هویت رو چک می‌کنه، Interceptor زمان‌گیری رو شروع می‌کنه، ValidationPipe فیلدهای سفارش رو بررسی می‌کنه و بعد Controller متد CheckoutService رو صدا می‌زنه.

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

Custom Provider مشخص می‌کنه یک Injection Token چطور Resolve بشه. با useValue یک Value یا Instance آماده می‌دم، useClass به Container می‌گه از کدوم کلاس Instance بسازه و useFactory اجازه می‌ده مقدار Provider رو با Config یا Dependencyهای دیگه تولید کنم. useExisting یک Alias برای همون Provider ثبت‌شده می‌سازه.

**Example** برای تست PaymentGateway از useValue با Mock استفاده می‌کنم، برای بانک واقعی useClass و برای ساخت Client از ConfigService متد useFactory رو می‌ذارم. دو Token که باید به همون Logger اشاره کنن با useExisting تعریف می‌شن.

**Follow-up** Async Factory، آرایه inject، Symbol Token و فرق useExisting با ثبت دوباره useClass.

### 084. How do you debug a NestJS dependency resolution error?

خطای Nest can't resolve dependencies را چطور بررسی می‌کنید؟

برای خطای Dependency Resolution در Nest اول اندیس پارامتر constructor و Token ناموفق رو از Error پیدا می‌کنم. بعد بررسی می‌کنم Provider در Module خودش ثبت شده، اگر بیرون مصرف می‌شه export شده و Module مصرف‌کننده آن Module رو import کرده باشه. برای Interface هم باید Token زمان اجرا داشته باشم. در نهایت Circular Dependency یا import اشتباه رو چک می‌کنم.

**Example** اگر CheckoutService در پارامتر دوم به PaymentGateway نیاز داره، بررسی می‌کنم PAYMENT_GATEWAY همون Symbol مشترکی باشه که در PaymentsModule ثبت و export شده و CheckoutModule اون Module رو import کرده.

**Follow-up** Module encapsulation، @Inject با Symbol، forwardRef و Circular Import در barrel file.

### 085. How does ValidationPipe work with DTOs?

ValidationPipe با DTO چه می‌کند؟

ValidationPipe ورودی خام درخواست رو قبل از Handler بر اساس DTO و Validatorها بررسی می‌کنه. transform در صورت پیکربندی مناسب ورودی رو به Type یا Instance مورد انتظار تبدیل می‌کنه. whitelist فیلدهای خارج از قرارداد اعتبارسنجی‌شده رو حذف می‌کنه و forbidNonWhitelisted باعث می‌شه همون ورودی نامعتبر با خطا رد بشه.

**Example** در RegisterDto فقط email و password تعریف می‌کنم. اگر کاربر isAdmin=true هم بفرسته، نمی‌خوام این فیلد به Entity منتقل بشه. با whitelist و forbidNonWhitelisted و نگاشت صریح DTO این ورودی رد می‌شه.

```ts
app.useGlobalPipes(new ValidationPipe({
  transform: true, whitelist: true, forbidNonWhitelisted: true
}))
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

## [JavaScript and TypeScript](topics/07-javascript.md)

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

### 091. In what order do synchronous code, promises and timers run?

ترتیب Promise و setTimeout و کد هم‌زمان چیست؟

اول کد هم‌زمان اجرا می‌شه. بعد نوبت microtaskهای آماده مثل then است و پس از آن timer فرصت اجرا پیدا می‌کنه. setTimeout با زمان صفر فقط می‌گوید تأخیر عمدی نمی‌خوام، تضمین نمی‌کنه callback همین الان اجرا شود.

**Example** خروجی این کد A D C B است. در Node ترتیب setImmediate و setTimeout خارج از زمینهٔ مشخص تضمین عمومی ندارد. زنجیرهٔ بی‌پایان microtask می‌تونه I/O رو معطل کند.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**Follow-up questions**

- [703. Promise chaining — When does the Promise executor run?](topics/07-javascript.md#703-promise-chaining--when-does-the-promise-executor-run) · Executor یک Promise چه زمانی اجرا می‌شود؟
- [717. Async control — How do you preserve output order?](topics/07-javascript.md#717-async-control--how-do-you-preserve-output-order) · چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

### 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

اگر همهٔ نتایج رو لازم دارم از all استفاده می‌کنم. اگر شکست یکی نباید بقیهٔ نتایج رو پنهان کند allSettled مناسبه. race اولین نتیجه، حتی خطا، رو می‌ده. any منتظر اولین موفقیت می‌مونه.

**Example** برای نمایش داشبورد ناقص allSettled مناسبه. شکست all بقیه رو خودکار لغو نمی‌کنه. برای عملیات سازگار از AbortController و برای هزار درخواست از محدودیت هم‌زمانی استفاده می‌کنم.

**Follow-up questions**

- [704. Promise chaining — Does Promise.race cancel the loser?](topics/07-javascript.md#704-promise-chaining--does-promiserace-cancel-the-loser) · آیا Promise.race عملیات بازنده را لغو می‌کند؟
- [715. Async control — Why is Promise.all insufficient for throttling?](topics/07-javascript.md#715-async-control--why-is-promiseall-insufficient-for-throttling) · چرا Promise.all برای Throttling کافی نیست؟

### 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

تابع حتی بعد از تمام شدن تابع بیرونی به متغیرهای محیطی که در آن تعریف شده دسترسی دارد. به این می‌گوییم closure. برای شمارنده مفید است ولی اگر تابع رو جایی دائمی ثبت کنیم ممکنه دادهٔ بزرگی رو هم زنده نگه دارد.

**Example** هر بار ساخت شمارنده محیط جدا دارد. اگر callback ثبت‌شده در یک emitter سراسری دادهٔ بزرگ درخواست رو capture کند، آن داده تا حذف مرجع باقی می‌مونه.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**Follow-up questions**

- [094. How does this differ in arrow functions and regular functions?](topics/07-javascript.md#094-how-does-this-differ-in-arrow-functions-and-regular-functions) · تفاوت this در تابع معمولی و arrow چیست؟
- [665. JavaScript scope — Why does var often print the final counter?](topics/07-javascript.md#665-javascript-scope--why-does-var-often-print-the-final-counter) · چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

### 096. How do unknown, any and never differ in TypeScript?

فرق unknown و any و never چیست؟

با any می‌تونم تقریباً هر کاری بکنم و بررسی نوع رو از دست می‌دم. با unknown اول باید معلوم کنم چه داده‌ای دارم. never یعنی در آن نقطه نباید هیچ مقدار ممکنی باقی مانده باشه، مثلاً بعد از رسیدگی به تمام حالت‌های یک union.

**Example** پاسخ سرویس خارجی رو unknown می‌گیرم و schema رو می‌سنجم. در switch روی union با قرار دادن مقدار باقی‌مانده در never، اضافه شدن حالت جدید بدون رسیدگی خطای کامپایل می‌ده.

**Follow-up questions**

- [090. How do TypeScript generics preserve type information?](topics/07-javascript.md#090-how-do-typescript-generics-preserve-type-information-) · Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟
- [725. TypeScript generics — Why use two type parameters for map?](topics/07-javascript.md#725-typescript-generics--why-use-two-type-parameters-for-map) · چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

### 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

forEach به Promise برگشتی از callback کاری ندارد و قبل از تمام شدن درخواست‌ها برمی‌گردد. اگر ترتیب مهم باشه از for of و await استفاده می‌کنم. برای چند کار مستقل از Promise.all با map استفاده می‌کنم.

**Example** اگر ترتیب ثبت گردش‌های حساب مهمه، اجرای سری مناسبه. برای ۵۰هزار ایمیل صف کار با concurrency محدود می‌ذارم تا همه یکجا شروع نشوند.

**Follow-up questions**

- [716. Async control — How do you implement bounded concurrency?](topics/07-javascript.md#716-async-control--how-do-you-implement-bounded-concurrency) · چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟
- [715. Async control — Why is Promise.all insufficient for throttling?](topics/07-javascript.md#715-async-control--why-is-promiseall-insufficient-for-throttling) · چرا Promise.all برای Throttling کافی نیست؟

### 710. Memory management — What makes an object collectible?

چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟

GC وقتی می‌تونه یک شیء رو جمع کند که دیگر از ریشه‌های زندهٔ برنامه مسیر ارجاع قوی به آن نرسد. زمان دقیق آزاد شدن حافظه دست ما نیست.

**Example** بعد از هر بار اتصال و قطع، تعداد listenerها و اندازهٔ heap افزایش می‌یابد. اگر بعد از ۱۰۰ بار قطع، bus هنوز ۱۰۰ تابع نگهدارندهٔ socket رو داشته باشه، GC نمی‌تونه آن‌ها رو جمع کند. بعد از off شمار listener باید به مقدار پایه برگردد.

**Follow-up questions**

- [711. Memory management — Do circular references always leak?](topics/07-javascript.md#711-memory-management--do-circular-references-always-leak) · آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟
- [712. Memory management — Why does removing an anonymous listener fail?](topics/07-javascript.md#712-memory-management--why-does-removing-an-anonymous-listener-fail) · چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

### 716. Async control — How do you implement bounded concurrency?

چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟

به‌جای اینکه هزار Promise رو یکجا شروع کنم، بیست worker راه می‌اندازم. هر کدام پس از تمام شدن کار فعلی، درخواست بعدی رو از صف برمی‌دارد. به این ترتیب هیچ‌وقت بیش از بیست درخواست فعال ندارم.

**Example** برای هزار درخواست بیرونی بیش از ۲۰ کار هم‌زمان مجاز نیست. در نمونهٔ زیر حتی برای هزار شناسه حداکثر بیست عملیات هم‌زمان آغاز می‌شه. خروجی به ترتیب ورودی می‌مونه. برای کنترل خطا در هر کار باید سیاست جدا تعریف شود.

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

**Follow-up questions**

- [715. Async control — Why is Promise.all insufficient for throttling?](topics/07-javascript.md#715-async-control--why-is-promiseall-insufficient-for-throttling) · چرا Promise.all برای Throttling کافی نیست؟
- [717. Async control — How do you preserve output order?](topics/07-javascript.md#717-async-control--how-do-you-preserve-output-order) · چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

## [Application Architecture](topics/08-architecture.md)

### 099. How would you apply domain-driven design to an online store?

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

Domain-Driven Design رویکردی برای طراحی نرم‌افزار بر اساس Domain و قواعد واقعی کسب‌وکار هست. به‌جای اینکه ساختار سیستم رو صرفاً از روی جدول‌های DB تعیین کنیم، مدل و مرزها رو با Ubiquitous Language و Bounded Context مشخص می‌کنیم. در سطح مدل، Entity و Value Object و Aggregate کمک می‌کنن Invariantهای کسب‌وکار در جای درست باقی بمونن.

**Example** در فروشگاه، Product در Context فروش قیمت و تخفیف داره ولی در Context انبار با SKU، تعداد و محل نگهداری شناخته می‌شه. نباید این دو مدل رو بی‌دلیل در یک کلاس جهانی جمع کنیم.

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

اگر آدرس سفارش عوض شود هنوز همان سفارش است، چون Order هویت دارد. دو مبلغ با عدد و ارز برابر برای ما یک ارزش دارند، پس Money یک Value Object است. تغییر اقلام رو هم از خود Order انجام می‌دیم تا قواعد کل سفارش رعایت شود. اینجا Order ریشهٔ Aggregate است.

**Example** Order با شناسه‌اش، Money با مبلغ و ارز و Order به عنوان ریشهٔ اقلام مثال‌اند. برای حفظ محدودیت مجموع، قلم رو مستقیم از بیرون تغییر نمی‌دم.

**Follow-up questions**

- [765. Aggregate design — What defines an aggregate boundary?](topics/08-architecture.md#765-aggregate-design--what-defines-an-aggregate-boundary) · چه چیزی مرز Aggregate را تعیین می‌کند؟
- [766. Aggregate design — Why modify children through the root?](topics/08-architecture.md#766-aggregate-design--why-modify-children-through-the-root) · چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟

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

اگر برای یک تغییر کوچک مجبورم چهار سرویس رو با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه رو می‌دم ولی هنوز استقلال انتشار ندارم.

**Example** تغییر کوچک تخفیف به انتشار هم‌زمان چهار سرویس نیاز دارد. اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش رو جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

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

سرویس از روی اسم Deployment Podها رو پیدا نمی‌کنه. selector آن باید با label Podها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice رو بررسی می‌کنم.

**Example** یک سرویس تعریف شده ولی درخواست‌ها به هیچ Podی نمی‌رسند. اگر label Pod app=orders و selector سرویس app=order باشه، با وجود سه Pod سالم مقصدی پیدا نمی‌شه. پس از تطبیق باید سه نشانی آماده ببینیم.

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

با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشه، اجرای بعدی هم‌زمان شروع نمی‌شه. دو CronJob جدا با این گزینه همدیگر رو متوقف نمی‌کنن.

**Example** هر شب یک گزارش و پیش از انتشار یک migration انجام می‌شه. اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شه. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

**Follow-up questions**

- [903. Batch workloads — CronJob or a timer inside every pod?](topics/09-devops.md#903-batch-workloads--cronjob-or-a-timer-inside-every-pod) · CronJob بهتر است یا Timer داخل هر Pod؟
- [905. Batch workloads — Why should jobs be idempotent?](topics/09-devops.md#905-batch-workloads--why-should-jobs-be-idempotent) · چرا Job باید Idempotent باشد؟

## [Databases](topics/10-database.md)

### 116. How do you diagnose a slow query and choose an index?

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

اول با همان پارامترهایی که کند بوده‌اند plan رو می‌گیرم. اگر برای آخرین ۲۰ سفارش یک مشتری کل جدول اسکن و مرتب می‌شه، Indexی با customer_id و بعد زمان و شناسهٔ نزولی رو امتحان می‌کنم. معیارم تغییر زمان اجرا و تعداد صفحه‌های خوانده‌شده است.

**Example** برای آخرین ۲۰ سفارش یک مشتری، کلید برابر customer_id و بعد زمان و شناسهٔ نزولی مناسبه. برای فیلتر کم‌انتخاب اسکن ترتیبی ممکنه ارزان‌تر باشه. ANALYZE واقعاً Query رو اجرا می‌کنه و هر Index هزینهٔ نوشتن دارد.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up questions**

- [937. Index design — How do you order composite index columns?](topics/10-database.md#937-index-design--how-do-you-order-composite-index-columns) · ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟
- [938. Index design — What is a covering index?](topics/10-database.md#938-index-design--what-is-a-covering-index) · Covering Index چیست؟

### 117. How does ACID apply to a bank transfer?

ACID را با انتقال پول توضیح دهید.

در انتقال پول نباید از حساب اول کم شود ولی به دومی اضافه نشود. این اتمی بودن است. قواعدی مثل منفی نشدن مانده باید حفظ شوند. جداسازی تعیین می‌کنه دو انتقال هم‌زمان چه اثری روی هم ببینند. دوام هم یعنی بعد از commit نتیجه طبق تضمین ذخیره‌سازی باقی بماند.

**Example** تراکنش به تنهایی قانون موجودی غیرمنفی رو اختراع نمی‌کنه. مبلغ مثبت، قید و به‌روزرسانی شرطی لازم است.

**Follow-up questions**

- [974. Transaction boundaries — What does BEGIN establish?](topics/10-database.md#974-transaction-boundaries--what-does-begin-establish) · BEGIN در SQL چه مرزی ایجاد می‌کند؟
- [975. Transaction boundaries — What is a savepoint?](topics/10-database.md#975-transaction-boundaries--what-is-a-savepoint) · Savepoint در تراکنش چیست؟

### 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

در PostgreSQL با Read Committed دو SELECT در یک تراکنش ممکنه جواب متفاوتی بدهند. در Repeatable Read تصویر داده ثابت می‌مونه ولی هنوز دو نویسنده می‌تونن با تغییر دو ردیف جدا یک قاعدهٔ مشترک رو بشکنند. Serializable در چنین تعارضی ممکنه یکی رو مجبور به تکرار کند.

**Example** دو پزشک هر دو می‌بینند دیگری کشیک است و هم‌زمان خارج می‌شن. برای قانون حداقل یک نفر از قفل مشترک روی ردیف شیفت یا Serializable با retry کل تراکنش استفاده می‌کنم. در PostgreSQL حالت Read Uncommitted مانند Read Committed است.

**Follow-up questions**

- [979. Isolation anomalies — What is a dirty read?](topics/10-database.md#979-isolation-anomalies--what-is-a-dirty-read) · Dirty Read چیست؟
- [980. Isolation anomalies — What is a non-repeatable read?](topics/10-database.md#980-isolation-anomalies--what-is-a-non-repeatable-read) · Non-Repeatable Read چیست؟

### 119. How do deadlocks arise and how can you prevent them?

Deadlock چگونه ایجاد و مهار می‌شود؟

اگر یک انتقال حساب A رو قفل کرده و منتظر B باشه و انتقال دیگر برعکس، هیچ‌کدام جلو نمی‌رود. برای همین همیشه حساب‌ها رو به ترتیب شناسه قفل می‌کنم. اگر دیتابیس یکی رو به خاطر deadlock لغو کرد، کل آن تراکنش رو با سقف تلاش از نو اجرا می‌کنم.

**Example** در انتقال وجه، هر دو حساب رو به ترتیب شناسه قفل می‌کنم، کار شبکه رو بیرون تراکنش می‌برم و در خطای قابل تکرار کل تراکنش رو با سقف تلاش از نو انجام می‌دم.

**Follow-up questions**

- [988. Locking — Does locking a missing row prevent insertion?](topics/10-database.md#988-locking--does-locking-a-missing-row-prevent-insertion) · آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟
- [118. How do PostgreSQL transaction isolation levels differ?](topics/10-database.md#118-how-do-postgresql-transaction-isolation-levels-differ) · سطوح Isolation چه فرقی دارند؟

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

برای هر مشتری با ROW_NUMBER سفارش‌ها رو از جدید به قدیم شماره می‌زنم و ردیف یک رو برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه رو هم می‌ذارم تا در صورت برابر بودن زمان، جواب قطعی باشه.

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

**Example** Query اصلی فیلتر tenant_id و status دارد و نتیجه رو بر اساس created_at نزولی می‌خواد. با شناسهٔ یکتا در انتهای ترتیب، دو سفارش هم‌زمان هم جای ثابت دارند. اگر بیشتر گزارش‌ها فیلتر status ندارند اثر ستون میانی رو در plan جدا بررسی می‌کنم.

```sql
CREATE INDEX orders_lookup ON orders
  (tenant_id, status, created_at DESC, id DESC);
```

**Follow-up questions**

- [938. Index design — What is a covering index?](topics/10-database.md#938-index-design--what-is-a-covering-index) · Covering Index چیست؟
- [939. Index design — What does INCLUDE add in PostgreSQL?](topics/10-database.md#939-index-design--what-does-include-add-in-postgresql) · پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

### 989. MVCC maintenance — What does MVCC provide?

MVCC چه قابلیتی فراهم می‌کند؟

با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تونه نسخهٔ قبلی معتبر رو ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه رو می‌بیند به سطح isolation بستگی دارد.

**Example** جدول نشست‌ها دائماً به‌روزرسانی می‌شه و اندازهٔ آن با تعداد رکورد فعال تناسب ندارد. اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر رو خوانده باشه، نشست دوم می‌تونه تغییر رو commit کند و نشست اول همچنان نسخهٔ قبلی رو ببیند.

**Follow-up questions**

- [990. MVCC maintenance — Why do dead tuples accumulate?](topics/10-database.md#990-mvcc-maintenance--why-do-dead-tuples-accumulate) · چرا Dead Tupleها جمع می‌شوند؟
- [991. MVCC maintenance — What does VACUUM reclaim?](topics/10-database.md#991-mvcc-maintenance--what-does-vacuum-reclaim) · VACUUM چه فضایی را آزاد می‌کند؟

### 1009. Replication — Logical or physical replication?

تفاوت Logical Replication و Physical Replication چیست؟

در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شن. در تکثیر منطقی می‌تونم مثلاً فقط تغییرات جدول فروش رو به سامانهٔ گزارش بفرستم.

**Example** خواندن گزارش از پایگاه ثانویه چند ثانیه عقب است. برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی رو بررسی می‌کنم.

**Follow-up questions**

- [1010. Replication — Synchronous or asynchronous commit?](topics/10-database.md#1010-replication--synchronous-or-asynchronous-commit) · فرق Synchronous Commit و Asynchronous Commit چیست؟
- [1011. Replication — How do you measure replica lag?](topics/10-database.md#1011-replication--how-do-you-measure-replica-lag) · چطور Replica Lag را اندازه بگیریم؟

## [Caching and Redis](topics/11-cache.md)

### 124. How does cache-aside work and how do you limit stale reads?

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

اول دنبال کالا در کش می‌گردم. اگر نبود از DB می‌خوانم و با TTL در کش می‌ذارم. در ویرایش، اول تغییر رو commit می‌کنم و بعد کلید کش رو حذف می‌کنم. برای مبلغ قطعی خرید باز هم به منبع اصلی رجوع می‌کنم چون احتمال خواندن مقدار قدیمی هست.

**Example** اگر خوانندهٔ قدیمی بعد از حذف کلید دوباره مقدار قبلی رو بنویسد، TTL تنها عمر خطا رو محدود می‌کنه. برای قیمت حساس، نسخهٔ داده رو کنترل و مبلغ نهایی رو از منبع معتبر محاسبه می‌کنم.

**Follow-up questions**

- [1030. Cache economics — How many database reads remain?](topics/11-cache.md#1030-cache-economics--how-many-database-reads-remain) · بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟
- [1029. Cache economics — How do you compute hit ratio?](topics/11-cache.md#1029-cache-economics--how-do-you-compute-hit-ratio) · Cache Hit Ratio را چطور حساب کنیم؟

### 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

اگر هزار نفر هم‌زمان بعد از انقضای یک کلید سراغ DB بروند stampede داریم. اگر مرتب چیزی رو بخواهند که اصلاً وجود ندارد penetration است. اگر تعداد زیادی کلید هم‌زمان از دست بروند avalanche است. برای هرکدام راه‌حل جدا لازم است.

**Example** برای صفحهٔ محصول پربازدید بازسازی رو یکی می‌کنم، برای شناسهٔ ناموجود cache منفی کوتاه می‌ذارم و برای کلیدهای زیاد به TTL مقدار تصادفی اضافه می‌کنم.

**Follow-up questions**

- [1049. Stampede control — What does singleflight do?](topics/11-cache.md#1049-stampede-control--what-does-singleflight-do) · Singleflight چه کاری انجام می‌دهد؟
- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods) · آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

### 126. How do write-through and write-behind caching differ?

Write Through و Write Behind چه فرقی دارند؟

در write-through قبل از اینکه موفقیت اعلام کنیم، تغییر به ذخیره‌ساز اصلی هم می‌رسد. در write-behind زودتر جواب می‌دیم و نوشتن اصلی بعداً انجام می‌شه. برای شمارندهٔ بازدید شاید ارزشش رو داشته باشه ولی برای ثبت قطعی مبلغ باید تکلیف تغییرات معوق معلوم باشه.

**Example** برای شمارندهٔ بازدید با بخشودگی خطا می‌شه نوشتن‌ها رو تجمیع کرد. ماندهٔ قطعی حساب نیاز به ثبت بادوام پیش از پاسخ دارد.

**Follow-up questions**

- [128. When should you use local caching or Redis?](topics/11-cache.md#128-when-should-you-use-local-caching-or-redis) · چه زمانی cache محلی و چه زمانی Redis؟
- [1033. Cache economics — When is caching a net loss?](topics/11-cache.md#1033-cache-economics--when-is-caching-a-net-loss) · چه زمانی هزینه کش از منفعتش بیشتر است؟

### 127. How do TTL, eviction, LRU and LFU differ?

تفاوت TTL و Eviction و LRU و LFU چیست؟

TTL می‌گوید داده تا کی معتبر است. اگر حافظه زودتر پر شود، eviction ممکنه کلید رو قبل از انقضا حذف کند. LRU بیشتر به زمان آخرین استفاده نگاه می‌کنه و LFU به تعداد دفعات استفاده.

**Example** ممکنه کلید پیش از TTL حذف شود. اگر حذف session باعث خروج نامطلوب کاربران می‌شه آن رو با cache مصرفی تحت یک سیاست حذف مشترک نمی‌ذارم.

**Follow-up questions**

- [1105. Eviction policy — How does volatile-lru differ?](topics/11-cache.md#1105-eviction-policy--how-does-volatile-lru-differ) · تفاوت volatile-lru و allkeys-lru چیست؟
- [1107. Eviction policy — When does LFU beat LRU?](topics/11-cache.md#1107-eviction-policy--when-does-lfu-beat-lru) · LFU چه زمانی از LRU بهتر است؟

### 128. When should you use local caching or Redis?

چه زمانی cache محلی و چه زمانی Redis؟

برای فهرست کم‌تغییر استان‌ها کش محلی ساده و سریع است. ولی اگر چهار Pod باید یک سهمیهٔ درخواست رو مشترک حساب کنند، چهار شمارندهٔ محلی جواب نمی‌ده. برای آن از عملیات اتمیک Redis استفاده می‌کنم.

**Example** فهرست ثابت استان‌ها محلی مناسبه. برای سهمیهٔ مشترک کاربر به عملیات اتمیک مشترک نیاز دارم. نرخ hit رو همراه p95 و بار DB می‌سنجم.

**Follow-up questions**

- [1122. Two-level caching — What happens if Redis goes down?](topics/11-cache.md#1122-two-level-caching--what-happens-if-redis-goes-down) · اگر Redis قطع شود چه می‌کنیم؟
- [126. How do write-through and write-behind caching differ?](topics/11-cache.md#126-how-do-write-through-and-write-behind-caching-differ) · Write Through و Write Behind چه فرقی دارند؟

### 1034. Cache keys — What belongs in the key?

چه اطلاعاتی در Cache Key قرار بگیرد؟

باید دو درخواستی که خروجی متفاوت دارند کلید متفاوتی بگیرند. اگر قیمت کالا به شرکت، ارز و سطح مشتری وابسته است، productId به‌تنهایی کلید درستی نیست.

**Example** دو شرکت محصول شمارهٔ ۴۲ دارند و قیمت‌ها با ارز و گروه مشتری تغییر می‌کنن. اگر فقط product:42 رو کلید بگیرم، قیمت عمده ممکنه به خرده‌فروش شرکت دیگر نشان داده شود. نمونهٔ تفکیک‌شده price:v2:shop17:42:IRR:retail است.

**Follow-up questions**

- [1036. Cache keys — How do you migrate key formats?](topics/11-cache.md#1036-cache-keys--how-do-you-migrate-key-formats) · چطور قالب Cache Key را مهاجرت دهیم؟
- [1038. Cache keys — What causes key explosion?](topics/11-cache.md#1038-cache-keys--what-causes-key-explosion) · چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

### 1047. Invalidation — What if invalidation delivery fails?

اگر پیام Invalidation نرسد چه کنیم؟

اگر بعد از commit نتوانم کلید رو حذف کنم، نسخهٔ قدیمی همچنان خوانده می‌شه. برای همین کار حذف رو در Outbox ثبت می‌کنم تا دوباره امتحان شود. TTL هم جلوی ماندن نامحدود مقدار قبلی رو می‌گیره.

**Example** نام یک کالا هم در جزئیات و هم در صد صفحهٔ دسته‌بندی دیده می‌شه. اگر پایگاه داده ثبت کند و Redis قطع باشه، worker بعد از اتصال رویداد تغییر محصول رو دوباره اجرا می‌کنه. سن قدیمی‌ترین رویداد معیار تأخیر حذف است.

**Follow-up questions**

- [1046. Invalidation — When is namespace rotation cheaper?](topics/11-cache.md#1046-invalidation--when-is-namespace-rotation-cheaper) · چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟
- [1048. Invalidation — How do you reject a late stale fill?](topics/11-cache.md#1048-invalidation--how-do-you-reject-a-late-stale-fill) · چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

### 1049. Stampede control — What does singleflight do?

Singleflight چه کاری انجام می‌دهد؟

وقتی هزار درخواست برای یک کلید منقضی‌شده می‌رسد، فقط درخواست اول داده رو از DB می‌خواند. بقیه منتظر همان نتیجه می‌مونن. اگر این کار فقط داخل یک پردازش انجام شود، هر Pod ممکنه یک بار جداگانه به DB مراجعه کند.

**Example** هزار درخواست هم‌زمان پس از انقضای صفحهٔ اصلی می‌رسد. در یک پردازش اگر خواندن DB دویست میلی‌ثانیه طول بکشد، همهٔ تقاضاهای هم‌زمان همان Promise رو می‌گیرن. در تست فقط یک فراخوانی load انتظار می‌رود.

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

بعد از MULTI، Redis فرمان‌ها رو برای EXEC نگه می‌دارد. موقع اجرا فرمان کاربر دیگری وسط این مجموعه قرار نمی‌گیره. اگر تصمیم به مقداری بستگی دارد که قبلاً خوانده‌ام، باید تغییر آن مقدار رو با WATCH هم کنترل کنم.

**Example** دو درخواست به طور هم‌زمان ظرفیت باقیماندهٔ کد تخفیف رو می‌خوانند. اگر هر دو عدد یک رو خوانده باشن، MULTI به‌تنهایی تصمیم قبلی رو معتبر نمی‌کنه. با WATCH پیش از خواندن، تغییر توسط رقیب باعث لغو EXEC می‌شه و باید شرط رو دوباره سنجید.

**Follow-up questions**

- [1080. Redis transactions — What does WATCH provide?](topics/11-cache.md#1080-redis-transactions--what-does-watch-provide) · WATCH در تراکنش Redis چه کاربردی دارد؟
- [1081. Redis transactions — How do you handle an aborted EXEC?](topics/11-cache.md#1081-redis-transactions--how-do-you-handle-an-aborted-exec) · اگر EXEC لغو شد چه کنیم؟

### 1095. Redis high availability — Does Sentinel shard keys?

آیا Sentinel کلیدها را Shard می‌کند؟

Sentinel مسئول پیدا کردن primary سالم و هماهنگی failover است. اگر هدف تقسیم کلیدها بین چند primary باشه، Redis Cluster رو بررسی می‌کنم.

**Example** یک primary و دو replica برای نشست کاربران در نظر گرفته شده است. اگر داده در حافظهٔ یک میزبان جا نمی‌شه، افزودن Sentinel مشکل ظرفیت رو حل نمی‌کنه. تقسیم داده بین primaryها و افزونگی هرکدام لازم است.

**Follow-up questions**

- [1094. Redis high availability — What does Sentinel manage?](topics/11-cache.md#1094-redis-high-availability--what-does-sentinel-manage) · Redis Sentinel چه چیزی را مدیریت می‌کند؟
- [1096. Redis high availability — Can a replica return stale data?](topics/11-cache.md#1096-redis-high-availability--can-a-replica-return-stale-data) · آیا Replica می‌تواند داده قدیمی برگرداند؟

## [Design Patterns and Modular Architecture](topics/12-patterns.md)

### 129. How do you apply SOLID to a payment service?

SOLID را در یک مثال پرداخت توضیح دهید.

محاسبهٔ مبلغ رو از ارسال رسید جدا می‌کنم. برای اضافه کردن بانک جدید به checkout دست نمی‌زنم. هر بانک باید همان تضمین‌های قرارداد پرداخت رو رعایت کند. پرداخت و بازپرداخت رو دو قابلیت جدا می‌گیرم و Checkout رو به قرارداد وصل می‌کنم. این‌ها به ترتیب پنج اصل SOLID هستن.

**Example** به ترتیب مسئولیت واحد، باز بودن برای توسعه، جایگزینی، تفکیک رابط و Dependency Inversion‌اند. اگر یک درگاه refund ندارد آن رو مجبور به متدی که همیشه خطا می‌ده نمی‌کنم.

**Follow-up questions**

- [1125. Single responsibility — How do you split the service?](topics/12-patterns.md#1125-single-responsibility--how-do-you-split-the-service) · چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟
- [1147. Dependency inversion — How does a service locator differ?](topics/12-patterns.md#1147-dependency-inversion--how-does-a-service-locator-differ) · Service Locator چه تفاوتی با Constructor Injection دارد؟

### 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

اگر هزینهٔ پیک و پست رو با دو روش حساب کنم، هر روش یک Strategy است. Factory بر اساس نوع ارسال پیاده‌سازی لازم رو می‌سازد یا انتخاب می‌کنه. اگر شرکت پست ورودی متفاوتی بخواهد Adapter قرارداد داخلی ما رو به قالب مورد انتظار آن تبدیل می‌کنه.

**Example** محاسبهٔ ارسال فوری و عادی دو Strategy هستن. Factory بر اساس مقصد انتخاب می‌کنه. Adapter قالب درخواست پست رو به API شرکت حمل تبدیل می‌کنه.

**Follow-up questions**

- [131. How do Decorator, Proxy and Facade differ?](topics/12-patterns.md#131-how-do-decorator-proxy-and-facade-differ) · Decorator و Proxy و Facade چه فرقی دارند؟
- [1169. Adapter — What belongs in an adapter?](topics/12-patterns.md#1169-adapter--what-belongs-in-an-adapter) · چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

### 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

اگر دور درگاه زمان‌سنج بگذارم Decorator است. اگر قبل از رساندن درخواست دسترسی رو چک کنم نقش Proxy دارد. اگر پشت یک متد checkout چند سرویس رو هماهنگ کنم و مصرف‌کننده درگیر جزئیات نشود، یک Facade ساخته‌ام.

**Example** زمان‌گیری دور Gateway یک Decorator، کنترل دسترسی به سند یک Proxy و متد checkout برای هماهنگی سفارش و پرداخت یک Facade است.

**Follow-up questions**

- [1178. Decorator — How does a TypeScript decorator differ?](topics/12-patterns.md#1178-decorator--how-does-a-typescript-decorator-differ) · تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟
- [130. How do Strategy, Factory and Adapter differ?](topics/12-patterns.md#130-how-do-strategy-factory-and-adapter-differ) · فرق Strategy و Factory و Adapter چیست؟

### 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

فروش برای رزرو کالا باید از انبار درخواست بدهد. اگر مستقیماً موجودی جدول انبار رو تغییر دهد، هم قانون رزرو رو دور می‌زند هم به شکل جدول وابسته می‌شه. برای همین ورودی عمومی ماژول رو کوچک نگه می‌دارم و دسترسی به جزئیات داخلی رو محدود می‌کنم.

**Example** انبار از طریق reserve موجودی رو تغییر می‌ده. فروش مستقیماً UPDATE انبار نمی‌زند. قواعد import و تست معماری برای جلوگیری از چرخه مفیدند.

**Follow-up questions**

- [1214. Module API — Why define a public entry point?](topics/12-patterns.md#1214-module-api--why-define-a-public-entry-point) · چرا Public Entry Point برای ماژول تعریف کنیم؟
- [1215. Module API — How do barrel files create cycles?](topics/12-patterns.md#1215-module-api--how-do-barrel-files-create-cycles) · Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

### 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

در Observer معمولاً شیء اصلی فهرستی از شنونده‌ها دارد و مستقیم به آن‌ها خبر می‌ده. در Pub/Sub ناشر پیام رو به یک موضوع می‌فرستد و لازم نیست بداند چه کسانی مشترک‌اند. ماندگاری پیام به پیاده‌سازی بستگی دارد.

**Example** رویداد درون process برای به‌روزرسانی متریک محلی کافیه. برای رسید پرداخت پس از crash به تحویل ماندگار و تکرار امن نیاز دارم.

**Follow-up questions**

- [1194. Observer lifecycle — Who owns unsubscribe?](topics/12-patterns.md#1194-observer-lifecycle--who-owns-unsubscribe) · چه کسی مسئول Unsubscribe در Observer است؟
- [1195. Observer lifecycle — Why can synchronous observers add latency?](topics/12-patterns.md#1195-observer-lifecycle--why-can-synchronous-observers-add-latency) · چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

### 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

Dependency Inversion و Dependency Injection دو مفهوم متفاوت هستن. DI یک Mechanism برای مدیریت و تأمین Dependencyهاست، ولی DIP یک Design Principle از SOLID محسوب می‌شه. ممکنه Dependency از Constructor دریافت بشه اما کلاس همچنان مستقیماً به یک Concrete Implementation وابسته باشه. برای رعایت DIP، منطق High-level و جزئیات Low-level هر دو باید به یک Abstraction وابسته باشن.

**Example** CheckoutService به جای اینکه به MellatGateway وابسته باشه به قرارداد PaymentGateway وابسته می‌شه. MellatGateway اون قرارداد رو Implement می‌کنه و Nest Container با Token مربوط Gateway واقعی یا Mock رو به Checkout می‌ده.

**Follow-up** فرق DI و IoC، Interface در Runtime، Abstraction، Coupling و Composition Root.

### 1154. State machine — How do you model allowed transitions?

چطور گذارهای مجاز State Machine را مدل کنیم؟

برای هر وضعیت می‌نویسم چه رخدادی ما رو به کدام وضعیت می‌برد. مثلاً پرداخت از pending به paid مجاز است ولی لغو مستقیم از shipped مجاز نیست. این جدول هم مبنای کد است و هم تست.

**Example** سفارش از pending به paid و سپس shipped می‌رود. لغو بعد از ارسال ممنوع است. اگر پرداخت و لغو هم‌زمان شروع شوند، فقط یکی باید وضعیت pending رو با موفقیت تغییر دهد. صفر سطر تغییر یعنی درخواست دوم باید وضعیت جدید رو بخواند.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

**Follow-up questions**

- [1156. State machine — How do you protect transitions under concurrency?](topics/12-patterns.md#1156-state-machine--how-do-you-protect-transitions-under-concurrency) · چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟
- [1157. State machine — What should happen on duplicate transitions?](topics/12-patterns.md#1157-state-machine--what-should-happen-on-duplicate-transitions) · در صورت تکرار یک Transition چه اتفاقی بیفتد؟

### 1160. Factories — How does Factory Method vary construction?

Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟

در Factory Method ترتیب کلی کار در کلاس پایه می‌مونه ولی ساخت شیء رو به یک متد می‌سپاریم. هر زیرکلاس می‌تونه همان مرحله رو عوض کند، مثلاً به جای درگاه داخلی، درگاه بین‌المللی بسازد.

**Example** برای هر کشور باید درگاه، قالب رسید و روش تسویهٔ سازگار انتخاب شود. کلاس پایه ترتیب اعتبارسنجی و ارسال رو ثابت دارد ولی متد ساخت درگاه در کلاس‌های کشورها پیاده‌سازی متفاوت می‌ده. اگر فقط انتخاب تابع لازم است factory ساده کافیه.

**Follow-up questions**

- [1159. Factories — What does a simple factory centralize?](topics/12-patterns.md#1159-factories--what-does-a-simple-factory-centralize) · Simple Factory چه تصمیمی را متمرکز می‌کند؟
- [1161. Factories — What does Abstract Factory create?](topics/12-patterns.md#1161-factories--what-does-abstract-factory-create) · Abstract Factory چه چیزی می‌سازد؟

### 1200. Repository — What is Unit of Work?

Unit of Work چیست؟

Unit of Work تغییرهای مرتبط رو کنار هم نگه می‌دارد و در پایان یکجا نهایی می‌کنه. مثلاً قرار نیست ذخیرهٔ سفارش موفق شود ولی تغییر موجودی به خاطر یک خطای دیگر نیمه‌کاره بماند.

**Example** دامنه می‌خواد سفارش پرداخت‌نشده رو پیدا و تغییراتش رو ذخیره کند. اگر کم کردن موجودی موفق و درج سفارش ناموفق شود، هیچ‌یک نباید باقی بماند. همهٔ Repositoryها باید از همان transaction manager استفاده کنند.

**Follow-up questions**

- [1199. Repository — What should a domain repository expose?](topics/12-patterns.md#1199-repository--what-should-a-domain-repository-expose) · Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟
- [1201. Repository — Why avoid a generic CRUD wrapper everywhere?](topics/12-patterns.md#1201-repository--why-avoid-a-generic-crud-wrapper-everywhere) · چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

### 1204. Singleton — What does a process singleton guarantee?

Singleton در یک Process چه تضمینی می‌دهد؟

singleton در یک پردازش فقط یک نمونه می‌ده. اگر برنامه چهار Pod داشته باشه هنوز ممکنه کار چهار بار اجرا شود. برای اجرای یک بار در کل سامانه به هماهنگی بیرون از حافظهٔ پردازش نیاز دارم.

**Example** تیم می‌خواد ارسال گزارش هفتگی فقط یک بار در همهٔ Podها اتفاق بیفتد. با چهار Pod و یک singleton در هر Pod هنوز چهار تلاش اجرا داریم. روی شرکت و هفته Unique Constraint می‌ذارم و ارسال رو با یک کلید مشترک تکرارپذیر می‌کنم.

**Follow-up questions**

- [1205. Singleton — Why avoid request data in singleton fields?](topics/12-patterns.md#1205-singleton--why-avoid-request-data-in-singleton-fields) · چرا داده Request را در فیلد Singleton نگه نداریم؟
- [1206. Singleton — Why prefer container-managed lifetime?](topics/12-patterns.md#1206-singleton--why-prefer-container-managed-lifetime) · چرا طول عمر Singleton را به DI Container بسپاریم؟

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

اول با یک درخواست کند شروع می‌کنم و روی trace می‌بینم وقت کجا رفته. مثلاً ممکنه SQL فقط ۳۰ms طول کشیده باشه ولی سرویس ۷۰۰ms منتظر اتصال مانده باشه. در آن حالت قبل از تغییر Index سراغ pool و تراکنش‌های طولانی می‌روم.

**Example** اگر در پاسخ ۹۰۰ms فقط ۳۰ms SQL اجرا شده و ۷۰۰ms انتظار اتصال داریم، ابتدا تراکنش طولانی و اندازهٔ pool رو بررسی می‌کنم. بعد از تغییر همان بار رو تکرار و p95 و نرخ خطا رو مقایسه می‌کنم.

**Follow-up questions**

- [1224. Node profiling — Why can one core limit a Node service?](topics/13-performance.md#1224-node-profiling--why-can-one-core-limit-a-node-service) · چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟
- [1225. Node profiling — What does a CPU profile capture?](topics/13-performance.md#1225-node-profiling--what-does-a-cpu-profile-capture) · CPU Profile چه اطلاعاتی ثبت می‌کند؟

### 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

Worker Thread برای اجرای محاسبهٔ JS روی thread جداست. Cluster چند پردازش Node با حافظهٔ مستقل راه می‌اندازد. libuv هم برای بعضی کارهای داخلی مثل خواندن فایل و فشرده‌سازی pool دارد. هر درخواست شبکه لزوماً یک thread اشغال نمی‌کنه.

**Example** برای پردازش تصویر CPU‌بر از pool کارگر استفاده می‌کنم. فراخوانی شبکهٔ async معمولاً Worker نمی‌خواد. افزایش تعداد process روی هر Pod ممکنه تعداد اتصال DB رو چند برابر کند.

**Follow-up questions**

- [1239. Worker threads — Why use a worker pool?](topics/13-performance.md#1239-worker-threads--why-use-a-worker-pool) · چرا از Worker Pool استفاده کنیم؟
- [1240. Worker threads — How many workers should run?](topics/13-performance.md#1240-worker-threads--how-many-workers-should-run) · تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

### 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

فایل رو کامل در حافظه نمی‌ریزم. با stream تکه‌تکه می‌خوانم و با pipeline به پاسخ وصل می‌کنم. اگر دانلود کاربر کند باشه، backpressure سرعت خواندن رو پایین می‌آورد تا داده پشت سر هم در حافظه جمع نشود.

**Example** در نوشتن دستی، وقتی write مقدار false داد تا drain صبر می‌کنم. خواندن کل فایل در حافظه با ده دانلود هم‌زمان خطر OOM دارد.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**Follow-up questions**

- [1254. Stream internals — What does highWaterMark control?](topics/13-performance.md#1254-stream-internals--what-does-highwatermark-control) · پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟
- [1255. Stream internals — What changes in object mode?](topics/13-performance.md#1255-stream-internals--what-changes-in-object-mode) · در Object Mode چه چیزی در Stream تغییر می‌کند؟

### 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

اگر ابتدای تابع async یک محاسبهٔ دوثانیه‌ای داشته باشم، همان دو ثانیه بقیهٔ درخواست‌ها معطل می‌مونن. async فقط نحوهٔ برگشت نتیجه رو به Promise تبدیل می‌کنه. برای محاسبهٔ سنگین باید کار رو تقسیم کرد یا به worker سپرد.

**Example** JSON.parse روی ورودی عظیم داخل async همچنان مسدودکننده است. محدودیت اندازه، parser جریانی یا worker رو با اندازه‌گیری انتخاب می‌کنم.

**Follow-up questions**

- [1229. Event loop metrics — What is event loop delay?](topics/13-performance.md#1229-event-loop-metrics--what-is-event-loop-delay) · Event Loop Delay چیست؟
- [1230. Event loop metrics — What is event loop utilization?](topics/13-performance.md#1230-event-loop-metrics--what-is-event-loop-utilization) · Event Loop Utilization چیست؟

### 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

اگر p99 برابر ۸۰۰ms باشه، تقریباً ۹۹ درصد درخواست‌ها حداکثر در همین مدت جواب گرفته‌اند. میانگین به‌تنهایی نمی‌گوید کندترین کاربران چقدر معطل شده‌اند. throughput هم تعداد کارهایی است که در یک بازه واقعاً تمام شده‌اند.

**Example** در ۱۰۰هزار درخواست، کندترین یک درصد حدود هزار تجربه است. برای Memory Leak تست طولانی، برای سقف ظرفیت تست فشار و برای بار عادی تست بار نماینده می‌گیرم.

**Follow-up questions**

- [1220. Latency analysis — Can you average p99 across pods?](topics/13-performance.md#1220-latency-analysis--can-you-average-p99-across-pods) · آیا می‌توان p99 چند Pod را میانگین گرفت؟
- [1221. Latency analysis — How do you isolate queue time?](topics/13-performance.md#1221-latency-analysis--how-do-you-isolate-queue-time) · چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

### 1229. Event loop metrics — What is event loop delay?

Event Loop Delay چیست؟

اگر قرار بود یک timer بعد از ده میلی‌ثانیه اجرا شود ولی حلقهٔ رویداد دیرتر توانسته به آن برسد، این عقب‌افتادگی رو event loop delay می‌نامیم. معمولاً دنبال کار طولانی JS یا وقفهٔ GC می‌گردم.

**Example** در یک Pod هنگام سریال‌سازی گزارش، درخواست سلامت هم دیر جواب می‌گیره. اگر زمان اجرای timer ده‌میلی‌ثانیه‌ای ۱۶۰ms طول بکشد، حدود ۱۵۰ms تأخیر مشاهده شده است. برای تشخیص علت این بازه رو با CPU profile تطبیق می‌دم.

**Follow-up questions**

- [1230. Event loop metrics — What is event loop utilization?](topics/13-performance.md#1230-event-loop-metrics--what-is-event-loop-utilization) · Event Loop Utilization چیست؟
- [1231. Event loop metrics — How do you measure loop lag?](topics/13-performance.md#1231-event-loop-metrics--how-do-you-measure-loop-lag) · چطور مقدار Event Loop Lag را اندازه بگیریم؟

### 1234. libuv pool — Which tasks commonly use the pool?

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

در Node خیلی از عملیات فایل، فشرده‌سازی و dns.lookup از pool مشترک libuv استفاده می‌کنن. برای همین گاهی اجرای هم‌زمان چند کار فشرده‌سازی باعث می‌شه خواندن یک فایل کوچک هم دیر تمام شود.

**Example** هم‌زمان با پردازش فایل‌های فشرده، خواندن فایل تنظیمات هم کند می‌شه. اگر تمام workerها در حال فشرده‌سازی باشن، خواندن فایل کوچک هم ممکنه در صف بماند. سقف concurrency فشرده‌سازی رو پایین می‌آورم و تأخیر فایل رو دوباره می‌سنجم.

**Follow-up questions**

- [1238. libuv pool — How do you protect short tasks?](topics/13-performance.md#1238-libuv-pool--how-do-you-protect-short-tasks) · چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟
- [1235. libuv pool — Does every socket consume a thread?](topics/13-performance.md#1235-libuv-pool--does-every-socket-consume-a-thread) · آیا هر Socket یک Thread اشغال می‌کند؟

### 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

heapUsed اندازهٔ بخش استفاده‌شده از heap JavaScript رو می‌گوید. RSS حافظهٔ مقیم کل پردازش رو نشان می‌ده. ممکنه بافرها زیاد شوند، RSS بالا برود و heapUsed تقریباً ثابت بماند.

**Example** پس از هر دورهٔ ده‌دقیقه‌ای، حافظه از ۳۰۰ به ۴۰۰ و سپس ۵۰۰MB می‌رسد. اگر heapUsed نزدیک ۱۰۰MB ثابت بماند ولی RSS رشد کند، قبل از نتیجه‌گیری دربارهٔ نشت اشیای JS، مصرف buffer و حافظهٔ بومی رو مقایسه می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

**Follow-up questions**

- [1244. Heap diagnostics — Why compare post-GC baselines?](topics/13-performance.md#1244-heap-diagnostics--why-compare-post-gc-baselines) · چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟
- [1246. Heap diagnostics — What is retained size?](topics/13-performance.md#1246-heap-diagnostics--what-is-retained-size) · Retained Size در تحلیل Heap چیست؟

### 1269. Database bottlenecks — What is the first pool metric to inspect?

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

قبل از تغییر SQL می‌بینم چند درخواست منتظر اتصال‌اند و هر کدام چقدر در صف مانده‌اند. اگر pool پر باشه، بعد دنبال این می‌گردم که کدام مسیر اتصال رو بیشتر از حد لازم نگه داشته است.

**Example** زمان SQL پنج میلی‌ثانیه است ولی دریافت connection گاهی یک ثانیه طول می‌کشد. اگر هر ۲۰ اتصال مشغول و ۴۰ درخواست منتظر باشن، ابتدا اتصال‌های آزاد‌نشده و تراکنش‌های طولانی رو پیدا می‌کنم. سریع‌تر کردن SQL پنج‌میلی‌ثانیه‌ای به تنهایی انتظار یک‌ثانیه‌ای رو رفع نمی‌کنه.

**Follow-up questions**

- [1270. Database bottlenecks — How do you find a leaked client?](topics/13-performance.md#1270-database-bottlenecks--how-do-you-find-a-leaked-client) · چطور Connection آزاد نشده را پیدا کنیم؟
- [1271. Database bottlenecks — Why can an idle transaction hurt throughput?](topics/13-performance.md#1271-database-bottlenecks--why-can-an-idle-transaction-hurt-throughput) · چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

### 1284. Load testing — What is an open workload model?

Open Workload Model در تست بار چیست؟

در مدل باز، درخواست‌ها با نرخ از پیش تعیین‌شده می‌رسند. اگر سرویس کند شود، مولد برای پاسخ قبلی صبر نمی‌کنه. این کمک می‌کنه صفی که در پیک واقعی ایجاد می‌شه در تست هم دیده شود.

**Example** هدف سامانه p95 زیر ۳۰۰ms در ۲۰۰۰ درخواست بر ثانیه است. در بار باز، مولد حتی با کندشدن سرویس تلاش می‌کنه هر ثانیه ۲۰۰۰ کار جدید بفرستد. تعداد واقعی ارسال و درخواست‌های جاافتاده رو همراه p95 گزارش می‌کنم.

**Follow-up questions**

- [1287. Load testing — Why model realistic data skew?](topics/13-performance.md#1287-load-testing--why-model-realistic-data-skew) · چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟
- [1285. Load testing — What is coordinated omission?](topics/13-performance.md#1285-load-testing--what-is-coordinated-omission) · Coordinated Omission چیست؟

## [Web Security](topics/14-security.md)

### 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

ورود درست فقط مشخص می‌کنه کاربر کیست. اینکه همین کاربر حق دیدن فاکتور شمارهٔ ۴۲ رو دارد تصمیم جداگانه‌ای است. اولی احراز هویت و دومی کنترل دسترسی است.

**Example** در GET سفارش، شناسهٔ کاربر و tenant رو از هویت معتبر می‌گیرم و دسترسی به همان سفارش رو می‌سنجم. برای کاربر دیگر تست عدم دسترسی می‌نویسم.

**Follow-up questions**

- [1314. Authentication design — When should you require step-up authentication?](topics/14-security.md#1314-authentication-design--when-should-you-require-step-up-authentication) · چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟
- [1315. Authentication design — What makes factors independent?](topics/14-security.md#1315-authentication-design--what-makes-factors-independent) · چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟

### 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

صرف اینکه payload رو می‌تونم بخوانم دلیل معتبر بودن JWT نیست. با کتابخانهٔ استاندارد امضا، الگوریتم مجاز، صادرکننده، مخاطب و زمان اعتبار رو بررسی می‌کنم. دادهٔ محرمانه رو هم داخل payload معمولی نمی‌ذارم.

**Example** برای خروج کاربر، نشست تمدید رو باطل می‌کنم. اگر لغو آنی access لازم است، بررسی وضعیت نشست یا فهرست ابطال هم نیاز است. فقط decode کردن اعتبارسنجی نیست.

**Follow-up questions**

- [1339. JWT validation — Why validate audience?](topics/14-security.md#1339-jwt-validation--why-validate-audience) · چرا Claim مربوط به audience در JWT را بررسی کنیم؟
- [1340. JWT validation — What does issuer validation establish?](topics/14-security.md#1340-jwt-validation--what-does-issuer-validation-establish) · بررسی issuer در JWT چه چیزی را مشخص می‌کند؟

### 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

CORS مشخص می‌کنه کد مرورگر از کدام مبدأ اجازهٔ خواندن پاسخ رو دارد. در CSRF مرورگر کاربر بدون قصد او درخواست معتبر می‌فرستد. در XSS کد ناخواسته در خود صفحه اجرا می‌شه. این سه مسئله کنترل‌های متفاوتی می‌خواهند.

**Example** برای نشست کوکی‌محور از Secure و HttpOnly، SameSite متناسب و کنترل CSRF استفاده می‌کنم. برای XSS رمزگذاری متناسب خروجی و سیاست CSP لایهٔ دفاعی‌اند. CORS جای کنترل دسترسی API نیست.

**Follow-up questions**

- [1362. Browser boundaries — Does CORS authenticate API clients?](topics/14-security.md#1362-browser-boundaries--does-cors-authenticate-api-clients) · آیا CORS هویت Client API را احراز می‌کند؟
- [1364. CSRF protection — When is CSRF relevant?](topics/14-security.md#1364-csrf-protection--when-is-csrf-relevant) · CSRF چه زمانی یک خطر محسوب می‌شود؟

### 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

برای بررسی رمز نیازی ندارم متن اصلی رو پس بگیرم. با کتابخانهٔ معتبر مخصوص گذرواژه مثل Argon2id و salt تصادفی جدا برای هر ثبت، هش رو نگه می‌دارم. هزینهٔ محاسبه رو روی سخت‌افزار سرویس تنظیم می‌کنم.

**Example** اگر هزینهٔ مناسب با زمان تغییر کرد، در ورود موفق بعدی rehash می‌کنم. رمز خام، توکن و اطلاعات حساس رو لاگ نمی‌کنم.

**Follow-up questions**

- [1329. Session cookies — What does HttpOnly protect?](topics/14-security.md#1329-session-cookies--what-does-httponly-protect) · پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟
- [1319. Password handling — Why hash instead of reversible storage?](topics/14-security.md#1319-password-handling--why-hash-instead-of-reversible-storage) · چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟

### 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

مقدار فیلترها رو با پارامتر به Query می‌دم. برای نام ستون sort از قبل مشخص می‌کنم مثلاً فقط date و amount به کدام ستون‌ها نگاشت شوند. اگر رشتهٔ SQL رو از ورودی خام بسازیم، داشتن ORM به‌تنهایی محافظت نمی‌کنه.

**Example** در گزارش سفارش‌ها فقط گزینه‌های زمان و مبلغ رو به نام ستون‌های ثابت نگاشت می‌کنم. استفاده از ORM با رشتهٔ SQL ساخته‌شده از ورودی خام همچنان خطرناک است.

**Follow-up questions**

- [1376. Input validation — Why allowlist writable properties?](topics/14-security.md#1376-input-validation--why-allowlist-writable-properties) · چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟
- [1374. Input validation — Validation or sanitization?](topics/14-security.md#1374-input-validation--validation-or-sanitization) · تفاوت Validation و Sanitization چیست؟

### 1329. Session cookies — What does HttpOnly protect?

پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟

دسترسی مستقیم اسکریپت صفحه به مقدار کوکی رو محدود می‌کنه. جلوی تمام اثرهای XSS رو نمی‌گیره.

**Example** سامانهٔ وب روی HTTPS نشست خود رو در کوکی نگه می‌دارد. مثلاً برای نشست وب با سیاست متناسب می‌شه کوکی زیر رو تنظیم کرد. HttpOnly مانع ارسال خودکار کوکی همراه درخواست نیست.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

**Follow-up questions**

- [1330. Session cookies — What does Secure enforce?](topics/14-security.md#1330-session-cookies--what-does-secure-enforce) · پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟
- [1331. Session cookies — What does SameSite control?](topics/14-security.md#1331-session-cookies--what-does-samesite-control) · SameSite چه رفتاری را کنترل می‌کند؟

### 1335. Token lifecycle — What is refresh rotation?

Refresh Token Rotation چیست؟

پس از تمدید، اعتبار تازه صادر و قبلی در ذخیره‌سازی کنترل‌شده از اعتبار خارج می‌شه.

**Example** برنامهٔ موبایل access کوتاه و refresh بلندتر دارد. برای دو درخواست هم‌زمان موبایل فقط یک تمدید انجام می‌دم و نتیجه رو به هر دو درخواست می‌رسانم تا تلاش مجدد با اعتبار قدیمی باعث خروج اشتباهی کاربر نشود.

**Follow-up questions**

- [1334. Token lifecycle — Why separate access and refresh tokens?](topics/14-security.md#1334-token-lifecycle--why-separate-access-and-refresh-tokens) · چرا Access Token و Refresh Token را جدا کنیم؟
- [1337. Token lifecycle — How do concurrent refresh requests interact?](topics/14-security.md#1337-token-lifecycle--how-do-concurrent-refresh-requests-interact) · چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟

### 1344. OAuth and OIDC — OAuth or OpenID Connect?

تفاوت OAuth و OpenID Connect چیست؟

OAuth برای تفویض دسترسی و OIDC برای لایهٔ هویت و ورود روی آن است.

**Example** یک وب‌اپ می‌خواد ورود سازمانی و دسترسی محدود به تقویم داشته باشه. شناسهٔ کارمند رو با نتیجهٔ اعتبارسنجی OIDC می‌گیرم. برای خواندن تقویم از access token مخصوص API با مجوز محدود خواندن استفاده می‌کنم.

**Follow-up questions**

- [1345. OAuth and OIDC — ID token or access token?](topics/14-security.md#1345-oauth-and-oidc--id-token-or-access-token) · تفاوت ID Token و Access Token چیست؟
- [1346. OAuth and OIDC — Why use authorization code with PKCE?](topics/14-security.md#1346-oauth-and-oidc--why-use-authorization-code-with-pkce) · چرا Authorization Code Flow همراه PKCE استفاده کنیم؟

### 1355. Object authorization — Where do you enforce tenant isolation?

Tenant Isolation را کجای سیستم بررسی کنیم؟

در تمام مسیرهای خواندن و نوشتن از جمله query، کش، job و دریافت فایل.

**Example** کاربر در چند سازمان عضو است و امکان دریافت فاکتور PDF دارد. در پرس‌وجوی فاکتور، سازمان تأییدشده هم جزو شرط است. فایل خصوصی و کلید cache نیز به همان سازمان محدود می‌شن.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

**Follow-up questions**

- [1354. Object authorization — Why is an opaque ID insufficient?](topics/14-security.md#1354-object-authorization--why-is-an-opaque-id-insufficient) · چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟
- [1356. Object authorization — How do you scope list endpoints?](topics/14-security.md#1356-object-authorization--how-do-you-scope-list-endpoints) · چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟

### 1376. Input validation — Why allowlist writable properties?

چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟

تا فیلدهای مدیریتی و مالکیت از ورودی عمومی به مدل ذخیره‌شونده راه نیابند.

**Example** API ساخت محصول قیمت، نام، نوع و ویژگی‌های اختیاری می‌گیره. در فرم ویرایش نام و عکس، نقش فعلی باید حتی با وجود فیلد اضافهٔ role دست‌نخورده بماند. تست رو با مقایسهٔ مقدار ذخیره‌شده می‌نویسم.

**Follow-up questions**

- [1375. Input validation — Where should size limits apply?](topics/14-security.md#1375-input-validation--where-should-size-limits-apply) · محدودیت حجم ورودی در کدام لایه اعمال شود؟
- [1377. Input validation — How should dynamic sort fields work?](topics/14-security.md#1377-input-validation--how-should-dynamic-sort-fields-work) · چطور نام ستون Sort پویا را مدیریت کنیم؟

## [Testing](topics/15-testing.md)

### 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

برای تخفیف، فرمول رو بدون دیتابیس تست می‌کنم. این unit است. وقتی می‌خوام مطمئن شوم خطای درج باعث rollback می‌شه به دیتابیس واقعی نیاز دارم. این integration است. اگر از POST شروع کنم و در آخر وضعیت سفارش رو از API بخوانم، کل مسیر رو E2E تست کرده‌ام.

**Example** برای ثبت سفارش، محاسبهٔ تخفیف واحد، rollback روی PostgreSQL واقعی یکپارچه و درخواست HTTP تا خواندن وضعیت ثبت‌شده انتها به انتهاست.

**Follow-up questions**

- [1412. Test strategy — When is integration more valuable than a unit test?](topics/15-testing.md#1412-test-strategy--when-is-integration-more-valuable-than-a-unit-test) · چه زمانی Integration Test از Unit Test مفیدتر است؟
- [1409. Test strategy — How do you prioritize tests by risk?](topics/15-testing.md#1409-test-strategy--how-do-you-prioritize-tests-by-risk) · چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟

### 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

مهم‌ترین تستم این است که بعد از commit و قبل از ACK مصرف‌کننده رو در محیط تست متوقف کنم. وقتی پیام دوباره رسید باید فقط یک فاکتور وجود داشته باشه. حالت پیام خراب، ترتیب معکوس و شکست قبل از commit رو هم جدا تست می‌کنم.

**Example** مصرف‌کننده رو بعد از commit و قبل از ACK متوقف می‌کنم. پس از تحویل مجدد باید هنوز یک سطر فاکتور وجود داشته باشه و پیام از حالت معوق خارج شود.

**Follow-up questions**

- [1465. Message tests — How do you test backward event compatibility?](topics/15-testing.md#1465-message-tests--how-do-you-test-backward-event-compatibility) · چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟
- [1466. Message tests — How do you test message reordering?](topics/15-testing.md#1466-message-tests--how-do-you-test-message-reordering) · چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟

### 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

اگر فقط جواب از قبل تعیین‌شدهٔ درگاه رو بدهم Stub دارم. اگر بررسی کنم برداشت دقیقاً یک بار صدا زده شده، از Mock برای بررسی تعامل استفاده کرده‌ام. مخزن حافظه‌ای که واقعاً ذخیره و بازیابی می‌کنه یک Fake است.

**Example** در تست Checkout پاسخ رد پرداخت رو stub می‌کنم و می‌سنجم ارسال کالا فراخوانی نشده باشه. رفتار قفل و تراکنش رو روی fake حافظه‌ای نتیجه‌گیری نمی‌کنم.

**Follow-up questions**

- [1427. Jest mocks — How does mockReset differ?](topics/15-testing.md#1427-jest-mocks--how-does-mockreset-differ) · تفاوت mockReset و mockClear چیست؟
- [1425. Jest mocks — How do you model successive outcomes?](topics/15-testing.md#1425-jest-mocks--how-do-you-model-successive-outcomes) · چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟

### 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

اول همان تست رو تنها، بعد در کنار بقیه و با ترتیب متفاوت اجرا می‌کنم. اگر مشکل از زمان‌بندی صف باشه، به جای sleep ثابت، تا یک مهلت معین منتظر ثبت واقعی نتیجه می‌مانم. برای هر تست هم دادهٔ مستقل می‌سازم.

**Example** به‌جای خواب ثابت برای پردازش صف، با مهلت محدود منتظر شرط ثبت فاکتور می‌مانم و برای هر تست دادهٔ مستقل می‌سازم.

**Follow-up questions**

- [1503. Quality leadership — When should a flaky test be quarantined?](topics/15-testing.md#1503-quality-leadership--when-should-a-flaky-test-be-quarantined) · چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟
- [1490. Time and locale tests — Why fix the test timezone?](topics/15-testing.md#1490-time-and-locale-tests--why-fix-the-test-timezone) · چرا Timezone تست را ثابت کنیم؟

### 1415. Test case design — What is boundary value analysis?

Boundary Value Analysis در تست چیست؟

یک مقدار قبل، روی مرز و یک مقدار بعد مثل ۴۹۹،۵۰۰ و ۵۰۱ رو می‌سنجم.

**Example** تخفیف برای مبلغ حداقل ۵۰۰ و حداکثر سه مصرف در ماه مجاز است. در مبلغ ۵۰۰، کاربر با دو مصرف قبلی باید مجاز و کاربر با سه مصرف قبلی غیرمجاز باشه. حالت اول رو روی ۴۹۹ هم اجرا می‌کنم تا مرز مبلغ مستقل تست شود.

**Follow-up questions**

- [1416. Test case design — How do equivalence classes reduce test count?](topics/15-testing.md#1416-test-case-design--how-do-equivalence-classes-reduce-test-count) · Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟
- [1417. Test case design — When is a decision table useful?](topics/15-testing.md#1417-test-case-design--when-is-a-decision-table-useful) · چه زمانی Decision Table برای تست مفید است؟

### 1436. Nest testing module — How do you replace a payment provider?

چطور Payment Provider را در تست Nest جایگزین کنیم؟

پیش از compile همان token تزریق رو با overrideProvider و useValue جایگزین می‌کنم.

**Example** CheckoutService به یک token پرداخت و یک Repository تزریقی نیاز دارد. در تست زیر درگاه واقعی فراخوانی نمی‌شه. درخواست ردشده رو هم با خروجی ناموفق مدل می‌کنم و مطمئن می‌شوم سفارش به paid نرفته است.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

**Follow-up questions**

- [1437. Nest testing module — How do you replace a TypeORM repository?](topics/15-testing.md#1437-nest-testing-module--how-do-you-replace-a-typeorm-repository) · چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟
- [1435. Nest testing module — What does compile do?](topics/15-testing.md#1435-nest-testing-module--what-does-compile-do) · compile در TestingModule نست چه کاری انجام می‌دهد؟

### 1440. Nest HTTP tests — How do you start a Nest test application?

چطور Nest Application را برای تست راه‌اندازی کنیم؟

از ماژول compileشده createNestApplication می‌گیرم، تنظیمات مشترک رو اعمال و init رو await می‌کنم.

**Example** POST سفارش باید DTO رو بررسی و برای کاربر ناشناس خطای مناسب ایجاد کند. پیکربندی مشترک اعتبارسنجی و پیشوند مسیر رو از bootstrap استخراج و هم در تولید و هم در تست اجرا می‌کنم.

```ts
const mod = await Test.createTestingModule({ imports: [AppModule] }).compile()
const app = mod.createNestApplication()
configureApp(app)
await app.init()
// Run requests against app.getHttpServer()
await app.close()
```

**Follow-up questions**

- [1441. Nest HTTP tests — Why mirror global pipes from main?](topics/15-testing.md#1441-nest-http-tests--why-mirror-global-pipes-from-main) · چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟
- [1442. Nest HTTP tests — What does Supertest exercise?](topics/15-testing.md#1442-nest-http-tests--what-does-supertest-exercise) · Supertest چه لایه‌هایی را تست می‌کند؟

### 1451. Race condition tests — What should the stock test assert?

تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟

فقط یک رزرو موفق، موجودی صفر و نبود سفارش اضافی رو از وضعیت نهایی می‌خوانم.

**Example** دو خریدار برای آخرین کالا و دو worker برای یک رویداد هم‌زمان اقدام می‌کنن. با موجودی اولیهٔ ۱ و دو درخواست متفاوت، یک درخواست موفق و یکی باید با تعارض تمام شود. سپس شمار رزرو و مانده رو با یک اتصال مستقل می‌خوانم.

**Follow-up questions**

- [1453. Race condition tests — How do you test idempotency under concurrency?](topics/15-testing.md#1453-race-condition-tests--how-do-you-test-idempotency-under-concurrency) · چطور Idempotency را تحت هم‌زمانی تست کنیم؟
- [1454. Race condition tests — How do you test optimistic locking?](topics/15-testing.md#1454-race-condition-tests--how-do-you-test-optimistic-locking) · چطور Optimistic Locking را تست کنیم؟

### 1460. API contract tests — What is a consumer-driven contract?

Consumer-Driven Contract Test چیست؟

مصرف‌کننده نمونهٔ تعامل و انتظار لازم رو تعریف می‌کنه و ارائه‌دهنده آن رو روی سرویس خود اجرا می‌کنه.

**Example** اپ قدیمی انتظار دارد مبلغ عددی و تاریخ همیشه دارای timezone باشه. مصرف‌کننده برای GET فاکتور نمونهٔ مورد انتظار با مبلغ عددی و تاریخ منطقه‌دار ثبت می‌کنه. خروجی متنی مبلغ باید در CI ارائه‌دهنده شکست بخورد.

**Follow-up questions**

- [1461. API contract tests — What does OpenAPI validation catch?](topics/15-testing.md#1461-api-contract-tests--what-does-openapi-validation-catch) · اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟
- [1462. API contract tests — What can schema validation miss?](topics/15-testing.md#1462-api-contract-tests--what-can-schema-validation-miss) · Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟

### 1476. Coverage — Why can high coverage mislead?

چرا Coverage بالا ممکن است گمراه‌کننده باشد؟

اجرای مسیر بدون assertion درست، صحت نتیجه رو ثابت نمی‌کنه.

**Example** پروژه پوشش خط ۹۵٪ دارد اما مسیر برگشت پرداخت خطا داشته است. اگر assert فقط وجود پاسخ رو بسنجد، حذف کنترل مبلغ ممکنه با وجود پوشش کامل خطوط کشف نشود. حالت مبلغ متفاوت و بررسی ماندهٔ واقعی لازم است.

**Follow-up questions**

- [1475. Coverage — Line or branch coverage?](topics/15-testing.md#1475-coverage--line-or-branch-coverage) · تفاوت Line Coverage و Branch Coverage چیست؟
- [1477. Coverage — What is mutation testing?](topics/15-testing.md#1477-coverage--what-is-mutation-testing) · Mutation Testing چیست؟

## [Git and Version Control](topics/16-git.md)

### 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

merge دو تاریخچه رو به هم می‌رساند و ممکنه یک commit ادغام بسازد. rebase تغییرات شاخه رو روی مبنای تازه دوباره اعمال می‌کنه، پس شناسهٔ commitها عوض می‌شه. برای شاخهٔ شخصی قبل از PR از rebase استفاده می‌کنم. بازنویسی شاخهٔ مشترک نیاز به هماهنگی دارد.

**Example** برای مرتب کردن شاخهٔ شخصی قبل از PR می‌تونم rebase کنم. بازنویسی شاخه‌ای که دیگران روی آن کار کرده‌اند نیاز به هماهنگی دارد.

**Follow-up questions**

- [1531. Merge behavior — What is a fast-forward?](topics/16-git.md#1531-merge-behavior--what-is-a-fast-forward) · Fast-Forward Merge چیست؟
- [1532. Merge behavior — What is a three-way merge?](topics/16-git.md#1532-merge-behavior--what-is-a-three-way-merge) · Three-way Merge چگونه کار می‌کند؟

### 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

اگر تغییر اشتباه روی main منتشر شده باشه معمولاً revert می‌کنم تا یک commit معکوس در تاریخچه بماند. reset می‌تونه نوک شاخه و بسته به حالت، index و فایل‌های کاری رو جابه‌جا کند. restore برای برگرداندن محتوای مسیرهای مشخص است.

**Example** برای خطای منتشرشده روی main معمولاً revert می‌کنم. soft تغییرها رو staged نگه می‌دارد، mixed آن‌ها رو از stage خارج می‌کنه و hard می‌تونه تغییرات محلی رو از بین ببرد.

**Follow-up questions**

- [1557. Release rollback — How do you revert a merge conceptually?](topics/16-git.md#1557-release-rollback--how-do-you-revert-a-merge-conceptually) · چطور اثر یک Merge Commit را با revert برگردانیم؟
- [1556. Release rollback — Why prefer revert on shared history?](topics/16-git.md#1556-release-rollback--why-prefer-revert-on-shared-history) · چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

### 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

اگر می‌دانم کدام commit باگ رو رفع کرده و فقط همان اصلاح رو روی شاخهٔ پشتیبانی می‌خوام، cherry-pick می‌کنم. اگر اصلاً نمی‌دانم کدام تغییر مشکل رو ساخته، با bisect بین نسخهٔ سالم و خراب Binary Search انجام می‌دم.

**Example** برای بردن یک اصلاح مستقل به نسخهٔ پشتیبانی‌شده cherry-pick مناسبه. برای یافتن افت کارایی بین ۱۰۲۴ تغییر با تست پایدار حدود ۱۰ تقسیم لازم است.

**Follow-up questions**

- [1581. Bisect — What makes bisect efficient?](topics/16-git.md#1581-bisect--what-makes-bisect-efficient) · چرا git bisect سریع است؟
- [1582. Bisect — What do good and bad mean?](topics/16-git.md#1582-bisect--what-do-good-and-bad-mean) · good و bad در Bisect چه معنی دارند؟

### 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

برای چند انتشار در روز شاخه‌های کوتاه، PR کوچک و CI اجباری می‌ذارم تا main همیشه قابل انتشار بماند. قابلیت ناقص رو پشت feature flag نگه می‌دارم. اگر چند نسخهٔ منتشرشده باید جدا پشتیبانی شوند، شاخهٔ release هم لازم می‌شه.

**Example** برای محصولی با چند نسخهٔ پشتیبانی‌شده، شاخهٔ release جدا هم ارزش دارد. عمر flag، زمان بازبینی، نرخ شکست انتشار و زمان بازیابی رو می‌سنجم.

**Follow-up questions**

- [1526. Branching — Why branch from the release point?](topics/16-git.md#1526-branching--why-branch-from-the-release-point) · چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟
- [1527. Branching — How do you create and switch to a branch?](topics/16-git.md#1527-branching--how-do-you-create-and-switch-to-a-branch) · چطور یک Branch بسازیم و به آن برویم؟

### 1522. Remote tracking — What does pull do?

git pull چه کاری انجام می‌دهد؟

ابتدا دریافت و سپس بر اساس گزینه‌ها merge یا rebase یا فقط حرکت مستقیم انجام می‌ده.

**Example** همکار روی main تغییر داده ولی در شاخهٔ محلی هنوز دیده نمی‌شه. برای شاخه‌ای که نباید خودکار merge شود از pull با سیاست ff-only استفاده می‌کنم. اگر شاخه‌ها واگرا باشن ابتدا commitهای دو سمت رو می‌بینم.

**Follow-up questions**

- [1521. Remote tracking — What does fetch update?](topics/16-git.md#1521-remote-tracking--what-does-fetch-update) · دستور git fetch چه چیزی را به‌روز می‌کند؟
- [1523. Remote tracking — What is origin/main?](topics/16-git.md#1523-remote-tracking--what-is-originmain) · origin/main چیست؟

### 1531. Merge behavior — What is a fast-forward?

Fast-Forward Merge چیست؟

اگر مقصد نیای مستقیم نوک شاخهٔ ورودی باشه تنها مرجع جلو می‌رود.

**Example** دو شاخه از commit مشترک جدا شده‌اند و هر دو بعداً تغییر کرده‌اند. اگر main روی A و feature در امتداد آن روی C باشه حرکت مستقیم ممکنه. اگر main هم از A به D رفته باشه، ff-only متوقف می‌شه.

**Follow-up questions**

- [1532. Merge behavior — What is a three-way merge?](topics/16-git.md#1532-merge-behavior--what-is-a-three-way-merge) · Three-way Merge چگونه کار می‌کند؟
- [1533. Merge behavior — Why use no-ff?](topics/16-git.md#1533-merge-behavior--why-use-no-ff) · گزینه no-ff چه کاربردی دارد؟

### 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

روی commit موردنظر توقف می‌ده تا محتوا یا تقسیم‌بندی رو اصلاح کنم.

**Example** پیش از PR سه commit شخصی شامل تغییر اصلی، رفع تایپ و بهبود نام‌گذاری دارید. اگر اصلاح باگ و تغییر نام در یک commit شخصی مخلوط‌اند، روی آن توقف می‌کنم، هر تغییر رو مستقل آماده و تست و سپس بازپخش رو ادامه می‌دم.

**Follow-up questions**

- [1543. Interactive rebase — Squash or fixup?](topics/16-git.md#1543-interactive-rebase--squash-or-fixup) · تفاوت squash و fixup چیست؟
- [1545. Interactive rebase — Why reorder carefully?](topics/16-git.md#1545-interactive-rebase--why-reorder-carefully) · چرا هنگام تغییر ترتیب Commitها دقت کنیم؟

### 1554. Safe collaboration — Why is an explicit expected revision stronger?

چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟

fetch پس‌زمینه می‌تونه مرجع محلی رو جلو ببرد. نسخهٔ صریح به نقطهٔ بررسی‌شده متکی است.

**Example** همکار هم در شاخهٔ feature تغییر ثبت کرده و push محلی با واگرایی رد شده است. اگر آخرین نوک بازبینی‌شده A بوده و همکار B رو افزوده، انتظار صریح A باید عملیات رو رد کند. پیش از هر تصمیم تازه B رو بررسی می‌کنم.

**Follow-up questions**

- [1553. Safe collaboration — What does force-with-lease check?](topics/16-git.md#1553-safe-collaboration--what-does-force-with-lease-check) · force-with-lease چه چیزی را بررسی می‌کند؟
- [1555. Safe collaboration — Why protect main?](topics/16-git.md#1555-safe-collaboration--why-protect-main) · چرا Branch اصلی main را محافظت می‌کنیم؟

### 1557. Release rollback — How do you revert a merge conceptually?

چطور اثر یک Merge Commit را با revert برگردانیم؟

والد مبنای درست رو از تاریخچه تشخیص و اثر ادغام نسبت به آن رو معکوس می‌کنم.

**Example** پس از ادغام PR خطا در تولید دیده شده و commitهای دیگری هم روی main هستن. اگر والد اول همان main قبل از ادغام باشه، اثر merge رو نسبت به والد اول محاسبه می‌کنم. شمارهٔ والد رو از تاریخچه تأیید می‌کنم و نتیجه رو روی شاخهٔ بازبینی تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

**Follow-up questions**

- [1556. Release rollback — Why prefer revert on shared history?](topics/16-git.md#1556-release-rollback--why-prefer-revert-on-shared-history) · چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟
- [1558. Release rollback — Why can remerging a reverted branch surprise you?](topics/16-git.md#1558-release-rollback--why-can-remerging-a-reverted-branch-surprise-you) · چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

### 1561. Recovery — What is the reflog?

Reflog چیست؟

تاریخچهٔ محلی حرکت مرجع‌ها و HEAD رو ثبت می‌کنه و برای یافتن نوک قبلی مفید است.

**Example** پس از rebase نوک پیشین شاخهٔ محلی دیگر در log عادی نیست. ابتدا زمان حرکت مرجع رو در reflog پیدا می‌کنم و پس از بررسی commit، شاخه‌ای جدا برای حفظ آن می‌سازم تا به شاخهٔ فعلی دست نزنم.

```bash
git reflog --date=iso
```

**Follow-up questions**

- [1564. Recovery — Why is reflog not a backup?](topics/16-git.md#1564-recovery--why-is-reflog-not-a-backup) · چرا Reflog جای Backup را نمی‌گیرد؟
- [1562. Recovery — How do you inspect a previous tip safely?](topics/16-git.md#1562-recovery--how-do-you-inspect-a-previous-tip-safely) · چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

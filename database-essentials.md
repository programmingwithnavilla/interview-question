# Database — Interview Essentials

40 سؤال مفهومی و سناریومحور در Index، EXPLAIN، Transaction، ACID، Isolation، Lock، Deadlock، MVCC، Replication، Sharding و Partitioning با مثال PostgreSQL. در [HTML](index.html) از Database Essentials استفاده کن.

## Constraints and normalization

### 1989. How do primary keys and foreign keys differ?

تفاوت کلید اصلی (Primary Key) و کلید خارجی (Foreign Key) چیست؟

کلید اصلی هر رکورد جدول را به‌صورت یکتا مشخص می‌کند. کلید خارجی ارتباط معتبر میان جدول‌ها ایجاد می‌کند؛ مثلاً `orders.user_id` به `users.id` اشاره می‌کند. وجود کلید خارجی مانع ثبت ارجاع نامعتبر می‌شود، مگر طبق رفتار صریح تعریف‌شده در طرح داده. Index ساختاری برای سریع‌تر کردن خواندن و جست‌وجو است؛ می‌تواند روی کلید یا ستون دیگر ایجاد شود و هزینه ذخیره و Write دارد.

**Example** orders.id کلید اصلی است و order_items.order_id به آن ارجاع می‌دهد. حذف والد با سیاست ON DELETE مشخص کنترل می‌شود.

**Follow-up** primary key، foreign key، referential integrity، index.

## Partitioning, replicas and recovery

### 2017. How do you design retention, archival and deletion of sensitive data?

چطور برای دادهٔ حساس سیاست نگهداری، آرشیو و حذف طراحی می‌کنی؟

نوع داده، نیاز کسب‌وکار، الزامات حریم خصوصی و نگهداری قانونی را با مالکان مربوطه مشخص می‌کنم. حذف یا آرشیو به‌صورت کنترل‌شده با وضعیت Legal Hold، Audit، دسترسی و Restore تعریف می‌شود. Batch یا Partition مناسب فشار قفل و WAL را کاهش می‌دهد. اجرای دوره‌ای و صحت حذف در کش، Projection و نسخه‌های پشتیبان نیز طبق سیاست بررسی می‌شود.

**Example** داده قدیمی را طبق Policy به Archive مجاز منتقل می‌کنم، Retention را در Partition اعمال می‌کنم و حذف نسخه‌های مشتق‌شده را ثبت می‌کنم.

**Follow-up** data retention، archival، deletion، partitioning، legal hold، audit.

## Index and EXPLAIN essentials

### 1904. What is a database Index and how does it work?

Index در Database چیست و چگونه سرعت Query را بهبود می‌دهد؟

Index یک Data Structure کمکیه که دیتابیس برای پیدا کردن رکوردها و Rowهای مرتبط با یک Key می‌سازه. مثلاً در PostgreSQL، B-tree کلیدها رو به شکل مرتب نگه می‌داره تا Equality و Range Query بدون خواندن تمام جدول قابل اجرا باشن. Query Planner زمانی Index رو انتخاب می‌کنه که هزینه تخمینی اون نسبت به Scan جدول مناسب باشه. Index علاوه بر Storage، هزینه Insert، Update و Delete رو هم افزایش می‌ده چون باید به‌روزرسانی بشه. به همین دلیل Index رو بر اساس الگوی Query واقعی، Selectivity، Sort و حجم داده طراحی می‌کنم.

**Example** در جدول چند میلیون سفارش، کاربر معمولاً سفارش‌های خودش رو به ترتیب زمان می‌بینه. یک Composite Index روی customer_id و created_at می‌سازم تا دیتابیس ابتدا Client مربوطه رو پیدا کنه و آخرین سفارش‌ها رو بدون Sort بزرگ بخونه.

```sql
CREATE INDEX idx_orders_customer_date ON orders (customer_id, created_at DESC);
SELECT id, total FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```

**Follow-up** B-tree، Composite Index، Selectivity، Index Scan، EXPLAIN ANALYZE و Write Amplification.

### 1905. What is EXPLAIN in PostgreSQL and how do you read the plan?

EXPLAIN در PostgreSQL چیست و چطور Query Plan را تحلیل می‌کنید؟

EXPLAIN برنامه اجرایی تخمینی Query رو که Optimizer انتخاب کرده نشون می‌ده. باهاش می‌فهمم دیتابیس از Seq Scan، Index Scan، Join Algorithm، Sort یا Aggregate استفاده می‌کنه و تخمین Cost، تعداد rows و عرض رکورد چقدره. cost واحد میلی‌ثانیه نیست؛ یک معیار نسبی برای مقایسه Planهاست. Plain EXPLAIN زمان واقعی اجرای Query رو نشون نمی‌ده. Plan رو از Nodeهای داخلی به سمت والد می‌خونم و بررسی می‌کنم Filter، Index Cond و تعداد ردیف تخمینی منطقی باشن.

**Example** API لیست سفارش کند شده. اول EXPLAIN روی SELECT می‌زنم تا بفهمم شرط customer_id از Index استفاده می‌کنه یا همه جدول Scan می‌شه و Sort جدا ایجاد شده.

```sql
EXPLAIN
SELECT id, total FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```

**Follow-up** Query Planner، estimated cost/rows، Seq Scan، Index Cond، Join Plan و EXPLAIN ANALYZE.

### 1906. What is the difference between EXPLAIN and EXPLAIN ANALYZE?

EXPLAIN با EXPLAIN ANALYZE چه تفاوتی دارد و BUFFERS چه اطلاعاتی می‌دهد؟

EXPLAIN Plan تخمینی رو ارائه می‌ده، اما EXPLAIN ANALYZE خود Query رو اجرا می‌کنه و زمان واقعی، Actual Rows و Loops هر Node رو در کنار تخمین نشون می‌ده. با BUFFERS می‌تونم میزان دسترسی به Bufferهای Cache، Read و Write رو بررسی کنم. اگر estimated rows با actual rows اختلاف زیادی داشته باشه، Statistics یا تخمین Selectivity می‌تونه مشکل داشته باشه. برای DML مثل UPDATE یا DELETE، ANALYZE واقعاً عملیات رو اجرا می‌کنه؛ پس در محیط کنترل‌شده و با توجه به Side Effect و Lock باید استفاده بشه.

**Example** اگر Index Scan تخمین ۱۰ رکورد داشته باشه ولی ۱۰۰ هزار رکورد برگردونه، Join Strategy احتمالا بر اساس Cardinality اشتباه انتخاب شده. با ANALYZE جدول، Statistics و Query Pattern رو بررسی می‌کنم.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE status = 'pending';
```

**Follow-up** Estimated vs Actual Rows، loops، shared hit/read، ANALYZE statistics و Query Timing.

### 1916. What are clustered and non-clustered indexes?

تفاوت Clustered Index و Non-clustered Index چیست و PostgreSQL چگونه عمل می‌کند؟

Clustered Index در Engineهایی که این مدل رو دارن، ترتیب یا ساختار اصلی ذخیره Rowها رو بر اساس Key تعیین می‌کنه؛ Secondary/Non-clustered Index ساختار کمکی جدا برای پیدا کردن رکوردهاست. رفتار دقیق به Engine بستگی داره. PostgreSQL معمولاً Table رو به صورت Heap ذخیره و Index رو جدا نگه می‌داره؛ Primary Key خودکار ترتیب فیزیکی دائمی ایجاد نمی‌کنه. دستور CLUSTER می‌تونه یک بار جدول رو بر اساس Index بازنویسی و مرتب کنه، ولی تغییرات بعدی اون ترتیب رو به شکل خودکار حفظ نمی‌کنن.

**Example** اگر گزارش‌های Range زمان روی جدول Events پرتکرارن، ابتدا Index و EXPLAIN بررسی می‌کنم. CLUSTER عملیات بازنویسی و Lock قابل توجه داره و باید با حجم داده و برنامه Maintenance سازگار باشه.

**Follow-up** Heap Storage، Index Tuple، CLUSTER، Correlation، B-tree و Range Query.

### 1917. What is a Composite Index and how do you choose column order?

Composite Index چیست و ترتیب ستون‌های آن چه اهمیتی دارد؟

Composite Index روی بیش از یک ستون ساخته می‌شه و ترتیب Keyها روی نحوه جستجو و Sort اثر داره. برای B-tree معمولاً Equality روی ستون‌های ابتدایی و Range روی ستون بعدی کمک می‌کنه محدوده Scan محدود بشه. بعضی Planها می‌تونن از ستون‌های بعدی هم استفاده کنن، ولی نباید فرض کنم Index با هر ترتیب برای همه Queryها کارایی یکسانی داره. ترتیب ستون‌ها رو با Queryهای پرتکرار، شرط‌ها، ORDER BY و Selectivity انتخاب می‌کنم و EXPLAIN بررسی می‌کنم.

**Example** اگر API بیشتر با tenant_id و status فیلتر و بر اساس created_at مرتب می‌کنه، (tenant_id,status,created_at DESC) می‌تونه مناسب باشه. اگر Query عادی فقط tenant_id و تاریخ داره، Index متفاوت یا حذف status از Key باید Benchmark بشه.

```sql
CREATE INDEX idx_orders_tenant_status_date
ON orders (tenant_id, status, created_at DESC);
EXPLAIN SELECT * FROM orders
WHERE tenant_id = 42 AND status = 'paid'
ORDER BY created_at DESC LIMIT 50;
```

**Follow-up** Leftmost Key، Equality/Range، Index Skip Scan وابسته به Version، Covering Index و Selectivity.

### 1918. How do B-tree, Hash, GIN, GiST and BRIN indexes differ in PostgreSQL?

تفاوت Indexهای B-tree، Hash، GIN، GiST و BRIN در PostgreSQL چیست؟

B-tree انتخاب پیش‌فرض PostgreSQL و مناسب Equality، Range و مرتب‌سازی داده قابل ترتیب هست. Hash برای Equality کاربرد داره. GIN یک Inverted Index مفید برای جستجوی محتوا و برخی Operatorهای JSONB، Array و Full Text Search هست. GiST ساختار Generalized برای Operator Classهای خاص مثل Range و داده مکانی فراهم می‌کنه. BRIN اطلاعات خلاصه Block Rangeها رو نگه می‌داره و برای جدول‌های بسیار بزرگ با Correlation فیزیکی خوب مثل Events مرتب‌شده بر اساس زمان کم‌حجم و مفیده. Operator مورد استفاده و هزینه Write رو بررسی می‌کنم.

**Example** برای email از B-tree، برای JSONB attributes و Full Text از GIN، برای Range زمانی رزرو با Operatorهای مناسب از GiST و جدول Log بزرگ زمان‌محور از BRIN استفاده می‌کنم.

```sql
CREATE INDEX idx_users_email ON users USING btree (email);
CREATE INDEX idx_products_attributes ON products USING gin (attributes);
CREATE INDEX idx_events_created ON events USING brin (created_at);
```

**Follow-up** Operator Class، btree/hash/GIN/GiST/BRIN، Index Size، Visibility و Query Plan.

### 1919. What is the difference between Seq Scan, Index Scan and Index Only Scan?

تفاوت Seq Scan، Index Scan و Index Only Scan در Query Plan چیست؟

Seq Scan داده‌های جدول رو به‌صورت متوالی بررسی می‌کنه و وقتی بخش بزرگی از جدول لازم باشه یا جدول کوچیک باشه می‌تونه ارزان‌تر از Index باشه. Index Scan ابتدا Index رو می‌خونه و بعد Row مربوطه رو از Heap دریافت می‌کنه. Index Only Scan وقتی ممکنه که داده موردنیاز در Index موجود باشه و وضعیت Visible بودن Row طبق Visibility Map اجازه بده بدون Heap Fetch اضافی نتیجه رو برگردونه. صرف وجود Index به معنی استفاده همیشگی از اون نیست.

**Example** Query گرفتن ۲۰ سفارش یک مشتری از Index استفاده می‌کنه. یک گزارش که تقریباً تمام سفارش‌ها رو می‌خواد ممکنه Seq Scan داشته باشه. با Index شامل ستون خروجی و Vacuum مناسب، Query بعضی فیلدهای محدود می‌تونه Index Only Scan بگیره.

```sql
CREATE INDEX idx_orders_customer_cover
ON orders (customer_id) INCLUDE (id, total);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total FROM orders WHERE customer_id = 42;
```

**Follow-up** Bitmap Heap Scan، Covering Index، INCLUDE، Visibility Map و Heap Fetches.

### 1920. How do you read actual rows, estimated rows, loops and cost in EXPLAIN ANALYZE?

در EXPLAIN ANALYZE، cost، rows، actual rows و loops چه مفهومی دارند؟

cost شامل Startup و Total Cost تخمینی Optimizer هست و زمان واقعی نیست. rows تخمین تعداد رکورد خروجی Nodeه. actual rows رفتار واقعی و loops تعداد اجراهای Node در Plan رو نشون می‌ده. در Nodeهایی که چند بار اجرا می‌شن، مقادیر زمان و rows واقعی معمولاً میانگین هر اجرا گزارش می‌شن، پس برای برآورد کلی باید loops رو هم لحاظ کنم. اختلاف شدید estimated و actual ممکنه به Statistics نامناسب، توزیع نامتوازن یا Correlation داده مربوط باشه و Join اشتباه ایجاد کنه.

**Example** در Nested Loop بیرونی ۱۰۰۰ Order وجود داره و Node داخلی برای هر Order اجرا می‌شه. اگر actual time داخلی کم ولی loops=1000 باشه، هزینه کلی می‌تونه زیاد بشه. با Join یا Index مناسب و اصلاح Cardinality Plan رو دوباره بررسی می‌کنم.

**Follow-up** EXPLAIN ANALYZE، Cardinality Estimation، ANALYZE، Nested Loop، Buffers و Join Spill.

### 1937. How would you design indexes for a slow query in a real production project?

در یک پروژه واقعی چگونه برای Query کند Index طراحی و نتیجه را بررسی می‌کنید؟

ابتدا از pg_stat_statements، Trace و Query واقعی با Parameterهای نماینده استفاده می‌کنم تا کاندید پرتأثیر رو پیدا کنم. EXPLAIN ANALYZE و BUFFERS رو در محیط مجاز اجرا می‌کنم و Scan، Sort، Join، Estimate و I/O رو بررسی می‌کنم. بعد بر اساس الگوی WHERE، JOIN، ORDER BY و Selectivity از Single/Composite/Partial Index مناسب استفاده می‌کنم. Write Overhead، اندازه Index و Lock ایجاد Index هم مهمن. در پایان Plan، p95 Query و اثر روی Write و Storage رو قبل/بعد با Workload مشابه مقایسه می‌کنم.

**Example** برای لیست ۵۰ سفارش pending یک Tenant، Index ناقص فقط Pendingها رو پوشش می‌ده و با Key tenant_id, created_at مرتب شده. اگر Queryهای وضعیت دیگه نیاز داشته باشن Plan جدا بررسی می‌کنم.

```sql
-- On PostgreSQL, run CREATE INDEX CONCURRENTLY outside a transaction block.
CREATE INDEX CONCURRENTLY idx_orders_pending_tenant_date
ON orders (tenant_id, created_at DESC) WHERE status = 'pending';
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total FROM orders WHERE tenant_id = 42 AND status = 'pending'
ORDER BY created_at DESC LIMIT 50;
```

**Follow-up** pg_stat_statements، Partial Index، Composite Index، CREATE INDEX CONCURRENTLY، Statistics و Index Maintenance.

## Transaction and ACID essentials

### 1907. What is a Database Transaction?

Transaction در Database چیست و چه زمانی باید استفاده شود؟

Transaction مجموعه‌ای از عملیات دیتابیسه که یک واحد منطقی کار رو تشکیل می‌ده. تغییرات داخل Transaction با COMMIT نهایی می‌شن و در صورت خطا می‌تونم با ROLLBACK اون‌ها رو برگردونم. Transaction بر اساس ACID کمک می‌کنه چند عملیات مرتبط مثل تغییر موجودی و ثبت سفارش به شکلی سازگار انجام بشن. Isolation Level تعیین می‌کنه همزمانی چند Transaction چه اثری روی مشاهده و تغییر داده داره. Transaction رو تا حد لازم کوتاه نگه می‌دارم تا Lock و Connection طولانی اشغال نشه.

**Example** هنگام ثبت Order، کم شدن Inventory و ایجاد سفارش داخل یک Transaction انجام می‌شن. اگر موجودی کافی نباشه یا Insert خطا بده، هیچ‌کدوم از تغییرها نباید Commit بشه. درخواست خارجی Payment رو با Workflow و Outbox/Saga مناسب مدیریت می‌کنم.

```ts
await dataSource.transaction(async manager => {
  const result = await manager.getRepository(Inventory).createQueryBuilder()
    .update().set({ available: () => 'available - 1' })
    .where('id = :id AND available > 0', { id: productId }).execute();
  if (result.affected !== 1) throw new Error('Out of stock');
  await manager.getRepository(Order).insert(order);
});
```

**Follow-up** BEGIN، COMMIT، ROLLBACK، Savepoint، ACID، Transactional EntityManager و Isolation Level.

### 1908. What is ACID in database transactions?

ACID چیست و چهار خاصیت Atomicity، Consistency، Isolation و Durability چه مفهومی دارند؟

ACID مجموعه‌ای از تضمین‌های Transaction دیتابیسه. Atomicity یعنی واحد منطقی عملیات یا به‌طور کامل Commit یا Rollback بشه. Consistency یعنی Transaction معتبر باید داده رو با Constraintها و Invariantهای تعریف‌شده سازگار نگه داره. Isolation مشخص می‌کنه Transactionهای concurrent تا چه حد روی مشاهده و نتیجه هم اثر می‌ذارن. Durability یعنی تغییر Commitشده طبق تضمین Storage/Configuration بعد از خرابی قابل بازیابی باشه. ACID به‌تنهایی همه قوانین تجاری رو تشخیص نمی‌ده؛ Application و Schema باید اون Invariantها رو درست بیان کنن.

**Example** در انتقال بانکی، برداشت و واریز Atomic هستن، موجودی نامعتبر نباید ثبت بشه، دو انتقال همزمان نباید یک مبلغ واحد رو دوبار خرج کنن و بعد از Commit تراکنش با WAL و Storage معتبر قابل بازیابی هست. سطح Isolation و Locking رو با توجه به قانون حساب انتخاب می‌کنم.

**Follow-up** Atomicity، ACID Consistency vs CAP Consistency، Isolation Level، WAL، fsync و Ledger Invariant.

### 1921. What is Atomicity in ACID?

Atomicity در ACID چیست و چگونه از داده ناقص جلوگیری می‌کند؟

Atomicity یعنی مجموعه عملیات مربوط به یک Transaction به عنوان یک واحد در نظر گرفته بشه. اگر Transaction موفق بشه، تغییرهای مرتبط Commit می‌شن و اگر خطایی رخ بده و Transaction Rollback بشه، اثر تغییرهای دیتابیسی اون واحد نباید به صورت ناقص باقی بمونه. این تضمین روی Boundary Transaction تعریف می‌شه؛ مثلاً ارسال ایمیل یا Charge در API خارجی با ROLLBACK دیتابیس خودکار معکوس نمی‌شه. برای اون موارد به الگوی Outbox، Saga یا Compensation نیاز دارم.

**Example** ایجاد Payment Record و Ledger Entry باید در یک Transaction انجام بشن. اگر INSERT دوم به دلیل Constraint خطا بده، ایجاد Payment Record هم Rollback می‌شه.

```sql
BEGIN;
INSERT INTO payments (id, amount) VALUES (1001, 50000);
INSERT INTO ledger_entries (payment_id, amount) VALUES (1001, 50000);
COMMIT;
-- On failure, the caller issues ROLLBACK.
```

**Follow-up** Rollback، Commit، Savepoint، Transactional Outbox و Distributed Transactions.

### 1922. What is Consistency in ACID?

Consistency در ACID چیست و چه تفاوتی با Consistency در CAP دارد؟

Consistency در ACID یعنی Transaction درست، داده رو از وضعیت معتبر به وضعیت معتبر دیگه می‌بره و Invariantها و Constraintهای تعریف‌شده رو حفظ می‌کنه. دیتابیس می‌تونه UNIQUE، FOREIGN KEY و CHECK رو enforce کنه، ولی بعضی قواعد تجاری نیاز به Logic، Transaction Isolation یا Locking درست دارن. Consistency در CAP معمولاً به مشاهده یک وضعیت سازگار با یک Copy واحد و آخرین عملیات معتبر در سیستم توزیع‌شده مربوط می‌شه. یکی صحت Data State بر اساس قواعد رو بیان می‌کنه و دیگری مدل مشاهده عملیات توزیع‌شده رو.

**Example** موجودی انبار نباید منفی بشه، پس CHECK و UPDATE شرطی استفاده می‌کنم. مجموع Debit و Credit Ledger یک Transaction هم باید با قانون حسابداری سازگار باشه و این Invariant در Application و DB طبق طراحی تضمین می‌شه.

```sql
ALTER TABLE inventory ADD CONSTRAINT available_nonnegative CHECK (available >= 0);
ALTER TABLE inventory ALTER COLUMN available SET NOT NULL;
```

**Follow-up** Integrity Constraints، ACID vs CAP، Domain Invariants، Isolation و Valid State.

### 1923. What is Isolation in ACID?

Isolation در ACID چیست و چه ارتباطی با اجرای همزمان دارد؟

Isolation رفتار Transactionهای concurrent رو کنترل می‌کنه تا تغییرهای همزمان داده نتیجه نامعتبر ایجاد نکنن. بسته به Isolation Level، هر Transaction قواعد مشاهده داده و تعارض Write متفاوتی داره. در PostgreSQL، MVCC امکان خواندن Snapshot و Lockها هماهنگی Writeهای ناسازگار رو فراهم می‌کنن. Serializable تضمین قوی‌تری درباره هم‌ارزی نتیجه با اجرای ترتیبی می‌ده، ولی ممکنه Transaction نیاز به Retry داشته باشه. در برنامه باید سطح مناسب با Invariant و نحوه دسترسی داده انتخاب بشه.

**Example** دو درخواست برای موجودی ۱ همزمان می‌رسن. اگر صرفاً مقدار رو بخونن و بعد blind update کنن، ممکنه هر دو سفارش تأیید بشن. Conditional UPDATE یا Lock و Transaction مناسب اجازه تغییر معتبر رو فقط به یکی می‌ده.

**Follow-up** Isolation Level، MVCC، Lost Update، Write Skew، Row Lock و Serializable.

### 1924. What is Durability in ACID and what role does WAL play?

Durability در ACID چیست و Write-Ahead Log چه نقشی دارد؟

Durability یعنی بعد از تأیید Commit، تغییر طبق تضمین دیتابیس و تنظیمات Storage نباید با خرابی عادی از بین بره و Recovery بتونه اون رو حفظ کنه. PostgreSQL قبل از نیاز به نوشتن Data Page مربوطه، تغییر رو در WAL ثبت می‌کنه. در تنظیمات پایدار معمول، تأیید Commit با Flush مناسب WAL هماهنگه و بعد از Crash از WAL برای Recovery استفاده می‌شه. تنظیماتی مثل synchronous_commit و fsync روی سطح تضمین و Latency اثر دارن. Backup و Replication برای سناریوهای خرابی وسیع و RPO/RTO جدا طراحی می‌شن.

**Example** اگر API پرداخت پاسخ موفق پس از Commit دریافت کرد و Process DB بعدش Crash شد، WAL پایدار اجازه بازگرداندن تغییر Commitشده رو می‌ده. برای از دست رفتن ماشین Primary هم Replica و Backup مستقل طبق RPO نیاز هست.

**Follow-up** WAL، fsync، synchronous_commit، Crash Recovery، Checkpoint و RPO.

### 1936. Can ACID transactions span multiple microservices or shards?

آیا Transaction دارای ACID می‌تواند بین چند Microservice یا Shard برقرار شود؟

ACID معمولاً در مرز Transaction یک دیتابیس توسط همون Engine تضمین می‌شه. اگر عملیات روی چند Storage مستقل داریم، تضمین Atomicity سراسری نیاز به Distributed Transaction Protocol مثل Two-phase Commit یا طراحی Platformی با تراکنش توزیع‌شده داره. 2PC Coordination و Failure پیچیده‌تری ایجاد می‌کنه و ممکنه Participantها مدتی منتظر تصمیم Coordinator بمونن. در Microservices معمولاً Saga با Local Transaction، Outbox و Compensation رو بر اساس Business Invariant بررسی می‌کنم. Saga تضمین Isolation و Rollback ACID سراسری رو نمی‌ده و باید وضعیت میانی و Failureها صریح مدیریت بشن.

**Example** سفارش در DB A و موجودی در DB B و پرداخت در بانک C ثبت می‌شه. نمی‌تونم با TypeORM Transaction معمولی همه رو اتمیک کنم. مراحل Saga، Idempotency Key و Compensation برای آزادسازی موجودی یا Refund طراحی می‌کنم.

**Follow-up** Two-phase Commit، Prepared Transaction، Saga، Eventual Consistency، Outbox و Compensation.

### 1938. How would you implement a safe money transfer using a transaction?

چگونه انتقال وجه ایمن بین دو حساب را با Transaction، Lock و ACID پیاده‌سازی می‌کنید؟

اول مبلغ و نوع عملیات رو Validate و Idempotency Key یکتا تعریف می‌کنم. داخل Transaction حساب‌ها رو با ترتیب ثابت ID قفل می‌کنم، موجودی و Invariant رو بررسی و Debit/Credit رو به‌صورت اتمیک ثبت می‌کنم. برای جلوگیری از پرداخت تکراری Unique Constraint روی Transfer ID یا Idempotency Key می‌ذارم. بهتره Ledger قابل Audit باشه و Balance از مدل مشخصی به‌دست بیاد. هر خطا باید Transaction رو Rollback کنه؛ Retry خطاهای 40P01 یا 40001 با همون هویت منطقی و کل Transaction انجام می‌شه. عملیات خارجی در این مرز کوتاه انجام نمی‌شه.

**Example** در انتقال مبلغ ۵۰۰۰ از A به B، دو Row حساب با ترتیب واحد قفل می‌شن. اگر A موجودی کافی نداشته باشه کل عملیات لغو می‌شه. Debit، Credit و Ledger Record با هم Commit می‌شن و تکرار Request همون Transfer ID نباید اثر مالی مجدد بسازه.

```ts
await dataSource.transaction(async manager => {
  if (!Number.isSafeInteger(amount) || amount <= 0 || fromId === toId) throw new Error('Invalid transfer');
  const accounts = await manager.createQueryBuilder(Account, 'a')
    .where('a.id IN (:...ids)', { ids: [fromId, toId] })
    .orderBy('a.id', 'ASC').setLock('pessimistic_write').getMany();
  if (accounts.length !== 2) throw new Error('Unknown account');
  const debit = await manager.createQueryBuilder().update(Account)
    .set({ balance: () => 'balance - :amount' }).where('id = :id AND balance >= :amount', { id: fromId, amount }).execute();
  if (debit.affected !== 1) throw new Error('Insufficient funds');
  await manager.getRepository(Account).increment({ id: toId }, 'balance', amount);
  await manager.getRepository(Transfer).insert({ id: operationId, fromId, toId, amount });
});
```

**Follow-up** ACID، Idempotency Key، Ledger، Row Lock، Deadlock و Transaction Retry؛ فرض مثال مبلغ برحسب واحد صحیح و Transfer ID یکتا است.

## Isolation level essentials

### 1909. What is a Transaction Isolation Level?

Isolation Level چیست و چرا در Transactionهای همزمان اهمیت دارد؟

Isolation Level مشخص می‌کنه عملیات چند Transaction همزمان چه تغییراتی از هم می‌بینن و چه نوع Anomalyهایی ممکنه رخ بده. SQL Standard چهار سطح Read Uncommitted، Read Committed، Repeatable Read و Serializable تعریف کرده. در PostgreSQL، Read Uncommitted مثل Read Committed رفتار می‌کنه، Repeatable Read از Snapshot ثابت استفاده و Phantom Read معمول رو هم جلوگیری می‌کنه، و Serializable جلوی نتیجه ناسازگار با اجرای ترتیبی رو می‌گیره یا یکی از Transactionها رو Abort می‌کنه. Isolation قوی‌تر می‌تونه Contention یا Retry بیشتری همراه داشته باشه.

**Example** برای Queryهای عادی سفارش Read Committed می‌تونه مناسب باشه. برای گزارش چند Query که باید Snapshot سازگار ببینن Repeatable Read و برای Rule چند رکوردی حساس Serializable یا Locking مناسب رو بررسی می‌کنم. خطای Serialization با retry کل Transaction مدیریت می‌شه.

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT SUM(balance) FROM accounts WHERE customer_id = 42;
-- Business-rule checks and corresponding writes belong in this transaction.
COMMIT;
```

**Follow-up** Dirty Read، Non-repeatable Read، Phantom Read، Write Skew، MVCC و SQLSTATE 40001.

### 1925. How do the four normal transaction isolation levels compare in PostgreSQL?

چهار سطح Isolation Level در PostgreSQL از نظر Dirty Read، Non-repeatable Read و Phantom چه تفاوتی دارند؟

در SQL Standard، Read Uncommitted ضعیف‌ترین سطحه و Dirty Read می‌تونه رخ بده. PostgreSQL اون رو مثل Read Committed پیاده می‌کنه. Read Committed در هر Statement Snapshot جدید از داده Commitشده می‌گیره، پس Non-repeatable Read و Phantom بین Statementها ممکنن. Repeatable Read Snapshot ثابت Transaction داره و در PostgreSQL Phantom معمول هم رخ نمی‌ده، اما Anomalyهایی مثل Write Skew ممکنن باقی بمونن. Serializable تعارض‌های Serialization رو تشخیص می‌ده تا نتیجه Commitها با یک اجرای سری معتبر سازگار باشه. برای Repeatable Read/Serializable باید انتظار Serialization Failure و Retry کل Transaction رو داشته باشم.

**Example** برای موجودی حساب، خواندن ساده به شکل SELECT و بعد UPDATE مقدار محاسبه‌شده در Application ممکنه تحت Read Committed دچار Lost Update بشه. از UPDATE اتمیک، Row Lock یا Isolation مناسب استفاده می‌کنم و نتیجه همزمانی رو با دو Connection واقعی تست می‌کنم.

**Follow-up** SQL standard vs PostgreSQL، Dirty Read، Non-repeatable Read، Phantom، Write Skew و Serialization Failure.

### 1926. What is the Read Committed isolation level?

Read Committed چیست و چه Anomalyهایی در آن ممکن است رخ دهند؟

Read Committed سطح پیش‌فرض معمول PostgreSQL هست. هر Statement داده Commitشده تا زمان شروع خود Statement و تغییرهای خودش رو می‌بینه. اگر دو SELECT در یک Transaction اجرا بشن و بین اون‌ها Transaction دیگه Commit کنه، خروجی SELECT دوم ممکنه تغییر کنه. Dirty Read رخ نمی‌ده، اما Non-repeatable Read و Phantom ممکنن. برای Read-modify-write حساس از UPDATE شرطی، Row Lock یا Isolation قوی‌تر استفاده می‌کنم.

**Example** Transaction A موجودی رو ۱۰۰ می‌خونه. B اون رو به ۸۰ تغییر می‌ده و Commit می‌کنه. SELECT بعدی A در Read Committed می‌تونه ۸۰ ببینه، حتی اگر A هنوز Commit نکرده باشه.

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
SELECT balance FROM accounts WHERE id = 1;
-- Another session updates the balance and commits.
SELECT balance FROM accounts WHERE id = 1;
COMMIT;
```

**Follow-up** Statement Snapshot، Non-repeatable Read، Conditional UPDATE، SELECT FOR UPDATE و Read Uncommitted.

### 1927. What is the Repeatable Read isolation level in PostgreSQL?

Repeatable Read در PostgreSQL چیست و چه تفاوتی با Read Committed دارد؟

Repeatable Read در PostgreSQL یک Snapshot باثبات از شروع اولین Statement مربوط به داده Transaction فراهم می‌کنه. Queryهای بعدی تغییرهای Commitشده Transactionهای دیگری که بعد از Snapshot رخ دادن رو نمی‌بینن، البته تغییرهای خود Transaction قابل مشاهده‌ن. بنابراین Non-repeatable Read و Phantom معمول در این پیاده‌سازی جلوگیری می‌شن. اما یک Rule چندرکوردی ممکنه با Write Skew نقض بشه، چون دو Transaction رکوردهای متفاوت رو تغییر می‌دن. Update متعارض یا شرایط مشخص می‌تونه Serialization Failure ایجاد کنه.

**Example** برای گزارش چندمرحله‌ای فروش، جمع سفارش‌ها و جمع پرداخت رو در یک Repeatable Read Transaction می‌خونم تا Query دوم با تغییرهای Commitشده بین دو Statement ناسازگار نشه.

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT COUNT(*) FROM orders WHERE status = 'paid';
SELECT SUM(amount) FROM payments WHERE status = 'settled';
COMMIT;
```

**Follow-up** Snapshot Isolation، Phantom Read، Write Skew، Long Transaction و 40001.

### 1928. What is the Serializable isolation level?

Serializable Isolation Level چیست و PostgreSQL چگونه آن را پیاده‌سازی می‌کند؟

Serializable قوی‌ترین سطح Isolation SQL هست. نتیجه Transactionهای موفق باید معادل یک ترتیب اجرای منطقی یکی پس از دیگری باشه، حتی اگر عملاً concurrent اجرا شده باشن. PostgreSQL با Serializable Snapshot Isolation و تشخیص رابطه‌های تعارض، می‌تونه Transaction ناسازگار رو Abort کنه. لازم نیست همه Transactionها حتماً یکی‌یکی اجرا بشن. Application باید خطای Serialization Failure با SQLSTATE 40001 رو با Retry کامل Transaction از ابتدا مدیریت کنه. برای Side Effect خارجی هم Idempotency جدا لازمه.

**Example** قانون سیستم اینه که همیشه حداقل یک پزشک در شیفت باشه. دو Transaction همزمان هر کدوم یک پزشک رو غیر فعال می‌کنن؛ هر کدوم Snapshot دارای دو پزشک رو می‌بینن. Serializable می‌تونه یکی رو Abort کنه تا Rule بعد Retry مجدداً بررسی بشه.

**Follow-up** SSI، 40001، Write Skew، Predicate Locks، Retry Budget و Transaction Boundary.

## Locking and deadlock essentials

### 1910. What is a database Lock and how does it work?

Lock در Database چیست و چرا برای کنترل Concurrency استفاده می‌شود؟

Lock یک Mechanism هماهنگی دسترسی همزمان به Resource دیتابیسه که عملیات ناسازگار رو مجبور به انتظار یا Failure کنترل‌شده می‌کنه. در PostgreSQL Lockهایی در سطح Table، Row و Advisory وجود دارن و سازگاری Modeها اهمیت داره. عملیات SQL معمولاً خودش Lock مناسب می‌گیره. برای جلوگیری از تغییر همزمان یک رکورد قبل از تصمیم‌گیری می‌تونم از SELECT FOR UPDATE استفاده کنم. Lockهای طولانی مدت Throughput رو پایین میارن و گرفتن چند Lock بدون ترتیب ثابت می‌تونه Deadlock بسازه. MVCC اجازه می‌ده Readهای معمول در بسیاری از موارد با Write همزمان پیش برن.

**Example** دو کاربر می‌خوان آخرین بلیت رو بخرن. Transaction اول Row موجودی رو با FOR UPDATE قفل می‌کنه، موجودی رو بررسی و کاهش می‌ده و Commit می‌کنه. Transaction دوم بعد از آزاد شدن Lock داده جدید رو بررسی می‌کنه.

```sql
BEGIN;
SELECT available FROM inventory WHERE product_id = 42 FOR UPDATE;
UPDATE inventory SET available = available - 1
WHERE product_id = 42 AND available > 0;
-- Application verifies one row changed before committing.
COMMIT;
```

**Follow-up** Row-level/Table Lock، Pessimistic Lock، MVCC، Lock Wait، Deadlock و Advisory Lock.

### 1911. What is a database Deadlock and how do you prevent it?

Deadlock در Database چیست و چه زمانی اتفاق می‌افتد؟

Deadlock وقتی ایجاد می‌شه که چند Transaction به شکل چرخه‌ای منتظر Lockهای همدیگه بمونن و هیچ‌کدوم نتونه ادامه بده. مثلاً A یک Row رو قفل کرده و منتظر Row دوم B هست، در حالی که B منتظر Lock اولیه A هست. PostgreSQL چرخه رو تشخیص می‌ده و یکی از Transactionها رو با خطای 40P01 Abort می‌کنه. راهکار من گرفتن Lockها با ترتیب ثابت، کوتاه نگه داشتن Transaction، حذف I/O خارجی و Retry محدود کل Transaction با Backoff هست. Lock Wait عادی ممکنه با Commit طرف مقابل حل بشه و لزوماً Deadlock نیست.

**Example** در انتقال وجه بین حساب‌های ۱ و ۲، همزمان یک درخواست از حساب ۱ به ۲ و دیگری از ۲ به ۱ داریم. هر دو Use Case حساب‌ها رو به ترتیب صعودی ID قفل می‌کنن تا چرخه انتظار روی همون دو Row ایجاد نشه.

```sql
-- Both transactions use the same locking order.
BEGIN;
SELECT id, balance FROM accounts
WHERE id IN (1, 2) ORDER BY id FOR UPDATE;
-- Validate balance and apply both account changes.
COMMIT;
```

**Follow-up** Wait-for Graph، 40P01، Lock Timeout، Ordering، Transaction Retry و pg_locks.

### 1929. What is the difference between Optimistic and Pessimistic Locking?

تفاوت Optimistic Locking و Pessimistic Locking چیست و کدام را انتخاب می‌کنید؟

Pessimistic Locking از ابتدا Resource موردنیاز رو با Lock کنترل می‌کنه تا تغییرهای ناسازگار منتظر بمونن. برای رکورد حساس با Conflict زیاد و Transaction کوتاه کاربرد داره. Optimistic Concurrency Control فرض می‌کنه Conflict کم رخ می‌ده و زمان Write با Version یا شرط قبلی اعتبار داده رو بررسی می‌کنه. اگر Version عوض شده باشه، Request شکست می‌خوره یا طبق قرارداد Retry می‌شه. Pessimistic Wait و احتمال Deadlock داره و Optimistic ممکنه زیر Contention بالا Retry زیادی ایجاد کنه.

**Example** برای ویرایش پروفایل کاربر Optimistic Lock با version انتخاب می‌کنم تا تغییر همزمان بی‌صدا حذف نشه. برای تخصیص آخرین بلیت، Conditional UPDATE یا SELECT FOR UPDATE در Transaction کوتاه مناسب‌تره.

```sql
UPDATE orders SET status = 'confirmed', version = version + 1
WHERE id = 42 AND version = 3 AND status = 'pending'
RETURNING id, version;
```

**Follow-up** Version Column، Compare-and-set، SELECT FOR UPDATE، Lost Update، Lock Wait و Retry.

### 1930. How do Row-level, Table-level and Advisory locks differ in PostgreSQL?

تفاوت Row-level Lock، Table-level Lock و Advisory Lock در PostgreSQL چیست؟

Row-level Lock روی Rowهای مشخص برای جلوگیری از تغییر یا Lock معارض استفاده می‌شه و SELECT معمولی تحت MVCC معمولاً با اون Block نمی‌شه. Table-level Lock سطح کل جدول رو با Modeهای سازگاری متفاوت مدیریت می‌کنه؛ حتی Queryهای معمول Lock جدولی مناسب می‌گیرن، اما همه Modeها Exclusive نیستن. Advisory Lock یک Lock روی شناسه منطقی تعریف‌شده توسط Application هست و فقط Clientهایی که همون قرارداد رو رعایت کنن هماهنگ می‌کنه. برای حفاظت Invariant داده، Constraint و Transaction واقعی همچنان مهمن.

**Example** برای رزرو یک Order Row از FOR UPDATE استفاده می‌کنم. برای بعضی DDLهای Maintenance ممکنه Access Exclusive Lock لازم بشه. برای جلوگیری از اجرای همزمان Job ماهانه می‌تونم pg_try_advisory_xact_lock روی Key قراردادی داشته باشم و نتیجه true/false رو بررسی کنم.

```sql
BEGIN;
SELECT pg_try_advisory_xact_lock(202701);
-- Run the short coordinated DB operation only if the result is true.
COMMIT;
```

**Follow-up** Lock Modes، Access Share/Exclusive، Advisory Session vs Transaction Lock، MVCC و Lock Compatibility.

### 1931. What do SELECT FOR UPDATE, NOWAIT and SKIP LOCKED do?

SELECT FOR UPDATE، NOWAIT و SKIP LOCKED چه کاری انجام می‌دهند؟

FOR UPDATE Rowهای انتخاب‌شده رو تا پایان Transaction برای عملیات معارض قفل می‌کنه. رفتار عادی اینه که اگر Row تحت Lock معارض باشه Statement منتظر می‌مونه. NOWAIT برای Row Lock اجازه نمی‌ده منتظر بمونه و در صورت عدم امکان Lock خطا می‌ده. SKIP LOCKED Rowهای قفل‌شده رو کنار می‌ذاره و بقیه رو برمی‌گردونه. این رفتار برای Queue-like Tables و چند Worker مفیده، ولی برای Queryهایی که دید کامل و سازگار از همه Rowها لازم دارن مناسب نیست.

**Example** چند Worker Job بعدی رو از جدول jobs Claim می‌کنن. با FOR UPDATE SKIP LOCKED، Worker دوم Job قفل‌شده Worker اول رو رد و Job قابل پردازش بعدی رو انتخاب می‌کنه. Claim و تغییر State باید در Transaction مشترک باشن.

```sql
WITH next_job AS (
  SELECT id FROM jobs WHERE status = 'pending'
  ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1
)
UPDATE jobs j SET status = 'running'
FROM next_job n WHERE j.id = n.id
RETURNING j.id;
```

**Follow-up** Pessimistic Lock، Queue Claim، Lock Wait، Starvation، Job Lease و Crash Recovery.

### 1932. How do you investigate lock waits and deadlocks in PostgreSQL?

چطور Lock Wait و Deadlock در PostgreSQL را عیب‌یابی می‌کنید؟

ابتدا از pg_stat_activity وضعیت Query، زمان Transaction، wait_event و blockerهای واقعی رو پیدا می‌کنم و برای جزئیات Mode و Resource از pg_locks استفاده می‌کنم. Deadlock Log و SQLSTATE 40P01 نشون می‌ده دیتابیس چرخه انتظار رو تشخیص داده. باید Queryهای درگیر و ترتیب Lock کردن Rowها رو بررسی کنم و اثر Transactionهای Idle رو هم ببینم. قبل از Cancel یا Terminate یک Session، Impact عملیات و مالک Transaction رو مشخص می‌کنم. بهبود اصلی کوتاه کردن Transaction و ترتیب ثابت Lockهاست؛ افزایش Timeout درمان Deadlock نیست.

**Example** در ساعات پرترافیک تعداد Payment Requestهای معطل زیاد شده. مشخص می‌شه Transaction قدیمی قبل از Commit منتظر سرویس خارجی بوده و چند حساب رو قفل نگه داشته. Network Call رو خارج Transaction طراحی می‌کنم و Test concurrent می‌نویسم.

```sql
SELECT pid, state, wait_event_type, wait_event,
       pg_blocking_pids(pid) AS blockers,
       now() - xact_start AS transaction_age
FROM pg_stat_activity
WHERE wait_event_type = 'Lock';
```

**Follow-up** pg_locks، pg_stat_activity، pg_blocking_pids، lock_timeout، deadlock_timeout و Retry.

## MVCC and vacuum essentials

### 1912. What is MVCC (Multi-Version Concurrency Control)?

MVCC چیست و چگونه Read و Write همزمان را مدیریت می‌کند؟

MVCC به دیتابیس اجازه می‌ده چند نسخه از داده رو برای Transactionهای همزمان مدیریت کنه. وقتی یک Row Update می‌شه در PostgreSQL معمولاً یک Tuple Version جدید ساخته می‌شه و نسخه قبلی تا وقتی هنوز برای Snapshotی لازم باشه باقی می‌مونه. هر Transaction طبق Snapshot و Isolation Level نسخه قابل مشاهده رو می‌خونه. بنابراین یک SELECT معمولی در بسیاری از موارد منتظر UPDATE همزمان همون Row نمی‌مونه و نسخه Commitشده قابل مشاهده رو دریافت می‌کنه. Writeهای متعارض همچنان به Lock و Concurrency Control نیاز دارن. نسخه‌های غیرقابل استفاده با VACUUM پاکسازی یا قابل استفاده مجدد می‌شن.

**Example** Transaction A در حال خواندن قیمت کالا هست و Transaction B قیمت رو Update و Commit می‌کنه. در Read Committed، SELECT بعدی A ممکنه قیمت جدید رو ببینه. در Repeatable Read، A معمولاً Snapshot قبلی رو برای کل Transaction حفظ می‌کنه.

**Follow-up** Snapshot Visibility، Tuple Version، xmin/xmax، VACUUM، Isolation Level و Dead Tuple.

### 1933. How does VACUUM relate to MVCC in PostgreSQL?

VACUUM چیست و چرا MVCC به آن نیاز دارد؟

PostgreSQL به دلیل MVCC نسخه‌های قدیمی Rowهای Update/Deleteشده رو تا زمانی که Snapshotها بهشون نیاز دارن نگه می‌داره. وقتی نسخه برای هیچ Transaction قابل مشاهده‌ای لازم نباشه، VACUUM اون فضا رو برای استفاده مجدد داخل جدول آماده می‌کنه، Visibility Map رو بهبود می‌ده و در مدیریت Transaction ID Wraparound نقش داره. VACUUM معمولی لزوماً فایل جدول رو کوچک نمی‌کنه؛ VACUUM FULL جدول رو بازنویسی و Lock قوی می‌گیره. Long-running Transaction و Replication Slotهای مربوطه می‌تونن Cleanup رو به تأخیر بندازن.

**Example** جدول Orders مرتب Update می‌شه و Dead Tuple و Bloat بالا می‌ره. ابتدا n_dead_tup و عمر Transactionها رو بررسی و Autovacuum Configuration رو متناسب تنظیم می‌کنم، به‌جای اجرای بدون برنامه VACUUM FULL روی Production.

```sql
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables WHERE relname = 'orders';
-- During an appropriate maintenance window:
VACUUM (ANALYZE) orders;
```

**Follow-up** Autovacuum، Dead Tuple، Bloat، Visibility Map، Transaction ID Wraparound و Vacuum Full.

## Replication, sharding and partitioning essentials

### 1913. What is Database Replication?

Replication در Database چیست و چه کاربردی دارد؟

Replication نگه‌داری نسخه‌های داده در چند Node هست. در معماری Primary/Replica، Write معمولاً روی Primary انجام می‌شه و تغییرات به Replicaها منتقل می‌شن. در PostgreSQL، Physical Replication از WAL برای بازپخش تغییرها استفاده می‌کنه و Logical Replication تغییرات منطقی جدول‌های انتخابی رو منتقل می‌کنه. Replication می‌تونه ظرفیت Read و Availability رو بهتر کنه، اما Write Scaling مستقیم فراهم نمی‌کنه. Replication Lag و Failover باید بر اساس RPO، RTO و Consistency موردنیاز طراحی بشن.

**Example** API ثبت سفارش از Primary برای Write استفاده می‌کنه. گزارش‌های قدیمی رو از Read Replica می‌خونم و برای نمایش سفارش تازه بعد از ثبت، تا وقتی Replica به نسخه معتبر نرسیده از Primary استفاده می‌کنم.

**Follow-up** Primary/Standby، Physical/Logical Replication، WAL، Replication Lag، Failover و Read-your-writes.

### 1914. What is Database Sharding?

Sharding در Database چیست و چرا برای Scaling استفاده می‌شود؟

Sharding تقسیم افقی داده‌ها بین چند Database یا Node مستقل بر اساس Shard Key هست. هر Shard فقط بخشی از داده اصلی رو نگه می‌داره و Router یا Application مشخص می‌کنه Query باید به کدوم Shard بره. به این شکل Storage و Write Load می‌تونه بین چند Node تقسیم بشه. انتخاب کلید مناسب خیلی مهمه تا Hot Shard ایجاد نشه و Queryهای پرتکرار به همه Shardها Fan-out نشن. هزینه Cross-shard Join، Transaction، Global Uniqueness و Rebalancing باعث می‌شه قبل از Sharding به Index، Pooling، Partitioning و معماری فعلی نگاه کنم.

**Example** در SaaS، اگر Queryها بیشتر بر اساس tenantId باشن، Mapping tenant به Shard رو تعریف می‌کنم. هر Tenant تمام Orderهایش رو در Shard مشخص داره، ولی Tenant بسیار بزرگ ممکنه به Shard اختصاصی یا طراحی کلید دقیق‌تر نیاز داشته باشه.

**Follow-up** Shard Key، Hash/Range Sharding، Consistent Hashing، Hot Shard، Cross-shard Query و Rebalancing.

### 1915. What is Database Partitioning in PostgreSQL?

Partitioning در Database چیست و چگونه با Partition Pruning کار می‌کند؟

Partitioning یک جدول منطقی بزرگ رو به Partitionهای فیزیکی کوچک‌تر بر اساس یک Partition Key تقسیم می‌کنه. PostgreSQL از Range، List و Hash Partitioning پشتیبانی می‌کنه. Application می‌تونه همچنان از Parent Table Query بگیره و Planner با Partition Pruning بخش‌های نامرتبط رو کنار بذاره. برای جدول‌های حجیم مدیریت Retention، Maintenance و دسترسی به بازه خاص راحت‌تر می‌شه. Partitioning محلی PostgreSQL لزوماً داده رو بین سرورهای مستقل توزیع نمی‌کنه و جایگزین Index مناسب نیست.

**Example** جدول Audit Events رو ماهانه بر اساس created_at Partition می‌کنم. Query گزارش یک ماه فقط Partitionهای مربوطه رو می‌خونه و برای آرشیو داده قدیمی می‌تونم Partition مربوطه رو Detach کنم.

```sql
CREATE TABLE audit_events (
  id bigint NOT NULL,
  created_at date NOT NULL,
  payload jsonb NOT NULL
) PARTITION BY RANGE (created_at);
CREATE TABLE audit_events_2027_01 PARTITION OF audit_events
FOR VALUES FROM ('2027-01-01') TO ('2027-02-01');
```

**Follow-up** Range/List/Hash Partitioning، Partition Pruning، Partition Key، Retention و Sharding.

### 1934. What is the difference between synchronous and asynchronous replication?

تفاوت Synchronous Replication و Asynchronous Replication چیست؟

در Asynchronous Replication، Primary لازم نیست برای Commit منتظر دریافت یا Flush Replica بمونه، پس Latency Write معمولاً کمتره ولی Replica ممکنه عقب باشه و در Failover تغییرهای تأییدشده‌ای از دست برن. در Synchronous Replication، Primary طبق تنظیمات و تعداد Standbyهای لازم منتظر مرحله ACK مشخص می‌مونه. در PostgreSQL، synchronous_commit و synchronous_standby_names تعیین می‌کنن انتظار برای Flush یا در حالت remote_apply حتی Apply شدن تغییر چطور باشه. این کار RPO رو بهتر می‌کنه ولی وابستگی به شبکه و Replica سالم روی Commit Latency و Availability اثر داره.

**Example** برای گزارش کم‌حساس از Replica ناهمگام استفاده می‌کنم. برای Ledger حساس، Sync Replication را با RPO مورد انتظار، Failure Scenario و اثر روی p99 Commit بررسی می‌کنم. Backup/PITR هم مستقل لازم هست.

**Follow-up** synchronous_commit، remote_apply، WAL Flush، Replication Lag، RPO و Failover.

### 1935. How do Replication, Sharding and Partitioning differ?

Replication، Sharding و Partitioning چه تفاوتی دارند و کدام برای چه نوع Scaling مناسب است؟

Replication چند نسخه از داده مشابه ایجاد می‌کنه تا Read Scaling و Failover بهتر بشن، ولی Primary هنوز Writeهای اصلی رو مدیریت می‌کنه. Sharding مجموعه داده رو بر اساس Key بین Nodeهای مستقل تقسیم می‌کنه و می‌تونه ظرفیت Write و Storage رو افزایش بده، در عوض Query و Transaction بین Shardها پیچیده‌تر می‌شن. Partitioning جدول منطقی رو به بخش‌های کوچیک‌تر تقسیم می‌کنه و مدیریت داده و Partition Pruning رو بهتر می‌کنه؛ در PostgreSQL محلی لزوماً Node جدید اضافه نمی‌کنه. انتخاب رو بر اساس Bottleneck واقعی Read، Write، Storage و Maintenance انجام می‌دم.

**Example** اگر بار Read گزارش‌ها زیاد شده Replica رو بررسی می‌کنم. اگر جدول حجیم Audit حذف و آرشیو کندی داره Range Partitioning مناسب‌تره. اگر یک Primary بعد از بهینه‌سازی پاسخگوی Write نباشه، Sharding با Shard Key مناسب رو بررسی می‌کنم.

**Follow-up** Horizontal vs Vertical Scaling، Read Replica، Shard Key، Partition Pruning، Replication Lag و CAP.

### 1939. How do you handle Replication Lag and read-your-writes consistency?

Replication Lag چیست و چطور تضمین می‌کنید کاربر تغییرات خودش را بعد از Write ببیند؟

Replication Lag فاصله دریافت یا Apply تغییرها روی Replica نسبت به Primary هست و باعث می‌شه Read Replica داده قدیمی نشون بده. برای Read-after-write حساس می‌تونم موقتاً از Primary بخونم یا Position مشخص WAL/Consistency Token رو ثبت کنم و تا رسیدن Replica به اون منتظر بمونم. صرف اندازه‌گیری فاصله زمانی آخرین Replay همیشه کافی نیست، چون ممکنه ترافیک Write کم باشه. Lag رو با Metricهای LSN، Apply Delay و ظرفیت Read/Network کنار هم بررسی می‌کنم. Failover و RPO هم به نوع Replication وابسته‌ن.

**Example** کاربر سفارش رو ثبت کرده و بلافاصله وارد صفحه جزئیات می‌شه. GET بعدی اگر به Replica عقب‌افتاده Route بشه ممکنه 404 بده. درخواست حساس رو از Primary یا Replica تأییدشده با position مناسب پاسخ می‌دم و گزارش‌های غیرحساس روی Replica باقی می‌مونن.

```sql
SELECT application_name, state, sent_lsn, write_lsn, flush_lsn, replay_lsn
FROM pg_stat_replication;
```

**Follow-up** WAL LSN، Replica Routing، Synchronous Replication، remote_apply، Read-your-writes و Stale Read.

### 1940. How do you choose a partition key and partition strategy for a large table?

برای یک جدول بزرگ چگونه Partition Key و نوع Partitioning مناسب را تعیین می‌کنید؟

ابتدا الگوی Query، Retention، رشد داده و توزیع مقدار Key رو بررسی می‌کنم. Range Partitioning برای بازه زمان و آرشیو، List برای گروه‌های مشخص و Hash برای توزیع نسبتاً متعادل مناسبن. Partition Key باید در فیلترهای مهم استفاده بشه تا Pruning مؤثر باشه. تعداد Partition زیاد می‌تونه Planning و Maintenance رو سنگین کنه. Indexها و Constraintها باید بر اساس ساختار Partition طراحی بشن؛ در PostgreSQL، Unique/Primary Constraint روی Parent معمولاً باید همه ستون‌های Partition Key رو شامل بشه تا یکتایی بین Partitionها enforce بشه.

**Example** جدول TransactionHistory با میلیاردها رکورد بیشتر بر اساس بازه تاریخ Query می‌شه و Retention ماهانه داره. Range Partition ماهانه با Index مناسب روی tenant_id و created_at و ساخت Partitionهای آینده را بررسی می‌کنم. برای Queryهایی که فقط tenantId دارن ممکنه Pruning کافی نباشه.

**Follow-up** Range/List/Hash، Partition Pruning، Default Partition، Retention، Unique Constraint و Partitioned Index.

### 2049. How do you partition a multi-billion-row table by time or tenant?

برای یک جدول چندمیلیاردی، partitioning را بر اساس زمان یا tenant بررسی کنید. partition pruning، local/global index، hot partition، retention و هزینه migration را تحلیل کنید.

ابتدا الگوی Filter، Retention، skew و عملیات Cross-Tenant را بررسی می‌کنم. Range Partition بر اساس زمان برای حذف داده قدیمی و Pruning بازه مناسب است؛ Hash/List بر اساس Tenant می‌تواند توزیع یا جداسازی را بهبود دهد ولی Hot Tenant همچنان مشکل‌ساز است. در PostgreSQL Indexهای جدول Partition شده روی Partitionها پیاده می‌شوند و Unique Constraint سراسری محدودیت کلید Partition دارد؛ بعضی DBMSها Global Index مستقل دارند. تعداد Partition، Lock مهاجرت، Query Plan و اندازه Index را باید اندازه‌گیری کرد. مهاجرت را با ساخت جدول جدید، Backfill نرخ‌دار، Synced Change و Cutover کنترل‌شده انجام می‌دهم.

**Example** برای Log چندمیلیاردی، Partition ماهانه برای Retention و Index متناسب با Tenant و زمان می‌سازم. Query بدون شرط زمان ممکن است چندین Partition را بخواند.

**Follow-up** partition pruning، local index، global index، hot partition، retention، PostgreSQL.

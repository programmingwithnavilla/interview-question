# Databases

## 116. How do you diagnose a slow query and choose an index? ★

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

> اول Query کند رو از Trace یا pg_stat_statements با Parameter و Workload نماینده پیدا می‌کنم. EXPLAIN ANALYZE و BUFFERS رو بررسی می‌کنم تا بفهمم مشکل از Scan زیاد، Sort، Join، Cardinality Estimate یا I/O هست. Index رو بر اساس شرط WHERE، ترتیب ORDER BY، Selectivity و تعداد Row خروجی انتخاب می‌کنم. ایجاد Index هزینه Storage و Write داره، پس فقط با بررسی Plan و Benchmark قبل و بعد تصمیم می‌گیرم. اگر Table کوچک یا Query بخش بزرگی از داده رو بخواد ممکنه Seq Scan ارزان‌تر باشه.

**Example** برای آخرین ۲۰ سفارش یک مشتری، customer_id شرط Equality و created_at و id ترتیب قطعی نتایج رو می‌سازن. Composite Index مناسب رو در محیط کنترل‌شده ایجاد و p95 Query، Buffer read و اثر روی Insert رو مقایسه می‌کنم.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up** EXPLAIN ANALYZE، Composite Index، Covering Index، Selectivity، Cardinality Estimate و Write Amplification.

**کلیدواژه‌ها** slow query explain analyze composite index btree بهینه سازی ایندکس مرکب

## 117. How does ACID apply to a bank transfer?

ACID را با انتقال پول توضیح دهید.

> در انتقال وجه، Atomicity یعنی Debit و Credit با هم Commit یا Rollback بشن. Consistency یعنی بعد عملیات قواعدی مثل عدم موجودی منفی و توازن Ledger حفظ بشن. Isolation تعیین می‌کنه دو انتقال concurrent نتونن از یک موجودی دوبار خرج کنن؛ برای این کار Lock یا Conditional Update مناسب انتخاب می‌کنم. Durability یعنی پس از Commit موفق، تغییر طبق تضمین Storage و WAL در Recovery حفظ بشه. خود Transaction قانون موجودی غیرمنفی یا مبلغ مثبت رو تعریف نمی‌کنه؛ این قواعد رو در Schema و Domain مشخص و Enforce می‌کنم.

**Example** در انتقال از A به B، هر دو حساب رو به ترتیب ID قفل و موجودی A رو بررسی می‌کنم. سپس Debit، Credit و Transfer Record با شناسه یکتا ثبت می‌شن. اگر یک عملیات خطا بده، همه Rollback می‌شن و Retry همون شناسه انتقال نباید اثر جدید بسازه.

**Follow-up** Atomicity، Consistency، Isolation، Durability، Idempotency Key، Deadlock و WAL.

**کلیدواژه‌ها** atomicity consistency isolation durability اتمیک تراکنش

## 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

> PostgreSQL چهار سطح استاندارد Isolation رو قبول می‌کنه، اما Read Uncommitted عملاً مثل Read Committed رفتار می‌کنه. Read Committed برای هر Statement Snapshot جدید می‌گیره و ممکنه دو SELECT یک Transaction داده متفاوت ببینن. Repeatable Read Snapshot باثبات داره و Dirty، Non-repeatable و Phantom Read معمول رو حذف می‌کنه، اما Write Skew ممکنه رخ بده. Serializable نتیجه Transactionهای موفق رو با یک ترتیب سری معتبر سازگار می‌کنه و در تعارض می‌تونه خطای Serialization Failure بده. برای انتخاب سطح باید Invariant، هزینه Contention و Retry رو بررسی کنم.

**Example** دو پزشک هر دو در Snapshot می‌بینن دیگری در شیفته و همزمان از شیفت خارج می‌شن. برای حفظ قانون حداقل یک پزشک، یا یک رکورد مشترک شیفت رو با ترتیب مناسب Lock می‌کنم یا از Serializable با Retry کامل Transaction و بررسی مجدد Rule استفاده می‌کنم.

**Follow-up** Dirty Read، Non-repeatable Read، Phantom Read، Lost Update، Write Skew، MVCC و SQLSTATE 40001.

**کلیدواژه‌ها** read committed repeatable read serializable dirty read phantom non repeatable snapshot

## 119. How do deadlocks arise and how can you prevent them?

Deadlock چگونه ایجاد و مهار می‌شود؟

> Deadlock چرخه انتظار بین Transactionهایی هست که هر کدوم Lock موردنیاز دیگری رو نگه داشتن. PostgreSQL چرخه رو تشخیص می‌ده و یکی از Transactionها رو با 40P01 Abort می‌کنه. گرفتن Lockها با ترتیب ثابت، کوتاه نگه داشتن Transaction و پرهیز از Network I/O داخل مرز Lock احتمال وقوع رو کم می‌کنه. اگر Deadlock رخ داد کل Transaction رو با تعداد Retry محدود و Backoff تکرار می‌کنم و Idempotency اثر تجاری رو حفظ می‌کنم. برای تشخیص، pg_stat_activity، pg_locks و Deadlock Log رو بررسی می‌کنم.

**Example** در انتقال A به B و B به A، هر دو Transaction حساب با ID کوچک‌تر رو اول با FOR UPDATE قفل می‌کنن. Lockها به ترتیب ثابت گرفته می‌شن و بعد از Commit آزاد می‌شن. در خطای 40P01، Caller با همون Transfer ID و Transaction تازه تلاش می‌کنه.

**Follow-up** Wait-for Graph، FOR UPDATE، SQLSTATE 40P01، lock_timeout، pg_blocking_pids و Retry Budget.

**کلیدواژه‌ها** بن بست قفل transaction retry lock timeout

## 120. How do you choose between SQL and NoSQL?

SQL و NoSQL را چگونه انتخاب می‌کنید؟

> از شکل داده و پرس‌وجوی اصلی شروع می‌کنم. دفتر مالی با قید و تراکنش و گزارش‌های چندجدولی معمولاً با SQL راحت‌تر است. اگر هر بار یک سند کامل با ساختار متغیر می‌خوانم، مدل سندی رو هم می‌سنجم. صرفاً زیاد بودن داده دلیل مهاجرت به NoSQL نیست.

برای دفترکل از قیود و تراکنش رابطه‌ای استفاده می‌کنم. برای مشخصات متفاوت کالا اول JSONB در همان DB رو می‌سنجم تا هزینهٔ دیتابیس دوم توجیه شود.

**Follow-up questions** #1019 برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟ · #1020 چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟

**کلیدواژه‌ها** relational document mongodb postgres رابطه ای سندی

## 121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?

تفاوت INNER JOIN و LEFT JOIN و شرط ON و WHERE چیست؟

> با INNER JOIN مشتری بدون سفارش در خروجی نیست ولی با LEFT JOIN می‌مونه. نکته این است که اگر بعداً در WHERE شرط پرداخت‌شده بودن سفارش رو بگذارم دوباره آن مشتری حذف می‌شه. برای حفظ مشتری بی‌خرید شرط رو در ON می‌ذارم.

برای شمارش سفارش پرداخت‌شده حتی برای مشتری بدون خرید، فیلتر رو در ON و شمارش رو روی شناسهٔ سفارش می‌ذارم تا پاسخ صفر باشه.

```sql
SELECT c.id, COUNT(o.id) AS paid_count
FROM customers c LEFT JOIN orders o
ON o.customer_id=c.id AND o.status='paid'
GROUP BY c.id;
```

**Follow-up questions** #954 Nested Loop Join چه زمانی کارآمد است؟ · #955 Hash Join چطور عمل می‌کند؟

**کلیدواژه‌ها** join group by count null مشتری بدون سفارش

## 122. How do you find the latest order per customer?

چگونه آخرین سفارش هر مشتری را پیدا می‌کنید؟

> برای هر مشتری با ROW_NUMBER سفارش‌ها رو از جدید به قدیم شماره می‌زنم و ردیف یک رو برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه رو هم می‌ذارم تا در صورت برابر بودن زمان، جواب قطعی باشه. از ROW_NUMBER با PARTITION BY customer_id و ORDER BY created_at DESC, id DESC استفاده می‌کنم تا تساوی timestamp هم قطعی باشد. PostgreSQL گزینه DISTINCT ON نیز دارد.

**Example** MAX زمان به‌تنهایی بقیهٔ ستون‌ها رو انتخاب نمی‌کنه و ممکنه چند سفارش زمان برابر داشته باشن. برای پذیرش همهٔ تساوی‌ها از RANK با زمان تنها استفاده می‌کنم.

```sql
WITH ranked AS (
 SELECT o.*, row_number() OVER (
   PARTITION BY customer_id ORDER BY created_at DESC,id DESC
 ) AS rn FROM orders o
) SELECT * FROM ranked WHERE rn=1;
```

**Follow-up questions** #972 چطور سه محصول برتر هر دسته را پیدا کنیم؟ · #969 چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟

**کلیدواژه‌ها** row_number partition by window function rank group by آخرین رکورد

## 123. When should you denormalize data?

چه موقع داده را Denormalize می‌کنید؟

> اگر خواندن یک گزارش پرتکرار هزینهٔ زیادی دارد، گاهی نتیجهٔ تجمیع رو از قبل ذخیره می‌کنم. قبلش باید معلوم باشه دادهٔ اصلی کجاست، چقدر تأخیر قابل قبول است و اگر نتیجهٔ آماده خراب شد چطور از نو ساخته می‌شه.

مجموع فروش روزانه رو در جدول گزارش نگه می‌دارم و با دفتر فروش تطبیق می‌دم. قیمت زمان خرید ماهیت تاریخی دارد و صرفاً کپی قیمت فعلی نیست.

**Follow-up questions** #994 تفاوت Primary Key و Unique Constraint چیست؟ · #995 چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

**کلیدواژه‌ها** normalization 3nf افزونگی نرمال سازی

## 937. Index design — How do you order composite index columns?

**Scenario** Query اصلی فیلتر tenant_id و status دارد و نتیجه رو بر اساس created_at نزولی می‌خواد.

ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟

> برای آخرین سفارش‌های پرداخت‌شدهٔ یک شرکت، اول tenant_id و status رو که با تساوی فیلتر می‌شن می‌ذارم. بعد created_at و id رو به ترتیب نمایش اضافه می‌کنم. با EXPLAIN می‌بینم مرتب‌سازی اضافه حذف شده یا نه.

**Example** با شناسهٔ یکتا در انتهای ترتیب، دو سفارش هم‌زمان هم جای ثابت دارند. اگر بیشتر گزارش‌ها فیلتر status ندارند اثر ستون میانی رو در plan جدا بررسی می‌کنم.

```sql
CREATE INDEX orders_lookup ON orders
  (tenant_id, status, created_at DESC, id DESC);
```

**Follow-up questions** #938 Covering Index چیست؟ · #939 پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

## 938. Index design — What is a covering index?

Covering Index چیست؟

> ستون‌های لازم برای پاسخ رو در Index دارد تا مراجعه به جدول کمتر شود. تمام ستون‌های لازم برای predicate و projection در index قرار می‌گیرند و ممکن است index-only scan ممکن شود. در PostgreSQL visibility map نیز مؤثر است.

**Example** index روی customer_id و order_date با INCLUDE(total) گزارش ساده را پوشش می‌دهد.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #939 پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

## 939. Index design — What does INCLUDE add in PostgreSQL?

پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

> ستون‌های غیرکلیدی برای پوشش خروجی اضافه می‌کنه بدون تغییر معنای مرتب‌سازی یا یکتایی کلید. ستون INCLUDE در leaf ذخیره می‌شود و برای مرتب‌سازی یا جست‌وجوی کلید استفاده نمی‌شود. هزینه افزایش حجم و write را بررسی می‌کنم.

**Example** index روی email با INCLUDE(display_name) پاسخ lookup را پوشش می‌دهد.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #938 Covering Index چیست؟

## 940. Index design — When does a partial index help?

Partial Index چه زمانی مؤثر است؟

> وقتی بخش کوچکی مانند سفارش باز زیاد خوانده می‌شه و شرط پرس‌وجو با predicate Index سازگار است. Partial index فقط ردیف‌های مطابق predicate را نگه می‌دارد. query باید predicate را به گونه‌ای داشته باشد که planner بتواند تطابق را تشخیص دهد.

**Example** index روی created_at WHERE status='pending' برای صف سفارش‌های باز مناسب است.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #939 پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

## 941. Index design — Why can a function prevent index use?

چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟

> عبارت مثل lower(email) با کلید خام متفاوت است. Index عبارتی منطبق یا دادهٔ نرمال می‌خوام. اگر query روی ستون تابع اعمال کند، ترتیب کلیدهای معمولی ممکن است قابل استفاده مستقیم نباشد. expression index یا بازنویسی predicate می‌تواند کمک کند.

**Example** برای lower(email) از index بر عبارت lower(email) استفاده می‌کنم.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #940 Partial Index چه زمانی مؤثر است؟

## 942. Index design — Why not index every column?

چرا همه ستون‌ها را ایندکس نکنیم؟

> هر Index هزینهٔ ذخیره، نوشتن و نگهداری و فشار کش دارد. هر index فضا، write amplification، هزینه نگهداری و زمان plan اضافه می‌کند. workload و query plan مبنای انتخاب‌اند.

**Example** index روی فیلد کم‌مصرف را بعد از بررسی usage و کندی insert حذف می‌کنم.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #941 چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟

## 943. PostgreSQL index types — When is B-tree suitable?

**Scenario** محصول‌ها قیمت، ویژگی JSON، توضیح متنی و زمان ورود دارند.

چه زمانی از ایندکس B-tree استفاده کنیم؟

> وقتی فیلتر برابر یا بازه‌ای دارم، مثل پیدا کردن قیمت‌های بین دو عدد، B-tree اولین گزینه‌ای است که امتحان می‌کنم. ممکنه همان Index ترتیب خروجی رو هم تأمین کند. B-tree برای equality، range و بسیاری از ترتیب‌های ORDER BY کاربرد دارد. ترتیب ستون‌ها در index مرکب باید با predicate هماهنگ باشد.

**Example** فیلتر user_id و بازه created_at با index مناسب B-tree سریع می‌شود.

**Follow-up questions** #944 چه زمانی ایندکس GIN مفید است؟ · #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

## 944. PostgreSQL index types — When is GIN helpful?

چه زمانی ایندکس GIN مفید است؟

> اگر بخواهم بدانم کدام محصولات داخل ویژگی‌های JSONB یک مقدار مشخص دارند، GIN با عملگر مناسب می‌تونه این جست‌وجو رو سریع‌تر کند. برای جست‌وجوی تمام‌متن هم کاربرد دارد. GIN چند کلید استخراج‌شده از هر مقدار را index می‌کند و برای array، جست‌وجوی full-text و عملگرهای JSONB مناسب است. write overhead مهم است.

**Example** با GIN روی tags، کالاهای دارای tag مشخص را جست‌وجو می‌کنم.

**Follow-up questions** #943 چه زمانی از ایندکس B-tree استفاده کنیم؟ · #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

## 945. PostgreSQL index types — Why use BRIN on large time-series tables?

چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

> برای بازه‌های فیزیکی صفحه‌ها خلاصهٔ کوچک نگه می‌دارد و با همبستگی زمان و محل ذخیره مؤثر است. BRIN خلاصه بازه‌های فیزیکی بلوک‌ها را ذخیره می‌کند و با هم‌بستگی ترتیب فیزیکی و فیلتر بهترین نتیجه را دارد.

**Example** در جدول سنجش append-only با timestamp صعودی، index BRIN کوچک است.

**Follow-up questions** #944 چه زمانی ایندکس GIN مفید است؟ · #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟

## 946. PostgreSQL index types — What workloads suit GiST?

ایندکس GiST برای چه نوع داده و Query مناسب است؟

> داده‌های مکانی و هم‌پوشانی بازه با پشتیبانی نوع و operator class مناسب. GiST چارچوب index قابل توسعه برای انواع و عملگرهای گوناگون است، مانند overlap بازه‌ها یا داده مکانی.

**Example** برای یافتن رزروهای دارای بازه زمانی هم‌پوشان از index GiST روی range استفاده می‌کنم.

**Follow-up questions** #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟ · #947 آیا Unique Index می‌تواند چند NULL بپذیرد؟

## 947. PostgreSQL index types — Can a unique index allow several NULLs?

آیا Unique Index می‌تواند چند NULL بپذیرد؟

> در PostgreSQL به‌طور پیش‌فرض بله. برای معنای متفاوت می‌شه قید متناسب با نسخه انتخاب کرد. در PostgreSQL به‌طور پیش‌فرض NULLها در unique constraint متمایز تلقی می‌شوند. نسخه‌های پشتیبان NULLS NOT DISTINCT می‌توانند رفتار دیگری تعریف کنند.

**Example** چند کاربر بدون شماره تلفن با unique(phone) قابل ثبت‌اند.

**Follow-up questions** #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟ · #948 چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟

## 948. PostgreSQL index types — Why is a low-cardinality index sometimes useful?

چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟

> اگر یک مقدار نادر باشه، فیلتر همان مقدار حتی روی ستون دودویی بسیار انتخابی است. اگر query فقط مقدار بسیار نادر را بخواهد، حتی ستون با چند مقدار می‌تواند index مؤثر داشته باشد. selectivity واقعی و planner مهم‌اند.

**Example** تنها یک درصد سفارش‌ها failed است و partial index روی آن‌ها گزارش را تسریع می‌کند.

**Follow-up questions** #947 آیا Unique Index می‌تواند چند NULL بپذیرد؟ · #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟

## 949. Query plans — What does EXPLAIN show?

**Scenario** برنامه ۱۰۰ سطر تخمین زده ولی در اجرا یک میلیون سطر وارد join شده‌اند.

EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟

> طرح تخمینی اجرا، ترتیب عملگرها و هزینهٔ نسبی رو بدون اجرای معمول پرس‌وجو نشان می‌ده. EXPLAIN درخت plan، نوع scan و join، cardinality و هزینه تخمینی را نشان می‌دهد. هزینه واحد زمان واقعی نیست.

**Example** با بررسی EXPLAIN می‌بینم planner برای فیلتر سفارش seq scan انتخاب کرده است.

**Follow-up questions** #950 ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 950. Query plans — What does ANALYZE add?

ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟

> اجرای واقعی، تعداد سطر، تکرار و زمان رو می‌ده. دستور تغییر داده اثر واقعی دارد. EXPLAIN ANALYZE واقعاً دستور را اجرا و زمان، rows و loops واقعی را گزارش می‌کند. برای دستورهای تغییر داده باید اثر اجرا را در نظر گرفت.

**Example** روی SELECT آزمایشی تخمین ۱۰ ردیف را با خروجی واقعی ۱۰۰۰۰ ردیف مقایسه می‌کنم.

**Follow-up questions** #949 EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 951. Query plans — Why refresh statistics?

چرا آمار جدول را به‌روز کنیم؟

> توزیع داده بعد از واردات ممکنه تغییر کرده و تخمین قبلی دیگر نماینده نباشه. Planner از توزیع، cardinality و histogram داده برای تخمین انتخاب‌پذیری استفاده می‌کند. تغییر زیاد داده می‌تواند تخمین را منسوخ کند.

**Example** بعد از ingest حجیم جدول ANALYZE اجرا می‌کنم و plan جدید را می‌سنجم.

**Follow-up questions** #950 ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟ · #952 Buffer Hit در Plan چه معنی دارد؟

## 952. Query plans — What do buffer hits mean?

Buffer Hit در Plan چه معنی دارد؟

> صفحه در بافر مشترک پیدا شده است. تعداد زیاد hit هنوز می‌تونه نشانهٔ کار اضافی باشه. Buffer hit یعنی بلوک در shared buffers یافت شده است. read یعنی ورود بلوک به shared buffers و الزاماً I/O فیزیکی دیسک نیست.

**Example** بیشتر bufferها hit هستند ولی query به علت join بزرگ همچنان CPU زیادی مصرف می‌کند.

**Follow-up questions** #951 چرا آمار جدول را به‌روز کنیم؟ · #953 چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

## 953. Query plans — Why look at loops?

چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

> هزینه یا سطر کوچک هر بار ممکنه در هزاران تکرار به گلوگاه اصلی تبدیل شود. مقادیر rows و time در nodeهایی با loops متعدد معمولاً میانگین هر اجرا هستند. باید تعداد اجرا و هزینه کل را هم دید.

**Example** Index scan یک‌میلی‌ثانیه‌ای با هزار loop ممکن است بخش بزرگی از زمان query باشد.

**Follow-up questions** #952 Buffer Hit در Plan چه معنی دارد؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 954. Join algorithms — When is a nested loop efficient?

**Scenario** جدول کوچک مشتری VIP با جدول بزرگ سفارش‌ها پیوند می‌خورد.

Nested Loop Join چه زمانی کارآمد است؟

> وقتی فقط چند مشتری VIP داریم و روی customer_id سفارش‌ها Index هست، پیدا کردن سفارش هر مشتری با یک جست‌وجوی کوتاه می‌تونه ارزان‌تر از خواندن تمام سفارش‌ها باشه. Nested loop برای outer کم‌حجم و lookup سریع inner مناسب است. اگر cardinality واقعی بزرگ باشد هزینه می‌تواند جهش کند.

**Example** برای ده سفارش و lookup مشتری با primary key، nested loop مناسب است.

**Follow-up questions** #955 Hash Join چطور عمل می‌کند؟ · #956 Merge Join چه زمانی مناسب است؟

## 955. Join algorithms — How does a hash join work?

Hash Join چطور عمل می‌کند؟

> از یک سمت جدول هش می‌سازد و کلیدهای سمت دیگر رو برای پیوند تساوی جست‌وجو می‌کنه. Hash join یک hash table از یک ورودی می‌سازد و برای هر ردیف ورودی دوم کلید match را probe می‌کند. معمولاً برای equality join مناسب است.

**Example** جدول کوچک دسته‌بندی را hash کرده و میلیون‌ها محصول را probe می‌کنم.

**Follow-up questions** #954 Nested Loop Join چه زمانی کارآمد است؟ · #956 Merge Join چه زمانی مناسب است؟

## 956. Join algorithms — When is a merge join attractive?

Merge Join چه زمانی مناسب است؟

> وقتی هر دو سمت مرتب‌اند یا هزینهٔ مرتب‌سازی با حجم خروجی توجیه دارد. Merge join ورودی‌های مرتب بر کلید join را به‌صورت هماهنگ پیمایش می‌کند. وجود ترتیب index یا sort قابل تحمل مفید است.

**Example** دو جدول بزرگ که بر customer_id مرتب‌اند با merge join ادغام می‌شوند.

**Follow-up questions** #955 Hash Join چطور عمل می‌کند؟ · #957 Join Spill چیست؟

## 957. Join algorithms — What is a join spill?

Join Spill چیست؟

> ساختار میانی در حافظه جا نمی‌شه و استفاده از فایل موقت تأخیر رو بالا می‌برد. اگر داده لازم برای hash یا sort در حافظه مجاز جا نشود، فایل موقت و I/O ایجاد می‌شود. plan واقعی و memory budget باید بررسی شوند.

**Example** EXPLAIN ANALYZE نشان می‌دهد hash join چند batch و temp read دارد.

**Follow-up questions** #956 Merge Join چه زمانی مناسب است؟ · #958 چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟

## 958. Join algorithms — Why can joining two child tables inflate sums?

چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟

> ترکیب هر پرداخت با هر قلم مقدار رو چندبار می‌شمارد. هر مجموعه رو پیش از join تجمیع می‌کنم. ارتباط one-to-many با دو child مستقل، حاصل‌ضرب ردیف‌ها برای هر parent می‌سازد. هر child را ابتدا در سطح parent aggregate می‌کنم.

**Example** سفارش با دو item و سه payment، شش ردیف join ایجاد می‌کند و SUM مبلغ را اشتباه می‌کند.

**Follow-up questions** #957 Join Spill چیست؟ · #956 Merge Join چه زمانی مناسب است؟

## 959. SQL NULL semantics — COUNT(*) or COUNT(phone)?

**Scenario** از ده مشتری سه نفر شماره تلفن ندارند.

تفاوت COUNT(*) و COUNT(phone) چیست؟

> اگر از ده مشتری سه نفر شماره نداشته باشن، COUNT(*) جواب ۱۰ می‌ده ولی COUNT(phone) فقط هفت مقدار غیر NULL رو می‌شمارد. COUNT(*) تمام ردیف‌های خروجی را می‌شمرد. COUNT(expression) فقط ردیف‌هایی را می‌شمرد که expression آن‌ها NULL نیست.

**Example** از ۱۰۰ مشتری، COUNT(phone)=۷۰ یعنی ۷۰ مقدار شماره غیر NULL وجود دارد.

**Follow-up questions** #960 چرا با عملگر مساوی NULL را مقایسه نکنیم؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 960. SQL NULL semantics — Why avoid equality with NULL?

چرا با عملگر مساوی NULL را مقایسه نکنیم؟

> مقایسهٔ عادی نتیجهٔ نامعلوم می‌ده. از IS NULL استفاده می‌کنم. SQL منطق سه‌ارزشی true/false/unknown دارد. مقایسه با NULL معمولاً unknown است و WHERE آن را انتخاب نمی‌کند.

**Example** برای مشتری بدون شماره از phone IS NULL استفاده می‌کنم.

**Follow-up questions** #959 تفاوت COUNT(*) و COUNT(phone) چیست؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 961. SQL NULL semantics — Why can NOT IN return no rows?

چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

> وجود null در فهرست می‌تونه نتیجهٔ عدم تطابق رو نامعلوم کند. NOT EXISTS معمولاً روشن‌تر است. وجود NULL در زیرquery باعث می‌شود مقایسه بعضی ردیف‌ها unknown شود. NOT EXISTS با شرط هم‌بستگی روشن معمولاً مناسب است.

**Example** مشتریان بدون سفارش را با NOT EXISTS و customer_id برابر پیدا می‌کنم.

**Follow-up questions** #962 COALESCE چه چیزی برمی‌گرداند؟ · #960 چرا با عملگر مساوی NULL را مقایسه نکنیم؟

## 962. SQL NULL semantics — What does COALESCE return?

COALESCE چه چیزی برمی‌گرداند؟

> اولین مقدار غیرتهی رو برای مقدار جایگزین نمایش انتخاب می‌کنه. COALESCE اولین expression غیر NULL سازگار از نظر type را برمی‌گرداند. اگر همه NULL باشند نتیجه NULL است.

**Example** COALESCE(discount,0) تخفیف نامشخص را در نمایش صفر می‌کند.

**Follow-up questions** #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟ · #963 چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟

## 963. SQL NULL semantics — How do you compare nullable values safely?

چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟

> در PostgreSQL از IS DISTINCT FROM برای تفاوت با رفتار معلوم در حضور null استفاده می‌کنم. IS NOT DISTINCT FROM در PostgreSQL مقایسه null-safe است و دو NULL را برابر در نظر می‌گیرد.

**Example** برای بررسی تغییر optional phone، از IS DISTINCT FROM بین old و new استفاده می‌کنم.

**Follow-up questions** #962 COALESCE چه چیزی برمی‌گرداند؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 964. SQL reporting — WHERE or HAVING?

**Scenario** برای هر شهر رتبهٔ فروش، روند ماهانه و سهم هر سفارش از مجموع لازم است.

تفاوت WHERE و HAVING چیست؟

> با WHERE قبل از جمع زدن سفارش‌های لغوشده رو کنار می‌ذارم. با HAVING بعد از گروه‌بندی فقط مشتری‌هایی رو نگه می‌دارم که مجموع خریدشان از حد مشخصی بالاتر است. WHERE ورودی ردیف‌ها را قبل از aggregation محدود می‌کند و HAVING گروه‌های حاصل از aggregation را فیلتر می‌کند.

**Example** سفارش‌های امسال را در WHERE و مشتریان با COUNT(*)>5 را در HAVING قرار می‌دهم.

**Follow-up questions** #965 فرق GROUP BY و Window Function چیست؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 965. SQL reporting — GROUP BY or window function?

فرق GROUP BY و Window Function چیست؟

> گروه‌بندی سطح ردیف رو تغییر می‌ده ولی تابع پنجره‌ای مقدار محاسبه‌شده رو کنار هر ردیف نگه می‌دارد. GROUP BY ردیف‌ها را به یک نتیجه در هر گروه کاهش می‌دهد. Window function اطلاعات گروه را کنار هر ردیف حفظ می‌کند.

**Example** SUM(total) OVER(PARTITION BY customer_id) مجموع مشتری را کنار سفارش نشان می‌دهد.

**Follow-up questions** #964 تفاوت WHERE و HAVING چیست؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 966. SQL reporting — RANK or DENSE_RANK?

تفاوت RANK و DENSE_RANK چیست؟

> در تساوی رتبهٔ بعدی در RANK فاصله دارد. DENSE_RANK شمارهٔ پیاپی می‌ده. RANK برای تساوی رتبه مشترک و بعد شکاف می‌دهد. DENSE_RANK برای مقدار بعدی رتبه متوالی می‌دهد.

**Example** امتیازهای ۱۰۰،۱۰۰،۹۰ با RANK رتبه ۱،۱،۳ و با DENSE_RANK رتبه ۱،۱،۲ دارند.

**Follow-up questions** #965 فرق GROUP BY و Window Function چیست؟ · #967 چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟

## 967. SQL reporting — How do you compare the previous month?

چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟

> ابتدا ماهانه تجمیع و سپس LAG رو با ترتیب ماه اعمال می‌کنم. ماه‌های غایب رو در صورت نیاز پر می‌کنم. ابتدا داده را در سطح ماه aggregate کرده و سپس LAG روی ترتیب ماه اعمال می‌کنم. ماه‌های بدون داده را در صورت نیاز با تقویم اضافه می‌کنم.

**Example** فروش این ماه را از LAG(month_sales) کم می‌کنم.

**Follow-up questions** #966 تفاوت RANK و DENSE_RANK چیست؟ · #968 چطور جمع تجمعی ردیف‌ها را حساب کنیم؟

## 968. SQL reporting — How do you compute a running sum?

چطور جمع تجمعی ردیف‌ها را حساب کنیم؟

> SUM روی پنجره با ترتیب قطعی و قاب سطری از ابتدا تا ردیف جاری می‌گیرم. SUM به شکل window و frame مشخص ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW مجموع تجمعی می‌دهد.

**Example** مجموع روزانه درآمد را روی تاریخ مرتب کرده و با SUM OVER محاسبه می‌کنم.

```sql
SELECT id, SUM(amount) OVER (ORDER BY created_at,id ROWS UNBOUNDED PRECEDING) FROM payments;
```

**Follow-up questions** #967 چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 969. Common SQL tasks — How do you find duplicate emails?

**Scenario** فهرست ایمیل تکراری، مشتری بی‌خرید و کالاهای پرفروش لازم است.

چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟

> بر اساس ایمیل استانداردشده گروه‌بندی و گروه با شمار بیشتر از یک رو می‌گیرم. بر اساس کلید تعریف‌شده برای برابری GROUP BY می‌کنم و HAVING COUNT(*)>1 می‌گذارم. حساسیت به case را مشخص می‌کنم.

**Example** SELECT lower(email), COUNT(*) FROM users GROUP BY lower(email) HAVING COUNT(*)>1.

```sql
SELECT lower(email),count(*) FROM users WHERE email IS NOT NULL GROUP BY lower(email) HAVING count(*)>1;
```

**Follow-up questions** #970 چطور مشتریان بدون سفارش را پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 970. Common SQL tasks — How do you find customers without orders?

چطور مشتریان بدون سفارش را پیدا کنیم؟

> برای هر مشتری نبود سفارش متناظر رو با NOT EXISTS بررسی می‌کنم. NOT EXISTS با هم‌بستگی کلید مشتری، وجود حداقل یک سفارش را بررسی می‌کند و خطر NULL مربوط به NOT IN را ندارد.

**Example** SELECT * FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id).

```sql
SELECT c.id FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id);
```

**Follow-up questions** #969 چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 971. Common SQL tasks — How do you find the second distinct salary?

چطور دومین حقوق متمایز را پیدا کنیم؟

> درآمدهای متفاوت رو نزولی مرتب و مقدار دوم رو می‌گیرم. منظور از دومین مقدار distinct را با DENSE_RANK مشخص می‌کنم تا تساوی حقوق نتیجه را تغییر ندهد.

**Example** در CTE با DENSE_RANK و ترتیب salary DESC، فقط rank=2 را انتخاب می‌کنم.

```sql
SELECT DISTINCT salary FROM staff WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET 1;
```

**Follow-up questions** #970 چطور مشتریان بدون سفارش را پیدا کنیم؟ · #972 چطور سه محصول برتر هر دسته را پیدا کنیم؟

## 972. Common SQL tasks — How do you find top three products per category?

چطور سه محصول برتر هر دسته را پیدا کنیم؟

> فروش هر محصول رو جمع و در هر دسته با ROW_NUMBER مرتب می‌کنم. در پرس‌وجوی بیرونی حداکثر رتبهٔ سه رو می‌گیرم. از ROW_NUMBER روی PARTITION BY category_id با ORDER BY sales DESC, id استفاده می‌کنم. اگر تساوی باید حفظ شود از RANK مناسب استفاده می‌شود.

**Example** محصولات هر دسته rank می‌گیرند و بیرون CTE ردیف‌های rn<=3 انتخاب می‌شوند.

**Follow-up questions** #971 چطور دومین حقوق متمایز را پیدا کنیم؟ · #970 چطور مشتریان بدون سفارش را پیدا کنیم؟

## 973. Common SQL tasks — UNION or UNION ALL?

تفاوت UNION و UNION ALL چیست؟

> UNION ردیف‌های یکسان رو یکی می‌کنه ولی UNION ALL همه رو نگه می‌دارد. اگر دو خرید با مبلغ یکسان دو رخداد مستقل باشن، حذف تکرار نتیجهٔ گزارش رو خراب می‌کنه. UNION حذف duplicate در همه ستون‌های خروجی را انجام می‌دهد و هزینه اضافی دارد. UNION ALL همه ردیف‌ها را حفظ می‌کند.

**Example** دو پارتیشن زمانی غیرهم‌پوشان فروش را با UNION ALL به هم متصل می‌کنم.

**Follow-up questions** #972 چطور سه محصول برتر هر دسته را پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 974. Transaction boundaries — What does BEGIN establish?

**Scenario** ثبت فاکتور، کاهش موجودی و ثبت رخداد باید یا همگی موفق شوند یا هیچ‌کدام.

BEGIN در SQL چه مرزی ایجاد می‌کند؟

> مرز صریح تراکنش مشترک برای چند دستور روی همان اتصال. BEGIN مرز عملیات اتمیک را آغاز می‌کند و قواعد isolation و lock تا commit یا rollback اعمال می‌شوند.

**Example** کاهش موجودی و ایجاد سفارش را در یک transaction می‌نویسم.

**Follow-up questions** #975 Savepoint در تراکنش چیست؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 975. Transaction boundaries — What is a savepoint?

Savepoint در تراکنش چیست؟

> نقطهٔ بازگشت جزئی درون تراکنش است و commit مستقل ایجاد نمی‌کنه. Savepoint موقعیت قابل rollback درون transaction است و امکان نگه داشتن عملیات قبل از آن را فراهم می‌کند.

**Example** Import گروهی یک ردیف معیوب را تا savepoint rollback می‌کند و سیاست ادامه را اعمال می‌کند.

**Follow-up questions** #974 BEGIN در SQL چه مرزی ایجاد می‌کند؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 976. Transaction boundaries — What if an SQL statement fails in PostgreSQL?

اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

> تا rollback کل یا بازگشت به savepoint معتبر، تراکنش خطادار نمی‌تونه عادی ادامه دهد. پس از خطای statement، transaction در حالت aborted می‌ماند تا rollback کل یا rollback به savepoint مناسب انجام شود.

**Example** خطای unique violation باعث می‌شود UPDATE بعدی نیز تا rollback اجرا نشود.

**Follow-up questions** #975 Savepoint در تراکنش چیست؟ · #977 چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟

## 977. Transaction boundaries — Why avoid network calls inside transactions?

چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟

> تأخیر نامحدود اتصال و قفل رو نگه می‌دارد و اثر بیرونی با rollback برنمی‌گردد. Network call مدت نگهداری lock و connection را افزایش می‌دهد و atomicity میان DB و سرویس بیرونی ایجاد نمی‌کند.

**Example** رویداد ارسال ایمیل را با Transactional Outbox ثبت کرده و بعد از commit منتشر می‌کنم.

**Follow-up questions** #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟ · #978 اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

## 978. Transaction boundaries — Can a lost commit response be retried blindly?

اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

> خیر. ابتدا با Unique Key عملیات نتیجهٔ ثبت رو بررسی می‌کنم. قطع اتصال هنگام COMMIT نتیجه نامعلوم ایجاد می‌کند. retry باید از idempotency key یا بررسی state بر اساس شناسه یکتا استفاده کند.

**Example** پرداخت با request_id یکتا دوباره بررسی می‌شود تا اثر مالی تکراری ایجاد نشود.

**Follow-up questions** #977 چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 979. Isolation anomalies — What is a dirty read?

**Scenario** دو تراکنش هم‌زمان روی شیفت و موجودی کار می‌کنن.

Dirty Read چیست؟

> مشاهدهٔ تغییر تأییدنشدهٔ تراکنش دیگر که ممکنه بعداً برگردد. Dirty read یعنی مشاهده تغییر commit نشده transaction دیگر که ممکن است rollback شود. PostgreSQL Read Uncommitted عملاً Read Committed است.

**Example** نشانه آلودگی وقتی است که موجودی موقت دیده شود و transaction نویسنده بعداً rollback کند.

**Follow-up questions** #980 Non-Repeatable Read چیست؟ · #981 Phantom Read چیست؟

## 980. Isolation anomalies — What is a non-repeatable read?

Non-Repeatable Read چیست؟

> خواندن دوبارهٔ یک ردیف در همان تراکنش مقدار متفاوت تأییدشده می‌ده. یک transaction همان ردیف را دوبار می‌خواند اما به دلیل commit transaction دیگری نتایج متفاوت می‌بیند.

**Example** در Read Committed قیمت کالا بین دو SELECT تغییر می‌کند.

**Follow-up questions** #979 Dirty Read چیست؟ · #981 Phantom Read چیست؟

## 981. Isolation anomalies — What is a phantom read?

Phantom Read چیست؟

> تکرار پرس‌وجوی شرطی مجموعهٔ متفاوتی از ردیف‌های منطبق رو می‌بیند. با اجرای دوباره یک predicate، مجموعه ردیف‌های هم‌خوان به دلیل insert یا delete هم‌زمان تغییر می‌کند.

**Example** گزارش سفارش‌های باز در دو query تعداد متفاوتی می‌بیند.

**Follow-up questions** #980 Non-Repeatable Read چیست؟ · #979 Dirty Read چیست؟

## 982. Isolation anomalies — What is a lost update?

Lost Update چیست؟

> نویسندهٔ دوم خروجی محاسبه‌شده از مقدار قدیمی رو روی تغییر اول می‌نویسد. دو نویسنده مقدار قبلی را می‌خوانند و یکی تغییر دیگری را با مقدار محاسبه‌شده overwrite می‌کند. atomic update، version یا lock راهکار است.

**Example** دو درخواست موجودی ۱۰ را به ۹ تبدیل می‌کنند به جای اینکه به ۸ برسد.

**Follow-up questions** #981 Phantom Read چیست؟ · #983 Write Skew چیست؟

## 983. Isolation anomalies — What is write skew?

Write Skew چیست؟

> هر طرف با اتکا به snapshot مشترک ردیف جدا رو عوض می‌کنه و قاعدهٔ چندردیفی نقض می‌شه. دو transaction snapshot مشابه می‌بینند اما ردیف‌های متفاوت را می‌نویسند و invariant مشترک نقض می‌شود. Serializable همراه retry می‌تواند لازم باشد.

**Example** دو پزشک هم‌زمان شیفت خود را غیرفعال می‌کنند و هیچ پزشکی فعال نمی‌ماند.

**Follow-up questions** #982 Lost Update چیست؟ · #981 Phantom Read چیست؟

## 984. Locking — What does SELECT FOR UPDATE lock?

**Scenario** دو صندوق‌دار آخرین کالا رو رزرو می‌کنن و worker دیگری کارهای آماده رو می‌خواند.

SELECT FOR UPDATE چه چیزی را قفل می‌کند؟

> ردیف انتخابی رو تا پایان تراکنش در برابر نویسنده و قفل ناسازگار محافظت می‌کنه. FOR UPDATE ردیف‌های انتخاب‌شده را برای جلوگیری از write متعارض قفل می‌کند. قفل عموماً تا پایان transaction حفظ می‌شود.

**Example** قبل از انتقال وجه، ردیف حساب‌های مربوطه را با ترتیب ثابت lock می‌کنم.

**Follow-up questions** #985 آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 985. Locking — Does FOR UPDATE block ordinary reads?

آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟

> در PostgreSQL خواندن معمول MVCC عموماً نسخهٔ قابل مشاهده رو می‌خواند. در MVCC PostgreSQL یک SELECT معمولی snapshot قابل مشاهده را می‌خواند. UPDATE یا locking read متعارض ممکن است منتظر بماند.

**Example** خواننده گزارش موجودی می‌تواند در زمان lock نویسنده نسخه commit شده قبلی را ببیند.

**Follow-up questions** #984 SELECT FOR UPDATE چه چیزی را قفل می‌کند؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 986. Locking — How does lock timeout differ from query timeout?

تفاوت lock_timeout و statement_timeout چیست؟

> lock_timeout فقط زمانی رو محدود می‌کنه که دستور منتظر قفل است. statement_timeout برای کل مدت اجرای دستور، از جمله همان انتظار، سقف می‌گذارد. lock_timeout فقط زمان انتظار برای lock را محدود می‌کند و statement_timeout زمان اجرای statement را به‌طور کلی محدود می‌کند.

**Example** query با limit انتظار lock دو ثانیه می‌تواند برای اجرای عادی زمان بیشتری داشته باشد.

**Follow-up questions** #984 SELECT FOR UPDATE چه چیزی را قفل می‌کند؟ · #985 آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟

## 987. Locking — How do you find blockers?

چطور تراکنش مسدودکننده را پیدا کنیم؟

> فعالیت اتصال‌ها و pg_blocking_pids رو با زمان آغاز تراکنش مقایسه می‌کنم. pg_stat_activity و pg_blocking_pids وضعیت sessionهای منتظر و blocker را نشان می‌دهند. متن query و زمان transaction را بررسی می‌کنم.

**Example** یک transaction idle in transaction مانع تغییر جدول شده است.

**Follow-up questions** #986 تفاوت lock_timeout و statement_timeout چیست؟ · #988 آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟

## 988. Locking — Does locking a missing row prevent insertion?

آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟

> Row Lock PostgreSQL روی ردیف غایب محافظ ایجاد نمی‌کنه. Unique Constraint یا هماهنگی مناسب لازم است. در PostgreSQL قفل ردیفی روی نتیجه خالی ردیفی برای قفل‌کردن ندارد. unique constraint یا locking مناسب برای race لازم است.

**Example** دو درخواست هم‌زمان email جدید را بررسی می‌کنند و constraint یکتا فقط یکی را قبول می‌کند.

**Follow-up questions** #987 چطور تراکنش مسدودکننده را پیدا کنیم؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 989. MVCC maintenance — What does MVCC provide?

**Scenario** جدول نشست‌ها دائماً به‌روزرسانی می‌شه و اندازهٔ آن با تعداد رکورد فعال تناسب ندارد.

MVCC چه قابلیتی فراهم می‌کند؟

> با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تونه نسخهٔ قبلی معتبر رو ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه رو می‌بیند به سطح isolation بستگی دارد. MVCC نسخه‌های مختلف ردیف را برای snapshotها حفظ می‌کند. خوانندگان و نویسندگان معمولاً بدون قفل متقابل مستقیم کار می‌کنند.

**Example** اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر رو خوانده باشه، نشست دوم می‌تونه تغییر رو commit کند و نشست اول همچنان نسخهٔ قبلی رو ببیند.

**Follow-up questions** #990 چرا Dead Tupleها جمع می‌شوند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 990. MVCC maintenance — Why do dead tuples accumulate?

چرا Dead Tupleها جمع می‌شوند؟

> نسخه‌های قبلی پس از تغییر تا زمانی که دیگر لازم نباشن فیزیکی باقی می‌مونن. UPDATE و DELETE نسخه‌های قدیمی ردیف را برجا می‌گذارند تا دیگر snapshotها آن‌ها را نیاز نداشته باشند. vacuum بعداً پاک‌سازی می‌کند.

**Example** جدولی با به‌روزرسانی پرتعداد اگر vacuum عقب بماند bloat می‌گیرد.

**Follow-up questions** #989 MVCC چه قابلیتی فراهم می‌کند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 991. MVCC maintenance — What does VACUUM reclaim?

VACUUM چه فضایی را آزاد می‌کند؟

> فضای نسخه‌های مردهٔ قابل حذف رو عمدتاً برای استفادهٔ مجدد همان جدول آزاد می‌کنه. VACUUM معمولی فضای نسخه‌های مرده را برای استفاده مجدد آماده می‌کند، visibility map را به‌روز می‌کند و در freezing نیز نقش دارد.

**Example** پس از حذف تعداد زیاد سفارش، فضای درون جدول دوباره برای insert فراهم می‌شود.

**Follow-up questions** #993 چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟ · #989 MVCC چه قابلیتی فراهم می‌کند؟

## 992. MVCC maintenance — Why can long transactions hurt cleanup?

چرا تراکنش طولانی پاک‌سازی نسخه‌های قبلی را عقب می‌اندازد؟

> snapshot قدیمی ممکنه هنوز به نسخه‌های قبلی نیاز داشته باشه و پاک‌سازی رو عقب بیندازد. Transaction طولانی می‌تواند horizon پاکسازی را عقب ببرد و نسخه‌های قابل حذف را نگه دارد. سن transaction و autovacuum را monitor می‌کنم.

**Example** گزارش چندساعته مانع reclaim داده‌های تغییرکرده همان بازه می‌شود.

**Follow-up questions** #989 MVCC چه قابلیتی فراهم می‌کند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 993. MVCC maintenance — Why avoid casual VACUUM FULL?

چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟

> بازنویسی جدول قفل سنگین و فضای اضافی می‌خواد. ابتدا علت انباشت رو پیدا می‌کنم. VACUUM FULL جدول را بازنویسی می‌کند و lock انحصاری و فضای موقت لازم دارد. اثر downtime را باید سنجید.

**Example** برای جدول پرترافیک از autovacuum tuning شروع می‌کنم و rewrite را زمان‌بندی می‌کنم.

**Follow-up questions** #991 VACUUM چه فضایی را آزاد می‌کند؟ · #989 MVCC چه قابلیتی فراهم می‌کند؟

## 994. Constraints — Primary key or unique constraint?

**Scenario** در فاکتور، شناسهٔ مشتری باید معتبر، تعداد مثبت و شمارهٔ سند در هر شرکت یکتا باشه.

تفاوت Primary Key و Unique Constraint چیست؟

> Primary Key هویت غیرتهی ردیف است. چند Unique Constraint دیگر هم می‌شه تعریف کرد. Primary key شناسه اصلی غیر NULL و یکتا است. Unique می‌تواند برای کلیدهای جایگزین استفاده شود و قواعد NULL متفاوت داشته باشد.

**Example** در users، id کلید اصلی و username دارای unique constraint است.

**Follow-up questions** #998 آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟ · #995 چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

## 995. Constraints — How do you enforce per-tenant uniqueness?

چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

> روی ترکیب tenant_id و invoice_no Unique Constraint می‌ذارم. Unique constraint مرکب روی tenant_id و business key می‌گذارم تا هم‌نامی در tenantهای مختلف مجاز باشد.

**Example** UNIQUE(tenant_id, email) تکرار email را در همان tenant منع می‌کند.

**Follow-up questions** #994 تفاوت Primary Key و Unique Constraint چیست؟ · #996 چرا CHECK را با NOT NULL ترکیب کنیم؟

## 996. Constraints — Why pair CHECK with NOT NULL?

چرا CHECK را با NOT NULL ترکیب کنیم؟

> شرط مثبت به‌تنهایی ممکنه نتیجهٔ نامعلوم رو رد نکند و null باقی بماند. CHECK با نتیجه unknown به دلیل NULL ممکن است پذیرفته شود. NOT NULL الزام وجود مقدار را جداگانه برقرار می‌کند.

**Example** quantity INT NOT NULL CHECK(quantity>0) مقدار NULL و منفی را رد می‌کند.

**Follow-up questions** #995 چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟ · #997 چه زمانی حذف ردیف والد را محدود کنیم؟

## 997. Constraints — When should deletion be restricted?

چه زمانی حذف ردیف والد را محدود کنیم؟

> وقتی حذف والد سابقهٔ لازم مثل سند مالی رو خراب می‌کنه. RESTRICT یا NO ACTION مناسب است اگر حذف parent بدون تعیین تکلیف child invariant را بشکند. رفتار cascade باید آگاهانه انتخاب شود.

**Example** حذف مشتری دارای invoice مالی به دلیل الزام نگهداری سوابق محدود می‌شود.

**Follow-up questions** #996 چرا CHECK را با NOT NULL ترکیب کنیم؟ · #998 آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟

## 998. Constraints — Does a foreign key create a child index automatically?

آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟

> در PostgreSQL معمولاً خیر. برای join و حذف والد Index مناسب سمت فرزند رو جدا بررسی می‌کنم. PostgreSQL برای foreign key سمت ارجاع‌دهنده به‌صورت خودکار index ایجاد نمی‌کند. index روی child برای lookup و حذف parent مفید است.

**Example** روی orders.customer_id index می‌گذارم تا بررسی حذف customer سریع‌تر باشد.

**Follow-up questions** #994 تفاوت Primary Key و Unique Constraint چیست؟ · #997 چه زمانی حذف ردیف والد را محدود کنیم؟

## 999. Normalization — What does first normal form address?

**Scenario** اطلاعات آدرس مشتری در صد ردیف خرید و نام دسته در هر محصول تکرار شده است.

First Normal Form چه مشکلی را رفع می‌کند؟

> مقادیر هر ویژگی با دامنهٔ تعریف‌شده یکتا و بدون گروه‌های تکرارشونده در یک ردیف باشن. 1NF ساختار روابط را با مقادیر تعریف‌شده در domain و بدون گروه‌های تکرارشونده منظم می‌کند. طراحی کلید و دسترسی به عناصر مهم است.

**Example** به جای ستون‌های شماره۱ و شماره۲، شماره‌های مشتری در جدول جدا ذخیره می‌شوند.

**Follow-up questions** #1000 Second Normal Form چه وابستگی‌ای را حذف می‌کند؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1000. Normalization — What does second normal form remove?

Second Normal Form چه وابستگی‌ای را حذف می‌کند؟

> وابستگی جزئی ویژگی غیرکلیدی به بخشی از کلید کاندید مرکب. در 2NF ویژگی غیرکلیدی نباید به بخشی از candidate key مرکب وابستگی داشته باشد. وابستگی‌های جزئی را جدا می‌کنم.

**Example** نام محصول در OrderItem با کلید order_id,product_id به product_id وابسته است و در Product قرار می‌گیرد.

**Follow-up questions** #999 First Normal Form چه مشکلی را رفع می‌کند؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1001. Normalization — What does third normal form target?

Third Normal Form چه چیزی را هدف قرار می‌دهد؟

> وابستگی انتقالی نامطلوب ویژگی‌های غیرکلیدی رو با جدا کردن حقایق مستقل کاهش می‌ده. 3NF وابستگی انتقالی نامناسب میان ویژگی‌های غیرکلیدی را کاهش می‌دهد و update anomaly را محدود می‌کند.

**Example** نام شهر را به‌جای تکرار در همه مشتریان، از مرجع city_id دریافت می‌کنم.

**Follow-up questions** #1000 Second Normal Form چه وابستگی‌ای را حذف می‌کند؟ · #999 First Normal Form چه مشکلی را رفع می‌کند؟

## 1002. Normalization — What is an update anomaly?

Update Anomaly چیست؟

> تغییر یک واقعیت در چند محل ممکنه بخشی رو با مقدار قدیمی باقی بگذارد. وقتی یک واقعیت در چند ردیف تکرار شود، تغییر بخشی از نسخه‌ها تناقض ایجاد می‌کند. کلید و نرمال‌سازی از آن جلوگیری می‌کند.

**Example** قیمت جاری محصول در جدول‌های متعدد کپی شده و فقط یکی به‌روز می‌شود.

**Follow-up questions** #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟ · #1003 چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟

## 1003. Normalization — When is historical duplication correct?

چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟

> وقتی مقدار زمان رخداد مثل آدرس ثبت‌شدهٔ فاکتور خود یک واقعیت مستقل است. وقتی مقدار بخشی از حقیقت تاریخی معامله است باید ثابت بماند. کپی snapshot را با معنی دامنه مدل می‌کنم.

**Example** price_at_purchase روی line item با تغییر قیمت catalog عوض نمی‌شود.

**Follow-up questions** #1002 Update Anomaly چیست؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1004. Partitioning — How does partition pruning work?

**Scenario** صدها میلیون رویداد بر اساس ماه ذخیره می‌شن و نگهداری ۹۰ روز است.

Partition Pruning چطور عمل می‌کند؟

> برنامه‌ریز یا اجراکننده با شرط سازگار با کلید، بخش‌های نامرتبط رو کنار می‌گذارد. Planner بر اساس bounds پارتیشن و predicate قابل تشخیص، پارتیشن‌های غیرمرتبط را کنار می‌گذارد. pruning می‌تواند در plan یا اجرا رخ دهد.

**Example** فیلتر تاریخ فقط پارتیشن‌های ماه‌های درخواستی را اسکن می‌کند.

**Follow-up questions** #1005 چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1005. Partitioning — Why partition by time?

چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟

> حذف بازهٔ قدیمی و خواندن بازهٔ محدود ساده‌تر می‌شه. پارتیشن زمانی pruning، retention و عملیات maintenance را برای داده‌های append-oriented آسان می‌کند. الگوی query باید با کلید هم‌سو باشد.

**Example** لاگ سه ساله بر اساس ماه تقسیم و پارتیشن منقضی حذف می‌شود.

**Follow-up questions** #1004 Partition Pruning چطور عمل می‌کند؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1006. Partitioning — What happens with too many partitions?

زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

> هزینهٔ برنامه‌ریزی، metadata و نگهداری بالا می‌رود. تعداد زیاد پارتیشن metadata، planning، indexها و maintenance را پرهزینه می‌کند. اندازه و تعداد را با workload واقعی می‌سنجم.

**Example** پارتیشن دقیقه‌ای برای جدول کم‌حجم احتمالاً هزاران جدول غیرضروری می‌سازد.

**Follow-up questions** #1005 چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟ · #1007 آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟

## 1007. Partitioning — Does partitioning spread writes across servers?

آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟

> نه. تقسیم منطقی در یک دیتابیس به‌تنهایی شاردینگ بین میزبان‌ها نیست. Partitioning معمولی PostgreSQL جدول را درون همان DB تقسیم می‌کند. پخش بار بین سرورها به sharding یا راهکار توزیع‌شده نیاز دارد.

**Example** پارتیشن ماهانه روی یک instance هنوز از همان CPU و IOPS استفاده می‌کند.

**Follow-up questions** #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟ · #1008 چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟

## 1008. Partitioning — How do you handle future timestamps?

چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟

> پارتیشن بعدی رو پیشاپیش می‌سازم و برای دادهٔ خارج محدوده مسیر و هشدار تعریف می‌کنم. پارتیشن‌های آینده را قبل از رسیدن داده ایجاد می‌کنم و با alert یا default partition خطاها را مدیریت می‌کنم.

**Example** Cron روزانه پارتیشن ماه بعد را ایجاد و ردیف‌های خارج از bounds را بررسی می‌کند.

**Follow-up questions** #1007 آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1009. Replication — Logical or physical replication?

**Scenario** خواندن گزارش از پایگاه ثانویه چند ثانیه عقب است.

تفاوت Logical Replication و Physical Replication چیست؟

> در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شن. در تکثیر منطقی می‌تونم مثلاً فقط تغییرات جدول فروش رو به سامانهٔ گزارش بفرستم. Physical replication تغییرات سطح WAL و ساختار فیزیکی را دنبال می‌کند. Logical replication امکان انتشار تغییرات جدول‌های منتخب بر اساس هویت ردیف را می‌دهد.

**Example** برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی رو بررسی می‌کنم.

**Follow-up questions** #1010 فرق Synchronous Commit و Asynchronous Commit چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1010. Replication — Synchronous or asynchronous commit?

فرق Synchronous Commit و Asynchronous Commit چیست؟

> انتظار تأیید کپی خطر از دست رفتن داده رو با هزینهٔ تأخیر و وابستگی بیشتر کم می‌کنه. Async commit replication latency کمتری دارد ولی replica ممکن است عقب باشد. synchronous طبق تنظیم سطح تأیید منتظر standby می‌ماند و availability هزینه دارد.

**Example** در failover ناگهانی replica async ممکن است آخرین تراکنش‌های primary را نداشته باشد.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1011. Replication — How do you measure replica lag?

چطور Replica Lag را اندازه بگیریم؟

> فاصلهٔ موقعیت ثبت و بازپخش رو با زمان و نرخ تغییرات کنار هم می‌بینم. اختلاف WAL LSN برای حجم عقب‌ماندگی و زمان replay برای وضعیت زمانی استفاده می‌شود. شاخص زمانی در نبود write نیاز به تفسیر دارد.

**Example** روی primary فاصله write LSN و replay LSN replica را مانیتور می‌کنم.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1010 فرق Synchronous Commit و Asynchronous Commit چیست؟

## 1012. Replication — Why can a replication slot fill disk?

چرا Replication Slot می‌تواند دیسک را پر کند؟

> مصرف‌کنندهٔ عقب‌مانده ممکنه مانع آزادسازی WAL موردنیاز شود. Slot نگهداری WAL لازم برای مصرف‌کننده را تضمین می‌کند تا زمانی که موقعیت لازم پیشرفت کند. مصرف‌کننده متوقف می‌تواند حجم دیسک را افزایش دهد.

**Example** CDC خاموش مانده و slot آن چندین GB WAL نگه داشته است.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1013. Replication — What is point-in-time recovery?

Point-in-Time Recovery چیست؟

> نسخهٔ پایه رو بازیابی و لاگ ترتیبی رو تا لحظهٔ هدف بازپخش می‌کنم. PITR با base backup و آرشیو WAL اجازه بازیابی تا زمان یا نقطه مشخص را می‌دهد. زنجیره backup باید قابل restore باشد.

**Example** برای حذف اشتباه جدول ساعت ۱۲، نسخه DB را تا لحظه قبل از حادثه بازیابی می‌کنم.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1012 چرا Replication Slot می‌تواند دیسک را پر کند؟

## 1014. Connection pooling — What is the worst-case connection demand?

**Scenario** ده پردازش API هر کدام تا ۳۰ اتصال می‌خواهند ولی سقف دیتابیس ۲۰۰ است.

بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟

> ۳۰۰ اتصال فقط برای API که از سقف اسمی هم بیشتر است. تعداد replicaها ضربدر max pool هر فرایند، به‌علاوه jobها و سرویس‌های دیگر، سقف تقریبی connectionهاست.

**Example** ۲۰ Pod با pool ده‌تایی تا ۲۰۰ connection طلب می‌کنند.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1016 چرا Connection را در finally آزاد کنیم؟

## 1015. Connection pooling — What does pool wait time reveal?

Pool Wait Time چه چیزی نشان می‌دهد؟

> زمان انتظار قبل از اجرای SQL رو نشان می‌ده و اشباع اتصال رو از کندی Query جدا می‌کنه. Pool wait زمان انتظار گرفتن connection را می‌سنجد. زیاد شدن آن ممکن است از pool کوچک یا queryهای طولانی و lock ناشی شود.

**Example** هم‌زمان با wait بالا، مدت transaction و active connections را بررسی می‌کنم.

**Follow-up questions** #1018 آیا افزایش Pool Size همیشه مفید است؟ · #1014 بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟

## 1016. Connection pooling — Why release connections in finally?

چرا Connection را در finally آزاد کنیم؟

> در مسیر خطا هم اتصال به pool برمی‌گردد و نشت تدریجی ظرفیت رخ نمی‌ده. بلوک finally در مسیر موفق و استثنا connection را به pool برمی‌گرداند. در صورت خطا transaction باید ابتدا rollback شود.

**Example** در try query اجرا می‌شود و در finally client.release فراخوانی می‌شود.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1017 Transaction Pooling چیست؟

## 1017. Connection pooling — What is transaction pooling?

Transaction Pooling چیست؟

> اتصال سرور فقط در طول تراکنش به کاربر تخصیص می‌یابد. وضعیت وابسته به نشست رو باید بررسی کرد. در transaction pooling اتصال واقعی فقط در مدت transaction به client تخصیص می‌یابد. قابلیت‌های وابسته به session نیاز به بررسی سازگاری دارند.

**Example** PgBouncer connectionهای تعداد زیادی Pod را روی تعداد کمتری connection DB multiplex می‌کند.

**Follow-up questions** #1016 چرا Connection را در finally آزاد کنیم؟ · #1018 آیا افزایش Pool Size همیشه مفید است؟

## 1018. Connection pooling — Will increasing pool size always help?

آیا افزایش Pool Size همیشه مفید است؟

> نه. در اشباع CPU یا رقابت قفل، اتصال بیشتر ممکنه throughput رو کمتر کند. Pool بزرگ‌تر اگر DB اشباع باشد context switching، lock contention و مصرف حافظه را بالا می‌برد. throughput و wait را با load test می‌سنجم.

**Example** افزایش pool از ۲۰ به ۱۰۰ باعث رشد latency بدون افزایش TPS می‌شود.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1017 Transaction Pooling چیست؟

## 1019. Document modeling — Embed or reference?

**Scenario** سبد خرید چند قلم محدود دارد ولی کاربر ممکنه میلیون‌ها رخداد داشته باشه.

برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟

> فرزند محدود با عمر و دسترسی مشترک رو توکار و مجموعهٔ بزرگ مستقل رو با مرجع مدل می‌کنم. Embed برای داده‌ای که با parent خوانده و تغییر می‌شود مناسب است، به شرط اندازه محدود. reference برای استقلال lifecycle و رابطه بزرگ کاربرد دارد.

**Example** آدرس تحویل snapshot را در order و پروفایل مشتری را جدا ذخیره می‌کنم.

**Follow-up questions** #1020 چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1020. Document modeling — Why avoid unbounded arrays?

چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟

> سند، هزینهٔ تغییر و انتقال آن دائماً رشد می‌کنه و ممکنه به سقف اندازه برسد. آرایه در حال رشد محدودیت اندازه سند، هزینه تغییر و contention ایجاد می‌کند. مدل bucket یا collection فرزند مناسب‌تر است.

**Example** هزاران پیام گفتگو را در سند واحد chat نگه نمی‌دارم و جدا صفحه‌بندی می‌کنم.

**Follow-up questions** #1019 برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1021. Document modeling — How do you prevent duplicate document keys?

چطور از کلیدهای تکراری Document جلوگیری کنیم؟

> Index یکتای مناسب دامنه رو در خود دیتابیس اعمال می‌کنم. Unique index در سطح ذخیره‌سازی race دو insert را مدیریت می‌کند. در کلید مرکب scope tenant را وارد می‌کنم.

**Example** با unique index روی tenantId و externalId پیام تکراری ثبت نمی‌شود.

**Follow-up questions** #1020 چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟ · #1022 چه زمانی Update اتمیک یک Document کافی است؟

## 1022. Document modeling — When is a single-document update enough?

چه زمانی Update اتمیک یک Document کافی است؟

> اگر تمام قاعده و شرط نسخه داخل همان سند قابل اعمال باشه. اگر تمام invariant در یک سند قرار داشته باشد، atomic update شرطی می‌تواند از transaction چندسندی بی‌نیاز باشد.

**Example** فقط وقتی stock کافی است با فیلتر stock>=qty و $inc موجودی همان سند را کم می‌کنم.

**Follow-up questions** #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟ · #1023 چرا Schema منعطف را هم اعتبارسنجی کنیم؟

## 1023. Document modeling — Why validate flexible schemas?

چرا Schema منعطف را هم اعتبارسنجی کنیم؟

> تغییر نوع بی‌خبر میان اسناد، مرتب‌سازی و تفسیر سرویس‌های قدیمی رو خراب می‌کنه. Schema validation و DTO از ناسازگاری type، فیلد ضروری و نسخه داده جلوگیری می‌کنند. تغییر schema همچنان نیاز به strategy سازگاری دارد.

**Example** ثبت سند سفارش با total رشته‌ای یا status ناشناخته رد می‌شود.

**Follow-up questions** #1022 چه زمانی Update اتمیک یک Document کافی است؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1024. Data modeling choices — OLTP or OLAP?

**Scenario** پایگاه عملیاتی سفارش زیر بار گزارش‌های سنگین چندساله کند شده است.

تفاوت OLTP و OLAP چیست؟

> ثبت یک سفارش نمونهٔ OLTP است. خواندن فروش سه سال گذشته به تفکیک شهر و ماه از جنس OLAP است. اجرای گزارش سنگین روی همان دیتابیس عملیاتی ممکنه ثبت سفارش رو کند کند. OLTP برای queryهای کوچک، write و concurrency عملیاتی بهینه است. OLAP برای scan، aggregation و تحلیل حجیم طراحی می‌شود.

**Example** سفارش در PostgreSQL ثبت و برای تحلیل فروش ماهانه به warehouse منتقل می‌شود.

**Follow-up questions** #1025 تفاوت Row Store و Column Store چیست؟ · #1026 تفاوت View و Materialized View چیست؟

## 1025. Data modeling choices — Row store or column store?

تفاوت Row Store و Column Store چیست؟

> ردیفی برای خواندن و تغییر یک موجودیت و ستونی برای تحلیل چند ستون در حجم بالا مناسبه. Row store ستون‌های یک ردیف را کنار هم نگه می‌دارد و برای lookup و update مناسب است. Column store scan و compression چند ستون را بهینه می‌کند.

**Example** گزارش جمع درآمد روی میلیاردها ردیف تنها ستون مبلغ و تاریخ را scan می‌کند.

**Follow-up questions** #1024 تفاوت OLTP و OLAP چیست؟ · #1026 تفاوت View و Materialized View چیست؟

## 1026. Data modeling choices — View or materialized view?

تفاوت View و Materialized View چیست؟

> نمای عادی تعریف پرس‌وجو است. نمای مادی‌شده نتیجه رو ذخیره می‌کنه و به تازه‌سازی نیاز دارد. View معمولی definition query است و هنگام خواندن محاسبه می‌شود. Materialized view نتیجه را ذخیره و به refresh و سیاست freshness نیاز دارد.

**Example** گزارش فروش ساعتی در materialized view cache و دوره‌ای refresh می‌شود.

**Follow-up questions** #1025 تفاوت Row Store و Column Store چیست؟ · #1027 Star Schema چیست؟

## 1027. Data modeling choices — What is a star schema?

Star Schema چیست؟

> جدول واقعیت مرکزی مثل اقلام فروش به ابعاد زمان، کالا و مشتری وصل می‌شه. Fact table رخدادهای قابل اندازه‌گیری با grain مشخص و foreign key به dimensionها را دارد. Dimension توصیف قابل فیلتر است.

**Example** fact_order_line مبلغ و تعداد و dimension_date و dimension_product اطلاعات تحلیل را فراهم می‌کنند.

**Follow-up questions** #1026 تفاوت View و Materialized View چیست؟ · #1028 چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

## 1028. Data modeling choices — How do you check reporting correctness?

چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

> تعداد و مجموع مبالغ رو برای بازهٔ بسته با پایگاه مرجع و در نظر گرفتن تأخیر انتقال تطبیق می‌دم. Grain، تعریف metric، timezone، deduplication و تطبیق با منبع اصلی را بررسی می‌کنم. تست reconciliation و داده نمونه مرزی لازم است.

**Example** جمع درآمد warehouse را پس از یکسان کردن refund و currency با دفتر مالی تطبیق می‌دهم.

**Follow-up questions** #1027 Star Schema چیست؟ · #1026 تفاوت View و Materialized View چیست؟

## 1904. What is a database Index and how does it work?

Index در Database چیست و چگونه سرعت Query را بهبود می‌دهد؟

> Index یک Data Structure کمکیه که دیتابیس برای پیدا کردن رکوردها و Rowهای مرتبط با یک Key می‌سازه. مثلاً در PostgreSQL، B-tree کلیدها رو به شکل مرتب نگه می‌داره تا Equality و Range Query بدون خواندن تمام جدول قابل اجرا باشن. Query Planner زمانی Index رو انتخاب می‌کنه که هزینه تخمینی اون نسبت به Scan جدول مناسب باشه. Index علاوه بر Storage، هزینه Insert، Update و Delete رو هم افزایش می‌ده چون باید به‌روزرسانی بشه. به همین دلیل Index رو بر اساس الگوی Query واقعی، Selectivity، Sort و حجم داده طراحی می‌کنم.

**Example** در جدول چند میلیون سفارش، کاربر معمولاً سفارش‌های خودش رو به ترتیب زمان می‌بینه. یک Composite Index روی customer_id و created_at می‌سازم تا دیتابیس ابتدا Client مربوطه رو پیدا کنه و آخرین سفارش‌ها رو بدون Sort بزرگ بخونه.

```sql
CREATE INDEX idx_orders_customer_date ON orders (customer_id, created_at DESC);
SELECT id, total FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```

**Follow-up** B-tree، Composite Index، Selectivity، Index Scan، EXPLAIN ANALYZE و Write Amplification.

**کلیدواژه‌ها** Index database index indexes indexing B-tree ایندکس ایندکس گذاری

## 1905. What is EXPLAIN in PostgreSQL and how do you read the plan?

EXPLAIN در PostgreSQL چیست و چطور Query Plan را تحلیل می‌کنید؟

> EXPLAIN برنامه اجرایی تخمینی Query رو که Optimizer انتخاب کرده نشون می‌ده. باهاش می‌فهمم دیتابیس از Seq Scan، Index Scan، Join Algorithm، Sort یا Aggregate استفاده می‌کنه و تخمین Cost، تعداد rows و عرض رکورد چقدره. cost واحد میلی‌ثانیه نیست؛ یک معیار نسبی برای مقایسه Planهاست. Plain EXPLAIN زمان واقعی اجرای Query رو نشون نمی‌ده. Plan رو از Nodeهای داخلی به سمت والد می‌خونم و بررسی می‌کنم Filter، Index Cond و تعداد ردیف تخمینی منطقی باشن.

**Example** API لیست سفارش کند شده. اول EXPLAIN روی SELECT می‌زنم تا بفهمم شرط customer_id از Index استفاده می‌کنه یا همه جدول Scan می‌شه و Sort جدا ایجاد شده.

```sql
EXPLAIN
SELECT id, total FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC LIMIT 20;
```

**Follow-up** Query Planner، estimated cost/rows، Seq Scan، Index Cond، Join Plan و EXPLAIN ANALYZE.

**کلیدواژه‌ها** EXPLAIN query plan execution plan planner cost rows اکسپلین پلن کوئری

## 1906. What is the difference between EXPLAIN and EXPLAIN ANALYZE?

EXPLAIN با EXPLAIN ANALYZE چه تفاوتی دارد و BUFFERS چه اطلاعاتی می‌دهد؟

> EXPLAIN Plan تخمینی رو ارائه می‌ده، اما EXPLAIN ANALYZE خود Query رو اجرا می‌کنه و زمان واقعی، Actual Rows و Loops هر Node رو در کنار تخمین نشون می‌ده. با BUFFERS می‌تونم میزان دسترسی به Bufferهای Cache، Read و Write رو بررسی کنم. اگر estimated rows با actual rows اختلاف زیادی داشته باشه، Statistics یا تخمین Selectivity می‌تونه مشکل داشته باشه. برای DML مثل UPDATE یا DELETE، ANALYZE واقعاً عملیات رو اجرا می‌کنه؛ پس در محیط کنترل‌شده و با توجه به Side Effect و Lock باید استفاده بشه.

**Example** اگر Index Scan تخمین ۱۰ رکورد داشته باشه ولی ۱۰۰ هزار رکورد برگردونه، Join Strategy احتمالا بر اساس Cardinality اشتباه انتخاب شده. با ANALYZE جدول، Statistics و Query Pattern رو بررسی می‌کنم.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM orders WHERE status = 'pending';
```

**Follow-up** Estimated vs Actual Rows، loops، shared hit/read، ANALYZE statistics و Query Timing.

**کلیدواژه‌ها** EXPLAIN ANALYZE BUFFERS actual rows execution time query optimization

## 1907. What is a Database Transaction?

Transaction در Database چیست و چه زمانی باید استفاده شود؟

> Transaction مجموعه‌ای از عملیات دیتابیسه که یک واحد منطقی کار رو تشکیل می‌ده. تغییرات داخل Transaction با COMMIT نهایی می‌شن و در صورت خطا می‌تونم با ROLLBACK اون‌ها رو برگردونم. Transaction بر اساس ACID کمک می‌کنه چند عملیات مرتبط مثل تغییر موجودی و ثبت سفارش به شکلی سازگار انجام بشن. Isolation Level تعیین می‌کنه همزمانی چند Transaction چه اثری روی مشاهده و تغییر داده داره. Transaction رو تا حد لازم کوتاه نگه می‌دارم تا Lock و Connection طولانی اشغال نشه.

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

**کلیدواژه‌ها** transaction database transaction BEGIN COMMIT ROLLBACK تراکنش

## 1908. What is ACID in database transactions?

ACID چیست و چهار خاصیت Atomicity، Consistency، Isolation و Durability چه مفهومی دارند؟

> ACID مجموعه‌ای از تضمین‌های Transaction دیتابیسه. Atomicity یعنی واحد منطقی عملیات یا به‌طور کامل Commit یا Rollback بشه. Consistency یعنی Transaction معتبر باید داده رو با Constraintها و Invariantهای تعریف‌شده سازگار نگه داره. Isolation مشخص می‌کنه Transactionهای concurrent تا چه حد روی مشاهده و نتیجه هم اثر می‌ذارن. Durability یعنی تغییر Commitشده طبق تضمین Storage/Configuration بعد از خرابی قابل بازیابی باشه. ACID به‌تنهایی همه قوانین تجاری رو تشخیص نمی‌ده؛ Application و Schema باید اون Invariantها رو درست بیان کنن.

**Example** در انتقال بانکی، برداشت و واریز Atomic هستن، موجودی نامعتبر نباید ثبت بشه، دو انتقال همزمان نباید یک مبلغ واحد رو دوبار خرج کنن و بعد از Commit تراکنش با WAL و Storage معتبر قابل بازیابی هست. سطح Isolation و Locking رو با توجه به قانون حساب انتخاب می‌کنم.

**Follow-up** Atomicity، ACID Consistency vs CAP Consistency، Isolation Level، WAL، fsync و Ledger Invariant.

**کلیدواژه‌ها** ACID atomicity consistency isolation durability transaction

## 1909. What is a Transaction Isolation Level?

Isolation Level چیست و چرا در Transactionهای همزمان اهمیت دارد؟

> Isolation Level مشخص می‌کنه عملیات چند Transaction همزمان چه تغییراتی از هم می‌بینن و چه نوع Anomalyهایی ممکنه رخ بده. SQL Standard چهار سطح Read Uncommitted، Read Committed، Repeatable Read و Serializable تعریف کرده. در PostgreSQL، Read Uncommitted مثل Read Committed رفتار می‌کنه، Repeatable Read از Snapshot ثابت استفاده و Phantom Read معمول رو هم جلوگیری می‌کنه، و Serializable جلوی نتیجه ناسازگار با اجرای ترتیبی رو می‌گیره یا یکی از Transactionها رو Abort می‌کنه. Isolation قوی‌تر می‌تونه Contention یا Retry بیشتری همراه داشته باشه.

**Example** برای Queryهای عادی سفارش Read Committed می‌تونه مناسب باشه. برای گزارش چند Query که باید Snapshot سازگار ببینن Repeatable Read و برای Rule چند رکوردی حساس Serializable یا Locking مناسب رو بررسی می‌کنم. خطای Serialization با retry کل Transaction مدیریت می‌شه.

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT SUM(balance) FROM accounts WHERE customer_id = 42;
-- Business-rule checks and corresponding writes belong in this transaction.
COMMIT;
```

**Follow-up** Dirty Read، Non-repeatable Read، Phantom Read، Write Skew، MVCC و SQLSTATE 40001.

**کلیدواژه‌ها** isolation level transaction isolation read uncommitted read committed repeatable read serializable ایزولیشن

## 1910. What is a database Lock and how does it work?

Lock در Database چیست و چرا برای کنترل Concurrency استفاده می‌شود؟

> Lock یک Mechanism هماهنگی دسترسی همزمان به Resource دیتابیسه که عملیات ناسازگار رو مجبور به انتظار یا Failure کنترل‌شده می‌کنه. در PostgreSQL Lockهایی در سطح Table، Row و Advisory وجود دارن و سازگاری Modeها اهمیت داره. عملیات SQL معمولاً خودش Lock مناسب می‌گیره. برای جلوگیری از تغییر همزمان یک رکورد قبل از تصمیم‌گیری می‌تونم از SELECT FOR UPDATE استفاده کنم. Lockهای طولانی مدت Throughput رو پایین میارن و گرفتن چند Lock بدون ترتیب ثابت می‌تونه Deadlock بسازه. MVCC اجازه می‌ده Readهای معمول در بسیاری از موارد با Write همزمان پیش برن.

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

**کلیدواژه‌ها** lock database locking row lock table lock FOR UPDATE قفل دیتابیس

## 1911. What is a database Deadlock and how do you prevent it?

Deadlock در Database چیست و چه زمانی اتفاق می‌افتد؟

> Deadlock وقتی ایجاد می‌شه که چند Transaction به شکل چرخه‌ای منتظر Lockهای همدیگه بمونن و هیچ‌کدوم نتونه ادامه بده. مثلاً A یک Row رو قفل کرده و منتظر Row دوم B هست، در حالی که B منتظر Lock اولیه A هست. PostgreSQL چرخه رو تشخیص می‌ده و یکی از Transactionها رو با خطای 40P01 Abort می‌کنه. راهکار من گرفتن Lockها با ترتیب ثابت، کوتاه نگه داشتن Transaction، حذف I/O خارجی و Retry محدود کل Transaction با Backoff هست. Lock Wait عادی ممکنه با Commit طرف مقابل حل بشه و لزوماً Deadlock نیست.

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

**کلیدواژه‌ها** deadlock database dead lock 40P01 wait for graph بن بست ددلاک

## 1912. What is MVCC (Multi-Version Concurrency Control)?

MVCC چیست و چگونه Read و Write همزمان را مدیریت می‌کند؟

> MVCC به دیتابیس اجازه می‌ده چند نسخه از داده رو برای Transactionهای همزمان مدیریت کنه. وقتی یک Row Update می‌شه در PostgreSQL معمولاً یک Tuple Version جدید ساخته می‌شه و نسخه قبلی تا وقتی هنوز برای Snapshotی لازم باشه باقی می‌مونه. هر Transaction طبق Snapshot و Isolation Level نسخه قابل مشاهده رو می‌خونه. بنابراین یک SELECT معمولی در بسیاری از موارد منتظر UPDATE همزمان همون Row نمی‌مونه و نسخه Commitشده قابل مشاهده رو دریافت می‌کنه. Writeهای متعارض همچنان به Lock و Concurrency Control نیاز دارن. نسخه‌های غیرقابل استفاده با VACUUM پاکسازی یا قابل استفاده مجدد می‌شن.

**Example** Transaction A در حال خواندن قیمت کالا هست و Transaction B قیمت رو Update و Commit می‌کنه. در Read Committed، SELECT بعدی A ممکنه قیمت جدید رو ببینه. در Repeatable Read، A معمولاً Snapshot قبلی رو برای کل Transaction حفظ می‌کنه.

**Follow-up** Snapshot Visibility، Tuple Version، xmin/xmax، VACUUM، Isolation Level و Dead Tuple.

**کلیدواژه‌ها** MVCC multi version concurrency control snapshot tuple version vacuum

## 1913. What is Database Replication?

Replication در Database چیست و چه کاربردی دارد؟

> Replication نگه‌داری نسخه‌های داده در چند Node هست. در معماری Primary/Replica، Write معمولاً روی Primary انجام می‌شه و تغییرات به Replicaها منتقل می‌شن. در PostgreSQL، Physical Replication از WAL برای بازپخش تغییرها استفاده می‌کنه و Logical Replication تغییرات منطقی جدول‌های انتخابی رو منتقل می‌کنه. Replication می‌تونه ظرفیت Read و Availability رو بهتر کنه، اما Write Scaling مستقیم فراهم نمی‌کنه. Replication Lag و Failover باید بر اساس RPO، RTO و Consistency موردنیاز طراحی بشن.

**Example** API ثبت سفارش از Primary برای Write استفاده می‌کنه. گزارش‌های قدیمی رو از Read Replica می‌خونم و برای نمایش سفارش تازه بعد از ثبت، تا وقتی Replica به نسخه معتبر نرسیده از Primary استفاده می‌کنم.

**Follow-up** Primary/Standby، Physical/Logical Replication، WAL، Replication Lag، Failover و Read-your-writes.

**کلیدواژه‌ها** replication database replica primary standby read replica WAL ریپلیکا تکثیر

## 1914. What is Database Sharding?

Sharding در Database چیست و چرا برای Scaling استفاده می‌شود؟

> Sharding تقسیم افقی داده‌ها بین چند Database یا Node مستقل بر اساس Shard Key هست. هر Shard فقط بخشی از داده اصلی رو نگه می‌داره و Router یا Application مشخص می‌کنه Query باید به کدوم Shard بره. به این شکل Storage و Write Load می‌تونه بین چند Node تقسیم بشه. انتخاب کلید مناسب خیلی مهمه تا Hot Shard ایجاد نشه و Queryهای پرتکرار به همه Shardها Fan-out نشن. هزینه Cross-shard Join، Transaction، Global Uniqueness و Rebalancing باعث می‌شه قبل از Sharding به Index، Pooling، Partitioning و معماری فعلی نگاه کنم.

**Example** در SaaS، اگر Queryها بیشتر بر اساس tenantId باشن، Mapping tenant به Shard رو تعریف می‌کنم. هر Tenant تمام Orderهایش رو در Shard مشخص داره، ولی Tenant بسیار بزرگ ممکنه به Shard اختصاصی یا طراحی کلید دقیق‌تر نیاز داشته باشه.

**Follow-up** Shard Key، Hash/Range Sharding، Consistent Hashing، Hot Shard، Cross-shard Query و Rebalancing.

**کلیدواژه‌ها** sharding database shard shard key horizontal partitioning write scaling شاردینگ

## 1915. What is Database Partitioning in PostgreSQL?

Partitioning در Database چیست و چگونه با Partition Pruning کار می‌کند؟

> Partitioning یک جدول منطقی بزرگ رو به Partitionهای فیزیکی کوچک‌تر بر اساس یک Partition Key تقسیم می‌کنه. PostgreSQL از Range، List و Hash Partitioning پشتیبانی می‌کنه. Application می‌تونه همچنان از Parent Table Query بگیره و Planner با Partition Pruning بخش‌های نامرتبط رو کنار بذاره. برای جدول‌های حجیم مدیریت Retention، Maintenance و دسترسی به بازه خاص راحت‌تر می‌شه. Partitioning محلی PostgreSQL لزوماً داده رو بین سرورهای مستقل توزیع نمی‌کنه و جایگزین Index مناسب نیست.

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

**کلیدواژه‌ها** partitioning database partition table partition pruning پارتیشن بندی

## 1916. What are clustered and non-clustered indexes?

تفاوت Clustered Index و Non-clustered Index چیست و PostgreSQL چگونه عمل می‌کند؟

> Clustered Index در Engineهایی که این مدل رو دارن، ترتیب یا ساختار اصلی ذخیره Rowها رو بر اساس Key تعیین می‌کنه؛ Secondary/Non-clustered Index ساختار کمکی جدا برای پیدا کردن رکوردهاست. رفتار دقیق به Engine بستگی داره. PostgreSQL معمولاً Table رو به صورت Heap ذخیره و Index رو جدا نگه می‌داره؛ Primary Key خودکار ترتیب فیزیکی دائمی ایجاد نمی‌کنه. دستور CLUSTER می‌تونه یک بار جدول رو بر اساس Index بازنویسی و مرتب کنه، ولی تغییرات بعدی اون ترتیب رو به شکل خودکار حفظ نمی‌کنن.

**Example** اگر گزارش‌های Range زمان روی جدول Events پرتکرارن، ابتدا Index و EXPLAIN بررسی می‌کنم. CLUSTER عملیات بازنویسی و Lock قابل توجه داره و باید با حجم داده و برنامه Maintenance سازگار باشه.

**Follow-up** Heap Storage، Index Tuple، CLUSTER، Correlation، B-tree و Range Query.

**کلیدواژه‌ها** clustered index non clustered index PostgreSQL CLUSTER heap primary key

## 1917. What is a Composite Index and how do you choose column order?

Composite Index چیست و ترتیب ستون‌های آن چه اهمیتی دارد؟

> Composite Index روی بیش از یک ستون ساخته می‌شه و ترتیب Keyها روی نحوه جستجو و Sort اثر داره. برای B-tree معمولاً Equality روی ستون‌های ابتدایی و Range روی ستون بعدی کمک می‌کنه محدوده Scan محدود بشه. بعضی Planها می‌تونن از ستون‌های بعدی هم استفاده کنن، ولی نباید فرض کنم Index با هر ترتیب برای همه Queryها کارایی یکسانی داره. ترتیب ستون‌ها رو با Queryهای پرتکرار، شرط‌ها، ORDER BY و Selectivity انتخاب می‌کنم و EXPLAIN بررسی می‌کنم.

**Example** اگر API بیشتر با tenant_id و status فیلتر و بر اساس created_at مرتب می‌کنه، (tenant_id,status,created_at DESC) می‌تونه مناسب باشه. اگر Query عادی فقط tenant_id و تاریخ داره، Index متفاوت یا حذف status از Key باید Benchmark بشه.

```sql
CREATE INDEX idx_orders_tenant_status_date
ON orders (tenant_id, status, created_at DESC);
EXPLAIN SELECT * FROM orders
WHERE tenant_id = 42 AND status = 'paid'
ORDER BY created_at DESC LIMIT 50;
```

**Follow-up** Leftmost Key، Equality/Range، Index Skip Scan وابسته به Version، Covering Index و Selectivity.

**کلیدواژه‌ها** composite index multicolumn index column order leftmost prefix ایندکس ترکیبی

## 1918. How do B-tree, Hash, GIN, GiST and BRIN indexes differ in PostgreSQL?

تفاوت Indexهای B-tree، Hash، GIN، GiST و BRIN در PostgreSQL چیست؟

> B-tree انتخاب پیش‌فرض PostgreSQL و مناسب Equality، Range و مرتب‌سازی داده قابل ترتیب هست. Hash برای Equality کاربرد داره. GIN یک Inverted Index مفید برای جستجوی محتوا و برخی Operatorهای JSONB، Array و Full Text Search هست. GiST ساختار Generalized برای Operator Classهای خاص مثل Range و داده مکانی فراهم می‌کنه. BRIN اطلاعات خلاصه Block Rangeها رو نگه می‌داره و برای جدول‌های بسیار بزرگ با Correlation فیزیکی خوب مثل Events مرتب‌شده بر اساس زمان کم‌حجم و مفیده. Operator مورد استفاده و هزینه Write رو بررسی می‌کنم.

**Example** برای email از B-tree، برای JSONB attributes و Full Text از GIN، برای Range زمانی رزرو با Operatorهای مناسب از GiST و جدول Log بزرگ زمان‌محور از BRIN استفاده می‌کنم.

```sql
CREATE INDEX idx_users_email ON users USING btree (email);
CREATE INDEX idx_products_attributes ON products USING gin (attributes);
CREATE INDEX idx_events_created ON events USING brin (created_at);
```

**Follow-up** Operator Class، btree/hash/GIN/GiST/BRIN، Index Size، Visibility و Query Plan.

**کلیدواژه‌ها** PostgreSQL index types B-tree Hash GIN GiST BRIN inverted index

## 1919. What is the difference between Seq Scan, Index Scan and Index Only Scan?

تفاوت Seq Scan، Index Scan و Index Only Scan در Query Plan چیست؟

> Seq Scan داده‌های جدول رو به‌صورت متوالی بررسی می‌کنه و وقتی بخش بزرگی از جدول لازم باشه یا جدول کوچیک باشه می‌تونه ارزان‌تر از Index باشه. Index Scan ابتدا Index رو می‌خونه و بعد Row مربوطه رو از Heap دریافت می‌کنه. Index Only Scan وقتی ممکنه که داده موردنیاز در Index موجود باشه و وضعیت Visible بودن Row طبق Visibility Map اجازه بده بدون Heap Fetch اضافی نتیجه رو برگردونه. صرف وجود Index به معنی استفاده همیشگی از اون نیست.

**Example** Query گرفتن ۲۰ سفارش یک مشتری از Index استفاده می‌کنه. یک گزارش که تقریباً تمام سفارش‌ها رو می‌خواد ممکنه Seq Scan داشته باشه. با Index شامل ستون خروجی و Vacuum مناسب، Query بعضی فیلدهای محدود می‌تونه Index Only Scan بگیره.

```sql
CREATE INDEX idx_orders_customer_cover
ON orders (customer_id) INCLUDE (id, total);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total FROM orders WHERE customer_id = 42;
```

**Follow-up** Bitmap Heap Scan، Covering Index، INCLUDE، Visibility Map و Heap Fetches.

**کلیدواژه‌ها** seq scan index scan index only scan bitmap heap scan explain

## 1920. How do you read actual rows, estimated rows, loops and cost in EXPLAIN ANALYZE?

در EXPLAIN ANALYZE، cost، rows، actual rows و loops چه مفهومی دارند؟

> cost شامل Startup و Total Cost تخمینی Optimizer هست و زمان واقعی نیست. rows تخمین تعداد رکورد خروجی Nodeه. actual rows رفتار واقعی و loops تعداد اجراهای Node در Plan رو نشون می‌ده. در Nodeهایی که چند بار اجرا می‌شن، مقادیر زمان و rows واقعی معمولاً میانگین هر اجرا گزارش می‌شن، پس برای برآورد کلی باید loops رو هم لحاظ کنم. اختلاف شدید estimated و actual ممکنه به Statistics نامناسب، توزیع نامتوازن یا Correlation داده مربوط باشه و Join اشتباه ایجاد کنه.

**Example** در Nested Loop بیرونی ۱۰۰۰ Order وجود داره و Node داخلی برای هر Order اجرا می‌شه. اگر actual time داخلی کم ولی loops=1000 باشه، هزینه کلی می‌تونه زیاد بشه. با Join یا Index مناسب و اصلاح Cardinality Plan رو دوباره بررسی می‌کنم.

**Follow-up** EXPLAIN ANALYZE، Cardinality Estimation، ANALYZE، Nested Loop، Buffers و Join Spill.

**کلیدواژه‌ها** explain cost startup total estimated rows actual rows loops query plan

## 1921. What is Atomicity in ACID?

Atomicity در ACID چیست و چگونه از داده ناقص جلوگیری می‌کند؟

> Atomicity یعنی مجموعه عملیات مربوط به یک Transaction به عنوان یک واحد در نظر گرفته بشه. اگر Transaction موفق بشه، تغییرهای مرتبط Commit می‌شن و اگر خطایی رخ بده و Transaction Rollback بشه، اثر تغییرهای دیتابیسی اون واحد نباید به صورت ناقص باقی بمونه. این تضمین روی Boundary Transaction تعریف می‌شه؛ مثلاً ارسال ایمیل یا Charge در API خارجی با ROLLBACK دیتابیس خودکار معکوس نمی‌شه. برای اون موارد به الگوی Outbox، Saga یا Compensation نیاز دارم.

**Example** ایجاد Payment Record و Ledger Entry باید در یک Transaction انجام بشن. اگر INSERT دوم به دلیل Constraint خطا بده، ایجاد Payment Record هم Rollback می‌شه.

```sql
BEGIN;
INSERT INTO payments (id, amount) VALUES (1001, 50000);
INSERT INTO ledger_entries (payment_id, amount) VALUES (1001, 50000);
COMMIT;
-- On failure, the caller issues ROLLBACK.
```

**Follow-up** Rollback، Commit، Savepoint، Transactional Outbox و Distributed Transactions.

**کلیدواژه‌ها** atomicity ACID all or nothing transaction rollback اتمیک

## 1922. What is Consistency in ACID?

Consistency در ACID چیست و چه تفاوتی با Consistency در CAP دارد؟

> Consistency در ACID یعنی Transaction درست، داده رو از وضعیت معتبر به وضعیت معتبر دیگه می‌بره و Invariantها و Constraintهای تعریف‌شده رو حفظ می‌کنه. دیتابیس می‌تونه UNIQUE، FOREIGN KEY و CHECK رو enforce کنه، ولی بعضی قواعد تجاری نیاز به Logic، Transaction Isolation یا Locking درست دارن. Consistency در CAP معمولاً به مشاهده یک وضعیت سازگار با یک Copy واحد و آخرین عملیات معتبر در سیستم توزیع‌شده مربوط می‌شه. یکی صحت Data State بر اساس قواعد رو بیان می‌کنه و دیگری مدل مشاهده عملیات توزیع‌شده رو.

**Example** موجودی انبار نباید منفی بشه، پس CHECK و UPDATE شرطی استفاده می‌کنم. مجموع Debit و Credit Ledger یک Transaction هم باید با قانون حسابداری سازگار باشه و این Invariant در Application و DB طبق طراحی تضمین می‌شه.

```sql
ALTER TABLE inventory ADD CONSTRAINT available_nonnegative CHECK (available >= 0);
ALTER TABLE inventory ALTER COLUMN available SET NOT NULL;
```

**Follow-up** Integrity Constraints، ACID vs CAP، Domain Invariants، Isolation و Valid State.

**کلیدواژه‌ها** ACID consistency constraint invariant consistency CAP data integrity

## 1923. What is Isolation in ACID?

Isolation در ACID چیست و چه ارتباطی با اجرای همزمان دارد؟

> Isolation رفتار Transactionهای concurrent رو کنترل می‌کنه تا تغییرهای همزمان داده نتیجه نامعتبر ایجاد نکنن. بسته به Isolation Level، هر Transaction قواعد مشاهده داده و تعارض Write متفاوتی داره. در PostgreSQL، MVCC امکان خواندن Snapshot و Lockها هماهنگی Writeهای ناسازگار رو فراهم می‌کنن. Serializable تضمین قوی‌تری درباره هم‌ارزی نتیجه با اجرای ترتیبی می‌ده، ولی ممکنه Transaction نیاز به Retry داشته باشه. در برنامه باید سطح مناسب با Invariant و نحوه دسترسی داده انتخاب بشه.

**Example** دو درخواست برای موجودی ۱ همزمان می‌رسن. اگر صرفاً مقدار رو بخونن و بعد blind update کنن، ممکنه هر دو سفارش تأیید بشن. Conditional UPDATE یا Lock و Transaction مناسب اجازه تغییر معتبر رو فقط به یکی می‌ده.

**Follow-up** Isolation Level، MVCC، Lost Update، Write Skew، Row Lock و Serializable.

**کلیدواژه‌ها** ACID isolation concurrent transactions anomaly locking

## 1924. What is Durability in ACID and what role does WAL play?

Durability در ACID چیست و Write-Ahead Log چه نقشی دارد؟

> Durability یعنی بعد از تأیید Commit، تغییر طبق تضمین دیتابیس و تنظیمات Storage نباید با خرابی عادی از بین بره و Recovery بتونه اون رو حفظ کنه. PostgreSQL قبل از نیاز به نوشتن Data Page مربوطه، تغییر رو در WAL ثبت می‌کنه. در تنظیمات پایدار معمول، تأیید Commit با Flush مناسب WAL هماهنگه و بعد از Crash از WAL برای Recovery استفاده می‌شه. تنظیماتی مثل synchronous_commit و fsync روی سطح تضمین و Latency اثر دارن. Backup و Replication برای سناریوهای خرابی وسیع و RPO/RTO جدا طراحی می‌شن.

**Example** اگر API پرداخت پاسخ موفق پس از Commit دریافت کرد و Process DB بعدش Crash شد، WAL پایدار اجازه بازگرداندن تغییر Commitشده رو می‌ده. برای از دست رفتن ماشین Primary هم Replica و Backup مستقل طبق RPO نیاز هست.

**Follow-up** WAL، fsync، synchronous_commit، Crash Recovery، Checkpoint و RPO.

**کلیدواژه‌ها** ACID durability WAL write ahead log fsync commit recovery

## 1925. How do the four normal transaction isolation levels compare in PostgreSQL?

چهار سطح Isolation Level در PostgreSQL از نظر Dirty Read، Non-repeatable Read و Phantom چه تفاوتی دارند؟

> در SQL Standard، Read Uncommitted ضعیف‌ترین سطحه و Dirty Read می‌تونه رخ بده. PostgreSQL اون رو مثل Read Committed پیاده می‌کنه. Read Committed در هر Statement Snapshot جدید از داده Commitشده می‌گیره، پس Non-repeatable Read و Phantom بین Statementها ممکنن. Repeatable Read Snapshot ثابت Transaction داره و در PostgreSQL Phantom معمول هم رخ نمی‌ده، اما Anomalyهایی مثل Write Skew ممکنن باقی بمونن. Serializable تعارض‌های Serialization رو تشخیص می‌ده تا نتیجه Commitها با یک اجرای سری معتبر سازگار باشه. برای Repeatable Read/Serializable باید انتظار Serialization Failure و Retry کل Transaction رو داشته باشم.

**Example** برای موجودی حساب، خواندن ساده به شکل SELECT و بعد UPDATE مقدار محاسبه‌شده در Application ممکنه تحت Read Committed دچار Lost Update بشه. از UPDATE اتمیک، Row Lock یا Isolation مناسب استفاده می‌کنم و نتیجه همزمانی رو با دو Connection واقعی تست می‌کنم.

**Follow-up** SQL standard vs PostgreSQL، Dirty Read، Non-repeatable Read، Phantom، Write Skew و Serialization Failure.

**کلیدواژه‌ها** four isolation levels read uncommitted read committed repeatable read serializable PostgreSQL comparison

## 1926. What is the Read Committed isolation level?

Read Committed چیست و چه Anomalyهایی در آن ممکن است رخ دهند؟

> Read Committed سطح پیش‌فرض معمول PostgreSQL هست. هر Statement داده Commitشده تا زمان شروع خود Statement و تغییرهای خودش رو می‌بینه. اگر دو SELECT در یک Transaction اجرا بشن و بین اون‌ها Transaction دیگه Commit کنه، خروجی SELECT دوم ممکنه تغییر کنه. Dirty Read رخ نمی‌ده، اما Non-repeatable Read و Phantom ممکنن. برای Read-modify-write حساس از UPDATE شرطی، Row Lock یا Isolation قوی‌تر استفاده می‌کنم.

**Example** Transaction A موجودی رو ۱۰۰ می‌خونه. B اون رو به ۸۰ تغییر می‌ده و Commit می‌کنه. SELECT بعدی A در Read Committed می‌تونه ۸۰ ببینه، حتی اگر A هنوز Commit نکرده باشه.

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
SELECT balance FROM accounts WHERE id = 1;
-- Another session updates the balance and commits.
SELECT balance FROM accounts WHERE id = 1;
COMMIT;
```

**Follow-up** Statement Snapshot، Non-repeatable Read، Conditional UPDATE، SELECT FOR UPDATE و Read Uncommitted.

**کلیدواژه‌ها** read committed isolation level statement snapshot PostgreSQL

## 1927. What is the Repeatable Read isolation level in PostgreSQL?

Repeatable Read در PostgreSQL چیست و چه تفاوتی با Read Committed دارد؟

> Repeatable Read در PostgreSQL یک Snapshot باثبات از شروع اولین Statement مربوط به داده Transaction فراهم می‌کنه. Queryهای بعدی تغییرهای Commitشده Transactionهای دیگری که بعد از Snapshot رخ دادن رو نمی‌بینن، البته تغییرهای خود Transaction قابل مشاهده‌ن. بنابراین Non-repeatable Read و Phantom معمول در این پیاده‌سازی جلوگیری می‌شن. اما یک Rule چندرکوردی ممکنه با Write Skew نقض بشه، چون دو Transaction رکوردهای متفاوت رو تغییر می‌دن. Update متعارض یا شرایط مشخص می‌تونه Serialization Failure ایجاد کنه.

**Example** برای گزارش چندمرحله‌ای فروش، جمع سفارش‌ها و جمع پرداخت رو در یک Repeatable Read Transaction می‌خونم تا Query دوم با تغییرهای Commitشده بین دو Statement ناسازگار نشه.

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT COUNT(*) FROM orders WHERE status = 'paid';
SELECT SUM(amount) FROM payments WHERE status = 'settled';
COMMIT;
```

**Follow-up** Snapshot Isolation، Phantom Read، Write Skew، Long Transaction و 40001.

**کلیدواژه‌ها** repeatable read isolation snapshot PostgreSQL phantom write skew

## 1928. What is the Serializable isolation level?

Serializable Isolation Level چیست و PostgreSQL چگونه آن را پیاده‌سازی می‌کند؟

> Serializable قوی‌ترین سطح Isolation SQL هست. نتیجه Transactionهای موفق باید معادل یک ترتیب اجرای منطقی یکی پس از دیگری باشه، حتی اگر عملاً concurrent اجرا شده باشن. PostgreSQL با Serializable Snapshot Isolation و تشخیص رابطه‌های تعارض، می‌تونه Transaction ناسازگار رو Abort کنه. لازم نیست همه Transactionها حتماً یکی‌یکی اجرا بشن. Application باید خطای Serialization Failure با SQLSTATE 40001 رو با Retry کامل Transaction از ابتدا مدیریت کنه. برای Side Effect خارجی هم Idempotency جدا لازمه.

**Example** قانون سیستم اینه که همیشه حداقل یک پزشک در شیفت باشه. دو Transaction همزمان هر کدوم یک پزشک رو غیر فعال می‌کنن؛ هر کدوم Snapshot دارای دو پزشک رو می‌بینن. Serializable می‌تونه یکی رو Abort کنه تا Rule بعد Retry مجدداً بررسی بشه.

**Follow-up** SSI، 40001، Write Skew، Predicate Locks، Retry Budget و Transaction Boundary.

**کلیدواژه‌ها** serializable isolation level SSI serialization failure 40001

## 1929. What is the difference between Optimistic and Pessimistic Locking?

تفاوت Optimistic Locking و Pessimistic Locking چیست و کدام را انتخاب می‌کنید؟

> Pessimistic Locking از ابتدا Resource موردنیاز رو با Lock کنترل می‌کنه تا تغییرهای ناسازگار منتظر بمونن. برای رکورد حساس با Conflict زیاد و Transaction کوتاه کاربرد داره. Optimistic Concurrency Control فرض می‌کنه Conflict کم رخ می‌ده و زمان Write با Version یا شرط قبلی اعتبار داده رو بررسی می‌کنه. اگر Version عوض شده باشه، Request شکست می‌خوره یا طبق قرارداد Retry می‌شه. Pessimistic Wait و احتمال Deadlock داره و Optimistic ممکنه زیر Contention بالا Retry زیادی ایجاد کنه.

**Example** برای ویرایش پروفایل کاربر Optimistic Lock با version انتخاب می‌کنم تا تغییر همزمان بی‌صدا حذف نشه. برای تخصیص آخرین بلیت، Conditional UPDATE یا SELECT FOR UPDATE در Transaction کوتاه مناسب‌تره.

```sql
UPDATE orders SET status = 'confirmed', version = version + 1
WHERE id = 42 AND version = 3 AND status = 'pending'
RETURNING id, version;
```

**Follow-up** Version Column، Compare-and-set، SELECT FOR UPDATE، Lost Update، Lock Wait و Retry.

**کلیدواژه‌ها** optimistic locking pessimistic locking optimistic concurrency version column lock

## 1930. How do Row-level, Table-level and Advisory locks differ in PostgreSQL?

تفاوت Row-level Lock، Table-level Lock و Advisory Lock در PostgreSQL چیست؟

> Row-level Lock روی Rowهای مشخص برای جلوگیری از تغییر یا Lock معارض استفاده می‌شه و SELECT معمولی تحت MVCC معمولاً با اون Block نمی‌شه. Table-level Lock سطح کل جدول رو با Modeهای سازگاری متفاوت مدیریت می‌کنه؛ حتی Queryهای معمول Lock جدولی مناسب می‌گیرن، اما همه Modeها Exclusive نیستن. Advisory Lock یک Lock روی شناسه منطقی تعریف‌شده توسط Application هست و فقط Clientهایی که همون قرارداد رو رعایت کنن هماهنگ می‌کنه. برای حفاظت Invariant داده، Constraint و Transaction واقعی همچنان مهمن.

**Example** برای رزرو یک Order Row از FOR UPDATE استفاده می‌کنم. برای بعضی DDLهای Maintenance ممکنه Access Exclusive Lock لازم بشه. برای جلوگیری از اجرای همزمان Job ماهانه می‌تونم pg_try_advisory_xact_lock روی Key قراردادی داشته باشم و نتیجه true/false رو بررسی کنم.

```sql
BEGIN;
SELECT pg_try_advisory_xact_lock(202701);
-- Run the short coordinated DB operation only if the result is true.
COMMIT;
```

**Follow-up** Lock Modes، Access Share/Exclusive، Advisory Session vs Transaction Lock، MVCC و Lock Compatibility.

**کلیدواژه‌ها** row level lock table level lock advisory lock PostgreSQL pg_locks

## 1931. What do SELECT FOR UPDATE, NOWAIT and SKIP LOCKED do?

SELECT FOR UPDATE، NOWAIT و SKIP LOCKED چه کاری انجام می‌دهند؟

> FOR UPDATE Rowهای انتخاب‌شده رو تا پایان Transaction برای عملیات معارض قفل می‌کنه. رفتار عادی اینه که اگر Row تحت Lock معارض باشه Statement منتظر می‌مونه. NOWAIT برای Row Lock اجازه نمی‌ده منتظر بمونه و در صورت عدم امکان Lock خطا می‌ده. SKIP LOCKED Rowهای قفل‌شده رو کنار می‌ذاره و بقیه رو برمی‌گردونه. این رفتار برای Queue-like Tables و چند Worker مفیده، ولی برای Queryهایی که دید کامل و سازگار از همه Rowها لازم دارن مناسب نیست.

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

**کلیدواژه‌ها** SELECT FOR UPDATE NOWAIT SKIP LOCKED row locking job queue

## 1932. How do you investigate lock waits and deadlocks in PostgreSQL?

چطور Lock Wait و Deadlock در PostgreSQL را عیب‌یابی می‌کنید؟

> ابتدا از pg_stat_activity وضعیت Query، زمان Transaction، wait_event و blockerهای واقعی رو پیدا می‌کنم و برای جزئیات Mode و Resource از pg_locks استفاده می‌کنم. Deadlock Log و SQLSTATE 40P01 نشون می‌ده دیتابیس چرخه انتظار رو تشخیص داده. باید Queryهای درگیر و ترتیب Lock کردن Rowها رو بررسی کنم و اثر Transactionهای Idle رو هم ببینم. قبل از Cancel یا Terminate یک Session، Impact عملیات و مالک Transaction رو مشخص می‌کنم. بهبود اصلی کوتاه کردن Transaction و ترتیب ثابت Lockهاست؛ افزایش Timeout درمان Deadlock نیست.

**Example** در ساعات پرترافیک تعداد Payment Requestهای معطل زیاد شده. مشخص می‌شه Transaction قدیمی قبل از Commit منتظر سرویس خارجی بوده و چند حساب رو قفل نگه داشته. Network Call رو خارج Transaction طراحی می‌کنم و Test concurrent می‌نویسم.

```sql
SELECT pid, state, wait_event_type, wait_event,
       pg_blocking_pids(pid) AS blockers,
       now() - xact_start AS transaction_age
FROM pg_stat_activity
WHERE wait_event_type = 'Lock';
```

**Follow-up** pg_locks، pg_stat_activity، pg_blocking_pids، lock_timeout، deadlock_timeout و Retry.

**کلیدواژه‌ها** PostgreSQL deadlock lock monitoring pg_locks pg_stat_activity pg_blocking_pids

## 1933. How does VACUUM relate to MVCC in PostgreSQL?

VACUUM چیست و چرا MVCC به آن نیاز دارد؟

> PostgreSQL به دلیل MVCC نسخه‌های قدیمی Rowهای Update/Deleteشده رو تا زمانی که Snapshotها بهشون نیاز دارن نگه می‌داره. وقتی نسخه برای هیچ Transaction قابل مشاهده‌ای لازم نباشه، VACUUM اون فضا رو برای استفاده مجدد داخل جدول آماده می‌کنه، Visibility Map رو بهبود می‌ده و در مدیریت Transaction ID Wraparound نقش داره. VACUUM معمولی لزوماً فایل جدول رو کوچک نمی‌کنه؛ VACUUM FULL جدول رو بازنویسی و Lock قوی می‌گیره. Long-running Transaction و Replication Slotهای مربوطه می‌تونن Cleanup رو به تأخیر بندازن.

**Example** جدول Orders مرتب Update می‌شه و Dead Tuple و Bloat بالا می‌ره. ابتدا n_dead_tup و عمر Transactionها رو بررسی و Autovacuum Configuration رو متناسب تنظیم می‌کنم، به‌جای اجرای بدون برنامه VACUUM FULL روی Production.

```sql
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables WHERE relname = 'orders';
-- During an appropriate maintenance window:
VACUUM (ANALYZE) orders;
```

**Follow-up** Autovacuum، Dead Tuple، Bloat، Visibility Map، Transaction ID Wraparound و Vacuum Full.

**کلیدواژه‌ها** MVCC VACUUM autovacuum dead tuples bloat transaction snapshot

## 1934. What is the difference between synchronous and asynchronous replication?

تفاوت Synchronous Replication و Asynchronous Replication چیست؟

> در Asynchronous Replication، Primary لازم نیست برای Commit منتظر دریافت یا Flush Replica بمونه، پس Latency Write معمولاً کمتره ولی Replica ممکنه عقب باشه و در Failover تغییرهای تأییدشده‌ای از دست برن. در Synchronous Replication، Primary طبق تنظیمات و تعداد Standbyهای لازم منتظر مرحله ACK مشخص می‌مونه. در PostgreSQL، synchronous_commit و synchronous_standby_names تعیین می‌کنن انتظار برای Flush یا در حالت remote_apply حتی Apply شدن تغییر چطور باشه. این کار RPO رو بهتر می‌کنه ولی وابستگی به شبکه و Replica سالم روی Commit Latency و Availability اثر داره.

**Example** برای گزارش کم‌حساس از Replica ناهمگام استفاده می‌کنم. برای Ledger حساس، Sync Replication را با RPO مورد انتظار، Failure Scenario و اثر روی p99 Commit بررسی می‌کنم. Backup/PITR هم مستقل لازم هست.

**Follow-up** synchronous_commit، remote_apply، WAL Flush، Replication Lag، RPO و Failover.

**کلیدواژه‌ها** synchronous replication asynchronous replication synchronous_commit remote_apply postgres

## 1935. How do Replication, Sharding and Partitioning differ?

Replication، Sharding و Partitioning چه تفاوتی دارند و کدام برای چه نوع Scaling مناسب است؟

> Replication چند نسخه از داده مشابه ایجاد می‌کنه تا Read Scaling و Failover بهتر بشن، ولی Primary هنوز Writeهای اصلی رو مدیریت می‌کنه. Sharding مجموعه داده رو بر اساس Key بین Nodeهای مستقل تقسیم می‌کنه و می‌تونه ظرفیت Write و Storage رو افزایش بده، در عوض Query و Transaction بین Shardها پیچیده‌تر می‌شن. Partitioning جدول منطقی رو به بخش‌های کوچیک‌تر تقسیم می‌کنه و مدیریت داده و Partition Pruning رو بهتر می‌کنه؛ در PostgreSQL محلی لزوماً Node جدید اضافه نمی‌کنه. انتخاب رو بر اساس Bottleneck واقعی Read، Write، Storage و Maintenance انجام می‌دم.

**Example** اگر بار Read گزارش‌ها زیاد شده Replica رو بررسی می‌کنم. اگر جدول حجیم Audit حذف و آرشیو کندی داره Range Partitioning مناسب‌تره. اگر یک Primary بعد از بهینه‌سازی پاسخگوی Write نباشه، Sharding با Shard Key مناسب رو بررسی می‌کنم.

**Follow-up** Horizontal vs Vertical Scaling، Read Replica، Shard Key، Partition Pruning، Replication Lag و CAP.

**کلیدواژه‌ها** replication sharding partitioning differences database scaling

## 1936. Can ACID transactions span multiple microservices or shards?

آیا Transaction دارای ACID می‌تواند بین چند Microservice یا Shard برقرار شود؟

> ACID معمولاً در مرز Transaction یک دیتابیس توسط همون Engine تضمین می‌شه. اگر عملیات روی چند Storage مستقل داریم، تضمین Atomicity سراسری نیاز به Distributed Transaction Protocol مثل Two-phase Commit یا طراحی Platformی با تراکنش توزیع‌شده داره. 2PC Coordination و Failure پیچیده‌تری ایجاد می‌کنه و ممکنه Participantها مدتی منتظر تصمیم Coordinator بمونن. در Microservices معمولاً Saga با Local Transaction، Outbox و Compensation رو بر اساس Business Invariant بررسی می‌کنم. Saga تضمین Isolation و Rollback ACID سراسری رو نمی‌ده و باید وضعیت میانی و Failureها صریح مدیریت بشن.

**Example** سفارش در DB A و موجودی در DB B و پرداخت در بانک C ثبت می‌شه. نمی‌تونم با TypeORM Transaction معمولی همه رو اتمیک کنم. مراحل Saga، Idempotency Key و Compensation برای آزادسازی موجودی یا Refund طراحی می‌کنم.

**Follow-up** Two-phase Commit، Prepared Transaction، Saga، Eventual Consistency، Outbox و Compensation.

**کلیدواژه‌ها** distributed transaction ACID 2PC two phase commit saga cross shard

## 1937. How would you design indexes for a slow query in a real production project?

در یک پروژه واقعی چگونه برای Query کند Index طراحی و نتیجه را بررسی می‌کنید؟

> ابتدا از pg_stat_statements، Trace و Query واقعی با Parameterهای نماینده استفاده می‌کنم تا کاندید پرتأثیر رو پیدا کنم. EXPLAIN ANALYZE و BUFFERS رو در محیط مجاز اجرا می‌کنم و Scan، Sort، Join، Estimate و I/O رو بررسی می‌کنم. بعد بر اساس الگوی WHERE، JOIN، ORDER BY و Selectivity از Single/Composite/Partial Index مناسب استفاده می‌کنم. Write Overhead، اندازه Index و Lock ایجاد Index هم مهمن. در پایان Plan، p95 Query و اثر روی Write و Storage رو قبل/بعد با Workload مشابه مقایسه می‌کنم.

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

**کلیدواژه‌ها** index explain slow query production partial index concurrently optimization

## 1938. How would you implement a safe money transfer using a transaction?

چگونه انتقال وجه ایمن بین دو حساب را با Transaction، Lock و ACID پیاده‌سازی می‌کنید؟

> اول مبلغ و نوع عملیات رو Validate و Idempotency Key یکتا تعریف می‌کنم. داخل Transaction حساب‌ها رو با ترتیب ثابت ID قفل می‌کنم، موجودی و Invariant رو بررسی و Debit/Credit رو به‌صورت اتمیک ثبت می‌کنم. برای جلوگیری از پرداخت تکراری Unique Constraint روی Transfer ID یا Idempotency Key می‌ذارم. بهتره Ledger قابل Audit باشه و Balance از مدل مشخصی به‌دست بیاد. هر خطا باید Transaction رو Rollback کنه؛ Retry خطاهای 40P01 یا 40001 با همون هویت منطقی و کل Transaction انجام می‌شه. عملیات خارجی در این مرز کوتاه انجام نمی‌شه.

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

**کلیدواژه‌ها** bank transfer transaction ACID lock idempotency ledger انتقال وجه

## 1939. How do you handle Replication Lag and read-your-writes consistency?

Replication Lag چیست و چطور تضمین می‌کنید کاربر تغییرات خودش را بعد از Write ببیند؟

> Replication Lag فاصله دریافت یا Apply تغییرها روی Replica نسبت به Primary هست و باعث می‌شه Read Replica داده قدیمی نشون بده. برای Read-after-write حساس می‌تونم موقتاً از Primary بخونم یا Position مشخص WAL/Consistency Token رو ثبت کنم و تا رسیدن Replica به اون منتظر بمونم. صرف اندازه‌گیری فاصله زمانی آخرین Replay همیشه کافی نیست، چون ممکنه ترافیک Write کم باشه. Lag رو با Metricهای LSN، Apply Delay و ظرفیت Read/Network کنار هم بررسی می‌کنم. Failover و RPO هم به نوع Replication وابسته‌ن.

**Example** کاربر سفارش رو ثبت کرده و بلافاصله وارد صفحه جزئیات می‌شه. GET بعدی اگر به Replica عقب‌افتاده Route بشه ممکنه 404 بده. درخواست حساس رو از Primary یا Replica تأییدشده با position مناسب پاسخ می‌دم و گزارش‌های غیرحساس روی Replica باقی می‌مونن.

```sql
SELECT application_name, state, sent_lsn, write_lsn, flush_lsn, replay_lsn
FROM pg_stat_replication;
```

**Follow-up** WAL LSN، Replica Routing، Synchronous Replication، remote_apply، Read-your-writes و Stale Read.

**کلیدواژه‌ها** replication lag read your writes replica stale read pg_stat_replication LSN

## 1940. How do you choose a partition key and partition strategy for a large table?

برای یک جدول بزرگ چگونه Partition Key و نوع Partitioning مناسب را تعیین می‌کنید؟

> ابتدا الگوی Query، Retention، رشد داده و توزیع مقدار Key رو بررسی می‌کنم. Range Partitioning برای بازه زمان و آرشیو، List برای گروه‌های مشخص و Hash برای توزیع نسبتاً متعادل مناسبن. Partition Key باید در فیلترهای مهم استفاده بشه تا Pruning مؤثر باشه. تعداد Partition زیاد می‌تونه Planning و Maintenance رو سنگین کنه. Indexها و Constraintها باید بر اساس ساختار Partition طراحی بشن؛ در PostgreSQL، Unique/Primary Constraint روی Parent معمولاً باید همه ستون‌های Partition Key رو شامل بشه تا یکتایی بین Partitionها enforce بشه.

**Example** جدول TransactionHistory با میلیاردها رکورد بیشتر بر اساس بازه تاریخ Query می‌شه و Retention ماهانه داره. Range Partition ماهانه با Index مناسب روی tenant_id و created_at و ساخت Partitionهای آینده را بررسی می‌کنم. برای Queryهایی که فقط tenantId دارن ممکنه Pruning کافی نباشه.

**Follow-up** Range/List/Hash، Partition Pruning، Default Partition، Retention، Unique Constraint و Partitioned Index.

**کلیدواژه‌ها** partition key range list hash partitioning pruning strategy retention

## 1989. How do primary keys and foreign keys differ?

تفاوت کلید اصلی (Primary Key) و کلید خارجی (Foreign Key) چیست؟

> کلید اصلی هر رکورد جدول را به‌صورت یکتا مشخص می‌کند. کلید خارجی ارتباط معتبر میان جدول‌ها ایجاد می‌کند؛ مثلاً `orders.user_id` به `users.id` اشاره می‌کند. وجود کلید خارجی مانع ثبت ارجاع نامعتبر می‌شود، مگر طبق رفتار صریح تعریف‌شده در طرح داده. Index ساختاری برای سریع‌تر کردن خواندن و جست‌وجو است؛ می‌تواند روی کلید یا ستون دیگر ایجاد شود و هزینه ذخیره و Write دارد.

**Example** orders.id کلید اصلی است و order_items.order_id به آن ارجاع می‌دهد. حذف والد با سیاست ON DELETE مشخص کنترل می‌شود.

**Follow-up** primary key، foreign key، referential integrity، index.

**کلیدواژه‌ها** primary key، foreign key، referential integrity، index

## 2017. How do you design retention, archival and deletion of sensitive data?

چطور برای دادهٔ حساس سیاست نگهداری، آرشیو و حذف طراحی می‌کنی؟

> نوع داده، نیاز کسب‌وکار، الزامات حریم خصوصی و نگهداری قانونی را با مالکان مربوطه مشخص می‌کنم. حذف یا آرشیو به‌صورت کنترل‌شده با وضعیت Legal Hold، Audit، دسترسی و Restore تعریف می‌شود. Batch یا Partition مناسب فشار قفل و WAL را کاهش می‌دهد. اجرای دوره‌ای و صحت حذف در کش، Projection و نسخه‌های پشتیبان نیز طبق سیاست بررسی می‌شود.

**Example** داده قدیمی را طبق Policy به Archive مجاز منتقل می‌کنم، Retention را در Partition اعمال می‌کنم و حذف نسخه‌های مشتق‌شده را ثبت می‌کنم.

**Follow-up** data retention، archival، deletion، partitioning، legal hold، audit.

**کلیدواژه‌ها** data retention، archival، deletion، partitioning، legal hold، audit

## 2049. How do you partition a multi-billion-row table by time or tenant?

برای یک جدول چندمیلیاردی، partitioning را بر اساس زمان یا tenant بررسی کنید. partition pruning، local/global index، hot partition، retention و هزینه migration را تحلیل کنید.

> ابتدا الگوی Filter، Retention، skew و عملیات Cross-Tenant را بررسی می‌کنم. Range Partition بر اساس زمان برای حذف داده قدیمی و Pruning بازه مناسب است؛ Hash/List بر اساس Tenant می‌تواند توزیع یا جداسازی را بهبود دهد ولی Hot Tenant همچنان مشکل‌ساز است. در PostgreSQL Indexهای جدول Partition شده روی Partitionها پیاده می‌شوند و Unique Constraint سراسری محدودیت کلید Partition دارد؛ بعضی DBMSها Global Index مستقل دارند. تعداد Partition، Lock مهاجرت، Query Plan و اندازه Index را باید اندازه‌گیری کرد. مهاجرت را با ساخت جدول جدید، Backfill نرخ‌دار، Synced Change و Cutover کنترل‌شده انجام می‌دهم.

**Example** برای Log چندمیلیاردی، Partition ماهانه برای Retention و Index متناسب با Tenant و زمان می‌سازم. Query بدون شرط زمان ممکن است چندین Partition را بخواند.

**Follow-up** partition pruning، local index، global index، hot partition، retention، PostgreSQL.

**کلیدواژه‌ها** partition pruning، local index، global index، hot partition، retention، PostgreSQL
---
برای مطالعهٔ بیشتر · [PostgreSQL Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [MVCC](https://www.postgresql.org/docs/current/mvcc.html) · [Index Types](https://www.postgresql.org/docs/current/indexes-types.html) · [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html) · [Concurrency Control](https://www.postgresql.org/docs/current/mvcc.html) · [Routine Vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html) · [Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) · [Standby and Replication](https://www.postgresql.org/docs/current/warm-standby.html)

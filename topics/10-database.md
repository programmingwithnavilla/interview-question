# Databases

## 116. How do you diagnose a slow query and choose an index? ★

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

> اول با همان پارامترهایی که کند بوده‌اند plan رو می‌گیرم. اگر برای آخرین ۲۰ سفارش یک مشتری کل جدول اسکن و مرتب می‌شه، Indexی با customer_id و بعد زمان و شناسهٔ نزولی رو امتحان می‌کنم. معیارم تغییر زمان اجرا و تعداد صفحه‌های خوانده‌شده است.

برای آخرین ۲۰ سفارش یک مشتری، کلید برابر customer_id و بعد زمان و شناسهٔ نزولی مناسبه. برای فیلتر کم‌انتخاب اسکن ترتیبی ممکنه ارزان‌تر باشه. ANALYZE واقعاً Query رو اجرا می‌کنه و هر Index هزینهٔ نوشتن دارد.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #938 Covering Index چیست؟

**کلیدواژه‌ها** slow query explain analyze composite index btree بهینه سازی ایندکس مرکب

## 117. How does ACID apply to a bank transfer?

ACID را با انتقال پول توضیح دهید.

> در انتقال پول نباید از حساب اول کم شود ولی به دومی اضافه نشود. این اتمی بودن است. قواعدی مثل منفی نشدن مانده باید حفظ شوند. جداسازی تعیین می‌کنه دو انتقال هم‌زمان چه اثری روی هم ببینند. دوام هم یعنی بعد از commit نتیجه طبق تضمین ذخیره‌سازی باقی بماند.

تراکنش به تنهایی قانون موجودی غیرمنفی رو اختراع نمی‌کنه. مبلغ مثبت، قید و به‌روزرسانی شرطی لازم است.

**Follow-up questions** #974 BEGIN در SQL چه مرزی ایجاد می‌کند؟ · #975 Savepoint در تراکنش چیست؟

**کلیدواژه‌ها** atomicity consistency isolation durability اتمیک تراکنش

## 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

> در PostgreSQL با Read Committed دو SELECT در یک تراکنش ممکنه جواب متفاوتی بدهند. در Repeatable Read تصویر داده ثابت می‌مونه ولی هنوز دو نویسنده می‌تونن با تغییر دو ردیف جدا یک قاعدهٔ مشترک رو بشکنند. Serializable در چنین تعارضی ممکنه یکی رو مجبور به تکرار کند.

دو پزشک هر دو می‌بینند دیگری کشیک است و هم‌زمان خارج می‌شن. برای قانون حداقل یک نفر از قفل مشترک روی ردیف شیفت یا Serializable با retry کل تراکنش استفاده می‌کنم. در PostgreSQL حالت Read Uncommitted مانند Read Committed است.

**Follow-up questions** #979 Dirty Read چیست؟ · #980 Non-Repeatable Read چیست؟

**کلیدواژه‌ها** read committed repeatable read serializable dirty read phantom non repeatable snapshot

## 119. How do deadlocks arise and how can you prevent them?

Deadlock چگونه ایجاد و مهار می‌شود؟

> اگر یک انتقال حساب A رو قفل کرده و منتظر B باشه و انتقال دیگر برعکس، هیچ‌کدام جلو نمی‌رود. برای همین همیشه حساب‌ها رو به ترتیب شناسه قفل می‌کنم. اگر دیتابیس یکی رو به خاطر deadlock لغو کرد، کل آن تراکنش رو با سقف تلاش از نو اجرا می‌کنم.

در انتقال وجه، هر دو حساب رو به ترتیب شناسه قفل می‌کنم، کار شبکه رو بیرون تراکنش می‌برم و در خطای قابل تکرار کل تراکنش رو با سقف تلاش از نو انجام می‌دم.

**Follow-up questions** #988 آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟ · #118 سطوح Isolation چه فرقی دارند؟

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

> برای هر مشتری با ROW_NUMBER سفارش‌ها رو از جدید به قدیم شماره می‌زنم و ردیف یک رو برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه رو هم می‌ذارم تا در صورت برابر بودن زمان، جواب قطعی باشه.

MAX زمان به‌تنهایی بقیهٔ ستون‌ها رو انتخاب نمی‌کنه و ممکنه چند سفارش زمان برابر داشته باشن. برای پذیرش همهٔ تساوی‌ها از RANK با زمان تنها استفاده می‌کنم.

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

> ستون‌های لازم برای پاسخ رو در Index دارد تا مراجعه به جدول کمتر شود.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #939 پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

## 939. Index design — What does INCLUDE add in PostgreSQL?

پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

> ستون‌های غیرکلیدی برای پوشش خروجی اضافه می‌کنه بدون تغییر معنای مرتب‌سازی یا یکتایی کلید.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #938 Covering Index چیست؟

## 940. Index design — When does a partial index help?

Partial Index چه زمانی مؤثر است؟

> وقتی بخش کوچکی مانند سفارش باز زیاد خوانده می‌شه و شرط پرس‌وجو با predicate Index سازگار است.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #939 پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

## 941. Index design — Why can a function prevent index use?

چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟

> عبارت مثل lower(email) با کلید خام متفاوت است. Index عبارتی منطبق یا دادهٔ نرمال می‌خوام.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #940 Partial Index چه زمانی مؤثر است؟

## 942. Index design — Why not index every column?

چرا همه ستون‌ها را ایندکس نکنیم؟

> هر Index هزینهٔ ذخیره، نوشتن و نگهداری و فشار کش دارد.

**Follow-up questions** #937 ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟ · #941 چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟

## 943. PostgreSQL index types — When is B-tree suitable?

**Scenario** محصول‌ها قیمت، ویژگی JSON، توضیح متنی و زمان ورود دارند.

چه زمانی از ایندکس B-tree استفاده کنیم؟

> وقتی فیلتر برابر یا بازه‌ای دارم، مثل پیدا کردن قیمت‌های بین دو عدد، B-tree اولین گزینه‌ای است که امتحان می‌کنم. ممکنه همان Index ترتیب خروجی رو هم تأمین کند.

**Follow-up questions** #944 چه زمانی ایندکس GIN مفید است؟ · #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

## 944. PostgreSQL index types — When is GIN helpful?

چه زمانی ایندکس GIN مفید است؟

> اگر بخواهم بدانم کدام محصولات داخل ویژگی‌های JSONB یک مقدار مشخص دارند، GIN با عملگر مناسب می‌تونه این جست‌وجو رو سریع‌تر کند. برای جست‌وجوی تمام‌متن هم کاربرد دارد.

**Follow-up questions** #943 چه زمانی از ایندکس B-tree استفاده کنیم؟ · #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

## 945. PostgreSQL index types — Why use BRIN on large time-series tables?

چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

> برای بازه‌های فیزیکی صفحه‌ها خلاصهٔ کوچک نگه می‌دارد و با همبستگی زمان و محل ذخیره مؤثر است.

**Follow-up questions** #944 چه زمانی ایندکس GIN مفید است؟ · #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟

## 946. PostgreSQL index types — What workloads suit GiST?

ایندکس GiST برای چه نوع داده و Query مناسب است؟

> داده‌های مکانی و هم‌پوشانی بازه با پشتیبانی نوع و operator class مناسب.

**Follow-up questions** #945 چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟ · #947 آیا Unique Index می‌تواند چند NULL بپذیرد؟

## 947. PostgreSQL index types — Can a unique index allow several NULLs?

آیا Unique Index می‌تواند چند NULL بپذیرد؟

> در PostgreSQL به‌طور پیش‌فرض بله. برای معنای متفاوت می‌شه قید متناسب با نسخه انتخاب کرد.

**Follow-up questions** #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟ · #948 چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟

## 948. PostgreSQL index types — Why is a low-cardinality index sometimes useful?

چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟

> اگر یک مقدار نادر باشه، فیلتر همان مقدار حتی روی ستون دودویی بسیار انتخابی است.

**Follow-up questions** #947 آیا Unique Index می‌تواند چند NULL بپذیرد؟ · #946 ایندکس GiST برای چه نوع داده و Query مناسب است؟

## 949. Query plans — What does EXPLAIN show?

**Scenario** برنامه ۱۰۰ سطر تخمین زده ولی در اجرا یک میلیون سطر وارد join شده‌اند.

EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟

> طرح تخمینی اجرا، ترتیب عملگرها و هزینهٔ نسبی رو بدون اجرای معمول پرس‌وجو نشان می‌ده.

**Follow-up questions** #950 ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 950. Query plans — What does ANALYZE add?

ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟

> اجرای واقعی، تعداد سطر، تکرار و زمان رو می‌ده. دستور تغییر داده اثر واقعی دارد.

**Follow-up questions** #949 EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 951. Query plans — Why refresh statistics?

چرا آمار جدول را به‌روز کنیم؟

> توزیع داده بعد از واردات ممکنه تغییر کرده و تخمین قبلی دیگر نماینده نباشه.

**Follow-up questions** #950 ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟ · #952 Buffer Hit در Plan چه معنی دارد؟

## 952. Query plans — What do buffer hits mean?

Buffer Hit در Plan چه معنی دارد؟

> صفحه در بافر مشترک پیدا شده است. تعداد زیاد hit هنوز می‌تونه نشانهٔ کار اضافی باشه.

**Follow-up questions** #951 چرا آمار جدول را به‌روز کنیم؟ · #953 چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

## 953. Query plans — Why look at loops?

چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

> هزینه یا سطر کوچک هر بار ممکنه در هزاران تکرار به گلوگاه اصلی تبدیل شود.

**Follow-up questions** #952 Buffer Hit در Plan چه معنی دارد؟ · #951 چرا آمار جدول را به‌روز کنیم؟

## 954. Join algorithms — When is a nested loop efficient?

**Scenario** جدول کوچک مشتری VIP با جدول بزرگ سفارش‌ها پیوند می‌خورد.

Nested Loop Join چه زمانی کارآمد است؟

> وقتی فقط چند مشتری VIP داریم و روی customer_id سفارش‌ها Index هست، پیدا کردن سفارش هر مشتری با یک جست‌وجوی کوتاه می‌تونه ارزان‌تر از خواندن تمام سفارش‌ها باشه.

**Follow-up questions** #955 Hash Join چطور عمل می‌کند؟ · #956 Merge Join چه زمانی مناسب است؟

## 955. Join algorithms — How does a hash join work?

Hash Join چطور عمل می‌کند؟

> از یک سمت جدول هش می‌سازد و کلیدهای سمت دیگر رو برای پیوند تساوی جست‌وجو می‌کنه.

**Follow-up questions** #954 Nested Loop Join چه زمانی کارآمد است؟ · #956 Merge Join چه زمانی مناسب است؟

## 956. Join algorithms — When is a merge join attractive?

Merge Join چه زمانی مناسب است؟

> وقتی هر دو سمت مرتب‌اند یا هزینهٔ مرتب‌سازی با حجم خروجی توجیه دارد.

**Follow-up questions** #955 Hash Join چطور عمل می‌کند؟ · #957 Join Spill چیست؟

## 957. Join algorithms — What is a join spill?

Join Spill چیست؟

> ساختار میانی در حافظه جا نمی‌شه و استفاده از فایل موقت تأخیر رو بالا می‌برد.

**Follow-up questions** #956 Merge Join چه زمانی مناسب است؟ · #958 چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟

## 958. Join algorithms — Why can joining two child tables inflate sums?

چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟

> ترکیب هر پرداخت با هر قلم مقدار رو چندبار می‌شمارد. هر مجموعه رو پیش از join تجمیع می‌کنم.

**Follow-up questions** #957 Join Spill چیست؟ · #956 Merge Join چه زمانی مناسب است؟

## 959. SQL NULL semantics — COUNT(*) or COUNT(phone)?

**Scenario** از ده مشتری سه نفر شماره تلفن ندارند.

تفاوت COUNT(*) و COUNT(phone) چیست؟

> اگر از ده مشتری سه نفر شماره نداشته باشن، COUNT(*) جواب ۱۰ می‌ده ولی COUNT(phone) فقط هفت مقدار غیر NULL رو می‌شمارد.

**Follow-up questions** #960 چرا با عملگر مساوی NULL را مقایسه نکنیم؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 960. SQL NULL semantics — Why avoid equality with NULL?

چرا با عملگر مساوی NULL را مقایسه نکنیم؟

> مقایسهٔ عادی نتیجهٔ نامعلوم می‌ده. از IS NULL استفاده می‌کنم.

**Follow-up questions** #959 تفاوت COUNT(*) و COUNT(phone) چیست؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 961. SQL NULL semantics — Why can NOT IN return no rows?

چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

> وجود null در فهرست می‌تونه نتیجهٔ عدم تطابق رو نامعلوم کند. NOT EXISTS معمولاً روشن‌تر است.

**Follow-up questions** #962 COALESCE چه چیزی برمی‌گرداند؟ · #960 چرا با عملگر مساوی NULL را مقایسه نکنیم؟

## 962. SQL NULL semantics — What does COALESCE return?

COALESCE چه چیزی برمی‌گرداند؟

> اولین مقدار غیرتهی رو برای مقدار جایگزین نمایش انتخاب می‌کنه.

**Follow-up questions** #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟ · #963 چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟

## 963. SQL NULL semantics — How do you compare nullable values safely?

چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟

> در PostgreSQL از IS DISTINCT FROM برای تفاوت با رفتار معلوم در حضور null استفاده می‌کنم.

**Follow-up questions** #962 COALESCE چه چیزی برمی‌گرداند؟ · #961 چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

## 964. SQL reporting — WHERE or HAVING?

**Scenario** برای هر شهر رتبهٔ فروش، روند ماهانه و سهم هر سفارش از مجموع لازم است.

تفاوت WHERE و HAVING چیست؟

> با WHERE قبل از جمع زدن سفارش‌های لغوشده رو کنار می‌ذارم. با HAVING بعد از گروه‌بندی فقط مشتری‌هایی رو نگه می‌دارم که مجموع خریدشان از حد مشخصی بالاتر است.

**Follow-up questions** #965 فرق GROUP BY و Window Function چیست؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 965. SQL reporting — GROUP BY or window function?

فرق GROUP BY و Window Function چیست؟

> گروه‌بندی سطح ردیف رو تغییر می‌ده ولی تابع پنجره‌ای مقدار محاسبه‌شده رو کنار هر ردیف نگه می‌دارد.

**Follow-up questions** #964 تفاوت WHERE و HAVING چیست؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 966. SQL reporting — RANK or DENSE_RANK?

تفاوت RANK و DENSE_RANK چیست؟

> در تساوی رتبهٔ بعدی در RANK فاصله دارد. DENSE_RANK شمارهٔ پیاپی می‌ده.

**Follow-up questions** #965 فرق GROUP BY و Window Function چیست؟ · #967 چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟

## 967. SQL reporting — How do you compare the previous month?

چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟

> ابتدا ماهانه تجمیع و سپس LAG رو با ترتیب ماه اعمال می‌کنم. ماه‌های غایب رو در صورت نیاز پر می‌کنم.

**Follow-up questions** #966 تفاوت RANK و DENSE_RANK چیست؟ · #968 چطور جمع تجمعی ردیف‌ها را حساب کنیم؟

## 968. SQL reporting — How do you compute a running sum?

چطور جمع تجمعی ردیف‌ها را حساب کنیم؟

> SUM روی پنجره با ترتیب قطعی و قاب سطری از ابتدا تا ردیف جاری می‌گیرم.

```sql
SELECT id, SUM(amount) OVER (ORDER BY created_at,id ROWS UNBOUNDED PRECEDING) FROM payments;
```

**Follow-up questions** #967 چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟ · #966 تفاوت RANK و DENSE_RANK چیست؟

## 969. Common SQL tasks — How do you find duplicate emails?

**Scenario** فهرست ایمیل تکراری، مشتری بی‌خرید و کالاهای پرفروش لازم است.

چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟

> بر اساس ایمیل استانداردشده گروه‌بندی و گروه با شمار بیشتر از یک رو می‌گیرم.

```sql
SELECT lower(email),count(*) FROM users WHERE email IS NOT NULL GROUP BY lower(email) HAVING count(*)>1;
```

**Follow-up questions** #970 چطور مشتریان بدون سفارش را پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 970. Common SQL tasks — How do you find customers without orders?

چطور مشتریان بدون سفارش را پیدا کنیم؟

> برای هر مشتری نبود سفارش متناظر رو با NOT EXISTS بررسی می‌کنم.

```sql
SELECT c.id FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id);
```

**Follow-up questions** #969 چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 971. Common SQL tasks — How do you find the second distinct salary?

چطور دومین حقوق متمایز را پیدا کنیم؟

> درآمدهای متفاوت رو نزولی مرتب و مقدار دوم رو می‌گیرم.

```sql
SELECT DISTINCT salary FROM staff WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET 1;
```

**Follow-up questions** #970 چطور مشتریان بدون سفارش را پیدا کنیم؟ · #972 چطور سه محصول برتر هر دسته را پیدا کنیم؟

## 972. Common SQL tasks — How do you find top three products per category?

چطور سه محصول برتر هر دسته را پیدا کنیم؟

> فروش هر محصول رو جمع و در هر دسته با ROW_NUMBER مرتب می‌کنم. در پرس‌وجوی بیرونی حداکثر رتبهٔ سه رو می‌گیرم.

**Follow-up questions** #971 چطور دومین حقوق متمایز را پیدا کنیم؟ · #970 چطور مشتریان بدون سفارش را پیدا کنیم؟

## 973. Common SQL tasks — UNION or UNION ALL?

تفاوت UNION و UNION ALL چیست؟

> UNION ردیف‌های یکسان رو یکی می‌کنه ولی UNION ALL همه رو نگه می‌دارد. اگر دو خرید با مبلغ یکسان دو رخداد مستقل باشن، حذف تکرار نتیجهٔ گزارش رو خراب می‌کنه.

**Follow-up questions** #972 چطور سه محصول برتر هر دسته را پیدا کنیم؟ · #971 چطور دومین حقوق متمایز را پیدا کنیم؟

## 974. Transaction boundaries — What does BEGIN establish?

**Scenario** ثبت فاکتور، کاهش موجودی و ثبت رخداد باید یا همگی موفق شوند یا هیچ‌کدام.

BEGIN در SQL چه مرزی ایجاد می‌کند؟

> مرز صریح تراکنش مشترک برای چند دستور روی همان اتصال.

**Follow-up questions** #975 Savepoint در تراکنش چیست؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 975. Transaction boundaries — What is a savepoint?

Savepoint در تراکنش چیست؟

> نقطهٔ بازگشت جزئی درون تراکنش است و commit مستقل ایجاد نمی‌کنه.

**Follow-up questions** #974 BEGIN در SQL چه مرزی ایجاد می‌کند؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 976. Transaction boundaries — What if an SQL statement fails in PostgreSQL?

اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

> تا rollback کل یا بازگشت به savepoint معتبر، تراکنش خطادار نمی‌تونه عادی ادامه دهد.

**Follow-up questions** #975 Savepoint در تراکنش چیست؟ · #977 چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟

## 977. Transaction boundaries — Why avoid network calls inside transactions?

چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟

> تأخیر نامحدود اتصال و قفل رو نگه می‌دارد و اثر بیرونی با rollback برنمی‌گردد.

**Follow-up questions** #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟ · #978 اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

## 978. Transaction boundaries — Can a lost commit response be retried blindly?

اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

> خیر. ابتدا با Unique Key عملیات نتیجهٔ ثبت رو بررسی می‌کنم.

**Follow-up questions** #977 چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟ · #976 اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

## 979. Isolation anomalies — What is a dirty read?

**Scenario** دو تراکنش هم‌زمان روی شیفت و موجودی کار می‌کنن.

Dirty Read چیست؟

> مشاهدهٔ تغییر تأییدنشدهٔ تراکنش دیگر که ممکنه بعداً برگردد.

**Follow-up questions** #980 Non-Repeatable Read چیست؟ · #981 Phantom Read چیست؟

## 980. Isolation anomalies — What is a non-repeatable read?

Non-Repeatable Read چیست؟

> خواندن دوبارهٔ یک ردیف در همان تراکنش مقدار متفاوت تأییدشده می‌ده.

**Follow-up questions** #979 Dirty Read چیست؟ · #981 Phantom Read چیست؟

## 981. Isolation anomalies — What is a phantom read?

Phantom Read چیست؟

> تکرار پرس‌وجوی شرطی مجموعهٔ متفاوتی از ردیف‌های منطبق رو می‌بیند.

**Follow-up questions** #980 Non-Repeatable Read چیست؟ · #979 Dirty Read چیست؟

## 982. Isolation anomalies — What is a lost update?

Lost Update چیست؟

> نویسندهٔ دوم خروجی محاسبه‌شده از مقدار قدیمی رو روی تغییر اول می‌نویسد.

**Follow-up questions** #981 Phantom Read چیست؟ · #983 Write Skew چیست؟

## 983. Isolation anomalies — What is write skew?

Write Skew چیست؟

> هر طرف با اتکا به snapshot مشترک ردیف جدا رو عوض می‌کنه و قاعدهٔ چندردیفی نقض می‌شه.

**Follow-up questions** #982 Lost Update چیست؟ · #981 Phantom Read چیست؟

## 984. Locking — What does SELECT FOR UPDATE lock?

**Scenario** دو صندوق‌دار آخرین کالا رو رزرو می‌کنن و worker دیگری کارهای آماده رو می‌خواند.

SELECT FOR UPDATE چه چیزی را قفل می‌کند؟

> ردیف انتخابی رو تا پایان تراکنش در برابر نویسنده و قفل ناسازگار محافظت می‌کنه.

**Follow-up questions** #985 آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 985. Locking — Does FOR UPDATE block ordinary reads?

آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟

> در PostgreSQL خواندن معمول MVCC عموماً نسخهٔ قابل مشاهده رو می‌خواند.

**Follow-up questions** #984 SELECT FOR UPDATE چه چیزی را قفل می‌کند؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 986. Locking — How does lock timeout differ from query timeout?

تفاوت lock_timeout و statement_timeout چیست؟

> lock_timeout فقط زمانی رو محدود می‌کنه که دستور منتظر قفل است. statement_timeout برای کل مدت اجرای دستور، از جمله همان انتظار، سقف می‌گذارد.

**Follow-up questions** #984 SELECT FOR UPDATE چه چیزی را قفل می‌کند؟ · #985 آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟

## 987. Locking — How do you find blockers?

چطور تراکنش مسدودکننده را پیدا کنیم؟

> فعالیت اتصال‌ها و pg_blocking_pids رو با زمان آغاز تراکنش مقایسه می‌کنم.

**Follow-up questions** #986 تفاوت lock_timeout و statement_timeout چیست؟ · #988 آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟

## 988. Locking — Does locking a missing row prevent insertion?

آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟

> Row Lock PostgreSQL روی ردیف غایب محافظ ایجاد نمی‌کنه. Unique Constraint یا هماهنگی مناسب لازم است.

**Follow-up questions** #987 چطور تراکنش مسدودکننده را پیدا کنیم؟ · #986 تفاوت lock_timeout و statement_timeout چیست؟

## 989. MVCC maintenance — What does MVCC provide?

**Scenario** جدول نشست‌ها دائماً به‌روزرسانی می‌شه و اندازهٔ آن با تعداد رکورد فعال تناسب ندارد.

MVCC چه قابلیتی فراهم می‌کند؟

> با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تونه نسخهٔ قبلی معتبر رو ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه رو می‌بیند به سطح isolation بستگی دارد.

**Example** اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر رو خوانده باشه، نشست دوم می‌تونه تغییر رو commit کند و نشست اول همچنان نسخهٔ قبلی رو ببیند.

**Follow-up questions** #990 چرا Dead Tupleها جمع می‌شوند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 990. MVCC maintenance — Why do dead tuples accumulate?

چرا Dead Tupleها جمع می‌شوند؟

> نسخه‌های قبلی پس از تغییر تا زمانی که دیگر لازم نباشن فیزیکی باقی می‌مونن.

**Follow-up questions** #989 MVCC چه قابلیتی فراهم می‌کند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 991. MVCC maintenance — What does VACUUM reclaim?

VACUUM چه فضایی را آزاد می‌کند؟

> فضای نسخه‌های مردهٔ قابل حذف رو عمدتاً برای استفادهٔ مجدد همان جدول آزاد می‌کنه.

**Follow-up questions** #993 چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟ · #989 MVCC چه قابلیتی فراهم می‌کند؟

## 992. MVCC maintenance — Why can long transactions hurt cleanup?

چرا تراکنش طولانی پاک‌سازی نسخه‌های قبلی را عقب می‌اندازد؟

> snapshot قدیمی ممکنه هنوز به نسخه‌های قبلی نیاز داشته باشه و پاک‌سازی رو عقب بیندازد.

**Follow-up questions** #989 MVCC چه قابلیتی فراهم می‌کند؟ · #991 VACUUM چه فضایی را آزاد می‌کند؟

## 993. MVCC maintenance — Why avoid casual VACUUM FULL?

چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟

> بازنویسی جدول قفل سنگین و فضای اضافی می‌خواد. ابتدا علت انباشت رو پیدا می‌کنم.

**Follow-up questions** #991 VACUUM چه فضایی را آزاد می‌کند؟ · #989 MVCC چه قابلیتی فراهم می‌کند؟

## 994. Constraints — Primary key or unique constraint?

**Scenario** در فاکتور، شناسهٔ مشتری باید معتبر، تعداد مثبت و شمارهٔ سند در هر شرکت یکتا باشه.

تفاوت Primary Key و Unique Constraint چیست؟

> Primary Key هویت غیرتهی ردیف است. چند Unique Constraint دیگر هم می‌شه تعریف کرد.

**Follow-up questions** #998 آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟ · #995 چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

## 995. Constraints — How do you enforce per-tenant uniqueness?

چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

> روی ترکیب tenant_id و invoice_no Unique Constraint می‌ذارم.

**Follow-up questions** #994 تفاوت Primary Key و Unique Constraint چیست؟ · #996 چرا CHECK را با NOT NULL ترکیب کنیم؟

## 996. Constraints — Why pair CHECK with NOT NULL?

چرا CHECK را با NOT NULL ترکیب کنیم؟

> شرط مثبت به‌تنهایی ممکنه نتیجهٔ نامعلوم رو رد نکند و null باقی بماند.

**Follow-up questions** #995 چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟ · #997 چه زمانی حذف ردیف والد را محدود کنیم؟

## 997. Constraints — When should deletion be restricted?

چه زمانی حذف ردیف والد را محدود کنیم؟

> وقتی حذف والد سابقهٔ لازم مثل سند مالی رو خراب می‌کنه.

**Follow-up questions** #996 چرا CHECK را با NOT NULL ترکیب کنیم؟ · #998 آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟

## 998. Constraints — Does a foreign key create a child index automatically?

آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟

> در PostgreSQL معمولاً خیر. برای join و حذف والد Index مناسب سمت فرزند رو جدا بررسی می‌کنم.

**Follow-up questions** #994 تفاوت Primary Key و Unique Constraint چیست؟ · #997 چه زمانی حذف ردیف والد را محدود کنیم؟

## 999. Normalization — What does first normal form address?

**Scenario** اطلاعات آدرس مشتری در صد ردیف خرید و نام دسته در هر محصول تکرار شده است.

First Normal Form چه مشکلی را رفع می‌کند؟

> مقادیر هر ویژگی با دامنهٔ تعریف‌شده یکتا و بدون گروه‌های تکرارشونده در یک ردیف باشن.

**Follow-up questions** #1000 Second Normal Form چه وابستگی‌ای را حذف می‌کند؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1000. Normalization — What does second normal form remove?

Second Normal Form چه وابستگی‌ای را حذف می‌کند؟

> وابستگی جزئی ویژگی غیرکلیدی به بخشی از کلید کاندید مرکب.

**Follow-up questions** #999 First Normal Form چه مشکلی را رفع می‌کند؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1001. Normalization — What does third normal form target?

Third Normal Form چه چیزی را هدف قرار می‌دهد؟

> وابستگی انتقالی نامطلوب ویژگی‌های غیرکلیدی رو با جدا کردن حقایق مستقل کاهش می‌ده.

**Follow-up questions** #1000 Second Normal Form چه وابستگی‌ای را حذف می‌کند؟ · #999 First Normal Form چه مشکلی را رفع می‌کند؟

## 1002. Normalization — What is an update anomaly?

Update Anomaly چیست؟

> تغییر یک واقعیت در چند محل ممکنه بخشی رو با مقدار قدیمی باقی بگذارد.

**Follow-up questions** #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟ · #1003 چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟

## 1003. Normalization — When is historical duplication correct?

چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟

> وقتی مقدار زمان رخداد مثل آدرس ثبت‌شدهٔ فاکتور خود یک واقعیت مستقل است.

**Follow-up questions** #1002 Update Anomaly چیست؟ · #1001 Third Normal Form چه چیزی را هدف قرار می‌دهد؟

## 1004. Partitioning — How does partition pruning work?

**Scenario** صدها میلیون رویداد بر اساس ماه ذخیره می‌شن و نگهداری ۹۰ روز است.

Partition Pruning چطور عمل می‌کند؟

> برنامه‌ریز یا اجراکننده با شرط سازگار با کلید، بخش‌های نامرتبط رو کنار می‌گذارد.

**Follow-up questions** #1005 چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1005. Partitioning — Why partition by time?

چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟

> حذف بازهٔ قدیمی و خواندن بازهٔ محدود ساده‌تر می‌شه.

**Follow-up questions** #1004 Partition Pruning چطور عمل می‌کند؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1006. Partitioning — What happens with too many partitions?

زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

> هزینهٔ برنامه‌ریزی، metadata و نگهداری بالا می‌رود.

**Follow-up questions** #1005 چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟ · #1007 آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟

## 1007. Partitioning — Does partitioning spread writes across servers?

آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟

> نه. تقسیم منطقی در یک دیتابیس به‌تنهایی شاردینگ بین میزبان‌ها نیست.

**Follow-up questions** #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟ · #1008 چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟

## 1008. Partitioning — How do you handle future timestamps?

چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟

> پارتیشن بعدی رو پیشاپیش می‌سازم و برای دادهٔ خارج محدوده مسیر و هشدار تعریف می‌کنم.

**Follow-up questions** #1007 آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟ · #1006 زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

## 1009. Replication — Logical or physical replication?

**Scenario** خواندن گزارش از پایگاه ثانویه چند ثانیه عقب است.

تفاوت Logical Replication و Physical Replication چیست؟

> در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شن. در تکثیر منطقی می‌تونم مثلاً فقط تغییرات جدول فروش رو به سامانهٔ گزارش بفرستم.

**Example** برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی رو بررسی می‌کنم.

**Follow-up questions** #1010 فرق Synchronous Commit و Asynchronous Commit چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1010. Replication — Synchronous or asynchronous commit?

فرق Synchronous Commit و Asynchronous Commit چیست؟

> انتظار تأیید کپی خطر از دست رفتن داده رو با هزینهٔ تأخیر و وابستگی بیشتر کم می‌کنه.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1011. Replication — How do you measure replica lag?

چطور Replica Lag را اندازه بگیریم؟

> فاصلهٔ موقعیت ثبت و بازپخش رو با زمان و نرخ تغییرات کنار هم می‌بینم.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1010 فرق Synchronous Commit و Asynchronous Commit چیست؟

## 1012. Replication — Why can a replication slot fill disk?

چرا Replication Slot می‌تواند دیسک را پر کند؟

> مصرف‌کنندهٔ عقب‌مانده ممکنه مانع آزادسازی WAL موردنیاز شود.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1011 چطور Replica Lag را اندازه بگیریم؟

## 1013. Replication — What is point-in-time recovery?

Point-in-Time Recovery چیست؟

> نسخهٔ پایه رو بازیابی و لاگ ترتیبی رو تا لحظهٔ هدف بازپخش می‌کنم.

**Follow-up questions** #1009 تفاوت Logical Replication و Physical Replication چیست؟ · #1012 چرا Replication Slot می‌تواند دیسک را پر کند؟

## 1014. Connection pooling — What is the worst-case connection demand?

**Scenario** ده پردازش API هر کدام تا ۳۰ اتصال می‌خواهند ولی سقف دیتابیس ۲۰۰ است.

بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟

> ۳۰۰ اتصال فقط برای API که از سقف اسمی هم بیشتر است.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1016 چرا Connection را در finally آزاد کنیم؟

## 1015. Connection pooling — What does pool wait time reveal?

Pool Wait Time چه چیزی نشان می‌دهد؟

> زمان انتظار قبل از اجرای SQL رو نشان می‌ده و اشباع اتصال رو از کندی Query جدا می‌کنه.

**Follow-up questions** #1018 آیا افزایش Pool Size همیشه مفید است؟ · #1014 بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟

## 1016. Connection pooling — Why release connections in finally?

چرا Connection را در finally آزاد کنیم؟

> در مسیر خطا هم اتصال به pool برمی‌گردد و نشت تدریجی ظرفیت رخ نمی‌ده.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1017 Transaction Pooling چیست؟

## 1017. Connection pooling — What is transaction pooling?

Transaction Pooling چیست؟

> اتصال سرور فقط در طول تراکنش به کاربر تخصیص می‌یابد. وضعیت وابسته به نشست رو باید بررسی کرد.

**Follow-up questions** #1016 چرا Connection را در finally آزاد کنیم؟ · #1018 آیا افزایش Pool Size همیشه مفید است؟

## 1018. Connection pooling — Will increasing pool size always help?

آیا افزایش Pool Size همیشه مفید است؟

> نه. در اشباع CPU یا رقابت قفل، اتصال بیشتر ممکنه throughput رو کمتر کند.

**Follow-up questions** #1015 Pool Wait Time چه چیزی نشان می‌دهد؟ · #1017 Transaction Pooling چیست؟

## 1019. Document modeling — Embed or reference?

**Scenario** سبد خرید چند قلم محدود دارد ولی کاربر ممکنه میلیون‌ها رخداد داشته باشه.

برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟

> فرزند محدود با عمر و دسترسی مشترک رو توکار و مجموعهٔ بزرگ مستقل رو با مرجع مدل می‌کنم.

**Follow-up questions** #1020 چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1020. Document modeling — Why avoid unbounded arrays?

چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟

> سند، هزینهٔ تغییر و انتقال آن دائماً رشد می‌کنه و ممکنه به سقف اندازه برسد.

**Follow-up questions** #1019 برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1021. Document modeling — How do you prevent duplicate document keys?

چطور از کلیدهای تکراری Document جلوگیری کنیم؟

> Index یکتای مناسب دامنه رو در خود دیتابیس اعمال می‌کنم.

**Follow-up questions** #1020 چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟ · #1022 چه زمانی Update اتمیک یک Document کافی است؟

## 1022. Document modeling — When is a single-document update enough?

چه زمانی Update اتمیک یک Document کافی است؟

> اگر تمام قاعده و شرط نسخه داخل همان سند قابل اعمال باشه.

**Follow-up questions** #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟ · #1023 چرا Schema منعطف را هم اعتبارسنجی کنیم؟

## 1023. Document modeling — Why validate flexible schemas?

چرا Schema منعطف را هم اعتبارسنجی کنیم؟

> تغییر نوع بی‌خبر میان اسناد، مرتب‌سازی و تفسیر سرویس‌های قدیمی رو خراب می‌کنه.

**Follow-up questions** #1022 چه زمانی Update اتمیک یک Document کافی است؟ · #1021 چطور از کلیدهای تکراری Document جلوگیری کنیم؟

## 1024. Data modeling choices — OLTP or OLAP?

**Scenario** پایگاه عملیاتی سفارش زیر بار گزارش‌های سنگین چندساله کند شده است.

تفاوت OLTP و OLAP چیست؟

> ثبت یک سفارش نمونهٔ OLTP است. خواندن فروش سه سال گذشته به تفکیک شهر و ماه از جنس OLAP است. اجرای گزارش سنگین روی همان دیتابیس عملیاتی ممکنه ثبت سفارش رو کند کند.

**Follow-up questions** #1025 تفاوت Row Store و Column Store چیست؟ · #1026 تفاوت View و Materialized View چیست؟

## 1025. Data modeling choices — Row store or column store?

تفاوت Row Store و Column Store چیست؟

> ردیفی برای خواندن و تغییر یک موجودیت و ستونی برای تحلیل چند ستون در حجم بالا مناسبه.

**Follow-up questions** #1024 تفاوت OLTP و OLAP چیست؟ · #1026 تفاوت View و Materialized View چیست؟

## 1026. Data modeling choices — View or materialized view?

تفاوت View و Materialized View چیست؟

> نمای عادی تعریف پرس‌وجو است. نمای مادی‌شده نتیجه رو ذخیره می‌کنه و به تازه‌سازی نیاز دارد.

**Follow-up questions** #1025 تفاوت Row Store و Column Store چیست؟ · #1027 Star Schema چیست؟

## 1027. Data modeling choices — What is a star schema?

Star Schema چیست؟

> جدول واقعیت مرکزی مثل اقلام فروش به ابعاد زمان، کالا و مشتری وصل می‌شه.

**Follow-up questions** #1026 تفاوت View و Materialized View چیست؟ · #1028 چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

## 1028. Data modeling choices — How do you check reporting correctness?

چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

> تعداد و مجموع مبالغ رو برای بازهٔ بسته با پایگاه مرجع و در نظر گرفتن تأخیر انتقال تطبیق می‌دم.

**Follow-up questions** #1027 Star Schema چیست؟ · #1026 تفاوت View و Materialized View چیست؟

---

برای مطالعهٔ بیشتر · [PostgreSQL Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [MVCC](https://www.postgresql.org/docs/current/mvcc.html)

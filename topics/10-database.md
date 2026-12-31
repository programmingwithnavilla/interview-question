# Databases

## 116. How do you diagnose a slow query and choose an index? ★

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

> اول با همان پارامترهایی که کند بوده‌اند plan را می‌گیرم. اگر برای آخرین ۲۰ سفارش یک مشتری کل جدول اسکن و مرتب می‌شود، ایندکسی با customer_id و بعد زمان و شناسهٔ نزولی را امتحان می‌کنم. معیارم تغییر زمان اجرا و تعداد صفحه‌های خوانده‌شده است.

برای آخرین ۲۰ سفارش یک مشتری، کلید برابر customer_id و بعد زمان و شناسهٔ نزولی مناسب است. برای فیلتر کم‌انتخاب اسکن ترتیبی ممکن است ارزان‌تر باشد. ANALYZE واقعاً کوئری را اجرا می‌کند و هر ایندکس هزینهٔ نوشتن دارد.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**کلیدواژه‌ها** slow query explain analyze composite index btree بهینه سازی ایندکس مرکب

## 117. How does ACID apply to a bank transfer?

ACID را با انتقال پول توضیح دهید.

> در انتقال پول نباید از حساب اول کم شود ولی به دومی اضافه نشود. این اتمی بودن است. قواعدی مثل منفی نشدن مانده باید حفظ شوند. جداسازی تعیین می‌کند دو انتقال هم‌زمان چه اثری روی هم ببینند. دوام هم یعنی بعد از commit نتیجه طبق تضمین ذخیره‌سازی باقی بماند.

تراکنش به تنهایی قانون موجودی غیرمنفی را اختراع نمی‌کند. مبلغ مثبت، قید و به‌روزرسانی شرطی لازم است.

**کلیدواژه‌ها** atomicity consistency isolation durability اتمیک تراکنش

## 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

> در PostgreSQL با Read Committed دو SELECT در یک تراکنش ممکن است جواب متفاوتی بدهند. در Repeatable Read تصویر داده ثابت می‌ماند ولی هنوز دو نویسنده می‌توانند با تغییر دو ردیف جدا یک قاعدهٔ مشترک را بشکنند. Serializable در چنین تعارضی ممکن است یکی را مجبور به تکرار کند.

دو پزشک هر دو می‌بینند دیگری کشیک است و هم‌زمان خارج می‌شوند. برای قانون حداقل یک نفر از قفل مشترک روی ردیف شیفت یا Serializable با retry کل تراکنش استفاده می‌کنم. در PostgreSQL حالت Read Uncommitted مانند Read Committed است.

**کلیدواژه‌ها** read committed repeatable read serializable dirty read phantom non repeatable snapshot

## 119. How do deadlocks arise and how can you prevent them?

Deadlock چگونه ایجاد و مهار می‌شود؟

> اگر یک انتقال حساب A را قفل کرده و منتظر B باشد و انتقال دیگر برعکس، هیچ‌کدام جلو نمی‌رود. برای همین همیشه حساب‌ها را به ترتیب شناسه قفل می‌کنم. اگر دیتابیس یکی را به خاطر deadlock لغو کرد، کل آن تراکنش را با سقف تلاش از نو اجرا می‌کنم.

در انتقال وجه، هر دو حساب را به ترتیب شناسه قفل می‌کنم، کار شبکه را بیرون تراکنش می‌برم و در خطای قابل تکرار کل تراکنش را با سقف تلاش از نو انجام می‌دهم.

**کلیدواژه‌ها** بن بست قفل transaction retry lock timeout

## 120. How do you choose between SQL and NoSQL?

SQL و NoSQL را چگونه انتخاب می‌کنید؟

> از شکل داده و پرس‌وجوی اصلی شروع می‌کنم. دفتر مالی با قید و تراکنش و گزارش‌های چندجدولی معمولاً با SQL راحت‌تر است. اگر هر بار یک سند کامل با ساختار متغیر می‌خوانم، مدل سندی را هم می‌سنجم. صرفاً زیاد بودن داده دلیل مهاجرت به NoSQL نیست.

برای دفترکل از قیود و تراکنش رابطه‌ای استفاده می‌کنم. برای مشخصات متفاوت کالا اول JSONB در همان DB را می‌سنجم تا هزینهٔ دیتابیس دوم توجیه شود.

**کلیدواژه‌ها** relational document mongodb postgres رابطه ای سندی

## 121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?

تفاوت INNER JOIN و LEFT JOIN و شرط ON و WHERE چیست؟

> با INNER JOIN مشتری بدون سفارش در خروجی نیست ولی با LEFT JOIN می‌ماند. نکته این است که اگر بعداً در WHERE شرط پرداخت‌شده بودن سفارش را بگذارم دوباره آن مشتری حذف می‌شود. برای حفظ مشتری بی‌خرید شرط را در ON می‌گذارم.

برای شمارش سفارش پرداخت‌شده حتی برای مشتری بدون خرید، فیلتر را در ON و شمارش را روی شناسهٔ سفارش می‌گذارم تا پاسخ صفر باشد.

```sql
SELECT c.id, COUNT(o.id) AS paid_count
FROM customers c LEFT JOIN orders o
ON o.customer_id=c.id AND o.status='paid'
GROUP BY c.id;
```

**کلیدواژه‌ها** join group by count null مشتری بدون سفارش

## 122. How do you find the latest order per customer?

چگونه آخرین سفارش هر مشتری را پیدا می‌کنید؟

> برای هر مشتری با ROW_NUMBER سفارش‌ها را از جدید به قدیم شماره می‌زنم و ردیف یک را برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه را هم می‌گذارم تا در صورت برابر بودن زمان، جواب قطعی باشد.

MAX زمان به‌تنهایی بقیهٔ ستون‌ها را انتخاب نمی‌کند و ممکن است چند سفارش زمان برابر داشته باشند. برای پذیرش همهٔ تساوی‌ها از RANK با زمان تنها استفاده می‌کنم.

```sql
WITH ranked AS (
 SELECT o.*, row_number() OVER (
   PARTITION BY customer_id ORDER BY created_at DESC,id DESC
 ) AS rn FROM orders o
) SELECT * FROM ranked WHERE rn=1;
```

**کلیدواژه‌ها** row_number partition by window function rank group by آخرین رکورد

## 123. When should you denormalize data?

چه موقع داده را Denormalize می‌کنید؟

> اگر خواندن یک گزارش پرتکرار هزینهٔ زیادی دارد، گاهی نتیجهٔ تجمیع را از قبل ذخیره می‌کنم. قبلش باید معلوم باشد دادهٔ اصلی کجاست، چقدر تأخیر قابل قبول است و اگر نتیجهٔ آماده خراب شد چطور از نو ساخته می‌شود.

مجموع فروش روزانه را در جدول گزارش نگه می‌دارم و با دفتر فروش تطبیق می‌دهم. قیمت زمان خرید ماهیت تاریخی دارد و صرفاً کپی قیمت فعلی نیست.

**کلیدواژه‌ها** normalization 3nf افزونگی نرمال سازی

## 937. Index design — How do you order composite index columns?

**Scenario** کوئری اصلی فیلتر tenant_id و status دارد و نتیجه را بر اساس created_at نزولی می‌خواهد.

ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟

> برای آخرین سفارش‌های پرداخت‌شدهٔ یک شرکت، اول tenant_id و status را که با تساوی فیلتر می‌شوند می‌گذارم. بعد created_at و id را به ترتیب نمایش اضافه می‌کنم. با EXPLAIN می‌بینم مرتب‌سازی اضافه حذف شده یا نه.

**Example** با شناسهٔ یکتا در انتهای ترتیب، دو سفارش هم‌زمان هم جای ثابت دارند. اگر بیشتر گزارش‌ها فیلتر status ندارند اثر ستون میانی را در plan جدا بررسی می‌کنم.

```sql
CREATE INDEX orders_lookup ON orders
  (tenant_id, status, created_at DESC, id DESC);
```

## 938. Index design — What is a covering index?

Covering Index چیست؟

> ستون‌های لازم برای پاسخ را در ایندکس دارد تا مراجعه به جدول کمتر شود.

## 939. Index design — What does INCLUDE add in PostgreSQL?

پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟

> ستون‌های غیرکلیدی برای پوشش خروجی اضافه می‌کند بدون تغییر معنای مرتب‌سازی یا یکتایی کلید.

## 940. Index design — When does a partial index help?

Partial Index چه زمانی مؤثر است؟

> وقتی بخش کوچکی مانند سفارش باز زیاد خوانده می‌شود و شرط پرس‌وجو با predicate ایندکس سازگار است.

## 941. Index design — Why can a function prevent index use?

چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟

> عبارت مثل lower(email) با کلید خام متفاوت است. ایندکس عبارتی منطبق یا دادهٔ نرمال می‌خواهم.

## 942. Index design — Why not index every column?

چرا همه ستون‌ها را ایندکس نکنیم؟

> هر ایندکس هزینهٔ ذخیره، نوشتن و نگهداری و فشار کش دارد.

## 943. PostgreSQL index types — When is B-tree suitable?

**Scenario** محصول‌ها قیمت، ویژگی JSON، توضیح متنی و زمان ورود دارند.

چه زمانی از ایندکس B-tree استفاده کنیم؟

> وقتی فیلتر برابر یا بازه‌ای دارم، مثل پیدا کردن قیمت‌های بین دو عدد، B-tree اولین گزینه‌ای است که امتحان می‌کنم. ممکن است همان ایندکس ترتیب خروجی را هم تأمین کند.

## 944. PostgreSQL index types — When is GIN helpful?

چه زمانی ایندکس GIN مفید است؟

> اگر بخواهم بدانم کدام محصولات داخل ویژگی‌های JSONB یک مقدار مشخص دارند، GIN با عملگر مناسب می‌تواند این جست‌وجو را سریع‌تر کند. برای جست‌وجوی تمام‌متن هم کاربرد دارد.

## 945. PostgreSQL index types — Why use BRIN on large time-series tables?

چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟

> برای بازه‌های فیزیکی صفحه‌ها خلاصهٔ کوچک نگه می‌دارد و با همبستگی زمان و محل ذخیره مؤثر است.

## 946. PostgreSQL index types — What workloads suit GiST?

ایندکس GiST برای چه نوع داده و Query مناسب است؟

> داده‌های مکانی و هم‌پوشانی بازه با پشتیبانی نوع و operator class مناسب.

## 947. PostgreSQL index types — Can a unique index allow several NULLs?

آیا Unique Index می‌تواند چند NULL بپذیرد؟

> در PostgreSQL به‌طور پیش‌فرض بله. برای معنای متفاوت می‌توان قید متناسب با نسخه انتخاب کرد.

## 948. PostgreSQL index types — Why is a low-cardinality index sometimes useful?

چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟

> اگر یک مقدار نادر باشد، فیلتر همان مقدار حتی روی ستون دودویی بسیار انتخابی است.

## 949. Query plans — What does EXPLAIN show?

**Scenario** برنامه ۱۰۰ سطر تخمین زده ولی در اجرا یک میلیون سطر وارد join شده‌اند.

EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟

> طرح تخمینی اجرا، ترتیب عملگرها و هزینهٔ نسبی را بدون اجرای معمول پرس‌وجو نشان می‌دهد.

## 950. Query plans — What does ANALYZE add?

ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟

> اجرای واقعی، تعداد سطر، تکرار و زمان را می‌دهد. دستور تغییر داده اثر واقعی دارد.

## 951. Query plans — Why refresh statistics?

چرا آمار جدول را به‌روز کنیم؟

> توزیع داده بعد از واردات ممکن است تغییر کرده و تخمین قبلی دیگر نماینده نباشد.

## 952. Query plans — What do buffer hits mean?

Buffer Hit در Plan چه معنی دارد؟

> صفحه در بافر مشترک پیدا شده است. تعداد زیاد hit هنوز می‌تواند نشانهٔ کار اضافی باشد.

## 953. Query plans — Why look at loops?

چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

> هزینه یا سطر کوچک هر بار ممکن است در هزاران تکرار به گلوگاه اصلی تبدیل شود.

## 954. Join algorithms — When is a nested loop efficient?

**Scenario** جدول کوچک مشتری VIP با جدول بزرگ سفارش‌ها پیوند می‌خورد.

Nested Loop Join چه زمانی کارآمد است؟

> وقتی فقط چند مشتری VIP داریم و روی customer_id سفارش‌ها ایندکس هست، پیدا کردن سفارش هر مشتری با یک جست‌وجوی کوتاه می‌تواند ارزان‌تر از خواندن تمام سفارش‌ها باشد.

## 955. Join algorithms — How does a hash join work?

Hash Join چطور عمل می‌کند؟

> از یک سمت جدول هش می‌سازد و کلیدهای سمت دیگر را برای پیوند تساوی جست‌وجو می‌کند.

## 956. Join algorithms — When is a merge join attractive?

Merge Join چه زمانی مناسب است؟

> وقتی هر دو سمت مرتب‌اند یا هزینهٔ مرتب‌سازی با حجم خروجی توجیه دارد.

## 957. Join algorithms — What is a join spill?

Join Spill چیست؟

> ساختار میانی در حافظه جا نمی‌شود و استفاده از فایل موقت تأخیر را بالا می‌برد.

## 958. Join algorithms — Why can joining two child tables inflate sums?

چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟

> ترکیب هر پرداخت با هر قلم مقدار را چندبار می‌شمارد. هر مجموعه را پیش از join تجمیع می‌کنم.

## 959. SQL NULL semantics — COUNT(*) or COUNT(phone)?

**Scenario** از ده مشتری سه نفر شماره تلفن ندارند.

تفاوت COUNT(*) و COUNT(phone) چیست؟

> اگر از ده مشتری سه نفر شماره نداشته باشند، COUNT(*) جواب ۱۰ می‌دهد ولی COUNT(phone) فقط هفت مقدار غیر NULL را می‌شمارد.

## 960. SQL NULL semantics — Why avoid equality with NULL?

چرا با عملگر مساوی NULL را مقایسه نکنیم؟

> مقایسهٔ عادی نتیجهٔ نامعلوم می‌دهد. از IS NULL استفاده می‌کنم.

## 961. SQL NULL semantics — Why can NOT IN return no rows?

چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟

> وجود null در فهرست می‌تواند نتیجهٔ عدم تطابق را نامعلوم کند. NOT EXISTS معمولاً روشن‌تر است.

## 962. SQL NULL semantics — What does COALESCE return?

COALESCE چه چیزی برمی‌گرداند؟

> اولین مقدار غیرتهی را برای مقدار جایگزین نمایش انتخاب می‌کند.

## 963. SQL NULL semantics — How do you compare nullable values safely?

چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟

> در PostgreSQL از IS DISTINCT FROM برای تفاوت با رفتار معلوم در حضور null استفاده می‌کنم.

## 964. SQL reporting — WHERE or HAVING?

**Scenario** برای هر شهر رتبهٔ فروش، روند ماهانه و سهم هر سفارش از مجموع لازم است.

تفاوت WHERE و HAVING چیست؟

> با WHERE قبل از جمع زدن سفارش‌های لغوشده را کنار می‌گذارم. با HAVING بعد از گروه‌بندی فقط مشتری‌هایی را نگه می‌دارم که مجموع خریدشان از حد مشخصی بالاتر است.

## 965. SQL reporting — GROUP BY or window function?

فرق GROUP BY و Window Function چیست؟

> گروه‌بندی سطح ردیف را تغییر می‌دهد ولی تابع پنجره‌ای مقدار محاسبه‌شده را کنار هر ردیف نگه می‌دارد.

## 966. SQL reporting — RANK or DENSE_RANK?

تفاوت RANK و DENSE_RANK چیست؟

> در تساوی رتبهٔ بعدی در RANK فاصله دارد. DENSE_RANK شمارهٔ پیاپی می‌دهد.

## 967. SQL reporting — How do you compare the previous month?

چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟

> ابتدا ماهانه تجمیع و سپس LAG را با ترتیب ماه اعمال می‌کنم. ماه‌های غایب را در صورت نیاز پر می‌کنم.

## 968. SQL reporting — How do you compute a running sum?

چطور جمع تجمعی ردیف‌ها را حساب کنیم؟

> SUM روی پنجره با ترتیب قطعی و قاب سطری از ابتدا تا ردیف جاری می‌گیرم.

```sql
SELECT id, SUM(amount) OVER (ORDER BY created_at,id ROWS UNBOUNDED PRECEDING) FROM payments;
```

## 969. Common SQL tasks — How do you find duplicate emails?

**Scenario** فهرست ایمیل تکراری، مشتری بی‌خرید و کالاهای پرفروش لازم است.

چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟

> بر اساس ایمیل استانداردشده گروه‌بندی و گروه با شمار بیشتر از یک را می‌گیرم.

```sql
SELECT lower(email),count(*) FROM users WHERE email IS NOT NULL GROUP BY lower(email) HAVING count(*)>1;
```

## 970. Common SQL tasks — How do you find customers without orders?

چطور مشتریان بدون سفارش را پیدا کنیم؟

> برای هر مشتری نبود سفارش متناظر را با NOT EXISTS بررسی می‌کنم.

```sql
SELECT c.id FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id);
```

## 971. Common SQL tasks — How do you find the second distinct salary?

چطور دومین حقوق متمایز را پیدا کنیم؟

> درآمدهای متفاوت را نزولی مرتب و مقدار دوم را می‌گیرم.

```sql
SELECT DISTINCT salary FROM staff WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET 1;
```

## 972. Common SQL tasks — How do you find top three products per category?

چطور سه محصول برتر هر دسته را پیدا کنیم؟

> فروش هر محصول را جمع و در هر دسته با ROW_NUMBER مرتب می‌کنم. در پرس‌وجوی بیرونی حداکثر رتبهٔ سه را می‌گیرم.

## 973. Common SQL tasks — UNION or UNION ALL?

تفاوت UNION و UNION ALL چیست؟

> UNION ردیف‌های یکسان را یکی می‌کند ولی UNION ALL همه را نگه می‌دارد. اگر دو خرید با مبلغ یکسان دو رخداد مستقل باشند، حذف تکرار نتیجهٔ گزارش را خراب می‌کند.

## 974. Transaction boundaries — What does BEGIN establish?

**Scenario** ثبت فاکتور، کاهش موجودی و ثبت رخداد باید یا همگی موفق شوند یا هیچ‌کدام.

BEGIN در SQL چه مرزی ایجاد می‌کند؟

> مرز صریح تراکنش مشترک برای چند دستور روی همان اتصال.

## 975. Transaction boundaries — What is a savepoint?

Savepoint در تراکنش چیست؟

> نقطهٔ بازگشت جزئی درون تراکنش است و commit مستقل ایجاد نمی‌کند.

## 976. Transaction boundaries — What if an SQL statement fails in PostgreSQL?

اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟

> تا rollback کل یا بازگشت به savepoint معتبر، تراکنش خطادار نمی‌تواند عادی ادامه دهد.

## 977. Transaction boundaries — Why avoid network calls inside transactions?

چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟

> تأخیر نامحدود اتصال و قفل را نگه می‌دارد و اثر بیرونی با rollback برنمی‌گردد.

## 978. Transaction boundaries — Can a lost commit response be retried blindly?

اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

> خیر. ابتدا با کلید یکتای عملیات نتیجهٔ ثبت را بررسی می‌کنم.

## 979. Isolation anomalies — What is a dirty read?

**Scenario** دو تراکنش هم‌زمان روی شیفت و موجودی کار می‌کنند.

Dirty Read چیست؟

> مشاهدهٔ تغییر تأییدنشدهٔ تراکنش دیگر که ممکن است بعداً برگردد.

## 980. Isolation anomalies — What is a non-repeatable read?

Non-Repeatable Read چیست؟

> خواندن دوبارهٔ یک ردیف در همان تراکنش مقدار متفاوت تأییدشده می‌دهد.

## 981. Isolation anomalies — What is a phantom read?

Phantom Read چیست؟

> تکرار پرس‌وجوی شرطی مجموعهٔ متفاوتی از ردیف‌های منطبق را می‌بیند.

## 982. Isolation anomalies — What is a lost update?

Lost Update چیست؟

> نویسندهٔ دوم خروجی محاسبه‌شده از مقدار قدیمی را روی تغییر اول می‌نویسد.

## 983. Isolation anomalies — What is write skew?

Write Skew چیست؟

> هر طرف با اتکا به snapshot مشترک ردیف جدا را عوض می‌کند و قاعدهٔ چندردیفی نقض می‌شود.

## 984. Locking — What does SELECT FOR UPDATE lock?

**Scenario** دو صندوق‌دار آخرین کالا را رزرو می‌کنند و worker دیگری کارهای آماده را می‌خواند.

SELECT FOR UPDATE چه چیزی را قفل می‌کند؟

> ردیف انتخابی را تا پایان تراکنش در برابر نویسنده و قفل ناسازگار محافظت می‌کند.

## 985. Locking — Does FOR UPDATE block ordinary reads?

آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟

> در PostgreSQL خواندن معمول MVCC عموماً نسخهٔ قابل مشاهده را می‌خواند.

## 986. Locking — How does lock timeout differ from query timeout?

تفاوت lock_timeout و statement_timeout چیست؟

> lock_timeout فقط زمانی را محدود می‌کند که دستور منتظر قفل است. statement_timeout برای کل مدت اجرای دستور، از جمله همان انتظار، سقف می‌گذارد.

## 987. Locking — How do you find blockers?

چطور تراکنش مسدودکننده را پیدا کنیم؟

> فعالیت اتصال‌ها و pg_blocking_pids را با زمان آغاز تراکنش مقایسه می‌کنم.

## 988. Locking — Does locking a missing row prevent insertion?

آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟

> قفل ردیفی PostgreSQL روی ردیف غایب محافظ ایجاد نمی‌کند. قید یکتا یا هماهنگی مناسب لازم است.

## 989. MVCC maintenance — What does MVCC provide?

**Scenario** جدول نشست‌ها دائماً به‌روزرسانی می‌شود و اندازهٔ آن با تعداد رکورد فعال تناسب ندارد.

MVCC چه قابلیتی فراهم می‌کند؟

> با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تواند نسخهٔ قبلی معتبر را ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه را می‌بیند به سطح isolation بستگی دارد.

**Example** اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر را خوانده باشد، نشست دوم می‌تواند تغییر را commit کند و نشست اول همچنان نسخهٔ قبلی را ببیند.

## 990. MVCC maintenance — Why do dead tuples accumulate?

چرا Dead Tupleها جمع می‌شوند؟

> نسخه‌های قبلی پس از تغییر تا زمانی که دیگر لازم نباشند فیزیکی باقی می‌مانند.

## 991. MVCC maintenance — What does VACUUM reclaim?

VACUUM چه فضایی را آزاد می‌کند؟

> فضای نسخه‌های مردهٔ قابل حذف را عمدتاً برای استفادهٔ مجدد همان جدول آزاد می‌کند.

## 992. MVCC maintenance — Why can long transactions hurt cleanup?

چرا تراکنش طولانی پاک‌سازی نسخه‌های قبلی را عقب می‌اندازد؟

> snapshot قدیمی ممکن است هنوز به نسخه‌های قبلی نیاز داشته باشد و پاک‌سازی را عقب بیندازد.

## 993. MVCC maintenance — Why avoid casual VACUUM FULL?

چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟

> بازنویسی جدول قفل سنگین و فضای اضافی می‌خواهد. ابتدا علت انباشت را پیدا می‌کنم.

## 994. Constraints — Primary key or unique constraint?

**Scenario** در فاکتور، شناسهٔ مشتری باید معتبر، تعداد مثبت و شمارهٔ سند در هر شرکت یکتا باشد.

تفاوت Primary Key و Unique Constraint چیست؟

> کلید اصلی هویت غیرتهی ردیف است. چند قید یکتای دیگر هم می‌توان تعریف کرد.

## 995. Constraints — How do you enforce per-tenant uniqueness?

چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟

> روی ترکیب tenant_id و invoice_no قید یکتا می‌گذارم.

## 996. Constraints — Why pair CHECK with NOT NULL?

چرا CHECK را با NOT NULL ترکیب کنیم؟

> شرط مثبت به‌تنهایی ممکن است نتیجهٔ نامعلوم را رد نکند و null باقی بماند.

## 997. Constraints — When should deletion be restricted?

چه زمانی حذف ردیف والد را محدود کنیم؟

> وقتی حذف والد سابقهٔ لازم مثل سند مالی را خراب می‌کند.

## 998. Constraints — Does a foreign key create a child index automatically?

آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟

> در PostgreSQL معمولاً خیر. برای join و حذف والد ایندکس مناسب سمت فرزند را جدا بررسی می‌کنم.

## 999. Normalization — What does first normal form address?

**Scenario** اطلاعات آدرس مشتری در صد ردیف خرید و نام دسته در هر محصول تکرار شده است.

First Normal Form چه مشکلی را رفع می‌کند؟

> مقادیر هر ویژگی با دامنهٔ تعریف‌شده یکتا و بدون گروه‌های تکرارشونده در یک ردیف باشند.

## 1000. Normalization — What does second normal form remove?

Second Normal Form چه وابستگی‌ای را حذف می‌کند؟

> وابستگی جزئی ویژگی غیرکلیدی به بخشی از کلید کاندید مرکب.

## 1001. Normalization — What does third normal form target?

Third Normal Form چه چیزی را هدف قرار می‌دهد؟

> وابستگی انتقالی نامطلوب ویژگی‌های غیرکلیدی را با جدا کردن حقایق مستقل کاهش می‌دهد.

## 1002. Normalization — What is an update anomaly?

Update Anomaly چیست؟

> تغییر یک واقعیت در چند محل ممکن است بخشی را با مقدار قدیمی باقی بگذارد.

## 1003. Normalization — When is historical duplication correct?

چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟

> وقتی مقدار زمان رخداد مثل آدرس ثبت‌شدهٔ فاکتور خود یک واقعیت مستقل است.

## 1004. Partitioning — How does partition pruning work?

**Scenario** صدها میلیون رویداد بر اساس ماه ذخیره می‌شوند و نگهداری ۹۰ روز است.

Partition Pruning چطور عمل می‌کند؟

> برنامه‌ریز یا اجراکننده با شرط سازگار با کلید، بخش‌های نامرتبط را کنار می‌گذارد.

## 1005. Partitioning — Why partition by time?

چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟

> حذف بازهٔ قدیمی و خواندن بازهٔ محدود ساده‌تر می‌شود.

## 1006. Partitioning — What happens with too many partitions?

زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟

> هزینهٔ برنامه‌ریزی، metadata و نگهداری بالا می‌رود.

## 1007. Partitioning — Does partitioning spread writes across servers?

آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟

> نه. تقسیم منطقی در یک دیتابیس به‌تنهایی شاردینگ بین میزبان‌ها نیست.

## 1008. Partitioning — How do you handle future timestamps?

چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟

> پارتیشن بعدی را پیشاپیش می‌سازم و برای دادهٔ خارج محدوده مسیر و هشدار تعریف می‌کنم.

## 1009. Replication — Logical or physical replication?

**Scenario** خواندن گزارش از پایگاه ثانویه چند ثانیه عقب است.

تفاوت Logical Replication و Physical Replication چیست؟

> در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شوند. در تکثیر منطقی می‌توانم مثلاً فقط تغییرات جدول فروش را به سامانهٔ گزارش بفرستم.

**Example** برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی را بررسی می‌کنم.

## 1010. Replication — Synchronous or asynchronous commit?

فرق Synchronous Commit و Asynchronous Commit چیست؟

> انتظار تأیید کپی خطر از دست رفتن داده را با هزینهٔ تأخیر و وابستگی بیشتر کم می‌کند.

## 1011. Replication — How do you measure replica lag?

چطور Replica Lag را اندازه بگیریم؟

> فاصلهٔ موقعیت ثبت و بازپخش را با زمان و نرخ تغییرات کنار هم می‌بینم.

## 1012. Replication — Why can a replication slot fill disk?

چرا Replication Slot می‌تواند دیسک را پر کند؟

> مصرف‌کنندهٔ عقب‌مانده ممکن است مانع آزادسازی WAL موردنیاز شود.

## 1013. Replication — What is point-in-time recovery?

Point-in-Time Recovery چیست؟

> نسخهٔ پایه را بازیابی و لاگ ترتیبی را تا لحظهٔ هدف بازپخش می‌کنم.

## 1014. Connection pooling — What is the worst-case connection demand?

**Scenario** ده پردازش API هر کدام تا ۳۰ اتصال می‌خواهند ولی سقف دیتابیس ۲۰۰ است.

بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟

> ۳۰۰ اتصال فقط برای API که از سقف اسمی هم بیشتر است.

## 1015. Connection pooling — What does pool wait time reveal?

Pool Wait Time چه چیزی نشان می‌دهد؟

> زمان انتظار قبل از اجرای SQL را نشان می‌دهد و اشباع اتصال را از کندی کوئری جدا می‌کند.

## 1016. Connection pooling — Why release connections in finally?

چرا Connection را در finally آزاد کنیم؟

> در مسیر خطا هم اتصال به pool برمی‌گردد و نشت تدریجی ظرفیت رخ نمی‌دهد.

## 1017. Connection pooling — What is transaction pooling?

Transaction Pooling چیست؟

> اتصال سرور فقط در طول تراکنش به کاربر تخصیص می‌یابد. وضعیت وابسته به نشست را باید بررسی کرد.

## 1018. Connection pooling — Will increasing pool size always help?

آیا افزایش Pool Size همیشه مفید است؟

> نه. در اشباع CPU یا رقابت قفل، اتصال بیشتر ممکن است throughput را کمتر کند.

## 1019. Document modeling — Embed or reference?

**Scenario** سبد خرید چند قلم محدود دارد ولی کاربر ممکن است میلیون‌ها رخداد داشته باشد.

برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟

> فرزند محدود با عمر و دسترسی مشترک را توکار و مجموعهٔ بزرگ مستقل را با مرجع مدل می‌کنم.

## 1020. Document modeling — Why avoid unbounded arrays?

چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟

> سند، هزینهٔ تغییر و انتقال آن دائماً رشد می‌کند و ممکن است به سقف اندازه برسد.

## 1021. Document modeling — How do you prevent duplicate document keys?

چطور از کلیدهای تکراری Document جلوگیری کنیم؟

> ایندکس یکتای مناسب دامنه را در خود دیتابیس اعمال می‌کنم.

## 1022. Document modeling — When is a single-document update enough?

چه زمانی Update اتمیک یک Document کافی است؟

> اگر تمام قاعده و شرط نسخه داخل همان سند قابل اعمال باشد.

## 1023. Document modeling — Why validate flexible schemas?

چرا Schema منعطف را هم اعتبارسنجی کنیم؟

> تغییر نوع بی‌خبر میان اسناد، مرتب‌سازی و تفسیر سرویس‌های قدیمی را خراب می‌کند.

## 1024. Data modeling choices — OLTP or OLAP?

**Scenario** پایگاه عملیاتی سفارش زیر بار گزارش‌های سنگین چندساله کند شده است.

تفاوت OLTP و OLAP چیست؟

> ثبت یک سفارش نمونهٔ OLTP است. خواندن فروش سه سال گذشته به تفکیک شهر و ماه از جنس OLAP است. اجرای گزارش سنگین روی همان دیتابیس عملیاتی ممکن است ثبت سفارش را کند کند.

## 1025. Data modeling choices — Row store or column store?

تفاوت Row Store و Column Store چیست؟

> ردیفی برای خواندن و تغییر یک موجودیت و ستونی برای تحلیل چند ستون در حجم بالا مناسب است.

## 1026. Data modeling choices — View or materialized view?

تفاوت View و Materialized View چیست؟

> نمای عادی تعریف پرس‌وجو است. نمای مادی‌شده نتیجه را ذخیره می‌کند و به تازه‌سازی نیاز دارد.

## 1027. Data modeling choices — What is a star schema?

Star Schema چیست؟

> جدول واقعیت مرکزی مثل اقلام فروش به ابعاد زمان، کالا و مشتری وصل می‌شود.

## 1028. Data modeling choices — How do you check reporting correctness?

چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

> تعداد و مجموع مبالغ را برای بازهٔ بسته با پایگاه مرجع و در نظر گرفتن تأخیر انتقال تطبیق می‌دهم.

---

برای مطالعهٔ بیشتر · [PostgreSQL Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [MVCC](https://www.postgresql.org/docs/current/mvcc.html)

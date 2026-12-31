# Backend Interview Notes — 10 per Topic

از هر فصل ده سؤال برای مرور اولیه انتخاب شده است. اولویت‌ها بر اساس مثال‌های آزمون، بازخورد ارزیابی و کاربرد در تصمیم‌های فنی‌اند. شماره‌ها در همهٔ فایل‌ها یکسان‌اند.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

### 001. When should you use event-driven architecture?

وقتی سفارش پرداخت شد، سرویس پرداخت فقط خبر OrderPaid را منتشر می‌کند. انبار و حسابداری هر کدام کار خودشان را انجام می‌دهند. مزیتش این است که برای اضافه کردن سیستم امتیازدهی لازم نیست کد پرداخت را تغییر بدهیم. در عوض باید حواسمان به پیام تکراری و تأخیر مصرف‌کننده باشد.

**Example** برای ارسال رسید و امتیازدهی مناسب است. برای اعلام فوری مجاز بودن پرداخت، پاسخ هم‌زمان یا وضعیت صریح «در انتظار» لازم است.

### 002. How do queues, Pub/Sub and event streams differ?

اگر از سه کارگر فقط یکی باید رسید را بسازد، یک صف کافی است. اگر انبار و حسابداری هر دو باید از خرید باخبر شوند، برای هر کدام اشتراک جدا می‌گذارم. وقتی لازم است گزارش دیروز را دوباره بسازم، سراغ Stream می‌روم چون می‌توانم از offset قبلی بخوانم.

**Example** اگر قرار باشد هم انبار و هم حسابداری همهٔ سفارش‌ها را ببینند، وصل کردن هر دو به یک صف کاری اشتباه است. در آن حالت ممکن است سفارش ۴۲ را فقط انبار بگیرد و سفارش ۴۳ را فقط حسابداری. در RabbitMQ می‌شود دو صف جدا را به یک exchange وصل کرد.

### 003. Kafka or RabbitMQ for a new service?

سؤال اولم این است که بعد از مصرف، باز هم به پیام نیاز داریم؟ برای ساخت مجدد گزارش از تاریخچهٔ سفارش‌ها معمولاً Kafka را انتخاب می‌کنم. برای تقسیم کارهایی مثل ساخت PDF بین چند worker با مسیریابی و ACK جداگانه، RabbitMQ انتخاب ساده‌ای است.

**Example** مثلاً لاگ سفارش با نیاز بازسازی گزارش را روی Kafka و کار تولید PDF را در صف می‌گذارم. هزینهٔ عملیات، تأخیر و مهارت تیم را هم می‌سنجم. RabbitMQ هم قابلیت Streams دارد.

### 004. What do at-most-once, at-least-once and exactly-once guarantee?

در at-most-once ممکن است پیام از دست برود. در at-least-once پیام می‌تواند دوباره برسد، پس مصرف‌کننده باید تکرار را تحمل کند. وقتی می‌گوییم exactly-once باید محدوده‌اش را بگوییم. تضمین Kafka خودبه‌خود شامل برداشت از حساب بانکی نمی‌شود.

**Example** تراکنش Kafka می‌تواند offset و خروجی Kafka را با هم ثبت کند. فراخوانی API بانک خارج از آن است و به کلید یکتای پرداخت و تطبیق نتیجه نیاز دارد.

### 005. How do you prevent duplicate events from reducing stock twice?

فرض کنیم موجودی کم شده ولی قبل از ACK برنامه قطع شده است. پیام دوباره می‌رسد. برای همین شناسهٔ پیام و نام مصرف‌کننده را با قید یکتا، در همان تراکنشی ثبت می‌کنم که موجودی کم می‌شود. اگر شناسه تکراری بود فقط ACK می‌دهم.

**Example** اگر درج تکراری بود، اثر را تکرار نمی‌کنم. اگر تغییر موجودی ناموفق بود کل تراکنش برمی‌گردد. برای اثر خارجی از idempotency key همان سرویس استفاده می‌کنم.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

### 006. How does the transactional outbox solve the dual-write problem?

مشکل اینجاست که ممکن است سفارش در DB ثبت شود و درست قبل از ارسال پیام برنامه از کار بیفتد. راه‌حل Outbox است. سفارش و رویدادش با هم commit می‌شوند و یک پردازش جدا رویدادهای ارسال‌نشده را منتشر می‌کند. احتمال تکرار هنوز هست.

**Example** اگر relay بعد از publish و قبل از ثبت موفقیت قطع شود، رویداد دوباره می‌رسد. سن قدیمی‌ترین پیام منتشرنشده را پایش و برای پاک‌سازی رکوردهای ارسال‌شده برنامه تعیین می‌کنم.

### 007. How do you preserve event order per order ID in Kafka?

لازم نیست کل صف به ترتیب پردازش شود. برای من ترتیب رویدادهای هر سفارش مهم است. در Kafka کلید را orderId می‌گذارم، پردازش همان کلید را سری انجام می‌دهم و با شمارهٔ نسخه متوجه رویداد جاافتاده می‌شوم.

**Example** ترتیب لاگ درون پارتیشن است. اجرای موازی، retry جداگانه یا تغییر تعداد پارتیشن‌ها ممکن است ترتیب اثرها را بر هم بزند. شکاف نسخه را نگه می‌دارم و بازیابی می‌کنم.

### 008. How should retries and dead-letter queues handle a failing message?

اول می‌بینم تکرار اصلاً فایده‌ای دارد یا نه. اگر درگاه موقتاً 503 بدهد، با فاصلهٔ افزایشی و کمی اختلاف تصادفی چند بار تلاش می‌کنم. برای پیام با ساختار غلط، retry فایده‌ای ندارد. پیام را با علت خطا به DLQ می‌فرستم.

**Example** ارسال مطمئن به مسیر خطا را قبل از حذف پیام اصلی تضمین می‌کنم. پس از رفع علت، بازپخش محدود و تکرارپذیر انجام می‌دهم. برای ترتیب سخت، عبور از پیام خراب تصمیم دامنه است.

### 013. What if producers outpace consumers?

اول می‌بینم گلوگاه کجاست. اگر خود worker کم آورده باشد، تعدادش را بیشتر می‌کنم. اگر همه منتظر یک DB اشباع باشند، worker بیشتر اوضاع را بدتر می‌کند. آنجا باید هم‌زمانی و نرخ ورودی را محدود کرد و سن قدیمی‌ترین پیام را زیر نظر گرفت.

**Example** اگر ورودی ۱۲۰ و خروجی ۱۰۰ پیام در ثانیه باشد صف در یک دقیقه ۱۲۰۰ پیام بزرگ‌تر می‌شود. وقتی دیتابیس اشباع است افزایش worker فشار را بدتر می‌کند.

### 014. How does a saga coordinate a distributed transaction?

در Saga هر سرویس کار خودش را در یک تراکنش محلی انجام می‌دهد. مثلاً اول کالا رزرو و بعد پول کسر می‌شود. اگر پرداخت قطعاً رد شد باید رزرو را آزاد کرد. این کار جبرانی خودش ممکن است خطا بخورد، پس وضعیتش را هم ثبت می‌کنم.

**Example** رزرو کالا، برداشت و ارسال را در نظر بگیر. اگر ارسال ممکن نبود، بازپرداخت و آزادسازی رزرو خودشان عملیات قابل پیگیری و قابل تکرارند. جبران معادل rollback فوری نیست.

## [ORM, TypeORM and Prisma](topics/02-orm.md)

### 019. How do you generate, run and revert a TypeORM migration?

مثلاً برای اضافه کردن کد رهگیری، فیلد را به Order اضافه می‌کنم و با migration:generate اختلاف Entity و دیتابیس توسعه را می‌گیرم. SQL داخل up و down را می‌خوانم، روی دیتابیس آزمایشی رفت و برگشت را تست می‌کنم و بعد با migration:run نسخه را اعمال می‌کنم.

**Example** نمونه برای TypeORM 0.3 و CommonJS با ts-node است. فایل DataSource باید entity و migration را بشناسد و synchronize خاموش باشد. در تست، run سپس revert سپس run را امتحان می‌کنم. در تولید یک Job مسئول اجراست. برای ESM از typeorm-ts-node-esm استفاده می‌کنم.

```bash
npx typeorm-ts-node-commonjs migration:generate ./src/migrations/AddTracking -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:show -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d ./src/data-source.ts
```

### 020. How do you add a required column to 20 million rows without downtime?

اگر از همان اول ستون را NOT NULL کنم، نسخهٔ قبلی برنامه ممکن است نتواند سفارش ثبت کند. ابتدا ستون را nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی را دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید را اعمال می‌کنم.

**Example** در PostgreSQL برای کاهش زمان قفل سنگین از CHECK با NOT VALID و سپس VALIDATE جداگانه استفاده می‌کنم. برای هر batch نرخ lag و مدت قفل را می‌سنجم. مقدار ارز را از فاکتور معتبر می‌گیرم. DDL همچنان به قفل کوتاه نیاز دارد.

```sql
ALTER TABLE orders ADD COLUMN currency varchar(3);
-- Deploy new writers, backfill, then run in separate steps:
ALTER TABLE orders ADD CONSTRAINT currency_present CHECK (currency IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT currency_present;
ALTER TABLE orders ALTER COLUMN currency SET NOT NULL;
```

### 021. How do you detect and fix N+1 queries in TypeORM?

برای نمایش ۱۰۰ سفارش، یک بار سفارش‌ها را می‌خوانیم و داخل حلقه ۱۰۰ بار هم نام مشتری را می‌گیریم. این می‌شود N+1. اگر فقط نام مشتری لازم باشد همان یک JOIN کافی است. برای رابطه‌های پرحجم گاهی دو کوئری دسته‌ای بهتر جواب می‌دهند.

**Example** لاگ SQL را قبل و بعد مقایسه می‌کنم. برای دو رابطهٔ چندتایی مثل ۱۰ قلم و ۵ پرداخت، JOIN ممکن است برای یک سفارش ۵۰ ردیف بسازد. در این حالت بارگذاری دسته‌ای بهتر است.

```ts
const rows = await orders.createQueryBuilder('o')
  .leftJoin('o.customer', 'c')
  .select(['o.id AS id', 'c.name AS customer'])
  .where('o.status = :s', { s: 'paid' })
  .getRawMany()
```

### 022. How do you reserve the last item safely in a TypeORM transaction?

اگر موجودی را بخوانم و بعد کم کنم، دو خریدار ممکن است هر دو عدد یک را ببینند. شرط stock > 0 را داخل خود UPDATE می‌گذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو را می‌سازم تا خطای درج، کاهش موجودی را هم برگرداند.

**Example** در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId قید یکتا دارد تا تکرار همان درخواست دوباره اثر نگذارد.

```ts
await ds.transaction(async em => {
  const r = await em.createQueryBuilder().update(Product)
    .set({ stock: () => 'stock - 1' })
    .where('id = :id AND stock > 0', { id }).execute()
  if (r.affected !== 1) throw new Error('sold out')
  await em.insert(Reservation, { productId: id, requestId })
})
```

### 023. When do you use migrate dev, migrate deploy or db push in Prisma?

در توسعه با migrate dev تغییر مدل را به فایل migration تبدیل می‌کنم. فایل را بازبینی و همراه کد commit می‌کنم. در انتشار، migrate deploy فقط تغییرات معوق را اجرا می‌کند. db push برای نمونه‌سازی سریع مناسب است چون تاریخچهٔ migration نمی‌سازد.

**Example** برای اضافه کردن sku یکتا، ابتدا داده‌های تکراری را پیدا می‌کنم و SQL تولیدی را بازبینی می‌کنم. فایل migration را با کد commit می‌کنم. تولید Prisma Client را در build جداگانه انجام می‌دهم.

```bash
npx prisma migrate dev --name add_sku --create-only
# Review migration.sql, then apply in development
npx prisma migrate dev
npx prisma generate
# Release job
npx prisma migrate deploy
```

### 024. When should you use optimistic or pessimistic locking?

برای ویرایش پروفایل احتمال تعارض کم است. در UPDATE نسخهٔ قبلی را شرط می‌گذارم و اگر ردیفی تغییر نکرد به کاربر خبر می‌دهم. این حالت خوش‌بینانه است. وقتی برای تصمیم‌گیری باید چند مقدار را بخوانم و همان لحظه تغییر بدهم، در یک تراکنش کوتاه قفل بدبینانه می‌گیرم.

**Example** دو کاربر نسخهٔ ۷ را باز کرده‌اند. اولی به ۸ می‌رساند، دومی صفر ردیف می‌گیرد و باید داده را تازه کند. داشتن ستون version به‌تنهایی جای شرط UPDATE را نمی‌گیرد.

```sql
UPDATE profile SET name = $1, version = version + 1
WHERE id = $2 AND version = $3 RETURNING version;
```

### 025. How do migration:create, migration:generate and rollback work?

وقتی SQL خاصی مثل اصلاح داده می‌خواهم از migration:create برای فایل خالی استفاده می‌کنم. generate خودش از اختلاف مدل و دیتابیس SQL می‌سازد. revert فقط down آخرین migration اجراشده را صدا می‌زند، پس باید از قبل بدانم برگشت چه بلایی سر داده می‌آورد.

**Example** اگر تغییر نام به DROP و ADD تبدیل شده، قبل از اجرا SQL را اصلاح می‌کنم. بعد از انتشار روی چند محیط، اصلاح را با migration جدید می‌دهم. down دادهٔ حذف‌شده را خودکار برنمی‌گرداند.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

### 027. When do you need a TypeORM QueryRunner?

وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشد QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال را پس می‌دهم. برای کار معمولی همان callback تراکنش خواناتر است.

**Example** برای عملیات ساده callback تراکنش کوتاه‌تر است. در این مثال دو درج باید با هم موفق شوند. فراموشی release می‌تواند pool را تمام کند.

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

### 028. Which side of a one-to-many relation owns the foreign key?

کلید خارجی روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کند. سمت OneToMany در Order کمک می‌کند از روی سفارش به اقلامش برسیم.

**Example** وقتی رابطهٔ چندبه‌چند از محصول به سفارش تعداد و قیمت زمان خرید دارد، OrderItem را Entity مستقل می‌گیرم تا تغییر قیمت فردا فاکتور دیروز را عوض نکند.

### 153. How do you recover from a Prisma migration blocked by duplicate emails?

ابتدا مرحلهٔ شکست و تغییرات واقعاً اعمال‌شده را با migration و schema مقایسه می‌کنم. تکراری‌ها را با قاعدهٔ کسب‌وکار رفع می‌کنم. سپس یا مراحل ناقص را برمی‌گردانم و دوباره اجرا می‌کنم یا تغییرات را دستی تا وضعیت مطلوب کامل می‌کنم.

**Example** در Prisma، گزینهٔ --rolled-back در migrate resolve تاریخچه را برای اجرای دوباره اصلاح می‌کند و خودش DDL را برنمی‌گرداند. --applied فقط پس از تطبیق کامل ساختار مناسب است. در مثال زیر قبل از ایجاد UNIQUE، برای هر ایمیل چندحسابی مالک معتبر تعیین می‌شود. بعد از اصلاح، نتیجهٔ کوئری باید خالی باشد.

```sql
SELECT email,COUNT(*) FROM users WHERE email IS NOT NULL
GROUP BY email HAVING COUNT(*)>1;
```

## [Algorithms and Data Structures](topics/03-algorithms.md)

### 033. How do you implement binary search on a sorted array?

وسط آرایهٔ مرتب را با عدد موردنظر مقایسه می‌کنم. اگر عدد بزرگ‌تر باشد می‌دانم سمت چپ و خود وسط دیگر جواب نیستند. هر بار نصف بازه حذف می‌شود، پس زمان O(log n) است و در نسخهٔ حلقه‌ای فقط O(1) حافظهٔ اضافه لازم دارم.

**Example** برای [2,5,8,12,16] و هدف ۱۲ ابتدا ۸ را می‌بینم، سپس بازهٔ اندیس ۳ تا ۴ و پاسخ ۳. بازه بسته است و با mid±1 کوچک می‌شود. ورودی خالی یا نبود هدف، منفی یک می‌دهد.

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

### 034. Should you sort an array before searching it?

بستگی دارد چند بار قرار است جست‌وجو کنیم. برای یک بار، پیمایش O(n) از مرتب‌سازی مقایسه‌ای O(n log n) ارزان‌تر است. برای جست‌وجوهای بازه‌ای زیاد یک بار مرتب می‌کنم و بعد هر بار O(log n) هزینه می‌دهم. اگر فقط وجود یک مقدار مهم باشد، Set هم گزینهٔ خوبی است.

**Example** برای عضویت دقیق ۱۰هزار کد در یک میلیون رکورد، با حافظهٔ کافی Set را یک بار می‌سازم و هر بررسی به طور میانگین O(1) است. اگر اندیس اولیه مهم است Map از مقدار به فهرست اندیس‌ها می‌سازم.

### 035. How do you sort numbers and use multiple sort keys in JavaScript?

در جاوااسکریپت sort بدون comparator اعداد را مثل رشته مقایسه می‌کند و ممکن است ۱۰ را قبل از ۲ بگذارد. برای صعودی از (a,b) => a-b استفاده می‌کنم. اگر آرایهٔ اولیه باید بماند، اول یک کپی می‌گیرم.

**Example** در رتبه‌بندی، امتیاز بیشتر جلوتر و هنگام تساوی شناسهٔ کوچک‌تر جلوتر است. با کپی آرایه ورودی را حفظ می‌کنم. استاندارد JS مرتب‌سازی پایدار می‌خواهد ولی الگوریتم و پیچیدگی مشخصی تحمیل نمی‌کند.

```js
const nums = [10,2,1]
const sorted = [...nums].sort((a,b)=>a-b) // [1,2,10]
const rank = rows => [...rows].sort((a,b)=>b.score-a.score || a.id-b.id)
```

### 036. How do you find the first and last occurrence of a value?

یک بار اولین خانه‌ای را پیدا می‌کنم که مقدارش حداقل x است و بار دوم اولین خانه‌ای که از x بزرگ‌تر است. اگر این دو اندیس برابر باشند، x وجود ندارد. وگرنه اندیس دوم منهای یک آخرین وقوع است. هر دو جست‌وجو با هم O(log n) زمان می‌برند.

**Example** برای [1,2,2,2,4] و x=2 مرزها ۱ و ۴ هستند، پس جواب [1,3] است. بازه نیمه‌باز است و اگر مرزها برابر باشند هدف وجود ندارد. زمان O(log n) و حافظه O(1).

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

### 037. How do quicksort, merge sort and heapsort compare?

اگر ترتیب اقلام مساوی مهم باشد Merge Sort پایدار انتخاب خوبی است ولی برای آرایه بافر O(n) می‌خواهد. Heap Sort زمان بدترین حالت O(n log n) و حافظهٔ کم دارد. Quick Sort معمولاً سریع است ولی با تقسیم‌های نامتوازن ممکن است به O(n²) برسد.

**Example** برای ادغام فایل‌های مرتب روی دیسک از Merge خارجی استفاده می‌کنم. برای حافظهٔ محدود Heap و اگر سرعت میانگین مهم باشد Quick با محور تصادفی مناسب است. Quick و Heap معمولاً پایدار نیستند. در Quick فضای پشته هم حساب می‌شود.

### 038. How do you merge sorted arrays and implement merge sort?

برای ادغام، یک اشاره‌گر ابتدای هر آرایه می‌گذارم و هر بار کوچک‌تر را برمی‌دارم. ادغام دو آرایه O(n+m) است. در Merge Sort آرایه را تا بخش‌های تک‌عضوی نصف می‌کنیم و همین ادغام را در هر سطح انجام می‌دهیم. کل زمان O(n log n) می‌شود.

**Example** ادغام [1,4] و [2,3] خروجی [1,2,3,4] می‌دهد. در تساوی، انتخاب از چپ ترتیب قبلی را نگه می‌دارد. اوج حافظهٔ کمکی O(n) است. استفاده از shift تکراری ممکن است هزینهٔ جابه‌جایی اضافه کند.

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

### 039. How do you search a rotated sorted array in logarithmic time?

نکته اینجاست که اگر مقادیر یکتا باشند، دست‌کم یکی از دو نیمه مرتب است. اول آن نیمه را پیدا می‌کنم و می‌بینم هدف در محدوده‌اش هست یا نه. با حذف نیم دیگر در هر مرحله زمان O(log n) و حافظه O(1) می‌شود.

**Example** در [4,5,6,7,0,1,2] برای صفر، وسط ۷ است. بخش [4,7] مرتب است و صفر در آن نیست، پس به راست می‌روم و اندیس ۴ را می‌یابم. با تکرارهای مبهم بدترین زمان می‌تواند خطی شود.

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

### 040. How do you find the top 10 values in a stream?

لازم نیست چند میلیون عدد را مرتب کنم. یک min-heap ده‌تایی نگه می‌دارم. وقتی پر شد، ریشه کوچک‌ترین عدد بین ده عدد برتر است. فقط عددی که از ریشه بزرگ‌تر باشد وارد این جمع می‌شود. برای k عضو زمان O(n log k) و فضا O(k) است.

**Example** برای k=3 و ورودی [5,1,9,7,2] ابتدا ریشه ۱ است، ۷ جای آن می‌آید و ۲ رد می‌شود. نتیجه ۵،۷،۹ است. اگر خروجی مرتب بخواهند این k عضو را جدا مرتب می‌کنم.

### 041. How do you merge overlapping intervals?

اول بازه‌ها را بر اساس زمان شروع مرتب می‌کنم. اگر بازهٔ بعدی با آخرین بازهٔ خروجی تداخل داشت، پایان را برابر بزرگ‌ترِ دو پایان می‌گذارم. وگرنه یک بازهٔ تازه به خروجی اضافه می‌کنم. هزینهٔ اصلی همان مرتب‌سازی است.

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

### 154. Why can sorted search results skip or repeat items between pages?

ترتیب فقط بر اساس قیمت یا امتیاز، میان کالاهای مساوی قطعی نیست. کلید یکتای دوم می‌گذارم و بعد از زوج مرتب آخر ادامه می‌دهم. برای ثابت ماندن داده طی صفحات، snapshot لازم است.

**Example** در Elasticsearch برای صفحه‌بندی عمیق از search_after با مقادیر sort آخرین نتیجه و در صورت نیاز PIT استفاده می‌شود. فرض کن کلیدها (100,7)، (100,9) و (120,2) باشند. بعد از اولی شرط قیمت بزرگ‌تر از ۱۰۰، کالای ۹ را حذف می‌کند. مقایسهٔ زوجی آن را نگه می‌دارد. با PIT همهٔ مقادیر sort برگشتی از جمله کلید رفع تساوی را منتقل می‌کنم.

## [Web Services and WebSockets](topics/04-web.md)

### 051. When should you use WebSocket, HTTP, SSE or long polling?

برای ثبت سفارش یک درخواست HTTP کافی است. اگر فقط درصد پیشرفت را از سرور می‌خواهم SSE ساده است. برای چت که هر دو طرف مرتب پیام می‌فرستند WebSocket می‌خواهم. در Long Polling سرور درخواست را تا رسیدن خبر یا اتمام مهلت باز نگه می‌دارد و کلاینت دوباره درخواست می‌زند.

**Example** برای چت و تایپ زنده WebSocket، برای درصد پیشرفت خروجی اکسل SSE و برای ثبت درخواست ساخت خروجی POST مناسب است. در SSE با شناسهٔ رخداد و نگهداری تاریخچه می‌توان بعد از قطع از Last-Event-ID ادامه داد.

### 052. How do you scale Socket.IO across multiple pods?

فرض کنیم من به پاد A وصلم و شما به B. اگر A پیام را فقط روی اتصال‌های خودش بفرستد، شما چیزی نمی‌گیرید. برای همین بین پادها یک adapter مشترک مثل Redis می‌گذارم. اگر polling هم فعال باشد، درخواست‌های یک نشست باید با sticky session به همان پاد برسند.

**Example** اگر سارا روی A و علی روی B باشند، emit محلی کافی نیست. در حالت فقط WebSocket اتصال ثابت است و برای همان اتصال sticky لازم نیست. تاریخچهٔ پیام را جدا ذخیره می‌کنم تا با قطع Redis یا reconnect قابل بازیابی باشد.

### 053. How does an idempotency key prevent a duplicate charge after a timeout?

نرسیدن پاسخ لزوماً به معنی ناموفق بودن پرداخت نیست. برای هر بار تصمیم به پرداخت یک Idempotency-Key می‌سازم و در تلاش مجدد همان را می‌فرستم. سرور برای همان کاربر، کلید و مبلغ، نتیجهٔ قبلی را برمی‌گرداند. اگر وضعیت بانک هنوز معلوم نیست، اول با مرجع قبلی استعلام می‌گیرم.

**Example** نمونهٔ مستند Shopify در سرویس پرداخت GraphQL کلید را ورودی اجباری کرده و برای درخواست هم‌زمان با همان کلید قفل می‌گیرد و 409 می‌دهد. در طراحی زیر برای REST، کلید با بدنهٔ متفاوت رد می‌شود و نتیجهٔ مبهم بانک با همان مرجع استعلام می‌شود.

```http
POST /payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: invoice-82-attempt-1

{"invoiceId":82,"amount":45000,"currency":"IRR"}
```

### 054. REST, GraphQL, gRPC or SOAP for an order service?

برای API عمومی سفارش معمولاً REST کافی است. اگر کلاینت‌ها ترکیب‌های متفاوتی از اطلاعات می‌خواهند GraphQL را بررسی می‌کنم. بین دو سرویس داخلی با قرارداد مشخص و نیاز به streaming، gRPC مناسب است. برای اتصال به بانکی که WSDL داده، از SOAP استفاده می‌کنم.

**Example** برای صفحهٔ موبایل با سفارش و آدرس و اقلام، GraphQL تعداد رفت‌وبرگشت را کم می‌کند اما هزینهٔ resolver و N+1 را باید محدود کرد. برای بانک دارای WSDL همان SOAP و برای ارتباط داخلی پرتعداد gRPC را با تست تأخیر ارزیابی می‌کنم.

### 055. How would you design an API for a two-minute report job?

لازم نیست اتصال کاربر را دو دقیقه باز نگه دارم. درخواست را ثبت می‌کنم و با 202 و آدرس پیگیری برمی‌گردانم. یک worker گزارش را می‌سازد. کاربر با GET همان آدرس می‌بیند گزارش در صف است، تمام شده یا خطا خورده.

**Example** اگر پس از ثبت کار صف قطع شود، Outbox یا اسکن کارهای pending لازم است. با همان کلید درخواست job تکراری نمی‌سازم. مالکیت گزارش در هر GET کنترل و لینک دانلود زمان‌دار می‌شود.

```http
HTTP/1.1 202 Accepted
Location: /jobs/42
Retry-After: 5
Content-Type: application/json

{"id":42,"status":"queued"}
```

### 056. How do you process payment webhooks reliably?

ابتدا اصالت پیام را طبق مستند درگاه بررسی می‌کنم. شناسهٔ رویداد را یکتا ذخیره می‌کنم و بعد پاسخ موفق می‌دهم. قبل از تغییر وضعیت سفارش، مبلغ، مرجع و نتیجه را با بانک تطبیق می‌دهم. رسیدن دوبارهٔ همان پیام نباید باعث دو بار ارسال کالا شود.

**Example** اگر paid دوبار و pending دیرتر رسید، سفارش نباید دوبار ارسال شود یا به عقب برگردد. با جدول گذار وضعیت و قید یکتای اثر این را کنترل می‌کنم. در صورت شکست ذخیره‌سازی، موفقیت کاذب نمی‌دهم.

### 057. What is the difference between a socket, WebSocket and Socket.IO?

سوکت نقطهٔ ارتباط برنامه با شبکه است. WebSocket پروتکل تبادل دوطرفهٔ پیام روی یک اتصال ماندگار است. Socket.IO روی این ارتباط امکاناتی مثل room، رویداد و اتصال مجدد می‌دهد و پروتکل خودش را دارد. برای همین کلاینت خام WebSocket مستقیماً با آن کار نمی‌کند.

**Example** کلاینت خام WebSocket مستقیماً با سرور Socket.IO سازگار نیست. در اتصال کلاسیک HTTP/1.1، WebSocket با درخواست Upgrade و پاسخ 101 شروع می‌شود.

### 059. Which HTTP methods are idempotent?

معیار idempotent بودن اثر نهایی چند درخواست یکسان است. GET و PUT و DELETE این ویژگی را طبق معنای HTTP دارند. POST و PATCH الزاماً ندارند. مثلاً «تعداد را ۳ کن» با تکرار تغییری نمی‌کند ولی «۳ تا اضافه کن» هر بار نتیجه را عوض می‌کند.

**Example** تنظیم تعداد به ۳ می‌تواند PATCH تکرارپذیر باشد، افزودن ۳ نیست. اولین DELETE ممکن است 204 و دومی 404 بدهد اما وضعیت نهایی یکی است.

### 060. When should an API return 400, 401, 403, 409, 422 or 429?

اگر JSON خراب باشد 400، اگر هویت معتبر نباشد 401 و اگر کاربر شناخته‌شده مجوز نداشته باشد 403 می‌دهم. تداخل با وضعیت فعلی مثل ایمیل تکراری 409 است. برای ورودی قابل خواندن با معنای نامعتبر 422 و برای عبور از سقف درخواست 429 مناسب است.

**Example** مثال ثبت کاربر با ایمیل تکراری 409 است. خرابی داخلی 500، پاسخ نامعتبر upstream در gateway کد 502، عدم آمادگی موقت 503 و timeout در gateway کد 504 می‌دهد.

### 062. How do you paginate a changing list of orders?

برای صفحهٔ بعد، زمان و شناسهٔ آخرین سفارش صفحهٔ قبل را به عنوان cursor نگه می‌دارم و ادامه را از روی همین دو مقدار می‌خوانم. شناسه برای وقتی است که چند سفارش زمان یکسان دارند. در صفحه‌های عمیق دیگر لازم نیست مثل OFFSET هزاران ردیف اول را رد کنیم.

**Example** اگر سه سفارش زمان یکسان دارند، زمان تنها باعث حذف نتیجه می‌شود. cursor باید به فیلتر و tenant محدود باشد. برای snapshot دقیق با ویرایش هم‌زمان به نسخهٔ ثابت داده نیاز است.

```sql
SELECT id,created_at FROM orders
WHERE customer_id=$1 AND (created_at,id)<($2,$3)
ORDER BY created_at DESC,id DESC LIMIT 20;
```

## [System Design](topics/05-system.md)

### 065. How do you start a system design interview and estimate capacity?

اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تواند منتظر بماند. بعد مسیر یک خواندن و یک نوشتن را می‌کشم. از روی همین دو مسیر می‌شود فهمید کجا به ایندکس، کش، صف یا نمونهٔ بیشتر نیاز داریم.

**Example** فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

### 066. How would you design a highly available order service?

اول بررسی می‌کنم با حذف یک ماشین یا یک ناحیه چه چیزی از کار می‌افتد. API را در چند ناحیه پشت load balancer می‌گذارم. برای DB هم replica، انتخاب رهبر و جلوگیری از نوشتن هم‌زمان دو رهبر لازم است. در آخر باید نشان بدهم ظرفیت باقی‌مانده جواب پیک را می‌دهد.

**Example** مثلاً با ۶ Pod در ۳ ناحیه، خرابی یک ناحیه ۴ Pod باقی می‌گذارد. اگر پیک به ۵ نیاز دارد طرح کافی نیست. قطع یک ناحیه را آزمایش می‌کنم و نرخ موفقیت، تأخیر و دادهٔ ازدست‌رفته را می‌سنجم.

### 067. How do vertical scaling, horizontal scaling, replication and sharding differ?

اگر به همان ماشین CPU و RAM اضافه کنم مقیاس عمودی است. اگر تعداد ماشین‌ها را بیشتر کنم افقی است. Replica کپی همان داده است و به خواندن و بازیابی کمک می‌کند. در Sharding هر گره بخشی از داده را نگه می‌دارد تا بار ذخیره و نوشتن پخش شود.

**Example** برای کاتالوگ با ۹۵٪ خواندن ابتدا plan و cache، سپس read replica را بررسی می‌کنم. اگر نوشتن یک tenant بسیار داغ است، شارد صرفاً با tenantId فشار او را پخش نمی‌کند. کلید را از الگوی بار انتخاب می‌کنم.

### 068. How would you sell 100 tickets under 10,000 concurrent requests?

مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت را در یک تراکنش انجام می‌دهم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو را عوض کند.

**Example** اگر پرداخت بعد از انقضا رسید، وضعیت را خودکار به sold تغییر نمی‌دهم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شود.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

### 069. How would you design a URL shortener at scale?

برای هر لینک شناسهٔ یکتا می‌سازم و نمایش Base62 آن را به عنوان کد کوتاه می‌دهم. موقع باز کردن لینک، اول کش و بعد جدول نگاشت را می‌خوانم. اگر مقصد قابل تغییر باشد redirect موقت می‌دهم. آمار کلیک را جدا ثبت می‌کنم تا باز شدن لینک معطل نماند.

**Example** با ۱ میلیون لینک روزانه، در ۵ سال حدود ۱٫۸۲۵ میلیارد لینک داریم. فضای ۶ رقم Base62 حدود ۵۶٫۸ میلیارد است. این ظرفیت مانع تصادم کد تصادفی نمی‌شود و قید یکتا لازم است. شمارش کلیک را غیرهم‌زمان و مقصد را از نظر سوءاستفاده کنترل می‌کنم.

### 070. How would you build a distributed rate limiter?

اگر روی هر پاد جدا سقف بگذارم، سهمیهٔ کاربر با تعداد پادها تغییر می‌کند. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشد. اگر توکن نداشت 429 و زمان انتظار می‌دهم.

**Example** با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکن است چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت را محدود و برای خواندن عمومی سقف محلی موقت می‌گذارم.

### 071. Why might an order disappear immediately after a successful write?

اول نگاه می‌کنم نوشتن و خواندن از کدام دیتابیس بوده. ممکن است سفارش روی primary ثبت شده ولی replica هنوز به آن نرسیده باشد. برای نمایش بلافاصله بعد از خرید از primary می‌خوانم یا صبر می‌کنم تا replica به نسخهٔ ثبت‌شده برسد.

**Example** نمونهٔ مستند GitHub از رخداد نوامبر ۲۰۲۰ نشان می‌دهد عقب‌ماندگی MySQL و افزایش کوئری‌ها باعث شد بخشی از درخواست‌های توکن GitHub App روی دادهٔ قدیمی شکست بخورد. سناریوی سفارش کاربرد همین درس است. retry بدون سقف بار را بیشتر می‌کند.

### 072. How does CAP apply during a network partition?

وقتی ارتباط دو ناحیه قطع می‌شود، اگر هر دو آخرین صندلی را بفروشند دیگر نمی‌توانیم یک وضعیت سازگار داشته باشیم. برای رزرو فقط سمت دارای حق نوشتن را فعال نگه می‌دارم. برای شمارندهٔ لایک می‌توان هر دو سمت را باز گذاشت و بعداً تغییرات را ادغام کرد.

**Example** برای آخرین صندلی فقط سمت دارای حق نوشتن رزرو قطعی می‌دهد. برای شمارندهٔ پسند هر دو سمت می‌توانند تغییر را بپذیرند و بعد ادغام کنند. availability در CAP با درصد uptime یکسان نیست.

### 073. How do RTO, RPO, SLO and SLA differ?

RTO می‌گوید تا چه مدت باید سرویس را برگردانیم. RPO می‌گوید از دست رفتن دادهٔ چه بازه‌ای قابل قبول است. SLI چیزی است که می‌سنجیم، SLO هدف تیم برای آن شاخص است و SLA تعهدی است که به مشتری داده‌ایم.

**Example** برای RTO سی دقیقه و RPO پنج دقیقه باید بازیابی واقعی و به‌روز بودن log را تست کرد. SLO زمانی ۹۹٫۹٪ در ۳۰ روز حدود ۴۳ دقیقه و ۱۲ ثانیه بودجهٔ قطعی دارد. در SLO مبتنی بر درخواست، بودجه با تعداد درخواست سنجیده می‌شود.

### 076. How do you prevent cascading failures from a slow dependency?

نمی‌گذارم کندی یک سرویس تمام اتصال‌ها را مصرف کند. برای هر وابستگی مهلت و سقف هم‌زمانی جدا می‌گذارم. اگر خطا ادامه داشت با circuit breaker موقتاً تماس را قطع و بعد با چند درخواست محدود وضعیت را امتحان می‌کنم.

**Example** برای صفحهٔ کالا پیشنهادهای شخصی را می‌توان حذف کرد اما قیمت نامعتبر را قطعی نشان نمی‌دهم. سه لایه با سه تلاش در هر لایه ممکن است ۲۷ درخواست به مقصد بفرستند. retry را در یک نقطه با بودجه محدود می‌کنم.

## [NestJS](topics/06-nest.md)

### 078. How does dependency injection work in NestJS?

اگر Checkout خودش با new درگاه بانک را بسازد، برای تست هم به همان درگاه وابسته می‌شوم. در Nest فقط وابستگی را در constructor اعلام می‌کنم. Nest از روی token می‌فهمد کدام provider را تحویل بدهد. در تست همان token را به یک درگاه آزمایشی وصل می‌کنم.

**Example** چون interface تایپ‌اسکریپت در runtime حذف می‌شود از Symbol مشترک استفاده می‌کنم. در ماژول، provider و Checkout را ثبت می‌کنم. برای مصرف بیرونی token را export و ماژول را import می‌کنم.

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

### 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?

اول Middleware اجرا می‌شود، بعد Guard، بعد بخش ورودی Interceptor و سپس Pipe. حالا متد Controller اجرا می‌شود. موقع برگشت، Interceptorها به ترتیب عکس اجرا می‌شوند. Filter مرحلهٔ ثابت این مسیر نیست و فقط در صورت باقی ماندن خطای مدیریت‌نشده وارد می‌شود.

**Example** مثال POST سفارش را در نظر بگیر. ابتدا requestId می‌سازم، بعد مجوز خرید را می‌سنجم، زمان‌گیری را شروع می‌کنم و سپس DTO را اعتبارسنجی می‌کنم. اگر Guard رد کند Pipe و handler اجرا نمی‌شوند. سرویس در صورت فراخوانی متد کنترلر وارد کار می‌شود.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

### 080. How does NestJS order global, controller and route-level handlers?

در مسیر ورود، ترتیب معمول از global به controller و بعد route است. در برگشت Interceptor مربوط به route زودتر تمام می‌شود. برای خطا برعکس از نزدیک‌ترین Filter به متد شروع می‌کنیم. اگر همان‌جا خطا گرفته شد، خودکار به Filter بعدی نمی‌رود.

**Example** برای دو interceptor سراسری A و متد B، ترتیب A-in سپس B-in سپس B-out و A-out است. در چند پارامتر، اعمال Pipe پارامتری از آخرین پارامتر به اول شروع می‌شود. استثنای گرفته‌شده در فیلتر محلی خودکار به فیلتر بالاتر نمی‌رود.

### 081. When should you use middleware, a guard, a pipe or an interceptor?

برای شناسهٔ درخواست Middleware می‌گذارم. برای اینکه چه کسی اجازهٔ اجرای متد را دارد Guard، برای تبدیل و بررسی پارامتر Pipe و برای زمان‌گیری دور اجرای متد Interceptor مناسب است.

**Example** برای حذف سفارش، شناسهٔ رهگیری در Middleware، نقش مدیر در Guard، تبدیل id در ParseIntPipe و ثبت مدت پاسخ در Interceptor است. کنترل مالکیت منبع را هم در مسیر کسب‌وکار اعمال می‌کنم.

### 082. How do singleton, request and transient provider scopes differ?

در حالت پیش‌فرض، مصرف‌کننده‌ها معمولاً یک نمونه از provider ثبت‌شده را شریک می‌شوند. با REQUEST برای هر درخواست نمونه‌ای جدا داریم. با TRANSIENT هر مصرف‌کننده‌ای که آن را تزریق کند نمونهٔ خودش را می‌گیرد.

**Example** اگر userId را روی فیلد سرویس singleton ذخیره کنم درخواست‌ها ممکن است دادهٔ هم را ببینند. Request scope می‌تواند در زنجیرهٔ وابستگی به مصرف‌کننده سرایت و هزینهٔ ساخت ایجاد کند.

### 083. When do you use useValue, useClass, useFactory and useExisting?

اگر شیء آماده دارم useValue، اگر می‌خواهم Nest یک کلاس بسازد useClass و اگر ساخت به تنظیمات یا کار async وابسته باشد useFactory می‌گذارم. useExisting یعنی یک نام دیگر برای همان provider قبلی.

**Example** برای تست ایمیل useValue، ساخت client بر اساس ConfigService با useFactory و اشتراک همان logger روی دو token با useExisting مناسب است. ثبت مجدد کلاس ممکن است نمونهٔ جدا بسازد.

### 084. How do you debug a NestJS dependency resolution error?

از شمارهٔ پارامتری که Nest در خطا داده شروع می‌کنم. معمولاً یا provider در ماژول خودش ثبت نشده، یا export نشده، یا ماژول مصرف‌کننده آن را import نکرده است. اگر پارامتر interface باشد، token زمان اجرا را هم چک می‌کنم.

**Example** اگر OrdersService و PaymentsService همدیگر را صدا می‌زنند، هماهنگی را به Checkout منتقل می‌کنم. forwardRef راه‌حل موقت ارجاع چرخه‌ای است و وابستگی مفهومی را از بین نمی‌برد.

### 085. How does ValidationPipe work with DTOs?

فرض کنیم در فرم ثبت‌نام کسی فیلد isAdmin فرستاده باشد. با whitelist فیلدهای بدون decorator اعتبارسنجی حذف می‌شوند و اگر forbidNonWhitelisted هم فعال باشد درخواست رد می‌شود. transform هم ورودی را به نمونهٔ کلاس DTO تبدیل می‌کند.

**Example** برای ثبت‌نام، اگر کاربر isAdmin بفرستد آن را رد می‌کنم و فقط فیلد مجاز را به Entity می‌دهم. DTO باید در runtime موجود باشد. برای تبدیل قطعی id مسیر می‌توان ParseIntPipe گذاشت.

```ts
app.useGlobalPipes(new ValidationPipe({
  transform: true, whitelist: true, forbidNonWhitelisted: true
}))
```

### 086. How do send and emit differ in NestJS microservices?

اگر برای ادامهٔ کار منتظر جواب هستم، از send و MessagePattern استفاده می‌کنم. Observable خروجی send باید مصرف شود. وقتی فقط خبر می‌دهم سفارش پرداخت شده، emit و EventPattern مناسب‌اند. شروع انتشار به معنی تمام شدن کار مصرف‌کننده نیست.

**Example** برای استعلام قیمت از firstValueFrom به همراه timeout استفاده می‌کنم. برای OrderPaid از رویداد استفاده می‌کنم. emit به‌تنهایی تضمین دوام، پردازش موفق یا پیاده‌سازی Outbox نیست.

### 600. Request lifecycle — Does the guard see transformed DTO values?

Guard قبل از Pipe اجرا می‌شود. مثلاً اگر id در URL رشته باشد، Guard نمی‌تواند فرض کند ParseIntPipe قبلاً آن را به عدد تبدیل کرده است.

**Example** درخواست ساخت سفارش دارای توکن نامعتبر و تعداد کالای منفی است. در این حالت اگر Guard توکن را نپذیرد، نتیجه باید خطای احراز هویت باشد و اعتبارسنج تعداد کالا اصلاً فراخوانی نشود.

## [JavaScript and TypeScript](topics/07-javascript.md)

### 088. How do JavaScript Proxy and Reflect work?

Proxy به من اجازه می‌دهد وقتی کسی یک ویژگی شیء را می‌خواند یا تغییر می‌دهد، وسط کار یک قاعده اجرا کنم. مثلاً در set قیمت منفی را رد می‌کنم و بقیهٔ مقدارها را با Reflect.set به همان روش عادی روی شیء می‌نویسم.

**Example** در این مثال قیمت منفی رد می‌شود. trap مربوط به set باید نتیجهٔ بولی موفقیت را برگرداند. دسترسی مستقیم به شیء اصلی از Proxy عبور نمی‌کند، بنابراین اعتبارسنجی سمت سرور هنوز لازم است.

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

### 089. How do you detect and prevent memory leaks in Node.js?

اگر بعد از هر قطع اتصال، listener هنوز socket را نگه داشته باشد، GC نمی‌تواند حافظه‌اش را آزاد کند. اول چند بار یک بار کاری ثابت را تکرار می‌کنم. اگر کف heap بعد از GC بالا برود، دو snapshot را مقایسه می‌کنم تا ببینم چه چیزی هنوز به آن اشیا ارجاع دارد.

**Example** مثلاً با هر اتصال سوکت یک listener روی bus می‌ماند و کل socket را نگه می‌دارد. هنگام قطع آن را حذف می‌کنم و تست اتصال و قطع را تکرار می‌کنم. رشد RSS با heap ثابت ممکن است بیرون heap باشد. snapshot را روی نمونهٔ ایزوله می‌گیرم چون حافظه و توقف زیادی می‌خواهد.

```js
function attach(socket,bus){
  const send = data => socket.emit('update',data)
  bus.on('update',send)
  socket.once('disconnect',()=>bus.off('update',send))
}
```

### 090. How do TypeScript generics preserve type information?

فرض کنیم تابعی یک شیء و نام یکی از فیلدهایش را می‌گیرد. با Generic می‌توانم بگویم کلید باید متعلق به همین شیء باشد و نتیجه هم دقیقاً نوع همان فیلد را داشته باشد. با any اگر نام فیلد را غلط بنویسم احتمالاً تازه موقع اجرا متوجه می‌شوم.

**Example** برای شیء سفارش، انتخاب id خروجی عدد می‌دهد و کلید ساختگی در زمان کامپایل خطاست. این تضمین دادهٔ خام دریافتی از شبکه را در runtime اعتبارسنجی نمی‌کند.

```ts
function pickField<T, K extends keyof T>(obj:T,key:K):T[K]{
  return obj[key]
}
const order = {id:42,status:'paid'}
const id = pickField(order,'id') // number
// pickField(order,'amount') // compile error
```

### 091. In what order do synchronous code, promises and timers run?

اول کد هم‌زمان اجرا می‌شود. بعد نوبت microtaskهای آماده مثل then است و پس از آن timer فرصت اجرا پیدا می‌کند. setTimeout با زمان صفر فقط می‌گوید تأخیر عمدی نمی‌خواهم، تضمین نمی‌کند callback همین الان اجرا شود.

**Example** خروجی این کد A D C B است. در Node ترتیب setImmediate و setTimeout خارج از زمینهٔ مشخص تضمین عمومی ندارد. زنجیرهٔ بی‌پایان microtask می‌تواند I/O را معطل کند.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

### 092. How do Promise.all, allSettled, race and any differ?

اگر همهٔ نتایج را لازم دارم از all استفاده می‌کنم. اگر شکست یکی نباید بقیهٔ نتایج را پنهان کند allSettled مناسب است. race اولین نتیجه، حتی خطا، را می‌دهد. any منتظر اولین موفقیت می‌ماند.

**Example** برای نمایش داشبورد ناقص allSettled مناسب است. شکست all بقیه را خودکار لغو نمی‌کند. برای عملیات سازگار از AbortController و برای هزار درخواست از محدودیت هم‌زمانی استفاده می‌کنم.

### 093. How can a closure retain memory?

تابع حتی بعد از تمام شدن تابع بیرونی به متغیرهای محیطی که در آن تعریف شده دسترسی دارد. به این می‌گوییم closure. برای شمارنده مفید است ولی اگر تابع را جایی دائمی ثبت کنیم ممکن است دادهٔ بزرگی را هم زنده نگه دارد.

**Example** هر بار ساخت شمارنده محیط جدا دارد. اگر callback ثبت‌شده در یک emitter سراسری دادهٔ بزرگ درخواست را capture کند، آن داده تا حذف مرجع باقی می‌ماند.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

### 096. How do unknown, any and never differ in TypeScript?

با any می‌توانم تقریباً هر کاری بکنم و بررسی نوع را از دست می‌دهم. با unknown اول باید معلوم کنم چه داده‌ای دارم. never یعنی در آن نقطه نباید هیچ مقدار ممکنی باقی مانده باشد، مثلاً بعد از رسیدگی به تمام حالت‌های یک union.

**Example** پاسخ سرویس خارجی را unknown می‌گیرم و schema را می‌سنجم. در switch روی union با قرار دادن مقدار باقی‌مانده در never، اضافه شدن حالت جدید بدون رسیدگی خطای کامپایل می‌دهد.

### 098. Why does forEach fail to wait for async callbacks?

forEach به Promise برگشتی از callback کاری ندارد و قبل از تمام شدن درخواست‌ها برمی‌گردد. اگر ترتیب مهم باشد از for of و await استفاده می‌کنم. برای چند کار مستقل از Promise.all با map استفاده می‌کنم.

**Example** اگر ترتیب ثبت گردش‌های حساب مهم است، اجرای سری مناسب است. برای ۵۰هزار ایمیل صف کار با concurrency محدود می‌گذارم تا همه یکجا شروع نشوند.

### 710. Memory management — What makes an object collectible?

GC وقتی می‌تواند یک شیء را جمع کند که دیگر از ریشه‌های زندهٔ برنامه مسیر ارجاع قوی به آن نرسد. زمان دقیق آزاد شدن حافظه دست ما نیست.

**Example** بعد از هر بار اتصال و قطع، تعداد listenerها و اندازهٔ heap افزایش می‌یابد. اگر بعد از ۱۰۰ بار قطع، bus هنوز ۱۰۰ تابع نگهدارندهٔ socket را داشته باشد، GC نمی‌تواند آن‌ها را جمع کند. بعد از off شمار listener باید به مقدار پایه برگردد.

### 716. Async control — How do you implement bounded concurrency?

به‌جای اینکه هزار Promise را یکجا شروع کنم، بیست worker راه می‌اندازم. هر کدام پس از تمام شدن کار فعلی، درخواست بعدی را از صف برمی‌دارد. به این ترتیب هیچ‌وقت بیش از بیست درخواست فعال ندارم.

**Example** برای هزار درخواست بیرونی بیش از ۲۰ کار هم‌زمان مجاز نیست. در نمونهٔ زیر حتی برای هزار شناسه حداکثر بیست عملیات هم‌زمان آغاز می‌شود. خروجی به ترتیب ورودی می‌ماند. برای کنترل خطا در هر کار باید سیاست جدا تعریف شود.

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

## [Application Architecture](topics/08-architecture.md)

### 099. How would you apply domain-driven design to an online store?

در DDD از زبان و قواعد کسب‌وکار شروع می‌کنیم. مثلاً برای فروش «کالا» یعنی قیمت و تخفیف، ولی برای انبار یعنی موجودی و محل نگهداری. به جای اینکه همهٔ این قواعد را در یک کلاس بریزیم، برای هر محدوده مدل خودش را می‌سازیم. به این محدوده Bounded Context می‌گوییم.

**Example** در فروش، محصول شامل قیمت و تخفیف است. در انبار همان SKU با محل و موجودی مدل می‌شود. Order اجازهٔ افزودن قلم بعد از پرداخت نمی‌دهد و OrderPaid را منتشر می‌کند. این مرزها می‌توانند در یک برنامه پیاده شوند.

### 100. How do you choose between a modular monolith and microservices?

برای یک تیم کوچک که هنوز مرزهای محصولش تغییر می‌کند، با مونولیت ماژولار شروع می‌کنم. اگر مثلاً بخش گزارش چند برابر بقیه منابع می‌خواهد یا باید جدا منتشر شود، هزینهٔ جداسازی را می‌سنجم. بعد از جداسازی باید خطای شبکه و هماهنگی داده را هم خود تیم مدیریت کند.

**Example** اگر تولید PDF باعث کندی API شده، ابتدا worker جدا با صف می‌گذارم. وقتی تیم گزارش مالک داده و انتشار مستقل شد آن مرز را سرویس می‌کنم. تعداد خطوط کد به‌تنهایی دلیل جداسازی نیست.

### 101. What architecture suits a high-traffic Node.js and NestJS application?

بار برنامه تعیین‌کننده است. ثبت سفارش بیشتر منتظر دیتابیس و شبکه می‌ماند، پس API را بی‌حالت و I/O را غیرمسدود نگه می‌دارم. ساخت PDF سنگین را به worker می‌دهم. اگر هم کار باید بعد از قطع برنامه ادامه پیدا کند، قبل از آن یک صف ماندگار می‌گذارم.

**Example** برای فروشگاه، ثبت سفارش کوتاه و اتمیک است و PDF فاکتور پس از commit ساخته می‌شود. با p95، تأخیر event loop، عمق صف و مدت انتظار اتصال بررسی می‌کنم کدام بخش باید بیشتر شود.

### 102. How does a request flow through a layered architecture?

برای لغو سفارش، Controller شناسه را از HTTP می‌گیرد. لایهٔ کاربرد سفارش را از Repository می‌خواند. خود Order فقط وقتی سفارش هنوز ارسال نشده باشد اجازهٔ لغو می‌دهد. ذخیرهٔ نتیجه با زیرساخت است. اگر فردا همین کار از یک صف شروع شود، قانون لغو عوض نمی‌شود.

**Example** در لغو سفارش، Controller شناسه را می‌گیرد، سرویس سفارش را بارگذاری می‌کند، order.cancel ارسال‌نشده بودن را می‌سنجد و Repository تغییر را ذخیره می‌کند. لایهٔ منطقی الزاماً سرور فیزیکی مجزا نیست.

### 103. How do entities, value objects and aggregate roots differ?

اگر آدرس سفارش عوض شود هنوز همان سفارش است، چون Order هویت دارد. دو مبلغ با عدد و ارز برابر برای ما یک ارزش دارند، پس Money یک Value Object است. تغییر اقلام را هم از خود Order انجام می‌دهیم تا قواعد کل سفارش رعایت شود. اینجا Order ریشهٔ Aggregate است.

**Example** Order با شناسه‌اش، Money با مبلغ و ارز و Order به عنوان ریشهٔ اقلام مثال‌اند. برای حفظ محدودیت مجموع، قلم را مستقیم از بیرون تغییر نمی‌دهم.

### 104. How do clean and hexagonal architectures isolate business logic?

منطق خرید باید بتواند بدون اجرای Nest و اتصال به بانک تست شود. برای این کار هسته می‌گوید از درگاه چه می‌خواهد و یک adapter بیرونی آن قرارداد را با API واقعی بانک پیاده می‌کند. در تست فقط adapter را عوض می‌کنم.

**Example** Checkout به PaymentPort وابسته است. درگاه بانکی و fake تست دو adapter هستند. برای CRUD خیلی ساده، نگاشت و قرارداد اضافه را فقط در مرزهایی می‌گذارم که تغییر یا تست مستقل ارزش دارد.

### 105. When is CQRS worth the extra complexity?

وقتی مدل ثبت سفارش برای گزارش‌گیری دست‌وپاگیر شده، CQRS ارزش بررسی دارد. سفارش را با قواعد کامل خودش ثبت می‌کنم ولی داشبورد از یک مدل خلاصه و بهینه برای خواندن می‌خواند. هر دو مدل حتی می‌توانند در یک دیتابیس باشند.

**Example** جدول تجمیعی فروش روزانه را از رویداد سفارش می‌سازم. داشبورد چند ثانیه عقب می‌ماند. وضعیت قطعی پرداخت را از منبع نوشتن می‌خوانم.

### 106. How do you migrate away from a monolith incrementally?

از بخشی شروع می‌کنم که وابستگی کم و دلیل مشخص برای جداسازی دارد. مثلاً برای گزارش، اول خروجی قدیم و جدید را روی یک داده مقایسه می‌کنم. بعد بخشی از ترافیک را منتقل می‌کنم و تا اطمینان از صحت نتیجه راه برگشت را باز می‌گذارم.

**Example** برای گزارش ابتدا خروجی دو مسیر را روی دادهٔ یکسان مقایسه می‌کنم، سپس درصد مصرف‌کنندگان جدید را بالا می‌برم. اگر اختلاف یا تأخیر از حد گذشت، مسیر خواندن را برمی‌گردانم.

### 107. How do you resolve an architecture disagreement as a technical lead?

اول روشن می‌کنم اختلاف سر چه چیزی است. مثلاً اگر انتخاب بین Kafka و صف معمولی است، نیاز به بازخوانی، حجم پیک و توان نگهداری تیم را مشخص می‌کنیم. اگر هنوز ابهام داشتیم همان مورد پرریسک را آزمایش می‌کنیم و دلیل تصمیم و زمان بازبینی را در ADR می‌نویسیم.

**Example** برای اختلاف Kafka و صف ساده، نیاز به replay، ترتیب هر سفارش، نرخ پیک و زمان بازیابی را تست می‌کنم. صاحب تصمیم و مهلت را از ابتدا روشن می‌کنم.

### 795. Microservice boundaries — What is a distributed monolith?

اگر برای یک تغییر کوچک مجبورم چهار سرویس را با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه را می‌دهم ولی هنوز استقلال انتشار ندارم.

**Example** تغییر کوچک تخفیف به انتشار هم‌زمان چهار سرویس نیاز دارد. اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش را جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

## [DevOps and Kubernetes](topics/09-devops.md)

### 108. How do you deploy a NestJS application across multiple Kubernetes pods?

برای سه پاد از یک image و یک Deployment با سه replica استفاده می‌کنم. Service درخواست‌ها را بین پادهای آماده پخش می‌کند. اگر نشست کاربر در حافظهٔ پاد اول بماند، درخواست بعدی روی پاد دوم به مشکل می‌خورد. پس وضعیت مشترک را بیرون پاد و اجرای migration را در یک Job جدا نگه می‌دارم.

**Example** اگر سه Pod هر کدام cron ارسال صورتحساب داشته باشند سه بار اجرا می‌شود. زمان‌بندی را از API جدا و اثر را با کلید یکتا کنترل می‌کنم. برای تحمل خرابی، پادها را بین node و zone پخش می‌کنم. دستورات زیر برای Deployment موجود و بدون HPA هستند.

```bash
kubectl scale deployment/orders --replicas=3
kubectl rollout status deployment/orders
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

### 109. How do you manage zero-downtime deployment and rollback?

در انتشار تدریجی اول باید پاد جدید واقعاً آماده شود و بعد پاد قبلی از مدار خارج شود. اگر منابع کافی داشته باشم maxUnavailable را صفر و maxSurge را یک می‌گذارم. نسخهٔ قبلی باید با schema جدید هم کار کند تا برگشت به آن ممکن باشد.

**Example** دو نسخه باید با schema مشترک کار کنند. اگر p95 یا خطای 5xx بدتر شد انتشار را متوقف و image را برمی‌گردانم. rollback برنامه migration دیتابیس را برنمی‌گرداند. در canary ابتدا سهم کوچکی از ترافیک را می‌سنجم.

### 110. How do readiness, liveness and startup probes differ?

readiness می‌گوید الان می‌توان به این پاد درخواست داد یا نه. اگر liveness چند بار پشت سر هم شکست بخورد، container دوباره راه‌اندازی می‌شود. startup برای برنامه‌ای است که بالا آمدنش طول می‌کشد تا دو بررسی دیگر زودتر از موعد شروع نشوند.

**Example** اگر دیتابیس مشترک قطع شود و liveness همه به آن متصل باشد، همه بی‌جهت restart می‌شوند. زنده بودن پردازش را از امکان ارائهٔ سرویس جدا می‌کنم.

### 111. How does the Horizontal Pod Autoscaler choose a replica count?

HPA وضعیت فعلی را با هدف مقایسه می‌کند. مثلاً اگر چهار پاد به‌طور متوسط ۹۰٪ CPU درخواستی‌شان را مصرف کنند و هدف ۶۰٪ باشد، برآورد اولیه شش پاد است. برای صفی که بیشتر منتظر شبکه است، سن پیام‌ها می‌تواند معیار بهتری از CPU باشد.

**Example** در تقریب ساده با ۴ Pod و مصرف ۹۰٪ در برابر هدف ۶۰٪، تعداد مطلوب سقف ۴ ضربدر ۹۰ تقسیم بر ۶۰ یعنی ۶ است. پنجرهٔ پایداری و حداقل و حداکثر روی نتیجه اثر دارند.

### 112. Why can adding pods exhaust database connections?

با اضافه شدن هر پاد معمولاً یک pool جدید هم ساخته می‌شود. اگر ده پاد هرکدام ۳۰ اتصال باز کنند، یک DB با سقف ۲۰۰ جواب نمی‌دهد. تعداد اتصال را برای بیشترین تعداد پاد، از جمله زمان rollout، حساب می‌کنم و سهم workerها را هم کنار می‌گذارم.

**Example** برای سقف ۲۰۰، رزرو ۴۰ برای سایر مصرف‌کنندگان و حداکثر ۱۰ پردازش API، سقف نظری هر pool برابر ۱۶ است. با زمان انتظار و توان واقعی DB معمولاً از عدد کوچک‌تر شروع می‌کنم.

### 113. How do images, containers, pods, Deployments and StatefulSets relate?

image بستهٔ آمادهٔ اجراست و container نمونهٔ در حال اجرای آن. Kubernetes یک یا چند container را در Pod زمان‌بندی می‌کند. Deployment پادهای قابل جایگزینی را مدیریت می‌کند. وقتی هر نمونه هویت ثابت و دیسک خودش را بخواهد، StatefulSet را بررسی می‌کنم.

**Example** برای API بی‌حالت Deployment کافی است. StatefulSet برای عضو نیازمند هویت پایدار مفید است ولی خودش replication دیتابیس یا backup را حل نمی‌کند.

### 114. What should a Node.js CI/CD pipeline include?

وابستگی‌ها را از روی lockfile نصب می‌کنم، بررسی نوع و تست‌ها را اجرا می‌کنم و image را یک بار می‌سازم. همان image را در محیط تست و تولید به کار می‌برم. بعد از انتشار هم یک مسیر واقعی مثل ثبت سفارش را تست می‌کنم.

**Example** همان digest تست‌شده را به تولید می‌برم. اگر ثبت سفارش آزمایشی یا SLO خراب شد انتشار متوقف می‌شود. تغییر schema را از حذف نهایی ستون جدا می‌کنم.

### 115. How do you troubleshoot CrashLoopBackOff?

به جای اینکه مدام پاد را restart کنم، اول علت خروج آخرین container، لاگ اجرای قبلی و رخدادهای پاد را می‌خوانم. اگر OOMKilled بوده مصرف حافظه را بررسی می‌کنم. اگر probe برنامه را متوقف کرده، زمان شروع و مسیر سلامت را می‌بینم.

**Example** اگر OOMKilled و رشد حافظه بعد از هر batch دیده شود، اندازهٔ batch و نگهداری مرجع را بررسی می‌کنم. بالا بردن limit فقط ممکن است زمان بخرد.

```bash
kubectl describe pod orders-abc
kubectl logs orders-abc --previous
kubectl get events --sort-by=.metadata.creationTimestamp
```

### 851. Service discovery — How does a Service find pods?

سرویس از روی اسم Deployment پادها را پیدا نمی‌کند. selector آن باید با label پادها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice را بررسی می‌کنم.

**Example** یک سرویس تعریف شده ولی درخواست‌ها به هیچ پادی نمی‌رسند. اگر label پاد app=orders و selector سرویس app=order باشد، با وجود سه Pod سالم مقصدی پیدا نمی‌شود. پس از تطبیق باید سه نشانی آماده ببینیم.

```bash
kubectl get pods --show-labels
kubectl get svc orders -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=orders
```

### 904. Batch workloads — What does concurrencyPolicy Forbid do?

با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشد، اجرای بعدی هم‌زمان شروع نمی‌شود. دو CronJob جدا با این گزینه همدیگر را متوقف نمی‌کنند.

**Example** هر شب یک گزارش و پیش از انتشار یک migration انجام می‌شود. اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شود. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

## [Databases](topics/10-database.md)

### 116. How do you diagnose a slow query and choose an index?

اول با همان پارامترهایی که کند بوده‌اند plan را می‌گیرم. اگر برای آخرین ۲۰ سفارش یک مشتری کل جدول اسکن و مرتب می‌شود، ایندکسی با customer_id و بعد زمان و شناسهٔ نزولی را امتحان می‌کنم. معیارم تغییر زمان اجرا و تعداد صفحه‌های خوانده‌شده است.

**Example** برای آخرین ۲۰ سفارش یک مشتری، کلید برابر customer_id و بعد زمان و شناسهٔ نزولی مناسب است. برای فیلتر کم‌انتخاب اسکن ترتیبی ممکن است ارزان‌تر باشد. ANALYZE واقعاً کوئری را اجرا می‌کند و هر ایندکس هزینهٔ نوشتن دارد.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

### 117. How does ACID apply to a bank transfer?

در انتقال پول نباید از حساب اول کم شود ولی به دومی اضافه نشود. این اتمی بودن است. قواعدی مثل منفی نشدن مانده باید حفظ شوند. جداسازی تعیین می‌کند دو انتقال هم‌زمان چه اثری روی هم ببینند. دوام هم یعنی بعد از commit نتیجه طبق تضمین ذخیره‌سازی باقی بماند.

**Example** تراکنش به تنهایی قانون موجودی غیرمنفی را اختراع نمی‌کند. مبلغ مثبت، قید و به‌روزرسانی شرطی لازم است.

### 118. How do PostgreSQL transaction isolation levels differ?

در PostgreSQL با Read Committed دو SELECT در یک تراکنش ممکن است جواب متفاوتی بدهند. در Repeatable Read تصویر داده ثابت می‌ماند ولی هنوز دو نویسنده می‌توانند با تغییر دو ردیف جدا یک قاعدهٔ مشترک را بشکنند. Serializable در چنین تعارضی ممکن است یکی را مجبور به تکرار کند.

**Example** دو پزشک هر دو می‌بینند دیگری کشیک است و هم‌زمان خارج می‌شوند. برای قانون حداقل یک نفر از قفل مشترک روی ردیف شیفت یا Serializable با retry کل تراکنش استفاده می‌کنم. در PostgreSQL حالت Read Uncommitted مانند Read Committed است.

### 119. How do deadlocks arise and how can you prevent them?

اگر یک انتقال حساب A را قفل کرده و منتظر B باشد و انتقال دیگر برعکس، هیچ‌کدام جلو نمی‌رود. برای همین همیشه حساب‌ها را به ترتیب شناسه قفل می‌کنم. اگر دیتابیس یکی را به خاطر deadlock لغو کرد، کل آن تراکنش را با سقف تلاش از نو اجرا می‌کنم.

**Example** در انتقال وجه، هر دو حساب را به ترتیب شناسه قفل می‌کنم، کار شبکه را بیرون تراکنش می‌برم و در خطای قابل تکرار کل تراکنش را با سقف تلاش از نو انجام می‌دهم.

### 120. How do you choose between SQL and NoSQL?

از شکل داده و پرس‌وجوی اصلی شروع می‌کنم. دفتر مالی با قید و تراکنش و گزارش‌های چندجدولی معمولاً با SQL راحت‌تر است. اگر هر بار یک سند کامل با ساختار متغیر می‌خوانم، مدل سندی را هم می‌سنجم. صرفاً زیاد بودن داده دلیل مهاجرت به NoSQL نیست.

**Example** برای دفترکل از قیود و تراکنش رابطه‌ای استفاده می‌کنم. برای مشخصات متفاوت کالا اول JSONB در همان DB را می‌سنجم تا هزینهٔ دیتابیس دوم توجیه شود.

### 121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?

با INNER JOIN مشتری بدون سفارش در خروجی نیست ولی با LEFT JOIN می‌ماند. نکته این است که اگر بعداً در WHERE شرط پرداخت‌شده بودن سفارش را بگذارم دوباره آن مشتری حذف می‌شود. برای حفظ مشتری بی‌خرید شرط را در ON می‌گذارم.

**Example** برای شمارش سفارش پرداخت‌شده حتی برای مشتری بدون خرید، فیلتر را در ON و شمارش را روی شناسهٔ سفارش می‌گذارم تا پاسخ صفر باشد.

```sql
SELECT c.id, COUNT(o.id) AS paid_count
FROM customers c LEFT JOIN orders o
ON o.customer_id=c.id AND o.status='paid'
GROUP BY c.id;
```

### 122. How do you find the latest order per customer?

برای هر مشتری با ROW_NUMBER سفارش‌ها را از جدید به قدیم شماره می‌زنم و ردیف یک را برمی‌دارم. در مرتب‌سازی علاوه بر زمان، شناسه را هم می‌گذارم تا در صورت برابر بودن زمان، جواب قطعی باشد.

**Example** MAX زمان به‌تنهایی بقیهٔ ستون‌ها را انتخاب نمی‌کند و ممکن است چند سفارش زمان برابر داشته باشند. برای پذیرش همهٔ تساوی‌ها از RANK با زمان تنها استفاده می‌کنم.

```sql
WITH ranked AS (
 SELECT o.*, row_number() OVER (
   PARTITION BY customer_id ORDER BY created_at DESC,id DESC
 ) AS rn FROM orders o
) SELECT * FROM ranked WHERE rn=1;
```

### 937. Index design — How do you order composite index columns?

برای آخرین سفارش‌های پرداخت‌شدهٔ یک شرکت، اول tenant_id و status را که با تساوی فیلتر می‌شوند می‌گذارم. بعد created_at و id را به ترتیب نمایش اضافه می‌کنم. با EXPLAIN می‌بینم مرتب‌سازی اضافه حذف شده یا نه.

**Example** کوئری اصلی فیلتر tenant_id و status دارد و نتیجه را بر اساس created_at نزولی می‌خواهد. با شناسهٔ یکتا در انتهای ترتیب، دو سفارش هم‌زمان هم جای ثابت دارند. اگر بیشتر گزارش‌ها فیلتر status ندارند اثر ستون میانی را در plan جدا بررسی می‌کنم.

```sql
CREATE INDEX orders_lookup ON orders
  (tenant_id, status, created_at DESC, id DESC);
```

### 989. MVCC maintenance — What does MVCC provide?

با MVCC وقتی من وسط ویرایش یک سفارش هستم، خوانندهٔ دیگر معمولاً می‌تواند نسخهٔ قبلی معتبر را ببیند و لازم نیست تا پایان کار من صبر کند. اینکه کدام نسخه را می‌بیند به سطح isolation بستگی دارد.

**Example** جدول نشست‌ها دائماً به‌روزرسانی می‌شود و اندازهٔ آن با تعداد رکورد فعال تناسب ندارد. اگر نشست اول در Repeatable Read نسخهٔ پیش از تغییر را خوانده باشد، نشست دوم می‌تواند تغییر را commit کند و نشست اول همچنان نسخهٔ قبلی را ببیند.

### 1009. Replication — Logical or physical replication?

در تکثیر فیزیکی تغییرات در سطح ذخیره‌سازی منتقل می‌شوند. در تکثیر منطقی می‌توانم مثلاً فقط تغییرات جدول فروش را به سامانهٔ گزارش بفرستم.

**Example** خواندن گزارش از پایگاه ثانویه چند ثانیه عقب است. برای کپی کل خوشه جهت بازیابی معمولاً تکثیر فیزیکی و برای فرستادن جدول فروش منتخب به سامانهٔ گزارش، منطقی را بررسی می‌کنم.

## [Caching and Redis](topics/11-cache.md)

### 124. How does cache-aside work and how do you limit stale reads?

اول دنبال کالا در کش می‌گردم. اگر نبود از DB می‌خوانم و با TTL در کش می‌گذارم. در ویرایش، اول تغییر را commit می‌کنم و بعد کلید کش را حذف می‌کنم. برای مبلغ قطعی خرید باز هم به منبع اصلی رجوع می‌کنم چون احتمال خواندن مقدار قدیمی هست.

**Example** اگر خوانندهٔ قدیمی بعد از حذف کلید دوباره مقدار قبلی را بنویسد، TTL تنها عمر خطا را محدود می‌کند. برای قیمت حساس، نسخهٔ داده را کنترل و مبلغ نهایی را از منبع معتبر محاسبه می‌کنم.

### 125. How do cache stampede, penetration and avalanche differ?

اگر هزار نفر هم‌زمان بعد از انقضای یک کلید سراغ DB بروند stampede داریم. اگر مرتب چیزی را بخواهند که اصلاً وجود ندارد penetration است. اگر تعداد زیادی کلید هم‌زمان از دست بروند avalanche است. برای هرکدام راه‌حل جدا لازم است.

**Example** برای صفحهٔ محصول پربازدید بازسازی را یکی می‌کنم، برای شناسهٔ ناموجود cache منفی کوتاه می‌گذارم و برای کلیدهای زیاد به TTL مقدار تصادفی اضافه می‌کنم.

### 126. How do write-through and write-behind caching differ?

در write-through قبل از اینکه موفقیت اعلام کنیم، تغییر به ذخیره‌ساز اصلی هم می‌رسد. در write-behind زودتر جواب می‌دهیم و نوشتن اصلی بعداً انجام می‌شود. برای شمارندهٔ بازدید شاید ارزشش را داشته باشد ولی برای ثبت قطعی مبلغ باید تکلیف تغییرات معوق معلوم باشد.

**Example** برای شمارندهٔ بازدید با بخشودگی خطا می‌توان نوشتن‌ها را تجمیع کرد. ماندهٔ قطعی حساب نیاز به ثبت بادوام پیش از پاسخ دارد.

### 127. How do TTL, eviction, LRU and LFU differ?

TTL می‌گوید داده تا کی معتبر است. اگر حافظه زودتر پر شود، eviction ممکن است کلید را قبل از انقضا حذف کند. LRU بیشتر به زمان آخرین استفاده نگاه می‌کند و LFU به تعداد دفعات استفاده.

**Example** ممکن است کلید پیش از TTL حذف شود. اگر حذف session باعث خروج نامطلوب کاربران می‌شود آن را با cache مصرفی تحت یک سیاست حذف مشترک نمی‌گذارم.

### 128. When should you use local caching or Redis?

برای فهرست کم‌تغییر استان‌ها کش محلی ساده و سریع است. ولی اگر چهار پاد باید یک سهمیهٔ درخواست را مشترک حساب کنند، چهار شمارندهٔ محلی جواب نمی‌دهد. برای آن از عملیات اتمیک Redis استفاده می‌کنم.

**Example** فهرست ثابت استان‌ها محلی مناسب است. برای سهمیهٔ مشترک کاربر به عملیات اتمیک مشترک نیاز دارم. نرخ hit را همراه p95 و بار DB می‌سنجم.

### 1034. Cache keys — What belongs in the key?

باید دو درخواستی که خروجی متفاوت دارند کلید متفاوتی بگیرند. اگر قیمت کالا به شرکت، ارز و سطح مشتری وابسته است، productId به‌تنهایی کلید درستی نیست.

**Example** دو شرکت محصول شمارهٔ ۴۲ دارند و قیمت‌ها با ارز و گروه مشتری تغییر می‌کنند. اگر فقط product:42 را کلید بگیرم، قیمت عمده ممکن است به خرده‌فروش شرکت دیگر نشان داده شود. نمونهٔ تفکیک‌شده price:v2:shop17:42:IRR:retail است.

### 1047. Invalidation — What if invalidation delivery fails?

اگر بعد از commit نتوانم کلید را حذف کنم، نسخهٔ قدیمی همچنان خوانده می‌شود. برای همین کار حذف را در Outbox ثبت می‌کنم تا دوباره امتحان شود. TTL هم جلوی ماندن نامحدود مقدار قبلی را می‌گیرد.

**Example** نام یک کالا هم در جزئیات و هم در صد صفحهٔ دسته‌بندی دیده می‌شود. اگر پایگاه داده ثبت کند و Redis قطع باشد، worker بعد از اتصال رویداد تغییر محصول را دوباره اجرا می‌کند. سن قدیمی‌ترین رویداد معیار تأخیر حذف است.

### 1049. Stampede control — What does singleflight do?

وقتی هزار درخواست برای یک کلید منقضی‌شده می‌رسد، فقط درخواست اول داده را از DB می‌خواند. بقیه منتظر همان نتیجه می‌مانند. اگر این کار فقط داخل یک پردازش انجام شود، هر پاد ممکن است یک بار جداگانه به DB مراجعه کند.

**Example** هزار درخواست هم‌زمان پس از انقضای صفحهٔ اصلی می‌رسد. در یک پردازش اگر خواندن DB دویست میلی‌ثانیه طول بکشد، همهٔ تقاضاهای هم‌زمان همان Promise را می‌گیرند. در تست فقط یک فراخوانی load انتظار می‌رود.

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

### 1079. Redis transactions — What does MULTI do?

بعد از MULTI، Redis فرمان‌ها را برای EXEC نگه می‌دارد. موقع اجرا فرمان کاربر دیگری وسط این مجموعه قرار نمی‌گیرد. اگر تصمیم به مقداری بستگی دارد که قبلاً خوانده‌ام، باید تغییر آن مقدار را با WATCH هم کنترل کنم.

**Example** دو درخواست به طور هم‌زمان ظرفیت باقیماندهٔ کد تخفیف را می‌خوانند. اگر هر دو عدد یک را خوانده باشند، MULTI به‌تنهایی تصمیم قبلی را معتبر نمی‌کند. با WATCH پیش از خواندن، تغییر توسط رقیب باعث لغو EXEC می‌شود و باید شرط را دوباره سنجید.

### 1095. Redis high availability — Does Sentinel shard keys?

Sentinel مسئول پیدا کردن primary سالم و هماهنگی failover است. اگر هدف تقسیم کلیدها بین چند primary باشد، Redis Cluster را بررسی می‌کنم.

**Example** یک primary و دو replica برای نشست کاربران در نظر گرفته شده است. اگر داده در حافظهٔ یک میزبان جا نمی‌شود، افزودن Sentinel مشکل ظرفیت را حل نمی‌کند. تقسیم داده بین primaryها و افزونگی هرکدام لازم است.

## [Design Patterns and Modular Architecture](topics/12-patterns.md)

### 129. How do you apply SOLID to a payment service?

محاسبهٔ مبلغ را از ارسال رسید جدا می‌کنم. برای اضافه کردن بانک جدید به checkout دست نمی‌زنم. هر بانک باید همان تضمین‌های قرارداد پرداخت را رعایت کند. پرداخت و بازپرداخت را دو قابلیت جدا می‌گیرم و Checkout را به قرارداد وصل می‌کنم. این‌ها به ترتیب پنج اصل SOLID هستند.

**Example** به ترتیب مسئولیت واحد، باز بودن برای توسعه، جایگزینی، تفکیک رابط و وارونگی وابستگی‌اند. اگر یک درگاه refund ندارد آن را مجبور به متدی که همیشه خطا می‌دهد نمی‌کنم.

### 130. How do Strategy, Factory and Adapter differ?

اگر هزینهٔ پیک و پست را با دو روش حساب کنم، هر روش یک Strategy است. Factory بر اساس نوع ارسال پیاده‌سازی لازم را می‌سازد یا انتخاب می‌کند. اگر شرکت پست ورودی متفاوتی بخواهد Adapter قرارداد داخلی ما را به قالب مورد انتظار آن تبدیل می‌کند.

**Example** محاسبهٔ ارسال فوری و عادی دو Strategy هستند. Factory بر اساس مقصد انتخاب می‌کند. Adapter قالب درخواست پست را به API شرکت حمل تبدیل می‌کند.

### 131. How do Decorator, Proxy and Facade differ?

اگر دور درگاه زمان‌سنج بگذارم Decorator است. اگر قبل از رساندن درخواست دسترسی را چک کنم نقش Proxy دارد. اگر پشت یک متد checkout چند سرویس را هماهنگ کنم و مصرف‌کننده درگیر جزئیات نشود، یک Facade ساخته‌ام.

**Example** زمان‌گیری دور Gateway یک Decorator، کنترل دسترسی به سند یک Proxy و متد checkout برای هماهنگی سفارش و پرداخت یک Facade است.

### 132. How do you enforce module boundaries?

فروش برای رزرو کالا باید از انبار درخواست بدهد. اگر مستقیماً موجودی جدول انبار را تغییر دهد، هم قانون رزرو را دور می‌زند هم به شکل جدول وابسته می‌شود. برای همین ورودی عمومی ماژول را کوچک نگه می‌دارم و دسترسی به جزئیات داخلی را محدود می‌کنم.

**Example** انبار از طریق reserve موجودی را تغییر می‌دهد. فروش مستقیماً UPDATE انبار نمی‌زند. قواعد import و تست معماری برای جلوگیری از چرخه مفیدند.

### 133. How does Observer differ from Pub/Sub?

در Observer معمولاً شیء اصلی فهرستی از شنونده‌ها دارد و مستقیم به آن‌ها خبر می‌دهد. در Pub/Sub ناشر پیام را به یک موضوع می‌فرستد و لازم نیست بداند چه کسانی مشترک‌اند. ماندگاری پیام به پیاده‌سازی بستگی دارد.

**Example** رویداد درون process برای به‌روزرسانی متریک محلی کافی است. برای رسید پرداخت پس از crash به تحویل ماندگار و تکرار امن نیاز دارم.

### 1145. Dependency inversion — Is DI the same as DIP?

ممکن است یک کلاس را از بیرون تزریق کنیم ولی هنوز به همان کلاس خاص وابسته باشیم. این DI است. برای رعایت DIP، هسته به قرارداد خودش وابسته است و جزئیات بیرونی آن قرارداد را پیاده می‌کنند.

**Example** منطق سفارش مستقیماً client پیامک را می‌سازد و در تست به شبکه می‌رود. تزریق مستقیم SmsVendorClient در سازنده DI است ولی وابستگی به فروشنده باقی می‌ماند. وقتی هسته فقط قرارداد NotificationPort را می‌شناسد جهت وابستگی هم اصلاح شده است.

### 1154. State machine — How do you model allowed transitions?

برای هر وضعیت می‌نویسم چه رخدادی ما را به کدام وضعیت می‌برد. مثلاً پرداخت از pending به paid مجاز است ولی لغو مستقیم از shipped مجاز نیست. این جدول هم مبنای کد است و هم تست.

**Example** سفارش از pending به paid و سپس shipped می‌رود. لغو بعد از ارسال ممنوع است. اگر پرداخت و لغو هم‌زمان شروع شوند، فقط یکی باید وضعیت pending را با موفقیت تغییر دهد. صفر سطر تغییر یعنی درخواست دوم باید وضعیت جدید را بخواند.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

### 1160. Factories — How does Factory Method vary construction?

در Factory Method ترتیب کلی کار در کلاس پایه می‌ماند ولی ساخت شیء را به یک متد می‌سپاریم. هر زیرکلاس می‌تواند همان مرحله را عوض کند، مثلاً به جای درگاه داخلی، درگاه بین‌المللی بسازد.

**Example** برای هر کشور باید درگاه، قالب رسید و روش تسویهٔ سازگار انتخاب شود. کلاس پایه ترتیب اعتبارسنجی و ارسال را ثابت دارد ولی متد ساخت درگاه در کلاس‌های کشورها پیاده‌سازی متفاوت می‌دهد. اگر فقط انتخاب تابع لازم است factory ساده کافی است.

### 1200. Repository — What is Unit of Work?

Unit of Work تغییرهای مرتبط را کنار هم نگه می‌دارد و در پایان یکجا نهایی می‌کند. مثلاً قرار نیست ذخیرهٔ سفارش موفق شود ولی تغییر موجودی به خاطر یک خطای دیگر نیمه‌کاره بماند.

**Example** دامنه می‌خواهد سفارش پرداخت‌نشده را پیدا و تغییراتش را ذخیره کند. اگر کم کردن موجودی موفق و درج سفارش ناموفق شود، هیچ‌یک نباید باقی بماند. همهٔ Repositoryها باید از همان transaction manager استفاده کنند.

### 1204. Singleton — What does a process singleton guarantee?

singleton در یک پردازش فقط یک نمونه می‌دهد. اگر برنامه چهار پاد داشته باشد هنوز ممکن است کار چهار بار اجرا شود. برای اجرای یک بار در کل سامانه به هماهنگی بیرون از حافظهٔ پردازش نیاز دارم.

**Example** تیم می‌خواهد ارسال گزارش هفتگی فقط یک بار در همهٔ پادها اتفاق بیفتد. با چهار پاد و یک singleton در هر پاد هنوز چهار تلاش اجرا داریم. روی شرکت و هفته قید یکتا می‌گذارم و ارسال را با یک کلید مشترک تکرارپذیر می‌کنم.

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

اول با یک درخواست کند شروع می‌کنم و روی trace می‌بینم وقت کجا رفته. مثلاً ممکن است SQL فقط ۳۰ms طول کشیده باشد ولی سرویس ۷۰۰ms منتظر اتصال مانده باشد. در آن حالت قبل از تغییر ایندکس سراغ pool و تراکنش‌های طولانی می‌روم.

**Example** اگر در پاسخ ۹۰۰ms فقط ۳۰ms SQL اجرا شده و ۷۰۰ms انتظار اتصال داریم، ابتدا تراکنش طولانی و اندازهٔ pool را بررسی می‌کنم. بعد از تغییر همان بار را تکرار و p95 و نرخ خطا را مقایسه می‌کنم.

### 135. How do worker threads, cluster and libuv differ?

Worker Thread برای اجرای محاسبهٔ JS روی thread جداست. Cluster چند پردازش Node با حافظهٔ مستقل راه می‌اندازد. libuv هم برای بعضی کارهای داخلی مثل خواندن فایل و فشرده‌سازی pool دارد. هر درخواست شبکه لزوماً یک thread اشغال نمی‌کند.

**Example** برای پردازش تصویر CPU‌بر از pool کارگر استفاده می‌کنم. فراخوانی شبکهٔ async معمولاً Worker نمی‌خواهد. افزایش تعداد process روی هر Pod ممکن است تعداد اتصال DB را چند برابر کند.

### 136. How do you stream multi-gigabyte files with bounded memory?

فایل را کامل در حافظه نمی‌ریزم. با stream تکه‌تکه می‌خوانم و با pipeline به پاسخ وصل می‌کنم. اگر دانلود کاربر کند باشد، backpressure سرعت خواندن را پایین می‌آورد تا داده پشت سر هم در حافظه جمع نشود.

**Example** در نوشتن دستی، وقتی write مقدار false داد تا drain صبر می‌کنم. خواندن کل فایل در حافظه با ده دانلود هم‌زمان خطر OOM دارد.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

### 137. Why does async code still block the event loop?

اگر ابتدای تابع async یک محاسبهٔ دوثانیه‌ای داشته باشم، همان دو ثانیه بقیهٔ درخواست‌ها معطل می‌مانند. async فقط نحوهٔ برگشت نتیجه را به Promise تبدیل می‌کند. برای محاسبهٔ سنگین باید کار را تقسیم کرد یا به worker سپرد.

**Example** JSON.parse روی ورودی عظیم داخل async همچنان مسدودکننده است. محدودیت اندازه، parser جریانی یا worker را با اندازه‌گیری انتخاب می‌کنم.

### 138. How do p99 latency, throughput and average response time differ?

اگر p99 برابر ۸۰۰ms باشد، تقریباً ۹۹ درصد درخواست‌ها حداکثر در همین مدت جواب گرفته‌اند. میانگین به‌تنهایی نمی‌گوید کندترین کاربران چقدر معطل شده‌اند. throughput هم تعداد کارهایی است که در یک بازه واقعاً تمام شده‌اند.

**Example** در ۱۰۰هزار درخواست، کندترین یک درصد حدود هزار تجربه است. برای نشت حافظه تست طولانی، برای سقف ظرفیت تست فشار و برای بار عادی تست بار نماینده می‌گیرم.

### 1229. Event loop metrics — What is event loop delay?

اگر قرار بود یک timer بعد از ده میلی‌ثانیه اجرا شود ولی حلقهٔ رویداد دیرتر توانسته به آن برسد، این عقب‌افتادگی را event loop delay می‌نامیم. معمولاً دنبال کار طولانی JS یا وقفهٔ GC می‌گردم.

**Example** در یک پاد هنگام سریال‌سازی گزارش، درخواست سلامت هم دیر جواب می‌گیرد. اگر زمان اجرای timer ده‌میلی‌ثانیه‌ای ۱۶۰ms طول بکشد، حدود ۱۵۰ms تأخیر مشاهده شده است. برای تشخیص علت این بازه را با CPU profile تطبیق می‌دهم.

### 1234. libuv pool — Which tasks commonly use the pool?

در Node خیلی از عملیات فایل، فشرده‌سازی و dns.lookup از pool مشترک libuv استفاده می‌کنند. برای همین گاهی اجرای هم‌زمان چند کار فشرده‌سازی باعث می‌شود خواندن یک فایل کوچک هم دیر تمام شود.

**Example** هم‌زمان با پردازش فایل‌های فشرده، خواندن فایل تنظیمات هم کند می‌شود. اگر تمام workerها در حال فشرده‌سازی باشند، خواندن فایل کوچک هم ممکن است در صف بماند. سقف concurrency فشرده‌سازی را پایین می‌آورم و تأخیر فایل را دوباره می‌سنجم.

### 1245. Heap diagnostics — RSS or heapUsed?

heapUsed اندازهٔ بخش استفاده‌شده از heap جاوااسکریپت را می‌گوید. RSS حافظهٔ مقیم کل پردازش را نشان می‌دهد. ممکن است بافرها زیاد شوند، RSS بالا برود و heapUsed تقریباً ثابت بماند.

**Example** پس از هر دورهٔ ده‌دقیقه‌ای، حافظه از ۳۰۰ به ۴۰۰ و سپس ۵۰۰MB می‌رسد. اگر heapUsed نزدیک ۱۰۰MB ثابت بماند ولی RSS رشد کند، قبل از نتیجه‌گیری دربارهٔ نشت اشیای JS، مصرف buffer و حافظهٔ بومی را مقایسه می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

### 1269. Database bottlenecks — What is the first pool metric to inspect?

قبل از تغییر SQL می‌بینم چند درخواست منتظر اتصال‌اند و هر کدام چقدر در صف مانده‌اند. اگر pool پر باشد، بعد دنبال این می‌گردم که کدام مسیر اتصال را بیشتر از حد لازم نگه داشته است.

**Example** زمان SQL پنج میلی‌ثانیه است ولی دریافت connection گاهی یک ثانیه طول می‌کشد. اگر هر ۲۰ اتصال مشغول و ۴۰ درخواست منتظر باشند، ابتدا اتصال‌های آزاد‌نشده و تراکنش‌های طولانی را پیدا می‌کنم. سریع‌تر کردن SQL پنج‌میلی‌ثانیه‌ای به تنهایی انتظار یک‌ثانیه‌ای را رفع نمی‌کند.

### 1284. Load testing — What is an open workload model?

در مدل باز، درخواست‌ها با نرخ از پیش تعیین‌شده می‌رسند. اگر سرویس کند شود، مولد برای پاسخ قبلی صبر نمی‌کند. این کمک می‌کند صفی که در پیک واقعی ایجاد می‌شود در تست هم دیده شود.

**Example** هدف سامانه p95 زیر ۳۰۰ms در ۲۰۰۰ درخواست بر ثانیه است. در بار باز، مولد حتی با کندشدن سرویس تلاش می‌کند هر ثانیه ۲۰۰۰ کار جدید بفرستد. تعداد واقعی ارسال و درخواست‌های جاافتاده را همراه p95 گزارش می‌کنم.

## [Web Security](topics/14-security.md)

### 139. How do authentication and authorization differ?

ورود درست فقط مشخص می‌کند کاربر کیست. اینکه همین کاربر حق دیدن فاکتور شمارهٔ ۴۲ را دارد تصمیم جداگانه‌ای است. اولی احراز هویت و دومی کنترل دسترسی است.

**Example** در GET سفارش، شناسهٔ کاربر و tenant را از هویت معتبر می‌گیرم و دسترسی به همان سفارش را می‌سنجم. برای کاربر دیگر تست عدم دسترسی می‌نویسم.

### 140. What should you validate in a JWT?

صرف اینکه payload را می‌توانم بخوانم دلیل معتبر بودن JWT نیست. با کتابخانهٔ استاندارد امضا، الگوریتم مجاز، صادرکننده، مخاطب و زمان اعتبار را بررسی می‌کنم. دادهٔ محرمانه را هم داخل payload معمولی نمی‌گذارم.

**Example** برای خروج کاربر، نشست تمدید را باطل می‌کنم. اگر لغو آنی access لازم است، بررسی وضعیت نشست یا فهرست ابطال هم نیاز است. فقط decode کردن اعتبارسنجی نیست.

### 141. How do CORS, CSRF and XSS differ?

CORS مشخص می‌کند کد مرورگر از کدام مبدأ اجازهٔ خواندن پاسخ را دارد. در CSRF مرورگر کاربر بدون قصد او درخواست معتبر می‌فرستد. در XSS کد ناخواسته در خود صفحه اجرا می‌شود. این سه مسئله کنترل‌های متفاوتی می‌خواهند.

**Example** برای نشست کوکی‌محور از Secure و HttpOnly، SameSite متناسب و کنترل CSRF استفاده می‌کنم. برای XSS رمزگذاری متناسب خروجی و سیاست CSP لایهٔ دفاعی‌اند. CORS جای کنترل دسترسی API نیست.

### 142. How should an application store passwords?

برای بررسی رمز نیازی ندارم متن اصلی را پس بگیرم. با کتابخانهٔ معتبر مخصوص گذرواژه مثل Argon2id و salt تصادفی جدا برای هر ثبت، هش را نگه می‌دارم. هزینهٔ محاسبه را روی سخت‌افزار سرویس تنظیم می‌کنم.

**Example** اگر هزینهٔ مناسب با زمان تغییر کرد، در ورود موفق بعدی rehash می‌کنم. رمز خام، توکن و اطلاعات حساس را لاگ نمی‌کنم.

### 143. How do you prevent SQL injection in QueryBuilder?

مقدار فیلترها را با پارامتر به کوئری می‌دهم. برای نام ستون sort از قبل مشخص می‌کنم مثلاً فقط date و amount به کدام ستون‌ها نگاشت شوند. اگر رشتهٔ SQL را از ورودی خام بسازیم، داشتن ORM به‌تنهایی محافظت نمی‌کند.

**Example** در گزارش سفارش‌ها فقط گزینه‌های زمان و مبلغ را به نام ستون‌های ثابت نگاشت می‌کنم. استفاده از ORM با رشتهٔ SQL ساخته‌شده از ورودی خام همچنان خطرناک است.

### 1329. Session cookies — What does HttpOnly protect?

دسترسی مستقیم اسکریپت صفحه به مقدار کوکی را محدود می‌کند. جلوی تمام اثرهای XSS را نمی‌گیرد.

**Example** سامانهٔ وب روی HTTPS نشست خود را در کوکی نگه می‌دارد. مثلاً برای نشست وب با سیاست متناسب می‌توان کوکی زیر را تنظیم کرد. HttpOnly مانع ارسال خودکار کوکی همراه درخواست نیست.

```http
Set-Cookie: session=OPAQUE_VALUE; Secure; HttpOnly; SameSite=Lax; Path=/
```

### 1335. Token lifecycle — What is refresh rotation?

پس از تمدید، اعتبار تازه صادر و قبلی در ذخیره‌سازی کنترل‌شده از اعتبار خارج می‌شود.

**Example** برنامهٔ موبایل access کوتاه و refresh بلندتر دارد. برای دو درخواست هم‌زمان موبایل فقط یک تمدید انجام می‌دهم و نتیجه را به هر دو درخواست می‌رسانم تا تلاش مجدد با اعتبار قدیمی باعث خروج اشتباهی کاربر نشود.

### 1344. OAuth and OIDC — OAuth or OpenID Connect?

OAuth برای تفویض دسترسی و OIDC برای لایهٔ هویت و ورود روی آن است.

**Example** یک وب‌اپ می‌خواهد ورود سازمانی و دسترسی محدود به تقویم داشته باشد. شناسهٔ کارمند را با نتیجهٔ اعتبارسنجی OIDC می‌گیرم. برای خواندن تقویم از access token مخصوص API با مجوز محدود خواندن استفاده می‌کنم.

### 1355. Object authorization — Where do you enforce tenant isolation?

در تمام مسیرهای خواندن و نوشتن از جمله query، کش، job و دریافت فایل.

**Example** کاربر در چند سازمان عضو است و امکان دریافت فاکتور PDF دارد. در پرس‌وجوی فاکتور، سازمان تأییدشده هم جزو شرط است. فایل خصوصی و کلید cache نیز به همان سازمان محدود می‌شوند.

```sql
SELECT id,total FROM invoices WHERE id=$1 AND tenant_id=$2;
```

### 1376. Input validation — Why allowlist writable properties?

تا فیلدهای مدیریتی و مالکیت از ورودی عمومی به مدل ذخیره‌شونده راه نیابند.

**Example** API ساخت محصول قیمت، نام، نوع و ویژگی‌های اختیاری می‌گیرد. در فرم ویرایش نام و عکس، نقش فعلی باید حتی با وجود فیلد اضافهٔ role دست‌نخورده بماند. تست را با مقایسهٔ مقدار ذخیره‌شده می‌نویسم.

## [Testing](topics/15-testing.md)

### 144. How do unit, integration and end-to-end tests differ?

برای تخفیف، فرمول را بدون دیتابیس تست می‌کنم. این unit است. وقتی می‌خواهم مطمئن شوم خطای درج باعث rollback می‌شود به دیتابیس واقعی نیاز دارم. این integration است. اگر از POST شروع کنم و در آخر وضعیت سفارش را از API بخوانم، کل مسیر را E2E تست کرده‌ام.

**Example** برای ثبت سفارش، محاسبهٔ تخفیف واحد، rollback روی PostgreSQL واقعی یکپارچه و درخواست HTTP تا خواندن وضعیت ثبت‌شده انتها به انتهاست.

### 145. How do you test a message consumer under failure?

مهم‌ترین تستم این است که بعد از commit و قبل از ACK مصرف‌کننده را در محیط تست متوقف کنم. وقتی پیام دوباره رسید باید فقط یک فاکتور وجود داشته باشد. حالت پیام خراب، ترتیب معکوس و شکست قبل از commit را هم جدا تست می‌کنم.

**Example** مصرف‌کننده را بعد از commit و قبل از ACK متوقف می‌کنم. پس از تحویل مجدد باید هنوز یک سطر فاکتور وجود داشته باشد و پیام از حالت معوق خارج شود.

### 146. How do mocks, stubs and fakes differ?

اگر فقط جواب از قبل تعیین‌شدهٔ درگاه را بدهم Stub دارم. اگر بررسی کنم برداشت دقیقاً یک بار صدا زده شده، از Mock برای بررسی تعامل استفاده کرده‌ام. مخزن حافظه‌ای که واقعاً ذخیره و بازیابی می‌کند یک Fake است.

**Example** در تست Checkout پاسخ رد پرداخت را stub می‌کنم و می‌سنجم ارسال کالا فراخوانی نشده باشد. رفتار قفل و تراکنش را روی fake حافظه‌ای نتیجه‌گیری نمی‌کنم.

### 147. How do you diagnose a flaky test?

اول همان تست را تنها، بعد در کنار بقیه و با ترتیب متفاوت اجرا می‌کنم. اگر مشکل از زمان‌بندی صف باشد، به جای sleep ثابت، تا یک مهلت معین منتظر ثبت واقعی نتیجه می‌مانم. برای هر تست هم دادهٔ مستقل می‌سازم.

**Example** به‌جای خواب ثابت برای پردازش صف، با مهلت محدود منتظر شرط ثبت فاکتور می‌مانم و برای هر تست دادهٔ مستقل می‌سازم.

### 1415. Test case design — What is boundary value analysis?

یک مقدار قبل، روی مرز و یک مقدار بعد مثل ۴۹۹،۵۰۰ و ۵۰۱ را می‌سنجم.

**Example** تخفیف برای مبلغ حداقل ۵۰۰ و حداکثر سه مصرف در ماه مجاز است. در مبلغ ۵۰۰، کاربر با دو مصرف قبلی باید مجاز و کاربر با سه مصرف قبلی غیرمجاز باشد. حالت اول را روی ۴۹۹ هم اجرا می‌کنم تا مرز مبلغ مستقل تست شود.

### 1436. Nest testing module — How do you replace a payment provider?

پیش از compile همان token تزریق را با overrideProvider و useValue جایگزین می‌کنم.

**Example** CheckoutService به یک token پرداخت و یک Repository تزریقی نیاز دارد. در تست زیر درگاه واقعی فراخوانی نمی‌شود. درخواست ردشده را هم با خروجی ناموفق مدل می‌کنم و مطمئن می‌شوم سفارش به paid نرفته است.

```ts
const fake = { pay: jest.fn().mockResolvedValue('receipt-42') }
const mod = await Test.createTestingModule({ imports: [CheckoutModule] })
  .overrideProvider(PAY).useValue(fake).compile()
```

### 1440. Nest HTTP tests — How do you start a Nest test application?

از ماژول compileشده createNestApplication می‌گیرم، تنظیمات مشترک را اعمال و init را await می‌کنم.

**Example** POST سفارش باید DTO را بررسی و برای کاربر ناشناس خطای مناسب ایجاد کند. پیکربندی مشترک اعتبارسنجی و پیشوند مسیر را از bootstrap استخراج و هم در تولید و هم در تست اجرا می‌کنم.

```ts
const mod = await Test.createTestingModule({ imports: [AppModule] }).compile()
const app = mod.createNestApplication()
configureApp(app)
await app.init()
// Run requests against app.getHttpServer()
await app.close()
```

### 1451. Race condition tests — What should the stock test assert?

فقط یک رزرو موفق، موجودی صفر و نبود سفارش اضافی را از وضعیت نهایی می‌خوانم.

**Example** دو خریدار برای آخرین کالا و دو worker برای یک رویداد هم‌زمان اقدام می‌کنند. با موجودی اولیهٔ ۱ و دو درخواست متفاوت، یک درخواست موفق و یکی باید با تعارض تمام شود. سپس شمار رزرو و مانده را با یک اتصال مستقل می‌خوانم.

### 1460. API contract tests — What is a consumer-driven contract?

مصرف‌کننده نمونهٔ تعامل و انتظار لازم را تعریف می‌کند و ارائه‌دهنده آن را روی سرویس خود اجرا می‌کند.

**Example** اپ قدیمی انتظار دارد مبلغ عددی و تاریخ همیشه دارای timezone باشد. مصرف‌کننده برای GET فاکتور نمونهٔ مورد انتظار با مبلغ عددی و تاریخ منطقه‌دار ثبت می‌کند. خروجی متنی مبلغ باید در CI ارائه‌دهنده شکست بخورد.

### 1476. Coverage — Why can high coverage mislead?

اجرای مسیر بدون assertion درست، صحت نتیجه را ثابت نمی‌کند.

**Example** پروژه پوشش خط ۹۵٪ دارد اما مسیر برگشت پرداخت خطا داشته است. اگر assert فقط وجود پاسخ را بسنجد، حذف کنترل مبلغ ممکن است با وجود پوشش کامل خطوط کشف نشود. حالت مبلغ متفاوت و بررسی ماندهٔ واقعی لازم است.

## [Git and Version Control](topics/16-git.md)

### 148. How do merge and rebase differ?

merge دو تاریخچه را به هم می‌رساند و ممکن است یک commit ادغام بسازد. rebase تغییرات شاخه را روی مبنای تازه دوباره اعمال می‌کند، پس شناسهٔ commitها عوض می‌شود. برای شاخهٔ شخصی قبل از PR از rebase استفاده می‌کنم. بازنویسی شاخهٔ مشترک نیاز به هماهنگی دارد.

**Example** برای مرتب کردن شاخهٔ شخصی قبل از PR می‌توانم rebase کنم. بازنویسی شاخه‌ای که دیگران روی آن کار کرده‌اند نیاز به هماهنگی دارد.

### 149. How do reset, revert and restore differ?

اگر تغییر اشتباه روی main منتشر شده باشد معمولاً revert می‌کنم تا یک commit معکوس در تاریخچه بماند. reset می‌تواند نوک شاخه و بسته به حالت، index و فایل‌های کاری را جابه‌جا کند. restore برای برگرداندن محتوای مسیرهای مشخص است.

**Example** برای خطای منتشرشده روی main معمولاً revert می‌کنم. soft تغییرها را staged نگه می‌دارد، mixed آن‌ها را از stage خارج می‌کند و hard می‌تواند تغییرات محلی را از بین ببرد.

### 150. When should you use cherry-pick or bisect?

اگر می‌دانم کدام commit باگ را رفع کرده و فقط همان اصلاح را روی شاخهٔ پشتیبانی می‌خواهم، cherry-pick می‌کنم. اگر اصلاً نمی‌دانم کدام تغییر مشکل را ساخته، با bisect بین نسخهٔ سالم و خراب جست‌وجوی دودویی انجام می‌دهم.

**Example** برای بردن یک اصلاح مستقل به نسخهٔ پشتیبانی‌شده cherry-pick مناسب است. برای یافتن افت کارایی بین ۱۰۲۴ تغییر با تست پایدار حدود ۱۰ تقسیم لازم است.

### 151. Which branching strategy supports multiple releases per day?

برای چند انتشار در روز شاخه‌های کوتاه، PR کوچک و CI اجباری می‌گذارم تا main همیشه قابل انتشار بماند. قابلیت ناقص را پشت feature flag نگه می‌دارم. اگر چند نسخهٔ منتشرشده باید جدا پشتیبانی شوند، شاخهٔ release هم لازم می‌شود.

**Example** برای محصولی با چند نسخهٔ پشتیبانی‌شده، شاخهٔ release جدا هم ارزش دارد. عمر flag، زمان بازبینی، نرخ شکست انتشار و زمان بازیابی را می‌سنجم.

### 1522. Remote tracking — What does pull do?

ابتدا دریافت و سپس بر اساس گزینه‌ها merge یا rebase یا فقط حرکت مستقیم انجام می‌دهد.

**Example** همکار روی main تغییر داده ولی در شاخهٔ محلی هنوز دیده نمی‌شود. برای شاخه‌ای که نباید خودکار merge شود از pull با سیاست ff-only استفاده می‌کنم. اگر شاخه‌ها واگرا باشند ابتدا commitهای دو سمت را می‌بینم.

### 1531. Merge behavior — What is a fast-forward?

اگر مقصد نیای مستقیم نوک شاخهٔ ورودی باشد تنها مرجع جلو می‌رود.

**Example** دو شاخه از commit مشترک جدا شده‌اند و هر دو بعداً تغییر کرده‌اند. اگر main روی A و feature در امتداد آن روی C باشد حرکت مستقیم ممکن است. اگر main هم از A به D رفته باشد، ff-only متوقف می‌شود.

### 1544. Interactive rebase — What does edit allow?

روی commit موردنظر توقف می‌دهد تا محتوا یا تقسیم‌بندی را اصلاح کنم.

**Example** پیش از PR سه commit شخصی شامل تغییر اصلی، رفع تایپ و بهبود نام‌گذاری دارید. اگر اصلاح باگ و تغییر نام در یک commit شخصی مخلوط‌اند، روی آن توقف می‌کنم، هر تغییر را مستقل آماده و تست و سپس بازپخش را ادامه می‌دهم.

### 1554. Safe collaboration — Why is an explicit expected revision stronger?

fetch پس‌زمینه می‌تواند مرجع محلی را جلو ببرد. نسخهٔ صریح به نقطهٔ بررسی‌شده متکی است.

**Example** همکار هم در شاخهٔ feature تغییر ثبت کرده و push محلی با واگرایی رد شده است. اگر آخرین نوک بازبینی‌شده A بوده و همکار B را افزوده، انتظار صریح A باید عملیات را رد کند. پیش از هر تصمیم تازه B را بررسی می‌کنم.

### 1557. Release rollback — How do you revert a merge conceptually?

والد مبنای درست را از تاریخچه تشخیص و اثر ادغام نسبت به آن را معکوس می‌کنم.

**Example** پس از ادغام PR خطا در تولید دیده شده و commitهای دیگری هم روی main هستند. اگر والد اول همان main قبل از ادغام باشد، اثر merge را نسبت به والد اول محاسبه می‌کنم. شمارهٔ والد را از تاریخچه تأیید می‌کنم و نتیجه را روی شاخهٔ بازبینی تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

### 1561. Recovery — What is the reflog?

تاریخچهٔ محلی حرکت مرجع‌ها و HEAD را ثبت می‌کند و برای یافتن نوک قبلی مفید است.

**Example** پس از rebase نوک پیشین شاخهٔ محلی دیگر در log عادی نیست. ابتدا زمان حرکت مرجع را در reflog پیدا می‌کنم و پس از بررسی commit، شاخه‌ای جدا برای حفظ آن می‌سازم تا به شاخهٔ فعلی دست نزنم.

```bash
git reflog --date=iso
```

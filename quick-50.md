# Backend Interview Notes — 50 Questions

با ۶۰ دقیقه زمان برای ۵۰ سؤال، سهم متوسط هر پاسخ ۷۲ ثانیه است. برای داشتن ۱۰ دقیقه وقت بازبینی، هر سؤال را در یک دقیقه جمع کن. برای نمونهٔ کامل روی پیوند مبحث بزن و شماره را جست‌وجو کن.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

### 001. When should you use event-driven architecture?

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

وقتی سفارش پرداخت شد، سرویس پرداخت فقط خبر OrderPaid را منتشر می‌کند. انبار و حسابداری هر کدام کار خودشان را انجام می‌دهند. مزیتش این است که برای اضافه کردن سیستم امتیازدهی لازم نیست کد پرداخت را تغییر بدهیم. در عوض باید حواسمان به پیام تکراری و تأخیر مصرف‌کننده باشد.

**Example** برای ارسال رسید و امتیازدهی مناسب است. برای اعلام فوری مجاز بودن پرداخت، پاسخ هم‌زمان یا وضعیت صریح «در انتظار» لازم است.

### 002. How do queues, Pub/Sub and event streams differ?

فرق Queue با Pub/Sub و Event Stream چیست؟

اگر از سه کارگر فقط یکی باید رسید را بسازد، یک صف کافی است. اگر انبار و حسابداری هر دو باید از خرید باخبر شوند، برای هر کدام اشتراک جدا می‌گذارم. وقتی لازم است گزارش دیروز را دوباره بسازم، سراغ Stream می‌روم چون می‌توانم از offset قبلی بخوانم.

**Example** اگر قرار باشد هم انبار و هم حسابداری همهٔ سفارش‌ها را ببینند، وصل کردن هر دو به یک صف کاری اشتباه است. در آن حالت ممکن است سفارش ۴۲ را فقط انبار بگیرد و سفارش ۴۳ را فقط حسابداری. در RabbitMQ می‌شود دو صف جدا را به یک exchange وصل کرد.

### 003. Kafka or RabbitMQ for a new service?

چه زمانی Kafka و چه زمانی RabbitMQ؟

سؤال اولم این است که بعد از مصرف، باز هم به پیام نیاز داریم؟ برای ساخت مجدد گزارش از تاریخچهٔ سفارش‌ها معمولاً Kafka را انتخاب می‌کنم. برای تقسیم کارهایی مثل ساخت PDF بین چند worker با مسیریابی و ACK جداگانه، RabbitMQ انتخاب ساده‌ای است.

**Example** مثلاً لاگ سفارش با نیاز بازسازی گزارش را روی Kafka و کار تولید PDF را در صف می‌گذارم. هزینهٔ عملیات، تأخیر و مهارت تیم را هم می‌سنجم. RabbitMQ هم قابلیت Streams دارد.

### 004. What do at-most-once, at-least-once and exactly-once guarantee?

سه تضمین تحویل پیام چه تفاوتی دارند؟

در at-most-once ممکن است پیام از دست برود. در at-least-once پیام می‌تواند دوباره برسد، پس مصرف‌کننده باید تکرار را تحمل کند. وقتی می‌گوییم exactly-once باید محدوده‌اش را بگوییم. تضمین Kafka خودبه‌خود شامل برداشت از حساب بانکی نمی‌شود.

**Example** تراکنش Kafka می‌تواند offset و خروجی Kafka را با هم ثبت کند. فراخوانی API بانک خارج از آن است و به کلید یکتای پرداخت و تطبیق نتیجه نیاز دارد.

### 005. How do you prevent duplicate events from reducing stock twice?

اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟

فرض کنیم موجودی کم شده ولی قبل از ACK برنامه قطع شده است. پیام دوباره می‌رسد. برای همین شناسهٔ پیام و نام مصرف‌کننده را با قید یکتا، در همان تراکنشی ثبت می‌کنم که موجودی کم می‌شود. اگر شناسه تکراری بود فقط ACK می‌دهم.

**Example** اگر درج تکراری بود، اثر را تکرار نمی‌کنم. اگر تغییر موجودی ناموفق بود کل تراکنش برمی‌گردد. برای اثر خارجی از idempotency key همان سرویس استفاده می‌کنم.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

### 006. How does the transactional outbox solve the dual-write problem?

چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

مشکل اینجاست که ممکن است سفارش در DB ثبت شود و درست قبل از ارسال پیام برنامه از کار بیفتد. راه‌حل Outbox است. سفارش و رویدادش با هم commit می‌شوند و یک پردازش جدا رویدادهای ارسال‌نشده را منتشر می‌کند. احتمال تکرار هنوز هست.

**Example** اگر relay بعد از publish و قبل از ثبت موفقیت قطع شود، رویداد دوباره می‌رسد. سن قدیمی‌ترین پیام منتشرنشده را پایش و برای پاک‌سازی رکوردهای ارسال‌شده برنامه تعیین می‌کنم.

### 007. How do you preserve event order per order ID in Kafka?

ترتیب پیام‌های یک سفارش را با چند مصرف‌کننده چطور حفظ کنیم؟

لازم نیست کل صف به ترتیب پردازش شود. برای من ترتیب رویدادهای هر سفارش مهم است. در Kafka کلید را orderId می‌گذارم، پردازش همان کلید را سری انجام می‌دهم و با شمارهٔ نسخه متوجه رویداد جاافتاده می‌شوم.

**Example** ترتیب لاگ درون پارتیشن است. اجرای موازی، retry جداگانه یا تغییر تعداد پارتیشن‌ها ممکن است ترتیب اثرها را بر هم بزند. شکاف نسخه را نگه می‌دارم و بازیابی می‌کنم.

### 008. How should retries and dead-letter queues handle a failing message?

وقتی پردازش پیام مرتب خطا می‌دهد چه کنیم؟

اول می‌بینم تکرار اصلاً فایده‌ای دارد یا نه. اگر درگاه موقتاً 503 بدهد، با فاصلهٔ افزایشی و کمی اختلاف تصادفی چند بار تلاش می‌کنم. برای پیام با ساختار غلط، retry فایده‌ای ندارد. پیام را با علت خطا به DLQ می‌فرستم.

**Example** ارسال مطمئن به مسیر خطا را قبل از حذف پیام اصلی تضمین می‌کنم. پس از رفع علت، بازپخش محدود و تکرارپذیر انجام می‌دهم. برای ترتیب سخت، عبور از پیام خراب تصمیم دامنه است.

## [ORM, TypeORM and Prisma](topics/02-orm.md)

### 019. How do you generate, run and revert a TypeORM migration?

چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟

مثلاً برای اضافه کردن کد رهگیری، فیلد را به Order اضافه می‌کنم و با migration:generate اختلاف Entity و دیتابیس توسعه را می‌گیرم. SQL داخل up و down را می‌خوانم، روی دیتابیس آزمایشی رفت و برگشت را تست می‌کنم و بعد با migration:run نسخه را اعمال می‌کنم.

**Example** نمونه برای TypeORM 0.3 و CommonJS با ts-node است. فایل DataSource باید entity و migration را بشناسد و synchronize خاموش باشد. در تست، run سپس revert سپس run را امتحان می‌کنم. در تولید یک Job مسئول اجراست. برای ESM از typeorm-ts-node-esm استفاده می‌کنم.

```bash
npx typeorm-ts-node-commonjs migration:generate ./src/migrations/AddTracking -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:show -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d ./src/data-source.ts
```

### 020. How do you add a required column to 20 million rows without downtime?

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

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

مشکل N+1 را با مثال در TypeORM حل کنید.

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

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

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

در Prisma فرق migrate dev و deploy و db push چیست؟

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

قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

برای ویرایش پروفایل احتمال تعارض کم است. در UPDATE نسخهٔ قبلی را شرط می‌گذارم و اگر ردیفی تغییر نکرد به کاربر خبر می‌دهم. این حالت خوش‌بینانه است. وقتی برای تصمیم‌گیری باید چند مقدار را بخوانم و همان لحظه تغییر بدهم، در یک تراکنش کوتاه قفل بدبینانه می‌گیرم.

**Example** دو کاربر نسخهٔ ۷ را باز کرده‌اند. اولی به ۸ می‌رساند، دومی صفر ردیف می‌گیرد و باید داده را تازه کند. داشتن ستون version به‌تنهایی جای شرط UPDATE را نمی‌گیرد.

```sql
UPDATE profile SET name = $1, version = version + 1
WHERE id = $2 AND version = $3 RETURNING version;
```

## [Algorithms and Data Structures](topics/03-algorithms.md)

### 033. How do you implement binary search on a sorted array?

جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.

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

آرایه نامرتب است، برای سرچ اول مرتب کنیم؟

بستگی دارد چند بار قرار است جست‌وجو کنیم. برای یک بار، پیمایش O(n) از مرتب‌سازی مقایسه‌ای O(n log n) ارزان‌تر است. برای جست‌وجوهای بازه‌ای زیاد یک بار مرتب می‌کنم و بعد هر بار O(log n) هزینه می‌دهم. اگر فقط وجود یک مقدار مهم باشد، Set هم گزینهٔ خوبی است.

**Example** برای عضویت دقیق ۱۰هزار کد در یک میلیون رکورد، با حافظهٔ کافی Set را یک بار می‌سازم و هر بررسی به طور میانگین O(1) است. اگر اندیس اولیه مهم است Map از مقدار به فهرست اندیس‌ها می‌سازم.

### 035. How do you sort numbers and use multiple sort keys in JavaScript?

مرتب‌سازی عددی و چندمعیاره در JavaScript چطور است؟

در جاوااسکریپت sort بدون comparator اعداد را مثل رشته مقایسه می‌کند و ممکن است ۱۰ را قبل از ۲ بگذارد. برای صعودی از (a,b) => a-b استفاده می‌کنم. اگر آرایهٔ اولیه باید بماند، اول یک کپی می‌گیرم.

**Example** در رتبه‌بندی، امتیاز بیشتر جلوتر و هنگام تساوی شناسهٔ کوچک‌تر جلوتر است. با کپی آرایه ورودی را حفظ می‌کنم. استاندارد JS مرتب‌سازی پایدار می‌خواهد ولی الگوریتم و پیچیدگی مشخصی تحمیل نمی‌کند.

```js
const nums = [10,2,1]
const sorted = [...nums].sort((a,b)=>a-b) // [1,2,10]
const rank = rows => [...rows].sort((a,b)=>b.score-a.score || a.id-b.id)
```

### 036. How do you find the first and last occurrence of a value?

اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟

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

Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.

اگر ترتیب اقلام مساوی مهم باشد Merge Sort پایدار انتخاب خوبی است ولی برای آرایه بافر O(n) می‌خواهد. Heap Sort زمان بدترین حالت O(n log n) و حافظهٔ کم دارد. Quick Sort معمولاً سریع است ولی با تقسیم‌های نامتوازن ممکن است به O(n²) برسد.

**Example** برای ادغام فایل‌های مرتب روی دیسک از Merge خارجی استفاده می‌کنم. برای حافظهٔ محدود Heap و اگر سرعت میانگین مهم باشد Quick با محور تصادفی مناسب است. Quick و Heap معمولاً پایدار نیستند. در Quick فضای پشته هم حساب می‌شود.

### 038. How do you merge sorted arrays and implement merge sort?

ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟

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

در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.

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

ده مقدار بزرگ‌تر از جریان چند میلیون عدد را چگونه نگه داریم؟

لازم نیست چند میلیون عدد را مرتب کنم. یک min-heap ده‌تایی نگه می‌دارم. وقتی پر شد، ریشه کوچک‌ترین عدد بین ده عدد برتر است. فقط عددی که از ریشه بزرگ‌تر باشد وارد این جمع می‌شود. برای k عضو زمان O(n log k) و فضا O(k) است.

**Example** برای k=3 و ورودی [5,1,9,7,2] ابتدا ریشه ۱ است، ۷ جای آن می‌آید و ۲ رد می‌شود. نتیجه ۵،۷،۹ است. اگر خروجی مرتب بخواهند این k عضو را جدا مرتب می‌کنم.

### 041. How do you merge overlapping intervals?

بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟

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

## [Web Services and WebSockets](topics/04-web.md)

### 051. When should you use WebSocket, HTTP, SSE or long polling?

WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

برای ثبت سفارش یک درخواست HTTP کافی است. اگر فقط درصد پیشرفت را از سرور می‌خواهم SSE ساده است. برای چت که هر دو طرف مرتب پیام می‌فرستند WebSocket می‌خواهم. در Long Polling سرور درخواست را تا رسیدن خبر یا اتمام مهلت باز نگه می‌دارد و کلاینت دوباره درخواست می‌زند.

**Example** برای چت و تایپ زنده WebSocket، برای درصد پیشرفت خروجی اکسل SSE و برای ثبت درخواست ساخت خروجی POST مناسب است. در SSE با شناسهٔ رخداد و نگهداری تاریخچه می‌توان بعد از قطع از Last-Event-ID ادامه داد.

### 052. How do you scale Socket.IO across multiple pods?

چطور Socket.IO را روی چند Pod اجرا کنیم؟

فرض کنیم من به پاد A وصلم و شما به B. اگر A پیام را فقط روی اتصال‌های خودش بفرستد، شما چیزی نمی‌گیرید. برای همین بین پادها یک adapter مشترک مثل Redis می‌گذارم. اگر polling هم فعال باشد، درخواست‌های یک نشست باید با sticky session به همان پاد برسند.

**Example** اگر سارا روی A و علی روی B باشند، emit محلی کافی نیست. در حالت فقط WebSocket اتصال ثابت است و برای همان اتصال sticky لازم نیست. تاریخچهٔ پیام را جدا ذخیره می‌کنم تا با قطع Redis یا reconnect قابل بازیابی باشد.

### 053. How does an idempotency key prevent a duplicate charge after a timeout?

پرداخت انجام شده ولی پاسخ POST گم شده، چطور جلوی برداشت دوم را می‌گیرید؟

نرسیدن پاسخ لزوماً به معنی ناموفق بودن پرداخت نیست. برای هر بار تصمیم به پرداخت یک Idempotency-Key می‌سازم و در تلاش مجدد همان را می‌فرستم. سرور برای همان کاربر، کلید و مبلغ، نتیجهٔ قبلی را برمی‌گرداند. اگر وضعیت بانک هنوز معلوم نیست، اول با مرجع قبلی استعلام می‌گیرم.

**Example** نمونهٔ مستند Shopify در سرویس پرداخت GraphQL کلید را ورودی اجباری کرده و برای درخواست هم‌زمان با همان کلید قفل می‌گیرد و 409 می‌دهد. در طراحی زیر برای REST، کلید با بدنهٔ متفاوت رد می‌شود و نتیجهٔ مبهم بانک با همان مرجع استعلام می‌شود.

```http
POST /payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: invoice-82-attempt-1

{"invoiceId":82,"amount":45000,"currency":"IRR"}
```

### 054. REST, GraphQL, gRPC or SOAP for an order service?

برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟

برای API عمومی سفارش معمولاً REST کافی است. اگر کلاینت‌ها ترکیب‌های متفاوتی از اطلاعات می‌خواهند GraphQL را بررسی می‌کنم. بین دو سرویس داخلی با قرارداد مشخص و نیاز به streaming، gRPC مناسب است. برای اتصال به بانکی که WSDL داده، از SOAP استفاده می‌کنم.

**Example** برای صفحهٔ موبایل با سفارش و آدرس و اقلام، GraphQL تعداد رفت‌وبرگشت را کم می‌کند اما هزینهٔ resolver و N+1 را باید محدود کرد. برای بانک دارای WSDL همان SOAP و برای ارتباط داخلی پرتعداد gRPC را با تست تأخیر ارزیابی می‌کنم.

### 055. How would you design an API for a two-minute report job?

یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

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

چطور Webhook درگاه را مطمئن دریافت می‌کنید؟

ابتدا اصالت پیام را طبق مستند درگاه بررسی می‌کنم. شناسهٔ رویداد را یکتا ذخیره می‌کنم و بعد پاسخ موفق می‌دهم. قبل از تغییر وضعیت سفارش، مبلغ، مرجع و نتیجه را با بانک تطبیق می‌دهم. رسیدن دوبارهٔ همان پیام نباید باعث دو بار ارسال کالا شود.

**Example** اگر paid دوبار و pending دیرتر رسید، سفارش نباید دوبار ارسال شود یا به عقب برگردد. با جدول گذار وضعیت و قید یکتای اثر این را کنترل می‌کنم. در صورت شکست ذخیره‌سازی، موفقیت کاذب نمی‌دهم.

## [System Design](topics/05-system.md)

### 065. How do you start a system design interview and estimate capacity?

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تواند منتظر بماند. بعد مسیر یک خواندن و یک نوشتن را می‌کشم. از روی همین دو مسیر می‌شود فهمید کجا به ایندکس، کش، صف یا نمونهٔ بیشتر نیاز داریم.

**Example** فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

### 066. How would you design a highly available order service?

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

اول بررسی می‌کنم با حذف یک ماشین یا یک ناحیه چه چیزی از کار می‌افتد. API را در چند ناحیه پشت load balancer می‌گذارم. برای DB هم replica، انتخاب رهبر و جلوگیری از نوشتن هم‌زمان دو رهبر لازم است. در آخر باید نشان بدهم ظرفیت باقی‌مانده جواب پیک را می‌دهد.

**Example** مثلاً با ۶ Pod در ۳ ناحیه، خرابی یک ناحیه ۴ Pod باقی می‌گذارد. اگر پیک به ۵ نیاز دارد طرح کافی نیست. قطع یک ناحیه را آزمایش می‌کنم و نرخ موفقیت، تأخیر و دادهٔ ازدست‌رفته را می‌سنجم.

### 067. How do vertical scaling, horizontal scaling, replication and sharding differ?

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

اگر به همان ماشین CPU و RAM اضافه کنم مقیاس عمودی است. اگر تعداد ماشین‌ها را بیشتر کنم افقی است. Replica کپی همان داده است و به خواندن و بازیابی کمک می‌کند. در Sharding هر گره بخشی از داده را نگه می‌دارد تا بار ذخیره و نوشتن پخش شود.

**Example** برای کاتالوگ با ۹۵٪ خواندن ابتدا plan و cache، سپس read replica را بررسی می‌کنم. اگر نوشتن یک tenant بسیار داغ است، شارد صرفاً با tenantId فشار او را پخش نمی‌کند. کلید را از الگوی بار انتخاب می‌کنم.

### 068. How would you sell 100 tickets under 10,000 concurrent requests?

فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.

مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت را در یک تراکنش انجام می‌دهم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو را عوض کند.

**Example** اگر پرداخت بعد از انقضا رسید، وضعیت را خودکار به sold تغییر نمی‌دهم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شود.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

### 069. How would you design a URL shortener at scale?

یک URL Shortener در مقیاس بالا طراحی کنید.

برای هر لینک شناسهٔ یکتا می‌سازم و نمایش Base62 آن را به عنوان کد کوتاه می‌دهم. موقع باز کردن لینک، اول کش و بعد جدول نگاشت را می‌خوانم. اگر مقصد قابل تغییر باشد redirect موقت می‌دهم. آمار کلیک را جدا ثبت می‌کنم تا باز شدن لینک معطل نماند.

**Example** با ۱ میلیون لینک روزانه، در ۵ سال حدود ۱٫۸۲۵ میلیارد لینک داریم. فضای ۶ رقم Base62 حدود ۵۶٫۸ میلیارد است. این ظرفیت مانع تصادم کد تصادفی نمی‌شود و قید یکتا لازم است. شمارش کلیک را غیرهم‌زمان و مقصد را از نظر سوءاستفاده کنترل می‌کنم.

### 070. How would you build a distributed rate limiter?

Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟

اگر روی هر پاد جدا سقف بگذارم، سهمیهٔ کاربر با تعداد پادها تغییر می‌کند. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشد. اگر توکن نداشت 429 و زمان انتظار می‌دهم.

**Example** با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکن است چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت را محدود و برای خواندن عمومی سقف محلی موقت می‌گذارم.

## [NestJS](topics/06-nest.md)

### 078. How does dependency injection work in NestJS?

Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟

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

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

اول Middleware اجرا می‌شود، بعد Guard، بعد بخش ورودی Interceptor و سپس Pipe. حالا متد Controller اجرا می‌شود. موقع برگشت، Interceptorها به ترتیب عکس اجرا می‌شوند. Filter مرحلهٔ ثابت این مسیر نیست و فقط در صورت باقی ماندن خطای مدیریت‌نشده وارد می‌شود.

**Example** مثال POST سفارش را در نظر بگیر. ابتدا requestId می‌سازم، بعد مجوز خرید را می‌سنجم، زمان‌گیری را شروع می‌کنم و سپس DTO را اعتبارسنجی می‌کنم. اگر Guard رد کند Pipe و handler اجرا نمی‌شوند. سرویس در صورت فراخوانی متد کنترلر وارد کار می‌شود.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

### 080. How does NestJS order global, controller and route-level handlers?

در کدام سطح Guard و Pipe و Interceptor و Filter اجرا می‌شوند؟

در مسیر ورود، ترتیب معمول از global به controller و بعد route است. در برگشت Interceptor مربوط به route زودتر تمام می‌شود. برای خطا برعکس از نزدیک‌ترین Filter به متد شروع می‌کنیم. اگر همان‌جا خطا گرفته شد، خودکار به Filter بعدی نمی‌رود.

**Example** برای دو interceptor سراسری A و متد B، ترتیب A-in سپس B-in سپس B-out و A-out است. در چند پارامتر، اعمال Pipe پارامتری از آخرین پارامتر به اول شروع می‌شود. استثنای گرفته‌شده در فیلتر محلی خودکار به فیلتر بالاتر نمی‌رود.

## [JavaScript and TypeScript](topics/07-javascript.md)

### 088. How do JavaScript Proxy and Reflect work?

Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟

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

چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟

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

Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟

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

## [Application Architecture](topics/08-architecture.md)

### 099. How would you apply domain-driven design to an online store?

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

در DDD از زبان و قواعد کسب‌وکار شروع می‌کنیم. مثلاً برای فروش «کالا» یعنی قیمت و تخفیف، ولی برای انبار یعنی موجودی و محل نگهداری. به جای اینکه همهٔ این قواعد را در یک کلاس بریزیم، برای هر محدوده مدل خودش را می‌سازیم. به این محدوده Bounded Context می‌گوییم.

**Example** در فروش، محصول شامل قیمت و تخفیف است. در انبار همان SKU با محل و موجودی مدل می‌شود. Order اجازهٔ افزودن قلم بعد از پرداخت نمی‌دهد و OrderPaid را منتشر می‌کند. این مرزها می‌توانند در یک برنامه پیاده شوند.

### 100. How do you choose between a modular monolith and microservices?

Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟

برای یک تیم کوچک که هنوز مرزهای محصولش تغییر می‌کند، با مونولیت ماژولار شروع می‌کنم. اگر مثلاً بخش گزارش چند برابر بقیه منابع می‌خواهد یا باید جدا منتشر شود، هزینهٔ جداسازی را می‌سنجم. بعد از جداسازی باید خطای شبکه و هماهنگی داده را هم خود تیم مدیریت کند.

**Example** اگر تولید PDF باعث کندی API شده، ابتدا worker جدا با صف می‌گذارم. وقتی تیم گزارش مالک داده و انتشار مستقل شد آن مرز را سرویس می‌کنم. تعداد خطوط کد به‌تنهایی دلیل جداسازی نیست.

### 101. What architecture suits a high-traffic Node.js and NestJS application?

معماری مناسب Node.js و NestJS برای بار بالا چیست؟

بار برنامه تعیین‌کننده است. ثبت سفارش بیشتر منتظر دیتابیس و شبکه می‌ماند، پس API را بی‌حالت و I/O را غیرمسدود نگه می‌دارم. ساخت PDF سنگین را به worker می‌دهم. اگر هم کار باید بعد از قطع برنامه ادامه پیدا کند، قبل از آن یک صف ماندگار می‌گذارم.

**Example** برای فروشگاه، ثبت سفارش کوتاه و اتمیک است و PDF فاکتور پس از commit ساخته می‌شود. با p95، تأخیر event loop، عمق صف و مدت انتظار اتصال بررسی می‌کنم کدام بخش باید بیشتر شود.

## [DevOps and Kubernetes](topics/09-devops.md)

### 108. How do you deploy a NestJS application across multiple Kubernetes pods?

چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟

برای سه پاد از یک image و یک Deployment با سه replica استفاده می‌کنم. Service درخواست‌ها را بین پادهای آماده پخش می‌کند. اگر نشست کاربر در حافظهٔ پاد اول بماند، درخواست بعدی روی پاد دوم به مشکل می‌خورد. پس وضعیت مشترک را بیرون پاد و اجرای migration را در یک Job جدا نگه می‌دارم.

**Example** اگر سه Pod هر کدام cron ارسال صورتحساب داشته باشند سه بار اجرا می‌شود. زمان‌بندی را از API جدا و اثر را با کلید یکتا کنترل می‌کنم. برای تحمل خرابی، پادها را بین node و zone پخش می‌کنم. دستورات زیر برای Deployment موجود و بدون HPA هستند.

```bash
kubectl scale deployment/orders --replicas=3
kubectl rollout status deployment/orders
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

### 109. How do you manage zero-downtime deployment and rollback?

چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟

در انتشار تدریجی اول باید پاد جدید واقعاً آماده شود و بعد پاد قبلی از مدار خارج شود. اگر منابع کافی داشته باشم maxUnavailable را صفر و maxSurge را یک می‌گذارم. نسخهٔ قبلی باید با schema جدید هم کار کند تا برگشت به آن ممکن باشد.

**Example** دو نسخه باید با schema مشترک کار کنند. اگر p95 یا خطای 5xx بدتر شد انتشار را متوقف و image را برمی‌گردانم. rollback برنامه migration دیتابیس را برنمی‌گرداند. در canary ابتدا سهم کوچکی از ترافیک را می‌سنجم.

## [Databases](topics/10-database.md)

### 116. How do you diagnose a slow query and choose an index?

کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟

اول با همان پارامترهایی که کند بوده‌اند plan را می‌گیرم. اگر برای آخرین ۲۰ سفارش یک مشتری کل جدول اسکن و مرتب می‌شود، ایندکسی با customer_id و بعد زمان و شناسهٔ نزولی را امتحان می‌کنم. معیارم تغییر زمان اجرا و تعداد صفحه‌های خوانده‌شده است.

**Example** برای آخرین ۲۰ سفارش یک مشتری، کلید برابر customer_id و بعد زمان و شناسهٔ نزولی مناسب است. برای فیلتر کم‌انتخاب اسکن ترتیبی ممکن است ارزان‌تر باشد. ANALYZE واقعاً کوئری را اجرا می‌کند و هر ایندکس هزینهٔ نوشتن دارد.

```sql
CREATE INDEX orders_recent ON orders(customer_id,created_at DESC,id DESC);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id,created_at FROM orders WHERE customer_id=42
ORDER BY created_at DESC,id DESC LIMIT 20;
```

## [Caching and Redis](topics/11-cache.md)

### 124. How does cache-aside work and how do you limit stale reads?

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

اول دنبال کالا در کش می‌گردم. اگر نبود از DB می‌خوانم و با TTL در کش می‌گذارم. در ویرایش، اول تغییر را commit می‌کنم و بعد کلید کش را حذف می‌کنم. برای مبلغ قطعی خرید باز هم به منبع اصلی رجوع می‌کنم چون احتمال خواندن مقدار قدیمی هست.

**Example** اگر خوانندهٔ قدیمی بعد از حذف کلید دوباره مقدار قبلی را بنویسد، TTL تنها عمر خطا را محدود می‌کند. برای قیمت حساس، نسخهٔ داده را کنترل و مبلغ نهایی را از منبع معتبر محاسبه می‌کنم.

## [Design Patterns and Modular Architecture](topics/12-patterns.md)

### 129. How do you apply SOLID to a payment service?

SOLID را در یک مثال پرداخت توضیح دهید.

محاسبهٔ مبلغ را از ارسال رسید جدا می‌کنم. برای اضافه کردن بانک جدید به checkout دست نمی‌زنم. هر بانک باید همان تضمین‌های قرارداد پرداخت را رعایت کند. پرداخت و بازپرداخت را دو قابلیت جدا می‌گیرم و Checkout را به قرارداد وصل می‌کنم. این‌ها به ترتیب پنج اصل SOLID هستند.

**Example** به ترتیب مسئولیت واحد، باز بودن برای توسعه، جایگزینی، تفکیک رابط و وارونگی وابستگی‌اند. اگر یک درگاه refund ندارد آن را مجبور به متدی که همیشه خطا می‌دهد نمی‌کنم.

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

اول با یک درخواست کند شروع می‌کنم و روی trace می‌بینم وقت کجا رفته. مثلاً ممکن است SQL فقط ۳۰ms طول کشیده باشد ولی سرویس ۷۰۰ms منتظر اتصال مانده باشد. در آن حالت قبل از تغییر ایندکس سراغ pool و تراکنش‌های طولانی می‌روم.

**Example** اگر در پاسخ ۹۰۰ms فقط ۳۰ms SQL اجرا شده و ۷۰۰ms انتظار اتصال داریم، ابتدا تراکنش طولانی و اندازهٔ pool را بررسی می‌کنم. بعد از تغییر همان بار را تکرار و p95 و نرخ خطا را مقایسه می‌کنم.

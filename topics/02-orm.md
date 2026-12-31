# ORM, TypeORM and Prisma

## 019. How do you generate, run and revert a TypeORM migration? ★

چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟

> Migration در ORM یک تغییر Version-controlled و قابل بازبینی روی Schema دیتابیس هست. در TypeORM 0.3 ابتدا Entity رو تغییر می‌دم، بعد با DataSource محیط توسعه migration:generate رو اجرا می‌کنم. SQL داخل up و down رو بازبینی و روی DB آزمایشی تست می‌کنم. در Deployment، migration:run رو در یک Job کنترل‌شده اجرا می‌کنم و synchronize در Production خاموش می‌مونه.

**Example** برای افزودن فیلد trackingCode به Order، Migration SQL رو بررسی می‌کنم تا داده‌های قبلی از دست نرن. اگر ستون بزرگ یا الزامی باشه ابتدا Schema سازگار با هر دو نسخه برنامه می‌سازم و بعد Backfill و Constraint رو اعمال می‌کنم.

```bash
npx typeorm-ts-node-commonjs migration:generate ./src/migrations/AddTracking -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:show -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d ./src/data-source.ts
```

**Follow-up** generate vs create، run vs revert، DataSource، Expand-Contract و Zero-downtime migration.

**کلیدواژه‌ها** مایگریشن مایگریت migration generate create run revert تایپ اورم تایپ او ار ام مهاجرت

## 020. How do you add a required column to 20 million rows without downtime? ★

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

> اگر از همان اول ستون رو NOT NULL کنم، نسخهٔ قبلی برنامه ممکنه نتواند سفارش ثبت کند. ابتدا ستون رو nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی رو دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید رو اعمال می‌کنم.

در PostgreSQL برای کاهش زمان قفل سنگین از CHECK با NOT VALID و سپس VALIDATE جداگانه استفاده می‌کنم. برای هر batch نرخ lag و مدت قفل رو می‌سنجم. مقدار ارز رو از فاکتور معتبر می‌گیرم. DDL همچنان به قفل کوتاه نیاز دارد.

```sql
ALTER TABLE orders ADD COLUMN currency varchar(3);
-- Deploy new writers, backfill, then run in separate steps:
ALTER TABLE orders ADD CONSTRAINT currency_present CHECK (currency IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT currency_present;
ALTER TABLE orders ALTER COLUMN currency SET NOT NULL;
```

**Follow-up questions** #019 چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟ · #025 فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟

**کلیدواژه‌ها** zero downtime expand contract backfill schema migration production synchronize بدون داون تایم

## 021. How do you detect and fix N+1 queries in TypeORM? ★

مشکل N+1 را با مثال در TypeORM حل کنید.

> N+1 وقتی اتفاق می‌افته که برای N رکورد اصلی ابتدا یک Query می‌زنیم و بعد برای هر رکورد به شکل جداگانه یک Query رابطه اجرا می‌کنیم. در نتیجه تعداد Queryها با اندازه لیست رشد می‌کنه. برای رفعش بسته به Cardinality رابطه از Join، Eager/Explicit Loading یا Batch Query استفاده می‌کنم و تعداد SQL و هزینهٔ واقعی اجرا رو اندازه می‌گیرم.

**Example** برای نمایش صد سفارش همراه نام مشتری اگر داخل حلقه برای هر سفارش Customer رو بخونم ممکنه ۱۰۱ Query بزنم. با Join یا خواندن یک Batch از شناسه مشتری‌ها و Map کردن نتیجه، تعداد رفت‌وبرگشت‌ها کم می‌شه.

```ts
const rows = await orders.createQueryBuilder('o')
  .leftJoin('o.customer', 'c')
  .select(['o.id AS id', 'c.name AS customer'])
  .where('o.status = :s', { s: 'paid' })
  .getRawMany()
```

**Follow-up** Lazy Loading، QueryBuilder، Join Explosion، DataLoader و Pagination.

**کلیدواژه‌ها** n+1 n plus one lazy eager join querybuilder تعداد کوئری

## 022. How do you reserve the last item safely in a TypeORM transaction? ★

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

> اگر موجودی رو بخوانم و بعد کم کنم، دو خریدار ممکنه هر دو عدد یک رو ببینند. شرط stock > 0 رو داخل خود UPDATE می‌ذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو رو می‌سازم تا خطای درج، کاهش موجودی رو هم برگرداند.

در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId Unique Constraint دارد تا تکرار همان درخواست دوباره اثر نگذارد.

```ts
await ds.transaction(async em => {
  const r = await em.createQueryBuilder().update(Product)
    .set({ stock: () => 'stock - 1' })
    .where('id = :id AND stock > 0', { id }).execute()
  if (r.affected !== 1) throw new Error('sold out')
  await em.insert(Reservation, { productId: id, requestId })
})
```

**Follow-up questions** #027 چه وقت QueryRunner لازم است؟ · #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

**کلیدواژه‌ها** transaction entitymanager race condition overselling خرید همزمان rollback

## 023. When do you use migrate dev, migrate deploy or db push in Prisma? ★

در Prisma فرق migrate dev و deploy و db push چیست؟

> در توسعه با migrate dev تغییر مدل رو به فایل migration تبدیل می‌کنم. فایل رو بازبینی و همراه کد commit می‌کنم. در انتشار، migrate deploy فقط تغییرات معوق رو اجرا می‌کنه. db push برای نمونه‌سازی سریع مناسبه چون تاریخچهٔ migration نمی‌سازد.

برای اضافه کردن sku یکتا، ابتدا داده‌های تکراری رو پیدا می‌کنم و SQL تولیدی رو بازبینی می‌کنم. فایل migration رو با کد commit می‌کنم. تولید Prisma Client رو در build جداگانه انجام می‌دم.

```bash
npx prisma migrate dev --name add_sku --create-only
# Review migration.sql, then apply in development
npx prisma migrate dev
npx prisma generate
# Release job
npx prisma migrate deploy
```

**Follow-up questions** #153 وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟ · #306 با خطای P2002 در Prisma چه کنیم؟

**کلیدواژه‌ها** پریزما پریسما shadow database drift schema prisma migration

## 024. When should you use optimistic or pessimistic locking? ★

قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

> برای ویرایش پروفایل احتمال تعارض کم است. در UPDATE نسخهٔ قبلی رو شرط می‌ذارم و اگر ردیفی تغییر نکرد به کاربر خبر می‌دم. این حالت خوش‌بینانه است. وقتی برای تصمیم‌گیری باید چند مقدار رو بخوانم و همان لحظه تغییر بدهم، در یک تراکنش کوتاه Pessimistic Locking می‌گیرم.

دو کاربر نسخهٔ ۷ رو باز کرده‌اند. اولی به ۸ می‌رساند، دومی صفر ردیف می‌گیره و باید داده رو تازه کند. داشتن ستون version به‌تنهایی جای شرط UPDATE رو نمی‌گیره.

```sql
UPDATE profile SET name = $1, version = version + 1
WHERE id = $2 AND version = $3 RETURNING version;
```

**Follow-up questions** #022 تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟ · #027 چه وقت QueryRunner لازم است؟

**کلیدواژه‌ها** optimistic pessimistic locking version conflict lost update قفل همزمانی

## 025. How do migration:create, migration:generate and rollback work?

فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟

> وقتی SQL خاصی مثل اصلاح داده می‌خوام از migration:create برای فایل خالی استفاده می‌کنم. generate خودش از اختلاف مدل و دیتابیس SQL می‌سازد. revert فقط down آخرین migration اجراشده رو صدا می‌زند، پس باید از قبل بدانم برگشت چه بلایی سر داده می‌آورد.

اگر تغییر نام به DROP و ADD تبدیل شده، قبل از اجرا SQL رو اصلاح می‌کنم. بعد از انتشار روی چند محیط، اصلاح رو با migration جدید می‌دم. down دادهٔ حذف‌شده رو خودکار برنمی‌گرداند.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

**Follow-up questions** #019 چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

**کلیدواژه‌ها** manual up down revert rollback بازگشت حذف ستون

## 026. Why is TypeORM synchronize risky in production?

چرا synchronize در تولید خطر دارد؟

> نمی‌خوام هر بار که برنامه بالا می‌آید از روی Entity دربارهٔ تغییر جدول تولید تصمیم بگیرد. برای مثال ممکنه تغییر نام ستون، حذف و ایجاد مجدد تشخیص داده شود. با migration می‌تونم SQL و نحوهٔ انتقال داده رو قبل از اجرا بررسی کنم.

مثلاً در تغییر نام phone به mobile، حذف و ساخت مجدد ستون می‌تونه شماره‌ها رو از بین ببرد. ابتدا snapshot قابل بازیابی و تست ارتقا روی کپی داده لازم است.

**Follow-up questions** #019 چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

**کلیدواژه‌ها** auto sync schema data loss همگام سازی

## 027. When do you need a TypeORM QueryRunner?

چه وقت QueryRunner لازم است؟

> وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشه QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال رو پس می‌دم. برای کار معمولی همان callback تراکنش خواناتر است.

برای عملیات ساده callback تراکنش کوتاه‌تر است. در این مثال دو درج باید با هم موفق شوند. فراموشی release می‌تونه pool رو تمام کند.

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

**Follow-up questions** #022 تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟ · #024 قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

**کلیدواژه‌ها** connect startTransaction commitTransaction release rollbackTransaction کانکشن

## 028. Which side of a one-to-many relation owns the foreign key?

رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟

> Foreign Key روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کنه. سمت OneToMany در Order کمک می‌کنه از روی سفارش به اقلامش برسیم.

وقتی رابطهٔ چندبه‌چند از محصول به سفارش تعداد و قیمت زمان خرید دارد، OrderItem رو Entity مستقل می‌گیرم تا تغییر قیمت فردا فاکتور دیروز رو عوض نکند.

**Follow-up questions** #259 کدام سمت رابطه OneToOne مالک کلید خارجی است؟ · #251 Lazy Loading چیست؟

**کلیدواژه‌ها** OneToMany ManyToOne ManyToMany JoinColumn مالک رابطه foreign key

## 029. How does an ORM cascade differ from ON DELETE CASCADE?

تفاوت cascade در ORM و ON DELETE CASCADE چیست؟

> اگر با SQL مستقیم والد رو حذف کنیم، ON DELETE CASCADE در خود دیتابیس اجرا می‌شه. cascade در ORM به عملیاتی وابسته است که ORM روی موجودیت‌ها و روابطشان انجام می‌ده. این فرق در حذف نرم مهمه چون معمولاً فقط تاریخ حذف رو UPDATE می‌کنیم.

برای سطرهای سبد خرید حذف وابسته منطقی است، برای اسناد مالی معمولاً محدودیت حذف می‌ذارم. soft delete معمولاً UPDATE است و قاعدهٔ حذف فیزیکی رو فعال نمی‌کنه.

**Follow-up questions** #028 رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟ · #021 مشکل N+1 را با مثال در TypeORM حل کنید.

**کلیدواژه‌ها** آبشاری حذف orphan relation soft delete

## 030. When should you use QueryBuilder or raw SQL?

چه وقت به‌جای متدهای ORM از SQL یا QueryBuilder استفاده می‌کنید؟

> برای ثبت و خواندن ساده Repository کافیه. اگر گزارش سه محصول پرفروش هر دسته رو بخواهم، جمع و رتبه‌بندی رو در SQL انجام می‌دم. کشیدن همهٔ فروش‌ها به Node برای این گزارش، هم شبکه رو درگیر می‌کنه هم حافظه رو.

پارامترها رو bind می‌کنم، نام ستون مرتب‌سازی رو از فهرست مجاز برمی‌دارم و plan رو روی حجم واقعی بررسی می‌کنم. SQL رو در لایهٔ دسترسی داده نگه می‌دارم.

**Follow-up questions** #280 چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟ · #276 اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟

**کلیدواژه‌ها** raw sql repository active record data mapper group by گزارش

## 031. How would you choose between TypeORM and Prisma for NestJS?

TypeORM یا Prisma را برای پروژهٔ Nest چطور انتخاب می‌کنید؟

> اگر پروژه روی Entity و QueryBuilder بنا شده، برای تغییر به Prisma باید دلیل روشنی داشته باشم. در پروژهٔ جدید یک گزارش پیچیده، یک تراکنش هم‌زمان و یک تغییر schema رو با هر دو امتحان می‌کنم. کیفیت SQL و راحتی نگهداری برای تیم از کوتاهی کد مهم‌تر است.

قبل از تصمیم، گزارش فروش، رزرو هم‌زمان و migration بدون توقف رو با هر دو نمونه‌سازی می‌کنم. SQL تولیدی، زمان پاسخ، کنترل تراکنش و هزینهٔ نگهداری رو مقایسه می‌کنم.

**Follow-up questions** #291 پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟ · #292 include در Prisma چه فیلدهایی را اضافه می‌کند؟

**کلیدواژه‌ها** انتخاب orm entity type safety prisma client data mapper

## 032. How do you make dependent writes atomic in Prisma?

چطور چند تغییر وابسته را در Prisma اتمیک می‌کنید؟

> برای ساخت سفارش و اقلامش nested write کافیه. اگر باید اول ببینم UPDATE موجودی چند ردیف رو تغییر داده و بعد تصمیم بگیرم، از interactive transaction استفاده می‌کنم. تمام Queryها باید با همان tx اجرا شوند.

اگر موجودی صفر باشه خطا کل عملیات رو برمی‌گرداند. فراخوانی شبکه به درگاه رو داخل تراکنش طولانی نگه نمی‌دارم.

```ts
await prisma.$transaction(async tx => {
  const r = await tx.product.updateMany({
    where: { id, stock: { gt: 0 } }, data: { stock: { decrement: 1 } }
  })
  if (!r.count) throw new Error('sold out')
  await tx.reservation.create({ data: { productId: id, requestId } })
})
```

**Follow-up questions** #286 چرا Upsert از Find و بعد Insert مناسب‌تر است؟ · #287 آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟

**کلیدواژه‌ها** nested writes interactive transaction $transaction prisma rollback

## 153. How do you recover from a Prisma migration blocked by duplicate emails?

وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟

> ابتدا مرحلهٔ شکست و تغییرات واقعاً اعمال‌شده رو با migration و schema مقایسه می‌کنم. تکراری‌ها رو با قاعدهٔ کسب‌وکار رفع می‌کنم. سپس یا مراحل ناقص رو برمی‌گردانم و دوباره اجرا می‌کنم یا تغییرات رو دستی تا وضعیت مطلوب کامل می‌کنم.

در Prisma، گزینهٔ --rolled-back در migrate resolve تاریخچه رو برای اجرای دوباره اصلاح می‌کنه و خودش DDL رو برنمی‌گرداند. --applied فقط پس از تطبیق کامل ساختار مناسبه. در مثال زیر قبل از ایجاد UNIQUE، برای هر ایمیل چندحسابی مالک معتبر تعیین می‌شه. بعد از اصلاح، نتیجهٔ Query باید خالی باشه.

```sql
SELECT email,COUNT(*) FROM users WHERE email IS NOT NULL
GROUP BY email HAVING COUNT(*)>1;
```

**Follow-up questions** #023 در Prisma فرق migrate dev و deploy و db push چیست؟ · #306 با خطای P2002 در Prisma چه کنیم؟

**کلیدواژه‌ها** prisma failure unique migration hotfix failed rollback خطای مهاجرت

## 236. TypeORM persistence — Does create write to the database?

**Scenario** برای ساخت کاربر، ساخت شیء در حافظه، درج اولیه و ویرایش ایمیل سه عملیات جدا هستن.

آیا متد create در TypeORM چیزی در دیتابیس ثبت می‌کند؟

> خیر. repository.create نمونهٔ Entity می‌سازد و برای ثبت به عملیات ذخیره نیاز دارد.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 237. TypeORM persistence — When does save update a row?

متد save چه زمانی ردیف موجود را Update می‌کند؟

> اگر شناسه به رکورد موجود برسد تغییر رو ذخیره می‌کنه، در غیر این صورت امکان درج دارد.

**Follow-up questions** #239 متد update در TypeORM چه چیزی برمی‌گرداند؟ · #236 آیا متد create در TypeORM چیزی در دیتابیس ثبت می‌کند؟

## 238. TypeORM persistence — Why use insert for imports?

چرا برای واردات داده از insert استفاده می‌کنیم؟

> برای درج مستقیم دسته‌ای، هزینهٔ بررسی وضعیت و ذخیرهٔ گراف کامل رو کم می‌کنه.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #239 متد update در TypeORM چه چیزی برمی‌گرداند؟

## 239. TypeORM persistence — What does update return?

متد update در TypeORM چه چیزی برمی‌گرداند؟

> نتیجهٔ عملیات مانند تعداد سطر تغییرکرده رو می‌ده. برای دادهٔ کامل از خواندن یا RETURNING پشتیبانی‌شده استفاده می‌کنم.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 240. TypeORM persistence — What does preload do?

متد preload چه کاری انجام می‌دهد؟

> با شناسه موجودیت رو می‌خواند و مقادیر ارسالی رو روی آن می‌نشاند. برای شناسهٔ ناموجود undefined می‌ده.

**Follow-up questions** #239 متد update در TypeORM چه چیزی برمی‌گرداند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 241. Partial updates — How does save handle undefined?

**Scenario** در PATCH پروفایل، نبود photo یعنی حفظ تصویر و null یعنی پاک کردن آن.

وقتی فیلد undefined باشد save چه رفتاری دارد؟

> در save اگر photo مقدار undefined داشته باشه، TypeORM معمولاً به ستون عکس دست نمی‌زند. برای پاک کردن عکس باید صریحاً null بدهیم و ستون هم آن رو بپذیرد.

**Follow-up questions** #243 آیا DTO را مستقیماً به save بدهیم؟ · #242 چطور مقدار ستون Nullable را خالی کنیم؟

## 242. Partial updates — How do you clear a nullable column?

چطور مقدار ستون Nullable را خالی کنیم؟

> صریحاً null می‌فرستم و nullable بودن ستون و مجوز تغییر رو بررسی می‌کنم.

**Follow-up questions** #241 وقتی فیلد undefined باشد save چه رفتاری دارد؟ · #243 آیا DTO را مستقیماً به save بدهیم؟

## 243. Partial updates — Should DTOs be passed straight to save?

آیا DTO را مستقیماً به save بدهیم؟

> فقط فیلدهای مجاز رو نگاشت می‌کنم تا نقش یا مالکیت با بدنهٔ ورودی تغییر نکند.

**Follow-up questions** #241 وقتی فیلد undefined باشد save چه رفتاری دارد؟ · #242 چطور مقدار ستون Nullable را خالی کنیم؟

## 244. Partial updates — How do you query SQL NULL?

چطور در TypeORM شرط SQL NULL را بنویسیم؟

> در FindOptions از IsNull استفاده می‌کنم تا شرط IS NULL صریح باشه.

**Follow-up questions** #243 آیا DTO را مستقیماً به save بدهیم؟ · #245 چرا باید شناسه خالی در فیلتر را رد کنیم؟

## 245. Partial updates — Why reject missing filter IDs?

چرا باید شناسه خالی در فیلتر را رد کنیم؟

> شرط نامعتبر ممکنه با تنظیمات برخی نسخه‌ها نادیده گرفته شود و دامنهٔ خواندن یا تغییر وسیع شود.

**Follow-up questions** #244 چطور در TypeORM شرط SQL NULL را بنویسیم؟ · #243 آیا DTO را مستقیماً به save بدهیم؟

## 246. Repository boundaries — Repository or EntityManager?

**Scenario** پرداخت و سفارش در یک تراکنش‌اند ولی جدول گزارش در اتصال جدا قرار دارد.

فرق Repository و EntityManager در TypeORM چیست؟

> Repository برای یک مدل است. مدیر امکان کار با چند مدل در زمینهٔ یکسان رو می‌ده.

**Follow-up questions** #247 چطور Repository مخصوص یک تراکنش را بگیریم؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 247. Repository boundaries — How do you obtain a transactional repository?

چطور Repository مخصوص یک تراکنش را بگیریم؟

> از em.getRepository داخل callback همان تراکنش استفاده می‌کنم.

**Follow-up questions** #246 فرق Repository و EntityManager در TypeORM چیست؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 248. Repository boundaries — Can a global repository join implicitly?

آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

> Repository تزریق‌شده لزوماً روی اتصال تراکنش جاری نیست. اگر ذخیره باید با بقیهٔ کار برگردد، Repository رو از همان EntityManager داخل callback می‌گیرم.

**Follow-up questions** #247 چطور Repository مخصوص یک تراکنش را بگیریم؟ · #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

## 249. Repository boundaries — Can one local transaction span two DataSources?

آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

> عموماً خیر. برای مقصد مستقل از Outbox و تطبیق نتیجه استفاده می‌کنم.

**Follow-up questions** #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟ · #250 چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟

## 250. Repository boundaries — Why share a DataSource per process?

چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟

> هر نمونه ممکنه pool جدا بسازد. مقداردهی در هر درخواست ظرفیت اتصال رو هدر می‌ده.

**Follow-up questions** #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 251. Relation loading — What is lazy loading?

**Scenario** صفحهٔ ۵۰ محصول فقط نام دسته رو می‌خواد ولی هر محصول صد نظر دارد.

Lazy Loading چیست؟

> رابطه هنگام دسترسی بارگذاری می‌شه. await جدا داخل حلقه می‌تونه تعداد Query رو خطی کند.

**Follow-up questions** #252 آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟ · #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

## 252. Relation loading — Does QueryBuilder load eager relations automatically?

آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟

> در TypeORM برای QueryBuilder رابطهٔ لازم رو با join صریح انتخاب می‌کنم.

**Follow-up questions** #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟ · #251 Lazy Loading چیست؟

## 253. Relation loading — When is a query load strategy preferable?

چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

> وقتی چند مجموعهٔ فرزند سطرهای join رو ضرب می‌کنن، Queryهای جدا حجم تکرار رو کم می‌کنن.

**Follow-up questions** #252 آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟ · #254 تفاوت leftJoin و leftJoinAndSelect چیست؟

## 254. Relation loading — leftJoin or leftJoinAndSelect?

تفاوت leftJoin و leftJoinAndSelect چیست؟

> اگر فقط می‌خوام بر اساس مشتری سفارش‌ها رو فیلتر کنم leftJoin کافیه. وقتی خود مشخصات مشتری رو هم در خروجی لازم دارم leftJoinAndSelect به کار می‌آید.

**Follow-up questions** #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟ · #255 چطور فقط فیلدهای لازم Customer را بخوانیم؟

## 255. Relation loading — How do you avoid loading whole customers?

چطور فقط فیلدهای لازم Customer را بخوانیم؟

> شناسه یا ستون لازم رو با projection محدود می‌گیرم و از سریال‌سازی کل گراف پرهیز می‌کنم.

**Follow-up questions** #254 تفاوت leftJoin و leftJoinAndSelect چیست؟ · #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

## 256. Relation ownership — Where does JoinTable belong?

**Scenario** هر دانشجو در چند درس با تاریخ ثبت‌نام، نمره و وضعیت مستقل عضو است.

JoinTable روی کدام سمت رابطه تعریف می‌شود؟

> در ManyToMany ساده فقط سمت مالک جدول واسط رو با JoinTable معرفی می‌کنه.

**Follow-up questions** #257 چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 257. Relation ownership — When does a junction need an entity?

چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟

> وقتی خود رابطه داده یا Lifecycle دارد، Enrollment رو با دو ManyToOne مدل می‌کنم.

**Follow-up questions** #256 JoinTable روی کدام سمت رابطه تعریف می‌شود؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 258. Relation ownership — How do you block duplicate enrollments?

چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

> روی ترکیب دانشجو، درس و دوره Unique Constraint می‌ذارم تا رقابت دو درخواست هم کنترل شود.

**Follow-up questions** #257 چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟ · #259 کدام سمت رابطه OneToOne مالک کلید خارجی است؟

## 259. Relation ownership — Which side owns a one-to-one relation?

کدام سمت رابطه OneToOne مالک کلید خارجی است؟

> سمتی که JoinColumn و Foreign Key رو نگه می‌دارد. یکتایی کلید رو هم بررسی می‌کنم.

**Follow-up questions** #028 رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 260. Relation ownership — How do you link IDs without fetching a large collection?

چطور فقط با ID رابطه را ثبت کنیم، بدون خواندن کل مجموعه؟

> با RelationQueryBuilder شناسه‌ها رو به رابطه اضافه یا از آن حذف می‌کنم.

**Follow-up questions** #259 کدام سمت رابطه OneToOne مالک کلید خارجی است؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 261. Soft deletion — How does DeleteDateColumn work?

**Scenario** کاربر حذف‌شده باید از فهرست پنهان شود ولی فاکتورهای تاریخی‌اش باقی بمانند.

DeleteDateColumn چه کاری انجام می‌دهد؟

> زمان Soft Delete رو نگه می‌دارد و خواندن معمول TypeORM رکورد حذف‌شده رو کنار می‌گذارد.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 262. Soft deletion — How do admins include deleted rows?

مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟

> با مجوز مناسب از withDeleted استفاده می‌کنم و محدودیت tenant رو همچنان نگه می‌دارم.

**Follow-up questions** #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟ · #261 DeleteDateColumn چه کاری انجام می‌دهد؟

## 263. Soft deletion — How do you restore a record?

چطور رکورد Soft Delete شده را برگردانیم؟

> پس از بررسی تعارض یکتایی از restore با شناسهٔ محدود به مالک استفاده می‌کنم.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟

## 264. Soft deletion — Can a deleted email be reused?

آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟

> در PostgreSQL با Index یکتای جزئی روی ایمیل رکوردهای فعال می‌شه اجازه داد.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 265. Soft deletion — Does soft delete erase personal data?

آیا Soft Delete داده شخصی را واقعاً پاک می‌کند؟

> خیر. داده در جدول باقی می‌مونه و پاک‌سازی واقعی به سیاست جداگانه نیاز دارد.

**Follow-up questions** #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 266. Schema migrations — Why inspect generated SQL?

**Scenario** ستون نام خانوادگی به دو فیلد تفکیک شده و تا هفتهٔ بعد دو نسخهٔ API فعال‌اند.

چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟

> تغییر نام ممکنه حذف و ایجاد دیده شود و مقادیر قبلی رو از بین ببرد.

**Follow-up questions** #267 چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

## 267. Schema migrations — How do old and new writers coexist?

چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟

> تا پایان گذار هر دو نمایش رو هماهنگ می‌کنم و نتیجه رو با خواندن مقایسه‌ای می‌سنجم.

**Follow-up questions** #266 چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

## 268. Schema migrations — How do you resume a backfill?

چطور Backfill نیمه‌کاره را ادامه دهیم؟

> دسته‌های کوچک با ترتیب کلید پایدار، شرط پردازش‌نشده و checkpoint ثبت‌شده می‌گیرم.

**Follow-up questions** #267 چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟ · #269 چه زمانی Migration برگشتی یا down خطرناک است؟

## 269. Schema migrations — What makes a down migration unsafe?

چه زمانی Migration برگشتی یا down خطرناک است؟

> اگر تبدیل اطلاعات رو از دست بدهد برگشت ساختار به معنی بازیابی داده نیست.

**Follow-up questions** #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟ · #270 چطور مسیر ارتقای Schema را تست کنیم؟

## 270. Schema migrations — How do you test an upgrade path?

چطور مسیر ارتقای Schema را تست کنیم؟

> از schema نسخهٔ قبلی با دادهٔ نماینده شروع و سازگاری هر دو نسخه و تعداد مقادیر منتقل‌شده رو کنترل می‌کنم.

**Follow-up questions** #269 چه زمانی Migration برگشتی یا down خطرناک است؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

## 271. Migration deployment — How do you serialize migration execution?

**Scenario** چهار Pod هم‌زمان بالا می‌آیند ولی ساخت Index روی جدول بزرگ باید فقط یک بار اتفاق بیفتد.

چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟

> یک مرحلهٔ انتشار با مالک مشخص و قفل هماهنگی دیتابیس می‌ذارم تا دو pipeline هم‌زمان اجرا نشوند.

**Follow-up questions** #272 چرا بعد از Build ممکن است Migration پیدا نشود؟ · #273 چطور Migrationهای اجرا نشده را ببینیم؟

## 272. Migration deployment — Why can migration discovery fail after build?

چرا بعد از Build ممکن است Migration پیدا نشود؟

> مسیر به src و فایل ts اشاره دارد ولی تصویر تولید فقط dist و js دارد.

**Follow-up questions** #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟ · #271 چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟

## 273. Migration deployment — How do you list pending migrations?

چطور Migrationهای اجرا نشده را ببینیم؟

> migration:show رو با DataSource همان محیط اجرا و با تاریخچهٔ ثبت‌شده مقایسه می‌کنم.

**Follow-up questions** #272 چرا بعد از Build ممکن است Migration پیدا نشود؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

## 274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?

چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

> در PostgreSQL این دستور داخل بلوک تراکنش مجاز نیست. آن migration رو با حالت تراکنش سازگار جدا می‌کنم.

**Follow-up questions** #275 اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟ · #272 چرا بعد از Build ممکن است Migration پیدا نشود؟

## 275. Migration deployment — What if concurrent index creation fails?

اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟

> وجود Index نامعتبر، علت شکست و قفل رو بررسی و پس از اصلاح بازسازی کنترل‌شده انجام می‌دم.

**Follow-up questions** #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟ · #273 چطور Migrationهای اجرا نشده را ببینیم؟

## 276. QueryBuilder — What happens when where is called twice?

**Scenario** گزارش درآمد باید فقط سفارش‌های پرداخت‌شدهٔ همان شرکت با مجموع بیشتر از حد مشخص رو نمایش دهد.

اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟

> فراخوانی دوم در TypeORM شرط قبلی رو جایگزین می‌کنه. برای افزودن شرط از andWhere استفاده می‌کنم.

**Follow-up questions** #277 چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 277. QueryBuilder — Why group OR clauses with Brackets?

چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟

> تا شرط شرکت روی هر دو شاخه برقرار بماند و یک OR دامنهٔ دسترسی رو گسترش ندهد.

**Follow-up questions** #276 اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 278. QueryBuilder — Why use unique parameter names?

چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

> مقداردهی دوبارهٔ نام یکسان می‌تونه پارامتر قبلی رو بازنویسی کند.

**Follow-up questions** #277 چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟ · #279 چه زمانی از having استفاده می‌کنیم؟

## 279. QueryBuilder — When should you use having?

چه زمانی از having استفاده می‌کنیم؟

> برای شرط روی نتیجهٔ تجمیع مثل SUM بعد از گروه‌بندی. فیلتر سطرها رو در WHERE می‌ذارم.

**Follow-up questions** #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟ · #280 چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟

## 280. QueryBuilder — How do you inspect generated SQL?

چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟

> از getQueryAndParameters می‌گیرم و با مقادیر غیرحساس plan اجرا رو بررسی می‌کنم.

**Follow-up questions** #279 چه زمانی از having استفاده می‌کنیم؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 281. ORM pagination — Why can LIMIT on joined rows produce too few parents?

**Scenario** صفحهٔ دوم باید ۲۰ سفارش یکتا برگرداند حتی اگر سفارش اول ۴۰ قلم داشته باشه.

چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟

> اگر سفارش اول ۴۰ قلم داشته باشه، LIMIT 20 روی ردیف‌های JOIN ممکنه فقط نصف اقلام همان یک سفارش رو بدهد. برای ۲۰ سفارش واقعی اول شناسهٔ والدها رو Pagination می‌کنم.

**Follow-up questions** #282 چطور اول Entityهای والد را صفحه‌بندی کنیم؟ · #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟

## 282. ORM pagination — How do you paginate parents first?

چطور اول Entityهای والد را صفحه‌بندی کنیم؟

> شناسهٔ والدها رو با ترتیب قطعی Pagination و سپس جزئیات همان شناسه‌ها رو دسته‌ای می‌گیرم.

**Follow-up questions** #281 چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟ · #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟

## 283. ORM pagination — Why can count disagree with results?

چرا count ممکن است با تعداد نتایج متفاوت باشد؟

> اتصال یک‌به‌چند شمار ردیف رو زیاد می‌کنه. تعریف شمارش رو روی شناسهٔ متمایز والد می‌ذارم.

**Follow-up questions** #285 چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟ · #282 چطور اول Entityهای والد را صفحه‌بندی کنیم؟

## 284. ORM pagination — How do you preserve order after an IN query?

چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟

> ترتیب IN تضمین نیست. با ترتیب صریح SQL یا نگاشت به ترتیب شناسه‌های صفحه بازسازی می‌کنم.

**Follow-up questions** #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟ · #285 چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟

## 285. ORM pagination — When can you skip total count?

چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟

> برای پیمایش ادامه‌دار یک ردیف بیشتر می‌خوانم و فقط وجود صفحهٔ بعد رو برمی‌گردانم.

**Follow-up questions** #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟ · #284 چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟

## 286. Concurrent writes — Why prefer an upsert to find then insert?

**Scenario** دو job واردات یک SKU رو با نسخه‌های ۸ و ۹ تقریباً هم‌زمان می‌فرستند.

چرا Upsert از Find و بعد Insert مناسب‌تر است؟

> Unique Constraint و دستور اتمیک درج یا تغییر، فاصلهٔ رقابتی میان خواندن و نوشتن رو حذف می‌کنه.

**Follow-up questions** #287 آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 287. Concurrent writes — Does upsert prevent stale updates?

آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟

> خیر. نسخهٔ ورودی باید در شرط تغییر بزرگ‌تر از نسخهٔ ذخیره‌شده باشه.

**Follow-up questions** #286 چرا Upsert از Find و بعد Insert مناسب‌تر است؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 288. Concurrent writes — How do you increment safely?

چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

> از افزایش مستقیم در دیتابیس به‌جای خواندن و جمع در حافظه استفاده می‌کنم.

**Follow-up questions** #287 آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟ · #289 چه زمانی از NOWAIT برای قفل استفاده کنیم؟

## 289. Concurrent writes — When should you use NOWAIT?

چه زمانی از NOWAIT برای قفل استفاده کنیم؟

> اگر انتظار برای قفل از مهلت درخواست بیشتر است، سریع تعارض می‌دم تا تصمیم با فراخواننده باشه.

**Follow-up questions** #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟ · #290 چه زمانی SKIP LOCKED مناسب است؟

## 290. Concurrent writes — When is SKIP LOCKED appropriate?

چه زمانی SKIP LOCKED مناسب است؟

> برای تقسیم کار میان workerها مناسبه. برای گزارش کامل، حذف ردیف‌های قفل‌شده نتیجه رو ناقص می‌کنه.

**Follow-up questions** #289 چه زمانی از NOWAIT برای قفل استفاده کنیم؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 291. Prisma reads — What does select control?

**Scenario** فهرست کاربران فقط شناسه، نام و تعداد سفارش فعال رو می‌خواد.

پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

> اگر فقط نام و شناسه لازم باشه با select همان دو فیلد رو می‌گیرم. در نتیجه اطلاعات اضافی مثل ایمیل مشتری حتی از دیتابیس خارج نمی‌شه.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #292 include در Prisma چه فیلدهایی را اضافه می‌کند؟

## 292. Prisma reads — What does include add?

include در Prisma چه فیلدهایی را اضافه می‌کند؟

> رابطه‌های انتخابی رو کنار فیلدهای معمول مدل می‌آورد و لزوماً یک JOIN واحد نیست.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #291 پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

## 293. Prisma reads — Can select and include share the same level?

آیا select و include در یک سطح قابل ترکیب‌اند؟

> خیر. از select تو‌در‌تو برای انتخاب هم‌زمان فیلدها و رابطه استفاده می‌کنم.

**Follow-up questions** #292 include در Prisma چه فیلدهایی را اضافه می‌کند؟ · #291 پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

## 294. Prisma reads — How do you return a relation count?

چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟

> با _count روی رابطه و در صورت نیاز شرط فیلتر شمارش می‌گیرم.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #295 تفاوت findFirst و findUnique چیست؟

## 295. Prisma reads — findFirst or findUnique?

تفاوت findFirst و findUnique چیست؟

> شناسه یا کلید یکتا رو با findUnique و اولین تطابق غیر یکتا رو با findFirst و ترتیب صریح می‌گیرم.

**Follow-up questions** #294 چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟ · #293 آیا select و include در یک سطح قابل ترکیب‌اند؟

## 296. Prisma filters — What does some mean?

**Scenario** می‌خواهیم کاربرانی رو پیدا کنیم که دست‌کم یک سفارش دارند و هیچ سفارش پرداخت‌نشده‌ای ندارند.

some در فیلتر Relation پریزما چه معنی دارد؟

> حداقل یک رکورد مرتبط باید شرط رو داشته باشه. some با شرط خالی وجود رابطه رو می‌سنجد.

**Follow-up questions** #297 none در فیلتر Relation چه کاری انجام می‌دهد؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 297. Prisma filters — What does none mean?

none در فیلتر Relation چه کاری انجام می‌دهد؟

> هیچ رکورد مرتبطی نباید شرط رو برآورده کند. برای نبود سفارش باز کاربرد دارد.

**Follow-up questions** #296 some در فیلتر Relation پریزما چه معنی دارد؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 298. Prisma filters — Why can every match an empty relation?

چرا every روی یک Relation خالی هم صادق است؟

> وقتی هیچ عضو ناقضی وجود ندارد شرط همگانی درست است. برای الزام وجود، some رو اضافه می‌کنم.

**Follow-up questions** #299 چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟ · #297 none در فیلتر Relation چه کاری انجام می‌دهد؟

## 299. Prisma filters — How do you filter a to-one relation?

چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟

> با is یا isNot روی فیلدهای مدل مرتبط یا وضعیت null آن شرط می‌ذارم.

**Follow-up questions** #298 چرا every روی یک Relation خالی هم صادق است؟ · #300 آیا فیلتر Relation در include روی والدها هم اثر دارد؟

## 300. Prisma filters — Does filtering included children filter parents?

آیا فیلتر Relation در include روی والدها هم اثر دارد؟

> خیر. شرط والد رو در where اصلی روی رابطه هم می‌ذارم تا والد نامرتبط حذف شود.

**Follow-up questions** #299 چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 301. Prisma writes — What does connect require?

**Scenario** مقاله هم نویسندهٔ موجود دارد و هم برچسب‌هایی که ممکنه هنوز ساخته نشده باشن.

connect در Prisma به چه چیزی نیاز دارد؟

> یک شناسهٔ یکتا برای رکورد موجود. نبود رکورد باعث شکست اتصال می‌شه.

**Follow-up questions** #302 connectOrCreate چیست؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 302. Prisma writes — What is connectOrCreate?

connectOrCreate چیست؟

> با کلید یکتا رکورد موجود رو وصل یا نمونهٔ تازه می‌سازد. تعارض هم‌زمان رو مدیریت می‌کنم.

**Follow-up questions** #301 connect در Prisma به چه چیزی نیاز دارد؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 303. Prisma writes — How does disconnect differ from delete?

تفاوت disconnect و delete در Prisma چیست؟

> با disconnect برچسب از مقاله جدا می‌شه و خود برچسب برای مقاله‌های دیگر باقی می‌مونه. delete به سراغ خود رکورد می‌رود و ممکنه به خاطر رابطه‌های دیگر مجاز نباشه.

**Follow-up questions** #302 connectOrCreate چیست؟ · #304 چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟

## 304. Prisma writes — Why use nested writes for generated IDs?

چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟

> شناسهٔ والد تازه به فرزندان می‌رسد و در شکست هر مرحله کل عملیات برمی‌گردد.

**Follow-up questions** #303 تفاوت disconnect و delete در Prisma چیست؟ · #305 چه زمانی آرایه عملیات در transaction پریزما کافی است؟

## 305. Prisma writes — When is a transaction array sufficient?

چه زمانی آرایه عملیات در transaction پریزما کافی است؟

> وقتی عملیات مستقل‌اند ولی باید با هم موفق شوند، آرایهٔ تراکنش مناسبه. اگر شناسهٔ تولیدشده در مرحلهٔ اول رو لازم دارم، سراغ nested write یا callback تراکنش می‌روم.

**Follow-up questions** #304 چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 306. Prisma failures — How do you handle P2002?

**Scenario** در ثبت‌نام هم‌زمان، دو درخواست ایمیل یکسان می‌فرستند و یکی در Unique Constraint شکست می‌خورد.

با خطای P2002 در Prisma چه کنیم؟

> نام قید رو تشخیص می‌دم و تعارض یکتایی رو به خطای دامنه مثل ایمیل تکراری تبدیل می‌کنم.

**Follow-up questions** #308 خطای P2025 را چطور مدیریت کنیم؟ · #307 خطای P2003 چه معنی دارد؟

## 307. Prisma failures — What does P2003 indicate?

خطای P2003 چه معنی دارد؟

> قید خارجی نقض شده است. وجود والد یا وابستگی مانع حذف رو بررسی می‌کنم.

**Follow-up questions** #306 با خطای P2002 در Prisma چه کنیم؟ · #308 خطای P2025 را چطور مدیریت کنیم؟

## 308. Prisma failures — How do you handle P2025?

خطای P2025 را چطور مدیریت کنیم؟

> رکورد لازم برای عملیات یافت نشده است. بسته به قرارداد خطای نبود منبع یا حذف تکراری موفق می‌دم.

**Follow-up questions** #306 با خطای P2002 در Prisma چه کنیم؟ · #307 خطای P2003 چه معنی دارد؟

## 309. Prisma failures — When should P2034 be retried?

چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟

> برای تعارض نوشتن یا Deadlock، کل تراکنش قابل تکرار رو با تأخیر و سقف تلاش اجرا می‌کنم.

**Follow-up questions** #308 خطای P2025 را چطور مدیریت کنیم؟ · #310 خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

## 310. Prisma failures — What does a pool timeout suggest?

خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

> زمان انتظار اتصال زیاد شده است. تعداد clientها، طول تراکنش و بار دیتابیس رو بررسی می‌کنم.

**Follow-up questions** #309 چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟ · #308 خطای P2025 را چطور مدیریت کنیم؟

## 311. ORM lifecycle — Entity listener or subscriber?

**Scenario** ثبت کاربر باید سابقهٔ تغییر بسازد حتی اگر عملیات از API، واردات دسته‌ای یا ابزار نگهداری انجام شود.

تفاوت Entity Listener و Subscriber چیست؟

> listener به رفتار همان Entity نزدیک است. subscriber برای واکنش مشترک به رویدادهای چند موجودیت مناسبه.

**Follow-up questions** #314 Subscriber چطور از همان تراکنش استفاده کند؟ · #315 چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟

## 312. ORM lifecycle — Do ORM hooks cover direct SQL?

آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟

> خیر. برای الزام همگانی از قید یا trigger دیتابیس یا کنترل تمام مسیرهای نوشتن استفاده می‌کنم.

**Follow-up questions** #313 چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟ · #311 تفاوت Entity Listener و Subscriber چیست؟

## 313. ORM lifecycle — Why avoid external calls in hooks?

چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟

> ممکنه پس از ارسال، تراکنش rollback شود. درخواست خارجی رو در Outbox همان تراکنش می‌نویسم.

**Follow-up questions** #312 آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟ · #314 Subscriber چطور از همان تراکنش استفاده کند؟

## 314. ORM lifecycle — How should a subscriber access the transaction?

Subscriber چطور از همان تراکنش استفاده کند؟

> از manager یا queryRunner همان event استفاده می‌کنم تا عملیات جداگانه commit نشود.

**Follow-up questions** #311 تفاوت Entity Listener و Subscriber چیست؟ · #313 چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟

## 315. ORM lifecycle — Why can bulk updates lack entity fields?

چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟

> دستور مستقیم فقط تغییرات جزئی رو می‌داند و لزوماً نمونهٔ کامل قبلی رو بارگذاری نمی‌کنه.

**Follow-up questions** #311 تفاوت Entity Listener و Subscriber چیست؟ · #314 Subscriber چطور از همان تراکنش استفاده کند؟

## 316. Mapping and types — Why can decimal arrive as a string?

**Scenario** در سرویس مالی، مبلغ دقیق، شناسهٔ ۶۴ بیتی و زمان سررسید محلی از PostgreSQL وارد Node می‌شن.

چرا نوع decimal ممکن است به شکل string برگردد؟

> درایور ممکنه برای جلوگیری از افت دقت رشته برگرداند. تبدیل رو با نوع اعشاری دقیق انجام می‌دم.

**Follow-up questions** #317 چطور ID از نوع bigint را در JSON ارسال کنیم؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

## 317. Mapping and types — How do you expose bigint IDs in JSON?

چطور ID از نوع bigint را در JSON ارسال کنیم؟

> در مرز API شناسه رو رشته می‌کنم تا هم سریال‌سازی و هم دقت کلاینت حفظ شود.

**Follow-up questions** #316 چرا نوع decimal ممکن است به شکل string برگردد؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

## 318. Mapping and types — How do you store an absolute timestamp?

چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

> برای لحظهٔ واقعی از timestamptz استفاده و نمایش رو به منطقهٔ کاربر تبدیل می‌کنم.

**Follow-up questions** #317 چطور ID از نوع bigint را در JSON ارسال کنیم؟ · #319 چطور زمان محلی تکرارشونده را مدل کنیم؟

## 319. Mapping and types — How do you model recurring local times?

چطور زمان محلی تکرارشونده را مدل کنیم؟

> ساعت محلی و شناسهٔ منطقه رو جدا نگه می‌دارم تا تغییر ساعت رسمی قابل محاسبه باشه.

**Follow-up questions** #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟ · #320 Value Transformer را کجای مدل تعریف کنیم؟

## 320. Mapping and types — Where should a value transformer live?

Value Transformer را کجای مدل تعریف کنیم؟

> اگر ستون مبلغ از DB به صورت رشته برمی‌گردد ولی برنامه با نوع Decimal کار می‌کنه، تبدیل رو کنار تعریف ستون می‌ذارم. بعد هم مقدار تهی، صفر و یک عدد بزرگ رو ذخیره می‌کنم و دوباره می‌خوانم تا مطمئن شوم دقت عوض نشده است.

**Follow-up questions** #319 چطور زمان محلی تکرارشونده را مدل کنیم؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

---

مثال مستند · [Prisma Migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/patching-and-hotfixing)

برای مطالعهٔ بیشتر · [TypeORM CLI](https://typeorm.io/docs/using-cli/) · [Migrations](https://typeorm.io/docs/migrations/executing/) · [Transactions](https://typeorm.io/docs/advanced-topics/transactions/) · [Prisma Migrate](https://www.prisma.io/docs/orm/v6/prisma-migrate/workflows/development-and-production) · [Prisma errors](https://www.prisma.io/docs/orm/reference/error-reference)

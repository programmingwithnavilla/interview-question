# ORM, TypeORM and Prisma

## 019. How do you generate, run and revert a TypeORM migration? ★

چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟

> Migration در TypeORM یک روش Version-controlled برای مدیریت تغییرات Schema دیتابیس هست که امکان Review، اجرا و در صورت نیاز Revert کردن تغییرات رو فراهم می‌کنه. در TypeORM 0.3 ابتدا Entityها رو تغییر می‌دم و با استفاده از DataSource محیط توسعه، دستور migration:generate رو اجرا می‌کنم تا TypeORM براساس اختلاف بین Entityها و Schema فعلی دیتابیس، Migration موردنیاز رو تولید کنه. SQL تولیدشده در متدهای up و down رو حتماً بررسی می‌کنم، چون Migration تولیدشده لزوماً بهترین یا امن‌ترین روش اعمال تغییرات نیست. بعد Migration رو روی دیتابیس آزمایشی تست می‌کنم و در Deployment با دستور migration:run از طریق یک Job کنترل‌شده اجرا می‌کنم تا چند Instance برنامه هم‌زمان اقدام به اجرای Migration نکنن. برای بازگردوندن آخرین Migration اجراشده هم از migration:revert استفاده می‌کنم. البته در Production همیشه Revert بهترین انتخاب نیست، چون ممکنه باعث از دست رفتن داده‌ها بشه. به همین دلیل برای تغییرات حساس از الگوی Expand and Contract استفاده می‌کنم و synchronize رو در Production غیرفعال نگه می‌دارم.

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

**کلیدواژه‌ها** مایگریشن مایگریت migration generate create run revert تایپ اورم تایپ او ار ام مهاجرت

## 020. How do you add a required column to 20 million rows without downtime? ★

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

> برای اضافه کردن یک ستون اجباری به جدول بزرگ بدون ایجاد Downtime، از الگوی Expand and Contract استفاده می‌کنم و تغییرات رو در چند مرحله انجام می‌دم. ابتدا ستون رو به‌صورت Nullable اضافه می‌کنم تا نسخه فعلی برنامه همچنان بتونه بدون مشکل عملیات Insert و Update رو انجام بده. بعد نسخه جدید برنامه رو Deploy می‌کنم تا تمام Writerها مقدار ستون جدید رو ثبت کنن. وقتی مطمئن شدم نسخه‌های قدیمی دیگه در حال اجرا نیستن، داده‌های قبلی رو با یک Backfill دسته‌ای و Transactionهای کوتاه تکمیل می‌کنم تا باعث افزایش Database Load، Lock Contention و Replication Lag نشه. فرآیند Backfill رو هم به‌صورت Idempotent و Resumable طراحی می‌کنم تا در صورت توقف، امکان ادامه پردازش وجود داشته باشه. در نهایت بعد از اطمینان از تکمیل داده‌ها، Constraint مربوط به NOT NULL رو اعمال می‌کنم. در PostgreSQL برای جلوگیری از اسکن کامل جدول تحت قفل سنگین، ابتدا یک CHECK Constraint با NOT VALID ایجاد می‌کنم، سپس اون رو با VALIDATE CONSTRAINT اعتبارسنجی می‌کنم و بعد NOT NULL رو اعمال می‌کنم. البته این روش به معنی Zero Lock نیست و برای عملیات DDL همچنان قفل کوتاه‌مدت و تنظیم Lock Timeout رو در نظر می‌گیرم. اگر از همان اول ستون رو NOT NULL کنم، نسخهٔ قبلی برنامه ممکنه نتواند سفارش ثبت کند. ابتدا ستون رو nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی رو دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید رو اعمال می‌کنم.

**Example** فرض کن جدول Orders حدود ۲۰ میلیون رکورد داره و قراره ستون currency اجباری بشه. ابتدا ستون رو Nullable اضافه می‌کنم و بعد از انتشار نسخه جدید، با Backfill در Batchهای ۵۰۰۰ رکوردی، مقدار ارز رو از فاکتورهای معتبر استخراج می‌کنم و Database Load، Replication Lag و Lock Contention رو مانیتور می‌کنم. در نهایت با CHECK NOT VALID و سپس VALIDATE CONSTRAINT، داده‌ها رو اعتبارسنجی و NOT NULL رو با حداقل زمان قفل سنگین اعمال می‌کنم.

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
const rows = await orders
  .createQueryBuilder("o")
  .leftJoin("o.customer", "c")
  .select(["o.id AS id", "c.name AS customer"])
  .where("o.status = :s", { s: "paid" })
  .getRawMany();
```

**Follow-up** Lazy Loading، QueryBuilder، Join Explosion، DataLoader و Pagination.

**کلیدواژه‌ها** n+1 n plus one lazy eager join querybuilder تعداد کوئری

## 022. How do you reserve the last item safely in a TypeORM transaction? ★

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

> اگر موجودی رو بخوانم و بعد کم کنم، دو خریدار ممکنه هر دو عدد یک رو ببینند. شرط stock > 0 رو داخل خود UPDATE می‌ذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو رو می‌سازم تا خطای درج، کاهش موجودی رو هم برگرداند.

در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId Unique Constraint دارد تا تکرار همان درخواست دوباره اثر نگذارد.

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

**Follow-up questions** #027 چه وقت QueryRunner لازم است؟ · #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

**کلیدواژه‌ها** transaction entitymanager race condition overselling خرید همزمان rollback

## 023. When do you use migrate dev, migrate deploy or db push in Prisma? ★

در Prisma فرق migrate dev و deploy و db push چیست؟

> در Prisma برای محیط Development از prisma migrate dev استفاده می‌کنم تا تغییرات Schema به فایل Migration تبدیل و روی دیتابیس توسعه اعمال بشن. فایل Migration رو بازبینی و همراه کد Commit می‌کنم. در محیط Staging و Production از prisma migrate deploy در CI/CD Pipeline استفاده می‌کنم تا فقط Migrationهای Pending اجرا بشن. دستور prisma db push رو برای Prototyping یا محیط‌های آزمایشی موقت استفاده می‌کنم، چون Schema دیتابیس رو مستقیماً تغییر می‌ده و Migration History ایجاد نمی‌کنه.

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

> در TypeORM تفاوت اصلی migration:create و migration:generate در نحوه تولید Migration هست. دستور migration:create یک فایل Migration خالی با متدهای up و down ایجاد می‌کنه که باید تغییرات موردنظر رو به‌صورت دستی داخل اون بنویسم. اما migration:generate براساس اختلاف بین Entityها و Schema فعلی دیتابیس، دستورات لازم رو به‌صورت خودکار تولید می‌کنه. معمولاً برای تغییرات ساده Schema از generate و برای Data Migration، Backfill یا تغییراتی که نیاز به کنترل دقیق SQL و نحوه Lock شدن جدول دارن، از create استفاده می‌کنم. در هر دو حالت قبل از اجرا، متدهای up و down رو بررسی و تست می‌کنم. اگر Migration اشتباه باشه و هنوز در محیط مشترک اجرا نشده باشه، اون رو اصلاح می‌کنم. اگر اجرا شده باشه، بسته به شرایط می‌تونم با migration:revert متد down آخرین Migration اجراشده رو اجرا کنم. اما در Production، اگر Revert باعث از دست رفتن داده یا ناسازگاری با نسخه فعلی برنامه بشه، ترجیح می‌دم یک Migration اصلاحی جدید ایجاد کنم و از رویکرد Roll Forward استفاده کنم. همچنین Migrationهایی که قبلاً در محیط‌های مشترک اجرا شدن رو تغییر نمی‌دم تا تاریخچه تغییرات دیتابیس بین محیط‌ها سازگار باقی بمونه.

**Example** فرض کن قراره ستون trackingCode رو به جدول Orders اضافه کنم. برای تغییر ساده Schema از migration:generate و برای انتقال داده از جدول Shipments با منطق اختصاصی از migration:create استفاده می‌کنم. اگر بعد از Deployment نوع داده اشتباه باشه و Revert باعث از دست رفتن اطلاعات بشه، با یک Migration اصلاحی و رویکرد Roll Forward مشکل رو برطرف می‌کنم.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

**Follow-up questions** #019 چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

**کلیدواژه‌ها** manual up down revert rollback بازگشت حذف ستون

## 026. Why is TypeORM synchronize risky in production?

چرا synchronize در تولید خطر دارد؟

> پراپرتی synchronize در TypeORM هنگام راه‌اندازی برنامه، Schema فعلی دیتابیس رو با Entityها مقایسه می‌کنه و تغییرات لازم رو به‌صورت خودکار اعمال می‌کنه. مشکل اینجاست که TypeORM از هدف تغییرات در سطح Business Logic اطلاعی نداره و ممکنه تغییراتی مثل Rename کردن ستون، تغییر Data Type یا حذف یک Property رو به شکلی اعمال کنه که باعث از دست رفتن داده‌ها بشه. علاوه بر این، تغییر خودکار Schema روی جداول بزرگ ممکنه باعث Database Lock و اختلال در سرویس بشه، مخصوصاً زمانی که چند Instance از برنامه هم‌زمان راه‌اندازی می‌شن. به همین دلیل در Production مقدار synchronize رو روی false قرار می‌دم و تغییرات Schema رو از طریق Migrationهای Version-controlled مدیریت می‌کنم. این کار امکان Code Review، بررسی SQL، تست روی داده‌های مشابه Production و برنامه‌ریزی برای Deployment و Rollback رو فراهم می‌کنه. همچنین برای تغییرات حساس، قبل از اجرا از وجود Backup قابل بازیابی و صحت فرآیند Restore مطمئن می‌شم.

مثلاً در تغییر نام phone به mobile، حذف و ساخت مجدد ستون می‌تونه شماره‌ها رو از بین ببرد. ابتدا snapshot قابل بازیابی و تست ارتقا روی کپی داده لازم است.

**Follow-up questions** #019 چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

**کلیدواژه‌ها** auto sync schema data loss همگام سازی

## 027. When do you need a TypeORM QueryRunner?

چه وقت QueryRunner لازم است؟

> وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشه QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال رو پس می‌دم. برای کار معمولی همان callback تراکنش خواناتر است. همه Queryهای داخل تراکنش باید از queryRunner.manager استفاده کنند؛ استفاده از Repository عمومی ممکن است عملیات را بیرون تراکنش ثبت کند. چرخه connect، startTransaction، commit/rollback و release را با finally کنترل می‌کنم.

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

**Follow-up questions** #022 تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟ · #024 قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

**کلیدواژه‌ها** connect startTransaction commitTransaction release rollbackTransaction کانکشن

## 028. Which side of a one-to-many relation owns the foreign key?

رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟

> Foreign Key روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کنه. سمت OneToMany در Order کمک می‌کنه از روی سفارش به اقلامش برسیم. ManyToOne سمت مالک است چون هر Item به یک Order ارجاع دارد؛ JoinColumn نام Foreign Key را تعیین می‌کند و روی آن Index متناسب با Query بررسی می‌شود. OneToMany سمت معکوس رابطه است.

**Example** وقتی رابطهٔ چندبه‌چند از محصول به سفارش تعداد و قیمت زمان خرید دارد، OrderItem رو Entity مستقل می‌گیرم تا تغییر قیمت فردا فاکتور دیروز رو عوض نکند.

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
await prisma.$transaction(async (tx) => {
  const r = await tx.product.updateMany({
    where: { id, stock: { gt: 0 } },
    data: { stock: { decrement: 1 } },
  });
  if (!r.count) throw new Error("sold out");
  await tx.reservation.create({ data: { productId: id, requestId } });
});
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

> خیر. در TypeORM متد repository.create() فقط یک Instance از Entity در حافظه ایجاد می‌کنه و هیچ Query به دیتابیس ارسال نمی‌کنه. برای ثبت داده در دیتابیس باید از متدی مثل save() یا insert() استفاده کنم. create فقط Mapping و ساخت Object انجام می‌دهد و ممکن است مقادیر Default دیتابیس هنوز تولید نشده باشند. قبل از ذخیره ورودی را Validate می‌کنم و رفتار save و insert را با نیاز Update یا Insert مقایسه می‌کنم.

**Example** const order=repo.create(dto) هیچ INSERT نمی‌زند تا repo.save(order) فراخوانی شود.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 237. TypeORM persistence — When does save update a row?

متد save چه زمانی ردیف موجود را Update می‌کند؟

> در TypeORM متد save() براساس Primary Key تشخیص می‌ده که Entity باید Insert یا Update بشه. اگر رکوردی با Primary Key مشخص‌شده در دیتابیس وجود داشته باشه، اون رو Update می‌کنه؛ در غیر این صورت تلاش می‌کنه رکورد جدیدی Insert کنه. همچنین فیلدهایی که مقدار undefined دارن در Update نادیده گرفته می‌شن، اما مقدار null صراحتاً در دیتابیس ذخیره می‌شه. اگر هدفم صرفاً به‌روزرسانی یک رکورد موجود باشه، از update() استفاده می‌کنم تا از Insert ناخواسته جلوگیری کنم.

**Follow-up questions** #239 متد update در TypeORM چه چیزی برمی‌گرداند؟ · #236 آیا متد create در TypeORM چیزی در دیتابیس ثبت می‌کند؟

## 238. TypeORM persistence — Why use insert for imports?

چرا برای واردات داده از insert استفاده می‌کنیم؟

> برای Bulk Import در TypeORM ترجیح می‌دم از insert() استفاده کنم، چون مستقیماً دستور INSERT رو اجرا می‌کنه و برخلاف save() نیازی به بررسی وجود رکورد برای تصمیم‌گیری بین Insert و Update یا پردازش Cascadeها نداره. این کار تعداد Queryها و سربار ORM رو کاهش می‌ده. برای حجم بالای داده هم رکوردها رو به Batchهای کوچک تقسیم می‌کنم تا فشار روی دیتابیس کنترل بشه.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #239 متد update در TypeORM چه چیزی برمی‌گرداند؟

## 239. TypeORM persistence — What does update return?

متد update در TypeORM چه چیزی برمی‌گرداند؟

> update() در TypeORM یک UpdateResult برمی‌گردونه، نه Entity به‌روزرسانی‌شده. از فیلد affected برای بررسی تعداد سطرهای تحت تأثیر استفاده می‌کنم. اگر به اطلاعات کامل رکورد بعد از Update نیاز داشته باشم، از یک Query جداگانه یا قابلیت RETURNING در دیتابیس‌هایی مثل PostgreSQL استفاده می‌کنم. قابلیت RETURNING کمک می‌کنه بدون اجرای Query اضافه، داده‌های به‌روزرسانی‌شده رو دریافت کنم.

**Follow-up questions** #237 متد save چه زمانی ردیف موجود را Update می‌کند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 240. TypeORM persistence — What does preload do?

متد preload چه کاری انجام می‌دهد؟

> در TypeORM متد preload() براساس Primary Key، Entity موجود رو از دیتابیس می‌خونه و مقادیر ورودی رو با اطلاعات فعلی اون Merge می‌کنه. اگر رکورد وجود نداشته باشه، undefined برمی‌گردونه. این متد خودش تغییری در دیتابیس ایجاد نمی‌کنه و برای ذخیره نهایی باید save() رو فراخوانی کنم. معمولاً برای Partial Update و اعمال اطلاعات DTO روی یک Entity موجود ازش استفاده می‌کنم.

**Follow-up questions** #239 متد update در TypeORM چه چیزی برمی‌گرداند؟ · #238 چرا برای واردات داده از insert استفاده می‌کنیم؟

## 241. Partial updates — How does save handle undefined?

**Scenario** در PATCH پروفایل، نبود photo یعنی حفظ تصویر و null یعنی پاک کردن آن.

وقتی فیلد undefined باشد save چه رفتاری دارد؟

> در TypeORM متد save() هنگام Update، فیلدهایی با مقدار undefined رو نادیده می‌گیره و مقدار فعلی اون‌ها در دیتابیس حفظ می‌شه. اما اگر مقدار فیلد صراحتاً null باشه، مقدار ستون به NULL تغییر می‌کنه، به شرطی که ستون Nullable باشه. این تفاوت در پیاده‌سازی Partial Update و PATCH API اهمیت داره، چون باید بین ارسال نشدن یک فیلد و درخواست صریح برای پاک کردن مقدار اون تمایز قائل بشم.

**Follow-up questions** #243 آیا DTO را مستقیماً به save بدهیم؟ · #242 چطور مقدار ستون Nullable را خالی کنیم؟

## 242. Partial updates — How do you clear a nullable column?

چطور مقدار ستون Nullable را خالی کنیم؟

> برای پاک کردن مقدار یک ستون در TypeORM، صراحتاً مقدار null رو ارسال می‌کنم، چون undefined به معنی نادیده گرفتن فیلد در Update هست. قبل از انجام عملیات هم بررسی می‌کنم که ستون Nullable باشه و کاربر براساس Authorization و Business Logic مجوز پاک کردن مقدار اون رو داشته باشه.

**Follow-up questions** #241 وقتی فیلد undefined باشد save چه رفتاری دارد؟ · #243 آیا DTO را مستقیماً به save بدهیم؟

## 243. Partial updates — Should DTOs be passed straight to save?

آیا DTO را مستقیماً به save بدهیم؟

> ترجیح می‌دم DTO رو مستقیماً به save() پاس ندم، چون ممکنه باعث آسیب‌پذیری Mass Assignment بشه و کاربر بتونه فیلدهای حساسی مثل role، ownerId یا isAdmin رو تغییر بده. به‌جای این کار، از DTO Validation، Whitelisting و Explicit Mapping استفاده می‌کنم تا فقط فیلدهای مجاز به Entity منتقل بشن. همچنین Authorization رو مستقل از Validation بررسی می‌کنم، چون معتبر بودن یک فیلد الزاماً به معنی داشتن مجوز تغییر اون نیست.

**Follow-up questions** #241 وقتی فیلد undefined باشد save چه رفتاری دارد؟ · #242 چطور مقدار ستون Nullable را خالی کنیم؟

## 244. Partial updates — How do you query SQL NULL?

چطور در TypeORM شرط SQL NULL را بنویسیم؟

> در FindOptions از IsNull استفاده می‌کنم تا شرط IS NULL صریح باشه. NULL در SQL با عملگر برابری معمولی قابل مقایسه نیست و IS NULL معنا دارد. undefined و null در فیلتر ORM را باید با تنظیمات و قرارداد ورودی صریح مدیریت کرد تا شرط ناخواسته حذف نشود.

**Example** repo.findBy({deletedAt:IsNull()}) فقط رکورد دارای deleted_at IS NULL را درخواست می‌کند.

**Follow-up questions** #243 آیا DTO را مستقیماً به save بدهیم؟ · #245 چرا باید شناسه خالی در فیلتر را رد کنیم؟

## 245. Partial updates — Why reject missing filter IDs?

چرا باید شناسه خالی در فیلتر را رد کنیم؟

> در TypeORM اگر مقدار یک فیلد در شرط WHERE برابر undefined یا null باشه، بسته به نسخه و تنظیمات ممکنه اون شرط نادیده گرفته بشه و دامنه Query ناخواسته گسترش پیدا کنه. این موضوع در عملیات Read، Update و Delete می‌تونه باعث افشای اطلاعات یا تغییر رکوردهای اشتباه بشه. به همین دلیل قبل از اجرای Query، شناسه‌های ورودی رو اعتبارسنجی می‌کنم و در نسخه‌های پشتیبانی‌شده، تنظیمات TypeORM رو طوری قرار می‌دم که برای مقادیر نامعتبر خطا بده.

**Follow-up questions** #244 چطور در TypeORM شرط SQL NULL را بنویسیم؟ · #243 آیا DTO را مستقیماً به save بدهیم؟

## 246. Repository boundaries — Repository or EntityManager?

**Scenario** پرداخت و سفارش در یک تراکنش‌اند ولی جدول گزارش در اتصال جدا قرار دارد.

فرق Repository و EntityManager در TypeORM چیست؟

> Repository برای یک مدل است. مدیر امکان کار با چند مدل در زمینهٔ یکسان رو می‌ده. EntityManager به چند Entity و Repository در یک Connection/Transaction دسترسی می‌دهد. برای Use Case چندمدلی مالک Transaction باید مدیر همان Context باشد و Repositoryهای وابسته را از آن بگیرد.

**Example** ثبت Order و OrderItem با em.getRepository برای هر مدل در یک callback تراکنش انجام می‌شود.

**Follow-up questions** #247 چطور Repository مخصوص یک تراکنش را بگیریم؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 247. Repository boundaries — How do you obtain a transactional repository?

چطور Repository مخصوص یک تراکنش را بگیریم؟

> از em.getRepository داخل callback همان تراکنش استفاده می‌کنم. تمام عملیات مربوط به همان واحد کار باید از Repository متصل به EntityManager تراکنشی اجرا شوند. Repository عمومی یا اتصال جدا ممکن است پس از rollback باقی بماند.

**Example** داخل dataSource.transaction(em=>...) از em.getRepository(Order) برای ذخیره سفارش استفاده می‌کنم.

**Follow-up questions** #246 فرق Repository و EntityManager در TypeORM چیست؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 248. Repository boundaries — Can a global repository join implicitly?

آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

> Repository تزریق‌شده لزوماً روی اتصال تراکنش جاری نیست. اگر ذخیره باید با بقیهٔ کار برگردد، Repository رو از همان EntityManager داخل callback می‌گیرم. DI Container معمولاً Repository را مستقل از Context تراکنش QueryRunner ثبت کرده است. پارامتر EntityManager یا Repository تراکنشی را صریح به سرویس‌های شرکت‌کننده منتقل می‌کنم.

**Example** اگر AuditRepository عمومی خارج از transaction بنویسد، rollback سفارش ممکن است Audit را حذف نکند.

**Follow-up questions** #247 چطور Repository مخصوص یک تراکنش را بگیریم؟ · #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

## 249. Repository boundaries — Can one local transaction span two DataSources?

آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

> عموماً خیر. برای مقصد مستقل از Outbox و تطبیق نتیجه استفاده می‌کنم. Local Transaction روی اتصال و موتور مشخص انجام می‌شود و دو DataSource مستقل مرز Commit مشترک ندارند. برای هماهنگی بین آن‌ها Saga، Outbox و Compensation متناسب با Invariant طراحی می‌کنم.

**Example** ثبت سفارش در DB A و انتشار درخواست انبار به DB B از طریق Outbox قابل بازیابی انجام می‌شود.

**Follow-up questions** #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟ · #250 چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟

## 250. Repository boundaries — Why share a DataSource per process?

چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟

> هر نمونه ممکنه pool جدا بسازد. مقداردهی در هر درخواست ظرفیت اتصال رو هدر می‌ده. DataSource مدیریت Connection Pool، Metadata و Lifecycle ORM را دارد. ایجاد آن در هر Request هزینه اتصال و ظرفیت DB را افزایش می‌دهد؛ روی Process یک نمونه و Shutdown کنترل‌شده نگه می‌دارم.

**Example** چهار Pod با Pool ده‌تایی حدود 40 اتصال بالقوه دارند؛ Pool جدید در هر درخواست این بودجه را می‌شکند.

**Follow-up questions** #249 آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟ · #248 آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

## 251. Relation loading — What is lazy loading?

**Scenario** صفحهٔ ۵۰ محصول فقط نام دسته رو می‌خواد ولی هر محصول صد نظر دارد.

Lazy Loading چیست؟

> رابطه هنگام دسترسی بارگذاری می‌شه. await جدا داخل حلقه می‌تونه تعداد Query رو خطی کند. Lazy Loading می‌تواند وابستگی داده را پنهان کند و هنگام Serialization یا حلقه باعث N+1 شود. برای Listهای پرتعداد از Batch Query، Join یا Projection صریح استفاده می‌کنم و تعداد Query را می‌سنجم.

**Example** برای 100 Order، دسترسی جداگانه به customer ممکن است 100 Query اضافه ایجاد کند.

**Follow-up questions** #252 آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟ · #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

## 252. Relation loading — Does QueryBuilder load eager relations automatically?

آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟

> در TypeORM برای QueryBuilder رابطهٔ لازم رو با join صریح انتخاب می‌کنم. در QueryBuilder باید Join موردنیاز را صریح انتخاب کرد و تفاوت leftJoin با leftJoinAndSelect را فهمید. Eager در Repository find الزاماً به QueryBuilder منتقل نمی‌شود.

**Example** Order QueryBuilder فقط orders را می‌خواند تا leftJoinAndSelect('order.items','items') اضافه شود.

**Follow-up questions** #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟ · #251 Lazy Loading چیست؟

## 253. Relation loading — When is a query load strategy preferable?

چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

> وقتی چند مجموعهٔ فرزند سطرهای join رو ضرب می‌کنن، Queryهای جدا حجم تکرار رو کم می‌کنن. Join چند Collection روی هم می‌تواند حاصل‌ضرب تعداد فرزندان را بسازد. Query جدا با parentIds حجم انتقال را کم می‌کند اما تعداد رفت‌وبرگشت‌ها بالا می‌رود؛ Plan و Payload را مقایسه می‌کنم.

**Example** سفارش با 20 Item و 5 Tag ممکن است 100 ردیف Join تولید کند؛ دو Batch جدا این ضرب را کم می‌کند.

**Follow-up questions** #252 آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟ · #254 تفاوت leftJoin و leftJoinAndSelect چیست؟

## 254. Relation loading — leftJoin or leftJoinAndSelect?

تفاوت leftJoin و leftJoinAndSelect چیست؟

> اگر فقط می‌خوام بر اساس مشتری سفارش‌ها رو فیلتر کنم leftJoin کافیه. وقتی خود مشخصات مشتری رو هم در خروجی لازم دارم leftJoinAndSelect به کار می‌آید. leftJoin اجازه فیلتر روی Relation را می‌دهد ولی لزوماً آن را Hydrate نمی‌کند. اگر شرط سمت راست در WHERE آمده باشد، ممکن است عملاً ردیف بدون Relation حذف شود.

**Example** برای فیلتر order براساس customer.status فقط Join لازم است؛ برای نمایش نام مشتری ستون مربوط را هم انتخاب می‌کنم.

**Follow-up questions** #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟ · #255 چطور فقط فیلدهای لازم Customer را بخوانیم؟

## 255. Relation loading — How do you avoid loading whole customers?

چطور فقط فیلدهای لازم Customer را بخوانیم؟

> شناسه یا ستون لازم رو با projection محدود می‌گیرم و از سریال‌سازی کل گراف پرهیز می‌کنم. Projection با select یا getRawMany فقط ستون‌های لازم را می‌گیرد و ریسک Over-fetching و نشت Field حساس را کاهش می‌دهد. قرارداد خروجی و Type را با DTO مشخص می‌کنم.

**Example** برای لیست سفارش فقط order.id و customer.name را انتخاب می‌کنم و passwordHash را اصلاً بارگیری نمی‌کنم.

**Follow-up questions** #254 تفاوت leftJoin و leftJoinAndSelect چیست؟ · #253 چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

## 256. Relation ownership — Where does JoinTable belong?

**Scenario** هر دانشجو در چند درس با تاریخ ثبت‌نام، نمره و وضعیت مستقل عضو است.

JoinTable روی کدام سمت رابطه تعریف می‌شود؟

> در ManyToMany ساده فقط سمت مالک جدول واسط رو با JoinTable معرفی می‌کنه. JoinTable مالکیت و مشخصات جدول واسط Many-to-Many را تعریف می‌کند و نباید روی هر دو طرف تکرار شود. سمت معکوس برای پیمایش Relation است.

**Example** Post سمت دارای JoinTable برای tags است؛ Tag.posts فقط رابطه معکوس را مدل می‌کند.

**Follow-up questions** #257 چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 257. Relation ownership — When does a junction need an entity?

چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟

> وقتی خود رابطه داده یا Lifecycle دارد، Enrollment رو با دو ManyToOne مدل می‌کنم. وقتی رابطه Attribute یا رفتار مستقل دارد، Junction Entity امکان قید، تاریخچه و Update آن را فراهم می‌کند. دو Foreign Key و Unique Constraint ترکیبی لازم‌اند.

**Example** Enrollment شامل studentId، courseId، enrolledAt و grade است.

**Follow-up questions** #256 JoinTable روی کدام سمت رابطه تعریف می‌شود؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 258. Relation ownership — How do you block duplicate enrollments?

چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

> روی ترکیب دانشجو، درس و دوره Unique Constraint می‌ذارم تا رقابت دو درخواست هم کنترل شود. بررسی وجود ثبت‌نام قبل از Insert برای Concurrency کافی نیست. Unique Constraint در DB مرز قطعی است و در conflict نتیجه مناسب مانند 409 یا پاسخ Idempotent می‌دهم.

**Example** دو درخواست هم‌زمان ثبت همان student/course/term، تنها یک رکورد معتبر می‌سازند.

**Follow-up questions** #257 چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟ · #259 کدام سمت رابطه OneToOne مالک کلید خارجی است؟

## 259. Relation ownership — Which side owns a one-to-one relation?

کدام سمت رابطه OneToOne مالک کلید خارجی است؟

> سمتی که JoinColumn و Foreign Key رو نگه می‌دارد. یکتایی کلید رو هم بررسی می‌کنم. سمت مالک با Foreign Key و JoinColumn تعیین می‌کند Relation کجا ذخیره شود. برای One-to-One واقعی Unique Constraint روی FK ضروری است و Nullability باید با Optional بودن رابطه سازگار باشد.

**Example** profile.user_id یکتا است و Profile سمت مالک ارتباط با User است.

**Follow-up questions** #028 رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 260. Relation ownership — How do you link IDs without fetching a large collection?

چطور فقط با ID رابطه را ثبت کنیم، بدون خواندن کل مجموعه؟

> با RelationQueryBuilder شناسه‌ها رو به رابطه اضافه یا از آن حذف می‌کنم. RelationQueryBuilder با ID مستقیم روی جدول رابطه عمل می‌کند و از بارگیری Collection بزرگ برای یک تغییر جلوگیری می‌کند. باید دسترسی Tenant و وجود Entity را جدا بررسی کنم.

**Example** اضافه کردن tagId=5 به postId=42 بدون خواندن همه Tagهای Post انجام می‌شود.

**Follow-up questions** #259 کدام سمت رابطه OneToOne مالک کلید خارجی است؟ · #258 چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

## 261. Soft deletion — How does DeleteDateColumn work?

**Scenario** کاربر حذف‌شده باید از فهرست پنهان شود ولی فاکتورهای تاریخی‌اش باقی بمانند.

DeleteDateColumn چه کاری انجام می‌دهد؟

> زمان Soft Delete رو نگه می‌دارد و خواندن معمول TypeORM رکورد حذف‌شده رو کنار می‌گذارد. Soft Delete معمولاً UPDATE روی deletedAt است، بنابراین Foreign Key Cascade فیزیکی اجرا نمی‌شود. Query مستقیم و Raw SQL باید فیلتر deleted_at را خودشان رعایت کنند.

**Example** کاربر حذف‌شده با deletedAt مقدار دارد و در find معمولی دیده نمی‌شود.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 262. Soft deletion — How do admins include deleted rows?

مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟

> با مجوز مناسب از withDeleted استفاده می‌کنم و محدودیت tenant رو همچنان نگه می‌دارم. withDeleted مسیر ادمین را از Filter پیش‌فرض Soft Delete خارج می‌کند، اما نباید Authorization، Tenant Scope یا Audit را دور بزند.

**Example** ادمین Tenant A حتی با withDeleted نمی‌تواند رکورد Tenant B را ببیند.

**Follow-up questions** #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟ · #261 DeleteDateColumn چه کاری انجام می‌دهد؟

## 263. Soft deletion — How do you restore a record?

چطور رکورد Soft Delete شده را برگردانیم؟

> پس از بررسی تعارض یکتایی از restore با شناسهٔ محدود به مالک استفاده می‌کنم. Restore مقدار deletedAt را خالی می‌کند و ممکن است با Unique Constraint رکورد فعال جدید تعارض داشته باشد. وضعیت موجودیت و رابطه‌ها را طبق قرارداد در تراکنش بررسی می‌کنم.

**Example** اگر ایمیل یک User حذف‌شده دوباره ثبت شده، Restore رکورد قدیمی می‌تواند 409 بدهد.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟

## 264. Soft deletion — Can a deleted email be reused?

آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟

> در PostgreSQL با Index یکتای جزئی روی ایمیل رکوردهای فعال می‌شه اجازه داد. برای Unique فقط روی رکورد فعال، Partial Unique Index با شرط deleted_at IS NULL می‌تواند اجازه استفاده مجدد دهد. Restore باید تعارض ایمیل فعال را بررسی کند؛ همه DBMSها این قابلیت را یکسان ندارند.

**Example** دو رکورد حذف‌شده با email یکسان مجازند، ولی فقط یک رکورد فعال با همان email می‌تواند وجود داشته باشد.

**Follow-up questions** #262 مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 265. Soft deletion — Does soft delete erase personal data?

آیا Soft Delete داده شخصی را واقعاً پاک می‌کند؟

> خیر. داده در جدول باقی می‌مونه و پاک‌سازی واقعی به سیاست جداگانه نیاز دارد. Soft Delete فقط وضعیت نمایش و دسترسی را تغییر می‌دهد. برای حذف واقعی، Policy نگهداری، پاک‌سازی داده، Projection، Cache و Backup باید جدا طراحی شود.

**Example** پاک کردن حساب با deletedAt داده شخصی را از Storage پاک نمی‌کند؛ فرآیند erasure مستقل لازم است.

**Follow-up questions** #264 آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟ · #263 چطور رکورد Soft Delete شده را برگردانیم؟

## 266. Schema migrations — Why inspect generated SQL?

**Scenario** فرض کن قراره lastName به دو فیلد primaryLastName و secondaryLastName تفکیک بشه. ابتدا ستون‌های جدید رو به‌صورت Nullable اضافه می‌کنم، ستون قبلی رو نگه می‌دارم و سازگاری خواندن و نوشتن هر دو نسخه API رو برقرار می‌کنم. بعد از تکمیل Backfill، اعتبارسنجی داده‌ها و خروج نسخه قدیمی، Constraintهای لازم رو اعمال و ستون قبلی رو در یک Migration جداگانه حذف می‌کنم.

چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟

> SQL تولیدشده توسط Migration رو بررسی می‌کنم چون ORM براساس اختلاف بین Entityها و Schema فعلی دیتابیس تصمیم می‌گیره و از هدف Business Logic و شرایط محیط Production اطلاعی نداره. مثلاً ممکنه تغییر نام یک ستون رو به‌صورت Drop و Add تشخیص بده و باعث از دست رفتن داده‌های قبلی بشه. همچنین تغییر Data Type، اضافه کردن Constraint یا ایجاد Index ممکنه باعث Table Rewrite، قفل طولانی جدول یا افزایش فشار روی دیتابیس بشه. به همین دلیل قبل از اجرای Migration، SQL مربوط به متدهای up و down رو از نظر حفظ داده‌ها، نوع و مدت احتمالی Lock، سازگاری با نسخه‌های مختلف برنامه و امکان Rollback بررسی می‌کنم. اگر SQL تولیدشده مناسب شرایط Production نباشه، اون رو به‌صورت دستی اصلاح می‌کنم یا تغییرات رو با استفاده از الگوی Expand and Contract به چند Migration مستقل تقسیم می‌کنم. در نهایت Migration رو روی دیتابیسی با حجم و ساختار داده مشابه Production تست می‌کنم، چون موفقیت اجرای Migration در محیط Development لزوماً به معنی امن بودن اون در Production نیست.

**Example**

**Follow-up questions** #267 چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

## 267. Schema migrations — How do old and new writers coexist?

چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟

> برای اینکه نسخه قدیمی و جدید برنامه در زمان Rolling Deployment بتونن هم‌زمان با Schema دیتابیس کار کنن، از الگوی Expand and Contract استفاده می‌کنم. ابتدا تغییرات Schema رو به‌صورت Backward Compatible اعمال می‌کنم، یعنی ستون‌ها یا ساختار جدید رو اضافه می‌کنم، بدون اینکه ساختار موردنیاز نسخه قبلی حذف یا تغییر ناسازگار داشته باشه. در دوره گذار، بسته به معماری سیستم، از Dual Write یا Database Trigger برای هماهنگ نگه داشتن ساختار قدیمی و جدید استفاده می‌کنم. نکته مهم اینه که Dual Write در نسخه جدید به‌تنهایی کافی نیست، چون نسخه قدیمی همچنان فقط در ساختار قبلی می‌نویسه و ممکنه باعث ناسازگاری داده‌ها بشه. به همین دلیل در هر مرحله Source of Truth رو مشخص می‌کنم و برای جلوگیری از Race Condition، هماهنگ‌سازی تغییرات رو تا حد امکان در یک Transaction انجام می‌دم. بعد داده‌های قبلی رو با Backfill تکمیل می‌کنم و با Shadow Read نتایج خواندن از هر دو ساختار رو مقایسه می‌کنم. وقتی مطمئن شدم تمام Writerها به نسخه جدید منتقل شدن، داده‌ها سازگار هستن و دیگه وابستگی به ساختار قبلی وجود نداره، مسیر قدیمی رو حذف می‌کنم.

**Example** فرض کن قراره ستون phone به mobile تغییر کنه. ابتدا ستون جدید رو اضافه می‌کنم و با حفظ phone به‌عنوان Source of Truth، از Dual Write و Database Trigger برای هماهنگی داده‌های هر دو نسخه API استفاده می‌کنم. بعد از تکمیل Backfill، اعتبارسنجی داده‌ها و خروج نسخه قدیمی، مسیر خواندن و نوشتن رو به mobile منتقل می‌کنم و پس از پایان بازه Rollback، ستون قبلی و Trigger رو حذف می‌کنم.

**Follow-up questions** #266 چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

## 268. Schema migrations — How do you resume a backfill?

چطور Backfill نیمه‌کاره را ادامه دهیم؟

> برای اینکه Backfill بعد از Crash یا توقف Job قابل ادامه باشه، پردازش رو به‌صورت Batch-based، Idempotent و Resumable طراحی می‌کنم. به‌جای پردازش کل جدول در یک Transaction بزرگ، رکوردها رو در دسته‌های کوچک و براساس یک کلید پایدار و Index‌شده مثل Primary Key دریافت می‌کنم. برای Pagination هم ترجیح می‌دم از Keyset Pagination به‌جای OFFSET استفاده کنم تا با افزایش تعداد رکوردها هزینه Query بیشتر نشه. بعد از پردازش موفق هر Batch، آخرین کلید پردازش‌شده رو به‌عنوان Checkpoint در یک Storage پایدار ثبت می‌کنم. اگر Checkpoint و داده‌ها در یک دیتابیس باشن، ترجیح می‌دم هر دو رو در یک Transaction ثبت کنم تا بین وضعیت پردازش و Checkpoint ناسازگاری ایجاد نشه. همچنین شرط پردازش‌نشده بودن رکورد رو در Update بررسی می‌کنم تا اجرای مجدد Job باعث بازنویسی داده‌های معتبر نشه. در طول Backfill هم Database Load، Replication Lag و Lock Contention رو مانیتور می‌کنم و متناسب با شرایط، اندازه Batch و سرعت پردازش رو تنظیم می‌کنم. در پایان صرفاً به Checkpoint اکتفا نمی‌کنم و با یک مرحله Validation مطمئن می‌شم هیچ رکوردی از پردازش جا نمونده.

**Example** فرض کن قراره ستون currency رو برای ۲۰ میلیون سفارش تکمیل کنم. رکوردها رو براساس orderId در Batchهای ۵۰۰۰ رکوردی پردازش می‌کنم و بعد از Commit موفق هر Batch، آخرین orderId رو به‌عنوان Checkpoint ذخیره می‌کنم. در صورت Crash، پردازش از آخرین Checkpoint ادامه پیدا می‌کنه و شرط currency IS NULL از بازنویسی داده‌ها جلوگیری می‌کنه. در نهایت بعد از اعتبارسنجی داده‌ها، Constraint نهایی رو اعمال می‌کنم.

**Follow-up questions** #267 چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟ · #269 چه زمانی Migration برگشتی یا down خطرناک است؟

## 269. Schema migrations — What makes a down migration unsafe?

چه زمانی Migration برگشتی یا down خطرناک است؟

> یک Down Migration زمانی خطرناکه که تغییرات انجام‌شده در Up Migration به‌طور کامل قابل بازگشت نباشن. مثلاً حذف ستون، تغییر Data Type همراه با کاهش دقت، ادغام چند ستون یا تبدیل داده‌ها به شکلی که اطلاعات اولیه از بین برن، باعث می‌شه بازگردوندن Schema قبلی الزاماً به معنی بازیابی داده‌های قبلی نباشه. علاوه بر این، ممکنه بعد از اجرای Migration، نسخه جدید برنامه داده‌هایی ثبت کرده باشه که با Schema قبلی سازگار نباشن. به همین دلیل قبل از اجرای Down Migration، علاوه بر SQL، وضعیت فعلی داده‌ها، وابستگی نسخه‌های فعال برنامه و تأثیر Rollback روی Business Logic رو بررسی می‌کنم. برای تغییرات حساس از الگوی Expand and Contract استفاده می‌کنم و ساختار قبلی رو تا پایان بازه Rollback نگه می‌دارم. اگر بازگشت به Schema قبلی باعث از دست رفتن اطلاعات بشه، ترجیح می‌دم از Roll Forward و یک Migration اصلاحی استفاده کنم. همچنین برای تغییرات غیرقابل بازگشت، Backup و Recovery Strategy مشخص و تست‌شده در نظر می‌گیرم.

**Follow-up questions** #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟ · #270 چطور مسیر ارتقای Schema را تست کنیم؟

**Example** nothing

## 270. Schema migrations — How do you test an upgrade path?

چطور مسیر ارتقای Schema را تست کنیم؟

> برای تست Upgrade Path، فقط اجرای موفق Migration روی یک دیتابیس خالی رو کافی نمی‌دونم. ابتدا یک دیتابیس آزمایشی با Schema نسخه فعلی Production و داده‌های نماینده از شرایط واقعی ایجاد می‌کنم. بعد Migrationهای جدید رو به همون ترتیبی که در Deployment اجرا می‌شن اعمال می‌کنم و علاوه بر موفقیت اجرا، صحت انتقال داده‌ها، Constraintها، Indexها و روابط بین جداول رو بررسی می‌کنم. اگر Deployment به‌صورت Rolling انجام می‌شه، سازگاری نسخه قدیمی و جدید برنامه با Schema دوره گذار رو هم از طریق Integration Test بررسی می‌کنم. برای Data Migration صرفاً تعداد رکوردهای منتقل‌شده رو بررسی نمی‌کنم، بلکه صحت مقادیر و قواعد Business Logic رو هم اعتبارسنجی می‌کنم. روی جداول بزرگ، مدت اجرای Migration، Database Lock و تأثیر اون روی Query Latency رو تحت بار مشابه Production اندازه‌گیری می‌کنم. همچنین سناریوی شکست Migration، توقف Backfill، اجرای مجدد و در صورت امکان Rollback رو تست می‌کنم. ترجیح می‌دم تست‌های عملکردی Upgrade Path بخشی از CI باشن و تست‌های حجمی و Performance قبل از Deployment در محیط مشابه Production انجام بشن.

**Follow-up questions** #269 چه زمانی Migration برگشتی یا down خطرناک است؟ · #268 چطور Backfill نیمه‌کاره را ادامه دهیم؟

**Example** nothing

## 271. Migration deployment — How do you serialize migration execution?

**Scenario** چهار Pod هم‌زمان بالا می‌آیند ولی ساخت Index روی جدول بزرگ باید فقط یک بار اتفاق بیفتد.

چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟

> برای جلوگیری از اجرای هم‌زمان Migrationها، اجرای Migration رو از Startup برنامه جدا می‌کنم و به‌عنوان یک مرحله مستقل و کنترل‌شده در CI/CD Pipeline قرار می‌دم. در سطح Pipeline از Concurrency Control استفاده می‌کنم تا دو Deployment مربوط به یک دیتابیس به‌صورت هم‌زمان Migration اجرا نکنن. اما صرفاً به این مکانیزم اکتفا نمی‌کنم، چون ممکنه Migration از Pipeline دیگه یا به‌صورت دستی اجرا بشه. به همین دلیل در سطح دیتابیس هم از Distributed Lock مثل Advisory Lock در PostgreSQL استفاده می‌کنم تا در هر لحظه فقط یک Migration Runner اجازه اجرا داشته باشه. این قفل رو قبل از بررسی Migrationهای Pending دریافت می‌کنم و تا پایان اجرای اون‌ها و ثبت وضعیت در Migration History Table نگه می‌دارم. اگر Runner نتونه قفل رو در زمان مشخص دریافت کنه، منتظر می‌مونه یا Deployment رو متوقف می‌کنه. همچنین برای آزادسازی قفل در صورت خطا یا قطع Connection مکانیزم مشخصی در نظر می‌گیرم. بعد از اجرای موفق Migrationها، Deployment برنامه ادامه پیدا می‌کنه. به این شکل اجرای Migration به تعداد Instanceهای برنامه وابسته نیست و از Race Condition و تغییرات متداخل Schema جلوگیری می‌شه.

**Follow-up questions** #272 چرا بعد از Build ممکن است Migration پیدا نشود؟ · #273 چطور Migrationهای اجرا نشده را ببینیم؟

**Example** nothing

## 272. Migration deployment — Why can migration discovery fail after build?

چرا بعد از Build ممکن است Migration پیدا نشود؟

> در TypeORM یکی از دلایل رایج پیدا نشدن Migrationها بعد از Build، تفاوت ساختار فایل‌ها و مسیرهای محیط Development و Production هست. در محیط توسعه معمولاً Migrationها داخل مسیر src و با پسوند .ts قرار دارن، اما بعد از Build، فایل‌های کامپایل‌شده داخل مسیر dist و با پسوند .js اجرا می‌شن. اگر تنظیمات DataSource همچنان به مسیر فایل‌های TypeScript اشاره کنه، TypeORM ممکنه هیچ Migrationای پیدا نکنه، حتی اگر Migrationها به‌درستی نوشته شده باشن. علاوه بر این، تفاوت Working Directory، تنظیمات tsconfig، مسیر DataSource و فایل‌هایی که در Docker Image نهایی کپی می‌شن هم می‌تونه باعث این مشکل بشه. برای جلوگیری از این وضعیت، مسیر Migrationها رو متناسب با محل اجرای DataSource تنظیم می‌کنم و مطمئن می‌شم فایل‌های Migration در Build Artifact نهایی وجود دارن. همچنین قبل از Deployment، دستور migration:show رو روی همون Docker Image نهایی اجرا می‌کنم و بررسی می‌کنم که Migrationهای مورد انتظار واقعاً شناسایی شدن، چون پیدا نشدن Migrationها ممکنه بدون خطای مشخصی به‌عنوان نبود Migration جدید گزارش بشه.

**Example** nothing

**Follow-up questions** #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟ · #271 چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟

## 273. Migration deployment — How do you list pending migrations?

چطور Migrationهای اجرا نشده را ببینیم؟

> در TypeORM برای مشاهده Migrationهای اجراشده و Pending از دستور migration:show استفاده می‌کنم. این دستور Migrationهای شناسایی‌شده توسط DataSource رو با Migration History Table دیتابیس مقایسه می‌کنه. Migrationهای اجراشده با [X] و Migrationهای اجرا‌نشده با [ ] نمایش داده می‌شن. نکته مهم اینه که دستور رو با DataSource همون محیط و Build Artifact موردنظر اجرا کنم تا نتیجه با وضعیت واقعی دیتابیس مقصد مطابقت داشته باشه.

```bash
 npx typeorm migration:show -d dist/data-source.js
```

**Follow-up questions** #272 چرا بعد از Build ممکن است Migration پیدا نشود؟ · #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

## 274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?

چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

> در PostgreSQL دستور CREATE INDEX CONCURRENTLY اجازه اجرا داخل Transaction Block رو نداره، در حالی که TypeORM به‌صورت پیش‌فرض تمام Migrationها رو داخل یک Transaction اجرا می‌کنه. برای حل این مشکل، Migration مربوط به ساخت Index رو جدا می‌کنم، مقدار transaction = false رو برای اون قرار می‌دم و Transaction Mode کلی رو روی each تنظیم می‌کنم. به این شکل سایر Migrationها همچنان داخل Transaction اجرا می‌شن، اما Migration مربوط به ساخت Index خارج از Transaction اجرا می‌شه.

**Follow-up questions** #275 اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟ · #272 چرا بعد از Build ممکن است Migration پیدا نشود؟

## 275. Migration deployment — What if concurrent index creation fails?

اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟

> اگر CREATE INDEX CONCURRENTLY در PostgreSQL شکست بخوره، ممکنه یک Invalid Index در دیتابیس باقی بمونه که Query Planner از اون استفاده نمی‌کنه، اما همچنان می‌تونه روی عملیات Write سربار ایجاد کنه. ابتدا از طریق pg_index وضعیت Index رو بررسی می‌کنم و علت شکست، مثل Deadlock، Lock Timeout یا وجود داده‌های تکراری در Unique Index رو مشخص می‌کنم. بعد از رفع علت اصلی، Index نامعتبر رو با DROP INDEX CONCURRENTLY حذف می‌کنم و ساخت اون رو به‌صورت کنترل‌شده مجدداً انجام می‌دم. قبل از ادامه Deployment هم معتبر بودن Index و وضعیت Migration History رو بررسی می‌کنم.

**Example** ---

**Follow-up questions** #274 چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟ · #273 چطور Migrationهای اجرا نشده را ببینیم؟

## 276. QueryBuilder — What happens when where is called twice?

**Scenario** گزارش درآمد باید فقط سفارش‌های پرداخت‌شدهٔ همان شرکت با مجموع بیشتر از حد مشخص رو نمایش دهد.

اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟

> فراخوانی دوم در TypeORM شرط قبلی رو جایگزین می‌کنه. برای افزودن شرط از andWhere استفاده می‌کنم. where شرط اصلی را تنظیم می‌کند؛ فراخوانی مجدد ممکن است شرط Tenant یا Authorization را حذف کند. برای ترکیب شرط‌ها از andWhere و Brackets برای OR استفاده می‌کنم.

**Example** where('tenantId=:id').where('status=:status') خطر حذف Scope Tenant دارد.

**Follow-up questions** #277 چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 277. QueryBuilder — Why group OR clauses with Brackets?

چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟

> تا شرط شرکت روی هر دو شاخه برقرار بماند و یک OR دامنهٔ دسترسی رو گسترش ندهد. به‌علت تقدم AND بر OR، بدون پرانتز ممکن است شاخه دوم از شرط Tenant آزاد شود. Brackets ساختار SQL را به شکل صریح گروه‌بندی می‌کند.

**Example** tenant=A AND (status='open' OR status='pending') را به جای AND/OR بدون گروه استفاده می‌کنم.

**Follow-up questions** #276 اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 278. QueryBuilder — Why use unique parameter names?

چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

> مقداردهی دوبارهٔ نام یکسان می‌تونه پارامتر قبلی رو بازنویسی کند. Parameter Map با نام کلید ذخیره می‌شود؛ استفاده دوباره از :id برای دو مقدار متفاوت نتیجه را خراب می‌کند. نام‌گذاری معنادار و Bind Value مستقل امنیت و صحت را افزایش می‌دهد.

**Example** از :tenantId و :orderId به‌جای تکرار :id برای هر دو استفاده می‌کنم.

**Follow-up questions** #277 چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟ · #279 چه زمانی از having استفاده می‌کنیم؟

## 279. QueryBuilder — When should you use having?

چه زمانی از having استفاده می‌کنیم؟

> برای شرط روی نتیجهٔ تجمیع مثل SUM بعد از گروه‌بندی. فیلتر سطرها رو در WHERE می‌ذارم. WHERE قبل از GROUP BY ردیف‌های ورودی را کاهش می‌دهد و HAVING نتیجه Aggregate را فیلتر می‌کند. شرط ساده روی ستون معمولی بهتر است در WHERE قرار بگیرد تا کار تجمیع کمتر شود.

**Example** WHERE tenant_id=42، GROUP BY customer_id و HAVING SUM(total)>1000 مشتری‌های موردنظر را برمی‌گرداند.

**Follow-up questions** #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟ · #280 چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟

## 280. QueryBuilder — How do you inspect generated SQL?

چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟

> از getQueryAndParameters می‌گیرم و با مقادیر غیرحساس plan اجرا رو بررسی می‌کنم. getQueryAndParameters SQL واقعی و Parameterها را برای تحلیل آماده می‌کند. داده حساس را Redact و EXPLAIN/ANALYZE را در محیط مناسب با ورودی نماینده اجرا می‌کنم.

**Example** اگر Query فهرست کند است، SQL تولیدی و مسیر Index Scan/Sort را بررسی می‌کنم.

**Follow-up questions** #279 چه زمانی از having استفاده می‌کنیم؟ · #278 چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

## 281. ORM pagination — Why can LIMIT on joined rows produce too few parents?

**Scenario** صفحهٔ دوم باید ۲۰ سفارش یکتا برگرداند حتی اگر سفارش اول ۴۰ قلم داشته باشه.

چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟

> اگر سفارش اول ۴۰ قلم داشته باشه، LIMIT 20 روی ردیف‌های JOIN ممکنه فقط نصف اقلام همان یک سفارش رو بدهد. برای ۲۰ سفارش واقعی اول شناسهٔ والدها رو Pagination می‌کنم. JOIN یک‌به‌چند کاردینالیتی ردیف‌ها را گسترش می‌دهد؛ LIMIT روی خروجی SQL تعداد ردیف Joined را محدود می‌کند نه لزوماً والد یکتا. ابتدا Parent IDs با ترتیب پایدار انتخاب و سپس Relationها Batch خوانده می‌شوند.

**Example** برای صفحه 20 سفارش، Query اول 20 id و Query دوم تمام Itemهای مربوط به آن‌ها را می‌گیرد.

**Follow-up questions** #282 چطور اول Entityهای والد را صفحه‌بندی کنیم؟ · #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟

## 282. ORM pagination — How do you paginate parents first?

چطور اول Entityهای والد را صفحه‌بندی کنیم؟

> شناسهٔ والدها رو با ترتیب قطعی Pagination و سپس جزئیات همان شناسه‌ها رو دسته‌ای می‌گیرم. در Query اول فقط Parent ID به همراه Sort Key یکتا و Cursor را انتخاب می‌کنم. Query دوم با IN(ids) اطلاعات لازم و Relationها را می‌آورد و ترتیب صفحه اول بازسازی می‌شود. Snapshot/تغییر همزمان را هم درنظر می‌گیرم.

**Example** صفحه سفارش‌ها ابتدا بر اساس createdAt,id تعیین و سپس Itemها با یک Query مستقل خوانده می‌شوند.

**Follow-up questions** #281 چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟ · #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟

## 283. ORM pagination — Why can count disagree with results?

چرا count ممکن است با تعداد نتایج متفاوت باشد؟

> اتصال یک‌به‌چند شمار ردیف رو زیاد می‌کنه. تعریف شمارش رو روی شناسهٔ متمایز والد می‌ذارم. COUNT(*) روی Join معمولاً تعداد ردیف‌های Join‌شده را می‌شمارد و از شمار والدها بیشتر می‌شود. COUNT(DISTINCT parent.id) یا Count Query روی Parent با همان Filter مناسب است.

**Example** یک Order با 10 Item باید در Total Orders یک بار شمرده شود، نه 10 بار.

**Follow-up questions** #285 چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟ · #282 چطور اول Entityهای والد را صفحه‌بندی کنیم؟

## 284. ORM pagination — How do you preserve order after an IN query?

چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟

> ترتیب IN تضمین نیست. با ترتیب صریح SQL یا نگاشت به ترتیب شناسه‌های صفحه بازسازی می‌کنم. SQL ترتیب مقادیر داخل IN را تضمین نمی‌کند. با ORDER BY مشخص یا Map از id به رکورد، نتیجه نهایی را مطابق Parent IDs اولیه مرتب می‌کنم.

**Example** پس از گرفتن ids=[7,3,9] اگر DB [3,7,9] برگرداند، ترتیب خروجی را با همان ids بازسازی می‌کنم.

**Follow-up questions** #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟ · #285 چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟

## 285. ORM pagination — When can you skip total count?

چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟

> برای پیمایش ادامه‌دار یک ردیف بیشتر می‌خوانم و فقط وجود صفحهٔ بعد رو برمی‌گردانم. COUNT کل داده روی جدول بزرگ یا Join پیچیده ممکن است گران باشد. برای Cursor Pagination، limit+1 را می‌گیرم و اگر ردیف اضافه وجود داشت hasNext=true اعلام می‌کنم؛ برای UI نیازمند تعداد دقیق باید هزینه و تازگی Count را بسنجیم.

**Example** برای pageSize=20، تعداد 21 رکورد می‌خوانم و فقط 20 رکورد با nextCursor برمی‌گردانم.

**Follow-up questions** #283 چرا count ممکن است با تعداد نتایج متفاوت باشد؟ · #284 چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟

## 286. Concurrent writes — Why prefer an upsert to find then insert?

**Scenario** دو job واردات یک SKU رو با نسخه‌های ۸ و ۹ تقریباً هم‌زمان می‌فرستند.

چرا Upsert از Find و بعد Insert مناسب‌تر است؟

> Unique Constraint و دستور اتمیک درج یا تغییر، فاصلهٔ رقابتی میان خواندن و نوشتن رو حذف می‌کنه. Upsert تصمیم وجود رکورد را در DB و روی Conflict Target یکتا اجرا می‌کند و Race میان دو درخواست INSERT را کاهش می‌دهد. فقط ستون‌های مجاز را Update می‌کنم و اثر تجاری تکراری را جدا کنترل می‌کنم.

**Example** INSERT ... ON CONFLICT (external_id) DO UPDATE همزمانی ایجاد همان شناسه را مدیریت می‌کند.

**Follow-up questions** #287 آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 287. Concurrent writes — Does upsert prevent stale updates?

آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟

> خیر. نسخهٔ ورودی باید در شرط تغییر بزرگ‌تر از نسخهٔ ذخیره‌شده باشه. Upsert فقط Conflict ساختاری را حل می‌کند و ممکن است داده قدیمی‌تر روی جدیدتر نوشته شود. شرط Version یا updated_at معتبر را در بخش Update قرار می‌دهم تا تغییر عقب‌مانده رد شود.

**Example** Event نسخه 5 نباید پس از دریافت نسخه 6 با upsert وضعیت Order را به گذشته برگرداند.

**Follow-up questions** #286 چرا Upsert از Find و بعد Insert مناسب‌تر است؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 288. Concurrent writes — How do you increment safely?

چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

> از افزایش مستقیم در دیتابیس به‌جای خواندن و جمع در حافظه استفاده می‌کنم. خواندن مقدار، تغییر در حافظه و ذخیره دوباره ممکن است Lost Update بسازد. دستور UPDATE SET count=count+1 در DB تحت قواعد Lock و تراکنش موتور انجام می‌شود؛ اگر وضعیت محدود است شرط WHERE هم لازم است.

**Example** دو Request همزمان که count=10 را افزایش می‌دهند باید به 12 برسند؛ برای موجودی WHERE stock>0 نیز اضافه می‌شود.

**Follow-up questions** #287 آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟ · #289 چه زمانی از NOWAIT برای قفل استفاده کنیم؟

## 289. Concurrent writes — When should you use NOWAIT?

چه زمانی از NOWAIT برای قفل استفاده کنیم؟

> اگر انتظار برای قفل از مهلت درخواست بیشتر است، سریع تعارض می‌دم تا تصمیم با فراخواننده باشه. NOWAIT به‌جای انتظار نامحدود روی Row Lock، فوراً Lock Error می‌دهد. خطا را به Conflict/Retry محدود متناسب با Deadline تبدیل می‌کنم و تراکنش را درست rollback می‌کنم.

**Example** برای رزرو سریع صندلی با FOR UPDATE NOWAIT اگر رقیب قفل دارد پاسخ تعارض یا تلاش بعدی می‌دهم.

**Follow-up questions** #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟ · #290 چه زمانی SKIP LOCKED مناسب است؟

## 290. Concurrent writes — When is SKIP LOCKED appropriate?

چه زمانی SKIP LOCKED مناسب است؟

> برای تقسیم کار میان workerها مناسبه. برای گزارش کامل، حذف ردیف‌های قفل‌شده نتیجه رو ناقص می‌کنه. SKIP LOCKED ردیف‌های قفل‌شده را از نتیجه Select کنار می‌گذارد تا Worker دیگری بتواند کار متفاوت بردارد. این روش برای Queue مناسب است ولی نتیجه کامل و Snapshot منطقی گزارش را تضمین نمی‌کند.

**Example** Workerها jobهای pending را با FOR UPDATE SKIP LOCKED claim می‌کنند و commit رزرو را سریع انجام می‌دهند.

**Follow-up questions** #289 چه زمانی از NOWAIT برای قفل استفاده کنیم؟ · #288 چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

## 291. Prisma reads — What does select control?

**Scenario** فهرست کاربران فقط شناسه، نام و تعداد سفارش فعال رو می‌خواد.

پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

> اگر فقط نام و شناسه لازم باشه با select همان دو فیلد رو می‌گیرم. در نتیجه اطلاعات اضافی مثل ایمیل مشتری حتی از دیتابیس خارج نمی‌شه. select فقط Fieldهای درخواست‌شده را در قرارداد Query و خروجی Prisma می‌آورد. از انتخاب حداقل داده برای کاهش Payload و Over-fetching استفاده می‌کنم؛ Scope و Authorization همچنان مستقل‌اند.

**Example** prisma.user.findMany({select:{id:true,name:true}}) فیلدهای حساس را برنمی‌گرداند.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #292 include در Prisma چه فیلدهایی را اضافه می‌کند؟

## 292. Prisma reads — What does include add?

include در Prisma چه فیلدهایی را اضافه می‌کند؟

> رابطه‌های انتخابی رو کنار فیلدهای معمول مدل می‌آورد و لزوماً یک JOIN واحد نیست. include Relation موردنیاز را در خروجی Parent قرار می‌دهد و بسته به Strategy و Connector ممکن است با Join یا Queryهای دیگر بارگیری شود. برای Collection بزرگ Pagination و select nested لازم است.

**Example** Order همراه items دریافت می‌شود، ولی ستون‌های اضافی Item را با انتخاب nested محدود می‌کنم.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #291 پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

## 293. Prisma reads — Can select and include share the same level?

آیا select و include در یک سطح قابل ترکیب‌اند؟

> خیر. از select تو‌در‌تو برای انتخاب هم‌زمان فیلدها و رابطه استفاده می‌کنم. Prisma در یک سطح قرارداد به‌طور معمول select و include را همزمان نمی‌پذیرد. برای کنترل فیلدهای Parent و Relation از select با select nested استفاده می‌کنم.

**Example** select:{id:true,customer:{select:{name:true}}} فقط شناسه سفارش و نام مشتری را می‌آورد.

**Follow-up questions** #292 include در Prisma چه فیلدهایی را اضافه می‌کند؟ · #291 پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

## 294. Prisma reads — How do you return a relation count?

چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟

> با \_count روی رابطه و در صورت نیاز شرط فیلتر شمارش می‌گیرم. _count اجازه می‌دهد شمار رابطه را بدون بارگیری تمام رکوردهای فرزند بگیرم. برای شرط شمارش از فیلتر پشتیبانی‌شده استفاده و Plan را روی حجم واقعی بررسی می‌کنم.

**Example** لیست Category همراه _count محصولات فعال را می‌گیرم، نه همه محصولات را.

**Follow-up questions** #293 آیا select و include در یک سطح قابل ترکیب‌اند؟ · #295 تفاوت findFirst و findUnique چیست؟

## 295. Prisma reads — findFirst or findUnique?

تفاوت findFirst و findUnique چیست؟

> شناسه یا کلید یکتا رو با findUnique و اولین تطابق غیر یکتا رو با findFirst و ترتیب صریح می‌گیرم. findUnique به کلید یکتا یا ترکیب یکتا متکی است و قرارداد یافتن حداکثر یک رکورد دارد. findFirst روی فیلتر عمومی کار می‌کند و برای انتخاب قطعی میان چند تطابق orderBy لازم است.

**Example** برای userId از findUnique، برای آخرین سفارش کاربر از findFirst با createdAt desc و id desc استفاده می‌کنم.

**Follow-up questions** #294 چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟ · #293 آیا select و include در یک سطح قابل ترکیب‌اند؟

## 296. Prisma filters — What does some mean?

**Scenario** می‌خواهیم کاربرانی رو پیدا کنیم که دست‌کم یک سفارش دارند و هیچ سفارش پرداخت‌نشده‌ای ندارند.

some در فیلتر Relation پریزما چه معنی دارد؟

> حداقل یک رکورد مرتبط باید شرط رو داشته باشه. some با شرط خالی وجود رابطه رو می‌سنجد. some منطق EXISTS روی Relation را بیان می‌کند: حداقل یک فرزند مطابق شرط باید وجود داشته باشد. شرط را در where والد می‌گذارم تا خود Parentها نیز فیلتر شوند.

**Example** users.where({orders:{some:{status:'PAID'}}}) فقط کاربرانی با حداقل یک سفارش پرداخت‌شده را می‌یابد.

**Follow-up questions** #297 none در فیلتر Relation چه کاری انجام می‌دهد؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 297. Prisma filters — What does none mean?

none در فیلتر Relation چه کاری انجام می‌دهد؟

> هیچ رکورد مرتبطی نباید شرط رو برآورده کند. برای نبود سفارش باز کاربرد دارد. none مشابه NOT EXISTS است؛ Parent فقط وقتی انتخاب می‌شود که هیچ فرزندی مطابق Predicate نباشد. Relation خالی هم شرط none را برآورده می‌کند.

**Example** برای کاربران بدون سفارش pending، orders:{none:{status:'PENDING'}} مناسب است.

**Follow-up questions** #296 some در فیلتر Relation پریزما چه معنی دارد؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 298. Prisma filters — Why can every match an empty relation?

چرا every روی یک Relation خالی هم صادق است؟

> وقتی هیچ عضو ناقضی وجود ندارد شرط همگانی درست است. برای الزام وجود، some رو اضافه می‌کنم. every منطق «هیچ عضو ناقض وجود ندارد» دارد و برای مجموعه خالی به‌صورت Vacuous Truth برقرار است. برای شرط همه فرزندان و وجود حداقل یکی، every و some را ترکیب می‌کنم.

**Example** برای کاربران با حداقل یک سفارش و همه سفارش‌های paid، some:{} همراه every:{status:'PAID'} می‌گذارم.

**Follow-up questions** #299 چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟ · #297 none در فیلتر Relation چه کاری انجام می‌دهد؟

## 299. Prisma filters — How do you filter a to-one relation?

چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟

> با is یا isNot روی فیلدهای مدل مرتبط یا وضعیت null آن شرط می‌ذارم. در Relation تک‌مقداری از is برای تطابق مدل مرتبط و isNot برای نفی استفاده می‌شود. برای Relation اختیاری می‌توان is:null یا شرط معادل قرارداد Prisma به کار برد.

**Example** سفارش‌های مشتری فعال را با customer:{is:{active:true}} فیلتر می‌کنم.

**Follow-up questions** #298 چرا every روی یک Relation خالی هم صادق است؟ · #300 آیا فیلتر Relation در include روی والدها هم اثر دارد؟

## 300. Prisma filters — Does filtering included children filter parents?

آیا فیلتر Relation در include روی والدها هم اثر دارد؟

> خیر. شرط والد رو در where اصلی روی رابطه هم می‌ذارم تا والد نامرتبط حذف شود. فیلتر داخل include فقط رکوردهای بارگیری‌شده Relation را محدود می‌کند و Parent می‌تواند با Relation خالی برگردد. برای حذف Parent بدون تطابق، شرط some/is را در where اصلی هم اضافه می‌کنم.

**Example** include orders where PAID، کاربران بدون سفارش paid را حذف نمی‌کند؛ where orders.some همان شرط را اضافه می‌کند.

**Follow-up questions** #299 چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟ · #298 چرا every روی یک Relation خالی هم صادق است؟

## 301. Prisma writes — What does connect require?

**Scenario** مقاله هم نویسندهٔ موجود دارد و هم برچسب‌هایی که ممکنه هنوز ساخته نشده باشن.

connect در Prisma به چه چیزی نیاز دارد؟

> یک شناسهٔ یکتا برای رکورد موجود. نبود رکورد باعث شکست اتصال می‌شه. connect به Unique Input معتبر نیاز دارد و Relation به رکورد موجود متصل می‌شود. قبل از انتقال رابطه، مجوز مالکیت و Tenant را بررسی می‌کنم؛ نبود رکورد یا قید FK می‌تواند خطا دهد.

**Example** Order.customer با connect:{id:42} به مشتری موجود وصل می‌شود؛ مشتری Tenant دیگر مجاز نیست.

**Follow-up questions** #302 connectOrCreate چیست؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 302. Prisma writes — What is connectOrCreate?

connectOrCreate چیست؟

> با کلید یکتا رکورد موجود رو وصل یا نمونهٔ تازه می‌سازد. تعارض هم‌زمان رو مدیریت می‌کنم. connectOrCreate ابتدا با کلید یکتا وضعیت را تعیین و در صورت نبود ایجاد می‌کند. درخواست‌های همزمان ممکن است با Unique Conflict روبه‌رو شوند؛ خطا را با Retry محدود و همان Unique Key مدیریت می‌کنم.

**Example** دو Post همزمان label='backend' می‌سازند؛ Unique Constraint فقط یک Tag معتبر را مجاز می‌کند.

**Follow-up questions** #301 connect در Prisma به چه چیزی نیاز دارد؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 303. Prisma writes — How does disconnect differ from delete?

تفاوت disconnect و delete در Prisma چیست؟

> با disconnect برچسب از مقاله جدا می‌شه و خود برچسب برای مقاله‌های دیگر باقی می‌مونه. delete به سراغ خود رکورد می‌رود و ممکنه به خاطر رابطه‌های دیگر مجاز نباشه. disconnect فقط ارتباط را تغییر می‌دهد و برای Relation اجباری ممکن است به علت نبود امکان null شدن FK مجاز نباشد. delete خود Entity را حذف و قیدهای ارجاع را تحت تأثیر قرار می‌دهد.

**Example** برچسب frontend را از مقاله جدا می‌کنم ولی Tag برای مقاله‌های دیگر باقی می‌ماند.

**Follow-up questions** #302 connectOrCreate چیست؟ · #304 چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟

## 304. Prisma writes — Why use nested writes for generated IDs?

چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟

> شناسهٔ والد تازه به فرزندان می‌رسد و در شکست هر مرحله کل عملیات برمی‌گردد. Nested Write رابطه Parent/Child را در مرز تراکنشی Prisma ایجاد می‌کند و برای ID تولیدشده در Parent نیاز به دو عملیات غیراتمیک ندارد. در شکست یکی از مراحل، عملیات مربوط Rollback می‌شود.

**Example** create Order با items.create در همان Write، OrderId تولیدشده را خودکار به Item می‌دهد.

**Follow-up questions** #303 تفاوت disconnect و delete در Prisma چیست؟ · #305 چه زمانی آرایه عملیات در transaction پریزما کافی است؟

## 305. Prisma writes — When is a transaction array sufficient?

چه زمانی آرایه عملیات در transaction پریزما کافی است؟

> وقتی عملیات مستقل‌اند ولی باید با هم موفق شوند، آرایهٔ تراکنش مناسبه. اگر شناسهٔ تولیدشده در مرحلهٔ اول رو لازم دارم، سراغ nested write یا callback تراکنش می‌روم. در transaction array عملیات مستقل از قبل تعریف می‌شوند و ترتیب اجرا را Prisma مدیریت می‌کند. برای تصمیم وابسته به نتیجه قبلی، Interactive Transaction یا Nested Write مناسب‌تر است؛ تماس خارجی طولانی را خارج تراکنش نگه می‌دارم.

**Example** دو Update مستقل را در $transaction([q1,q2]) اجرا می‌کنم، ولی Order و آیتم‌های وابسته را nested می‌سازم.

**Follow-up questions** #304 چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟ · #303 تفاوت disconnect و delete در Prisma چیست؟

## 306. Prisma failures — How do you handle P2002?

**Scenario** فرض کن دو درخواست ثبت‌نام هم‌زمان با ایمیل یکسان ارسال بشن. یکی با موفقیت ثبت می‌شه و دیگری با خطای P2002 مواجه می‌شه. این خطا رو به EmailAlreadyExists تبدیل می‌کنم و در لایه API با وضعیت 409 Conflict و پیام مناسب به کاربر برمی‌گردونم.

با خطای P2002 در Prisma چه کنیم؟

> خطای P2002 در Prisma به معنی نقض Unique Constraint هست. این خطا رو Catch می‌کنم و با بررسی meta.target، فیلد یا Constraint مربوطه رو تشخیص می‌دم و اون رو به یک Domain Error مناسب تبدیل می‌کنم. صرفاً به بررسی وجود رکورد قبل از Insert تکیه نمی‌کنم، چون در درخواست‌های هم‌زمان احتمال Race Condition وجود داره. برای تضمین یکتایی، Unique Constraint دیتابیس رو به‌عنوان مرجع نهایی در نظر می‌گیرم.

**Follow-up questions** #308 خطای P2025 را چطور مدیریت کنیم؟ · #307 خطای P2003 چه معنی دارد؟

## 307. Prisma failures — What does P2003 indicate?

خطای P2003 چه معنی دارد؟

> خطای P2003 در Prisma به معنی نقض Foreign Key Constraint هست. این خطا معمولاً زمانی رخ می‌ده که بخوایم رکوردی با ارجاع به یک رکورد والد ناموجود ایجاد کنیم یا رکورد والدی رو حذف کنیم که هنوز رکوردهای وابسته داره. براساس Constraint نقض‌شده و Business Logic، خطا رو به یک Domain Error مناسب تبدیل می‌کنم.

**Example** فرض کن بخوایم مشتری‌ای رو حذف کنیم که هنوز سفارش‌های وابسته داره و Referential Action اجازه حذف نمی‌ده. دیتابیس عملیات رو رد می‌کنه و Prisma خطای P2003 برمی‌گردونه. این خطا رو به CustomerHasOrders تبدیل می‌کنم و با وضعیت 409 Conflict به کاربر برمی‌گردونم.نکته: مثال ثبت‌نام با ایمیل تکراری مربوط به P2002 و نقض Unique Constraint هست، نه P2003.

**Follow-up questions** #306 با خطای P2002 در Prisma چه کنیم؟ · #308 خطای P2025 را چطور مدیریت کنیم؟

## 308. Prisma failures — How do you handle P2025?

خطای P2025 را چطور مدیریت کنیم؟

> خطای P2025 در Prisma زمانی رخ می‌ده که رکورد موردنیاز برای انجام عملیات وجود نداشته باشه، مثلاً هنگام Update یا Delete یک رکورد ناموجود. این خطا رو براساس نوع عملیات و قرارداد API مدیریت می‌کنم. اگر منبع موردنظر وجود نداشته باشه، معمولاً 404 Not Found برمی‌گردونم، اما اگر قرارداد Delete بر موفقیت در صورت نبود منبع باشه، می‌تونم 204 No Content برگردونم.

**Example** فرض کن دو درخواست هم‌زمان برای حذف یک سفارش ارسال بشن. درخواست اول سفارش رو حذف می‌کنه و درخواست دوم با P2025 مواجه می‌شه. اگر هدف API اطمینان از حذف سفارش باشه، درخواست دوم رو هم موفق در نظر می‌گیرم و 204 No Content برمی‌گردونم.

**Follow-up questions** #306 با خطای P2002 در Prisma چه کنیم؟ · #307 خطای P2003 چه معنی دارد؟

## 309. Prisma failures — When should P2034 be retried?

چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟

> خطای P2034 در Prisma زمانی رخ می‌ده که تراکنش به دلیل Write Conflict یا Deadlock شکست بخوره. چون این خطا معمولاً موقتیه، کل Transaction رو از ابتدا با Exponential Backoff، Jitter و تعداد تلاش محدود Retry می‌کنم، نه فقط Query شکست‌خورده رو. همچنین مطمئن می‌شم اجرای مجدد تراکنش باعث Side Effect تکراری مثل ارسال پیام یا پرداخت مجدد نشه. اگر بعد از رسیدن به سقف تلاش همچنان خطا وجود داشته باشه، خطا رو ثبت و مدیریت می‌کنم.

**Example** فرض کن دو تراکنش هم‌زمان قصد به‌روزرسانی موجودی یک محصول رو دارن و یکی با P2034 شکست می‌خوره. کل تراکنش شکست‌خورده رو با تأخیر و حداکثر ۳ بار Retry می‌کنم تا موجودی براساس آخرین وضعیت دیتابیس مجدداً بررسی و به‌روزرسانی بشه.

**Follow-up questions** #308 خطای P2025 را چطور مدیریت کنیم؟ · #310 خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

## 310. Prisma failures — What does a pool timeout suggest?

خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

> خطای Connection Pool Timeout که در Prisma معمولاً با P2024 مشخص می‌شه، یعنی درخواست نتونسته در زمان تعیین‌شده یک Connection آزاد از Pool دریافت کنه. ابتدا تعداد Prisma Clientها، اندازه Connection Pool، تعداد درخواست‌های هم‌زمان، Slow Queryها، تراکنش‌های طولانی و بار دیتابیس رو بررسی می‌کنم. صرفاً Pool Size یا Timeout رو افزایش نمی‌دم، چون ممکنه مشکل اصلی رو پنهان کنه یا فشار بیشتری به دیتابیس وارد کنه. همچنین مطمئن می‌شم در هر Process از یک Prisma Client مشترک استفاده می‌شه و مجموع Connectionهای تمام Replicaها از ظرفیت دیتابیس فراتر نمی‌ره.

**Example** فرض کن با افزایش تعداد Replicaهای سرویس، خطای P2024 بیشتر بشه. ابتدا مجموع Connection Pool تمام Replicaها و مدت اشغال Connectionها رو بررسی می‌کنم و براساس ظرفیت دیتابیس، Pool Size رو تنظیم و Queryهای کند و تراکنش‌های طولانی رو بهینه می‌کنم.

**Follow-up questions** #309 چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟ · #308 خطای P2025 را چطور مدیریت کنیم؟

## 311. ORM lifecycle — Entity listener or subscriber?

**Scenario** ثبت کاربر باید سابقهٔ تغییر بسازد حتی اگر عملیات از API، واردات دسته‌ای یا ابزار نگهداری انجام شود.

تفاوت Entity Listener و Subscriber چیست؟

> listener به رفتار همان Entity نزدیک است. subscriber برای واکنش مشترک به رویدادهای چند موجودیت مناسبه. Listener معمولاً روی متد Entity قرار می‌گیرد و Subscriber می‌تواند چند نوع Event را مرکزی دریافت کند. برای رفتار لازم در تمام مسیرهای Write به Trigger یا Constraint دیتابیس نیاز است.

**Example** beforeInsert روی Entity برای مقدار محلی مناسب است؛ Audit چند Entity را Subscriber مدیریت می‌کند.

**Follow-up questions** #314 Subscriber چطور از همان تراکنش استفاده کند؟ · #315 چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟

## 312. ORM lifecycle — Do ORM hooks cover direct SQL?

آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟

> خیر. برای الزام همگانی از قید یا trigger دیتابیس یا کنترل تمام مسیرهای نوشتن استفاده می‌کنم. Raw SQL یا مسیر Write خارج از ORM ممکن است Hooks و Validation ORM را اجرا نکند. Invariant حساس را در Constraint، Trigger یا سیاست کنترل همه نویسندگان DB نگه می‌دارم.

**Example** اگر uniqueness فقط در Listener بررسی شود، INSERT مستقیم SQL می‌تواند آن را دور بزند.

**Follow-up questions** #313 چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟ · #311 تفاوت Entity Listener و Subscriber چیست؟

## 313. ORM lifecycle — Why avoid external calls in hooks?

چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟

> ممکنه پس از ارسال، تراکنش rollback شود. درخواست خارجی رو در Outbox همان تراکنش می‌نویسم. Hook ممکن است قبل از Commit نهایی فراخوانی شود؛ تماس HTTP یا پیام خارجی قابل Rollback با DB نیست. Outbox در همان تراکنش از Dual-write جلوگیری می‌کند.

**Example** به جای ارسال ایمیل در afterInsert، OutboxEvent را ثبت و Worker پس از Commit ارسال می‌کند.

**Follow-up questions** #312 آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟ · #314 Subscriber چطور از همان تراکنش استفاده کند؟

## 314. ORM lifecycle — How should a subscriber access the transaction?

Subscriber چطور از همان تراکنش استفاده کند؟

> از manager یا queryRunner همان event استفاده می‌کنم تا عملیات جداگانه commit نشود. event.manager و event.queryRunner به Context عملیات فعلی وابسته‌اند. اگر Subscriber Repository عمومی را استفاده کند، Write Audit ممکن است بیرون تراکنش برود. Side Effect خارجی را هم جدا می‌کنم.

**Example** ثبت Audit با event.manager در صورت rollback تراکنش اصلی همراه آن برگشت می‌خورد.

**Follow-up questions** #311 تفاوت Entity Listener و Subscriber چیست؟ · #313 چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟

## 315. ORM lifecycle — Why can bulk updates lack entity fields?

چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟

> دستور مستقیم فقط تغییرات جزئی رو می‌داند و لزوماً نمونهٔ کامل قبلی رو بارگذاری نمی‌کنه. Bulk Update یا repository.update معمولاً Entity کامل قبلی را Load نمی‌کند و event.entity ممکن است فقط Patch را شامل شود. برای تصمیم وابسته به وضعیت قبلی از Query/Transaction صریح یا Trigger معتبر استفاده می‌کنم.

**Example** Subscriber هنگام update({id},{status}) نمی‌تواند فرض کند فیلد amount در event.entity وجود دارد.

**Follow-up questions** #311 تفاوت Entity Listener و Subscriber چیست؟ · #314 Subscriber چطور از همان تراکنش استفاده کند؟

## 316. Mapping and types — Why can decimal arrive as a string?

**Scenario** در سرویس مالی، مبلغ دقیق، شناسهٔ ۶۴ بیتی و زمان سررسید محلی از PostgreSQL وارد Node می‌شن.

چرا نوع decimal ممکن است به شکل string برگردد؟

> درایور ممکنه برای جلوگیری از افت دقت رشته برگرداند. تبدیل رو با نوع اعشاری دقیق انجام می‌دم. NUMERIC/DECIMAL می‌تواند دقت بیشتر از JavaScript Number داشته باشد، بنابراین Driver برای جلوگیری از Rounding آن را رشته می‌دهد. در محاسبه مالی از Decimal یا واحد خرد BigInt و در API Serialization صریح استفاده می‌کنم.

**Example** amount='123.4500' را با decimal دقیق پردازش و به Number تبدیل نمی‌کنم اگر دقت مالی اهمیت دارد.

**Follow-up questions** #317 چطور ID از نوع bigint را در JSON ارسال کنیم؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

## 317. Mapping and types — How do you expose bigint IDs in JSON?

چطور ID از نوع bigint را در JSON ارسال کنیم؟

> در مرز API شناسه رو رشته می‌کنم تا هم سریال‌سازی و هم دقت کلاینت حفظ شود. JSON استاندارد BigInt را مستقیم serialize نمی‌کند و Number برای عددهای بزرگ از Safe Integer عبور می‌کند. شناسه را به شکل رشته در قرارداد API منتشر و در سمت سرور با parser معتبر تبدیل می‌کنم.

**Example** شناسه 9007199254740993 را به صورت "9007199254740993" می‌فرستم تا دقت از دست نرود.

**Follow-up questions** #316 چرا نوع decimal ممکن است به شکل string برگردد؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

## 318. Mapping and types — How do you store an absolute timestamp?

چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

> برای لحظهٔ واقعی از timestamptz استفاده و نمایش رو به منطقهٔ کاربر تبدیل می‌کنم. timestamptz در PostgreSQL یک لحظه مطلق را ذخیره می‌کند و نمایش وابسته به Session Time Zone است؛ نام منطقه اصلی را نگه نمی‌دارد. برای زمان رخداد UTC و نمایش Zone کاربر مناسب است.

**Example** پرداخت با timestamp UTC ذخیره و هنگام نمایش به Asia/Tehran تبدیل می‌شود.

**Follow-up questions** #317 چطور ID از نوع bigint را در JSON ارسال کنیم؟ · #319 چطور زمان محلی تکرارشونده را مدل کنیم؟

## 319. Mapping and types — How do you model recurring local times?

چطور زمان محلی تکرارشونده را مدل کنیم؟

> ساعت محلی و شناسهٔ منطقه رو جدا نگه می‌دارم تا تغییر ساعت رسمی قابل محاسبه باشه. برای برنامه تکرارشونده، ساعت Local و IANA Time Zone مانند Europe/Berlin را جدا ذخیره می‌کنم، چون Offset در DST تغییر می‌کند. Policy زمان مبهم یا حذف‌شده را صریح تعیین می‌کنم.

**Example** جلسه هر روز ساعت 9 محلی حتی پس از تغییر ساعت رسمی باید در همان ساعت محلی اجرا شود.

**Follow-up questions** #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟ · #320 Value Transformer را کجای مدل تعریف کنیم؟

## 320. Mapping and types — Where should a value transformer live?

Value Transformer را کجای مدل تعریف کنیم؟

> اگر ستون مبلغ از DB به صورت رشته برمی‌گردد ولی برنامه با نوع Decimal کار می‌کنه، تبدیل رو کنار تعریف ستون می‌ذارم. بعد هم مقدار تهی، صفر و یک عدد بزرگ رو ذخیره می‌کنم و دوباره می‌خوانم تا مطمئن شوم دقت عوض نشده است.

**Follow-up questions** #319 چطور زمان محلی تکرارشونده را مدل کنیم؟ · #318 چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

## 1991. What is an ORM and what trade-offs does it introduce?

ORM چیست و چه مزیتی دارد؟

> ORM نگاشت میان اشیای برنامه و ساختار دادهٔ رابطه‌ای را فراهم می‌کند. عملیات ذخیره‌سازی را ساده‌تر و کد تکراری SQL را کمتر می‌کند. با این حال توسعه‌دهنده همچنان باید SQL، تراکنش، Index و هزینهٔ Queryها را بشناسد. هزینه احتمالی آن SQL پنهان، N+1، Over-fetching یا محدودیت بیان Query پیچیده است و باید Execution Plan و SQL تولیدشده را بررسی کرد.

**Example** Repository سفارش را بدون نوشتن INSERT دستی ذخیره می‌کند، ولی گزارش پیچیده را با بررسی SQL تولیدشده و Execution Plan بهینه می‌کنم.

**Follow-up** ORM، entity، repository، query builder، TypeORM، Prisma.

**کلیدواژه‌ها** ORM، entity، repository، query builder، TypeORM، Prisma

## 2029. How should engineering teams govern raw SQL for slow ORM reporting?

تیم‌ها استفاده از Raw SQL را ممنوع کرده‌اند و گزارش‌گیری بسیار کند شده است. چه سیاستی می‌گذاری؟

> ORM را برای عملیات معمول و تراکنشی حفظ می‌کنم، اما مسیرهای گزارش و خواندن پیچیده می‌توانند Projection یا SQL پارامتری اختصاصی با Review داشته باشند. شرط Tenant، Soft Delete، صحت داده و محدودیت Query را در قرارداد این مسیرها الزام می‌کنم. Execution Plan، حجم ردیف و p99 معیار خروج از Abstraction هستند، نه ترجیح سلیقه‌ای.

**Example** برای گزارش تجمیعی، SQL پارامتری در Repository خواندنی با Tenant Filter، EXPLAIN و تست صحت جایگزین ORM query پرهزینه می‌شود.

**Follow-up** raw SQL policy، ORM، query plan، reporting، tenant filter.

**کلیدواژه‌ها** raw SQL policy، ORM، query plan، reporting، tenant filter

## 2030. How do you standardize ORM transaction ownership across teams?

چطور استاندارد مدیریت تراکنش ORM را در چند تیم تعریف می‌کنی؟

> مالک تراکنش را در سطح Use Case تعیین می‌کنم و تمام Repositoryهای شرکت‌کننده باید Context تراکنش درست دریافت کنند. قیدهای داده، Isolation، قفل و سیاست Retry براساس Invariant تعیین می‌شوند. تماس شبکه‌ای طولانی داخل تراکنش ممنوعیت یا بررسی ویژه دارد. تست Rollback، Race و SQL واقعی در CI برای جریان‌های حساس ضروری است.

**Example** Use Case ثبت سفارش Transaction را باز می‌کند و Transactional EntityManager را به Repositoryهای سفارش و انبار می‌دهد؛ Rollback را تست می‌کنم.

**Follow-up** transaction ownership، entity manager، unit of work، isolation.

**کلیدواژه‌ها** transaction ownership، entity manager، unit of work، isolation

## 2031. How do you prevent unsafe ORM-generated production migrations?

چطور از Migrationهای پرخطر تولیدشده توسط ORM جلوگیری می‌کنی؟

> تغییرات تولیدشده فقط ورودی Review هستند و نباید خودکار و بدون بررسی اجرا شوند. قفل، زمان، سازگاری نسخه‌های همزمان، Backfill و قابلیت برگشت ارزیابی می‌شوند. در Production از Migration نسخه‌بندی‌شده، محدودیت زمان قفل، تست روی دادهٔ مشابه، انتشار مرحله‌ای و مسیر بازیابی استفاده می‌کنم.

**Example** Migration تغییر ستون بزرگ را با Expand، Backfill دسته‌ای و Contract جدا می‌کنم و قبل از انتشار Lock Time را روی داده نماینده می‌سنجم.

**Follow-up** generated migration، schema review، lock timeout، expand contract.

**کلیدواژه‌ها** generated migration، schema review، lock timeout، expand contract

## 2048. How do N+1 queries, over-fetching and under-fetching affect ORM pagination?

در ORM، N+1 query، over-fetching و under-fetching چگونه ایجاد می‌شوند؟ برای pagination همراه relationها، DataLoader، join و batch loading چه trade-offهایی وجود دارد؟

> N+1 زمانی رخ می‌دهد که پس از خواندن والدها برای هر والد Query فرزند اجرا شود. Over-fetching بارگیری ستون یا رابطه اضافی و Under-fetching دریافت اطلاعات ناکافی و نیاز به رفت‌وبرگشت بیشتر است. JOIN برای رابطه محدود و فیلدهای مشخص مفید است اما JOIN چند Collection می‌تواند انفجار ردیف ایجاد کند و LIMIT روی ردیف‌ها صفحه والدها را خراب کند. ابتدا والدها را با ترتیب پایدار صفحه‌بندی، سپس رابطه‌ها را با Query دسته‌ای یا DataLoader مخصوص Request می‌خوانم. تصمیم را با تعداد Query، حجم نتیجه، EXPLAIN و p95 می‌سنجم.

**Example** در صفحه ۲۰ سفارش ابتدا شناسه سفارش‌ها را با Cursor می‌گیرم و سپس همه Itemها را با OrderId IN(...) در یک Query جداگانه می‌خوانم.

**Follow-up** N+1، over-fetching، under-fetching، ORM pagination، batch loading، DataLoader.

**کلیدواژه‌ها** N+1، over-fetching، under-fetching، ORM pagination، batch loading، DataLoader

## 2064. How do one-to-one, one-to-many and many-to-many ORM relationships differ?

تفاوت روابط One-to-One، One-to-Many و Many-to-Many در ORM چیست؟

> One-to-One یعنی هر رکورد حداکثر به یک رکورد طرف مقابل مرتبط باشد و معمولاً Foreign Key با Unique Constraint دارد. One-to-Many یعنی یک والد چند فرزند دارد و Foreign Key در سمت Many قرار می‌گیرد. Many-to-Many معمولاً با جدول واسط شامل کلیدهای خارجی و قید یکتایی جفت پیاده می‌شود. اگر رابطه اطلاعات تجاری مانند quantity یا role دارد بهتر است Entity واسط مستقل تعریف شود. ORM Mapping و Cascade باید با Constraint واقعی پایگاه داده هماهنگ باشد و برای خواندن مجموعه بزرگ Query، Fetch Strategy و Pagination انتخاب شود.

**Example** User و Profile رابطه One-to-One، Order و OrderItem رابطه One-to-Many و Student و Course از طریق Enrollment رابطه Many-to-Many دارند.

**Follow-up** ORM relations، one to one، one to many، many to many، join table.

**کلیدواژه‌ها** ORM relations، one to one، one to many، many to many، join table
---
مثال مستند · [Prisma Migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/patching-and-hotfixing)

برای مطالعهٔ بیشتر · [TypeORM CLI](https://typeorm.io/docs/using-cli/) · [Migrations](https://typeorm.io/docs/migrations/executing/) · [Transactions](https://typeorm.io/docs/advanced-topics/transactions/) · [Prisma Migrate](https://www.prisma.io/docs/orm/v6/prisma-migrate/workflows/development-and-production) · [Prisma errors](https://www.prisma.io/docs/orm/reference/error-reference)

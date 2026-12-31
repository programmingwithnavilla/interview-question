# ORM, TypeORM and Prisma

## 019. How do you generate, run and revert a TypeORM migration? ★

چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟

> مثلاً برای اضافه کردن کد رهگیری، فیلد را به Order اضافه می‌کنم و با migration:generate اختلاف Entity و دیتابیس توسعه را می‌گیرم. SQL داخل up و down را می‌خوانم، روی دیتابیس آزمایشی رفت و برگشت را تست می‌کنم و بعد با migration:run نسخه را اعمال می‌کنم.

نمونه برای TypeORM 0.3 و CommonJS با ts-node است. فایل DataSource باید entity و migration را بشناسد و synchronize خاموش باشد. در تست، run سپس revert سپس run را امتحان می‌کنم. در تولید یک Job مسئول اجراست. برای ESM از typeorm-ts-node-esm استفاده می‌کنم.

```bash
npx typeorm-ts-node-commonjs migration:generate ./src/migrations/AddTracking -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:show -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d ./src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d ./src/data-source.ts
```

**کلیدواژه‌ها** مایگریشن مایگریت migration generate create run revert تایپ اورم تایپ او ار ام مهاجرت

## 020. How do you add a required column to 20 million rows without downtime? ★

ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟

> اگر از همان اول ستون را NOT NULL کنم، نسخهٔ قبلی برنامه ممکن است نتواند سفارش ثبت کند. ابتدا ستون را nullable اضافه می‌کنم. بعد از به‌روزرسانی نویسنده‌ها، داده‌های قدیمی را دسته‌ای پر می‌کنم. وقتی هیچ مقدار خالی نماند، قید را اعمال می‌کنم.

در PostgreSQL برای کاهش زمان قفل سنگین از CHECK با NOT VALID و سپس VALIDATE جداگانه استفاده می‌کنم. برای هر batch نرخ lag و مدت قفل را می‌سنجم. مقدار ارز را از فاکتور معتبر می‌گیرم. DDL همچنان به قفل کوتاه نیاز دارد.

```sql
ALTER TABLE orders ADD COLUMN currency varchar(3);
-- Deploy new writers, backfill, then run in separate steps:
ALTER TABLE orders ADD CONSTRAINT currency_present CHECK (currency IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT currency_present;
ALTER TABLE orders ALTER COLUMN currency SET NOT NULL;
```

**کلیدواژه‌ها** zero downtime expand contract backfill schema migration production synchronize بدون داون تایم

## 021. How do you detect and fix N+1 queries in TypeORM? ★

مشکل N+1 را با مثال در TypeORM حل کنید.

> برای نمایش ۱۰۰ سفارش، یک بار سفارش‌ها را می‌خوانیم و داخل حلقه ۱۰۰ بار هم نام مشتری را می‌گیریم. این می‌شود N+1. اگر فقط نام مشتری لازم باشد همان یک JOIN کافی است. برای رابطه‌های پرحجم گاهی دو کوئری دسته‌ای بهتر جواب می‌دهند.

لاگ SQL را قبل و بعد مقایسه می‌کنم. برای دو رابطهٔ چندتایی مثل ۱۰ قلم و ۵ پرداخت، JOIN ممکن است برای یک سفارش ۵۰ ردیف بسازد. در این حالت بارگذاری دسته‌ای بهتر است.

```ts
const rows = await orders.createQueryBuilder('o')
  .leftJoin('o.customer', 'c')
  .select(['o.id AS id', 'c.name AS customer'])
  .where('o.status = :s', { s: 'paid' })
  .getRawMany()
```

**کلیدواژه‌ها** n+1 n plus one lazy eager join querybuilder تعداد کوئری

## 022. How do you reserve the last item safely in a TypeORM transaction? ★

تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟

> اگر موجودی را بخوانم و بعد کم کنم، دو خریدار ممکن است هر دو عدد یک را ببینند. شرط stock > 0 را داخل خود UPDATE می‌گذارم. فقط اگر یک ردیف تغییر کرد، با همان manager رزرو را می‌سازم تا خطای درج، کاهش موجودی را هم برگرداند.

در PostgreSQL با موجودی ۱ و دو درخواست هم‌زمان، باید یک رزرو و موجودی صفر بماند. اگر درج رزرو شکست خورد، کاهش موجودی هم برمی‌گردد. requestId قید یکتا دارد تا تکرار همان درخواست دوباره اثر نگذارد.

```ts
await ds.transaction(async em => {
  const r = await em.createQueryBuilder().update(Product)
    .set({ stock: () => 'stock - 1' })
    .where('id = :id AND stock > 0', { id }).execute()
  if (r.affected !== 1) throw new Error('sold out')
  await em.insert(Reservation, { productId: id, requestId })
})
```

**کلیدواژه‌ها** transaction entitymanager race condition overselling خرید همزمان rollback

## 023. When do you use migrate dev, migrate deploy or db push in Prisma? ★

در Prisma فرق migrate dev و deploy و db push چیست؟

> در توسعه با migrate dev تغییر مدل را به فایل migration تبدیل می‌کنم. فایل را بازبینی و همراه کد commit می‌کنم. در انتشار، migrate deploy فقط تغییرات معوق را اجرا می‌کند. db push برای نمونه‌سازی سریع مناسب است چون تاریخچهٔ migration نمی‌سازد.

برای اضافه کردن sku یکتا، ابتدا داده‌های تکراری را پیدا می‌کنم و SQL تولیدی را بازبینی می‌کنم. فایل migration را با کد commit می‌کنم. تولید Prisma Client را در build جداگانه انجام می‌دهم.

```bash
npx prisma migrate dev --name add_sku --create-only
# Review migration.sql, then apply in development
npx prisma migrate dev
npx prisma generate
# Release job
npx prisma migrate deploy
```

**کلیدواژه‌ها** پریزما پریسما shadow database drift schema prisma migration

## 024. When should you use optimistic or pessimistic locking? ★

قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟

> برای ویرایش پروفایل احتمال تعارض کم است. در UPDATE نسخهٔ قبلی را شرط می‌گذارم و اگر ردیفی تغییر نکرد به کاربر خبر می‌دهم. این حالت خوش‌بینانه است. وقتی برای تصمیم‌گیری باید چند مقدار را بخوانم و همان لحظه تغییر بدهم، در یک تراکنش کوتاه قفل بدبینانه می‌گیرم.

دو کاربر نسخهٔ ۷ را باز کرده‌اند. اولی به ۸ می‌رساند، دومی صفر ردیف می‌گیرد و باید داده را تازه کند. داشتن ستون version به‌تنهایی جای شرط UPDATE را نمی‌گیرد.

```sql
UPDATE profile SET name = $1, version = version + 1
WHERE id = $2 AND version = $3 RETURNING version;
```

**کلیدواژه‌ها** optimistic pessimistic locking version conflict lost update قفل همزمانی

## 025. How do migration:create, migration:generate and rollback work?

فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟

> وقتی SQL خاصی مثل اصلاح داده می‌خواهم از migration:create برای فایل خالی استفاده می‌کنم. generate خودش از اختلاف مدل و دیتابیس SQL می‌سازد. revert فقط down آخرین migration اجراشده را صدا می‌زند، پس باید از قبل بدانم برگشت چه بلایی سر داده می‌آورد.

اگر تغییر نام به DROP و ADD تبدیل شده، قبل از اجرا SQL را اصلاح می‌کنم. بعد از انتشار روی چند محیط، اصلاح را با migration جدید می‌دهم. down دادهٔ حذف‌شده را خودکار برنمی‌گرداند.

```bash
npx typeorm migration:create ./src/migrations/BackfillOrders
```

**کلیدواژه‌ها** manual up down revert rollback بازگشت حذف ستون

## 026. Why is TypeORM synchronize risky in production?

چرا synchronize در تولید خطر دارد؟

> نمی‌خواهم هر بار که برنامه بالا می‌آید از روی Entity دربارهٔ تغییر جدول تولید تصمیم بگیرد. برای مثال ممکن است تغییر نام ستون، حذف و ایجاد مجدد تشخیص داده شود. با migration می‌توانم SQL و نحوهٔ انتقال داده را قبل از اجرا بررسی کنم.

مثلاً در تغییر نام phone به mobile، حذف و ساخت مجدد ستون می‌تواند شماره‌ها را از بین ببرد. ابتدا snapshot قابل بازیابی و تست ارتقا روی کپی داده لازم است.

**کلیدواژه‌ها** auto sync schema data loss همگام سازی

## 027. When do you need a TypeORM QueryRunner?

چه وقت QueryRunner لازم است؟

> وقتی کنترل شروع، پایان و اتصال تراکنش دست خودم باشد QueryRunner می‌گیرم. اگر یکی از عملیات شکست خورد rollback می‌کنم و در finally اتصال را پس می‌دهم. برای کار معمولی همان callback تراکنش خواناتر است.

برای عملیات ساده callback تراکنش کوتاه‌تر است. در این مثال دو درج باید با هم موفق شوند. فراموشی release می‌تواند pool را تمام کند.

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

**کلیدواژه‌ها** connect startTransaction commitTransaction release rollbackTransaction کانکشن

## 028. Which side of a one-to-many relation owns the foreign key?

رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟

> کلید خارجی روی Item است. هر قلم با ManyToOne به یک سفارش اشاره می‌کند. سمت OneToMany در Order کمک می‌کند از روی سفارش به اقلامش برسیم.

وقتی رابطهٔ چندبه‌چند از محصول به سفارش تعداد و قیمت زمان خرید دارد، OrderItem را Entity مستقل می‌گیرم تا تغییر قیمت فردا فاکتور دیروز را عوض نکند.

**کلیدواژه‌ها** OneToMany ManyToOne ManyToMany JoinColumn مالک رابطه foreign key

## 029. How does an ORM cascade differ from ON DELETE CASCADE?

تفاوت cascade در ORM و ON DELETE CASCADE چیست؟

> اگر با SQL مستقیم والد را حذف کنیم، ON DELETE CASCADE در خود دیتابیس اجرا می‌شود. cascade در ORM به عملیاتی وابسته است که ORM روی موجودیت‌ها و روابطشان انجام می‌دهد. این فرق در حذف نرم مهم است چون معمولاً فقط تاریخ حذف را UPDATE می‌کنیم.

برای سطرهای سبد خرید حذف وابسته منطقی است، برای اسناد مالی معمولاً محدودیت حذف می‌گذارم. soft delete معمولاً UPDATE است و قاعدهٔ حذف فیزیکی را فعال نمی‌کند.

**کلیدواژه‌ها** آبشاری حذف orphan relation soft delete

## 030. When should you use QueryBuilder or raw SQL?

چه وقت به‌جای متدهای ORM از SQL یا QueryBuilder استفاده می‌کنید؟

> برای ثبت و خواندن ساده Repository کافی است. اگر گزارش سه محصول پرفروش هر دسته را بخواهم، جمع و رتبه‌بندی را در SQL انجام می‌دهم. کشیدن همهٔ فروش‌ها به Node برای این گزارش، هم شبکه را درگیر می‌کند هم حافظه را.

پارامترها را bind می‌کنم، نام ستون مرتب‌سازی را از فهرست مجاز برمی‌دارم و plan را روی حجم واقعی بررسی می‌کنم. SQL را در لایهٔ دسترسی داده نگه می‌دارم.

**کلیدواژه‌ها** raw sql repository active record data mapper group by گزارش

## 031. How would you choose between TypeORM and Prisma for NestJS?

TypeORM یا Prisma را برای پروژهٔ Nest چطور انتخاب می‌کنید؟

> اگر پروژه روی Entity و QueryBuilder بنا شده، برای تغییر به Prisma باید دلیل روشنی داشته باشم. در پروژهٔ جدید یک گزارش پیچیده، یک تراکنش هم‌زمان و یک تغییر schema را با هر دو امتحان می‌کنم. کیفیت SQL و راحتی نگهداری برای تیم از کوتاهی کد مهم‌تر است.

قبل از تصمیم، گزارش فروش، رزرو هم‌زمان و migration بدون توقف را با هر دو نمونه‌سازی می‌کنم. SQL تولیدی، زمان پاسخ، کنترل تراکنش و هزینهٔ نگهداری را مقایسه می‌کنم.

**کلیدواژه‌ها** انتخاب orm entity type safety prisma client data mapper

## 032. How do you make dependent writes atomic in Prisma?

چطور چند تغییر وابسته را در Prisma اتمیک می‌کنید؟

> برای ساخت سفارش و اقلامش nested write کافی است. اگر باید اول ببینم UPDATE موجودی چند ردیف را تغییر داده و بعد تصمیم بگیرم، از interactive transaction استفاده می‌کنم. تمام کوئری‌ها باید با همان tx اجرا شوند.

اگر موجودی صفر باشد خطا کل عملیات را برمی‌گرداند. فراخوانی شبکه به درگاه را داخل تراکنش طولانی نگه نمی‌دارم.

```ts
await prisma.$transaction(async tx => {
  const r = await tx.product.updateMany({
    where: { id, stock: { gt: 0 } }, data: { stock: { decrement: 1 } }
  })
  if (!r.count) throw new Error('sold out')
  await tx.reservation.create({ data: { productId: id, requestId } })
})
```

**کلیدواژه‌ها** nested writes interactive transaction $transaction prisma rollback

## 153. How do you recover from a Prisma migration blocked by duplicate emails?

وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟

> ابتدا مرحلهٔ شکست و تغییرات واقعاً اعمال‌شده را با migration و schema مقایسه می‌کنم. تکراری‌ها را با قاعدهٔ کسب‌وکار رفع می‌کنم. سپس یا مراحل ناقص را برمی‌گردانم و دوباره اجرا می‌کنم یا تغییرات را دستی تا وضعیت مطلوب کامل می‌کنم.

در Prisma، گزینهٔ --rolled-back در migrate resolve تاریخچه را برای اجرای دوباره اصلاح می‌کند و خودش DDL را برنمی‌گرداند. --applied فقط پس از تطبیق کامل ساختار مناسب است. در مثال زیر قبل از ایجاد UNIQUE، برای هر ایمیل چندحسابی مالک معتبر تعیین می‌شود. بعد از اصلاح، نتیجهٔ کوئری باید خالی باشد.

```sql
SELECT email,COUNT(*) FROM users WHERE email IS NOT NULL
GROUP BY email HAVING COUNT(*)>1;
```

**کلیدواژه‌ها** prisma failure unique migration hotfix failed rollback خطای مهاجرت

## 236. TypeORM persistence — Does create write to the database?

**Scenario** برای ساخت کاربر، ساخت شیء در حافظه، درج اولیه و ویرایش ایمیل سه عملیات جدا هستند.

آیا متد create در TypeORM چیزی در دیتابیس ثبت می‌کند؟

> خیر. repository.create نمونهٔ Entity می‌سازد و برای ثبت به عملیات ذخیره نیاز دارد.

## 237. TypeORM persistence — When does save update a row?

متد save چه زمانی ردیف موجود را Update می‌کند؟

> اگر شناسه به رکورد موجود برسد تغییر را ذخیره می‌کند، در غیر این صورت امکان درج دارد.

## 238. TypeORM persistence — Why use insert for imports?

چرا برای واردات داده از insert استفاده می‌کنیم؟

> برای درج مستقیم دسته‌ای، هزینهٔ بررسی وضعیت و ذخیرهٔ گراف کامل را کم می‌کند.

## 239. TypeORM persistence — What does update return?

متد update در TypeORM چه چیزی برمی‌گرداند؟

> نتیجهٔ عملیات مانند تعداد سطر تغییرکرده را می‌دهد. برای دادهٔ کامل از خواندن یا RETURNING پشتیبانی‌شده استفاده می‌کنم.

## 240. TypeORM persistence — What does preload do?

متد preload چه کاری انجام می‌دهد؟

> با شناسه موجودیت را می‌خواند و مقادیر ارسالی را روی آن می‌نشاند. برای شناسهٔ ناموجود undefined می‌دهد.

## 241. Partial updates — How does save handle undefined?

**Scenario** در PATCH پروفایل، نبود photo یعنی حفظ تصویر و null یعنی پاک کردن آن.

وقتی فیلد undefined باشد save چه رفتاری دارد؟

> در save اگر photo مقدار undefined داشته باشد، TypeORM معمولاً به ستون عکس دست نمی‌زند. برای پاک کردن عکس باید صریحاً null بدهیم و ستون هم آن را بپذیرد.

## 242. Partial updates — How do you clear a nullable column?

چطور مقدار ستون Nullable را خالی کنیم؟

> صریحاً null می‌فرستم و nullable بودن ستون و مجوز تغییر را بررسی می‌کنم.

## 243. Partial updates — Should DTOs be passed straight to save?

آیا DTO را مستقیماً به save بدهیم؟

> فقط فیلدهای مجاز را نگاشت می‌کنم تا نقش یا مالکیت با بدنهٔ ورودی تغییر نکند.

## 244. Partial updates — How do you query SQL NULL?

چطور در TypeORM شرط SQL NULL را بنویسیم؟

> در FindOptions از IsNull استفاده می‌کنم تا شرط IS NULL صریح باشد.

## 245. Partial updates — Why reject missing filter IDs?

چرا باید شناسه خالی در فیلتر را رد کنیم؟

> شرط نامعتبر ممکن است با تنظیمات برخی نسخه‌ها نادیده گرفته شود و دامنهٔ خواندن یا تغییر وسیع شود.

## 246. Repository boundaries — Repository or EntityManager?

**Scenario** پرداخت و سفارش در یک تراکنش‌اند ولی جدول گزارش در اتصال جدا قرار دارد.

فرق Repository و EntityManager در TypeORM چیست؟

> Repository برای یک مدل است. مدیر امکان کار با چند مدل در زمینهٔ یکسان را می‌دهد.

## 247. Repository boundaries — How do you obtain a transactional repository?

چطور Repository مخصوص یک تراکنش را بگیریم؟

> از em.getRepository داخل callback همان تراکنش استفاده می‌کنم.

## 248. Repository boundaries — Can a global repository join implicitly?

آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟

> Repository تزریق‌شده لزوماً روی اتصال تراکنش جاری نیست. اگر ذخیره باید با بقیهٔ کار برگردد، Repository را از همان EntityManager داخل callback می‌گیرم.

## 249. Repository boundaries — Can one local transaction span two DataSources?

آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟

> عموماً خیر. برای مقصد مستقل از Outbox و تطبیق نتیجه استفاده می‌کنم.

## 250. Repository boundaries — Why share a DataSource per process?

چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟

> هر نمونه ممکن است pool جدا بسازد. مقداردهی در هر درخواست ظرفیت اتصال را هدر می‌دهد.

## 251. Relation loading — What is lazy loading?

**Scenario** صفحهٔ ۵۰ محصول فقط نام دسته را می‌خواهد ولی هر محصول صد نظر دارد.

Lazy Loading چیست؟

> رابطه هنگام دسترسی بارگذاری می‌شود. await جدا داخل حلقه می‌تواند تعداد کوئری را خطی کند.

## 252. Relation loading — Does QueryBuilder load eager relations automatically?

آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟

> در TypeORM برای QueryBuilder رابطهٔ لازم را با join صریح انتخاب می‌کنم.

## 253. Relation loading — When is a query load strategy preferable?

چه زمانی بارگذاری رابطه با Query جدا بهتر است؟

> وقتی چند مجموعهٔ فرزند سطرهای join را ضرب می‌کنند، کوئری‌های جدا حجم تکرار را کم می‌کنند.

## 254. Relation loading — leftJoin or leftJoinAndSelect?

تفاوت leftJoin و leftJoinAndSelect چیست؟

> اگر فقط می‌خواهم بر اساس مشتری سفارش‌ها را فیلتر کنم leftJoin کافی است. وقتی خود مشخصات مشتری را هم در خروجی لازم دارم leftJoinAndSelect به کار می‌آید.

## 255. Relation loading — How do you avoid loading whole customers?

چطور فقط فیلدهای لازم Customer را بخوانیم؟

> شناسه یا ستون لازم را با projection محدود می‌گیرم و از سریال‌سازی کل گراف پرهیز می‌کنم.

## 256. Relation ownership — Where does JoinTable belong?

**Scenario** هر دانشجو در چند درس با تاریخ ثبت‌نام، نمره و وضعیت مستقل عضو است.

JoinTable روی کدام سمت رابطه تعریف می‌شود؟

> در ManyToMany ساده فقط سمت مالک جدول واسط را با JoinTable معرفی می‌کند.

## 257. Relation ownership — When does a junction need an entity?

چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟

> وقتی خود رابطه داده یا چرخهٔ عمر دارد، Enrollment را با دو ManyToOne مدل می‌کنم.

## 258. Relation ownership — How do you block duplicate enrollments?

چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟

> روی ترکیب دانشجو، درس و دوره قید یکتا می‌گذارم تا رقابت دو درخواست هم کنترل شود.

## 259. Relation ownership — Which side owns a one-to-one relation?

کدام سمت رابطه OneToOne مالک کلید خارجی است؟

> سمتی که JoinColumn و کلید خارجی را نگه می‌دارد. یکتایی کلید را هم بررسی می‌کنم.

## 260. Relation ownership — How do you link IDs without fetching a large collection?

چطور فقط با ID رابطه را ثبت کنیم، بدون خواندن کل مجموعه؟

> با RelationQueryBuilder شناسه‌ها را به رابطه اضافه یا از آن حذف می‌کنم.

## 261. Soft deletion — How does DeleteDateColumn work?

**Scenario** کاربر حذف‌شده باید از فهرست پنهان شود ولی فاکتورهای تاریخی‌اش باقی بمانند.

DeleteDateColumn چه کاری انجام می‌دهد؟

> زمان حذف منطقی را نگه می‌دارد و خواندن معمول TypeORM رکورد حذف‌شده را کنار می‌گذارد.

## 262. Soft deletion — How do admins include deleted rows?

مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟

> با مجوز مناسب از withDeleted استفاده می‌کنم و محدودیت tenant را همچنان نگه می‌دارم.

## 263. Soft deletion — How do you restore a record?

چطور رکورد Soft Delete شده را برگردانیم؟

> پس از بررسی تعارض یکتایی از restore با شناسهٔ محدود به مالک استفاده می‌کنم.

## 264. Soft deletion — Can a deleted email be reused?

آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟

> در PostgreSQL با ایندکس یکتای جزئی روی ایمیل رکوردهای فعال می‌توان اجازه داد.

## 265. Soft deletion — Does soft delete erase personal data?

آیا Soft Delete داده شخصی را واقعاً پاک می‌کند؟

> خیر. داده در جدول باقی می‌ماند و پاک‌سازی واقعی به سیاست جداگانه نیاز دارد.

## 266. Schema migrations — Why inspect generated SQL?

**Scenario** ستون نام خانوادگی به دو فیلد تفکیک شده و تا هفتهٔ بعد دو نسخهٔ API فعال‌اند.

چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟

> تغییر نام ممکن است حذف و ایجاد دیده شود و مقادیر قبلی را از بین ببرد.

## 267. Schema migrations — How do old and new writers coexist?

چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟

> تا پایان گذار هر دو نمایش را هماهنگ می‌کنم و نتیجه را با خواندن مقایسه‌ای می‌سنجم.

## 268. Schema migrations — How do you resume a backfill?

چطور Backfill نیمه‌کاره را ادامه دهیم؟

> دسته‌های کوچک با ترتیب کلید پایدار، شرط پردازش‌نشده و checkpoint ثبت‌شده می‌گیرم.

## 269. Schema migrations — What makes a down migration unsafe?

چه زمانی Migration برگشتی یا down خطرناک است؟

> اگر تبدیل اطلاعات را از دست بدهد برگشت ساختار به معنی بازیابی داده نیست.

## 270. Schema migrations — How do you test an upgrade path?

چطور مسیر ارتقای Schema را تست کنیم؟

> از schema نسخهٔ قبلی با دادهٔ نماینده شروع و سازگاری هر دو نسخه و تعداد مقادیر منتقل‌شده را کنترل می‌کنم.

## 271. Migration deployment — How do you serialize migration execution?

**Scenario** چهار Pod هم‌زمان بالا می‌آیند ولی ساخت ایندکس روی جدول بزرگ باید فقط یک بار اتفاق بیفتد.

چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟

> یک مرحلهٔ انتشار با مالک مشخص و قفل هماهنگی دیتابیس می‌گذارم تا دو pipeline هم‌زمان اجرا نشوند.

## 272. Migration deployment — Why can migration discovery fail after build?

چرا بعد از Build ممکن است Migration پیدا نشود؟

> مسیر به src و فایل ts اشاره دارد ولی تصویر تولید فقط dist و js دارد.

## 273. Migration deployment — How do you list pending migrations?

چطور Migrationهای اجرا نشده را ببینیم؟

> migration:show را با DataSource همان محیط اجرا و با تاریخچهٔ ثبت‌شده مقایسه می‌کنم.

## 274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?

چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟

> در PostgreSQL این دستور داخل بلوک تراکنش مجاز نیست. آن migration را با حالت تراکنش سازگار جدا می‌کنم.

## 275. Migration deployment — What if concurrent index creation fails?

اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟

> وجود ایندکس نامعتبر، علت شکست و قفل را بررسی و پس از اصلاح بازسازی کنترل‌شده انجام می‌دهم.

## 276. QueryBuilder — What happens when where is called twice?

**Scenario** گزارش درآمد باید فقط سفارش‌های پرداخت‌شدهٔ همان شرکت با مجموع بیشتر از حد مشخص را نمایش دهد.

اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟

> فراخوانی دوم در TypeORM شرط قبلی را جایگزین می‌کند. برای افزودن شرط از andWhere استفاده می‌کنم.

## 277. QueryBuilder — Why group OR clauses with Brackets?

چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟

> تا شرط شرکت روی هر دو شاخه برقرار بماند و یک OR دامنهٔ دسترسی را گسترش ندهد.

## 278. QueryBuilder — Why use unique parameter names?

چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟

> مقداردهی دوبارهٔ نام یکسان می‌تواند پارامتر قبلی را بازنویسی کند.

## 279. QueryBuilder — When should you use having?

چه زمانی از having استفاده می‌کنیم؟

> برای شرط روی نتیجهٔ تجمیع مثل SUM بعد از گروه‌بندی. فیلتر سطرها را در WHERE می‌گذارم.

## 280. QueryBuilder — How do you inspect generated SQL?

چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟

> از getQueryAndParameters می‌گیرم و با مقادیر غیرحساس plan اجرا را بررسی می‌کنم.

## 281. ORM pagination — Why can LIMIT on joined rows produce too few parents?

**Scenario** صفحهٔ دوم باید ۲۰ سفارش یکتا برگرداند حتی اگر سفارش اول ۴۰ قلم داشته باشد.

چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟

> اگر سفارش اول ۴۰ قلم داشته باشد، LIMIT 20 روی ردیف‌های JOIN ممکن است فقط نصف اقلام همان یک سفارش را بدهد. برای ۲۰ سفارش واقعی اول شناسهٔ والدها را صفحه‌بندی می‌کنم.

## 282. ORM pagination — How do you paginate parents first?

چطور اول Entityهای والد را صفحه‌بندی کنیم؟

> شناسهٔ والدها را با ترتیب قطعی صفحه‌بندی و سپس جزئیات همان شناسه‌ها را دسته‌ای می‌گیرم.

## 283. ORM pagination — Why can count disagree with results?

چرا count ممکن است با تعداد نتایج متفاوت باشد؟

> اتصال یک‌به‌چند شمار ردیف را زیاد می‌کند. تعریف شمارش را روی شناسهٔ متمایز والد می‌گذارم.

## 284. ORM pagination — How do you preserve order after an IN query?

چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟

> ترتیب IN تضمین نیست. با ترتیب صریح SQL یا نگاشت به ترتیب شناسه‌های صفحه بازسازی می‌کنم.

## 285. ORM pagination — When can you skip total count?

چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟

> برای پیمایش ادامه‌دار یک ردیف بیشتر می‌خوانم و فقط وجود صفحهٔ بعد را برمی‌گردانم.

## 286. Concurrent writes — Why prefer an upsert to find then insert?

**Scenario** دو job واردات یک SKU را با نسخه‌های ۸ و ۹ تقریباً هم‌زمان می‌فرستند.

چرا Upsert از Find و بعد Insert مناسب‌تر است؟

> قید یکتا و دستور اتمیک درج یا تغییر، فاصلهٔ رقابتی میان خواندن و نوشتن را حذف می‌کند.

## 287. Concurrent writes — Does upsert prevent stale updates?

آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟

> خیر. نسخهٔ ورودی باید در شرط تغییر بزرگ‌تر از نسخهٔ ذخیره‌شده باشد.

## 288. Concurrent writes — How do you increment safely?

چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟

> از افزایش مستقیم در دیتابیس به‌جای خواندن و جمع در حافظه استفاده می‌کنم.

## 289. Concurrent writes — When should you use NOWAIT?

چه زمانی از NOWAIT برای قفل استفاده کنیم؟

> اگر انتظار برای قفل از مهلت درخواست بیشتر است، سریع تعارض می‌دهم تا تصمیم با فراخواننده باشد.

## 290. Concurrent writes — When is SKIP LOCKED appropriate?

چه زمانی SKIP LOCKED مناسب است؟

> برای تقسیم کار میان workerها مناسب است. برای گزارش کامل، حذف ردیف‌های قفل‌شده نتیجه را ناقص می‌کند.

## 291. Prisma reads — What does select control?

**Scenario** فهرست کاربران فقط شناسه، نام و تعداد سفارش فعال را می‌خواهد.

پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟

> اگر فقط نام و شناسه لازم باشد با select همان دو فیلد را می‌گیرم. در نتیجه اطلاعات اضافی مثل ایمیل مشتری حتی از دیتابیس خارج نمی‌شود.

## 292. Prisma reads — What does include add?

include در Prisma چه فیلدهایی را اضافه می‌کند؟

> رابطه‌های انتخابی را کنار فیلدهای معمول مدل می‌آورد و لزوماً یک JOIN واحد نیست.

## 293. Prisma reads — Can select and include share the same level?

آیا select و include در یک سطح قابل ترکیب‌اند؟

> خیر. از select تو‌در‌تو برای انتخاب هم‌زمان فیلدها و رابطه استفاده می‌کنم.

## 294. Prisma reads — How do you return a relation count?

چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟

> با _count روی رابطه و در صورت نیاز شرط فیلتر شمارش می‌گیرم.

## 295. Prisma reads — findFirst or findUnique?

تفاوت findFirst و findUnique چیست؟

> شناسه یا کلید یکتا را با findUnique و اولین تطابق غیر یکتا را با findFirst و ترتیب صریح می‌گیرم.

## 296. Prisma filters — What does some mean?

**Scenario** می‌خواهیم کاربرانی را پیدا کنیم که دست‌کم یک سفارش دارند و هیچ سفارش پرداخت‌نشده‌ای ندارند.

some در فیلتر Relation پریزما چه معنی دارد؟

> حداقل یک رکورد مرتبط باید شرط را داشته باشد. some با شرط خالی وجود رابطه را می‌سنجد.

## 297. Prisma filters — What does none mean?

none در فیلتر Relation چه کاری انجام می‌دهد؟

> هیچ رکورد مرتبطی نباید شرط را برآورده کند. برای نبود سفارش باز کاربرد دارد.

## 298. Prisma filters — Why can every match an empty relation?

چرا every روی یک Relation خالی هم صادق است؟

> وقتی هیچ عضو ناقضی وجود ندارد شرط همگانی درست است. برای الزام وجود، some را اضافه می‌کنم.

## 299. Prisma filters — How do you filter a to-one relation?

چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟

> با is یا isNot روی فیلدهای مدل مرتبط یا وضعیت null آن شرط می‌گذارم.

## 300. Prisma filters — Does filtering included children filter parents?

آیا فیلتر Relation در include روی والدها هم اثر دارد؟

> خیر. شرط والد را در where اصلی روی رابطه هم می‌گذارم تا والد نامرتبط حذف شود.

## 301. Prisma writes — What does connect require?

**Scenario** مقاله هم نویسندهٔ موجود دارد و هم برچسب‌هایی که ممکن است هنوز ساخته نشده باشند.

connect در Prisma به چه چیزی نیاز دارد؟

> یک شناسهٔ یکتا برای رکورد موجود. نبود رکورد باعث شکست اتصال می‌شود.

## 302. Prisma writes — What is connectOrCreate?

connectOrCreate چیست؟

> با کلید یکتا رکورد موجود را وصل یا نمونهٔ تازه می‌سازد. تعارض هم‌زمان را مدیریت می‌کنم.

## 303. Prisma writes — How does disconnect differ from delete?

تفاوت disconnect و delete در Prisma چیست؟

> با disconnect برچسب از مقاله جدا می‌شود و خود برچسب برای مقاله‌های دیگر باقی می‌ماند. delete به سراغ خود رکورد می‌رود و ممکن است به خاطر رابطه‌های دیگر مجاز نباشد.

## 304. Prisma writes — Why use nested writes for generated IDs?

چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟

> شناسهٔ والد تازه به فرزندان می‌رسد و در شکست هر مرحله کل عملیات برمی‌گردد.

## 305. Prisma writes — When is a transaction array sufficient?

چه زمانی آرایه عملیات در transaction پریزما کافی است؟

> وقتی عملیات مستقل‌اند ولی باید با هم موفق شوند، آرایهٔ تراکنش مناسب است. اگر شناسهٔ تولیدشده در مرحلهٔ اول را لازم دارم، سراغ nested write یا callback تراکنش می‌روم.

## 306. Prisma failures — How do you handle P2002?

**Scenario** در ثبت‌نام هم‌زمان، دو درخواست ایمیل یکسان می‌فرستند و یکی در قید یکتا شکست می‌خورد.

با خطای P2002 در Prisma چه کنیم؟

> نام قید را تشخیص می‌دهم و تعارض یکتایی را به خطای دامنه مثل ایمیل تکراری تبدیل می‌کنم.

## 307. Prisma failures — What does P2003 indicate?

خطای P2003 چه معنی دارد؟

> قید خارجی نقض شده است. وجود والد یا وابستگی مانع حذف را بررسی می‌کنم.

## 308. Prisma failures — How do you handle P2025?

خطای P2025 را چطور مدیریت کنیم؟

> رکورد لازم برای عملیات یافت نشده است. بسته به قرارداد خطای نبود منبع یا حذف تکراری موفق می‌دهم.

## 309. Prisma failures — When should P2034 be retried?

چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟

> برای تعارض نوشتن یا بن‌بست، کل تراکنش قابل تکرار را با تأخیر و سقف تلاش اجرا می‌کنم.

## 310. Prisma failures — What does a pool timeout suggest?

خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

> زمان انتظار اتصال زیاد شده است. تعداد clientها، طول تراکنش و بار دیتابیس را بررسی می‌کنم.

## 311. ORM lifecycle — Entity listener or subscriber?

**Scenario** ثبت کاربر باید سابقهٔ تغییر بسازد حتی اگر عملیات از API، واردات دسته‌ای یا ابزار نگهداری انجام شود.

تفاوت Entity Listener و Subscriber چیست؟

> listener به رفتار همان Entity نزدیک است. subscriber برای واکنش مشترک به رویدادهای چند موجودیت مناسب است.

## 312. ORM lifecycle — Do ORM hooks cover direct SQL?

آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟

> خیر. برای الزام همگانی از قید یا trigger دیتابیس یا کنترل تمام مسیرهای نوشتن استفاده می‌کنم.

## 313. ORM lifecycle — Why avoid external calls in hooks?

چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟

> ممکن است پس از ارسال، تراکنش rollback شود. درخواست خارجی را در Outbox همان تراکنش می‌نویسم.

## 314. ORM lifecycle — How should a subscriber access the transaction?

Subscriber چطور از همان تراکنش استفاده کند؟

> از manager یا queryRunner همان event استفاده می‌کنم تا عملیات جداگانه commit نشود.

## 315. ORM lifecycle — Why can bulk updates lack entity fields?

چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟

> دستور مستقیم فقط تغییرات جزئی را می‌داند و لزوماً نمونهٔ کامل قبلی را بارگذاری نمی‌کند.

## 316. Mapping and types — Why can decimal arrive as a string?

**Scenario** در سرویس مالی، مبلغ دقیق، شناسهٔ ۶۴ بیتی و زمان سررسید محلی از PostgreSQL وارد Node می‌شوند.

چرا نوع decimal ممکن است به شکل string برگردد؟

> درایور ممکن است برای جلوگیری از افت دقت رشته برگرداند. تبدیل را با نوع اعشاری دقیق انجام می‌دهم.

## 317. Mapping and types — How do you expose bigint IDs in JSON?

چطور ID از نوع bigint را در JSON ارسال کنیم؟

> در مرز API شناسه را رشته می‌کنم تا هم سریال‌سازی و هم دقت کلاینت حفظ شود.

## 318. Mapping and types — How do you store an absolute timestamp?

چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟

> برای لحظهٔ واقعی از timestamptz استفاده و نمایش را به منطقهٔ کاربر تبدیل می‌کنم.

## 319. Mapping and types — How do you model recurring local times?

چطور زمان محلی تکرارشونده را مدل کنیم؟

> ساعت محلی و شناسهٔ منطقه را جدا نگه می‌دارم تا تغییر ساعت رسمی قابل محاسبه باشد.

## 320. Mapping and types — Where should a value transformer live?

Value Transformer را کجای مدل تعریف کنیم؟

> اگر ستون مبلغ از DB به صورت رشته برمی‌گردد ولی برنامه با نوع Decimal کار می‌کند، تبدیل را کنار تعریف ستون می‌گذارم. بعد هم مقدار تهی، صفر و یک عدد بزرگ را ذخیره می‌کنم و دوباره می‌خوانم تا مطمئن شوم دقت عوض نشده است.

---

مثال مستند · [Prisma Migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/patching-and-hotfixing)

برای مطالعهٔ بیشتر · [TypeORM CLI](https://typeorm.io/docs/using-cli/) · [Migrations](https://typeorm.io/docs/migrations/executing/) · [Transactions](https://typeorm.io/docs/advanced-topics/transactions/) · [Prisma Migrate](https://www.prisma.io/docs/orm/v6/prisma-migrate/workflows/development-and-production) · [Prisma errors](https://www.prisma.io/docs/orm/reference/error-reference)

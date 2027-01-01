------------------------nestjs-------------------------------------
Performance و Scalability

فرض کنید یک NestJS API در شرایط پرترافیک با افزایش Response Time و مصرف RAM مواجه شده است. چطور مشکل را بررسی می‌کنید؟ چه راهکارهایی برای بهبود Performance، مدیریت Concurrency، Caching و مقیاس‌پذیری ارائه می‌دهید؟

Microservices و Message Broker

در معماری Microservice، ارتباط NestJS با RabbitMQ یا Kafka چگونه انجام می‌شود؟ تفاوت Request-Response و Event-Based Communication چیست؟ اگر مصرف‌کننده یک پیام را چند بار دریافت کند، چطور از اجرای تکراری عملیات جلوگیری می‌کنید؟

Database Transactions

در NestJS با TypeORM چطور یک Transaction مدیریت می‌کنید؟ اگر چند Repository در یک عملیات تجاری مشارکت داشته باشند، چطور مطمئن می‌شوید همه عملیات در یک Transaction اجرا می‌شوند؟

Custom Decorator

Custom Decorator در NestJS چیست و چطور کار می‌کند؟ تفاوت Method Decorator، Parameter Decorator و Class Decorator چیست؟ یک مثال کاربردی از createParamDecorator توضیح دهید.

مثال Roles بسیار خوب بود.

اما یک اشتباه مفهومی داری:

گفتی دکوراتور به‌تنهایی مجوز را اعمال می‌کند.

دکوراتور مجوز را اعمال نمی‌کند؛ فقط Metadata را ثبت می‌کند.

این Guard است که Metadata را می‌خواند و تصمیم می‌گیرد درخواست مجاز است یا خیر.

همچنین تفاوت Method، Class و Parameter Decorator را توضیح ندادی.

۱. Dependency Injection

در NestJS مکانیزم Dependency Injection چگونه کار می‌کند؟ تفاوت Provider، Service و Module چیست؟ اگر دو Module به یک Service نیاز داشته باشند، چطور آن را به‌درستی به اشتراک می‌گذاریم؟

۲. Lifecycle درخواست

چرخه اجرای یک HTTP Request در NestJS را از لحظه ورود درخواست تا ارسال Response توضیح دهید. ترتیب اجرای Middleware، Guard، Interceptor، Pipe و Exception Filter چگونه است؟

۳. Scope در Provider

تفاوت DEFAULT، REQUEST و TRANSIENT در Provider Scope چیست؟ استفاده نادرست از Request Scope چه تأثیری روی Performance برنامه دارد؟

۴. Exception Handling

سیستم مدیریت خطا در NestJS چگونه کار می‌کند؟ تفاوت Exception Filter با Interceptor چیست؟ چطور یک ساختار استاندارد برای مدیریت خطاهای تمام سرویس‌ها طراحی می‌کنید؟

اینجا عملاً فقط تعریف Exception Filter را نوشتی.

انتظار داشتم توضیح بدهی:

- Exception Filter چطور با @Catch() کار می‌کند؟
- HttpException چه تفاوتی با Error معمولی دارد؟
- چطور Global Exception Filter تعریف می‌کنی؟
- چطور خطاهای مختلف را به Response استاندارد تبدیل می‌کنی؟
- چرا نباید اطلاعات داخلی سیستم را در Response برگردانی؟

۵. Middleware vs Guard vs Interceptor

چه زمانی از Middleware، چه زمانی از Guard و چه زمانی از Interceptor استفاده می‌کنید؟ برای Authentication، Authorization، Logging و Transform کردن Response کدام را انتخاب می‌کنید و چرا؟

۶. Module Architecture

در یک پروژه بزرگ با چندین Domain مثل User، Payment و Order، چطور Moduleها را طراحی می‌کنید؟ تفاوت imports، providers، exports و forwardRef چیست؟ چه زمانی استفاده از forwardRef نشانه مشکل معماری است؟

10. forwardRef
    imports
    providers
    exports

## یه سری مفاهیم در اینجا هست نیاز به صورت تکی در لیست باشد و توضیح داده شود

---

---------------------------javascript------------------------------------------

Event loop
Call stack
heap
async/await
Type Coercion

Execution Context
lexcical environment
promise/all race ,..
اینا حتما نکی باشد
Memory Management in js

git
Working Directory
Git Objects: Blobو Commitو Tag

HEAD
Branch
— Git Hash
Reset
revert
Cherry-pick

- pick
- reword
- edit
- squash
- fixup
- drop

Force Push
Git Bisect
Git Workflow
Commit Strategy
یک سوال برای استراتژی بزاری برای یک پروژه واقعی
Hooks
Subtree
Git Submodule

اینا رو هم اضافه کن
۰ سؤال مهم Git با پاسخ مهندسی
۱. معماری داخلی Git چگونه کار می‌کند؟
Git برای مدیریت تغییرات از سه فضای اصلی استفاده می‌کند:

1. Working Directory: محل فایل‌هایی که Developer روی آن‌ها کار می‌کند.
2. Staging Area (Index): محلی که تغییرات انتخاب‌شده برای Commit بعدی آماده می‌شوند.
3. Repository: محل نگهداری Objectها و تاریخچه Git.
   وقتی فایلی را تغییر می‌دهیم، ابتدا فقط Working Directory تغییر می‌کند. با اجرای git add محتوای آماده‌شده به‌عنوان یک Blob در Object Database ذخیره می‌شود و Index به آن اشاره می‌کند.

در نهایت با git commit یک Commit Object ساخته می‌شود که به Tree مربوط به وضعیت فایل‌ها و Commit والد اشاره دارد.

مثال:

فرض کنید سه فایل تغییر کرده‌اند ولی فقط می‌خواهیم یکی از آن‌ها وارد Commit شود:
git add src/user.service.ts
git commit -m "fix: update user validation"

از دید مهندسی، Staging Area کمک می‌کند تغییرات را به واحدهای منطقی و مستقل تقسیم کنیم.

از دید Technical Lead، این موضوع برای داشتن Commitهای قابل بررسی، قابل بازگشت و قابل عیب‌یابی اهمیت دارد.
۲. چهار نوع Git Object چیست و چه ارتباطی با یکدیگر دارند؟
Git چهار نوع Object اصلی دارد:

Blob

محتوای فایل را نگهداری می‌کند و اطلاعات نام فایل یا مسیر را ندارد.

Tree

ساختار دایرکتوری را نگهداری می‌کند و شامل نام فایل‌ها، مجوزها و ارجاع به Blob یا Treeهای دیگر است.

Commit

به یک Tree، Commitهای والد و اطلاعاتی مثل نویسنده و پیام Commit اشاره می‌کند.

Tag

برای نام‌گذاری و مشخص کردن یک نسخه یا نقطه مشخص در تاریخچه استفاده می‌شود. Annotated Tag خودش یک Git Object مستقل است.

ارتباط این Objectها:
Commit Object
اطلاعات Commit و ارجاع به Tree
Tree Object
ساختار فایل‌ها و دایرکتوری‌ها
Blob
محتوای فایل

Tree
زیرشاخه دایرکتوری

Git مبتنی بر Snapshot است، نه ذخیره ساده Diff بین Commitها. یعنی هر Commit وضعیت کامل پروژه را توصیف می‌کند؛ البته Objectهای یکسان مجدداً ذخیره نمی‌شوند و Git از محتواهای تکراری استفاده مجدد می‌کند.

از دید معماری، این مدل باعث می‌شود تاریخچه Git قابل اعتماد، قابل مقایسه و قابل بازیابی باشد.
۳. تفاوت HEAD، Branch و Detached HEAD چیست؟
HEAD یک Reference است که وضعیت فعلی Checkout را مشخص می‌کند.

در حالت معمول HEAD به یک Branch اشاره می‌کند و Branch نیز به آخرین Commit خود اشاره دارد.

مثلاً:
HEAD
|
v
main
|
v
Commit C

Branch یک Reference قابل جابه‌جایی است که با ایجاد Commit جدید به Commit جدید اشاره می‌کند.

اما در Detached HEAD مستقیماً روی یک Commit قرار داریم، نه روی یک Branch.

مثلاً:
git checkout a1b2c3d

اگر در این وضعیت Commit ایجاد کنیم، Commit ساخته می‌شود اما هیچ Branch معمولی به‌صورت خودکار به آن اشاره نمی‌کند.

برای جلوگیری از گم شدن Reference آن:
git switch -c feature/recovered-work

از دید Technical Lead، Detached HEAD برای بررسی نسخه‌های قدیمی یا اجرای تست روی Commit مشخص کاربرد دارد؛ اما برای توسعه مستمر بهتر است یک Branch ایجاد شود.
۴. Git چگونه از Hash برای شناسایی Objectها استفاده می‌کند؟
Git برای هر Object براساس محتوای آن یک شناسه Hash تولید می‌کند.

در ساختار Object، Hash صرفاً از محتوای خام فایل ساخته نمی‌شود؛ Header شامل نوع Object و اندازه محتوا نیز در محاسبه دخیل است.

به‌صورت مفهومی:
blob <size>\0<content>

سپس این داده Hash می‌شود.

Git به‌صورت سنتی از SHA-1 استفاده می‌کند و امکان استفاده از SHA-256 نیز در Repositoryهای جدید وجود دارد.

چرا Hash مهم است؟

- شناسایی یکتای Objectها در ساختار Git
- تشخیص تغییر محتوا
- جلوگیری از ذخیره مجدد Objectهای یکسان
- بررسی صحت و یکپارچگی داده‌ها
  اگر حتی یک کاراکتر از محتوای فایل تغییر کند، Hash آن معمولاً کاملاً متفاوت خواهد شد.

از دید مهندسی، این مکانیزم پایه‌ای برای Content Addressable Storage است.

نکته مدیریتی: نباید SHA-1 را به‌عنوان یک مکانیزم امنیتی رمزنگاری مطلق در نظر گرفت؛ Git برای مقابله با ضعف‌های آن تدابیر دیگری هم دارد.
۵. تفاوت Git Merge و Git Rebase چیست؟
هر دو برای ترکیب تغییرات Branchها استفاده می‌شوند، اما روش کار متفاوتی دارند.

Merge

تاریخچه دو Branch را ترکیب می‌کند و در صورت نیاز یک Merge Commit می‌سازد.
git switch main
git merge feature/payment

مزیت آن حفظ تاریخچه واقعی همکاری و مشخص بودن نقطه ادغام است.

Rebase

Commitهای یک Branch را روی مبنای جدید دوباره اعمال می‌کند.
git switch feature/payment
git rebase main

در این فرآیند Commitهای جدیدی با شناسه‌های جدید ساخته می‌شوند.
تصمیم مهندسی
شرایط انتخاب
مرتب کردن Branch شخصی Rebase
ترکیب تاریخچه تیمی Merge
Branch مشترک با چند Developer معمولاً Merge
حذف Commitهای اضافی قبل از PR Interactive Rebase
حفظ تاریخچه واقعی ادغام Merge Commit
از دید Technical Lead، مهم‌ترین اصل این است که تاریخچه Branch مشترک را بدون هماهنگی بازنویسی نکنیم.

Rebase تاریخچه تمیزتری ایجاد می‌کند، اما اگر روی Branch مشترک انجام شود می‌تواند برای سایر Developerها مشکل ایجاد کند.
۶. Git چگونه Merge Conflict را تشخیص می‌دهد و چگونه آن را حل می‌کنیم؟
Git هنگام Merge معمولاً از الگوریتم سه‌طرفه استفاده می‌کند:

- Base: آخرین Commit مشترک
- Ours: وضعیت Branch فعلی
- Theirs: وضعیت Branch ورودی
  اگر تغییرات دو Branch با یکدیگر ناسازگار باشند، Git نمی‌تواند به‌صورت خودکار نتیجه نهایی را مشخص کند.

مثلاً دو Developer یک منطق تخفیف را تغییر داده‌اند:
// Branch A
if (discount > 20) {
applyDiscount();
}

// Branch B
if (discount >= 20) {
applyDiscount();
}

Git ممکن است برای تعیین منطق نهایی نیازمند تصمیم Developer باشد.

ابتدا فایل‌های دارای Conflict را پیدا می‌کنیم:
git diff --name-only --diff-filter=U

سپس فایل‌ها را اصلاح می‌کنیم و بعد:
git add .
git commit

در Merge، تفاوت Ours و Theirs به ترتیب Branch فعلی و Branch ورودی است.
تصمیم Technical Lead
Conflict صرفاً یک مشکل Git نیست؛ گاهی نشان‌دهنده وابستگی زیاد ماژول‌ها یا تداخل مسئولیت تیم‌هاست.

برای کاهش آن:

- PRهای کوچک‌تر داشته باشیم.
- مالکیت فایل‌ها و ماژول‌ها مشخص باشد.
- Branchها عمر کوتاه‌تری داشته باشند.
- Integration به‌صورت مستمر انجام شود.
  ۷. تفاوت Git Reset، Revert و Restore چیست؟
  این سه دستور کاربردهای متفاوتی دارند.

Reset

برای جابه‌جایی HEAD و تغییر وضعیت Index و Working Directory استفاده می‌شود.

سه حالت اصلی دارد:
دستور HEAD Index Working Directory
Soft تغییر حفظ حفظ
Mixed تغییر بازنشانی حفظ
Hard تغییر بازنشانی بازنشانی
مثال:
git reset --soft HEAD~1

Commit آخر حذف می‌شود اما تغییرات آن برای Commit مجدد در Stage باقی می‌مانند.

Revert

یک Commit جدید ایجاد می‌کند که اثر تغییرات Commit قبلی را معکوس می‌کند.
git revert <commit-hash>

Restore

برای برگرداندن محتوای فایل‌ها استفاده می‌شود.
git restore src/app.ts

تصمیم مدیریتی
اگر Commit اشتباه وارد Main یا Production شده باشد، معمولاً Revert انتخاب امن‌تری است؛ چون تاریخچه را بازنویسی نمی‌کند.

Reset بیشتر برای اصلاح تاریخچه شخصی و محلی کاربرد دارد.
۸. Git Reflog چیست و چگونه می‌توان Commitهای ازدست‌رفته را بازیابی کرد؟
Git Reflog تاریخچه تغییر Referenceهای محلی را نگهداری می‌کند.

برخلاف git log که تاریخچه Commitهای قابل دسترس از Referenceهای فعلی را نشان می‌دهد، Reflog تغییرات قبلی HEAD و Referenceها را هم ثبت می‌کند.

فرض کنید اشتباهاً اجرا کرده‌ایم:
git reset --hard HEAD~3

سه Commit قبلی دیگر در تاریخچه عادی Branch دیده نمی‌شوند.

ابتدا Reflog را بررسی می‌کنیم:
git reflog

خروجی فرضی:
a1b2c3d HEAD@{0}: reset: moving to HEAD~3
e4f5g6h HEAD@{1}: commit: add payment service

برای بازیابی:
git branch recovery e4f5g6h

یا اگر مطمئن باشیم می‌خواهیم Branch فعلی را برگردانیم:
git reset --hard e4f5g6h

نکته مهم این است که Reflog محلی است و دائمی نیست؛ اطلاعات آن ممکن است بعد از انقضای زمان نگهداری و Garbage Collection از بین برود.

از دید مدیریت تیم، Reflog ابزار Recovery است، نه جایگزین Backup یا سیاست صحیح مدیریت Branch.
۹. تفاوت Git Fetch، Pull و Remote Tracking Branch چیست؟
در Git سه مفهوم مهم داریم:

Local Branch

شاخه‌ای که در Repository محلی وجود دارد.

Remote Branch

شاخه‌ای که در Repository راه دور وجود دارد.

Remote Tracking Branch

یک Reference محلی که آخرین وضعیت شناخته‌شده از Branch راه دور را نگهداری می‌کند.

مثلاً:
main
origin/main

main شاخه محلی است و origin/main وضعیت شناخته‌شده از Branch راه دور.

Fetch

اطلاعات جدید را از Remote دریافت می‌کند و Remote Tracking Branchها را به‌روزرسانی می‌کند، اما Branch فعلی را ادغام نمی‌کند.
git fetch origin

Pull

در حالت معمول ابتدا Fetch انجام می‌دهد و سپس تغییرات را با Branch فعلی ترکیب می‌کند.
git pull

این ترکیب بسته به تنظیمات می‌تواند Merge یا Rebase باشد.
تصمیم مهندسی
در کار تیمی، قبل از عملیات حساس بهتر است ابتدا Fetch کنیم و وضعیت تاریخچه را بررسی کنیم.
git fetch origin
git log --oneline --graph --all

این کار کنترل بیشتری نسبت به Pull مستقیم می‌دهد.
۱۰. Git Force Push چیست و چرا خطرناک است؟
وقتی تاریخچه یک Branch را با Rebase یا Reset تغییر می‌دهیم، ممکن است تاریخچه محلی با Remote متفاوت شود.

در این حالت Git ممکن است Push را رد کند.

دو روش وجود دارد:

Force Push
git push --force

این دستور می‌تواند Reference راه دور را بدون بررسی اینکه دیگران تغییر جدیدی Push کرده‌اند، بازنویسی کند.

Force With Lease
git push --force-with-lease

این دستور قبل از بازنویسی بررسی می‌کند که Reference راه دور هنوز با مقدار مورد انتظار مطابقت داشته باشد.
سناریوی واقعی
فرض کنید Developer اول Branch را Fetch کرده است.

Developer دوم یک Commit جدید روی Remote Push می‌کند.

Developer اول تاریخچه محلی را Rebase کرده و سپس Force Push می‌زند.

اگر از Force Push استفاده کند، ممکن است Commit جدید Developer دوم از تاریخچه Branch حذف شود.

اما Force With Lease در شرایط معمول این تغییر غیرمنتظره را تشخیص می‌دهد و Push را رد می‌کند.
تصمیم Technical Lead
برای مدیریت این ریسک:

- روی Main و Release Branch دسترسی مستقیم Push را محدود می‌کنیم.
- Branch Protection فعال می‌کنیم.
- تغییرات از طریق PR انجام می‌شوند.
- Force Push روی Branchهای حساس ممنوع می‌شود.
- برای Branchهای شخصی، Force With Lease را به‌عنوان روش امن‌تر ترجیح می‌دهیم.

-------------------------------system design--------------------------------------
Load Balancing
سؤال ۲ — Load Balancing

یک سیستم با چندین Instance از Backend داریم. درخواست‌ها باید بین Instanceها توزیع شوند.

- Load Balancer چگونه کار می‌کند؟
- تفاوت Round Robin و Least Connections چیست؟
- اگر یکی از Instanceها از دسترس خارج شود چه اتفاقی باید بیفتد؟

Database Scaling
سؤال ۳ — Database Scaling

یک دیتابیس PostgreSQL داریم که با افزایش کاربران، تعداد درخواست‌های خواندن و نوشتن آن بسیار زیاد شده است.

چه راهکارهایی برای افزایش ظرفیت دیتابیس پیشنهاد می‌دهید؟

درباره موارد زیر توضیح دهید:

- Indexing
- Read Replica
- Sharding
- Partitioning
- Connection Pooling

سؤال ۴ — Caching Strategy

یک API داریم که اطلاعات نسبتاً ثابتی را با تعداد درخواست بالا برمی‌گرداند.

چطور از Redis برای کاهش فشار روی دیتابیس استفاده می‌کنید؟

تفاوت Cache Aside، Write Through و Write Behind چیست؟ مشکل Cache Invalidation را چگونه مدیریت می‌کنید؟

Distributed Systems
سؤال ۶ — CAP Theorem

قضیه CAP را توضیح دهید.

در یک سیستم توزیع‌شده، تفاوت Consistency، Availability و Partition Tolerance چیست؟

فرض کنید بین دو دیتاسنتر ارتباط قطع شده است. چه تصمیمی درباره اولویت Consistency و Availability می‌گیرید؟

جداگانه باشد
Availability
Consistency،
Partition Tolerance

سؤال ۷ — Message Queue

فرض کنید یک سیستم ثبت سفارش داریم که بعد از ثبت سفارش باید عملیات پرداخت، ارسال پیامک و اطلاع‌رسانی انجام شود.

چرا استفاده از Message Broker مثل RabbitMQ یا Kafka می‌تواند مناسب باشد؟

- تفاوت Message Queue و Event Streaming چیست؟
- اگر Consumer از کار بیفتد چه می‌شود؟
- چگونه از پردازش تکراری پیام جلوگیری می‌کنید؟
- Dead Letter Queue چیست؟

جدا باشد
Orchestration
Choreography
Saga Pattern

---

Idempotency جدا باشد
فرض کنید کاربر درخواست پرداخت ارسال می‌کند، پرداخت در سرویس بانکی موفق می‌شود اما پاسخ به دلیل Timeout به کلاینت نمی‌رسد.

کاربر دوباره درخواست پرداخت ارسال می‌کند.

چطور از پرداخت تکراری جلوگیری می‌کنید؟

## Idempotency Key چیست و در چه لایه‌ای باید پیاده‌سازی شود؟

اینا جدا باشند
۲۰ مفهوم مهم System Design
۱. Scalability — مقیاس‌پذیری
توانایی سیستم برای مدیریت افزایش بار و تعداد کاربران بدون افت شدید عملکرد.

- Vertical Scaling: افزایش CPU و RAM یک ماشین.
- Horizontal Scaling: اضافه کردن Instanceهای بیشتر.
  ۲. High Availability — دسترس‌پذیری بالا
  توانایی سیستم برای ارائه سرویس حتی هنگام خرابی بخشی از زیرساخت.

مفاهیم مرتبط:

- Redundancy
- Failover
- Health Check
- Load Balancing
  ۳. Fault Tolerance — تحمل خطا
  توانایی سیستم برای ادامه فعالیت در زمان خرابی یک یا چند مؤلفه.

مثلاً اگر یک سرویس پرداخت از دسترس خارج شد، سیستم سفارش نباید کاملاً متوقف شود.
۴. Load Balancing — توزیع بار
توزیع درخواست‌ها بین چندین سرور برای جلوگیری از فشار بیش از حد روی یک Instance.

الگوریتم‌ها:

- Round Robin
- Least Connections
- Weighted Round Robin
- Consistent Hashing
  ۵. Caching — کش
  ذخیره موقت داده‌های پرتکرار برای کاهش فشار روی دیتابیس و کاهش زمان پاسخ.

مفاهیم مهم:

- Cache Aside
- Write Through
- Write Behind
- TTL
- Cache Invalidation
- Cache Stampede
  ۶. Database Replication — تکثیر دیتابیس
  نگهداری نسخه‌های مشابه داده در چند دیتابیس برای افزایش دسترس‌پذیری و ظرفیت خواندن.
- Primary-Replica
- Multi-Primary
- Synchronous Replication
- Asynchronous Replication
  ۷. Database Sharding — تقسیم دیتابیس
  تقسیم داده‌ها بین چند دیتابیس یا Node برای توزیع بار ذخیره‌سازی و پردازش.

روش‌های تقسیم:

- Range Based
- Hash Based
- Directory Based
  ۸. Database Partitioning — پارتیشن‌بندی
  تقسیم یک جدول بزرگ به بخش‌های کوچک‌تر با حفظ ساختار منطقی آن جدول.

مثلاً تقسیم جدول تراکنش‌ها براساس ماه یا سال.
۹. CAP Theorem
در زمان Network Partition، سیستم توزیع‌شده نمی‌تواند هم‌زمان تضمین کامل Consistency و Availability را حفظ کند.

سه مفهوم:

- Consistency
- Availability
- Partition Tolerance
  ۱۰. Eventual Consistency
  مدلی که در آن تغییرات داده ممکن است بلافاصله در تمام Nodeها دیده نشوند، اما در صورت توقف تغییرات و برقراری ارتباط، نسخه‌ها همگرا می‌شوند.

مثلاً Read Replica ممکن است با تأخیر تغییرات Primary را دریافت کند.
۱۱. Message Broker
واسطی برای انتقال پیام بین سرویس‌ها بدون نیاز به ارتباط مستقیم و هم‌زمان آن‌ها.

ابزارهای معروف:

- RabbitMQ
- Apache Kafka
- NATS
  مفاهیم مرتبط:
- Producer
- Consumer
- Queue
- Topic
- Acknowledgment
  ۱۲. Event-Driven Architecture
  معماری‌ای که در آن سرویس‌ها با تولید و مصرف Event به تغییرات یکدیگر واکنش نشان می‌دهند.

مثلاً پس از ثبت سفارش، رویداد OrderCreated منتشر می‌شود و سرویس‌های پرداخت و اطلاع‌رسانی آن را مصرف می‌کنند.
۱۳. Saga Pattern
الگویی برای مدیریت تراکنش‌های توزیع‌شده بین چند سرویس مستقل.

هر سرویس تراکنش محلی خودش را انجام می‌دهد و در صورت شکست، عملیات جبرانی اجرا می‌شود.

دو روش:

- Choreography
- Orchestration
  ۱۴. Idempotency
  تضمین اینکه اجرای چندباره یک عملیات با یک شناسه منطقی، اثر تجاری تکراری ایجاد نکند.

مثلاً ارسال مجدد درخواست پرداخت نباید باعث پرداخت دوباره شود.
۱۵. Distributed Lock
قفل‌گذاری بین چند Instance مستقل برای جلوگیری از اجرای هم‌زمان عملیات متعارض.

مثلاً دو Worker نباید هم‌زمان یک موجودی مشخص را رزرو کنند.

ابزارهای مرتبط:

- Redis
- ZooKeeper
- etcd
  ۱۶. Rate Limiting
  محدود کردن تعداد درخواست‌های مجاز در یک بازه زمانی برای جلوگیری از سوءاستفاده و فشار بیش از حد.

الگوریتم‌ها:

- Fixed Window
- Sliding Window
- Token Bucket
- Leaky Bucket
  ۱۷. Circuit Breaker
  جلوگیری از ارسال درخواست‌های مکرر به سرویسی که دچار اختلال شده است.

سه وضعیت اصلی:

- Closed: درخواست‌ها عبور می‌کنند.
- Open: درخواست‌ها متوقف می‌شوند.
- Half Open: تعدادی درخواست آزمایشی ارسال می‌شوند.
  ۱۸. API Gateway
  نقطه ورودی مشترک برای مدیریت ارتباط کلاینت با سرویس‌های Backend.

مسئولیت‌های معمول:

- Authentication
- Rate Limiting
- Routing
- Logging
- Request Transformation
  ۱۹. Observability
  توانایی درک وضعیت داخلی سیستم از طریق خروجی‌ها و داده‌های عملیاتی.

سه ستون اصلی:

- Logs: چه اتفاقی افتاده؟
- Metrics: چه مقدار و با چه روندی اتفاق افتاده؟
- Traces: درخواست در کدام سرویس‌ها حرکت کرده و کجا زمان صرف کرده؟
  ابزارهای معروف: Prometheus، Grafana، Jaeger و OpenTelemetry.
  ۲۰. Backpressure
  مکانیزمی برای کنترل فشار ورودی زمانی که یک سرویس یا Consumer توان پردازش تمام درخواست‌ها را ندارد.

مثلاً اگر Consumer فقط ۱۰۰ پیام در ثانیه پردازش می‌کند ولی Producer هزار پیام در ثانیه می‌فرستد، باید جریان ورودی کنترل شود.

راهکارها:

- Queue Buffering
- Rate Limiting
- Consumer Scaling
- Load Shedding
  اولویت یادگیری برای Technical Lead
  همه این مفاهیم اهمیت یکسانی ندارند. من برای تسلط مهندسی، این ترتیب را پیشنهاد می‌کنم:
  سطح اول — پایه معماری
  اولویت بالا

1. Scalability
2. High Availability
3. Load Balancing
4. Caching
5. Database Replication
6. Database Sharding
   سطح دوم — سیستم‌های توزیع‌شده
   مهم
7. CAP Theorem
8. Eventual Consistency
9. Message Broker
10. Event-Driven Architecture
11. Saga Pattern
12. Idempotency

سطح سوم — مهندسی سیستم‌های پرترافیک
پیشرفته 13. Distributed Lock 14. Rate Limiting 15. Circuit Breaker 16. API Gateway 17. Backpressure 18. Observability 19. Database Partitioning 20. Fault Tolerance

-------------------Security------------------------------------
Encryption
Hashing
Encoding
Base64
و تفاوت هر 4 تا

SQL Injectionپ

3. حمله SQL Injection چگونه اتفاق می‌افتد؟

4. حمله XSS چیست و چه انواعی دارد؟

تفاوت Stored XSS، Reflected XSS و DOM-based XSS چیست؟ در یک اپلیکیشن React یا Next.js چطور با آن مقابله می‌کنید؟

Session-based Authentication 6. JWT چگونه کار می‌کند و چه تفاوتی با Session-based Authentication دارد؟

7. تفاوت Access Token و Refresh Token چیست؟

RBAC
ABAC
ACL 8. تفاوت RBAC، ABAC و ACL چیست؟

Principle of Least Privileg 9. Principle of Least Privilege چیست؟

10. چرا ذخیره پسورد به‌صورت Hash ساده مانند SHA256 ناامن است؟

Broken Access Control

12. Rate Limiting چیست و چه تفاوتی با Throttling دارد؟
    Rate Limiting
    Throttling

13. CORS چیست و آیا مکانیزم امنیتی برای جلوگیری از حملات سمت سرور محسوب می‌شود؟

تفاوت CORS با Same-Origin Policy چیست؟ چرا فعال کردن Access-Control-Allow-Origin: \* همیشه راهکار مناسبی نیست؟

SSRF 14. حمله SSRF چیست؟

فرض کنید Backend شما یک API دریافت می‌کند که در آن کاربر می‌تواند URL وارد کند و Backend محتوای آن را دریافت می‌کند. مهاجم چطور می‌تواند از این قابلیت سوءاستفاده کند و چه راهکارهایی دارید؟

15. TLS چگونه از اطلاعات در حال انتقال محافظت می‌کند؟

تفاوت TLS و HTTPS چیست؟ TLS چه تضمینی درباره محرمانگی، یکپارچگی و هویت سرور ارائه می‌دهد؟
بخش چهارم: امن

16. حمله Man-in-the-Middle چیست؟

مهاجم چگونه می‌تواند بین Client و Server قرار بگیرد؟ نقش Certificate، CA و Certificate Validation در جلوگیری از آن چیست؟

17. Secrets Management چیست؟

چرا قرار دادن API Key، Database Password و Private Key در Environment Variable یا Git Repository می‌تواند خطرناک باشد؟ چه راهکار معماری پیشنهاد می‌دهید؟

18. اگر یکی از سرویس‌های داخلی شما در Kubernetes مورد نفوذ قرار بگیرد، چطور از گسترش حمله به سایر سرویس‌ها جلوگیری می‌کنید؟

در پاسخ به موارد زیر توجه کنید:

- Network Policies
- Service Account
- RBAC
- Secret Management
- Pod Security
- Service-to-Service Authentication

19. تفاوت Vulnerability، Threat و Risk چیست؟

فرض کنید یک API دارای آسیب‌پذیری SQL Injection است. این سه مفهوم را در قالب یک سناریوی واقعی توضیح دهید و بگویید چطور ریسک را اولویت‌بندی می‌کنید.

20. فرض کنید یک مهاجم به یک حساب کاربری عادی دسترسی پیدا کرده است.

به‌عنوان Technical Team Lead، چه اقداماتی برای جلوگیری از تبدیل این دسترسی محدود به نفوذ گسترده در سیستم انجام می‌دهید؟

در پاسخ به موارد زیر توجه کنید:

- Defense in Depth
- Zero Trust
- Audit Logging
- Incident Response
- Network Segmentation
- Privilege Escalation

در ادامه ۱۰ سؤال مهم امنیت در سطح Senior Backend Engineer و Technical Team Lead را همراه با پاسخ‌های مهندسی و مثال‌های کاربردی می‌دهم.

پاسخ‌ها نه در حد تعریف کتابی هستند و نه بیش از حد طولانی؛ برای مصاحبه فنی مناسب‌اند.
۱۰ سؤال امنیت با پاسخ تشریحی

1. Authentication و Authorization چه تفاوتی دارند؟
   Answer:

Authentication فرایند احراز هویت است؛ یعنی سیستم بررسی می‌کند کاربر واقعاً چه کسی است.

Authorization فرایند تعیین سطح دسترسی کاربر است؛ یعنی بعد از شناسایی کاربر مشخص می‌کنیم اجازه انجام چه عملیاتی را دارد.

مثلاً در یک سامانه مدیریت اسناد:

- Authentication: کاربر با نام کاربری و رمز عبور وارد سیستم می‌شود.
- Authorization: سیستم بررسی می‌کند آیا این کاربر اجازه مشاهده، ویرایش یا امضای سند را دارد یا خیر.
  این دو مفهوم مستقل هستند. احراز هویت موفق به معنی مجاز بودن برای دسترسی به تمام منابع نیست.

نکته مهندسی: احراز هویت معمولاً در لایه امنیتی انجام می‌شود، اما Authorization باید متناسب با منبع و عملیات در Backend نیز بررسی شود، نه صرفاً در Frontend. 2. تفاوت Encryption، Hashing و Encoding چیست؟
Answer:

این سه مفهوم اهداف متفاوتی دارند:

Encryption (رمزنگاری):

تبدیل داده قابل خواندن به داده غیرقابل خواندن با استفاده از کلید رمزنگاری است. با داشتن کلید مناسب می‌توان داده را بازیابی کرد.

مثال: AES برای رمزنگاری اطلاعات محرمانه.

Hashing (هش کردن):

تبدیل داده به یک خروجی با طول مشخص است که عملاً نباید امکان بازیابی ورودی از خروجی وجود داشته باشد.

مثال: Argon2 برای ذخیره امن رمز عبور.

Encoding (کدگذاری):

تبدیل داده به فرمتی دیگر برای انتقال یا ذخیره‌سازی است و هدف امنیتی ندارد.

مثال: Base64.

نکته مهم این است که Base64 رمزنگاری نیست و هر کسی می‌تواند آن را Decode کند.

مثال کاربردی:
کاربرد روش مناسب
ذخیره پسورد Argon2 / bcrypt
رمزنگاری اطلاعات بانکی AES-GCM
انتقال داده باینری در JSON Base64
امضای دیجیتال Digital Signature 3. حمله SQL Injection چیست و چطور از آن جلوگیری می‌کنیم؟
Answer:

SQL Injection زمانی اتفاق می‌افتد که ورودی کنترل‌نشده کاربر به‌صورت مستقیم وارد ساختار Query دیتابیس شود و مهاجم بتواند منطق اجرای SQL را تغییر دهد.

برای مثال فرض کنید Query به شکل زیر ساخته شود:
const query = `  SELECT * FROM users
  WHERE username = '${username}'`;

اگر ورودی کاربر به‌درستی کنترل نشود، مهاجم می‌تواند ساختار Query را دست‌کاری کند.

راهکارهای جلوگیری:

1. استفاده از Parameterized Queries و Prepared Statements.
2. استفاده از ORMهایی مانند TypeORM با Query Parameters.
3. اعتبارسنجی ورودی‌ها.
4. محدود کردن سطح دسترسی Database User.
5. جلوگیری از ساخت Query با String Concatenation.
   مثلاً در TypeORM:
   const user = await repository
   .createQueryBuilder('user')
   .where('user.username = :username', {
   username,
   })
   .getOne();

در این روش مقدار ورودی به‌عنوان پارامتر داده می‌شود، نه بخشی از ساختار SQL.

نکته مهندسی: استفاده از ORM به‌تنهایی تضمین امنیت نیست؛ اگر از Raw Query به شکل ناامن استفاده کنیم همچنان آسیب‌پذیر خواهیم بود. 4. حمله XSS چیست و چه انواعی دارد؟
Answer:

Cross-Site Scripting یا XSS نوعی آسیب‌پذیری است که در آن مهاجم می‌تواند محتوای اسکریپتی مخرب را در مرورگر قربانی اجرا کند.

هدف معمولاً سرقت اطلاعات، دست‌کاری محتوای صفحه یا انجام عملیات به نمایندگی از کاربر است.

سه نوع اصلی دارد:

Stored XSS:

کد مخرب در دیتابیس ذخیره می‌شود و هنگام نمایش به کاربران اجرا می‌شود.

Reflected XSS:

محتوای مخرب از طریق Request ارسال شده و در پاسخ سرور بدون پردازش امن بازتاب داده می‌شود.

DOM-based XSS:

آسیب‌پذیری در منطق JavaScript سمت مرورگر اتفاق می‌افتد؛ مثلاً داده کنترل‌نشده وارد یک DOM Sink خطرناک می‌شود.

راهکارهای جلوگیری:

- استفاده از Context-aware Output Encoding.
- Sanitization برای HTMLهای مجاز.
- استفاده از Content Security Policy یا CSP.
- پرهیز از استفاده ناامن از innerHTML و dangerouslySetInnerHTML.
- اعتبارسنجی داده‌های ورودی.
  در React خروجی معمولی JSX به‌صورت پیش‌فرض Escape می‌شود، اما این موضوع تمام مسیرهای XSS را پوشش نمی‌دهد.

5. حمله CSRF چیست؟
   Answer:

Cross-Site Request Forgery حمله‌ای است که در آن مهاجم کاربر احراز هویت‌شده را فریب می‌دهد تا بدون اطلاع خودش در یک سایت دیگر، درخواستی به سایت موردنظر ارسال کند.

فرض کنید کاربر در سامانه بانکی Login کرده و Session او در Cookie ذخیره شده است.

مهاجم می‌تواند کاربر را به صفحه‌ای هدایت کند که یک درخواست مخرب به سامانه بانکی ارسال می‌کند. مرورگر ممکن است Cookie معتبر کاربر را همراه درخواست بفرستد.

راهکارهای جلوگیری:

1. استفاده از CSRF Token.
2. تنظیم Cookie با SameSite مناسب.
3. بررسی Origin و در صورت نیاز Referer.
4. استفاده از روش‌های مناسب احراز هویت و طراحی صحیح Session.
   نکته مهم:

- HttpOnly مانع دسترسی JavaScript به Cookie می‌شود، اما به‌تنهایی جلوی CSRF را نمی‌گیرد.
- SameSite می‌تواند ارسال Cookie در درخواست‌های Cross-Site را محدود کند.
- CSRF Token به سرور کمک می‌کند درخواست‌های معتبر را از درخواست‌های جعلی تشخیص دهد.

6. JWT چگونه کار می‌کند و چه تفاوتی با Session دارد؟
   Answer:

JWT یک استاندارد برای انتقال اطلاعات یا Claims بین دو طرف است.

ساختار JWT از سه بخش تشکیل شده است:

1. Header
2. Payload
3. Signature
   Payload شامل اطلاعاتی مانند User ID، Role و Expiration Time است.

نکته مهم این است که Payload معمولاً رمزنگاری نشده و فقط Base64URL Encoding شده است؛ بنابراین نباید اطلاعات محرمانه داخل آن قرار دهیم.

Session-based Authentication:

اطلاعات Session در سمت سرور نگهداری می‌شود و معمولاً یک Session ID در Cookie به کلاینت داده می‌شود.

JWT-based Authentication:

اطلاعات لازم برای اعتبارسنجی Token در خود Token قرار دارد و سرور با بررسی Signature و Claims آن را اعتبارسنجی می‌کند.
معیار Session JWT
محل نگهداری وضعیت سرور داخل Token
ابطال فوری نسبتاً ساده نیازمند سازوکار تکمیلی
مقیاس‌پذیری نیازمند مدیریت Session اعتبارسنجی Stateless
حجم درخواست معمولاً کمتر معمولاً بیشتر
مدیریت دسترسی سمت سرور با بررسی Claims و منابع
نکته معماری: JWT همیشه انتخاب بهتری نیست. اگر ابطال فوری دسترسی، کنترل متمرکز Session و مدیریت نشست‌ها اهمیت زیادی داشته باشد، Session-based می‌تواند انتخاب مناسب‌تری باشد. 7. تفاوت Access Token و Refresh Token چیست؟
Answer:

Access Token برای دسترسی به APIها استفاده می‌شود و معمولاً عمر کوتاهی دارد.

Refresh Token برای دریافت Access Token جدید پس از منقضی شدن آن استفاده می‌شود.

مثلاً:

- Access Token: اعتبار ۱۵ دقیقه.
- Refresh Token: اعتبار چند روز یا چند هفته.
  اگر Refresh Token سرقت شود، مهاجم ممکن است بتواند تا زمان ابطال یا انقضای آن Access Token جدید دریافت کند.

راهکارهای امنیتی:

1. ذخیره امن Refresh Token.
2. استفاده از Refresh Token Rotation.
3. نگهداری وضعیت Refresh Token در سمت سرور.
4. امکان Revoke کردن Token.
5. تشخیص استفاده مجدد از Token قدیمی و مشکوک.
6. محدود کردن مدت اعتبار.
   Refresh Token Rotation چیست؟

هر بار که Refresh Token استفاده می‌شود، یک Token جدید صادر شده و Token قبلی باطل می‌شود.

اگر مهاجم و کاربر هر دو از یک Token قدیمی استفاده کنند، سیستم می‌تواند احتمال سرقت را تشخیص دهد و کل Token Family را باطل کند. 8. تفاوت RBAC، ABAC و ACL چیست؟
Answer:

هر سه مدل برای مدیریت Authorization استفاده می‌شوند، اما روش تصمیم‌گیری آن‌ها متفاوت است.

RBAC (Role-Based Access Control):

دسترسی بر اساس Role تعریف می‌شود.

مثلاً:

- Admin: مدیریت کاربران.
- Editor: ویرایش اسناد.
- Viewer: مشاهده اسناد.
  ABAC (Attribute-Based Access Control):

تصمیم دسترسی بر اساس ویژگی‌های کاربر، منبع، عملیات و شرایط محیطی گرفته می‌شود.

مثلاً کاربر فقط زمانی اجازه مشاهده سند را دارد که:

- عضو سازمان مالک سند باشد.
- سند در وضعیت مجاز باشد.
- سطح محرمانگی سند با مجوز کاربر سازگار باشد.
  ACL (Access Control List):

برای هر منبع، لیستی از کاربران یا گروه‌ها و مجوزهای آن‌ها تعریف می‌شود.

مثلاً سند شماره ۱۰۰ فقط برای کاربران A و B قابل مشاهده باشد.

تصمیم معماری:

برای سامانه‌ای مانند مدیریت اسناد، ترکیب RBAC و ABAC معمولاً انتخاب مناسبی است.

RBAC برای مجوزهای کلی و ABAC برای قوانین وابسته به سازمان، مالکیت، وضعیت و ویژگی‌های سند استفاده می‌شود. 9. Principle of Least Privilege چیست؟
Answer:

اصل حداقل سطح دسترسی بیان می‌کند که هر کاربر، سرویس یا پردازش باید فقط به حداقل منابع و مجوزهای موردنیاز برای انجام وظیفه خود دسترسی داشته باشد.

هدف این است که در صورت نفوذ به یک بخش، مهاجم نتواند به‌راحتی به سایر قسمت‌های سیستم دسترسی پیدا کند.

مثال در معماری Backend:

فرض کنید سه سرویس داریم:

- Document Service
- User Service
- Payment Service
  نباید هر سه سرویس با یک Database User دارای دسترسی کامل به تمام دیتابیس‌ها کار کنند.

بهتر است هر سرویس دسترسی محدود و مشخص خودش را داشته باشد.

پیاده‌سازی در سطوح مختلف:

- Database: استفاده از کاربران و مجوزهای محدود.
- API: تعریف Permissionهای مشخص.
- Kubernetes: استفاده از Service Account و RBAC محدود.
- Network: محدود کردن ارتباط سرویس‌ها با Network Policy.
- Cloud: محدود کردن دسترسی به منابع با IAM.
  نکته مدیریتی: حداقل سطح دسترسی باید در طراحی معماری لحاظ شود، نه اینکه بعد از پیاده‌سازی و استقرار به‌عنوان یک اصلاح امنیتی اضافه شود.

10. چرا ذخیره پسورد با SHA256 ناامن است؟
    Answer:

SHA256 یک الگوریتم Hash عمومی و سریع است.

این سرعت برای ذخیره پسورد یک نقطه ضعف محسوب می‌شود؛ چون مهاجم می‌تواند تعداد بسیار زیادی Hash را در زمان کوتاه محاسبه کند و با استفاده از Dictionary Attack یا Brute Force، پسوردهای احتمالی را بررسی کند.

برای ذخیره پسورد بهتر است از الگوریتم‌های اختصاصی Password Hashing استفاده کنیم:

- Argon2id
- bcrypt
- scrypt
  این الگوریتم‌ها امکان تنظیم هزینه محاسباتی و در بعضی موارد مصرف حافظه را دارند تا حدس زدن پسوردها پرهزینه‌تر شود.

Salt چیست؟

یک مقدار تصادفی و منحصربه‌فرد است که به هر پسورد اضافه می‌شود تا حتی اگر دو کاربر پسورد یکسانی داشته باشند، Hash متفاوتی تولید شود.

Pepper چیست؟

یک مقدار محرمانه مشترک است که جدا از دیتابیس نگهداری می‌شود و به فرآیند Hashing اضافه می‌شود.

نکته مهندسی:

برای ذخیره پسورد، Argon2id انتخاب مناسبی است. Salt باید برای هر پسورد منحصربه‌فرد باشد و Pepper در صورت استفاده باید در Secret Manager نگهداری شود، نه کنار Hashهای دیتابیس.
جمع‌بندی مفاهیم مهم
مفهوم چیزی که باید به خاطر بسپاری
Authentication شناسایی هویت
Authorization تعیین مجوز
Encryption محرمانگی و امکان رمزگشایی
Hashing تبدیل یک‌طرفه داده
SQL Injection دست‌کاری ساختار Query
XSS اجرای اسکریپت مخرب در مرورگر
CSRF ارسال درخواست ناخواسته با اعتبار کاربر
JWT انتقال Claims با امضای قابل اعتبارسنجی
RBAC دسترسی بر اساس نقش
ABAC دسترسی بر اساس ویژگی‌ها

----------------------system design-------------------- ----------------------

--------------------------------------------javascript------------------------------
Event Loop و مدل اجرای جاوااسکریپت را تشریح کنید.
پاسخ باید شامل call stack، task queue، microtask queue، ترتیب اجرای Promise و setTimeout، و تأثیر آن بر performance و UI blocking باشد.

Closure را توضیح دهید و بگویید چه زمانی باعث memory leak می‌شود.
پاسخ باید شامل تعریف، مثال کاربردی، نحوه نگهداری scope، تفاوت closure با scope معمولی و راه‌های پیشگیری از نشت حافظه باشد.

تفاوت‌های async/await، Promise و callback را تشریح کنید.
پاسخ باید شامل خوانایی، مدیریت خطا، رفتار در حلقه‌ها، cancellation، و tradeoffهای هر روش باشد.

Prototype و inheritance در جاوااسکریپت چگونه کار می‌کند؟
پاسخ باید شامل prototype chain، Object.create، class syntax، تفاوت inheritance شبیه‌سازی‌شده با زبان‌های OOP و کاربردهای عملی باشد.

مدیریت حافظه و Garbage Collection در جاوااسکریپت را توضیح دهید.
پاسخ باید شامل reachability، reference counting، mark-and-sweep، عوامل ایجاد memory leak و ابزارهای تشخیص مثل Chrome DevTools باشد.

ماژول‌ها در جاوااسکریپت را مقایسه کنید: CommonJS، ES Modules و Dynamic Import.
پاسخ باید شامل نحوه load، synchronous/asynchronous، tree shaking، circular dependency و انتخاب مناسب در Node.js و frontend باشد.

مدل concurrency در Node.js را تشریح کنید.
پاسخ باید شامل single-threaded event loop، non-blocking I/O، worker threads، child processes، backpressure و مواردی که باید از blocking code پرهیز کرد باشد.

چگونه performance یک اپلیکیشن جاوااسکریپتی را تحلیل و بهبود می‌دهید؟
پاسخ باید شامل measurement، long tasks، event loop lag، bundle size، code splitting، virtualization، Web Worker و Core Web Vitals باشد.

ریسک‌های امنیتی رایج در جاوااسکریپت را تشریح کنید.
پاسخ باید شامل XSS، CSRF، prototype pollution، dependency risk، CSP، sanitization، و مدیریت secrets باشد.

یک استراتژی تست برای یک پروژه بزرگ جاوااسکریپتی طراحی و تشریح کنید.
پاسخ باید شامل unit، integration، E2E، contract testing، mocking، coverage، CI/CD و tradeoff بین سرعت و اطمینان باشد.

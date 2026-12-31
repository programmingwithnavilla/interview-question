# NestJS

## 078. How does dependency injection work in NestJS? ★

Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟

> اگر Checkout خودش با new درگاه بانک را بسازد، برای تست هم به همان درگاه وابسته می‌شوم. در Nest فقط وابستگی را در constructor اعلام می‌کنم. Nest از روی token می‌فهمد کدام provider را تحویل بدهد. در تست همان token را به یک درگاه آزمایشی وصل می‌کنم.

چون interface تایپ‌اسکریپت در runtime حذف می‌شود از Symbol مشترک استفاده می‌کنم. در ماژول، provider و Checkout را ثبت می‌کنم. برای مصرف بیرونی token را export و ماژول را import می‌کنم.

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

**کلیدواژه‌ها** DI IoC depency injecttion dependency injection تزریق وابستگی دیپندنسی اینجکشن provider token

## 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters? ★

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

> اول Middleware اجرا می‌شود، بعد Guard، بعد بخش ورودی Interceptor و سپس Pipe. حالا متد Controller اجرا می‌شود. موقع برگشت، Interceptorها به ترتیب عکس اجرا می‌شوند. Filter مرحلهٔ ثابت این مسیر نیست و فقط در صورت باقی ماندن خطای مدیریت‌نشده وارد می‌شود.

مثال POST سفارش را در نظر بگیر. ابتدا requestId می‌سازم، بعد مجوز خرید را می‌سنجم، زمان‌گیری را شروع می‌کنم و سپس DTO را اعتبارسنجی می‌کنم. اگر Guard رد کند Pipe و handler اجرا نمی‌شوند. سرویس در صورت فراخوانی متد کنترلر وارد کار می‌شود.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

**کلیدواژه‌ها** request lifecycle middleware quard guard pip pipe interceptor exception filter ترتیب گارد میدلور میدلویر پایپ لایف سایکل nestjs

## 080. How does NestJS order global, controller and route-level handlers? ★

در کدام سطح Guard و Pipe و Interceptor و Filter اجرا می‌شوند؟

> در مسیر ورود، ترتیب معمول از global به controller و بعد route است. در برگشت Interceptor مربوط به route زودتر تمام می‌شود. برای خطا برعکس از نزدیک‌ترین Filter به متد شروع می‌کنیم. اگر همان‌جا خطا گرفته شد، خودکار به Filter بعدی نمی‌رود.

برای دو interceptor سراسری A و متد B، ترتیب A-in سپس B-in سپس B-out و A-out است. در چند پارامتر، اعمال Pipe پارامتری از آخرین پارامتر به اول شروع می‌شود. استثنای گرفته‌شده در فیلتر محلی خودکار به فیلتر بالاتر نمی‌رود.

**کلیدواژه‌ها** global controller route method parameter order fifo lifo ترتیب اجرای گاردها scope

## 081. When should you use middleware, a guard, a pipe or an interceptor?

چه زمانی Middleware یا Guard یا Pipe یا Interceptor بنویسیم؟

> برای شناسهٔ درخواست Middleware می‌گذارم. برای اینکه چه کسی اجازهٔ اجرای متد را دارد Guard، برای تبدیل و بررسی پارامتر Pipe و برای زمان‌گیری دور اجرای متد Interceptor مناسب است.

برای حذف سفارش، شناسهٔ رهگیری در Middleware، نقش مدیر در Guard، تبدیل id در ParseIntPipe و ثبت مدت پاسخ در Interceptor است. کنترل مالکیت منبع را هم در مسیر کسب‌وکار اعمال می‌کنم.

**کلیدواژه‌ها** executioncontext canactivate next handle transform logging اعتبارسنجی مجوز

## 082. How do singleton, request and transient provider scopes differ?

Scope پیش‌فرض، Request و Transient چه تفاوتی دارند؟

> در حالت پیش‌فرض، مصرف‌کننده‌ها معمولاً یک نمونه از provider ثبت‌شده را شریک می‌شوند. با REQUEST برای هر درخواست نمونه‌ای جدا داریم. با TRANSIENT هر مصرف‌کننده‌ای که آن را تزریق کند نمونهٔ خودش را می‌گیرد.

اگر userId را روی فیلد سرویس singleton ذخیره کنم درخواست‌ها ممکن است دادهٔ هم را ببینند. Request scope می‌تواند در زنجیرهٔ وابستگی به مصرف‌کننده سرایت و هزینهٔ ساخت ایجاد کند.

**کلیدواژه‌ها** singleton lifetime provider scope سینگلتون اسکوپ طول عمر

## 083. When do you use useValue, useClass, useFactory and useExisting?

فرق useValue و useClass و useFactory و useExisting چیست؟

> اگر شیء آماده دارم useValue، اگر می‌خواهم Nest یک کلاس بسازد useClass و اگر ساخت به تنظیمات یا کار async وابسته باشد useFactory می‌گذارم. useExisting یعنی یک نام دیگر برای همان provider قبلی.

برای تست ایمیل useValue، ساخت client بر اساس ConfigService با useFactory و اشتراک همان logger روی دو token با useExisting مناسب است. ثبت مجدد کلاس ممکن است نمونهٔ جدا بسازد.

**کلیدواژه‌ها** custom provider factory async token alias mock

## 084. How do you debug a NestJS dependency resolution error?

خطای Nest can't resolve dependencies را چطور بررسی می‌کنید؟

> از شمارهٔ پارامتری که Nest در خطا داده شروع می‌کنم. معمولاً یا provider در ماژول خودش ثبت نشده، یا export نشده، یا ماژول مصرف‌کننده آن را import نکرده است. اگر پارامتر interface باشد، token زمان اجرا را هم چک می‌کنم.

اگر OrdersService و PaymentsService همدیگر را صدا می‌زنند، هماهنگی را به Checkout منتقل می‌کنم. forwardRef راه‌حل موقت ارجاع چرخه‌ای است و وابستگی مفهومی را از بین نمی‌برد.

**کلیدواژه‌ها** module providers imports exports circular dependency forwardRef ماژول وابستگی حلقوی

## 085. How does ValidationPipe work with DTOs?

ValidationPipe با DTO چه می‌کند؟

> فرض کنیم در فرم ثبت‌نام کسی فیلد isAdmin فرستاده باشد. با whitelist فیلدهای بدون decorator اعتبارسنجی حذف می‌شوند و اگر forbidNonWhitelisted هم فعال باشد درخواست رد می‌شود. transform هم ورودی را به نمونهٔ کلاس DTO تبدیل می‌کند.

برای ثبت‌نام، اگر کاربر isAdmin بفرستد آن را رد می‌کنم و فقط فیلد مجاز را به Entity می‌دهم. DTO باید در runtime موجود باشد. برای تبدیل قطعی id مسیر می‌توان ParseIntPipe گذاشت.

```ts
app.useGlobalPipes(new ValidationPipe({
  transform: true, whitelist: true, forbidNonWhitelisted: true
}))
```

**کلیدواژه‌ها** whitelist forbidnonwhitelisted class validator transform class transformer اعتبار سنجی dto

## 086. How do send and emit differ in NestJS microservices?

تفاوت send و emit در میکروسرویس Nest چیست؟

> اگر برای ادامهٔ کار منتظر جواب هستم، از send و MessagePattern استفاده می‌کنم. Observable خروجی send باید مصرف شود. وقتی فقط خبر می‌دهم سفارش پرداخت شده، emit و EventPattern مناسب‌اند. شروع انتشار به معنی تمام شدن کار مصرف‌کننده نیست.

برای استعلام قیمت از firstValueFrom به همراه timeout استفاده می‌کنم. برای OrderPaid از رویداد استفاده می‌کنم. emit به‌تنهایی تضمین دوام، پردازش موفق یا پیاده‌سازی Outbox نیست.

**کلیدواژه‌ها** clientproxy MessagePattern EventPattern observable rpc event

## 087. How do you shut down a NestJS service gracefully?

چطور هنگام توقف Nest اتصال‌ها را تمیز می‌بندید؟

> اول نمونه را از مسیر ترافیک خارج می‌کنم و به درخواست‌های قبلی فرصت محدود می‌دهم تمام شوند. بعد اتصال‌ها را می‌بندم. برای اینکه Nest با دریافت سیگنال توقف hookهای مربوط را اجرا کند، enableShutdownHooks را فعال می‌کنم.

در worker اگر پیام هنوز commit نشده ACK نمی‌دهم. هنگام راه‌اندازی تست e2e بعد از پایان app.close را صدا می‌زنم تا منابع باز نمانند.

**کلیدواژه‌ها** onModuleDestroy enableShutdownHooks SIGTERM graceful shutdown lifecycle hooks

## 575. Nest modules — What belongs in imports?

**Scenario** ماژول خرید به درگاه پرداخت و تنظیمات بانکی نیاز دارد.

در imports ماژول NestJS چه چیزی قرار می‌گیرد؟

> ماژول‌هایی که provider موردنیاز را صادر می‌کنند.

## 576. Nest modules — What belongs in providers?

پراپرتی providers در Module چه کاری انجام می‌دهد؟

> کلاس‌ها و نگاشت tokenهایی که container در همین ماژول مدیریت می‌کند.

## 577. Nest modules — What belongs in controllers?

در controllers ماژول چه کلاس‌هایی قرار می‌دهیم؟

> کلاس‌های دریافت‌کنندهٔ درخواست که handler مسیرها را تعریف می‌کنند.

## 578. Nest modules — What does exports expose?

exports در Module نست چه چیزی را در اختیار دیگران می‌گذارد؟

> فقط قراردادهای اعلام‌شده را به ماژول واردکننده می‌دهد.

## 579. Nest modules — Why avoid duplicate service registration?

چرا یک Service را در چند ماژول دوباره ثبت نکنیم؟

> ثبت همان کلاس در دو ماژول می‌تواند دو نمونه با وضعیت متفاوت بسازد.

## 580. Dependency injection tokens — What does Injectable declare?

**Scenario** دو بانک یک interface پرداخت را پیاده کرده‌اند.

دکوراتور @Injectable چه کاری انجام می‌دهد؟

> فرادادهٔ لازم برای مدیریت کلاس توسط Nest را فراهم می‌کند. ثبت provider همچنان لازم است.

## 581. Dependency injection tokens — Why does an interface fail as a token?

چرا Interface در TypeScript نمی‌تواند مستقیماً Token تزریق وابستگی باشد؟

> در زمان اجرا حذف می‌شود و container مرجعی برای تشخیص آن ندارد.

## 582. Dependency injection tokens — Can an abstract class be a token?

آیا کلاس Abstract می‌تواند Token تزریق باشد؟

> بله. کلاس انتزاعی برخلاف interface مرجع زمان اجرا دارد.

## 583. Dependency injection tokens — Why import one shared Symbol?

چرا یک Symbol مشترک را Import می‌کنیم؟

> دو Symbol با متن برابر هویت برابر ندارند و تزریق شکست می‌خورد.

## 584. Dependency injection tokens — When should a dependency be Optional?

چه زمانی وابستگی را با Optional علامت بزنیم؟

> وقتی نبود آن رفتار معتبر تعریف‌شده دارد، مانند ثبت متریک اختیاری.

## 585. Async providers — Can useFactory return a promise?

**Scenario** اتصال سرویس قیمت پیش از اولین درخواست باید آماده باشد.

آیا useFactory می‌تواند Promise برگرداند؟

> بله. Nest پیش از ساخت وابستگان منتظر نتیجهٔ provider ناهم‌زمان می‌ماند.

## 586. Async providers — How does inject order matter?

ترتیب inject در useFactory چه اهمیتی دارد؟

> ترتیب tokenهای آرایهٔ inject باید با پارامترهای factory برابر باشد.

## 587. Async providers — Where should credentials come from?

اطلاعات محرمانه اتصال یک Provider را از کجا بگیریم؟

> تنظیمات معتبر محیط اجرا را از سرویس پیکربندی تزریق می‌کنم.

## 588. Async providers — What if initialization fails?

اگر مقداردهی اولیه Provider شکست بخورد چه کنیم؟

> برای وابستگی ضروری راه‌اندازی را متوقف و خطای بدون دادهٔ حساس ثبت می‌کنم.

## 589. Async providers — Who closes a shared client?

چه بخشی اتصال Client مشترک را می‌بندد؟

> provider مالک چرخهٔ عمر در hook خاتمه، اتصال را یک بار می‌بندد.

## 590. Dynamic modules — What does a DynamicModule return?

**Scenario** یک کتابخانهٔ پیامک برای هر محیط نشانی و timeout متفاوت دارد.

DynamicModule در NestJS چه خروجی دارد؟

> کلاس ماژول در فیلد module و فرادادهٔ متغیر مثل providers و exports.

## 591. Dynamic modules — When is register useful?

چه زمانی از register استفاده می‌کنیم؟

> وقتی مصرف‌کننده تنظیم اختصاصی هر ثبت را هنگام import می‌دهد.

## 592. Dynamic modules — What is the forRoot convention?

قرارداد forRoot در NestJS چیست؟

> معمولاً تنظیم مشترک اصلی را یک بار در ریشه می‌سازد. نام یک قرارداد رایج است.

## 593. Dynamic modules — What is forFeature used for?

forFeature چه کاربردی دارد؟

> قابلیت یا tokenهای مربوط به دامنهٔ محلی مثل Repository را ثبت می‌کند.

## 594. Dynamic modules — Why prefer registerAsync for external config?

چرا هنگام دریافت تنظیمات خارجی از registerAsync استفاده می‌کنیم؟

> پیش از ساخت تنظیمات می‌توان از وابستگی‌های تزریقی و مقدار ناهم‌زمان استفاده کرد.

## 595. ModuleRef — When is ModuleRef.get suitable?

**Scenario** یک افزونهٔ گزارش باید فقط هنگام درخواست ساخته شود.

متد ModuleRef.get چه زمانی مناسب است؟

> اگر مثلاً Logger از قبل در ماژول به‌صورت singleton ثبت شده باشد، با ModuleRef.get همان نمونه را می‌گیرم.

## 596. ModuleRef — How does resolve differ?

تفاوت ModuleRef.resolve با get چیست؟

> برای provider وابسته به درخواست، resolve با context همان درخواست نمونهٔ مناسب را می‌سازد یا پیدا می‌کند. get برای چنین providerی کافی نیست.

## 597. ModuleRef — How do two resolutions share a request context?

چطور دو بار Resolve یک Context درخواست مشترک داشته باشند؟

> شناسهٔ context یکسان را به resolve می‌دهم.

## 598. ModuleRef — What does strict false change?

گزینه strict: false در ModuleRef چه کاری انجام می‌دهد؟

> جست‌وجوی token را از محدودهٔ ماژول جاری گسترده‌تر می‌کند و وابستگی پنهان می‌سازد.

## 599. ModuleRef — Why prefer constructor injection by default?

چرا Constructor Injection را روش پیش‌فرض می‌دانیم؟

> نیازهای کلاس در امضا آشکار و جایگزینی در تست آسان‌تر است.

## 600. Request lifecycle — Does the guard see transformed DTO values?

**Scenario** درخواست ساخت سفارش دارای توکن نامعتبر و تعداد کالای منفی است.

آیا Guard مقدارهای تبدیل‌شده DTO را می‌بیند؟

> Guard قبل از Pipe اجرا می‌شود. مثلاً اگر id در URL رشته باشد، Guard نمی‌تواند فرض کند ParseIntPipe قبلاً آن را به عدد تبدیل کرده است.

**Example** در این حالت اگر Guard توکن را نپذیرد، نتیجه باید خطای احراز هویت باشد و اعتبارسنج تعداد کالا اصلاً فراخوانی نشود.

## 601. Request lifecycle — Will an interceptor see a rejected guard?

آیا Interceptor درخواست ردشده توسط Guard را می‌بیند؟

> Interceptor مسیر بعد از تأیید Guard وارد می‌شود و رد زودهنگام را نمی‌بیند.

## 602. Request lifecycle — Can an interceptor catch a pipe error?

آیا Interceptor می‌تواند خطای Pipe را بگیرد؟

> اگر وارد زنجیره شده باشد خطای downstream را با catchError می‌بیند.

## 603. Request lifecycle — What happens if middleware never calls next?

اگر Middleware متد next را صدا نزند چه اتفاقی می‌افتد؟

> اگر خودش هم پاسخ را تمام نکند درخواست معطل می‌ماند.

## 604. Request lifecycle — What does a guard returning false cause?

اگر canActivate در Guard مقدار false برگرداند چه می‌شود؟

> در HTTP معمول Nest دسترسی را با Forbidden رد می‌کند. برای نبود اعتبار می‌توان Unauthorized پرتاب کرد.

## 605. Route metadata — How do you declare a custom roles decorator?

**Scenario** روی کلاس نقش مدیر لازم است ولی یک متد برای حسابرس هم باز است.

چطور Decorator اختصاصی Roles تعریف کنیم؟

> فرادادهٔ نقش را با SetMetadata یا decorator نوع‌دار Reflector ثبت می‌کنم.

## 606. Route metadata — What does getHandler return?

getHandler از ExecutionContext چه چیزی برمی‌گرداند؟

> مرجع تابع handler جاری برای خواندن metadata متد.

## 607. Route metadata — What does getClass return?

getClass از ExecutionContext چه چیزی می‌دهد؟

> کلاس کنترلر جاری برای قواعد سطح کلاس.

## 608. Route metadata — When should getAllAndOverride be used?

getAllAndOverride چه زمانی کاربرد دارد؟

> وقتی سیاست متد باید بر سیاست کلاس مقدم باشد، متد را اول می‌دهم.

## 609. Route metadata — When does getAllAndMerge fit?

چه زمانی از getAllAndMerge استفاده می‌کنیم؟

> اگر قرار است نقش‌های تعریف‌شده روی کلاس و متد هر دو به حساب بیایند، از getAllAndMerge استفاده می‌کنم. اینکه داشتن یکی کافی است یا همه لازم‌اند به سیاست مجوز بستگی دارد.

## 610. Global authorization — How do you inject dependencies into a global guard?

**Scenario** همهٔ مسیرها به جز ورود و سلامت باید احراز هویت شوند.

چطور وابستگی‌های Global Guard را تزریق کنیم؟

> Guard را با APP_GUARD در providers ماژول ثبت می‌کنم.

## 611. Global authorization — Why mark public endpoints explicitly?

چرا مسیرهای عمومی را صریح علامت بزنیم؟

> مسیر جدید به‌طور پیش‌فرض محافظت می‌شود و استثنا قابل بازبینی است.

## 612. Global authorization — What is ExecutionContext?

ExecutionContext در NestJS چیست؟

> اطلاعات handler، کلاس و نوع انتقال را برای تصمیم‌گیری لایه‌های مشترک می‌دهد.

## 613. Global authorization — Where does Passport put the validated principal?

Passport هویت اعتبارسنجی‌شده را کجا قرار می‌دهد؟

> در مسیر رایج HTTP خروجی validate روی request.user قرار می‌گیرد.

## 614. Global authorization — Where do you check resource ownership?

مالکیت یک Resource را در کدام بخش برنامه بررسی کنیم؟

> در use case یا پرس‌وجوی محدود به مالک، حتی اگر مسیر از Guard نقش عبور کرده باشد.

## 615. Validation pipes — Why use DTO classes?

**Scenario** آرایه‌ای از اقلام با quantity رشته‌ای و شناسهٔ نامعتبر وارد checkout می‌شود.

چرا برای DTO از کلاس استفاده می‌کنیم؟

> اطلاعات کلاس هنگام اجرا برای تبدیل و اعتبارسنجی در دسترس است.

## 616. Validation pipes — How do you validate nested arrays?

چطور آرایه اشیای تودرتو را اعتبارسنجی کنیم؟

> نوع عضو را با Type مشخص و ValidateNested را برای هر عضو تنظیم می‌کنم.

## 617. Validation pipes — How do you parse integer path parameters?

چطور پارامتر عددی URL را تبدیل و اعتبارسنجی کنیم؟

> ParseIntPipe روی Param مقدار را تبدیل و ورودی نامعتبر را رد می‌کند.

## 618. Validation pipes — How do you handle a missing pagination limit?

اگر Limit صفحه‌بندی ارسال نشود چطور مقدار پیش‌فرض بدهیم؟

> DefaultValuePipe را پیش از ParseIntPipe می‌گذارم و سقف مجاز را کنترل می‌کنم.

## 619. Validation pipes — Does IsOptional reject null?

آیا IsOptional مقدار null را رد می‌کند؟

> در رفتار معمول class-validator مقدار null و undefined از بررسی‌های بعدی عبور داده می‌شوند. تفاوت را صریح مدل می‌کنم.

## 620. DTO mapping — When is PartialType useful?

**Scenario** پروفایل کاربر در ثبت‌نام، ویرایش و پاسخ فیلدهای متفاوت دارد.

PartialType چه زمانی مناسب است؟

> برای PATCH می‌خواهم همان فیلدهای مجاز ایجاد را داشته باشم ولی فرستادن همهٔ آن‌ها اجباری نباشد. PartialType این کار را از روی DTO اولیه انجام می‌دهد.

## 621. DTO mapping — How does PickType reduce risk?

PickType چطور احتمال خطا را کم می‌کند؟

> فقط فیلدهای قابل ویرایش را انتخاب می‌کند تا فیلدهای مدیریتی ناخواسته اضافه نشوند.

## 622. DTO mapping — What does OmitType remove?

OmitType چه چیزی را حذف می‌کند؟

> ویژگی‌های اعلام‌شده را از کلاس مشتق حذف می‌کند. پالایش واقعی پاسخ جداست.

## 623. DTO mapping — Why avoid returning database entities directly?

چرا Entity دیتابیس را مستقیم در پاسخ API برنگردانیم؟

> تغییر Entity می‌تواند ستون داخلی یا رابطهٔ حساس را ناخواسته وارد پاسخ کند.

## 624. DTO mapping — How does ClassSerializerInterceptor help?

ClassSerializerInterceptor چه کمکی می‌کند؟

> قواعد تبدیل نمونهٔ کلاس مانند Exclude را روی پاسخ اعمال می‌کند. شکل واقعی خروجی را تست می‌کنم.

## 625. Interceptors — What does next.handle return?

**Scenario** برای هر درخواست شناسه، زمان و قالب پاسخ یکسان لازم است.

next.handle در Interceptor چه خروجی دارد؟

> با next.handle یک Observable می‌گیرم. می‌توانم نتیجهٔ handler را با map تغییر بدهم یا با catchError به خطای مراحل بعدی رسیدگی کنم.

## 626. Interceptors — What if handle is never called?

اگر Interceptor متد handle را صدا نزند چه می‌شود؟

> می‌توان زنجیره را کوتاه کرد، مثل بازگرداندن پاسخ از کش بدون اجرای handler.

## 627. Interceptors — Why use map instead of tap?

تفاوت map و tap در RxJS برای Interceptor چیست؟

> map خروجی را تبدیل می‌کند و tap برای اثر جانبی مانند ثبت نتیجه مناسب است.

## 628. Interceptors — Why use finalize for timing?

چرا برای زمان‌گیری از finalize استفاده می‌کنیم؟

> در پایان عادی، خطا یا لغو اشتراک اجرا می‌شود و اندازه‌گیری ناقص نمی‌ماند.

## 629. Interceptors — Does a timeout operator cancel database work?

آیا اپراتور timeout عملیات دیتابیس را لغو می‌کند؟

> لزومی ندارد. لغو را باید تا درایور یا سرویس مقصد منتقل کرد.

## 630. Exception filters — What does Catch select?

**Scenario** ایمیل تکراری باید 409 بدهد ولی خرابی ناشناختهٔ بانک نباید جزئیات داخلی را فاش کند.

دکوراتور @Catch در Exception Filter چه چیزی را تعیین می‌کند؟

> نوع استثنایی که فیلتر مسئول رسیدگی به آن است.

## 631. Exception filters — How does ArgumentsHost expose HTTP data?

ArgumentsHost چطور اطلاعات درخواست HTTP را در اختیارمان می‌گذارد؟

> با switchToHttp به درخواست و پاسخ همان زمینه دسترسی می‌گیرم.

## 632. Exception filters — How do you keep filters adapter independent?

چطور Filter را مستقل از HTTP Adapter بنویسیم؟

> برای پاسخ‌دهی از HttpAdapterHost به‌جای متد اختصاصی Express استفاده می‌کنم.

## 633. Exception filters — What status does an unknown exception produce?

خطای ناشناخته در NestJS چه وضعیت HTTP ایجاد می‌کند؟

> در HTTP پیش‌فرض Nest معمولاً 500 با پیام عمومی می‌دهد.

## 634. Exception filters — Should domain rules throw HttpException directly?

آیا منطق دامنه باید مستقیماً HttpException پرتاب کند؟

> منطق دامنه را مستقل نگه می‌دارم و در مرز HTTP به وضعیت مناسب تبدیل می‌کنم.

## 635. Controllers — How do route prefixes combine?

**Scenario** مسیر دریافت فایل و مسیر ایجاد سفارش به رفتار پاسخ متفاوت نیاز دارند.

پیشوندهای Route در NestJS چطور ترکیب می‌شوند؟

> پیشوند سراسری، مسیر Controller و مسیر decorator متد با هم نشانی را می‌سازند.

## 636. Controllers — What is the default POST success status?

کد موفقیت پیش‌فرض POST در NestJS چیست؟

> در Nest HTTP معمولاً 201 است و با HttpCode می‌توان تغییر داد.

## 637. Controllers — What changes with plain Res injection?

تزریق Res بدون گزینه passthrough چه تغییری ایجاد می‌کند؟

> مدیریت پاسخ آن مسیر به کد اختصاصی adapter واگذار می‌شود و باید پاسخ را کامل کنم.

## 638. Controllers — Why use passthrough on Res?

گزینه passthrough در Res چه کاربردی دارد؟

> می‌توانم header یا cookie را تنظیم کنم و بازگرداندن بدنه با Nest بماند.

## 639. Controllers — Why return StreamableFile?

چرا از StreamableFile استفاده کنیم؟

> انتقال فایل را با جریان و سازوکار پاسخ Nest هماهنگ می‌کند.

## 640. Bootstrap hooks — When does onModuleInit run?

**Scenario** کاتالوگ پیش از سرویس‌دهی باید اطلاعات مرجع را بارگذاری کند.

onModuleInit چه زمانی اجرا می‌شود؟

> بعد از آماده شدن وابستگی‌های ماژول میزبان.

## 641. Bootstrap hooks — When does onApplicationBootstrap run?

onApplicationBootstrap چه زمانی اجرا می‌شود؟

> پس از مقداردهی ماژول‌ها و قبل از شروع گوش دادن برنامه.

## 642. Bootstrap hooks — Can async hooks delay startup?

آیا Hook ناهم‌زمان می‌تواند راه‌اندازی برنامه را به تأخیر بیندازد؟

> بله. Promise برگشتی می‌تواند تکمیل راه‌اندازی را تا آماده شدن منبع عقب بیندازد.

## 643. Bootstrap hooks — Do request-scoped providers receive app lifecycle hooks?

آیا Provider با Request Scope در Hookهای چرخه عمر برنامه شرکت می‌کند؟

> نه. عمر آن‌ها به درخواست وابسته است و برای مدیریت منابع سراسری مناسب نیستند.

## 644. Bootstrap hooks — What is the shutdown hook order?

ترتیب اجرای Shutdown Hookها در NestJS چیست؟

> ابتدا onModuleDestroy سپس beforeApplicationShutdown و بعد از بستن اتصال‌ها onApplicationShutdown.

## 645. Nest and TypeORM — Where is an entity repository registered?

**Scenario** در برنامهٔ سفارش یک اتصال اصلی و یک اتصال تحلیلی وجود دارد.

Repository یک Entity را کجا ثبت می‌کنیم؟

> در imports ماژول مصرف‌کننده با TypeOrmModule.forFeature و نام اتصال درست.

## 646. Nest and TypeORM — How do you inject a named repository?

چطور Repository متعلق به DataSource نام‌گذاری‌شده را تزریق کنیم؟

> نام DataSource را کنار Entity در InjectRepository مطابق ثبت می‌دهم.

## 647. Nest and TypeORM — How do you mock the repository?

چطور Repository را در تست Mock کنیم؟

> token حاصل از getRepositoryToken را در ماژول تست با useValue جایگزین می‌کنم.

## 648. Nest and TypeORM — What does autoLoadEntities include?

گزینه autoLoadEntities چه Entityهایی را اضافه می‌کند؟

> موجودیت‌های ثبت‌شده با forFeature را به تنظیم اتصال اضافه می‌کند. صرف اشاره در relation کافی نیست.

## 649. Nest and TypeORM — Why separate CLI and Nest bootstrap concerns?

چرا کار CLI مربوط به Migration را از Bootstrap نست جدا می‌کنیم؟

> CLI به DataSource قابل بارگذاری مستقل نیاز دارد. گزینه‌های مشترک را بدون اجرای کل API می‌سازم.

## 650. Nest messaging — Where should MessagePattern live?

**Scenario** سرویس موجودی هم HTTP و هم پیام توزیع‌شده دریافت می‌کند.

@MessagePattern باید در کدام کلاس قرار بگیرد؟

> متد دریافت پیام را داخل Controller با MessagePattern علامت می‌زنم. اگر همین decorator را روی متد یک provider معمولی بگذارم، Nest آن را به عنوان handler پیام ثبت نمی‌کند.

## 651. Nest messaging — How do you return an RPC error?

چطور خطای RPC را در Microservice نست برگردانیم؟

> در مرز میکروسرویس خطای دامنه را با RpcException و قرارداد انتقال نگاشت می‌کنم.

## 652. Nest messaging — How do you await one ClientProxy response?

چطور منتظر یک پاسخ ClientProxy بمانیم؟

> از firstValueFrom روی جریان پاسخ همراه timeout استفاده می‌کنم.

## 653. Nest messaging — Do hybrid services inherit global pipes automatically?

آیا Microservice ترکیبی Global Pipeهای برنامه HTTP را خودکار به ارث می‌برد؟

> برای ارث‌بری تنظیمات سراسری برنامهٔ اصلی گزینهٔ inheritAppConfig را صریح فعال می‌کنم.

## 654. Nest messaging — What does a transport adapter abstract?

Transport Adapter در NestJS چه چیزی را انتزاع می‌کند؟

> اتصال و تبادل پیام را یکدست می‌کند. تضمین تحویل و ترتیب همچنان وابسته به بروکر است.

## 655. Nest WebSocket gateways — How is a gateway discovered?

**Scenario** در چت، کاربر باید فقط در اتاق‌های مجاز پیام بفرستد.

NestJS چطور WebSocket Gateway را پیدا می‌کند؟

> کلاس WebSocketGateway را در providers ماژول ثبت می‌کنم.

## 656. Nest WebSocket gateways — How do you subscribe to an event?

چطور روی یک Event سوکت Subscribe کنیم؟

> نام رویداد را در SubscribeMessage مشخص و payload را با MessageBody می‌گیرم.

## 657. Nest WebSocket gateways — Where do you inspect the client?

در Gateway چطور به Client وصل‌شده دسترسی بگیریم؟

> در زمینهٔ سوکت با switchToWs یا ConnectedSocket شیء اتصال را می‌گیرم.

## 658. Nest WebSocket gateways — Why authorize each room join?

چرا مجوز هر درخواست عضویت در Room را جدا بررسی کنیم؟

> هویت اتصال به‌تنهایی مجوز عضویت همهٔ اتاق‌ها را نمی‌دهد.

## 659. Nest WebSocket gateways — What should handleDisconnect release?

در handleDisconnect چه منابعی را آزاد کنیم؟

> اشتراک محلی، تایمر، listener و نگاشت شناسهٔ اتصال را پاک می‌کنم.

## 660. Nest background work — When is an in-process event sufficient?

**Scenario** ساخت رسید PDF نباید پاسخ پرداخت را منتظر نگه دارد.

چه زمانی رویداد داخل یک پردازش برای کار پس‌زمینه کافی است؟

> مثلاً اگر یک شمارندهٔ موقت داخلی با قطع برنامه از دست برود، مشکلی نیست. برای چنین کاری رویداد داخل همان پردازش کفایت می‌کند.

## 661. Nest background work — Why use a durable job queue?

چرا برای کار پس‌زمینه از صف ماندگار استفاده می‌کنیم؟

> اگر بلافاصله بعد از پرداخت یک پاد خاموش شود، کار ساخت رسید نباید گم شود. صف ماندگار اجازه می‌دهد worker دیگری ادامه بدهد و تعداد تلاش‌ها هم قابل کنترل باشد.

## 662. Nest background work — What should the job payload contain?

Payload یک Job چه اطلاعاتی داشته باشد؟

> شناسهٔ سند، نسخهٔ قالب و کلید تکرارپذیری را می‌فرستم و فایل بزرگ را جدا نگه می‌دارم.

## 663. Nest background work — Why can Cron run multiple times?

چرا Cron در NestJS ممکن است چند بار اجرا شود؟

> هر نمونهٔ برنامه زمان‌بند خودش را اجرا می‌کند. مالکیت توزیع‌شده یا زمان‌بند مستقل لازم است.

## 664. Nest background work — How do you test a worker without Redis?

چطور Worker را بدون Redis تست کنیم؟

> منطق ساخت رسید را به سرویس مستقل منتقل و adapter صف را در تست یکپارچه جدا می‌سنجم.

---

برای مطالعهٔ بیشتر · [چرخهٔ درخواست](https://docs.nestjs.com/faq/request-lifecycle) · [DI](https://docs.nestjs.com/fundamentals/custom-providers) · [Scope](https://docs.nestjs.com/fundamentals/injection-scopes) · [Validation](https://docs.nestjs.com/techniques/validation) · [Lifecycle](https://docs.nestjs.com/fundamentals/lifecycle-events)

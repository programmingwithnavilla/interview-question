# NestJS

## 078. How does dependency injection work in NestJS? ★

Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟

> Dependency Injection یعنی مسئولیت ساخت و تأمین Dependencyها رو از خود کلاس می‌گیریم و به یک Container واگذار می‌کنیم. در NestJS وابستگی‌ها رو در Constructor تعریف می‌کنیم و IoC Container با استفاده از Provider و Token، Instance مناسب رو Resolve می‌کنه. این کار مدیریت Scope و Lifecycle رو متمرکز می‌کنه و بالا رفتن Testability و کاهش Coupling رو راحت‌تر می‌کنه، به‌خصوص وقتی وابستگی رو به یک Abstraction تعریف کنیم.

**Example** فرض کن CheckoutService به PaymentGateway نیاز داره. اگر خودش با new بانک مشخصی رو بسازه، عوض کردن بانک یا تست Checkout سخت می‌شه. با DI برای Production یک Real Gateway و برای تست یک Mock Provider به همون Token می‌دیم، بدون تغییر منطق CheckoutService.

```ts
const PAY = Symbol("PAY");
interface Gateway {
  pay(amount: number): Promise<string>;
}
@Injectable()
class Checkout {
  constructor(@Inject(PAY) private readonly gateway: Gateway) {}
  run(n: number) {
    return this.gateway.pay(n);
  }
}
// Module providers: [Checkout, { provide: PAY, useClass: BankGateway }]
// Test override: overrideProvider(PAY).useValue(fakeGateway)
```

**Follow-up** تفاوت DI با DIP و IoC، Injection Token، useClass، useValue، Scope و Circular Dependency.

**کلیدواژه‌ها** DI IoC depency injecttion dependency injection تزریق وابستگی دیپندنسی اینجکشن provider token

## 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters? ★

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

> در HTTP Request Lifecycle نست، Middleware اول Request رو آماده می‌کنه، بعد Guard تصمیم می‌گیره درخواست اجازه ادامه داره یا نه. Interceptor بخش Before رو اجرا می‌کنه و Pipeها ورودی Handler رو Validate/Transform می‌کنن، بعد Controller و Use Case اجرا می‌شن. Guard و مسیر ورود Interceptor از Global به Controller و Route هست و مسیر برگشت Interceptor معکوس اجرا می‌شه. Exception Filter برای Exception مدیریت‌نشده وارد عمل می‌شه و اولویت Filter از Route به Controller و Global هست؛ یک Exception به همه Filterها به شکل زنجیره‌ای تحویل داده نمی‌شه. Interceptor می‌تونه با Cache Response حتی Handler رو اجرا نکنه.

**Example** در ثبت سفارش Middleware یک Request ID می‌سازه، AuthGuard هویت رو چک می‌کنه، Interceptor زمان‌گیری رو شروع می‌کنه، ValidationPipe فیلدهای سفارش رو بررسی می‌کنه و بعد Controller متد CheckoutService رو صدا می‌زنه. چون Guard قبل از Pipe هست، تصمیم امنیتی Guard رو بر مبنای DTOیی که هنوز Transform نشده قرار نمی‌دم.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

**Follow-up** ترتیب Global → Controller → Route، برگشت Interceptor به ترتیب معکوس، Guard قبل از Pipe و Filter نزدیک‌تر به Handler.

**کلیدواژه‌ها** request lifecycle middleware quard guard pip pipe interceptor exception filter ترتیب گارد میدلور میدلویر پایپ لایف سایکل nestjs

## 080. How does NestJS order global, controller and route-level handlers? ★

در کدام سطح Guard و Pipe و Interceptor و Filter اجرا می‌شوند؟

> NestJS برای Middleware، Guard و بیشتر اجزای ورودی Lifecycle از سطح عمومی به سطح اختصاصی حرکت می‌کنه. Guardها ابتدا Global، بعد Controller و بعد Route اجرا می‌شن. Interceptor در مسیر Request همین ترتیب و در مسیر Response ترتیب معکوس رو داره. Exception Filter از Route شروع می‌کنه، بعد Controller و در نهایت Global، چون نزدیک‌ترین Filter مرتبط اول فرصت رسیدگی داره.

**Example** اگر یک LoggingInterceptor سراسری و یک TransformInterceptor روی Controller داشته باشیم، Logging اول وارد می‌شه و آخر خارج می‌شه. برای خطایی که Filter خود Route رسیدگی کرده، Filter عمومی دوباره خودکار اجرا نمی‌شه.

**Follow-up** Pipeهای Global، Controller، Route و Parameter، ترتیب معکوس پارامترها در Pipeهای سطح Parameter، تفاوت Global Filter و APP_FILTER.

**کلیدواژه‌ها** global controller route method parameter order fifo lifo ترتیب اجرای گاردها scope

## 081. When should you use middleware, a guard, a pipe or an interceptor?

چه زمانی Middleware یا Guard یا Pipe یا Interceptor بنویسیم؟

> هر کدوم از این کامپوننت‌ها مسئولیت مشخصی در Request Lifecycle دارن. Middleware برای کارهای عمومی قبل از Route Resolution مناسبه، Guard درباره مجاز بودن اجرای Handler تصمیم می‌گیره، Pipe ورودی Handler رو بررسی یا تبدیل می‌کنه و Interceptor دور اجرای Handler قرار می‌گیره تا نتیجه، زمان یا خطا رو مدیریت کنه.

**Example** برای حذف سفارش Request ID رو در Middleware می‌سازم، Role کاربر رو در Guard چک می‌کنم، ID رو با ParseIntPipe تبدیل می‌کنم و مدت اجرای Handler رو با Interceptor ثبت می‌کنم. قانون مالکیت خود سفارش رو هم در Use Case بررسی می‌کنم.

**Follow-up** ExecutionContext در Guard و Interceptor، ArgumentsHost در Filter، تفاوت Authentication و Authorization.

**کلیدواژه‌ها** executioncontext canactivate next handle transform logging اعتبارسنجی مجوز

## 082. How do singleton, request and transient provider scopes differ?

Scope پیش‌فرض، Request و Transient چه تفاوتی دارند؟

> Scope تعیین می‌کنه Container یک Provider رو چند بار و تا چه زمانی نگه داره. Singleton که حالت پیش‌فرض NestJS هست، یک Instance مشترک برای Provider ثبت‌شده می‌ده. Request Scope برای هر Request Context یک Instance می‌سازه و Transient Scope برای هر Consumer که وابستگی رو دریافت می‌کنه یک Instance جدا می‌ده. این انتخاب روی هزینه ساخت و State برنامه اثر داره.

**Example** Database Pool رو معمولا Singleton نگه می‌دارم، چون ساختن اتصال جدید برای هر Request هزینه داره. اگر Provider باید اطلاعات هویت همون درخواست رو نگه داره، Request Scope یا AsyncLocalStorage رو بررسی می‌کنم.

**Follow-up** Request Scope به Providerهای وابسته سرایت می‌کنه. Transient لزوماً به معنی Instance جدید در هر فراخوانی متد نیست.

**کلیدواژه‌ها** singleton lifetime provider scope سینگلتون اسکوپ طول عمر

## 083. When do you use useValue, useClass, useFactory and useExisting?

فرق useValue و useClass و useFactory و useExisting چیست؟

> Custom Provider مشخص می‌کنه یک Injection Token چطور Resolve بشه. useValue یک مقدار یا Instance آماده مثل Mock ارائه می‌ده، useClass برای انتخاب Implementation و ساخت Instance توسط Container هست. useFactory وقتی مناسب‌تره که ساخت Dependency به Config، Dependencyهای دیگه یا Initialize کردن SDK وابسته باشه؛ Factory می‌تونه async باشه و Nest قبل از Resolve مصرف‌کننده منتظر نتیجه اون می‌مونه. useExisting یک Alias برای Provider موجود می‌سازه و در Scope Singleton هر دو Token به همون Instance اشاره می‌کنن. Factory طبق Scope اجرا می‌شه و مسئول آماده‌سازی Dependency و Lifecycle اون هست.

**Example** برای تست PaymentGateway از useValue با Mock استفاده می‌کنم، برای بانک واقعی useClass و برای ساخت Client از ConfigService متد useFactory رو می‌ذارم. دو Token که باید به همون Logger اشاره کنن با useExisting تعریف می‌شن.

```ts
const storageProvider = {
  provide: STORAGE_CLIENT,
  inject: [ConfigService],
  useFactory: (config: ConfigService) =>
    new StorageClient({
      endpoint: config.getOrThrow<string>("STORAGE_ENDPOINT"),
      timeoutMs: config.getOrThrow<number>("STORAGE_TIMEOUT_MS"),
    }),
};
// Register provider and inject it with @Inject(STORAGE_CLIENT).
```

**Follow-up** Async Factory، آرایه inject، Symbol Token و فرق useExisting با ثبت دوباره useClass.

**کلیدواژه‌ها** custom provider factory async token alias mock

## 084. How do you debug a NestJS dependency resolution error?

خطای Nest can't resolve dependencies را چطور بررسی می‌کنید؟

> برای خطای Dependency Resolution در Nest اول اندیس پارامتر constructor و Token ناموفق رو از Error پیدا می‌کنم. بعد بررسی می‌کنم Provider در Module خودش ثبت شده، اگر بیرون مصرف می‌شه export شده و Module مصرف‌کننده آن Module رو import کرده باشه. برای Interface هم باید Token زمان اجرا داشته باشم. در نهایت Circular Dependency یا import اشتباه رو چک می‌کنم.

**Example** اگر CheckoutService در پارامتر دوم به PaymentGateway نیاز داره، بررسی می‌کنم PAYMENT_GATEWAY همون Symbol مشترکی باشه که در PaymentsModule ثبت و export شده و CheckoutModule اون Module رو import کرده.

**Follow-up** Module encapsulation، @Inject با Symbol، forwardRef و Circular Import در barrel file.

**کلیدواژه‌ها** module providers imports exports circular dependency forwardRef ماژول وابستگی حلقوی

## 085. How does ValidationPipe work with DTOs?

ValidationPipe با DTO چه می‌کند؟

> ValidationPipe ورودی خام رو قبل از Handler بر اساس DTO Class و Validation Decoratorها بررسی می‌کنه. whitelist:true فیلدهایی رو که Validation Decorator مجاز ندارن حذف می‌کنه؛ صرف تعریف Property در TypeScript کافی نیست و برای فیلد مجاز بدون Rule می‌تونم @Allow بذارم. forbidNonWhitelisted:true همراه whitelist به جای حذف، درخواست دارای فیلد غیرمجاز رو معمولاً با 400 رد می‌کنه. transform برای تبدیل ورودی به Instance DTO و Typeهای پشتیبانی‌شده کاربرد داره. برای ساختار Nested از @ValidateNested و @Type استفاده می‌کنم. این تنظیمات به جلوگیری از Mass Assignment کمک می‌کنن و Authorization روی Role و Tenant همچنان لازمه.

**Example** در CreateUserDto فقط email و name با Validator مجازن. اگر Client فیلد isAdmin=true رو بفرسته، با تنظیمات زیر درخواست 400 می‌گیره. Entity رو با DTO Mapping صریح می‌سازم و Role رو از Policy معتبر Server تعیین می‌کنم.

```ts
class CreateUserDto {
  @IsEmail() email!: string;
  @IsString() name!: string;
}
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

**Follow-up** DTO باید Class زمان اجرا باشه، IsOptional و null، ValidateNested و Type، کنترل فیلدهای خروجی با Serialization.

**کلیدواژه‌ها** whitelist forbidnonwhitelisted class validator transform class transformer اعتبار سنجی dto

## 086. How do send and emit differ in NestJS microservices?

تفاوت send و emit در میکروسرویس Nest چیست؟

> در NestJS Microservices، ClientProxy.send برای Request-Response هست و Handler مقصد رو با MessagePattern تعریف می‌کنیم. خروجی send یک Observable سرد است و برای ارسال و دریافت باید Subscribe یا firstValueFrom انجام بدیم. ClientProxy.emit برای انتشار Event با EventPattern هست و منتظر نتیجه تجاری Consumer نمی‌مونه.

**Example** برای استعلام قیمت پرداخت از send همراه Timeout استفاده می‌کنم چون ادامه Checkout به نتیجه بستگی داره. برای OrderPaid از emit استفاده می‌کنم تا سرویس‌های مستقل به رخداد واکنش نشون بدن.

**Follow-up** تفاوت Transportها، تضمین تحویل Broker، Observable، Timeout و Idempotency.

**کلیدواژه‌ها** clientproxy MessagePattern EventPattern observable rpc event

## 087. How do you shut down a NestJS service gracefully?

چطور هنگام توقف Nest اتصال‌ها را تمیز می‌بندید؟

> Graceful Shutdown یعنی اول کار جدید رو متوقف کنیم، بعد به Requestها و Jobهای جاری تا یک Deadline مشخص فرصت بدیم و در آخر منابع مشترک مثل Database Connection و Broker Channel رو ببندیم. enableShutdownHooks باعث می‌شه Nest در پاسخ به Signalهای پشتیبانی‌شده Hookهای Application رو اجرا کنه. ترتیب بستن منابع باید با Lifecycle واقعی برنامه هماهنگ باشه.

**Example** در Kubernetes وقتی SIGTERM می‌رسه، Pod رو از مسیر ترافیک خارج می‌کنم، دریافت پیام تازه رو متوقف می‌کنم و بعد از Commit پیام جاری ACK می‌دم. اگر مهلت تمام شد، پیام تأییدنشده باید قابل بازتحویل باشه.

**Follow-up** onModuleDestroy، beforeApplicationShutdown، onApplicationShutdown، terminationGracePeriodSeconds و readiness.

**کلیدواژه‌ها** onModuleDestroy enableShutdownHooks SIGTERM graceful shutdown lifecycle hooks

## 575. Nest modules — What belongs in imports?

در imports ماژول NestJS چه چیزی قرار می‌گیرد؟

> imports در @Module مشخص می‌کنه این Module به API عمومی کدوم Moduleهای دیگه نیاز داره. Nest فقط Providerهایی رو که Module واردشده Export کرده در محدوده مصرف‌کننده قابل Resolve می‌کنه. imports به‌تنهایی به معنی دسترسی مستقیم به تمام Providerهای داخلی اون Module نیست.

**Example** CheckoutModule در imports خودش PaymentsModule رو می‌ذاره. اگر PaymentsModule فقط PaymentGateway رو Export کرده باشه، Checkout به Client داخلی بانک دسترسی مستقیم نخواهد داشت.

**Follow-up** imports و exports، Module encapsulation و Circular Module Dependency.

## 576. Nest modules — What belongs in providers?

پراپرتی providers در Module چه کاری انجام می‌دهد؟

> providers محل ثبت کلاس‌ها و Custom Providerها داخل Container همون Module هست. Nest بر اساس Token مشخص می‌کنه چه Instance یا Valueی به Constructor مصرف‌کننده داده بشه. صرف وجود کلاس با @Injectable کافی نیست، کلاس باید در Context مناسب ثبت یا قابل دسترسی باشه.

**Example** در PaymentsModule یک Provider با Token برابر PAYMENT_GATEWAY و useClass: MellatGateway ثبت می‌کنم. CheckoutService وابستگی رو با همون Token می‌گیره.

**Follow-up** @Injectable، Injection Token، useFactory، useExisting و Scope.

## 577. Nest modules — What belongs in controllers?

در controllers ماژول چه کلاس‌هایی قرار می‌دهیم؟

> controllers آرایه کلاس‌هایی هست که ورودی‌های Transport مثل Routeهای HTTP یا Message Patternها رو به Handler وصل می‌کنن. Nest موقع Bootstrap Metadata این کلاس‌ها رو پیدا و مسیرها رو ثبت می‌کنه. Controller می‌تونه Dependency دریافت کنه و معمولا هماهنگی ورودی و خروجی رو انجام می‌ده.

**Example** OrdersController در controllers ثبت می‌شه و POST /orders رو به OrdersService وصل می‌کنه. محاسبه مبلغ و قوانین خرید رو داخل Domain یا Use Case می‌ذارم.

**Follow-up** مسیر ثبت @Controller، تفاوت Controller و Provider، Metadata و DI.

## 578. Nest modules — What does exports expose?

exports در Module نست چه چیزی را در اختیار دیگران می‌گذارد؟

> exports مشخص می‌کنه کدوم Provider یا Module از مرز Module قابل استفاده برای Moduleهای واردکننده باشه. با این کار می‌تونیم Implementation داخلی رو مخفی و فقط قرارداد عمومی رو ارائه کنیم. exports provider یا moduleهایی را مشخص می‌کند که module واردکننده می‌تواند از طریق DI استفاده کند. Provider خصوصی همچنان فقط در module مالک قابل inject است.

**Example** PaymentsModule یک Gateway Token رو Export می‌کنه؛ Client خصوصی بانک و Repository داخلیش همچنان فقط در همون Module قابل استفاده‌ان.

**Follow-up** Token export، Re-export Module و تفاوت providers و exports.

## 579. Nest modules — Why avoid duplicate service registration?

چرا یک Service را در چند ماژول دوباره ثبت نکنیم؟

> ثبت یک کلاس در providers دو Module جدا ممکنه دو Instance و دو Context متفاوت بسازه. اگر اون کلاس State یا منبع مشترک مثل Connection Pool داره، این رفتار باعث ناسازگاری و مصرف منابع اضافی می‌شه. ترجیح می‌دم Provider در یک Module مالک ثبت و از اون Export بشه.

**Example** اگر OrdersModule و PaymentsModule هر دو AuditService رو مستقیم ثبت کنن، ممکنه دو Client مجزا برای ارسال لاگ ساخته بشه. AuditModule مشترک رو Import می‌کنم تا Provider عمومی قابل استفاده باشه.

**Follow-up** Singleton در Context ثبت Provider، Module encapsulation و useExisting.

## 580. Dependency injection tokens — What does Injectable declare?

دکوراتور @Injectable چه کاری انجام می‌دهد؟

> @Injectable به Nest نشون می‌ده این کلاس می‌تونه توسط DI Container مدیریت بشه و Metadata مربوط به Dependencyهای Constructor در فرآیند Resolution کاربرد داره. با این حال برای وارد شدن کلاس به Container باید به‌عنوان Provider در Context مناسب ثبت بشه.

**Example** روی PaymentService دکوراتور Injectable می‌ذارم و PaymentService رو در providers ماژول Payments ثبت می‌کنم تا Nest ConfigService لازم در Constructor رو Resolve کنه.

**Follow-up** TypeScript metadata، emitDecoratorMetadata، Interface در Runtime و Token سفارشی.

## 581. Dependency injection tokens — Why does an interface fail as a token?

چرا Interface در TypeScript نمی‌تواند مستقیماً Token تزریق وابستگی باشد؟

> Interfaceهای TypeScript فقط اطلاعات زمان کامپایل هستن و بعد از Compile در JavaScript باقی نمی‌مونن. در نتیجه Nest برای Resolve کردن وابستگی به یک Runtime Token مثل Symbol، String یا Class نیاز داره. Interface هنوز برای Type Safety قرارداد بین Implementationها مفیده.

**Example** Interface PaymentGateway رو تعریف می‌کنم و Token برابر PAYMENT_GATEWAY می‌سازم. در constructor می‌نویسم @Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway و در Module یک Implementation ثبت می‌کنم.

**Follow-up** Token identity، Type-only import، Class Token و Dependency Inversion.

## 582. Dependency injection tokens — Can an abstract class be a token?

آیا کلاس Abstract می‌تواند Token تزریق باشد؟

> بله، Abstract Class بر خلاف Interface در Runtime یک تابع کلاس و هویت قابل ارجاع داره. می‌تونیم از Abstract Class به عنوان Token استفاده کنیم و یک Concrete Implementation رو با useClass یا useExisting به اون مرتبط کنیم.

**Example** PaymentGateway رو Abstract Class می‌گیرم و MellatGateway اون رو پیاده می‌کنه. Provider برابر { provide: PaymentGateway, useClass: MellatGateway } تعریف می‌شه.

**Follow-up** فرق Abstract Class با Interface، Symbol Token، کنترل وابستگی Runtime.

## 583. Dependency injection tokens — Why import one shared Symbol?

چرا یک Symbol مشترک را Import می‌کنیم؟

> هر بار Symbol('PAYMENT') فراخوانی بشه یک Symbol جدید با هویت متفاوت ایجاد می‌شه، حتی اگه Description هاشون یکسان باشه. DI Container دقیقاً هویت Token رو بررسی می‌کنه. بنابراین Token مشترک رو یک بار تعریف و در Module و Consumer از همون Import می‌کنم.

**Example** اگر PaymentsModule یک Symbol و CheckoutService جداگانه Symbol هم‌نام بسازن، Container نمی‌تونه Provider رو پیدا کنه. ثابت PAYMENT_GATEWAY در یک فایل قرارداد مشترک این خطا رو حل می‌کنه.

**Follow-up** Symbol.for در مقایسه با Symbol معمولی، Token collision و Circular Import.

## 584. Dependency injection tokens — When should a dependency be Optional?

چه زمانی وابستگی را با Optional علامت بزنیم؟

> @Optional به Container اجازه می‌ده اگر Provider مشخص وجود نداشت، وابستگی رو به‌صورت undefined در اختیار کلاس بذاره. این گزینه وقتی مناسبه که نبود Dependency رفتار معتبر و مشخصی داشته باشه. برای وابستگی ضروری بهتره Bootstrap خطا بده تا مشکل پنهان نمونه.

**Example** یک MetricsReporter اختیاری می‌تونه وجود نداشته باشه و Checkout بدون ثبت Metric کار کنه. PaymentGateway اختیاری نیست، چون بدون اون Checkout ناقص و نتیجه مالی نامعتبر می‌شه.

**Follow-up** Fallback صریح، Type optional، تفاوت Optional با Config اشتباه.

## 585. Async providers — Can useFactory return a promise?

آیا useFactory می‌تواند Promise برگرداند؟

> useFactory می‌تونه Promise برگردونه و Nest منتظر Resolve شدن اون می‌مونه تا Providerهای وابسته به نتیجه رو بسازه. این قابلیت برای آماده کردن Client یا بارگذاری Config ناهم‌زمان مفیده. اگر Dependency ضروری Initialize نشه بهتره خطا واضح باقی بمونه.

**Example** یک Factory از ConfigService مقدار اتصال رو می‌گیره و منتظر آماده شدن Client دیتابیس می‌مونه. OrdersService زمانی قابل ساختن هست که Client آماده شده باشه.

**Follow-up** آرایه inject، Async provider، Bootstrap failure و مدیریت Lifecycle منابع.

## 586. Async providers — How does inject order matter?

ترتیب inject در useFactory چه اهمیتی دارد؟

> inject در Custom Factory آرایه Tokenهای وابستگیه. Nest اونها رو به همون ترتیب Resolve می‌کنه و به پارامترهای تابع Factory می‌ده. اگر ترتیب متفاوت باشه ممکنه Value یا Instance اشتباه به پارامتر مربوط برسه.

**Example** اگر Factory به ترتیب ConfigService و Logger می‌گیره، باید inject هم به ترتیب [ConfigService, Logger] باشه. برای Type Safety امضای پارامترها رو صریح می‌نویسم.

**Follow-up** useFactory، Injection Token و Optional dependency در Factory.

## 587. Async providers — Where should credentials come from?

اطلاعات محرمانه اتصال یک Provider را از کجا بگیریم؟

> Credential جزو تنظیمات Runtime برنامه است. اون رو از ConfigService یا سیستم Secret Management محیط می‌گیرم و به Factory می‌دم تا Client رو بسازه. اعتبارسنجی Config قبل از شروع سرویس و جلوگیری از لاگ شدن اطلاعات حساس هم مهمه.

**Example** در Production Connection String دیتابیس از Secret تزریق‌شده به محیط اجرا میاد و Factory اون رو می‌خونه. اگر Secret ضروری وجود نداشته باشه برنامه با خطای مشخص راه‌اندازی نمی‌شه.

**Follow-up** ConfigModule، registerAsync، Secret Rotation و جداسازی Config از Implementation.

## 588. Async providers — What if initialization fails?

اگر مقداردهی اولیه Provider شکست بخورد چه کنیم؟

> اگر Async Provider ضروری در Initialize شدن خطا بده، نمی‌خوام Serviceهای وابسته با Instance ناقص شروع به کار کنن. خطا رو با Context لازم و بدون اطلاعات حساس منتشر می‌کنم و اجازه می‌دم Bootstrap شکست بخوره. برای وابستگی اختیاری می‌شه رفتار جایگزین تعریف کرد.

**Example** اگر Client پرداخت در Startup Config نامعتبر داشته باشه، نمونه API نباید آماده پذیرش پرداخت اعلام بشه. Readiness هم بعد از آماده شدن منابع لازم فعال می‌شه.

**Follow-up** Timeout راه‌اندازی، Retry با سقف، Readiness و Boot lifecycle.

## 589. Async providers — Who closes a shared client?

چه بخشی اتصال Client مشترک را می‌بندد؟

> Provider مالک Client باید Lifecycle اون منبع رو هم مدیریت کنه. اگر Client در یک Singleton Provider ساخته شده، همون Provider موقع Shutdown در Hook مناسب باید یک بار اتصال رو ببنده. Consumerهای مختلف نباید جداگانه Client مشترک رو Close کنن.

**Example** RedisClient در InfrastructureModule ساخته می‌شه و RedisProvider در onModuleDestroy منتظر پایان عملیات لازم و Close می‌مونه. سرویس‌های مصرف‌کننده فقط عملیات Redis رو انجام می‌دن.

**Follow-up** OnModuleDestroy، beforeApplicationShutdown و Graceful Shutdown.

## 590. Dynamic modules — What does a DynamicModule return?

DynamicModule در NestJS چه خروجی دارد؟

> DynamicModule یک Object با module و Metadataهایی مثل imports، providers و exports برمی‌گردونه. به‌جای داشتن فقط تنظیمات ثابت در دکوراتور Module، می‌تونیم بر اساس ورودی هنگام Import، Providerهای لازم رو بسازیم.

**Example** EmailModule.register({ provider: 'smtp' }) یک DynamicModule می‌ده که Token ارسال ایمیل رو با Implementation مربوط ثبت می‌کنه.

**Follow-up** registerAsync، forRoot، Scope ثبت Module و Module Token.

## 591. Dynamic modules — When is register useful?

چه زمانی از register استفاده می‌کنیم؟

> register معمولاً یک convention برای ساخت Module با تنظیمات مخصوص هر بار Import هست. می‌تونه بر اساس options یک DynamicModule برگردونه. خود اسم register قابلیت جادویی در Nest ایجاد نمی‌کنه، پیاده‌سازی متد تعیین‌کننده است.

**Example** دو Feature مختلف ممکنه EmailModule.register رو با قالب یا تنظیمات متفاوت وارد کنن. باید بررسی کنم Providerهای هر ثبت در محدوده درست Resolve می‌شن.

**Follow-up** DynamicModule، نام‌گذاری convention و فرق register با forRoot.

## 592. Dynamic modules — What is the forRoot convention?

قرارداد forRoot در NestJS چیست؟

> forRoot معمولاً برای پیکربندی اصلی و سراسری یک کتابخانه استفاده می‌شه. انتظار داریم منابع مشترک مثل Database Connection رو در ریشه برنامه یک بار پیکربندی کنیم. forRoot اسم قراردادیه و رفتار واقعی رو کد Module تعیین می‌کنه.

**Example** TypeOrmModule.forRoot تنظیمات اتصال PostgreSQL رو می‌گیره و Moduleهای Feature با forFeature به Repository خود دسترسی پیدا می‌کنن.

**Follow-up** forRootAsync، DynamicModule و جلوگیری از ثبت Pool تکراری.

## 593. Dynamic modules — What is forFeature used for?

forFeature چه کاربردی دارد؟

> forFeature برای ثبت Provider یا قابلیت مربوط به Feature در Context همون Module استفاده می‌شه. معمولا به تنظیمات مشترکی که قبلاً با forRoot ثبت شده متکیه. مثلاً Repositoryهای Entity خاص رو در دسترس Feature می‌ذاره.

**Example** OrdersModule با TypeOrmModule.forFeature([Order]) وابستگی OrderRepository رو دریافت می‌کنه. این کار لزوماً اتصال دیتابیس تازه نمی‌سازه.

**Follow-up** InjectRepository، named DataSource، autoLoadEntities.

## 594. Dynamic modules — Why prefer registerAsync for external config?

چرا هنگام دریافت تنظیمات خارجی از registerAsync استفاده می‌کنیم؟

> registerAsync وقتی مفیده که options نهایی از Provider دیگه یا یک عملیات ناهم‌زمان میاد. با useFactory و inject وابستگی‌ها رو به شکل قابل مدیریت وارد می‌کنم تا Config خارج از خود Module ثابت‌نویسی نشه.

**Example** HttpModule.registerAsync با inject: [ConfigService]، timeout و baseURL رو از محیط می‌گیره. این روش تغییر Config و جایگزینی در تست رو راحت می‌کنه.

**Follow-up** Async Factory، imports مربوط به ConfigModule و مدیریت نبود Config.

## 595. ModuleRef — When is ModuleRef.get suitable?

متد ModuleRef.get چه زمانی مناسب است؟

> ModuleRef.get یک Provider موجود در Container رو با Token پیدا می‌کنه. برای Providerهای عادی با Scope ثابت، می‌تونیم به Instance ساخته‌شده دسترسی بگیریم. چون Dependency از امضای Constructor پنهان می‌شه، ترجیح من برای وابستگی‌های معمولی Constructor Injection هست.

**Example** اگر یک Plugin اختیاری در زمان اجرا نیاز به Logger ثبت‌شده داره، ModuleRef.get(Logger) می‌تونه اون رو بگیره. برای Provider وابسته به Request باید resolve و Context مناسب رو بررسی کنم.

**Follow-up** strict: false، resolve، ContextId و هزینه Service Locator.

## 596. ModuleRef — How does resolve differ?

تفاوت ModuleRef.resolve با get چیست؟

> ModuleRef.resolve برای Providerهای Request Scoped یا Transient و ساختن آن‌ها در یک DI Sub-tree کاربرد داره. بر خلاف get که Instance ثبت‌شده ثابت رو می‌گیره، resolve می‌تونه Dependencyها رو در Context مشخص Resolve کنه. بدون Context ID ثابت، فراخوانی‌های جدا ممکنه Instance متفاوتی بدهند.

**Example** برای دو سرویس مربوط به یک درخواست، Context ID همون Request رو به resolve می‌دم تا وابستگی Request-scoped درست به اشتراک گذاشته بشه.

**Follow-up** ContextIdFactory، Scope.REQUEST و registerRequestByContextId.

## 597. ModuleRef — How do two resolutions share a request context?

چطور دو بار Resolve یک Context درخواست مشترک داشته باشند؟

> برای اینکه چند resolve در یک Request Context انجام بشن، یک ContextId مشترک می‌سازم یا از ContextIdFactory.getByRequest روی Request فعلی استفاده می‌کنم. سپس همون ID رو به ModuleRef.resolve می‌دم. این کار برای حفظ State وابسته به درخواست ضروریه.

**Example** اگر PolicyService و AuditService هر دو به RequestData وابسته‌ان، Resolve با ContextId یکسان باعث می‌شه اطلاعات همون درخواست بین اونها سازگار بمونه.

**Follow-up** فرق ContextId مستقل با ContextId درخواست، Request Provider و Registration دستی.

## 598. ModuleRef — What does strict false change?

گزینه strict: false در ModuleRef چه کاری انجام می‌دهد؟

> گزینه strict: false در ModuleRef.get جست‌وجوی Provider رو از محدوده Module فعلی به Context گسترده‌تر Application می‌بره. وقتی Token در Module دیگری ثبت شده مفیده، ولی می‌تونه وابستگی پنهان ایجاد کنه و Module Boundary رو ضعیف کنه.

**Example** اگر Plugin باید یک Logger عمومی رو پیدا کنه، مستند می‌کنم چرا resolve سراسری لازمه. برای وابستگی‌های معمولی LoggerModule رو صریح Import می‌کنم.

**Follow-up** Module encapsulation، Export Provider، Service Locator و Testability.

## 599. ModuleRef — Why prefer constructor injection by default?

چرا Constructor Injection را روش پیش‌فرض می‌دانیم؟

> Constructor Injection باعث می‌شه Dependencyهای یک کلاس از روی امضای Constructor واضح باشن. Container ساخت و Lifecycle رو مدیریت می‌کنه و در تست می‌تونم دقیقا نیازهای کلاس رو جایگزین کنم. از این مسیر برای وابستگی‌های اجباری استفاده می‌کنم تا وابستگی پنهان کمتری داشته باشیم.

**Example** CheckoutService که به PaymentGateway و OrdersRepository نیاز داره، هر دو رو در Constructor می‌گیره. با دو Fake می‌شه قانون Checkout رو بدون Bootstrap کامل Nest تست کرد.

**Follow-up** DIP، Optional Provider، ModuleRef و Circular Dependency.

## 600. Request lifecycle — Does the guard see transformed DTO values?

آیا Guard مقدارهای تبدیل‌شده DTO را می‌بیند؟

> Guard در HTTP Lifecycle قبل از Pipe اجرا می‌شه. بنابراین اگر روی DTO تبدیل Type یا Validation تعریف کرده باشیم، Guard نباید فرض کنه اون تغییرات قبلا اعمال شدن. برای تصمیم امنیتی از اطلاعات Auth و ورودی کنترل‌شده استفاده می‌کنم و اعتبارسنجی کامل داده رو به Pipeline مربوط می‌سپارم.

**Example** اگر route دارای id به شکل string باشه، Guard نمی‌تونه فرض کنه ParseIntPipe اون رو number کرده. برای مالکیت سفارش، ID رو به شکل مطمئن بررسی یا تصمیم رو در Use Case پس از Validation انجام می‌دم.

**Follow-up** Guard قبل از Pipe، ParseIntPipe و امنیت Object-Level.

## 601. Request lifecycle — Will an interceptor see a rejected guard?

آیا Interceptor درخواست ردشده توسط Guard را می‌بیند؟

> خیر. در مسیر HTTP ابتدا Guard اجرا می‌شه و فقط Request مجاز وارد Interceptor و Handler می‌شه. پس Interceptor استاندارد اون Route نمی‌تونه خطایی رو که پیش از ورود به خودش رخ داده مدیریت کنه. برای مشاهده همه درخواست‌ها Middleware یا ابزار Logging در مرز ورودی کاربرد داره.

**Example** اگر AuthGuard روی توکن نامعتبر UnauthorizedException بده، LoggingInterceptor متصل به Handler هنوز شروع نشده. برای ثبت رد احراز هویت در Guard یا Logger درخواست رخداد جدا می‌ذارم.

**Follow-up** فرق Middleware و Interceptor، Exception Filter و Observability.

## 602. Request lifecycle — Can an interceptor catch a pipe error?

آیا Interceptor می‌تواند خطای Pipe را بگیرد؟

> بله، در Lifecycle نست Interceptor پیش از Pipe وارد می‌شه و next.handle زنجیره داخلی شامل Pipe و Handler رو به‌صورت Observable ارائه می‌ده. بنابراین catchError در Interceptor می‌تونه خطای پایین‌دست رو ببینه. برای تبدیل پاسخ خطا همیشه قرارداد مشخصی در نظر می‌گیرم.

**Example** اگر ValidationPipe روی email خطا بده، Interceptor می‌تونه مدت درخواست و خطا رو ثبت کنه و دوباره همون Exception رو منتشر کنه. نباید خطا رو بی‌دلیل به پاسخ موفق تبدیل کنه.

**Follow-up** RxJS catchError، Exception Filter، خطای Guard خارج از Interceptor.

## 603. Request lifecycle — What happens if middleware never calls next?

اگر Middleware متد next را صدا نزند چه اتفاقی می‌افتد؟

> Middleware وظیفه داره یا next رو صدا بزنه تا Request ادامه پیدا کنه، یا خودش Response رو کامل کنه. اگر هیچ‌کدوم رو انجام نده، درخواست معلق می‌مونه تا Client یا Server با Timeout اون رو قطع کنه. Middleware باید پاسخ را کامل کند یا next را فراخوانی کند. در غیر این صورت request در pipeline متوقف می‌ماند و معمولاً timeout رخ می‌دهد.

**Example** در Middleware رهگیری اگر بعد از ثبت requestId فراموش کنم next() رو صدا بزنم، حتی Guard و Controller هم اجرا نمی‌شن و API ظاهرا بدون پاسخ می‌مونه.

**Follow-up** Express/Fastify adapter، Error Middleware و Timeout.

## 604. Request lifecycle — What does a guard returning false cause?

اگر canActivate در Guard مقدار false برگرداند چه می‌شود؟

> وقتی canActivate مقدار false برگردونه، Nest اجرای Handler رو متوقف می‌کنه و در HTTP به‌طور معمول ForbiddenException با وضعیت 403 می‌ده. اگر علت رد، نبود Authentication معتبر باشه، بهتره UnauthorizedException بدم تا معنی خطا دقیق باشه.

**Example** JWT نامعتبر یا غایب رو با 401 رد می‌کنم، ولی کاربر احرازشده بدون Role مدیر برای حذف سفارش 403 می‌گیره.

**Follow-up** تفاوت Authentication و Authorization، HttpException و Guards.

## 605. Route metadata — How do you declare a custom roles decorator?

چطور Decorator اختصاصی Roles تعریف کنیم؟

> برای RolesDecorator نیاز دارم Metadata نقش‌ها روی Handler یا Controller ذخیره بشه. با SetMetadata یا Reflector.createDecorator می‌تونم قرارداد مشخصی بسازم و Guard در ExecutionContext اون Metadata رو بخونه. دکوراتور به‌تنهایی مجوز رو اعمال نمی‌کنه.

**Example** روی متد حذف سفارش @Roles('admin') می‌ذارم. RolesGuard با Reflector نقش‌های موردنیاز و request.user رو مقایسه می‌کنه و در صورت نبود مجوز Request رو رد می‌کنه.

**Follow-up** Metadata key، getAllAndOverride و getAllAndMerge.

## 606. Route metadata — What does getHandler return?

getHandler از ExecutionContext چه چیزی برمی‌گرداند؟

> ExecutionContext.getHandler مرجع تابع Handler فعلی رو برمی‌گردونه. از اون برای خواندن Metadata سطح متد، مثلا Role، Policy یا Public بودن Route با Reflector استفاده می‌کنم. getHandler مرجع method مربوط به route جاری را از ExecutionContext می‌گیرد. Guard و Interceptor می‌توانند metadata تعریف‌شده روی همان method را بررسی کنند.

**Example** برای Route با @Roles('admin') متد getHandler رو به Reflector.get می‌دم تا قانون همون متد رو بخونم.

**Follow-up** getClass، Route Metadata و Override precedence.

## 607. Route metadata — What does getClass return?

getClass از ExecutionContext چه چیزی می‌دهد؟

> ExecutionContext.getClass مرجع کلاس Controller یا نوع Handler مرتبط رو می‌ده. با اون می‌شه Metadata تعریف‌شده روی سطح Class رو خواند، مثلا نقش پیش‌فرض همه Routeهای یک Controller. getClass مرجع class مربوط به handler جاری را برمی‌گرداند و برای metadata سطح controller مفید است. ترتیب override یا merge با metadata method باید تعیین شود.

**Example** اگر روی OrdersController نقش employee تعیین شده باشه، Guard با getClass اون رو می‌خونه. اگر متد Role جداگانه‌ای داشته باشه اولویت رو با ترتیب Reflector مشخص می‌کنم.

**Follow-up** getHandler، getAllAndOverride و getAllAndMerge.

## 608. Route metadata — When should getAllAndOverride be used?

getAllAndOverride چه زمانی کاربرد دارد؟

> getAllAndOverride اولین Metadata تعریف‌شده در ترتیب Targetهای داده‌شده رو برمی‌گردونه. برای Policyهایی که تنظیم اختصاصی متد باید تنظیم عمومی Controller رو Override کنه مناسب هست. ترتیب آرایه Target اهمیت داره.

**Example** به Reflector آرایه [context.getHandler(), context.getClass()] رو می‌دم. اگر متد @Public داشته باشه، Policy همون متد قبل از Policy پیش‌فرض Controller بررسی می‌شه.

**Follow-up** فرق Merge و Override، Metadata تعریف‌نشده در برابر false.

## 609. Route metadata — When does getAllAndMerge fit?

چه زمانی از getAllAndMerge استفاده می‌کنیم؟

> getAllAndMerge Metadataهای چند سطح مثل Controller و Handler رو با هم ترکیب می‌کنه. برای لیست قابلیت‌هایی که هر دو سطح در تصمیم اثر دارن مفیده. منطق AND یا OR بودن Roleها همچنان باید در Guard مشخص بشه.

**Example** Controller دارای scope عمومی read:orders هست و متد Export یک scope اضافه لازم داره. Merge هر دو رو می‌ده ولی Policy تصمیم می‌گیره همه لازم باشن یا یکی.

**Follow-up** getAllAndOverride، Role semantics و Least Privilege.

## 610. Global authorization — How do you inject dependencies into a global guard?

چطور وابستگی‌های Global Guard را تزریق کنیم؟

> برای Global Guard دارای Dependency، اون رو به عنوان Provider با Token مخصوص APP_GUARD ثبت می‌کنم. در این صورت Nest می‌تونه Guard رو داخل Container بسازه و Serviceهای Constructor رو Resolve کنه. ساخت دستی با new در Bootstrap مسیر DI معمول رو دور می‌زنه.

**Example** AuthGuard به JwtService و UsersService نیاز داره. با { provide: APP_GUARD, useClass: AuthGuard } اون رو ثبت می‌کنم تا Dependencyها از Module درست تأمین بشن.

**Follow-up** APP_INTERCEPTOR، APP_PIPE، APP_FILTER و Scope Guard.

## 611. Global authorization — Why mark public endpoints explicitly?

چرا مسیرهای عمومی را صریح علامت بزنیم؟

> وقتی Authentication سیاست پیش‌فرض برنامه است، Global Guard روی همه Routeها اعمال می‌شه و مسیرهای بدون نیاز به هویت رو با Metadata صریح مثل @Public مشخص می‌کنم. این روش احتمال اینکه Route حساس جدید به اشتباه عمومی بشه رو کاهش می‌ده.

**Example** Route ورود و Health Check می‌تونن Public باشن ولی OrdersController باید از Guard عبور کنه. در تست بررسی می‌کنم Route تازه بدون Token قابل دسترسی نباشه.

**Follow-up** getAllAndOverride، Deny by Default و Authorization جدا از Authentication.

## 612. Global authorization — What is ExecutionContext?

ExecutionContext در NestJS چیست؟

> ExecutionContext در NestJS اطلاعات اجرای Handler فعلی رو در اختیار Guard و Interceptor می‌ذاره، مثل Class، Handler و نوع Transport. با switchToHttp یا switchToWs می‌تونم داده مربوط به همون Transport رو بگیرم. این Context برای نوشتن منطق مشترک بدون وابستگی کامل به HTTP کمک می‌کنه.

**Example** در AuthGuard با context.switchToHttp().getRequest() کاربر رو می‌گیرم و با getHandler، Metadata نقش‌ها رو می‌خونم. برای WebSocket باید Context مخصوص WS رو استفاده کنم.

**Follow-up** ArgumentsHost، getType، getClass/getHandler و GraphQL Execution Context.

## 613. Global authorization — Where does Passport put the validated principal?

Passport هویت اعتبارسنجی‌شده را کجا قرار می‌دهد؟

> Passport بعد از موفقیت Strategy، نتیجه validate رو در مسیر رایج NestJS روی request.user قرار می‌ده. این شیء Principal معمولاً شناسه کاربر و Claimهای اعتبارسنجی‌شده رو داره. نباید هر داده‌ای که Client فرستاده رو به عنوان user معتبر بپذیرم.

**Example** JwtStrategy بعد از تأیید Token، userId و نقش معتبر رو برمی‌گردونه. AuthGuard اجازه می‌ده Handler بعدی از request.user برای Authorization استفاده کنه.

**Follow-up** فرق Strategy و AuthGuard، JWT Validation، Request User و Role Guard.

## 614. Global authorization — Where do you check resource ownership?

مالکیت یک Resource را در کدام بخش برنامه بررسی کنیم؟

> کنترل مالکیت Resource باید روی همون Objectی انجام بشه که کاربر می‌خواد بخونه یا تغییر بده. AuthGuard هویت و RolesGuard نقش رو بررسی می‌کنن ولی ممکنه هر دو کاربر Role یکسانی داشته باشن. Query یا Use Case رو طوری محدود می‌کنم که مالکیت و Tenant معتبر بررسی بشن.

**Example** در GET /invoices/42 فقط داشتن نقش customer کافی نیست. Query با invoiceId و tenantId/userId معتبر هم‌زمان محدود می‌شه تا فاکتور کاربر دیگه برنگرده.

**Follow-up** BOLA یا IDOR، Resource Authorization و Tenant Isolation.

## 615. Validation pipes — Why use DTO classes?

چرا برای DTO از کلاس استفاده می‌کنیم؟

> DTO به شکل Class مفیده چون Metadata و Constructor اون در Runtime باقی می‌مونه و ValidationPipe می‌تونه ازش برای ساخت و بررسی داده استفاده کنه. Interface تایپی بعد از Compile حذف می‌شه و به‌تنهایی قابلیت Validation واقعی ایجاد نمی‌کنه.

**Example** CreateOrderDto یک Class با IsInt و Min روی quantity هست. اگر JSON درخواست مقدار منفی داشته باشه ValidationPipe قبل از ورود به Use Case درخواست رو رد می‌کنه.

**Follow-up** class-validator، class-transformer، Type-only import و Nested Validation.

## 616. Validation pipes — How do you validate nested arrays?

چطور آرایه اشیای تودرتو را اعتبارسنجی کنیم؟

> برای Nested DTO فقط بررسی با IsArray کافی نیست. باید نوع عضو آرایه و قواعد هر عضو رو هم مشخص کنیم تا تبدیل و Nested Validation روی Instanceهای درست اجرا بشه. معمولا از @Type و @ValidateNested({ each: true }) کنار IsArray استفاده می‌کنم.

**Example** در OrderDto، items آرایه OrderItemDto هست و هر عضو quantity مثبت و productId معتبر داره. با Nested Validation حتی اگر یکی از اعضا نامعتبر باشه پاسخ خطای مناسب می‌دم.

**Follow-up** class-transformer Type، each: true، محدودیت Array Size و Error Path.

## 617. Validation pipes — How do you parse integer path parameters?

چطور پارامتر عددی URL را تبدیل و اعتبارسنجی کنیم؟

> ParseIntPipe مقدار پارامتر URL رو پیش از Handler به عدد صحیح تبدیل می‌کنه و اگر ورودی معتبر نباشه Exception مناسب می‌ده. چون Route Parameter خام معمولا String هست، استفاده از نوع number در TypeScript به‌تنهایی Runtime Conversion انجام نمی‌ده.

**Example** در @Get(':id') از @Param('id', ParseIntPipe) id: number استفاده می‌کنم. مقدار abc قبل از اجرای Repository رد می‌شه.

**Follow-up** ValidationPipe transform، Pipeهای ParseUUID و DefaultValuePipe.

## 618. Validation pipes — How do you handle a missing pagination limit?

اگر Limit صفحه‌بندی ارسال نشود چطور مقدار پیش‌فرض بدهیم؟

> برای پارامتر اختیاری Query می‌تونم ابتدا DefaultValuePipe و سپس ParseIntPipe رو قرار بدم تا در نبود مقدار از پیش‌فرض استفاده و مقدار ارسال‌شده به عدد تبدیل بشه. بعد محدودیت‌های دامنه مثل حداقل و حداکثر Page Size رو بررسی می‌کنم.

**Example** برای /orders?limit=20، اگر limit ارسال نشه پیش‌فرض ۲۰ می‌ذارم و مقدار بیشتر از ۱۰۰ رو طبق قرارداد رد یا محدود می‌کنم.

**Follow-up** ترتیب اجرای Pipeها، IsOptional، ParseIntPipe و Pagination limits.

## 619. Validation pipes — Does IsOptional reject null?

آیا IsOptional مقدار null را رد می‌کند؟

> در رفتار رایج class-validator، IsOptional وقتی مقدار null یا undefined باشه بقیه Validatorهای اون فیلد رو Skip می‌کنه. این موضوع برای PATCH مهمه، چون ممکنه نبود فیلد معنی حفظ مقدار قبلی و null معنی پاک کردن داده رو داشته باشه.

**Example** اگر photo قابل حذف باشه، null رو به‌عنوان پاک‌کردن تصویر می‌پذیرم. اگر email فقط اختیاریه ولی نباید null باشه، Validation Policy متفاوت تعریف می‌کنم.

**Follow-up** ValidateIf، nullable DB column، PartialType و semantics PATCH.

## 620. DTO mapping — When is PartialType useful?

PartialType چه زمانی مناسب است؟

> PartialType از DTO پایه یک Class جدید می‌سازه که فیلدهاش اختیاری می‌شن، با Metadata لازم برای اعتبارسنجی فیلدهای ارسال‌شده. برای PATCH مفیده ولی به‌تنهایی تعیین نمی‌کنه کدوم فیلدها واقعا اجازه تغییر دارن.

**Example** CreateProfileDto اسم و تصویر رو لازم داره. در UpdateProfileDto از PartialType استفاده می‌کنم تا Client بتونه فقط تصویر رو بفرسته. فیلد Role رو از ابتدا در قرارداد ویرایش قرار نمی‌دم.

**Follow-up** PickType، OmitType، فرق null با undefined و Mass Assignment.

## 621. DTO mapping — How does PickType reduce risk?

PickType چطور احتمال خطا را کم می‌کند؟

> PickType از یک DTO فقط فیلدهای انتخاب‌شده رو نگه می‌داره و Metadata مربوط به اونها رو در نوع جدید فراهم می‌کنه. به این شکل قرارداد ورودی کوچک‌تر و دقیق‌تر می‌شه و احتمال انتقال فیلدهای مدیریتی ناخواسته کم می‌شه.

**Example** از UserDto فیلدهای name و photo رو برای UpdateProfileDto انتخاب می‌کنم. role و isAdmin در ورودی قابل ویرایش عمومی قرار نمی‌گیرن.

**Follow-up** Whitelist، Runtime Validation و DTO projection.

## 622. DTO mapping — What does OmitType remove?

OmitType چه چیزی را حذف می‌کند؟

> OmitType فیلدهای انتخاب‌شده رو از کلاس DTO مشتق‌شده کنار می‌ذاره. برای تعریف قرارداد محدودتر کاربرد داره، اما نباید تصور کنیم صرف استفاده از OmitType یا TypeScript Omit داده واقعی خروجی رو حذف می‌کنه.

**Example** اگر UserDto شامل passwordHash باشه، PublicUserDto رو با فیلدهای امن تعریف و خروجی رو صریح Map یا Serialize می‌کنم. حذف فیلد در Type تنها قرارداد رو تغییر می‌ده.

**Follow-up** Mapped Types، ClassSerializerInterceptor و Data Exposure.

## 623. DTO mapping — Why avoid returning database entities directly?

چرا Entity دیتابیس را مستقیم در پاسخ API برنگردانیم؟

> Entity دیتابیس برای مدل‌سازی ذخیره‌سازی و رابطه‌ها طراحی شده و ممکنه فیلدهای حساس یا داخلی داشته باشه. اگه همون Entity رو مستقیم به HTTP برگردونم، هر تغییر Schema می‌تونه قرارداد API و امنیت خروجی رو تحت تأثیر قرار بده. Response DTO مرز رو روشن‌تر می‌کنه.

**Example** UserEntity دارای passwordHash، tokenVersion و internalFlags هست. PublicUserDto فقط id و name و فیلدهای مجاز رو Serialize می‌کنه.

**Follow-up** DTO Mapping، Serialization، Exclude و جلوگیری از Excessive Data Exposure.

## 624. DTO mapping — How does ClassSerializerInterceptor help?

ClassSerializerInterceptor چه کمکی می‌کند؟

> ClassSerializerInterceptor نتیجه Handler رو با قواعد Serialization کلاس‌ها پردازش می‌کنه. می‌شه مثلا با Exclude یا Expose تصمیم گرفت چه ویژگی‌هایی در پاسخ نمایش داده بشن. باید دقت کنیم نوع واقعی خروجی و Instance بودن کلاس با تنظیمات سازگار باشه.

**Example** در UserResponse از @Exclude روی passwordHash استفاده می‌کنم و با E2E Test بررسی می‌کنم خروجی JSON هیچ فیلد محرمانه‌ای نداره.

**Follow-up** class-transformer، Plain Object در برابر Class Instance و Serialization Groups.

## 625. Interceptors — What does next.handle return?

next.handle در Interceptor چه خروجی دارد؟

> next.handle در Interceptor یک Observable از اجرای بقیه Request Pipeline برمی‌گردونه. با Operatorهایی مثل map، tap، catchError و finalize می‌تونم خروجی یا رفتار دور Handler رو مدیریت کنم. باید خود Observable رو برگردونم تا Nest چرخه اجرا رو ادامه بده.

**Example** در LoggingInterceptor قبل از next.handle زمان رو ثبت می‌کنم، بعد با finalize مدت Request رو حتی در مسیر خطا اندازه می‌گیرم.

**Follow-up** Observable، Cold execution، map در برابر tap و Exception propagation.

## 626. Interceptors — What if handle is never called?

اگر Interceptor متد handle را صدا نزند چه می‌شود؟

> اگه Interceptor متد next.handle رو صدا نزنه و خودش Observable یا پاسخ معتبر برگردونه، زنجیره پایین‌دست اجرا نمی‌شه. این رفتار برای Short-circuit عمدی مثل Cache Hit کاربرد داره، ولی اگر اتفاقی باشه Handler و اثرهای لازم اجرا نمی‌شن.

**Example** CacheInterceptor ممکنه پاسخ محصول رو از Cache برگردونه و Controller رو اجرا نکنه. این تصمیم فقط وقتی مناسبه که عملیات Read باشه و مجوزها و کلید کش درست بررسی شده باشن.

**Follow-up** Short-circuit، Cache correctness، Guard قبل از Interceptor.

## 627. Interceptors — Why use map instead of tap?

تفاوت map و tap در RxJS برای Interceptor چیست؟

> tap برای Side Effect روی جریان Observable استفاده می‌شه، مثل ثبت لاگ یا Metric، بدون اینکه خروجی اصلی رو عوض کنه. map برای تبدیل مقدار خروجی به یک مقدار جدید کاربرد داره. انتخاب اشتباه بین این دو ممکنه Response Contract رو تغییر بده.

**Example** برای ثبت مدت Handler از tap یا finalize استفاده می‌کنم، ولی اگر ساختار پاسخ رو به { data: result } تبدیل کنم از map استفاده می‌کنم.

**Follow-up** finalize، catchError، تأثیر Side Effect و تبدیل Response.

## 628. Interceptors — Why use finalize for timing?

چرا برای زمان‌گیری از finalize استفاده می‌کنیم؟

> finalize وقتی Subscription به پایان برسه، چه Complete بشه چه Error بده یا Unsubscribe بشه، اجرا می‌شه. برای زمان‌گیری کل Request Pipeline مناسب هست، چون فقط موفقیت رو اندازه نمی‌گیره. البته باید پایان واقعی HTTP یا Stream رو هم متناسب با Metric در نظر بگیریم.

**Example** در Interceptor زمان شروع رو نگه می‌دارم و در finalize مدت عملیات و Context لازم رو ثبت می‌کنم. اگه خطا رخ بده Metric زمان از دست نمی‌ره.

**Follow-up** tap، catchError، Cancellation و تفاوت زمان Handler با انتقال کامل Response.

## 629. Interceptors — Does a timeout operator cancel database work?

آیا اپراتور timeout عملیات دیتابیس را لغو می‌کند؟

> Operator timeout در RxJS انتظار برای نتیجه Observable رو محدود می‌کنه، ولی تضمین نمی‌کنه Database Query یا تماس شبکه‌ای که قبلا شروع شده واقعاً متوقف بشه. لغو کار در مقصد نیاز به پشتیبانی Client یا درایور و انتقال Cancellation داره.

**Example** اگه API بعد از دو ثانیه Timeout بده ولی SQL هنوز روی DB اجرا بشه، تعداد Connectionهای فعال همچنان بالا می‌مونه. برای Query نیز Statement Timeout یا Cancel پشتیبانی‌شده تعریف می‌کنم.

**Follow-up** AbortSignal، Statement Timeout، Idempotency و Deadline propagation.

## 630. Exception filters — What does Catch select?

دکوراتور @Catch در Exception Filter چه چیزی را تعیین می‌کند؟

> @Catch تعیین می‌کنه Exception Filter برای چه نوع Exceptionهایی اعمال بشه. می‌تونم Filter اختصاصی برای Domain Errorهای خاص یا Filter عمومی برای خطاهای مدیریت‌نشده داشته باشم. بهتره نوع خطا و نگاشت به Transport روشن باشه.

**Example** برای DuplicateEmailError یک Filter می‌نویسم که HTTP 409 و Error Code ثابت بده، بدون اینکه Stack Trace رو به Client نمایش بده.

**Follow-up** HttpException، Filter scope، ArgumentsHost و Error Contract.

## 631. Exception filters — How does ArgumentsHost expose HTTP data?

ArgumentsHost چطور اطلاعات درخواست HTTP را در اختیارمان می‌گذارد؟

> ArgumentsHost دسترسی به آرگومان‌های Context فعلی رو فراهم می‌کنه. در مسیر HTTP با switchToHttp می‌تونم Request و Response رو بگیرم. برای Exception Filter این مفیده چون نوع Transport ممکنه HTTP یا RPC یا WS باشه.

**Example** در HTTP Filter از host.switchToHttp().getResponse() برای ارسال وضعیت و JSON استفاده می‌کنم. در WebSocket باید روش پاسخ خطای همان Transport رو در نظر بگیرم.

**Follow-up** فرق ArgumentsHost و ExecutionContext، HttpAdapterHost.

## 632. Exception filters — How do you keep filters adapter independent?

چطور Filter را مستقل از HTTP Adapter بنویسیم؟

> اگه Filter رو مستقیم به متدهای Express یا Fastify وابسته کنم، تغییر HTTP Adapter می‌تونه Implementation اون رو بشکنه. با HttpAdapterHost به API عمومی Adapter دسترسی دارم و ارسال Status و Body رو مستقل‌تر انجام می‌دم.

**Example** در Filter عمومی به‌جای res.status(...).json(...) از httpAdapter.reply(response, body, status) استفاده می‌کنم تا قرارداد خطا بین Adapterها ثابت بمونه.

**Follow-up** HttpAdapterHost، Platform Express/Fastify و Exception serialization.

## 633. Exception filters — What status does an unknown exception produce?

خطای ناشناخته در NestJS چه وضعیت HTTP ایجاد می‌کند؟

> اگر خطای ناشناخته بدون مدیریت تا Nest برسه، رفتار پیش‌فرض HTTP معمولاً وضعیت 500 و پیام عمومی هست. برای Exception شناخته‌شده مثل HttpException، Status تعریف‌شده استفاده می‌شه. اطلاعات داخلی خطا رو در Logging امن نگه می‌دارم.

**Example** اگه فراخوانی DB خطای غیرمنتظره بده، کاربر پیام عمومی Internal server error می‌بینه. جزئیات Driver رو با Request ID در لاگ بررسی می‌کنم.

**Follow-up** HttpException، Custom Filter، Business Error mapping و Logging.

## 634. Exception filters — Should domain rules throw HttpException directly?

آیا منطق دامنه باید مستقیماً HttpException پرتاب کند؟

> منطق Domain بهتره قراردادهای کسب‌وکار رو بیان کنه و به HTTP وابسته نباشه. برای همین Domain Error مخصوص وضعیتی مثل NotEnoughStock تعریف می‌کنم و در Adapter HTTP یا Filter اون رو به Status مناسب مثل 409 نگاشت می‌کنم.

**Example** همون Order.cancel ممکنه از REST یا Consumer صف فراخوانی بشه. قانون ممنوعیت لغو بعد از ارسال ثابته، ولی REST خطای HTTP و Consumer تصمیم درباره پیام رو جدا می‌گیرن.

**Follow-up** Clean Architecture، Adapter، Application Service و Error Mapping.

## 635. Controllers — How do route prefixes combine?

پیشوندهای Route در NestJS چطور ترکیب می‌شوند؟

> مسیر نهایی HTTP از Global Prefix، Prefix تعریف‌شده در @Controller و Path متد مثل @Get یا @Post تشکیل می‌شه. این ترکیب رو در طراحی نسخه‌بندی و مستندسازی API در نظر می‌گیرم. Prefix controller و path decorator method با global prefix یا versioning حسب تنظیمات ترکیب می‌شوند. ترتیب routeهای خاص و parametric باید واضح باشد.

**Example** اگر Global Prefix برابر api، Controller برابر orders و Route برابر ':id' باشه، مسیر عمومی /api/orders/42 هست. نسخه API هم در صورت فعال بودن Versioning طبق تنظیم جدا اعمال می‌شه.

**Follow-up** setGlobalPrefix، exclude، Versioning و Path Params.

## 636. Controllers — What is the default POST success status?

کد موفقیت پیش‌فرض POST در NestJS چیست؟

> در NestJS برای پاسخ موفق POST به‌طور پیش‌فرض Status Code 201 استفاده می‌شه. می‌تونم با @HttpCode وضعیت مناسب دیگری مثل 202 برای پذیرش کار ناهم‌زمان تعیین کنم. معنی Status باید با نتیجه واقعی کار همخوانی داشته باشه.

**Example** بعد از ایجاد قطعی سفارش 201 می‌دم و Location رو در صورت نیاز مشخص می‌کنم. برای ساخت گزارش چنددقیقه‌ای که هنوز کامل نشده، 202 مناسب‌تره.

**Follow-up** 201 Created، 202 Accepted، 204 No Content و Idempotency.

## 637. Controllers — What changes with plain Res injection?

تزریق Res بدون گزینه passthrough چه تغییری ایجاد می‌کند؟

> وقتی @Res رو بدون passthrough تزریق می‌کنم، مسئولیت ساخت و ارسال Response اون Handler به کد برنامه واگذار می‌شه. در نتیجه باید خودم پاسخ رو با API Adapter کامل کنم و صرفاً return کردن مقدار ممکنه برای فرستادن پاسخ کافی نباشه.

**Example** برای ارسال فایل با API اختصاصی Express می‌تونم res.sendFile استفاده کنم، ولی اگر فراموش کنم Response رو پایان بدم، درخواست معلق می‌مونه.

**Follow-up** Library-specific mode، Fastify/Express و @Res({ passthrough: true }).

## 638. Controllers — Why use passthrough on Res?

گزینه passthrough در Res چه کاربردی دارد؟

> با @Res({ passthrough: true }) می‌تونم به Raw Response دسترسی بگیرم و هم‌زمان اجازه بدم Nest مقدار return شده Handler رو طبق جریان عادی خودش ارسال کنه. برای تنظیم Cookie یا Header مفیده، بدون اینکه همه منطق Serialization رو دستی مدیریت کنم.

**Example** در Login یک Cookie امن روی Response تنظیم می‌کنم و DTO موفقیت رو return می‌کنم. Nest مسئول ارسال Body باقی می‌مونه.

**Follow-up** Status Code، Cookie options و ClassSerializerInterceptor.

## 639. Controllers — Why return StreamableFile?

چرا از StreamableFile استفاده کنیم؟

> StreamableFile به Nest اجازه می‌ده Buffer یا Stream فایل رو از مسیر معمول Response برگردونه. این کار مدیریت انتقال و Headerها رو ساده و وابستگی به روش اختصاصی Express یا Fastify رو کمتر می‌کنه. برای فایل بزرگ از Stream با Backpressure استفاده می‌کنم.

**Example** برای دانلود فاکتور PDF یک ReadStream می‌گیرم و new StreamableFile(stream) برمی‌گردونم. قبل از خواندن فایل، دسترسی کاربر به سند بررسی می‌شه.

**Follow-up** Content-Disposition، Content-Type، Backpressure و Cancel هنگام Disconnect.

## 640. Bootstrap hooks — When does onModuleInit run?

onModuleInit چه زمانی اجرا می‌شود؟

> onModuleInit بعد از Resolve شدن Dependencyهای Module اجرا می‌شه. می‌تونم برای کاری که به آماده شدن همین Providerها وابسته است ازش استفاده کنم. اگر Promise برگردونم، Nest منتظر تکمیل Hook می‌مونه. onModuleInit بعد از resolve شدن dependencyهای host module فراخوانی می‌شود. برای async initialization می‌تواند Promise بازگرداند و lifecycle providerهای request-scoped متفاوت است.

**Example** یک ConfigCache بعد از آماده بودن ConfigService اطلاعات اولیه رو می‌خونه. برای دیتای ضروری در صورت عدم موفقیت Bootstrap رو با خطا متوقف می‌کنم.

**Follow-up** OnApplicationBootstrap، ترتیب Moduleها و Async Hook.

## 641. Bootstrap hooks — When does onApplicationBootstrap run?

onApplicationBootstrap چه زمانی اجرا می‌شود؟

> onApplicationBootstrap بعد از Initialize شدن Moduleهای برنامه و قبل از شروع Listening کاربرد داره. برای کاری که به آمادگی کل Container نیاز داره مناسبه. اگه Hook ناهم‌زمان باشه و منتظرش بمونیم، می‌تونه شروع دریافت ترافیک رو عقب بندازه.

**Example** قبل از شروع API، ثبت Listenerهای لازم یا بررسی Dependencyهای ضروری رو در Bootstrap انجام می‌دم. کار سنگین غیرضروری رو به زمان‌بندی جدا می‌سپارم.

**Follow-up** OnModuleInit، APP readiness و Application.listen.

## 642. Bootstrap hooks — Can async hooks delay startup?

آیا Hook ناهم‌زمان می‌تواند راه‌اندازی برنامه را به تأخیر بیندازد؟

> بله، Lifecycle Hook می‌تونه Promise برگردونه و Nest برای تکمیل مرحله مربوط منتظرش می‌مونه. از این قابلیت برای منابع ضروریهفاده می‌کنم اما روی عملیات بیرونی Timeout می‌ذارم تا Startup بدون محدودیت منتظر نمونه.

**Example** اگر onModuleInit برای Client بانک اتصال اولیه می‌سازه، مهلت مشخصی برای اون دارم. در صورت شکست ضروری، نمونه نباید آماده پذیرش پرداخت اعلام بشه.

**Follow-up** Async provider، Exception propagation، Startup Probe.

## 643. Bootstrap hooks — Do request-scoped providers receive app lifecycle hooks?

آیا Provider با Request Scope در Hookهای چرخه عمر برنامه شرکت می‌کند؟

> Providerهای Request Scoped طول عمرشان به Context درخواست وابسته هست، برای همین نباید به Hookهای Application برای مدیریت Lifecycle اون‌ها تکیه کنیم. منابع سراسری مثل Connection Pool رو در Provider ثابت مدیریت می‌کنم و منابع کوتاه‌عمر رو در مرز همون Request آزاد می‌کنم.

**Example** اگر RequestService برای هر درخواست ساخته می‌شه، انتظار ندارم onApplicationShutdown هر Instance اون رو جدا Close کنه. Database Pool باید Provider مالک مشخصی داشته باشه.

**Follow-up** Request Scope، Singleton Scope و مدیریت منابع در finally.

## 644. Bootstrap hooks — What is the shutdown hook order?

ترتیب اجرای Shutdown Hookها در NestJS چیست؟

> در Shutdown برنامه Nest اول onModuleDestroy رو اجرا می‌کنه، بعد beforeApplicationShutdown فرصت آماده‌سازی قبل از بسته شدن Connectionها رو می‌ده و در نهایت onApplicationShutdown بعد از بسته شدن منابع برنامه اجرا می‌شه. برای Signalهای سیستم باید enableShutdownHooks رو فعال کنیم.

**Example** در beforeApplicationShutdown منتظر پایان Handlerهای جاری با مهلت محدود می‌مونم. بعد از بسته شدن سرویس، در onApplicationShutdown وضعیت پایان عملیات رو ثبت می‌کنم.

**Follow-up** SIGTERM، app.close، Queue Consumer drain و Termination Grace Period.

## 645. Nest and TypeORM — Where is an entity repository registered?

Repository یک Entity را کجا ثبت می‌کنیم؟

> در NestJS با TypeORM، Repository مربوط به Entity رو در Feature Module از طریق TypeOrmModule.forFeature ثبت می‌کنیم تا Token مخصوص اون Entity در Context ماژول در دسترس قرار بگیره. اتصال اصلی معمولاً از forRoot میاد.

**Example** در OrdersModule می‌نویسم imports: [TypeOrmModule.forFeature([Order])] و داخل OrdersService از @InjectRepository(Order) استفاده می‌کنم.

**Follow-up** DataSource، Module imports/exports و named connection.

## 646. Nest and TypeORM — How do you inject a named repository?

چطور Repository متعلق به DataSource نام‌گذاری‌شده را تزریق کنیم؟

> اگر چند DataSource داشته باشیم، Token Repository باید علاوه بر Entity با نام همون DataSource سازگار باشه. در forFeature و InjectRepository اسم اتصال رو هماهنگ تعیین می‌کنم تا Provider درست Resolve بشه.

**Example** برای Orders روی DB اصلی از نام primary و برای گزارش از reporting استفاده می‌کنم. @InjectRepository(Order, 'primary') باعث می‌شه Service به اتصال موردنظر وصل بشه.

**Follow-up** getRepositoryToken، DataSource names و جلوگیری از خواندن داده قدیمی.

## 647. Nest and TypeORM — How do you mock the repository?

چطور Repository را در تست Mock کنیم؟

> در Unit Test می‌تونیم Token واقعی Repository رو با Fake یا Mock جایگزین کنیم. در NestJS از getRepositoryToken(Entity) برای پیدا کردن همون Token استفاده می‌کنم و با useValue یا overrideProvider، پیاده‌سازی آزمایشی می‌دم.

**Example** برای تست OrdersService، findOne و save رو در FakeRepository کنترل می‌کنم و رفتار دامنه رو بررسی می‌کنم. برای تست SQL و Transaction واقعی از Integration Test با موتور DB اصلی استفاده می‌کنم.

**Follow-up** TestingModule، overrideProvider، EntityManager و تفاوت Unit/Integration Test.

## 648. Nest and TypeORM — What does autoLoadEntities include?

گزینه autoLoadEntities چه Entityهایی را اضافه می‌کند؟

> autoLoadEntities در TypeOrmModule کمک می‌کنه Entityهایی که با forFeature ثبت شدن به تنظیمات Entityهای DataSource اضافه بشن. این قابلیت به معنی کشف خودکار تمام کلاس‌های پروژه یا تمام Entityهای Relation نیست.

**Example** اگر Order در OrdersModule با forFeature ثبت شده ولی AuditLog فقط در یک Relation اشاره شده باشه، نباید فرض کنم AuditLog خودکار پیدا می‌شه. ثبت Entityها رو بررسی می‌کنم.

**Follow-up** DataSource entity list، forFeature و Migration CLI.

## 649. Nest and TypeORM — Why separate CLI and Nest bootstrap concerns?

چرا کار CLI مربوط به Migration را از Bootstrap نست جدا می‌کنیم؟

> CLI مربوط به TypeORM باید DataSource و تنظیمات Schema رو بدون اجرای کامل Application Nest بارگذاری کنه. اگر Migration به Bootstrap سرور وابسته باشه، اجرا در CI یا Job انتشار سخت‌تر و دارای اثر جانبی بیشتری می‌شه.

**Example** یک فایل data-source.ts با Config مناسب CLI تعریف می‌کنم و Migrationها رو با Job مستقل اجرا می‌کنم. API فقط بعد از آماده شدن Schema سازگار منتشر می‌شه.

**Follow-up** migration:generate، migration:run، Node ESM/CommonJS و synchronize: false.

## 650. Nest messaging — Where should MessagePattern live?

@MessagePattern باید در کدام کلاس قرار بگیرد؟

> @MessagePattern برای ثبت Handler پیام در بخش Microservices Nest استفاده می‌شه و معمولا باید روی متد Controller باشه تا Nest Metadata اون رو در مسیر Transport کشف کنه. برای Eventهای بدون پاسخ، @EventPattern انتخاب مناسب‌تریه.

**Example** OrdersController با @MessagePattern('orders.get') نتیجه استعلام رو برمی‌گردونه و برای @EventPattern('orders.paid') رفتار غیرهم‌زمان مربوط رو انجام می‌ده.

**Follow-up** ClientProxy.send، emit، Request-Response و Event-based.

## 651. Nest messaging — How do you return an RPC error?

چطور خطای RPC را در Microservice نست برگردانیم؟

> در Transport مربوط به Microservices، RpcException یا Filter مخصوص RPC به ما کمک می‌کنه پیام خطا رو با قرارداد RPC منتقل کنیم. نباید فرض کنیم HttpException در همه Transportها همون معنی Status Code HTTP رو داره. Error Contract رو برای Client و Broker صریح می‌سازم.

**Example** اگر استعلام سفارش RPC برای شناسه ناموجود انجام بشه، RpcException با کد دامنه ORDER_NOT_FOUND برمی‌گردونم. Gateway در صورت ارائه HTTP می‌تونه اون رو به 404 نگاشت کنه.

**Follow-up** RpcException، RpcExceptionFilter، Observable Error و Timeout.

## 652. Nest messaging — How do you await one ClientProxy response?

چطور منتظر یک پاسخ ClientProxy بمانیم؟

> ClientProxy.send یک Observable سرد می‌ده. برای دریافت یک پاسخ می‌تونم firstValueFrom رو استفاده کنم و با timeout مهلت انتظار رو محدود کنم. باید مدیریت خطا و قطع انتظار روشن باشه، چون Timeout همیشه به معنی عدم اجرای عملیات مقصد نیست.

**Example** برای استعلام قیمت، await firstValueFrom(client.send('pricing.get', payload).pipe(timeout(500))) رو اجرا می‌کنم. اگر Deadline بگذره، نتیجه رو ناموفق یا مبهم طبق قرارداد اعلام می‌کنم.

**Follow-up** Observable subscription، send و emit، Idempotency Key.

## 653. Nest messaging — Do hybrid services inherit global pipes automatically?

آیا Microservice ترکیبی Global Pipeهای برنامه HTTP را خودکار به ارث می‌برد؟

> در Hybrid Application، تنظیمات Global برنامه HTTP لزوماً روی Microservice متصل به همون App اعمال نمی‌شن. با گزینه inheritAppConfig هنگام connectMicroservice می‌تونیم Configهای عمومی قابل ارث‌بری رو منتقل کنیم. با این حال رفتار Guard و Filter باید با Transport مقصد سازگار باشه.

**Example** اگر ValidationPipe سراسری روی HTTP فعال هست، برای Microservice هم inheritAppConfig: true رو بررسی می‌کنم و با تست واقعی Payload نامعتبر مطمئن می‌شم اعتبارسنجی درست انجام می‌شه.

**Follow-up** connectMicroservice، inheritAppConfig، ExecutionContext و Transport-specific Exception.

## 654. Nest messaging — What does a transport adapter abstract?

Transport Adapter در NestJS چه چیزی را انتزاع می‌کند؟

> Transport Adapter جزئیات اتصال و ارسال یا دریافت پیام با فناوری مشخص مثل TCP، Kafka یا RabbitMQ رو پشت API مشترک Nest قرار می‌ده. این لایه تفاوت‌های واقعی دوام پیام، Ordering و تضمین Delivery رو از بین نمی‌بره. انتخاب Transport براساس نیاز سیستم همچنان مهمه.

**Example** می‌تونم Handler سفارش رو با MessagePattern تعریف کنم، ولی در RabbitMQ باید ACK و Routing و در Kafka گروه مصرف و Offset رو به شکل مناسب مدیریت کنم.

**Follow-up** Transport.RMQ، Transport.KAFKA، ACK، Offset و Retry.

## 655. Nest WebSocket gateways — How is a gateway discovered?

NestJS چطور WebSocket Gateway را پیدا می‌کند؟

> کلاس دارای دکوراتور @WebSocketGateway با ثبت در providers ماژول توسط Nest کشف و برای مدیریت اتصال‌های WebSocket آماده می‌شه. Gateway خودش Transport ورودی هست و می‌تونه از DI Container سرویس‌هایی مثل ChatService رو دریافت کنه.

**Example** ChatGateway رو در ChatModule به عنوان Provider ثبت می‌کنم. Gateway پیام رو می‌گیره و ChatService قواعد عضویت و ثبت پیام رو انجام می‌ده.

**Follow-up** WebSocketAdapter، Provider discovery و Gateway lifecycle.

## 656. Nest WebSocket gateways — How do you subscribe to an event?

چطور روی یک Event سوکت Subscribe کنیم؟

> در NestJS با @SubscribeMessage نام Event دریافتی از Client رو روی متد Handler مشخص می‌کنم. @MessageBody داده و @ConnectedSocket اتصال مربوط رو در اختیار Handler می‌ذارن. رویداد ورودی هنوز نیاز به Validation و Authorization داره.

**Example** برای 'chat.send'، Handler ابتدا عضویت کاربر در Conversation رو بررسی و بعد پیام معتبر رو ذخیره می‌کنه. Ack یا نتیجه طبق قرارداد Socket.IO برمی‌گرده.

**Follow-up** SubscribeMessage، WsException، Pipes و Guards در WS.

## 657. Nest WebSocket gateways — Where do you inspect the client?

در Gateway چطور به Client وصل‌شده دسترسی بگیریم؟

> در Context نوع WebSocket، با switchToWs().getClient() به شیء Client وصل‌شده دسترسی داریم. در خود Handler هم می‌شه از @ConnectedSocket استفاده کرد. نوع دقیق Client به Adapter مثل Socket.IO یا ws وابسته هست.

**Example** در ChatGateway، client.id و هویت معتبر اتصال رو برای تشخیص اتصال مربوط می‌گیرم و پیام رو فقط به Room مجاز می‌فرستم.

**Follow-up** ExecutionContext.getType، WebSocketAdapter و Handshake Authentication.

## 658. Nest WebSocket gateways — Why authorize each room join?

چرا مجوز هر درخواست عضویت در Room را جدا بررسی کنیم؟

> Authentication اتصال ثابت می‌کنه Client چه هویتی داره، ولی مجوز عضویت در هر Room تصمیم جداگانه‌ای هست. اگر فقط زمان Connect هویت رو بررسی کنیم، کاربر ممکنه درخواست Join برای شناسه گفتگوی شخص دیگه بفرسته. Authorization باید روی منبع مشخص انجام بشه.

**Example** قبل از client.join(conversationId)، در ChatService بررسی می‌کنم کاربر عضو همون گفتگو باشه. تغییر عضویت بعد از اتصال رو هم در مسیر ارسال و دریافت کنترل می‌کنم.

**Follow-up** Authentication و Authorization در WS، Room Membership و Tenant Isolation.

## 659. Nest WebSocket gateways — What should handleDisconnect release?

در handleDisconnect چه منابعی را آزاد کنیم؟

> در handleDisconnect منابع وابسته به همون اتصال رو آزاد می‌کنم. Listenerها، Timerها، Subscriptionها و اطلاعات Presence اگر بعد از Disconnect باقی بمونن می‌تونن Memory Leak یا وضعیت آنلاین اشتباه ایجاد کنن. پاک‌سازی باید قابل تکرار و امن باشه.

**Example** اگه کاربر سه اتصال داره، فقط اتصال قطع‌شده رو از مجموعه Presence حذف می‌کنم و زمانی Offline اعلام می‌کنم که هیچ اتصال معتبر باقی نمانده باشه.

**Follow-up** EventEmitter.off، Memory Leak، TTL Presence و چند Device.

## 660. Nest background work — When is an in-process event sufficient?

چه زمانی رویداد داخل یک پردازش برای کار پس‌زمینه کافی است؟

> Event داخل یک Process برای Side Effectهایی مناسبه که به دوام پس از Crash نیاز ندارن یا می‌تونن از منبع دیگری دوباره ساخته بشن. EventEmitter ساده و سریع هست ولی جای Queue ماندگار برای عملیات مهم کسب‌وکار رو نمی‌گیره.

**Example** برای به‌روز کردن Metric داخلی ممکنه EventEmitter کافی باشه. برای OrderPaid که صدور فاکتور باید بعد از Crash هم انجام بشه از مسیر ماندگار مثل Outbox و Broker استفاده می‌کنم.

**Follow-up** In-process events، Integration Event، Outbox و Delivery Semantics.

## 661. Nest background work — Why use a durable job queue?

چرا برای کار پس‌زمینه از صف ماندگار استفاده می‌کنیم؟

> Durable Job Queue کار طولانی یا قابل Retry رو از Request اصلی جدا می‌کنه و در صورت خرابی Worker امکان ادامه پردازش فراهم می‌کنه. با صف می‌شه Concurrency و Backpressure رو کنترل و وضعیت Job رو پیگیری کرد. تضمین یک بار اثر همچنان نیاز به Idempotency داره.

**Example** بعد از پرداخت، Job ساخت فاکتور PDF رو ثبت می‌کنم و API منتظر تولید فایل نمی‌مونه. اگه Worker وسط ساخت قطع شد، Job دوباره پردازش و فایل با کلید پایدار ساخته می‌شه.

**Follow-up** BullMQ، Retry و Backoff، jobId، Outbox و Worker Stalled.

## 662. Nest background work — What should the job payload contain?

Payload یک Job چه اطلاعاتی داشته باشد؟

> Job Payload باید اطلاعات کافی برای شناسایی و اجرای کار رو داشته باشه. معمولاً ID موجودیت، Operation ID، ورژن موردنیاز و Context رهگیری رو قرار می‌دم. از انتقال فایل‌های حجیم و Credential غیرضروری خودداری می‌کنم و مشخص می‌کنم داده باید Snapshot باشه یا آخرین نسخه از DB خوانده بشه.

**Example** برای GenerateInvoicePdf از invoiceId، templateVersion و traceId استفاده می‌کنم. اگر مبلغ زمان خرید مهمه، فاکتور ثبت‌شده تغییرناپذیر منبع داده Worker هست.

**Follow-up** Payload Schema، Idempotency Key، Event version و PII.

## 663. Nest background work — Why can Cron run multiple times?

چرا Cron در NestJS ممکن است چند بار اجرا شود؟

> وقتی Cron داخل NestJS API فعال باشه، هر Process نمونه Scheduler خودش رو داره. اجرای چند Pod باعث می‌شه یک کار زمان‌بندی‌شده چند بار Trigger بشه، مگر مالکیت اجرا خارج از حافظه همان Process کنترل شده باشه. برای کار مهم از Job Scheduler مستقل یا Unique Constraint استفاده می‌کنم.

**Example** برای گزارش روزانه، چهار Pod ممکنه چهار Job یکسان بسازن. Unique Key tenantId و reportDate روی ثبت Job اجازه فقط یک اثر منطقی رو می‌ده.

**Follow-up** CronJob Kubernetes، Distributed Lock، Unique Constraint و Idempotency.

## 664. Nest background work — How do you test a worker without Redis?

چطور Worker را بدون Redis تست کنیم؟

> برای Unit Test Worker منطق پردازش رو از Adapter صف جدا می‌کنم و Dependencyهای بیرونی مثل Storage یا Repository رو Mock می‌کنم. اینطوری رفتار ساخت فاکتور و مدیریت خطا بدون Redis قابل تست هست. قرارداد واقعی Delivery و Retry رو در Integration Test با Broker یا Redis بررسی می‌کنم.

**Example** InvoiceWorker فقط payload رو Validate و InvoiceService.generate رو صدا می‌زنه. InvoiceService رو مستقیم با FakeStorage و Repository آزمایشی تست می‌کنم.

**Follow-up** Unit Test و Integration Test، BullMQ Processor، Retry و Duplicate Delivery.

## 1651. What is a Circular Dependency in NestJS?

Circular Dependency در NestJS چیست؟

> Circular Dependency یا وابستگی حلقوی زمانی ایجاد می‌شه که دو یا چند Component به‌صورت مستقیم یا غیرمستقیم به هم وابسته باشن و مسیر وابستگی دوباره به نقطه شروع برگرده. در NestJS اگر OrdersService برای ساخته شدن به PaymentService نیاز داشته باشه و PaymentService هم در Constructor به OrdersService وابسته باشه، DI Container برای Resolve کردن اولین Provider دوباره به همان Provider می‌رسه. چنین چرخه‌ای می‌تونه در Providerها، imports مربوط به Moduleها یا حتی Importهای فایل‌های TypeScript اتفاق بیفته و باعث خطای Resolve شدن Dependency یا undefined شدن Reference در Runtime بشه. این وضعیت Coupling رو افزایش می‌ده و تست مستقل، تغییر و نگهداری Serviceها رو سخت‌تر می‌کنه. ابتدا بررسی می‌کنم که مسئولیت‌های دو Service به‌درستی جدا شده باشند. معمولاً با استخراج یک Application Service هماهنگ‌کننده، تعریف قرارداد محدود یا انتشار Event می‌تونم چرخه رو حذف کنم. اگر Refactor فوری ممکن نباشه، در مواردی که Nest پشتیبانی می‌کنه از forwardRef برای ارجاع حلقوی Providerها یا Moduleها استفاده می‌کنم. forwardRef ارزیابی Reference رو به تأخیر می‌اندازه و وابستگی معماری رو همچنان حفظ می‌کنه.

**Example** فرض کن OrdersService برای پرداخت سفارش، PaymentService رو Inject کرده و PaymentService هم برای تغییر وضعیت سفارش به OrdersService نیاز داره. این وابستگی به‌صورت OrdersService → PaymentService → OrdersService یک چرخه می‌سازه. برای حذف چرخه، CheckoutService مستقلی ایجاد می‌کنم که هر دو Provider رو Inject کنه. ابتدا پرداخت رو با PaymentService انجام می‌ده و بعد وضعیت سفارش رو با OrdersService به‌روز می‌کنه. به این شکل سرویس‌های سفارش و پرداخت دیگر به همدیگه وابستگی مستقیم ندارن. اگر ثبت وضعیت به‌شکل Async قابل قبول باشه، انتشار OrderPaid از طریق Event پایدار هم گزینه‌ای برای جداسازی این دو بخش است.

**Follow-up** فرق Circular Provider Dependency و Circular Module Import، forwardRef، ModuleRef و Refactoring.

**کلیدواژه‌ها** circular dependency circular dependecy وابستگی حلقوی وابستگی دوری NestJS DI

## 1652. How do circular provider dependencies differ from circular module imports?

تفاوت Circular Dependency بین Providerها با Circular Import بین Moduleها چیست؟

> Circular Provider Dependency یعنی Object Graph ساخت Instanceها چرخه داره، حتی ممکنه کلاس‌ها در یک Module باشن. Circular Module Import یعنی Module A در imports به Module B وابسته است و B دوباره A رو Import کرده. ممکنه هر دو مشکل هم‌زمان وجود داشته باشن. باید مشخص کنم خطا از Metadata Moduleهاست یا از Constructor Dependencyها.

**Example** اگر Nest هنگام خواندن imports پیام undefined بده، مسیر Module Import رو بررسی می‌کنم. اگر خطا درباره Resolve کردن Constructor پارامتر Service باشه، Token و Provider Graph اون رو دنبال می‌کنم.

**Follow-up** Barrel files، forwardRef در imports و @Inject(forwardRef()) در Provider.

**کلیدواژه‌ها** module circular import provider cycle circular NestJS

## 1653. What does forwardRef() do in NestJS?

متد forwardRef در NestJS چه کاری انجام می‌دهد؟

> forwardRef یک Callback می‌گیره تا Nest ارجاع به Class یا Module رو با تأخیر Resolve کنه. اگر Circular Dependency بین Moduleها وجود داشته باشه، در imports هر دو سمت forwardRef لازم می‌شه. برای Circular Provider Dependency هم می‌تونم @Inject(forwardRef(() => OtherService)) رو در وابستگی هر دو سمت تعریف کنم. ترتیب ساخت Providerهای داخل Cycle قابل اتکا نیست، پس در Constructor نباید فرض کنم طرف مقابل کاملاً آماده‌ست. این راهکار مشکل DI Resolution رو مدیریت می‌کنه اما Coupling معماری باقی می‌مونه. ابتدا Boundaryها، Barrel Importها و استخراج Use Case یا Abstraction مشترک رو بررسی می‌کنم.

**Example** در Legacy اگر OrdersModule و PaymentsModule فعلاً همدیگه رو Import می‌کنن، forwardRef در هر دو imports استفاده می‌شه. در Refactor، CheckoutUseCase در Module مستقل هماهنگی Order و Payment رو بر عهده می‌گیره. اگر Event جایگزین می‌شه، Consistency و Failure Workflow رو هم بررسی می‌کنم.

```ts
@Module({
  imports: [forwardRef(() => PaymentsModule)],
  providers: [OrdersService],
  exports: [OrdersService],
})
class OrdersModule {}
@Module({
  imports: [forwardRef(() => OrdersModule)],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
class PaymentsModule {}
// Provider cycle: @Inject(forwardRef(() => PaymentsService)) and vice versa.
```

**Follow-up** ترتیب ساخت Providerها، forwardRef دوطرفه، Request Scope و Refactor وابستگی حلقوی.

**کلیدواژه‌ها** forwardRef forward reference circular dependency نست

## 1654. How do you resolve a circular dependency between NestJS providers?

چطور Circular Dependency دو Provider را در NestJS مدیریت کنیم؟

> ابتدا بررسی می‌کنم چرخه واقعا لازم هست یا نتیجه مسئولیت‌های اشتباهه. اگر Refactoring فوری ممکن نباشه، Nest امکان استفاده از @Inject همراه forwardRef در دو طرف ارجاع حلقوی رو می‌ده. باید از وابستگی به ترتیب ایجاد Instanceها در constructor خودداری کنیم.

**Example** در چرخه OrdersService و PaymentService، هر دو Dependency حلقوی رو با forwardRef تعریف می‌کنم. سپس برنامه رو Bootstrap و مسیر واقعی Checkout رو تست می‌کنم. در فرصت بعدی منطق هماهنگی رو به CheckoutService منتقل می‌کنم.

```ts
// In OrdersService:
constructor(
  @Inject(forwardRef(() => PaymentService))
  private readonly payments: PaymentService,
) {}
```

**Follow-up** تفاوت Provider cycle و Module cycle، forwardRef، عدم اتکاء به ترتیب constructor.

**کلیدواژه‌ها** Inject forwardRef provider circular dependency

## 1655. How do you resolve circular imports between NestJS modules?

چطور Circular Import بین دو Module را در NestJS رفع کنیم؟

> اگر دو Module به API عمومی یکدیگر نیاز دارن، برای حل موقت ارجاع حلقوی می‌شه imports هر دو طرف رو با forwardRef تعریف کرد تا Nest Metadata رو در زمان مناسب Resolve کنه. Providerهایی هم که در Module دیگر مصرف می‌شن باید Export شده باشن. اگر خود Providerها هم چرخه Constructor دارن، اون بخش جداگانه نیاز به رسیدگی داره.

**Example** در OrdersModule عبارت imports: [forwardRef(() => PaymentsModule)] و در PaymentsModule ارجاع متقابل رو تعریف می‌کنم. با بررسی مرزها، ترجیح می‌دم یک Application Module هماهنگ‌کننده جای ارجاع متقابل رو بگیره.

```ts
// orders.service.ts
constructor(@Inject(forwardRef(() => PaymentService))
  private readonly payments: PaymentService) {}

// payment.service.ts
constructor(@Inject(forwardRef(() => OrdersService))
  private readonly orders: OrdersService) {}
```

**Follow-up** imports/exports، Dependency Graph، module undefined error و Provider visibility.

**کلیدواژه‌ها** forwardRef module imports exports circular module

## 1656. How can ModuleRef help with circular dependencies?

ModuleRef چه کمکی به Circular Dependency در NestJS می‌کند؟

> ModuleRef اجازه می‌ده در زمان مناسب یک Provider رو از Container دریافت کنیم، بدون اینکه هر دو طرف حتماً در Constructor به هم وابسته باشن. برای یک Provider ثابت از get و برای Scoped Provider از resolve با ContextId مناسبهفاده می‌کنم. چون این Dependency دیگه در Constructor واضح نیست، اون رو با دلیل محدود به موارد لازم می‌کنم.

**Example** یک Adapter قدیمی بعد از Initialize شدن Module به AuditService نیاز داره. به جای ساختن دستی AuditService، با ModuleRef.get به Provider موجود دسترسی می‌گیرم و ترتیب استفاده رو مدیریت می‌کنم.

```ts
// orders.module.ts
@Module({
  imports: [forwardRef(() => PaymentsModule)],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
```

**Follow-up** ModuleRef.get و resolve، onModuleInit، strict: false و Service Locator.

**کلیدواژه‌ها** ModuleRef circular dependency resolve get Service Locator

## 1657. Why can barrel files cause circular dependencies in NestJS?

چرا Barrel File مثل index.ts می‌تواند Circular Dependency ایجاد کند؟

> Barrel File معمولاً چند Export رو از فایل‌های مختلف دوباره Export می‌کنه. اگر فایل داخلی یک Feature برای دسترسی به کلاس هم‌خانواده از index.ts همون Feature Import کنه، ممکنه چرخه Import در Runtime ساخته بشه و یک Token یا Module هنگام ارزیابی undefined باشه.

**Example** در OrdersController برای OrdersService از مسیر مستقیم './orders.service' استفاده می‌کنم، نه از Barrel File خود orders. نمودار Importها رو هم در بازبینی بررسی می‌کنم.

**Follow-up** Circular Import در JavaScript، import type، Module Resolution و Dependency metadata.

**کلیدواژه‌ها** barrel file index.ts circular import undefined module

## 1658. How would you remove a circular dependency without forwardRef?

چطور Circular Dependency را بدون استفاده از forwardRef از معماری حذف کنیم؟

> اول مسئولیت‌های دو طرف رو بررسی می‌کنم تا ببینم چرا هرکدوم به جزئیات دیگری نیاز دارن. معمولا یک Use Case هماهنگ‌کننده، یک Abstraction محدود یا ارتباط با Domain/Integration Event می‌تونه چرخه رو بشکنه. انتخاب به نیاز هم‌زمان یا ناهم‌زمان بودن عملیات بستگی داره.

**Example** CheckoutService مرحله پرداخت و ثبت سفارش رو هماهنگ می‌کنه. PaymentService مسئول پرداخت و OrdersService مسئول وضعیت سفارش باقی می‌مونن. برای اطلاع‌رسانی بعد از Commit هم می‌تونم Event منتشر کنم.

**Follow-up** Coupling، DIP، Mediator، Application Service و Outbox.

**کلیدواژه‌ها** circular dependency refactor event mediator forwardRef decoupling

## 1659. How do IoC and Dependency Injection differ in NestJS?

تفاوت IoC و Dependency Injection در NestJS چیست؟

> Inversion of Control یک مفهوم کلیه که در اون Framework یا Container کنترل ساخت اجزا و بخشی از اجرای برنامه رو برعهده می‌گیره. Dependency Injection یکی از روش‌های پیاده‌سازی IoC برای تأمین Dependencyهاست. Nest Container Object Graph رو می‌سازه و وابستگی‌ها رو بر اساس Token تأمین می‌کنه.

**Example** CheckoutService خودش PaymentService رو نمی‌سازه. Module تعریف می‌کنه کدوم Provider به کدوم Token وصل بشه و Nest اون Dependency رو در Constructor قرار می‌ده.

**Follow-up** IoC Container، DI، DIP و Composition Root.

**کلیدواژه‌ها** IoC Inversion of Control DI dependency injection container

## 1660. How would you apply Dependency Inversion in a NestJS module?

چطور Dependency Inversion را در Module نست رعایت کنیم؟

> در DIP منطق High-level باید به Abstraction وابسته باشه و Infrastructure یک Implementation برای اون قرارداد ارائه بده. DI Container ارتباط Token و Concrete Provider رو در Composition Root برقرار می‌کنه. در TypeScript، Interface در Runtime حذف می‌شه، پس Nest برای resolve کردن Dependency به Token قابل اشاره مثل Symbol یا Abstract Class نیاز داره. این ساختار تغییر Gateway، کاهش Coupling و Testability رو بهتر مدیریت می‌کنه. Abstraction رو برای مرز واقعی تغییر تعریف می‌کنم؛ ساخت Interface برای هر کلاس ساده ممکنه فقط پیچیدگی اضافه کنه. برای Adapterها Contract Test و Integration Test هم لازم دارم تا جایگزینی Implementation رفتار تجاری رو بی‌صدا عوض نکنه.

**Example** یک Interface به نام PaymentGateway و Token برابر PAYMENT_GATEWAY تعریف می‌کنم. CheckoutService از @Inject(PAYMENT_GATEWAY) استفاده می‌کنه و PaymentsModule Implementation بانک واقعی یا Fake تست رو ثبت می‌کنه.

```ts
export const PAYMENT_GATEWAY = Symbol("PAYMENT_GATEWAY");
export interface PaymentGateway {
  pay(amount: number): Promise<string>;
}
@Injectable()
class CheckoutService {
  constructor(
    @Inject(PAYMENT_GATEWAY)
    private gateway: PaymentGateway,
  ) {}
}
// Module: providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatGateway }]
```

**Follow-up** فرق DI و DIP، Interface در Runtime، Provider Token و Hexagonal Architecture.

**کلیدواژه‌ها** DIP dependency inversion DI Abstraction NestJS

## 1661. What does @Inject() do and when do you need it in NestJS?

دکوراتور @Inject در NestJS چه کاری انجام می‌دهد و چه زمانی لازم است؟

> @Inject به Container می‌گه برای پارامتر Constructor یا وابستگی مشخص از چه Tokenی استفاده کنه. اگر Dependency یک Class معمولی و Metadata قابل استفاده داشته باشه، Nest اغلب نوع کلاس رو از Metadata پیدا می‌کنه. وقتی Token سفارشی مثل Symbol یا String داریم باید اون رو صریح مشخص کنیم.

**Example** Constructor مربوط به CheckoutService با @Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway تعریف می‌شه. Interface فقط قرارداد TypeScript هست و Symbol هویت Provider در Runtime رو مشخص می‌کنه.

**Follow-up** @Injectable، Custom Providers، Token identity و useExisting.

**کلیدواژه‌ها** Inject Injectable Injection Token Symbol NestJS

## 1662. What is the difference between useExisting and useClass in a singleton provider?

فرق useExisting و useClass در تعریف Singleton Provider چیست؟

> در NestJS، useClass مشخص می‌کنه که DI Container برای یک Token از چه Class Implementationای استفاده کنه و Lifecycle اون رو مدیریت کنه. اگر یک Class رو با دو Token مستقل و useClass ثبت کنم، حتی در Scope پیش‌فرض Singleton، دو Instance جداگانه ایجاد می‌شه. در مقابل، useExisting یک Alias برای Provider ثبت‌شده ایجاد می‌کنه و هر دو Token به همون Instance دسترسی دارن. بنابراین اگر هدفم استفاده از یک Instance مشترک با چند Injection Token باشه، از useExisting استفاده می‌کنم.

**Example** فرض کن LoggerService رو ثبت کردم و می‌خوام از طریق Token دیگری به نام APP_LOGGER هم به همون Instance دسترسی داشته باشم. در این حالت فقط یک Instance از LoggerService داریم، اما اگر به‌جای useExisting از useClass استفاده کنم، دو Instance مستقل ایجاد می‌شه.

```typescript
providers: [
  LoggerService,
  {
    provide: "APP_LOGGER",
    useExisting: LoggerService,
  },
];
```

**Follow-up** Singleton محدود به Container registration، Token alias و Scope Transient.

**کلیدواژه‌ها** useExisting useClass alias singleton provider NestJS

## 1663. How does NestJS discover constructor dependencies at runtime?

NestJS چطور Dependencyهای Constructor را در Runtime تشخیص می‌دهد؟

> در NestJS مکانیزم Dependency Injection براساس Reflection، Decorator Metadata و Provider Token کار می‌کنه. وقتی یک Class با دکوراتوری مثل @Injectable() یا @Controller() تعریف می‌شه و تنظیمات experimentalDecorators و emitDecoratorMetadata در TypeScript فعال باشن، کامپایلر علاوه بر تبدیل TypeScript به JavaScript، اطلاعات نوع پارامترهای Constructor رو تحت Metadataای به نام design:paramtypes در خروجی قرار می‌ده. در زمان Runtime، Nest با استفاده از کتابخانه reflect-metadata و متد Reflect.getMetadata() این اطلاعات رو می‌خونه و تشخیص می‌ده که Class به چه Dependencyهایی نیاز داره. سپس DI Container براساس Token هر Dependency، Provider مربوط به اون رو در Module فعلی یا Moduleهای Importشده‌ای که Provider رو Export کردن پیدا می‌کنه. اگر Provider وابستگی‌های دیگه‌ای داشته باشه، اون‌ها هم به‌صورت بازگشتی Resolve می‌شن و در نهایت Nest با توجه به Scope هر Provider، Instance موجود رو استفاده می‌کنه یا Instance جدیدی می‌سازه و به Constructor پاس می‌ده. در تزریق معمولی Classها، خود Reference کلاس به‌عنوان Injection Token استفاده می‌شه، نه نام کلاس یا نام پارامتر Constructor. اما Interface و Type Alias به‌خودی‌خود بعد از Compile هویت مستقلی در Runtime ندارن و Nest نمی‌تونه از روی اون‌ها Provider مناسب رو تشخیص بده. در این شرایط از @Inject() همراه با یک Token صریح مثل String، Symbol یا Class استفاده می‌کنم. این Token جایگزین Metadata استنباط‌شده برای پارامتر مربوطه می‌شه و Nest براساس اون Dependency رو Resolve می‌کنه. نکته مهم اینه که @Injectable() به‌تنهایی Provider رو در Container ثبت نمی‌کنه و Provider باید در ساختار Moduleها ثبت و در Context مصرف‌کننده قابل دسترس باشه.

**Example** فرض کن OrderService به PaymentService و OrderRepository وابسته باشه. TypeScript اطلاعات نوع این دو Dependency رو در Metadata کلاس OrderService قرار می‌ده. Nest هنگام ساخت OrderService این Metadata رو می‌خونه، Providerهای مربوطه رو Resolve می‌کنه و Instance اون‌ها رو به Constructor پاس می‌ده. اگر به‌جای PaymentService از یک Interface مثل PaymentGateway استفاده کنم، باید با @Inject و یک Token مشخص تعیین کنم چه Implementationای تزریق بشه.

**Follow-up** reflect-metadata، emitDecoratorMetadata، Token صریح و Type erasure.

**کلیدواژه‌ها** metadata reflect-metadata design:paramtypes emitDecoratorMetadata runtime dependency

## 1664. How do ExecutionContext and ArgumentsHost differ in NestJS?

تفاوت Execution Context و ArgumentsHost در NestJS چیست؟

> در NestJS، ArgumentsHost دسترسی به آرگومان‌های درخواست و نوع Context مثل HTTP، RPC و WebSocket رو فراهم می‌کنه و معمولاً در Exception Filter استفاده می‌شه. ExecutionContext از ArgumentsHost ارث‌بری می‌کنه و علاوه بر قابلیت‌های اون، با متدهای getClass() و getHandler() دسترسی به Controller و Handler جاری رو فراهم می‌کنه. به همین دلیل در Guard و Interceptor برای خواندن Metadata مربوط به Decoratorها و تصمیم‌گیری درباره رفتار درخواست کاربرد داره.

**Example** در یک RolesGuard با استفاده از ExecutionContext و Reflector، نقش‌های تعریف‌شده توسط Decorator مربوط به @Roles() رو می‌خونم و دسترسی کاربر رو بررسی می‌کنم. اما در Exception Filter با استفاده از ArgumentsHost به Request و Response دسترسی پیدا می‌کنم تا پاسخ خطای مناسب برگردونم.

**Follow-up** switchToHttp، switchToWs، getType و Reflector.

**کلیدواژه‌ها** Execution Context ExecutionContext ArgumentsHost NestJS guard filter

## 1665. What happens when a singleton provider depends on a request-scoped provider?

اگر Singleton Provider به Request-Scoped Provider وابسته باشد چه می‌شود؟

> Request Scope می‌تونه از Dependency به Consumer سرایت کنه تا داده وابسته به Request بین درخواست‌های مختلف مشترک نشه. به همین دلیل Providerی که Request-scoped Provider رو دریافت می‌کنه معمولاً خودش در Context درخواست Resolve می‌شه. این انتخاب هزینه ساخت Instance و وابستگی‌ها رو بالا می‌بره.

**Example** اگر OrdersService به CurrentUserService با Scope.REQUEST وابسته باشه، ممکنه برای هر Request ساخته بشه. اگر فقط به User ID نیاز دارم، ترجیح می‌دم ID رو صریح به Use Case بدم یا جای مناسب از AsyncLocalStorage استفاده کنم.

**Follow-up** Scope bubbling، Singleton vs Request vs Transient، Performance و ContextId.

**کلیدواژه‌ها** Scope.REQUEST request scope bubbling singleton NestJS

## 1746. How would you diagnose rising latency and RAM in a high-traffic NestJS API?

در شرایط پرترافیک با افزایش Response Time و RAM در NestJS چطور عیب‌یابی و Scaling می‌کنید؟

> اول مشخص می‌کنم کندی از افزایش ترافیک اومده یا بعد از یک Release شروع شده. p95/p99، RPS، Error Rate، CPU، RSS و heapUsed هر Pod رو کنار Event Loop Delay و DB Pool Wait قرار می‌دم. با Trace زمان Query، Network و صف انتظار رو جدا می‌کنم. اگر CPU بالاست Profile می‌گیرم و اگر Baseline Heap بعد از GC در حال رشده Heap Snapshot مقایسه‌ای می‌گیرم. بعد بر اساس Bottleneck، Concurrency رو محدود، Query رو بهینه و Readهای قابل Cache رو با TTL و Invalidation مشخص Cache می‌کنم. برای Scale Out، Podها Stateless، Session و State مشترک بیرون Process و HPA بر اساس Metric مناسب دارن. تعداد Connectionهای DB در همه Replicaها و زمان Ready شدن Pod جدید رو هم در ظرفیت‌سنجی لحاظ می‌کنم.

**Example** فرض کن Catalog بعد از کمپین کند شده و RAM Podها رشد کرده. Trace نشون می‌ده هر Request صد Query اجرا می‌کنه و تعداد Connectionهای منتظر بالا رفته. N+1 رو با Batch Loading اصلاح می‌کنم، Page Size و تعداد عملیات همزمان رو محدود می‌کنم و برای لیست عمومی Cache TTLدار با Invalidation می‌ذارم. بعد در Load Test همان RPS و الگوی داده، p99، Error Rate و روند RAM رو مقایسه می‌کنم و فقط اگر ظرفیت کافی نبود Replica اضافه می‌کنم.

**Follow-up** Profiling، Heap Snapshot، Redis، Backpressure، HPA، p99 و Connection Pool.

**کلیدواژه‌ها** nestjs performance scalability RAM latency event loop lag load test

## 1747. How do NestJS microservices communicate through RabbitMQ and Kafka?

در NestJS ارتباط Microservice با RabbitMQ یا Kafka چطور انجام می‌شود و Request-Response با Event-based چه تفاوتی دارد؟

> NestJS با Transport و ClientProxy ارتباط رو Abstraction می‌کنه. Microservice با Transport.RMQ یا Kafka راه‌اندازی و با MessagePattern برای Request-Response یا EventPattern برای Event ثبت می‌شه. send نتیجه مورد انتظار داره و emit برای انتشار Event استفاده می‌شه. در Delivery حداقل یک‌بار ممکنه پیام تکرار بشه، پس Consumer رو Idempotent طراحی می‌کنم و ثبت eventId و تغییر Domain رو در یک Transaction می‌ذارم. ACK یا Offset Commit بعد از Persist موفق انجام می‌شه.

**Example** OrderCreated بعد از ثبت سفارش از Outbox منتشر می‌شه و Notification Service مستقل مصرفش می‌کنه. برای استعلامی که پاسخ فوری لازمه Request-Response همراه Deadline می‌ذارم.

**Follow-up** ClientProxy، send/emit، noAck، prefetchCount، Offset، Outbox و DLQ.

**کلیدواژه‌ها** NestJS RabbitMQ Kafka MessagePattern EventPattern send emit idempotency

## 1748. How do you coordinate multiple repositories in one TypeORM transaction in NestJS?

در NestJS چگونه چند Repository را در یک TypeORM Transaction اجرا می‌کنید؟

> مرز Transaction رو در Application Service یا Use Case مشخص می‌کنم. با DataSource.transaction(async manager => ...) همه Repositoryهای موردنیاز رو از همون Transactional EntityManager می‌گیرم. Repository تزریق‌شده معمولی لزوماً داخل همون Transaction نیست. برای کنترل دستی از QueryRunner و try/catch/finally با commitTransaction، rollbackTransaction و release استفاده می‌کنم. ارتباط با سرویس بانکی یا Broker رو داخل Transaction طولانی نگه نمی‌دارم.

**Example** در ثبت سفارش باید کم شدن موجودی، Insert سفارش و Outbox همگی Commit یا Rollback بشن. manager.getRepository(Order) و manager.getRepository(Inventory) در همون Callback استفاده می‌شن.

```ts
await dataSource.transaction(async (manager) => {
  const inventory = manager.getRepository(Inventory);
  const result = await inventory
    .createQueryBuilder()
    .update()
    .set({ available: () => "available - 1" })
    .where("id = :id AND available > 0", { id: productId })
    .execute();
  if (result.affected !== 1) throw new Error("Out of stock");
  await manager.getRepository(Order).insert(order);
  await manager.getRepository(OutboxEvent).insert(event);
});
```

**Follow-up** Isolation Level، QueryRunner، Transactional EntityManager، Deadlock و Outbox.

**کلیدواژه‌ها** NestJS TypeORM transaction multiple repository EntityManager QueryRunner

## 1749. How do Custom Decorators work in NestJS?

Custom Decorator در NestJS چیست و تفاوت Class، Method و Parameter Decorator چیست؟

> Decorator روی Class یا Method می‌تونه Metadata ثبت کنه؛ مثلاً @Roles روی Handler یا Controller. Guard با Reflector اون Metadata رو می‌خونه و Authorization رو اعمال می‌کنه. Parameter Decorator مثل createParamDecorator مقدار یک پارامتر Handler رو از Execution Context استخراج می‌کنه. Decorator به‌تنهایی مجوز رو اجرا نمی‌کنه؛ این رفتار به Guard و Pipeline مربوطه‌ست.

**Example** @CurrentUser با createParamDecorator از context.switchToHttp().getRequest().user داده می‌گیره و Handler از @CurrentUser() user استفاده می‌کنه. @Roles('admin') فقط Metadata ثبت می‌کنه و RolesGuard نقش رو بررسی می‌کنه.

```ts
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) =>
    ctx.switchToHttp().getRequest().user,
);
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

// Controller handler; guards enforce access.
@UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
@Get('admin/profile')
profile(@CurrentUser() user: User) { return { id: user.id }; }
```

**Follow-up** SetMetadata، Reflector، createParamDecorator، ExecutionContext، Guard و ترتیب دکوراتورها.

**کلیدواژه‌ها** custom decorator method class parameter Roles CurrentUser NestJS

## 1750. How do you design consistent exception handling in NestJS?

چطور Exception Handling استاندارد در همه سرویس‌های NestJS طراحی می‌کنید؟

> Nest خطای مدیریت‌نشده رو به Exception Layer می‌سپاره. HttpException Status و Response تعریف‌شده داره و Error معمولی معمولاً به 500 عمومی تبدیل می‌شه. Exception Filter با @Catch(Type) خطاهای مشخص و با @Catch() همه Exceptionهای مربوط به Context رو مدیریت می‌کنه. Global Filter رو با APP_FILTER از طریق DI ثبت می‌کنم و Domain Errorها رو به Status، Code و Message امن همراه Request ID Map می‌کنم. برای Express و Fastify می‌تونم از HttpAdapterHost استفاده کنم. Stack، SQL و Secret در پاسخ Client نمیان و Log داخلی هم Redaction داره. Filter مربوط به HTTP جای Error Policy مستقل برای Queue Job یا unhandled rejection رو نمی‌گیره.

**Example** OrderNotFound به 404، OrderAlreadyPaid به 409 و خطای غیرمنتظره به 500 عمومی Map می‌شه. قرارداد Response مثلاً statusCode، code، message و requestId داره. RFC 9457 هم می‌تونه مبنای قرارداد استاندارد Error باشه.

```ts
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private adapterHost: HttpAdapterHost) {}
  catch(error: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const body = mapToSafeHttpError(error, ctx.getRequest().id);
    this.adapterHost.httpAdapter.reply(
      ctx.getResponse(),
      body,
      body.statusCode,
    );
  }
}
// providers: [{ provide: APP_FILTER, useClass: GlobalExceptionFilter }]
// mapToSafeHttpError maps known errors and safely logs unexpected errors.
```

**Follow-up** @Catch، APP_FILTER، HttpException، ArgumentsHost، Interceptor catchError و Error Contract.

**کلیدواژه‌ها** exception handling global filter APP_FILTER Catch HttpException Error NestJS

## 1751. How do you design module boundaries for Users, Payments and Orders?

در پروژه بزرگ User، Payment و Order چگونه Module Architecture طراحی می‌کنید؟

> Module رو حول Domain و قابلیت تجاری طراحی می‌کنم، نه بر اساس تعداد فایل‌ها. هر Module Providerهای داخلی خودش رو داره و Contract موردنیاز بقیه رو export می‌کنه. imports به Module واردشده دسترسی به Exportهای اون می‌ده. اگر Order و Payment دائماً همدیگه رو صدا می‌زنن، وابستگی رو با Application Orchestrator، Port یا Event بازطراحی می‌کنم. forwardRef برای Resolve چرخه کمک می‌کنه ولی تکرار استفاده ازش نشانه بررسی Boundary و Coupling هست.

**Example** CheckoutModule به OrderModule و PaymentModule وابسته‌ست و Use Case مشترک رو مدیریت می‌کنه. PaymentModule نیازی نداره OrdersService رو مستقیم Inject کنه.

**Follow-up** imports، providers، exports، forwardRef، Public Contract و Modular Monolith.

**کلیدواژه‌ها** NestJS module architecture modular imports providers exports forwardRef

## 1752. What does imports do in a NestJS module?

پراپرتی imports در @Module چه کاری انجام می‌دهد؟

> imports Moduleهایی رو مشخص می‌کنه که Module فعلی به Providerهای Exportشده اون‌ها نیاز داره. Nest موقع ساخت Dependency Graph این رابطه رو Resolve می‌کنه. Provider داخلی Module واردشده تا وقتی export نشه از بیرون قابل Inject نیست.

**Example** CheckoutModule با imports: [PaymentModule] می‌تونه PaymentGateway صادرشده رو Inject کنه.

**Follow-up** Module Encapsulation، exports، Dynamic Module، Global Module.

**کلیدواژه‌ها** imports @Module module dependency NestJS

## 1753. What does providers do in a NestJS module?

پراپرتی providers در @Module چیست؟

> providers به Container می‌گه برای Tokenها چه Providerهایی رو Register کنه و Dependencyها و Scope اون‌ها رو مدیریت کنه. Service یک Class معمولی با مسئولیت تجاریه که می‌تونه Provider باشه، اما Provider می‌تونه Value، Factory یا Alias هم باشه.

**Example** در PaymentModule از {provide: PAYMENT_GATEWAY,useClass: MellatGateway} استفاده می‌کنم.

**Follow-up** Provider Token، useValue، useFactory، useExisting، Scope.

**کلیدواژه‌ها** providers @Module Provider service NestJS

## 1754. What does exports do in a NestJS module?

پراپرتی exports در @Module چه کاری انجام می‌دهد؟

> exports Public API یک Module برای Dependency Injection رو مشخص می‌کنه. Provider ثبت‌شده‌ای که Export بشه برای Moduleهایی که این Module رو import کردن قابل Resolve هست. با Export کردن فقط Contract لازم، Coupling کمتر می‌شه.

**Example** PaymentModule Token پرداخت رو Export می‌کنه ولی Repository خصوصی خودش رو در دسترس همه Moduleها نمی‌ذاره.

**Follow-up** imports، Provider visibility، re-export، Module encapsulation.

**کلیدواژه‌ها** exports @Module public provider NestJS

## 1755. What is EventEmitter in NestJS and when should you use it?

EventEmitter در NestJS چیست و چه زمانی استفاده می‌شود؟

> EventEmitter برای ارتباط Event-based داخل یک Process کاربرد داره. با EventEmitterModule.forRoot و EventEmitter2 Event رو emit می‌کنم و Handler با @OnEvent ثبت می‌شه. این کار Coupling مستقیم Serviceها رو کم می‌کنه ولی Durable Queue یا Delivery بین Podها فراهم نمی‌کنه. برای کار حساس یا بین Microserviceها از Outbox و Broker استفاده می‌کنم.

**Example** بعد از ثبت Order یک رویداد داخلی برای Metrics منتشر می‌کنم. برای ارسال Invoice که نباید با Restart از بین بره، Broker و Idempotent Consumer انتخاب می‌کنم.

```ts
@Injectable()
class OrderMetrics {
  @OnEvent("order.created")
  record(event: { id: string }) {
    console.log("order created", event.id);
  }
}
// Register EventEmitterModule.forRoot() and OrderMetrics provider.
// After commit: eventEmitter.emit('order.created', { id: order.id });
```

**Follow-up** EventEmitter2، @OnEvent، emitAsync، Synchronization، Outbox و RabbitMQ.

**کلیدواژه‌ها** event emitter EventEmitter EventEmitter2 OnEvent NestJS

## 1756. What is createParamDecorator in NestJS?

createParamDecorator در NestJS چیست و چطور از آن استفاده می‌کنید؟

> createParamDecorator یک Factory برای ساخت Parameter Decorator سفارشی هست. Callback اون data و ExecutionContext رو دریافت می‌کنه و مقدار پارامتر Controller رو برمی‌گردونه. برای استخراج داده مشترک Request مفیده و Authentication و Authorization همچنان باید در Guard انجام بشن.

**Example** @CurrentUser('id') می‌تونه از ctx.switchToHttp().getRequest().user.id مقدار User ID رو به Handler بده.

**Follow-up** ExecutionContext، switchToHttp، data، Pipe و Guard.

**کلیدواژه‌ها** createParamDecorator parameter decorator CurrentUser NestJS

## 1757. What is a Provider and how does it differ from a Service and Module?

تفاوت Provider، Service و Module در NestJS چیست؟

> Provider هر Dependency ثبت‌شده‌ایه که Container می‌تونه با Token Resolve کنه. Service معمولاً یک Class مسئول Domain/Application Logic هست و به‌عنوان Provider ثبت می‌شه. Module مرز سازمان‌دهی Providers، Controllers و imports/exports هست. DI ساخت و Lifecycle Dependencyها رو مدیریت می‌کنه.

**Example** OrdersService رو در OrdersModule Provider می‌کنم و فقط Contract موردنیاز CheckoutModule رو Export می‌کنم.

**Follow-up** Dependency Injection، Token، Provider Scope، Module encapsulation.

**کلیدواژه‌ها** Provider Service Module Dependency Injection NestJS

## 1758. How do DEFAULT, REQUEST and TRANSIENT provider scopes differ?

تفاوت DEFAULT، REQUEST و TRANSIENT Scope در NestJS و اثر Request Scope بر Performance چیست؟

> DEFAULT معمولاً یک Instance به ازای Provider Registration در Container داره. REQUEST در Context هر Request Instance تازه می‌سازه و Scope می‌تونه به Service/Controllerهای وابسته سرایت کنه؛ TRANSIENT برای Consumerهای مختلف Instance اختصاصی فراهم می‌کنه. Request Scope هزینه Object Allocation، ساخت Dependency Graph و GC رو با Concurrency و طول عمر درخواست افزایش می‌ده و ممکنه p95/p99 بدتر بشه. این Scope ذاتاً Memory Leak نیست؛ Instance بدون Reference قابل جمع‌آوریه. Singleton نباید CurrentUser یا Tenant متغیر را در Field خودش نگه داره چون Requestهای همزمان بعد از await ممکنه داده هم رو overwrite کنن.

**Example** برای Request ID و Tenant Context از انتقال صریح پارامترها یا AsyncLocalStorage استفاده می‌کنم تا DB Pool، Redis و HTTP Client مشترک به ازای هر Request دوباره ساخته نشن. Request Scope رو وقتی به Lifecycle اختصاصی نیاز دارم انتخاب و با Load Test، Heap و Latency مقایسه می‌کنم.

**Follow-up** Scope bubbling، AsyncLocalStorage، Lifecycle، ContextId و Benchmark.

**کلیدواژه‌ها** DEFAULT REQUEST TRANSIENT Provider Scope NestJS performance

## 1759. When should you use Middleware, Guard and Interceptor?

برای Authentication، Authorization، Logging و Transform Response در NestJS چه زمانی Middleware، Guard یا Interceptor انتخاب می‌کنید؟

> Middleware اول Request اجرا می‌شه و برای Request ID، Logging اولیه و آماده‌سازی Context مناسبه و معمولاً Metadata Handler رو نداره. Guard با ExecutionContext و Metadata Route تصمیم می‌گیره Handler مجازه اجرا بشه؛ برای AuthGuard، Token رو Verify و Identity معتبر رو در Request ثبت می‌کنم. Guard صرفاً اگر false برگردونه معمولاً 403 می‌گیریم، برای Credential نامعتبر 401 رو با UnauthorizedException صریح می‌کنم. Authorization مربوط به مالکیت Resource در Application Policy هم بررسی می‌شه. Interceptor با Wrap کردن Handler برای Timing، Logging و Response Mapping مناسبه و Pipe بعد از Guard ورودی رو Validate/Transform می‌کنه.

**Example** AuthGuard سراسری با Fail-closed Policy هویت رو بررسی می‌کنه و فقط Endpointهای عمومی با @Public() صریح مستثنا می‌شن. RolesGuard Metadata @Roles رو می‌خونه و DocumentService مالکیت و Tenant رو Validate می‌کنه. LoggingInterceptor زمان و نتیجه Handler رو ثبت می‌کنه.

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('reports')
getReports() { return this.reportsService.findAll(); }
```

**Follow-up** Request Lifecycle، APP_GUARD، RxJS، Pipe و Exception Filter.

**کلیدواژه‌ها** middleware guard interceptor authentication authorization logging transform NestJS

## 1956. How do you use QueryRunner for manual transaction control in NestJS and TypeORM?

در NestJS و TypeORM برای کنترل دستی Commit، Rollback و Connection یک Transaction چگونه از QueryRunner استفاده می‌کنید؟

> وقتی باید Lifecycle یک Transaction رو به‌صورت دستی کنترل کنم، از QueryRunner استفاده می‌کنم. QueryRunner از DataSource یک Connection مشخص می‌گیره و با startTransaction، commitTransaction و rollbackTransaction مرز عملیات رو کنترل می‌کنیم. تمام Queryها و Repositoryهای درگیر باید از runner.manager استفاده کنن تا روی همون Connection و Transaction اجرا بشن. در finally حتماً release انجام می‌دم تا Connection Leak ایجاد نشه. اگر کنترل دستی لازم نباشه، DataSource.transaction با Callback ساده‌تره و Commit/Rollback رو خودش مدیریت می‌کنه.

**Example** برای ثبت Order و OrderItemها اگر یک Insert شکست خورد، همه عملیات Rollback می‌شن. Transaction کوتاه می‌مونه و درخواست بانک یا Broker رو داخلش منتظر نمی‌ذارم. برای انتشار Event بعد از ثبت سفارش، Outbox در همون Commit ثبت می‌شه.

```ts
const runner = dataSource.createQueryRunner();
try {
  await runner.connect();
  await runner.startTransaction();
  await runner.manager.save(Order, order);
  await runner.manager.save(OrderItem, items);
  await runner.commitTransaction();
} catch (error) {
  if (runner.isTransactionActive) await runner.rollbackTransaction();
  throw error;
} finally {
  await runner.release();
}
```

**Follow-up** Transactional EntityManager، Isolation Level، Connection Pool، Deadlock/40001، Retry کامل Transaction و Outbox.

**کلیدواژه‌ها** NestJS TypeORM QueryRunner manual transaction commit rollback release manager connection

## 1957. How do you diagnose and eliminate N+1 queries in a NestJS API?

مشکل N+1 Query در NestJS و TypeORM چیست و چگونه آن را تشخیص می‌دهید و برطرف می‌کنید؟

> N+1 وقتی رخ می‌ده که یک Query برای دریافت N رکورد اجرا کنم و بعد برای Relation هر رکورد یک Query جدا بزنم. مثلاً ۱۰۰ User و سفارش‌هاشون می‌تونه ۱۰۱ Query تولید کنه. Lazy Loading، Loop داخل Service و GraphQL Resolver از محل‌های رایج ایجادش هستن. Promise.all تعداد Queryها رو کم نمی‌کنه و حتی می‌تونه Connection Pool رو اشباع کنه. با Query Count در Trace/Log مشکل رو پیدا و بر اساس حجم داده از Join، Batch Query با IN، DataLoader وابسته به Request یا Projection استفاده می‌کنم. Join چند رابطه one-to-many ممکنه Row Multiplication و Hydration پرهزینه بسازه.

**Example** برای لیست ۲۰ User همراه Orders ابتدا Userهای همون Page رو می‌گیرم و بعد سفارش‌ها رو با یک Query بر اساس userIdهای همون صفحه می‌خونم. اگر فقط count سفارش رو لازم دارم، Aggregate Query می‌زنم و کل Relation رو Load نمی‌کنم.

```ts
const users = await userRepository.find({ take: 20, order: { id: "ASC" } });
const ids = users.map((user) => user.id);
const orders = ids.length
  ? await orderRepository.findBy({ userId: In(ids) })
  : [];
const byUser = new Map<number, Order[]>();
for (const order of orders) {
  const list = byUser.get(order.userId) ?? [];
  list.push(order);
  byUser.set(order.userId, list);
}
return users.map((user) => ({
  id: user.id,
  orders: byUser.get(user.id) ?? [],
}));
```

**Follow-up** leftJoinAndSelect، Lazy/Eager Loading، DataLoader، Row Multiplication، Pagination و EXPLAIN ANALYZE.

**کلیدواژه‌ها** NestJS TypeORM N+1 query N plus one lazy loading DataLoader batch loading join

## 1958. How can Event Listener registration cause a memory leak in a long-lived NestJS service?

چطور ثبت مکرر Event Listener در یک سرویس طولانی‌عمر NestJS باعث Memory Leak می‌شود و چطور آن را رفع می‌کنید؟

> وقتی Listener روی EventEmitter ثبت می‌شه، Emitter یک Reference به Function نگه می‌داره. اگر در هر Request یا Reconnect یک Callback جدید ثبت کنم و حذفش نکنم، Listenerهای قبلی زنده می‌مونن و Closure اون‌ها ممکنه به Request، User، Socket یا Buffer اشاره کنه. این هم Retention حافظه ایجاد می‌کنه و هم باعث می‌شه یک Event چند بار پردازش بشه. برای Listener دائمی Lifecycle ثبت و حذف رو مشخص می‌کنم و برای Listener موقت، همون Function Reference رو در finally با off آزاد می‌کنم. once هم اگر Event هیچ‌وقت نرسه نیازمند Deadline و Cleanup هست.

**Example** در Gateway WebSocket برای هر Socket یک Listener روی bus ثبت می‌کنم و هنگام Disconnect پاکش می‌کنم. تعداد listenerCount را بعد از تعداد ثابتی Connect/Disconnect و Heap Snapshotها رو بررسی می‌کنم. MaxListenersExceededWarning علامت احتمالی Retention هست و افزایش setMaxListeners مشکل اصلی رو رفع نمی‌کنه.

```ts
const listener = (data: Update) => processUpdate(data);
emitter.on("updated", listener);
try {
  await doWork();
} finally {
  emitter.off("updated", listener);
}
```

**Follow-up** Closure، Strong Reference، Retaining Path، onModuleDestroy، once، --trace-warnings و Timer Cleanup.

**کلیدواژه‌ها** NestJS Node.js EventEmitter event listener memory leak listenerCount MaxListenersExceededWarning cleanup

## 1959. How would you choose a modular monolith for a small NestJS product with coupled domains?

برای محصول NestJS با تیم کوچک و Domainهای وابسته، Modular Monolith یا Microservices را چطور انتخاب می‌کنید؟

> در این شرایط معمولاً Modular Monolith نقطه شروع منطقیه چون تیم با یک Deployment و زیرساخت کمتر می‌تونه روی Domain و Product تمرکز کنه. Microservices امکان Scale و Release مستقل رو می‌دن، اما هزینه Network Failure، Observability، Distributed Consistency و عملیات سرویس‌ها رو به تیم تحمیل می‌کنن. Monolith رو با Moduleهای Cohesive، Public Contract کوچک، مالکیت داده و جهت وابستگی صریح طراحی می‌کنم. اگر Boundary هنوز مشخص نیست، جدا کردن زودهنگام سرویس می‌تونه Distributed Monolith بسازه. تصمیم استخراج سرویس رو براساس نیاز واقعی Scale، Deployment یا Isolation و توان تیم می‌گیرم.

**Example** OrdersModule، PaymentsModule و InventoryModule در یک NestJS App هستن. Orders فقط Contract رزرو موجودی و ثبت پرداخت رو مصرف می‌کنه و به Repository داخلی Inventory دست نمی‌زنه. CheckoutUseCase هماهنگی جریان رو انجام می‌ده. اگر گزارش‌گیری Workload مستقل سنگینی پیدا کرد، اون بخش رو با Contract و مالکیت مشخص جدا می‌کنم.

**Follow-up** DDD Bounded Context، Module imports/exports، Distributed Monolith، ADR، Strangler Pattern و Failure Isolation.

**کلیدواژه‌ها** NestJS modular monolith microservices small team architecture module boundary coupled domains

## 1960. How would you implement reliable asynchronous communication using NestJS and RabbitMQ?

برای ارتباط قابل‌اطمینان بین دو سرویس NestJS چرا از RabbitMQ استفاده می‌کنید و تفاوت آن با EventEmitter چیست؟

> EventEmitter داخل همون Process برای اعلان Event به Listenerهای ثبت‌شده مناسبه و Delivery پایدار بعد از Restart فراهم نمی‌کنه. RabbitMQ پیام‌ها رو بین Processها و سرویس‌ها Route و Buffer می‌کنه و با تنظیمات مناسب می‌تونه Redelivery و Durability فراهم کنه. در Production از Durable Queue و Persistent Message، Publisher Confirm و کنترل پیام Unroutable استفاده می‌کنم. برای Consumer noAck:false، Prefetch متناسب، ACK بعد از Commit، Retry محدود و DLQ تعریف می‌کنم. Publisher Confirm یعنی Broker پیام رو طبق قرارداد پذیرفته، نه اینکه پردازش Business Logic Consumer تمام شده. Outbox و Idempotent Consumer مرز DB و Messaging رو هماهنگ می‌کنن.

**Example** OrderService پس از Commit رویداد OrderCreated رو از Outbox به RabbitMQ منتشر می‌کنه. InvoiceWorker حتی بعد از تمام شدن HTTP Request اون رو دریافت می‌کنه. اگر Worker قبل ACK از کار افتاد، پیام ممکنه دوباره تحویل داده بشه و اثر تجاری با messageId یکتا کنترل می‌شه.

```text
Order DB transaction → Outbox → Producer / Publisher Confirm
 → Exchange → Durable Queue → Consumer DB transaction → ACK
```

**Follow-up** @EventPattern، ClientProxy.emit، Quorum Queue، Publisher Confirm، noAck، prefetchCount، DLX/DLQ و Idempotency.

**کلیدواژه‌ها** NestJS RabbitMQ EventEmitter reliable messaging durable queue publisher confirm ACK noAck outbox

## 1961. How would you design JWT authentication and authorization in a NestJS API?

در NestJS امضای JWT چه چیزی را تضمین می‌کند، Payload رمزنگاری شده است و Refresh Token و Authorization چگونه مدیریت می‌شوند؟

> JWT امضاشده معمولاً به شکل JWS شامل Header، Payload و Signature هست. اگر Algorithm و Key معتبر باشن، Signature به بررسی Integrity و Authenticity محتوای امضاشده کمک می‌کنه. Payload Base64URL فقط Encoding و قابل خوندنه؛ برای Confidentiality باید از راهکار جدا مثل JWE استفاده کرد و Secret غیرضروری داخل Token نمی‌ذارم. AuthGuard باید Allowlist الگوریتم، Signature، exp، nbf، iss، aud و نوع Token رو طبق قرارداد بررسی کنه. Authentication هویت رو مشخص می‌کنه و Authorization مجوز Action/Resource رو بررسی می‌کنه. Access Token معمولاً کوتاه‌عمره و Refresh Token می‌تونه opaque باشه؛ Rotation، Reuse Detection یا روش Sender-constrained و Revocation مناسب مهمن.

**Example** JwtAuthGuard هویت معتبر رو در request.user قرار می‌ده و Policy جدا بررسی می‌کنه آیا کاربر اجازه حذف سند Tenant خودش رو داره. Credential نامعتبر 401 و Identity فاقد مجوز معمولاً 403 می‌گیره. Refresh Endpoint توکن قبلی رو اتمیک Consume می‌کنه و Token جدید صادر می‌کنه.

```ts
@UseGuards(JwtAuthGuard, DocumentPolicyGuard)
@Delete(':id')
remove(@Param('id') id: string, @CurrentUser() user: Principal) {
  return this.documents.removeForPrincipal(id, user);
}
```

**Follow-up** JWS vs JWE، HS256/RS256، JWKS، Refresh Rotation، 401/403، Cookie/CSRF و Token Revocation.

**کلیدواژه‌ها** NestJS JWT signature payload refresh token authentication authorization JWS JWE claims guard

## 1962. How would you investigate intermittent API timeouts with growing Pod memory and low CPU?

در Production یک NestJS API گاهی Timeout می‌دهد، CPU پایین است اما Memory Pod به‌مرور رشد می‌کند. چگونه Root Cause را پیدا می‌کنید؟

> ابتدا Impact حادثه رو با p95/p99، Error Rate، RPS، Endpoint/Podهای متأثر و زمان Deploy مشخص می‌کنم و در صورت نیاز Mitigation کنترل‌شده مثل Rollback یا Load Shedding انجام می‌دم. بعد heapUsed بعد از GC، RSS، external و arrayBuffers را با Memory Container و OOMKilled مقایسه می‌کنم تا Retention JS رو از Buffer/Native Allocation و Fragmentation جدا کنم. CPU پایین می‌تونه به معنی انتظار I/O باشه، پس در Trace، DB Pool Wait، Lock، Slow Query، HTTP Timeout، In-flight Request، Retry، Queue Lag، Event Loop Delay و GC Pause رو بررسی می‌کنم. در Replica ایزوله با فضای کافی Heap Snapshot یا Allocation Profile می‌گیرم و Retaining Path رو دنبال می‌کنم. Fix رو با Soak Test و Workload یکسان و معیار پایداری Memory و Latency تأیید می‌کنم.

**Example** اگر heapUsed بعد GC ثابت بمونه ولی external و RSS همراه دانلودهای کند رشد کنن، مسیر Buffer/Stream و Backpressure رو بررسی می‌کنم. اگر Pool Wait بالا باشه، شاید Transaction باز یا Connection Leak باعث انباشته شدن Promiseهای در انتظار شده باشه. افزایش Memory Limit فقط موقتاً Impact رو کم می‌کنه؛ بعد Fix، Alert و Regression Test تعریف می‌کنم.

```js
const { rss, heapUsed, heapTotal, external, arrayBuffers } =
  process.memoryUsage();
console.log({ rss, heapUsed, heapTotal, external, arrayBuffers });
```

**Follow-up** Incident Triage، Retained Size، Heap Snapshot Overhead، Pool Exhaustion، Event Loop Utilization، Soak Test و Postmortem.

**کلیدواژه‌ها** NestJS production timeout low CPU memory Pod leak heapUsed RSS external GC incident diagnosis

## 1963. How would you implement observability for NestJS microservices in production?

برای Observability سامانه Microservice با NestJS در Production چه Logging، Metrics و Distributed Tracing طراحی می‌کنید؟

> سه Signal رو با Context مشترک طراحی می‌کنم. Logging ساختاریافته JSON مثل Pino با service، environment، requestId، traceId و errorCode برای جزئیات واقعه مناسبه؛ داده حساس رو Redact می‌کنم. Metrics با Prometheus و Grafana نرخ Request، Error و Duration بر اساس RED و همچنین CPU، RSS، Event Loop، Pool Wait و Queue Lag رو می‌سنجه. Distributed Trace با OpenTelemetry و Collector مثل Tempo/Jaeger مسیر HTTP، Query و Broker رو نشان می‌ده و Trace Context در Header یا Metadata پیام منتقل می‌شه. برای عملیات async بسته به رابطه واقعی از Parent/Child یا Span Link استفاده می‌کنم. SLI/SLO، Alert قابل اقدام، Sampling و Runbook هم بخشی از طراحی هستن.

**Example** وقتی Checkout کند شده، با p99 Endpoint مشکل رو پیدا می‌کنم و Trace نشون می‌ده Query فقط ۳۰ms بوده ولی Pool Wait ۷۰۰ms. traceId همون Request در Log برای دیدن Error Code استفاده می‌شه. userId و requestId رو Label Prometheus نمی‌کنم چون Cardinality رو بالا می‌برن.

```text
HTTP trace → Orders Service → DB pool wait → SQL span
                           → RabbitMQ publish → Consumer span / link
```

**Follow-up** RED/USE، W3C Trace Context، OpenTelemetry، Pino، Prometheus Histogram، High Cardinality، Error Budget و Sampling.

**کلیدواژه‌ها** NestJS observability logging metrics distributed tracing OpenTelemetry Pino Prometheus Grafana RED USE

## 1964. How would you implement an idempotent RabbitMQ consumer after a database commit in NestJS?

در NestJS RabbitMQ اگر Consumer بعد از Commit و قبل از ACK متوقف شود، چگونه جلوی اجرای تکراری عملیات را می‌گیرید؟

> در At-least-once Delivery ممکنه Business Transaction Commit شده باشه ولی Broker ACK نگرفته باشه و Message رو دوباره تحویل بده. Idempotent Consumer رو با الگوی Inbox یا Processed Messages پیاده می‌کنم. برای ترکیب consumer_name و message_id یک Unique Constraint دارم. در همان DB Transaction ابتدا تلاش می‌کنم با INSERT ON CONFLICT DO NOTHING RETURNING شناسه پیام رو ثبت کنم؛ اگر جدید بود Business Logic اجرا می‌شه و اگر تکراری بود عملیات اصلی تکرار نمی‌شه. بعد از Commit موفق ACK می‌دم. اگر Transaction Rollback شد طبق نوع Failure، Retry محدود یا DLQ طراحی می‌کنم. برای اثر خارجی مثل Charge، DB Transaction به‌تنهایی کافی نیست و Outbox یا Idempotency Provider و Reconciliation لازمن.

**Example** InvoiceConsumer پس از ثبت فاکتور Crash می‌کنه. تحویل مجدد پیام با همون messageId به رکورد Inbox برخورد می‌کنه، Transaction بدون ساخت فاکتور جدید Commit و پیام ACK می‌شه. Retention جدول Dedup باید با حداکثر Replay/Redelivery سازگار باشه.

```ts
// processed_messages: PRIMARY KEY (consumer_name, message_id)
await dataSource.transaction(async (manager) => {
  const inserted = await manager.query(
    `INSERT INTO processed_messages(consumer_name, message_id)
     VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING message_id`,
    ["invoice-consumer", event.id],
  );
  if (inserted.length) await createInvoice(manager, event);
});
context.getChannelRef().ack(context.getMessage());
```

**Follow-up** Manual ACK، Unique Constraint، At-least-once، Inbox/Outbox، Redelivery، Poison Message، Retry Budget و DLQ.

**کلیدواژه‌ها** NestJS RabbitMQ idempotent consumer ACK after commit duplicate redelivery inbox processed messages

## 1965. How would you optimize a slow tenant document list endpoint in NestJS?

Endpoint لیست اسناد در NestJS با دیتابیس بزرگ کند شده. چطور Query، Index، Pagination و Serialization را بهینه می‌کنید؟

> اول Latency رو به DB Pool Wait، Query Execution، Network، ORM Hydration و Serialization تفکیک می‌کنم. SQL واقعی و Parameterها رو با EXPLAIN ANALYZE/BUFFERS در محیط امن بررسی می‌کنم تا N+1، Scan غیرضروری، Sort یا برآورد اشتباه مشخص بشه. Index رو مطابق WHERE و ORDER BY می‌سازم. در لیست بزرگ Page Size سقف داره و برای صفحات عمیق از Keyset Pagination با ترتیب قطعی و DTO Projection استفاده می‌کنم. بعد Query Count، تعداد Row، p95/p99، Payload و DB Load رو دوباره می‌سنجم. Cache Tenant-aware یا Replica رو فقط بر اساس Freshness و Bottleneck واقعی بررسی می‌کنم.

**Example** لیست آخرین اسناد یک Tenant روی created_at و id نزولی مرتب می‌شه. Cursor شامل هر دو مقدار هست و tenantId از Context معتبر گرفته می‌شه. فیلدهای Blob/Text سنگین برای لیست Load نمی‌شن و شمارش دقیق همه رکوردها فقط در صورت نیاز انجام می‌شه.

```sql
CREATE INDEX idx_documents_tenant_date_id
ON documents (tenant_id, created_at DESC, id DESC);
SELECT id, title, created_at FROM documents
WHERE tenant_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC LIMIT $4;
```

**Follow-up** Composite Index، Cursor Validation، Keyset vs OFFSET، N+1، Read Replica Lag، Tenant-aware Cache و Query Projection؛ صفحه اول شرط Cursor نداره.

**کلیدواژه‌ها** NestJS documents list performance endpoint SQL composite index cursor keyset pagination tenant query

## 1966. How do you prevent cross-tenant data leakage in a NestJS multi-tenant application?

در یک سامانه Multi-tenant با NestJS چطور Tenant Isolation را در دیتابیس، Cache و Jobها تضمین می‌کنید؟

> Tenant از Session یا Token معتبر و Membership فعلی تعیین می‌شه؛ header یا URL فقط می‌تونه انتخاب Tenant باشه و باید Authorization بشه. Context رو صریح یا با AsyncLocalStorage منتقل می‌کنم و تمام SELECT/UPDATE/DELETE/INSERTهای Tenant-owned و Policy سطح Resource باید اون رو رعایت کنن. برای Shared Schema در PostgreSQL، RLS با USING و WITH CHECK لایه دفاعی اضافه می‌ده؛ Role اجرایی نباید Owner، Superuser یا BYPASSRLS باشه و Tenant Context به شکل Transaction-local روی همون Connection تنظیم می‌شه. Unique/FKهای Tenant-aware، Cache Key، Queue Payload، Storage و Search هم باید Scope داشته باشن. نبود Context باید Fail-closed باشه.

**Example** سند با id و tenantId معتبر Query می‌شه و Policy دسترسی کاربر هم جدا بررسی می‌شه. Cache از کلید tenant:{tenantId}:document:{id} استفاده می‌کنه. با دو Tenant در E2E سناریوهای Read، Write، List، Export و Job رو بررسی می‌کنم تا کاربر Tenant A نتونه به سند B دسترسی پیدا کنه.

```sql
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_scope ON documents
USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);
-- In the same application transaction and connection:
-- SELECT set_config('app.tenant_id', $1, true);
```

**Follow-up** BOLA/IDOR، Row-Level Security، FORCE RLS، Membership، AsyncLocalStorage، Shared DB/Schema/DB-per-Tenant و Cross-tenant Test.

**کلیدواژه‌ها** NestJS multi tenant multi tenancy tenant isolation PostgreSQL RLS row level security tenant context cache

## 1967. How do you manage configuration and secrets in a production NestJS project?

در پروژه NestJS چگونه Database URL، JWT Secret، Timeout و تنظیمات Environment را مدیریت می‌کنید؟

> Configuration رو از کد جدا و با ConfigModule/ConfigService به‌صورت مرکزی، Typed و Validateشده در اختیار Providerها می‌ذارم. مقادیر ضروری در Startup بررسی می‌شن تا برنامه با Config ناقص Ready نشه. با Joi یا Validator مناسب، Type، Range و قرارداد Environment رو کنترل می‌کنم؛ Custom Configuration Factory هم Validation خودش رو می‌خواد. برای Local از .env خارج Git و .env.example بدون Secret، و در Production از Secret Manager یا Kubernetes Secret همراه RBAC و Encryption at Rest مناسب استفاده می‌کنم. Secretها در Log/Health/Exception ظاهر نمی‌شن. Rotation، Reload/Rollout، Credentialهای مجزا هر Environment و Timeout Budget سراسری رو طراحی می‌کنم.

**Example** ConfigModule قبل از Bootstrap چک می‌کنه DATABASE_URL معتبر و HTTP_TIMEOUT_MS عدد مثبت در Range مجازه. TypeOrmModule.forRootAsync و useFactory از ConfigService استفاده می‌کنن. JWT متقارن نیاز به Key تصادفی متناسب با Algorithm داره و بررسی طول تنها sanity check هست؛ در مدل نامتقارن Private/Public Key یا JWKS جدا مدیریت می‌شه.

```ts
ConfigModule.forRoot({
  isGlobal: true,
  validationSchema: Joi.object({
    NODE_ENV: Joi.string()
      .valid("development", "test", "production")
      .required(),
    DATABASE_URL: Joi.string()
      .uri({ scheme: ["postgres", "postgresql"] })
      .required(),
    JWT_SECRET: Joi.string().min(32).required(),
    HTTP_TIMEOUT_MS: Joi.number().integer().positive().max(60000).default(5000),
  }),
});
```

**Follow-up** ConfigService.getOrThrow، forRootAsync، registerAs، Secret Rotation، Vault، ConfigMap، Fail-fast و Timeout Budget.

**کلیدواژه‌ها** NestJS ConfigModule ConfigService configuration validationSchema Joi environment secrets DATABASE_URL JWT_SECRET timeout

## 1990. What are the responsibilities of a module, controller and provider in NestJS?

Module، Controller و Provider در NestJS چه وظیفه‌ای دارند؟

> Module اجزای مرتبط و وابستگی‌های آن‌ها را سازمان‌دهی می‌کند. Controller مسیرهای ورودی مانند HTTP را تعریف می‌کند. Provider یک وابستگی قابل تزریق مانند Service یا Repository است که Container نست آن را مدیریت می‌کند.

**Example** OrdersModule کنترلر و Providerهای سفارش را ثبت می‌کند، OrdersController درخواست HTTP را دریافت می‌کند و OrdersService Use Case را اجرا می‌کند.

**Follow-up** NestJS modules، controller، provider، service، dependency injection.

**کلیدواژه‌ها** NestJS modules، controller، provider، service، dependency injection

## 2022. How do you refactor boundaries in a large NestJS monorepo with an oversized CommonModule?

یک Monorepo دارای ۴۰ Module نست و CommonModule بسیار بزرگ است. مرزها را چطور اصلاح می‌کنی؟

> قابلیت‌های کسب‌وکار، وابستگی‌ها و مالک هر ماژول را مشخص می‌کنم. زیرساخت عمومی را از قراردادهای دامنه جدا، Import و Export را محدود و چرخه‌ها را مرحله‌ای حذف می‌کنم. با Architecture Test و قرارداد سازگار از برگشت وابستگی‌های نامناسب جلوگیری می‌کنم. شروع از یک قابلیت و سنجش کاهش Coupling و زمان Build بهتر از بازطراحی یکباره است.

**Example** قرارداد Logger را در زیرساخت مشترک نگه می‌دارم و Serviceهای Order و Payment را از CommonModule خارج می‌کنم؛ Lint مرز Import را کنترل می‌کند.

**Follow-up** monorepo، CommonModule، module boundary، circular dependency، architecture test.

**کلیدواژه‌ها** monorepo، CommonModule، module boundary، circular dependency، architecture test

## 2023. How do you standardize NestJS bootstrap and observability across services?

چطور استاندارد مشترک راه‌اندازی و پایش NestJS برای تمام سرویس‌ها تعریف می‌کنی؟

> قالب سبک برای Config اعتبارسنجی‌شده، Logging ساختاریافته، Trace Context، خطای پایدار، Health Check، خاموش‌شدن امن و محدودیت ورودی فراهم می‌کنم. خود سرویس مالک قواعد دامنه و SLO می‌ماند. نسخه‌بندی، آزمون سازگاری و مسیر ارتقای بستهٔ مشترک تعریف می‌کنم و میزان استفاده، هزینه و اثر آن بر حادثه‌های واقعی را می‌سنجم.

**Example** یک بسته Setup سبک برای Config، Trace ID، Validation، Health Check و Shutdown ارائه می‌کنم و آن را با چند سرویس پایلوت آزمایش می‌کنم.

**Follow-up** NestJS bootstrap، observability، configuration، graceful shutdown، platform.

**کلیدواژه‌ها** NestJS bootstrap، observability، configuration، graceful shutdown، platform

## 2024. Should all NestJS teams use exactly the same Clean Architecture layers?

آیا بهتر است تمام تیم‌ها به یک ساختار دقیق Clean Architecture در NestJS ملزم شوند؟

> خیر؛ جهت وابستگی و مالکیت دامنه ارزشمند است ولی تعداد لایه و Interface باید متناسب با پیچیدگی باشد. قواعد مشترک روی مرزهای پرریسک، جداسازی Transport از منطق و قابلیت تست متمرکز می‌شوند. سرویس CRUD ساده نباید مجبور به ایجاد لایه‌های بدون ارزش شود. موارد استثنا و نتیجهٔ معماری با شواهد بررسی می‌شوند.

**Example** برای سرویس CRUD ساده Controller و Application Service کافی است؛ برای پرداخت پیچیده Domain و Portهای مستقل را جدا می‌کنم.

**Follow-up** Clean Architecture، design trade off، overengineering، NestJS، domain.

**کلیدواژه‌ها** Clean Architecture، design trade off، overengineering، NestJS، domain

## 2047. How do NestJS request lifecycle components contribute to performance overhead?

در NestJS چه عواملی ممکن است overhead درخواست را افزایش دهند؟ نقش middleware، guard، interceptor، pipe، exception filter و serialization را در مسیر request تحلیل کنید.

> هر لایه می‌تواند هزینه CPU، تخصیص حافظه یا I/O اضافه کند. Middleware برای کار مشترک سبک، Guard برای authorization قبل از handler، Interceptor برای زمان‌سنجی و transform و Pipe برای validation ورودی استفاده می‌شود. Exception Filter روی مسیر خطا اثر دارد. Serialization اشیای بزرگ، Request Scope، reflection پرهزینه، logging همگام و فراخوانی تکراری DB یا سرویس خارجی منابع را درگیر می‌کنند. با Trace، CPU Profile، Event Loop Delay و تست بار مقایسه‌ای هزینه هر مرحله را اندازه می‌گیرم و Validation و Authorization ضروری را حفظ می‌کنم. Cache معتبر، Singleton مناسب، DTO کوچک و حذف کار تکراری می‌تواند مفید باشد.

**Example** اگر Guard برای هر Request سه Query مجزا اجرا کند، Trace هزینه آن را جدا نشان می‌دهد. Lookup مجوز را دسته‌بندی و با Cache کوتاه‌عمر قابل ابطال بهینه می‌کنم.

**Follow-up** NestJS request lifecycle، overhead، guard، interceptor، pipe، serialization.

**کلیدواژه‌ها** NestJS request lifecycle، overhead، guard، interceptor، pipe، serialization

## 2060. How do you build a reusable NestJS dynamic module with custom providers?

چگونه یک Dynamic Module قابل استفاده مجدد با Custom Provider در NestJS طراحی می‌کنید؟

> یک Module با متد register یا registerAsync تعریف می‌کنم که DynamicModule شامل providers، imports و exports را برگرداند. گزینه‌ها با Injection Token مستقل و Factory Provider ثبت می‌شوند تا Service از Config صریح و تست‌پذیر استفاده کند. برای انواع Provider از useValue، useFactory یا useExisting متناسب با Lifecycle استفاده می‌کنم. Tokenهای لازم را Export می‌کنم و جزئیات داخلی را پنهان نگه می‌دارم. اگر چند تنظیم متفاوت لازم باشد، نام یا Token هر Registration را جدا می‌کنم و از Global Module بدون نیاز اجتناب می‌کنم. در TestingModule نیز همان Token را Override می‌کنم.

**Example** StorageModule.registerAsync با ConfigService، Client مناسب S3 را در Provider با Token STORAGE_CLIENT می‌سازد. سایر Moduleها فقط StorageService صادرشده را Inject می‌کنند.

**Follow-up** DynamicModule، registerAsync، custom provider، injection token، module exports.

**کلیدواژه‌ها** DynamicModule، registerAsync، custom provider، injection token، module exports

## 2061. How do you implement a reusable dynamic ACL guard using NestJS metadata?

چگونه با Custom Decorator، Reflector و Guard، سیستم ACL پویا و قابل استفاده در چند سرویس NestJS طراحی می‌کنید؟

> Decorator مثل RequirePermission فقط Metadata عملیات موردنیاز را با SetMetadata ثبت می‌کند. Guard با Reflector و ExecutionContext Metadata کلاس و Handler را می‌خواند و Principal احراز هویت‌شده را دریافت می‌کند. سپس Policy Service با tenantId، resourceId و action مجوز ACL/RBAC/ABAC را بررسی می‌کند. پیش‌فرض Deny و کنترل مالکیت Resource در Query یا Service دامنه ضروری است. Policy Cache باید نسخه و امکان ابطال داشته باشد. قرارداد Permission را مشترک نگه می‌دارم ولی مالکیت داده و اجرای قید Tenant در سرویس دامنه باقی می‌ماند.

**Example** @RequirePermission('order:read') روی Route ثبت می‌شود و Guard پس از خواندن Metadata، مجوز خواندن همان Order و Tenant را از PolicyService بررسی می‌کند.

**Follow-up** ACL، Reflector، Guard، custom decorator، RBAC، permission policy.

**کلیدواژه‌ها** ACL، Reflector، Guard، custom decorator، RBAC، permission policy
---
مطالعهٔ تکمیلی · [Circular Dependency](https://docs.nestjs.com/fundamentals/circular-dependency) · [ModuleRef](https://docs.nestjs.com/fundamentals/module-ref) · [Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers) · [Injection Scopes](https://docs.nestjs.com/fundamentals/injection-scopes) · [Execution Context](https://docs.nestjs.com/fundamentals/execution-context)

برای مطالعهٔ بیشتر · [چرخهٔ درخواست](https://docs.nestjs.com/faq/request-lifecycle) · [DI](https://docs.nestjs.com/fundamentals/custom-providers) · [Scope](https://docs.nestjs.com/fundamentals/injection-scopes) · [Validation](https://docs.nestjs.com/techniques/validation) · [Lifecycle](https://docs.nestjs.com/fundamentals/lifecycle-events)

Tech Lead references · [Exception Filters](https://docs.nestjs.com/exception-filters) · [Configuration](https://docs.nestjs.com/techniques/configuration) · [TypeORM Transactions](https://typeorm.io/docs/transactions/) · [Node.js Events](https://nodejs.org/api/events.html) · [Heap snapshots](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [RabbitMQ Reliability](https://www.rabbitmq.com/docs/reliability) · [JWT Best Practices](https://www.rfc-editor.org/rfc/rfc8725.html) · [OpenTelemetry Signals](https://opentelemetry.io/docs/concepts/signals/) · [PostgreSQL RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)

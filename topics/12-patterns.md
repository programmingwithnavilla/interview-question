# Design Patterns and Modular Architecture

## 129. How do you apply SOLID to a payment service? ★

SOLID را در یک مثال پرداخت توضیح دهید.

> SOLID مجموعه پنج اصل طراحی نرم‌افزار است که هدف آن کاهش وابستگی بین اجزا و ساده‌تر کردن تغییرات آینده است. در یک سیستم پرداخت، SRP یعنی محاسبه مبلغ، پردازش پرداخت و ارسال رسید مسئولیت‌های جداگانه داشته باشند. OCP یعنی افزودن درگاه جدید با اضافه کردن پیاده‌سازی جدید ممکن باشد. LSP تضمین می‌کند همه درگاه‌ها قرارداد رفتاری مشترکی را رعایت کنند. ISP قابلیت‌هایی مانند پرداخت و بازپرداخت را در Interfaceهای متناسب با نیاز مصرف‌کننده قرار می‌دهد. DIP هم باعث می‌شود منطق پرداخت به Abstraction وابسته باشد و انتخاب درگاه واقعی خارج از Business Logic انجام شود. نتیجه این طراحی، امکان توسعه و تست مستقل هر بخش است.

**Example** Checkout فقط به PaymentGateway وابسته‌ست. MellatGateway و SamanGateway از طریق DI قابل جایگزینی هستن، Refund یک Capability جداست و محاسبه مبلغ و ارسال رسید هرکدوم مسئولیت مستقل دارن.

```ts
interface PaymentGateway {
  charge(amount: number): Promise<PaymentResult>;
}
interface RefundGateway {
  refund(transactionId: string): Promise<void>;
}
class CheckoutService {
  constructor(private readonly payment: PaymentGateway) {}
  checkout(amount: number) { return this.payment.charge(amount); }
}
// Register MellatGateway or a test double at the composition root.
```

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Testability.

**کلیدواژه‌ها** اصول سالید srp ocp lsp isp dip solid dependency inversion SOLID principles single responsibility open closed Liskov interface segregation dependency inversion SRP OCP LSP ISP DIP

## 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

> Strategy برای تغییر الگوریتم یا رفتار یک عملیات طراحی شده است. Factory مسئول انتخاب و ساخت Object مناسب است و Adapter وظیفه تبدیل Interface ناسازگار به Interface موردنیاز سیستم را دارد. بنابراین Strategy مشخص می‌کند عملیات چگونه انجام شود، Factory مشخص می‌کند کدام پیاده‌سازی ساخته شود و Adapter ارتباط آن پیاده‌سازی را با یک سیستم یا کتابخانه خارجی ممکن می‌کند. این سه Pattern می‌توانند همزمان در یک سیستم استفاده شوند، چون هرکدام مسئله مستقلی را حل می‌کنند.

**Example** ShippingFactory بر اساس نوع ارسال، StandardShipping یا ExpressShipping Strategy انتخاب می‌کنه. PostAdapter درخواست داخلی CalculateShipping رو به فرمت API شرکت پست تبدیل می‌کنه.

**Follow-up** Strategy vs State، Factory Method، Abstract Factory، Ports and Adapters.

**کلیدواژه‌ها** استراتژی فکتوری آداپتر design pattern طراحی

## 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

> Decorator با قرار گرفتن دور یک Object، رفتار آن را گسترش می‌دهد و Interface اصلی را حفظ می‌کند. Proxy نیز نماینده Object اصلی است، اما هدف اصلی آن مدیریت نحوه دسترسی به Object است، مانند کنترل مجوز یا ایجاد آن در اولین استفاده. Facade یک Interface ساده‌تر و سطح بالاتر در اختیار مصرف‌کننده قرار می‌دهد تا برای انجام یک عملیات درگیر چندین Component داخلی نشود. از نظر ساختار، هر سه می‌توانند از Composition استفاده کنند. هدف و مسئولیتی که برای Wrapper تعریف شده است مشخص می‌کند کدام Pattern به کار رفته است.

**Example** LoggingPaymentGateway زمان و نتیجه پرداخت رو ثبت می‌کنه، AuthorizationProxy اجازه Download رو بررسی می‌کنه و CheckoutFacade هماهنگی Order و Payment رو پشت یک API تجاری می‌ذاره.

**Follow-up** Structural Patterns، Wrapper، Composition، Proxy Invariants و Coupling.

**کلیدواژه‌ها** دکوراتور پراکسی نما wrapper

## 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

> Module Boundary مشخص می‌کند کدام رفتار و داده تحت مالکیت یک Module است و کدام بخش از آن برای سایر Moduleها قابل استفاده است. اجزای داخلی Module باید بتوانند مستقل تغییر کنند و مصرف‌کنندگان بیرونی فقط از Public Interface آن استفاده کنند. در NestJS با imports و exports دسترسی Providerها را مشخص می‌کنیم، ولی برای حفظ کامل Boundary باید جهت Importها و دسترسی به Repositoryهای داخلی را هم کنترل کنیم. Lint Rule و Architecture Test می‌توانند این محدودیت‌ها را بررسی کنند. نتیجه این است که تغییر Schema یا Business Rule یک Module به سایر بخش‌های سیستم سرایت نمی‌کند.

**Example** OrdersModule به جای UPDATE مستقیم جدول Inventory، از reserve(productId, quantity) روی Public API انبار استفاده می‌کنه. تغییر ساختار داخلی انبار نباید OrdersService رو مجبور به تغییر کنه.

**Follow-up** Module Encapsulation، Cohesion، Dependency Inversion، Circular Dependency و DDD Bounded Context.

**کلیدواژه‌ها** coupling cohesion modular architecture انسجام وابستگی

## 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

> Observer یک رابطه مستقیم بین Subject و Observerهای ثبت‌شده روی آن ایجاد می‌کند. زمانی که وضعیت Subject تغییر می‌کند، Observerها از طریق Callback یا Listener مطلع می‌شوند. در Pub/Sub، Publisher پیام را به یک Topic یا کانال منتشر می‌کند و Subscriberها از طریق واسطی مثل Broker پیام را دریافت می‌کنند. Publisher نیازی به شناخت گیرنده‌ها ندارد. تفاوت مهم، میزان Coupling و نحوه تحویل پیام است. Observer برای ارتباطات داخلی یک Process رایج است، در حالی که Pub/Sub می‌تواند ارتباط بین سرویس‌های مستقل را پوشش دهد. دوام پیام، ترتیب و Retry به امکانات پیاده‌سازی بستگی دارد.

**Example** برای تغییر محلی Config از Observer/EventEmitter استفاده می‌کنم. برای ارسال Invoice بعد از OrderCreated بین سرویس‌ها از Broker، Outbox و Idempotent Consumer استفاده می‌کنم تا Crash باعث از دست رفتن Event نشه.

**Follow-up** EventEmitter، Pub/Sub، Broker، Fan-out، Delivery Semantics و Lifecycle.

**کلیدواژه‌ها** event emitter observer pattern subject ناظر

## 1124. Single responsibility — What is a reason to change?

در اصل SRP منظور از علت تغییر چیست؟

> در Single Responsibility Principle، دلیل تغییر یعنی نوع نیازی که باعث می‌شود یک Class یا Module تغییر کند. اگر یک Class هم مسئول اجرای قوانین مالی باشد و هم مسئول تولید فایل یا ارسال پیام، تغییر هرکدام از این نیازهای مستقل باعث تغییر همان Class می‌شود. این وضعیت احتمال Regression و تداخل توسعه‌دهندگان را افزایش می‌دهد. مسئولیت‌ها را بر اساس رفتارها و تصمیم‌هایی که به یک دلیل مشترک تغییر می‌کنند گروه‌بندی می‌کنیم تا هر بخش منسجم و مستقل‌تر باشد.

**Example** InvoiceCalculator با قانون مالیات تغییر می‌کنه، InvoiceRenderer با قالب PDF و MailGateway با Provider ارسال. این سه رو در BillingUseCase هماهنگ می‌کنم.

**Follow-up** Single Responsibility Principle، Cohesion، Actor، Separation of Concerns.

**کلیدواژه‌ها** SRP Single Responsibility Principle reason to change cohesion

## 1125. Single responsibility — How do you split the service?

چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟

> برای تقسیم یک Service بزرگ ابتدا مسئولیت‌های واقعی آن و قوانینی را که باید حفظ شوند مشخص می‌کنیم. رفتارهایی که به یک Business Rule یا داده مشترک مربوط‌اند در یک Component منسجم قرار می‌گیرند و جزئیات ارتباط با دیتابیس، شبکه یا فایل در Componentهای مناسب جدا می‌شوند. Application Service همچنان مسئول هماهنگی مراحل Use Case است. قبل از Refactor باید رفتار فعلی و Transaction Boundary مشخص باشد تا با جداسازی کلاس‌ها، منطق اصلی و سازگاری داده آسیب نبیند.

**Example** InvoiceService بزرگ رو به TaxCalculator، InvoiceRenderer و NotificationGateway تقسیم می‌کنم. CreateInvoiceUseCase نتیجه رو Persist و ارسال رو زمان‌بندی می‌کنه.

```ts
class CreateInvoiceUseCase {
  constructor(
    private readonly calculator: TaxCalculator,
    private readonly renderer: InvoiceRenderer,
    private readonly repository: InvoiceRepository,
  ) {}
  async execute(order: Order) {
    const invoice = this.calculator.createInvoice(order);
    await this.repository.save(invoice);
    return this.renderer.render(invoice);
  }
}
```

**Follow-up** SRP، Application Service، Cohesion، DI و Transaction Boundary.

## 1126. Single responsibility — Does SRP mean one method per class?

آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

> SRP درباره تعداد Methodهای یک Class تصمیم نمی‌گیرد. یک Class می‌تواند چندین Method داشته باشد، به شرط اینکه همه آن‌ها در خدمت یک مسئولیت مشخص باشند و تغییراتشان به یک دلیل مشترک وابسته باشد. برای تشخیص، به رابطه داده‌ها، Business Ruleها و رفتارهای داخل Class نگاه می‌کنیم. جدا کردن هر Method در یک Class مستقل می‌تواند انسجام مدل را کاهش دهد و کد را با فراخوانی‌های غیرضروری پیچیده کند.

**Example** Order Aggregate می‌تونه addItem، removeItem و calculateTotal داشته باشه، چون این رفتارها به اعتبار و مبلغ Order مربوط می‌شن.

**Follow-up** Cohesion، Aggregate، God Object و Refactoring.

## 1127. Single responsibility — How do you spot low cohesion?

چطور Cohesion پایین یک کلاس را تشخیص دهیم؟

> Low Cohesion یعنی رفتارهای داخل یک Class ارتباط معناداری با هم ندارند. معمولاً می‌توان آن را از Methodهایی که روی داده‌ها و Dependencyهای کاملاً متفاوت کار می‌کنند یا از تغییر مداوم یک فایل برای Featureهای نامرتبط تشخیص داد. تعداد زیاد Dependencyهای Constructor هم می‌تواند نشانه‌ای برای بررسی باشد. هدف Refactor این است که رفتارهای مرتبط کنار هم قرار بگیرند و هر Component مسئول یک بخش قابل فهم از سیستم باشد.

**Example** UserService هم ارسال ایمیل، Backup فایل و محاسبه Billing رو انجام می‌ده. این رفتارها رو بر اساس Domain و دلیل تغییر به Componentهای مستقل منتقل می‌کنم.

**Follow-up** High Cohesion، Low Coupling، God Service و Change coupling.

## 1128. Single responsibility — When is splitting harmful?

چه زمانی خرد کردن کلاس ضرر دارد؟

> تقسیم Class زمانی مشکل ایجاد می‌کند که رفتارهای وابسته به یک State یا Business Rule مشترک را از هم جدا کنیم. در این حالت برای حفظ Invariant، چند Component باید مرتب با یکدیگر هماهنگ شوند و مالکیت وضعیت مبهم می‌شود. این کار می‌تواند Coupling را افزایش دهد و کنترل Transaction را سخت‌تر کند. بنابراین مرز جداسازی را بر اساس دلیل تغییر و مالکیت داده انتخاب می‌کنیم و رفتارهایی را که برای حفظ یک قانون مشترک ضروری‌اند کنار هم نگه می‌داریم.

**Example** addItem و removeItem هر دو باید Total و محدودیت موجودی Order رو حفظ کنن. جدا کردن هرکدوم به Service عمومی بدون Aggregate می‌تونه Invariant رو خراب کنه.

**Follow-up** Aggregate Boundary، cohesion، transaction consistency و cost of abstraction.

## 1129. Open closed principle — What should remain stable?

در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟

> در Open/Closed Principle ابتدا مشخص می‌کنیم چه بخشی از رفتار سیستم ثابت است و چه نوع تغییری قرار است مرتب اتفاق بیفتد. منطق ثابت در یک Component باقی می‌ماند و بخش متغیر از طریق یک Contract یا Extension Point در اختیار آن قرار می‌گیرد. با اضافه شدن یک Implementation جدید، Component اصلی همچنان از همان Contract استفاده می‌کند. عبارت Closed for Modification به پایداری منطق اصلی در برابر تغییرات مشخص مربوط است و به معنی ممنوع بودن اصلاح آن در همه شرایط نیست.

**Example** DiscountPolicy تعریف می‌کنم و VIPDiscount و SeasonalDiscount رو به Registry اضافه می‌کنم. Checkout فقط Policyها رو با Contract مشترک فراخوانی می‌کنه.

**Follow-up** Open/Closed Principle، Polymorphism، Strategy، Plugin Registry.

**کلیدواژه‌ها** OCP Open Closed Principle extension policy

## 1130. Open closed principle — How do new policies register?

چطور سیاست جدید تخفیف را ثبت کنیم؟

> برای ثبت یک Policy جدید، ابتدا Interface مشترکی تعریف می‌کنیم که مشخص کند هر Policy چه ورودی و خروجی‌ای دارد. سپس پیاده‌سازی‌ها را خارج از منطق اصلی، مثلاً در Registry، Factory یا Provider Configuration، ثبت می‌کنیم. هنگام اجرای Use Case، بخش انتخاب‌کننده بر اساس نوع درخواست Policy مناسب را پیدا می‌کند و رفتار آن اجرا می‌شود. ترتیب، اولویت و نحوه برخورد با Policy ناشناخته باید مشخص باشد تا افزودن یک Policy رفتار قبلی را به‌صورت ناخواسته تغییر ندهد.

**Example** برای PaymentStrategy، Token هر بانک رو در Module Configuration ثبت می‌کنم و GatewayResolver با bankCode پیاده‌سازی درست رو می‌گیره.

**Follow-up** Extension Point، Provider Registry، OCP، Dependency Injection.

## 1131. Open closed principle — Does OCP forbid code changes?

آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

> Open/Closed Principle به معنی ممنوع بودن تغییر کد نیست. وقتی خود Requirement، Contract یا رفتار صحیح برنامه تغییر کرده است، اصلاح کد اصلی کاملاً طبیعی است. این اصل کمک می‌کند تغییرات تکرارشونده و شناخته‌شده را به بخش‌های قابل توسعه منتقل کنیم تا برای هر مورد جدید مجبور نباشیم قسمت باثبات سیستم را دوباره ویرایش کنیم. Extension Point باید بر اساس تغییرات واقعی طراحی شود، چون ساخت Abstraction برای هر تغییر احتمالی می‌تواند پیچیدگی غیرضروری ایجاد کند.

**Example** اگر قانون مالیات کلی غلطه Calculator رو Fix می‌کنم؛ اگر فقط TaxPolicy کشور جدید اضافه شد، Implementation تازه ثبت می‌کنم.

**Follow-up** OCP، Refactoring، Abstraction cost، YAGNI.

## 1132. Open closed principle — When is a switch clearer?

چه زمانی switch از الگوی Strategy ساده‌تر است؟

> زمانی که تعداد حالت‌ها محدود، رفتارها کوتاه و مجموعه حالات از قبل مشخص است، switch می‌تواند ساده و خوانا باشد. در TypeScript حتی می‌توان با یک Discriminated Union مطمئن شد تمام حالت‌ها بررسی شده‌اند. وقتی هر شاخه منطق پیچیده یا Dependencyهای مستقل دارد و حالت‌های جدید مرتب اضافه می‌شوند، Strategy ارزش بیشتری پیدا می‌کند. معیار انتخاب، سهولت فهم و تغییر رفتار در طول عمر پروژه است.

**Example** برای سه OrderStatus ثابت از switch exhaustive استفاده می‌کنم. برای چندین Provider پرداخت که در Pluginهای آینده اضافه می‌شن، Gateway Registry مناسب‌تره.

**Follow-up** Exhaustive switch، Discriminated Union، Strategy و OCP.

## 1133. Open closed principle — How do you test extensions?

چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟

> یک Extension باید علاوه بر منطق اختصاصی خودش، قرارداد مشترکی را که Component اصلی بر اساس آن کار می‌کند رعایت کند. برای این منظور یک Contract Test مشترک تعریف می‌کنیم و همان مجموعه تست را روی تمام Implementationها اجرا می‌کنیم. سپس Business Ruleهای اختصاصی هر Implementation را جداگانه تست می‌کنیم. نحوه ثبت و انتخاب Implementation هم باید بررسی شود تا اضافه کردن گزینه جدید، رفتار گزینه‌های قبلی را تغییر ندهد.

**Example** همه PaymentGatewayها باید Amount و Currency معتبر رو قبول کنن، نتیجه استاندارد بدن و حالت Duplicate طبق Contract مدیریت بشه.

**Follow-up** LSP، contract tests، strategy registration، compatibility.

## 1134. Liskov substitution — What is substitutability?

Substitutability در اصل Liskov چیست؟

> Substitutability یا قابلیت جایگزینی در LSP یعنی هرجا یک Client انتظار یک Base Type یا Interface را دارد، بتوانیم یکی از Implementationهای آن را جایگزین کنیم و رفتار مورد انتظار Client همچنان برقرار باشد. این موضوع فقط به یکسان بودن نام Methodها و Type خروجی مربوط نیست. شرایط معتبر ورودی، تضمین نتیجه، Invariantها و معنای خطاها نیز باید با قرارداد اصلی سازگار باشند. اگر مصرف‌کننده برای هر Implementation مجبور به نوشتن شرط جداگانه شود، معمولاً باید قرارداد یا نحوه پیاده‌سازی را بررسی کنیم.

**Example** اگر PaymentGateway برای Amount مثبت تعهد نتیجه استاندارد داره، Gateway جدید نباید بدون اطلاع فقط مبلغ بالای حد خاص رو قبول کنه.

**Follow-up** Behavioral Subtyping، precondition، postcondition و Contract Test.

**کلیدواژه‌ها** LSP Liskov Substitution Principle behavioral subtyping

## 1135. Liskov substitution — Why avoid stronger preconditions?

چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟

> Precondition شرطی است که باید قبل از اجرای یک Method برقرار باشد، مثلاً معتبر بودن محدوده ورودی. طبق LSP، یک Subtype نباید نسبت به قرارداد پایه ورودی‌های معتبر کمتری را بپذیرد. چون Caller قبلاً بر اساس شرایط Base Type تصمیم گرفته است که اجرای عملیات مجاز است. اگر Implementation جدید شرط محدودکننده اضافه کند، همان ورودی معتبر می‌تواند ناگهان باعث Failure شود. محدودیت‌های واقعی یک Capability باید در Contract مشخص شوند تا مصرف‌کننده قبل از فراخوانی از آن‌ها اطلاع داشته باشد.

**Example** اگر Gateway Contract از پرداخت هر Amount مثبت پشتیبانی می‌کنه، پیاده‌سازی جدید با حداقل مبلغ متفاوت باید از Capability یا Validation قراردادی جدا استفاده کنه.

**Follow-up** LSP، stronger preconditions، capability design و validation.

## 1136. Liskov substitution — Why avoid weaker postconditions?

Postcondition در LSP چیست و چرا پیاده‌سازی جدید نباید تضمین نتیجه را ضعیف‌تر کند؟

> Postcondition تضمینی است که یک Method بعد از اجرای موفق در اختیار Caller قرار می‌دهد. در LSP، تمام Implementationهای یک Contract باید حداقل همان تضمین‌های تعریف‌شده را حفظ کنند. اگر نتیجه موفق به معنی تکمیل یک عملیات باشد، جایگزین کردن Implementation با نسخه‌ای که فقط شروع عملیات را تأیید می‌کند، قرارداد نتیجه را ضعیف می‌کند. Caller بر اساس همان تضمین تصمیم بعدی خود را گرفته است و ممکن است با تغییر Implementation وارد یک وضعیت نامعتبر شود. برای رفتارهایی با تضمین متفاوت، Contract مشخصی تعریف می‌کنیم تا معنی موفقیت برای همه طرف‌ها روشن باشد.

**Example** فرض کن DocumentService بعد از `storage.upload(file)`، وضعیت سند رو روی available می‌ذاره و لینک دانلودش رو برمی‌گردونه. اگر S3Storage منتظر اتمام Upload بمونه ولی QueueStorage قبل از ذخیره واقعی فایل Key برگردونه، لینک ممکنه 404 بده. برای حل مشکل یا QueueStorage تا تأیید ذخیره شدن منتظر می‌مونه، یا برای Upload غیرهمزمان یک Contract جدا با وضعیت pending تعریف می‌کنم.

```ts
interface StorageGateway {
  // Resolves only after the file is stored and readable.
  upload(file: Buffer): Promise<string>;
}
interface AsyncUploadGateway {
  // Resolves when the upload job has been accepted.
  enqueue(file: Buffer): Promise<{ jobId: string; status: 'pending' }>;
}
```

**Follow-up** Precondition شرط قبل از اجراست، Postcondition تضمین بعد از موفقیت، Invariant قانونی هست که در وضعیت‌های معتبر باید برقرار بمونه. Contract Testing و Result Type هم برای بررسی این تضمین‌ها مهمن.

**کلیدواژه‌ها** LSP postcondition postconditions weaker postconditions تضمین نتیجه پس شرط تضمین بعد از اجرا

## 1137. Liskov substitution — How can exceptions violate a contract?

Exception چطور باعث نقض اصل LSP و قرارداد کلاس پایه می‌شود؟

> رفتار یک Method در شرایط خطا نیز بخشی از Contract آن است. اگر Caller نوع مشخصی از Failure را می‌شناسد و بر اساس آن تصمیم تجاری می‌گیرد، همه Implementationها باید همان معنای خطا را حفظ کنند. یک Adapter ممکن است خطاهای اختصاصی SDK خودش را دریافت کند، اما مسئول تبدیل آن‌ها به خطاها یا Result Typeهای شناخته‌شده Application است. در غیر این صورت تغییر Provider می‌تواند باعث شود Caller به جای رد کردن درخواست، آن را اشتباهاً Retry کند یا یک وضعیت نامعتبر ایجاد کند. وجود Exception طبیعی است. سازگاری معنای Failure شرط قابلیت جایگزینی است.

**Example** فرض کن CheckoutService خطای PaymentDeclinedError رو به معنی رد قطعی پرداخت می‌شناسه و سفارش رو unpaid نگه می‌داره. MellatAdapter هم همین خطا رو برای عدم موجودی برمی‌گردونه، ولی یک Adapter جدید Error اختصاصی BankSDK با کد DECLINED رو مستقیم Throw می‌کنه. Service دیگه اون رو به عنوان رد قطعی نمی‌شناسه. Adapter باید Decline رو به PaymentDeclinedError تبدیل کنه و Timeout با نتیجه نامشخص رو جداگانه گزارش بده تا Retry پرداخت با Idempotency و استعلام وضعیت انجام بشه.

```text
Contract: a confirmed decline -> PaymentDeclinedError

MellatAdapter -> PaymentDeclinedError -> Checkout: unpaid
NewAdapter    -> BankSDKError        -> Checkout: unexpected failure

Fixed adapter: BankSDKError (DECLINED) -> PaymentDeclinedError
```

**Follow-up** Error Contract، Exception Mapping، Domain/Application Error، Result Type، Transient Failure، Idempotency و Contract Testing.

**کلیدواژه‌ها** LSP exception contract exceptions error mapping failure semantics خطاهای قرارداد تبدیل خطای بانک

## 1138. Liskov substitution — How do contract tests help?

Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟

> Contract Test مجموعه‌ای از تست‌های مشترک برای یک Interface یا Abstraction است. این تست‌ها ورودی‌های معتبر، نتیجه موفق، Failureهای تعریف‌شده و قوانین رفتاری مهم را مشخص می‌کنند. تمام Implementationها باید از همان تست‌ها عبور کنند تا اطمینان داشته باشیم مصرف‌کننده هنگام جایگزینی آن‌ها با رفتار غیرمنتظره مواجه نمی‌شود. برای Adapterهایی که به Infrastructure واقعی وابسته‌اند، اجرای Contract Test در برابر سرویس یا محیط آزمایشی واقعی نیز اهمیت دارد.

**Example** برای همه Gatewayها Test شارژ مبلغ معتبر، ورودی نامعتبر، خطای Timeout و Idempotency مشترک دارم و برای بانک واقعی Sandbox Integration هم اجرا می‌کنم.

**Follow-up** LSP، provider verification، Mock vs real integration.

## 1139. Interface segregation — Why avoid a large gateway interface?

چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟

> Interface Segregation Principle می‌گوید هر مصرف‌کننده باید فقط به قابلیت‌هایی وابسته باشد که برای انجام مسئولیت خودش لازم دارد. یک Gateway بزرگ ممکن است عملیات پرداخت، بازپرداخت و گزارش‌گیری را یکجا تعریف کند و در نتیجه مصرف‌کننده یا Provider به Methodهایی وابسته شود که به آن‌ها نیازی ندارد. جدا کردن Interfaceها بر اساس Capability باعث می‌شود قراردادها دقیق‌تر باشند، تغییر یک قابلیت بخش‌های نامرتبط را درگیر نکند و ساخت Mock نیز ساده‌تر شود. یک Class واقعی می‌تواند همزمان چند Interface مرتبط را پیاده‌سازی کند.

**Example** PaymentGateway فقط charge و RefundGateway فقط refund داره. درگاه بدون Refund مجبور نیست متدی پیاده‌سازی کنه که همیشه Exception بده.

**Follow-up** Interface Segregation Principle، Capability Interface، LSP و Testability.

**کلیدواژه‌ها** ISP Interface Segregation Principle capability interface

## 1140. Interface segregation — How would you define capabilities?

چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟

> Capability یعنی یک رفتار مشخص که یک Component واقعاً توانایی انجام آن را دارد. برای مدل کردن Capabilityها بررسی می‌کنیم هر مصرف‌کننده دقیقاً کدام عملیات را نیاز دارد و کدام Providerها واقعاً از آن پشتیبانی می‌کنند. سپس Interfaceهای منسجم با قرارداد ورودی، خروجی و خطای روشن تعریف می‌کنیم. لازم نیست برای هر Method یک Interface جدا داشته باشیم. عملیات‌هایی که با هم یک قابلیت واقعی را تشکیل می‌دهند می‌توانند در یک Contract قرار بگیرند.

**Example** StripeAdapter سه Contract ChargeGateway، RefundGateway و PaymentStatusGateway رو پیاده‌سازی می‌کنه؛ Gateway محدود فقط ChargeGateway هست.

**Follow-up** ISP، capability-based API، optional properties، contract granularity.

## 1141. Interface segregation — Can one class implement both?

آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

> یک Class می‌تواند چند Interface مستقل را همزمان پیاده‌سازی کند. اصل ISP به وابستگی مصرف‌کننده مربوط است. هر مصرف‌کننده فقط Contract موردنیاز خودش را می‌شناسد، حتی اگر در Runtime هر دو Contract به یک Object مشترک متصل شوند. این طراحی اجازه می‌دهد یک Provider چند قابلیت را ارائه دهد بدون اینکه همه Clientها مجبور به شناخت آن قابلیت‌ها باشند. در NestJS می‌توان برای Provider موجود چند Injection Token تعریف کرد و با useExisting همان Instance را به Tokenهای دیگر متصل کرد.

**Example** MellatGateway هم ChargeGateway و هم StatusGateway رو implements می‌کنه و در NestJS با useExisting از یک Instance مشترک استفاده می‌کنم.

**Follow-up** Multiple interfaces، useExisting، DI Token، composition.

## 1142. Interface segregation — Why avoid throwing unsupported by default?

چرا در ISP نباید Interface را با متدهایی پیاده کنیم که همیشه UnsupportedError می‌دهند؟

> مشکل متدی که همیشه UnsupportedError می‌دهد این است که Interface اعلام می‌کند Component آن قابلیت را ارائه می‌دهد، اما پیاده‌سازی در عمل قادر به انجام آن نیست. بنابراین مصرف‌کننده ممکن است یک Dependency ظاهراً معتبر دریافت کند و تنها در Runtime متوجه عدم پشتیبانی شود. در ISP قابلیت‌های مستقل را در Interfaceهای جدا تعریف می‌کنیم تا هر Provider فقط قراردادهایی را پیاده‌سازی کند که واقعاً قادر به اجرای آن‌هاست. اگر عدم پشتیبانی بخشی از رفتار تعریف‌شده یک API است، باید به‌صراحت در Contract مدل شود و Client از نحوه برخورد با آن آگاه باشد.

**Example** CheckoutService فقط ChargeGateway دریافت می‌کنه و RefundService فقط RefundGateway. MellatAdapter می‌تونه هر دو Interface رو پیاده‌سازی کنه و GiftCardGateway فقط ChargeGateway رو. اینطوری RefundService نمی‌تونه اشتباهی یک Gateway مخصوص charge رو به عنوان Dependency خودش دریافت کنه. در زمان انتخاب Provider هم Capability موردنیاز رو بررسی می‌کنم.

```ts
interface ChargeGateway {
  charge(amount: number): Promise<string>;
}
interface RefundGateway {
  refund(transactionId: string): Promise<void>;
}
class GiftCardGateway implements ChargeGateway {
  constructor(private cardApi: CardApi) {}
  charge(amount: number) { return this.cardApi.charge(amount); }
}
```

**Follow-up** ISP در طراحی Interface، LSP در حفظ رفتار Contract، Capability Interface، Unsupported Operation و انتخاب Provider.

**کلیدواژه‌ها** ISP unsupported operation unsupported error capability interface refundgateway اینترفیس تفکیک قابلیت

## 1143. Interface segregation — What changes in unit tests?

تفکیک Interface در ISP چگونه نوشتن Mock و Unit Test را آسان‌تر می‌کند؟

> تفکیک Interface باعث می‌شود یک Service فقط به Methodهای موردنیاز خودش وابسته باشد و همین موضوع Unit Test را ساده‌تر می‌کند. زمانی که Interface بزرگی داریم، برای ساخت یک Mock سازگار با آن ممکن است مجبور شویم Methodهای زیادی را تعریف کنیم، حتی اگر کد مورد تست هیچ استفاده‌ای از آن‌ها نکند. با قراردادی کوچک و مشخص، داده و رفتار آزمایشی محدود به Dependencyهای واقعی آن Use Case می‌شود. در نتیجه تغییر قابلیت‌های نامرتبط باعث تغییر Mockهای این Test نمی‌شود و تست بهتر هدف اصلی Business Logic را نشان می‌دهد.

**Example** برای Unit Test ثبت سفارش، یک Mock می‌سازم که فقط charge رو پیاده‌سازی می‌کنه و نتیجه آزمایشی برمی‌گردونه. بعد بررسی می‌کنم Checkout مبلغ درست رو به Gateway فرستاده و شناسه تراکنش رو برگردونده. اگر متد Refund تغییر کنه، نیازی به تغییر این Test ندارم.

```ts
import { expect, jest, test } from '@jest/globals';

interface ChargeGateway {
  charge(amount: number): Promise<string>;
}
class CheckoutService {
  constructor(private gateway: ChargeGateway) {}
  pay(amount: number) { return this.gateway.charge(amount); }
}
test('charges the order amount', async () => {
  const gateway: ChargeGateway = {
    charge: jest.fn<ChargeGateway['charge']>().mockResolvedValue('tx-123')
  };
  const checkout = new CheckoutService(gateway);
  await expect(checkout.pay(1000)).resolves.toBe('tx-123');
  expect(gateway.charge).toHaveBeenCalledWith(1000);
});
```

**Follow-up** Test Double، Mock، Dependency Injection، Testability، ISP و Contract Test برای Adapter واقعی.

**کلیدواژه‌ها** ISP unit tests mock smaller interface testability interface segregation testing تست واحد

## 1144. Dependency inversion — Which dependency should be inverted?

در DIP دقیقاً جهت کدام وابستگی تغییر می‌کند؟

> در Dependency Inversion Principle جهت وابستگی Source Code بین لایه‌ها تغییر می‌کند. لایه High-level مسئول Business Rule است و لایه Low-level مسئول جزئیات فنی مانند ارتباط با بانک یا دیتابیس. اگر لایه High-level مستقیماً کلاس Infrastructure را Import کند، منطق اصلی به یک Implementation خاص وابسته می‌شود. با تعریف Abstraction موردنیاز در سمت Application، کلاس Application فقط آن قرارداد را می‌شناسد و Adapter زیرساخت نیز همان قرارداد را پیاده‌سازی می‌کند. در Runtime همچنان Application رفتار Adapter را فراخوانی می‌کند، اما در سطح طراحی و Import، Infrastructure به قرارداد لایه داخلی وابسته است.

**Example** فرض کن PaymentGateway در Application تعریف شده و MellatAdapter در Infrastructure قرار داره. اگر در آینده بانک رو با SamanAdapter جایگزین کنم، فقط Adapter و Provider Configuration تغییر می‌کنن. CheckoutService همچنان charge رو با همون Contract صدا می‌زنه. Diagram زیر تفاوت جهت وابستگی کد و فراخوانی در Runtime رو نشون می‌ده.

```text
Before DIP (source dependency):
CheckoutService [Application] --> MellatAdapter [Infrastructure]

After DIP (source dependency):
CheckoutService --> PaymentGateway <-- MellatAdapter
                    [Application]     [Infrastructure]

Runtime: CheckoutService --> injected MellatAdapter.charge()
```

**Follow-up** Dependency Direction، High-level Policy، Low-level Detail، Abstraction، Ports and Adapters، Dependency Rule و Composition Root.

**کلیدواژه‌ها** DIP Dependency Inversion Principle dependency direction source code import high level low level abstraction جهت وابستگی

## 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

> Dependency Injection یک Mechanism است که تعیین می‌کند Class چگونه Dependency موردنیاز خود را دریافت کند. با انتقال مسئولیت ساخت وابستگی به یک Container یا Component بیرونی، Class می‌تواند بدون ساختن Dependency از آن استفاده کند. Dependency Inversion یک Design Principle از SOLID است که تعیین می‌کند لایه‌های High-level و Low-level به چه چیزی وابسته باشند. ممکن است یک Class از طریق Constructor یک Concrete Implementation دریافت کند و DI داشته باشد، اما همچنان به همان کلاس مشخص وابسته باشد. برای رعایت DIP، هر دو سمت به Abstraction وابسته می‌شوند و DI پیاده‌سازی مناسب را در زمان اجرا به مصرف‌کننده تحویل می‌دهد.

**Example** اگر Constructor به شکل `constructor(private gateway: MellatGateway)` باشه، NestJS می‌تونه همان کلاس رو تزریق کنه و DI رعایت شده. برای رعایت DIP، Type وابستگی رو PaymentGateway قرار می‌دم. چون Interface در Runtime جاوااسکریپت وجود نداره، یک Symbol به عنوان Injection Token تعریف می‌کنم و Container در Production سرویس بانک و در Test یک Mock رو با همون Token تحویل می‌ده. منطق CheckoutService ثابت می‌مونه و نیاز به نصب یا فراخوانی SDK بانک داخل Unit Test ندارم.

```ts
interface PaymentGateway {
  charge(amount: number): Promise<string>;
}
const PAYMENT_GATEWAY = Symbol('PAYMENT_GATEWAY');
@Injectable()
class CheckoutService {
  constructor(@Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway) {}
  charge(amount: number) { return this.gateway.charge(amount); }
}
// providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatGateway }]
```

**Follow-up** DI یعنی نحوه تأمین Dependency، DIP یعنی جهت Dependency در طراحی. IoC Container، Injection Token، Composition Root، Mock و Coupling موضوع‌های تکمیلی مهمن.

**کلیدواژه‌ها** DI DIP Dependency Injection vs Dependency Inversion

## 1146. Dependency inversion — What is the composition root?

Composition Root چیست و در NestJS وابستگی‌ها کجا به هم متصل می‌شوند؟

> Composition Root نقطه‌ای نزدیک آغاز برنامه است که در آن Implementation وابستگی‌ها انتخاب می‌شود، Instanceهای موردنیاز ساخته می‌شوند و به اجزای سیستم متصل می‌شوند. وقتی یک Use Case به یک PaymentGateway نیاز دارد، فقط قرارداد آن را در Constructor تعریف می‌کند و انتخاب نوع درگاه یا نحوه ساخت آن خارج از Business Logic انجام می‌شود. Composition Root مشخص می‌کند کدام Implementation از PaymentGateway استفاده شود و چگونه به Use Case تحویل داده شود. مجموعه Instanceهای ساخته‌شده و ارتباط وابستگی بین آن‌ها Object Graph نام دارد. در NestJS، پیکربندی Providerها و ارتباط Moduleها در ساختاری که از AppModule شروع می‌شود این نقش را دارد و DI Container بر اساس آن اجزا را می‌سازد و تزریق می‌کند. در نتیجه تغییر Implementation یک Dependency در همین نقطه مدیریت می‌شود و منطق مصرف‌کننده مستقل باقی می‌ماند.

**Example** در یک پروژه NestJS، PaymentModule توکن PAYMENT_GATEWAY رو به MellatAdapter متصل و Export می‌کنه، CheckoutModule اون رو Import می‌کنه و CheckoutService با @Inject همون Token، Gateway رو دریافت می‌کنه. AppModule، CheckoutModule رو Import می‌کنه و main.ts برنامه رو Bootstrap می‌کنه. اگر بانک عوض بشه فقط Provider Configuration رو تغییر می‌دم. در TestingModule هم می‌تونم Provider همون Token رو با Mock جایگزین کنم.

```ts
// payment.port.ts: application contract and injection token
export interface PaymentGateway {
  charge(amount: number): Promise<string>;
}
export const PAYMENT_GATEWAY = Symbol('PAYMENT_GATEWAY');

// payment.module.ts: bind and expose infrastructure implementation
@Module({
  providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatAdapter }],
  exports: [PAYMENT_GATEWAY]
})
class PaymentModule {}

// checkout.service.ts: depend on the application contract
@Injectable()
class CheckoutService {
  constructor(@Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway) {}
  pay(amount: number) { return this.gateway.charge(amount); }
}

@Module({ imports: [PaymentModule], providers: [CheckoutService] })
class CheckoutModule {}

@Module({ imports: [CheckoutModule] })
class AppModule {}

// main.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
void bootstrap();
```

**Follow-up** Composition Root، Object Graph، Dependency Injection Container، Provider Registration، Bootstrap، useClass/useValue و تفاوت Service Locator.

**کلیدواژه‌ها** composition root object graph provider registration bootstrap appmodule wiring dependency injection محل اتصال وابستگی ها

## 1147. Dependency inversion — How does a service locator differ?

Service Locator چه تفاوتی با Constructor Injection دارد؟

> Service Locator یک Component یا Registry است که به کلاس‌ها اجازه می‌دهد Dependency موردنیاز خود را در زمان اجرا پیدا کنند. در Constructor Injection خود Class اعلام می‌کند به چه وابستگی‌هایی نیاز دارد و Composition Root آن‌ها را تأمین می‌کند. بنابراین در Service Locator ممکن است یک Class داخل Methodهای خود Dependencyهایی را Resolve کند که از رابط عمومی آن قابل تشخیص نیستند. این وابستگی‌های پنهان می‌توانند تست و تحلیل رفتار را سخت‌تر کنند. برای Resolve پویای Pluginها یا Providerهایی با Scope خاص، بهتر است این مسئولیت در یک مرز مشخص از برنامه مدیریت شود.

**Example** OrdersService به جای container.get('db') داخل متد، Repository رو در Constructor می‌گیره. Resolver پویا برای Pluginها در Composition Boundary باقی می‌مونه.

**Follow-up** Hidden dependencies، ModuleRef، DI، Service Locator anti-pattern.

## 1148. Dependency inversion — When is an abstraction unnecessary?

چه زمانی Abstraction اضافه لازم نیست؟

> Abstraction زمانی ارزش دارد که بتواند مصرف‌کننده را از جزئیات متغیر یک Implementation مستقل کند. اگر رفتار یک Component ساده و باثبات است، تست آن وابستگی خارجی ندارد و نیازی به جایگزینی یا تعریف Boundary مستقل وجود ندارد، ایجاد Interface و Wrapper اضافی ممکن است فقط فهم کد را سخت‌تر کند. قبل از طراحی Abstraction بررسی می‌کنیم چه وابستگی یا نوع تغییری قرار است پشت آن پنهان شود و آیا قرارداد حاصل واقعاً برای Client معنی‌دار است.

**Example** تابع normalizePhone رو مستقیم صدا می‌زنم؛ اتصال به API SMS رو پشت SmsGateway می‌ذارم چون I/O، Mock و Providerهای جایگزین داره.

**Follow-up** YAGNI، Coupling، test seam، DIP.

## 1149. Strategy — What varies in Strategy?

در الگوی Strategy کدام قسمت تغییر می‌کند؟

> در Strategy Pattern یک عملیات می‌تواند با چند Algorithm یا Behavior مختلف انجام شود. بخش ثابت عملیات در Context قرار می‌گیرد و هر الگوریتم یک Strategy جدا است که Interface مشترک را رعایت می‌کند. Context به جای اینکه منطق همه الگوریتم‌ها را در خودش داشته باشد، Strategy انتخاب‌شده را فراخوانی می‌کند. بنابراین می‌توان رفتار را در زمان ساخت یا اجرا تغییر داد، بدون اینکه Context به جزئیات هر روش وابسته شود.

**Example** ShippingCalculator با StandardShipping و ExpressShipping هزینه و زمان تحویل رو طبق Contract مشترک محاسبه می‌کنه.

```ts
interface ShippingStrategy { cost(weight: number): number }
class StandardShipping implements ShippingStrategy {
  cost(weight: number) { return 100 + weight * 20; }
}
class ExpressShipping implements ShippingStrategy {
  cost(weight: number) { return 300 + weight * 50; }
}
const calculate = (strategy: ShippingStrategy, weight: number) =>
  strategy.cost(weight);
```

**Follow-up** Strategy Interface، Composition، OCP و selection.

**کلیدواژه‌ها** strategy pattern interchangeable algorithm استراتژی

## 1150. Strategy — Who selects the strategy?

چه بخشی Strategy مناسب را انتخاب می‌کند؟

> در Strategy Pattern باید انتخاب الگوریتم را از اجرای خود الگوریتم جدا کنیم. یک Strategy مسئول تعریف روش انجام عملیات خودش است و Context عملیات را از طریق Contract مشترک فراخوانی می‌کند. انتخاب Strategy می‌تواند توسط Caller، Factory یا Resolver بر اساس Config و نیاز درخواست انجام شود. اگر معیار انتخاب بخشی از Business Rule اصلی است، آن Rule باید در Component مناسب مالک تصمیم باقی بماند. با این جداسازی، افزودن الگوریتم جدید به تغییر منطق همه Strategyهای قبلی نیاز ندارد.

**Example** Checkout بر اساس shippingMethod یک Strategy از Registry می‌گیره. Destination و Weight رو به Strategy پاس می‌ده و تصمیم انتخاب جدا باقی می‌مونه.

**Follow-up** Strategy Resolver، Factory، DI Token، Policy selection.

## 1151. Strategy — Can a function be a strategy?

آیا یک تابع می‌تواند Strategy باشد؟

> Strategy یک مفهوم طراحی است که رفتار قابل جایگزینی را از مصرف‌کننده آن جدا می‌کند. در JavaScript و TypeScript می‌توان این رفتار را به شکل یک Function با ورودی و خروجی مشخص تعریف کرد و همان Function را به Context داد. وقتی Strategy به State، چند Dependency یا Lifecycle مستقل نیاز دارد، تعریف Class می‌تواند ساختار واضح‌تری ایجاد کند. آنچه اهمیت دارد قرارداد مشترک و امکان جایگزینی رفتار است، نه شکل ظاهری پیاده‌سازی.

**Example** type DiscountStrategy = (amount: number) => number و توابع vipDiscount و regularDiscount با همین Signature تعریف می‌شن.

**Follow-up** Higher-order Function، Interface، Closure و pure function.

## 1152. Strategy — How do you handle an unknown strategy?

با Strategy ناشناخته چه کنیم؟

> زمانی که درخواست حاوی نوع Strategy ناشناخته است، باید رفتار سیستم از قبل مشخص باشد. اگر Business Rule یک Default معتبر تعریف کرده باشد، Resolver می‌تواند آن را انتخاب کند. در غیر این صورت لازم است ورودی را با Validation یا خطای مشخص رد کنیم. انتخاب بی‌صدای یک Strategy اشتباه می‌تواند نتیجه عملیات را عوض کند و در عملیات مالی یا امنیتی مشکل ایجاد کند. Registry باید نحوه رفتار با کلید ناشناخته و ثبت چند Strategy با کلید یکسان را تعریف کند.

**Example** اگر bankCode معتبر نیست، Checkout خطای UNSUPPORTED_GATEWAY برمی‌گردونه و هیچ پرداختی آغاز نمی‌شه.

**Follow-up** Default policy، Registry، fail closed، DTO validation.

## 1153. Strategy — Strategy or State?

تفاوت Strategy و State چیست؟

> Strategy و State هر دو امکان تغییر رفتار یک Object از طریق Composition را فراهم می‌کنند. Strategy برای انتخاب یکی از چند روش انجام یک عملیات استفاده می‌شود و معمولاً انتخاب آن به نیاز Client یا Context بستگی دارد. State برای Objectی کاربرد دارد که در طول Lifecycle از وضعیت‌های مختلف عبور می‌کند و رفتار مجاز آن با State فعلی تغییر می‌کند. در State Pattern، Transition و قوانین تغییر وضعیت بخش مهم طراحی هستند. Strategy بیشتر روی تنوع الگوریتم تمرکز دارد.

**Example** محاسبه هزینه ارسال با Strategy انتخاب می‌شه. Order در وضعیت pending اجازه pay و cancel داره ولی paid رفتار refund متفاوتی داره؛ این State هست.

**Follow-up** State machine، transition، Strategy، context.

## 1154. State machine — How do you model allowed transitions?

چطور گذارهای مجاز State Machine را مدل کنیم؟

> State Machine مدلی است که وضعیت‌های معتبر یک Object و مسیرهای مجاز تغییر بین آن‌ها را مشخص می‌کند. هر Transition از یک State مشخص و یک Action شروع می‌شود و باید شرایط لازم را بررسی کند تا به State بعدی برسد. اگر عملیات در وضعیت فعلی مجاز نباشد، سیستم خطای قابل پیش‌بینی برمی‌گرداند. علاوه بر مدل داخل حافظه، تغییر State و Side Effectهای وابسته باید در برابر درخواست‌های همزمان و Failure نیز سازگار باقی بمانند.

**Example** Order pending می‌تونه paid یا cancelled بشه. Order paid فقط با refund workflow به refunded می‌ره. مستقیم تغییر status از cancelled به paid رو رد می‌کنم.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

**Follow-up** Finite State Machine، Guards، Transition Table، optimistic locking.

**کلیدواژه‌ها** state pattern state machine state transition

## 1155. State machine — Why avoid many boolean flags?

چرا به‌جای چند Boolean از وضعیت صریح استفاده کنیم؟

> وقتی یک وضعیت تجاری را با چند Boolean مستقل نمایش دهیم، ممکن است ترکیب‌هایی ایجاد شوند که از نظر مدل معتبر نیستند. همچنین برای هر عملیات باید بررسی کنیم کدام ترکیب از Flagها قابل قبول است. استفاده از State مشخص مانند Enum یا Discriminated Union، وضعیت‌های مجاز و Transitionهای بین آن‌ها را واضح می‌کند. Flagهای مستقل زمانی مناسب‌اند که واقعاً ویژگی‌های مستقل یک Object باشند و هر ترکیب معتبر و معنی‌دار باشد.

**Example** Job با status برابر queued، running، failed یا completed مدل می‌شه و فیلدهای موردنیاز هر حالت رو جدا مشخص می‌کنم.

**Follow-up** Discriminated Union، FSM، invariants، exhaustive check.

## 1156. State machine — How do you protect transitions under concurrency?

چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

> مشکل Concurrency در State Machine این است که دو درخواست می‌توانند همزمان یک State قدیمی را بخوانند و هر دو تصور کنند Transition موردنظرشان مجاز است. بررسی State داخل حافظه به تنهایی این مسئله را حل نمی‌کند. باید هنگام Write هم تضمین کنیم State یا Version از زمان خواندن تغییر نکرده است، مثلاً با Conditional Update، Optimistic Lock یا Transaction و Lock مناسب. Side Effectهایی مثل انتشار Event نیز باید بعد از ثبت موفق Transition و به شکل قابل بازیابی یا Idempotent مدیریت شوند.

**Example** UPDATE order SET status='paid' WHERE id=:id AND status='pending' باید فقط یک بار موفق بشه. درخواست دوم نتیجه قبلی یا Conflict می‌گیره.

```sql
UPDATE orders
SET status = 'paid', version = version + 1
WHERE id = $1 AND status = 'pending' AND version = $2
RETURNING id, version;
-- Zero returned rows means the transition lost the race.
```

**Follow-up** Compare-and-set، Transaction، Version column، Outbox.

## 1157. State machine — What should happen on duplicate transitions?

در صورت تکرار یک Transition چه اتفاقی بیفتد؟

> وقتی یک Transition تکراری دریافت می‌شود، ابتدا باید مشخص کنیم درخواست همان عملیات قبلی است یا یک عملیات جدید از وضعیت نامعتبر. اگر همان Command قبلی با Identity ثابت دوباره تحویل داده شده باشد، Idempotency کمک می‌کند نتیجه قبلی برگردد و اثر تجاری دوباره ایجاد نشود. اگر Action جدید با State فعلی سازگار نباشد، سیستم آن را طبق Contract رد می‌کند. تغییر State و ثبت اطلاعات Idempotency باید در برابر اجرای همزمان هم سازگار باشند.

**Example** PaymentCaptured تکراری در Order paid نباید دوباره مبلغ کسر کنه. eventId و State Version رو با Transaction بررسی می‌کنم.

**Follow-up** Idempotency، duplicate delivery، state machine، deduplication.

## 1158. State machine — When is a transition table enough?

چه زمانی جدول Transition کافی است؟

> Transition Table وقتی مناسب است که Stateها و Actionها محدود باشند و بتوان قوانین تغییر وضعیت را در یک Mapping خوانا بیان کرد. جدول مشخص می‌کند هر Action در هر State به چه وضعیت بعدی منتهی می‌شود یا مجاز نیست. اگر هر State منطق رفتاری پیچیده یا Dependency مستقل داشته باشد، تقسیم رفتارها به State Objectها می‌تواند بهتر باشد. معیار اصلی خوانایی مدل و امکان حفظ قوانین تغییر وضعیت است.

**Example** برای TicketWorkflow یک Map از pending به confirmed/cancelled و confirmed به used/refunded دارم و Guardها را جدا تعریف می‌کنم.

**Follow-up** Transition Table، Strategy، State Pattern، exhaustive validation.

## 1159. Factories — What does a simple factory centralize?

Simple Factory چه تصمیمی را متمرکز می‌کند؟

> Simple Factory یک نقطه مشخص برای انتخاب و ایجاد Object فراهم می‌کند. مصرف‌کننده ورودی موردنیاز را به Factory می‌دهد و Factory بر اساس آن تشخیص می‌دهد کدام Implementation و چه Dependencyهایی برای ساخت لازم هستند. بنابراین Client با Constructor و تنظیمات همه کلاس‌های ممکن درگیر نمی‌شود. Simple Factory معمولاً یک Function یا Class ساده است. Factory Method کلاسیک یک الگوی جداست که نقطه قابل تغییر ساخت محصول را در ساختار سازنده تعریف می‌کند.

**Example** NotificationFactory با type برابر sms یا email، Gateway مناسب با Config لازم برمی‌گردونه. Service از Contract مشترک استفاده می‌کنه.

```ts
interface Sender { send(message: string): Promise<void> }
function createSender(type: 'email' | 'sms'): Sender {
  const senders: Record<typeof type, Sender> = {
    email: emailSender,
    sms: smsSender,
  };
  return senders[type];
}
// Caller uses only the Sender contract.
```

**Follow-up** Simple Factory، Factory Method، DI، Lifetime و Registry.

**کلیدواژه‌ها** simple factory pattern object creation

## 1160. Factories — How does Factory Method vary construction?

Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟

> Factory Method یک Method ایجاد محصول در یک Creator تعریف می‌کند و اجازه می‌دهد سازنده‌های مختلف نوع محصول واقعی را تغییر دهند. منطق اصلی Creator می‌تواند محصول را از طریق Interface مشترک استفاده کند و جزئیات ساخت آن به Factory Method واگذار شود. در پیاده‌سازی کلاسیک این تغییر با Override در Subclass انجام می‌شود. وقتی Variation محدود به نحوه ساخت Object است، یک Factory Function تزریقی نیز می‌تواند در TypeScript همان هدف طراحی را به شکل Composition دنبال کند.

**Example** ExportJobBase فرآیند Export رو اجرا می‌کنه و createWriter در CsvExportJob و JsonExportJob Writer متفاوت می‌سازه.

```ts
interface Writer { write(rows: Row[]): Promise<void> }
abstract class ExportJob {
  protected abstract createWriter(): Writer;
  async run(rows: Row[]) {
    await this.createWriter().write(rows);
  }
}
class CsvExportJob extends ExportJob {
  protected createWriter(): Writer { return new CsvWriter(); }
}
```

**Follow-up** Factory Method، Product Interface، Template Method، inheritance trade-off.

**کلیدواژه‌ها** factory method pattern creational pattern

## 1161. Factories — What does Abstract Factory create?

Abstract Factory چه چیزی می‌سازد؟

> Abstract Factory یک Interface برای ساخت خانواده‌ای از محصولات مرتبط است. هر Factory واقعی مجموعه‌ای از Implementationهای سازگار را تولید می‌کند تا مصرف‌کننده بتواند یک خانواده کامل را بدون شناخت کلاس‌های Concrete انتخاب کند. ارزش این Pattern زمانی مشخص می‌شود که چند Component باید با یک Provider، Environment یا قرارداد مشترک سازگار باشند. با تغییر Abstract Factory، تمام محصولات مربوط به آن خانواده به‌صورت هماهنگ انتخاب می‌شوند.

**Example** StorageProviderFactory برای S3، ObjectStore و SignedUrlService و MultipartUploader سازگار با S3 رو برمی‌گردونه؛ Provider محلی خانواده خودش رو داره.

```ts
interface StorageFactory {
  objectStore(): ObjectStore;
  signer(): SignedUrlService;
}
class S3StorageFactory implements StorageFactory {
  constructor(private readonly client: S3Client) {}
  objectStore() { return new S3ObjectStore(this.client); }
  signer() { return new S3SignedUrlService(this.client); }
}
```

**Follow-up** Abstract Factory، Factory Method، product family، DI.

**کلیدواژه‌ها** abstract factory pattern product family

## 1162. Factories — Factory or Builder?

تفاوت Factory و Builder چیست؟

> Factory فرآیند انتخاب یا ایجاد محصول مناسب را از مصرف‌کننده جدا می‌کند و معمولاً در یک فراخوانی محصول را تحویل می‌دهد. Builder برای Objectی استفاده می‌شود که ساخت آن چند مرحله یا گزینه وابسته به یکدیگر دارد. Builder اطلاعات را در طول مراحل جمع می‌کند و هنگام build، وضعیت نهایی را اعتبارسنجی و محصول را ایجاد می‌کند. بنابراین Factory بیشتر انتخاب نوع محصول و Builder نحوه ساخت تدریجی آن را مدیریت می‌کند.

**Example** NotificationFactory نوع Sender رو انتخاب می‌کنه؛ ReportBuilder فیلتر، ستون‌ها و Format گزارش رو مرحله‌ای تنظیم می‌کنه.

**Follow-up** Creational Patterns، fluent interface، validation، options object.

## 1163. Factories — Why avoid a factory per trivial class?

چرا برای هر کلاس ساده یک Factory جدا نسازیم؟

> Factory زمانی مفید است که نحوه ساخت Object یک تصمیم مستقل باشد، مثلاً انتخاب Provider، ترکیب چند Dependency یا مدیریت تنظیمات پیچیده. اگر فقط یک Class ساده داریم که Constructor مشخصی دارد، اضافه کردن Factory جدا ممکن است مسئولیت تازه‌ای ایجاد نکند و مسیر ساخت را طولانی‌تر کند. در این شرایط ساخت مستقیم یا استفاده از DI Container کافی است. Factory را زمانی معرفی می‌کنیم که پنهان کردن جزئیات ساخت یا Variation آن برای Client ارزش مشخصی داشته باشد.

**Example** برای Money Value Object از Constructor/Static Factory ساده استفاده می‌کنم؛ برای Client بانک با TLS، Token و Retry Policy از Provider Factory استفاده می‌کنم.

**Follow-up** YAGNI، Composition Root، useFactory، abstraction cost.

## 1164. Builder — Why use a builder?

چرا از Builder Pattern استفاده کنیم؟

> Builder برای ساخت Objectهای پیچیده استفاده می‌شود، مخصوصاً وقتی Constructor تعداد زیادی پارامتر اختیاری، تنظیمات یا محدودیت وابسته به چند فیلد دارد. Builder تنظیمات را مرحله‌به‌مرحله جمع‌آوری می‌کند و Method نهایی build بعد از بررسی شرایط لازم، Object کامل را تحویل می‌دهد. به این ترتیب نحوه ساخت خواناتر می‌شود و احتمال جابه‌جا شدن آرگومان‌ها یا ایجاد ترکیب نامعتبر کاهش می‌یابد. بهتر است محصول نهایی مستقل از State قابل تغییر Builder باشد.

**Example** EmailReportBuilder recipient، dateRange، format و attachment رو تنظیم و در build وجود Recipient و بازه معتبر رو چک می‌کنه.

```ts
class ReportBuilder {
  private start?: Date;
  private end?: Date;
  withRange(start: Date, end: Date) {
    this.start = new Date(start);
    this.end = new Date(end);
    return this;
  }
  build() {
    if (!this.start || !this.end || !Number.isFinite(+this.start) ||
        !Number.isFinite(+this.end) || +this.start > +this.end) {
      throw new Error('Invalid report range');
    }
    return { start: new Date(this.start), end: new Date(this.end) };
  }
}
```

**Follow-up** Builder vs Constructor options، fluent API، validation و immutability.

**کلیدواژه‌ها** builder pattern fluent interface

## 1165. Builder — Where should cross-field validation run?

اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟

> اعتبارسنجی هر فیلد مستقل را می‌توان هنگام دریافت همان مقدار انجام داد، اما بعضی قوانین فقط زمانی قابل بررسی هستند که چند گزینه با هم مشخص باشند. این Cross-field Validation معمولاً هنگام build انجام می‌شود، پیش از آنکه محصول نهایی به مصرف‌کننده تحویل داده شود. خود مدل محصول نیز باید Invariantهای اصلی را حفظ کند تا اگر مسیر دیگری برای ساخت آن وجود داشت، امکان ایجاد وضعیت نامعتبر فراهم نشود. Builder مسئول جمع‌آوری و آماده‌سازی اطلاعات ساخت است.

**Example** ReportBuilder در build بررسی می‌کنه startDate <= endDate و اگر format=csv هست Template PDF تنظیم نشده باشه.

**Follow-up** Invariant، validation timing، value object، immutability.

## 1166. Builder — How do you prevent state leaking between builds?

چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

> یک Builder Mutable در طول مراحل ساخت، State موقت نگه می‌دارد. اگر همان Instance را برای ساخت محصول بعدی استفاده کنیم، ممکن است گزینه‌های قبلی ناخواسته وارد محصول جدید شوند. می‌توان Builder را یک‌بارمصرف تعریف کرد یا نحوه Reset و ساخت مستقل آن را مشخص کرد. همچنین Object نهایی نباید به Collection یا State قابل تغییر Builder وابسته بماند، چون تغییر بعدی Builder ممکن است محصول ساخته‌شده را هم تغییر دهد.

**Example** در Singleton Service از یک Builder مشترک برای Reportهای Requestهای مختلف استفاده نمی‌کنم. هر Request Builder یا Options خودش رو می‌سازه.

**Follow-up** Mutation، Request Scope، defensive copy و thread/concurrency safety.

## 1167. Builder — What is a fluent interface?

Fluent Interface چیست؟

> Fluent Interface روشی برای طراحی API است که فراخوانی Methodها را خوانا و قابل زنجیره کردن می‌کند. هر Method می‌تواند همان Object یا Object جدیدی را برگرداند تا عملیات بعدی روی آن انجام شود. هدف این طراحی بیان روان‌تر Intent مصرف‌کننده است. Builder یکی از موارد استفاده Fluent Interface است، چون مراحل ساخت به‌صورت متوالی مشخص می‌شوند. با این حال هر API زنجیره‌ای Builder نیست و ممکن است صرفاً یک Query یا عملیات دیگر را تنظیم کند.

**Example** ReportBuilder.withRange(start,end).withFormat('csv').build() خواناست. QueryBuilder TypeORM هم Fluent Interface داره.

**Follow-up** Method chaining، Builder، mutable vs immutable chain.

## 1168. Builder — When is an options object simpler?

چه زمانی Options Object از Builder ساده‌تر است؟

> Options Object زمانی مناسب است که ورودی‌های ساخت یک Object در یک مرحله مشخص باشند و Validation آن‌ها ساده باشد. یک Object دارای Type مشخص، نام فیلدها و Defaultهای روشن می‌تواند همان خوانایی موردنیاز را بدون Class اضافی فراهم کند. Builder زمانی ارزش بیشتری دارد که ترتیب مراحل، محدودیت ترکیب تنظیمات یا ساخت تدریجی بخشی از مسئله باشد. انتخاب را بر اساس پیچیدگی واقعی فرآیند ایجاد محصول انجام می‌دهیم.

**Example** createMailer({host,port,secure}) کافیه؛ برای گزارش با ده Filter و Constraint ترکیبی Builder رو بررسی می‌کنم.

**Follow-up** Options object، named parameters، defaults، API design.

## 1169. Adapter — What belongs in an adapter?

چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

> Adapter یک واسط بین Contract موردنیاز سیستم و Interface متفاوت یک Component خارجی است. مسئولیت آن تبدیل ورودی و خروجی، معنی فیلدها، واحد اندازه‌گیری، خطاها و جزئیات پروتکل است تا مصرف‌کننده فقط Contract داخلی را ببیند. Adapter باید اطمینان حاصل کند رفتار واقعی سیستم خارجی با تضمین‌های قرارداد داخلی سازگار است. این جداسازی باعث می‌شود تغییر SDK یا Provider عمدتاً در لایه Infrastructure مدیریت شود.

**Example** MellatAdapter مبلغ داخلی و orderId رو به Request بانک Map و Response بانک رو به PaymentResult استاندارد تبدیل می‌کنه.

```ts
interface PaymentGateway {
  charge(input: { amount: number; orderId: string }): Promise<string>;
}
class BankAdapter implements PaymentGateway {
  constructor(private readonly sdk: BankSdk) {}
  async charge(input: { amount: number; orderId: string }) {
    const result = await this.sdk.purchase({
      amount: input.amount, reference: input.orderId,
    });
    if (!result.success) throw mapBankError(result.code);
    return result.transactionId;
  }
}
```

**Follow-up** Adapter Pattern، Anti-corruption Layer، Port و error mapping.

**کلیدواژه‌ها** adapter pattern port adapter anti corruption layer

## 1170. Adapter — What must stay outside the adapter?

چه مسئولیت‌هایی باید بیرون Adapter بمانند؟

> Adapter مسئول هماهنگ کردن دو Interface و ترجمه جزئیات ارتباط با سیستم خارجی است. تصمیم‌هایی مثل مجاز بودن سفارش، روش محاسبه قیمت یا تأیید پرداخت در Business Logic قرار می‌گیرند، چون به نیاز تجاری مربوط هستند. مدیریت فنی اتصال، تبدیل خطا و بعضی Retryهای زیرساختی می‌توانند در Adapter باشند، به شرطی که Deadline و Idempotency موردنیاز Use Case رعایت شوند. این مرز اجازه می‌دهد قواعد اصلی سیستم مستقل از Provider باقی بمانند.

**Example** GatewayAdapter کد خطای بانک رو Map می‌کنه، اما اینکه سفارش در وضعیت pending یا failed بمونه رو Checkout Policy تعیین می‌کنه.

**Follow-up** Domain Logic، infrastructure adapter، retry policy، DIP.

## 1171. Adapter — How do you avoid silent conversion errors?

چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

> Conversion در Adapter باید معنی داده را حفظ کند، چون ممکن است دو سیستم برای یک مفهوم از Type، واحد، Precision یا Timezone متفاوت استفاده کنند. قبل از تبدیل مشخص می‌کنیم کدام فیلدها الزامی‌اند و چه مقدارهایی معتبر هستند. اگر ورودی یا پاسخ خارجی قابل تبدیل نیست، یک Failure مشخص در Contract داخلی گزارش می‌شود. مقدار پیش‌فرض بی‌دلیل می‌تواند خطای واقعی را پنهان کند و داده ظاهراً معتبر اما اشتباه وارد Business Logic شود.

**Example** بانک Amount رو به ریال می‌خواد و Domain از واحد کوچک پول استفاده می‌کنه. Conversion صریح و تست Contract برای حداقل/حداکثر مبلغ می‌ذارم.

**Follow-up** DTO mapping، decimal، runtime validation، error translation.

## 1172. Adapter — Object adapter or inheritance?

Object Adapter بهتر است یا ارث‌بری؟

> Object Adapter از طریق Composition یک Object خارجی را درون خودش نگه می‌دارد و فراخوانی‌ها را به Interface موردنیاز ترجمه می‌کند. Class Adapter برای تطبیق رفتار از Inheritance استفاده می‌کند و در نتیجه به ساختار کلاس پایه وابسته می‌شود. در TypeScript معمولاً Object Adapter انعطاف بیشتری دارد، چون می‌تواند یک SDK یا هر Instance سازگار را دریافت کند و به‌راحتی در تست جایگزین شود. با Composition کنترل Dependency و Lifecycle نیز واضح‌تر می‌شود.

**Example** PaymentAdapter یک BankSdk در Constructor دریافت می‌کنه، پس تغییر SDK و Mock کردنش ساده‌تره و نیاز به extends BankSdk ندارم.

**Follow-up** Composition over inheritance، Adapter، DI و testability.

## 1173. Adapter — Adapter or Facade?

تفاوت Adapter و Facade چیست؟

> Adapter زمانی استفاده می‌شود که Interface موجود یک Component با Interface مورد انتظار Client متفاوت باشد. Adapter این تفاوت را ترجمه می‌کند تا Component قابل استفاده شود. Facade روی چند Component یا Subsystem یک API سطح بالاتر قرار می‌دهد تا مصرف‌کننده برای انجام یک عملیات درگیر مراحل داخلی نشود. Adapter مسئله سازگاری یک قرارداد را حل می‌کند و Facade پیچیدگی استفاده از یک مجموعه عملیات را کاهش می‌دهد.

**Example** ShippingAdapter فرمت API پست رو تبدیل می‌کنه. ShippingFacade تمام مراحل قیمت، رزرو و ایجاد Label رو در یک عملیات هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Subsystem API، Adapter vs Facade، Coupling.

## 1174. Decorator — Why keep the same interface?

چرا Decorator باید Interface شیء اصلی را حفظ کند؟

> در Decorator Pattern، Object اصلی و Decorator باید تا حد نیاز Client از Interface مشترکی پیروی کنند. Decorator یک Reference به Component دیگر دارد، فراخوانی را به آن منتقل می‌کند و می‌تواند قبل یا بعد از اجرا رفتار تازه‌ای اضافه کند. حفظ قرارداد اجازه می‌دهد Client هر دو را به یک شکل استفاده کند و چند Decorator را روی هم قرار دهیم. نوع نتیجه، معنی خطا و سایر تضمین‌های Component اصلی نیز باید با رفتار جدید سازگار باقی بمانند.

**Example** MetricsPaymentGateway هم PaymentGateway رو implements می‌کنه و بعد از اندازه‌گیری زمان، نتیجه delegate.charge رو برمی‌گردونه.

```ts
class MetricsGateway implements PaymentGateway {
  constructor(private readonly target: PaymentGateway) {}
  async charge(amount: number) {
    const start = performance.now();
    try { return await this.target.charge(amount); }
    finally { observeDuration(performance.now() - start); }
  }
}
```

**Follow-up** Decorator Pattern، LSP، Composition و wrapper.

**کلیدواژه‌ها** decorator pattern wrapper interface composition

## 1175. Decorator — Does decorator order matter?

آیا ترتیب Decoratorها مهم است؟

> Decoratorها به شکل Wrapperهای تو در تو اجرا می‌شوند، بنابراین ترتیب قرار گرفتن آن‌ها تعیین می‌کند هر رفتار در کدام سطح عمل کند. اگر Metrics بیرون Retry باشد، زمان و نتیجه کل عملیات را ثبت می‌کند، در حالی که قرار گرفتن Metrics داخل Retry باعث ثبت هر Attempt می‌شود. همین تفاوت برای Timeout، Cache و Authorization نیز اهمیت دارد. ترتیب باید در Composition Root مشخص و با رفتار مورد انتظار تست شود تا ترکیب Decoratorها Policy را ناخواسته تغییر ندهد.

**Example** Timeout بیرون Retry یک Deadline کلی می‌ده و Timeout داخل Retry برای هر Attempt جداست. برای Checkout هر دو Budget رو مشخص می‌کنم.

**Follow-up** Composition order، retry budget، timeout، logging scope.

## 1176. Decorator — How can decorators hide failure?

Decorator چطور ممکن است خطای اصلی را مخفی کند؟

> Decorator می‌تواند Error یک Component را دریافت کند و رفتار تکمیلی مانند Logging یا Fallback انجام دهد. خطر زمانی ایجاد می‌شود که Exception را بدون رعایت Contract پنهان کند یا نتیجه موفقی برگرداند در حالی که عملیات اصلی ناموفق بوده است. در این وضعیت Caller نمی‌تواند تصمیم درستی درباره State بعدی بگیرد. اگر Fallback مجاز است، معنی آن، نوع نتیجه و شرایط استفاده باید مشخص باشد و اطلاعات خطا برای Observability حفظ شود.

**Example** LoggingDecorator خطای پرداخت رو ثبت و دوباره Throw می‌کنه. RetryDecorator فقط Errorهای Transient و عملیات Idempotent رو Retry می‌کنه.

**Follow-up** Error propagation، fallback، LSP و observability.

## 1177. Decorator — Why avoid unlimited decoration?

چرا از تعداد نامحدود Decorator پرهیز کنیم؟

> هر Decorator یک لایه اضافی در مسیر اجرای عملیات قرار می‌دهد. وقتی تعداد Wrapperها زیاد شود، دنبال کردن ترتیب اجرا، پیدا کردن منبع خطا و درک علت یک رفتار دشوارتر می‌شود. ممکن است چند Decorator حتی مسئولیت مشابهی داشته باشند یا Policy یکدیگر را تغییر دهند. فقط رفتارهای مشخص و مستقل را به صورت Decorator طراحی می‌کنیم و ترتیب آن‌ها را در Composition Root به شکل روشن ثبت می‌کنیم.

**Example** برای Gateway فقط Metrics، Timeout و Retry کنترل‌شده ثبت می‌کنم و از چند Retry تو در تو که تعداد Request رو ضرب می‌کنن جلوگیری می‌کنم.

**Follow-up** Decorator chaining، Retry amplification، observability و complexity.

## 1178. Decorator — How does a TypeScript decorator differ?

تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟

> Decorator در TypeScript یک قابلیت زبان است که می‌تواند بسته به مدل Decorator، روی Class یا Member آن رفتار یا Metadata تعریف کند. در NestJS بسیاری از Decoratorها اطلاعاتی ثبت می‌کنند که Framework در مرحله دیگری از آن استفاده می‌کند. Decorator Pattern کلاسیک از Composition بین Objectها استفاده می‌کند و با حفظ Interface مشترک، رفتار یک Instance را در زمان اجرا گسترش می‌دهد. این دو مفهوم نام مشترکی دارند، اما Mechanism و مسئله طراحی آن‌ها متفاوت است.

**Example** @Roles('admin') در NestJS Metadata ثبت می‌کنه و Guard تصمیم می‌گیره. LoggingGateway به‌عنوان Wrapper با PaymentGateway Interface، نمونه Design Pattern هست.

**Follow-up** Metadata، decorators standard/legacy، @UseGuards، structural decorator.

## 1179. Proxy — What is a virtual proxy?

Virtual Proxy چیست؟

> Virtual Proxy نماینده یک Object یا Resource پرهزینه است که ساخت یا Load کردن آن را تا اولین زمان نیاز به تأخیر می‌اندازد. Client ابتدا با Proxy کار می‌کند و Proxy هنگام درخواست واقعی، Target را ایجاد یا دریافت می‌کند. سپس فراخوانی را به Object اصلی منتقل می‌کند و در صورت نیاز آن را برای استفاده بعدی نگه می‌دارد. در استفاده همزمان باید Initialization و Lifecycle را کنترل کنیم تا چند درخواست باعث ساخت چند نسخه ناخواسته از Resource نشوند.

**Example** برای SDK سنگین گزارش، Proxy در اولین فراخوانی getReport اتصال رو Initialize و Promise Initialization رو Reuse می‌کنه.

```ts
class LazyReportProxy implements ReportService {
  private client?: Promise<ReportService>;
  async getReport(id: string) {
    this.client ??= connectReportClient().catch(error => {
      this.client = undefined;
      throw error;
    });
    return (await this.client).getReport(id);
  }
}
```

**Follow-up** Lazy Initialization، Single-flight، Resource Lifecycle، Proxy Pattern.

**کلیدواژه‌ها** virtual proxy lazy proxy pattern

## 1180. Proxy — What is a protection proxy?

Protection Proxy چیست؟

> Protection Proxy دسترسی به Target را تحت کنترل یک Policy مشخص قرار می‌دهد. Client درخواست را از طریق Interface Proxy ارسال می‌کند و Proxy هویت، مجوز و Resource موردنظر را بررسی می‌کند. اگر شرایط مجاز باشد، عملیات به Object اصلی منتقل می‌شود و در غیر این صورت Failure مناسب برمی‌گردد. این رفتار زمانی امنیت واقعی ایجاد می‌کند که مسیرهای دیگر دسترسی به Target نیز کنترل شده باشند و نتوان Policy را با فراخوانی مستقیم دور زد.

**Example** DocumentProxy قبل از download، tenantId و Permission کاربر رو بررسی می‌کنه و در صورت عدم مجوز خطای مناسب می‌ده.

```ts
class ProtectedDocuments implements DocumentService {
  constructor(private readonly target: DocumentService) {}
  async download(user: Principal, documentId: string) {
    if (!(await policy.canDownload(user, documentId))) {
      throw new ForbiddenException();
    }
    return this.target.download(user, documentId);
  }
}
```

**Follow-up** Authorization، BOLA، Policy Enforcement، Proxy vs Decorator.

**کلیدواژه‌ها** protection proxy pattern authorization

## 1181. Proxy — What is a remote proxy?

Remote Proxy چیست؟

> Remote Proxy یک Object محلی است که نماینده سرویس یا Resource واقع در Process یا Host دیگر خواهد بود. Client با Contract محلی کار می‌کند و Proxy مسئول تبدیل فراخوانی به پیام شبکه، ارسال درخواست و تبدیل نتیجه است. به این ترتیب جزئیات Transport از مصرف‌کننده جدا می‌شود. با این حال عملیات Remote دارای Latency، Timeout و Partial Failure است و Contract باید این وضعیت‌ها را مشخص کند تا Client تصور اشتباهی از رفتار فراخوانی داشته باشد.

**Example** PaymentClientProxy درخواست charge رو روی gRPC می‌فرسته و Deadline و Error Code استاندارد رو مدیریت می‌کنه.

**Follow-up** RPC، network failure، timeout، circuit breaker، idempotency.

**کلیدواژه‌ها** remote proxy pattern RPC

## 1182. Proxy — Why check access before cache lookup?

چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟

> اگر Proxy قبل از بررسی مجوز، داده‌ای را از Cache برگرداند، ممکن است محتوایی که تحت دسترسی یک کاربر ذخیره شده به کاربر دیگری نمایش داده شود. بنابراین Authorization باید قبل از تحویل پاسخ Cache بررسی شود و Cache Key نیز Scope مرتبط مثل Tenant یا سطح دسترسی را در نظر بگیرد. تغییر مجوز کاربر و اعتبار داده Cacheشده باید مدیریت شود. Cache برای سریع‌تر کردن عملیات طراحی می‌شود و نباید کنترل دسترسی را دور بزند.

**Example** در CachedDocumentProxy ابتدا currentUser و tenant رو می‌سنجم و بعد Key tenant:documentId رو می‌خونم. تغییر مجوز هم Invalidation لازم داره.

**Follow-up** Authorization cache، Tenant Isolation، BOLA، stale permission.

## 1183. Proxy — How can a proxy preserve transparency?

چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟

> Transparency در Proxy یعنی مصرف‌کننده بتواند با همان Contract مورد انتظار خود کار کند و برای فراخوانی معمولی نیازی به شناخت ساختار داخلی Proxy نداشته باشد. Proxy باید ورودی، نتیجه و معنای عملیات Target را حفظ کند. اگر رفتاری مانند Lazy Loading، Cache یا شبکه تضمین‌های مهمی مثل Consistency یا نوع Failure را تغییر می‌دهد، این تفاوت باید در Contract قابل مشاهده باشد. شفاف بودن Proxy به معنای حذف هزینه‌ها یا Failureهای واقعی نیست.

**Example** CacheProxy برای read از TTL مشخص استفاده می‌کنه و write رو طبق Policy Invalidate می‌کنه. Caller همچنان نتیجه استاندارد می‌گیره.

**Follow-up** Interface transparency، LSP، cache consistency، remote errors.

## 1184. Command — What does a command encapsulate?

Command Pattern چه چیزی را Encapsulate می‌کند؟

> Command یک درخواست برای انجام عملیات را در قالب یک Object یا Message قابل انتقال بیان می‌کند. این Object شامل Intent و داده‌های لازم برای اجراست و Handler مسئول اجرای Business Logic و بررسی شرایط عملیات است. با جدا شدن درخواست از اجرای آن، می‌توان Command را ثبت، زمان‌بندی، Queue یا پردازش کرد. Caller لازم نیست جزئیات انجام عملیات را بداند و Handler می‌تواند Dependencyهای لازم را از طریق یک Contract مشخص دریافت کند.

**Example** CreateOrderCommand شامل userId، items و idempotencyKey هست و CreateOrderHandler Transaction و ذخیره سفارش رو انجام می‌ده.

```ts
class CreateOrderCommand {
  constructor(readonly userId: string, readonly items: ItemInput[],
              readonly idempotencyKey: string) {}
}
@CommandHandler(CreateOrderCommand)
class CreateOrderHandler implements ICommandHandler<CreateOrderCommand> {
  constructor(private readonly orders: OrderApplicationService) {}
  execute(command: CreateOrderCommand) {
    return this.orders.create(command);
  }
}
```

**Follow-up** Command Pattern، CQRS، Command Bus، immutable payload.

**کلیدواژه‌ها** command pattern command handler CQRS

## 1185. Command — Why separate command and handler?

چرا Command را از Handler جدا کنیم؟

> Command داده و هدف یک درخواست را مشخص می‌کند و Handler مسئول اجرای آن درخواست است. جدا کردن این دو اجازه می‌دهد همان Command از HTTP، Message Queue یا Scheduler به Handler استاندارد ارسال شود. Business Rule، Transaction و Dependencyهای موردنیاز در Handler مدیریت می‌شوند و Command به شکل ساده قابل Serialize باقی می‌ماند. همچنین رفتارهای مشترک مانند Validation، Logging یا Transaction Middleware می‌توانند در Command Bus و مرز اجرای Handler قرار بگیرند.

**Example** در Nest CQRS، Controller CreateOrderCommand رو به CommandBus می‌ده و Handler مستقل مسئول Transaction و Repository هست.

**Follow-up** CQRS، CommandBus، Validation، Handler DI.

## 1186. Command — What makes a queued command safe to retry?

چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

> Commandی که در Queue قرار می‌گیرد ممکن است بیش از یک بار تحویل داده شود، چون Worker می‌تواند بعد از انجام عملیات و پیش از تأیید پیام متوقف شود. ایمن بودن Retry به این بستگی دارد که Command شناسه یکتا و ثابت داشته باشد و Handler بتواند اجرای قبلی را تشخیص دهد. ثبت نتیجه یا Identity باید همراه با اثر تجاری به شکل سازگار انجام شود. همچنین باید Failureهای موقت، دائمی و نتیجه نامشخص مشخص شوند تا تکرار Command باعث عملیات مالی یا تغییر State دوباره نشود.

**Example** SendInvoiceCommand دارای invoiceId و jobId هست. اگر Worker بعد از Send Crash شد، Provider Idempotency یا ثبت وضعیت قابل بازیابی مانع ارسال دوباره می‌شه.

**Follow-up** At-least-once delivery، retry، deduplication، Outbox و DLQ.

## 1187. Command — Can every command support undo?

آیا هر Command از Undo پشتیبانی می‌کند؟

> Undo یعنی بازگرداندن اثر یک Command قبلی در چارچوب قوانین سیستم. بعضی عملیات می‌توانند با نگه داشتن وضعیت قبلی یا اجرای رفتار معکوس Undo شوند، اما اثرهایی مثل ارسال ایمیل یا انتقال وجه لزوماً قابل حذف مستقیم نیستند. برای این موارد Compensation تعریف می‌کنیم که یک عملیات تجاری جدید برای جبران اثر قبلی است. جبران باید شرایط فعلی سیستم را رعایت کند و تاریخچه عملیات نیز برای Audit حفظ شود.

**Example** برای پرداخت Settled، حذف Ledger Entry انجام نمی‌دم؛ RefundCommand جدا با تراکنش معکوس و شناسه جدید ثبت می‌کنم.

**Follow-up** Compensation، Saga، audit، irreversible side effects.

## 1188. Command — Command or event?

تفاوت Command و Event چیست؟

> Command بیان می‌کند که یک عملیات باید انجام شود و ممکن است موفق یا ناموفق باشد. معمولاً یک Handler منطقی مشخص مسئول بررسی و اجرای آن است. Event بیان می‌کند یک اتفاق قبلاً رخ داده و مصرف‌کنندگان مختلف می‌توانند بر اساس آن واکنش نشان دهند. در طراحی Message Contract، نام و زمان انتشار پیام باید تفاوت بین Intent و واقعیت ثبت‌شده را روشن کند. این تفکیک باعث می‌شود مسئولیت اجرای عملیات و اطلاع‌رسانی درباره نتیجه با هم اشتباه نشوند.

**Example** ChargePaymentCommand درخواست شارژ هست؛ PaymentCaptured Event نتیجه رخ‌داده رو اعلام می‌کنه تا Order و Invoice واکنش بدن.

**Follow-up** CQRS، Event-driven Architecture، imperative vs past-tense naming.

## 1189. Chain of Responsibility — How does a chain reduce coupling?

Chain of Responsibility چطور Coupling را کم می‌کند؟

> Chain of Responsibility درخواست را از مجموعه‌ای از Handlerهای مستقل عبور می‌دهد. هر Handler یک مسئولیت مشخص دارد و تصمیم می‌گیرد درخواست را پردازش کند، رد کند یا به Handler بعدی تحویل دهد. فرستنده درخواست لازم نیست تمام Handlerها را بشناسد و هر Handler نیز می‌تواند فقط روی وظیفه خودش تمرکز کند. ساخت و ترتیب زنجیره در یک نقطه مشخص تنظیم می‌شود و اضافه کردن مرحله جدید بدون بازنویسی همه مصرف‌کنندگان ممکن خواهد بود.

**Example** در پردازش Request، Authentication، Authorization و Rate Limit به شکل Handlerهای جدا قرار می‌گیرن و Policy شکست زنجیره مشخصه.

**Follow-up** Middleware، Pipeline، short-circuit، handler ordering.

**کلیدواژه‌ها** chain of responsibility pattern middleware chain

## 1190. Chain of Responsibility — How does ordering affect cost?

ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟

> ترتیب Handlerها تعیین می‌کند هر بررسی در چه مرحله‌ای انجام شود و چه اطلاعاتی در اختیار بررسی بعدی باشد. برخی مراحل باید به دلیل وابستگی منطقی قبل از بقیه اجرا شوند، مانند احراز هویت قبل از تصمیم‌گیری درباره مجوز. بررسی‌های کم‌هزینه و رد درخواست نامعتبر نیز می‌توانند از اجرای پردازش گران جلوگیری کنند. ترتیب زنجیره بخشی از رفتار سیستم است و باید بر اساس درستی، امنیت و سپس هزینه اجرا تعیین شود.

**Example** قبل از Query سنگین، Format ورودی و Token رو بررسی می‌کنم؛ مالکیت Resource پس از خواندن داده لازم چک می‌شه.

**Follow-up** Ordering، fail-fast، security boundary، profiling.

## 1191. Chain of Responsibility — Must every handler run?

آیا همه Handlerهای Chain باید اجرا شوند؟

> در Chain of Responsibility نحوه ادامه جریان به Contract زنجیره بستگی دارد. یک Handler ممکن است درخواست را به صورت کامل پردازش کند یا با تشخیص Failure، اجرای مراحل بعدی را متوقف کند. در بعضی Pipelineها همه مراحل لازم به ترتیب اجرا می‌شوند و ممکن است رفتار قبل و بعد از مرحله بعدی نیز وجود داشته باشد. بنابراین تعریف روشن Short-circuit و رفتار Error اهمیت دارد تا مراحل الزامی اشتباهاً اجرا نشوند یا درخواست پس از پاسخ نهایی ادامه پیدا نکند.

**Example** AuthGuard نامعتبر Request رو رد می‌کنه و Handler Domain اجرا نمی‌شه؛ Logging متمرکز می‌تونه Failure رو ثبت کنه.

**Follow-up** Short-circuit، middleware next، Guard، error propagation.

## 1192. Chain of Responsibility — What is the default for unhandled authorization?

اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟

> در زنجیره Authorization باید معنای نتیجه هر Handler روشن باشد. اگر هیچ Policy اجازه صریح عملیات را صادر نکرده است، رفتار پیش‌فرض Deny انتخاب می‌شود تا نبود مجوز به دسترسی ناخواسته تبدیل نشود. اگر Policy عمومی یا استثنا وجود دارد، لازم است به شکل مشخص تعریف شده باشد. همچنین باید ترتیب و ترکیب نتیجه Policyها تعیین شود تا یک اجازه عمومی نتواند یک منع مهم را بی‌دلیل خنثی کند.

**Example** اگر Route جدید بدون Metadata مجوز ساخته شد، Guard سراسری درخواست رو رد می‌کنه مگر Route به‌عنوان Public ثبت شده باشه.

**Follow-up** Deny by default، fail closed، security policy، explicit allow.

## 1193. Chain of Responsibility — How do you debug a chain?

چطور Chain of Responsibility را اشکال‌زدایی کنیم؟

> عیب‌یابی Chain دشوار می‌شود وقتی درخواست از چند Handler عبور کند ولی مشخص نباشد هر مرحله چه تصمیمی گرفته است. برای هر مرحله نام Handler، وضعیت ورود و خروج، مدت اجرا و دلیل عبور یا توقف را به صورت قابل ردیابی ثبت می‌کنیم. Correlation ID یا Trace ID ارتباط این اطلاعات را در یک درخواست حفظ می‌کند. به این ترتیب می‌توانیم اولین Handlerی را پیدا کنیم که شرایط را تغییر داده یا Failure ایجاد کرده است و بدون ثبت اطلاعات حساس، مسیر اجرا را بررسی کنیم.

**Example** در Request ناموفق Checkout، Trace نشون می‌ده RateLimiter 429 داده و اصلاً Payment Handler فراخوانی نشده.

**Follow-up** Observability، structured log، tracing، test handler order.

## 1194. Observer lifecycle — Who owns unsubscribe?

چه کسی مسئول Unsubscribe در Observer است؟

> Subscription یک رابطه دارای Lifecycle بین Subject و Observer ایجاد می‌کند. وقتی یک Consumer Listener ثبت می‌کند، باید مشخص باشد چه زمانی دیگر به آن Listener نیاز ندارد و کدام Component مسئول حذف آن است. معمولاً همان مالک Subscription باید Reference Listener یا Subscription Handle را نگه دارد و هنگام Dispose، Disconnect یا پایان Scope آن را آزاد کند. اگر Subject عمر طولانی داشته باشد، نگه داشتن Listener قدیمی می‌تواند مانع آزاد شدن Consumer و ایجاد Memory Leak شود.

**Example** WebSocket Gateway برای هر Socket Listener ثبت و هنگام disconnect همون Function Reference رو با off حذف می‌کنه.

```js
const listener = event => socket.send(JSON.stringify(event));
bus.on('order.updated', listener);
socket.once('close', () => bus.off('order.updated', listener));
```

**Follow-up** EventEmitter.on/off، Closure، Memory Leak، lifecycle hooks.

## 1195. Observer lifecycle — Why can synchronous observers add latency?

چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

> در Observerهای Synchronous، فراخوانی اطلاع‌رسانی زمانی تمام می‌شود که Listenerهای ثبت‌شده اجرا شده باشند. اگر یکی از Observerها عملیات سنگین انجام دهد، زمان بازگشت Subject و در Node.js احتمالاً پاسخ‌گویی سایر درخواست‌ها نیز تحت تأثیر قرار می‌گیرد. برای کار مستقل می‌توان اجرای غیرهمزمان یا Queue مناسب طراحی کرد، اما async کردن تابع به تنهایی محاسبات CPU-bound را از Thread اصلی جدا نمی‌کند. نوع تحویل باید با نیاز به ترتیب، Reliability و زمان پاسخ سازگار باشد.

**Example** بعد OrderCreated، محاسبه گزارش سنگین رو در Listener مستقیم اجرا نمی‌کنم؛ Job Queue یا Worker مناسب استفاده می‌کنم.

**Follow-up** Event Loop، blocking listeners، async delivery، backpressure.

## 1196. Observer lifecycle — How do you isolate observer failures?

چطور خطای یک Observer را از بقیه جدا کنیم؟

> در یک مدل Observer، Failure یک Listener نباید بدون تصمیم مشخص روی سایر مصرف‌کنندگان اثر بگذارد. در اجرای Synchronous ممکن است Exception جریان اطلاع‌رسانی را متوقف کند و در اجرای Async نیز Rejection مدیریت‌نشده ایجاد شود. باید مشخص کنیم Failure کدام Listener برای عملیات اصلی حیاتی است و کدام واکنش می‌تواند مستقل Retry یا گزارش شود. برای واکنش‌های تجاری تضمین‌شده بین Processها، سازوکار Durable Delivery و پردازش Idempotent نیاز داریم.

**Example** Notification Failure نباید ثبت موفق Order رو Rollback کنه. Event بعد Commit با Outbox منتشر و Failure Consumer جدا Retry می‌شه.

**Follow-up** Error propagation، EventEmitter error، DLQ، outbox.

## 1197. Observer lifecycle — Why avoid hidden ordering dependencies?

چرا به ترتیب پنهان Observerها وابسته نباشیم؟

> Observerها معمولاً برای واکنش مستقل به یک رویداد ثبت می‌شوند. اگر یک Listener فرض کند Listener دیگری حتماً قبل از آن اجرا شده، یک وابستگی پنهان به ترتیب ایجاد می‌شود. تغییر ترتیب ثبت، اضافه شدن Observer جدید یا انتقال پردازش به حالت Async می‌تواند این فرض را بشکند. اگر مراحل واقعاً به نتیجه یکدیگر وابسته‌اند، بهتر است جریان آن‌ها به صورت Workflow یا Pipeline مشخص مدل شود و Ordering موردنیاز به‌صراحت در Contract قرار بگیرد.

**Example** InvoiceSubscriber منتظر PaymentCaptured Event می‌مونه، نه اینکه فرض کنه PaymentSubscriber زودتر از اون اجرا شده.

**Follow-up** Ordering guarantee، event dependency، orchestration، eventual consistency.

## 1198. Observer lifecycle — What is a one-shot listener?

One-shot Listener چیست؟

> One-shot Listener نوعی Subscription است که پس از اولین دریافت Event موردنظر از لیست Listenerها حذف می‌شود. در Node.js معمولاً با متد once چنین رفتاری ایجاد می‌کنیم. این روش برای انتظار یک رخداد مشخص در Lifecycle مناسب است و از اجرای دوباره ناخواسته Callback جلوگیری می‌کند. اگر Event ممکن است هرگز دریافت نشود، وجود Timeout یا Cancellation ضروری است تا Listener و Referenceهای مربوط به آن برای همیشه باقی نمانند.

**Example** برای Socket readiness از once('ready', handler) استفاده می‌کنم و هنگام close یا Deadline Listener اضافه رو پاک می‌کنم.

**Follow-up** EventEmitter.once، lifecycle، timeout، removeListener.

## 1199. Repository — What should a domain repository expose?

Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟

> Repository یک Abstraction برای دسترسی به Objectهای Domain و بازیابی یا ذخیره مدل تجاری است. مصرف‌کننده از Repository برای انجام نیازهای مشخص Use Case استفاده می‌کند و لازم نیست جزئیات SQL، ORM یا ساختار جدول‌ها را بداند. در DDD معمولاً Repository بر اساس Aggregate و زبان Domain تعریف می‌شود تا رفتارهای موردنیاز آن مدل را بیان کند. مرز Transaction و نحوه ذخیره تغییرات مرتبط هم باید واضح باشد تا دسترسی به داده قوانین Domain را دور نزند.

**Example** OrderRepository متد findById و save(Order) داره. Application Service نیاز نداره QueryBuilder یا نام جدول رو بشناسه.

```ts
interface OrderRepository {
  findById(id: string): Promise<Order | null>;
  save(order: Order): Promise<void>;
}
// Infrastructure implements the contract with TypeORM or another store.
```

**Follow-up** Repository Pattern، DDD Aggregate، Unit of Work، port.

**کلیدواژه‌ها** repository pattern domain repository aggregate

## 1200. Repository — What is Unit of Work?

Unit of Work چیست؟

> Unit of Work الگویی برای هماهنگی مجموعه تغییراتی است که باید در یک واحد کاری ثبت شوند. این الگو مشخص می‌کند تغییرات مربوط به یک Use Case چگونه جمع‌آوری یا به یک Context مشترک متصل شوند و در نهایت همه با هم Commit یا در صورت Failure Rollback شوند. در ORMها نحوه پیاده‌سازی متفاوت است. در TypeORM وقتی چند Repository در یک Transaction کار می‌کنند، باید Transactional EntityManager یکسان را استفاده کنند. این مرز مانع ثبت بخشی از یک عملیات چندمرحله‌ای می‌شود.

**Example** در Checkout رزرو Inventory، ثبت Order و Outbox داخل یک DataSource.transaction انجام می‌شه. اگر یکی شکست خورد همه تغییرات DB Rollback می‌شن.

```ts
await dataSource.transaction(async manager => {
  const inventory = manager.getRepository(Inventory);
  const changed = await inventory.createQueryBuilder().update()
    .set({ available: () => 'available - 1' })
    .where('id = :id AND available > 0', { id: productId }).execute();
  if (changed.affected !== 1) throw new Error('Out of stock');
  await manager.getRepository(Order).insert(order);
  await manager.getRepository(OutboxEvent).insert(event);
});
```

**Follow-up** Unit of Work، transaction boundary، EntityManager، QueryRunner.

**کلیدواژه‌ها** unit of work UoW transaction manager

## 1201. Repository — Why avoid a generic CRUD wrapper everywhere?

چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

> Generic CRUD Repository زمانی ارزش دارد که یک قرارداد واقعی و رفتار مشترک برای دسترسی به داده فراهم کند. اگر فقط همان Methodهای ORM را با نامی دیگر تکرار کند، یک لایه اضافه ایجاد می‌شود که همچنان جزئیات ORM را به مصرف‌کننده منتقل می‌کند. همچنین ممکن است دسترسی عمومی CRUD باعث دور زدن قوانین Domain شود. برای Write Model بهتر است Repository متناسب با Aggregate و نیاز Use Case تعریف شود و برای Queryهای پیچیده از Read Model یا Query Service استفاده کنیم.

**Example** OrderRepository برای ذخیره Aggregate، OrdersReadService برای گزارش پیچیده و ORM مستقیم در Infrastructure استفاده می‌کنم.

**Follow-up** Repository vs DAO، CQRS، generic repository، YAGNI.

## 1202. Repository — Should reports load full aggregates?

آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

> Aggregate برای اجرای Business Rule و حفظ سازگاری تغییرات طراحی می‌شود و ممکن است چند Entity یا رفتار مرتبط داشته باشد. گزارش‌گیری معمولاً فقط به تعدادی فیلد، Join یا Aggregate آماری نیاز دارد و نیازی به Load کامل مدل رفتاری ندارد. می‌توان برای Read Path یک Projection یا Query Service با خروجی متناسب با گزارش طراحی کرد. در این صورت انتقال داده، Hydration و Memory مصرفی کمتر می‌شود و قوانین Write Model همچنان در مرز خود باقی می‌مانند.

**Example** برای داشبورد تعداد سفارش و مجموع فروش از SQL GROUP BY و DTO ساده استفاده می‌کنم؛ Order Aggregate فقط هنگام تغییر وضعیت Load می‌شه.

**Follow-up** CQRS، projection، read model، query optimization.

## 1203. Repository — What is the Specification pattern?

Specification Pattern چیست؟

> Specification Pattern یک شرط یا قاعده قابل بررسی را به Object یا Function مستقل تبدیل می‌کند. به جای اینکه یک Rule انتخاب یا اعتبارسنجی در چند نقطه تکرار شود، Specification می‌تواند آن را بیان و در صورت نیاز با AND، OR یا NOT ترکیب کند. این روش برای ساخت قانون قابل استفاده مجدد و تست مستقل آن مناسب است. اگر Specification قرار است روی دیتابیس اجرا شود، باید روشی برای تبدیل شرط آن به Query معتبر داشته باشیم تا مجبور به بارگذاری همه رکوردها نشویم.

**Example** EligibleForDiscountSpecification با شرط customerType و amount تعریف می‌شه و می‌تونم با شرط campaignActive ترکیبش کنم.

**Follow-up** Specification، predicate composition، Repository، query translation.

**کلیدواژه‌ها** specification pattern predicate

## 1204. Singleton — What does a process singleton guarantee?

Singleton در یک Process چه تضمینی می‌دهد؟

> Singleton تضمین می‌کند در محدوده مشخصی از برنامه فقط یک Instance از Object مربوطه ساخته یا استفاده شود. در Node.js این محدوده معمولاً یک Process، Module Cache یا DI Container مشخص است. Worker Thread، Process و Pod دیگر محیط اجرایی مستقلی دارند و Singleton آن‌ها می‌تواند Instance جداگانه‌ای باشد. بنابراین باید محدوده Singleton را مشخص کنیم و برای هماهنگی بین Replicaها از یک سازوکار مشترک بیرون از حافظه Process استفاده کنیم.

**Example** ApiConfigService یک Singleton در Nest Context هست، اما سه Pod سه Instance مستقل دارن. برای Job یکتا به Coordination مشترک نیاز داریم.

**Follow-up** Singleton Scope، DI Lifecycle، cluster، distributed coordination.

**کلیدواژه‌ها** singleton pattern process singleton scope

## 1205. Singleton — Why avoid request data in singleton fields?

چرا داده Request را در فیلد Singleton نگه نداریم؟

> Singleton یک Instance مشترک بین چند درخواست است. اگر اطلاعات مخصوص یک Request مثل User ID یا Tenant را در فیلد قابل تغییر Singleton ذخیره کنیم، درخواست بعدی می‌تواند همان فیلد را تغییر دهد. حتی در Node.js با یک Thread، عملیات Async بعد از await به درخواست‌های دیگر فرصت اجرا می‌دهند و State مشترک می‌تواند با هم تداخل پیدا کند. داده وابسته به Request را در Local Variable، Parameter، Context مناسب یا Provider با Scope موردنیاز نگه می‌داریم.

**Example** اگر OrdersService فیلد currentUser داشته باشه و بعد await DB مقدار تغییر کنه، User اشتباه مصرف می‌شه. userId رو صریح به متد پاس می‌دم.

**Follow-up** Race condition، Request Scope، AsyncLocalStorage، stateless services.

## 1206. Singleton — Why prefer container-managed lifetime?

چرا طول عمر Singleton را به DI Container بسپاریم؟

> در Container-managed Lifetime، مسئولیت ایجاد Object، تزریق وابستگی، تعیین Scope و مدیریت Lifecycle بر عهده DI Container است. این روش اجازه می‌دهد رفتار Singleton یا Request Scope در یک Configuration مشخص تعریف شود و مصرف‌کنندگان فقط Dependency خود را دریافت کنند. در Test نیز می‌توان همان Token را با Mock جایگزین کرد. Singleton دستی با متغیر Static سراسری معمولاً دسترسی و عمر Object را در خود Class پنهان می‌کند و کنترل Cleanup و Test Isolation را دشوارتر می‌سازد.

**Example** DatabaseClient رو به‌عنوان Provider در Nest ثبت می‌کنم و onModuleDestroy برای Connectionهای تحت مالکیت تعریف می‌کنم.

**Follow-up** DI، IoC، Scope.DEFAULT، custom providers، teardown.

## 1207. Singleton — How do you enforce cluster-wide uniqueness?

چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟

> Singleton داخل Process فقط استفاده از یک Instance محلی را مدیریت می‌کند. وقتی چند Pod یا Process مستقل داریم، هر کدام می‌توانند همان عملیات را همزمان اجرا کنند. برای یکتایی در سطح Cluster ابتدا باید مشخص کنیم هدف فقط یک Worker فعال است یا فقط یک اثر تجاری موفق. بر اساس این نیاز می‌توان از Unique Constraint، Claim اتمیک رکورد، Consensus/Leader Election یا Lease همراه Fencing استفاده کرد. انتخاب باید Failure و از دست رفتن مالکیت Resource را نیز پوشش دهد.

**Example** Job گزارش روزانه با scheduling key یکتا در DB ثبت می‌شه. چند Worker می‌تونن Race کنن اما فقط Claim معتبر Job رو پردازش می‌کنه.

**Follow-up** Distributed Lock، fencing token، idempotency، leader election.

## 1208. Singleton — When is sharing a client appropriate?

چه زمانی به اشتراک گذاشتن Client مناسب است؟

> Client مشترک زمانی مناسب است که Library برای استفاده همزمان طراحی شده و بتواند Resourceهایی مانند Connection Pool را Reuse کند. ساخت Client جدید برای هر درخواست می‌تواند Connection و هزینه Initialization اضافی ایجاد کند. Instance مشترک باید Lifecycle مشخص، Pool متناسب با بار و مسیر Shutdown داشته باشد. همچنین داده مخصوص Request باید از طریق Parameter یا Context مستقل به Client منتقل شود تا State قابل تغییر بین مصرف‌کنندگان تداخل ایجاد نکند.

**Example** PrismaClient یا DB Pool رو معمولاً یک Provider مشترک به ازای Process نگه می‌دارم، نه اینکه برای هر HTTP Request Connection Pool جدید بسازم.

**Follow-up** Connection Pool، lifecycle، concurrent safety، resource budget.

## 1209. Template Method — What does the template fix?

در Template Method چه بخش‌هایی ثابت می‌مانند؟

> Template Method اسکلت یک Algorithm و ترتیب مراحل اصلی آن را در یک Operation ثابت تعریف می‌کند. بعضی مراحل Implementation مشترک دارند و مراحل قابل تغییر از طریق Method یا Hook در اختیار Subclass قرار می‌گیرند. بخش اصلی الگوریتم تعیین می‌کند هر مرحله چه زمانی اجرا شود و مصرف‌کننده می‌تواند فقط جزئیات مشخص‌شده را تغییر دهد. این الگو برای فرآیندهایی مفید است که ساختار یکسان دارند ولی در بعضی مراحل رفتار متفاوتی نیاز دارند.

**Example** ImportJob مراحل read، validate، persist و report رو ثابت اجرا می‌کنه و CsvImportJob و JsonImportJob جزئیات parse رو متفاوت دارن.

**Follow-up** Template Method، Hook، Factory Method، Pipeline.

**کلیدواژه‌ها** template method pattern hook

## 1210. Template Method — Which operations should vary?

کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟

> در Template Method فقط مرحله‌هایی باید قابل Override باشند که تغییر آن‌ها بخشی از نیاز طراحی است و Contract مشخصی دارند. مراحل حیاتی مربوط به Validation، Authorization، Transaction یا Cleanup باید تحت کنترل اسکلت اصلی باقی بمانند تا Subclass نتواند ترتیب لازم و Invariant را بشکند. Hookهای قابل Extension ورودی، نتیجه و خطای روشنی می‌خواهند و تمام Implementationها باید همان شرایط را رعایت کنند. این محدودیت ساختار الگوریتم را پایدار نگه می‌دارد.

**Example** در ImportJob فرمت parse تغییر می‌کنه ولی سقف حجم، Validation، Transaction Boundary و reporting استاندارد حفظ می‌شن.

**Follow-up** Hook methods، LSP، invariant، extensibility.

## 1211. Template Method — Why prefer composition over a deep hierarchy?

چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

> در یک سلسله‌مراتب عمیق Inheritance، رفتار یک Subclass ممکن است به Methodها، State و Overrideهای چند کلاس پایه وابسته باشد. تغییر Base Class می‌تواند روی تعداد زیادی کلاس دیگر اثر بگذارد و ترتیب واقعی اجرا به‌سختی قابل فهم باشد. Composition اجازه می‌دهد رفتارهای متغیر را در Componentهای مستقل قرار دهیم و فقط موارد موردنیاز را به Class تزریق کنیم. این روش به‌خصوص زمانی مفید است که Variationهای مختلف باید مستقل از هم ترکیب و تست شوند.

**Example** ImportService به Parser، Validator و BatchWriter وابسته‌ست؛ لازم نیست برای هر ترکیب CSV و JSON و Database subclass جدید بسازم.

**Follow-up** Composition over inheritance، Template Method، Strategy، DI.

## 1212. Template Method — When is a pipeline clearer?

چه زمانی Pipeline از Template Method خواناتر است؟

> Pipeline یک عملیات را به چند Stage با ورودی و خروجی مشخص تقسیم می‌کند. هر Stage داده را پردازش می‌کند و نتیجه را به مرحله بعدی منتقل می‌کند، بنابراین می‌توان مراحل را مستقل توسعه، تست یا جایگزین کرد. Template Method بیشتر زمانی مناسب است که یک اسکلت ثابت داریم و Subclass فقط تعدادی Hook را تغییر می‌دهد. اگر ترتیب مراحل و ترکیب آن‌ها بخش مهم تغییرات باشد، Pipeline معمولاً رابطه مراحل را شفاف‌تر نشان می‌دهد.

**Example** در CSV Import، Parse Stream به Normalize، Validate و BatchPersist وصل می‌شه. هر Stage می‌تونه Backpressure و Error Contract مشخص داشته باشه.

**Follow-up** Pipeline، Chain of Responsibility، streams، stages.

## 1213. Template Method — How do you report partial import failures?

چطور خطاهای جزئی واردات فایل را گزارش کنیم؟

> در Import چندرکوردی ابتدا باید سیاست Failure مشخص شود. اگر عملیات باید Atomic باشد، خطای یک رکورد باعث Rollback کل مجموعه می‌شود. اگر موفقیت جزئی مجاز است، رکوردهای سالم و رکوردهای ردشده به شکل مستقل ثبت می‌شوند. برای هر Failure شناسه یا شماره سطر، دلیل خطا و وضعیت قابل Retry را مشخص می‌کنیم. پیشرفت Import باید قابل مشاهده و بازیابی باشد تا اجرای مجدد باعث ثبت تکراری داده نشود.

**Example** از ۱۰۰ هزار سطر، ۲۵ سطر نامعتبر در Error Report قرار می‌گیرن و رکوردهای سالم با Batch Transaction ثبت می‌شن. Retry سطر با Key مشخص Duplicate نمی‌سازه.

**Follow-up** Batch processing، DLQ، idempotency، savepoint، error reporting.

## 1214. Module API — Why define a public entry point?

چرا Public Entry Point برای ماژول تعریف کنیم؟

> Public Entry Point مشخص می‌کند سایر ماژول‌ها برای استفاده از یک Module باید به چه قراردادها و Use Caseهایی وابسته شوند. رفتارهای داخلی، Repository و مسیر فایل‌ها جزئیات پیاده‌سازی محسوب می‌شوند و می‌توانند در داخل Module تغییر کنند. با تعریف یک Public API کوچک و معنادار، Coupling به ساختار داخلی کاهش پیدا می‌کند و مالکیت داده مشخص باقی می‌ماند. قوانین Import و Export باید این Boundary را در سطح کد نیز حفظ کنند.

**Example** OrdersModule فقط OrdersFacade و Contractهای عمومی رو Export می‌کنه. Module پرداخت مستقیماً orders/repositories/order.repository رو Import نمی‌کنه.

**Follow-up** Module API، exports، encapsulation، dependency direction.

## 1215. Module API — How do barrel files create cycles?

Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

> Barrel File مانند index.ts چند Export را در یک نقطه جمع می‌کند تا Importها ساده‌تر شوند. اگر فایل‌های داخلی Module دوباره همان Barrel را Import کنند یا دو Barrel از طریق Exportهای داخلی به هم وابسته شوند، Circular Dependency ایجاد می‌شود. در زمان Load ماژول، ممکن است بعضی Exportها یا Metadata قبل از مقداردهی در دسترس قرار بگیرند و Failure رخ دهد. بهتر است فایل‌های داخل یک Module مسیر مستقیم Dependency را استفاده کنند و Barrel فقط API بیرونی لازم را Export کند.

**Example** orders/index.ts، OrdersModule و OrdersService رو Export می‌کنه؛ OrdersService از همون index Contract رو Import می‌کنه. Import مستقیم Contract یا استخراج فایل public types رو بررسی می‌کنم.

**Follow-up** Circular Dependency، ESM/CJS initialization، Nest forwardRef، module boundary.

## 1216. Module API — What is dependency direction enforcement?

چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

> Dependency Direction مشخص می‌کند کدام لایه یا Module اجازه دارد کدام بخش دیگر را Import کند. در معماری لایه‌ای مبتنی بر DIP، قوانین Business در لایه داخلی قرار می‌گیرند و Infrastructure از طریق Adapter به Contractهای داخلی وابسته می‌شود. این قاعده باید در ساختار فایل، API ماژول و ابزارهایی مانند Lint Rule یا Architecture Test قابل بررسی باشد. هدف این است که تغییر Implementation بیرونی باعث وابستگی مستقیم منطق داخلی به جزئیات فنی نشود.

**Example** در Monorepo، Nx module boundaries یا eslint import/no-restricted-paths اجازه Import Entity داخلی Payment به Orders رو محدود می‌کنه.

**Follow-up** Dependency Rule، Clean Architecture، ArchUnit-like checks، Coupling.

## 1217. Module API — When should a shared module be split?

چه زمانی Shared Module را تقسیم کنیم؟

> Shared Module زمانی مشکل‌ساز می‌شود که به محل قرار دادن انواع Componentهای نامرتبط تبدیل شود و همه مصرف‌کنندگان مجبور باشند Dependencyهای سنگین یا مدل‌های تجاری غیرمرتبط را دریافت کنند. برای تقسیم آن بررسی می‌کنیم کدام رفتارها واقعاً مشترک‌اند، مالک هر Rule کیست و تغییرات هر بخش چه مصرف‌کنندگانی دارد. سپس اجزای مرتبط را در Moduleهای کوچک‌تر با Public Contract مشخص قرار می‌دهیم. این کار استفاده مجدد را حفظ می‌کند و گسترش Coupling در کل سیستم را محدود می‌سازد.

**Example** CommonModule شامل Email، PDF، Auth و Database بود؛ اون رو به Notification، Document و Auth Module مستقل تقسیم می‌کنم تا Orders فقط مورد نیازش رو Import کنه.

**Follow-up** Cohesion، Shared Kernel، circular dependency، module exports.

## 1218. Module API — How do you detect a god service?

چطور یک God Service را تشخیص دهیم؟

> God Service کلاسی است که مسئولیت تعداد زیادی از Use Caseها یا Domainهای مستقل را بر عهده گرفته است. Constructor بزرگ، Methodهایی با Dependencyهای متفاوت و تغییر مداوم همان فایل برای Featureهای نامرتبط از نشانه‌های آن هستند. معمولاً تست یک رفتار ساده نیز به آماده‌سازی تعداد زیادی Dependency نیاز پیدا می‌کند. برای اصلاح، مسئولیت‌ها و قواعد مشترک را مشخص می‌کنیم، تست رفتار فعلی را حفظ می‌کنیم و بخش‌های مستقل را مرحله‌به‌مرحله پشت Contractهای واضح جدا می‌کنیم.

**Example** UserService ۳۰ متد برای Login، Profile، Permission و Subscription داره. AuthUseCase، ProfileService و SubscriptionModule رو جدا و Public API قبلی رو تدریجاً هدایت می‌کنم.

**Follow-up** SRP، decomposition، Facade، DDD و incremental refactoring.

**کلیدواژه‌ها** god service god object low cohesion

## 1834. What is a Design Pattern and why do we use it?

Design Pattern چیست و چه زمانی در پروژه از آن استفاده می‌کنیم؟

> Design Pattern یک راهکار شناخته‌شده برای حل یک مسئله تکرارشونده در طراحی نرم‌افزار است. الگو مشخص می‌کند اجزا چگونه مسئولیت‌های خود را تقسیم کنند، چه ارتباطی با یکدیگر داشته باشند و تغییرات چگونه در سیستم مدیریت شوند. یک Pattern معمولاً به صورت ساختار و روابط بین Componentها تعریف می‌شود و پیاده‌سازی آن می‌تواند در زبان‌ها و Frameworkهای مختلف متفاوت باشد. هدف استفاده از آن افزایش خوانایی، قابلیت توسعه و کنترل Coupling است. قبل از انتخاب Pattern باید مسئله واقعی و هزینه پیچیدگی اضافه‌شده را بررسی کنیم.

**Example** اگر در Checkout برای اضافه کردن هر بانک ده نقطه از سیستم رو تغییر می‌دم، ساختار Gateway و انتخاب Provider رو بازطراحی می‌کنم. اگر یک عملیات ساده و ثابت دارم، Function مستقیم ممکنه کافی باشه.

**Follow-up** Design Principle، Architecture Pattern، Anti-pattern، GoF، Overengineering و YAGNI.

**کلیدواژه‌ها** design pattern GoF pattern architecture pattern الگوی طراحی

## 1835. What is SOLID and what problem does it solve?

SOLID چیست و پنج اصل آن چه مشکلی را حل می‌کنند؟

> SOLID شامل پنج اصل طراحی است که به ساخت نرم‌افزار قابل تغییر، قابل تست و قابل نگهداری کمک می‌کنند. Single Responsibility Principle بر مسئولیت منسجم هر Component تمرکز دارد. Open/Closed Principle امکان توسعه رفتارهای متغیر را بدون اصلاح مکرر منطق باثبات فراهم می‌کند. Liskov Substitution Principle به سازگاری رفتار Implementationهای قابل جایگزینی می‌پردازد. Interface Segregation Principle وابستگی Client را به Contract موردنیازش محدود می‌کند و Dependency Inversion Principle جهت وابستگی‌ها را به سمت Abstraction قرار می‌دهد. این اصول در کنار هم احتمال سرایت تغییر از یک بخش به بخش دیگر را کاهش می‌دهند.

**Example** در Checkout، محاسبه مالیات، درگاه پرداخت و ارسال اعلان مسئولیت‌های جدا دارن. ChargeGateway یک Abstraction مشترک برای چند بانک و یک Mock آزمایشی هست. وقتی بانک جدید اضافه می‌شه، منطق سفارش ثابت می‌مونه و تمام درگاه‌ها یک Contract Test مشترک رو پاس می‌کنن.

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Cohesion.

**کلیدواژه‌ها** SOLID principles SRP OCP LSP ISP DIP سالید تعریف اصول

## 1836. What is the Single Responsibility Principle (SRP)?

Single Responsibility Principle یا SRP چیست؟

> Single Responsibility Principle یا SRP می‌گوید یک Class یا Module باید یک دلیل مشخص برای تغییر داشته باشد. یعنی رفتارهایی که به یک مسئولیت و مجموعه تصمیم‌های مشترک مربوط هستند کنار هم قرار بگیرند. اگر یک Service چند مسئولیت مستقل را انجام دهد، تغییر هرکدام از آن‌ها همان Service و تست‌های مرتبط با بقیه را درگیر می‌کند. معیار این اصل تعداد Method یا تعداد خطوط کد نیست، بلکه ارتباط بین رفتارهای داخل Component و دلایل تغییر آن‌هاست. رعایت SRP باعث افزایش Cohesion و ساده‌تر شدن تست و نگهداری می‌شود.

**Example** در InvoiceService، محاسبه مالیات رو به TaxCalculator، ساخت PDF رو به InvoiceRenderer و ارسال ایمیل رو به NotificationGateway می‌دم. CreateInvoiceUseCase ترتیب این کارها رو مدیریت می‌کنه. با تغییر قالب PDF فقط Renderer رو تغییر می‌دم و تست‌های محاسبه مالیات مستقل می‌مونن.

**Follow-up** Cohesion، Separation of Concerns، Application Service، God Service و Aggregate.

**کلیدواژه‌ها** SRP single responsibility principle دلیل تغییر مسئولیت واحد

## 1837. What is the Open/Closed Principle (OCP)?

Open/Closed Principle یا OCP چیست و چگونه در Backend رعایت می‌شود؟

> Open/Closed Principle یا OCP می‌گوید یک Component باید برای توسعه رفتارهای موردنیاز آماده باشد و منطق باثبات آن برای هر رفتار جدید به بازنویسی نیاز نداشته باشد. ابتدا رفتار ثابت و رفتار متغیر را شناسایی می‌کنیم. سپس برای بخش متغیر یک Extension Point، مانند Interface مشترک، تعریف می‌کنیم تا Implementation جدید قابل اضافه شدن باشد. بخش اصلی همچنان با همان Contract کار می‌کند. اگر Requirement اصلی یا قرارداد تغییر کند، اصلاح کد موجود لازم است. OCP در برابر تغییرات مشخص و قابل پیش‌بینی معنا پیدا می‌کند.

**Example** فرض کن Checkout باید تخفیف VIP و Campaign رو محاسبه کنه. اگر هر روش تخفیف رو داخل if/elseهای Checkout بنویسم، اضافه کردن روش سوم یعنی دستکاری Service اصلی. با DiscountPolicy، کلاس CampaignDiscount رو اضافه می‌کنم و Checkout همچنان فقط apply رو اجرا می‌کنه.

```ts
interface DiscountPolicy { apply(amount: number): number }
class VipDiscount implements DiscountPolicy {
  apply(amount: number) { return Math.round(amount * 0.9); }
}
function checkout(amount: number, policy: DiscountPolicy) {
  return policy.apply(amount);
}
```

**Follow-up** Extension Point، Strategy Pattern، Factory، LSP و YAGNI.

**کلیدواژه‌ها** OCP open closed principle extension principle باز بسته

## 1838. What is the Liskov Substitution Principle (LSP)?

Liskov Substitution Principle یا LSP چیست و چه زمانی نقض می‌شود؟

> Liskov Substitution Principle یا LSP می‌گوید هر Implementation از یک Base Type باید بتواند جایگزین آن شود و رفتار مورد انتظار مصرف‌کننده را حفظ کند. برای اینکه این جایگزینی امن باشد، فقط تطابق نام Methodها و Type خروجی کافی نیست. Implementation جدید باید ورودی‌های معتبر قرارداد پایه را بپذیرد، تضمین‌های نتیجه را حفظ کند و خطاها و Invariantهای توافق‌شده را رعایت کند. اگر Caller برای اجرای همان عملیات به تشخیص نوع کلاس واقعی نیاز پیدا کند، قرارداد باید بررسی شود. Contract Test مشترک ابزاری برای سنجش این سازگاری رفتاری است.

**Example** فرض کن PaymentGateway تضمین می‌کنه در صورت موفقیت transactionId برگردونه. اگر یک درگاه جدید برای پرداخت موفق مقدار undefined بده، Caller دیگه نمی‌تونه روی قرارداد قبلی حساب کنه. درگاه باید پاسخ بانک رو به Contract مشترک تبدیل کنه؛ قابلیت Refund که همه بانک‌ها ندارن هم Interface جدا می‌خواد.

**Follow-up** Behavioral Subtyping، Precondition، Postcondition، ISP، Contract Testing و Exception Contract.

**کلیدواژه‌ها** LSP liskov substitution principle substitutability جایگزینی

## 1839. What is the Interface Segregation Principle (ISP)?

Interface Segregation Principle یا ISP چیست و چه مزیتی دارد؟

> Interface Segregation Principle یا ISP می‌گوید وابستگی یک Client باید محدود به قابلیت‌هایی باشد که واقعاً برای انجام کار خودش نیاز دارد. یک Interface بزرگ که چند مسئولیت مستقل را یکجا تعریف می‌کند، مصرف‌کنندگان و پیاده‌سازی‌ها را به Methodهای نامرتبط وابسته می‌کند. تغییر یکی از آن قابلیت‌ها می‌تواند کلاس‌ها یا Mockهایی را که هیچ استفاده‌ای از آن ندارند درگیر کند. با تعریف Interfaceهای کوچک و منسجم بر اساس Capability، هر Client فقط قرارداد موردنیاز خود را دریافت می‌کند. یک Class می‌تواند چند Interface مرتبط را پیاده‌سازی کند.

**Example** در سیستم پرداخت، CheckoutService فقط charge می‌خواد، RefundService به refund و گزارش‌گیری به getStatus نیاز داره. اگر هر سه داخل یک Interface بزرگ باشن، درگاه هدیه‌ای که Refund نداره مجبور به پیاده‌سازی صوری اون می‌شه. با ChargeGateway و RefundGateway جدا، قراردادها دقیق می‌مونن و Mock تست Checkout هم فقط charge داره.

```ts
interface ChargeGateway {
  charge(amount: number): Promise<string>;
}
interface RefundGateway {
  refund(transactionId: string): Promise<void>;
}
class Checkout {
  constructor(private gateway: ChargeGateway) {}
  pay(amount: number) { return this.gateway.charge(amount); }
}
```

**Follow-up** LSP، Capability Interface، Dependency Inversion، Provider Token و Mocking.

**کلیدواژه‌ها** ISP interface segregation principle interface capability تفکیک رابط

## 1840. What is the Dependency Inversion Principle (DIP)?

Dependency Inversion Principle یا DIP چیست و Dependency چگونه معکوس می‌شود؟

> Dependency Inversion Principle یا DIP به جهت وابستگی بین منطق اصلی سیستم و جزئیات فنی مربوط است. لایه High-level مسئول Business Rule و لایه Low-level مسئول نحوه ارتباط با دیتابیس، بانک یا سایر منابع است. به جای وابستگی مستقیم Business Logic به یک کلاس Infrastructure، قرارداد موردنیاز در سمت Application تعریف می‌شود و Implementation فنی آن را پیاده‌سازی می‌کند. بنابراین هر دو طرف به Abstraction وابسته می‌شوند و تغییر Technology یا Provider الزاماً منطق تجاری را درگیر نمی‌کند. DI می‌تواند برای تزریق Implementation انتخاب‌شده استفاده شود و DIP ساختار این وابستگی را تعیین می‌کند.

**Example** CheckoutService به Interface به نام PaymentGateway وابسته می‌شه، MellatAdapter و MockGateway اون رو پیاده‌سازی می‌کنن. چون Interface در Runtime وجود نداره، در NestJS با Symbol Token و Provider مناسب Implementation رو تزریق می‌کنم. برای اضافه کردن بانک جدید منطق Checkout تغییر نمی‌کنه.

**Follow-up** Dependency Injection، IoC، Composition Root، Ports and Adapters و Dependency Rule.

**کلیدواژه‌ها** DIP dependency inversion principle dependency direction high level low level abstraction

## 1841. What is Coupling in software design?

Coupling چیست و Tight Coupling چه مشکلی ایجاد می‌کند؟

> Coupling میزان وابستگی بین دو یا چند Component است. هرچه یک بخش برای انجام وظیفه خودش اطلاعات بیشتری از کلاس، Schema، State یا ترتیب اجرای بخش دیگر داشته باشد، تغییر مستقل آن‌ها دشوارتر می‌شود. وابستگی به یک Contract مشخص در نرم‌افزار طبیعی است. مسئله این است که تغییر جزئیات داخلی یک Component تا چه اندازه روی بقیه اثر دارد. با Public Interface، Encapsulation و تعیین مرز مالکیت داده می‌توان Coupling را کاهش داد. نتیجه مطلوب این است که بیشتر تغییرات در همان بخش مرتبط محدود باقی بمانند.

**Example** OrderModule برای بررسی موجودی فقط reserve(productId, quantity) رو از Inventory دریافت می‌کنه. Order مستقیم جدول Stock رو تغییر نمی‌ده. در نتیجه Inventory می‌تونه روش Lock یا Schema رو تغییر بده و تا وقتی Contract پابرجاست، Checkout نیاز به تغییر نداره.

**Follow-up** Tight/Loose Coupling، Abstraction، Module Boundary، DIP و Temporal Coupling.

**کلیدواژه‌ها** coupling tight coupling loose coupling وابستگی بین کامپوننت

## 1842. What is Cohesion and how does it relate to Coupling?

Cohesion چیست و تفاوت Cohesion و Coupling چیست؟

> Cohesion میزان ارتباط رفتارهای داخل یک Component با یک مسئولیت مشترک است. در یک Class یا Module با High Cohesion، داده‌ها و Methodها برای رسیدن به هدفی مشخص کنار هم قرار گرفته‌اند و معمولاً با هم تغییر می‌کنند. Coupling رابطه بین Componentهای جداگانه را بررسی می‌کند. در یک طراحی مناسب، داخل هر Module انسجام بالایی داریم و وابستگی بین Moduleها از طریق قراردادهای محدود شکل می‌گیرد. این ترکیب، مسئولیت هر بخش را قابل فهم‌تر و تغییر و تست آن را مستقل‌تر می‌کند.

**Example** InventoryModule شامل رزرو، آزادسازی و کنترل موجودی هست، چون همگی Stock Invariant رو حفظ می‌کنن. NotificationModule مسئول ارسال پیام هست. تغییر فرمت ایمیل نباید کلاس‌های رزرو موجودی رو درگیر کنه.

**Follow-up** SRP، Domain Boundary، Aggregate، God Service و Change Coupling.

**کلیدواژه‌ها** cohesion high cohesion low cohesion coupling انسجام

## 1843. How do Abstraction and Encapsulation differ?

تفاوت Abstraction و Encapsulation در طراحی نرم‌افزار چیست؟

> Abstraction یعنی قابلیت‌های مهم یک Component را در قالب Contractی قابل فهم ارائه کنیم تا مصرف‌کننده برای استفاده از آن نیازی به شناخت جزئیات اجرا نداشته باشد. Encapsulation یعنی State و Implementation داخلی Component تحت کنترل خودش باشند و دسترسی یا تغییر آن‌ها از مسیرهای مشخص انجام شود. Abstraction تعیین می‌کند مصرف‌کننده چه رفتاری را می‌بیند و Encapsulation تعیین می‌کند چه جزئیاتی درون مرز Component محافظت می‌شوند. با کنار هم قرار گرفتن این دو مفهوم، Client به رفتار موردنیاز وابسته می‌شود و قوانین داخلی سیستم حفظ می‌شوند.

**Example** PaymentGateway یک Abstraction برای پرداخت هست. در Order، items و status رو به صورت کنترل‌شده با addItem و markPaid تغییر می‌دم تا هر Caller نتونه مستقیم وضعیت سفارش رو به مقدار نامعتبر تغییر بده.

**Follow-up** Interface، Information Hiding، Aggregate Invariant، DIP و Access Modifiers.

**کلیدواژه‌ها** abstraction encapsulation information hiding implementation

## 1844. Why do engineers favor Composition over Inheritance?

Composition over Inheritance چیست و چه زمانی Composition انتخاب بهتری است؟

> Inheritance یک رابطه Subtype ایجاد می‌کند که در آن Subclass قرارداد و بخشی از رفتار Base Class را به ارث می‌برد. وقتی Behaviorهای مستقل با Inheritance ترکیب شوند، ممکن است برای هر ترکیب به Subclass جدید نیاز داشته باشیم و وابستگی به پیاده‌سازی کلاس پایه افزایش پیدا کند. در Composition، یک Class رفتار لازم را از Componentهای دیگر دریافت می‌کند و به آن‌ها Delegate می‌کند. این روش اجازه می‌دهد هر Behavior مستقلاً جایگزین و تست شود. Inheritance زمانی مناسب است که رابطه واقعی Subtype وجود داشته باشد و Contract آن طبق LSP قابل حفظ باشد.

**Example** برای ارسال اعلان بهتره EmailSender یا SmsSender و RetryPolicy یا Metrics جدا ترکیب بشن. در این صورت نیازی به Classهایی مثل EmailWithRetryAndLoggingSender، SmsWithRetrySender و ده‌ها ترکیب دیگه نیست.

```ts
interface Sender { send(message: string): Promise<void> }
class NotificationService {
  constructor(private sender: Sender) {}
  notify(message: string) { return this.sender.send(message); }
}
```

**Follow-up** LSP، Strategy، Decorator، Bridge و Fragile Base Class.

**کلیدواژه‌ها** composition over inheritance composition inheritance delegation

## 1845. What are DRY, KISS and YAGNI principles?

DRY، KISS و YAGNI چیستند و چه زمانی باید بین آن‌ها تعادل ایجاد کنیم؟

> DRY، KISS و YAGNI سه اصل مرتبط برای کنترل پیچیدگی نرم‌افزار هستند. DRY می‌گوید یک Business Rule یا دانش مشترک باید یک منبع معتبر داشته باشد تا تغییر آن در چند نقطه مستقل تکرار نشود. KISS بر انتخاب طراحی ساده و قابل فهمی تأکید دارد که نیاز واقعی را پوشش دهد. YAGNI می‌گوید قابلیت‌هایی را که هنوز به آن‌ها نیاز مشخصی نداریم، پیشاپیش پیاده‌سازی نکنیم. این سه اصل کمک می‌کنند هم تکرار واقعی منطق را کاهش دهیم و هم به دلیل نیازهای فرضی، Abstraction و زیرساخت اضافی نسازیم.

**Example** قانون محاسبه VAT در سه endpoint رو به یک TaxPolicy منتقل می‌کنم. ولی برای پروژه‌ای که فعلاً فقط یک Payment Provider داره، یک Adapter ساده کافیه و ساخت Rule Engine چنددرگاهی قبل از مشخص شدن نیاز هزینه اضافه ایجاد می‌کنه.

**Follow-up** Overengineering، Wrong Abstraction، WET، Refactoring و SOLID.

**کلیدواژه‌ها** DRY KISS YAGNI overengineering wrong abstraction

## 1846. How do Creational, Structural and Behavioral design patterns differ?

تفاوت Creational، Structural و Behavioral Design Patterns چیست؟

> Creational، Structural و Behavioral سه دسته رایج از Design Patternهای GoF هستند. Creational Patternها نحوه ساخت و انتخاب Objectها را مدیریت می‌کنند، مانند Factory و Builder. Structural Patternها روی رابطه و ترکیب Objectها و Interfaceها تمرکز دارند، مانند Adapter و Decorator. Behavioral Patternها نحوه اجرای رفتار، توزیع مسئولیت و ارتباط بین Objectها را مشخص می‌کنند، مانند Strategy، Observer و State. این دسته‌بندی کمک می‌کند ابتدا نوع مسئله طراحی را تشخیص دهیم و سپس Pattern مناسب آن را انتخاب کنیم.

**Example** در Checkout، Factory یک Gateway مناسب ایجاد می‌کنه، Adapter قرارداد بانک رو تبدیل می‌کنه و Strategy سیاست محاسبه هزینه پرداخت رو عوض می‌کنه. طبقه‌بندی کمک می‌کنه هدف هر Pattern رو بهتر تشخیص بدم.

**Follow-up** GoF، Factory Method، Adapter، Composite، Observer و Strategy.

**کلیدواژه‌ها** creational structural behavioral design pattern GoF categories

## 1847. What is the Singleton design pattern?

Singleton Design Pattern چیست و در Node.js چه محدودیتی دارد؟

> Singleton یک Design Pattern برای کنترل تعداد Instanceهای یک Class در یک محدوده مشخص است. هدف این است که مصرف‌کنندگان از یک Instance مشترک استفاده کنند و ساخت Object در همان Scope مدیریت شود. در الگویی کلاسیک، خود Class مسیر ساخت و دسترسی به Instance را کنترل می‌کند. در Frameworkهایی مانند NestJS معمولاً DI Container عمر Provider مشترک را مدیریت می‌کند. محدوده این تضمین اهمیت دارد، چون Singleton یک Process به صورت خودکار بین Processها یا Podهای مختلف مشترک نمی‌شود. همچنین State وابسته به Request نباید در Instance مشترک نگهداری شود.

**Example** برای اتصال PostgreSQL یک Pool مشترک به‌ازای هر Process می‌سازم. اگر ۴ Pod و Pool ۱۰تایی داشته باشم، مجموعاً ممکنه ۴۰ اتصال داشته باشم. Scope Singleton ظرفیت سراسری دیتابیس رو خودکار مدیریت نمی‌کنه.

```ts
@Injectable()
class DbClient {
  readonly pool = new Pool({ max: 10 });
  async onModuleDestroy() { await this.pool.end(); }
}
// Default scope; share the provider via module exports.
```

**Follow-up** Provider Scope، Lifecycle، Global State، Thread/Process Isolation و Distributed Lock.

**کلیدواژه‌ها** singleton design pattern process instance scope default singleton

## 1848. What is a Simple Factory pattern?

Simple Factory چیست و چه کاربردی دارد؟

> Simple Factory یک Function یا Component است که مسئول ساخت و انتخاب Object مناسب برای Client است. مصرف‌کننده اطلاعاتی مانند نوع محصول یا Provider را به Factory می‌دهد و یک Object سازگار با Contract موردانتظار دریافت می‌کند. Factory تصمیم می‌گیرد کدام کلاس Concrete و چه تنظیماتی برای ساخت آن لازم است. این جداسازی باعث می‌شود کد مصرف‌کننده با اضافه شدن Implementationهای جدید مجبور به شناخت Constructorهای مختلف نباشد. اگر انتخاب‌ها مرتب گسترش پیدا کنند، Factory می‌تواند از Registry یا Configuration برای مدیریت آن‌ها استفاده کند.

**Example** NotificationService باید SMS، Email یا Push ارسال کنه. SenderFactory بر اساس کانال، Implementation مناسب رو از Registry انتخاب می‌کنه. NotificationService فقط send رو فراخوانی می‌کنه.

```ts
interface Sender { send(message: string): Promise<void> }
class SenderFactory {
  constructor(private senders: Map<string, Sender>) {}
  get(channel: string): Sender {
    const sender = this.senders.get(channel);
    if (!sender) throw new Error('Unsupported channel');
    return sender;
  }
}
```

**Follow-up** Factory Method، Abstract Factory، Registry، Dependency Injection و OCP.

**کلیدواژه‌ها** simple factory factory pattern object creation factory resolver

## 1849. What is the Factory Method design pattern?

Factory Method چیست و با Simple Factory چه تفاوتی دارد؟

> Factory Method الگویی است که تصمیم مربوط به ساخت یک Product را در یک Method قابل تغییر قرار می‌دهد. در ساختار کلاسیک، Creator اصلی منطق استفاده از محصول را دارد و Subclass از طریق Override کردن Factory Method مشخص می‌کند کدام محصول Concrete ساخته شود. چون Creator با Product Interface کار می‌کند، می‌توان نوع محصول را تغییر داد و مراحل اصلی Algorithm همچنان ثابت بمانند. تفاوت آن با Simple Factory در وجود یک نقطه Extension در Creator است. در TypeScript می‌توان در صورت مناسب بودن، همان جداسازی را با یک Factory Function تزریقی انجام داد.

**Example** ExportJob مراحل تولید گزارش رو یکسان انجام می‌ده. CsvExportJob یک CsvWriter و PdfExportJob یک PdfWriter می‌سازه. Job اصلی از Contract Writer استفاده می‌کنه.

```ts
interface Writer { write(rows: string[]): void }
abstract class ExportJob {
  protected abstract createWriter(): Writer;
  run(rows: string[]) { this.createWriter().write(rows); }
}
class CsvExport extends ExportJob {
  protected createWriter(): Writer {
    return { write: rows => console.log(rows.join('\n')) };
  }
}
```

**Follow-up** Creator/Product، Open/Closed Principle، Template Method و Abstract Factory.

**کلیدواژه‌ها** factory method design pattern creator product subclass

## 1850. What is the Abstract Factory design pattern?

Abstract Factory چیست و چه تفاوتی با Factory Method دارد؟

> Abstract Factory یک Contract برای ایجاد مجموعه‌ای از محصولات مرتبط است که باید از نظر سازگاری با یکدیگر هماهنگ باشند. هر Concrete Factory یک خانواده مشخص از Objectها را می‌سازد و مصرف‌کننده فقط همان Factory Interface را می‌شناسد. این موضوع اجازه می‌دهد با تعویض Factory، Implementation تمام محصولات مربوط به یک Provider یا Environment با هم تغییر کند. افزودن خانواده جدید معمولاً ساده است، ولی اضافه کردن یک نوع محصول جدید به Contract ممکن است نیاز به اصلاح همه Concrete Factoryها داشته باشد.

**Example** StorageModule می‌تونه برای S3 یا Object Storage داخلی یک خانواده Client داشته باشه که شامل ObjectStore، MultipartUploader و SignedUrlService هماهنگ با هم باشن. در Production خانواده S3 و در Integration Test خانواده S3-compatible ثبت می‌شه.

```ts
interface StorageFactory {
  objects(): ObjectStore;
  urls(): SignedUrlService;
}
class S3Factory implements StorageFactory {
  constructor(private client: S3Client) {}
  objects() { return new S3ObjectStore(this.client); }
  urls() { return new S3UrlService(this.client); }
}
```

**Follow-up** Product Family، Factory Method، DI، Compatibility و Creational Patterns.

**کلیدواژه‌ها** abstract factory design pattern product family compatible objects

## 1851. What is the Builder design pattern?

Builder Design Pattern چیست و چه زمانی استفاده از آن منطقی است؟

> Builder فرآیند ساخت Object دارای گزینه‌ها یا مراحل متعدد را از خود Object جدا می‌کند. به جای نیاز به یک Constructor طولانی، Builder اطلاعات موردنیاز را مرحله‌به‌مرحله دریافت می‌کند و در پایان با build یک محصول کامل ایجاد می‌کند. این ساختار به‌خصوص برای تنظیمات وابسته به هم، مقادیر اختیاری و Validation نهایی مفید است. در زمان build باید همه شرایط لازم بررسی شوند و محصول نهایی وضعیت معتبر و مستقل داشته باشد. برای Object با چند فیلد ساده، یک Options Object می‌تواند همان نیاز را با ساختار کمتر پوشش دهد.

**Example** ReportBuilder اجازه می‌ده بازه تاریخ، نوع خروجی، ستون‌ها و فیلترها رو مرحله‌ای انتخاب کنم. قبل ساخت، سازگاری Format و بازه تاریخ رو بررسی می‌کنم. Builder نباید State یک Request رو به Request بعدی منتقل کنه.

```ts
class ReportBuilder {
  private format?: 'csv' | 'pdf';
  private columns: string[] = [];
  as(format: 'csv' | 'pdf') { this.format = format; return this; }
  select(...columns: string[]) { this.columns = columns; return this; }
  build() {
    if (!this.format || !this.columns.length) throw new Error('Invalid report');
    return { format: this.format, columns: [...this.columns] };
  }
}
```

**Follow-up** Fluent Interface، Builder vs Factory، Immutable Object و Validation.

**کلیدواژه‌ها** builder design pattern step by step fluent interface build

## 1852. What is the Prototype design pattern?

Prototype Design Pattern چیست و با Prototype در JavaScript چه فرقی دارد؟

> Prototype Pattern روشی برای ایجاد Object جدید از طریق Clone کردن یک نمونه از قبل موجود است. وقتی ساخت یک Object از صفر پرهزینه است یا می‌خواهیم نمونه‌های مشابهی با تغییرات محدود بسازیم، یک Prototype به عنوان مبنای ساخت نگه می‌داریم و از روی آن نمونه جدید ایجاد می‌کنیم. Clone باید مشخص کند کدام Stateها مستقل کپی می‌شوند و کدام Resourceها یا Referenceها عمداً مشترک می‌مانند. انتخاب Shallow Copy یا Deep Copy به ساختار داده، Domain و Lifecycle آن بستگی دارد.

**Example** در سامانه مدیریت اسناد، Template معتبر گزارش رو نگه می‌دارم و برای گزارش مشتری جدید یک Clone مستقل با metadata مخصوص ایجاد می‌کنم. Object اصلی Template نباید با تغییر گزارش جدید Mutate بشه.

```js
const template = { title: 'Invoice', settings: { locale: 'fa-IR' }, fields: ['total'] };
const invoice = structuredClone(template);
invoice.settings.locale = 'en-US';
invoice.fields.push('tax');
```

**Follow-up** Shallow/Deep Copy، structuredClone، Object.create، Identity و Mutable State.

**کلیدواژه‌ها** prototype design pattern clone prototype chain deep copy

## 1853. What is the Adapter design pattern?

Adapter Design Pattern چیست و چرا در ارتباط با سرویس‌های خارجی استفاده می‌شود؟

> Adapter Pattern برای ایجاد سازگاری بین دو Interface متفاوت استفاده می‌شود. وقتی یک سیستم به Contract مشخصی وابسته است ولی Component خارجی نام Method، فرمت داده یا رفتار متفاوتی دارد، Adapter Contract مورد انتظار سیستم را پیاده‌سازی می‌کند و فراخوانی‌ها را به API خارجی تبدیل می‌کند. نتیجه و خطاهای سیستم خارجی نیز به شکل قرارداد داخلی برگردانده می‌شوند. با این روش می‌توان Componentهای خارجی یا Legacy را وارد سیستم کرد و Business Logic را از تغییر جزئیات SDK و پروتکل مستقل نگه داشت.

**Example** سیستم ما charge({amount,orderId}) می‌شناسه ولی بانک متد purchase با reference و ساختار پاسخ متفاوت داره. MellatAdapter ورودی رو تبدیل و Response بانک رو به PaymentResult مشترک Map می‌کنه.

```ts
class MellatAdapter implements PaymentGateway {
  constructor(private sdk: MellatSdk) {}
  async charge(amount: number, orderId: string) {
    const result = await this.sdk.purchase({ amount, reference: orderId });
    if (!result.ok) throw mapGatewayError(result.code);
    return { transactionId: result.refId };
  }
}
```

**Follow-up** Object Adapter، Adaptee، Target Interface، Anti-corruption Layer، Error Mapping.

**کلیدواژه‌ها** adapter design pattern target adaptee integration adapter

## 1854. What is the Facade design pattern?

Facade Design Pattern چیست و چه مشکلی در معماری حل می‌کند؟

> Facade یک Interface سطح بالاتر برای ساده کردن استفاده از یک Subsystem است. بعضی عملیات‌ها به فراخوانی چند Component و رعایت ترتیب مشخص بین آن‌ها نیاز دارند. Facade یک نقطه ورود معنادار ارائه می‌دهد و هماهنگی این اجزا را پشت API ساده خود انجام می‌دهد. مصرف‌کننده برای انجام Use Case نیازی به شناخت همه مراحل داخلی ندارد. لازم است مسئولیت Facade به هماهنگی مناسب محدود باشد تا Business Ruleهای نامرتبط در آن جمع نشوند و خودش به God Service تبدیل نشود.

**Example** CheckoutFacade یک متد checkout داره که Application Workflow ثبت سفارش، رزرو موجودی و شروع پرداخت رو پشت یک API مشخص قرار می‌ده. InventoryModule و PaymentModule همچنان Invariantها و عملیات داخلی خودشون رو کنترل می‌کنن.

```ts
class CheckoutFacade {
  constructor(private checkout: CheckoutUseCase, private orders: OrderQuery) {}
  submit(command: CheckoutCommand) { return this.checkout.execute(command); }
  status(id: string) { return this.orders.getStatus(id); }
}
```

**Follow-up** Public API، Adapter vs Facade، Application Service، God Service و API Gateway.

**کلیدواژه‌ها** facade design pattern subsystem public api facade سازی

## 1855. What is the Decorator design pattern?

Decorator Design Pattern چیست و چطور با Composition رفتار اضافه می‌کند؟

> Decorator Pattern امکان افزودن رفتار به یک Object را از طریق Composition فراهم می‌کند. Decorator همان Interface اصلی را پیاده‌سازی می‌کند و یک Instance از Component موردنظر را دریافت می‌کند. هنگام اجرا می‌تواند قبل از فراخوانی Component، بعد از آن یا هنگام Failure رفتار تکمیلی انجام دهد. به این ترتیب رفتارهایی مانند Logging، Metrics یا Retry می‌توانند مستقل ترکیب شوند و Core Logic بدون تغییر استفاده شود. حفظ Contract و تعیین ترتیب Decoratorها برای جلوگیری از تغییر ناخواسته نتیجه اهمیت دارد.

**Example** در Gateway پرداخت بدون دست زدن به MellatGateway، یک MetricsGateway دور اون می‌ذارم تا زمان پاسخ رو اندازه بگیره. بعد می‌تونم TimeoutPolicy رو هم در Wrapper مناسب اضافه کنم.

```ts
class MetricsGateway implements PaymentGateway {
  constructor(private target: PaymentGateway, private metrics: Metrics) {}
  async charge(orderId: string, amount: number) {
    const started = performance.now();
    try { return await this.target.charge(orderId, amount); }
    finally { this.metrics.observe('charge', performance.now() - started); }
  }
}
```

**Follow-up** Composition، Wrapper order، LSP، Proxy vs Decorator و TypeScript Decorator.

**کلیدواژه‌ها** decorator design pattern wrapper cross cutting behavior

## 1856. What is the Proxy design pattern?

Proxy Design Pattern چیست و چه انواعی دارد؟

> Proxy Pattern یک Object نماینده برای دسترسی به Object یا Resource اصلی ایجاد می‌کند. Client از Interface Proxy استفاده می‌کند و Proxy تصمیم می‌گیرد فراخوانی چه زمانی، با چه شرایطی یا از چه مسیری به Target منتقل شود. Virtual Proxy ساخت Resource را به تأخیر می‌اندازد، Protection Proxy دسترسی را کنترل می‌کند و Remote Proxy جزئیات ارتباط با Object بیرونی را مدیریت می‌کند. هدف Proxy کنترل دسترسی و Lifecycle مربوط به Target است و قرارداد نتیجه و Failure باید برای مصرف‌کننده روشن باقی بماند.

**Example** DocumentAccessProxy قبل از درخواست File Storage، مجوز User و Tenant رو بررسی می‌کنه. بعد از تأیید، درخواست رو به DocumentService Delegate می‌کنه. دسترسی مستقیم به Storage هم باید محدود باشه تا Policy قابل دور زدن نباشه.

```ts
class ProtectedDocuments implements DocumentReader {
  constructor(private target: DocumentReader, private policy: AccessPolicy) {}
  async read(user: User, documentId: string) {
    if (!(await this.policy.canRead(user, documentId))) {
      throw new ForbiddenException();
    }
    return this.target.read(user, documentId);
  }
}
```

**Follow-up** Protection/Virtual/Remote Proxy، JavaScript Proxy، Reflect، Authorization و Caching.

**کلیدواژه‌ها** proxy design pattern proxy target protection virtual remote proxy

## 1857. What is the Bridge design pattern?

Bridge Design Pattern چیست و چه زمانی از آن استفاده می‌شود؟

> Bridge Pattern دو محور مستقل تغییر را از یکدیگر جدا می‌کند تا Abstraction و Implementation بتوانند مستقل گسترش پیدا کنند. بخش Abstraction رفتار سطح بالای موردنیاز Client را تعریف می‌کند و به یک Implementor Interface وابسته است که جزئیات اجرا را فراهم می‌کند. با Composition می‌توان هر Abstraction را با Implementation مناسب ترکیب کرد. اگر این دو محور در Inheritance واحد قرار بگیرند، ممکن است برای هر ترکیب به کلاس جدید نیاز داشته باشیم. Bridge افزایش تعداد کلاس‌ها و وابستگی بین دو محور تغییر را کنترل می‌کند.

**Example** انواع اعلان InvoiceNotification و SecurityNotification داریم و روش ارسال ممکنه SMS، Email یا Push باشه. اگر برای هر نوع اعلان و کانال ارسال Class جدا بسازم ترکیب‌ها زیاد می‌شن. نوع Notification رو با Channel Implementation ترکیب می‌کنم.

```ts
interface Channel { deliver(content: string): Promise<void> }
abstract class Notification {
  constructor(protected channel: Channel) {}
  abstract send(): Promise<void>;
}
class SecurityAlert extends Notification {
  send() { return this.channel.deliver('New sign-in detected'); }
}
```

**Follow-up** Abstraction vs Implementation، Composition، Adapter vs Bridge و Class Explosion.

**کلیدواژه‌ها** bridge design pattern abstraction implementation independent dimensions

## 1858. What is the Composite design pattern?

Composite Design Pattern چیست و برای ساختار درختی چه کاربردی دارد؟

> Composite Pattern برای مدل کردن ساختارهای درختی استفاده می‌شود که در آن‌ها یک Object می‌تواند عضو ساده یا گروهی از Objectهای مشابه باشد. Leaf و Composite یک Interface مشترک دارند و Composite اجرای عملیات را به فرزندان خود منتقل می‌کند. در نتیجه Client می‌تواند با یک عنصر یا کل مجموعه از طریق همان قرارداد کار کند. اگر Composite قابلیت‌هایی مثل اضافه کردن Child دارد که برای Leaf معنی ندارند، نحوه مدل کردن آن قابلیت باید مشخص باشد تا Contract مشترک به عملیات نامعتبر وابسته نشود.

**Example** در موتور محاسبه تخفیف، هر شرط می‌تونه یک Rule ساده یا یک گروه AND/OR از Ruleهای دیگه باشه. Checkout فقط evaluate(Context) رو فراخوانی می‌کنه و از ساختار درخت داخلی خبر نداره.

```ts
interface Rule { matches(amount: number): boolean }
class MinAmount implements Rule {
  constructor(private min: number) {}
  matches(amount: number) { return amount >= this.min; }
}
class AllRules implements Rule {
  constructor(private rules: Rule[]) {}
  matches(amount: number) { return this.rules.every(r => r.matches(amount)); }
}
```

**Follow-up** Leaf، Composite Node، Tree Traversal، Interpreter و Specification Pattern.

**کلیدواژه‌ها** composite design pattern tree leaf node composite structure

## 1859. What is the Flyweight design pattern?

Flyweight Design Pattern چیست و چطور مصرف حافظه را کاهش می‌دهد؟

> Flyweight Pattern برای کاهش مصرف حافظه در سیستم‌هایی با تعداد زیاد Object مشابه طراحی شده است. اطلاعات پایدار و قابل اشتراک بین Objectها در یک Flyweight مشترک نگهداری می‌شود و داده مخصوص هر استفاده‌کننده به صورت مجزا به عملیات منتقل می‌شود. در این الگو Intrinsic State باید قابل اشتراک و معمولاً Immutable باشد و Extrinsic State متعلق به Context استفاده‌کننده است. اگر داده قابل تغییر چند Object ناخواسته مشترک شود، رفتار آن‌ها روی هم اثر می‌گذارد. سود این الگو باید با Profile حافظه و هزینه دسترسی اندازه‌گیری شود.

**Example** در سیستم تولید گزارش، هزاران رکورد ممکنه از یک Template ثابت شامل ستون‌ها و فرمت‌ها استفاده کنن. Template رو برای هر نوع یک بار نگه می‌دارم و مقدار واقعی رکورد رو هنگام Render پاس می‌دم. برای Templateهای Dynamic یک Cache محدود لازم دارم.

**Follow-up** Intrinsic/Extrinsic State، Immutable Object، Cache، Object Pool و Memory Profiling.

**کلیدواژه‌ها** flyweight design pattern intrinsic extrinsic state shared immutable memory

## 1860. What is the Strategy design pattern?

Strategy Design Pattern چیست و چه زمانی به‌جای if و switch مناسب است؟

> Strategy Pattern برای زمانی مناسب است که یک عملیات می‌تواند با چند Algorithm یا روش مستقل انجام شود. هر Strategy قرارداد مشترکی را پیاده‌سازی می‌کند و Context اجرای عملیات را به Strategy انتخاب‌شده واگذار می‌کند. بنابراین Context نیازی به داشتن منطق داخلی تمام الگوریتم‌ها ندارد. انتخاب Strategy می‌تواند هنگام ساخت یا در زمان اجرا بر اساس شرایط انجام شود. با اضافه شدن یک رفتار جدید، Implementation مستقل تعریف می‌کنیم و بخش ثابت عملیات همچنان از همان Interface استفاده می‌کند.

**Example** در تعیین هزینه Shipping، ارسال عادی و فوری دو قانون مستقل دارن. بعداً حمل سازمانی با Policy جدید اضافه می‌شه. Checkout فقط calculate(weight,destination) رو اجرا می‌کنه و جزئیات تعرفه رو نمی‌شناسه.

```ts
type ShippingStrategy = (weight: number) => number;
const standard: ShippingStrategy = weight => 100 + weight * 20;
const express: ShippingStrategy = weight => 300 + weight * 50;
const quote = (strategy: ShippingStrategy, weight: number) => strategy(weight);
```

**Follow-up** Context، Concrete Strategy، Factory selection، OCP و Strategy vs State.

**کلیدواژه‌ها** strategy design pattern algorithm behavior interchangeable استراتژی

## 1861. What is the State design pattern?

State Design Pattern چیست و با State Machine چه ارتباطی دارد؟

> State Pattern رفتار یک Object را بر اساس State فعلی آن مدیریت می‌کند. برای هر وضعیت، یک State Object یا رفتار مشخص تعریف می‌شود و Context عملیات را به State فعلی واگذار می‌کند. Stateها یا Context قوانین Transition به وضعیت بعدی را نیز مدیریت می‌کنند. این ساختار در سیستم‌هایی مفید است که رفتار یک عملیات با وضعیت جاری تغییر می‌کند و شرط‌های مرتبط با وضعیت مرتب در کد تکرار می‌شوند. برای مدل‌های ساده‌تر، State Machine با Transition Table می‌تواند همین قوانین را با پیچیدگی کمتر بیان کند.

**Example** Order در pending اجازه pay/cancel داره، در paid ممکنه refund و ship مجاز باشن و در shipped قوانین متفاوت می‌شن. می‌تونم Behavior هر وضعیت رو جدا کنم و State Machine رو با Optimistic Lock محافظت کنم تا پرداخت و لغو همزمان هر دو موفق نشن.

```ts
interface OrderState {
  canPay(): boolean;
  canCancel(): boolean;
}
class Pending implements OrderState {
  canPay() { return true; }
  canCancel() { return true; }
}
class Paid implements OrderState {
  canPay() { return false; }
  canCancel() { return false; } // refund is a separate action
}
// Persist each state transition with a transactional version check.
```

**Follow-up** Finite State Machine، Transition، State vs Strategy، Optimistic Lock و Domain Invariant.

**کلیدواژه‌ها** state design pattern state machine FSM transition status

## 1862. What is the Observer design pattern?

Observer Design Pattern چیست و چگونه وابستگی بین اجزا را کاهش می‌دهد؟

> Observer Pattern یک رابطه یک‌به‌چند بین Subject و Observerها تعریف می‌کند. Observerها علاقه خود به دریافت یک رخداد یا تغییر وضعیت را با ثبت Listener اعلام می‌کنند و Subject در زمان تغییر به آن‌ها اطلاع می‌دهد. در نتیجه رفتار واکنشی هر Observer می‌تواند مستقل از Subject توسعه پیدا کند. نحوه ثبت و حذف Subscription، ترتیب اجرا و مدیریت Failure به پیاده‌سازی بستگی دارند. در Node.js استفاده از EventEmitter نمونه‌ای از این مدل ارتباط داخلی است.

**Example** بعد از تغییر وضعیت Config، چند Component محلی باید Cache یا تنظیماتشون رو به‌روزرسانی کنن. به‌جای صدا زدن مستقیم همه Serviceها از یک EventEmitter داخلی استفاده می‌کنم و هر Listener خودش واکنش مناسب رو انجام می‌ده.

```js
const { EventEmitter } = require('node:events');
const subject = new EventEmitter();
const onUpdate = config => console.log(config.version);
subject.on('config.updated', onUpdate);
subject.emit('config.updated', { version: 2 });
subject.off('config.updated', onUpdate);
```

**Follow-up** Subject، Observer، EventEmitter، Pub/Sub، Unsubscribe و Memory Leak.

**کلیدواژه‌ها** observer design pattern subject listener subscribe unsubscribe observer pattern

## 1863. What is the Publish/Subscribe pattern?

Publish/Subscribe Pattern چیست و چه تفاوتی با Observer دارد؟

> Publish/Subscribe یک الگوی ارتباطی است که تولیدکننده پیام و مصرف‌کنندگان آن را از طریق کانال یا Topic از یکدیگر جدا می‌کند. Publisher پیام را منتشر می‌کند و Subscriberهایی که برای آن Topic ثبت شده‌اند آن را دریافت می‌کنند. Publisher نیازی به شناخت مستقیم Consumerها یا تعداد آن‌ها ندارد. در حالت توزیع‌شده، Message Broker می‌تواند Routing، Persistence و Delivery را مدیریت کند. قابلیت‌هایی مانند ACK، Retry، ترتیب و دوام پیام باید متناسب با تضمین‌های Broker و نیاز تجاری طراحی شوند.

**Example** OrderService بعد از Commit رویداد OrderCreated رو از Outbox منتشر می‌کنه و NotificationService و AnalyticsService مستقل مصرف می‌کنن. اگر یکی Down باشه، Broker با تنظیم مناسب پیام رو نگه می‌داره و Consumer Idempotent دوباره پردازشش می‌کنه.

**Follow-up** Event-driven Architecture، RabbitMQ Exchange، Kafka Topic، Fan-out، ACK و Idempotency.

**کلیدواژه‌ها** publish subscribe pub sub pubsub pattern broker topic event listener

## 1864. What is the Command design pattern?

Command Design Pattern چیست و چگونه در NestJS Backend استفاده می‌شود؟

> Command Pattern یک درخواست انجام عملیات را به شکل یک Object یا Message مستقل در سیستم مدل می‌کند. آن Command شامل اطلاعات لازم برای شناسایی عملیات و پارامترهای آن است و اجرای رفتار توسط خود Command کلاسیک یا یک Handler جدا انجام می‌شود. با این ساختار، فرستنده درخواست به جزئیات اجرای عملیات وابسته نمی‌شود. همچنین Command را می‌توان در Bus، Queue، History یا Scheduler مدیریت کرد. عملیات قابل Retry یا دارای اثر خارجی باید قرارداد Idempotency و Failure مشخص داشته باشند.

**Example** Controller یک CreateOrderCommand می‌سازه و به CommandBus می‌ده. Handler رزرو موجودی، ساخت Order و ثبت Outbox رو مدیریت می‌کنه. همین Command می‌تونه از API یا Job Processor وارد Use Case بشه.

```ts
class CreateOrderCommand {
  constructor(readonly userId: string, readonly items: ItemInput[]) {}
}
@CommandHandler(CreateOrderCommand)
class CreateOrderHandler {
  constructor(private orders: OrderApplicationService) {}
  execute(command: CreateOrderCommand) { return this.orders.create(command); }
}
```

**Follow-up** CommandBus، CQRS، Handler، Command vs Event، Idempotency و Compensation.

**کلیدواژه‌ها** command design pattern command handler command bus CQRS intent

## 1865. What is the Chain of Responsibility design pattern?

Chain of Responsibility Design Pattern چیست و کجا استفاده می‌شود؟

> Chain of Responsibility مسئولیت پردازش یک درخواست را بین چند Handler سازمان‌دهی می‌کند. هر Handler وظیفه مشخصی دارد و می‌تواند درخواست را پردازش کند، رد کند یا به Handler بعدی منتقل کند. ترتیب Chain خارج از Consumer تعریف می‌شود، بنابراین Client فقط نقطه ورود زنجیره را می‌شناسد. این الگو برای فرآیندهایی مانند Validation و بررسی Policy مفید است، به شرط اینکه قواعد توقف، ادامه جریان و مدیریت خطا واضح باشند. تغییر یک مرحله نیاز کمتری به دستکاری سایر Handlerها ایجاد می‌کند.

**Example** برای ثبت سفارش، ابتدا ورودی رو Validate، سپس Authentication، Authorization و محدودیت نرخ رو بررسی می‌کنم. اگر مجوز وجود نداشت، درخواست قبل از اجرای CheckoutUseCase متوقف می‌شه.

```ts
type Handler = (ctx: RequestContext, next: () => Promise<void>) => Promise<void>;
async function runChain(ctx: RequestContext, handlers: Handler[], i = 0) {
  if (i < handlers.length) {
    let nextCalled = false;
    await handlers[i](ctx, async () => {
      if (nextCalled) throw new Error('next called twice');
      nextCalled = true;
      await runChain(ctx, handlers, i + 1);
    });
  }
}
```

**Follow-up** Handler، Short-circuit، Middleware، NestJS Request Lifecycle و Deny by Default.

**کلیدواژه‌ها** chain of responsibility design pattern handler chain middleware

## 1866. What is the Template Method design pattern?

Template Method Design Pattern چیست و با Strategy چه تفاوتی دارد؟

> Template Method ساختار کلی یک Algorithm را در یک کلاس پایه تعریف می‌کند و اجازه می‌دهد جزئیات بعضی مراحل در Subclass تغییر کنند. Method اصلی ترتیب و جریان کار را کنترل می‌کند و Hookها نقاطی هستند که رفتار متفاوت می‌تواند در آن‌ها قرار بگیرد. این الگو باعث می‌شود چند فرآیند مشابه قسمت‌های ثابت و ترتیب مشترک خود را حفظ کنند. مرحله‌هایی که برای تضمین Invariant ضروری هستند باید تحت کنترل اسکلت اصلی باقی بمانند تا Extension نتواند رفتار مورد انتظار را دور بزند.

**Example** فرآیند Import شامل خواندن فایل، Parse، Validate و Persist هست. CsvImport و JsonImport تنها Parse متفاوت دارن اما Validation خطا، Transaction Policy و Reporting مشترک باقی می‌مونه.

```ts
abstract class ImportJob<T> {
  protected abstract parse(input: string): T[];
  protected abstract persist(rows: T[]): Promise<void>;
  async run(input: string) {
    const rows = this.parse(input);
    if (!rows.length) throw new Error('Empty import');
    await this.persist(rows);
  }
}
```

**Follow-up** Hook، Strategy، Factory Method، Composition و Inheritance.

**کلیدواژه‌ها** template method design pattern algorithm skeleton hook subclass

## 1867. What is the Mediator design pattern?

Mediator Design Pattern چیست و چه زمانی مفید است؟

> Mediator Pattern ارتباط بین چند Component را از طریق یک واسط هماهنگ‌کننده مدیریت می‌کند. به جای اینکه هر Component مستقیماً با تعداد زیادی Component دیگر ارتباط داشته باشد، اطلاعات یا درخواستش را به Mediator می‌دهد و Mediator هماهنگی لازم را انجام می‌دهد. به این ترتیب Coupling مستقیم بین اجزا کاهش پیدا می‌کند و تغییر نحوه همکاری در یک محل مشخص مدیریت می‌شود. Mediator باید روی هماهنگی یک فرآیند یا گروه مشخص تمرکز کند تا Business Logic و مسئولیت تمام اجزا در یک God Object جمع نشود.

**Example** در Checkout، OrderService و InventoryService و PaymentService به جای داشتن Circular Dependency مستقیم، توسط CheckoutCoordinator هماهنگ می‌شن. Coordinator ترتیب Use Case رو مدیریت می‌کنه ولی هر Service قوانین خودش رو نگه می‌داره.

**Follow-up** Mediator vs Observer، Orchestration، Saga، Application Service و Circular Dependency.

**کلیدواژه‌ها** mediator design pattern coordination decoupling mediator coordinator

## 1868. What is the Iterator design pattern?

Iterator Design Pattern چیست و چه تفاوتی با Iterator Protocol در JavaScript دارد؟

> Iterator Pattern روشی برای پیمایش عناصر یک Collection فراهم می‌کند بدون اینکه مصرف‌کننده نیاز به شناخت ساختار داخلی آن Collection داشته باشد. Iterator وضعیت پیمایش را نگه می‌دارد و به ترتیب Element بعدی یا پایان داده‌ها را اعلام می‌کند. در JavaScript، قرارداد Iterator با متد next و مقادیر value و done بیان می‌شود و Iterable سازوکار ساخت Iterator را فراهم می‌کند. برای داده‌های غیرهمزمان نیز Async Iterator امکان خواندن مرحله‌ای از Stream، Cursor یا منبع Async را ارائه می‌دهد.

**Example** برای Export سفارش‌ها، روی Cursor دیتابیس Async Iterator می‌سازم تا Writer هر Page رو پردازش کنه و همه رکوردها همزمان وارد حافظه نشن.

```js
function* batch(items, size) {
  for (let i = 0; i < items.length; i += size) {
    yield items.slice(i, i + size);
  }
}
for (const items of batch([1, 2, 3, 4, 5], 2)) {
  console.log(items);
}
```

**Follow-up** Iterable، Generator، Async Iterator، Lazy Evaluation و Backpressure.

**کلیدواژه‌ها** iterator design pattern iterator protocol iterable generator

## 1869. What is the Memento design pattern?

Memento Design Pattern چیست و چه زمانی کاربرد دارد؟

> Memento Pattern برای ذخیره وضعیت یک Object و بازیابی آن در زمان بعد استفاده می‌شود، در حالی که Encapsulation مدل حفظ می‌شود. Object اصلی یا Originator یک Snapshot از State لازم ایجاد می‌کند و Component دیگری آن را نگه می‌دارد. هنگام Restore، Originator وضعیت معتبر خودش را از روی Memento بازیابی می‌کند. این الگو برای Undo یا Checkpoint مفید است، ولی اگر State به داده‌های حجیم یا منابع بیرونی وابسته باشد، هزینه ذخیره Snapshot و نحوه سازگاری Restore باید در طراحی مشخص شود.

**Example** در ویرایش پیش‌نویس یک سند، قبل از تغییر یک Snapshot immutable می‌گیرم. اگر کاربر Undo زد، Draft به نسخه قبل برمی‌گرده. تاریخچه تغییرات رو با تعداد محدود نگه می‌دارم و برای تغییر سند منتشرشده Audit مستقل دارم.

**Follow-up** Originator، Caretaker، Immutable Snapshot، Command Undo و Event Sourcing.

**کلیدواژه‌ها** memento design pattern snapshot undo caretaker originator

## 1870. What is the Visitor design pattern?

Visitor Design Pattern چیست و چه زمانی انتخاب خوبی است؟

> Visitor Pattern عملیات قابل انجام روی یک مجموعه از Objectهای دارای نوع متفاوت را از ساختار خود آن Objectها جدا می‌کند. هر Element متدی مانند accept دارد که Visitor را دریافت می‌کند و اجازه می‌دهد عملیات متناسب با نوع همان Element اجرا شود. به این ترتیب می‌توان عملیات جدیدی تعریف کرد بدون اینکه منطق همه عملیات‌ها داخل کلاس‌های اصلی مدل جمع شود. این الگو زمانی مناسب‌تر است که نوع Elementها نسبتاً پایدار باشند و عملیات جدید مرتب اضافه شوند. افزودن Element جدید معمولاً نیاز به تغییر Contract و پیاده‌سازی Visitorها دارد.

**Example** مدل گزارش مالی شامل InvoiceNode، PaymentNode و RefundNode هست. برای تولید CSV، محاسبه Audit Summary و اعتبارسنجی می‌تونم Visitorهای مستقل بسازم، به شرط اینکه نوع Nodeها کم و باثبات باشن.

```ts
interface NodeVisitor {
  invoice(node: InvoiceNode): void;
  refund(node: RefundNode): void;
}
class InvoiceNode {
  constructor(readonly amount: number) {}
  accept(visitor: NodeVisitor) { visitor.invoice(this); }
}
class RefundNode {
  constructor(readonly amount: number) {}
  accept(visitor: NodeVisitor) { visitor.refund(this); }
}
```

**Follow-up** Double Dispatch، OCP، Composite، Discriminated Union و Exhaustive Handling.

**کلیدواژه‌ها** visitor design pattern double dispatch accept element visitor

## 1871. What is the Interpreter design pattern?

Interpreter Design Pattern چیست و چه زمانی برای Rule Engine مناسب است؟

> Interpreter Pattern برای مدل کردن قواعد یک زبان یا Expression ساده و اجرای معنی آن استفاده می‌شود. هر بخش از Grammar یا Expression با Component مشخصی نمایش داده می‌شود و Interpreter این اجزا را بر اساس Context ارزیابی می‌کند. با ترکیب Expressionها می‌توان عبارت‌های پیچیده‌تری تولید کرد. کاربرد رایج آن Rule Language کوچک یا شرط‌های قابل ترکیب است. اگر Grammar پیچیده، حجم Expression زیاد یا نیاز به امنیت و محدودیت اجرای دقیق وجود داشته باشد، استفاده از Parser یا Rule Engine مناسب و ارزیابی کنترل‌شده می‌تواند ضروری باشد.

**Example** مدیر کمپین تخفیف قانون «مبلغ بیشتر از ۱۰۰۰ و مشتری VIP» رو در ساختار مجاز ذخیره می‌کنه. Parser یک AST کنترل‌شده می‌سازه و Interpreter با داده Order اون رو Evaluate می‌کنه.

```ts
interface Expression { evaluate(ctx: { amount: number }): boolean }
class Above implements Expression {
  constructor(private limit: number) {}
  evaluate(ctx: { amount: number }) { return ctx.amount > this.limit; }
}
class And implements Expression {
  constructor(private left: Expression, private right: Expression) {}
  evaluate(ctx: { amount: number }) {
    return this.left.evaluate(ctx) && this.right.evaluate(ctx);
  }
}
```

**Follow-up** Grammar، AST، Composite، Expression Evaluation، Specification و Validation.

**کلیدواژه‌ها** interpreter design pattern grammar AST rule engine expression

## 1872. What is the Repository design pattern?

Repository Design Pattern چیست و چرا در DDD استفاده می‌شود؟

> Repository Pattern یک Contract برای دسترسی به داده‌های موردنیاز مدل تجاری فراهم می‌کند. به جای وابسته کردن Use Case به Queryهای SQL یا Methodهای اختصاصی ORM، Repository عملیات بازیابی و ذخیره Objectهای Domain را با زبان خود مدل تعریف می‌کند. پیاده‌سازی در Infrastructure مسئول تبدیل این عملیات به Persistence واقعی است. این جداسازی تغییر جزئیات ذخیره‌سازی و تست Business Logic را ساده‌تر می‌کند. در DDD معمولاً Repository برای Aggregate تعریف می‌شود و گزارش‌های Read-only پیچیده می‌توانند Query Service جدا داشته باشند.

**Example** OrderApplicationService به OrderRepository وابسته‌ست و OrderRepository در Infrastructure با TypeORM پیاده‌سازی می‌شه. در Unit Test می‌تونم Fake Repository حافظه‌ای استفاده کنم، ولی تست Lock و Transaction رو روی PostgreSQL واقعی انجام می‌دم.

```ts
interface OrderRepository {
  findById(id: string): Promise<Order | null>;
  save(order: Order): Promise<void>;
}
class CancelOrder {
  constructor(private orders: OrderRepository) {}
  async execute(id: string) {
    const order = await this.orders.findById(id);
    if (!order) throw new Error('Order not found');
    order.cancel();
    await this.orders.save(order);
  }
}
```

**Follow-up** Repository vs DAO، Aggregate، ORM، Unit of Work و CQRS Read Model.

**کلیدواژه‌ها** repository design pattern DDD aggregate repository DAO

## 1873. What is the Unit of Work design pattern?

Unit of Work Design Pattern چیست و چگونه Transaction را مدیریت می‌کند؟

> Unit of Work مجموعه تغییرات مربوط به یک Business Operation را در یک مرز کاری مشخص هماهنگ می‌کند. اگر یک عملیات شامل تغییر چند Entity یا Repository باشد، باید همه تغییرات موفق ثبت شوند یا در صورت Failure، تغییرات ناقص Rollback شوند. Unit of Work کنترل هماهنگی این تغییرات و پایان Transaction را بر عهده دارد. در TypeORM می‌توان Transactional EntityManager را در تمام عملیات مرتبط استفاده کرد. برای Side Effect خارجی، مانند انتشار پیام یا ارتباط با سرویس دیگر، باید سازوکار سازگاری جداگانه مانند Transactional Outbox طراحی شود.

**Example** ثبت Order، اصلاح موجودی و ساخت Outbox Message باید یا با هم Commit یا با هم Rollback بشن. همه عملیات DB داخل dataSource.transaction اجرا می‌شن و Event بعد از Commit از Relay منتشر می‌شه.

```ts
await dataSource.transaction(async manager => {
  const inventory = manager.getRepository(Inventory);
  const result = await inventory.createQueryBuilder().update()
    .set({ available: () => 'available - 1' })
    .where('id = :id AND available > 0', { id: productId }).execute();
  if (result.affected !== 1) throw new Error('Insufficient stock');
  await manager.getRepository(Order).save(order);
  await manager.getRepository(OutboxEvent).insert(event);
});
```

**Follow-up** Atomicity، Transactional EntityManager، QueryRunner، Isolation Level و Saga.

**کلیدواژه‌ها** unit of work pattern UoW transaction transactional entity manager

## 1874. What is the Specification design pattern?

Specification Design Pattern چیست و چگونه قواعد تجاری را ترکیب می‌کند؟

> Specification Pattern یک شرط تجاری را به یک Component مستقل و قابل استفاده مجدد تبدیل می‌کند. Specification می‌تواند بررسی کند که یک Object شرایط لازم برای انجام رفتار یا انتخاب شدن در یک Query را دارد یا خیر. چند Specification نیز می‌توانند به صورت منطقی با یکدیگر ترکیب شوند. چنین طراحی‌ای کمک می‌کند Business Ruleها در یک نقطه معتبر بمانند و قابل تست باشند. اگر قرار است شرط در Database اجرا شود، تبدیل Specification به Query یا مدل قابل استفاده در Persistence باید مشخص باشد.

**Example** قانون تخفیف به این بستگی داره که Customer فعال باشه، عضو VIP باشه و مبلغ سفارش از حداقل تعیین‌شده بیشتر باشه. هر شرط Specification مستقله و کمپین می‌تونه ترکیب متفاوتی از اون‌ها استفاده کنه.

```ts
type Specification<T> = (value: T) => boolean;
const and = <T>(a: Specification<T>, b: Specification<T>): Specification<T> =>
  value => a(value) && b(value);
const minimum = (amount: number) => amount >= 1000;
const maximum = (amount: number) => amount <= 10000;
const eligibleAmount = and(minimum, maximum);
```

**Follow-up** Predicate Composition، Domain Rule، Composite، Repository و Query Specification.

**کلیدواژه‌ها** specification design pattern business rule predicate and or

## 1875. What is the Null Object design pattern?

Null Object Design Pattern چیست و چه زمانی مفید است؟

> Null Object Pattern برای زمانی به کار می‌رود که یک Dependency ممکن است غیرفعال یا بدون رفتار باشد و Client در نقاط مختلف مجبور به بررسی null یا undefined است. یک Implementation معتبر از همان Interface تعریف می‌کنیم که رفتار خنثی یا پیش‌فرض مشخصی دارد. سپس مصرف‌کننده می‌تواند طبق Contract با آن کار کند و تصمیم مربوط به غیرفعال بودن قابلیت در زمان Composition گرفته شود. این رفتار خنثی باید از نظر تجاری معتبر باشد و Failure مهمی که باید به Caller گزارش شود را پنهان نکند.

**Example** برای Notification Metrics در محیط تست می‌تونم NoopMetrics ارائه بدم و Service بدون شرط اضافی observe رو فراخوانی کنه. ولی NoopPaymentGateway که پرداخت انجام‌نشده رو موفق گزارش بده طراحی درستی نیست.

```ts
interface Metrics { observe(name: string, value: number): void }
class NoopMetrics implements Metrics {
  observe(_name: string, _value: number) { /* optional telemetry disabled */ }
}
```

**Follow-up** Default Strategy، Null Handling، Optional Dependency، Fail-fast و Test Double.

**کلیدواژه‌ها** null object design pattern noop optional dependency null

## 1876. What is the Object Pool pattern?

Object Pool Pattern چیست و چه زمانی استفاده از آن ارزش دارد؟

> Object Pool مجموعه محدودی از Objectها یا Resourceهای آماده استفاده را مدیریت می‌کند. وقتی ساخت و آزادسازی مکرر یک Resource هزینه بالایی دارد، مصرف‌کننده می‌تواند Instance موجود را Acquire کند و بعد از پایان کار آن را Release کند. Pool تعداد Instanceهای همزمان، نحوه انتظار در زمان پر بودن و Lifecycle Resourceها را کنترل می‌کند. Resource باید قبل از تحویل مجدد در وضعیت معتبر باشد. Connection Pool و Worker Pool از کاربردهای شناخته‌شده این مفهوم هستند.

**Example** PostgreSQL Pool اتصال‌های DB رو Reuse می‌کنه. اگر Client رو در Exception Path آزاد نکنم، Pool کم‌کم اشباع می‌شه و Acquisition Wait بالا می‌ره. همیشه release رو در finally می‌ذارم و Pool Size رو با تعداد Podها هماهنگ می‌کنم.

```js
async function loadOrder(pool, id) {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM orders WHERE id = $1', [id]);
    return result.rows[0];
  } finally { client.release(); }
}
```

**Follow-up** Connection Pooling، Worker Pool، Resource Lifecycle، Bounded Concurrency و Flyweight.

**کلیدواژه‌ها** object pool pattern pooling acquire release connection pool resource reuse

## 1877. What is a Data Transfer Object (DTO)?

DTO یا Data Transfer Object چیست و چرا Entity را مستقیماً برنمی‌گردانیم؟

> Data Transfer Object یا DTO ساختاری برای انتقال داده بین دو Boundary است، مانند Request ورودی و Response خروجی API. DTO مشخص می‌کند چه فیلدهایی، با چه Type و چه قراردادی باید بین بخش‌ها منتقل شوند. این مدل می‌تواند از Domain Model یا Entity ذخیره‌سازی مستقل باشد تا اطلاعات داخلی، فیلدهای حساس و ساختار دیتابیس مستقیماً به مصرف‌کننده وابسته نشوند. Validation ساختار ورودی در مرز انجام می‌شود و Business Rule و Invariant مدل تجاری همچنان در لایه مناسب خود بررسی می‌شوند.

**Example** User Entity دارای passwordHash، role و meta داخلی هست. در Response فقط id و displayName رو به UserDto Map می‌کنم و برای PATCH از DTO جدا با Fieldهای مجاز استفاده می‌کنم.

```ts
type UserDto = { id: number; displayName: string };
function toUserDto(user: UserEntity): UserDto {
  return { id: user.id, displayName: user.displayName };
}
```

**Follow-up** DTO، Entity، Value Object، Mapper، Mass Assignment و API Contract.

**کلیدواژه‌ها** dto data transfer object entity response projection mapper

## 1878. What is the Ports and Adapters pattern?

Ports and Adapters چیست و در Architecture چه کاربردی دارد؟

> Ports and Adapters یا Hexagonal Architecture معماری‌ای است که منطق اصلی Application را از جزئیات ارتباطی و زیرساخت جدا می‌کند. Port یک Contract است که رفتار ورودی Use Case یا نیاز خروجی آن به منابع دیگر را مشخص می‌کند. Adapter پیاده‌سازی یا ترجمه این Contract به بستری مانند HTTP، Database یا Message Broker را انجام می‌دهد. در نتیجه Application از نوع Provider یا روش Transport مستقل می‌ماند. Composition Root تعیین می‌کند کدام Adapter برای هر Port در محیط فعلی استفاده شود.

**Example** CreateOrderUseCase از طریق Inbound Port هم از Controller HTTP و هم از Consumer پیام قابل اجراست. در Infrastructure، OrderRepository با TypeORM، PaymentGateway با BankAdapter و EventPublisher با RabbitMQ پیاده‌سازی می‌شن.

**Follow-up** Hexagonal Architecture، Clean Architecture، Dependency Rule، DIP و Adapter Pattern.

**کلیدواژه‌ها** ports and adapters hexagonal architecture inbound outbound port

## 1879. What is the Circuit Breaker pattern?

Circuit Breaker Pattern چیست و حالت‌های Closed، Open و Half-Open چه معنایی دارند؟

> Circuit Breaker الگویی برای کنترل فراخوانی Dependency ناپایدار است. زمانی که تعداد Failureها یا شرایط مشخص از آستانه عبور کند، Circuit از حالت Closed به Open می‌رود و برای مدتی از ارسال درخواست جدید به Dependency جلوگیری می‌کند. بعد از زمان تعیین‌شده وارد Half-open می‌شود تا با تعداد محدودی درخواست آزمایشی وضعیت بهبود را بررسی کند. اگر رفتار سرویس پایدار شود دوباره Closed خواهد شد. این الگو از اشغال مداوم منابع توسط درخواست‌های ناموفق جلوگیری می‌کند و باید همراه Timeout و Policy مشخص برای Failure یا Fallback استفاده شود.

**Example** اگر API بانک به‌صورت مداوم Timeout بده، CheckoutService نباید Pool اتصال و منابع رو با تلاش‌های بی نتیجه پر کنه. Circuit Open باعث پاسخ سریع و ثبت وضعیت قابل بازیابی پرداخت می‌شه. وقتی Provider دوباره سالم شد، Probeهای محدود مسیر رو به Closed برمی‌گردونن.

**Follow-up** Closed/Open/Half-Open، Retry، Timeout، Bulkhead، Fail-fast و Fallback.

**کلیدواژه‌ها** circuit breaker pattern closed open half open failure threshold

## 1880. What is the Bulkhead pattern?

Bulkhead Pattern چیست و چگونه جلوی Cascading Failure را می‌گیرد؟

> Bulkhead Pattern منابع مورد استفاده Workloadها یا Dependencyهای مختلف را به بخش‌های مستقل تقسیم می‌کند. اگر یکی از این بخش‌ها دچار افزایش بار یا Failure شود، نباید بتواند تمام Threadها، Connectionها، Queue یا Memory سایر بخش‌ها را مصرف کند. این جداسازی می‌تواند با Poolهای مستقل، Queue محدود یا Processها و سرویس‌های جدا انجام شود. ظرفیت هر بخش باید متناسب با اهمیت و Workload آن تعیین شود. هدف Bulkhead محدود کردن دامنه اثر Failure و حفظ ظرفیت عملیات حیاتی است.

**Example** سرویس سفارش هم API Recommendation اختیاری و هم Payment حیاتی داره. برای هر کدوم Pool و Concurrency جدا می‌ذارم تا Timeoutهای Recommendation تمام Connectionها رو اشغال نکنه و پرداخت همچنان امکان پیشرفت داشته باشه.

**Follow-up** Resource Isolation، Bounded Concurrency، Load Shedding، Circuit Breaker و Noisy Neighbor.

**کلیدواژه‌ها** bulkhead pattern resource isolation cascading failure separate pool

## 1881. What is the Retry pattern and when is retrying safe?

Retry Pattern چیست و چه زمانی Retry کردن عملیات امن است؟

> Retry Pattern یک عملیات ناموفق را تحت شرایط کنترل‌شده دوباره اجرا می‌کند تا Failureهای موقت مانند اختلال کوتاه شبکه قابل بازیابی باشند. قبل از Retry باید نوع خطا را تشخیص دهیم و مطمئن شویم اجرای مجدد از نظر اثر تجاری امن است. تعداد Attempt، Deadline و فاصله تلاش‌ها با Backoff و Jitter مشخص می‌شوند تا Retry باعث فشار بیشتر روی سیستم ناپایدار نشود. عملیات دارای Side Effect مانند پرداخت به Idempotency یا استعلام وضعیت نیاز دارند، چون Timeout ممکن است بعد از اجرای موفق در سیستم مقصد رخ داده باشد.

**Example** اگر درخواست پرداخت Timeout شد ممکنه بانک مبلغ رو برداشته باشه. با Idempotency Key ثابت و بررسی وضعیت تراکنش Retry کنترل می‌شه. اگر Provider قرارداد Idempotency نداره، ابتدا Reconciliation انجام می‌دم و نتیجه رو نامعلوم ثبت می‌کنم.

```js
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function retryTransient(action, canRetry, attempts = 3) {
  if (!Number.isInteger(attempts) || attempts < 1) throw new RangeError('Invalid attempts');
  for (let n = 0; n < attempts; n++) {
    try { return await action(); }
    catch (error) {
      if (n === attempts - 1 || !canRetry(error)) throw error;
      await sleep(Math.random() * 100 * 2 ** n);
    }
  }
}
// Caller enforces an overall deadline and safe retry semantics.
```

**Follow-up** Exponential Backoff، Jitter، Circuit Breaker، Retry Budget، Idempotency و Timeout.

**کلیدواژه‌ها** retry pattern exponential backoff jitter transient failure retry

## 1882. What is the Transactional Outbox pattern?

Transactional Outbox Pattern چیست و مشکل Dual Write را چگونه حل می‌کند؟

> Transactional Outbox الگویی برای هماهنگی ثبت تغییر تجاری در Database و انتشار Event به Message Broker است. در یک Transaction، هم داده تجاری و هم رکورد Event در جدول Outbox ثبت می‌شوند. پس از Commit، یک Relay مستقل رکوردهای Outbox را می‌خواند و به Broker منتشر می‌کند. بنابراین Failure Broker یا توقف Process پس از ثبت داده باعث از دست رفتن دائمی Event نمی‌شود. چون Relay ممکن است بعد از Publish و پیش از ثبت وضعیت موفق دوباره تلاش کند، Consumer باید پیام تکراری را با Idempotency مدیریت کند.

**Example** وقتی Order ثبت شد، OrderCreated در جدول outbox ذخیره می‌شه. اگر Kafka موقتاً Down باشه، Order Commitشده باقی می‌مونه و Relay بعد از بازگشت Kafka پیام رو منتشر می‌کنه. InvoiceConsumer با eventId تکرار رو کنترل می‌کنه.

```ts
await dataSource.transaction(async manager => {
  await manager.getRepository(Order).insert(order);
  await manager.getRepository(OutboxEvent).insert({
    id: eventId, type: 'OrderCreated', payload: { orderId: order.id },
  });
});
// A separate relay publishes pending events after commit.
```

**Follow-up** Dual Write، Outbox Relay، CDC، At-least-once Delivery، Inbox و Idempotency.

**کلیدواژه‌ها** transactional outbox pattern dual write relay CDC reliable message event

## 1883. How do you choose the right design pattern without overengineering?

در یک پروژه واقعی چطور Pattern مناسب را انتخاب می‌کنید و از Overengineering جلوگیری می‌کنید؟

> برای انتخاب Design Pattern ابتدا مسئله مشخصی را که در طراحی داریم بررسی می‌کنیم. باید روشن باشد کدام رفتار مرتب تغییر می‌کند، کدام Dependency مانع تست مستقل است یا کدام Component وظایف نامرتبط دارد. سپس الگویی را انتخاب می‌کنیم که همان مسئله را با کمترین ساختار لازم حل کند. هر Interface، Wrapper یا Layer جدید هزینه فهم و نگهداری دارد، پس وجود Pattern باید با نیاز واقعی قابل دفاع باشد. بعد از پیاده‌سازی نیز بررسی می‌کنیم تغییرات مورد انتظار ساده‌تر شده‌اند و رفتار فعلی سیستم حفظ شده است.

**Example** اگر Checkout فقط یک Gateway ثابت داره، DI با Contract ساده ممکنه کافی باشه. با ورود Providerهای مختلف، Adapter و Registry مفید می‌شن. اگر Retry و Metrics مشترک شد، Decorator اضافه می‌کنم. همه این مراحل رو بر اساس تغییرات واقعی انجام می‌دم.

**Follow-up** KISS، YAGNI، SOLID، Trade-off، Change Frequency و Architecture Decision Record.

**کلیدواژه‌ها** choose design pattern overengineering pattern selection technical lead KISS YAGNI

## 1884. How would you design a multi-gateway payment system with design patterns?

برای یک سیستم پرداخت با چند Gateway و امکان اضافه شدن بانک جدید چه Patternهایی انتخاب می‌کنید؟

> در طراحی پرداخت چنددرگاهی ابتدا یک Contract مشترک برای قابلیت پرداخت تعریف می‌کنیم که ورودی، نتیجه و Failureهای استاندارد را مشخص کند. Adapter هر درگاه جزئیات SDK و نحوه ارتباط با بانک را به آن Contract تبدیل می‌کند. Resolver یا Factory، Adapter مناسب را طبق تنظیمات و Policy تجاری انتخاب می‌کند و CheckoutService فقط از Abstraction استفاده می‌کند. قابلیت‌های مستقل مانند Refund می‌توانند Interface جدا داشته باشند. انتخاب Failover و Retry باید بر اساس وضعیت قطعی تراکنش، Idempotency و قرارداد بانک باشد تا تغییر درگاه باعث برداشت تکراری نشود.

**Example** PaymentApplicationService با GatewaySelector یک Provider انتخاب می‌کنه. اگر Gateway A قبل از ارسال Charge به‌طور قطعی unavailable بود، Policy می‌تونه Gateway B رو انتخاب کنه. اگر A ارسال شد و Timeout داد، تراکنش pending می‌مونه تا وضعیتش مشخص بشه.

```ts
interface PaymentGateway {
  charge(orderId: string, amount: number, key: string): Promise<ChargeResult>;
}
class GatewaySelector {
  constructor(private gateways: Map<string, PaymentGateway>) {}
  select(name: string) {
    const gateway = this.gateways.get(name);
    if (!gateway) throw new Error('Unknown payment gateway');
    return gateway;
  }
}
```

**Follow-up** Adapter، Strategy، Factory، Decorator، Circuit Breaker و Idempotency/Reconciliation.

**کلیدواژه‌ها** payment gateway multi gateway design pattern fallback strategy adapter

## 1885. How would you design an extensible notification service?

اگر سامانه ارسال SMS، Email و Push داشته باشید، چطور با Patternها طراحی می‌کنید؟

> برای Notification Service قابل توسعه، مسیر مشترک درخواست اعلان را از نحوه ارسال هر کانال جدا می‌کنیم. یک Contract مشخص برای Sender تعریف می‌شود و هر کانال مانند Email، SMS یا Push پیاده‌سازی مستقل خودش را دارد. Adapter جزئیات Provider خارجی را مدیریت می‌کند و Strategy یا Registry کانال مناسب را طبق Preference و Policy کاربر انتخاب می‌کند. قالب‌بندی داده، ثبت نتیجه، Retry و جلوگیری از ارسال تکراری نیز مسئولیت‌های مشخصی هستند. اضافه شدن کانال جدید باید عمدتاً به ساخت Sender و ثبت آن نیاز داشته باشد.

**Example** OrderPaid Event پردازش رو آغاز می‌کنه. DeliveryPolicy می‌گه رسید مالی با Email و اعلان سریع با Push ارسال بشه. هر Delivery Job جدا ثبت می‌شه و خرابی SMS اثر مستقیمی روی Email و عملیات اصلی ثبت سفارش نداره.

**Follow-up** Strategy، Adapter، Abstract Factory، Observer/Pub/Sub، Queue و Delivery Retry.

**کلیدواژه‌ها** notification service design pattern SMS email push strategy adapter

## 1886. How do you refactor a god service with SOLID and design patterns?

یک God Service با مسئولیت‌های متعدد دارید؛ چطور با SOLID و Patternها آن را Refactor می‌کنید؟

> برای Refactor یک God Service ابتدا رفتار فعلی و Use Caseهایی را که داخل آن قرار دارند مشخص و با تست‌های مناسب تثبیت می‌کنیم. سپس مسئولیت‌ها را بر اساس دلیل تغییر، مالکیت داده و Business Ruleهای مشترک از هم جدا می‌کنیم. منطق تجاری مستقل، ارتباط با Infrastructure پشت Abstraction مناسب و هماهنگی مراحل در Application Service قرار می‌گیرد. در بخش‌هایی که واقعاً چند Behavior قابل جایگزینی دارند می‌توان Strategy یا Adapter تعریف کرد. Refactor را مرحله‌ای انجام می‌دهیم تا مسیر استفاده قبلی و Invariantهای سیستم حفظ شوند.

**Example** UserService هم Authentication، Profile Update، Email و Billing رو مدیریت می‌کنه. Auth و Profile و Billing رو به Moduleهای مشخص تقسیم می‌کنم و به‌تدریج Endpointها رو به Use Caseهای جدید هدایت می‌کنم. Contract API و Testهای قبلی در طول تغییر بررسی می‌شن.

**Follow-up** SRP، Strangler Pattern، Facade، DIP، Module Boundary و Regression Test.

**کلیدواژه‌ها** god service refactor SOLID patterns technical lead modular architecture

## 1887. How should Timeout, Retry and Circuit Breaker be composed?

Timeout، Retry و Circuit Breaker را با چه ترتیب و محدودیتی ترکیب می‌کنید؟

> Timeout حداکثر زمان انتظار برای یک عملیات را مشخص می‌کند. Retry اجازه می‌دهد Failure موقت تحت شرایط کنترل‌شده دوباره بررسی شود و Circuit Breaker زمانی که Dependency ناپایدار است از فراخوانی‌های بیشتر جلوگیری می‌کند. در ترکیب این الگوها باید مشخص کنیم Timeout مربوط به هر Attempt است یا Deadline کل Operation و Circuit Breaker هر تلاش را می‌بیند یا نتیجه نهایی را. Retry باید محدود به Deadline، Budget و عملیات امن باشد. ترکیب و ترتیب Policyها باید با رفتار مورد انتظار Dependency سازگار باشد تا زمان پاسخ و تعداد درخواست‌ها به‌صورت کنترل‌شده باقی بماند.

**Example** Checkout به بانک ۸۰۰ms Budget می‌ده. هر تماس زیر Deadline خودش Timeout می‌شه و فقط در صورت خطای قابل Retry و باقی ماندن Budget، Attempt تازه انجام می‌شه. Metrics برای تعداد Attempt، وضعیت Circuit و Latency منطقی جدا ثبت می‌شن.

**Follow-up** Decorator order، Circuit Breaker، Exponential Backoff، Retry Budget، AbortSignal و Idempotency.

**کلیدواژه‌ها** timeout retry circuit breaker composition decorator order resilience

## 1888. How would you prevent concurrent invalid state transitions in a State Pattern?

چطور در State Pattern از Transition ناسازگار تحت Concurrency زیاد جلوگیری می‌کنید؟

> State Pattern رفتار مجاز در هر وضعیت را مشخص می‌کند، اما درخواست‌های همزمان ممکن است یک State اولیه را بخوانند و هر دو Transition معتبر به نظر برسند. برای جلوگیری از Transition ناسازگار باید بررسی State و ثبت State جدید به شکل اتمیک یا با کنترل Concurrency انجام شود. با Conditional Update بر اساس State/Version یا Transaction و Lock مناسب می‌توان تشخیص داد کدام درخواست موفق به تغییر وضعیت شده است. انتشار Event یا Side Effect باید وابسته به تغییر موفق باشد و در مواجهه با Retry اثر تکراری ایجاد نکند.

**Example** دو درخواست pay و cancel همزمان روی Order pending می‌رسن. اگر هر دو ابتدا pending بخونن، باید در DB فقط یکی بتونه شرط status='pending' رو تغییر بده. Event PaymentCaptured هم فقط بعد تغییر معتبر منتشر می‌شه.

```sql
UPDATE orders SET status = 'paid', version = version + 1
WHERE id = $1 AND status = 'pending' AND version = $2
RETURNING id, status, version;
```

**Follow-up** State Machine، Race Condition، Compare-and-set، Optimistic Lock، Transactional Outbox و Idempotency.

**کلیدواژه‌ها** state pattern concurrency state transition optimistic lock race condition

## 1889. How do you test and verify that a design pattern improves a codebase?

چطور اطمینان می‌دهید استفاده از یک Design Pattern کیفیت کد را بهتر کرده است؟

> ارزش یک Design Pattern در ساده‌تر کردن تغییر یا حل مسئله طراحی قابل مشاهده است. قبل از Refactor باید رفتار موجود را با تست مناسب ثبت کنیم. پس از تغییر بررسی می‌کنیم که افزودن Implementation، تست مستقل یک Component و تغییر جزئیات داخلی به میزان کمتری روی کدهای باثبات اثر بگذارد. Contract Test برای Interfaceهای قابل جایگزینی و Integration Test برای Infrastructure اهمیت دارند. اگر Pattern فقط تعداد لایه‌ها را افزایش داده باشد و تغییر موردنظر را آسان‌تر نکرده باشد، طراحی نیازمند بازبینی است.

**Example** بعد از استخراج PaymentGateway، Gateway جدید رو با Contract Testهای مشترک بررسی می‌کنم و می‌بینم CheckoutService بدون تغییر بانک تست‌ها رو پاس می‌کنه. سپس Integration بانک Sandbox، Timeout و Idempotency رو اعتبارسنجی می‌کنم.

**Follow-up** Contract Testing، LSP، Mocking، Architecture Test و Mutation Testing.

**کلیدواژه‌ها** design pattern testing contract test pattern quality validation SOLID

## 1890. How do you choose between Strategy, State and Command in a real workflow?

در یک Workflow واقعی چگونه بین Strategy، State و Command تصمیم می‌گیرید؟

> Strategy، State و Command در یک Workflow نقش‌های متفاوتی دارند. Strategy زمانی انتخاب می‌شود که چند روش برای انجام یک عملیات واحد وجود داشته باشد. State رفتار و عملیات مجاز یک Object را در طول Lifecycle و Transitionهای بین وضعیت‌ها مدیریت می‌کند. Command درخواست انجام یک عمل را مستقل از زمان یا نحوه اجرای آن به شکل Object یا Message بیان می‌کند. بنابراین یک Command می‌تواند با رسیدن به Handler، State فعلی را بررسی کند و برای بخشی از اجرا از Strategy مناسب استفاده کند.

**Example** در OrderModule، ShippingCostStrategy روش محاسبه هزینه ارسال رو تعیین می‌کنه. OrderState مشخص می‌کنه آیا سفارش اجازه cancel داره. CancelOrderCommand Intent لغو رو به Handler می‌بره و Handler Transition رو با Transaction انجام می‌ده.

**Follow-up** Behavioral Patterns، State Machine، Strategy Context، Command Handler و CQRS.

**کلیدواژه‌ها** strategy state command difference behavioral pattern workflow

## 1891. How do Adapter, Bridge and Facade differ in a multi-provider system?

در سیستم Multi-provider تفاوت Adapter، Bridge و Facade چیست؟

> Adapter قرارداد اختصاصی یک Provider را به Interface مشترک سیستم تبدیل می‌کند. Bridge زمانی کاربرد دارد که دو محور رفتار به صورت مستقل تغییر می‌کنند و باید بتوانیم ترکیب آن‌ها را بدون ایجاد Class برای هر ترکیب بسازیم. Facade یک API سطح بالاتر برای عملیات پیچیده ارائه می‌دهد و هماهنگی چند Component را پشت آن قرار می‌دهد. در سیستم چند Provider می‌توان ابتدا سازگاری هر Provider را با Adapter ایجاد کرد، محورهای مستقل تغییر را با Bridge مدیریت کرد و مسیر استفاده Client را با Facade ساده‌تر کرد.

**Example** EmailProviderAdapter API خارجی SendGrid رو به Sender Contract تبدیل می‌کنه. Notification و Channel با Bridge مستقل ترکیب می‌شن. NotificationFacade برای Caller متد notifyOrderStatus داره و انتخاب Template و کانال و Job Queue رو هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Target Interface، Abstraction/Implementation، Facade Boundary و Composition.

**کلیدواژه‌ها** adapter bridge facade difference structural design pattern multi provider

## 1892. How do you decide whether duplicated code should be abstracted?

چه زمانی کد تکراری را به یک Abstraction تبدیل می‌کنید و چه زمانی جدا نگه می‌دارید؟

> برای تشخیص تکرار کد ابتدا بررسی می‌کنیم آیا دو بخش واقعاً یک Business Rule یا دانش مشترک را بیان می‌کنند یا فقط در وضعیت فعلی ظاهر مشابهی دارند. اگر دلیل تغییر یکسان باشد، استخراج منطق مشترک باعث می‌شود اصلاح یک Rule در یک محل انجام شود. اگر دو Domain مستقل با نیازهای متفاوت در آینده تغییر کنند، Abstraction مشترک می‌تواند آن‌ها را بی‌دلیل به هم وابسته کند. معیار DRY حذف تکرار دانش است و تصمیم Reuse باید بر اساس Contract، مالکیت و الگوی تغییر گرفته شود.

**Example** محاسبه totalAmount سفارش در چند Use Case باید از یک Policy مشترک استفاده کنه. اما وضعیت تأیید Document و وضعیت تأیید Payment که هر دو approve دارن ممکنه معنای تجاری متفاوتی داشته باشن، پس اون‌ها رو صرف شباهت نام در BaseApprovalService ادغام نمی‌کنم.

**Follow-up** DRY، Wrong Abstraction، Cohesion، DDD Bounded Context و Composition.

**کلیدواژه‌ها** DRY abstraction duplication wrong abstraction refactoring cohesion

## 1893. How would you fix an interface that violates LSP and ISP?

اگر بعضی Providerها متدهای یک Interface را پشتیبانی نکنند، چطور LSP و ISP را رعایت می‌کنید؟

> وقتی یک Interface هم قابلیت‌های نامرتبط دارد و هم بعضی از Implementationها نمی‌توانند رفتار وعده‌داده‌شده را حفظ کنند، ابتدا نیاز مصرف‌کنندگان واقعی را شناسایی می‌کنیم. طبق ISP، قابلیت‌های مستقل به Contractهای منسجم‌تر منتقل می‌شوند. سپس طبق LSP، ورودی معتبر، تضمین خروجی و Failureهای هر Contract را دقیق تعریف می‌کنیم و پیاده‌سازی‌هایی را ثبت می‌کنیم که واقعاً آن رفتار را ارائه دهند. Contract Test مشترک به بررسی سازگاری کمک می‌کند و مصرف‌کنندگان نیز فقط Interface موردنیاز خودشان را دریافت می‌کنند.

**Example** یک درگاه GiftCard فقط charge داره اما قبلاً RefundGateway رو implements کرده و refund همیشه Exception می‌داده. توکن REFUND_GATEWAY فقط برای بانک‌های پشتیبان ثبت می‌شه و RefundUseCase قبل عملیات Capability رو بررسی می‌کنه.

**Follow-up** Interface Segregation، Liskov Substitution، Capability Registry، Contract Test و NestJS Provider Token.

**کلیدواژه‌ها** LSP ISP provider capability refund interface violation refactor

## 1894. What is the Saga design pattern in microservices?

Saga Pattern چیست و چطور یک Business Transaction بین چند سرویس را مدیریت می‌کند؟

> Saga الگویی برای مدیریت یک عملیات تجاری چندمرحله‌ای در سیستم توزیع‌شده است که هر مرحله در سرویس خودش یک Transaction محلی انجام می‌دهد. اگر مرحله‌ای Failure داشته باشد، بر اساس وضعیت فرآیند و قوانین تجاری، مراحل جبرانی یا ادامه عملیات تعریف می‌شوند. Saga می‌تواند با Orchestration، یعنی هماهنگ‌کننده مرکزی، یا Choreography، یعنی واکنش سرویس‌ها به Eventها، اجرا شود. این الگو یک Transaction سراسری اتمیک ایجاد نمی‌کند و باید وضعیت‌های میانی، Retry، Duplicate و Failure در Compensation را به صورت مشخص مدیریت کرد.

**Example** برای ثبت سفارش ابتدا Inventory رزرو می‌شه، بعد بانک Charge می‌کنه و Order تأیید می‌شه. اگر پرداخت ناموفق بود Inventory آزاد می‌شه. اگر پرداخت Settled ولی تأیید سفارش شکست خورد، بر اساس قرارداد Refund/Recovery تعریف‌شده اقدام می‌کنم و هر مرحله Idempotent هست.

**Follow-up** Saga Orchestration، Choreography، Compensating Transaction، Outbox، Eventual Consistency و Timeout.

**کلیدواژه‌ها** saga pattern compensation orchestration choreography distributed transaction

## 1895. What is the CQRS pattern?

CQRS Pattern چیست و چه زمانی جدا کردن Read و Write ارزش دارد؟

> CQRS مخفف Command Query Responsibility Segregation است و مدل تغییر State را از مدل خواندن داده جدا می‌کند. Commandها مسئول اجرای Business Rule، Validation و تغییر معتبر وضعیت هستند. Queryها داده موردنیاز مصرف‌کننده را از طریق مدل مناسب خواندن ارائه می‌کنند. این تفکیک اجازه می‌دهد ساختار Write Model برای Invariant و Transaction و Read Model برای جست‌وجو یا نمایش بهینه شود. CQRS می‌تواند داخل یک برنامه و یک Database اجرا شود. اگر دو مدل با Event هماهنگ شوند، نیاز به مدیریت Eventual Consistency و تأخیر Read Model خواهیم داشت.

**Example** برای ثبت Order از Domain Aggregate و Transaction استفاده می‌کنم. برای Dashboard فروش یک Read Model خلاصه با Queryها و Indexهای مناسب دارم. ایجاد Order پیچیدگی گزارش رو وارد Domain نمی‌کنه.

**Follow-up** Command vs Query، Write Model، Read Model، Projection، Event Sourcing و Consistency.

**کلیدواژه‌ها** CQRS pattern command query responsibility segregation read model write model

## 1896. What is the Event Sourcing pattern?

Event Sourcing چیست و چه تفاوتی با ذخیره State معمولی دارد؟

> Event Sourcing روشی برای نگهداری State است که در آن Eventهای معتبر Domain به عنوان منبع اصلی حقیقت ثبت می‌شوند. به جای ذخیره فقط وضعیت نهایی، هر تغییر معنادار به صورت Append در Event Stream مربوط به Entity یا Aggregate ذخیره می‌شود و State فعلی از اجرای آن رخدادها به ترتیب به دست می‌آید. این روش تاریخچه تغییر را به صورت طبیعی فراهم می‌کند و برای Streamهای طولانی می‌توان Snapshot داشت. مدیریت Version، Ordering، Concurrency و Schema Evolution بخش مهم طراحی است، چون بازسازی همیشه به صحت Eventهای ذخیره‌شده وابسته است.

**Example** برای سیستم Ledger که تاریخچه دقیق تصمیم‌ها مهمه، جریان Eventهای حساب رو با Expected Version ثبت می‌کنم و Projection موجودی رو از Eventها محاسبه می‌کنم. هنگام تغییر Schema Event قدیمی باید Replay سازگار بمونه.

**Follow-up** Event Store، Snapshot، Replay، Optimistic Concurrency، Projection و CQRS.

**کلیدواژه‌ها** event sourcing pattern event store replay snapshot projection

## 1897. What is the Anti-Corruption Layer pattern?

Anti-Corruption Layer چیست و چه مشکلی هنگام Integration حل می‌کند؟

> Anti-Corruption Layer یا ACL مرزی برای ارتباط بین دو مدل مستقل، مثلاً Bounded Contextهای مختلف یا یک سیستم Legacy و برنامه جدید است. این لایه مسئول ترجمه اصطلاحات، ساختار داده و معنای Business Operation بین دو طرف است تا مدل داخلی مجبور به پذیرش قراردادهای نامتناسب سیستم بیرونی نباشد. ممکن است ACL از Adapter، Mapper و Facade تشکیل شود. توجه به معنی تجاری داده ضروری است، چون یک مقدار یا Status ظاهراً مشابه ممکن است در دو مدل متفاوت معنا داشته باشد.

**Example** هنگام اتصال به سیستم حسابداری Legacy، OrderDomain از مفهوم InvoiceIssued خودش استفاده می‌کنه. ACL کدهای وضعیت، واحد مبلغ و مدل تاریخ سیستم حسابداری رو به Contract داخلی تبدیل می‌کنه و داده نامعتبر رو مدیریت می‌کنه.

**Follow-up** Bounded Context، Context Mapping، Adapter، Translation، Ubiquitous Language و DDD.

**کلیدواژه‌ها** anti corruption layer DDD ACL legacy integration mapping bounded context

## 1898. What is a Service Locator and why is constructor injection often preferable?

Service Locator چیست و چه تفاوتی با Constructor Injection دارد؟

> Service Locator سازوکاری است که به یک Class امکان می‌دهد Dependency موردنیاز خود را از یک Registry یا Container پیدا کند. چون Class در داخل منطق خود Dependency را Resolve می‌کند، بعضی نیازهای آن در Constructor دیده نمی‌شوند. در Constructor Injection تمام Dependencyهای لازم به صورت صریح تعریف می‌شوند و Component بیرونی آن‌ها را تأمین می‌کند. این کار فهم ساختار وابستگی، ساخت تست و جایگزینی Implementation را ساده‌تر می‌کند. اگر انتخاب Dependency واقعاً در Runtime انجام می‌شود، بهتر است Resolve پویا در یک Boundary مشخص مانند Plugin Registry متمرکز شود.

**Example** اگر CheckoutService در متد charge خودش container.get('payment') صدا بزنه، تست سازنده Dependency پنهان رو نمی‌بینه. Constructor با PaymentGateway مشخص طراحی قابل فهم‌تری داره. Resolver پویا برای انتخاب Strategy در یک Component تخصصی باقی می‌مونه.

**Follow-up** Dependency Injection، IoC Container، NestJS ModuleRef، Hidden Dependency و Composition Root.

**کلیدواژه‌ها** service locator design pattern dependency injection constructor injection moduleRef

## 1899. What is Polymorphism and how does it support design patterns?

Polymorphism چیست و چه ارتباطی با Design Patternها دارد؟

> Polymorphism یعنی مصرف‌کننده بتواند با یک Contract مشترک کار کند و Implementationهای مختلف رفتار متناسب خودشان را اجرا کنند. نوع واقعی Object تعیین می‌کند هنگام فراخوانی Method چه پیاده‌سازی‌ای اجرا شود، در حالی که Client فقط رفتار مورد انتظار را می‌شناسد. در TypeScript این قرارداد را می‌توان با Interface یا سازگاری ساختاری بیان کرد. این قابلیت اساس الگوهایی مانند Strategy و State است و برای جایگزینی امن، همه پیاده‌سازی‌ها باید معنی ورودی، نتیجه و Failure را مطابق Contract حفظ کنند.

**Example** CheckoutService به PaymentGateway وابسته‌ست. برای بانک A و B از Implementationهای متفاوت استفاده می‌کنم و در تست یک Fake می‌دم. خود Checkout برای هر بانک شرط مخصوص نداره و فقط charge رو طبق Contract مشترک فراخوانی می‌کنه.

```ts
interface Sender { send(message: string): void }
class EmailSender implements Sender {
  send(message: string) { console.log('email', message); }
}
class SmsSender implements Sender {
  send(message: string) { console.log('sms', message); }
}
function notify(sender: Sender) { sender.send('Order created'); }
```

**Follow-up** Behavioral Subtyping، LSP، Interface، Duck Typing، Strategy و Dynamic Dispatch.

**کلیدواژه‌ها** polymorphism OOP interface dynamic dispatch چندریختی

## 1900. What is Separation of Concerns?

Separation of Concerns چیست و چه ارتباطی با SRP دارد؟

> Separation of Concerns یعنی بخش‌های متفاوت یک سیستم را بر اساس نوع مسئولیتی که دارند در مرزهای قابل فهم جدا کنیم. ارتباط HTTP، Business Logic، Persistence و رفتارهای عمومی مانند Logging و Authorization می‌توانند مسئولیت‌های مشخص خود را داشته باشند. در نتیجه تغییر یک پروتکل یا Driver کمتر روی قوانین اصلی کسب‌وکار اثر می‌گذارد و تست هر بخش ساده‌تر می‌شود. SRP این ایده را از زاویه دلیل تغییر یک Component بررسی می‌کند، در حالی که Separation of Concerns می‌تواند در سطح Function، Class، Module یا Architecture اعمال شود.

**Example** در NestJS، Controller ورودی HTTP و DTO رو دریافت می‌کنه، Application Service روند Use Case رو مدیریت می‌کنه، Domain Ruleهای سفارش رو حفظ می‌کنه و Repository در Infrastructure داده رو ذخیره می‌کنه. Logging و Trace هم می‌تونن Interceptor مشترک داشته باشن.

**Follow-up** SRP، Layered Architecture، Clean Architecture، Cross-cutting Concern و Cohesion.

**کلیدواژه‌ها** separation of concerns concern SoC cross cutting responsibility

## 1901. What is Dependency Injection as a design pattern?

Dependency Injection به‌عنوان Design Pattern چیست و چه چیزی را از کلاس جدا می‌کند؟

> Dependency Injection یعنی مسئولیت ساخت و تأمین وابستگی‌های یک Component به بیرون آن منتقل شود. Class وابستگی موردنیاز را در Constructor، Parameter یا شکل مناسب دیگری اعلام می‌کند و یک Composition Root یا Container Implementation موردنظر را در اختیارش قرار می‌دهد. این طراحی باعث شفافیت Dependencyها، ساده‌تر شدن تست و امکان مدیریت Lifecycle می‌شود. برای پیاده‌سازی DI الزاماً به Framework نیاز نداریم و می‌توان Objectها را به‌صورت دستی هم به هم متصل کرد. اگر Class علاوه بر دریافت بیرونی Dependency به Abstraction وابسته باشد، می‌توان جهت طراحی را طبق DIP نیز مدیریت کرد.

**Example** CheckoutService برای Charge به PaymentGateway نیاز داره. اگر خودش new MellatGateway انجام بده، تغییر و Mock کردن بانک دشوارتره. Gateway رو در Constructor می‌گیره و در Composition Root یا NestJS Module، Gateway واقعی یا Mock ثبت می‌کنم.

```ts
class CheckoutService {
  constructor(private gateway: PaymentGateway) {}
  checkout(amount: number) { return this.gateway.charge(amount); }
}
const production = new CheckoutService(realGateway);
const testing = new CheckoutService(fakeGateway);
```

**Follow-up** IoC، DIP، Constructor Injection، Provider Token، Lifecycle و Composition Root.

**کلیدواژه‌ها** dependency injection design pattern DI IoC constructor injection

## 1902. What are the differences between Active Record and Data Mapper?

تفاوت Active Record و Data Mapper چیست و TypeORM از کدام پشتیبانی می‌کند؟

> در Active Record، Objectی که داده و رفتار مدل را دارد، عملیات Persistence خودش را هم ارائه می‌دهد، مانند save یا remove. در Data Mapper، Object از نحوه ثبت در Database مستقل نگه داشته می‌شود و یک Component بیرونی مسئول تبدیل داده بین Object و Persistence است. Active Record برای مدل‌های ساده و CRUD مستقیم می‌تواند خوانا باشد. Data Mapper برای Domain پیچیده‌تر، جداسازی Business Rule از Storage و تست مستقل مدل مزیت دارد. در TypeORM می‌توان از BaseEntity یا Repository/DataSource برای این سبک‌های متفاوت استفاده کرد.

**Example** در پروژه ساده ممکنه user.save() استفاده کنم. در Order Domain پیچیده، Order رفتار cancel رو داره و OrderRepository در لایه Infrastructure تغییر رو ذخیره می‌کنه. Transaction چند Repository با Context مشترک مدیریت می‌شه.

**Follow-up** TypeORM BaseEntity، DataSource، Repository، Unit of Work، Anemic Domain Model و Persistence Ignorance.

**کلیدواژه‌ها** active record data mapper TypeORM BaseEntity persistence pattern

## 1903. How do DAO and Repository patterns differ?

تفاوت DAO و Repository چیست و آیا هر Repository همان DAO است؟

> DAO یا Data Access Object روی دسترسی به منبع داده و پنهان کردن جزئیات Query یا Storage تمرکز دارد. Repository یک نمای شبیه مجموعه‌ای از Objectهای تجاری در اختیار Domain یا Application قرار می‌دهد و قرارداد آن معمولاً بر اساس نیاز مدل تجاری تعریف می‌شود. در یک طراحی Domain محور، Repository می‌تواند از یک DAO یا Mapper زیرساختی برای اجرای عملیات استفاده کند. این دو مفهوم در پروژه‌های ساده ممکن است همپوشانی داشته باشند و تفاوت اصلی در سطح Abstraction و مسئولیتی است که Contract بیان می‌کند.

**Example** OrderDAO متد selectRowsByStatus برای Query جدول داره، اما OrderRepository می‌تونه findById و save(Order) ارائه بده و Entity و Relationهای لازم برای Aggregate رو بازیابی کنه. گزارش فروش رو از QueryService با DTO می‌خونم تا Aggregate کامل بی‌دلیل Load نشه.

**Follow-up** DAO، Repository، Data Mapper، Aggregate، CQRS و Unit of Work.

**کلیدواژه‌ها** DAO repository difference data access object domain repository

## 1968. What is the DRY principle (Don't Repeat Yourself)?

اصل DRY چیست و چه زمانی تکرار کد را باید حذف کنیم؟

> DRY مخفف Don't Repeat Yourself است و می‌گوید هر دانش یا Business Rule مشترک باید یک منبع معتبر در سیستم داشته باشد. وقتی یک قانون در چند جای مستقل پیاده‌سازی می‌شود، تغییر آن ممکن است فقط در بعضی مسیرها اعمال شود و رفتار سیستم ناسازگار شود. با استخراج یک Component یا Function مشترک می‌توان آن قانون را از یک نقطه مدیریت کرد. باید قبل از ادغام بررسی کنیم آیا دو بخش واقعاً نماینده یک قانون و دلیل تغییر مشترک هستند یا فقط فعلاً شکل کد مشابهی دارند.

**Example** قیمت نهایی سفارش رو هم API و هم Worker از PricingPolicy می‌گیرن. با تغییر درصد تخفیف، یک Unit Test و یک Implementation تغییر می‌کنه. ولی Validation نام کاربر و نام شرکت رو صرفاً به خاطر شباهت Stringها در یک Policy مشترک نمی‌ذارم.

**Follow-up** Single Source of Truth، Duplicate Knowledge، WET، Wrong Abstraction و Cohesion.

**کلیدواژه‌ها** DRY Don't Repeat Yourself duplication تکرار کد اصول طراحی

## 1969. What is the KISS principle (Keep It Simple)?

اصل KISS چیست و چطور در معماری Backend رعایت می‌شود؟

> KISS اصلی برای انتخاب طراحی ساده، قابل فهم و متناسب با نیاز واقعی مسئله است. پیچیدگی اضافی در ساختار کلاس‌ها، تعداد سرویس‌ها یا ابزارهای زیرساختی هزینه توسعه، تست و عیب‌یابی ایجاد می‌کند. برای رعایت این اصل ابتدا رفتار لازم، محدودیت‌ها و Failureهای مهم را تعیین می‌کنیم و حداقل ساختاری را انتخاب می‌کنیم که همه آن‌ها را به درستی پوشش دهد. اگر در آینده نیاز یا شواهد جدیدی ایجاد شد، می‌توان طراحی را تکامل داد. سادگی باید همراه با حفظ درستی، امنیت و قابلیت نگهداری باشد.

**Example** برای ارسال یک اعلان بعد از ثبت سفارش، یک Handler و Retry محدود ممکنه کافی باشه. اگر ارسال باید پس از Crash هم تضمین بشه، Outbox و Worker اضافه می‌کنم. انتخاب رو بر اساس نیاز Reliability انجام می‌دم و قبل از اون یک Workflow Engine عمومی نمی‌سازم.

**Follow-up** Overengineering، YAGNI، Maintainability، Trade-off و Modularity.

**کلیدواژه‌ها** KISS keep it simple simplicity simple design سادگی اصول طراحی

## 1970. What is the YAGNI principle (You Aren't Gonna Need It)?

اصل YAGNI چیست و چه تفاوتی با KISS دارد؟

> YAGNI مخفف You Aren't Gonna Need It است و می‌گوید قابلیت‌هایی را که هنوز نیاز واقعی و مشخصی برای آن‌ها وجود ندارد، پیشاپیش پیاده‌سازی نکنیم. هر قابلیت اضافه به کد، تست، مستندات و نگهداری نیاز دارد و ممکن است در آینده جهت نیاز واقعی متفاوت باشد. می‌توانیم طراحی را طوری انجام دهیم که تغییر آینده امکان‌پذیر باشد و جزئیات قابلیت نامشخص را زمانی توسعه دهیم که درخواست واقعی روشن شده است. KISS روی سادگی راه‌حل فعلی و YAGNI روی زمان مناسب افزودن قابلیت تمرکز دارد.

**Example** اگر سامانه فعلاً یک درگاه پرداخت داره، یک PaymentGateway کوچک برای تست و جدا کردن SDK تعریف می‌کنم. Routing پیچیده بین ده درگاه، Currency Conversion و Failover چندبانکی رو زمانی می‌سازم که Product واقعاً به اون‌ها نیاز داشته باشه.

**Follow-up** Overengineering، Premature Abstraction، OCP، Technical Debt و Evolutionary Design.

**کلیدواژه‌ها** YAGNI you aren't gonna need it future requirement اصول طراحی

## 1971. What is tight coupling and how can you recognize it?

Tight Coupling چیست و چطور آن را در یک پروژه تشخیص می‌دهید؟

> Tight Coupling زمانی ایجاد می‌شود که یک Component به جزئیات داخلی، Implementation خاص یا نحوه اجرای بخش دیگری وابسته باشد. در این حالت تغییر یک کلاس یا Schema می‌تواند باعث تغییر تعداد زیادی از مصرف‌کنندگان شود. همچنین ساخت Unit Test مستقل یا Deploy جداگانه ممکن است سخت‌تر شود. برای تشخیص آن Dependency Graph، میزان Importهای بین Moduleها و تعداد بخش‌هایی را که برای یک Feature تغییر می‌کنند بررسی می‌کنیم. تعریف Contractهای مشخص و حفظ مالکیت رفتار و داده کمک می‌کند وابستگی به جزئیات داخلی کاهش پیدا کند.

**Example** OrderService مستقیم با MellatSDK کار می‌کنه و کد وضعیت اختصاصی بانک رو در Business Rule بررسی می‌کنه. اگر بانک SDK رو تغییر بده، منطق سفارش هم می‌شکنه. یک PaymentGateway با نتیجه استاندارد تعریف می‌کنم و تبدیل پاسخ بانک رو به Adapter می‌سپرم.

**Follow-up** Loose Coupling، DIP، Contract Testing، Change Coupling و Encapsulation.

**کلیدواژه‌ها** tight coupling dependency concrete implementation وابستگی شدید کوپلینگ

## 1972. What is loose coupling and how do you achieve it?

Loose Coupling چیست و چگونه در معماری Backend به آن می‌رسیم؟

> Loose Coupling یعنی Componentها برای همکاری فقط به یک Contract مشخص و محدود وابسته باشند و نیاز کمتری به شناخت ساختار داخلی یکدیگر داشته باشند. با تغییر Implementation در یک طرف، تا زمانی که قرارداد رعایت شود، مصرف‌کننده می‌تواند بدون تغییر کار کند. Interface، Encapsulation، Dependency Inversion و Public API ابزارهای رسیدن به این هدف هستند. در سیستم توزیع‌شده ارتباط مبتنی بر Event نیز می‌تواند وابستگی زمانی را کاهش دهد، اما معنی پیام و سازگاری Contract همچنان باید مدیریت شود.

**Example** OrderService بعد از Commit رویداد OrderPlaced منتشر می‌کنه؛ NotificationService رویداد رو مصرف می‌کنه و روش ارسال خودش رو انتخاب می‌کنه. قرارداد eventId و orderId ثابت می‌مونه و تغییر SMS به Email نیازی به تغییر OrderService نداره.

**Follow-up** Contract Evolution، Temporal Coupling، Pub/Sub، Outbox، Idempotency و DIP.

**کلیدواژه‌ها** loose coupling low coupling interface contract استقلال ماژول کاهش وابستگی

## 1973. What is temporal coupling in service design?

Temporal Coupling چیست و چه ربطی به ارتباط synchronous دارد؟

> Temporal Coupling نوعی وابستگی است که در آن انجام یک عملیات به زمان اجرا یا در دسترس بودن Component دیگری وابسته است. در ارتباط Synchronous، مصرف‌کننده معمولاً باید منتظر پاسخ طرف مقابل بماند و کندی یا خرابی آن می‌تواند روی عملیات خودش اثر بگذارد. اگر نتیجه فوری برای تصمیم تجاری لازم نباشد، Queue و پردازش Async می‌توانند زمان اجرای دو بخش را از هم جدا کنند. در این حالت دوام پیام، Retry و سازگاری نهایی داده‌ها باید طراحی شوند. نیاز به نتیجه همزمان تعیین می‌کند چه سطحی از Temporal Coupling قابل قبول است.

**Example** بعد از Commit سفارش با Outbox رویداد OrderCreated رو منتشر می‌کنم. ارسال ایمیل می‌تونه بعداً با Retry انجام بشه. اما تأیید موجودی که برای جلوگیری از Oversell لازمه قبل از نهایی شدن سفارش بررسی می‌شه.

**Follow-up** Synchronous vs Asynchronous، Eventual Consistency، Saga، Timeout و Transactional Outbox.

**کلیدواژه‌ها** temporal coupling time dependency synchronous asynchronous event وابستگی زمانی

## 1974. What is the Law of Demeter?

Law of Demeter چیست و چه ارتباطی با Encapsulation دارد؟

> Law of Demeter یا Principle of Least Knowledge می‌گوید یک Object برای انجام وظیفه خودش بهتر است فقط با همکاران مستقیم موردنیاز در ارتباط باشد و درباره ساختار داخلی Objectهای دیگر دانش غیرضروری نداشته باشد. وقتی یک Component برای انجام Business Rule زنجیره‌ای از داده‌ها و Objectهای داخلی را پیمایش می‌کند، تغییر ساختار آن‌ها می‌تواند روی منطق مصرف‌کننده اثر بگذارد. قرار دادن رفتار نزدیک مالک داده و ارائه Method معنادار باعث کاهش این وابستگی می‌شود. معیار اصلی میزان دانش و Coupling است. تعداد نقطه‌های یک عبارت به تنهایی معیار نقض این اصل نیست.

**Example** به جای اینکه Checkout از customer.account.plan.discountRules مقدار تخفیف رو استخراج کنه، از PricingPolicy می‌خوام تخفیف مجاز مشتری رو حساب کنه. تغییر مدل Account نیاز به تغییر Checkout نداره.

**Follow-up** Tell Don't Ask، Encapsulation، Facade، Message Chain و Coupling.

**کلیدواژه‌ها** law of demeter LoD least knowledge tell don't ask message chain

## 1975. What is encapsulation and why does it matter in domain models?

Encapsulation چیست و چرا در Domain Model اهمیت دارد؟

> Encapsulation یعنی State و جزئیات اجرای یک Object درون مرزی تحت کنترل خود آن قرار بگیرند. مصرف‌کنندگان به جای تغییر مستقیم وضعیت داخلی، از Methodهایی استفاده می‌کنند که قوانین لازم برای تغییر معتبر را اجرا می‌کنند. هدف مهم این مفهوم حفظ Invariant است، یعنی شرطی که باید برای تمام وضعیت‌های معتبر مدل برقرار بماند. داشتن فیلد private به تنهایی کافی نیست. رابط عمومی کلاس نیز باید مانع ایجاد وضعیت نامعتبر شود. این طراحی امکان تغییر Implementation داخلی بدون اثر گسترده روی Clientها را فراهم می‌کند.

**Example** Order.cancel فقط وقتی سفارش هنوز ارسال نشده اجازه تغییر وضعیت می‌ده. بیرون از کلاس مستقیماً state رو روی cancelled نمی‌ذاره. در Database هم در برابر تغییر همزمان با Version یا Lock از همون Invariant محافظت می‌کنم.

**Follow-up** Invariant، Aggregate، private field، Abstraction و Tell Don't Ask.

**کلیدواژه‌ها** encapsulation information hiding private invariant کپسوله سازی

## 1976. What is abstraction in software design?

Abstraction چیست و کجا در Backend به آن نیاز داریم؟

> Abstraction یعنی از یک Component رفتار و مفاهیم موردنیاز مصرف‌کننده را مشخص کنیم و جزئیات غیرضروری Implementation را پشت یک Contract نگه داریم. Client با استفاده از نام عملیات، ورودی، خروجی و تضمین‌های آن می‌تواند کارش را انجام دهد بدون اینکه روش دقیق اجرا را بداند. یک Abstraction می‌تواند به صورت Interface، Function یا API شکل بگیرد. چنین طراحی‌ای وابستگی به جزئیات متغیر را کاهش می‌دهد و امکان جایگزینی و تست مستقل را فراهم می‌کند. Contract باید به اندازه کافی واضح باشد تا Client بتواند رفتار درست را از آن انتظار داشته باشد.

**Example** در سامانه اسناد از StorageGateway با متد put استفاده می‌کنم. Application فقط شناسه ذخیره‌سازی رو می‌شناسه؛ انتخاب MinIO یا S3 و تبدیل خطاهای SDK به مدل مشخص، مسئولیت Adapter هست.

**Follow-up** Interface، DIP، Encapsulation، Port/Adapter و Leaky Abstraction.

**کلیدواژه‌ها** abstraction contract interface implementation انتزاع

## 1977. What is a leaky abstraction?

Leaky Abstraction چیست و چطور می‌توان از آن جلوگیری کرد؟

> Leaky Abstraction زمانی رخ می‌دهد که یک Contract قرار است جزئیات Implementation را پنهان کند، ولی مصرف‌کننده برای استفاده صحیح از آن هنوز مجبور به شناخت همان جزئیات باشد. این نشت ممکن است در شکل Error، روش Persistence، نحوه انجام عملیات یا تضمین Consistency دیده شود. در این حالت تغییر Implementation می‌تواند همچنان کد مصرف‌کننده را درگیر کند. برای اصلاح، Contract را بر اساس نیاز واقعی Client و قابلیت‌های واقعی پیاده‌سازی‌ها طراحی می‌کنیم و تفاوت‌هایی را که در رفتار قابل مشاهده اهمیت دارند به‌صراحت بیان می‌کنیم.

**Example** PaymentGateway ظاهراً عمومی هست ولی Checkout هنوز خطای اختصاصی بانک و وضعیت Pending اختصاصی SDK رو بررسی می‌کنه. Adapter نتیجه رو به مدل استاندارد paid، rejected یا pending تبدیل می‌کنه و محدودیت‌های Refund رو در Contract جدا مشخص می‌کنم.

**Follow-up** Adapter، LSP، Contract Testing، Error Mapping و Capability Interface.

**کلیدواژه‌ها** leaky abstraction contract implementation leakage dependency معماری

## 1978. What is overengineering and how do you identify it during code review?

Overengineering چیست و یک Technical Lead چطور آن را تشخیص می‌دهد؟

> Overengineering یعنی طراحی نسبت به نیاز و پیچیدگی واقعی مسئله، ساختار و هزینه بیشتری ایجاد کرده باشد. زمانی رخ می‌دهد که برای Use Case ساده چندین لایه یا Framework اضافه کنیم یا برای تغییرات فرضی آینده تعداد زیادی Extension Point بسازیم. نتیجه می‌تواند افزایش تعداد Dependencyها، کند شدن توسعه و دشوار شدن عیب‌یابی باشد. در Review بررسی می‌کنیم هر Abstraction چه مسئولیت یا نوع تغییر مشخصی را مدیریت می‌کند و هزینه آن نسبت به ارزشش چقدر است. در صورت وجود نیاز واقعی می‌توان طراحی را مرحله‌ای گسترش داد.

**Example** یک تیم چهار نفره ابتدا Catalog ساده رو در Modular Monolith نگه می‌داره. اگر بعدها نتایج Load Test یا نیاز Release مستقل جداسازی Search رو ضروری کنه، Boundary مشخص اجازه استخراج مرحله‌ای رو می‌ده. از ابتدا چند Microservice فقط برای نمایش Scalability نمی‌سازم.

**Follow-up** KISS، YAGNI، ADR، Premature Optimization و Modular Monolith.

**کلیدواژه‌ها** overengineering premature abstraction architecture decision پیچیدگی اضافی

---

برای مطالعهٔ بیشتر · [Patterns](https://refactoring.guru/design-patterns/catalog) · [Modules](https://docs.nestjs.com/modules) · [Patterns](https://refactoring.guru/design-patterns) · [Enterprise Application Patterns](https://martinfowler.com/eaaCatalog/index.html) · [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) · [Bulkhead](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) · [Retry](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry) · [NestJS Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers) · [TypeORM Active Record and Data Mapper](https://typeorm.io/docs/guides/active-record-data-mapper/)

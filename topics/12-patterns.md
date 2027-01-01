# Design Patterns and Modular Architecture

## 129. How do you apply SOLID to a payment service? ★

SOLID را در یک مثال پرداخت توضیح دهید.

> SOLID پنج Design Principle برای کاهش Coupling و کنترل تغییرات نرم‌افزاره. Single Responsibility Principle یا SRP مسئولیت‌هایی با دلیل تغییر متفاوت رو جدا می‌کنه. Open/Closed Principle یا OCP امکان توسعه Behavior با Extension Point مناسب رو می‌ده. Liskov Substitution Principle یا LSP می‌گه Implementation باید قرارداد Base Type رو حفظ کنه. Interface Segregation Principle یا ISP، Interfaceها رو متناسب با نیاز Client کوچک می‌کنه. Dependency Inversion Principle یا DIP باعث می‌شه لایه‌های High-level و Low-level به Abstraction وابسته باشن.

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

> Strategy یک خانواده Behavior قابل تعویض تحت Contract مشترک تعریف می‌کنه. Factory تصمیم مربوط به ساخت یا انتخاب Implementation رو متمرکز می‌کنه. Adapter قرارداد موجود یک Component خارجی رو به Contract مورد انتظار سیستم تبدیل می‌کنه. می‌تونم هر سه رو کنار هم استفاده کنم، چون مسائل متفاوتی حل می‌کنن.

**Example** ShippingFactory بر اساس نوع ارسال، StandardShipping یا ExpressShipping Strategy انتخاب می‌کنه. PostAdapter درخواست داخلی CalculateShipping رو به فرمت API شرکت پست تبدیل می‌کنه.

**Follow-up** Strategy vs State، Factory Method، Abstract Factory، Ports and Adapters.

**کلیدواژه‌ها** استراتژی فکتوری آداپتر design pattern طراحی

## 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

> Decorator یک Component رو با همون Interface Wrap می‌کنه و رفتار اضافه می‌کنه. Proxy به‌عنوان نماینده دسترسی به Target رو مدیریت می‌کنه، مثلاً Lazy Load، Permission یا ارتباط Remote. Facade یک Interface ساده و سطح بالاتر روی Subsystem پیچیده ارائه می‌ده. Intent الگو در انتخابش مهمه.

**Example** LoggingPaymentGateway زمان و نتیجه پرداخت رو ثبت می‌کنه، AuthorizationProxy اجازه Download رو بررسی می‌کنه و CheckoutFacade هماهنگی Order و Payment رو پشت یک API تجاری می‌ذاره.

**Follow-up** Structural Patterns، Wrapper، Composition، Proxy Invariants و Coupling.

**کلیدواژه‌ها** دکوراتور پراکسی نما wrapper

## 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

> در Modular Architecture هر Module مالک داده و رفتار Domain خودش هست و بقیه Moduleها فقط از Public Contract اون استفاده می‌کنن. Boundary رو با imports/exports، Dependency Direction، Lint Rule و Architecture Test اجرا می‌کنم. دسترسی مستقیم به Repository داخلی Module دیگر، Coupling به Schema و دور زدن Invariant ایجاد می‌کنه.

**Example** OrdersModule به جای UPDATE مستقیم جدول Inventory، از reserve(productId, quantity) روی Public API انبار استفاده می‌کنه. تغییر ساختار داخلی انبار نباید OrdersService رو مجبور به تغییر کنه.

**Follow-up** Module Encapsulation، Cohesion، Dependency Inversion، Circular Dependency و DDD Bounded Context.

**کلیدواژه‌ها** coupling cohesion modular architecture انسجام وابستگی

## 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

> Observer رابطه Subject و Observerها رو تعریف می‌کنه؛ Subject تغییر رو به Listenerهای ثبت‌شده اطلاع می‌ده. Pub/Sub معمولاً Publisher رو از Subscriber با Topic یا Broker جدا می‌کنه. هر دو برای واکنش به Event مفیدن، ولی Delivery، Persistence و Error Handling به Implementation بستگی داره. Observer درون Process اغلب مستقیم و Synchronous اجرا می‌شه.

**Example** برای تغییر محلی Config از Observer/EventEmitter استفاده می‌کنم. برای ارسال Invoice بعد از OrderCreated بین سرویس‌ها از Broker، Outbox و Idempotent Consumer استفاده می‌کنم تا Crash باعث از دست رفتن Event نشه.

**Follow-up** EventEmitter، Pub/Sub، Broker، Fan-out، Delivery Semantics و Lifecycle.

**کلیدواژه‌ها** event emitter observer pattern subject ناظر

## 1124. Single responsibility — What is a reason to change?

در اصل SRP منظور از علت تغییر چیست؟

> در SRP، مسئولیت مجموعه رفتارهای منسجمیه که به یک گروه از تصمیم‌های تجاری یا فنی وابسته‌ن و با هم تغییر می‌کنن. اگر یک Class هم با تغییر قانون مالی و هم تغییر قالب سند یا روش ارسال تغییر کنه، دلایل تغییر مستقل داره. جدا کردن این مسئولیت‌ها Test و Ownership رو ساده‌تر می‌کنه.

**Example** InvoiceCalculator با قانون مالیات تغییر می‌کنه، InvoiceRenderer با قالب PDF و MailGateway با Provider ارسال. این سه رو در BillingUseCase هماهنگ می‌کنم.

**Follow-up** Single Responsibility Principle، Cohesion، Actor، Separation of Concerns.

**کلیدواژه‌ها** SRP Single Responsibility Principle reason to change cohesion

## 1125. Single responsibility — How do you split the service?

چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟

> برای تقسیم Service اول دلیل تغییر و Invariantهاش رو پیدا می‌کنم. Business Logic رو در Componentهای Cohesive و I/O رو پشت Contract مناسب قرار می‌دم و Application Service ترتیب Use Case رو مدیریت می‌کنه. نباید هر متد رو بدون دلیل به Class جدا تبدیل کنم.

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

> SRP محدودیت تعداد متد نیست. Class می‌تونه چند Method داشته باشه که همگی یک مسئولیت و Invariant مشترک رو پوشش بدن. معیار من دلیل تغییر و ارتباط رفتارها با هم هست. جدا کردن رفتارهای منسجم به Classهای متعدد پیچیدگی و Indirection اضافه می‌کنه.

**Example** Order Aggregate می‌تونه addItem، removeItem و calculateTotal داشته باشه، چون این رفتارها به اعتبار و مبلغ Order مربوط می‌شن.

**Follow-up** Cohesion، Aggregate، God Object و Refactoring.

## 1127. Single responsibility — How do you spot low cohesion?

چطور Cohesion پایین یک کلاس را تشخیص دهیم؟

> Low Cohesion وقتی دیده می‌شه که Methodهای یک Class روی داده و Dependencyهای کاملاً متفاوت کار کنن و تغییر یک Feature نامرتبط همون فایل رو درگیر کنه. الگوی تغییر Commitها و حجم Dependencyهای Constructor هم کمک می‌کنه.

**Example** UserService هم ارسال ایمیل، Backup فایل و محاسبه Billing رو انجام می‌ده. این رفتارها رو بر اساس Domain و دلیل تغییر به Componentهای مستقل منتقل می‌کنم.

**Follow-up** High Cohesion، Low Coupling، God Service و Change coupling.

## 1128. Single responsibility — When is splitting harmful?

چه زمانی خرد کردن کلاس ضرر دارد؟

> تقسیم Class زمانی آسیب می‌زنه که رفتارهایی با Invariant قوی یا State مشترک رو پراکنده کنه و هماهنگی زیادی بین Componentهای ریز لازم بشه. SRP رو با معیار تغییر اعمال می‌کنم و از Abstraction زودهنگام پرهیز می‌کنم.

**Example** addItem و removeItem هر دو باید Total و محدودیت موجودی Order رو حفظ کنن. جدا کردن هرکدوم به Service عمومی بدون Aggregate می‌تونه Invariant رو خراب کنه.

**Follow-up** Aggregate Boundary، cohesion، transaction consistency و cost of abstraction.

## 1129. Open closed principle — What should remain stable?

در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟

> OCP یعنی بخش باثبات سیستم در برابر نوع مشخصی از تغییر قابل Extension باشه، بدون اینکه برای هر تغییر منطق اصلی دوباره دست‌کاری بشه. Contract و Extension Point باید رفتار مورد انتظار رو دقیق بیان کنن. همه اجزای سیستم قرار نیست برای همه تغییرات بسته باشن.

**Example** DiscountPolicy تعریف می‌کنم و VIPDiscount و SeasonalDiscount رو به Registry اضافه می‌کنم. Checkout فقط Policyها رو با Contract مشترک فراخوانی می‌کنه.

**Follow-up** Open/Closed Principle، Polymorphism، Strategy، Plugin Registry.

**کلیدواژه‌ها** OCP Open Closed Principle extension policy

## 1130. Open closed principle — How do new policies register?

چطور سیاست جدید تخفیف را ثبت کنیم؟

> Policyهای جدید رو از طریق Registry، DI Token یا Factory در Composition Root ثبت می‌کنم تا Domain Logic وابسته به لیست Implementationهای مشخص نباشه. Conflict Rule، ترتیب و حالت ناشناخته Registry رو هم تعریف می‌کنم.

**Example** برای PaymentStrategy، Token هر بانک رو در Module Configuration ثبت می‌کنم و GatewayResolver با bankCode پیاده‌سازی درست رو می‌گیره.

**Follow-up** Extension Point، Provider Registry، OCP، Dependency Injection.

## 1131. Open closed principle — Does OCP forbid code changes?

آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

> OCP به معنی ممنوعیت تغییر Source Code نیست. وقتی Bug، Contract یا نیاز اصلی تغییر می‌کنه باید Code رو اصلاح کنیم. هدف جلوگیری از اصلاح مکرر اجزای باثبات برای Variationهای پیش‌بینی‌شده‌ست. Extension Point باید بر اساس تغییرات واقعی طراحی بشه.

**Example** اگر قانون مالیات کلی غلطه Calculator رو Fix می‌کنم؛ اگر فقط TaxPolicy کشور جدید اضافه شد، Implementation تازه ثبت می‌کنم.

**Follow-up** OCP، Refactoring، Abstraction cost، YAGNI.

## 1132. Open closed principle — When is a switch clearer?

چه زمانی switch از الگوی Strategy ساده‌تر است؟

> Switch وقتی تعداد حالت‌ها کم و مجموعه بسته و معلومه، می‌تونه ساده و Explicit باشه. اگر مرتب نوع جدید اضافه می‌شه یا Branchها Logic مستقل بزرگ دارن، Strategy/Registry ارزش بیشتری پیدا می‌کنه. پیچیدگی انتخاب الگو رو با الگوی واقعی تغییر می‌سنجم.

**Example** برای سه OrderStatus ثابت از switch exhaustive استفاده می‌کنم. برای چندین Provider پرداخت که در Pluginهای آینده اضافه می‌شن، Gateway Registry مناسب‌تره.

**Follow-up** Exhaustive switch، Discriminated Union، Strategy و OCP.

## 1133. Open closed principle — How do you test extensions?

چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟

> برای Extension از Contract Test مشترک استفاده می‌کنم تا هر Implementation همان رفتار تضمین‌شده رو حفظ کنه. تست‌های مخصوص هر Policy و Integration Registry هم لازمن تا افزودن Behavior جدید Extensionهای قبلی رو خراب نکنه.

**Example** همه PaymentGatewayها باید Amount و Currency معتبر رو قبول کنن، نتیجه استاندارد بدن و حالت Duplicate طبق Contract مدیریت بشه.

**Follow-up** LSP، contract tests، strategy registration، compatibility.

## 1134. Liskov substitution — What is substitutability?

Substitutability در اصل Liskov چیست؟

> LSP می‌گه اگر یک Subtype به جای Base Type استفاده بشه، رفتار مورد انتظار Caller نباید نقض بشه. تطابق Interface کافی نیست؛ Precondition، Postcondition، Exception و Invariant هم باید سازگار باشن.

**Example** اگر PaymentGateway برای Amount مثبت تعهد نتیجه استاندارد داره، Gateway جدید نباید بدون اطلاع فقط مبلغ بالای حد خاص رو قبول کنه.

**Follow-up** Behavioral Subtyping، precondition، postcondition و Contract Test.

**کلیدواژه‌ها** LSP Liskov Substitution Principle behavioral subtyping

## 1135. Liskov substitution — Why avoid stronger preconditions?

چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟

> Subtype نباید Precondition محدودکننده‌تری نسبت به Contract Base تعریف کنه، چون Caller ممکنه ورودی معتبر Base رو به Implementation جدید بده و شکست غیرمنتظره بگیره. اگر Capability فرق داره Contract رو مشخص‌تر می‌کنم.

**Example** اگر Gateway Contract از پرداخت هر Amount مثبت پشتیبانی می‌کنه، پیاده‌سازی جدید با حداقل مبلغ متفاوت باید از Capability یا Validation قراردادی جدا استفاده کنه.

**Follow-up** LSP، stronger preconditions، capability design و validation.

## 1136. Liskov substitution — Why avoid weaker postconditions?

چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

> Subtype نباید Postcondition تضمین‌شده Base رو ضعیف‌تر کنه. Caller بر اساس Promiseهای Contract تصمیم می‌گیره و نمی‌خواد با تغییر Implementation مجبور به شرط مخصوص هر Subtype بشه.

**Example** اگر charge موفق باید transactionId معتبر برگردونه، Gateway جدید نباید Success بدون transactionId بده. نتیجه ناقص رو به خطای قراردادی Map می‌کنم.

**Follow-up** LSP، invariants، result types، Contract Testing.

## 1137. Liskov substitution — How can exceptions violate a contract?

Exception چطور ممکن است قرارداد کلاس پایه را نقض کند؟

> Exception هم بخشی از رفتار Contract هست. اگر Implementation برای عملیات معتبر همیشه UnsupportedError بده یا خطاهایی با معنای جدید و غیرمستند ایجاد کنه، Caller قابل جایگزینی نخواهد بود. خطاهای Infrastructure رو به Domain/Application Error تعریف‌شده Map می‌کنم.

**Example** یک Provider بدون Refund نباید RefundGateway رو صوری implements کنه. برای Bank Timeout هم خطای Timeout مشخص به Caller می‌دم.

**Follow-up** LSP، error taxonomy، ISP، Unsupported Operation.

## 1138. Liskov substitution — How do contract tests help?

Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟

> Contract Test یک Suite مشترک برای رفتار عمومی Interface تعریف می‌کنه و هر Implementation رو با همون Suite می‌سنجه. این تست‌ها کمک می‌کنن Subtypeهای جدید Invariant، نتیجه و Error Contract رو حفظ کنن.

**Example** برای همه Gatewayها Test شارژ مبلغ معتبر، ورودی نامعتبر، خطای Timeout و Idempotency مشترک دارم و برای بانک واقعی Sandbox Integration هم اجرا می‌کنم.

**Follow-up** LSP، provider verification، Mock vs real integration.

## 1139. Interface segregation — Why avoid a large gateway interface?

چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟

> ISP می‌گه Client نباید به Methodهایی وابسته باشه که نیاز نداره. Interface بزرگ باعث Coupling، Mock پیچیده و Implementationهای ناقص می‌شه. Capabilityها رو بر اساس مصرف‌کننده و رفتار واقعی طراحی می‌کنم.

**Example** PaymentGateway فقط charge و RefundGateway فقط refund داره. درگاه بدون Refund مجبور نیست متدی پیاده‌سازی کنه که همیشه Exception بده.

**Follow-up** Interface Segregation Principle، Capability Interface، LSP و Testability.

**کلیدواژه‌ها** ISP Interface Segregation Principle capability interface

## 1140. Interface segregation — How would you define capabilities?

چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟

> Interface رو بر اساس Actionهای مرتبط و نیاز واقعی Client تعریف می‌کنم. وجود یک Capability مثل Refund، StatusQuery یا Capture الزاماً برای هر Provider مشترک نیست. با Composition می‌تونم Capabilityهای موجود رو ارائه بدم.

**Example** StripeAdapter سه Contract ChargeGateway، RefundGateway و PaymentStatusGateway رو پیاده‌سازی می‌کنه؛ Gateway محدود فقط ChargeGateway هست.

**Follow-up** ISP، capability-based API، optional properties، contract granularity.

## 1141. Interface segregation — Can one class implement both?

آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

> یک Class می‌تونه چند Interface کوچک مرتبط رو پیاده‌سازی کنه، چون ISP درباره وابستگی Client به Contract موردنیازه و تعداد Classها رو تحمیل نمی‌کنه. DI می‌تونه یک Instance رو با چند Token ارائه بده.

**Example** MellatGateway هم ChargeGateway و هم StatusGateway رو implements می‌کنه و در NestJS با useExisting از یک Instance مشترک استفاده می‌کنم.

**Follow-up** Multiple interfaces، useExisting، DI Token، composition.

## 1142. Interface segregation — Why avoid throwing unsupported by default?

چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟

> متد Unsupported در Interface معمولاً نشون می‌ده Contract Capability رو دقیق مدل نکرده. Caller فکر می‌کنه Operation طبق Interface مجازه اما در زمان اجرا Failure می‌گیره. اگر عدم پشتیبانی رفتار قانونی است باید صریح در Contract مدل بشه.

**Example** برای Provider بدون Refund، RefundGateway ثبت نمی‌کنم و UI/API Capability رو قبل عملیات چک می‌کنه.

**Follow-up** ISP، LSP، optional capability، Domain Error.

## 1143. Interface segregation — What changes in unit tests?

تفکیک Interface چه تأثیری روی Unit Test دارد؟

> Interface کوچک باعث می‌شه Unit Test فقط Dependency و رفتار مورد نیاز Case رو Stub یا Mock کنه. هر تغییر نامرتبط Gateway Mockها رو مجبور به Update نمی‌کنه. Contract Test هم برای Implementationهای واقعی جدا اجرا می‌شه.

**Example** در Checkout فقط charge رو mock می‌کنم؛ تست Refund از Interface مستقل RefundGateway استفاده می‌کنه و هیچ Mock اضافه‌ای نیاز نداره.

**Follow-up** Test Double، Dependency Injection، ISP، contract verification.

## 1144. Dependency inversion — Which dependency should be inverted?

طبق DIP کدام وابستگی باید وارونه شود؟

> در DIP جهت وابستگی Source Code باید به سمت Policy و Abstraction باثبات باشه. High-level Module نباید Implementation جزئی Low-level مثل SDK بانک رو بشناسه. Contract رو نزدیک نیاز Use Case تعریف و Adapter جزئیات رو پیاده‌سازی می‌کنه.

**Example** CheckoutService به PaymentGateway Port وابسته‌ست و MellatAdapter در Infrastructure اون رو implements می‌کنه. Container Token مناسب رو Resolve می‌کنه.

**Follow-up** Dependency Inversion Principle، Dependency Injection، Ports and Adapters، Dependency Rule.

**کلیدواژه‌ها** DIP Dependency Inversion Principle high level low level abstraction

## 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

> Dependency Injection و Dependency Inversion دو مفهوم متفاوتن. DI Mechanism تأمین Dependency از بیرون Class هست؛ DIP Design Principleیه که می‌گه Moduleهای High-level و Low-level به Abstraction وابسته باشن. ممکنه با DI همچنان یک Concrete Implementation رو Inject کنم و DIP رعایت نشده باشه.

**Example** به‌جای constructor(private gateway: MellatGateway)، Checkout به PaymentGateway Interface و یک Injection Token وابسته می‌شه. در تست Mock و در Production Adapter واقعی ثبت می‌کنم.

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

**Follow-up** IoC Container، Composition Root، token، Abstraction و Coupling.

**کلیدواژه‌ها** DI DIP Dependency Injection vs Dependency Inversion

## 1146. Dependency inversion — What is the composition root?

Composition Root چیست؟

> Composition Root نقطه‌ای در برنامه‌ست که Object Graph و انتخاب Implementationها مشخص می‌شه. Domain/Application Code Abstraction رو مصرف می‌کنه و این نقطه Dependencyهای Concrete رو به هم وصل می‌کنه. در NestJS معمولاً Moduleهای Bootstrap و Provider Configuration این نقش رو دارن.

**Example** AppModule، PAYMENT_GATEWAY رو با useClass: MellatGateway ثبت می‌کنه و CheckoutService نیازی به ساخت Gateway با new نداره.

**Follow-up** DI Container، IoC، Provider registration، Scope.

## 1147. Dependency inversion — How does a service locator differ?

Service Locator چه تفاوتی با Constructor Injection دارد؟

> Service Locator امکان Resolve کردن Dependency از داخل Class رو فراهم می‌کنه. در Constructor Injection وابستگی‌ها در امضای Constructor مشخص و قابل مشاهده‌ن. Locator در منطق اصلی ممکنه Dependency پنهان و تست سخت ایجاد کنه؛ Resolve پویا در موارد خاص می‌تونه توجیه داشته باشه.

**Example** OrdersService به جای container.get('db') داخل متد، Repository رو در Constructor می‌گیره. Resolver پویا برای Pluginها در Composition Boundary باقی می‌مونه.

**Follow-up** Hidden dependencies، ModuleRef، DI، Service Locator anti-pattern.

## 1148. Dependency inversion — When is an abstraction unnecessary?

چه زمانی Abstraction اضافه لازم نیست؟

> Abstraction زمانی ارزش داره که Boundary مستقل، تغییر Provider، تست یا رفتار متنوع واقعی وجود داشته باشه. برای یک Utility ساده و باثبات، Interface و Wrapper اضافه ممکنه هزینه فهم و نگه‌داری ایجاد کنه.

**Example** تابع normalizePhone رو مستقیم صدا می‌زنم؛ اتصال به API SMS رو پشت SmsGateway می‌ذارم چون I/O، Mock و Providerهای جایگزین داره.

**Follow-up** YAGNI، Coupling، test seam، DIP.

## 1149. Strategy — What varies in Strategy?

در الگوی Strategy کدام قسمت تغییر می‌کند؟

> Strategy Behavior یا Algorithm قابل تعویض رو از Context جدا می‌کنه. Context با Contract مشترک کار می‌کنه و جزئیات محاسبه هر Strategy رو نمی‌دونه. انتخاب Strategy ممکنه هنگام ساخت، در هر درخواست یا بر اساس Config انجام بشه.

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

> انتخاب Strategy به مسئولیتی که Context و Rule تصمیم دارن بستگی داره. Caller می‌تونه صریح Strategy رو بده یا Resolver/Factory بر اساس Config و Context انتخاب کنه. خود Strategy بهتره فقط Behavior خودش رو مدیریت کنه.

**Example** Checkout بر اساس shippingMethod یک Strategy از Registry می‌گیره. Destination و Weight رو به Strategy پاس می‌ده و تصمیم انتخاب جدا باقی می‌مونه.

**Follow-up** Strategy Resolver، Factory، DI Token، Policy selection.

## 1151. Strategy — Can a function be a strategy?

آیا یک تابع می‌تواند Strategy باشد؟

> Strategy در JavaScript/TypeScript می‌تونه یک Function باشه، به شرطی که Contract ورودی و خروجی مشترک داشته باشه. اگر Dependency، State یا Lifecycle پیچیده داریم Class مناسب‌تر می‌شه. Pattern الزاماً Class hierarchy نمی‌خواد.

**Example** type DiscountStrategy = (amount: number) => number و توابع vipDiscount و regularDiscount با همین Signature تعریف می‌شن.

**Follow-up** Higher-order Function، Interface، Closure و pure function.

## 1152. Strategy — How do you handle an unknown strategy?

با Strategy ناشناخته چه کنیم؟

> برای Strategy ناشناخته بهتره رفتار صریح داشته باشیم. اگر Default از نظر Domain معتبره از اون استفاده می‌کنم، وگرنه Validation یا Domain Error می‌دم. انتخاب بی‌صدای Strategy نادرست در مسائل مالی خطرناکه.

**Example** اگر bankCode معتبر نیست، Checkout خطای UNSUPPORTED_GATEWAY برمی‌گردونه و هیچ پرداختی آغاز نمی‌شه.

**Follow-up** Default policy، Registry، fail closed، DTO validation.

## 1153. Strategy — Strategy or State?

تفاوت Strategy و State چیست؟

> Strategy برای انتخاب Algorithm قابل تعویضه و Context یا Caller می‌تونه Behavior مناسب رو تعیین کنه. State Pattern برای تغییر Behavior با وضعیت داخلی Object و Transitionهای مرتبط کاربرد داره. شکل پیاده‌سازی هر دو ممکنه مشابه Composition باشه، اما Intent متفاوت هست.

**Example** محاسبه هزینه ارسال با Strategy انتخاب می‌شه. Order در وضعیت pending اجازه pay و cancel داره ولی paid رفتار refund متفاوتی داره؛ این State هست.

**Follow-up** State machine، transition، Strategy، context.

## 1154. State machine — How do you model allowed transitions?

چطور گذارهای مجاز State Machine را مدل کنیم؟

> State Machine وضعیت‌های مجاز و Transitionها رو صریح مدل می‌کنه. هر Transition می‌تونه Guard، Effect و Error Contract داشته باشه. Invariant تجاری باید در Domain و Persistence به صورت سازگار حفظ بشه.

**Example** Order pending می‌تونه paid یا cancelled بشه. Order paid فقط با refund workflow به refunded می‌ره. مستقیم تغییر status از cancelled به paid رو رد می‌کنم.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

**Follow-up** Finite State Machine، Guards، Transition Table، optimistic locking.

**کلیدواژه‌ها** state pattern state machine state transition

## 1155. State machine — Why avoid many boolean flags?

چرا به‌جای چند Boolean از وضعیت صریح استفاده کنیم؟

> چند Boolean مستقل می‌تونه ترکیب‌های نامعتبر ایجاد کنه؛ مثلاً paid=true و cancelled=true بدون مشخص بودن معنای تجاری. State Enum یا Discriminated Union وضعیت‌های مجاز رو صریح‌تر بیان می‌کنه و Exhaustive Handling ممکن می‌شه.

**Example** Job با status برابر queued، running، failed یا completed مدل می‌شه و فیلدهای موردنیاز هر حالت رو جدا مشخص می‌کنم.

**Follow-up** Discriminated Union، FSM، invariants، exhaustive check.

## 1156. State machine — How do you protect transitions under concurrency?

چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

> Transition فقط با بررسی State در حافظه امن نمی‌شه، چون دو Request می‌تونن همزمان State قبلی رو ببینن. از Transaction، conditional update یا Optimistic Lock با Version استفاده می‌کنم و Side Effect رو Idempotent یا Outbox-based می‌سازم.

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

> رفتار Transition تکراری به Contract بستگی داره. اگر تکرار همون Command باید Idempotent باشه نتیجه قبلی رو برمی‌گردونم و Event/پرداخت مجدد تولید نمی‌کنم. Transition متفاوت از State ناسازگار رو کنترل‌شده رد می‌کنم.

**Example** PaymentCaptured تکراری در Order paid نباید دوباره مبلغ کسر کنه. eventId و State Version رو با Transaction بررسی می‌کنم.

**Follow-up** Idempotency، duplicate delivery، state machine، deduplication.

## 1158. State machine — When is a transition table enough?

چه زمانی جدول Transition کافی است؟

> اگر تعداد State و Transition محدود و رفتارها ساده باشن، Transition Table با Mapping state/action واضح‌تر از Class مجزا برای هر State هست. وقتی هر وضعیت رفتار پیچیده و Dependency متفاوت داره State Pattern شیءگرا قابل بررسیه.

**Example** برای TicketWorkflow یک Map از pending به confirmed/cancelled و confirmed به used/refunded دارم و Guardها را جدا تعریف می‌کنم.

**Follow-up** Transition Table، Strategy، State Pattern، exhaustive validation.

## 1159. Factories — What does a simple factory centralize?

Simple Factory چه تصمیمی را متمرکز می‌کند؟

> Simple Factory انتخاب Implementation و جزئیات ساخت Object رو در یک نقطه متمرکز می‌کنه تا Caller لازم نباشه Constructorهای مختلف یا Config پیچیده رو بشناسه. Simple Factory لزوماً GoF Factory Method نیست.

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

> Factory Method یک Extension Point برای ساخت Object تعریف می‌کنه که Subclass یا Implementation می‌تونه نوع Product رو تغییر بده؛ منطق استفاده از Product در سطح Base باقی می‌مونه. در TypeScript می‌تونم این Variation رو با Factory Function یا Composition ساده‌تر پیاده‌سازی کنم.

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

> Abstract Factory یک خانواده از Componentهای مرتبط و سازگار رو می‌سازه، نه فقط یک Object مستقل. کاربردش وقتی هست که محصولات مختلف باید با Provider یا Environment یکسان استفاده بشن.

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

> Factory تمرکزش روی انتخاب یا ساخت Product مناسب هست. Builder فرآیند ساخت Object پیچیده رو مرحله‌ای تنظیم و قبل ساخت نهایی Validation می‌کنه. Factory می‌تونه Builder رو استفاده کنه ولی Intent متفاوته.

**Example** NotificationFactory نوع Sender رو انتخاب می‌کنه؛ ReportBuilder فیلتر، ستون‌ها و Format گزارش رو مرحله‌ای تنظیم می‌کنه.

**Follow-up** Creational Patterns، fluent interface، validation، options object.

## 1163. Factories — Why avoid a factory per trivial class?

چرا برای هر کلاس ساده یک Factory جدا نسازیم؟

> Factory برای ایجاد ساده یک Class بدون Variation یا Config پیچیده، ممکنه Indirection غیرضروری ایجاد کنه. وقتی ساخت شامل انتخاب Provider، چند Dependency، Lifecycle یا Validation هست ارزش پیدا می‌کنه.

**Example** برای Money Value Object از Constructor/Static Factory ساده استفاده می‌کنم؛ برای Client بانک با TLS، Token و Retry Policy از Provider Factory استفاده می‌کنم.

**Follow-up** YAGNI، Composition Root، useFactory، abstraction cost.

## 1164. Builder — Why use a builder?

چرا از Builder Pattern استفاده کنیم؟

> Builder برای ساخت Object دارای گزینه‌های زیاد، Optional Field و Invariant وابسته به چند فیلد کاربرد داره. API مرحله‌ای خواناتر از Constructor طولانی می‌شه و build می‌تونه Product نهایی معتبر و ترجیحاً Immutable بسازه.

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

> Validation ساده هر فیلد می‌تونه زود انجام بشه، اما Cross-field Validation معمولاً هنگام build که همه Optionها مشخصن لازمه. Product هم باید Invariant خودش رو حفظ کنه تا مسیر ساخت دیگر اون رو دور نزنه.

**Example** ReportBuilder در build بررسی می‌کنه startDate <= endDate و اگر format=csv هست Template PDF تنظیم نشده باشه.

**Follow-up** Invariant، validation timing، value object، immutability.

## 1166. Builder — How do you prevent state leaking between builds?

چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

> Builder Mutable نباید ناخواسته State ساخت قبلی رو به Build بعدی منتقل کنه. Builder رو یک‌بارمصرف، با Reset روشن یا Immutable طراحی می‌کنم. Product جدید باید در صورت نیاز Copy مستقل از State Builder داشته باشه.

**Example** در Singleton Service از یک Builder مشترک برای Reportهای Requestهای مختلف استفاده نمی‌کنم. هر Request Builder یا Options خودش رو می‌سازه.

**Follow-up** Mutation، Request Scope، defensive copy و thread/concurrency safety.

## 1167. Builder — What is a fluent interface?

Fluent Interface چیست؟

> Fluent Interface APIیه که Callها طوری زنجیره می‌شن که شبیه بیان Intent خوانده بشن. Methodها می‌تونن this یا Object جدید برگردونن. Builder ممکنه Fluent باشه، اما هر Fluent API Builder نیست.

**Example** ReportBuilder.withRange(start,end).withFormat('csv').build() خواناست. QueryBuilder TypeORM هم Fluent Interface داره.

**Follow-up** Method chaining، Builder، mutable vs immutable chain.

## 1168. Builder — When is an options object simpler?

چه زمانی Options Object از Builder ساده‌تر است؟

> اگر Object فقط چند گزینه ساده و Validation مستقیم داره، Options Object همراه Type و Default معمولاً ساده‌تر از Builder هست. Builder وقتی ایجاد مرحله‌ای، Constraint پیچیده یا API Domain-specific ارزش داشته باشه مناسب‌تره.

**Example** createMailer({host,port,secure}) کافیه؛ برای گزارش با ده Filter و Constraint ترکیبی Builder رو بررسی می‌کنم.

**Follow-up** Options object، named parameters، defaults، API design.

## 1169. Adapter — What belongs in an adapter?

چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

> Adapter مسئول تبدیل Contract داخلی به API یا Interface خارجی و برعکس هست. Mapping داده، واحد، Error Code و Translation پروتکل رو مدیریت می‌کنه و باید رفتار Contract مقصد رو حفظ کنه. Business Policy اصلی رو در Domain نگه می‌دارم.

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

> Adapter قرار نیست تصمیم Domain مثل مجاز بودن تخفیف یا تأیید سفارش رو بگیره. مسئولیتش Translation و ارتباط با سیستم خارجی طبق Contract هست. Retry زیرساختی ممکنه در Adapter/Decorator تعریف بشه اما معنای Retry و Idempotency با Use Case هماهنگه.

**Example** GatewayAdapter کد خطای بانک رو Map می‌کنه، اما اینکه سفارش در وضعیت pending یا failed بمونه رو Checkout Policy تعیین می‌کنه.

**Follow-up** Domain Logic، infrastructure adapter، retry policy، DIP.

## 1171. Adapter — How do you avoid silent conversion errors?

چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

> در Mapping بین سیستم‌ها باید Type، واحد، Timezone، Precision و فیلدهای اجباری رو صریح Validate کنم. Silent fallback ممکنه داده نادرست تولید کنه؛ خطاهای نامعتبر رو به Error قراردادی قابل مشاهده تبدیل می‌کنم.

**Example** بانک Amount رو به ریال می‌خواد و Domain از واحد کوچک پول استفاده می‌کنه. Conversion صریح و تست Contract برای حداقل/حداکثر مبلغ می‌ذارم.

**Follow-up** DTO mapping، decimal، runtime validation، error translation.

## 1172. Adapter — Object adapter or inheritance?

Object Adapter بهتر است یا ارث‌بری؟

> Object Adapter با Composition یک Instance خارجی رو Wrap می‌کنه و Contract داخلی رو پیاده‌سازی می‌کنه. Class Adapter با Inheritance رفتار Target/Adaptee رو ترکیب می‌کنه که در JS/TS محدودیت و Coupling بیشتری داره. Composition برای SDKهای مستقل انعطاف بالاتری داره.

**Example** PaymentAdapter یک BankSdk در Constructor دریافت می‌کنه، پس تغییر SDK و Mock کردنش ساده‌تره و نیاز به extends BankSdk ندارم.

**Follow-up** Composition over inheritance، Adapter، DI و testability.

## 1173. Adapter — Adapter or Facade?

تفاوت Adapter و Facade چیست؟

> Adapter قرارداد ناسازگار Component خارجی رو به Interface موردنیاز تبدیل می‌کنه. Facade دسترسی به مجموعه‌ای از عملیات پیچیده رو با Interface سطح بالاتر ساده می‌کنه. ممکنه Facade پشت خودش چند Adapter داشته باشه.

**Example** ShippingAdapter فرمت API پست رو تبدیل می‌کنه. ShippingFacade تمام مراحل قیمت، رزرو و ایجاد Label رو در یک عملیات هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Subsystem API، Adapter vs Facade، Coupling.

## 1174. Decorator — Why keep the same interface?

چرا Decorator باید Interface شیء اصلی را حفظ کند؟

> Decorator همون Interface Component رو حفظ می‌کنه تا Client بتونه Object اصلی و نسخه Decorated رو جایگزین کنه. این امکان Composition چند رفتار جانبی بدون تغییر Core Logic رو می‌ده. Contract نتیجه و خطا هم باید سازگار بمونه.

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

> ترتیب Decoratorها می‌تونه معنی رفتار رو عوض کنه، چون هر Wrapper عملیات بعدی رو احاطه می‌کنه. Retry بیرون Metrics همه Attemptها رو یک عملیات می‌بینه، Metrics داخل Retry هر Attempt رو جدا ثبت می‌کنه. ترتیب Policy باید صریح و تست‌شده باشه.

**Example** Timeout بیرون Retry یک Deadline کلی می‌ده و Timeout داخل Retry برای هر Attempt جداست. برای Checkout هر دو Budget رو مشخص می‌کنم.

**Follow-up** Composition order، retry budget، timeout، logging scope.

## 1176. Decorator — How can decorators hide failure?

Decorator چطور ممکن است خطای اصلی را مخفی کند؟

> Decorator اگر Error رو بدون تعریف Contract Swallow کنه یا Success جعلی برگردونه، رفتار اصلی تغییر می‌کنه و عیب‌یابی سخت می‌شه. برای Fallback باید تصمیم تجاری و Telemetry مشخص باشه و خطای اصلی در صورت نیاز Preserve بشه.

**Example** LoggingDecorator خطای پرداخت رو ثبت و دوباره Throw می‌کنه. RetryDecorator فقط Errorهای Transient و عملیات Idempotent رو Retry می‌کنه.

**Follow-up** Error propagation، fallback، LSP و observability.

## 1177. Decorator — Why avoid unlimited decoration?

چرا از تعداد نامحدود Decorator پرهیز کنیم؟

> ترکیب بی‌محدودیت Wrapperها باعث Indirection، ترتیب اثر غیرشفاف، Allocation و مشکل Stack/Trace می‌شه. Behaviorهای ضروری رو در یک Composition Root با ترتیب مشخص تعریف و Benchmark و Test می‌کنم.

**Example** برای Gateway فقط Metrics، Timeout و Retry کنترل‌شده ثبت می‌کنم و از چند Retry تو در تو که تعداد Request رو ضرب می‌کنن جلوگیری می‌کنم.

**Follow-up** Decorator chaining، Retry amplification، observability و complexity.

## 1178. Decorator — How does a TypeScript decorator differ?

تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟

> TypeScript Decorator یک قابلیت زبان برای Annotation/تغییر یا ثبت Metadata روی Class، Method یا Field هست و رفتار دقیق به مدل Decorator و Compiler بستگی داره. GoF Decorator Pattern ترکیب Objectها با Interface مشترک برای اضافه کردن Behavior در Runtime هست. هرکدوم رو متناسب با مسئله استفاده می‌کنم.

**Example** @Roles('admin') در NestJS Metadata ثبت می‌کنه و Guard تصمیم می‌گیره. LoggingGateway به‌عنوان Wrapper با PaymentGateway Interface، نمونه Design Pattern هست.

**Follow-up** Metadata، decorators standard/legacy، @UseGuards، structural decorator.

## 1179. Proxy — What is a virtual proxy?

Virtual Proxy چیست؟

> Virtual Proxy ایجاد یا Load کردن Object پرهزینه رو تا زمانی که واقعاً نیاز باشه به تأخیر می‌اندازه. Contract عمومی رو حفظ و اولین Access ممکنه هزینه ایجاد Resource داشته باشه. به Race همزمان و Lifecycle باید توجه کرد.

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

> Protection Proxy قبل از دسترسی به Target، Authorization یا Policy مناسب رو بررسی می‌کنه و فقط درخواست مجاز رو Forward می‌کنه. Enforcement باید بر اساس Identity و Resource معتبر باشه؛ Targetهای قابل دسترسی مستقیم هم باید Boundary امن داشته باشن.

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

> Remote Proxy نماینده یک Service یا Object در Process/Host دیگه‌ست و ارتباط شبکه مثل Serialization و Transport رو پشت Contract ارائه می‌ده. Latency، Timeout و Partial Failure همچنان باید در Contract و Error Handling دیده بشن.

**Example** PaymentClientProxy درخواست charge رو روی gRPC می‌فرسته و Deadline و Error Code استاندارد رو مدیریت می‌کنه.

**Follow-up** RPC، network failure، timeout، circuit breaker، idempotency.

**کلیدواژه‌ها** remote proxy pattern RPC

## 1182. Proxy — Why check access before cache lookup?

چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟

> اگر Cache قبل از Authorization پاسخ بده، ممکنه داده‌ای که برای کاربر دیگر Cache شده به Caller نامجاز برسه. مجوز جاری و Scope Resource باید قبل یا همراه Cache Access مشخص بشه. Cache Key شامل Scope لازم یا داده عمومی بدون وابستگی می‌شه.

**Example** در CachedDocumentProxy ابتدا currentUser و tenant رو می‌سنجم و بعد Key tenant:documentId رو می‌خونم. تغییر مجوز هم Invalidation لازم داره.

**Follow-up** Authorization cache، Tenant Isolation، BOLA، stale permission.

## 1183. Proxy — How can a proxy preserve transparency?

چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟

> Proxy باید تا حد لازم Contract اصلی، نوع نتیجه، Exception و معنای عملیات رو حفظ کنه. اگر Lazy Load، Cache یا Remote Call رفتار متفاوتی از نظر Latency یا Consistency داره، اون رو در قرارداد مشخص می‌کنم. Transparency به معنی پنهان کردن Failure مهم نیست.

**Example** CacheProxy برای read از TTL مشخص استفاده می‌کنه و write رو طبق Policy Invalidate می‌کنه. Caller همچنان نتیجه استاندارد می‌گیره.

**Follow-up** Interface transparency، LSP، cache consistency، remote errors.

## 1184. Command — What does a command encapsulate?

Command Pattern چه چیزی را Encapsulate می‌کند؟

> Command یک Intent اجرایی با پارامترهای لازم رو به Object یا Message تبدیل می‌کنه. Handler مسئول اجرای رفتار و بررسی Invariant هست. این جداسازی Queue، Logging، Scheduling و Retry رو ممکن می‌کنه.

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

> با جدا کردن Command Data از Handler، ساخت و ارسال Intent به اجرای Business Logic وابسته نمی‌مونه. Handler می‌تونه از Dependencyهای لازم استفاده کنه و Middlewareهای Cross-cutting روی Bus قرار بگیرن. Contract ورودی باید دقیق باشه.

**Example** در Nest CQRS، Controller CreateOrderCommand رو به CommandBus می‌ده و Handler مستقل مسئول Transaction و Repository هست.

**Follow-up** CQRS، CommandBus، Validation، Handler DI.

## 1186. Command — What makes a queued command safe to retry?

چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

> Command Queued باید Identity ثابت، Payload قابل Serialize و قرارداد Retry مشخص داشته باشه. برای جلوگیری از اثر تکراری، Idempotency رو در Handler و Persistence با Unique Constraint یا State Transition اتمیک پیاده می‌کنم.

**Example** SendInvoiceCommand دارای invoiceId و jobId هست. اگر Worker بعد از Send Crash شد، Provider Idempotency یا ثبت وضعیت قابل بازیابی مانع ارسال دوباره می‌شه.

**Follow-up** At-least-once delivery، retry، deduplication، Outbox و DLQ.

## 1187. Command — Can every command support undo?

آیا هر Command از Undo پشتیبانی می‌کند؟

> همه Commandها از نظر تجاری قابل Undo نیستن. بعضی Actionها Side Effect خارجی یا تغییر غیرقابل بازگشت دارن و باید Compensation جداگانه با Audit Trail تعریف بشه. Undo باید اثر عملیات رو بر اساس Invariantهای جاری اصلاح کنه.

**Example** برای پرداخت Settled، حذف Ledger Entry انجام نمی‌دم؛ RefundCommand جدا با تراکنش معکوس و شناسه جدید ثبت می‌کنم.

**Follow-up** Compensation، Saga، audit، irreversible side effects.

## 1188. Command — Command or event?

تفاوت Command و Event چیست؟

> Command بیان می‌کنه چه کاری باید انجام بشه و معمولاً مقصد یا Handler منطقی مشخص داره. Event واقعیتی رو اعلام می‌کنه که قبلاً رخ داده و می‌تونه چند Consumer داشته باشه. اسم و Payload باید این Intent رو منعکس کنن.

**Example** ChargePaymentCommand درخواست شارژ هست؛ PaymentCaptured Event نتیجه رخ‌داده رو اعلام می‌کنه تا Order و Invoice واکنش بدن.

**Follow-up** CQRS، Event-driven Architecture، imperative vs past-tense naming.

## 1189. Chain of Responsibility — How does a chain reduce coupling?

Chain of Responsibility چطور Coupling را کم می‌کند؟

> Chain of Responsibility درخواست رو از زنجیره Handlerهای مستقل عبور می‌ده. هر Handler تصمیم می‌گیره چه کاری انجام بده و در صورت نیاز به بعدی Delegate کنه. اضافه کردن Handler جدید بدون تغییر همه Consumerها ممکن می‌شه.

**Example** در پردازش Request، Authentication، Authorization و Rate Limit به شکل Handlerهای جدا قرار می‌گیرن و Policy شکست زنجیره مشخصه.

**Follow-up** Middleware، Pipeline، short-circuit، handler ordering.

**کلیدواژه‌ها** chain of responsibility pattern middleware chain

## 1190. Chain of Responsibility — How does ordering affect cost?

ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟

> ترتیب Chain روی Latency و امنیت اثر داره. بررسی کم‌هزینه و Reject زودهنگام قبل از کار گران مفیده، ولی Dependencyهای منطقی مثل Authentication قبل Authorization باید حفظ بشن. Logging و Error Handling مناسب دور Pipeline قرار می‌گیرن.

**Example** قبل از Query سنگین، Format ورودی و Token رو بررسی می‌کنم؛ مالکیت Resource پس از خواندن داده لازم چک می‌شه.

**Follow-up** Ordering، fail-fast، security boundary، profiling.

## 1191. Chain of Responsibility — Must every handler run?

آیا همه Handlerهای Chain باید اجرا شوند؟

> در Chain کلاسیک Handler می‌تونه Request رو Handle و جریان رو متوقف کنه یا به بعدی بده. در Pipeline بعضی Handlerها قبل/بعد لایه بعدی اجرا می‌شن. لازم نیست همه Handlerها همیشه اجرا بشن؛ قرارداد Chain رفتار Short-circuit رو تعیین می‌کنه.

**Example** AuthGuard نامعتبر Request رو رد می‌کنه و Handler Domain اجرا نمی‌شه؛ Logging متمرکز می‌تونه Failure رو ثبت کنه.

**Follow-up** Short-circuit، middleware next، Guard، error propagation.

## 1192. Chain of Responsibility — What is the default for unhandled authorization?

اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟

> برای Chain مربوط به Authorization اگر هیچ Policy مجوز صریح نداد، رفتار پیش‌فرض Deny هست. نتیجه unhandled نباید به اشتباه Permit تلقی بشه. Policyهای Public باید به‌صراحت تعریف بشن.

**Example** اگر Route جدید بدون Metadata مجوز ساخته شد، Guard سراسری درخواست رو رد می‌کنه مگر Route به‌عنوان Public ثبت شده باشه.

**Follow-up** Deny by default، fail closed، security policy، explicit allow.

## 1193. Chain of Responsibility — How do you debug a chain?

چطور Chain of Responsibility را اشکال‌زدایی کنیم؟

> برای Debug Chain اسم Handler، زمان اجرا و تصمیم عبور/رد رو با Correlation ID ثبت می‌کنم. اطلاعات حساس رو Redact می‌کنم و از Trace برای تشخیص اولین Handler مشکل‌دار استفاده می‌کنم.

**Example** در Request ناموفق Checkout، Trace نشون می‌ده RateLimiter 429 داده و اصلاً Payment Handler فراخوانی نشده.

**Follow-up** Observability، structured log، tracing، test handler order.

## 1194. Observer lifecycle — Who owns unsubscribe?

چه کسی مسئول Unsubscribe در Observer است؟

> مالک Lifecycle Subscription باید مشخص باشه. معمولاً Componentی که Listener رو ثبت می‌کنه مسئول نگه‌داری Reference و Unsubscribe در زمان Dispose/Disconnect هست. Subject بلندعمر می‌تونه Reference Consumer رو زنده نگه داره.

**Example** WebSocket Gateway برای هر Socket Listener ثبت و هنگام disconnect همون Function Reference رو با off حذف می‌کنه.

```js
const listener = event => socket.send(JSON.stringify(event));
bus.on('order.updated', listener);
socket.once('close', () => bus.off('order.updated', listener));
```

**Follow-up** EventEmitter.on/off، Closure، Memory Leak، lifecycle hooks.

## 1195. Observer lifecycle — Why can synchronous observers add latency?

چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

> اگر Observerها Synchronous اجرا بشن، Subject تا پایان همه Listenerها منتظر می‌مونه و Listener سنگین Latency Event اصلی رو بالا می‌بره. Async کردن Callback به‌تنهایی CPU Work رو از Thread اصلی جدا نمی‌کنه.

**Example** بعد OrderCreated، محاسبه گزارش سنگین رو در Listener مستقیم اجرا نمی‌کنم؛ Job Queue یا Worker مناسب استفاده می‌کنم.

**Follow-up** Event Loop، blocking listeners، async delivery، backpressure.

## 1196. Observer lifecycle — How do you isolate observer failures?

چطور خطای یک Observer را از بقیه جدا کنیم؟

> اگر یک Listener خطا بده، بسته به Implementation ممکنه بقیه Listenerها اجرا نشن یا Promise Rejection بدون مدیریت بمونه. Error Isolation و سیاست Retry هر Consumer رو تعریف می‌کنم. Event حساس بین سرویس‌ها باید Delivery قابل بازیابی داشته باشه.

**Example** Notification Failure نباید ثبت موفق Order رو Rollback کنه. Event بعد Commit با Outbox منتشر و Failure Consumer جدا Retry می‌شه.

**Follow-up** Error propagation، EventEmitter error، DLQ، outbox.

## 1197. Observer lifecycle — Why avoid hidden ordering dependencies?

چرا به ترتیب پنهان Observerها وابسته نباشیم؟

> Observerهای مستقل نباید به ترتیب ثبت یا سرعت Handler دیگری وابسته باشن، مگر قرارداد صریح Ordering داشته باشیم. وابستگی پنهان با اضافه کردن Subscriber جدید یا Async Delivery مشکل ایجاد می‌کنه.

**Example** InvoiceSubscriber منتظر PaymentCaptured Event می‌مونه، نه اینکه فرض کنه PaymentSubscriber زودتر از اون اجرا شده.

**Follow-up** Ordering guarantee، event dependency، orchestration، eventual consistency.

## 1198. Observer lifecycle — What is a one-shot listener?

One-shot Listener چیست؟

> One-shot Listener بعد از اولین Event مربوطه به شکل خودکار حذف می‌شه. برای انتظار یک مرحله Lifecycle مفیده، ولی اگر Event هیچ‌وقت رخ نده باید Timeout و Cleanup رو در نظر بگیرم.

**Example** برای Socket readiness از once('ready', handler) استفاده می‌کنم و هنگام close یا Deadline Listener اضافه رو پاک می‌کنم.

**Follow-up** EventEmitter.once، lifecycle، timeout، removeListener.

## 1199. Repository — What should a domain repository expose?

Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟

> Repository در Domain یک Abstraction برای Load و Save کردن Aggregate طبق زبان مدل تجاری فراهم می‌کنه و جزئیات Query/ORM رو پنهان می‌کنه. Contract باید نیاز Use Case رو بیان کنه و Transaction Boundary صریح باشه.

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

> Unit of Work مجموعه تغییرات چند Entity/Repository رو در یک مرز کاری هماهنگ می‌کنه و امکان Commit یا Rollback واحد می‌ده. ORMها ممکنه Mechanismهای متفاوتی داشته باشن؛ برای TypeORM با Transactional EntityManager همه Repositoryها باید Context مشترک استفاده کنن.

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

> Generic CRUD Wrapper وقتی فقط متدهای ORM رو بدون Abstraction مفید تکرار کنه، هزینه نگه‌داری اضافه می‌کنه و Intent Domain رو پنهان می‌کنه. برای Use Caseهای واقعی Repository Contract یا QueryService متناسب تعریف می‌کنم.

**Example** OrderRepository برای ذخیره Aggregate، OrdersReadService برای گزارش پیچیده و ORM مستقیم در Infrastructure استفاده می‌کنم.

**Follow-up** Repository vs DAO، CQRS، generic repository، YAGNI.

## 1202. Repository — Should reports load full aggregates?

آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

> Load کردن Aggregate کامل برای گزارش می‌تونه Memory، Serialization و Query Cost رو زیاد کنه. اگر فقط Projection Read-only لازم داریم Query Service یا Read Model مناسب‌تره و Invariantهای Write Aggregate همچنان در Domain حفظ می‌شن.

**Example** برای داشبورد تعداد سفارش و مجموع فروش از SQL GROUP BY و DTO ساده استفاده می‌کنم؛ Order Aggregate فقط هنگام تغییر وضعیت Load می‌شه.

**Follow-up** CQRS، projection، read model، query optimization.

## 1203. Repository — What is the Specification pattern?

Specification Pattern چیست؟

> Specification یک Predicate تجاری قابل ترکیب رو مدل می‌کنه تا Rule انتخاب یا اعتبارسنجی رو در Domain به‌صورت قابل استفاده مجدد داشته باشیم. برای Query DB باید مشخص کنیم Predicate قابل Translate به SQL هست یا نه و بارگذاری همه داده مناسب نیست.

**Example** EligibleForDiscountSpecification با شرط customerType و amount تعریف می‌شه و می‌تونم با شرط campaignActive ترکیبش کنم.

**Follow-up** Specification، predicate composition، Repository، query translation.

**کلیدواژه‌ها** specification pattern predicate

## 1204. Singleton — What does a process singleton guarantee?

Singleton در یک Process چه تضمینی می‌دهد؟

> Singleton در Node.js معمولاً یک Instance در Scope Container یا Module/Process تعریف‌شده داره. این تضمین به Process، Worker Thread یا Pod دیگر تعمیم پیدا نمی‌کنه و ثبت جدا در Container هم Instance جدا می‌سازه.

**Example** ApiConfigService یک Singleton در Nest Context هست، اما سه Pod سه Instance مستقل دارن. برای Job یکتا به Coordination مشترک نیاز داریم.

**Follow-up** Singleton Scope، DI Lifecycle، cluster، distributed coordination.

**کلیدواژه‌ها** singleton pattern process singleton scope

## 1205. Singleton — Why avoid request data in singleton fields?

چرا داده Request را در فیلد Singleton نگه نداریم؟

> Singleton بین Requestهای همزمان Reuse می‌شه و State mutable وابسته به کاربر می‌تونه بین Requestها مخلوط بشه، حتی روی یک Main Thread چون await اجازه Interleaving می‌ده. Request Data رو Local Variable، parameter یا Context مناسب نگه می‌دارم.

**Example** اگر OrdersService فیلد currentUser داشته باشه و بعد await DB مقدار تغییر کنه، User اشتباه مصرف می‌شه. userId رو صریح به متد پاس می‌دم.

**Follow-up** Race condition، Request Scope، AsyncLocalStorage، stateless services.

## 1206. Singleton — Why prefer container-managed lifetime?

چرا طول عمر Singleton را به DI Container بسپاریم؟

> Container-managed Lifetime ساخت، Scope، Dependency Resolution و Lifecycle Cleanup رو متمرکز می‌کنه و Test Override رو ساده‌تر می‌کنه. Singleton دستی با static global می‌تونه Dependency پنهان و مشکل Test Isolation داشته باشه.

**Example** DatabaseClient رو به‌عنوان Provider در Nest ثبت می‌کنم و onModuleDestroy برای Connectionهای تحت مالکیت تعریف می‌کنم.

**Follow-up** DI، IoC، Scope.DEFAULT، custom providers، teardown.

## 1207. Singleton — How do you enforce cluster-wide uniqueness?

چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟

> برای یکتایی در Cluster یا بین Podها باید Coordination در Storage یا سیستم مستقل داشته باشم. Unique Constraint، Leader Election، Lease با Fencing یا Queue Claim متناسب با مسئله استفاده می‌شه. Singleton داخل Process کافی نیست.

**Example** Job گزارش روزانه با scheduling key یکتا در DB ثبت می‌شه. چند Worker می‌تونن Race کنن اما فقط Claim معتبر Job رو پردازش می‌کنه.

**Follow-up** Distributed Lock، fencing token، idempotency، leader election.

## 1208. Singleton — When is sharing a client appropriate?

چه زمانی به اشتراک گذاشتن Client مناسب است؟

> Sharing یک Client زمانی خوبه که Library برای استفاده Concurrent طراحی شده و Connection Pool/Lifecycle رو مدیریت کنه. State مخصوص Request نباید روی Client مشترک تغییر کنه. برای Resource محدود باید Pool Size و Shutdown مشخص باشه.

**Example** PrismaClient یا DB Pool رو معمولاً یک Provider مشترک به ازای Process نگه می‌دارم، نه اینکه برای هر HTTP Request Connection Pool جدید بسازم.

**Follow-up** Connection Pool، lifecycle، concurrent safety، resource budget.

## 1209. Template Method — What does the template fix?

در Template Method چه بخش‌هایی ثابت می‌مانند؟

> Template Method اسکلت Algorithm و ترتیب مراحل ثابت رو در یک Base Operation نگه می‌داره و به Hookهای تعریف‌شده اجازه تغییر جزئیات می‌ده. در پیاده‌سازی کلاسیک از Inheritance استفاده می‌شه، ولی Composition هم می‌تونه ساختار مشابه بده.

**Example** ImportJob مراحل read، validate، persist و report رو ثابت اجرا می‌کنه و CsvImportJob و JsonImportJob جزئیات parse رو متفاوت دارن.

**Follow-up** Template Method، Hook، Factory Method، Pipeline.

**کلیدواژه‌ها** template method pattern hook

## 1210. Template Method — Which operations should vary?

کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟

> فقط Operationهایی باید قابل Override باشن که Variation مشخص و Contract روشن دارن. مراحل مربوط به Invariant، Authorization یا Cleanup بهتره ثابت یا تحت کنترل Base Algorithm بمونن. Hookها رو با تست مشترک اعتبارسنجی می‌کنم.

**Example** در ImportJob فرمت parse تغییر می‌کنه ولی سقف حجم، Validation، Transaction Boundary و reporting استاندارد حفظ می‌شن.

**Follow-up** Hook methods، LSP، invariant، extensibility.

## 1211. Template Method — Why prefer composition over a deep hierarchy?

چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

> Hierarchy عمیق Inheritance باعث Coupling به Base Implementation و رفتارهای Overrideشده از چند سطح می‌شه و Test/Refactor رو سخت می‌کنه. اگر Variation به شکل مستقل قابل ترکیب باشه از Composition یا Strategy استفاده می‌کنم.

**Example** ImportService به Parser، Validator و BatchWriter وابسته‌ست؛ لازم نیست برای هر ترکیب CSV و JSON و Database subclass جدید بسازم.

**Follow-up** Composition over inheritance، Template Method، Strategy، DI.

## 1212. Template Method — When is a pipeline clearer?

چه زمانی Pipeline از Template Method خواناتر است؟

> Pipeline زمانی مناسب‌تره که هر Stage ورودی/خروجی مشخص داشته باشه و بتونه مستقل تست یا جایگزین بشه. Template Method برای اسکلت ثابت با تعداد Hook محدود مفیده. Pipeline برای جریان داده و Transformationهای قابل ترکیب خواناتر می‌شه.

**Example** در CSV Import، Parse Stream به Normalize، Validate و BatchPersist وصل می‌شه. هر Stage می‌تونه Backpressure و Error Contract مشخص داشته باشه.

**Follow-up** Pipeline، Chain of Responsibility، streams، stages.

## 1213. Template Method — How do you report partial import failures?

چطور خطاهای جزئی واردات فایل را گزارش کنیم؟

> برای Partial Failure ابتدا مشخص می‌کنم Import باید Atomic باشه یا رکوردهای سالم جدا Commit بشن. در مدل جزئی، شناسه/شماره سطر، Error Code و وضعیت موفق/ردشده رو ثبت و Retry قابل بازیابی تعریف می‌کنم.

**Example** از ۱۰۰ هزار سطر، ۲۵ سطر نامعتبر در Error Report قرار می‌گیرن و رکوردهای سالم با Batch Transaction ثبت می‌شن. Retry سطر با Key مشخص Duplicate نمی‌سازه.

**Follow-up** Batch processing، DLQ، idempotency، savepoint، error reporting.

## 1214. Module API — Why define a public entry point?

چرا Public Entry Point برای ماژول تعریف کنیم؟

> Public Entry Point مشخص می‌کنه کد بیرونی از چه Interfaceها و Use Caseهایی اجازه وابستگی داره. این Boundary Internal Implementation و مسیرهای فایل رو از Consumer پنهان می‌کنه و Refactor Module رو کم‌ریسک‌تر می‌کنه.

**Example** OrdersModule فقط OrdersFacade و Contractهای عمومی رو Export می‌کنه. Module پرداخت مستقیماً orders/repositories/order.repository رو Import نمی‌کنه.

**Follow-up** Module API، exports، encapsulation، dependency direction.

## 1215. Module API — How do barrel files create cycles?

Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

> Barrel File مثل index.ts ممکنه تمام Exportهای Module رو وارد Dependency Graph کنه. اگر یکی از فایل‌ها همون Barrel یا Module مقصد رو Import کنه Circular Import ایجاد می‌شه و در Runtime ممکنه Metadata یا Export قبل Initialization ناقص باشه.

**Example** orders/index.ts، OrdersModule و OrdersService رو Export می‌کنه؛ OrdersService از همون index Contract رو Import می‌کنه. Import مستقیم Contract یا استخراج فایل public types رو بررسی می‌کنم.

**Follow-up** Circular Dependency، ESM/CJS initialization، Nest forwardRef، module boundary.

## 1216. Module API — What is dependency direction enforcement?

چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

> Dependency Direction رو با قواعد Architecture مشخص می‌کنم؛ مثلاً Domain به Infrastructure وابسته نشه، Application به Portهای Domain/خودش وابسته باشه و Adapterها بیرونی قرار بگیرن. ابزار Lint و Graph Test جلوی Import غیرمجاز رو می‌گیره.

**Example** در Monorepo، Nx module boundaries یا eslint import/no-restricted-paths اجازه Import Entity داخلی Payment به Orders رو محدود می‌کنه.

**Follow-up** Dependency Rule، Clean Architecture، ArchUnit-like checks، Coupling.

## 1217. Module API — When should a shared module be split?

چه زمانی Shared Module را تقسیم کنیم؟

> Shared Module زمانی باید تقسیم بشه که Componentهای نامرتبط، Ownership نامشخص یا Dependencyهای سنگین رو به مصرف‌کننده‌ها تحمیل کنه. Commonها رو به Moduleهای Cohesive با Contract کوچک تقسیم می‌کنم و Shared Domain Model بی‌مرز نمی‌سازم.

**Example** CommonModule شامل Email، PDF، Auth و Database بود؛ اون رو به Notification، Document و Auth Module مستقل تقسیم می‌کنم تا Orders فقط مورد نیازش رو Import کنه.

**Follow-up** Cohesion، Shared Kernel، circular dependency، module exports.

## 1218. Module API — How do you detect a god service?

چطور یک God Service را تشخیص دهیم؟

> God Service معمولاً Constructor با Dependency زیاد، متدهای حوزه‌های مختلف و تغییرات مکرر از چند Feature مستقل داره. از Trace تغییرات، Unit Test پیچیده و Boundaryهای Domain برای تشخیص استفاده می‌کنم. Refactor رو مرحله‌ای و با تست انجام می‌دم.

**Example** UserService ۳۰ متد برای Login، Profile، Permission و Subscription داره. AuthUseCase، ProfileService و SubscriptionModule رو جدا و Public API قبلی رو تدریجاً هدایت می‌کنم.

**Follow-up** SRP، decomposition، Facade، DDD و incremental refactoring.

**کلیدواژه‌ها** god service god object low cohesion

## 1834. What is a Design Pattern and why do we use it?

Design Pattern چیست و چه زمانی در پروژه از آن استفاده می‌کنیم؟

> Design Pattern به یک راهکار طراحی شناخته‌شده برای مسئله‌ای می‌گیم که در نرم‌افزارهای مختلف تکرار می‌شه. Pattern معمولاً مشخص می‌کنه مسئولیت‌ها و رابطه بین Componentها چطور طراحی بشن تا تغییرات آینده راحت‌تر مدیریت بشن. مثلاً ممکنه منطق ثبت سفارش ثابت باشه ولی سرویس پرداخت مرتب تغییر کنه. با دیدن این نوع Variation می‌تونم Contract مشترک و Strategy مناسب تعریف کنم. انتخاب Pattern باید بر اساس نیاز واقعی و میزان Coupling انجام بشه، چون هر Interface و Layer اضافه هزینه نگه‌داری داره.

**Example** اگر در Checkout برای اضافه کردن هر بانک ده نقطه از سیستم رو تغییر می‌دم، ساختار Gateway و انتخاب Provider رو بازطراحی می‌کنم. اگر یک عملیات ساده و ثابت دارم، Function مستقیم ممکنه کافی باشه.

**Follow-up** Design Principle، Architecture Pattern، Anti-pattern، GoF، Overengineering و YAGNI.

**کلیدواژه‌ها** design pattern GoF pattern architecture pattern الگوی طراحی

## 1835. What is SOLID and what problem does it solve?

SOLID چیست و پنج اصل آن چه مشکلی را حل می‌کنند؟

> SOLID پنج اصل طراحی Object-oriented هست که کمک می‌کنه تغییر یک بخش از سیستم کمترین اثر ناخواسته رو روی بخش‌های دیگه داشته باشه. Single Responsibility Principle دلیل تغییر یک Component رو محدود می‌کنه، Open/Closed Principle توسعه رفتار رو ساده‌تر می‌کنه، Liskov Substitution Principle قرارداد جایگزینی Implementation رو حفظ می‌کنه، Interface Segregation Principle وابستگی Client به Methodهای اضافی رو کم می‌کنه و Dependency Inversion Principle جهت Dependencyها رو به سمت Abstraction می‌بره. در عمل این اصول به Testability و مستقل‌تر شدن Moduleها کمک می‌کنن.

**Example** در سیستم پرداخت، محاسبه مبلغ از ارسال اعلان جداست، Gateway جدید بدون گسترش شرط‌های Checkout ثبت می‌شه، هر Gateway قرارداد پرداخت رو حفظ می‌کنه، Refund Interface جدا داره و CheckoutService از Abstraction پرداخت استفاده می‌کنه.

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Cohesion.

**کلیدواژه‌ها** SOLID principles SRP OCP LSP ISP DIP سالید تعریف اصول

## 1836. What is the Single Responsibility Principle (SRP)?

Single Responsibility Principle یا SRP چیست؟

> SRP می‌گه یک Module یا Class باید مسئولیت منسجم و دلیل مشخصی برای تغییر داشته باشه. وقتی چند گروه با نیازهای مستقل مجبور باشن یک Service رو تغییر بدن، احتمال Coupling و Regression بیشتر می‌شه. معیار تعداد Method یا تعداد خط‌های کد نیست؛ ممکنه چند Method همگی برای حفظ یک Invariant تجاری لازم باشن. قبل از Split کردن، بررسی می‌کنم چه تغییراتی معمولاً با هم اتفاق می‌افتن و چه Dependencyهایی به Context متفاوت تعلق دارن.

**Example** در InvoiceService، محاسبه مالیات با تغییر قانون مالی عوض می‌شه، قالب PDF با نیاز گزارش و ارسال ایمیل با Provider ارتباطی. Calculator، Renderer و Gateway رو جدا می‌کنم و CreateInvoiceUseCase ترتیب کار رو مشخص می‌کنه.

**Follow-up** Cohesion، Separation of Concerns، Application Service، God Service و Aggregate.

**کلیدواژه‌ها** SRP single responsibility principle دلیل تغییر مسئولیت واحد

## 1837. What is the Open/Closed Principle (OCP)?

Open/Closed Principle یا OCP چیست و چگونه در Backend رعایت می‌شود؟

> OCP یعنی طراحی یک Component به شکلی باشه که برای Variation مشخص و تکرارشونده، بتونم Behavior تازه‌ای اضافه کنم بدون اینکه هر بار منطق باثبات اصلی رو بازنویسی کنم. معمولاً با Contract، Polymorphism، Strategy یا Registry این کار رو انجام می‌دم. اگر خود Requirement اصلی عوض بشه یا Bug داشته باشیم، طبیعتاً کد اصلی باید تغییر کنه. ارزش OCP جایی بیشتره که Extensionهای متعددی از یک رفتار داریم.

**Example** سیستم تخفیف ابتدا RegularDiscount و VipDiscount داره. بعد از تعریف DiscountPolicy، اضافه کردن CampaignDiscount به معنی ثبت یک Implementation جدیده و CheckoutService همچنان فقط Policy رو اجرا می‌کنه.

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

> LSP می‌گه هر Implementation از یک Base Type باید در جایی که Base Type انتظار می‌ره قابل استفاده باشه و Behavior قراردادی Caller رو خراب نکنه. فقط اینکه TypeScript کلاس رو implements قبول کنه کافی نیست. باید Precondition، Postcondition، Invariant و قرارداد خطا سازگار باشن. اگر Caller برای charge با ورودی معتبر انتظار نتیجه‌ای با transactionId داره، پیاده‌سازی جدید نباید برای همون ورودی بدون دلیل قراردادی نتیجه ناقص بده. برای اثبات این رفتار معمولاً Contract Test مشترک بین Implementationها می‌ذارم.

**Example** اگر RefundGateway تضمین refund معتبر داره، درگاه بدون Refund نباید این Interface رو صوری پیاده‌سازی کنه و همیشه UnsupportedError بده. فقط Capabilityهایی رو ارائه می‌کنم که واقعاً پشتیبانی می‌شن.

**Follow-up** Behavioral Subtyping، Precondition، Postcondition، ISP، Contract Testing و Exception Contract.

**کلیدواژه‌ها** LSP liskov substitution principle substitutability جایگزینی

## 1839. What is the Interface Segregation Principle (ISP)?

Interface Segregation Principle یا ISP چیست و چه مزیتی دارد؟

> ISP می‌گه یک Client باید فقط به Contractهایی وابسته باشه که واقعاً بهشون نیاز داره. Interface خیلی بزرگ باعث می‌شه حتی Componentهای ساده Methodهای نامرتبط رو پیاده‌سازی یا Mock کنن، و تغییر یک قابلیت همه Clientها رو درگیر Refactor کنه. Interfaceها رو بر اساس Capability و نیاز Use Case طراحی می‌کنم. یک Class می‌تونه چند Interface کوچک و منسجم رو همزمان پیاده‌سازی کنه.

**Example** CheckoutService فقط به ChargeGateway نیاز داره و RefundService به RefundGateway. بانک ممکنه هر دو Capability رو داشته باشه، اما یک درگاه کارت هدیه ممکنه فقط Charge رو پشتیبانی کنه.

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

> DIP می‌گه ماژول‌های High-level که Policy یا منطق تجاری رو دارن و ماژول‌های Low-level که جزئیات Infrastructure رو پیاده می‌کنن، هر دو باید به Abstraction وابسته باشن. اگر Checkout مستقیماً SDK بانک رو Import کنه، تغییر SDK روی منطق سفارش اثر می‌ذاره. Contract موردنیاز رو در لایه Application تعریف می‌کنم و Adapter بانک اون Contract رو پیاده‌سازی می‌کنه. Container در Runtime Implementation مناسب رو تأمین می‌کنه. این طراحی باعث می‌شه جهت وابستگی Source Code از Infrastructure به سمت Contract داخلی برگرده.

**Example** CheckoutService به PaymentGateway وابسته‌ست. MellatAdapter پیاده‌سازی Infrastructure و MockGateway پیاده‌سازی Test هست. در NestJS یک Symbol Token رو به یکی از این Providerها متصل می‌کنم. DI تأمین Instance رو انجام می‌ده و DIP جهت Coupling رو مشخص می‌کنه.

**Follow-up** Dependency Injection، IoC، Composition Root، Ports and Adapters و Dependency Rule.

**کلیدواژه‌ها** DIP dependency inversion principle dependency direction high level low level abstraction

## 1841. What is Coupling in software design?

Coupling چیست و Tight Coupling چه مشکلی ایجاد می‌کند؟

> Coupling میزان وابستگی بین Componentهاست. اگر تغییر Interface، Schema یا نحوه کار یک Service باعث تغییر گسترده Serviceهای دیگه بشه، Coupling بالاست. تلاش می‌کنم وابستگی‌ها رو به Contract باثبات و داده موردنیاز محدود کنم. همه Dependencyها بد نیستن؛ مثلاً ارتباط Order با Inventory ذاتاً بخشی از Use Case هست. مسئله اینه که از جزئیات داخلی همدیگه آگاه نباشن و مستقل‌تر قابل تغییر و تست باشن.

**Example** اگر OrdersService مستقیماً Entity، Table و Repository داخلی Inventory رو Import کنه و رو Schema اون Query بزنه، تغییر ساختار انبار فروش رو هم خراب می‌کنه. با تعریف reserve و release در Public API انبار، وابستگی به رفتار مشخص محدود می‌شه.

**Follow-up** Tight/Loose Coupling، Abstraction، Module Boundary، DIP و Temporal Coupling.

**کلیدواژه‌ها** coupling tight coupling loose coupling وابستگی بین کامپوننت

## 1842. What is Cohesion and how does it relate to Coupling?

Cohesion چیست و تفاوت Cohesion و Coupling چیست؟

> Cohesion میزان ارتباط و انسجام رفتارهای داخل یک Component هست. در Class یا Module با High Cohesion، رفتارها حول یک مسئولیت یا Domain مشخص شکل گرفتن و معمولاً با هم تغییر می‌کنن. Coupling رابطه بین Componentهای جدا رو بررسی می‌کنه. هدف رایج من High Cohesion و Low Coupling هست، یعنی داخل Module رفتار منسجم داشته باشه و بیرون از اون به Contract محدود وابسته بشن.

**Example** در Order Aggregate، افزودن Item، محاسبه مبلغ و اعمال محدودیت سفارش به هم مربوطن. تولید PDF و ارسال SMS رو از اون جدا می‌کنم، چون مسئولیت متفاوتی دارن. NotificationModule هم فقط Event لازم رو دریافت می‌کنه.

**Follow-up** SRP، Domain Boundary، Aggregate، God Service و Change Coupling.

**کلیدواژه‌ها** cohesion high cohesion low cohesion coupling انسجام

## 1843. How do Abstraction and Encapsulation differ?

تفاوت Abstraction و Encapsulation در طراحی نرم‌افزار چیست؟

> Abstraction یعنی Contract یا مدل ساده‌ای از رفتار موردنیاز به Caller ارائه بدم و جزئیات غیرضروری رو ازش پنهان کنم. Encapsulation یعنی State و Implementation داخلی یک Component در مرز مشخص مدیریت بشن و تغییرات فقط از طریق رفتارهای معتبر صورت بگیرن. Abstraction کمک می‌کنه وابستگی‌ها به رفتار مشترک شکل بگیرن و Encapsulation کمک می‌کنه Invariant داخلی از بین نره. هر دو به کاهش Coupling کمک می‌کنن ولی روی جنبه‌های متفاوتی از طراحی تمرکز دارن.

**Example** PaymentGateway یک Abstraction برای پرداخت هست. در Order، items و status رو به صورت کنترل‌شده با addItem و markPaid تغییر می‌دم تا هر Caller نتونه مستقیم وضعیت سفارش رو به مقدار نامعتبر تغییر بده.

**Follow-up** Interface، Information Hiding، Aggregate Invariant، DIP و Access Modifiers.

**کلیدواژه‌ها** abstraction encapsulation information hiding implementation

## 1844. Why do engineers favor Composition over Inheritance?

Composition over Inheritance چیست و چه زمانی Composition انتخاب بهتری است؟

> Inheritance یک رابطه Subtype ایجاد می‌کنه و Subclass به Contract و تا حدی رفتار Base Class وابسته می‌شه. اگر چند محور مستقل تغییر داشته باشم، Hierarchy می‌تونه تعداد Classهای زیادی تولید کنه. در Composition، Componentهای کوچک رو کنار هم قرار می‌دم و Behavior موردنیاز رو Delegate می‌کنم. این باعث می‌شه ترکیب Implementationها و تست مستقل راحت‌تر بشه. اگر یک رابطه Subtype واقعی و Contract باثبات دارم، Inheritance هم می‌تونه طراحی مناسبی باشه.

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

> DRY یعنی دانش یا قانون واحد سیستم رو در چند نقطه مستقل تکرار نکنم، چون تغییر همزمان همه نسخه‌ها خطاپذیره. KISS بر ساده نگه داشتن طراحی تا حد نیاز مسئله تأکید داره. YAGNI می‌گه برای قابلیت فرضی آینده پیچیدگی اضافه نسازیم. گاهی دو قطعه کد ظاهراً مشابه قراره مستقل تغییر کنن؛ یکی کردن اون‌ها با Abstraction اشتباه ممکنه Coupling ایجاد کنه. بنابراین اول مسئله و مسیر تغییر رو می‌فهمم و بعد تصمیم به Reuse می‌گیرم.

**Example** قانون محاسبه Tax در سه Endpoint تکرار شده و باید در TaxCalculator مشترک قرار بگیره. اما Validation User و Invoice فقط به طور اتفاقی مشابه‌ن؛ ساخت یک GenericValidationEngine بزرگ برای هر دو شاید آینده هر Domain رو محدود کنه.

**Follow-up** Overengineering، Wrong Abstraction، WET، Refactoring و SOLID.

**کلیدواژه‌ها** DRY KISS YAGNI overengineering wrong abstraction

## 1846. How do Creational, Structural and Behavioral design patterns differ?

تفاوت Creational، Structural و Behavioral Design Patterns چیست؟

> این سه دسته Patternها رو بر اساس نوع مسئله‌ای که حل می‌کنن طبقه‌بندی می‌کنن. Creational روی نحوه ایجاد Object و انتخاب Implementation تمرکز داره، مثل Factory Method و Builder. Structural به ترکیب Class یا Object و Interfaceها مربوطه، مثل Adapter و Decorator. Behavioral نحوه توزیع مسئولیت، انتخاب Algorithm و ارتباط Objectها رو مشخص می‌کنه، مثل Strategy، Observer و State. در یک Use Case ممکنه از هر سه دسته همزمان استفاده کنم.

**Example** در Checkout، Factory یک Gateway مناسب ایجاد می‌کنه، Adapter قرارداد بانک رو تبدیل می‌کنه و Strategy سیاست محاسبه هزینه پرداخت رو عوض می‌کنه. طبقه‌بندی کمک می‌کنه هدف هر Pattern رو بهتر تشخیص بدم.

**Follow-up** GoF، Factory Method، Adapter، Composite، Observer و Strategy.

**کلیدواژه‌ها** creational structural behavioral design pattern GoF categories

## 1847. What is the Singleton design pattern?

Singleton Design Pattern چیست و در Node.js چه محدودیتی دارد؟

> Singleton الگویی برای کنترل تعداد Instanceهاست که در Scope تعریف‌شده یک Instance مشترک از یک Component فراهم می‌کنه. برای Config ثابت، Client دارای Pool یا Component بدون State مخصوص Request می‌تونه کاربردی باشه. در NestJS معمولاً Container این Lifecycle رو با Scope.DEFAULT مدیریت می‌کنه و نیاز به متغیر global یا static Singleton دستی ندارم. باید توجه کنم در چند Process، Worker یا Pod، Singleton هر Context مستقله؛ برای یکتایی سراسری به Coordination خارجی نیاز داریم.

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

> Simple Factory تصمیم ایجاد یا انتخاب Object رو در یک نقطه متمرکز می‌کنه. به جای اینکه هر Caller اسم Classهای Concrete، Constructor و Configهای متفاوت رو بدونه، ورودی مشخص مثل نوع Provider رو به Factory می‌ده و نتیجه رو از طریق Abstraction دریافت می‌کنه. این شکل ساده Factory لزوماً همان Factory Method کلاسیک GoF نیست. اگر تعداد Implementationها زیاد بشه و مدام تغییر کنه، به جای switch بزرگ می‌تونم Registry یا DI Configuration داشته باشم.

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

> Factory Method الگویی برای جداسازی نحوه ساخت Product از منطق استفاده از اون هست. در مدل کلاسیک، Base Creator یک متد ساخت تعریف می‌کنه و Subclass مشخص می‌کنه چه نوع Productی برگرده. Base Creator می‌تونه الگوریتم مشترک رو اجرا کنه بدون اینکه Implementation نهایی رو بشناسه. Simple Factory معمولاً یک نقطه انتخاب بر اساس ورودی داره، اما Factory Method یک Extension Point برای Creation فراهم می‌کنه. در TypeScript می‌تونم Variation رو با Composition و Factory Function هم مدل کنم.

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

> Abstract Factory برای ایجاد مجموعه‌ای از Objectهای مرتبط و سازگار با هم استفاده می‌شه. Caller فقط یک Factory Contract رو می‌شناسه و می‌تونه Productهای لازم رو از اون بگیره. وقتی Provider عوض می‌شه، تمام Productهای مرتبط با هم عوض می‌شن. Factory Method معمولاً Variation تولید یک Product رو مدیریت می‌کنه، در حالی که Abstract Factory یک Product Family رو پوشش می‌ده. اضافه کردن خانواده جدید ساده‌تر می‌شه ولی افزودن نوع Product جدید به همه Factoryها تغییر ایجاد می‌کنه.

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

> Builder وقتی مفیده که ساخت Object چند مرحله، تعداد زیادی Option اختیاری یا Validation وابسته به چند Field داشته باشه. به‌جای Constructor طولانی با پارامترهای مبهم، اطلاعات رو با Methodهای مشخص یا API مرحله‌ای تنظیم می‌کنم و در build خروجی نهایی رو می‌سازم. Cross-field Validation در build انجام می‌شه و Product باید بعد ساخت معتبر باشه. برای Object ساده با چند Field، Options Object می‌تونه از Builder خواناتر باشه.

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

> Prototype Pattern به ما اجازه می‌ده Object جدید رو با Clone کردن نمونه از قبل ساخته‌شده ایجاد کنیم. وقتی ساخت اولیه Object پرهزینه‌ست یا Configurationهای مشابه زیادی داریم، کپی کردن الگوی معتبر می‌تونه مناسب باشه. مسئولیت Clone باید مشخص باشه، چون Shallow Copy ممکنه State mutable داخلی رو مشترک نگه داره. Prototype Chain در JavaScript سازوکار Inheritance و Property Lookup زبان هست و الزاماً ربطی به Prototype Pattern نداره.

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

> Adapter برای سازگار کردن دو Contract متفاوت کاربرد داره. وقتی API یا SDK خارجی Interface موردنیاز Domain رو پشتیبانی نمی‌کنه، به‌جای پخش کردن جزئیات اون در کل Application یک Adapter می‌نویسم که Mapping ورودی، خروجی و خطای خارجی رو انجام بده. این باعث می‌شه تغییر Provider یا نسخه API اثر کمتری روی منطق تجاری داشته باشه. Adapter باید واحد پول، نوع داده و معنای خطا رو دقیق تبدیل کنه و Invariantهای تجاری داخل Domain باقی بمونن.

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

> Facade یک Interface سطح بالاتر روی چند Component یا Subsystem قرار می‌ده تا Caller برای یک Use Case درگیر جزئیات هماهنگی اون‌ها نشه. در پشت Facade اجزا همچنان مسئولیت‌های مستقل خودشون رو دارن. من از Facade برای کوچک کردن Public API و کاهش Coupling مصرف‌کننده با ساختار داخلی استفاده می‌کنم. اگر همه Business Logic پروژه وارد یک Facade بشه، خودش تبدیل به God Service می‌شه و Boundary قبلی بی‌اثر خواهد شد.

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

> Decorator یک Object رو با Wrapperی احاطه می‌کنه که همون Contract رو ارائه می‌ده. Wrapper می‌تونه قبل یا بعد از Delegate کردن رفتار جدید مثل Logging، Metrics، Cache یا Retry اضافه کنه. چون Client به Interface مشترک وابسته‌ست، می‌شه چند Decorator رو متناسب با نیاز ترکیب کرد. ترتیب Wrapperها و حفظ نتیجه و Error Contract اهمیت داره؛ مثلاً Retry می‌تونه اثر جانبی یک عملیات رو چند بار اجرا کنه، پس برای Payment احتیاج به Idempotency داریم.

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

> Proxy یک Object واسطه فراهم می‌کنه که دسترسی به Target اصلی رو از طریق Contract مشابه مدیریت می‌کنه. Protection Proxy برای کنترل دسترسی، Virtual Proxy برای Lazy Initialization و Remote Proxy برای ارتباط با Component خارج Process کاربرد دارن. Cache Proxy هم می‌تونه نتیجه Read رو Cache کنه، با حفظ Consistency قراردادی. تمرکز Proxy روی نحوه دسترسی و نمایندگی Target هست. JavaScript Proxy یک قابلیت زبان برای Intercept کردن عملیات Objectه که می‌تونم باهاش بعضی پیاده‌سازی‌های این Pattern رو بسازم.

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

> Bridge برای مسئله‌ای مفیده که دو محور مستقل تغییر داریم؛ مثلاً نوع درخواست تجاری و Platform اجرای اون. به‌جای ساخت Subclass برای تمام ترکیب‌های ممکن، Abstraction رو از Implementation جدا و با Composition به هم متصل می‌کنم. به این شکل هر سمت مستقل از سمت دیگه توسعه پیدا می‌کنه. اگر فقط یک محور ساده Variation دارم، Strategy یا Interface ساده شاید کافی باشه. Bridge زمانی ارزشش رو بیشتر نشون می‌ده که دو خانواده واقعاً مستقل رشد کنن.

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

> Composite برای مدل کردن ساختارهای Tree مناسبه که هم عنصر ساده و هم گروهی از عنصرها باید از Contract مشترکی پشتیبانی کنن. Leaf رفتار نهایی رو انجام می‌ده و Composite عملیات رو به Childها Delegate و نتیجه رو ترکیب می‌کنه. Caller می‌تونه با یک Node منفرد یا یک Subtree به شکل یکسان کار کنه. برای Tree بزرگ باید عمق Recursion، Cycle و هزینه پیمایش رو کنترل کنم.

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

> Flyweight در شرایطی کاربرد داره که تعداد زیادی Object داده مشترک و تکراری دارن. بخش ثابت و قابل اشتراک یا Intrinsic State رو در یک Object مشترک نگه می‌دارم و داده مخصوص هر Instance یا Extrinsic State رو جدا منتقل می‌کنم. به این ترتیب لازم نیست هزاران بار داده سنگین یکسان Allocation بشه. Shared State باید Immutable یا کنترل‌شده باشه. Cache مربوط به Flyweight هم باید Key و Lifetime مشخص داشته باشه تا خودش عامل Memory Leak نشه.

**Example** در سیستم تولید گزارش، هزاران رکورد ممکنه از یک Template ثابت شامل ستون‌ها و فرمت‌ها استفاده کنن. Template رو برای هر نوع یک بار نگه می‌دارم و مقدار واقعی رکورد رو هنگام Render پاس می‌دم. برای Templateهای Dynamic یک Cache محدود لازم دارم.

**Follow-up** Intrinsic/Extrinsic State، Immutable Object، Cache، Object Pool و Memory Profiling.

**کلیدواژه‌ها** flyweight design pattern intrinsic extrinsic state shared immutable memory

## 1860. What is the Strategy design pattern?

Strategy Design Pattern چیست و چه زمانی به‌جای if و switch مناسب است؟

> Strategy برای حالتی مناسبه که یک عملیات مشخص داریم ولی چند Algorithm یا Policy مستقل می‌تونن اون رو انجام بدن. هر Behavior رو پشت یک Contract مشترک می‌ذارم و Context فقط با اون Contract کار می‌کنه. انتخاب Strategy می‌تونه با Caller، DI یا Registry بر اساس اطلاعات درخواست انجام بشه. اگر Variant جدید اضافه بشه، منطق اصلی استفاده‌کننده کمتر تغییر می‌کنه. وقتی تعداد حالت‌ها کم و ثابت و رفتار ساده‌ست، switch هم می‌تونه خوانا و کافی باشه.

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

> در State Pattern، Behavior یک Object بر اساس وضعیت داخلی فعلیش تغییر می‌کنه. می‌تونم هر State رو با Implementation مستقل مدل کنم تا شرط‌های پراکنده مربوط به status متمرکز بشن. State Machine مدل وضعیت‌ها و Transitionهای مجاز رو تعریف می‌کنه و State Pattern یکی از راه‌های پیاده‌سازی رفتار وابسته به State هست. برای Workflow ساده، Transition Table یا Enum به همراه Guard کافی می‌تونه باشه. اگر تغییر State همزمان انجام می‌شه، DB باید Transition رو اتمیک کنترل کنه.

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

> Observer یک رابطه یک‌به‌چند بین Subject و Observerها فراهم می‌کنه. Observerها علاقه خودشون به یک تغییر رو ثبت می‌کنن و هنگام رخ دادن Event، Subject اطلاع‌رسانی می‌کنه. به این شکل Subject لازم نیست منطق هر واکنش رو در خودش پیاده‌سازی کنه. در پیاده‌سازی‌های داخل Process ممکنه Handlerها Synchronous باشن، پس Lifecycle ثبت و حذف Listener، مدیریت خطا و کار سنگین داخل Handler مهمه. ارسال Event در حافظه هم تحویل Durable بین سرویس‌ها رو تضمین نمی‌کنه.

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

> در Pub/Sub، Publisher پیام یا Event رو روی Topic، Subject یا Exchange منتشر می‌کنه و Subscriberها از طریق یک واسط به جریان مربوطه متصل می‌شن. Publisher معمولاً نیازی به شناخت تعداد یا هویت Consumerها نداره. Observer ساده معمولاً Subject فهرست Listenerها رو مستقیماً مدیریت می‌کنه. Pub/Sub می‌تونه داخل Process یا از طریق Broker توزیع‌شده اجرا بشه؛ Durability، Delivery Guarantee و Ordering به نوع Implementation بستگی دارن.

**Example** OrderService بعد از Commit رویداد OrderCreated رو از Outbox منتشر می‌کنه و NotificationService و AnalyticsService مستقل مصرف می‌کنن. اگر یکی Down باشه، Broker با تنظیم مناسب پیام رو نگه می‌داره و Consumer Idempotent دوباره پردازشش می‌کنه.

**Follow-up** Event-driven Architecture، RabbitMQ Exchange، Kafka Topic، Fan-out، ACK و Idempotency.

**کلیدواژه‌ها** publish subscribe pub sub pubsub pattern broker topic event listener

## 1864. What is the Command design pattern?

Command Design Pattern چیست و چگونه در NestJS Backend استفاده می‌شود؟

> Command یک درخواست یا Intent انجام عملیات رو به Object یا Message مستقل تبدیل می‌کنه. Command داده موردنیاز رو حمل می‌کنه و Handler مسئول اجرا، Validation تجاری و Dependencyهاست. این جداسازی برای Queue، Scheduling، Retry Policy و تفکیک Controller از Use Case مفیده. در CQRS هم Command برای تغییر State استفاده می‌شه، ولی استفاده از Command Pattern الزاماً معنی جدا کردن مدل Read و Write رو نمی‌ده. اگر Command غیرهمزمان Retry بشه، لازم داریم اثر تجاریش Idempotent باشه.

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

> Chain of Responsibility درخواست رو از زنجیره‌ای از Handlerهای مستقل عبور می‌ده. هر Handler طبق Contract تصمیم می‌گیره درخواست رو پردازش کنه، رد کنه یا به Handler بعدی واگذار کنه. به این ترتیب برای افزودن یک بررسی یا مرحله، منطق Caller تغییر زیادی نمی‌کنه. ترتیب Handlerها روی نتیجه و Performance اثر داره و باید رفتار Short-circuit مشخص باشه. HTTP Middleware و برخی Pipelineها شکل‌های مرتبط این ایده هستن.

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

> Template Method ترتیب کلی یک Algorithm رو در یک Operation مشترک تعریف می‌کنه و اجازه می‌ده بعضی مرحله‌ها با Hook یا Methodهای مشخص تغییر کنن. در مدل کلاسیک Base Class اسکلت اجرا رو نگه می‌داره و Subclass بعضی مرحله‌ها رو Override می‌کنه. Strategy معمولاً یک Algorithm یا Behavior قابل تعویض رو با Composition ارائه می‌ده. اگر اسکلت روند ثابته و فقط جزئیات مرحله‌ای عوض می‌شن، Template Method مفیده؛ اگر ترکیب مرحله‌ها زیاد و مستقلن، Pipeline یا Composition می‌تونه ساده‌تر باشه.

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

> Mediator ارتباط و هماهنگی بین چند Component رو در یک نقطه مشخص مدیریت می‌کنه تا هر Component مجبور نباشه مستقیماً بقیه رو بشناسه. وقتی رابطه‌های بسیاری‌به‌بسیاری بین اجزا داریم، این Pattern می‌تونه Coupling مستقیم رو کم کنه. مهمه مسئولیت Mediator فقط Coordination مشخص باشه؛ اگر تمام Ruleهای Domain و جزئیات همه Componentها بهش منتقل بشه تبدیل به God Object می‌شه. در جریان توزیع‌شده هم باید Failure و State Workflow رو جدا طراحی کنیم.

**Example** در Checkout، OrderService و InventoryService و PaymentService به جای داشتن Circular Dependency مستقیم، توسط CheckoutCoordinator هماهنگ می‌شن. Coordinator ترتیب Use Case رو مدیریت می‌کنه ولی هر Service قوانین خودش رو نگه می‌داره.

**Follow-up** Mediator vs Observer، Orchestration، Saga، Application Service و Circular Dependency.

**کلیدواژه‌ها** mediator design pattern coordination decoupling mediator coordinator

## 1868. What is the Iterator design pattern?

Iterator Design Pattern چیست و چه تفاوتی با Iterator Protocol در JavaScript دارد؟

> Iterator قرارداد پیمایش مجموعه داده رو طوری تعریف می‌کنه که Caller ساختار ذخیره‌سازی داخلی مجموعه رو ندونه. می‌تونیم عناصر رو تدریجی دریافت کنیم، چه داخل Array باشن چه Tree، Cursor یا Stream. در JavaScript، Iterator Protocol این ایده رو با next و خروجی value/done پشتیبانی می‌کنه؛ Iterable با Symbol.iterator امکان استفاده از for...of رو فراهم می‌کنه. برای داده‌ای که I/O تدریجی داره Async Iterator مناسب‌تره.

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

> Memento برای ذخیره Snapshot مشخصی از State یک Object و بازیابی اون در آینده کاربرد داره، در حالی که جزئیات داخلی State برای استفاده‌کننده فاش نشه. Originator Snapshot رو تولید و Restore می‌کنه و Caretaker مسئول نگه‌داری Snapshotهاست. این Pattern برای Undo، Draft History و Rollback محدود State مناسبه. باید Snapshot شامل داده mutable مشترک نباشه و مقدار ذخیره‌شده و سیاست Retention کنترل بشه. برای اثر خارجی مثل پرداخت، Undo صرفاً با بازگرداندن Object کافی نیست و Compensation لازمه.

**Example** در ویرایش پیش‌نویس یک سند، قبل از تغییر یک Snapshot immutable می‌گیرم. اگر کاربر Undo زد، Draft به نسخه قبل برمی‌گرده. تاریخچه تغییرات رو با تعداد محدود نگه می‌دارم و برای تغییر سند منتشرشده Audit مستقل دارم.

**Follow-up** Originator، Caretaker، Immutable Snapshot، Command Undo و Event Sourcing.

**کلیدواژه‌ها** memento design pattern snapshot undo caretaker originator

## 1870. What is the Visitor design pattern?

Visitor Design Pattern چیست و چه زمانی انتخاب خوبی است؟

> Visitor زمانی مفیده که مجموعه نوع‌های Component تقریباً پایدار باشه ولی نیاز داریم عملیات جدید زیادی روی اون‌ها اضافه کنیم. به‌جای تغییر هر Class برای هر Operation، Behavior جدید رو در Visitor مستقل قرار می‌دیم و Element با accept اجازه اجرای متد مناسب رو می‌ده. در مدل کلاسیک، Double Dispatch کمک می‌کنه Operation وابسته به نوع واقعی Element انتخاب بشه. Trade-off اینه که افزودن نوع Element تازه معمولاً نیاز به تغییر Visitorهای موجود داره. در TypeScript برای Union بسته می‌شه از Exhaustive switch هم استفاده کرد.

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

> Interpreter برای یک Grammar یا زبان کوچک تعریف می‌شه که عبارت‌هاش رو می‌تونیم به Object یا Node تبدیل و بعد Evaluate کنیم. هر Expression مسئول تفسیر بخش مشخصی از زبان هست و ساختار درختی می‌تونه Expressionهای پیچیده‌تر رو ترکیب کنه. برای Ruleهای محدود و قابل پیش‌بینی مناسبه، اما Grammar بزرگ یا نیاز به Parsing پیچیده ممکنه Parser Generator یا Rule Engine تخصصی بخواد. ورودی کاربر رو به eval پاس نمی‌دم و تعداد Nodeها و عمق درخت رو محدود می‌کنم.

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

> Repository یک Abstraction برای دسترسی و ذخیره Objectهای Domain مثل Aggregate فراهم می‌کنه تا منطق تجاری درگیر SQL، ORM و ساختار جدول نباشه. ترجیح می‌دم Contractش با زبان Domain تعریف بشه، مثل findById یا save(Order)، و Queryهای گزارش پیچیده از QueryService یا Read Model ارائه بشن. Repository لزوماً یک CRUD Wrapper عمومی روی هر Entity نیست. Transaction Boundary هم باید مشخص باشه تا چند Repository در عملیات تجاری سازگار کار کنن.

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

> Unit of Work تغییرات مرتبط با یک Business Transaction رو هماهنگ می‌کنه تا در یک مرز کاری Persist بشن. بعضی ORMها Objectهای تغییرکرده رو Track و موقع Commit یا Flush هماهنگ می‌کنن. در TypeORM برای اجرای چند عملیات با مرز Transaction مشترک از EntityManager همون Transaction استفاده می‌کنم؛ Repositoryهای تزریق‌شده معمولی ممکنه خارج اون Context اجرا بشن. اگر بخشی از عملیات مربوط به سیستم خارجی باشه، باید Outbox، Saga یا Compensation متناسب طراحی کنیم.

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

> Specification یک شرط یا Rule تجاری رو پشت Contract استانداردی مثل isSatisfiedBy تعریف می‌کنه. می‌تونم Specificationهای کوچک رو با AND، OR و NOT ترکیب و برای Validation یا Selection مجدداً استفاده کنم. این روش کمک می‌کنه Business Ruleها نام و معنی مشخص داشته باشن. اگر Specification برای Query دیتابیس مصرف می‌شه، باید امکان تبدیل شرط به SQL یا Query Expression رو طراحی کنم؛ بارگذاری همه رکوردها و Filter در حافظه برای داده بزرگ مناسب نیست.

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

> Null Object یک Implementation معتبر از Contract ارائه می‌ده که برای حالت نبود یک قابلیت، رفتار خنثی مشخصی داره. به این ترتیب Consumer لازم نیست در همه Methodها بررسی کنه Dependency null هست یا نه. این الگو زمانی مناسبه که رفتار بدون اثر واقعاً از نظر Domain معتبر باشه. برای Capability حساس یا الزامی مثل Payment، نباید نبود Implementation رو با موفقیت صوری پنهان کنم؛ در اون حالت خطای Config یا رفتار صریح لازم هست.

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

> Object Pool مجموعه‌ای محدود از Resourceهای قابل استفاده مجدد رو مدیریت می‌کنه. به‌جای ساخت و Destroy کردن Resource پرهزینه برای هر Operation، Caller یکی از Pool می‌گیره و بعد از استفاده برمی‌گردونه. ظرفیت Pool، Wait Timeout، Cleanup و سلامت Resource اهمیت دارن. این Pattern برای Connection و Worker کاربردیه، ولی Pooling Objectهای JS سبک بدون اندازه‌گیری می‌تونه Allocation و پیچیدگی نگه‌داری رو بدتر کنه.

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

> DTO ساختار داده‌ای برای انتقال اطلاعات از یک Boundary به Boundary دیگه هست، مثلاً HTTP Request، Response یا پیام بین سرویس‌ها. با DTO شکل داده API رو مستقل از مدل Persistence و Domain تعریف می‌کنم. این کار کمک می‌کنه تغییر Entity باعث Breaking Change ناخواسته نشه و Fieldهای داخلی یا حساس لو نرن. DTO ممکنه Validation ورودی داشته باشه، ولی تصمیم تجاری و Invariant اصلی در Application/Domain باقی می‌مونن.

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

> در Ports and Adapters یا Hexagonal Architecture، منطق اصلی برنامه حول Use Case و Domain طراحی می‌شه. Port قرارداد ارتباط Application با بیرون رو مشخص می‌کنه و Adapter اون Contract رو با HTTP، دیتابیس، Broker یا SDK واقعی پیاده‌سازی می‌کنه. Dependencyها طوری قرار می‌گیرن که منطق اصلی به Framework و جزئیات Infrastructure وابسته نباشه. این معماری تست و تعویض Technology رو ساده‌تر می‌کنه، ولی Boundary و Mapper اضافه هم هزینه دارن؛ برای Domain پیچیده ارزش بیشتری پیدا می‌کنه.

**Example** CreateOrderUseCase از طریق Inbound Port هم از Controller HTTP و هم از Consumer پیام قابل اجراست. در Infrastructure، OrderRepository با TypeORM، PaymentGateway با BankAdapter و EventPublisher با RabbitMQ پیاده‌سازی می‌شن.

**Follow-up** Hexagonal Architecture، Clean Architecture، Dependency Rule، DIP و Adapter Pattern.

**کلیدواژه‌ها** ports and adapters hexagonal architecture inbound outbound port

## 1879. What is the Circuit Breaker pattern?

Circuit Breaker Pattern چیست و حالت‌های Closed، Open و Half-Open چه معنایی دارند؟

> Circuit Breaker برای جلوگیری از ادامه درخواست به Dependencyای استفاده می‌شه که احتمال شکستش بالاست. در Closed درخواست‌ها عادی عبور می‌کنن و خطاها اندازه‌گیری می‌شن. وقتی آستانه مشخص در بازه زمانی نقض شد، Circuit وارد Open می‌شه و درخواست‌ها سریع Reject یا طبق Fallback مناسب مدیریت می‌شن. بعد از Cooldown چند Request محدود در Half-Open برای بررسی Recovery عبور می‌کنن. انتخاب Errorهای مؤثر، Threshold، Deadline و Health Probe اهمیت داره. Circuit Breaker رفتار Dependency را بهتر مدیریت می‌کنه، خودش عامل رفع خرابی نیست.

**Example** اگر API بانک به‌صورت مداوم Timeout بده، CheckoutService نباید Pool اتصال و منابع رو با تلاش‌های بی نتیجه پر کنه. Circuit Open باعث پاسخ سریع و ثبت وضعیت قابل بازیابی پرداخت می‌شه. وقتی Provider دوباره سالم شد، Probeهای محدود مسیر رو به Closed برمی‌گردونن.

**Follow-up** Closed/Open/Half-Open، Retry، Timeout، Bulkhead، Fail-fast و Fallback.

**کلیدواژه‌ها** circuit breaker pattern closed open half open failure threshold

## 1880. What is the Bulkhead pattern?

Bulkhead Pattern چیست و چگونه جلوی Cascading Failure را می‌گیرد؟

> Bulkhead منابع یا ظرفیت پردازش چند بخش سیستم رو از هم ایزوله می‌کنه تا اشباع یا خرابی یک بخش کل سرویس رو از کار نندازه. این Isolation می‌تونه با Connection Pool جدا، Semaphore، Queue مستقل، Worker Pool یا Deployment و Cell جدا پیاده بشه. برای هر بخش ظرفیت و رفتار هنگام پر شدن رو مشخص می‌کنم. Trade-off اینه که ظرفیت رزروشده ممکنه همیشه کامل استفاده نشه، اما Blast Radius شکست محدودتر می‌شه.

**Example** سرویس سفارش هم API Recommendation اختیاری و هم Payment حیاتی داره. برای هر کدوم Pool و Concurrency جدا می‌ذارم تا Timeoutهای Recommendation تمام Connectionها رو اشغال نکنه و پرداخت همچنان امکان پیشرفت داشته باشه.

**Follow-up** Resource Isolation، Bounded Concurrency، Load Shedding، Circuit Breaker و Noisy Neighbor.

**کلیدواژه‌ها** bulkhead pattern resource isolation cascading failure separate pool

## 1881. What is the Retry pattern and when is retrying safe?

Retry Pattern چیست و چه زمانی Retry کردن عملیات امن است؟

> Retry برای خطاهای موقتی مثل قطعی کوتاه شبکه یا 503 مناسب هست، به شرطی که تعداد Attemptها، Total Deadline و Backoff مشخص باشه. برای جلوگیری از Retry Storm از Exponential Backoff با Jitter استفاده می‌کنم. خطاهای Permanent مثل Validation Error معمولاً Retry نمی‌شن. در عملیات دارای Side Effect باید بدونم Retry دوباره اثر تجاری ایجاد نمی‌کنه؛ به‌خصوص Timeout ممکنه فقط پاسخ رو از بین برده باشه، نه خود عملیات رو.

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

> وقتی یک Business Transaction در دیتابیس انجام می‌شه و باید Event هم به Broker منتشر بشه، دو عملیات مستقل DB Commit و Publish ممکنه یکی موفق و دیگری ناموفق بشه. در Transactional Outbox، تغییر Domain و رکورد Event رو در یک Local Transaction ذخیره می‌کنم. Relay رکوردهای Outbox رو بعد از Commit می‌خونه و منتشر می‌کنه. اگر Relay بعد از Publish و قبل ثبت sent خراب بشه ممکنه پیام دوباره منتشر بشه، پس Consumer باید Idempotent باشه. این طراحی Atomicity ثبت Intent پیام با داده رو فراهم می‌کنه و Delivery نهایی به Relay و Broker وابسته‌ست.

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

> اول مسئله رو به شکل دقیق تعریف می‌کنم؛ آیا مشکل پیچیدگی ساخت Object هست، رفتار قابل تغییر داریم، Componentهای ناسازگار داریم یا Workflow چند مرحله‌ای؟ بعد میزان تغییر واقعی، هزینه Dependency و Testability رو بررسی می‌کنم. ساده‌ترین طراحی که Contract و Invariant رو حفظ می‌کنه انتخاب می‌کنم و اگر Variation واقعی شکل گرفت Pattern مناسب رو معرفی می‌کنم. Pattern برای توضیح و مدیریت مسئله‌ست، نه یک هدف مستقل برای زیاد کردن تعداد Classها. بعد از Refactor، تست و Impact روی مصرف‌کننده‌ها رو بررسی می‌کنم.

**Example** اگر Checkout فقط یک Gateway ثابت داره، DI با Contract ساده ممکنه کافی باشه. با ورود Providerهای مختلف، Adapter و Registry مفید می‌شن. اگر Retry و Metrics مشترک شد، Decorator اضافه می‌کنم. همه این مراحل رو بر اساس تغییرات واقعی انجام می‌دم.

**Follow-up** KISS، YAGNI، SOLID، Trade-off، Change Frequency و Architecture Decision Record.

**کلیدواژه‌ها** choose design pattern overengineering pattern selection technical lead KISS YAGNI

## 1884. How would you design a multi-gateway payment system with design patterns?

برای یک سیستم پرداخت با چند Gateway و امکان اضافه شدن بانک جدید چه Patternهایی انتخاب می‌کنید؟

> ابتدا PaymentGateway Port رو بر اساس Contract تجاری پرداخت تعریف می‌کنم. برای هر Bank SDK یک Adapter می‌سازم تا Request، Response و خطاها به مدل استاندارد تبدیل بشن. یک Registry یا Factory بر اساس Config و شرایط تجاری Gateway مناسب رو انتخاب می‌کنه. Timeout، Metrics و Retry کنترل‌شده می‌تونن در Decorator یا Policy زیرساختی پیاده‌سازی بشن. مهم‌ترین تصمیم در Failure اینه که اگر وضعیت Charge نامعلومه، نباید خودکار درخواست به بانک دیگه بفرستم و احتمال پرداخت دوباره بسازم. Idempotency Key و Reconciliation لازمن.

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

> برای هر کانال یک Contract مناسب مثل NotificationSender دارم و Providerهای خارجی رو با Adapter به اون وصل می‌کنم. اگر روش انتخاب کانال بر اساس Preference یا درجه اهمیت عوض می‌شه، یک Strategy برای DeliveryPolicy تعریف می‌کنم. برای ارسال غیرهمزمان از Command/Job Queue و Worker با Retry Budget استفاده می‌کنم. Template Rendering و ارسال Message دو مسئولیت جدا هستن. اگر Notification چند کانال داره باید وضعیت مستقل هر Delivery و شناسه Deduplication داشته باشه.

**Example** OrderPaid Event پردازش رو آغاز می‌کنه. DeliveryPolicy می‌گه رسید مالی با Email و اعلان سریع با Push ارسال بشه. هر Delivery Job جدا ثبت می‌شه و خرابی SMS اثر مستقیمی روی Email و عملیات اصلی ثبت سفارش نداره.

**Follow-up** Strategy، Adapter، Abstract Factory، Observer/Pub/Sub، Queue و Delivery Retry.

**کلیدواژه‌ها** notification service design pattern SMS email push strategy adapter

## 1886. How do you refactor a god service with SOLID and design patterns?

یک God Service با مسئولیت‌های متعدد دارید؛ چطور با SOLID و Patternها آن را Refactor می‌کنید؟

> اول رفتار موجود رو با Trace، تست Regression و مرور Use Caseها ثبت می‌کنم. بعد مسئولیت‌های مستقل و Dependencyهای مستقیم رو پیدا می‌کنم. Logic منسجم Domain رو از I/O جدا می‌کنم و برای مرز خارجی در صورت نیاز Port/Adapter تعریف می‌کنم. رفتارهای متنوع رو با Strategy جدا می‌کنم و برای مصرف‌کننده‌های فعلی Facade موقت نگه می‌دارم تا Migration مرحله‌ای باشه. هدف کاهش Coupling و پیچیدگی تغییره و تعداد کلاس بیشتر به‌تنهایی موفقیت محسوب نمی‌شه.

**Example** UserService هم Authentication، Profile Update، Email و Billing رو مدیریت می‌کنه. Auth و Profile و Billing رو به Moduleهای مشخص تقسیم می‌کنم و به‌تدریج Endpointها رو به Use Caseهای جدید هدایت می‌کنم. Contract API و Testهای قبلی در طول تغییر بررسی می‌شن.

**Follow-up** SRP، Strangler Pattern، Facade، DIP، Module Boundary و Regression Test.

**کلیدواژه‌ها** god service refactor SOLID patterns technical lead modular architecture

## 1887. How should Timeout, Retry and Circuit Breaker be composed?

Timeout، Retry و Circuit Breaker را با چه ترتیب و محدودیتی ترکیب می‌کنید؟

> قبل از انتخاب ترتیب، Deadline کلی Use Case و رفتار هر Attempt رو مشخص می‌کنم. Timeout هر Attempt مانع انتظار طولانی می‌شه، Retry تعداد محدود خطاهای Transient رو تکرار می‌کنه و Circuit Breaker وضعیت سلامت Dependency رو مدیریت می‌کنه. بسته به اینکه Breaker باید شکست هر Attempt یا نتیجه عملیات منطقی رو بسنجه، می‌تونه داخل یا بیرون Retry قرار بگیره. Breaker Open معمولاً علامت توقف Retry هست. برای جلوگیری از Retry Amplification، مسئولیت تلاش مجدد در یک Boundary مشخص و با Budget کلی انجام می‌شه.

**Example** Checkout به بانک ۸۰۰ms Budget می‌ده. هر تماس زیر Deadline خودش Timeout می‌شه و فقط در صورت خطای قابل Retry و باقی ماندن Budget، Attempt تازه انجام می‌شه. Metrics برای تعداد Attempt، وضعیت Circuit و Latency منطقی جدا ثبت می‌شن.

**Follow-up** Decorator order، Circuit Breaker، Exponential Backoff، Retry Budget، AbortSignal و Idempotency.

**کلیدواژه‌ها** timeout retry circuit breaker composition decorator order resilience

## 1888. How would you prevent concurrent invalid state transitions in a State Pattern?

چطور در State Pattern از Transition ناسازگار تحت Concurrency زیاد جلوگیری می‌کنید؟

> State Pattern و State Machine منطق مجاز بودن Transition رو بیان می‌کنن، اما برای رفتار همزمان در چند Process، بررسی status در حافظه به‌تنهایی کافی نیست. باید Transition و Invariant نهایی در Persistence با Transaction، Conditional Update یا Optimistic Lock محافظت بشن. برای Command تکراری، Identity ثابت و نتیجه قبلی رو مدیریت می‌کنم و Event مربوط به Transition موفق در همان Transaction داخل Outbox ثبت می‌شه. اگر Update هیچ رکوردی تغییر نداد، State جدید رو بررسی و طبق Contract Conflict یا نتیجه Idempotent می‌دم.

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

> Pattern وقتی مفیده که تغییرات مورد انتظار رو ساده‌تر کنه و Contract روشن‌تری ایجاد کنه. قبل Refactor تست رفتار موجود رو ثبت می‌کنم و بعد بررسی می‌کنم افزودن Implementation جدید چه مقدار تغییر در منطق باثبات نیاز داره. Unit Test برای Strategyهای بدون I/O، Contract Test برای Adapterهای قابل جایگزینی و Integration Test برای Persistence یا Broker واقعی استفاده می‌کنم. Coupling و پیچیدگی مسیر اجرا رو هم در Review می‌سنجم و اگر Pattern فقط Wrapperهای بدون مسئولیت ساخته باشه، ممکنه ساده‌سازی مناسب‌تر بشه.

**Example** بعد از استخراج PaymentGateway، Gateway جدید رو با Contract Testهای مشترک بررسی می‌کنم و می‌بینم CheckoutService بدون تغییر بانک تست‌ها رو پاس می‌کنه. سپس Integration بانک Sandbox، Timeout و Idempotency رو اعتبارسنجی می‌کنم.

**Follow-up** Contract Testing، LSP، Mocking، Architecture Test و Mutation Testing.

**کلیدواژه‌ها** design pattern testing contract test pattern quality validation SOLID

## 1890. How do you choose between Strategy, State and Command in a real workflow?

در یک Workflow واقعی چگونه بین Strategy، State و Command تصمیم می‌گیرید؟

> اول مشخص می‌کنم Variation مربوط به چیه. اگر چند Algorithm برای انجام عملیات دارم، Strategy مناسبه. اگر خود رفتار بر اساس وضعیت فعلی Object و Transition عوض می‌شه، State Pattern یا State Machine کمک می‌کنه. اگر می‌خوام درخواست انجام کار رو مستقل از زمان و نحوه اجرا مدل کنم، Command انتخاب طبیعی هست. این الگوها می‌تونن در یک Use Case کنار هم کار کنن، اما انتخابشون باید بر اساس مسئولیت هر Component باشه.

**Example** در OrderModule، ShippingCostStrategy روش محاسبه هزینه ارسال رو تعیین می‌کنه. OrderState مشخص می‌کنه آیا سفارش اجازه cancel داره. CancelOrderCommand Intent لغو رو به Handler می‌بره و Handler Transition رو با Transaction انجام می‌ده.

**Follow-up** Behavioral Patterns، State Machine، Strategy Context، Command Handler و CQRS.

**کلیدواژه‌ها** strategy state command difference behavioral pattern workflow

## 1891. How do Adapter, Bridge and Facade differ in a multi-provider system?

در سیستم Multi-provider تفاوت Adapter، Bridge و Facade چیست؟

> Adapter وقتی لازمه که Contract خارجی با Contract داخلی سازگار نیست. Bridge وقتی مفیده که دو محور مستقل Variation مثل Channel و NotificationType داریم و می‌خوایم جدا توسعه پیدا کنن. Facade یک عملیات سطح بالاتر ارائه می‌ده تا Caller با پیچیدگی چند Subsystem درگیر نشه. هر سه می‌تونن از Composition استفاده کنن، ولی مسئله انتخاب الگو فرق داره. اول Intent رو مشخص می‌کنم و بعد شکل ساختار Classها رو انتخاب می‌کنم.

**Example** EmailProviderAdapter API خارجی SendGrid رو به Sender Contract تبدیل می‌کنه. Notification و Channel با Bridge مستقل ترکیب می‌شن. NotificationFacade برای Caller متد notifyOrderStatus داره و انتخاب Template و کانال و Job Queue رو هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Target Interface، Abstraction/Implementation، Facade Boundary و Composition.

**کلیدواژه‌ها** adapter bridge facade difference structural design pattern multi provider

## 1892. How do you decide whether duplicated code should be abstracted?

چه زمانی کد تکراری را به یک Abstraction تبدیل می‌کنید و چه زمانی جدا نگه می‌دارید؟

> تکرار ظاهری کد همیشه معنی تکرار یک Rule رو نمی‌ده. بررسی می‌کنم آیا دو بخش یک دلیل تغییر و قرارداد مشترک دارن یا صرفاً در حال حاضر مشابه هستن. اگر قانون تجاری واحده، DRY و استخراج Component مشترک جلوی Drift رو می‌گیره. اگر Domainها مستقلن، Abstraction اشتباه می‌تونه هر تغییر یک طرف رو به طرف دیگه منتقل کنه. معمولاً بعد از فهم Variation و نیاز واقعی به Reuse، Refactor تدریجی انجام می‌دم.

**Example** محاسبه totalAmount سفارش در چند Use Case باید از یک Policy مشترک استفاده کنه. اما وضعیت تأیید Document و وضعیت تأیید Payment که هر دو approve دارن ممکنه معنای تجاری متفاوتی داشته باشن، پس اون‌ها رو صرف شباهت نام در BaseApprovalService ادغام نمی‌کنم.

**Follow-up** DRY، Wrong Abstraction، Cohesion، DDD Bounded Context و Composition.

**کلیدواژه‌ها** DRY abstraction duplication wrong abstraction refactoring cohesion

## 1893. How would you fix an interface that violates LSP and ISP?

اگر بعضی Providerها متدهای یک Interface را پشتیبانی نکنند، چطور LSP و ISP را رعایت می‌کنید؟

> ابتدا رفتار تضمین‌شده Contract رو مشخص می‌کنم. اگر چند Capability مستقل مثل Charge، Refund و Capture داخل یک Interface قرار دارن، Consumerها فقط باید به قابلیت موردنیازشون وابسته باشن. Interfaceها رو به Contractهای کوچک و معنادار تقسیم می‌کنم و برای هر Provider همون Capabilityهای واقعی رو ثبت می‌کنم. سپس Contract Test جدا برای هر قابلیت اجرا می‌کنم تا Precondition، Postcondition و Errorها رعایت بشن. اگر یک Capability واقعاً Optional هست، در قرارداد انتخاب و شکستش رو صریح مدل می‌کنم.

**Example** یک درگاه GiftCard فقط charge داره اما قبلاً RefundGateway رو implements کرده و refund همیشه Exception می‌داده. توکن REFUND_GATEWAY فقط برای بانک‌های پشتیبان ثبت می‌شه و RefundUseCase قبل عملیات Capability رو بررسی می‌کنه.

**Follow-up** Interface Segregation، Liskov Substitution، Capability Registry، Contract Test و NestJS Provider Token.

**کلیدواژه‌ها** LSP ISP provider capability refund interface violation refactor

## 1894. What is the Saga design pattern in microservices?

Saga Pattern چیست و چطور یک Business Transaction بین چند سرویس را مدیریت می‌کند؟

> Saga یک Workflow تجاری رو به چند Local Transaction در سرویس‌های مختلف تقسیم می‌کنه. هر مرحله داده خودش رو Commit می‌کنه و اگر مرحله بعد شکست بخوره، Compensation مناسب برای اصلاح اثر مرحله‌های قبلی اجرا می‌شه. در Orchestration یک Coordinator مراحل و State رو مدیریت می‌کنه و در Choreography سرویس‌ها به Eventهای همدیگه واکنش می‌دن. Saga به معنی ACID Transaction سراسری نیست؛ باید وضعیت میانی، Timeout، Retry، Duplicate و Failure خود Compensation رو طراحی کنیم.

**Example** برای ثبت سفارش ابتدا Inventory رزرو می‌شه، بعد بانک Charge می‌کنه و Order تأیید می‌شه. اگر پرداخت ناموفق بود Inventory آزاد می‌شه. اگر پرداخت Settled ولی تأیید سفارش شکست خورد، بر اساس قرارداد Refund/Recovery تعریف‌شده اقدام می‌کنم و هر مرحله Idempotent هست.

**Follow-up** Saga Orchestration، Choreography، Compensating Transaction، Outbox، Eventual Consistency و Timeout.

**کلیدواژه‌ها** saga pattern compensation orchestration choreography distributed transaction

## 1895. What is the CQRS pattern?

CQRS Pattern چیست و چه زمانی جدا کردن Read و Write ارزش دارد؟

> CQRS اصل جداسازی مدل و مسئولیت Commandها که State رو تغییر می‌دن، از Queryها که داده رو می‌خونن، مطرح می‌کنه. وقتی نیازهای Read و Write متفاوتن، می‌تونم روی مسیر Write Invariant و Transaction رو متمرکز و برای Read ساختار Projection بهینه تعریف کنم. CQRS الزاماً دو دیتابیس یا Event Sourcing نمی‌خواد و می‌تونه در یک Monolith با دو مدل کد پیاده بشه. اگر Read Model با Event به‌روز می‌شه باید Lag و Eventual Consistency رو مدیریت کنم.

**Example** برای ثبت Order از Domain Aggregate و Transaction استفاده می‌کنم. برای Dashboard فروش یک Read Model خلاصه با Queryها و Indexهای مناسب دارم. ایجاد Order پیچیدگی گزارش رو وارد Domain نمی‌کنه.

**Follow-up** Command vs Query، Write Model، Read Model، Projection، Event Sourcing و Consistency.

**کلیدواژه‌ها** CQRS pattern command query responsibility segregation read model write model

## 1896. What is the Event Sourcing pattern?

Event Sourcing چیست و چه تفاوتی با ذخیره State معمولی دارد؟

> در Event Sourcing تاریخچه Eventهای Domain منبع اصلی State محسوب می‌شه. به جای اینکه فقط وضعیت فعلی Aggregate رو Update کنم، Eventهایی مثل OrderCreated، OrderPaid و OrderCancelled به شکل Append ثبت می‌شن و State فعلی از Fold/Replay اون‌ها به دست میاد. برای Stream طولانی می‌تونم Snapshot داشته باشم. Version، Ordering و Schema Evolution Eventها حیاتی هستن. Event Sourcing فراتر از Audit Log ساده‌ست، چون بازسازی State واقعاً به Eventها وابسته‌ست و هزینه طراحی و عملیات بیشتری داره.

**Example** برای سیستم Ledger که تاریخچه دقیق تصمیم‌ها مهمه، جریان Eventهای حساب رو با Expected Version ثبت می‌کنم و Projection موجودی رو از Eventها محاسبه می‌کنم. هنگام تغییر Schema Event قدیمی باید Replay سازگار بمونه.

**Follow-up** Event Store، Snapshot، Replay، Optimistic Concurrency، Projection و CQRS.

**کلیدواژه‌ها** event sourcing pattern event store replay snapshot projection

## 1897. What is the Anti-Corruption Layer pattern?

Anti-Corruption Layer چیست و چه مشکلی هنگام Integration حل می‌کند؟

> Anti-Corruption Layer یا ACL در DDD مرزی برای ترجمه مدل و معنای داده بین دو Bounded Context یا سیستم مستقل هست. هدف اینه که مدل Legacy یا Provider خارجی مفاهیم Domain داخلی رو تحت تأثیر قرار نده. می‌تونه از Adapter، Mapper، Facade و Service هماهنگ‌کننده تشکیل بشه. ترجمه Semantic اهمیت زیادی داره؛ مثلاً status=SUCCESS در سیستم خارجی ممکنه فقط پذیرش درخواست باشه و در Domain ما به معنی Settled نباشه.

**Example** هنگام اتصال به سیستم حسابداری Legacy، OrderDomain از مفهوم InvoiceIssued خودش استفاده می‌کنه. ACL کدهای وضعیت، واحد مبلغ و مدل تاریخ سیستم حسابداری رو به Contract داخلی تبدیل می‌کنه و داده نامعتبر رو مدیریت می‌کنه.

**Follow-up** Bounded Context، Context Mapping، Adapter، Translation، Ubiquitous Language و DDD.

**کلیدواژه‌ها** anti corruption layer DDD ACL legacy integration mapping bounded context

## 1898. What is a Service Locator and why is constructor injection often preferable?

Service Locator چیست و چه تفاوتی با Constructor Injection دارد؟

> Service Locator یک سازوکار Resolve کردن Dependency از داخل کد فراهم می‌کنه. Class می‌تونه در زمان نیاز از Locator یک Service بگیره، ولی در این حالت Dependencyهای واقعی از Constructor و Contract Class مشخص نیستن. در Constructor Injection، نیاز Class صریح اعلام می‌شه و Container Object Graph رو می‌سازه. برای Testability و فهم Dependency، Constructor Injection معمولاً بهتره. Resolve پویا در Plugin Registry یا Boundaryهایی که نوع Dependency واقعاً در Runtime مشخص می‌شه می‌تونه کاربرد داشته باشه.

**Example** اگر CheckoutService در متد charge خودش container.get('payment') صدا بزنه، تست سازنده Dependency پنهان رو نمی‌بینه. Constructor با PaymentGateway مشخص طراحی قابل فهم‌تری داره. Resolver پویا برای انتخاب Strategy در یک Component تخصصی باقی می‌مونه.

**Follow-up** Dependency Injection، IoC Container، NestJS ModuleRef، Hidden Dependency و Composition Root.

**کلیدواژه‌ها** service locator design pattern dependency injection constructor injection moduleRef

## 1899. What is Polymorphism and how does it support design patterns?

Polymorphism چیست و چه ارتباطی با Design Patternها دارد؟

> Polymorphism یعنی بخش استفاده‌کننده بتونه با یک Contract مشترک کار کنه، در حالی که چند Implementation رفتار متفاوتی ارائه می‌دن. در TypeScript معمولاً با Interface یا شکل ساختاری سازگار این رابطه رو بیان می‌کنم و در Runtime متد Implementation واقعی اجرا می‌شه. این قابلیت پایه طراحی Patternهایی مثل Strategy، State و Adapter هست. صرف اینکه Classها Signature مشترک دارن کافی نیست؛ رفتار قراردادی و Invariantها هم باید سازگار باشن تا جایگزینی واقعاً امن باشه.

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

> Separation of Concerns یعنی جنبه‌های متفاوت یک سیستم مثل Transport، Business Rule، Persistence و Cross-cutting Concerns رو در مرزهای قابل فهم نگه داریم. SRP روی دلیل تغییر یک Component تمرکز داره، در حالی که Separation of Concerns در سطح Module، Layer یا Function هم قابل اعماله. می‌خوام تغییری در API Controller الزاماً باعث تغییر Domain Logic نشه و منطق تجاری به شکل مستقل قابل تست باشه.

**Example** در NestJS، Controller ورودی HTTP و DTO رو دریافت می‌کنه، Application Service روند Use Case رو مدیریت می‌کنه، Domain Ruleهای سفارش رو حفظ می‌کنه و Repository در Infrastructure داده رو ذخیره می‌کنه. Logging و Trace هم می‌تونن Interceptor مشترک داشته باشن.

**Follow-up** SRP، Layered Architecture، Clean Architecture، Cross-cutting Concern و Cohesion.

**کلیدواژه‌ها** separation of concerns concern SoC cross cutting responsibility

## 1901. What is Dependency Injection as a design pattern?

Dependency Injection به‌عنوان Design Pattern چیست و چه چیزی را از کلاس جدا می‌کند؟

> Dependency Injection یعنی مسئولیت ساخت و تأمین Dependencyها رو از خود Component می‌گیریم و Dependency از بیرون بهش داده می‌شه. می‌تونه به شکل Constructor Injection، Parameter Injection یا Property Injection انجام بشه و الزاماً به Framework یا Container خاص نیاز نداره. این کار ساخت Object Graph، Testability و مدیریت Lifetime رو ساده‌تر می‌کنه. IoC مفهوم کلی واگذاری کنترل به بیرون Component هست و DI یکی از Mechanismهای پیاده‌سازی اون محسوب می‌شه. برای کاهش وابستگی Source Code به Implementationها، DIP رو هم جدا رعایت می‌کنم.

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

> در Active Record یک Object علاوه بر داده‌ها و رفتار مرتبط، عملیات Persistence خودش مثل save یا remove رو ارائه می‌ده. در Data Mapper، Objectهای Domain/Data از نحوه ذخیره جدا هستن و یک Component بیرونی Mapping بین Object و دیتابیس رو انجام می‌ده. TypeORM امکان استفاده از هر دو سبک رو می‌ده، مثلاً BaseEntity برای Active Record و Repository/DataSource برای Data Mapper Style. برای Domain پیچیده و تست مستقل، تفکیک Persistence از Behavior معمولاً ارزش بیشتری داره.

**Example** در پروژه ساده ممکنه user.save() استفاده کنم. در Order Domain پیچیده، Order رفتار cancel رو داره و OrderRepository در لایه Infrastructure تغییر رو ذخیره می‌کنه. Transaction چند Repository با Context مشترک مدیریت می‌شه.

**Follow-up** TypeORM BaseEntity، DataSource، Repository، Unit of Work، Anemic Domain Model و Persistence Ignorance.

**کلیدواژه‌ها** active record data mapper TypeORM BaseEntity persistence pattern

## 1903. How do DAO and Repository patterns differ?

تفاوت DAO و Repository چیست و آیا هر Repository همان DAO است؟

> DAO یا Data Access Object بیشتر روی عملیات دسترسی به منبع داده و پنهان کردن جزئیات Query تمرکز داره. Repository در طراحی Domain نقش Contract دسترسی به Aggregate و مجموعه Objectهای تجاری رو ایفا می‌کنه. این دو در پروژه‌های ساده ممکنه شباهت زیادی داشته باشن و نام‌گذاری به معماری بستگی داره. برای Domain پیچیده Repository رو با زبان Use Case و Boundary Aggregate تعریف می‌کنم و عملیات جدول یا Mapping می‌تونه در Infrastructure/DAO قرار بگیره.

**Example** OrderDAO متد selectRowsByStatus برای Query جدول داره، اما OrderRepository می‌تونه findById و save(Order) ارائه بده و Entity و Relationهای لازم برای Aggregate رو بازیابی کنه. گزارش فروش رو از QueryService با DTO می‌خونم تا Aggregate کامل بی‌دلیل Load نشه.

**Follow-up** DAO، Repository، Data Mapper، Aggregate، CQRS و Unit of Work.

**کلیدواژه‌ها** DAO repository difference data access object domain repository

---

برای مطالعهٔ بیشتر · [Patterns](https://refactoring.guru/design-patterns/catalog) · [Modules](https://docs.nestjs.com/modules) · [Patterns](https://refactoring.guru/design-patterns) · [Enterprise Application Patterns](https://martinfowler.com/eaaCatalog/index.html) · [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) · [Bulkhead](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) · [Retry](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry) · [NestJS Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers) · [TypeORM Active Record and Data Mapper](https://typeorm.io/docs/guides/active-record-data-mapper/)

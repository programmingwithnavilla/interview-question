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

---

برای مطالعهٔ بیشتر · [Patterns](https://refactoring.guru/design-patterns/catalog) · [Modules](https://docs.nestjs.com/modules) · [Patterns](https://refactoring.guru/design-patterns)

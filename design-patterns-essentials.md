# Design Patterns — Interview Essentials

۷۰ سؤال مفهومی و سناریومحور برای مصاحبه Senior Backend و Technical Lead. در [HTML](index.html) از Pattern Essentials استفاده کن.

## SOLID principles

### 1835. What is SOLID and what problem does it solve?

SOLID چیست و پنج اصل آن چه مشکلی را حل می‌کنند؟

SOLID پنج اصل طراحی Object-oriented هست که کمک می‌کنه تغییر یک بخش از سیستم کمترین اثر ناخواسته رو روی بخش‌های دیگه داشته باشه. Single Responsibility Principle دلیل تغییر یک Component رو محدود می‌کنه، Open/Closed Principle توسعه رفتار رو ساده‌تر می‌کنه، Liskov Substitution Principle قرارداد جایگزینی Implementation رو حفظ می‌کنه، Interface Segregation Principle وابستگی Client به Methodهای اضافی رو کم می‌کنه و Dependency Inversion Principle جهت Dependencyها رو به سمت Abstraction می‌بره. در عمل این اصول به Testability و مستقل‌تر شدن Moduleها کمک می‌کنن.

**Example** در سیستم پرداخت، محاسبه مبلغ از ارسال اعلان جداست، Gateway جدید بدون گسترش شرط‌های Checkout ثبت می‌شه، هر Gateway قرارداد پرداخت رو حفظ می‌کنه، Refund Interface جدا داره و CheckoutService از Abstraction پرداخت استفاده می‌کنه.

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Cohesion.

### 1836. What is the Single Responsibility Principle (SRP)?

Single Responsibility Principle یا SRP چیست؟

SRP می‌گه یک Module یا Class باید مسئولیت منسجم و دلیل مشخصی برای تغییر داشته باشه. وقتی چند گروه با نیازهای مستقل مجبور باشن یک Service رو تغییر بدن، احتمال Coupling و Regression بیشتر می‌شه. معیار تعداد Method یا تعداد خط‌های کد نیست؛ ممکنه چند Method همگی برای حفظ یک Invariant تجاری لازم باشن. قبل از Split کردن، بررسی می‌کنم چه تغییراتی معمولاً با هم اتفاق می‌افتن و چه Dependencyهایی به Context متفاوت تعلق دارن.

**Example** در InvoiceService، محاسبه مالیات با تغییر قانون مالی عوض می‌شه، قالب PDF با نیاز گزارش و ارسال ایمیل با Provider ارتباطی. Calculator، Renderer و Gateway رو جدا می‌کنم و CreateInvoiceUseCase ترتیب کار رو مشخص می‌کنه.

**Follow-up** Cohesion، Separation of Concerns، Application Service، God Service و Aggregate.

### 1837. What is the Open/Closed Principle (OCP)?

Open/Closed Principle یا OCP چیست و چگونه در Backend رعایت می‌شود؟

OCP یعنی طراحی یک Component به شکلی باشه که برای Variation مشخص و تکرارشونده، بتونم Behavior تازه‌ای اضافه کنم بدون اینکه هر بار منطق باثبات اصلی رو بازنویسی کنم. معمولاً با Contract، Polymorphism، Strategy یا Registry این کار رو انجام می‌دم. اگر خود Requirement اصلی عوض بشه یا Bug داشته باشیم، طبیعتاً کد اصلی باید تغییر کنه. ارزش OCP جایی بیشتره که Extensionهای متعددی از یک رفتار داریم.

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

### 1838. What is the Liskov Substitution Principle (LSP)?

Liskov Substitution Principle یا LSP چیست و چه زمانی نقض می‌شود؟

LSP می‌گه هر Implementation از یک Base Type باید در جایی که Base Type انتظار می‌ره قابل استفاده باشه و Behavior قراردادی Caller رو خراب نکنه. فقط اینکه TypeScript کلاس رو implements قبول کنه کافی نیست. باید Precondition، Postcondition، Invariant و قرارداد خطا سازگار باشن. اگر Caller برای charge با ورودی معتبر انتظار نتیجه‌ای با transactionId داره، پیاده‌سازی جدید نباید برای همون ورودی بدون دلیل قراردادی نتیجه ناقص بده. برای اثبات این رفتار معمولاً Contract Test مشترک بین Implementationها می‌ذارم.

**Example** اگر RefundGateway تضمین refund معتبر داره، درگاه بدون Refund نباید این Interface رو صوری پیاده‌سازی کنه و همیشه UnsupportedError بده. فقط Capabilityهایی رو ارائه می‌کنم که واقعاً پشتیبانی می‌شن.

**Follow-up** Behavioral Subtyping، Precondition، Postcondition، ISP، Contract Testing و Exception Contract.

### 1839. What is the Interface Segregation Principle (ISP)?

Interface Segregation Principle یا ISP چیست و چه مزیتی دارد؟

ISP می‌گه یک Client باید فقط به Contractهایی وابسته باشه که واقعاً بهشون نیاز داره. Interface خیلی بزرگ باعث می‌شه حتی Componentهای ساده Methodهای نامرتبط رو پیاده‌سازی یا Mock کنن، و تغییر یک قابلیت همه Clientها رو درگیر Refactor کنه. Interfaceها رو بر اساس Capability و نیاز Use Case طراحی می‌کنم. یک Class می‌تونه چند Interface کوچک و منسجم رو همزمان پیاده‌سازی کنه.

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

### 1840. What is the Dependency Inversion Principle (DIP)?

Dependency Inversion Principle یا DIP چیست و Dependency چگونه معکوس می‌شود؟

DIP می‌گه ماژول‌های High-level که Policy یا منطق تجاری رو دارن و ماژول‌های Low-level که جزئیات Infrastructure رو پیاده می‌کنن، هر دو باید به Abstraction وابسته باشن. اگر Checkout مستقیماً SDK بانک رو Import کنه، تغییر SDK روی منطق سفارش اثر می‌ذاره. Contract موردنیاز رو در لایه Application تعریف می‌کنم و Adapter بانک اون Contract رو پیاده‌سازی می‌کنه. Container در Runtime Implementation مناسب رو تأمین می‌کنه. این طراحی باعث می‌شه جهت وابستگی Source Code از Infrastructure به سمت Contract داخلی برگرده.

**Example** CheckoutService به PaymentGateway وابسته‌ست. MellatAdapter پیاده‌سازی Infrastructure و MockGateway پیاده‌سازی Test هست. در NestJS یک Symbol Token رو به یکی از این Providerها متصل می‌کنم. DI تأمین Instance رو انجام می‌ده و DIP جهت Coupling رو مشخص می‌کنه.

**Follow-up** Dependency Injection، IoC، Composition Root، Ports and Adapters و Dependency Rule.

### 1893. How would you fix an interface that violates LSP and ISP?

اگر بعضی Providerها متدهای یک Interface را پشتیبانی نکنند، چطور LSP و ISP را رعایت می‌کنید؟

ابتدا رفتار تضمین‌شده Contract رو مشخص می‌کنم. اگر چند Capability مستقل مثل Charge، Refund و Capture داخل یک Interface قرار دارن، Consumerها فقط باید به قابلیت موردنیازشون وابسته باشن. Interfaceها رو به Contractهای کوچک و معنادار تقسیم می‌کنم و برای هر Provider همون Capabilityهای واقعی رو ثبت می‌کنم. سپس Contract Test جدا برای هر قابلیت اجرا می‌کنم تا Precondition، Postcondition و Errorها رعایت بشن. اگر یک Capability واقعاً Optional هست، در قرارداد انتخاب و شکستش رو صریح مدل می‌کنم.

**Example** یک درگاه GiftCard فقط charge داره اما قبلاً RefundGateway رو implements کرده و refund همیشه Exception می‌داده. توکن REFUND_GATEWAY فقط برای بانک‌های پشتیبان ثبت می‌شه و RefundUseCase قبل عملیات Capability رو بررسی می‌کنه.

**Follow-up** Interface Segregation، Liskov Substitution، Capability Registry، Contract Test و NestJS Provider Token.

### 1898. What is a Service Locator and why is constructor injection often preferable?

Service Locator چیست و چه تفاوتی با Constructor Injection دارد؟

Service Locator یک سازوکار Resolve کردن Dependency از داخل کد فراهم می‌کنه. Class می‌تونه در زمان نیاز از Locator یک Service بگیره، ولی در این حالت Dependencyهای واقعی از Constructor و Contract Class مشخص نیستن. در Constructor Injection، نیاز Class صریح اعلام می‌شه و Container Object Graph رو می‌سازه. برای Testability و فهم Dependency، Constructor Injection معمولاً بهتره. Resolve پویا در Plugin Registry یا Boundaryهایی که نوع Dependency واقعاً در Runtime مشخص می‌شه می‌تونه کاربرد داشته باشه.

**Example** اگر CheckoutService در متد charge خودش container.get('payment') صدا بزنه، تست سازنده Dependency پنهان رو نمی‌بینه. Constructor با PaymentGateway مشخص طراحی قابل فهم‌تری داره. Resolver پویا برای انتخاب Strategy در یک Component تخصصی باقی می‌مونه.

**Follow-up** Dependency Injection، IoC Container، NestJS ModuleRef، Hidden Dependency و Composition Root.

### 1901. What is Dependency Injection as a design pattern?

Dependency Injection به‌عنوان Design Pattern چیست و چه چیزی را از کلاس جدا می‌کند؟

Dependency Injection یعنی مسئولیت ساخت و تأمین Dependencyها رو از خود Component می‌گیریم و Dependency از بیرون بهش داده می‌شه. می‌تونه به شکل Constructor Injection، Parameter Injection یا Property Injection انجام بشه و الزاماً به Framework یا Container خاص نیاز نداره. این کار ساخت Object Graph، Testability و مدیریت Lifetime رو ساده‌تر می‌کنه. IoC مفهوم کلی واگذاری کنترل به بیرون Component هست و DI یکی از Mechanismهای پیاده‌سازی اون محسوب می‌شه. برای کاهش وابستگی Source Code به Implementationها، DIP رو هم جدا رعایت می‌کنم.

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

## Strategy and State

### 1860. What is the Strategy design pattern?

Strategy Design Pattern چیست و چه زمانی به‌جای if و switch مناسب است؟

Strategy برای حالتی مناسبه که یک عملیات مشخص داریم ولی چند Algorithm یا Policy مستقل می‌تونن اون رو انجام بدن. هر Behavior رو پشت یک Contract مشترک می‌ذارم و Context فقط با اون Contract کار می‌کنه. انتخاب Strategy می‌تونه با Caller، DI یا Registry بر اساس اطلاعات درخواست انجام بشه. اگر Variant جدید اضافه بشه، منطق اصلی استفاده‌کننده کمتر تغییر می‌کنه. وقتی تعداد حالت‌ها کم و ثابت و رفتار ساده‌ست، switch هم می‌تونه خوانا و کافی باشه.

**Example** در تعیین هزینه Shipping، ارسال عادی و فوری دو قانون مستقل دارن. بعداً حمل سازمانی با Policy جدید اضافه می‌شه. Checkout فقط calculate(weight,destination) رو اجرا می‌کنه و جزئیات تعرفه رو نمی‌شناسه.

```ts
type ShippingStrategy = (weight: number) => number;
const standard: ShippingStrategy = weight => 100 + weight * 20;
const express: ShippingStrategy = weight => 300 + weight * 50;
const quote = (strategy: ShippingStrategy, weight: number) => strategy(weight);
```

**Follow-up** Context، Concrete Strategy، Factory selection، OCP و Strategy vs State.

### 1861. What is the State design pattern?

State Design Pattern چیست و با State Machine چه ارتباطی دارد؟

در State Pattern، Behavior یک Object بر اساس وضعیت داخلی فعلیش تغییر می‌کنه. می‌تونم هر State رو با Implementation مستقل مدل کنم تا شرط‌های پراکنده مربوط به status متمرکز بشن. State Machine مدل وضعیت‌ها و Transitionهای مجاز رو تعریف می‌کنه و State Pattern یکی از راه‌های پیاده‌سازی رفتار وابسته به State هست. برای Workflow ساده، Transition Table یا Enum به همراه Guard کافی می‌تونه باشه. اگر تغییر State همزمان انجام می‌شه، DB باید Transition رو اتمیک کنترل کنه.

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

### 1888. How would you prevent concurrent invalid state transitions in a State Pattern?

چطور در State Pattern از Transition ناسازگار تحت Concurrency زیاد جلوگیری می‌کنید؟

State Pattern و State Machine منطق مجاز بودن Transition رو بیان می‌کنن، اما برای رفتار همزمان در چند Process، بررسی status در حافظه به‌تنهایی کافی نیست. باید Transition و Invariant نهایی در Persistence با Transaction، Conditional Update یا Optimistic Lock محافظت بشن. برای Command تکراری، Identity ثابت و نتیجه قبلی رو مدیریت می‌کنم و Event مربوط به Transition موفق در همان Transaction داخل Outbox ثبت می‌شه. اگر Update هیچ رکوردی تغییر نداد، State جدید رو بررسی و طبق Contract Conflict یا نتیجه Idempotent می‌دم.

**Example** دو درخواست pay و cancel همزمان روی Order pending می‌رسن. اگر هر دو ابتدا pending بخونن، باید در DB فقط یکی بتونه شرط status='pending' رو تغییر بده. Event PaymentCaptured هم فقط بعد تغییر معتبر منتشر می‌شه.

```sql
UPDATE orders SET status = 'paid', version = version + 1
WHERE id = $1 AND status = 'pending' AND version = $2
RETURNING id, status, version;
```

**Follow-up** State Machine، Race Condition، Compare-and-set، Optimistic Lock، Transactional Outbox و Idempotency.

### 1890. How do you choose between Strategy, State and Command in a real workflow?

در یک Workflow واقعی چگونه بین Strategy، State و Command تصمیم می‌گیرید؟

اول مشخص می‌کنم Variation مربوط به چیه. اگر چند Algorithm برای انجام عملیات دارم، Strategy مناسبه. اگر خود رفتار بر اساس وضعیت فعلی Object و Transition عوض می‌شه، State Pattern یا State Machine کمک می‌کنه. اگر می‌خوام درخواست انجام کار رو مستقل از زمان و نحوه اجرا مدل کنم، Command انتخاب طبیعی هست. این الگوها می‌تونن در یک Use Case کنار هم کار کنن، اما انتخابشون باید بر اساس مسئولیت هر Component باشه.

**Example** در OrderModule، ShippingCostStrategy روش محاسبه هزینه ارسال رو تعیین می‌کنه. OrderState مشخص می‌کنه آیا سفارش اجازه cancel داره. CancelOrderCommand Intent لغو رو به Handler می‌بره و Handler Transition رو با Transaction انجام می‌ده.

**Follow-up** Behavioral Patterns، State Machine، Strategy Context، Command Handler و CQRS.

## Factories and Builder

### 1848. What is a Simple Factory pattern?

Simple Factory چیست و چه کاربردی دارد؟

Simple Factory تصمیم ایجاد یا انتخاب Object رو در یک نقطه متمرکز می‌کنه. به جای اینکه هر Caller اسم Classهای Concrete، Constructor و Configهای متفاوت رو بدونه، ورودی مشخص مثل نوع Provider رو به Factory می‌ده و نتیجه رو از طریق Abstraction دریافت می‌کنه. این شکل ساده Factory لزوماً همان Factory Method کلاسیک GoF نیست. اگر تعداد Implementationها زیاد بشه و مدام تغییر کنه، به جای switch بزرگ می‌تونم Registry یا DI Configuration داشته باشم.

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

### 1849. What is the Factory Method design pattern?

Factory Method چیست و با Simple Factory چه تفاوتی دارد؟

Factory Method الگویی برای جداسازی نحوه ساخت Product از منطق استفاده از اون هست. در مدل کلاسیک، Base Creator یک متد ساخت تعریف می‌کنه و Subclass مشخص می‌کنه چه نوع Productی برگرده. Base Creator می‌تونه الگوریتم مشترک رو اجرا کنه بدون اینکه Implementation نهایی رو بشناسه. Simple Factory معمولاً یک نقطه انتخاب بر اساس ورودی داره، اما Factory Method یک Extension Point برای Creation فراهم می‌کنه. در TypeScript می‌تونم Variation رو با Composition و Factory Function هم مدل کنم.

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

### 1850. What is the Abstract Factory design pattern?

Abstract Factory چیست و چه تفاوتی با Factory Method دارد؟

Abstract Factory برای ایجاد مجموعه‌ای از Objectهای مرتبط و سازگار با هم استفاده می‌شه. Caller فقط یک Factory Contract رو می‌شناسه و می‌تونه Productهای لازم رو از اون بگیره. وقتی Provider عوض می‌شه، تمام Productهای مرتبط با هم عوض می‌شن. Factory Method معمولاً Variation تولید یک Product رو مدیریت می‌کنه، در حالی که Abstract Factory یک Product Family رو پوشش می‌ده. اضافه کردن خانواده جدید ساده‌تر می‌شه ولی افزودن نوع Product جدید به همه Factoryها تغییر ایجاد می‌کنه.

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

### 1851. What is the Builder design pattern?

Builder Design Pattern چیست و چه زمانی استفاده از آن منطقی است؟

Builder وقتی مفیده که ساخت Object چند مرحله، تعداد زیادی Option اختیاری یا Validation وابسته به چند Field داشته باشه. به‌جای Constructor طولانی با پارامترهای مبهم، اطلاعات رو با Methodهای مشخص یا API مرحله‌ای تنظیم می‌کنم و در build خروجی نهایی رو می‌سازم. Cross-field Validation در build انجام می‌شه و Product باید بعد ساخت معتبر باشه. برای Object ساده با چند Field، Options Object می‌تونه از Builder خواناتر باشه.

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

### 1852. What is the Prototype design pattern?

Prototype Design Pattern چیست و با Prototype در JavaScript چه فرقی دارد؟

Prototype Pattern به ما اجازه می‌ده Object جدید رو با Clone کردن نمونه از قبل ساخته‌شده ایجاد کنیم. وقتی ساخت اولیه Object پرهزینه‌ست یا Configurationهای مشابه زیادی داریم، کپی کردن الگوی معتبر می‌تونه مناسب باشه. مسئولیت Clone باید مشخص باشه، چون Shallow Copy ممکنه State mutable داخلی رو مشترک نگه داره. Prototype Chain در JavaScript سازوکار Inheritance و Property Lookup زبان هست و الزاماً ربطی به Prototype Pattern نداره.

**Example** در سامانه مدیریت اسناد، Template معتبر گزارش رو نگه می‌دارم و برای گزارش مشتری جدید یک Clone مستقل با metadata مخصوص ایجاد می‌کنم. Object اصلی Template نباید با تغییر گزارش جدید Mutate بشه.

```js
const template = { title: 'Invoice', settings: { locale: 'fa-IR' }, fields: ['total'] };
const invoice = structuredClone(template);
invoice.settings.locale = 'en-US';
invoice.fields.push('tax');
```

**Follow-up** Shallow/Deep Copy، structuredClone، Object.create، Identity و Mutable State.

## Structural design patterns

### 1853. What is the Adapter design pattern?

Adapter Design Pattern چیست و چرا در ارتباط با سرویس‌های خارجی استفاده می‌شود؟

Adapter برای سازگار کردن دو Contract متفاوت کاربرد داره. وقتی API یا SDK خارجی Interface موردنیاز Domain رو پشتیبانی نمی‌کنه، به‌جای پخش کردن جزئیات اون در کل Application یک Adapter می‌نویسم که Mapping ورودی، خروجی و خطای خارجی رو انجام بده. این باعث می‌شه تغییر Provider یا نسخه API اثر کمتری روی منطق تجاری داشته باشه. Adapter باید واحد پول، نوع داده و معنای خطا رو دقیق تبدیل کنه و Invariantهای تجاری داخل Domain باقی بمونن.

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

### 1854. What is the Facade design pattern?

Facade Design Pattern چیست و چه مشکلی در معماری حل می‌کند؟

Facade یک Interface سطح بالاتر روی چند Component یا Subsystem قرار می‌ده تا Caller برای یک Use Case درگیر جزئیات هماهنگی اون‌ها نشه. در پشت Facade اجزا همچنان مسئولیت‌های مستقل خودشون رو دارن. من از Facade برای کوچک کردن Public API و کاهش Coupling مصرف‌کننده با ساختار داخلی استفاده می‌کنم. اگر همه Business Logic پروژه وارد یک Facade بشه، خودش تبدیل به God Service می‌شه و Boundary قبلی بی‌اثر خواهد شد.

**Example** CheckoutFacade یک متد checkout داره که Application Workflow ثبت سفارش، رزرو موجودی و شروع پرداخت رو پشت یک API مشخص قرار می‌ده. InventoryModule و PaymentModule همچنان Invariantها و عملیات داخلی خودشون رو کنترل می‌کنن.

```ts
class CheckoutFacade {
  constructor(private checkout: CheckoutUseCase, private orders: OrderQuery) {}
  submit(command: CheckoutCommand) { return this.checkout.execute(command); }
  status(id: string) { return this.orders.getStatus(id); }
}
```

**Follow-up** Public API، Adapter vs Facade، Application Service، God Service و API Gateway.

### 1855. What is the Decorator design pattern?

Decorator Design Pattern چیست و چطور با Composition رفتار اضافه می‌کند؟

Decorator یک Object رو با Wrapperی احاطه می‌کنه که همون Contract رو ارائه می‌ده. Wrapper می‌تونه قبل یا بعد از Delegate کردن رفتار جدید مثل Logging، Metrics، Cache یا Retry اضافه کنه. چون Client به Interface مشترک وابسته‌ست، می‌شه چند Decorator رو متناسب با نیاز ترکیب کرد. ترتیب Wrapperها و حفظ نتیجه و Error Contract اهمیت داره؛ مثلاً Retry می‌تونه اثر جانبی یک عملیات رو چند بار اجرا کنه، پس برای Payment احتیاج به Idempotency داریم.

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

### 1856. What is the Proxy design pattern?

Proxy Design Pattern چیست و چه انواعی دارد؟

Proxy یک Object واسطه فراهم می‌کنه که دسترسی به Target اصلی رو از طریق Contract مشابه مدیریت می‌کنه. Protection Proxy برای کنترل دسترسی، Virtual Proxy برای Lazy Initialization و Remote Proxy برای ارتباط با Component خارج Process کاربرد دارن. Cache Proxy هم می‌تونه نتیجه Read رو Cache کنه، با حفظ Consistency قراردادی. تمرکز Proxy روی نحوه دسترسی و نمایندگی Target هست. JavaScript Proxy یک قابلیت زبان برای Intercept کردن عملیات Objectه که می‌تونم باهاش بعضی پیاده‌سازی‌های این Pattern رو بسازم.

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

### 1857. What is the Bridge design pattern?

Bridge Design Pattern چیست و چه زمانی از آن استفاده می‌شود؟

Bridge برای مسئله‌ای مفیده که دو محور مستقل تغییر داریم؛ مثلاً نوع درخواست تجاری و Platform اجرای اون. به‌جای ساخت Subclass برای تمام ترکیب‌های ممکن، Abstraction رو از Implementation جدا و با Composition به هم متصل می‌کنم. به این شکل هر سمت مستقل از سمت دیگه توسعه پیدا می‌کنه. اگر فقط یک محور ساده Variation دارم، Strategy یا Interface ساده شاید کافی باشه. Bridge زمانی ارزشش رو بیشتر نشون می‌ده که دو خانواده واقعاً مستقل رشد کنن.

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

### 1858. What is the Composite design pattern?

Composite Design Pattern چیست و برای ساختار درختی چه کاربردی دارد؟

Composite برای مدل کردن ساختارهای Tree مناسبه که هم عنصر ساده و هم گروهی از عنصرها باید از Contract مشترکی پشتیبانی کنن. Leaf رفتار نهایی رو انجام می‌ده و Composite عملیات رو به Childها Delegate و نتیجه رو ترکیب می‌کنه. Caller می‌تونه با یک Node منفرد یا یک Subtree به شکل یکسان کار کنه. برای Tree بزرگ باید عمق Recursion، Cycle و هزینه پیمایش رو کنترل کنم.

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

### 1859. What is the Flyweight design pattern?

Flyweight Design Pattern چیست و چطور مصرف حافظه را کاهش می‌دهد؟

Flyweight در شرایطی کاربرد داره که تعداد زیادی Object داده مشترک و تکراری دارن. بخش ثابت و قابل اشتراک یا Intrinsic State رو در یک Object مشترک نگه می‌دارم و داده مخصوص هر Instance یا Extrinsic State رو جدا منتقل می‌کنم. به این ترتیب لازم نیست هزاران بار داده سنگین یکسان Allocation بشه. Shared State باید Immutable یا کنترل‌شده باشه. Cache مربوط به Flyweight هم باید Key و Lifetime مشخص داشته باشه تا خودش عامل Memory Leak نشه.

**Example** در سیستم تولید گزارش، هزاران رکورد ممکنه از یک Template ثابت شامل ستون‌ها و فرمت‌ها استفاده کنن. Template رو برای هر نوع یک بار نگه می‌دارم و مقدار واقعی رکورد رو هنگام Render پاس می‌دم. برای Templateهای Dynamic یک Cache محدود لازم دارم.

**Follow-up** Intrinsic/Extrinsic State، Immutable Object، Cache، Object Pool و Memory Profiling.

### 1891. How do Adapter, Bridge and Facade differ in a multi-provider system?

در سیستم Multi-provider تفاوت Adapter، Bridge و Facade چیست؟

Adapter وقتی لازمه که Contract خارجی با Contract داخلی سازگار نیست. Bridge وقتی مفیده که دو محور مستقل Variation مثل Channel و NotificationType داریم و می‌خوایم جدا توسعه پیدا کنن. Facade یک عملیات سطح بالاتر ارائه می‌ده تا Caller با پیچیدگی چند Subsystem درگیر نشه. هر سه می‌تونن از Composition استفاده کنن، ولی مسئله انتخاب الگو فرق داره. اول Intent رو مشخص می‌کنم و بعد شکل ساختار Classها رو انتخاب می‌کنم.

**Example** EmailProviderAdapter API خارجی SendGrid رو به Sender Contract تبدیل می‌کنه. Notification و Channel با Bridge مستقل ترکیب می‌شن. NotificationFacade برای Caller متد notifyOrderStatus داره و انتخاب Template و کانال و Job Queue رو هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Target Interface، Abstraction/Implementation، Facade Boundary و Composition.

## Command, Chain and Observer

### 1862. What is the Observer design pattern?

Observer Design Pattern چیست و چگونه وابستگی بین اجزا را کاهش می‌دهد؟

Observer یک رابطه یک‌به‌چند بین Subject و Observerها فراهم می‌کنه. Observerها علاقه خودشون به یک تغییر رو ثبت می‌کنن و هنگام رخ دادن Event، Subject اطلاع‌رسانی می‌کنه. به این شکل Subject لازم نیست منطق هر واکنش رو در خودش پیاده‌سازی کنه. در پیاده‌سازی‌های داخل Process ممکنه Handlerها Synchronous باشن، پس Lifecycle ثبت و حذف Listener، مدیریت خطا و کار سنگین داخل Handler مهمه. ارسال Event در حافظه هم تحویل Durable بین سرویس‌ها رو تضمین نمی‌کنه.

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

### 1863. What is the Publish/Subscribe pattern?

Publish/Subscribe Pattern چیست و چه تفاوتی با Observer دارد؟

در Pub/Sub، Publisher پیام یا Event رو روی Topic، Subject یا Exchange منتشر می‌کنه و Subscriberها از طریق یک واسط به جریان مربوطه متصل می‌شن. Publisher معمولاً نیازی به شناخت تعداد یا هویت Consumerها نداره. Observer ساده معمولاً Subject فهرست Listenerها رو مستقیماً مدیریت می‌کنه. Pub/Sub می‌تونه داخل Process یا از طریق Broker توزیع‌شده اجرا بشه؛ Durability، Delivery Guarantee و Ordering به نوع Implementation بستگی دارن.

**Example** OrderService بعد از Commit رویداد OrderCreated رو از Outbox منتشر می‌کنه و NotificationService و AnalyticsService مستقل مصرف می‌کنن. اگر یکی Down باشه، Broker با تنظیم مناسب پیام رو نگه می‌داره و Consumer Idempotent دوباره پردازشش می‌کنه.

**Follow-up** Event-driven Architecture، RabbitMQ Exchange، Kafka Topic، Fan-out، ACK و Idempotency.

### 1864. What is the Command design pattern?

Command Design Pattern چیست و چگونه در NestJS Backend استفاده می‌شود؟

Command یک درخواست یا Intent انجام عملیات رو به Object یا Message مستقل تبدیل می‌کنه. Command داده موردنیاز رو حمل می‌کنه و Handler مسئول اجرا، Validation تجاری و Dependencyهاست. این جداسازی برای Queue، Scheduling، Retry Policy و تفکیک Controller از Use Case مفیده. در CQRS هم Command برای تغییر State استفاده می‌شه، ولی استفاده از Command Pattern الزاماً معنی جدا کردن مدل Read و Write رو نمی‌ده. اگر Command غیرهمزمان Retry بشه، لازم داریم اثر تجاریش Idempotent باشه.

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

### 1865. What is the Chain of Responsibility design pattern?

Chain of Responsibility Design Pattern چیست و کجا استفاده می‌شود؟

Chain of Responsibility درخواست رو از زنجیره‌ای از Handlerهای مستقل عبور می‌ده. هر Handler طبق Contract تصمیم می‌گیره درخواست رو پردازش کنه، رد کنه یا به Handler بعدی واگذار کنه. به این ترتیب برای افزودن یک بررسی یا مرحله، منطق Caller تغییر زیادی نمی‌کنه. ترتیب Handlerها روی نتیجه و Performance اثر داره و باید رفتار Short-circuit مشخص باشه. HTTP Middleware و برخی Pipelineها شکل‌های مرتبط این ایده هستن.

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

### 1867. What is the Mediator design pattern?

Mediator Design Pattern چیست و چه زمانی مفید است؟

Mediator ارتباط و هماهنگی بین چند Component رو در یک نقطه مشخص مدیریت می‌کنه تا هر Component مجبور نباشه مستقیماً بقیه رو بشناسه. وقتی رابطه‌های بسیاری‌به‌بسیاری بین اجزا داریم، این Pattern می‌تونه Coupling مستقیم رو کم کنه. مهمه مسئولیت Mediator فقط Coordination مشخص باشه؛ اگر تمام Ruleهای Domain و جزئیات همه Componentها بهش منتقل بشه تبدیل به God Object می‌شه. در جریان توزیع‌شده هم باید Failure و State Workflow رو جدا طراحی کنیم.

**Example** در Checkout، OrderService و InventoryService و PaymentService به جای داشتن Circular Dependency مستقیم، توسط CheckoutCoordinator هماهنگ می‌شن. Coordinator ترتیب Use Case رو مدیریت می‌کنه ولی هر Service قوانین خودش رو نگه می‌داره.

**Follow-up** Mediator vs Observer، Orchestration، Saga، Application Service و Circular Dependency.

### 1868. What is the Iterator design pattern?

Iterator Design Pattern چیست و چه تفاوتی با Iterator Protocol در JavaScript دارد؟

Iterator قرارداد پیمایش مجموعه داده رو طوری تعریف می‌کنه که Caller ساختار ذخیره‌سازی داخلی مجموعه رو ندونه. می‌تونیم عناصر رو تدریجی دریافت کنیم، چه داخل Array باشن چه Tree، Cursor یا Stream. در JavaScript، Iterator Protocol این ایده رو با next و خروجی value/done پشتیبانی می‌کنه؛ Iterable با Symbol.iterator امکان استفاده از for...of رو فراهم می‌کنه. برای داده‌ای که I/O تدریجی داره Async Iterator مناسب‌تره.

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

### 1869. What is the Memento design pattern?

Memento Design Pattern چیست و چه زمانی کاربرد دارد؟

Memento برای ذخیره Snapshot مشخصی از State یک Object و بازیابی اون در آینده کاربرد داره، در حالی که جزئیات داخلی State برای استفاده‌کننده فاش نشه. Originator Snapshot رو تولید و Restore می‌کنه و Caretaker مسئول نگه‌داری Snapshotهاست. این Pattern برای Undo، Draft History و Rollback محدود State مناسبه. باید Snapshot شامل داده mutable مشترک نباشه و مقدار ذخیره‌شده و سیاست Retention کنترل بشه. برای اثر خارجی مثل پرداخت، Undo صرفاً با بازگرداندن Object کافی نیست و Compensation لازمه.

**Example** در ویرایش پیش‌نویس یک سند، قبل از تغییر یک Snapshot immutable می‌گیرم. اگر کاربر Undo زد، Draft به نسخه قبل برمی‌گرده. تاریخچه تغییرات رو با تعداد محدود نگه می‌دارم و برای تغییر سند منتشرشده Audit مستقل دارم.

**Follow-up** Originator، Caretaker، Immutable Snapshot، Command Undo و Event Sourcing.

### 1870. What is the Visitor design pattern?

Visitor Design Pattern چیست و چه زمانی انتخاب خوبی است؟

Visitor زمانی مفیده که مجموعه نوع‌های Component تقریباً پایدار باشه ولی نیاز داریم عملیات جدید زیادی روی اون‌ها اضافه کنیم. به‌جای تغییر هر Class برای هر Operation، Behavior جدید رو در Visitor مستقل قرار می‌دیم و Element با accept اجازه اجرای متد مناسب رو می‌ده. در مدل کلاسیک، Double Dispatch کمک می‌کنه Operation وابسته به نوع واقعی Element انتخاب بشه. Trade-off اینه که افزودن نوع Element تازه معمولاً نیاز به تغییر Visitorهای موجود داره. در TypeScript برای Union بسته می‌شه از Exhaustive switch هم استفاده کرد.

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

### 1871. What is the Interpreter design pattern?

Interpreter Design Pattern چیست و چه زمانی برای Rule Engine مناسب است؟

Interpreter برای یک Grammar یا زبان کوچک تعریف می‌شه که عبارت‌هاش رو می‌تونیم به Object یا Node تبدیل و بعد Evaluate کنیم. هر Expression مسئول تفسیر بخش مشخصی از زبان هست و ساختار درختی می‌تونه Expressionهای پیچیده‌تر رو ترکیب کنه. برای Ruleهای محدود و قابل پیش‌بینی مناسبه، اما Grammar بزرگ یا نیاز به Parsing پیچیده ممکنه Parser Generator یا Rule Engine تخصصی بخواد. ورودی کاربر رو به eval پاس نمی‌دم و تعداد Nodeها و عمق درخت رو محدود می‌کنم.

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

## Repository, Unit of Work and Singleton

### 1847. What is the Singleton design pattern?

Singleton Design Pattern چیست و در Node.js چه محدودیتی دارد؟

Singleton الگویی برای کنترل تعداد Instanceهاست که در Scope تعریف‌شده یک Instance مشترک از یک Component فراهم می‌کنه. برای Config ثابت، Client دارای Pool یا Component بدون State مخصوص Request می‌تونه کاربردی باشه. در NestJS معمولاً Container این Lifecycle رو با Scope.DEFAULT مدیریت می‌کنه و نیاز به متغیر global یا static Singleton دستی ندارم. باید توجه کنم در چند Process، Worker یا Pod، Singleton هر Context مستقله؛ برای یکتایی سراسری به Coordination خارجی نیاز داریم.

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

### 1872. What is the Repository design pattern?

Repository Design Pattern چیست و چرا در DDD استفاده می‌شود؟

Repository یک Abstraction برای دسترسی و ذخیره Objectهای Domain مثل Aggregate فراهم می‌کنه تا منطق تجاری درگیر SQL، ORM و ساختار جدول نباشه. ترجیح می‌دم Contractش با زبان Domain تعریف بشه، مثل findById یا save(Order)، و Queryهای گزارش پیچیده از QueryService یا Read Model ارائه بشن. Repository لزوماً یک CRUD Wrapper عمومی روی هر Entity نیست. Transaction Boundary هم باید مشخص باشه تا چند Repository در عملیات تجاری سازگار کار کنن.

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

### 1873. What is the Unit of Work design pattern?

Unit of Work Design Pattern چیست و چگونه Transaction را مدیریت می‌کند؟

Unit of Work تغییرات مرتبط با یک Business Transaction رو هماهنگ می‌کنه تا در یک مرز کاری Persist بشن. بعضی ORMها Objectهای تغییرکرده رو Track و موقع Commit یا Flush هماهنگ می‌کنن. در TypeORM برای اجرای چند عملیات با مرز Transaction مشترک از EntityManager همون Transaction استفاده می‌کنم؛ Repositoryهای تزریق‌شده معمولی ممکنه خارج اون Context اجرا بشن. اگر بخشی از عملیات مربوط به سیستم خارجی باشه، باید Outbox، Saga یا Compensation متناسب طراحی کنیم.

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

### 1874. What is the Specification design pattern?

Specification Design Pattern چیست و چگونه قواعد تجاری را ترکیب می‌کند؟

Specification یک شرط یا Rule تجاری رو پشت Contract استانداردی مثل isSatisfiedBy تعریف می‌کنه. می‌تونم Specificationهای کوچک رو با AND، OR و NOT ترکیب و برای Validation یا Selection مجدداً استفاده کنم. این روش کمک می‌کنه Business Ruleها نام و معنی مشخص داشته باشن. اگر Specification برای Query دیتابیس مصرف می‌شه، باید امکان تبدیل شرط به SQL یا Query Expression رو طراحی کنم؛ بارگذاری همه رکوردها و Filter در حافظه برای داده بزرگ مناسب نیست.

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

### 1902. What are the differences between Active Record and Data Mapper?

تفاوت Active Record و Data Mapper چیست و TypeORM از کدام پشتیبانی می‌کند؟

در Active Record یک Object علاوه بر داده‌ها و رفتار مرتبط، عملیات Persistence خودش مثل save یا remove رو ارائه می‌ده. در Data Mapper، Objectهای Domain/Data از نحوه ذخیره جدا هستن و یک Component بیرونی Mapping بین Object و دیتابیس رو انجام می‌ده. TypeORM امکان استفاده از هر دو سبک رو می‌ده، مثلاً BaseEntity برای Active Record و Repository/DataSource برای Data Mapper Style. برای Domain پیچیده و تست مستقل، تفکیک Persistence از Behavior معمولاً ارزش بیشتری داره.

**Example** در پروژه ساده ممکنه user.save() استفاده کنم. در Order Domain پیچیده، Order رفتار cancel رو داره و OrderRepository در لایه Infrastructure تغییر رو ذخیره می‌کنه. Transaction چند Repository با Context مشترک مدیریت می‌شه.

**Follow-up** TypeORM BaseEntity، DataSource، Repository، Unit of Work، Anemic Domain Model و Persistence Ignorance.

### 1903. How do DAO and Repository patterns differ?

تفاوت DAO و Repository چیست و آیا هر Repository همان DAO است؟

DAO یا Data Access Object بیشتر روی عملیات دسترسی به منبع داده و پنهان کردن جزئیات Query تمرکز داره. Repository در طراحی Domain نقش Contract دسترسی به Aggregate و مجموعه Objectهای تجاری رو ایفا می‌کنه. این دو در پروژه‌های ساده ممکنه شباهت زیادی داشته باشن و نام‌گذاری به معماری بستگی داره. برای Domain پیچیده Repository رو با زبان Use Case و Boundary Aggregate تعریف می‌کنم و عملیات جدول یا Mapping می‌تونه در Infrastructure/DAO قرار بگیره.

**Example** OrderDAO متد selectRowsByStatus برای Query جدول داره، اما OrderRepository می‌تونه findById و save(Order) ارائه بده و Entity و Relationهای لازم برای Aggregate رو بازیابی کنه. گزارش فروش رو از QueryService با DTO می‌خونم تا Aggregate کامل بی‌دلیل Load نشه.

**Follow-up** DAO، Repository، Data Mapper، Aggregate، CQRS و Unit of Work.

## Template and modular design

### 1866. What is the Template Method design pattern?

Template Method Design Pattern چیست و با Strategy چه تفاوتی دارد؟

Template Method ترتیب کلی یک Algorithm رو در یک Operation مشترک تعریف می‌کنه و اجازه می‌ده بعضی مرحله‌ها با Hook یا Methodهای مشخص تغییر کنن. در مدل کلاسیک Base Class اسکلت اجرا رو نگه می‌داره و Subclass بعضی مرحله‌ها رو Override می‌کنه. Strategy معمولاً یک Algorithm یا Behavior قابل تعویض رو با Composition ارائه می‌ده. اگر اسکلت روند ثابته و فقط جزئیات مرحله‌ای عوض می‌شن، Template Method مفیده؛ اگر ترکیب مرحله‌ها زیاد و مستقلن، Pipeline یا Composition می‌تونه ساده‌تر باشه.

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

### 1878. What is the Ports and Adapters pattern?

Ports and Adapters چیست و در Architecture چه کاربردی دارد؟

در Ports and Adapters یا Hexagonal Architecture، منطق اصلی برنامه حول Use Case و Domain طراحی می‌شه. Port قرارداد ارتباط Application با بیرون رو مشخص می‌کنه و Adapter اون Contract رو با HTTP، دیتابیس، Broker یا SDK واقعی پیاده‌سازی می‌کنه. Dependencyها طوری قرار می‌گیرن که منطق اصلی به Framework و جزئیات Infrastructure وابسته نباشه. این معماری تست و تعویض Technology رو ساده‌تر می‌کنه، ولی Boundary و Mapper اضافه هم هزینه دارن؛ برای Domain پیچیده ارزش بیشتری پیدا می‌کنه.

**Example** CreateOrderUseCase از طریق Inbound Port هم از Controller HTTP و هم از Consumer پیام قابل اجراست. در Infrastructure، OrderRepository با TypeORM، PaymentGateway با BankAdapter و EventPublisher با RabbitMQ پیاده‌سازی می‌شن.

**Follow-up** Hexagonal Architecture، Clean Architecture، Dependency Rule، DIP و Adapter Pattern.

### 1886. How do you refactor a god service with SOLID and design patterns?

یک God Service با مسئولیت‌های متعدد دارید؛ چطور با SOLID و Patternها آن را Refactor می‌کنید؟

اول رفتار موجود رو با Trace، تست Regression و مرور Use Caseها ثبت می‌کنم. بعد مسئولیت‌های مستقل و Dependencyهای مستقیم رو پیدا می‌کنم. Logic منسجم Domain رو از I/O جدا می‌کنم و برای مرز خارجی در صورت نیاز Port/Adapter تعریف می‌کنم. رفتارهای متنوع رو با Strategy جدا می‌کنم و برای مصرف‌کننده‌های فعلی Facade موقت نگه می‌دارم تا Migration مرحله‌ای باشه. هدف کاهش Coupling و پیچیدگی تغییره و تعداد کلاس بیشتر به‌تنهایی موفقیت محسوب نمی‌شه.

**Example** UserService هم Authentication، Profile Update، Email و Billing رو مدیریت می‌کنه. Auth و Profile و Billing رو به Moduleهای مشخص تقسیم می‌کنم و به‌تدریج Endpointها رو به Use Caseهای جدید هدایت می‌کنم. Contract API و Testهای قبلی در طول تغییر بررسی می‌شن.

**Follow-up** SRP، Strangler Pattern، Facade، DIP، Module Boundary و Regression Test.

### 1897. What is the Anti-Corruption Layer pattern?

Anti-Corruption Layer چیست و چه مشکلی هنگام Integration حل می‌کند؟

Anti-Corruption Layer یا ACL در DDD مرزی برای ترجمه مدل و معنای داده بین دو Bounded Context یا سیستم مستقل هست. هدف اینه که مدل Legacy یا Provider خارجی مفاهیم Domain داخلی رو تحت تأثیر قرار نده. می‌تونه از Adapter، Mapper، Facade و Service هماهنگ‌کننده تشکیل بشه. ترجمه Semantic اهمیت زیادی داره؛ مثلاً status=SUCCESS در سیستم خارجی ممکنه فقط پذیرش درخواست باشه و در Domain ما به معنی Settled نباشه.

**Example** هنگام اتصال به سیستم حسابداری Legacy، OrderDomain از مفهوم InvoiceIssued خودش استفاده می‌کنه. ACL کدهای وضعیت، واحد مبلغ و مدل تاریخ سیستم حسابداری رو به Contract داخلی تبدیل می‌کنه و داده نامعتبر رو مدیریت می‌کنه.

**Follow-up** Bounded Context، Context Mapping، Adapter، Translation، Ubiquitous Language و DDD.

## Design principles and practical decisions

### 1834. What is a Design Pattern and why do we use it?

Design Pattern چیست و چه زمانی در پروژه از آن استفاده می‌کنیم؟

Design Pattern به یک راهکار طراحی شناخته‌شده برای مسئله‌ای می‌گیم که در نرم‌افزارهای مختلف تکرار می‌شه. Pattern معمولاً مشخص می‌کنه مسئولیت‌ها و رابطه بین Componentها چطور طراحی بشن تا تغییرات آینده راحت‌تر مدیریت بشن. مثلاً ممکنه منطق ثبت سفارش ثابت باشه ولی سرویس پرداخت مرتب تغییر کنه. با دیدن این نوع Variation می‌تونم Contract مشترک و Strategy مناسب تعریف کنم. انتخاب Pattern باید بر اساس نیاز واقعی و میزان Coupling انجام بشه، چون هر Interface و Layer اضافه هزینه نگه‌داری داره.

**Example** اگر در Checkout برای اضافه کردن هر بانک ده نقطه از سیستم رو تغییر می‌دم، ساختار Gateway و انتخاب Provider رو بازطراحی می‌کنم. اگر یک عملیات ساده و ثابت دارم، Function مستقیم ممکنه کافی باشه.

**Follow-up** Design Principle، Architecture Pattern، Anti-pattern، GoF، Overengineering و YAGNI.

### 1841. What is Coupling in software design?

Coupling چیست و Tight Coupling چه مشکلی ایجاد می‌کند؟

Coupling میزان وابستگی بین Componentهاست. اگر تغییر Interface، Schema یا نحوه کار یک Service باعث تغییر گسترده Serviceهای دیگه بشه، Coupling بالاست. تلاش می‌کنم وابستگی‌ها رو به Contract باثبات و داده موردنیاز محدود کنم. همه Dependencyها بد نیستن؛ مثلاً ارتباط Order با Inventory ذاتاً بخشی از Use Case هست. مسئله اینه که از جزئیات داخلی همدیگه آگاه نباشن و مستقل‌تر قابل تغییر و تست باشن.

**Example** اگر OrdersService مستقیماً Entity، Table و Repository داخلی Inventory رو Import کنه و رو Schema اون Query بزنه، تغییر ساختار انبار فروش رو هم خراب می‌کنه. با تعریف reserve و release در Public API انبار، وابستگی به رفتار مشخص محدود می‌شه.

**Follow-up** Tight/Loose Coupling، Abstraction، Module Boundary، DIP و Temporal Coupling.

### 1842. What is Cohesion and how does it relate to Coupling?

Cohesion چیست و تفاوت Cohesion و Coupling چیست؟

Cohesion میزان ارتباط و انسجام رفتارهای داخل یک Component هست. در Class یا Module با High Cohesion، رفتارها حول یک مسئولیت یا Domain مشخص شکل گرفتن و معمولاً با هم تغییر می‌کنن. Coupling رابطه بین Componentهای جدا رو بررسی می‌کنه. هدف رایج من High Cohesion و Low Coupling هست، یعنی داخل Module رفتار منسجم داشته باشه و بیرون از اون به Contract محدود وابسته بشن.

**Example** در Order Aggregate، افزودن Item، محاسبه مبلغ و اعمال محدودیت سفارش به هم مربوطن. تولید PDF و ارسال SMS رو از اون جدا می‌کنم، چون مسئولیت متفاوتی دارن. NotificationModule هم فقط Event لازم رو دریافت می‌کنه.

**Follow-up** SRP، Domain Boundary، Aggregate، God Service و Change Coupling.

### 1843. How do Abstraction and Encapsulation differ?

تفاوت Abstraction و Encapsulation در طراحی نرم‌افزار چیست؟

Abstraction یعنی Contract یا مدل ساده‌ای از رفتار موردنیاز به Caller ارائه بدم و جزئیات غیرضروری رو ازش پنهان کنم. Encapsulation یعنی State و Implementation داخلی یک Component در مرز مشخص مدیریت بشن و تغییرات فقط از طریق رفتارهای معتبر صورت بگیرن. Abstraction کمک می‌کنه وابستگی‌ها به رفتار مشترک شکل بگیرن و Encapsulation کمک می‌کنه Invariant داخلی از بین نره. هر دو به کاهش Coupling کمک می‌کنن ولی روی جنبه‌های متفاوتی از طراحی تمرکز دارن.

**Example** PaymentGateway یک Abstraction برای پرداخت هست. در Order، items و status رو به صورت کنترل‌شده با addItem و markPaid تغییر می‌دم تا هر Caller نتونه مستقیم وضعیت سفارش رو به مقدار نامعتبر تغییر بده.

**Follow-up** Interface، Information Hiding، Aggregate Invariant، DIP و Access Modifiers.

### 1844. Why do engineers favor Composition over Inheritance?

Composition over Inheritance چیست و چه زمانی Composition انتخاب بهتری است؟

Inheritance یک رابطه Subtype ایجاد می‌کنه و Subclass به Contract و تا حدی رفتار Base Class وابسته می‌شه. اگر چند محور مستقل تغییر داشته باشم، Hierarchy می‌تونه تعداد Classهای زیادی تولید کنه. در Composition، Componentهای کوچک رو کنار هم قرار می‌دم و Behavior موردنیاز رو Delegate می‌کنم. این باعث می‌شه ترکیب Implementationها و تست مستقل راحت‌تر بشه. اگر یک رابطه Subtype واقعی و Contract باثبات دارم، Inheritance هم می‌تونه طراحی مناسبی باشه.

**Example** برای ارسال اعلان بهتره EmailSender یا SmsSender و RetryPolicy یا Metrics جدا ترکیب بشن. در این صورت نیازی به Classهایی مثل EmailWithRetryAndLoggingSender، SmsWithRetrySender و ده‌ها ترکیب دیگه نیست.

```ts
interface Sender { send(message: string): Promise<void> }
class NotificationService {
  constructor(private sender: Sender) {}
  notify(message: string) { return this.sender.send(message); }
}
```

**Follow-up** LSP، Strategy، Decorator، Bridge و Fragile Base Class.

### 1845. What are DRY, KISS and YAGNI principles?

DRY، KISS و YAGNI چیستند و چه زمانی باید بین آن‌ها تعادل ایجاد کنیم؟

DRY یعنی دانش یا قانون واحد سیستم رو در چند نقطه مستقل تکرار نکنم، چون تغییر همزمان همه نسخه‌ها خطاپذیره. KISS بر ساده نگه داشتن طراحی تا حد نیاز مسئله تأکید داره. YAGNI می‌گه برای قابلیت فرضی آینده پیچیدگی اضافه نسازیم. گاهی دو قطعه کد ظاهراً مشابه قراره مستقل تغییر کنن؛ یکی کردن اون‌ها با Abstraction اشتباه ممکنه Coupling ایجاد کنه. بنابراین اول مسئله و مسیر تغییر رو می‌فهمم و بعد تصمیم به Reuse می‌گیرم.

**Example** قانون محاسبه Tax در سه Endpoint تکرار شده و باید در TaxCalculator مشترک قرار بگیره. اما Validation User و Invoice فقط به طور اتفاقی مشابه‌ن؛ ساخت یک GenericValidationEngine بزرگ برای هر دو شاید آینده هر Domain رو محدود کنه.

**Follow-up** Overengineering، Wrong Abstraction، WET، Refactoring و SOLID.

### 1846. How do Creational, Structural and Behavioral design patterns differ?

تفاوت Creational، Structural و Behavioral Design Patterns چیست؟

این سه دسته Patternها رو بر اساس نوع مسئله‌ای که حل می‌کنن طبقه‌بندی می‌کنن. Creational روی نحوه ایجاد Object و انتخاب Implementation تمرکز داره، مثل Factory Method و Builder. Structural به ترکیب Class یا Object و Interfaceها مربوطه، مثل Adapter و Decorator. Behavioral نحوه توزیع مسئولیت، انتخاب Algorithm و ارتباط Objectها رو مشخص می‌کنه، مثل Strategy، Observer و State. در یک Use Case ممکنه از هر سه دسته همزمان استفاده کنم.

**Example** در Checkout، Factory یک Gateway مناسب ایجاد می‌کنه، Adapter قرارداد بانک رو تبدیل می‌کنه و Strategy سیاست محاسبه هزینه پرداخت رو عوض می‌کنه. طبقه‌بندی کمک می‌کنه هدف هر Pattern رو بهتر تشخیص بدم.

**Follow-up** GoF، Factory Method، Adapter، Composite، Observer و Strategy.

### 1883. How do you choose the right design pattern without overengineering?

در یک پروژه واقعی چطور Pattern مناسب را انتخاب می‌کنید و از Overengineering جلوگیری می‌کنید؟

اول مسئله رو به شکل دقیق تعریف می‌کنم؛ آیا مشکل پیچیدگی ساخت Object هست، رفتار قابل تغییر داریم، Componentهای ناسازگار داریم یا Workflow چند مرحله‌ای؟ بعد میزان تغییر واقعی، هزینه Dependency و Testability رو بررسی می‌کنم. ساده‌ترین طراحی که Contract و Invariant رو حفظ می‌کنه انتخاب می‌کنم و اگر Variation واقعی شکل گرفت Pattern مناسب رو معرفی می‌کنم. Pattern برای توضیح و مدیریت مسئله‌ست، نه یک هدف مستقل برای زیاد کردن تعداد Classها. بعد از Refactor، تست و Impact روی مصرف‌کننده‌ها رو بررسی می‌کنم.

**Example** اگر Checkout فقط یک Gateway ثابت داره، DI با Contract ساده ممکنه کافی باشه. با ورود Providerهای مختلف، Adapter و Registry مفید می‌شن. اگر Retry و Metrics مشترک شد، Decorator اضافه می‌کنم. همه این مراحل رو بر اساس تغییرات واقعی انجام می‌دم.

**Follow-up** KISS، YAGNI، SOLID، Trade-off، Change Frequency و Architecture Decision Record.

### 1889. How do you test and verify that a design pattern improves a codebase?

چطور اطمینان می‌دهید استفاده از یک Design Pattern کیفیت کد را بهتر کرده است؟

Pattern وقتی مفیده که تغییرات مورد انتظار رو ساده‌تر کنه و Contract روشن‌تری ایجاد کنه. قبل Refactor تست رفتار موجود رو ثبت می‌کنم و بعد بررسی می‌کنم افزودن Implementation جدید چه مقدار تغییر در منطق باثبات نیاز داره. Unit Test برای Strategyهای بدون I/O، Contract Test برای Adapterهای قابل جایگزینی و Integration Test برای Persistence یا Broker واقعی استفاده می‌کنم. Coupling و پیچیدگی مسیر اجرا رو هم در Review می‌سنجم و اگر Pattern فقط Wrapperهای بدون مسئولیت ساخته باشه، ممکنه ساده‌سازی مناسب‌تر بشه.

**Example** بعد از استخراج PaymentGateway، Gateway جدید رو با Contract Testهای مشترک بررسی می‌کنم و می‌بینم CheckoutService بدون تغییر بانک تست‌ها رو پاس می‌کنه. سپس Integration بانک Sandbox، Timeout و Idempotency رو اعتبارسنجی می‌کنم.

**Follow-up** Contract Testing، LSP، Mocking، Architecture Test و Mutation Testing.

### 1892. How do you decide whether duplicated code should be abstracted?

چه زمانی کد تکراری را به یک Abstraction تبدیل می‌کنید و چه زمانی جدا نگه می‌دارید؟

تکرار ظاهری کد همیشه معنی تکرار یک Rule رو نمی‌ده. بررسی می‌کنم آیا دو بخش یک دلیل تغییر و قرارداد مشترک دارن یا صرفاً در حال حاضر مشابه هستن. اگر قانون تجاری واحده، DRY و استخراج Component مشترک جلوی Drift رو می‌گیره. اگر Domainها مستقلن، Abstraction اشتباه می‌تونه هر تغییر یک طرف رو به طرف دیگه منتقل کنه. معمولاً بعد از فهم Variation و نیاز واقعی به Reuse، Refactor تدریجی انجام می‌دم.

**Example** محاسبه totalAmount سفارش در چند Use Case باید از یک Policy مشترک استفاده کنه. اما وضعیت تأیید Document و وضعیت تأیید Payment که هر دو approve دارن ممکنه معنای تجاری متفاوتی داشته باشن، پس اون‌ها رو صرف شباهت نام در BaseApprovalService ادغام نمی‌کنم.

**Follow-up** DRY، Wrong Abstraction، Cohesion، DDD Bounded Context و Composition.

### 1899. What is Polymorphism and how does it support design patterns?

Polymorphism چیست و چه ارتباطی با Design Patternها دارد؟

Polymorphism یعنی بخش استفاده‌کننده بتونه با یک Contract مشترک کار کنه، در حالی که چند Implementation رفتار متفاوتی ارائه می‌دن. در TypeScript معمولاً با Interface یا شکل ساختاری سازگار این رابطه رو بیان می‌کنم و در Runtime متد Implementation واقعی اجرا می‌شه. این قابلیت پایه طراحی Patternهایی مثل Strategy، State و Adapter هست. صرف اینکه Classها Signature مشترک دارن کافی نیست؛ رفتار قراردادی و Invariantها هم باید سازگار باشن تا جایگزینی واقعاً امن باشه.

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

### 1900. What is Separation of Concerns?

Separation of Concerns چیست و چه ارتباطی با SRP دارد؟

Separation of Concerns یعنی جنبه‌های متفاوت یک سیستم مثل Transport، Business Rule، Persistence و Cross-cutting Concerns رو در مرزهای قابل فهم نگه داریم. SRP روی دلیل تغییر یک Component تمرکز داره، در حالی که Separation of Concerns در سطح Module، Layer یا Function هم قابل اعماله. می‌خوام تغییری در API Controller الزاماً باعث تغییر Domain Logic نشه و منطق تجاری به شکل مستقل قابل تست باشه.

**Example** در NestJS، Controller ورودی HTTP و DTO رو دریافت می‌کنه، Application Service روند Use Case رو مدیریت می‌کنه، Domain Ruleهای سفارش رو حفظ می‌کنه و Repository در Infrastructure داده رو ذخیره می‌کنه. Logging و Trace هم می‌تونن Interceptor مشترک داشته باشن.

**Follow-up** SRP، Layered Architecture، Clean Architecture، Cross-cutting Concern و Cohesion.

## Supporting and enterprise patterns

### 1875. What is the Null Object design pattern?

Null Object Design Pattern چیست و چه زمانی مفید است؟

Null Object یک Implementation معتبر از Contract ارائه می‌ده که برای حالت نبود یک قابلیت، رفتار خنثی مشخصی داره. به این ترتیب Consumer لازم نیست در همه Methodها بررسی کنه Dependency null هست یا نه. این الگو زمانی مناسبه که رفتار بدون اثر واقعاً از نظر Domain معتبر باشه. برای Capability حساس یا الزامی مثل Payment، نباید نبود Implementation رو با موفقیت صوری پنهان کنم؛ در اون حالت خطای Config یا رفتار صریح لازم هست.

**Example** برای Notification Metrics در محیط تست می‌تونم NoopMetrics ارائه بدم و Service بدون شرط اضافی observe رو فراخوانی کنه. ولی NoopPaymentGateway که پرداخت انجام‌نشده رو موفق گزارش بده طراحی درستی نیست.

```ts
interface Metrics { observe(name: string, value: number): void }
class NoopMetrics implements Metrics {
  observe(_name: string, _value: number) { /* optional telemetry disabled */ }
}
```

**Follow-up** Default Strategy، Null Handling، Optional Dependency، Fail-fast و Test Double.

### 1876. What is the Object Pool pattern?

Object Pool Pattern چیست و چه زمانی استفاده از آن ارزش دارد؟

Object Pool مجموعه‌ای محدود از Resourceهای قابل استفاده مجدد رو مدیریت می‌کنه. به‌جای ساخت و Destroy کردن Resource پرهزینه برای هر Operation، Caller یکی از Pool می‌گیره و بعد از استفاده برمی‌گردونه. ظرفیت Pool، Wait Timeout، Cleanup و سلامت Resource اهمیت دارن. این Pattern برای Connection و Worker کاربردیه، ولی Pooling Objectهای JS سبک بدون اندازه‌گیری می‌تونه Allocation و پیچیدگی نگه‌داری رو بدتر کنه.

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

### 1877. What is a Data Transfer Object (DTO)?

DTO یا Data Transfer Object چیست و چرا Entity را مستقیماً برنمی‌گردانیم؟

DTO ساختار داده‌ای برای انتقال اطلاعات از یک Boundary به Boundary دیگه هست، مثلاً HTTP Request، Response یا پیام بین سرویس‌ها. با DTO شکل داده API رو مستقل از مدل Persistence و Domain تعریف می‌کنم. این کار کمک می‌کنه تغییر Entity باعث Breaking Change ناخواسته نشه و Fieldهای داخلی یا حساس لو نرن. DTO ممکنه Validation ورودی داشته باشه، ولی تصمیم تجاری و Invariant اصلی در Application/Domain باقی می‌مونن.

**Example** User Entity دارای passwordHash، role و meta داخلی هست. در Response فقط id و displayName رو به UserDto Map می‌کنم و برای PATCH از DTO جدا با Fieldهای مجاز استفاده می‌کنم.

```ts
type UserDto = { id: number; displayName: string };
function toUserDto(user: UserEntity): UserDto {
  return { id: user.id, displayName: user.displayName };
}
```

**Follow-up** DTO، Entity، Value Object، Mapper، Mass Assignment و API Contract.

## Distributed and resilience patterns

### 1879. What is the Circuit Breaker pattern?

Circuit Breaker Pattern چیست و حالت‌های Closed، Open و Half-Open چه معنایی دارند؟

Circuit Breaker برای جلوگیری از ادامه درخواست به Dependencyای استفاده می‌شه که احتمال شکستش بالاست. در Closed درخواست‌ها عادی عبور می‌کنن و خطاها اندازه‌گیری می‌شن. وقتی آستانه مشخص در بازه زمانی نقض شد، Circuit وارد Open می‌شه و درخواست‌ها سریع Reject یا طبق Fallback مناسب مدیریت می‌شن. بعد از Cooldown چند Request محدود در Half-Open برای بررسی Recovery عبور می‌کنن. انتخاب Errorهای مؤثر، Threshold، Deadline و Health Probe اهمیت داره. Circuit Breaker رفتار Dependency را بهتر مدیریت می‌کنه، خودش عامل رفع خرابی نیست.

**Example** اگر API بانک به‌صورت مداوم Timeout بده، CheckoutService نباید Pool اتصال و منابع رو با تلاش‌های بی نتیجه پر کنه. Circuit Open باعث پاسخ سریع و ثبت وضعیت قابل بازیابی پرداخت می‌شه. وقتی Provider دوباره سالم شد، Probeهای محدود مسیر رو به Closed برمی‌گردونن.

**Follow-up** Closed/Open/Half-Open، Retry، Timeout، Bulkhead، Fail-fast و Fallback.

### 1880. What is the Bulkhead pattern?

Bulkhead Pattern چیست و چگونه جلوی Cascading Failure را می‌گیرد؟

Bulkhead منابع یا ظرفیت پردازش چند بخش سیستم رو از هم ایزوله می‌کنه تا اشباع یا خرابی یک بخش کل سرویس رو از کار نندازه. این Isolation می‌تونه با Connection Pool جدا، Semaphore، Queue مستقل، Worker Pool یا Deployment و Cell جدا پیاده بشه. برای هر بخش ظرفیت و رفتار هنگام پر شدن رو مشخص می‌کنم. Trade-off اینه که ظرفیت رزروشده ممکنه همیشه کامل استفاده نشه، اما Blast Radius شکست محدودتر می‌شه.

**Example** سرویس سفارش هم API Recommendation اختیاری و هم Payment حیاتی داره. برای هر کدوم Pool و Concurrency جدا می‌ذارم تا Timeoutهای Recommendation تمام Connectionها رو اشغال نکنه و پرداخت همچنان امکان پیشرفت داشته باشه.

**Follow-up** Resource Isolation، Bounded Concurrency، Load Shedding، Circuit Breaker و Noisy Neighbor.

### 1881. What is the Retry pattern and when is retrying safe?

Retry Pattern چیست و چه زمانی Retry کردن عملیات امن است؟

Retry برای خطاهای موقتی مثل قطعی کوتاه شبکه یا 503 مناسب هست، به شرطی که تعداد Attemptها، Total Deadline و Backoff مشخص باشه. برای جلوگیری از Retry Storm از Exponential Backoff با Jitter استفاده می‌کنم. خطاهای Permanent مثل Validation Error معمولاً Retry نمی‌شن. در عملیات دارای Side Effect باید بدونم Retry دوباره اثر تجاری ایجاد نمی‌کنه؛ به‌خصوص Timeout ممکنه فقط پاسخ رو از بین برده باشه، نه خود عملیات رو.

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

### 1882. What is the Transactional Outbox pattern?

Transactional Outbox Pattern چیست و مشکل Dual Write را چگونه حل می‌کند؟

وقتی یک Business Transaction در دیتابیس انجام می‌شه و باید Event هم به Broker منتشر بشه، دو عملیات مستقل DB Commit و Publish ممکنه یکی موفق و دیگری ناموفق بشه. در Transactional Outbox، تغییر Domain و رکورد Event رو در یک Local Transaction ذخیره می‌کنم. Relay رکوردهای Outbox رو بعد از Commit می‌خونه و منتشر می‌کنه. اگر Relay بعد از Publish و قبل ثبت sent خراب بشه ممکنه پیام دوباره منتشر بشه، پس Consumer باید Idempotent باشه. این طراحی Atomicity ثبت Intent پیام با داده رو فراهم می‌کنه و Delivery نهایی به Relay و Broker وابسته‌ست.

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

### 1884. How would you design a multi-gateway payment system with design patterns?

برای یک سیستم پرداخت با چند Gateway و امکان اضافه شدن بانک جدید چه Patternهایی انتخاب می‌کنید؟

ابتدا PaymentGateway Port رو بر اساس Contract تجاری پرداخت تعریف می‌کنم. برای هر Bank SDK یک Adapter می‌سازم تا Request، Response و خطاها به مدل استاندارد تبدیل بشن. یک Registry یا Factory بر اساس Config و شرایط تجاری Gateway مناسب رو انتخاب می‌کنه. Timeout، Metrics و Retry کنترل‌شده می‌تونن در Decorator یا Policy زیرساختی پیاده‌سازی بشن. مهم‌ترین تصمیم در Failure اینه که اگر وضعیت Charge نامعلومه، نباید خودکار درخواست به بانک دیگه بفرستم و احتمال پرداخت دوباره بسازم. Idempotency Key و Reconciliation لازمن.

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

### 1885. How would you design an extensible notification service?

اگر سامانه ارسال SMS، Email و Push داشته باشید، چطور با Patternها طراحی می‌کنید؟

برای هر کانال یک Contract مناسب مثل NotificationSender دارم و Providerهای خارجی رو با Adapter به اون وصل می‌کنم. اگر روش انتخاب کانال بر اساس Preference یا درجه اهمیت عوض می‌شه، یک Strategy برای DeliveryPolicy تعریف می‌کنم. برای ارسال غیرهمزمان از Command/Job Queue و Worker با Retry Budget استفاده می‌کنم. Template Rendering و ارسال Message دو مسئولیت جدا هستن. اگر Notification چند کانال داره باید وضعیت مستقل هر Delivery و شناسه Deduplication داشته باشه.

**Example** OrderPaid Event پردازش رو آغاز می‌کنه. DeliveryPolicy می‌گه رسید مالی با Email و اعلان سریع با Push ارسال بشه. هر Delivery Job جدا ثبت می‌شه و خرابی SMS اثر مستقیمی روی Email و عملیات اصلی ثبت سفارش نداره.

**Follow-up** Strategy، Adapter، Abstract Factory، Observer/Pub/Sub، Queue و Delivery Retry.

### 1887. How should Timeout, Retry and Circuit Breaker be composed?

Timeout، Retry و Circuit Breaker را با چه ترتیب و محدودیتی ترکیب می‌کنید؟

قبل از انتخاب ترتیب، Deadline کلی Use Case و رفتار هر Attempt رو مشخص می‌کنم. Timeout هر Attempt مانع انتظار طولانی می‌شه، Retry تعداد محدود خطاهای Transient رو تکرار می‌کنه و Circuit Breaker وضعیت سلامت Dependency رو مدیریت می‌کنه. بسته به اینکه Breaker باید شکست هر Attempt یا نتیجه عملیات منطقی رو بسنجه، می‌تونه داخل یا بیرون Retry قرار بگیره. Breaker Open معمولاً علامت توقف Retry هست. برای جلوگیری از Retry Amplification، مسئولیت تلاش مجدد در یک Boundary مشخص و با Budget کلی انجام می‌شه.

**Example** Checkout به بانک ۸۰۰ms Budget می‌ده. هر تماس زیر Deadline خودش Timeout می‌شه و فقط در صورت خطای قابل Retry و باقی ماندن Budget، Attempt تازه انجام می‌شه. Metrics برای تعداد Attempt، وضعیت Circuit و Latency منطقی جدا ثبت می‌شن.

**Follow-up** Decorator order، Circuit Breaker، Exponential Backoff، Retry Budget، AbortSignal و Idempotency.

### 1894. What is the Saga design pattern in microservices?

Saga Pattern چیست و چطور یک Business Transaction بین چند سرویس را مدیریت می‌کند؟

Saga یک Workflow تجاری رو به چند Local Transaction در سرویس‌های مختلف تقسیم می‌کنه. هر مرحله داده خودش رو Commit می‌کنه و اگر مرحله بعد شکست بخوره، Compensation مناسب برای اصلاح اثر مرحله‌های قبلی اجرا می‌شه. در Orchestration یک Coordinator مراحل و State رو مدیریت می‌کنه و در Choreography سرویس‌ها به Eventهای همدیگه واکنش می‌دن. Saga به معنی ACID Transaction سراسری نیست؛ باید وضعیت میانی، Timeout، Retry، Duplicate و Failure خود Compensation رو طراحی کنیم.

**Example** برای ثبت سفارش ابتدا Inventory رزرو می‌شه، بعد بانک Charge می‌کنه و Order تأیید می‌شه. اگر پرداخت ناموفق بود Inventory آزاد می‌شه. اگر پرداخت Settled ولی تأیید سفارش شکست خورد، بر اساس قرارداد Refund/Recovery تعریف‌شده اقدام می‌کنم و هر مرحله Idempotent هست.

**Follow-up** Saga Orchestration، Choreography، Compensating Transaction، Outbox، Eventual Consistency و Timeout.

### 1895. What is the CQRS pattern?

CQRS Pattern چیست و چه زمانی جدا کردن Read و Write ارزش دارد؟

CQRS اصل جداسازی مدل و مسئولیت Commandها که State رو تغییر می‌دن، از Queryها که داده رو می‌خونن، مطرح می‌کنه. وقتی نیازهای Read و Write متفاوتن، می‌تونم روی مسیر Write Invariant و Transaction رو متمرکز و برای Read ساختار Projection بهینه تعریف کنم. CQRS الزاماً دو دیتابیس یا Event Sourcing نمی‌خواد و می‌تونه در یک Monolith با دو مدل کد پیاده بشه. اگر Read Model با Event به‌روز می‌شه باید Lag و Eventual Consistency رو مدیریت کنم.

**Example** برای ثبت Order از Domain Aggregate و Transaction استفاده می‌کنم. برای Dashboard فروش یک Read Model خلاصه با Queryها و Indexهای مناسب دارم. ایجاد Order پیچیدگی گزارش رو وارد Domain نمی‌کنه.

**Follow-up** Command vs Query، Write Model، Read Model، Projection، Event Sourcing و Consistency.

### 1896. What is the Event Sourcing pattern?

Event Sourcing چیست و چه تفاوتی با ذخیره State معمولی دارد؟

در Event Sourcing تاریخچه Eventهای Domain منبع اصلی State محسوب می‌شه. به جای اینکه فقط وضعیت فعلی Aggregate رو Update کنم، Eventهایی مثل OrderCreated، OrderPaid و OrderCancelled به شکل Append ثبت می‌شن و State فعلی از Fold/Replay اون‌ها به دست میاد. برای Stream طولانی می‌تونم Snapshot داشته باشم. Version، Ordering و Schema Evolution Eventها حیاتی هستن. Event Sourcing فراتر از Audit Log ساده‌ست، چون بازسازی State واقعاً به Eventها وابسته‌ست و هزینه طراحی و عملیات بیشتری داره.

**Example** برای سیستم Ledger که تاریخچه دقیق تصمیم‌ها مهمه، جریان Eventهای حساب رو با Expected Version ثبت می‌کنم و Projection موجودی رو از Eventها محاسبه می‌کنم. هنگام تغییر Schema Event قدیمی باید Replay سازگار بمونه.

**Follow-up** Event Store، Snapshot، Replay، Optimistic Concurrency، Projection و CQRS.

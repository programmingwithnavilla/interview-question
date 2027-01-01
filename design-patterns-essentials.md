# Design Patterns — Interview Essentials

81 سؤال مفهومی و سناریومحور برای مصاحبه Senior Backend و Technical Lead، شامل هر پنج اصل SOLID و سؤالات مستقل درباره DRY، KISS، YAGNI و Coupling. در [HTML](index.html) از Pattern Essentials استفاده کن.

## SOLID principles

### 1835. What is SOLID and what problem does it solve?

SOLID چیست و پنج اصل آن چه مشکلی را حل می‌کنند؟

SOLID شامل پنج اصل طراحی است که به ساخت نرم‌افزار قابل تغییر، قابل تست و قابل نگهداری کمک می‌کنند. Single Responsibility Principle بر مسئولیت منسجم هر Component تمرکز دارد. Open/Closed Principle امکان توسعه رفتارهای متغیر را بدون اصلاح مکرر منطق باثبات فراهم می‌کند. Liskov Substitution Principle به سازگاری رفتار Implementationهای قابل جایگزینی می‌پردازد. Interface Segregation Principle وابستگی Client را به Contract موردنیازش محدود می‌کند و Dependency Inversion Principle جهت وابستگی‌ها را به سمت Abstraction قرار می‌دهد. این اصول در کنار هم احتمال سرایت تغییر از یک بخش به بخش دیگر را کاهش می‌دهند.

**Example** در Checkout، محاسبه مالیات، درگاه پرداخت و ارسال اعلان مسئولیت‌های جدا دارن. ChargeGateway یک Abstraction مشترک برای چند بانک و یک Mock آزمایشی هست. وقتی بانک جدید اضافه می‌شه، منطق سفارش ثابت می‌مونه و تمام درگاه‌ها یک Contract Test مشترک رو پاس می‌کنن.

**Follow-up** SRP، OCP، LSP، ISP، DIP، Coupling و Cohesion.

### 1836. What is the Single Responsibility Principle (SRP)?

Single Responsibility Principle یا SRP چیست؟

Single Responsibility Principle یا SRP می‌گوید یک Class یا Module باید یک دلیل مشخص برای تغییر داشته باشد. یعنی رفتارهایی که به یک مسئولیت و مجموعه تصمیم‌های مشترک مربوط هستند کنار هم قرار بگیرند. اگر یک Service چند مسئولیت مستقل را انجام دهد، تغییر هرکدام از آن‌ها همان Service و تست‌های مرتبط با بقیه را درگیر می‌کند. معیار این اصل تعداد Method یا تعداد خطوط کد نیست، بلکه ارتباط بین رفتارهای داخل Component و دلایل تغییر آن‌هاست. رعایت SRP باعث افزایش Cohesion و ساده‌تر شدن تست و نگهداری می‌شود.

**Example** در InvoiceService، محاسبه مالیات رو به TaxCalculator، ساخت PDF رو به InvoiceRenderer و ارسال ایمیل رو به NotificationGateway می‌دم. CreateInvoiceUseCase ترتیب این کارها رو مدیریت می‌کنه. با تغییر قالب PDF فقط Renderer رو تغییر می‌دم و تست‌های محاسبه مالیات مستقل می‌مونن.

**Follow-up** Cohesion، Separation of Concerns، Application Service، God Service و Aggregate.

### 1837. What is the Open/Closed Principle (OCP)?

Open/Closed Principle یا OCP چیست و چگونه در Backend رعایت می‌شود؟

Open/Closed Principle یا OCP می‌گوید یک Component باید برای توسعه رفتارهای موردنیاز آماده باشد و منطق باثبات آن برای هر رفتار جدید به بازنویسی نیاز نداشته باشد. ابتدا رفتار ثابت و رفتار متغیر را شناسایی می‌کنیم. سپس برای بخش متغیر یک Extension Point، مانند Interface مشترک، تعریف می‌کنیم تا Implementation جدید قابل اضافه شدن باشد. بخش اصلی همچنان با همان Contract کار می‌کند. اگر Requirement اصلی یا قرارداد تغییر کند، اصلاح کد موجود لازم است. OCP در برابر تغییرات مشخص و قابل پیش‌بینی معنا پیدا می‌کند.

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

### 1838. What is the Liskov Substitution Principle (LSP)?

Liskov Substitution Principle یا LSP چیست و چه زمانی نقض می‌شود؟

Liskov Substitution Principle یا LSP می‌گوید هر Implementation از یک Base Type باید بتواند جایگزین آن شود و رفتار مورد انتظار مصرف‌کننده را حفظ کند. برای اینکه این جایگزینی امن باشد، فقط تطابق نام Methodها و Type خروجی کافی نیست. Implementation جدید باید ورودی‌های معتبر قرارداد پایه را بپذیرد، تضمین‌های نتیجه را حفظ کند و خطاها و Invariantهای توافق‌شده را رعایت کند. اگر Caller برای اجرای همان عملیات به تشخیص نوع کلاس واقعی نیاز پیدا کند، قرارداد باید بررسی شود. Contract Test مشترک ابزاری برای سنجش این سازگاری رفتاری است.

**Example** فرض کن PaymentGateway تضمین می‌کنه در صورت موفقیت transactionId برگردونه. اگر یک درگاه جدید برای پرداخت موفق مقدار undefined بده، Caller دیگه نمی‌تونه روی قرارداد قبلی حساب کنه. درگاه باید پاسخ بانک رو به Contract مشترک تبدیل کنه؛ قابلیت Refund که همه بانک‌ها ندارن هم Interface جدا می‌خواد.

**Follow-up** Behavioral Subtyping، Precondition، Postcondition، ISP، Contract Testing و Exception Contract.

### 1839. What is the Interface Segregation Principle (ISP)?

Interface Segregation Principle یا ISP چیست و چه مزیتی دارد؟

Interface Segregation Principle یا ISP می‌گوید وابستگی یک Client باید محدود به قابلیت‌هایی باشد که واقعاً برای انجام کار خودش نیاز دارد. یک Interface بزرگ که چند مسئولیت مستقل را یکجا تعریف می‌کند، مصرف‌کنندگان و پیاده‌سازی‌ها را به Methodهای نامرتبط وابسته می‌کند. تغییر یکی از آن قابلیت‌ها می‌تواند کلاس‌ها یا Mockهایی را که هیچ استفاده‌ای از آن ندارند درگیر کند. با تعریف Interfaceهای کوچک و منسجم بر اساس Capability، هر Client فقط قرارداد موردنیاز خود را دریافت می‌کند. یک Class می‌تواند چند Interface مرتبط را پیاده‌سازی کند.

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

### 1840. What is the Dependency Inversion Principle (DIP)?

Dependency Inversion Principle یا DIP چیست و Dependency چگونه معکوس می‌شود؟

Dependency Inversion Principle یا DIP به جهت وابستگی بین منطق اصلی سیستم و جزئیات فنی مربوط است. لایه High-level مسئول Business Rule و لایه Low-level مسئول نحوه ارتباط با دیتابیس، بانک یا سایر منابع است. به جای وابستگی مستقیم Business Logic به یک کلاس Infrastructure، قرارداد موردنیاز در سمت Application تعریف می‌شود و Implementation فنی آن را پیاده‌سازی می‌کند. بنابراین هر دو طرف به Abstraction وابسته می‌شوند و تغییر Technology یا Provider الزاماً منطق تجاری را درگیر نمی‌کند. DI می‌تواند برای تزریق Implementation انتخاب‌شده استفاده شود و DIP ساختار این وابستگی را تعیین می‌کند.

**Example** CheckoutService به Interface به نام PaymentGateway وابسته می‌شه، MellatAdapter و MockGateway اون رو پیاده‌سازی می‌کنن. چون Interface در Runtime وجود نداره، در NestJS با Symbol Token و Provider مناسب Implementation رو تزریق می‌کنم. برای اضافه کردن بانک جدید منطق Checkout تغییر نمی‌کنه.

**Follow-up** Dependency Injection، IoC، Composition Root، Ports and Adapters و Dependency Rule.

### 1893. How would you fix an interface that violates LSP and ISP?

اگر بعضی Providerها متدهای یک Interface را پشتیبانی نکنند، چطور LSP و ISP را رعایت می‌کنید؟

وقتی یک Interface هم قابلیت‌های نامرتبط دارد و هم بعضی از Implementationها نمی‌توانند رفتار وعده‌داده‌شده را حفظ کنند، ابتدا نیاز مصرف‌کنندگان واقعی را شناسایی می‌کنیم. طبق ISP، قابلیت‌های مستقل به Contractهای منسجم‌تر منتقل می‌شوند. سپس طبق LSP، ورودی معتبر، تضمین خروجی و Failureهای هر Contract را دقیق تعریف می‌کنیم و پیاده‌سازی‌هایی را ثبت می‌کنیم که واقعاً آن رفتار را ارائه دهند. Contract Test مشترک به بررسی سازگاری کمک می‌کند و مصرف‌کنندگان نیز فقط Interface موردنیاز خودشان را دریافت می‌کنند.

**Example** یک درگاه GiftCard فقط charge داره اما قبلاً RefundGateway رو implements کرده و refund همیشه Exception می‌داده. توکن REFUND_GATEWAY فقط برای بانک‌های پشتیبان ثبت می‌شه و RefundUseCase قبل عملیات Capability رو بررسی می‌کنه.

**Follow-up** Interface Segregation، Liskov Substitution، Capability Registry، Contract Test و NestJS Provider Token.

### 1898. What is a Service Locator and why is constructor injection often preferable?

Service Locator چیست و چه تفاوتی با Constructor Injection دارد؟

Service Locator سازوکاری است که به یک Class امکان می‌دهد Dependency موردنیاز خود را از یک Registry یا Container پیدا کند. چون Class در داخل منطق خود Dependency را Resolve می‌کند، بعضی نیازهای آن در Constructor دیده نمی‌شوند. در Constructor Injection تمام Dependencyهای لازم به صورت صریح تعریف می‌شوند و Component بیرونی آن‌ها را تأمین می‌کند. این کار فهم ساختار وابستگی، ساخت تست و جایگزینی Implementation را ساده‌تر می‌کند. اگر انتخاب Dependency واقعاً در Runtime انجام می‌شود، بهتر است Resolve پویا در یک Boundary مشخص مانند Plugin Registry متمرکز شود.

**Example** اگر CheckoutService در متد charge خودش container.get('payment') صدا بزنه، تست سازنده Dependency پنهان رو نمی‌بینه. Constructor با PaymentGateway مشخص طراحی قابل فهم‌تری داره. Resolver پویا برای انتخاب Strategy در یک Component تخصصی باقی می‌مونه.

**Follow-up** Dependency Injection، IoC Container، NestJS ModuleRef، Hidden Dependency و Composition Root.

### 1901. What is Dependency Injection as a design pattern?

Dependency Injection به‌عنوان Design Pattern چیست و چه چیزی را از کلاس جدا می‌کند؟

Dependency Injection یعنی مسئولیت ساخت و تأمین وابستگی‌های یک Component به بیرون آن منتقل شود. Class وابستگی موردنیاز را در Constructor، Parameter یا شکل مناسب دیگری اعلام می‌کند و یک Composition Root یا Container Implementation موردنظر را در اختیارش قرار می‌دهد. این طراحی باعث شفافیت Dependencyها، ساده‌تر شدن تست و امکان مدیریت Lifecycle می‌شود. برای پیاده‌سازی DI الزاماً به Framework نیاز نداریم و می‌توان Objectها را به‌صورت دستی هم به هم متصل کرد. اگر Class علاوه بر دریافت بیرونی Dependency به Abstraction وابسته باشد، می‌توان جهت طراحی را طبق DIP نیز مدیریت کرد.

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

Strategy Pattern برای زمانی مناسب است که یک عملیات می‌تواند با چند Algorithm یا روش مستقل انجام شود. هر Strategy قرارداد مشترکی را پیاده‌سازی می‌کند و Context اجرای عملیات را به Strategy انتخاب‌شده واگذار می‌کند. بنابراین Context نیازی به داشتن منطق داخلی تمام الگوریتم‌ها ندارد. انتخاب Strategy می‌تواند هنگام ساخت یا در زمان اجرا بر اساس شرایط انجام شود. با اضافه شدن یک رفتار جدید، Implementation مستقل تعریف می‌کنیم و بخش ثابت عملیات همچنان از همان Interface استفاده می‌کند.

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

State Pattern رفتار یک Object را بر اساس State فعلی آن مدیریت می‌کند. برای هر وضعیت، یک State Object یا رفتار مشخص تعریف می‌شود و Context عملیات را به State فعلی واگذار می‌کند. Stateها یا Context قوانین Transition به وضعیت بعدی را نیز مدیریت می‌کنند. این ساختار در سیستم‌هایی مفید است که رفتار یک عملیات با وضعیت جاری تغییر می‌کند و شرط‌های مرتبط با وضعیت مرتب در کد تکرار می‌شوند. برای مدل‌های ساده‌تر، State Machine با Transition Table می‌تواند همین قوانین را با پیچیدگی کمتر بیان کند.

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

State Pattern رفتار مجاز در هر وضعیت را مشخص می‌کند، اما درخواست‌های همزمان ممکن است یک State اولیه را بخوانند و هر دو Transition معتبر به نظر برسند. برای جلوگیری از Transition ناسازگار باید بررسی State و ثبت State جدید به شکل اتمیک یا با کنترل Concurrency انجام شود. با Conditional Update بر اساس State/Version یا Transaction و Lock مناسب می‌توان تشخیص داد کدام درخواست موفق به تغییر وضعیت شده است. انتشار Event یا Side Effect باید وابسته به تغییر موفق باشد و در مواجهه با Retry اثر تکراری ایجاد نکند.

**Example** دو درخواست pay و cancel همزمان روی Order pending می‌رسن. اگر هر دو ابتدا pending بخونن، باید در DB فقط یکی بتونه شرط status='pending' رو تغییر بده. Event PaymentCaptured هم فقط بعد تغییر معتبر منتشر می‌شه.

```sql
UPDATE orders SET status = 'paid', version = version + 1
WHERE id = $1 AND status = 'pending' AND version = $2
RETURNING id, status, version;
```

**Follow-up** State Machine، Race Condition، Compare-and-set، Optimistic Lock، Transactional Outbox و Idempotency.

### 1890. How do you choose between Strategy, State and Command in a real workflow?

در یک Workflow واقعی چگونه بین Strategy، State و Command تصمیم می‌گیرید؟

Strategy، State و Command در یک Workflow نقش‌های متفاوتی دارند. Strategy زمانی انتخاب می‌شود که چند روش برای انجام یک عملیات واحد وجود داشته باشد. State رفتار و عملیات مجاز یک Object را در طول Lifecycle و Transitionهای بین وضعیت‌ها مدیریت می‌کند. Command درخواست انجام یک عمل را مستقل از زمان یا نحوه اجرای آن به شکل Object یا Message بیان می‌کند. بنابراین یک Command می‌تواند با رسیدن به Handler، State فعلی را بررسی کند و برای بخشی از اجرا از Strategy مناسب استفاده کند.

**Example** در OrderModule، ShippingCostStrategy روش محاسبه هزینه ارسال رو تعیین می‌کنه. OrderState مشخص می‌کنه آیا سفارش اجازه cancel داره. CancelOrderCommand Intent لغو رو به Handler می‌بره و Handler Transition رو با Transaction انجام می‌ده.

**Follow-up** Behavioral Patterns، State Machine، Strategy Context، Command Handler و CQRS.

## Factories and Builder

### 1848. What is a Simple Factory pattern?

Simple Factory چیست و چه کاربردی دارد؟

Simple Factory یک Function یا Component است که مسئول ساخت و انتخاب Object مناسب برای Client است. مصرف‌کننده اطلاعاتی مانند نوع محصول یا Provider را به Factory می‌دهد و یک Object سازگار با Contract موردانتظار دریافت می‌کند. Factory تصمیم می‌گیرد کدام کلاس Concrete و چه تنظیماتی برای ساخت آن لازم است. این جداسازی باعث می‌شود کد مصرف‌کننده با اضافه شدن Implementationهای جدید مجبور به شناخت Constructorهای مختلف نباشد. اگر انتخاب‌ها مرتب گسترش پیدا کنند، Factory می‌تواند از Registry یا Configuration برای مدیریت آن‌ها استفاده کند.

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

Factory Method الگویی است که تصمیم مربوط به ساخت یک Product را در یک Method قابل تغییر قرار می‌دهد. در ساختار کلاسیک، Creator اصلی منطق استفاده از محصول را دارد و Subclass از طریق Override کردن Factory Method مشخص می‌کند کدام محصول Concrete ساخته شود. چون Creator با Product Interface کار می‌کند، می‌توان نوع محصول را تغییر داد و مراحل اصلی Algorithm همچنان ثابت بمانند. تفاوت آن با Simple Factory در وجود یک نقطه Extension در Creator است. در TypeScript می‌توان در صورت مناسب بودن، همان جداسازی را با یک Factory Function تزریقی انجام داد.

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

Abstract Factory یک Contract برای ایجاد مجموعه‌ای از محصولات مرتبط است که باید از نظر سازگاری با یکدیگر هماهنگ باشند. هر Concrete Factory یک خانواده مشخص از Objectها را می‌سازد و مصرف‌کننده فقط همان Factory Interface را می‌شناسد. این موضوع اجازه می‌دهد با تعویض Factory، Implementation تمام محصولات مربوط به یک Provider یا Environment با هم تغییر کند. افزودن خانواده جدید معمولاً ساده است، ولی اضافه کردن یک نوع محصول جدید به Contract ممکن است نیاز به اصلاح همه Concrete Factoryها داشته باشد.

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

Builder فرآیند ساخت Object دارای گزینه‌ها یا مراحل متعدد را از خود Object جدا می‌کند. به جای نیاز به یک Constructor طولانی، Builder اطلاعات موردنیاز را مرحله‌به‌مرحله دریافت می‌کند و در پایان با build یک محصول کامل ایجاد می‌کند. این ساختار به‌خصوص برای تنظیمات وابسته به هم، مقادیر اختیاری و Validation نهایی مفید است. در زمان build باید همه شرایط لازم بررسی شوند و محصول نهایی وضعیت معتبر و مستقل داشته باشد. برای Object با چند فیلد ساده، یک Options Object می‌تواند همان نیاز را با ساختار کمتر پوشش دهد.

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

Prototype Pattern روشی برای ایجاد Object جدید از طریق Clone کردن یک نمونه از قبل موجود است. وقتی ساخت یک Object از صفر پرهزینه است یا می‌خواهیم نمونه‌های مشابهی با تغییرات محدود بسازیم، یک Prototype به عنوان مبنای ساخت نگه می‌داریم و از روی آن نمونه جدید ایجاد می‌کنیم. Clone باید مشخص کند کدام Stateها مستقل کپی می‌شوند و کدام Resourceها یا Referenceها عمداً مشترک می‌مانند. انتخاب Shallow Copy یا Deep Copy به ساختار داده، Domain و Lifecycle آن بستگی دارد.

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

Adapter Pattern برای ایجاد سازگاری بین دو Interface متفاوت استفاده می‌شود. وقتی یک سیستم به Contract مشخصی وابسته است ولی Component خارجی نام Method، فرمت داده یا رفتار متفاوتی دارد، Adapter Contract مورد انتظار سیستم را پیاده‌سازی می‌کند و فراخوانی‌ها را به API خارجی تبدیل می‌کند. نتیجه و خطاهای سیستم خارجی نیز به شکل قرارداد داخلی برگردانده می‌شوند. با این روش می‌توان Componentهای خارجی یا Legacy را وارد سیستم کرد و Business Logic را از تغییر جزئیات SDK و پروتکل مستقل نگه داشت.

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

Facade یک Interface سطح بالاتر برای ساده کردن استفاده از یک Subsystem است. بعضی عملیات‌ها به فراخوانی چند Component و رعایت ترتیب مشخص بین آن‌ها نیاز دارند. Facade یک نقطه ورود معنادار ارائه می‌دهد و هماهنگی این اجزا را پشت API ساده خود انجام می‌دهد. مصرف‌کننده برای انجام Use Case نیازی به شناخت همه مراحل داخلی ندارد. لازم است مسئولیت Facade به هماهنگی مناسب محدود باشد تا Business Ruleهای نامرتبط در آن جمع نشوند و خودش به God Service تبدیل نشود.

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

Decorator Pattern امکان افزودن رفتار به یک Object را از طریق Composition فراهم می‌کند. Decorator همان Interface اصلی را پیاده‌سازی می‌کند و یک Instance از Component موردنظر را دریافت می‌کند. هنگام اجرا می‌تواند قبل از فراخوانی Component، بعد از آن یا هنگام Failure رفتار تکمیلی انجام دهد. به این ترتیب رفتارهایی مانند Logging، Metrics یا Retry می‌توانند مستقل ترکیب شوند و Core Logic بدون تغییر استفاده شود. حفظ Contract و تعیین ترتیب Decoratorها برای جلوگیری از تغییر ناخواسته نتیجه اهمیت دارد.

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

Proxy Pattern یک Object نماینده برای دسترسی به Object یا Resource اصلی ایجاد می‌کند. Client از Interface Proxy استفاده می‌کند و Proxy تصمیم می‌گیرد فراخوانی چه زمانی، با چه شرایطی یا از چه مسیری به Target منتقل شود. Virtual Proxy ساخت Resource را به تأخیر می‌اندازد، Protection Proxy دسترسی را کنترل می‌کند و Remote Proxy جزئیات ارتباط با Object بیرونی را مدیریت می‌کند. هدف Proxy کنترل دسترسی و Lifecycle مربوط به Target است و قرارداد نتیجه و Failure باید برای مصرف‌کننده روشن باقی بماند.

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

Bridge Pattern دو محور مستقل تغییر را از یکدیگر جدا می‌کند تا Abstraction و Implementation بتوانند مستقل گسترش پیدا کنند. بخش Abstraction رفتار سطح بالای موردنیاز Client را تعریف می‌کند و به یک Implementor Interface وابسته است که جزئیات اجرا را فراهم می‌کند. با Composition می‌توان هر Abstraction را با Implementation مناسب ترکیب کرد. اگر این دو محور در Inheritance واحد قرار بگیرند، ممکن است برای هر ترکیب به کلاس جدید نیاز داشته باشیم. Bridge افزایش تعداد کلاس‌ها و وابستگی بین دو محور تغییر را کنترل می‌کند.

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

Composite Pattern برای مدل کردن ساختارهای درختی استفاده می‌شود که در آن‌ها یک Object می‌تواند عضو ساده یا گروهی از Objectهای مشابه باشد. Leaf و Composite یک Interface مشترک دارند و Composite اجرای عملیات را به فرزندان خود منتقل می‌کند. در نتیجه Client می‌تواند با یک عنصر یا کل مجموعه از طریق همان قرارداد کار کند. اگر Composite قابلیت‌هایی مثل اضافه کردن Child دارد که برای Leaf معنی ندارند، نحوه مدل کردن آن قابلیت باید مشخص باشد تا Contract مشترک به عملیات نامعتبر وابسته نشود.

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

Flyweight Pattern برای کاهش مصرف حافظه در سیستم‌هایی با تعداد زیاد Object مشابه طراحی شده است. اطلاعات پایدار و قابل اشتراک بین Objectها در یک Flyweight مشترک نگهداری می‌شود و داده مخصوص هر استفاده‌کننده به صورت مجزا به عملیات منتقل می‌شود. در این الگو Intrinsic State باید قابل اشتراک و معمولاً Immutable باشد و Extrinsic State متعلق به Context استفاده‌کننده است. اگر داده قابل تغییر چند Object ناخواسته مشترک شود، رفتار آن‌ها روی هم اثر می‌گذارد. سود این الگو باید با Profile حافظه و هزینه دسترسی اندازه‌گیری شود.

**Example** در سیستم تولید گزارش، هزاران رکورد ممکنه از یک Template ثابت شامل ستون‌ها و فرمت‌ها استفاده کنن. Template رو برای هر نوع یک بار نگه می‌دارم و مقدار واقعی رکورد رو هنگام Render پاس می‌دم. برای Templateهای Dynamic یک Cache محدود لازم دارم.

**Follow-up** Intrinsic/Extrinsic State، Immutable Object، Cache، Object Pool و Memory Profiling.

### 1891. How do Adapter, Bridge and Facade differ in a multi-provider system?

در سیستم Multi-provider تفاوت Adapter، Bridge و Facade چیست؟

Adapter قرارداد اختصاصی یک Provider را به Interface مشترک سیستم تبدیل می‌کند. Bridge زمانی کاربرد دارد که دو محور رفتار به صورت مستقل تغییر می‌کنند و باید بتوانیم ترکیب آن‌ها را بدون ایجاد Class برای هر ترکیب بسازیم. Facade یک API سطح بالاتر برای عملیات پیچیده ارائه می‌دهد و هماهنگی چند Component را پشت آن قرار می‌دهد. در سیستم چند Provider می‌توان ابتدا سازگاری هر Provider را با Adapter ایجاد کرد، محورهای مستقل تغییر را با Bridge مدیریت کرد و مسیر استفاده Client را با Facade ساده‌تر کرد.

**Example** EmailProviderAdapter API خارجی SendGrid رو به Sender Contract تبدیل می‌کنه. Notification و Channel با Bridge مستقل ترکیب می‌شن. NotificationFacade برای Caller متد notifyOrderStatus داره و انتخاب Template و کانال و Job Queue رو هماهنگ می‌کنه.

**Follow-up** Structural Patterns، Target Interface، Abstraction/Implementation، Facade Boundary و Composition.

## Command, Chain and Observer

### 1862. What is the Observer design pattern?

Observer Design Pattern چیست و چگونه وابستگی بین اجزا را کاهش می‌دهد؟

Observer Pattern یک رابطه یک‌به‌چند بین Subject و Observerها تعریف می‌کند. Observerها علاقه خود به دریافت یک رخداد یا تغییر وضعیت را با ثبت Listener اعلام می‌کنند و Subject در زمان تغییر به آن‌ها اطلاع می‌دهد. در نتیجه رفتار واکنشی هر Observer می‌تواند مستقل از Subject توسعه پیدا کند. نحوه ثبت و حذف Subscription، ترتیب اجرا و مدیریت Failure به پیاده‌سازی بستگی دارند. در Node.js استفاده از EventEmitter نمونه‌ای از این مدل ارتباط داخلی است.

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

Publish/Subscribe یک الگوی ارتباطی است که تولیدکننده پیام و مصرف‌کنندگان آن را از طریق کانال یا Topic از یکدیگر جدا می‌کند. Publisher پیام را منتشر می‌کند و Subscriberهایی که برای آن Topic ثبت شده‌اند آن را دریافت می‌کنند. Publisher نیازی به شناخت مستقیم Consumerها یا تعداد آن‌ها ندارد. در حالت توزیع‌شده، Message Broker می‌تواند Routing، Persistence و Delivery را مدیریت کند. قابلیت‌هایی مانند ACK، Retry، ترتیب و دوام پیام باید متناسب با تضمین‌های Broker و نیاز تجاری طراحی شوند.

**Example** OrderService بعد از Commit رویداد OrderCreated رو از Outbox منتشر می‌کنه و NotificationService و AnalyticsService مستقل مصرف می‌کنن. اگر یکی Down باشه، Broker با تنظیم مناسب پیام رو نگه می‌داره و Consumer Idempotent دوباره پردازشش می‌کنه.

**Follow-up** Event-driven Architecture، RabbitMQ Exchange، Kafka Topic، Fan-out، ACK و Idempotency.

### 1864. What is the Command design pattern?

Command Design Pattern چیست و چگونه در NestJS Backend استفاده می‌شود؟

Command Pattern یک درخواست انجام عملیات را به شکل یک Object یا Message مستقل در سیستم مدل می‌کند. آن Command شامل اطلاعات لازم برای شناسایی عملیات و پارامترهای آن است و اجرای رفتار توسط خود Command کلاسیک یا یک Handler جدا انجام می‌شود. با این ساختار، فرستنده درخواست به جزئیات اجرای عملیات وابسته نمی‌شود. همچنین Command را می‌توان در Bus، Queue، History یا Scheduler مدیریت کرد. عملیات قابل Retry یا دارای اثر خارجی باید قرارداد Idempotency و Failure مشخص داشته باشند.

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

Chain of Responsibility مسئولیت پردازش یک درخواست را بین چند Handler سازمان‌دهی می‌کند. هر Handler وظیفه مشخصی دارد و می‌تواند درخواست را پردازش کند، رد کند یا به Handler بعدی منتقل کند. ترتیب Chain خارج از Consumer تعریف می‌شود، بنابراین Client فقط نقطه ورود زنجیره را می‌شناسد. این الگو برای فرآیندهایی مانند Validation و بررسی Policy مفید است، به شرط اینکه قواعد توقف، ادامه جریان و مدیریت خطا واضح باشند. تغییر یک مرحله نیاز کمتری به دستکاری سایر Handlerها ایجاد می‌کند.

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

Mediator Pattern ارتباط بین چند Component را از طریق یک واسط هماهنگ‌کننده مدیریت می‌کند. به جای اینکه هر Component مستقیماً با تعداد زیادی Component دیگر ارتباط داشته باشد، اطلاعات یا درخواستش را به Mediator می‌دهد و Mediator هماهنگی لازم را انجام می‌دهد. به این ترتیب Coupling مستقیم بین اجزا کاهش پیدا می‌کند و تغییر نحوه همکاری در یک محل مشخص مدیریت می‌شود. Mediator باید روی هماهنگی یک فرآیند یا گروه مشخص تمرکز کند تا Business Logic و مسئولیت تمام اجزا در یک God Object جمع نشود.

**Example** در Checkout، OrderService و InventoryService و PaymentService به جای داشتن Circular Dependency مستقیم، توسط CheckoutCoordinator هماهنگ می‌شن. Coordinator ترتیب Use Case رو مدیریت می‌کنه ولی هر Service قوانین خودش رو نگه می‌داره.

**Follow-up** Mediator vs Observer، Orchestration، Saga، Application Service و Circular Dependency.

### 1868. What is the Iterator design pattern?

Iterator Design Pattern چیست و چه تفاوتی با Iterator Protocol در JavaScript دارد؟

Iterator Pattern روشی برای پیمایش عناصر یک Collection فراهم می‌کند بدون اینکه مصرف‌کننده نیاز به شناخت ساختار داخلی آن Collection داشته باشد. Iterator وضعیت پیمایش را نگه می‌دارد و به ترتیب Element بعدی یا پایان داده‌ها را اعلام می‌کند. در JavaScript، قرارداد Iterator با متد next و مقادیر value و done بیان می‌شود و Iterable سازوکار ساخت Iterator را فراهم می‌کند. برای داده‌های غیرهمزمان نیز Async Iterator امکان خواندن مرحله‌ای از Stream، Cursor یا منبع Async را ارائه می‌دهد.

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

Memento Pattern برای ذخیره وضعیت یک Object و بازیابی آن در زمان بعد استفاده می‌شود، در حالی که Encapsulation مدل حفظ می‌شود. Object اصلی یا Originator یک Snapshot از State لازم ایجاد می‌کند و Component دیگری آن را نگه می‌دارد. هنگام Restore، Originator وضعیت معتبر خودش را از روی Memento بازیابی می‌کند. این الگو برای Undo یا Checkpoint مفید است، ولی اگر State به داده‌های حجیم یا منابع بیرونی وابسته باشد، هزینه ذخیره Snapshot و نحوه سازگاری Restore باید در طراحی مشخص شود.

**Example** در ویرایش پیش‌نویس یک سند، قبل از تغییر یک Snapshot immutable می‌گیرم. اگر کاربر Undo زد، Draft به نسخه قبل برمی‌گرده. تاریخچه تغییرات رو با تعداد محدود نگه می‌دارم و برای تغییر سند منتشرشده Audit مستقل دارم.

**Follow-up** Originator، Caretaker، Immutable Snapshot، Command Undo و Event Sourcing.

### 1870. What is the Visitor design pattern?

Visitor Design Pattern چیست و چه زمانی انتخاب خوبی است؟

Visitor Pattern عملیات قابل انجام روی یک مجموعه از Objectهای دارای نوع متفاوت را از ساختار خود آن Objectها جدا می‌کند. هر Element متدی مانند accept دارد که Visitor را دریافت می‌کند و اجازه می‌دهد عملیات متناسب با نوع همان Element اجرا شود. به این ترتیب می‌توان عملیات جدیدی تعریف کرد بدون اینکه منطق همه عملیات‌ها داخل کلاس‌های اصلی مدل جمع شود. این الگو زمانی مناسب‌تر است که نوع Elementها نسبتاً پایدار باشند و عملیات جدید مرتب اضافه شوند. افزودن Element جدید معمولاً نیاز به تغییر Contract و پیاده‌سازی Visitorها دارد.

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

Interpreter Pattern برای مدل کردن قواعد یک زبان یا Expression ساده و اجرای معنی آن استفاده می‌شود. هر بخش از Grammar یا Expression با Component مشخصی نمایش داده می‌شود و Interpreter این اجزا را بر اساس Context ارزیابی می‌کند. با ترکیب Expressionها می‌توان عبارت‌های پیچیده‌تری تولید کرد. کاربرد رایج آن Rule Language کوچک یا شرط‌های قابل ترکیب است. اگر Grammar پیچیده، حجم Expression زیاد یا نیاز به امنیت و محدودیت اجرای دقیق وجود داشته باشد، استفاده از Parser یا Rule Engine مناسب و ارزیابی کنترل‌شده می‌تواند ضروری باشد.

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

Singleton یک Design Pattern برای کنترل تعداد Instanceهای یک Class در یک محدوده مشخص است. هدف این است که مصرف‌کنندگان از یک Instance مشترک استفاده کنند و ساخت Object در همان Scope مدیریت شود. در الگویی کلاسیک، خود Class مسیر ساخت و دسترسی به Instance را کنترل می‌کند. در Frameworkهایی مانند NestJS معمولاً DI Container عمر Provider مشترک را مدیریت می‌کند. محدوده این تضمین اهمیت دارد، چون Singleton یک Process به صورت خودکار بین Processها یا Podهای مختلف مشترک نمی‌شود. همچنین State وابسته به Request نباید در Instance مشترک نگهداری شود.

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

Repository Pattern یک Contract برای دسترسی به داده‌های موردنیاز مدل تجاری فراهم می‌کند. به جای وابسته کردن Use Case به Queryهای SQL یا Methodهای اختصاصی ORM، Repository عملیات بازیابی و ذخیره Objectهای Domain را با زبان خود مدل تعریف می‌کند. پیاده‌سازی در Infrastructure مسئول تبدیل این عملیات به Persistence واقعی است. این جداسازی تغییر جزئیات ذخیره‌سازی و تست Business Logic را ساده‌تر می‌کند. در DDD معمولاً Repository برای Aggregate تعریف می‌شود و گزارش‌های Read-only پیچیده می‌توانند Query Service جدا داشته باشند.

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

Unit of Work مجموعه تغییرات مربوط به یک Business Operation را در یک مرز کاری مشخص هماهنگ می‌کند. اگر یک عملیات شامل تغییر چند Entity یا Repository باشد، باید همه تغییرات موفق ثبت شوند یا در صورت Failure، تغییرات ناقص Rollback شوند. Unit of Work کنترل هماهنگی این تغییرات و پایان Transaction را بر عهده دارد. در TypeORM می‌توان Transactional EntityManager را در تمام عملیات مرتبط استفاده کرد. برای Side Effect خارجی، مانند انتشار پیام یا ارتباط با سرویس دیگر، باید سازوکار سازگاری جداگانه مانند Transactional Outbox طراحی شود.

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

Specification Pattern یک شرط تجاری را به یک Component مستقل و قابل استفاده مجدد تبدیل می‌کند. Specification می‌تواند بررسی کند که یک Object شرایط لازم برای انجام رفتار یا انتخاب شدن در یک Query را دارد یا خیر. چند Specification نیز می‌توانند به صورت منطقی با یکدیگر ترکیب شوند. چنین طراحی‌ای کمک می‌کند Business Ruleها در یک نقطه معتبر بمانند و قابل تست باشند. اگر قرار است شرط در Database اجرا شود، تبدیل Specification به Query یا مدل قابل استفاده در Persistence باید مشخص باشد.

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

در Active Record، Objectی که داده و رفتار مدل را دارد، عملیات Persistence خودش را هم ارائه می‌دهد، مانند save یا remove. در Data Mapper، Object از نحوه ثبت در Database مستقل نگه داشته می‌شود و یک Component بیرونی مسئول تبدیل داده بین Object و Persistence است. Active Record برای مدل‌های ساده و CRUD مستقیم می‌تواند خوانا باشد. Data Mapper برای Domain پیچیده‌تر، جداسازی Business Rule از Storage و تست مستقل مدل مزیت دارد. در TypeORM می‌توان از BaseEntity یا Repository/DataSource برای این سبک‌های متفاوت استفاده کرد.

**Example** در پروژه ساده ممکنه user.save() استفاده کنم. در Order Domain پیچیده، Order رفتار cancel رو داره و OrderRepository در لایه Infrastructure تغییر رو ذخیره می‌کنه. Transaction چند Repository با Context مشترک مدیریت می‌شه.

**Follow-up** TypeORM BaseEntity، DataSource، Repository، Unit of Work، Anemic Domain Model و Persistence Ignorance.

### 1903. How do DAO and Repository patterns differ?

تفاوت DAO و Repository چیست و آیا هر Repository همان DAO است؟

DAO یا Data Access Object روی دسترسی به منبع داده و پنهان کردن جزئیات Query یا Storage تمرکز دارد. Repository یک نمای شبیه مجموعه‌ای از Objectهای تجاری در اختیار Domain یا Application قرار می‌دهد و قرارداد آن معمولاً بر اساس نیاز مدل تجاری تعریف می‌شود. در یک طراحی Domain محور، Repository می‌تواند از یک DAO یا Mapper زیرساختی برای اجرای عملیات استفاده کند. این دو مفهوم در پروژه‌های ساده ممکن است همپوشانی داشته باشند و تفاوت اصلی در سطح Abstraction و مسئولیتی است که Contract بیان می‌کند.

**Example** OrderDAO متد selectRowsByStatus برای Query جدول داره، اما OrderRepository می‌تونه findById و save(Order) ارائه بده و Entity و Relationهای لازم برای Aggregate رو بازیابی کنه. گزارش فروش رو از QueryService با DTO می‌خونم تا Aggregate کامل بی‌دلیل Load نشه.

**Follow-up** DAO، Repository، Data Mapper، Aggregate، CQRS و Unit of Work.

## Template and modular design

### 1866. What is the Template Method design pattern?

Template Method Design Pattern چیست و با Strategy چه تفاوتی دارد؟

Template Method ساختار کلی یک Algorithm را در یک کلاس پایه تعریف می‌کند و اجازه می‌دهد جزئیات بعضی مراحل در Subclass تغییر کنند. Method اصلی ترتیب و جریان کار را کنترل می‌کند و Hookها نقاطی هستند که رفتار متفاوت می‌تواند در آن‌ها قرار بگیرد. این الگو باعث می‌شود چند فرآیند مشابه قسمت‌های ثابت و ترتیب مشترک خود را حفظ کنند. مرحله‌هایی که برای تضمین Invariant ضروری هستند باید تحت کنترل اسکلت اصلی باقی بمانند تا Extension نتواند رفتار مورد انتظار را دور بزند.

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

Ports and Adapters یا Hexagonal Architecture معماری‌ای است که منطق اصلی Application را از جزئیات ارتباطی و زیرساخت جدا می‌کند. Port یک Contract است که رفتار ورودی Use Case یا نیاز خروجی آن به منابع دیگر را مشخص می‌کند. Adapter پیاده‌سازی یا ترجمه این Contract به بستری مانند HTTP، Database یا Message Broker را انجام می‌دهد. در نتیجه Application از نوع Provider یا روش Transport مستقل می‌ماند. Composition Root تعیین می‌کند کدام Adapter برای هر Port در محیط فعلی استفاده شود.

**Example** CreateOrderUseCase از طریق Inbound Port هم از Controller HTTP و هم از Consumer پیام قابل اجراست. در Infrastructure، OrderRepository با TypeORM، PaymentGateway با BankAdapter و EventPublisher با RabbitMQ پیاده‌سازی می‌شن.

**Follow-up** Hexagonal Architecture، Clean Architecture، Dependency Rule، DIP و Adapter Pattern.

### 1886. How do you refactor a god service with SOLID and design patterns?

یک God Service با مسئولیت‌های متعدد دارید؛ چطور با SOLID و Patternها آن را Refactor می‌کنید؟

برای Refactor یک God Service ابتدا رفتار فعلی و Use Caseهایی را که داخل آن قرار دارند مشخص و با تست‌های مناسب تثبیت می‌کنیم. سپس مسئولیت‌ها را بر اساس دلیل تغییر، مالکیت داده و Business Ruleهای مشترک از هم جدا می‌کنیم. منطق تجاری مستقل، ارتباط با Infrastructure پشت Abstraction مناسب و هماهنگی مراحل در Application Service قرار می‌گیرد. در بخش‌هایی که واقعاً چند Behavior قابل جایگزینی دارند می‌توان Strategy یا Adapter تعریف کرد. Refactor را مرحله‌ای انجام می‌دهیم تا مسیر استفاده قبلی و Invariantهای سیستم حفظ شوند.

**Example** UserService هم Authentication، Profile Update، Email و Billing رو مدیریت می‌کنه. Auth و Profile و Billing رو به Moduleهای مشخص تقسیم می‌کنم و به‌تدریج Endpointها رو به Use Caseهای جدید هدایت می‌کنم. Contract API و Testهای قبلی در طول تغییر بررسی می‌شن.

**Follow-up** SRP، Strangler Pattern، Facade، DIP، Module Boundary و Regression Test.

### 1897. What is the Anti-Corruption Layer pattern?

Anti-Corruption Layer چیست و چه مشکلی هنگام Integration حل می‌کند؟

Anti-Corruption Layer یا ACL مرزی برای ارتباط بین دو مدل مستقل، مثلاً Bounded Contextهای مختلف یا یک سیستم Legacy و برنامه جدید است. این لایه مسئول ترجمه اصطلاحات، ساختار داده و معنای Business Operation بین دو طرف است تا مدل داخلی مجبور به پذیرش قراردادهای نامتناسب سیستم بیرونی نباشد. ممکن است ACL از Adapter، Mapper و Facade تشکیل شود. توجه به معنی تجاری داده ضروری است، چون یک مقدار یا Status ظاهراً مشابه ممکن است در دو مدل متفاوت معنا داشته باشد.

**Example** هنگام اتصال به سیستم حسابداری Legacy، OrderDomain از مفهوم InvoiceIssued خودش استفاده می‌کنه. ACL کدهای وضعیت، واحد مبلغ و مدل تاریخ سیستم حسابداری رو به Contract داخلی تبدیل می‌کنه و داده نامعتبر رو مدیریت می‌کنه.

**Follow-up** Bounded Context، Context Mapping، Adapter، Translation، Ubiquitous Language و DDD.

## Design principles and practical decisions

### 1834. What is a Design Pattern and why do we use it?

Design Pattern چیست و چه زمانی در پروژه از آن استفاده می‌کنیم؟

Design Pattern یک راهکار شناخته‌شده برای حل یک مسئله تکرارشونده در طراحی نرم‌افزار است. الگو مشخص می‌کند اجزا چگونه مسئولیت‌های خود را تقسیم کنند، چه ارتباطی با یکدیگر داشته باشند و تغییرات چگونه در سیستم مدیریت شوند. یک Pattern معمولاً به صورت ساختار و روابط بین Componentها تعریف می‌شود و پیاده‌سازی آن می‌تواند در زبان‌ها و Frameworkهای مختلف متفاوت باشد. هدف استفاده از آن افزایش خوانایی، قابلیت توسعه و کنترل Coupling است. قبل از انتخاب Pattern باید مسئله واقعی و هزینه پیچیدگی اضافه‌شده را بررسی کنیم.

**Example** اگر در Checkout برای اضافه کردن هر بانک ده نقطه از سیستم رو تغییر می‌دم، ساختار Gateway و انتخاب Provider رو بازطراحی می‌کنم. اگر یک عملیات ساده و ثابت دارم، Function مستقیم ممکنه کافی باشه.

**Follow-up** Design Principle، Architecture Pattern، Anti-pattern، GoF، Overengineering و YAGNI.

### 1841. What is Coupling in software design?

Coupling چیست و Tight Coupling چه مشکلی ایجاد می‌کند؟

Coupling میزان وابستگی بین دو یا چند Component است. هرچه یک بخش برای انجام وظیفه خودش اطلاعات بیشتری از کلاس، Schema، State یا ترتیب اجرای بخش دیگر داشته باشد، تغییر مستقل آن‌ها دشوارتر می‌شود. وابستگی به یک Contract مشخص در نرم‌افزار طبیعی است. مسئله این است که تغییر جزئیات داخلی یک Component تا چه اندازه روی بقیه اثر دارد. با Public Interface، Encapsulation و تعیین مرز مالکیت داده می‌توان Coupling را کاهش داد. نتیجه مطلوب این است که بیشتر تغییرات در همان بخش مرتبط محدود باقی بمانند.

**Example** OrderModule برای بررسی موجودی فقط reserve(productId, quantity) رو از Inventory دریافت می‌کنه. Order مستقیم جدول Stock رو تغییر نمی‌ده. در نتیجه Inventory می‌تونه روش Lock یا Schema رو تغییر بده و تا وقتی Contract پابرجاست، Checkout نیاز به تغییر نداره.

**Follow-up** Tight/Loose Coupling، Abstraction، Module Boundary، DIP و Temporal Coupling.

### 1842. What is Cohesion and how does it relate to Coupling?

Cohesion چیست و تفاوت Cohesion و Coupling چیست؟

Cohesion میزان ارتباط رفتارهای داخل یک Component با یک مسئولیت مشترک است. در یک Class یا Module با High Cohesion، داده‌ها و Methodها برای رسیدن به هدفی مشخص کنار هم قرار گرفته‌اند و معمولاً با هم تغییر می‌کنند. Coupling رابطه بین Componentهای جداگانه را بررسی می‌کند. در یک طراحی مناسب، داخل هر Module انسجام بالایی داریم و وابستگی بین Moduleها از طریق قراردادهای محدود شکل می‌گیرد. این ترکیب، مسئولیت هر بخش را قابل فهم‌تر و تغییر و تست آن را مستقل‌تر می‌کند.

**Example** InventoryModule شامل رزرو، آزادسازی و کنترل موجودی هست، چون همگی Stock Invariant رو حفظ می‌کنن. NotificationModule مسئول ارسال پیام هست. تغییر فرمت ایمیل نباید کلاس‌های رزرو موجودی رو درگیر کنه.

**Follow-up** SRP، Domain Boundary، Aggregate، God Service و Change Coupling.

### 1843. How do Abstraction and Encapsulation differ?

تفاوت Abstraction و Encapsulation در طراحی نرم‌افزار چیست؟

Abstraction یعنی قابلیت‌های مهم یک Component را در قالب Contractی قابل فهم ارائه کنیم تا مصرف‌کننده برای استفاده از آن نیازی به شناخت جزئیات اجرا نداشته باشد. Encapsulation یعنی State و Implementation داخلی Component تحت کنترل خودش باشند و دسترسی یا تغییر آن‌ها از مسیرهای مشخص انجام شود. Abstraction تعیین می‌کند مصرف‌کننده چه رفتاری را می‌بیند و Encapsulation تعیین می‌کند چه جزئیاتی درون مرز Component محافظت می‌شوند. با کنار هم قرار گرفتن این دو مفهوم، Client به رفتار موردنیاز وابسته می‌شود و قوانین داخلی سیستم حفظ می‌شوند.

**Example** PaymentGateway یک Abstraction برای پرداخت هست. در Order، items و status رو به صورت کنترل‌شده با addItem و markPaid تغییر می‌دم تا هر Caller نتونه مستقیم وضعیت سفارش رو به مقدار نامعتبر تغییر بده.

**Follow-up** Interface، Information Hiding، Aggregate Invariant، DIP و Access Modifiers.

### 1844. Why do engineers favor Composition over Inheritance?

Composition over Inheritance چیست و چه زمانی Composition انتخاب بهتری است؟

Inheritance یک رابطه Subtype ایجاد می‌کند که در آن Subclass قرارداد و بخشی از رفتار Base Class را به ارث می‌برد. وقتی Behaviorهای مستقل با Inheritance ترکیب شوند، ممکن است برای هر ترکیب به Subclass جدید نیاز داشته باشیم و وابستگی به پیاده‌سازی کلاس پایه افزایش پیدا کند. در Composition، یک Class رفتار لازم را از Componentهای دیگر دریافت می‌کند و به آن‌ها Delegate می‌کند. این روش اجازه می‌دهد هر Behavior مستقلاً جایگزین و تست شود. Inheritance زمانی مناسب است که رابطه واقعی Subtype وجود داشته باشد و Contract آن طبق LSP قابل حفظ باشد.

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

DRY، KISS و YAGNI سه اصل مرتبط برای کنترل پیچیدگی نرم‌افزار هستند. DRY می‌گوید یک Business Rule یا دانش مشترک باید یک منبع معتبر داشته باشد تا تغییر آن در چند نقطه مستقل تکرار نشود. KISS بر انتخاب طراحی ساده و قابل فهمی تأکید دارد که نیاز واقعی را پوشش دهد. YAGNI می‌گوید قابلیت‌هایی را که هنوز به آن‌ها نیاز مشخصی نداریم، پیشاپیش پیاده‌سازی نکنیم. این سه اصل کمک می‌کنند هم تکرار واقعی منطق را کاهش دهیم و هم به دلیل نیازهای فرضی، Abstraction و زیرساخت اضافی نسازیم.

**Example** قانون محاسبه VAT در سه endpoint رو به یک TaxPolicy منتقل می‌کنم. ولی برای پروژه‌ای که فعلاً فقط یک Payment Provider داره، یک Adapter ساده کافیه و ساخت Rule Engine چنددرگاهی قبل از مشخص شدن نیاز هزینه اضافه ایجاد می‌کنه.

**Follow-up** Overengineering، Wrong Abstraction، WET، Refactoring و SOLID.

### 1846. How do Creational, Structural and Behavioral design patterns differ?

تفاوت Creational، Structural و Behavioral Design Patterns چیست؟

Creational، Structural و Behavioral سه دسته رایج از Design Patternهای GoF هستند. Creational Patternها نحوه ساخت و انتخاب Objectها را مدیریت می‌کنند، مانند Factory و Builder. Structural Patternها روی رابطه و ترکیب Objectها و Interfaceها تمرکز دارند، مانند Adapter و Decorator. Behavioral Patternها نحوه اجرای رفتار، توزیع مسئولیت و ارتباط بین Objectها را مشخص می‌کنند، مانند Strategy، Observer و State. این دسته‌بندی کمک می‌کند ابتدا نوع مسئله طراحی را تشخیص دهیم و سپس Pattern مناسب آن را انتخاب کنیم.

**Example** در Checkout، Factory یک Gateway مناسب ایجاد می‌کنه، Adapter قرارداد بانک رو تبدیل می‌کنه و Strategy سیاست محاسبه هزینه پرداخت رو عوض می‌کنه. طبقه‌بندی کمک می‌کنه هدف هر Pattern رو بهتر تشخیص بدم.

**Follow-up** GoF، Factory Method، Adapter، Composite، Observer و Strategy.

### 1883. How do you choose the right design pattern without overengineering?

در یک پروژه واقعی چطور Pattern مناسب را انتخاب می‌کنید و از Overengineering جلوگیری می‌کنید؟

برای انتخاب Design Pattern ابتدا مسئله مشخصی را که در طراحی داریم بررسی می‌کنیم. باید روشن باشد کدام رفتار مرتب تغییر می‌کند، کدام Dependency مانع تست مستقل است یا کدام Component وظایف نامرتبط دارد. سپس الگویی را انتخاب می‌کنیم که همان مسئله را با کمترین ساختار لازم حل کند. هر Interface، Wrapper یا Layer جدید هزینه فهم و نگهداری دارد، پس وجود Pattern باید با نیاز واقعی قابل دفاع باشد. بعد از پیاده‌سازی نیز بررسی می‌کنیم تغییرات مورد انتظار ساده‌تر شده‌اند و رفتار فعلی سیستم حفظ شده است.

**Example** اگر Checkout فقط یک Gateway ثابت داره، DI با Contract ساده ممکنه کافی باشه. با ورود Providerهای مختلف، Adapter و Registry مفید می‌شن. اگر Retry و Metrics مشترک شد، Decorator اضافه می‌کنم. همه این مراحل رو بر اساس تغییرات واقعی انجام می‌دم.

**Follow-up** KISS، YAGNI، SOLID، Trade-off، Change Frequency و Architecture Decision Record.

### 1889. How do you test and verify that a design pattern improves a codebase?

چطور اطمینان می‌دهید استفاده از یک Design Pattern کیفیت کد را بهتر کرده است؟

ارزش یک Design Pattern در ساده‌تر کردن تغییر یا حل مسئله طراحی قابل مشاهده است. قبل از Refactor باید رفتار موجود را با تست مناسب ثبت کنیم. پس از تغییر بررسی می‌کنیم که افزودن Implementation، تست مستقل یک Component و تغییر جزئیات داخلی به میزان کمتری روی کدهای باثبات اثر بگذارد. Contract Test برای Interfaceهای قابل جایگزینی و Integration Test برای Infrastructure اهمیت دارند. اگر Pattern فقط تعداد لایه‌ها را افزایش داده باشد و تغییر موردنظر را آسان‌تر نکرده باشد، طراحی نیازمند بازبینی است.

**Example** بعد از استخراج PaymentGateway، Gateway جدید رو با Contract Testهای مشترک بررسی می‌کنم و می‌بینم CheckoutService بدون تغییر بانک تست‌ها رو پاس می‌کنه. سپس Integration بانک Sandbox، Timeout و Idempotency رو اعتبارسنجی می‌کنم.

**Follow-up** Contract Testing، LSP، Mocking، Architecture Test و Mutation Testing.

### 1892. How do you decide whether duplicated code should be abstracted?

چه زمانی کد تکراری را به یک Abstraction تبدیل می‌کنید و چه زمانی جدا نگه می‌دارید؟

برای تشخیص تکرار کد ابتدا بررسی می‌کنیم آیا دو بخش واقعاً یک Business Rule یا دانش مشترک را بیان می‌کنند یا فقط در وضعیت فعلی ظاهر مشابهی دارند. اگر دلیل تغییر یکسان باشد، استخراج منطق مشترک باعث می‌شود اصلاح یک Rule در یک محل انجام شود. اگر دو Domain مستقل با نیازهای متفاوت در آینده تغییر کنند، Abstraction مشترک می‌تواند آن‌ها را بی‌دلیل به هم وابسته کند. معیار DRY حذف تکرار دانش است و تصمیم Reuse باید بر اساس Contract، مالکیت و الگوی تغییر گرفته شود.

**Example** محاسبه totalAmount سفارش در چند Use Case باید از یک Policy مشترک استفاده کنه. اما وضعیت تأیید Document و وضعیت تأیید Payment که هر دو approve دارن ممکنه معنای تجاری متفاوتی داشته باشن، پس اون‌ها رو صرف شباهت نام در BaseApprovalService ادغام نمی‌کنم.

**Follow-up** DRY، Wrong Abstraction، Cohesion، DDD Bounded Context و Composition.

### 1899. What is Polymorphism and how does it support design patterns?

Polymorphism چیست و چه ارتباطی با Design Patternها دارد؟

Polymorphism یعنی مصرف‌کننده بتواند با یک Contract مشترک کار کند و Implementationهای مختلف رفتار متناسب خودشان را اجرا کنند. نوع واقعی Object تعیین می‌کند هنگام فراخوانی Method چه پیاده‌سازی‌ای اجرا شود، در حالی که Client فقط رفتار مورد انتظار را می‌شناسد. در TypeScript این قرارداد را می‌توان با Interface یا سازگاری ساختاری بیان کرد. این قابلیت اساس الگوهایی مانند Strategy و State است و برای جایگزینی امن، همه پیاده‌سازی‌ها باید معنی ورودی، نتیجه و Failure را مطابق Contract حفظ کنند.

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

Separation of Concerns یعنی بخش‌های متفاوت یک سیستم را بر اساس نوع مسئولیتی که دارند در مرزهای قابل فهم جدا کنیم. ارتباط HTTP، Business Logic، Persistence و رفتارهای عمومی مانند Logging و Authorization می‌توانند مسئولیت‌های مشخص خود را داشته باشند. در نتیجه تغییر یک پروتکل یا Driver کمتر روی قوانین اصلی کسب‌وکار اثر می‌گذارد و تست هر بخش ساده‌تر می‌شود. SRP این ایده را از زاویه دلیل تغییر یک Component بررسی می‌کند، در حالی که Separation of Concerns می‌تواند در سطح Function، Class، Module یا Architecture اعمال شود.

**Example** در NestJS، Controller ورودی HTTP و DTO رو دریافت می‌کنه، Application Service روند Use Case رو مدیریت می‌کنه، Domain Ruleهای سفارش رو حفظ می‌کنه و Repository در Infrastructure داده رو ذخیره می‌کنه. Logging و Trace هم می‌تونن Interceptor مشترک داشته باشن.

**Follow-up** SRP، Layered Architecture، Clean Architecture، Cross-cutting Concern و Cohesion.

### 1968. What is the DRY principle (Don't Repeat Yourself)?

اصل DRY چیست و چه زمانی تکرار کد را باید حذف کنیم؟

DRY مخفف Don't Repeat Yourself است و می‌گوید هر دانش یا Business Rule مشترک باید یک منبع معتبر در سیستم داشته باشد. وقتی یک قانون در چند جای مستقل پیاده‌سازی می‌شود، تغییر آن ممکن است فقط در بعضی مسیرها اعمال شود و رفتار سیستم ناسازگار شود. با استخراج یک Component یا Function مشترک می‌توان آن قانون را از یک نقطه مدیریت کرد. باید قبل از ادغام بررسی کنیم آیا دو بخش واقعاً نماینده یک قانون و دلیل تغییر مشترک هستند یا فقط فعلاً شکل کد مشابهی دارند.

**Example** قیمت نهایی سفارش رو هم API و هم Worker از PricingPolicy می‌گیرن. با تغییر درصد تخفیف، یک Unit Test و یک Implementation تغییر می‌کنه. ولی Validation نام کاربر و نام شرکت رو صرفاً به خاطر شباهت Stringها در یک Policy مشترک نمی‌ذارم.

**Follow-up** Single Source of Truth، Duplicate Knowledge، WET، Wrong Abstraction و Cohesion.

### 1969. What is the KISS principle (Keep It Simple)?

اصل KISS چیست و چطور در معماری Backend رعایت می‌شود؟

KISS اصلی برای انتخاب طراحی ساده، قابل فهم و متناسب با نیاز واقعی مسئله است. پیچیدگی اضافی در ساختار کلاس‌ها، تعداد سرویس‌ها یا ابزارهای زیرساختی هزینه توسعه، تست و عیب‌یابی ایجاد می‌کند. برای رعایت این اصل ابتدا رفتار لازم، محدودیت‌ها و Failureهای مهم را تعیین می‌کنیم و حداقل ساختاری را انتخاب می‌کنیم که همه آن‌ها را به درستی پوشش دهد. اگر در آینده نیاز یا شواهد جدیدی ایجاد شد، می‌توان طراحی را تکامل داد. سادگی باید همراه با حفظ درستی، امنیت و قابلیت نگهداری باشد.

**Example** برای ارسال یک اعلان بعد از ثبت سفارش، یک Handler و Retry محدود ممکنه کافی باشه. اگر ارسال باید پس از Crash هم تضمین بشه، Outbox و Worker اضافه می‌کنم. انتخاب رو بر اساس نیاز Reliability انجام می‌دم و قبل از اون یک Workflow Engine عمومی نمی‌سازم.

**Follow-up** Overengineering، YAGNI، Maintainability، Trade-off و Modularity.

### 1970. What is the YAGNI principle (You Aren't Gonna Need It)?

اصل YAGNI چیست و چه تفاوتی با KISS دارد؟

YAGNI مخفف You Aren't Gonna Need It است و می‌گوید قابلیت‌هایی را که هنوز نیاز واقعی و مشخصی برای آن‌ها وجود ندارد، پیشاپیش پیاده‌سازی نکنیم. هر قابلیت اضافه به کد، تست، مستندات و نگهداری نیاز دارد و ممکن است در آینده جهت نیاز واقعی متفاوت باشد. می‌توانیم طراحی را طوری انجام دهیم که تغییر آینده امکان‌پذیر باشد و جزئیات قابلیت نامشخص را زمانی توسعه دهیم که درخواست واقعی روشن شده است. KISS روی سادگی راه‌حل فعلی و YAGNI روی زمان مناسب افزودن قابلیت تمرکز دارد.

**Example** اگر سامانه فعلاً یک درگاه پرداخت داره، یک PaymentGateway کوچک برای تست و جدا کردن SDK تعریف می‌کنم. Routing پیچیده بین ده درگاه، Currency Conversion و Failover چندبانکی رو زمانی می‌سازم که Product واقعاً به اون‌ها نیاز داشته باشه.

**Follow-up** Overengineering، Premature Abstraction، OCP، Technical Debt و Evolutionary Design.

### 1971. What is tight coupling and how can you recognize it?

Tight Coupling چیست و چطور آن را در یک پروژه تشخیص می‌دهید؟

Tight Coupling زمانی ایجاد می‌شود که یک Component به جزئیات داخلی، Implementation خاص یا نحوه اجرای بخش دیگری وابسته باشد. در این حالت تغییر یک کلاس یا Schema می‌تواند باعث تغییر تعداد زیادی از مصرف‌کنندگان شود. همچنین ساخت Unit Test مستقل یا Deploy جداگانه ممکن است سخت‌تر شود. برای تشخیص آن Dependency Graph، میزان Importهای بین Moduleها و تعداد بخش‌هایی را که برای یک Feature تغییر می‌کنند بررسی می‌کنیم. تعریف Contractهای مشخص و حفظ مالکیت رفتار و داده کمک می‌کند وابستگی به جزئیات داخلی کاهش پیدا کند.

**Example** OrderService مستقیم با MellatSDK کار می‌کنه و کد وضعیت اختصاصی بانک رو در Business Rule بررسی می‌کنه. اگر بانک SDK رو تغییر بده، منطق سفارش هم می‌شکنه. یک PaymentGateway با نتیجه استاندارد تعریف می‌کنم و تبدیل پاسخ بانک رو به Adapter می‌سپرم.

**Follow-up** Loose Coupling، DIP، Contract Testing، Change Coupling و Encapsulation.

### 1972. What is loose coupling and how do you achieve it?

Loose Coupling چیست و چگونه در معماری Backend به آن می‌رسیم؟

Loose Coupling یعنی Componentها برای همکاری فقط به یک Contract مشخص و محدود وابسته باشند و نیاز کمتری به شناخت ساختار داخلی یکدیگر داشته باشند. با تغییر Implementation در یک طرف، تا زمانی که قرارداد رعایت شود، مصرف‌کننده می‌تواند بدون تغییر کار کند. Interface، Encapsulation، Dependency Inversion و Public API ابزارهای رسیدن به این هدف هستند. در سیستم توزیع‌شده ارتباط مبتنی بر Event نیز می‌تواند وابستگی زمانی را کاهش دهد، اما معنی پیام و سازگاری Contract همچنان باید مدیریت شود.

**Example** OrderService بعد از Commit رویداد OrderPlaced منتشر می‌کنه؛ NotificationService رویداد رو مصرف می‌کنه و روش ارسال خودش رو انتخاب می‌کنه. قرارداد eventId و orderId ثابت می‌مونه و تغییر SMS به Email نیازی به تغییر OrderService نداره.

**Follow-up** Contract Evolution، Temporal Coupling، Pub/Sub، Outbox، Idempotency و DIP.

### 1973. What is temporal coupling in service design?

Temporal Coupling چیست و چه ربطی به ارتباط synchronous دارد؟

Temporal Coupling نوعی وابستگی است که در آن انجام یک عملیات به زمان اجرا یا در دسترس بودن Component دیگری وابسته است. در ارتباط Synchronous، مصرف‌کننده معمولاً باید منتظر پاسخ طرف مقابل بماند و کندی یا خرابی آن می‌تواند روی عملیات خودش اثر بگذارد. اگر نتیجه فوری برای تصمیم تجاری لازم نباشد، Queue و پردازش Async می‌توانند زمان اجرای دو بخش را از هم جدا کنند. در این حالت دوام پیام، Retry و سازگاری نهایی داده‌ها باید طراحی شوند. نیاز به نتیجه همزمان تعیین می‌کند چه سطحی از Temporal Coupling قابل قبول است.

**Example** بعد از Commit سفارش با Outbox رویداد OrderCreated رو منتشر می‌کنم. ارسال ایمیل می‌تونه بعداً با Retry انجام بشه. اما تأیید موجودی که برای جلوگیری از Oversell لازمه قبل از نهایی شدن سفارش بررسی می‌شه.

**Follow-up** Synchronous vs Asynchronous، Eventual Consistency، Saga، Timeout و Transactional Outbox.

### 1974. What is the Law of Demeter?

Law of Demeter چیست و چه ارتباطی با Encapsulation دارد؟

Law of Demeter یا Principle of Least Knowledge می‌گوید یک Object برای انجام وظیفه خودش بهتر است فقط با همکاران مستقیم موردنیاز در ارتباط باشد و درباره ساختار داخلی Objectهای دیگر دانش غیرضروری نداشته باشد. وقتی یک Component برای انجام Business Rule زنجیره‌ای از داده‌ها و Objectهای داخلی را پیمایش می‌کند، تغییر ساختار آن‌ها می‌تواند روی منطق مصرف‌کننده اثر بگذارد. قرار دادن رفتار نزدیک مالک داده و ارائه Method معنادار باعث کاهش این وابستگی می‌شود. معیار اصلی میزان دانش و Coupling است. تعداد نقطه‌های یک عبارت به تنهایی معیار نقض این اصل نیست.

**Example** به جای اینکه Checkout از customer.account.plan.discountRules مقدار تخفیف رو استخراج کنه، از PricingPolicy می‌خوام تخفیف مجاز مشتری رو حساب کنه. تغییر مدل Account نیاز به تغییر Checkout نداره.

**Follow-up** Tell Don't Ask، Encapsulation، Facade، Message Chain و Coupling.

### 1975. What is encapsulation and why does it matter in domain models?

Encapsulation چیست و چرا در Domain Model اهمیت دارد؟

Encapsulation یعنی State و جزئیات اجرای یک Object درون مرزی تحت کنترل خود آن قرار بگیرند. مصرف‌کنندگان به جای تغییر مستقیم وضعیت داخلی، از Methodهایی استفاده می‌کنند که قوانین لازم برای تغییر معتبر را اجرا می‌کنند. هدف مهم این مفهوم حفظ Invariant است، یعنی شرطی که باید برای تمام وضعیت‌های معتبر مدل برقرار بماند. داشتن فیلد private به تنهایی کافی نیست. رابط عمومی کلاس نیز باید مانع ایجاد وضعیت نامعتبر شود. این طراحی امکان تغییر Implementation داخلی بدون اثر گسترده روی Clientها را فراهم می‌کند.

**Example** Order.cancel فقط وقتی سفارش هنوز ارسال نشده اجازه تغییر وضعیت می‌ده. بیرون از کلاس مستقیماً state رو روی cancelled نمی‌ذاره. در Database هم در برابر تغییر همزمان با Version یا Lock از همون Invariant محافظت می‌کنم.

**Follow-up** Invariant، Aggregate، private field، Abstraction و Tell Don't Ask.

### 1976. What is abstraction in software design?

Abstraction چیست و کجا در Backend به آن نیاز داریم؟

Abstraction یعنی از یک Component رفتار و مفاهیم موردنیاز مصرف‌کننده را مشخص کنیم و جزئیات غیرضروری Implementation را پشت یک Contract نگه داریم. Client با استفاده از نام عملیات، ورودی، خروجی و تضمین‌های آن می‌تواند کارش را انجام دهد بدون اینکه روش دقیق اجرا را بداند. یک Abstraction می‌تواند به صورت Interface، Function یا API شکل بگیرد. چنین طراحی‌ای وابستگی به جزئیات متغیر را کاهش می‌دهد و امکان جایگزینی و تست مستقل را فراهم می‌کند. Contract باید به اندازه کافی واضح باشد تا Client بتواند رفتار درست را از آن انتظار داشته باشد.

**Example** در سامانه اسناد از StorageGateway با متد put استفاده می‌کنم. Application فقط شناسه ذخیره‌سازی رو می‌شناسه؛ انتخاب MinIO یا S3 و تبدیل خطاهای SDK به مدل مشخص، مسئولیت Adapter هست.

**Follow-up** Interface، DIP، Encapsulation، Port/Adapter و Leaky Abstraction.

### 1977. What is a leaky abstraction?

Leaky Abstraction چیست و چطور می‌توان از آن جلوگیری کرد؟

Leaky Abstraction زمانی رخ می‌دهد که یک Contract قرار است جزئیات Implementation را پنهان کند، ولی مصرف‌کننده برای استفاده صحیح از آن هنوز مجبور به شناخت همان جزئیات باشد. این نشت ممکن است در شکل Error، روش Persistence، نحوه انجام عملیات یا تضمین Consistency دیده شود. در این حالت تغییر Implementation می‌تواند همچنان کد مصرف‌کننده را درگیر کند. برای اصلاح، Contract را بر اساس نیاز واقعی Client و قابلیت‌های واقعی پیاده‌سازی‌ها طراحی می‌کنیم و تفاوت‌هایی را که در رفتار قابل مشاهده اهمیت دارند به‌صراحت بیان می‌کنیم.

**Example** PaymentGateway ظاهراً عمومی هست ولی Checkout هنوز خطای اختصاصی بانک و وضعیت Pending اختصاصی SDK رو بررسی می‌کنه. Adapter نتیجه رو به مدل استاندارد paid، rejected یا pending تبدیل می‌کنه و محدودیت‌های Refund رو در Contract جدا مشخص می‌کنم.

**Follow-up** Adapter، LSP، Contract Testing، Error Mapping و Capability Interface.

### 1978. What is overengineering and how do you identify it during code review?

Overengineering چیست و یک Technical Lead چطور آن را تشخیص می‌دهد؟

Overengineering یعنی طراحی نسبت به نیاز و پیچیدگی واقعی مسئله، ساختار و هزینه بیشتری ایجاد کرده باشد. زمانی رخ می‌دهد که برای Use Case ساده چندین لایه یا Framework اضافه کنیم یا برای تغییرات فرضی آینده تعداد زیادی Extension Point بسازیم. نتیجه می‌تواند افزایش تعداد Dependencyها، کند شدن توسعه و دشوار شدن عیب‌یابی باشد. در Review بررسی می‌کنیم هر Abstraction چه مسئولیت یا نوع تغییر مشخصی را مدیریت می‌کند و هزینه آن نسبت به ارزشش چقدر است. در صورت وجود نیاز واقعی می‌توان طراحی را مرحله‌ای گسترش داد.

**Example** یک تیم چهار نفره ابتدا Catalog ساده رو در Modular Monolith نگه می‌داره. اگر بعدها نتایج Load Test یا نیاز Release مستقل جداسازی Search رو ضروری کنه، Boundary مشخص اجازه استخراج مرحله‌ای رو می‌ده. از ابتدا چند Microservice فقط برای نمایش Scalability نمی‌سازم.

**Follow-up** KISS، YAGNI، ADR، Premature Optimization و Modular Monolith.

## Supporting and enterprise patterns

### 1875. What is the Null Object design pattern?

Null Object Design Pattern چیست و چه زمانی مفید است؟

Null Object Pattern برای زمانی به کار می‌رود که یک Dependency ممکن است غیرفعال یا بدون رفتار باشد و Client در نقاط مختلف مجبور به بررسی null یا undefined است. یک Implementation معتبر از همان Interface تعریف می‌کنیم که رفتار خنثی یا پیش‌فرض مشخصی دارد. سپس مصرف‌کننده می‌تواند طبق Contract با آن کار کند و تصمیم مربوط به غیرفعال بودن قابلیت در زمان Composition گرفته شود. این رفتار خنثی باید از نظر تجاری معتبر باشد و Failure مهمی که باید به Caller گزارش شود را پنهان نکند.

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

Object Pool مجموعه محدودی از Objectها یا Resourceهای آماده استفاده را مدیریت می‌کند. وقتی ساخت و آزادسازی مکرر یک Resource هزینه بالایی دارد، مصرف‌کننده می‌تواند Instance موجود را Acquire کند و بعد از پایان کار آن را Release کند. Pool تعداد Instanceهای همزمان، نحوه انتظار در زمان پر بودن و Lifecycle Resourceها را کنترل می‌کند. Resource باید قبل از تحویل مجدد در وضعیت معتبر باشد. Connection Pool و Worker Pool از کاربردهای شناخته‌شده این مفهوم هستند.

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

Data Transfer Object یا DTO ساختاری برای انتقال داده بین دو Boundary است، مانند Request ورودی و Response خروجی API. DTO مشخص می‌کند چه فیلدهایی، با چه Type و چه قراردادی باید بین بخش‌ها منتقل شوند. این مدل می‌تواند از Domain Model یا Entity ذخیره‌سازی مستقل باشد تا اطلاعات داخلی، فیلدهای حساس و ساختار دیتابیس مستقیماً به مصرف‌کننده وابسته نشوند. Validation ساختار ورودی در مرز انجام می‌شود و Business Rule و Invariant مدل تجاری همچنان در لایه مناسب خود بررسی می‌شوند.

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

Circuit Breaker الگویی برای کنترل فراخوانی Dependency ناپایدار است. زمانی که تعداد Failureها یا شرایط مشخص از آستانه عبور کند، Circuit از حالت Closed به Open می‌رود و برای مدتی از ارسال درخواست جدید به Dependency جلوگیری می‌کند. بعد از زمان تعیین‌شده وارد Half-open می‌شود تا با تعداد محدودی درخواست آزمایشی وضعیت بهبود را بررسی کند. اگر رفتار سرویس پایدار شود دوباره Closed خواهد شد. این الگو از اشغال مداوم منابع توسط درخواست‌های ناموفق جلوگیری می‌کند و باید همراه Timeout و Policy مشخص برای Failure یا Fallback استفاده شود.

**Example** اگر API بانک به‌صورت مداوم Timeout بده، CheckoutService نباید Pool اتصال و منابع رو با تلاش‌های بی نتیجه پر کنه. Circuit Open باعث پاسخ سریع و ثبت وضعیت قابل بازیابی پرداخت می‌شه. وقتی Provider دوباره سالم شد، Probeهای محدود مسیر رو به Closed برمی‌گردونن.

**Follow-up** Closed/Open/Half-Open، Retry، Timeout، Bulkhead، Fail-fast و Fallback.

### 1880. What is the Bulkhead pattern?

Bulkhead Pattern چیست و چگونه جلوی Cascading Failure را می‌گیرد؟

Bulkhead Pattern منابع مورد استفاده Workloadها یا Dependencyهای مختلف را به بخش‌های مستقل تقسیم می‌کند. اگر یکی از این بخش‌ها دچار افزایش بار یا Failure شود، نباید بتواند تمام Threadها، Connectionها، Queue یا Memory سایر بخش‌ها را مصرف کند. این جداسازی می‌تواند با Poolهای مستقل، Queue محدود یا Processها و سرویس‌های جدا انجام شود. ظرفیت هر بخش باید متناسب با اهمیت و Workload آن تعیین شود. هدف Bulkhead محدود کردن دامنه اثر Failure و حفظ ظرفیت عملیات حیاتی است.

**Example** سرویس سفارش هم API Recommendation اختیاری و هم Payment حیاتی داره. برای هر کدوم Pool و Concurrency جدا می‌ذارم تا Timeoutهای Recommendation تمام Connectionها رو اشغال نکنه و پرداخت همچنان امکان پیشرفت داشته باشه.

**Follow-up** Resource Isolation، Bounded Concurrency، Load Shedding، Circuit Breaker و Noisy Neighbor.

### 1881. What is the Retry pattern and when is retrying safe?

Retry Pattern چیست و چه زمانی Retry کردن عملیات امن است؟

Retry Pattern یک عملیات ناموفق را تحت شرایط کنترل‌شده دوباره اجرا می‌کند تا Failureهای موقت مانند اختلال کوتاه شبکه قابل بازیابی باشند. قبل از Retry باید نوع خطا را تشخیص دهیم و مطمئن شویم اجرای مجدد از نظر اثر تجاری امن است. تعداد Attempt، Deadline و فاصله تلاش‌ها با Backoff و Jitter مشخص می‌شوند تا Retry باعث فشار بیشتر روی سیستم ناپایدار نشود. عملیات دارای Side Effect مانند پرداخت به Idempotency یا استعلام وضعیت نیاز دارند، چون Timeout ممکن است بعد از اجرای موفق در سیستم مقصد رخ داده باشد.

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

Transactional Outbox الگویی برای هماهنگی ثبت تغییر تجاری در Database و انتشار Event به Message Broker است. در یک Transaction، هم داده تجاری و هم رکورد Event در جدول Outbox ثبت می‌شوند. پس از Commit، یک Relay مستقل رکوردهای Outbox را می‌خواند و به Broker منتشر می‌کند. بنابراین Failure Broker یا توقف Process پس از ثبت داده باعث از دست رفتن دائمی Event نمی‌شود. چون Relay ممکن است بعد از Publish و پیش از ثبت وضعیت موفق دوباره تلاش کند، Consumer باید پیام تکراری را با Idempotency مدیریت کند.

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

در طراحی پرداخت چنددرگاهی ابتدا یک Contract مشترک برای قابلیت پرداخت تعریف می‌کنیم که ورودی، نتیجه و Failureهای استاندارد را مشخص کند. Adapter هر درگاه جزئیات SDK و نحوه ارتباط با بانک را به آن Contract تبدیل می‌کند. Resolver یا Factory، Adapter مناسب را طبق تنظیمات و Policy تجاری انتخاب می‌کند و CheckoutService فقط از Abstraction استفاده می‌کند. قابلیت‌های مستقل مانند Refund می‌توانند Interface جدا داشته باشند. انتخاب Failover و Retry باید بر اساس وضعیت قطعی تراکنش، Idempotency و قرارداد بانک باشد تا تغییر درگاه باعث برداشت تکراری نشود.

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

برای Notification Service قابل توسعه، مسیر مشترک درخواست اعلان را از نحوه ارسال هر کانال جدا می‌کنیم. یک Contract مشخص برای Sender تعریف می‌شود و هر کانال مانند Email، SMS یا Push پیاده‌سازی مستقل خودش را دارد. Adapter جزئیات Provider خارجی را مدیریت می‌کند و Strategy یا Registry کانال مناسب را طبق Preference و Policy کاربر انتخاب می‌کند. قالب‌بندی داده، ثبت نتیجه، Retry و جلوگیری از ارسال تکراری نیز مسئولیت‌های مشخصی هستند. اضافه شدن کانال جدید باید عمدتاً به ساخت Sender و ثبت آن نیاز داشته باشد.

**Example** OrderPaid Event پردازش رو آغاز می‌کنه. DeliveryPolicy می‌گه رسید مالی با Email و اعلان سریع با Push ارسال بشه. هر Delivery Job جدا ثبت می‌شه و خرابی SMS اثر مستقیمی روی Email و عملیات اصلی ثبت سفارش نداره.

**Follow-up** Strategy، Adapter، Abstract Factory، Observer/Pub/Sub، Queue و Delivery Retry.

### 1887. How should Timeout, Retry and Circuit Breaker be composed?

Timeout، Retry و Circuit Breaker را با چه ترتیب و محدودیتی ترکیب می‌کنید؟

Timeout حداکثر زمان انتظار برای یک عملیات را مشخص می‌کند. Retry اجازه می‌دهد Failure موقت تحت شرایط کنترل‌شده دوباره بررسی شود و Circuit Breaker زمانی که Dependency ناپایدار است از فراخوانی‌های بیشتر جلوگیری می‌کند. در ترکیب این الگوها باید مشخص کنیم Timeout مربوط به هر Attempt است یا Deadline کل Operation و Circuit Breaker هر تلاش را می‌بیند یا نتیجه نهایی را. Retry باید محدود به Deadline، Budget و عملیات امن باشد. ترکیب و ترتیب Policyها باید با رفتار مورد انتظار Dependency سازگار باشد تا زمان پاسخ و تعداد درخواست‌ها به‌صورت کنترل‌شده باقی بماند.

**Example** Checkout به بانک ۸۰۰ms Budget می‌ده. هر تماس زیر Deadline خودش Timeout می‌شه و فقط در صورت خطای قابل Retry و باقی ماندن Budget، Attempt تازه انجام می‌شه. Metrics برای تعداد Attempt، وضعیت Circuit و Latency منطقی جدا ثبت می‌شن.

**Follow-up** Decorator order، Circuit Breaker، Exponential Backoff، Retry Budget، AbortSignal و Idempotency.

### 1894. What is the Saga design pattern in microservices?

Saga Pattern چیست و چطور یک Business Transaction بین چند سرویس را مدیریت می‌کند؟

Saga الگویی برای مدیریت یک عملیات تجاری چندمرحله‌ای در سیستم توزیع‌شده است که هر مرحله در سرویس خودش یک Transaction محلی انجام می‌دهد. اگر مرحله‌ای Failure داشته باشد، بر اساس وضعیت فرآیند و قوانین تجاری، مراحل جبرانی یا ادامه عملیات تعریف می‌شوند. Saga می‌تواند با Orchestration، یعنی هماهنگ‌کننده مرکزی، یا Choreography، یعنی واکنش سرویس‌ها به Eventها، اجرا شود. این الگو یک Transaction سراسری اتمیک ایجاد نمی‌کند و باید وضعیت‌های میانی، Retry، Duplicate و Failure در Compensation را به صورت مشخص مدیریت کرد.

**Example** برای ثبت سفارش ابتدا Inventory رزرو می‌شه، بعد بانک Charge می‌کنه و Order تأیید می‌شه. اگر پرداخت ناموفق بود Inventory آزاد می‌شه. اگر پرداخت Settled ولی تأیید سفارش شکست خورد، بر اساس قرارداد Refund/Recovery تعریف‌شده اقدام می‌کنم و هر مرحله Idempotent هست.

**Follow-up** Saga Orchestration، Choreography، Compensating Transaction، Outbox، Eventual Consistency و Timeout.

### 1895. What is the CQRS pattern?

CQRS Pattern چیست و چه زمانی جدا کردن Read و Write ارزش دارد؟

CQRS مخفف Command Query Responsibility Segregation است و مدل تغییر State را از مدل خواندن داده جدا می‌کند. Commandها مسئول اجرای Business Rule، Validation و تغییر معتبر وضعیت هستند. Queryها داده موردنیاز مصرف‌کننده را از طریق مدل مناسب خواندن ارائه می‌کنند. این تفکیک اجازه می‌دهد ساختار Write Model برای Invariant و Transaction و Read Model برای جست‌وجو یا نمایش بهینه شود. CQRS می‌تواند داخل یک برنامه و یک Database اجرا شود. اگر دو مدل با Event هماهنگ شوند، نیاز به مدیریت Eventual Consistency و تأخیر Read Model خواهیم داشت.

**Example** برای ثبت Order از Domain Aggregate و Transaction استفاده می‌کنم. برای Dashboard فروش یک Read Model خلاصه با Queryها و Indexهای مناسب دارم. ایجاد Order پیچیدگی گزارش رو وارد Domain نمی‌کنه.

**Follow-up** Command vs Query، Write Model، Read Model، Projection، Event Sourcing و Consistency.

### 1896. What is the Event Sourcing pattern?

Event Sourcing چیست و چه تفاوتی با ذخیره State معمولی دارد؟

Event Sourcing روشی برای نگهداری State است که در آن Eventهای معتبر Domain به عنوان منبع اصلی حقیقت ثبت می‌شوند. به جای ذخیره فقط وضعیت نهایی، هر تغییر معنادار به صورت Append در Event Stream مربوط به Entity یا Aggregate ذخیره می‌شود و State فعلی از اجرای آن رخدادها به ترتیب به دست می‌آید. این روش تاریخچه تغییر را به صورت طبیعی فراهم می‌کند و برای Streamهای طولانی می‌توان Snapshot داشت. مدیریت Version، Ordering، Concurrency و Schema Evolution بخش مهم طراحی است، چون بازسازی همیشه به صحت Eventهای ذخیره‌شده وابسته است.

**Example** برای سیستم Ledger که تاریخچه دقیق تصمیم‌ها مهمه، جریان Eventهای حساب رو با Expected Version ثبت می‌کنم و Projection موجودی رو از Eventها محاسبه می‌کنم. هنگام تغییر Schema Event قدیمی باید Replay سازگار بمونه.

**Follow-up** Event Store، Snapshot، Replay، Optimistic Concurrency، Projection و CQRS.

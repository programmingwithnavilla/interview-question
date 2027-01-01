# Application Architecture

## 099. How would you apply domain-driven design to an online store? ★

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

> برای اجرای DDD در فروشگاه از مدل کردن Domain و فهم Ruleها با افراد کسب‌وکار شروع می‌کنم. در Strategic DDD، Subdomainهایی مثل Ordering، Inventory، Payment و Shipping را شناسایی و Bounded Contextهای دارای مدل و Ubiquitous Language مستقل طراحی می‌کنم. در Tactical DDD، Entity، Value Object و Aggregate کمک می‌کنن رفتار و Invariant داخل مرز Consistency خودش حفظ بشه. Repository و Domain Event ارتباط Application را با Persistence و Contextهای دیگر مشخص می‌کنن. این مرزها می‌تونن ابتدا در Modular Monolith ایجاد بشن و در صورت نیاز جدا Deploy بشن.

**Example** Product در Context فروش قیمت و تخفیف داره ولی در Inventory از نظر SKU، موجودی و محل نگهداری مهمه. Order Aggregate قانون تغییر اقلام و مبلغ کل رو حفظ می‌کنه. ثبت Order و انتشار OrderCreated از Outbox باعث می‌شه Inventory و Payment با Contract مشخص واکنش بدن، بدون اینکه مستقیم Repository داخلی همدیگه رو تغییر بدن.

**Follow-up** Strategic و Tactical DDD، Bounded Context، Aggregate Root، Domain Event و Context Mapping.

**کلیدواژه‌ها** DDD domain driven design دامین درایون دامنه محور ubiquitous language bounded context

## 100. How do you choose between a modular monolith and microservices? ★

Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟

> Monolith و Microservices رو براساس مرز دامنه، اندازه تیم، نیاز به Deployment مستقل و Scale انتخاب می‌کنم. Modular Monolith می‌تونه در یک Process مرزهای Scope و مسئولیت مشخصی داشته باشه و عملیات ساده‌تری داره. Microservice استقلال Release و Scale یک قابلیت رو بیشتر می‌کنه، ولی هزینه Network، Data Consistency و Observability رو بالا می‌بره.

**Example** برای یک فروشگاه با تیم کوچک، ماژول‌های Orders، Inventory و Payments رو ابتدا در Modular Monolith نگه می‌دارم. اگر گزارش‌گیری بار CPU و چرخه انتشار مستقل پیدا کرد، اون رو مرحله‌ای با قرارداد و مالکیت داده مشخص جدا می‌کنم.

**Follow-up** Distributed Monolith، Strangler Fig، Database per Service و Saga.

**کلیدواژه‌ها** monolithic monolityth microservice microservcie modular monolith مونولیت مونولیتیک میکروسرویس یکپارچه

## 101. What architecture suits a high-traffic Node.js and NestJS application? ★

معماری مناسب Node.js و NestJS برای بار بالا چیست؟

> برای Architecture نود اول ماهیت Workload رو بررسی می‌کنم. API با I/O زیاد از Event Loop و عملیات ناهم‌زمان سود می‌بره، ولی کار CPU-bound روی همون Thread می‌تونه بقیه Requestها رو معطل کنه. API رو Stateless و ماژولار طراحی می‌کنم و کارهای سنگین رو بسته به دوام موردنیاز به Worker Thread، Process جدا یا Durable Queue می‌دم.

**Example** در فروشگاه ثبت سفارش و تراکنش موجودی کوتاهه، اما ساخت PDF فاکتور رو بعد از commit با Job Worker انجام می‌دم. معیارم Event Loop Delay، زمان Pool Wait، p95 و Lag صف هست.

**Follow-up** libuv، Worker Thread، Kubernetes Pods، Connection Pool و Backpressure.

**کلیدواژه‌ها** best architecture nodejs نود جی اس معماری بهینه نود non blocking cpu io

## 102. How does a request flow through a layered architecture?

معماری لایه‌ای را با یک درخواست توضیح دهید.

> در Layered Architecture مسئولیت‌ها رو به لایه‌هایی مثل Presentation، Application، Domain و Infrastructure تقسیم می‌کنیم. Controller قرارداد HTTP رو دریافت می‌کنه، Application Use Case رو هماهنگ می‌کنه، Domain قانون اصلی کسب‌وکار رو اجرا می‌کنه و Infrastructure جزئیات DB یا شبکه رو پیاده می‌کنه. مرز لایه‌ها باعث می‌شه تغییر فناوری با کمترین اثر روی منطق اصلی باشه.

**Example** برای لغو سفارش، Controller شناسه ورودی رو می‌گیره و Use Case سفارش رو از Repository می‌خونه. خود مدل Order بررسی می‌کنه آیا وضعیت فعلی اجازه cancel می‌ده و نتیجه توسط Repository ذخیره می‌شه.

**Follow-up** Layer vs Tier، Dependency Inversion، Clean Architecture و تست مستقل Domain.

**کلیدواژه‌ها** layered architecture layer n tier لایه ای controller service repository

## 103. How do entities, value objects and aggregate roots differ?

فرق Entity و Value Object و Aggregate Root چیست؟

> Entity دارای Identity پایدار و Lifecycleه، پس با تغییر اطلاعاتش هویت اصلی حفظ می‌شه. Value Object با مقدار مشخص می‌شه و بهتره Immutable باشه، مثل Money با مبلغ و ارز. Aggregate مجموعه Entity و Value Objectهایی هست که باید Invariant تجاری مشترک رو در یک مرز Consistency حفظ کنن. Aggregate Root ورودی کنترل‌شده تغییر این مجموعه هست و بیرون مرز نباید فرزندها رو مستقیم Mutate کنیم. برای جلوگیری از Lock بزرگ، اندازه Aggregate رو بر اساس Ruleهای واقعی طراحی می‌کنم.

**Example** Order با orderId یک Entity و Aggregate Root هست. Money بر اساس amount/currency Value Object هست و OrderItem می‌تونه Entity داخلی باشه. برای تغییر quantity، order.changeQuantity(itemId, quantity) رو اجرا می‌کنم تا موجود بودن Item، وضعیت Order و مبلغ نهایی بررسی بشن.

**Follow-up** Identity، Value Equality، Immutability، Aggregate Boundary، Invariant و Repository.

**کلیدواژه‌ها** هویت شی ارزش موجودیت invariant ریشه تجمیع تاکتیکال

## 104. How do clean and hexagonal architectures isolate business logic?

معماری Clean و Hexagonal چه کمکی می‌کنند؟

> منطق خرید باید بتواند بدون اجرای Nest و اتصال به بانک تست شود. برای این کار هسته می‌گوید از درگاه چه می‌خواد و یک adapter بیرونی آن قرارداد رو با API واقعی بانک پیاده می‌کنه. در تست فقط adapter رو عوض می‌کنم.

Checkout به PaymentPort وابسته است. درگاه بانکی و fake تست دو adapter هستن. برای CRUD خیلی ساده، نگاشت و قرارداد اضافه رو فقط در مرزهایی می‌ذارم که تغییر یا تست مستقل ارزش دارد.

**Follow-up questions** #785 Inbound Port در Hexagonal Architecture چیست؟ · #786 Outbound Port چیست؟

**کلیدواژه‌ها** ports adapters onion clean architecture dependency inversion کلین هگزاگونال

## 105. When is CQRS worth the extra complexity?

CQRS چه زمانی ارزش دارد؟

> وقتی مدل ثبت سفارش برای گزارش‌گیری دست‌وپاگیر شده، CQRS ارزش بررسی دارد. سفارش رو با قواعد کامل خودش ثبت می‌کنم ولی داشبورد از یک مدل خلاصه و بهینه برای خواندن می‌خواند. هر دو مدل حتی می‌تونن در یک دیتابیس باشن.

جدول تجمیعی فروش روزانه رو از رویداد سفارش می‌سازم. داشبورد چند ثانیه عقب می‌مونه. وضعیت قطعی پرداخت رو از منبع نوشتن می‌خوانم.

**Follow-up questions** #805 Projection در CQRS چیست؟ · #806 چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟

**کلیدواژه‌ها** command query responsibility segregation read model write model

## 106. How do you migrate away from a monolith incrementally?

مهاجرت تدریجی از مونولیت چگونه انجام می‌شود؟

> از بخشی شروع می‌کنم که وابستگی کم و دلیل مشخص برای جداسازی دارد. مثلاً برای گزارش، اول خروجی قدیم و جدید رو روی یک داده مقایسه می‌کنم. بعد بخشی از ترافیک رو منتقل می‌کنم و تا اطمینان از صحت نتیجه راه برگشت رو باز می‌ذارم.

برای گزارش ابتدا خروجی دو مسیر رو روی دادهٔ یکسان مقایسه می‌کنم، سپس درصد مصرف‌کنندگان جدید رو بالا می‌برم. اگر اختلاف یا تأخیر از حد گذشت، مسیر خواندن رو برمی‌گردانم.

**Follow-up questions** #100 Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟ · #795 Distributed Monolith چیست؟

**کلیدواژه‌ها** strangler fig legacy migration decomposition ضد فساد anti corruption layer

## 107. How do you resolve an architecture disagreement as a technical lead?

چگونه اختلاف فنی تیم روی انتخاب معماری را حل می‌کنید؟

> اول روشن می‌کنم اختلاف سر چه چیزی است. مثلاً اگر انتخاب بین Kafka و صف معمولی است، نیاز به بازخوانی، حجم پیک و توان نگهداری تیم رو مشخص می‌کنیم. اگر هنوز ابهام داشتیم همان مورد پرریسک رو آزمایش می‌کنیم و دلیل تصمیم و زمان بازبینی رو در ADR می‌نویسیم.

برای اختلاف Kafka و صف ساده، نیاز به replay، ترتیب هر سفارش، نرخ پیک و زمان بازیابی رو تست می‌کنم. صاحب تصمیم و مهلت رو از ابتدا روشن می‌کنم.

**Follow-up questions** #829 چطور بدهی فنی را اولویت‌بندی کنیم؟ · #825 چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟

**کلیدواژه‌ها** technical team lead مدیر فنی لید تکنیکال ADR trade off تصمیم گیری

## 754. Strategic DDD — What is a bounded context?

**Scenario** در فروشگاه، واژهٔ مشتری برای مالی به معنی بدهکار و برای ارسال به معنی گیرنده است.

Bounded Context در DDD چیست؟

> مرزی که داخل آن زبان و قواعد یک مدل معنای یکنواخت دارند. Bounded Context مرز معنایی مدل است و مدل داخلی، Ubiquitous Language و مالک تصمیم‌ها را مشخص می‌کند. ارتباط با Context دیگر از طریق Contract و Translation انجام می‌شود.

**Example** Customer در Billing حساب مالی و در Shipping مقصد تحویل است؛ هرکدام مدل مستقل دارد.

**Follow-up questions** #759 آیا هر Bounded Context باید یک Microservice باشد؟ · #755 چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟

## 755. Strategic DDD — Why avoid a universal customer model?

چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟

> نیازهای نامرتبط مدل رو متورم و تغییرات مالی و ارسال رو به هم وابسته می‌کنه. اشتراک مدل عمومی میان دامنه‌ها باعث Coupling معنایی و Schema می‌شود. برای هر Bounded Context مدل کوچک متناسب با قواعد و Mapping در مرز تعریف می‌کنم.

**Example** Shipping به آدرس نیاز دارد ولی Billing به اعتبار مالی؛ تغییر سقف اعتبار نباید مدل ارسال را درگیر کند.

**Follow-up questions** #754 Bounded Context در DDD چیست؟ · #756 Ubiquitous Language در DDD چیست؟

## 756. Strategic DDD — What is ubiquitous language?

Ubiquitous Language در DDD چیست؟

> واژگان مشترک متخصص و توسعه‌دهنده در گفتگو، کد و آزمون‌های دامنه. Ubiquitous Language باید در نام Entity، Command، Event، Test و صحبت متخصص دامنه یکسان باشد. ابهام واژه را با مثال و قانون واقعی رفع می‌کنم.

**Example** ReservationExpired یعنی مهلت رزرو پایان یافته و در کد و جلسه کسب‌وکار همین معنا دارد.

**Follow-up questions** #755 چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟ · #757 چطور Core Domain را تشخیص دهیم؟

## 757. Strategic DDD — How do you identify a core domain?

چطور Core Domain را تشخیص دهیم؟

> بخشی رو پیدا می‌کنم که تفاوت رقابتی و قواعد اختصاصی سازمان در آن است. Core Domain ارزش یا تمایز اصلی محصول را ایجاد می‌کند و سزاوار سرمایه‌گذاری مدل و تخصص است؛ Generic یا Supporting Subdomain را می‌توان ساده‌تر حل کرد.

**Example** در پلتفرم لجستیک الگوریتم تخصیص راننده Core و ارسال ایمیل Generic است.

**Follow-up questions** #756 Ubiquitous Language در DDD چیست؟ · #758 چه زمانی Generic Subdomain را بهتر است بخریم؟

## 758. Strategic DDD — When should a generic subdomain be bought?

چه زمانی Generic Subdomain را بهتر است بخریم؟

> اگر نیاز استاندارد است و هزینهٔ ساخت و نگهداری داخلی از یکپارچه‌سازی بالاتر است. تحلیل Build vs Buy شامل هزینه چرخه عمر، Integration، SLA، Latency، امنیت، قابلیت خروج و محدودیت Vendor است. خرید باید با Invariant دامنه سازگار باشد.

**Example** برای Email استاندارد Provider می‌خرم ولی منطق قیمت‌گذاری اختصاصی را خودمان نگه می‌داریم.

**Follow-up questions** #757 چطور Core Domain را تشخیص دهیم؟ · #759 آیا هر Bounded Context باید یک Microservice باشد؟

## 759. Strategic DDD — Does each context require a microservice?

آیا هر Bounded Context باید یک Microservice باشد؟

> نه. مرز مدل می‌تونه یک ماژول مستقل در همان پردازش باشه. Bounded Context مرز معنایی است و Microservice مرز Deployment/Runtime. ابتدا می‌توان با Modular Monolith استقلال مدل و داده ایجاد کرد و فقط با نیاز Scale/SLO/Ownership آن را استخراج کرد.

**Example** Order و Payment دو Module مستقل در یک Process هستند و لزوماً دو سرویس شبکه‌ای نیستند.

**Follow-up questions** #754 Bounded Context در DDD چیست؟ · #758 چه زمانی Generic Subdomain را بهتر است بخریم؟

## 760. Context mapping — What does a context map document?

**Scenario** انبار قدیمی وضعیت ۷ رو به معنی آمادهٔ ارسال می‌فرستد و سفارش فقط با وضعیت دامنه کار می‌کنه.

Context Map چه اطلاعاتی را ثبت می‌کند؟

> روابط مدل‌ها، جهت اثر تغییر و قرارداد تبادل بین تیم‌ها. Context Map نوع رابطه مثل Upstream/Downstream، Published Language، ACL یا Shared Kernel و مالک تغییرات Contract را آشکار می‌کند. این نقشه به هماهنگی تیم و تکامل مدل کمک می‌کند.

**Example** Payment Publisher رویداد پرداخت را با Contract عمومی به Order Context می‌دهد.

**Follow-up questions** #761 Anti-Corruption Layer در DDD چیست؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 761. Context mapping — What is an anti-corruption layer?

Anti-Corruption Layer در DDD چیست؟

> لایهٔ ترجمه‌ای که قرارداد بیرونی رو به مفاهیم مدل داخلی تبدیل می‌کنه. ACL از نشت اصطلاحات و خطاهای سیستم بیرونی به Domain جلوگیری می‌کند. معمولاً Mapping DTO، ترجمه Error و سازگاری قرارداد در Adapter قرار می‌گیرد.

**Example** کد APPROVED بانک در Adapter به PaymentAccepted مدل داخلی تبدیل می‌شود.

**Follow-up questions** #760 Context Map چه اطلاعاتی را ثبت می‌کند؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 762. Context mapping — When does a conformist relationship fit?

چه زمانی رابطه Conformist بین Contextها مناسب است؟

> وقتی اختیار تغییر مدل بالادست نداریم و پذیرش آن هزینهٔ محلی کمی دارد. Conformist زمانی مناسب است که هزینه ترجمه و نگهداری ACL بیشتر از سازگاری با مدل Upstream باشد. وابستگی به تغییرات آن را با Versioning و Contract Test کنترل می‌کنم.

**Example** برای سرویس آب‌وهوای استاندارد، مدل عمومی Provider را در مرز Integration قبول می‌کنم.

**Follow-up questions** #761 Anti-Corruption Layer در DDD چیست؟ · #763 چرا Shared Kernel را محدود نگه می‌داریم؟

## 763. Context mapping — Why limit a shared kernel?

چرا Shared Kernel را محدود نگه می‌داریم؟

> تغییر هستهٔ مشترک به هماهنگی چند تیم نیاز دارد. فقط مفاهیم واقعاً پایدار رو شریک می‌کنم. Shared Kernel وابستگی دوطرفه بین Contextها ایجاد می‌کند. تغییر باید با توافق و تست مشترک انجام شود؛ برای مدل‌های در حال تغییر از Contract مستقل استفاده می‌کنم.

**Example** Money با تعریف پایدار می‌تواند Shared Kernel کوچک باشد، نه کل Entity سفارش.

**Follow-up questions** #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟ · #764 Published Language در DDD چیست؟

## 764. Context mapping — What is a published language?

Published Language در DDD چیست؟

> قالب و واژگان مستند تبادل مستقل از جزئیات جداول داخلی. Published Language قراردادی عمومی و نسخه‌دار برای تبادل است که معنای داده، واحد و قواعد سازگاری را مشخص می‌کند. مدل داخلی مصرف‌کننده لازم نیست همان Structure باشد.

**Example** OrderPaid نسخه 1 با amountMinor و currency قرارداد منتشرشده است، نه Entity ORM.

**Follow-up questions** #763 چرا Shared Kernel را محدود نگه می‌داریم؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 765. Aggregate design — What defines an aggregate boundary?

**Scenario** سفارش حداکثر ۲۰ قلم دارد و پس از پرداخت قیمت و اقلام آن ثابت می‌شن.

چه چیزی مرز Aggregate را تعیین می‌کند؟

> سؤال اصلی این است که چه چیزهایی باید با هم تغییر کنند تا حتی برای یک لحظه قانون کسب‌وکار نقض نشود. مثلاً برای سقف بیست قلم، خود سفارش و اقلامش رو در یک Aggregate نگه می‌دارم. Aggregate مرز Consistency فوری و Transaction است، نه صرفاً رابطه FK. Root مالک Invariant است و سایر Aggregateها معمولاً با Event یا ID مستقل هماهنگ می‌شوند.

**Example** OrderItems و محدودیت 20 قلم داخل Order Aggregate حفظ می‌شوند.

**Follow-up questions** #766 چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 766. Aggregate design — Why modify children through the root?

چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟

> تا هیچ مسیر دیگری نتواند سقف تعداد یا ممنوعیت تغییر سفارش پرداخت‌شده رو دور بزند. Aggregate Root مسیر معتبر تغییر را enforce می‌کند و Child نباید Repository عمومی مستقل برای عبور از Invariant داشته باشد. تست رفتار Root کافی است تا حالت نامعتبر ساخته نشود.

**Example** order.addItem اجازه افزودن قلم به Order پرداخت‌شده را نمی‌دهد.

**Follow-up questions** #765 چه چیزی مرز Aggregate را تعیین می‌کند؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 767. Aggregate design — Why reference other aggregates by ID?

چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

> Lifecycle مستقل می‌مونه و تغییر کوچک مستلزم بارگذاری گراف بزرگ نیست. ارجاع ID باعث کوچک ماندن Aggregate و نبود وابستگی به Lifecycle و Load Graph بیرونی می‌شود. اگر نیاز به داده فعلی Aggregate دیگر است Application Service آن را دریافت می‌کند.

**Example** Order فقط customerId دارد و Snapshot آدرس زمان سفارش را جدا ذخیره می‌کند.

**Follow-up questions** #768 Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟ · #769 آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

## 768. Aggregate design — What is the cost of oversized aggregates?

Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟

> قفل و تضاد نسخه زیاد و بارگذاری و نوشتن پرهزینه می‌شه. Aggregate بزرگ Transaction و Lock طولانی، Conflict بیشتر، Memory و Serialization اضافی ایجاد می‌کند. مرز را براساس Invariant واقعی و الگوی تغییر بازبینی می‌کنم.

**Example** اضافه کردن تمام سفارش‌های مشتری به Customer Aggregate باعث Conflict میان خریدهای مستقل می‌شود.

**Follow-up questions** #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟ · #769 آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

## 769. Aggregate design — Can a single use case touch several aggregates?

آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

> بله. با نیاز سازگاری روشن. وابستگی اتمیک دائمی نشانه‌ای برای بازبینی مرز است. Use Case می‌تواند چند Aggregate را هماهنگ کند، ولی اگر نیاز دائمی به Consistency اتمیک دارند باید مرز مدل یا Ownership بازنگری شود. برای مراحل مستقل از Event و Saga استفاده می‌کنم.

**Example** Checkout می‌تواند Order را ثبت و Inventory را رزرو کند؛ هماهنگی در Application Service انجام می‌شود.

**Follow-up questions** #768 Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 770. Domain behavior — Domain service or application service?

**Scenario** تخفیف مشتری ویژه به مبلغ، تاریخ و نوع قرارداد وابسته است.

تفاوت Domain Service و Application Service چیست؟

> قاعدهٔ محاسبه در دامنه و دریافت داده و هماهنگی اجرا در سرویس کاربرد قرار می‌گیرن. Domain Service قاعده دامنه‌ای را مدل می‌کند که طبیعی نیست در یک Entity باشد. Application Service ورودی، Repository، Transaction، Authorization و ترتیب اجرای Use Case را هماهنگ می‌کند.

**Example** PriceCalculator قاعده تخفیف را دارد و CheckoutService داده را Load و نتیجه را Save می‌کند.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #772 چه زمانی Transaction Script کافی است؟

## 771. Domain behavior — What is an anemic model?

Anemic Domain Model چیست؟

> مدل فقط داده حمل می‌کنه و قواعد پراکنده بیرون آن می‌تونن سازگاری رو بشکنند. Anemic Model در دامنه پیچیده باعث پراکندگی Invariantها در Serviceها و تکرار Guardهای تجاری می‌شود. برای CRUD ساده Data Model می‌تواند کافی باشد، ولی قواعد حیاتی را نزدیک مالک State نگه می‌دارم.

**Example** Order.status setter عمومی می‌تواند بدون کنترل پرداخت به shipped تغییر کند.

**Follow-up questions** #773 چطور Money را در دامنه درست مدل کنیم؟ · #770 تفاوت Domain Service و Application Service چیست؟

## 772. Domain behavior — When is a transaction script sufficient?

چه زمانی Transaction Script کافی است؟

> برای فرم ساده با قواعد کم، یک رویهٔ روشن هزینهٔ مدل پیچیده رو ندارد. Transaction Script جریان کاری ساده را در یک رویه واضح با Transaction و Validation مشخص اجرا می‌کند. با رشد قواعد و تکرار آن‌ها، استخراج Domain Behavior و Value Object ارزش پیدا می‌کند.

**Example** ثبت برچسب ساده با CreateTag مناسب است؛ منطق قیمت‌گذاری پیچیده به مدل اختصاصی نیاز دارد.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #773 چطور Money را در دامنه درست مدل کنیم؟

## 773. Domain behavior — How do you model money safely?

چطور Money را در دامنه درست مدل کنیم؟

> مبلغ دقیق و ارز رو یک Value Object می‌گیرم و جمع ارز متفاوت رو رد می‌کنم. از واحد خرد Integer یا Decimal دقیق همراه Currency و قانون Rounding استفاده می‌کنم. Money باید مقایسه و عملیات بین ارزها را طبق Contract کنترل کند و Number floating-point برای مبلغ حساس کافی نیست.

**Example** 10000 IRR و 10 USD بدون تبدیل نرخ معتبر قابل جمع نیستند.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #772 چه زمانی Transaction Script کافی است؟

## 774. Domain behavior — How do you test a time-dependent rule?

چطور قانون دامنه وابسته به زمان را تست کنیم؟

> زمان رو به‌صورت ورودی یا Clock تزریق می‌کنم تا مرز انقضا قطعی تست شود. با تزریق Clock تست قابل تکرار و مستقل از زمان سیستم می‌شود. مرز قبل/دقیقاً/بعد از Expiry و Time Zone یا DST را متناسب با Rule بررسی می‌کنم.

**Example** برای رزرو 15 دقیقه‌ای Clock جعلی را به دقیقه 14 و 15 می‌برم و خروجی Rule را می‌سنجم.

**Follow-up questions** #773 چطور Money را در دامنه درست مدل کنیم؟ · #772 چه زمانی Transaction Script کافی است؟

## 775. Domain events — Domain event or integration event?

**Scenario** پس از تأیید پرداخت، موجودی و سرویس وفاداری باید باخبر شوند.

تفاوت Domain Event و Integration Event چیست؟

> تغییر وضعیت سفارش در مدل داخلی یک Domain Event است. اگر بخواهم همین خبر رو به انبار بدهم، یک Integration Event با قرارداد مشخص می‌سازم تا انبار به ساختار کلاس Order وابسته نشود. Domain Event در محدوده Context و زبان داخلی مدل استفاده می‌شود؛ Integration Event قرارداد نسخه‌دار خارجی با Payload حداقلی است. انتشار خارجی پس از Commit و با Outbox مطمئن انجام می‌شود.

**Example** OrderPlaced داخلی می‌تواند به order.created.v1 برای انبار Mapping شود.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 776. Domain events — Who raises a domain event?

چه بخشی Domain Event را ایجاد می‌کند؟

> موجودیت یا سرویس دامنه هنگام گذار معتبر، واقعیت رخ‌داده رو ثبت می‌کنه. Aggregate هنگام گذار معتبر Domain Event را با اطلاعات همان رخداد ثبت می‌کند. Application Service می‌تواند بعد از ذخیره، Eventها را Dispatch یا به Outbox منتقل کند.

**Example** Order.confirm() پس از کنترل وضعیت، OrderConfirmed را یک بار ایجاد می‌کند.

**Follow-up questions** #775 تفاوت Domain Event و Integration Event چیست؟ · #777 Integration Event چه زمانی منتشر می‌شود؟

## 777. Domain events — When is an integration event published?

Integration Event چه زمانی منتشر می‌شود؟

> فقط پس از ثبت موفق وضعیت، معمولاً با رکورد Outbox در همان تراکنش. Integration Event نباید قبل از Commit موفق به سرویس دیگر برسد. Outbox در همان تراکنش نوشته و بعد با Relay یا CDC منتشر می‌شود؛ مصرف‌کننده Idempotent خواهد بود.

**Example** اگر Commit سفارش Rollback شود، رکورد Outbox مرتبط نیز باقی نمی‌ماند.

**Follow-up questions** #775 تفاوت Domain Event و Integration Event چیست؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 778. Domain events — Why avoid sharing entities in events?

چرا Entity را مستقیماً داخل Event نفرستیم؟

> تغییر مدل یا فیلد محرمانه نباید ناخواسته به قرارداد خارجی منتقل شود. Entity داخلی ممکن است دارای فیلد محرمانه، پیچیدگی Persistence یا Structure در حال تغییر باشد. DTO/Event Contract هدفمند و نسخه‌دار مالکیت اطلاعات را حفظ می‌کند.

**Example** OrderPaid فقط orderId، amountMinor و currency دارد و کل Entity Customer را Serialise نمی‌کند.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #779 آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

## 779. Domain events — Can internal event handlers be synchronous?

آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

> بله. اگر اثر باید داخل همان مرز تراکنش انجام شود و زمان و وابستگی کنترل شده باشه. Handler همزمان تنها وقتی مناسب است که Side Effect محلی در همان Transaction معتبر و مدت اجرا محدود باشد. برای تماس شبکه و اثر خارجی Outbox بعد از Commit مناسب‌تر است.

**Example** محاسبه داخلی تخفیف می‌تواند Sync باشد؛ ارسال ایمیل باید پس از Commit در Queue انجام شود.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 780. Layered architecture — Where does transport validation belong?

**Scenario** درخواست لغو سفارش از HTTP و ابزار پشتیبانی اجرا می‌شه.

اعتبارسنجی لایه انتقال کجا انجام می‌شود؟

> قالب و نوع ورودی در مرز ورودی بررسی می‌شه تا use case دادهٔ معتبر بگیرد. Transport Validation نوع، Schema و محدودیت Payload را بررسی و داده را به Command/DTO معتبر تبدیل می‌کند. Business Invariant و Authorization منبع در دامنه یا Use Case نیز enforce می‌شود.

**Example** ValidationPipe quantity را Integer مثبت بررسی می‌کند؛ موجودی کافی در Domain کنترل می‌شود.

**Follow-up questions** #781 قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟ · #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟

## 781. Layered architecture — Where do you enforce cancellation eligibility?

قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟

> قاعدهٔ لغو در دامنه قرار می‌گیره تا همهٔ ورودی‌ها آن رو رعایت کنند. شرط لغو به وضعیت Order و قواعد کسب‌وکار وابسته است و باید برای API، Consumer و Job یکسان باشد. Controller فقط ورودی و Response را مدیریت می‌کند.

**Example** Order.cancel وضعیت shipped را رد می‌کند حتی اگر عملیات از CLI فراخوانی شود.

**Follow-up questions** #780 اعتبارسنجی لایه انتقال کجا انجام می‌شود؟ · #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟

## 782. Layered architecture — Which layer owns transaction coordination?

کدام لایه هماهنگی تراکنش را برعهده دارد؟

> سرویس کاربرد مرز کار رو تعیین و adapter زیرساخت آن رو پیاده می‌کنه. Application Use Case مرز تراکنش را مطابق Invariant تعیین می‌کند و Infrastructure Unit of Work آن را پیاده می‌کند. تماس خارجی طولانی را خارج تراکنش و با Outbox/Saga مدیریت می‌کنم.

**Example** CheckoutTransaction تغییر Order و Outbox را اتمیک Commit می‌کند.

**Follow-up questions** #784 تفاوت Layer و Tier چیست؟ · #781 قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟

## 783. Layered architecture — Should a controller call a repository directly?

آیا Controller باید مستقیم Repository را صدا بزند؟

> در سناریوی دارای قواعد مشترک، این میان‌بر منطق و مجوز use case رو دور می‌زند. Controller در حالت ساده CRUD ممکن است Service سبک را فراخوانی کند، ولی قواعد مجوز، تراکنش و دامنه نباید با مسیر مستقیم Repository کنار گذاشته شوند. لایه کاربرد آزمون‌پذیر و قابل استفاده مجدد است.

**Example** لغو سفارش از CancelOrderUseCase عبور می‌کند تا شرط وضعیت در HTTP و Job یکسان باشد.

**Follow-up questions** #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟ · #784 تفاوت Layer و Tier چیست؟

## 784. Layered architecture — Layer or tier?

تفاوت Layer و Tier چیست؟

> لایه تفکیک منطقی مسئولیت و tier محل فیزیکی اجرای جداگانه است. Layer مرز منطقی وابستگی مانند Domain/Application/Infrastructure است؛ Tier مرز فیزیکی مثل Browser، API و DB. چند Layer می‌توانند در یک Process اجرا شوند و یک Layer ممکن است توزیع شود.

**Example** Clean Architecture سه Layer دارد ولی API همه را در یک Pod اجرا می‌کند.

**Follow-up questions** #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟ · #783 آیا Controller باید مستقیم Repository را صدا بزند؟

## 785. Hexagonal design — What is an inbound port?

**Scenario** درگاه پرداخت فعلی REST است و تأمین‌کنندهٔ دوم از SOAP استفاده می‌کنه.

Inbound Port در Hexagonal Architecture چیست؟

> قراردادی که قابلیت برنامه مثل پرداخت سفارش رو به ورودی‌ها معرفی می‌کنه. Inbound Port قرارداد Endpoint داخلی قابلیت کاربرد است و Adapter ورودی HTTP، CLI یا Message آن را فراخوانی می‌کند. Signature نباید به Framework خاص وابسته باشد.

**Example** PlaceOrder.execute(command) را Nest Controller و Kafka Consumer هر دو می‌توانند فراخوانی کنند.

**Follow-up questions** #786 Outbound Port چیست؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 786. Hexagonal design — What is an outbound port?

Outbound Port چیست؟

> نیازی که هسته از بیرون دارد مانند برداشت مبلغ از درگاه. Outbound Port نیاز Domain/Application به Persistence، Payment یا Service بیرونی است. Adapter زیرساخت Interface را پیاده می‌کند و هسته به جزئیات SDK وابسته نمی‌شود.

**Example** PaymentGateway.authorize(money,idempotencyKey) یک Port خروجی است.

**Follow-up questions** #785 Inbound Port در Hexagonal Architecture چیست؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 787. Hexagonal design — Who owns the port interface?

Interface یک Port متعلق به کدام لایه است؟

> بخشی که نیاز رو تعریف می‌کنه، معمولاً لایهٔ کاربرد یا دامنه. Port را در سمت مالک نیاز تعریف می‌کنم، تا Dependency Rule به سمت Core باشد. Adapter به قرارداد داخل وابسته می‌شود و Wiring با DI در Composition Root انجام می‌گیرد.

**Example** Application Layer Interface OrderRepository را تعریف می‌کند و TypeORM Adapter آن را implement می‌کند.

**Follow-up questions** #786 Outbound Port چیست؟ · #785 Inbound Port در Hexagonal Architecture چیست؟

## 788. Hexagonal design — Where are provider errors translated?

خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟

> adapter خطاهای اختصاصی رو به نتیجه‌های معنایی مثل رد قطعی یا وضعیت مبهم تبدیل می‌کنه. Adapter خطای فنی و Response Code خاص Provider را به نتیجه معنایی Contract داخلی تبدیل می‌کند. وضعیت نامعلوم نباید اشتباهاً Failure قطعی یا Success اعلام شود.

**Example** Timeout بانک به PaymentPending و رد قطعی کارت به PaymentDeclined تبدیل می‌شود.

**Follow-up questions** #787 Interface یک Port متعلق به کدام لایه است؟ · #789 چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

## 789. Hexagonal design — What makes the core independently testable?

چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

> ورودی عادی و پیاده‌سازی حافظه‌ای port بدون شبکه یا فریم‌ورک کافیه. Core مستقل از Framework با Portهای Fake و Clock کنترل‌شده تست می‌شود. Integration Test جدا Adapter واقعی و Contract رفتار Port را تأیید می‌کند.

**Example** CheckoutUseCase را با Fake Repository و PaymentGateway بدون NestJS bootstrap تست می‌کنم.

**Follow-up questions** #788 خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 790. Modular monolith — How do you enforce data ownership?

**Scenario** یک تیم شش‌نفره فروش، موجودی و ارسال رو در یک برنامه نگهداری می‌کنه.

چطور مالکیت داده را در Modular Monolith اعمال کنیم؟

> هر ماژول تنها نویسندهٔ جداول خودش است و قرارداد مشخص برای بقیه دارد. هر Module مالک Migration و Write مدل خودش است و Module دیگر فقط API یا Event مجاز را مصرف می‌کند. Architecture Test و محدودیت Import از نقض مرز جلوگیری می‌کند.

**Example** Inventory مستقیماً جدول orders را تغییر نمی‌دهد؛ Command یا Event قراردادش را دریافت می‌کند.

**Follow-up questions** #791 ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 791. Modular monolith — How do modules communicate?

ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟

> برای نتیجهٔ فوری از API داخلی و برای اعلان مستقل از رویداد استفاده می‌کنم. API داخلی همزمان برای پاسخ لازم و Domain Event برای اعلان مستقل مناسب است. ارتباط فقط از Public Contract Module و بدون Import کلاس داخلی یا Repository انجام می‌شود.

**Example** OrderService از InventoryPort برای Reserve و Event برای Notification استفاده می‌کند.

**Follow-up questions** #790 چطور مالکیت داده را در Modular Monolith اعمال کنیم؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 792. Modular monolith — What turns a monolith into a tangled codebase?

چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

> دسترسی مستقیم متقابل به جزئیات، چرخه و تغییر هم‌زمان ماژول‌های نامرتبط. وابستگی چرخه‌ای و Import جزئیات داخلی باعث می‌شود تغییر کوچک چندین Module را درگیر کند. مرز داده، قرارداد و Ownership را روشن و Dependency Graph را پایش می‌کنم.

**Example** اگر UserService و OrderService Repositoryهای یکدیگر را دستکاری کنند، Modular بودن ظاهری است.

**Follow-up questions** #791 ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟ · #793 چطور بعداً یک ماژول را از مونولیت جدا کنیم؟

## 793. Modular monolith — How can a module be extracted later?

چطور بعداً یک ماژول را از مونولیت جدا کنیم؟

> مرز قرارداد، مالک داده و تست رفتار رو پیش از افزودن شبکه تثبیت می‌کنم. پیش از استخراج Module، API قراردادی، مالک داده، تست سازگاری و سنجه عملیاتی می‌سازم. بعد با Strangler و Migration کنترل‌شده ارتباط داخلی را به شبکه تبدیل می‌کنم.

**Example** Payment Module نخست به شکل مستقل تست و سپس با Adapter RPC از Monolith جدا می‌شود.

**Follow-up questions** #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟ · #794 چطور میزان ماژولار بودن را اندازه بگیریم؟

## 794. Modular monolith — How do you measure modularity?

چطور میزان ماژولار بودن را اندازه بگیریم؟

> وابستگی‌های ممنوع، تعداد ماژول‌های درگیر هر تغییر و امکان تست جدا رو می‌سنجم. علاوه بر وابستگی‌های مجاز، تغییرات مشترک Commit، زمان تست/Build و Deployment استقلال را اندازه می‌گیرم. معیار باید تغییر واقعی تیم‌ها را منعکس کند، نه صرفاً تعداد Moduleها.

**Example** اگر تغییر قیمت فقط دو فایل Billing را تغییر دهد و تست مستقل دارد، Coupling محدودتر است.

**Follow-up questions** #793 چطور بعداً یک ماژول را از مونولیت جدا کنیم؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 795. Microservice boundaries — What is a distributed monolith?

**Scenario** تغییر کوچک تخفیف به انتشار هم‌زمان چهار سرویس نیاز دارد.

Distributed Monolith چیست؟

> اگر برای یک تغییر کوچک مجبورم چهار سرویس رو با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه رو می‌دم ولی هنوز استقلال انتشار ندارم. Distributed Monolith هزینه شبکه، خطای جزئی و استقرار چند Process را دارد ولی تغییر دامنه هنوز Lockstep است. مرزها، Data Ownership و جهت ارتباط را اصلاح و در صورت نیاز سرویس‌ها ادغام می‌کنم.

**Example** اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش رو جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

**Follow-up questions** #796 چه زمانی دو Microservice را با هم ادغام کنیم؟ · #797 مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

## 796. Microservice boundaries — When should services merge?

چه زمانی دو Microservice را با هم ادغام کنیم؟

> اگر پیوسته با هم تغییر می‌کنن و بیشتر عملیاتشان به تراکنش یا تماس ریز مشترک نیاز دارد. وقتی Transaction مشترک، Chatty RPC، Release همزمان و مرز دامنه نادرست تکرار می‌شوند، ادغام می‌تواند هزینه هماهنگی و Failure را کم کند. تصمیم با SLO، Ownership و الگوی تغییر سنجیده می‌شود.

**Example** دو سرویس قیمت و تخفیف که برای هر Query دائماً همدیگر را لازم دارند ممکن است یک Module منسجم شوند.

**Follow-up questions** #799 آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟ · #795 Distributed Monolith چیست؟

## 797. Microservice boundaries — How small should a service be?

مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

> مرز قابلیت کسب‌وکار و مسئولیت عملیاتی مبناست، تعداد کلاس یا endpoint معیار کافی نیست. Service بزرگ یا کوچک باید مالک Business Capability، داده و قرارداد روشن باشد و هزینه Deployment، On-call و ارتباط مستقل توجیه شود. تقسیم براساس CRUD یا تعداد کم فایل می‌تواند Chatty Architecture بسازد.

**Example** پرداخت یک قابلیت مستقل است؛ یک Endpoint کوچک به‌خودی‌خود دلیل ساخت Microservice نیست.

**Follow-up questions** #795 Distributed Monolith چیست؟ · #796 چه زمانی دو Microservice را با هم ادغام کنیم؟

## 798. Microservice boundaries — Why avoid a shared writable database?

چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟

> مصرف‌کننده می‌تونه قواعد مالک رو دور بزند و انتشار schema به هماهنگی اجباری نیاز پیدا می‌کنه. Shared Writable DB امکان نقض Invariant، Coupling Schema و تعارض Migration را ایجاد می‌کند. Writer هر جدول باید مالک مشخصی داشته باشد و Read بین سرویس از قرارداد یا Replica اختصاصی انجام شود.

**Example** Inventory مستقیم orders.status را SQL UPDATE نمی‌کند؛ نتیجه رزرو را از طریق Event اعلام می‌کند.

**Follow-up questions** #799 آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟ · #795 Distributed Monolith چیست؟

## 799. Microservice boundaries — Can services share one database server?

آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟

> بله. با schema، دسترسی و مالکیت جدا، هرچند خرابی و ظرفیت سرور هنوز مشترک است. اشتراک فیزیکی Server با جداسازی Schema/Database، Role و Migration Owner ممکن است هزینه را کم کند، ولی Connection Pool، بار و Failure Domain مشترک باقی می‌ماند. Quota و مسیر جداسازی آینده لازم است.

**Example** Payment و Order از دو DB جدا روی یک PostgreSQL استفاده می‌کنند و کاربران DB یکدیگر را Write نمی‌کنند.

**Follow-up questions** #798 چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟ · #796 چه زمانی دو Microservice را با هم ادغام کنیم؟

## 800. Service communication — When should a call stay synchronous?

**Scenario** صفحهٔ خرید از سه سرویس قیمت، موجودی و پیشنهاد داده می‌گیره.

چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟

> اگر تصمیم جاری بدون پاسخ معتبر مقصد ممکن نیست و تأخیر در بودجه جا می‌گیره. Sync برای پاسخ قطعی لازم در Deadline منطقی است، ولی باید Timeout، Failure Contract، Retry ایمن و Circuit Breaker داشته باشد. عملیات فرعی بدون نیاز نتیجه فوری Async بهتر است.

**Example** بررسی موجودی قبل از تأیید خرید ممکن است Sync باشد؛ ارسال ایمیل بعداً انجام می‌شود.

**Follow-up questions** #801 چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟ · #802 API Composition چه زمانی مناسب است؟

## 801. Service communication — How do you avoid chatty RPC?

چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟

> تماس‌های ریز رو به عملیات دسته‌ای یا قرارداد درشت‌تر تبدیل می‌کنم. Chatty RPC شبکه و Tail Latency را به تعداد جزئیات گره می‌زند. قرارداد Batch، API Composition محدود یا Read Model محلی باعث کاهش Round Trip و Coupling می‌شود.

**Example** به جای 100 تماس getCustomer برای سفارش‌ها، یک bulkGetCustomers(ids) می‌فرستم.

**Follow-up questions** #800 چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟ · #802 API Composition چه زمانی مناسب است؟

## 802. Service communication — When does API composition work?

API Composition چه زمانی مناسب است؟

> اگر برای صفحهٔ سفارش فقط جواب دو سه سرویس مستقل رو لازم دارم، می‌تونم همان لحظه آن‌ها رو ترکیب کنم. باید از قبل بدانم اگر یکی دیر جواب داد چه چیزی به کاربر نشان بدهم. API Composition برای تعداد کم Dependency و نیاز تازگی مناسب است. ترافیک Fan-out، Deadline، Partial Failure و Authorization را کنترل و پاسخ‌ها را به‌صورت موازی جمع می‌کنم.

**Example** صفحه سفارش، Order و Shipment را با timeout جدا می‌خواند و در خرابی Shipment وضعیت موقت نشان می‌دهد.

**Follow-up questions** #801 چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟ · #803 چه زمانی Materialized View بهتر است؟

## 803. Service communication — When is a materialized view better?

چه زمانی Materialized View بهتر است؟

> برای داشبوردی که زیاد خوانده می‌شه و چند ثانیه عقب بودنش اشکالی ندارد، نمای آماده بهتر از تماس مجدد با چند سرویس برای هر بازدید است. Materialized View از Event یا تغییر منبع ساخته و برای Query بهینه می‌شود؛ هزینه آن Consistency با تأخیر و نگهداری Projection است. نیاز گزارش پرتکرار، SLO تازگی و مدیریت Replay را تعیین می‌کنم.

**Example** داشبورد فروش شهرها از Aggregated Read Model جواب می‌دهد و سن نسخه را نمایش می‌دهد.

**Follow-up questions** #802 API Composition چه زمانی مناسب است؟ · #804 چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟

## 804. Service communication — How do you prevent circular service calls?

چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟

> مالک هماهنگی رو جدا می‌کنم یا یک وابستگی برگشتی رو به اعلان رویداد تبدیل می‌کنم. چرخه Sync می‌تواند Deadlock منطقی، Retry Storm و وابستگی زمانی ایجاد کند. Use Case Orchestrator، قرارداد یک‌طرفه یا Integration Event جهت وابستگی را مشخص می‌کند.

**Example** Order برای پرداخت Command می‌دهد و Payment نتیجه را Event منتشر می‌کند، نه اینکه دوباره Order را Sync صدا بزند.

**Follow-up questions** #803 چه زمانی Materialized View بهتر است؟ · #802 API Composition چه زمانی مناسب است؟

## 805. CQRS read models — What is a projection?

**Scenario** گزارش فروش هر شهر از رویداد ثبت و لغو سفارش ساخته می‌شه.

Projection در CQRS چیست؟

> به‌جای اینکه برای هر گزارش تمام رخدادهای فروش رو از اول بخوانم، با هر خرید یا لغو، جمع فروش همان شهر رو به‌روز می‌کنم. این نمای آمادهٔ خواندن یک projection است. Projection مدل مشتق از Event برای پاسخ به الگوی Query است و منبع حقیقت مستقل نیست. رویدادها را Idempotent و با Version/Checkpoint اعمال و امکان بازسازی و تطبیق نگه می‌دارم.

**Example** TotalSalesByCity با OrderPaid و OrderRefunded به‌روز می‌شود و از تاریخچه دوباره قابل ساخت است.

**Follow-up questions** #806 چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 806. CQRS read models — How do you quantify staleness?

چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟

> زمان و موقعیت آخرین رخداد اعمال‌شده رو با منبع مقایسه می‌کنم. Projection Lag را از آخرین Offset/Event Sequence و Timestamp منبع تا آخرین Event اعمال‌شده محاسبه می‌کنم. برای گراف چند Partition، Lag و Age را به تفکیک مالک اندازه می‌گیرم.

**Example** اگر آخرین version سفارش 12 و Read Model روی 10 باشد، دو نسخه عقب است.

**Follow-up questions** #805 Projection در CQRS چیست؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 807. CQRS read models — How do you avoid double counting?

چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

> شناسهٔ رخداد و تغییر شمارنده رو در یک Local Transaction ثبت می‌کنم. Duplicate Event باید با Unique Constraint روی eventId+consumer و Update شمارنده در همان Transaction مدیریت شود. در صورت Retry بعد از Commit اثر جدید اعمال نمی‌شود.

**Example** OrderPaid42 تنها یک‌بار مجموع فروش را زیاد می‌کند حتی اگر Broker دوباره تحویل دهد.

**Follow-up questions** #806 چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟ · #808 Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟

## 808. CQRS read models — How does a client wait for its own write?

Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟

> نسخهٔ ثبت‌شده رو می‌گیره و تا رسیدن projection به آن نسخه صبر محدود می‌کنه. Read-your-writes با Cursor/Version نوشته‌شده و Wait محدود، خواندن Primary یا پاسخ خوش‌بینانه معتبر قابل انجام است. اگر Wait از Deadline عبور کرد Pending نشان می‌دهم.

**Example** بعد از ثبت سفارش version=8، Client تا رسیدن Read Model به 8 صبر محدود می‌کند.

**Follow-up questions** #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟ · #809 چطور به یک Read Model جدید مهاجرت کنیم؟

## 809. CQRS read models — What is the migration path for a new read model?

چطور به یک Read Model جدید مهاجرت کنیم؟

> نمای تازه رو موازی می‌سازم، با قدیمی تطبیق و سپس خواندن رو منتقل می‌کنم. Projection v2 را روی Storage جدید از تاریخچه Replay و سپس Catch-up می‌کنم. مقایسه Count، Invariant و Queryها پیش از تغییر Alias و Rollback path لازم است.

**Example** Read API تا صحت v2 تأیید نشود به v1 متصل باقی می‌ماند.

**Follow-up questions** #808 Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 810. Node workload placement — Which operations stay on the event loop?

**Scenario** همان سرویس درخواست کوتاه قیمت، ساخت PDF و همگام‌سازی شبانه دارد.

کدام عملیات روی Event Loop نود باقی بمانند؟

> منطق کوتاه و I/O غیرمسدود با حجم ورودی محدود. Event Loop برای Callback کوتاه و I/O غیرمسدود مناسب است؛ محاسبه CPU سنگین یا JSON بسیار بزرگ می‌تواند همه Requestهای همان Loop را عقب بیندازد.

**Example** DB Query را await می‌کنم ولی پردازش تصویر به Worker منتقل می‌شود.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #812 چه زمانی پردازش جداگانه ایجاد کنیم؟

## 811. Node workload placement — Which jobs belong in worker threads?

کدام Jobها باید در Worker Thread اجرا شوند؟

> محاسبهٔ سنگین JS با هزینهٔ انتقال دادهٔ قابل قبول و pool محدود. Worker Thread برای CPU-bound JS داخل Process و V8 Isolate جدا مناسب است. تعداد Worker را مطابق CPU و هزینه Clone/Transfer محدود می‌کنم و Queue Backpressure دارم.

**Example** Resize تصویر یا Parsing سنگین را در Worker Pool چهارعضوی با Task Timeout اجرا می‌کنم.

**Follow-up questions** #810 کدام عملیات روی Event Loop نود باقی بمانند؟ · #814 چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

## 812. Node workload placement — When do you isolate a separate process?

چه زمانی پردازش جداگانه ایجاد کنیم؟

> وقتی خرابی، رشد حافظه یا مقیاس مستقل باید از API جدا باشه. Process جدا Isolated Memory و Failure Domain قوی‌تری دارد و امکان Scaling و Restart مستقل می‌دهد. هزینه IPC، Context و Memory بیشتر است و برای کارهای پرریسک مفید است.

**Example** پردازش PDF ناسازگار با حافظه زیاد در Worker Service مستقل اجرا می‌شود.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #813 چه زمانی به Message Broker نیاز داریم؟

## 813. Node workload placement — When do you need a broker?

چه زمانی به Message Broker نیاز داریم؟

> وقتی کار پس از پایان درخواست یا crash باید ادامه یابد و retry لازم است. Broker برای Task بادوام Async، Retry، Backpressure و جدا کردن زمان Publisher/Consumer مناسب است. ثبت پایدار قصد کار و Idempotency ضروری است.

**Example** بعد از پاسخ 202، Job تولید گزارش روی Queue اجرا و وضعیت Job در DB نگهداری می‌شود.

**Follow-up questions** #812 چه زمانی پردازش جداگانه ایجاد کنیم؟ · #814 چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

## 814. Node workload placement — How do you prevent background jobs starving requests?

چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

> منابع پردازش و سهم اتصال worker رو از مسیر آنلاین جدا و سقف‌گذاری می‌کنم. Bulkhead برای CPU، حافظه، DB Pool و Queue Worker لازم است تا بار Background درخواست آنلاین را اشباع نکند. Concurrency و Rate Limit را با ظرفیت واقعی تعیین می‌کنم.

**Example** API و ImportWorker Pool مستقل و سقف کل DB Connection دارند.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #813 چه زمانی به Message Broker نیاز داریم؟

## 815. Multi-tenancy — Shared tables or separate databases?

**Scenario** دو شرکت از یک API استفاده می‌کنن ولی یکی به جداسازی و بازیابی مستقل نیاز دارد.

در Multi-Tenancy جدول مشترک بهتر است یا دیتابیس جدا؟

> جدول مشترک هزینهٔ کمتر و دیتابیس جدا مرز عملیات و بازیابی مستقل بهتری دارد. Shared Schema با tenant_id هزینه کم و مدیریت ساده‌تر ولی ریسک Isolation و Noisy Neighbor بیشتر دارد. Database-per-tenant Backup/Restore و ظرفیت مستقل بهتر دارد اما Provisioning و Migration گران‌تر است.

**Example** Tenant کوچک Table مشترک با RLS و Tenant حساس Database جدا دارد.

**Follow-up questions** #816 هویت Tenant از کجا می‌آید؟ · #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟

## 816. Multi-tenancy — Where does tenant identity originate?

هویت Tenant از کجا می‌آید؟

> از هویت تأییدشده و عضویت کنترل‌شده. شناسهٔ دلخواه بدنه به‌تنهایی معتبر نیست. Tenant Context از Claim معتبر و عضویت تأییدشده تعیین می‌شود و تمام Query، Cache و Job با آن Scope می‌شوند. Header یا body دلخواه Client فقط پس از تطبیق هویت پذیرفته می‌شود.

**Example** tenantId موجود در URL با tenantId مجاز کاربر در Token و Policy بررسی می‌شود.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 817. Multi-tenancy — How do you avoid cross-tenant references?

چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟

> Foreign Key و یکتایی رو در صورت نیاز با tenantId ترکیب می‌کنم. Composite FK مانند (tenant_id,customer_id) تضمین می‌کند رکورد فرزند به Tenant دیگر اشاره نکند. Query و Unique Index هم باید Scope درست داشته باشند.

**Example** Order tenant=A نمی‌تواند customer متعلق به tenant=B را به دلیل قید مرکب ثبت کند.

**Follow-up questions** #816 هویت Tenant از کجا می‌آید؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 818. Multi-tenancy — What is a noisy neighbor?

Noisy Neighbor در چندمستأجری چیست؟

> مصرف زیاد یک مشتری منابع مشترک بقیه رو محدود می‌کنه. سهمیه و صف جدا کمک می‌کنه. Noisy Neighbor در CPU، DB Connection، Lock، Cache یا Quota مشترک ظاهر می‌شود. سهمیه به ازای Tenant، Fair Scheduling و جداسازی مشتری بزرگ را براساس Metric اعمال می‌کنم.

**Example** Import میلیون‌رکوردی Tenant A با سقف Concurrency مستقل مانع کند شدن Checkout Tenant B می‌شود.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 819. Multi-tenancy — How do you migrate one tenant?

چطور یک Tenant را به منبع جدید منتقل کنیم؟

> مسیریابی مالکیت‌دار، کپی و تطبیق داده، توقف کوتاه نوشتن یا همگام‌سازی تغییر و انتقال مسیر. مهاجرت Tenant شامل Inventory وابستگی‌ها، کپی، CDC/Freeze کوتاه، صحت شمارش و قیدها و Routing نسخه‌دار است. Rollback باید تغییرات بعد از Cutover را هم پوشش دهد.

**Example** Tenant42 به DB اختصاصی منتقل می‌شود؛ تا Catch-up کامل Writer قبلی مرجع است.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #816 هویت Tenant از کجا می‌آید؟

## 820. Legacy modernization — How do characterization tests help?

**Scenario** قرار است صدور فاکتور از سامانهٔ قدیمی جدا شود و مشتری اختلال نبیند.

Characterization Test در بازسازی Legacy چه کمکی می‌کند؟

> رفتار قابل مشاهدهٔ فعلی رو قبل از تغییر ثبت و اختلاف ناخواسته رو آشکار می‌کنن. Characterization Test رفتار قابل مشاهده فعلی، حتی بخشی از رفتار نامعمول مورد انتظار Client را ثبت می‌کند. قبل از Refactor، Input و Output نماینده را نگه می‌دارم و تغییرات عمدی را جدا مشخص می‌کنم.

**Example** محاسبه تخفیف قدیمی را با چند سناریوی واقعی ثبت و Implementation تازه را مقایسه می‌کنم.

**Follow-up questions** #821 Branch by Abstraction چیست؟ · #822 Shadow Traffic چه زمانی امن است؟

## 821. Legacy modernization — What is branch by abstraction?

Branch by Abstraction چیست؟

> قرارداد واسطی می‌ذارم تا پیاده‌سازی قدیمی و تازه بدون شاخهٔ کد بلندمدت قابل تعویض شوند. Branch by Abstraction با قرارداد مشترک، Old Adapter و New Adapter را پشت Feature Flag قرار می‌دهد. این روش انتشار تدریجی، تست و Rollback را بدون Branch طولانی ممکن می‌کند.

**Example** PaymentGateway ابتدا Provider قدیم را صدا می‌زند و سپس درصد کمی به Provider جدید می‌رود.

**Follow-up questions** #820 Characterization Test در بازسازی Legacy چه کمکی می‌کند؟ · #822 Shadow Traffic چه زمانی امن است؟

## 822. Legacy modernization — When is shadow traffic safe?

Shadow Traffic چه زمانی امن است؟

> فقط وقتی خروجی مسیر آزمایشی از کاربر و سیستم‌های واقعی جداست. مثلاً محاسبهٔ مبلغ رو می‌تونیم دو بار انجام بدهیم ولی نباید درخواست واقعی برداشت رو دو بار بفرستیم. Shadow Execution باید Side Effect، Write و اعلان واقعی را غیرفعال یا به محیط ایزوله هدایت کند. بار اضافه، داده حساس و اختلاف زمان را هم بررسی می‌کنم.

**Example** محاسبه قیمت جدید را در Parallel اجرا و فقط اختلاف نتیجه را Log می‌کنم؛ پرداخت واقعی دوباره انجام نمی‌شود.

**Follow-up questions** #821 Branch by Abstraction چیست؟ · #823 چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟

## 823. Legacy modernization — Why avoid naive dual writes?

چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟

> ثبت اول ممکنه موفق و دومی شکست بخورد. مالک واحد و انتقال قابل بازپخش لازم است. Dual-write مستقل اتمیک نیست و با شکست میانی Data Divergence ایجاد می‌کند. Single Source of Truth همراه Outbox/CDC، Retry و Checkpoint یا مدل هماهنگی معتبر لازم است.

**Example** ثبت در DB اصلی و Outbox در یک Commit انجام و DB جدید از Event همگام می‌شود.

**Follow-up questions** #822 Shadow Traffic چه زمانی امن است؟ · #824 چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

## 824. Legacy modernization — What enables rollback after cutover?

چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

> پشتیبانی قرارداد قبلی و دسترسی آن به تغییرات جدید، همراه معیار روشن برگشت. Rollback بدون از دست دادن Writeهای پس از Cutover به سازگاری Schema، مسیر همگام‌سازی و مالک واحد نیاز دارد. Criterion بازگشت و مدت نگهداری نسخه قدیمی را قبل از انتقال تعیین می‌کنم.

**Example** اگر Read به v2 منتقل شد اما Writeهای جدید به v1 هم Sync هستند، می‌توان مسیر خواندن را برگرداند.

**Follow-up questions** #823 چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟ · #822 Shadow Traffic چه زمانی امن است؟

## 825. Architecture decisions — How do you compare build and buy?

**Scenario** تیم بین خرید خدمت گزارش و ساخت داخلی اختلاف دارد.

چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟

> هزینهٔ کل عمر، زمان تحویل، نیاز اختصاصی، سطح خدمت و خروج رو با معیار واحد می‌سنجم. Build vs Buy فقط هزینه License نیست؛ هزینه Integration، Operations، SLA، Security، Lock-in و زمان ورود به بازار را مقایسه می‌کنم. گزینه‌ها را با نیاز Core Domain و سنجه موفقیت می‌سنجم.

**Example** برای ارسال ایمیل خرید Provider استاندارد و برای Pricing اختصاصی ساخت داخلی را بررسی می‌کنم.

**Follow-up questions** #826 Proof of Concept باید چه چیزی را اعتبارسنجی کند؟ · #827 Vendor Lock-in چیست؟

## 826. Architecture decisions — What should a proof of concept validate?

Proof of Concept باید چه چیزی را اعتبارسنجی کند؟

> پرریسک‌ترین فرض رو با داده و بار نماینده و آستانهٔ قبولی از قبل تعیین‌شده. PoC باید فرض نامعلوم و معیار Pass/Fail مشخص داشته باشد، نه دموی کلی. از داده و بار نماینده، محدودیت زمان و هزینه و Failure Mode واقعی استفاده می‌کنم.

**Example** قبل از Kafka migration، Throughput، Replay و Recovery موردنیاز را در تست نماینده مقایسه می‌کنم.

**Follow-up questions** #825 چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟ · #827 Vendor Lock-in چیست؟

## 827. Architecture decisions — What is vendor lock-in?

Vendor Lock-in چیست؟

> هزینهٔ انتقال داده، رفتار و عملیات از تأمین‌کنندهٔ فعلی به گزینهٔ دیگر. Vendor Lock-in شامل هزینه فنی API اختصاصی، فرمت داده، ابزار عملیات، قرارداد و تخصص تیم است. برای سرویس مهم Exit Plan و قابلیت Export/Restore را ارزیابی می‌کنم.

**Example** Object Storage با API استاندارد و Export قابل آزمون، انتقال داده را ساده‌تر می‌کند ولی هزینه شبکه باقی است.

**Follow-up questions** #826 Proof of Concept باید چه چیزی را اعتبارسنجی کند؟ · #828 چه زمانی ADR معماری را دوباره بررسی کنیم؟

## 828. Architecture decisions — When should an ADR be revisited?

چه زمانی ADR معماری را دوباره بررسی کنیم؟

> وقتی فرض اصلی مثل نرخ بار، محدودیت قانونی یا هزینهٔ تأمین تغییر کند. ADR تصمیم و فرض‌های معتبر در زمان انتخاب را ثبت می‌کند؛ اگر Metric یا Constraint اصلی تغییر کند، با داده تازه بررسی و ADR جدید مرتبط ایجاد می‌کنم. تاریخچه تصمیم قدیمی را پاک نمی‌کنم.

**Example** با رشد بار از 1k به 50k RPS فرض معماری اولیه Deployment دوباره بررسی می‌شود.

**Follow-up questions** #827 Vendor Lock-in چیست؟ · #829 چطور بدهی فنی را اولویت‌بندی کنیم؟

## 829. Architecture decisions — How do you prioritize technical debt?

چطور بدهی فنی را اولویت‌بندی کنیم؟

> احتمال و اثر خرابی و زمان ازدست‌رفتهٔ تغییر رو در برابر هزینهٔ اصلاح مقایسه می‌کنم. Technical Debt را با اثر روی SLO، ریسک Security، زمان تغییر و هزینه فرصت اولویت‌بندی می‌کنم. برای مورد اولویت‌دار مالک، اقدام کوچک و معیار قابل اندازه‌گیری تعریف می‌کنم.

**Example** N+1 پرترافیک که p99 را خراب کرده زودتر از بازطراحی زیبایی فایل کم‌تغییر انجام می‌شود.

**Follow-up questions** #828 چه زمانی ADR معماری را دوباره بررسی کنیم؟ · #827 Vendor Lock-in چیست؟

## 830. Team ownership — What does service ownership include?

**Scenario** یک اختلال چندسرویسی رخ داده و مشخص نیست چه کسی پاسخ‌گوست.

مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟

> طراحی، تحویل، پایش، راهنمای رخداد و نگهداری پس از انتشار. مالک سرویس مسئول Contract، SLO، CI/CD، On-call، Runbook و هماهنگی تغییر با مصرف‌کنندگانه. Ownership باید روشن باشد تا Incident و Migration بدون مسئول نمانند.

**Example** Order Team هم API و هم Alertهای Lag و پایگاه داده سفارش را نگهداری می‌کند.

**Follow-up questions** #831 چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 831. Team ownership — Why align teams with business capabilities?

چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟

> تیم می‌تونه تغییر کامل یک قابلیت رو با وابستگی و تحویل بین‌تیمی کمتر انجام دهد. تیم Capability-oriented می‌تواند UI/API/Data و Operations یک جریان را end-to-end مدیریت کند. Contractهای واضح و استقلال انتشار کاهش انتظار بین تیم‌ها را ممکن می‌کنند.

**Example** تیم Checkout ثبت سفارش و پرداخت مرتبط را با SLO مشخص تحویل می‌دهد.

**Follow-up questions** #830 مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 832. Team ownership — What should a platform team provide?

تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

> مسیر استاندارد خودخدمت برای ساخت، انتشار و پایش با امکان خروج موجه. Platform Team ابزار مشترک Self-service مثل Template، CI، Observability و Secret Management فراهم می‌کند. مسیر استاندارد باید اصطکاک را کم کند و تیم سرویس مالک Business و SLO باقی بماند.

**Example** Template NestJS شامل Health، Logging و CI است ولی قواعد دامنه توسط تیم سفارش تعریف می‌شود.

**Follow-up questions** #831 چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟ · #833 چطور وابستگی فنی به یک نفر را کاهش دهیم؟

## 833. Team ownership — How do you reduce single-person dependency?

چطور وابستگی فنی به یک نفر را کاهش دهیم؟

> بازبینی مشترک، چرخش مسئولیت، تمرین بازیابی و مستند تصمیم‌های حساس. Bus Factor پایین ریسک توقف انتشار و Incident را زیاد می‌کند. Pairing، Code Review، Runbook تست‌شده، چرخش On-call و ADR کمک می‌کند مهارت و تصمیم در تیم توزیع شود.

**Example** بازیابی DB را دو نفر مستقل طبق Runbook تمرین می‌کنند تا دانش به یک فرد محدود نماند.

**Follow-up questions** #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟ · #834 چطور معماری را بعد از انتشار ارزیابی کنیم؟

## 834. Team ownership — How do you assess architecture after release?

چطور معماری را بعد از انتشار ارزیابی کنیم؟

> شاخص تجربهٔ کاربر، زمان تحویل، نرخ شکست و هزینهٔ عملیات رو با مبنا مقایسه می‌کنم. بعد از Release، شاخص SLO، Error Budget، Lead Time، Change Failure Rate و هزینه هر Request را با Baseline و فرض ADR مقایسه می‌کنم. نتیجه باید تصمیم ادامه، اصلاح یا Rollback را روشن کند.

**Example** بعد از استخراج Payment Service بررسی می‌کنم زمان Release مستقل کم و p99 قابل قبول باقی مانده است.

**Follow-up questions** #833 چطور وابستگی فنی به یک نفر را کاهش دهیم؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 835. API evolution — What counts as a semantic breaking change?

**Scenario** اپ‌های قدیمی تا شش ماه بعد از انتشار نسخهٔ جدید هنوز فعال‌اند.

تغییر ناسازگار معنایی API چیست؟

> تغییر معنا مثل واحد مبلغ حتی اگر نوع و نام فیلد همان باشه. سازگاری فقط Schema نیست؛ تغییر معنا، default، ترتیب، خطا، واحد اندازه‌گیری یا Idempotency می‌تواند مصرف‌کننده را بشکند. Contract Test معنایی و Versioning اهمیت دارد.

**Example** total=1000 از ریال به تومان بدون تغییر Type، API قدیمی را از نظر مالی می‌شکند.

**Follow-up questions** #836 چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 836. API evolution — Why can adding an enum member break clients?

چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟

> کلاینت با شاخه‌بندی کامل ممکنه مقدار ناشناخته رو خطا بداند. Client با Switch exhaustive، اعتبارسنجی Enum ثابت یا UI بدون fallback ممکن است مقدار جدید را رد کند. برای Enum قابل توسعه Unknown policy و دوره انتشار سازگار لازم است.

**Example** وضعیت جدید refunded ممکن است Client قدیمی فقط pending/paid را بشناسد و Crash کند.

**Follow-up questions** #835 تغییر ناسازگار معنایی API چیست؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 837. API evolution — How do consumer contracts help?

تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

> فرض‌های واقعی مصرف‌کننده رو قبل از انتشار روی ارائه‌دهنده اجرا می‌کنن. Consumer-driven Contract رفتار موردانتظار Client را به Test قابل اجرا روی Provider تبدیل می‌کند و Change ناسازگار پیش از Release آشکار می‌شود. باید Contract نسخه‌های فعال و معنای خطا را هم پوشش دهد.

**Example** مصرف‌کننده اعلام می‌کند amount همیشه Integer و currency='IRR' است؛ Provider Test آن را بررسی می‌کند.

**Follow-up questions** #836 چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟ · #838 چرا بازه Deprecation تعریف می‌کنیم؟

## 838. API evolution — Why use a deprecation window?

چرا بازه Deprecation تعریف می‌کنیم؟

> برای مهاجرت، پایش مصرف باقی‌مانده و هماهنگی حذف فرصت می‌ده. در Deprecation Window، جایگزین، تاریخ پایان، مستند مهاجرت و Metric مصرف نسخه قدیم مشخص می‌شوند. حذف فقط پس از معیار توافق‌شده یا نسخه Major اجرا می‌شود.

**Example** فیلد addressOld تا زمان مهاجرت Clientهای فعال و پایان دوره اعلام‌شده باقی می‌ماند.

**Follow-up questions** #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟ · #839 ترجمه بین نسخه‌های API کجا انجام شود؟

## 839. API evolution — Where should version translation happen?

ترجمه بین نسخه‌های API کجا انجام شود؟

> در مرز قرارداد تا هسته مجبور به پشتیبانی از چند قالب انتقال نشود. Translation نسخه‌های API در Controller/Adapter یا Gateway متناسب با قرارداد انجام می‌شود تا Domain یک مدل ثابت داشته باشد. تبدیل خطا و semantics باید قابل تست باشد.

**Example** DTO v1 amount را به واحد خرد پذیرفته‌شده Use Case تبدیل می‌کند و DTO v2 مستقیماً همان مدل را می‌دهد.

**Follow-up questions** #838 چرا بازه Deprecation تعریف می‌کنیم؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 840. Reliability trade-offs — What is graceful degradation?

**Scenario** درگاه پرداخت کند شده ولی کاربران هنوز می‌تونن فهرست کالا رو ببینند.

Graceful Degradation چیست؟

> قابلیت کمکی رو محدود می‌کنم و بخش‌های مستقل سالم رو فعال نگه می‌دارم. Graceful Degradation در خرابی بخشی، خدمات اصلی را با قرارداد روشن حفظ می‌کند و قابلیت کم‌اهمیت را محدود یا حذف می‌کند. نباید Fallback موفقیت غیرواقعی یا نقض Security ایجاد کند.

**Example** در قطعی Recommendation، Checkout کار می‌کند ولی پیشنهادهای شخصی موقتاً نمایش داده نمی‌شوند.

**Follow-up questions** #841 Bulkhead در معماری چیست؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

## 841. Reliability trade-offs — What is a bulkhead?

Bulkhead در معماری چیست؟

> بودجهٔ جدا برای منابع هر وابستگی تا اشباع یکی بقیه رو متوقف نکند. Bulkhead منابع مانند Connection Pool، Queue یا Worker را بین Dependencyها ایزوله می‌کند. با سقف Concurrency و Deadline مستقل، خرابی یک Provider کل سرویس را اشباع نمی‌کند.

**Example** Pool SMS جدا از Pool پرداخت است و صف کند اعلان باعث قطع تراکنش مالی نمی‌شود.

**Follow-up questions** #840 Graceful Degradation چیست؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

## 842. Reliability trade-offs — What is a circuit breaker's half-open state?

حالت Half-Open در Circuit Breaker چیست؟

> پس از وقفه تعداد محدودی تماس آزمایشی مجاز می‌شه تا بهبود سنجیده شود. Circuit Breaker پس از Failure Threshold در Open تماس‌ها را رد می‌کند. پس از Cooldown در Half-open تعداد محدودی Probe می‌فرستد؛ موفقیت کافی آن را Closed و شکست دوباره Open می‌کند.

**Example** پس از قطع Partner، فقط چند درخواست آزمایشی مجاز می‌شود تا بهبود قبل از بازگشت ترافیک سنجیده شود.

**Follow-up questions** #841 Bulkhead در معماری چیست؟ · #843 چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟

## 843. Reliability trade-offs — Why propagate deadlines?

چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟

> هر لایه فقط به اندازهٔ وقت باقی‌مانده کار می‌کنه و پس از انصراف تولید بار اضافی نمی‌کنه. Deadline سرتاسری از Caller به Dependencyهای بعدی منتقل و بودجه باقی‌مانده محاسبه می‌شود. این کار جلوی Timeout مستقل طولانی و مصرف منابع بعد از انصراف Caller را می‌گیرد.

**Example** از 800ms کل، اگر 500ms مصرف شده باشد، سرویس بعدی حداکثر بخشی از 300ms باقی‌مانده را می‌گیرد.

**Follow-up questions** #842 حالت Half-Open در Circuit Breaker چیست؟ · #844 چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟

## 844. Reliability trade-offs — When is fallback incorrect?

چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟

> وقتی نتیجهٔ جایگزین معنای موفقیت قطعی مثل برداشت انجام‌شده رو بدون مدرک القا کند. Fallback باید معنای واقعی عملیات و SLO را حفظ کند. برای داده کم‌اهمیت نسخه قدیمی مجاز است، ولی برای اثر حساس نامعلوم باید Pending/Unavailable اعلام شود، نه Success جعلی.

**Example** اگر PaymentGateway timeout بدهد، Order را Paid اعلام نمی‌کنم؛ وضعیت Pending و مسیر Reconciliation می‌دهم.

**Follow-up questions** #843 چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

## 1941. What is Domain-Driven Design (DDD)?

Domain-Driven Design یا DDD چیست و در پروژه Backend چگونه اجرا می‌شود؟

> DDD رویکردیه که طراحی نرم‌افزار رو حول Domain یا همون مسئله واقعی کسب‌وکار شکل می‌ده. به جای اینکه از ابتدا صرفاً جدول، Entity دیتابیس و Controller طراحی کنم، با افراد حوزه کسب‌وکار درباره قواعد و اصطلاحات مشترک صحبت می‌کنم و Modelی می‌سازم که رفتار واقعی سیستم رو بیان کنه. DDD در سطح Strategic به تعیین Bounded Contextها، Subdomainها و روابط بین اون‌ها می‌پردازه. در سطح Tactical از Entity، Value Object، Aggregate، Domain Service، Repository و Domain Event برای مدل کردن رفتار و حفظ Invariantها استفاده می‌کنم. هدف اینه که تغییر قواعد تجاری در بخش منسجم مربوطه مدیریت بشه و Framework یا دیتابیس منطق اصلی Domain رو تعیین نکنن.

**Example** در فروشگاه آنلاین، مفهوم سفارش در Context ثبت سفارش، انبار و پرداخت معانی متفاوتی داره. سفارش در OrderContext از pending به paid می‌ره، انبار مسئول Reserve و Release موجودیه و PaymentContext تراکنش مالی و وضعیت بانک رو مدیریت می‌کنه. بین Contextها با Contract و Event مشخص ارتباط می‌دم و هر Context مالک مدل خودش هست. این ساختار هم در Modular Monolith و هم Microservice قابل اجراست.

**Follow-up** Ubiquitous Language، Bounded Context، Core Domain، Aggregate Root، Domain Event، Context Map و Anti-corruption Layer.

**کلیدواژه‌ها** DDD domain driven design domain driven دامنه محور معماری DDD

## 1942. What is the difference between Strategic and Tactical DDD?

Strategic DDD و Tactical DDD چه تفاوتی دارند؟

> Strategic Design در DDD کمک می‌کنه تصویر کلی کسب‌وکار، Subdomainها، مرز مدل‌ها و ارتباط بین Contextها رو مشخص کنم. سؤال اصلیش اینه که کدوم بخش چه مسئولیتی داره و مفاهیم هر بخش چه معنایی دارن. Tactical Design داخل یک Bounded Context، رفتار و قواعد اون Domain رو با الگوهایی مثل Entity، Value Object، Aggregate، Domain Service و Repository مدل می‌کنه. اگر فقط Entity و Repository تعریف کنیم اما مرز و زبان Domain روشن نباشه، بخش مهم Strategic DDD رو از دست دادیم. برای هر بخش CRUD ساده هم لزوماً به Tactical Patternهای کامل نیاز نداریم.

**Example** در سامانه بانکداری، Account، Payment و CustomerOnboarding Contextهای متفاوت دارن. تعیین مرزها Strategic Design هست. مدل کردن BankAccount Aggregate و قانون debit که اجازه برداشت نامعتبر نمی‌ده Tactical Design هست.

**Follow-up** Context Map، Subdomains، Ubiquitous Language، Aggregate، Domain Service و Domain Model.

**کلیدواژه‌ها** strategic DDD tactical DDD domain driven design strategic tactical

## 1943. What is the difference between a Domain, Subdomain and Bounded Context?

تفاوت Domain، Subdomain و Bounded Context در DDD چیست؟

> Domain حوزه مسئله یا فعالیت کسب‌وکاره. Subdomain یک بخش منطقی از اون حوزه‌ست که می‌تونه Core، Supporting یا Generic باشه. Core Domain مزیت اصلی کسب‌وکار رو می‌سازه و سرمایه‌گذاری Domain Modeling در اون ارزش بیشتری داره. Bounded Context مرزی در طراحی هست که داخلش یک Model و Ubiquitous Language معنای منسجم دارن. Subdomain به ساختار Business Problem و Bounded Context به مرز Solution Model مربوطه؛ ارتباطشون همیشه یک‌به‌یک نیست. Context ممکنه یک Module در Modular Monolith باشه و الزاماً Microservice نیست.

**Example** Domain فروشگاه شامل فروش، مدیریت موجودی، پرداخت و پشتیبانیه. سیستم توصیه شخصی ممکنه Core Domain اون محصول باشه و Email Delivery یک Generic Subdomain. OrderContext و ShippingContext هرکدوم مدل سفارش مخصوص نیازشون رو دارن.

**Follow-up** Core/Supporting/Generic Subdomain، Bounded Context، Context Mapping، Modular Monolith.

**کلیدواژه‌ها** domain subdomain bounded context core supporting generic DDD

## 1944. What is Bounded Context and how would you identify it in a real DDD project?

Bounded Context چیست و چگونه مرز آن را در یک پروژه واقعی تعیین می‌کنید؟

> Bounded Context مرز صریحیه که داخل اون مدل و اصطلاحات Domain معنای مشخص و سازگار دارن. برای تشخیصش با تیم کسب‌وکار Workflow، مسئولیت، Invariant و Change Pattern رو بررسی می‌کنم. هرجا یک کلمه مثل Customer یا Product در دو فرآیند معنی و Lifecycle متفاوتی داره، احتمالاً نیاز به مرز مدل داریم. Contextها با Contract مشخص ارتباط برقرار می‌کنن و Context Map نوع وابستگی‌ها رو ثبت می‌کنه. اندازه Context را بر اساس Cohesion و کسب‌وکار انتخاب می‌کنم، نه تعداد Table یا تعداد Endpoint.

**Example** Customer در بخش CRM شامل Profile و Campaign History هست، اما BillingCustomer فقط هویت، آدرس صورتحساب و وضعیت مالی موردنیاز رو داره. مدل مشترک بزرگ نمی‌سازم؛ Billing داده لازم رو با Event یا API Contract دریافت می‌کنه.

**Follow-up** Ubiquitous Language، Context Map، Anti-corruption Layer، Shared Kernel و Context Ownership.

**کلیدواژه‌ها** bounded context DDD identify boundary context map modular architecture

## 1945. What is Ubiquitous Language in Domain-Driven Design?

Ubiquitous Language در DDD چیست و چرا در طراحی اهمیت دارد؟

> Ubiquitous Language زبان مشترک توسعه‌دهنده‌ها و Domain Expertها در یک Bounded Context هست. اصطلاحات و رفتارهای تجاری باید در گفتگو، Test، Design و نام‌های Code معنای یکسانی داشته باشن. اگر تیم مالی از Settled و Authorized استفاده می‌کنه، بهتره State Model هم همون تفاوت رو بیان کنه تا یک Boolean سطحی مثل paid ابهام ایجاد نکنه. این زبان در هر Context تکامل پیدا می‌کنه و ممکنه معنی همون اصطلاح در Context دیگری متفاوت باشه.

**Example** در PaymentContext، requestAccepted یعنی بانک درخواست رو دریافت کرده اما settlementComplete یعنی انتقال مالی نهایی شده. وقتی این دو مفهوم در Code و Test مستقل هستن، OrderService به اشتباه با یک موفقیت HTTP سفارش رو تسویه‌شده اعلام نمی‌کنه.

**Follow-up** Domain Expert، Bounded Context، Event Storming، Domain Event Naming و Semantic Contract.

**کلیدواژه‌ها** ubiquitous language domain language DDD زبان مشترک

## 1946. How do Entity, Value Object, Aggregate and Aggregate Root differ in DDD?

تفاوت Entity، Value Object، Aggregate و Aggregate Root در DDD چیست؟

> Entity یک Object با Identity و Lifecycle مشخصه که حتی با تغییر Propertyها هویتش باقی می‌مونه. Value Object با مقدار و ویژگی‌هاش معنا داره و معمولاً Immutable طراحی می‌شه؛ مثلاً Money با amount و currency. Aggregate مجموعه‌ای از Entity و Value Objectهاست که یک مرز Consistency و Invariant مشترک دارن. Aggregate Root نقطه ورود مجاز برای تغییر اون مرزه و اجزای بیرونی معمولاً با ID به اون اشاره می‌کنن. مرز Aggregate باید کوچک و متناسب با Invariant تجاری باشه تا Lock و Transaction بی‌جهت بزرگ نشن.

**Example** Order با orderId یک Entity و Aggregate Root هست، OrderItem می‌تونه Entity داخلی باشه و Money یک Value Object. برای تغییر تعداد کالا از order.changeQuantity استفاده می‌کنم تا مبلغ کل و قانون وضعیت سفارش همزمان حفظ بشن.

```ts
class Money {
  constructor(readonly amount: number, readonly currency: string) {
    if (!Number.isSafeInteger(amount) || amount < 0 || !currency) throw new Error('Invalid money');
  }
  add(other: Money) {
    if (this.currency !== other.currency) throw new Error('Currency mismatch');
    return new Money(this.amount + other.amount, this.currency);
  }
}
```

**Follow-up** Identity، Immutability، Value Equality، Domain Invariant، Aggregate Boundary و Repository.

**کلیدواژه‌ها** DDD entity value object aggregate aggregate root invariant

## 1947. What are Domain Service, Application Service and Infrastructure Service in DDD?

Domain Service، Application Service و Infrastructure Service در DDD چه تفاوتی دارند؟

> Domain Service رفتار تجارییه که به‌طور طبیعی متعلق به یک Entity یا Value Object نیست، مثلاً Policy محاسبه ریسک انتقال بین چند حساب. Application Service یک Use Case رو هماهنگ می‌کنه؛ Dependencyها، Repositoryها، Transaction Boundary و ترتیب اجرا را مدیریت می‌کنه و منطق اصلی Domain رو Delegate می‌کنه. Infrastructure Service جزئیات فنی مثل دیتابیس، ارسال ایمیل، SDK بانک یا Broker رو پیاده‌سازی می‌کنه. این تفکیک کمک می‌کنه Domain مستقل از NestJS و TypeORM قابل تست باشه و تغییر Provider روی Business Rule اثر کمتری بذاره.

**Example** در Checkout، PricingPolicy مبلغ معتبر رو حساب می‌کنه، CheckoutUseCase روند رزرو و ثبت Order رو مدیریت می‌کنه و TypeOrmOrderRepository و MellatGateway جزئیات Infrastructure رو پیاده‌سازی می‌کنن.

**Follow-up** Domain Model، Application Layer، Repository Port، Dependency Inversion، Clean Architecture و Anemic Model.

**کلیدواژه‌ها** domain service application service infrastructure service DDD layers

## 1948. What is Data-Driven Design or Data-Driven Architecture?

Data-driven Design یا Data-driven Architecture چیست و در طراحی Backend چه کاربردی دارد؟

> Data-driven اصطلاح گسترده‌ایه. در طراحی معماری معمولاً یعنی ساختار سیستم رو با توجه ویژه به داده، Data Model، الگوی دسترسی، حجم، جریان داده و نیاز مصرف‌کننده‌ها تعیین کنیم. در این رویکرد بررسی می‌کنم داده از کجا تولید می‌شه، چگونه Validate و Persist می‌شه، چه Queryهایی روی اون داریم، چه حجم و Latency انتظار می‌ره و چه Consistency لازم داریم. بر اساس این موارد Database، Index، Partitioning، Stream، Cache یا Read Model انتخاب می‌کنم. برخلاف DDD که ابتدا زبان و قواعد Domain رو مدل می‌کنه، Data-driven مسیر تحلیل رو از نیازهای داده هم آغاز می‌کنه. می‌تونیم در یک سیستم هم Domain Model قوی و هم طراحی Data-driven برای مسیر Read و تحلیل داشته باشیم.

**Example** در سامانه تحلیل تراکنش با میلیون‌ها Event روزانه و گزارش‌های زمانی، اول الگوی Read/Write، Retention و Aggregate Queryها رو مشخص می‌کنم. داده خام به Event Streaming و Storage مناسب می‌ره و Projection گزارش در Read Model بهینه می‌شه. اما قواعد معتبر بودن پرداخت همچنان در Domain/Write Model کنترل می‌شن.

**Follow-up** Data Model، Access Pattern، OLTP/OLAP، Data Pipeline، CQRS، Schema-first Design و Data-driven Decision Making.

**کلیدواژه‌ها** data driven design data driven architecture data oriented architecture data driven development data-driven داده محور

## 1949. How does data-driven decision making influence software architecture?

Data-driven Decision Making در تصمیم‌گیری معماری یک Technical Lead چگونه اجرا می‌شود؟

> در تصمیم‌گیری Data-driven، انتخاب معماری رو با داده قابل اندازه‌گیری و شواهد واقعی بررسی می‌کنم. ابتدا مسئله و Hypothesis رو مشخص می‌کنم، مثلاً «تفکیک Worker گزارش باعث کاهش p99 سفارش می‌شه». Baseline، Metricهای مرتبط و معیار موفقیت رو تعریف و بعد Proof of Concept یا Canary محدود اجرا می‌کنم. اگر داده‌ها بهبود موردنظر رو نشون دادن و هزینه و پیچیدگی قابل قبول بود، تصمیم رو در ADR ثبت می‌کنم. Metricها رو با Context تجاری تفسیر می‌کنم، چون یک عدد مثل CPU پایین الزاماً به معنی تجربه کاربری خوب نیست.

**Example** قبل از تبدیل Monolith به Microservice، Trace نشون می‌ده مشکل اصلی Pool انتظار دیتابیسه نه Deployment Coupling. اول Query و Connection Pool رو بهینه می‌کنم و p95/Throughput و هزینه رو مقایسه می‌کنم. اگر Boundary مستقلی برای پردازش گزارش لازم بود، بعداً Worker یا سرویس جدا بررسی می‌شه.

**Follow-up** Baseline، Hypothesis، SLI/SLO، A/B/Canary، ADR، Trade-off و Cost of Complexity.

**کلیدواژه‌ها** data driven decision making metrics architecture decisions technical lead evidence driven

## 1950. What is data-driven or configuration-driven business logic?

Data-driven Business Logic چیست و چه تفاوتی با Hard-coded Business Rules دارد؟

> گاهی Data-driven به طراحی Behavior قابل تنظیم از طریق Configuration یا Rules Data هم اشاره داره. به جای اینکه با هر تغییر ساده یک if جدید Deploy کنم، Ruleهای مجاز و پارامترها رو در ساختار داده نسخه‌دار ذخیره می‌کنم. Interpreter یا Policy Engine فقط عملیات از قبل تعریف‌شده و امن رو Evaluate می‌کنه. Schema Validation، Audit، Versioning و تست Ruleها خیلی مهمن. قوانین حساس Domain و Invariantها همچنان باید به شکل قابل اطمینان Enforce بشن؛ هر چیزی نباید قابل تغییر از پنل تنظیمات باشه.

**Example** مدیر فروشگاه می‌خواد درصد تخفیف VIP و حداقل مبلغ کمپین رو بدون Deploy تغییر بده. یک DiscountPolicy با Config معتبر شامل minAmount و percentage دارم و مقدار تخفیف فقط در محدوده مجاز اعمال می‌شه. فعلاً لازم نیست یک Rule Engine کامل و پیچیده بسازم.

```ts
type DiscountConfig = { minAmount: number; percent: number };
function discountFor(amount: number, config: DiscountConfig) {
  if (!Number.isSafeInteger(amount) || amount < 0 ||
      !Number.isFinite(config.minAmount) || config.minAmount < 0 ||
      !Number.isFinite(config.percent) || config.percent < 0 || config.percent > 100) {
    throw new Error('Invalid discount configuration');
  }
  return amount >= config.minAmount ? Math.round(amount * config.percent / 100) : 0;
}
```

**Follow-up** Rule Engine، Strategy، Specification، Schema Validation، Configuration Versioning و Audit.

**کلیدواژه‌ها** data driven business logic configuration driven rules engine data driven programming

## 1951. How do Domain-Driven Design and Data-Driven Design differ?

تفاوت Domain-driven Design و Data-driven Design چیست و کجا از هر دو استفاده می‌کنیم؟

> DDD از فهم مسئله کسب‌وکار، زبان مشترک، Bounded Context و Invariantهای Domain شروع می‌کنه و Model رفتاری می‌سازه. Data-driven Design به معنی معماری داده‌محور از Data Model، Access Pattern، جریان داده، مقیاس و نیاز Queryها شروع می‌کنه. این دو الزاماً گزینه‌های ناسازگار نیستن. برای مسیر Write با قواعد پیچیده مثل سفارش یا پرداخت، DDD کمک می‌کنه Behavior و Consistency دقیق باشه؛ برای Read Model، Analytics یا جمع‌آوری Event، نیازهای داده و Query نقش بیشتری در معماری دارن. انتخاب صرفاً Database-first برای Domain پیچیده ممکنه Business Ruleها رو در CRUD Serviceهای پراکنده قرار بده.

**Example** در فروشگاه، Order Aggregate قانون قیمت و تغییر وضعیت رو حفظ می‌کنه. برای داشبورد مدیریتی، تعداد فروش بر اساس زمان و کالا رو با Projection و جدول تحلیلی مطابق Access Pattern طراحی می‌کنم. این دو مدل با Event و Contract مشخص هماهنگ می‌شن.

**Follow-up** Domain Model vs Data Model، CQRS، Anemic Domain Model، OLAP، Bounded Context و Eventual Consistency.

**کلیدواژه‌ها** domain driven vs data driven DDD data driven design comparison architecture

## 1952. What is Test-Driven Development (TDD)?

Test-Driven Development یا TDD چیست و چرخه Red، Green، Refactor چگونه است؟

> TDD یک روش توسعه نرم‌افزاره که رفتار موردنیاز را قبل از Implementation با یک Test قابل اجرا مشخص می‌کنم. در مرحله Red ابتدا Test رفتار جدید رو می‌نویسم و انتظار دارم به علت نبود Behavior یا مشکل موردنظر Fail بشه. در مرحله Green حداقل Implementation لازم برای Pass کردن Test رو انجام می‌دم. در Refactor ساختار کد و تست رو بهبود می‌دم بدون اینکه رفتار تعریف‌شده عوض بشه. این چرخه رو با سناریوهای کوچک و Testهای سریع و قابل تکرار ادامه می‌دم. TDD تکنیک توسعه‌ست و روی طراحی معماری هم اثر داره چون Dependencyها، Contractها و Business Ruleها رو قابل تست‌تر می‌کنه.

**Example** برای قانون لغو Order، ابتدا تست می‌نویسم که سفارش shipped نباید cancel بشه. بعد پیاده‌سازی Rule رو اضافه می‌کنم تا Test Pass بشه. در ادامه تست لغو pending رو می‌نویسم و وقتی همه Pass شدن، منطق State Transition رو به Domain Aggregate منتقل یا Refactor می‌کنم.

**Follow-up** Red-Green-Refactor، Unit Test، Test-first، Dependency Injection، Mock/Fake و Regression Test.

**کلیدواژه‌ها** TDD test driven development test driven design red green refactor تست محور

## 1953. How would you apply TDD to a real backend feature?

چطور یک قابلیت واقعی Backend را با TDD از Test تا Implementation توسعه می‌دهید؟

> از رفتار قابل مشاهده و Acceptance Criteria شروع می‌کنم و اون رو به سناریوهای کوچک تبدیل می‌کنم. برای هر Rule ابتدا یک Test مرتبط می‌نویسم و Fail شدنش رو بررسی می‌کنم، سپس Implementation کمینه و بعد Refactor انجام می‌دم. برای Business Logic از Unit Test سریع، برای Constraint و Transaction از Integration Test با دیتابیس واقعی و برای مسیرهای حیاتی از E2E کمک می‌گیرم. Mock را برای Boundary بیرونی مناسب می‌دونم، نه برای پنهان کردن رفتار Lock یا Database. هدف تصمیم‌گیری طراحی براساس رفتار قابل اثبات هست.

**Example** در ReserveInventory، ابتدا تست می‌کنم موجودی صفر باید Error بده، بعد تست رزرو یک واحد از موجودی ۲ را اضافه می‌کنم. منطق خالص را Unit تست می‌کنم. در مرحله بعد Integration Test با دو Connection همزمان می‌نویسم تا فقط یک درخواست برای موجودی ۱ موفق بشه.

```ts
describe('Inventory reservation', () => {
  it('rejects reservation when stock is zero', () => {
    expect(() => reserve(0, 1)).toThrow('Out of stock');
  });
  it('returns remaining stock after a valid reservation', () => {
    expect(reserve(2, 1)).toBe(1);
  });
});
// Red: run the first failing test before implementing reserve.
// Green: implement the smallest correct behavior, then refactor.
function reserve(stock: number, quantity: number) {
  if (!Number.isSafeInteger(stock) || stock < 0 ||
      !Number.isSafeInteger(quantity) || quantity <= 0) throw new Error('Invalid quantity');
  if (quantity > stock) throw new Error('Out of stock');
  return stock - quantity;
}
```

**Follow-up** Red-Green-Refactor، Unit/Integration Test، Testcontainers، Race Conditions، Test Doubles و Invariant Testing.

**کلیدواژه‌ها** TDD example backend Jest test driven development practical inventory

## 1954. What is the difference between TDD, BDD and ATDD?

تفاوت TDD، BDD و ATDD چیست؟

> TDD با Testهای کوچک و چرخه Red-Green-Refactor توسعه و طراحی Implementation رو هدایت می‌کنه. BDD یا Behavior-Driven Development تمرکز رو روی رفتار قابل مشاهده از زبان کسب‌وکار و همکاری Developer، QA و Product می‌بره؛ معمولاً سناریوهای Given/When/Then برای فهم مشترک استفاده می‌شن. ATDD یا Acceptance Test-Driven Development قبل از پیاده‌سازی Acceptance Criteria و تست‌های پذیرش قابل توافق رو بین تیم مشخص می‌کنه. این روش‌ها می‌تونن کنار هم باشن؛ سناریوهای پذیرش سطح Feature رو هدایت می‌کنن و TDD Ruleهای داخلی رو توسعه می‌ده.

**Example** Product Owner می‌گه Given سفارش با موجودی صفر، When مشتری سفارش ثبت می‌کنه، Then سفارش ایجاد نشه و مبلغ کسر نشه. این سناریو BDD/Acceptance Test هست. Developer با TDD تست‌های کوچک ReserveStock، CreateOrder و rollback منطق داخلی رو انجام می‌ده.

**Follow-up** Given/When/Then، Acceptance Criteria، Test Pyramid، Contract Test، Unit Test و Collaboration.

**کلیدواژه‌ها** TDD BDD ATDD test driven behavior driven acceptance test driven comparison

## 1955. How can Domain-driven, Data-driven and Test-driven approaches be combined?

چطور Domain-driven، Data-driven و Test-driven را در یک پروژه واقعی کنار هم استفاده می‌کنید؟

> این سه رویکرد به سه جنبه مهم طراحی و توسعه پاسخ می‌دن. DDD کمک می‌کنه Behavior کسب‌وکار، Bounded Context و Invariantها رو درست مدل کنم. Data-driven Design/Decision Making کمک می‌کنه مدل دسترسی داده و تصمیم‌های معماری رو بر اساس الگوی استفاده و شواهد واقعی تنظیم کنم. TDD کمک می‌کنه Behavior را مرحله‌ای با Test طراحی و پیاده‌سازی کنم. در پروژه پیچیده می‌تونم از DDD برای Write Domain، از رویکرد داده‌محور برای Query و Analytics و از TDD برای توسعه Rule و Use Case استفاده کنم. انتخاب سطح جزئیات هرکدوم به پیچیدگی Domain، Risk و Workload بستگی داره.

**Example** در فروشگاه، Order و Inventory Bounded Context مستقل دارن و قانون Overselling در Domain مشخص می‌شه. با TDD ابتدا سناریوی موجودی ناکافی و ثبت موفق رو پیاده می‌کنم و با Integration Test concurrency رو می‌سنجم. بعد با داده واقعی، Queryهای گزارش را با Index، Partitioning و Read Model بهینه می‌کنم. اگر p99 رشد کرد، تصمیم معماری رو بر اساس Trace و Benchmark تغییر می‌دم.

**Follow-up** DDD Strategic/Tactical، CQRS، Read/Write Model، Data-driven Metrics، TDD و Architecture Decision.

**کلیدواژه‌ها** domain driven data driven test driven architecture comparison DDD TDD data driven design

## 2018. What should an architecture decision record for a new microservice contain?

برای تصمیم دربارهٔ Microservice جدید یک ADR باید چه اطلاعاتی داشته باشد؟

> مسئله، نیازهای کارکردی و غیرکارکردی، گزینه‌های جایگزین، فرض‌های ظرفیت، مرز مالکیت داده و اثر بر سازگاری و خرابی ثبت می‌شوند. نتیجه، Trade-off پذیرفته‌شده، هزینهٔ عملیاتی، روش مهاجرت، مسیر بازگشت و معیار بازبینی تصمیم را مشخص می‌کند. تصمیم باید قابل ارزیابی باشد، نه فقط توصیف فناوری انتخابی.

**Example** ADR جداسازی پرداخت را با گزینه Modular Monolith، نیاز مقیاس، اثر Consistency، هزینه تیم، معیار موفقیت و زمان بازبینی ثبت می‌کند.

**Follow-up** ADR، architecture decision record، trade off، service boundary.

**کلیدواژه‌ها** ADR، architecture decision record، trade off، service boundary

## 2054. How do shared schema, schema-per-tenant and database-per-tenant models compare?

برای multi-tenant SaaS، مدل shared database/shared schema، schema per tenant و database per tenant را از نظر isolation، هزینه، migration و عملیات مقایسه کنید.

> در Shared Database/Shared Schema، ستون tenant_id و قیدهای Tenant-aware و در صورت امکان RLS برای جداسازی لازم است؛ هزینه و مهاجرت کمتر اما ریسک Query اشتباه بیشتر است. Schema-per-tenant مرز نام‌ها را بهتر می‌کند ولی تعداد Schema و Migrationها پیچیدگی ایجاد می‌کنند. Database-per-tenant جداسازی، Backup/Restore و ظرفیت اختصاصی بهتر دارد اما هزینه Provisioning، Pool و عملیات بالاتر است. هیچ مدلی جای Tenant Context معتبر، Authorization، Audit و تست Cross-Tenant را نمی‌گیرد. می‌توان Tenantها را بر اساس ریسک و ظرفیت به مدل متفاوت منتقل کرد.

**Example** Tenant کوچک را در Shared Schema با RLS و سهمیه نگه می‌دارم؛ برای مشتری با نیاز بازیابی مستقل ممکن است Database اختصاصی مناسب‌تر باشد.

**Follow-up** shared schema، schema per tenant، database per tenant، SaaS، RLS، isolation.

**کلیدواژه‌ها** shared schema، schema per tenant، database per tenant، SaaS، RLS، isolation

## 2055. How do you migrate a legacy API contract without downtime using expand-contract?

یک سیستم باید APIهای قدیمی را بدون downtime به قرارداد جدید منتقل کند. راهبرد expand-contract، backward compatibility، versioning، dual read/write و حذف امن فیلد قدیمی را طراحی کنید.

> ابتدا مصرف‌کنندگان نسخه قبلی و قراردادهای واقعی را شناسایی می‌کنم. در Expand فیلد و Schema جدید را سازگار اضافه می‌کنم و کد قدیم همچنان کار می‌کند. سپس Backfill نرخ‌دار و در صورت نیاز Dual Read/Write با مرجع حقیقت مشخص و سازوکار تطبیق انجام می‌دهم؛ Dual Write غیراتمیک می‌تواند داده را ناسازگار کند. با Feature Flag خواندن جدید را مرحله‌ای فعال و اختلاف خروجی و خطا را پایش می‌کنم. بعد از تأیید مهاجرت مصرف‌کنندگان و گذشت دوره سازگاری، در Contract فیلد قدیمی حذف می‌شود. Rollback کد و برگشت داده جداگانه طراحی می‌شوند.

**Example** برای تغییر amount از عدد اعشاری به amountMinor ابتدا ستون جدید را اضافه و Backfill می‌کنم، سپس مصرف‌کنندگان را نسخه‌به‌نسخه منتقل و فقط در پایان ستون قدیمی را حذف می‌کنم.

**Follow-up** expand contract، API versioning، backward compatibility، dual read، migration.

**کلیدواژه‌ها** expand contract، API versioning، backward compatibility، dual read، migration

## 2067. How do event sourcing and CQRS differ and when should they be combined?

تفاوت Event Sourcing و CQRS چیست و چه زمانی از آن‌ها استفاده می‌کنید؟

> Event Sourcing روش نگهداری State است که رویدادهای تغییر را به عنوان مرجع اصلی ثبت و وضعیت را با Replay بازسازی می‌کند. CQRS روش تفکیک مدل Write و Read برای نیازهای متفاوت Query و Business Rule است. می‌توان CQRS را با دیتابیس معمولی و بدون Event Sourcing استفاده کرد یا Event Sourcing را بدون مدل خواندن مستقل پیاده کرد. ترکیب آن‌ها وقتی مفید است که تاریخچه قابل بازسازی، Audit یا چند Projection لازم باشد. هزینه‌ها شامل Schema Evolution، Versioning، Replay، Eventual Consistency و نگهداری مدل‌های مشتق‌شده است.

**Example** در سامانه حسابداری Eventهای مالی Append-only ثبت می‌شوند و Read Model گزارش از آن‌ها ساخته می‌شود؛ CRUD ساده معمولاً به چنین پیچیدگی‌ای نیاز ندارد.

**Follow-up** event sourcing، CQRS، event store، projection، replay، eventual consistency.

**کلیدواژه‌ها** event sourcing، CQRS، event store، projection، replay، eventual consistency
---
برای مطالعهٔ بیشتر · [DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) · [Node.js](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer) · [Strategic DDD and Domain Analysis](https://learn.microsoft.com/en-gb/azure/architecture/microservices/model/domain-analysis) · [Tactical DDD](https://learn.microsoft.com/azure/architecture/microservices/model/tactical-ddd) · [Test-Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html)

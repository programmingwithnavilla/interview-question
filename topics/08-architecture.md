# Application Architecture

## 099. How would you apply domain-driven design to an online store? ★

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

> Domain-Driven Design رویکردی برای طراحی نرم‌افزار بر اساس Domain و قواعد واقعی کسب‌وکار هست. به‌جای اینکه ساختار سیستم رو صرفاً از روی جدول‌های DB تعیین کنیم، مدل و مرزها رو با Ubiquitous Language و Bounded Context مشخص می‌کنیم. در سطح مدل، Entity و Value Object و Aggregate کمک می‌کنن Invariantهای کسب‌وکار در جای درست باقی بمونن.

**Example** در فروشگاه، Product در Context فروش قیمت و تخفیف داره ولی در Context انبار با SKU، تعداد و محل نگهداری شناخته می‌شه. نباید این دو مدل رو بی‌دلیل در یک کلاس جهانی جمع کنیم.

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

> اگر آدرس سفارش عوض شود هنوز همان سفارش است، چون Order هویت دارد. دو مبلغ با عدد و ارز برابر برای ما یک ارزش دارند، پس Money یک Value Object است. تغییر اقلام رو هم از خود Order انجام می‌دیم تا قواعد کل سفارش رعایت شود. اینجا Order ریشهٔ Aggregate است.

Order با شناسه‌اش، Money با مبلغ و ارز و Order به عنوان ریشهٔ اقلام مثال‌اند. برای حفظ محدودیت مجموع، قلم رو مستقیم از بیرون تغییر نمی‌دم.

**Follow-up questions** #765 چه چیزی مرز Aggregate را تعیین می‌کند؟ · #766 چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟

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

> مرزی که داخل آن زبان و قواعد یک مدل معنای یکنواخت دارند.

**Follow-up questions** #759 آیا هر Bounded Context باید یک Microservice باشد؟ · #755 چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟

## 755. Strategic DDD — Why avoid a universal customer model?

چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟

> نیازهای نامرتبط مدل رو متورم و تغییرات مالی و ارسال رو به هم وابسته می‌کنه.

**Follow-up questions** #754 Bounded Context در DDD چیست؟ · #756 Ubiquitous Language در DDD چیست؟

## 756. Strategic DDD — What is ubiquitous language?

Ubiquitous Language در DDD چیست؟

> واژگان مشترک متخصص و توسعه‌دهنده در گفتگو، کد و آزمون‌های دامنه.

**Follow-up questions** #755 چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟ · #757 چطور Core Domain را تشخیص دهیم؟

## 757. Strategic DDD — How do you identify a core domain?

چطور Core Domain را تشخیص دهیم؟

> بخشی رو پیدا می‌کنم که تفاوت رقابتی و قواعد اختصاصی سازمان در آن است.

**Follow-up questions** #756 Ubiquitous Language در DDD چیست؟ · #758 چه زمانی Generic Subdomain را بهتر است بخریم؟

## 758. Strategic DDD — When should a generic subdomain be bought?

چه زمانی Generic Subdomain را بهتر است بخریم؟

> اگر نیاز استاندارد است و هزینهٔ ساخت و نگهداری داخلی از یکپارچه‌سازی بالاتر است.

**Follow-up questions** #757 چطور Core Domain را تشخیص دهیم؟ · #759 آیا هر Bounded Context باید یک Microservice باشد؟

## 759. Strategic DDD — Does each context require a microservice?

آیا هر Bounded Context باید یک Microservice باشد؟

> نه. مرز مدل می‌تونه یک ماژول مستقل در همان پردازش باشه.

**Follow-up questions** #754 Bounded Context در DDD چیست؟ · #758 چه زمانی Generic Subdomain را بهتر است بخریم؟

## 760. Context mapping — What does a context map document?

**Scenario** انبار قدیمی وضعیت ۷ رو به معنی آمادهٔ ارسال می‌فرستد و سفارش فقط با وضعیت دامنه کار می‌کنه.

Context Map چه اطلاعاتی را ثبت می‌کند؟

> روابط مدل‌ها، جهت اثر تغییر و قرارداد تبادل بین تیم‌ها.

**Follow-up questions** #761 Anti-Corruption Layer در DDD چیست؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 761. Context mapping — What is an anti-corruption layer?

Anti-Corruption Layer در DDD چیست؟

> لایهٔ ترجمه‌ای که قرارداد بیرونی رو به مفاهیم مدل داخلی تبدیل می‌کنه.

**Follow-up questions** #760 Context Map چه اطلاعاتی را ثبت می‌کند؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 762. Context mapping — When does a conformist relationship fit?

چه زمانی رابطه Conformist بین Contextها مناسب است؟

> وقتی اختیار تغییر مدل بالادست نداریم و پذیرش آن هزینهٔ محلی کمی دارد.

**Follow-up questions** #761 Anti-Corruption Layer در DDD چیست؟ · #763 چرا Shared Kernel را محدود نگه می‌داریم؟

## 763. Context mapping — Why limit a shared kernel?

چرا Shared Kernel را محدود نگه می‌داریم؟

> تغییر هستهٔ مشترک به هماهنگی چند تیم نیاز دارد. فقط مفاهیم واقعاً پایدار رو شریک می‌کنم.

**Follow-up questions** #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟ · #764 Published Language در DDD چیست؟

## 764. Context mapping — What is a published language?

Published Language در DDD چیست؟

> قالب و واژگان مستند تبادل مستقل از جزئیات جداول داخلی.

**Follow-up questions** #763 چرا Shared Kernel را محدود نگه می‌داریم؟ · #762 چه زمانی رابطه Conformist بین Contextها مناسب است؟

## 765. Aggregate design — What defines an aggregate boundary?

**Scenario** سفارش حداکثر ۲۰ قلم دارد و پس از پرداخت قیمت و اقلام آن ثابت می‌شن.

چه چیزی مرز Aggregate را تعیین می‌کند؟

> سؤال اصلی این است که چه چیزهایی باید با هم تغییر کنند تا حتی برای یک لحظه قانون کسب‌وکار نقض نشود. مثلاً برای سقف بیست قلم، خود سفارش و اقلامش رو در یک Aggregate نگه می‌دارم.

**Follow-up questions** #766 چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 766. Aggregate design — Why modify children through the root?

چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟

> تا هیچ مسیر دیگری نتواند سقف تعداد یا ممنوعیت تغییر سفارش پرداخت‌شده رو دور بزند.

**Follow-up questions** #765 چه چیزی مرز Aggregate را تعیین می‌کند؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 767. Aggregate design — Why reference other aggregates by ID?

چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

> Lifecycle مستقل می‌مونه و تغییر کوچک مستلزم بارگذاری گراف بزرگ نیست.

**Follow-up questions** #768 Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟ · #769 آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

## 768. Aggregate design — What is the cost of oversized aggregates?

Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟

> قفل و تضاد نسخه زیاد و بارگذاری و نوشتن پرهزینه می‌شه.

**Follow-up questions** #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟ · #769 آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

## 769. Aggregate design — Can a single use case touch several aggregates?

آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

> بله. با نیاز سازگاری روشن. وابستگی اتمیک دائمی نشانه‌ای برای بازبینی مرز است.

**Follow-up questions** #768 Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟ · #767 چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

## 770. Domain behavior — Domain service or application service?

**Scenario** تخفیف مشتری ویژه به مبلغ، تاریخ و نوع قرارداد وابسته است.

تفاوت Domain Service و Application Service چیست؟

> قاعدهٔ محاسبه در دامنه و دریافت داده و هماهنگی اجرا در سرویس کاربرد قرار می‌گیرن.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #772 چه زمانی Transaction Script کافی است؟

## 771. Domain behavior — What is an anemic model?

Anemic Domain Model چیست؟

> مدل فقط داده حمل می‌کنه و قواعد پراکنده بیرون آن می‌تونن سازگاری رو بشکنند.

**Follow-up questions** #773 چطور Money را در دامنه درست مدل کنیم؟ · #770 تفاوت Domain Service و Application Service چیست؟

## 772. Domain behavior — When is a transaction script sufficient?

چه زمانی Transaction Script کافی است؟

> برای فرم ساده با قواعد کم، یک رویهٔ روشن هزینهٔ مدل پیچیده رو ندارد.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #773 چطور Money را در دامنه درست مدل کنیم؟

## 773. Domain behavior — How do you model money safely?

چطور Money را در دامنه درست مدل کنیم؟

> مبلغ دقیق و ارز رو یک Value Object می‌گیرم و جمع ارز متفاوت رو رد می‌کنم.

**Follow-up questions** #771 Anemic Domain Model چیست؟ · #772 چه زمانی Transaction Script کافی است؟

## 774. Domain behavior — How do you test a time-dependent rule?

چطور قانون دامنه وابسته به زمان را تست کنیم؟

> زمان رو به‌صورت ورودی یا Clock تزریق می‌کنم تا مرز انقضا قطعی تست شود.

**Follow-up questions** #773 چطور Money را در دامنه درست مدل کنیم؟ · #772 چه زمانی Transaction Script کافی است؟

## 775. Domain events — Domain event or integration event?

**Scenario** پس از تأیید پرداخت، موجودی و سرویس وفاداری باید باخبر شوند.

تفاوت Domain Event و Integration Event چیست؟

> تغییر وضعیت سفارش در مدل داخلی یک Domain Event است. اگر بخواهم همین خبر رو به انبار بدهم، یک Integration Event با قرارداد مشخص می‌سازم تا انبار به ساختار کلاس Order وابسته نشود.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 776. Domain events — Who raises a domain event?

چه بخشی Domain Event را ایجاد می‌کند؟

> موجودیت یا سرویس دامنه هنگام گذار معتبر، واقعیت رخ‌داده رو ثبت می‌کنه.

**Follow-up questions** #775 تفاوت Domain Event و Integration Event چیست؟ · #777 Integration Event چه زمانی منتشر می‌شود؟

## 777. Domain events — When is an integration event published?

Integration Event چه زمانی منتشر می‌شود؟

> فقط پس از ثبت موفق وضعیت، معمولاً با رکورد Outbox در همان تراکنش.

**Follow-up questions** #775 تفاوت Domain Event و Integration Event چیست؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 778. Domain events — Why avoid sharing entities in events?

چرا Entity را مستقیماً داخل Event نفرستیم؟

> تغییر مدل یا فیلد محرمانه نباید ناخواسته به قرارداد خارجی منتقل شود.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #779 آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

## 779. Domain events — Can internal event handlers be synchronous?

آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

> بله. اگر اثر باید داخل همان مرز تراکنش انجام شود و زمان و وابستگی کنترل شده باشه.

**Follow-up questions** #777 Integration Event چه زمانی منتشر می‌شود؟ · #776 چه بخشی Domain Event را ایجاد می‌کند؟

## 780. Layered architecture — Where does transport validation belong?

**Scenario** درخواست لغو سفارش از HTTP و ابزار پشتیبانی اجرا می‌شه.

اعتبارسنجی لایه انتقال کجا انجام می‌شود؟

> قالب و نوع ورودی در مرز ورودی بررسی می‌شه تا use case دادهٔ معتبر بگیرد.

**Follow-up questions** #781 قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟ · #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟

## 781. Layered architecture — Where do you enforce cancellation eligibility?

قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟

> قاعدهٔ لغو در دامنه قرار می‌گیره تا همهٔ ورودی‌ها آن رو رعایت کنند.

**Follow-up questions** #780 اعتبارسنجی لایه انتقال کجا انجام می‌شود؟ · #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟

## 782. Layered architecture — Which layer owns transaction coordination?

کدام لایه هماهنگی تراکنش را برعهده دارد؟

> سرویس کاربرد مرز کار رو تعیین و adapter زیرساخت آن رو پیاده می‌کنه.

**Follow-up questions** #784 تفاوت Layer و Tier چیست؟ · #781 قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟

## 783. Layered architecture — Should a controller call a repository directly?

آیا Controller باید مستقیم Repository را صدا بزند؟

> در سناریوی دارای قواعد مشترک، این میان‌بر منطق و مجوز use case رو دور می‌زند.

**Follow-up questions** #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟ · #784 تفاوت Layer و Tier چیست؟

## 784. Layered architecture — Layer or tier?

تفاوت Layer و Tier چیست؟

> لایه تفکیک منطقی مسئولیت و tier محل فیزیکی اجرای جداگانه است.

**Follow-up questions** #782 کدام لایه هماهنگی تراکنش را برعهده دارد؟ · #783 آیا Controller باید مستقیم Repository را صدا بزند؟

## 785. Hexagonal design — What is an inbound port?

**Scenario** درگاه پرداخت فعلی REST است و تأمین‌کنندهٔ دوم از SOAP استفاده می‌کنه.

Inbound Port در Hexagonal Architecture چیست؟

> قراردادی که قابلیت برنامه مثل پرداخت سفارش رو به ورودی‌ها معرفی می‌کنه.

**Follow-up questions** #786 Outbound Port چیست؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 786. Hexagonal design — What is an outbound port?

Outbound Port چیست؟

> نیازی که هسته از بیرون دارد مانند برداشت مبلغ از درگاه.

**Follow-up questions** #785 Inbound Port در Hexagonal Architecture چیست؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 787. Hexagonal design — Who owns the port interface?

Interface یک Port متعلق به کدام لایه است؟

> بخشی که نیاز رو تعریف می‌کنه، معمولاً لایهٔ کاربرد یا دامنه.

**Follow-up questions** #786 Outbound Port چیست؟ · #785 Inbound Port در Hexagonal Architecture چیست؟

## 788. Hexagonal design — Where are provider errors translated?

خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟

> adapter خطاهای اختصاصی رو به نتیجه‌های معنایی مثل رد قطعی یا وضعیت مبهم تبدیل می‌کنه.

**Follow-up questions** #787 Interface یک Port متعلق به کدام لایه است؟ · #789 چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

## 789. Hexagonal design — What makes the core independently testable?

چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

> ورودی عادی و پیاده‌سازی حافظه‌ای port بدون شبکه یا فریم‌ورک کافیه.

**Follow-up questions** #788 خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟ · #787 Interface یک Port متعلق به کدام لایه است؟

## 790. Modular monolith — How do you enforce data ownership?

**Scenario** یک تیم شش‌نفره فروش، موجودی و ارسال رو در یک برنامه نگهداری می‌کنه.

چطور مالکیت داده را در Modular Monolith اعمال کنیم؟

> هر ماژول تنها نویسندهٔ جداول خودش است و قرارداد مشخص برای بقیه دارد.

**Follow-up questions** #791 ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 791. Modular monolith — How do modules communicate?

ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟

> برای نتیجهٔ فوری از API داخلی و برای اعلان مستقل از رویداد استفاده می‌کنم.

**Follow-up questions** #790 چطور مالکیت داده را در Modular Monolith اعمال کنیم؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 792. Modular monolith — What turns a monolith into a tangled codebase?

چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

> دسترسی مستقیم متقابل به جزئیات، چرخه و تغییر هم‌زمان ماژول‌های نامرتبط.

**Follow-up questions** #791 ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟ · #793 چطور بعداً یک ماژول را از مونولیت جدا کنیم؟

## 793. Modular monolith — How can a module be extracted later?

چطور بعداً یک ماژول را از مونولیت جدا کنیم؟

> مرز قرارداد، مالک داده و تست رفتار رو پیش از افزودن شبکه تثبیت می‌کنم.

**Follow-up questions** #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟ · #794 چطور میزان ماژولار بودن را اندازه بگیریم؟

## 794. Modular monolith — How do you measure modularity?

چطور میزان ماژولار بودن را اندازه بگیریم؟

> وابستگی‌های ممنوع، تعداد ماژول‌های درگیر هر تغییر و امکان تست جدا رو می‌سنجم.

**Follow-up questions** #793 چطور بعداً یک ماژول را از مونولیت جدا کنیم؟ · #792 چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

## 795. Microservice boundaries — What is a distributed monolith?

**Scenario** تغییر کوچک تخفیف به انتشار هم‌زمان چهار سرویس نیاز دارد.

Distributed Monolith چیست؟

> اگر برای یک تغییر کوچک مجبورم چهار سرویس رو با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه رو می‌دم ولی هنوز استقلال انتشار ندارم.

**Example** اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش رو جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

**Follow-up questions** #796 چه زمانی دو Microservice را با هم ادغام کنیم؟ · #797 مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

## 796. Microservice boundaries — When should services merge?

چه زمانی دو Microservice را با هم ادغام کنیم؟

> اگر پیوسته با هم تغییر می‌کنن و بیشتر عملیاتشان به تراکنش یا تماس ریز مشترک نیاز دارد.

**Follow-up questions** #799 آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟ · #795 Distributed Monolith چیست؟

## 797. Microservice boundaries — How small should a service be?

مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

> مرز قابلیت کسب‌وکار و مسئولیت عملیاتی مبناست، تعداد کلاس یا endpoint معیار کافی نیست.

**Follow-up questions** #795 Distributed Monolith چیست؟ · #796 چه زمانی دو Microservice را با هم ادغام کنیم؟

## 798. Microservice boundaries — Why avoid a shared writable database?

چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟

> مصرف‌کننده می‌تونه قواعد مالک رو دور بزند و انتشار schema به هماهنگی اجباری نیاز پیدا می‌کنه.

**Follow-up questions** #799 آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟ · #795 Distributed Monolith چیست؟

## 799. Microservice boundaries — Can services share one database server?

آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟

> بله. با schema، دسترسی و مالکیت جدا، هرچند خرابی و ظرفیت سرور هنوز مشترک است.

**Follow-up questions** #798 چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟ · #796 چه زمانی دو Microservice را با هم ادغام کنیم؟

## 800. Service communication — When should a call stay synchronous?

**Scenario** صفحهٔ خرید از سه سرویس قیمت، موجودی و پیشنهاد داده می‌گیره.

چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟

> اگر تصمیم جاری بدون پاسخ معتبر مقصد ممکن نیست و تأخیر در بودجه جا می‌گیره.

**Follow-up questions** #801 چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟ · #802 API Composition چه زمانی مناسب است؟

## 801. Service communication — How do you avoid chatty RPC?

چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟

> تماس‌های ریز رو به عملیات دسته‌ای یا قرارداد درشت‌تر تبدیل می‌کنم.

**Follow-up questions** #800 چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟ · #802 API Composition چه زمانی مناسب است؟

## 802. Service communication — When does API composition work?

API Composition چه زمانی مناسب است؟

> اگر برای صفحهٔ سفارش فقط جواب دو سه سرویس مستقل رو لازم دارم، می‌تونم همان لحظه آن‌ها رو ترکیب کنم. باید از قبل بدانم اگر یکی دیر جواب داد چه چیزی به کاربر نشان بدهم.

**Follow-up questions** #801 چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟ · #803 چه زمانی Materialized View بهتر است؟

## 803. Service communication — When is a materialized view better?

چه زمانی Materialized View بهتر است؟

> برای داشبوردی که زیاد خوانده می‌شه و چند ثانیه عقب بودنش اشکالی ندارد، نمای آماده بهتر از تماس مجدد با چند سرویس برای هر بازدید است.

**Follow-up questions** #802 API Composition چه زمانی مناسب است؟ · #804 چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟

## 804. Service communication — How do you prevent circular service calls?

چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟

> مالک هماهنگی رو جدا می‌کنم یا یک وابستگی برگشتی رو به اعلان رویداد تبدیل می‌کنم.

**Follow-up questions** #803 چه زمانی Materialized View بهتر است؟ · #802 API Composition چه زمانی مناسب است؟

## 805. CQRS read models — What is a projection?

**Scenario** گزارش فروش هر شهر از رویداد ثبت و لغو سفارش ساخته می‌شه.

Projection در CQRS چیست؟

> به‌جای اینکه برای هر گزارش تمام رخدادهای فروش رو از اول بخوانم، با هر خرید یا لغو، جمع فروش همان شهر رو به‌روز می‌کنم. این نمای آمادهٔ خواندن یک projection است.

**Follow-up questions** #806 چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 806. CQRS read models — How do you quantify staleness?

چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟

> زمان و موقعیت آخرین رخداد اعمال‌شده رو با منبع مقایسه می‌کنم.

**Follow-up questions** #805 Projection در CQRS چیست؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 807. CQRS read models — How do you avoid double counting?

چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

> شناسهٔ رخداد و تغییر شمارنده رو در یک Local Transaction ثبت می‌کنم.

**Follow-up questions** #806 چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟ · #808 Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟

## 808. CQRS read models — How does a client wait for its own write?

Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟

> نسخهٔ ثبت‌شده رو می‌گیره و تا رسیدن projection به آن نسخه صبر محدود می‌کنه.

**Follow-up questions** #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟ · #809 چطور به یک Read Model جدید مهاجرت کنیم؟

## 809. CQRS read models — What is the migration path for a new read model?

چطور به یک Read Model جدید مهاجرت کنیم؟

> نمای تازه رو موازی می‌سازم، با قدیمی تطبیق و سپس خواندن رو منتقل می‌کنم.

**Follow-up questions** #808 Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟ · #807 چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

## 810. Node workload placement — Which operations stay on the event loop?

**Scenario** همان سرویس درخواست کوتاه قیمت، ساخت PDF و همگام‌سازی شبانه دارد.

کدام عملیات روی Event Loop نود باقی بمانند؟

> منطق کوتاه و I/O غیرمسدود با حجم ورودی محدود.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #812 چه زمانی پردازش جداگانه ایجاد کنیم؟

## 811. Node workload placement — Which jobs belong in worker threads?

کدام Jobها باید در Worker Thread اجرا شوند؟

> محاسبهٔ سنگین JS با هزینهٔ انتقال دادهٔ قابل قبول و pool محدود.

**Follow-up questions** #810 کدام عملیات روی Event Loop نود باقی بمانند؟ · #814 چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

## 812. Node workload placement — When do you isolate a separate process?

چه زمانی پردازش جداگانه ایجاد کنیم؟

> وقتی خرابی، رشد حافظه یا مقیاس مستقل باید از API جدا باشه.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #813 چه زمانی به Message Broker نیاز داریم؟

## 813. Node workload placement — When do you need a broker?

چه زمانی به Message Broker نیاز داریم؟

> وقتی کار پس از پایان درخواست یا crash باید ادامه یابد و retry لازم است.

**Follow-up questions** #812 چه زمانی پردازش جداگانه ایجاد کنیم؟ · #814 چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

## 814. Node workload placement — How do you prevent background jobs starving requests?

چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

> منابع پردازش و سهم اتصال worker رو از مسیر آنلاین جدا و سقف‌گذاری می‌کنم.

**Follow-up questions** #811 کدام Jobها باید در Worker Thread اجرا شوند؟ · #813 چه زمانی به Message Broker نیاز داریم؟

## 815. Multi-tenancy — Shared tables or separate databases?

**Scenario** دو شرکت از یک API استفاده می‌کنن ولی یکی به جداسازی و بازیابی مستقل نیاز دارد.

در Multi-Tenancy جدول مشترک بهتر است یا دیتابیس جدا؟

> جدول مشترک هزینهٔ کمتر و دیتابیس جدا مرز عملیات و بازیابی مستقل بهتری دارد.

**Follow-up questions** #816 هویت Tenant از کجا می‌آید؟ · #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟

## 816. Multi-tenancy — Where does tenant identity originate?

هویت Tenant از کجا می‌آید؟

> از هویت تأییدشده و عضویت کنترل‌شده. شناسهٔ دلخواه بدنه به‌تنهایی معتبر نیست.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 817. Multi-tenancy — How do you avoid cross-tenant references?

چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟

> Foreign Key و یکتایی رو در صورت نیاز با tenantId ترکیب می‌کنم.

**Follow-up questions** #816 هویت Tenant از کجا می‌آید؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 818. Multi-tenancy — What is a noisy neighbor?

Noisy Neighbor در چندمستأجری چیست؟

> مصرف زیاد یک مشتری منابع مشترک بقیه رو محدود می‌کنه. سهمیه و صف جدا کمک می‌کنه.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #819 چطور یک Tenant را به منبع جدید منتقل کنیم؟

## 819. Multi-tenancy — How do you migrate one tenant?

چطور یک Tenant را به منبع جدید منتقل کنیم؟

> مسیریابی مالکیت‌دار، کپی و تطبیق داده، توقف کوتاه نوشتن یا همگام‌سازی تغییر و انتقال مسیر.

**Follow-up questions** #817 چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟ · #816 هویت Tenant از کجا می‌آید؟

## 820. Legacy modernization — How do characterization tests help?

**Scenario** قرار است صدور فاکتور از سامانهٔ قدیمی جدا شود و مشتری اختلال نبیند.

Characterization Test در بازسازی Legacy چه کمکی می‌کند؟

> رفتار قابل مشاهدهٔ فعلی رو قبل از تغییر ثبت و اختلاف ناخواسته رو آشکار می‌کنن.

**Follow-up questions** #821 Branch by Abstraction چیست؟ · #822 Shadow Traffic چه زمانی امن است؟

## 821. Legacy modernization — What is branch by abstraction?

Branch by Abstraction چیست؟

> قرارداد واسطی می‌ذارم تا پیاده‌سازی قدیمی و تازه بدون شاخهٔ کد بلندمدت قابل تعویض شوند.

**Follow-up questions** #820 Characterization Test در بازسازی Legacy چه کمکی می‌کند؟ · #822 Shadow Traffic چه زمانی امن است؟

## 822. Legacy modernization — When is shadow traffic safe?

Shadow Traffic چه زمانی امن است؟

> فقط وقتی خروجی مسیر آزمایشی از کاربر و سیستم‌های واقعی جداست. مثلاً محاسبهٔ مبلغ رو می‌تونیم دو بار انجام بدهیم ولی نباید درخواست واقعی برداشت رو دو بار بفرستیم.

**Follow-up questions** #821 Branch by Abstraction چیست؟ · #823 چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟

## 823. Legacy modernization — Why avoid naive dual writes?

چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟

> ثبت اول ممکنه موفق و دومی شکست بخورد. مالک واحد و انتقال قابل بازپخش لازم است.

**Follow-up questions** #822 Shadow Traffic چه زمانی امن است؟ · #824 چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

## 824. Legacy modernization — What enables rollback after cutover?

چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

> پشتیبانی قرارداد قبلی و دسترسی آن به تغییرات جدید، همراه معیار روشن برگشت.

**Follow-up questions** #823 چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟ · #822 Shadow Traffic چه زمانی امن است؟

## 825. Architecture decisions — How do you compare build and buy?

**Scenario** تیم بین خرید خدمت گزارش و ساخت داخلی اختلاف دارد.

چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟

> هزینهٔ کل عمر، زمان تحویل، نیاز اختصاصی، سطح خدمت و خروج رو با معیار واحد می‌سنجم.

**Follow-up questions** #826 Proof of Concept باید چه چیزی را اعتبارسنجی کند؟ · #827 Vendor Lock-in چیست؟

## 826. Architecture decisions — What should a proof of concept validate?

Proof of Concept باید چه چیزی را اعتبارسنجی کند؟

> پرریسک‌ترین فرض رو با داده و بار نماینده و آستانهٔ قبولی از قبل تعیین‌شده.

**Follow-up questions** #825 چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟ · #827 Vendor Lock-in چیست؟

## 827. Architecture decisions — What is vendor lock-in?

Vendor Lock-in چیست؟

> هزینهٔ انتقال داده، رفتار و عملیات از تأمین‌کنندهٔ فعلی به گزینهٔ دیگر.

**Follow-up questions** #826 Proof of Concept باید چه چیزی را اعتبارسنجی کند؟ · #828 چه زمانی ADR معماری را دوباره بررسی کنیم؟

## 828. Architecture decisions — When should an ADR be revisited?

چه زمانی ADR معماری را دوباره بررسی کنیم؟

> وقتی فرض اصلی مثل نرخ بار، محدودیت قانونی یا هزینهٔ تأمین تغییر کند.

**Follow-up questions** #827 Vendor Lock-in چیست؟ · #829 چطور بدهی فنی را اولویت‌بندی کنیم؟

## 829. Architecture decisions — How do you prioritize technical debt?

چطور بدهی فنی را اولویت‌بندی کنیم؟

> احتمال و اثر خرابی و زمان ازدست‌رفتهٔ تغییر رو در برابر هزینهٔ اصلاح مقایسه می‌کنم.

**Follow-up questions** #828 چه زمانی ADR معماری را دوباره بررسی کنیم؟ · #827 Vendor Lock-in چیست؟

## 830. Team ownership — What does service ownership include?

**Scenario** یک اختلال چندسرویسی رخ داده و مشخص نیست چه کسی پاسخ‌گوست.

مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟

> طراحی، تحویل، پایش، راهنمای رخداد و نگهداری پس از انتشار.

**Follow-up questions** #831 چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 831. Team ownership — Why align teams with business capabilities?

چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟

> تیم می‌تونه تغییر کامل یک قابلیت رو با وابستگی و تحویل بین‌تیمی کمتر انجام دهد.

**Follow-up questions** #830 مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 832. Team ownership — What should a platform team provide?

تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

> مسیر استاندارد خودخدمت برای ساخت، انتشار و پایش با امکان خروج موجه.

**Follow-up questions** #831 چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟ · #833 چطور وابستگی فنی به یک نفر را کاهش دهیم؟

## 833. Team ownership — How do you reduce single-person dependency?

چطور وابستگی فنی به یک نفر را کاهش دهیم؟

> بازبینی مشترک، چرخش مسئولیت، تمرین بازیابی و مستند تصمیم‌های حساس.

**Follow-up questions** #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟ · #834 چطور معماری را بعد از انتشار ارزیابی کنیم؟

## 834. Team ownership — How do you assess architecture after release?

چطور معماری را بعد از انتشار ارزیابی کنیم؟

> شاخص تجربهٔ کاربر، زمان تحویل، نرخ شکست و هزینهٔ عملیات رو با مبنا مقایسه می‌کنم.

**Follow-up questions** #833 چطور وابستگی فنی به یک نفر را کاهش دهیم؟ · #832 تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

## 835. API evolution — What counts as a semantic breaking change?

**Scenario** اپ‌های قدیمی تا شش ماه بعد از انتشار نسخهٔ جدید هنوز فعال‌اند.

تغییر ناسازگار معنایی API چیست؟

> تغییر معنا مثل واحد مبلغ حتی اگر نوع و نام فیلد همان باشه.

**Follow-up questions** #836 چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 836. API evolution — Why can adding an enum member break clients?

چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟

> کلاینت با شاخه‌بندی کامل ممکنه مقدار ناشناخته رو خطا بداند.

**Follow-up questions** #835 تغییر ناسازگار معنایی API چیست؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 837. API evolution — How do consumer contracts help?

تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

> فرض‌های واقعی مصرف‌کننده رو قبل از انتشار روی ارائه‌دهنده اجرا می‌کنن.

**Follow-up questions** #836 چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟ · #838 چرا بازه Deprecation تعریف می‌کنیم؟

## 838. API evolution — Why use a deprecation window?

چرا بازه Deprecation تعریف می‌کنیم؟

> برای مهاجرت، پایش مصرف باقی‌مانده و هماهنگی حذف فرصت می‌ده.

**Follow-up questions** #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟ · #839 ترجمه بین نسخه‌های API کجا انجام شود؟

## 839. API evolution — Where should version translation happen?

ترجمه بین نسخه‌های API کجا انجام شود؟

> در مرز قرارداد تا هسته مجبور به پشتیبانی از چند قالب انتقال نشود.

**Follow-up questions** #838 چرا بازه Deprecation تعریف می‌کنیم؟ · #837 تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

## 840. Reliability trade-offs — What is graceful degradation?

**Scenario** درگاه پرداخت کند شده ولی کاربران هنوز می‌تونن فهرست کالا رو ببینند.

Graceful Degradation چیست؟

> قابلیت کمکی رو محدود می‌کنم و بخش‌های مستقل سالم رو فعال نگه می‌دارم.

**Follow-up questions** #841 Bulkhead در معماری چیست؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

## 841. Reliability trade-offs — What is a bulkhead?

Bulkhead در معماری چیست؟

> بودجهٔ جدا برای منابع هر وابستگی تا اشباع یکی بقیه رو متوقف نکند.

**Follow-up questions** #840 Graceful Degradation چیست؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

## 842. Reliability trade-offs — What is a circuit breaker's half-open state?

حالت Half-Open در Circuit Breaker چیست؟

> پس از وقفه تعداد محدودی تماس آزمایشی مجاز می‌شه تا بهبود سنجیده شود.

**Follow-up questions** #841 Bulkhead در معماری چیست؟ · #843 چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟

## 843. Reliability trade-offs — Why propagate deadlines?

چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟

> هر لایه فقط به اندازهٔ وقت باقی‌مانده کار می‌کنه و پس از انصراف تولید بار اضافی نمی‌کنه.

**Follow-up questions** #842 حالت Half-Open در Circuit Breaker چیست؟ · #844 چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟

## 844. Reliability trade-offs — When is fallback incorrect?

چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟

> وقتی نتیجهٔ جایگزین معنای موفقیت قطعی مثل برداشت انجام‌شده رو بدون مدرک القا کند.

**Follow-up questions** #843 چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟ · #842 حالت Half-Open در Circuit Breaker چیست؟

---

برای مطالعهٔ بیشتر · [DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) · [Node.js](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer)

# Application Architecture

## 099. How would you apply domain-driven design to an online store? ★

Domain-Driven Design را با مثال فروشگاه توضیح دهید.

> در DDD از زبان و قواعد کسب‌وکار شروع می‌کنیم. مثلاً برای فروش «کالا» یعنی قیمت و تخفیف، ولی برای انبار یعنی موجودی و محل نگهداری. به جای اینکه همهٔ این قواعد را در یک کلاس بریزیم، برای هر محدوده مدل خودش را می‌سازیم. به این محدوده Bounded Context می‌گوییم.

در فروش، محصول شامل قیمت و تخفیف است. در انبار همان SKU با محل و موجودی مدل می‌شود. Order اجازهٔ افزودن قلم بعد از پرداخت نمی‌دهد و OrderPaid را منتشر می‌کند. این مرزها می‌توانند در یک برنامه پیاده شوند.

**کلیدواژه‌ها** DDD domain driven design دامین درایون دامنه محور ubiquitous language bounded context

## 100. How do you choose between a modular monolith and microservices? ★

Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟

> برای یک تیم کوچک که هنوز مرزهای محصولش تغییر می‌کند، با مونولیت ماژولار شروع می‌کنم. اگر مثلاً بخش گزارش چند برابر بقیه منابع می‌خواهد یا باید جدا منتشر شود، هزینهٔ جداسازی را می‌سنجم. بعد از جداسازی باید خطای شبکه و هماهنگی داده را هم خود تیم مدیریت کند.

اگر تولید PDF باعث کندی API شده، ابتدا worker جدا با صف می‌گذارم. وقتی تیم گزارش مالک داده و انتشار مستقل شد آن مرز را سرویس می‌کنم. تعداد خطوط کد به‌تنهایی دلیل جداسازی نیست.

**کلیدواژه‌ها** monolithic monolityth microservice microservcie modular monolith مونولیت مونولیتیک میکروسرویس یکپارچه

## 101. What architecture suits a high-traffic Node.js and NestJS application? ★

معماری مناسب Node.js و NestJS برای بار بالا چیست؟

> بار برنامه تعیین‌کننده است. ثبت سفارش بیشتر منتظر دیتابیس و شبکه می‌ماند، پس API را بی‌حالت و I/O را غیرمسدود نگه می‌دارم. ساخت PDF سنگین را به worker می‌دهم. اگر هم کار باید بعد از قطع برنامه ادامه پیدا کند، قبل از آن یک صف ماندگار می‌گذارم.

برای فروشگاه، ثبت سفارش کوتاه و اتمیک است و PDF فاکتور پس از commit ساخته می‌شود. با p95، تأخیر event loop، عمق صف و مدت انتظار اتصال بررسی می‌کنم کدام بخش باید بیشتر شود.

**کلیدواژه‌ها** best architecture nodejs نود جی اس معماری بهینه نود non blocking cpu io

## 102. How does a request flow through a layered architecture?

معماری لایه‌ای را با یک درخواست توضیح دهید.

> برای لغو سفارش، Controller شناسه را از HTTP می‌گیرد. لایهٔ کاربرد سفارش را از Repository می‌خواند. خود Order فقط وقتی سفارش هنوز ارسال نشده باشد اجازهٔ لغو می‌دهد. ذخیرهٔ نتیجه با زیرساخت است. اگر فردا همین کار از یک صف شروع شود، قانون لغو عوض نمی‌شود.

در لغو سفارش، Controller شناسه را می‌گیرد، سرویس سفارش را بارگذاری می‌کند، order.cancel ارسال‌نشده بودن را می‌سنجد و Repository تغییر را ذخیره می‌کند. لایهٔ منطقی الزاماً سرور فیزیکی مجزا نیست.

**کلیدواژه‌ها** layered architecture layer n tier لایه ای controller service repository

## 103. How do entities, value objects and aggregate roots differ?

فرق Entity و Value Object و Aggregate Root چیست؟

> اگر آدرس سفارش عوض شود هنوز همان سفارش است، چون Order هویت دارد. دو مبلغ با عدد و ارز برابر برای ما یک ارزش دارند، پس Money یک Value Object است. تغییر اقلام را هم از خود Order انجام می‌دهیم تا قواعد کل سفارش رعایت شود. اینجا Order ریشهٔ Aggregate است.

Order با شناسه‌اش، Money با مبلغ و ارز و Order به عنوان ریشهٔ اقلام مثال‌اند. برای حفظ محدودیت مجموع، قلم را مستقیم از بیرون تغییر نمی‌دهم.

**کلیدواژه‌ها** هویت شی ارزش موجودیت invariant ریشه تجمیع تاکتیکال

## 104. How do clean and hexagonal architectures isolate business logic?

معماری Clean و Hexagonal چه کمکی می‌کنند؟

> منطق خرید باید بتواند بدون اجرای Nest و اتصال به بانک تست شود. برای این کار هسته می‌گوید از درگاه چه می‌خواهد و یک adapter بیرونی آن قرارداد را با API واقعی بانک پیاده می‌کند. در تست فقط adapter را عوض می‌کنم.

Checkout به PaymentPort وابسته است. درگاه بانکی و fake تست دو adapter هستند. برای CRUD خیلی ساده، نگاشت و قرارداد اضافه را فقط در مرزهایی می‌گذارم که تغییر یا تست مستقل ارزش دارد.

**کلیدواژه‌ها** ports adapters onion clean architecture dependency inversion کلین هگزاگونال

## 105. When is CQRS worth the extra complexity?

CQRS چه زمانی ارزش دارد؟

> وقتی مدل ثبت سفارش برای گزارش‌گیری دست‌وپاگیر شده، CQRS ارزش بررسی دارد. سفارش را با قواعد کامل خودش ثبت می‌کنم ولی داشبورد از یک مدل خلاصه و بهینه برای خواندن می‌خواند. هر دو مدل حتی می‌توانند در یک دیتابیس باشند.

جدول تجمیعی فروش روزانه را از رویداد سفارش می‌سازم. داشبورد چند ثانیه عقب می‌ماند. وضعیت قطعی پرداخت را از منبع نوشتن می‌خوانم.

**کلیدواژه‌ها** command query responsibility segregation read model write model

## 106. How do you migrate away from a monolith incrementally?

مهاجرت تدریجی از مونولیت چگونه انجام می‌شود؟

> از بخشی شروع می‌کنم که وابستگی کم و دلیل مشخص برای جداسازی دارد. مثلاً برای گزارش، اول خروجی قدیم و جدید را روی یک داده مقایسه می‌کنم. بعد بخشی از ترافیک را منتقل می‌کنم و تا اطمینان از صحت نتیجه راه برگشت را باز می‌گذارم.

برای گزارش ابتدا خروجی دو مسیر را روی دادهٔ یکسان مقایسه می‌کنم، سپس درصد مصرف‌کنندگان جدید را بالا می‌برم. اگر اختلاف یا تأخیر از حد گذشت، مسیر خواندن را برمی‌گردانم.

**کلیدواژه‌ها** strangler fig legacy migration decomposition ضد فساد anti corruption layer

## 107. How do you resolve an architecture disagreement as a technical lead?

چگونه اختلاف فنی تیم روی انتخاب معماری را حل می‌کنید؟

> اول روشن می‌کنم اختلاف سر چه چیزی است. مثلاً اگر انتخاب بین Kafka و صف معمولی است، نیاز به بازخوانی، حجم پیک و توان نگهداری تیم را مشخص می‌کنیم. اگر هنوز ابهام داشتیم همان مورد پرریسک را آزمایش می‌کنیم و دلیل تصمیم و زمان بازبینی را در ADR می‌نویسیم.

برای اختلاف Kafka و صف ساده، نیاز به replay، ترتیب هر سفارش، نرخ پیک و زمان بازیابی را تست می‌کنم. صاحب تصمیم و مهلت را از ابتدا روشن می‌کنم.

**کلیدواژه‌ها** technical team lead مدیر فنی لید تکنیکال ADR trade off تصمیم گیری

## 754. Strategic DDD — What is a bounded context?

**Scenario** در فروشگاه، واژهٔ مشتری برای مالی به معنی بدهکار و برای ارسال به معنی گیرنده است.

Bounded Context در DDD چیست؟

> مرزی که داخل آن زبان و قواعد یک مدل معنای یکنواخت دارند.

## 755. Strategic DDD — Why avoid a universal customer model?

چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟

> نیازهای نامرتبط مدل را متورم و تغییرات مالی و ارسال را به هم وابسته می‌کند.

## 756. Strategic DDD — What is ubiquitous language?

Ubiquitous Language در DDD چیست؟

> واژگان مشترک متخصص و توسعه‌دهنده در گفتگو، کد و آزمون‌های دامنه.

## 757. Strategic DDD — How do you identify a core domain?

چطور Core Domain را تشخیص دهیم؟

> بخشی را پیدا می‌کنم که تفاوت رقابتی و قواعد اختصاصی سازمان در آن است.

## 758. Strategic DDD — When should a generic subdomain be bought?

چه زمانی Generic Subdomain را بهتر است بخریم؟

> اگر نیاز استاندارد است و هزینهٔ ساخت و نگهداری داخلی از یکپارچه‌سازی بالاتر است.

## 759. Strategic DDD — Does each context require a microservice?

آیا هر Bounded Context باید یک Microservice باشد؟

> نه. مرز مدل می‌تواند یک ماژول مستقل در همان پردازش باشد.

## 760. Context mapping — What does a context map document?

**Scenario** انبار قدیمی وضعیت ۷ را به معنی آمادهٔ ارسال می‌فرستد و سفارش فقط با وضعیت دامنه کار می‌کند.

Context Map چه اطلاعاتی را ثبت می‌کند؟

> روابط مدل‌ها، جهت اثر تغییر و قرارداد تبادل بین تیم‌ها.

## 761. Context mapping — What is an anti-corruption layer?

Anti-Corruption Layer در DDD چیست؟

> لایهٔ ترجمه‌ای که قرارداد بیرونی را به مفاهیم مدل داخلی تبدیل می‌کند.

## 762. Context mapping — When does a conformist relationship fit?

چه زمانی رابطه Conformist بین Contextها مناسب است؟

> وقتی اختیار تغییر مدل بالادست نداریم و پذیرش آن هزینهٔ محلی کمی دارد.

## 763. Context mapping — Why limit a shared kernel?

چرا Shared Kernel را محدود نگه می‌داریم؟

> تغییر هستهٔ مشترک به هماهنگی چند تیم نیاز دارد. فقط مفاهیم واقعاً پایدار را شریک می‌کنم.

## 764. Context mapping — What is a published language?

Published Language در DDD چیست؟

> قالب و واژگان مستند تبادل مستقل از جزئیات جداول داخلی.

## 765. Aggregate design — What defines an aggregate boundary?

**Scenario** سفارش حداکثر ۲۰ قلم دارد و پس از پرداخت قیمت و اقلام آن ثابت می‌شوند.

چه چیزی مرز Aggregate را تعیین می‌کند؟

> سؤال اصلی این است که چه چیزهایی باید با هم تغییر کنند تا حتی برای یک لحظه قانون کسب‌وکار نقض نشود. مثلاً برای سقف بیست قلم، خود سفارش و اقلامش را در یک Aggregate نگه می‌دارم.

## 766. Aggregate design — Why modify children through the root?

چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟

> تا هیچ مسیر دیگری نتواند سقف تعداد یا ممنوعیت تغییر سفارش پرداخت‌شده را دور بزند.

## 767. Aggregate design — Why reference other aggregates by ID?

چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟

> چرخهٔ عمر مستقل می‌ماند و تغییر کوچک مستلزم بارگذاری گراف بزرگ نیست.

## 768. Aggregate design — What is the cost of oversized aggregates?

Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟

> قفل و تضاد نسخه زیاد و بارگذاری و نوشتن پرهزینه می‌شود.

## 769. Aggregate design — Can a single use case touch several aggregates?

آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟

> بله. با نیاز سازگاری روشن. وابستگی اتمیک دائمی نشانه‌ای برای بازبینی مرز است.

## 770. Domain behavior — Domain service or application service?

**Scenario** تخفیف مشتری ویژه به مبلغ، تاریخ و نوع قرارداد وابسته است.

تفاوت Domain Service و Application Service چیست؟

> قاعدهٔ محاسبه در دامنه و دریافت داده و هماهنگی اجرا در سرویس کاربرد قرار می‌گیرند.

## 771. Domain behavior — What is an anemic model?

Anemic Domain Model چیست؟

> مدل فقط داده حمل می‌کند و قواعد پراکنده بیرون آن می‌توانند سازگاری را بشکنند.

## 772. Domain behavior — When is a transaction script sufficient?

چه زمانی Transaction Script کافی است؟

> برای فرم ساده با قواعد کم، یک رویهٔ روشن هزینهٔ مدل پیچیده را ندارد.

## 773. Domain behavior — How do you model money safely?

چطور Money را در دامنه درست مدل کنیم؟

> مبلغ دقیق و ارز را یک Value Object می‌گیرم و جمع ارز متفاوت را رد می‌کنم.

## 774. Domain behavior — How do you test a time-dependent rule?

چطور قانون دامنه وابسته به زمان را تست کنیم؟

> زمان را به‌صورت ورودی یا Clock تزریق می‌کنم تا مرز انقضا قطعی تست شود.

## 775. Domain events — Domain event or integration event?

**Scenario** پس از تأیید پرداخت، موجودی و سرویس وفاداری باید باخبر شوند.

تفاوت Domain Event و Integration Event چیست؟

> تغییر وضعیت سفارش در مدل داخلی یک Domain Event است. اگر بخواهم همین خبر را به انبار بدهم، یک Integration Event با قرارداد مشخص می‌سازم تا انبار به ساختار کلاس Order وابسته نشود.

## 776. Domain events — Who raises a domain event?

چه بخشی Domain Event را ایجاد می‌کند؟

> موجودیت یا سرویس دامنه هنگام گذار معتبر، واقعیت رخ‌داده را ثبت می‌کند.

## 777. Domain events — When is an integration event published?

Integration Event چه زمانی منتشر می‌شود؟

> فقط پس از ثبت موفق وضعیت، معمولاً با رکورد Outbox در همان تراکنش.

## 778. Domain events — Why avoid sharing entities in events?

چرا Entity را مستقیماً داخل Event نفرستیم؟

> تغییر مدل یا فیلد محرمانه نباید ناخواسته به قرارداد خارجی منتقل شود.

## 779. Domain events — Can internal event handlers be synchronous?

آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

> بله. اگر اثر باید داخل همان مرز تراکنش انجام شود و زمان و وابستگی کنترل شده باشد.

## 780. Layered architecture — Where does transport validation belong?

**Scenario** درخواست لغو سفارش از HTTP و ابزار پشتیبانی اجرا می‌شود.

اعتبارسنجی لایه انتقال کجا انجام می‌شود؟

> قالب و نوع ورودی در مرز ورودی بررسی می‌شود تا use case دادهٔ معتبر بگیرد.

## 781. Layered architecture — Where do you enforce cancellation eligibility?

قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟

> قاعدهٔ لغو در دامنه قرار می‌گیرد تا همهٔ ورودی‌ها آن را رعایت کنند.

## 782. Layered architecture — Which layer owns transaction coordination?

کدام لایه هماهنگی تراکنش را برعهده دارد؟

> سرویس کاربرد مرز کار را تعیین و adapter زیرساخت آن را پیاده می‌کند.

## 783. Layered architecture — Should a controller call a repository directly?

آیا Controller باید مستقیم Repository را صدا بزند؟

> در سناریوی دارای قواعد مشترک، این میان‌بر منطق و مجوز use case را دور می‌زند.

## 784. Layered architecture — Layer or tier?

تفاوت Layer و Tier چیست؟

> لایه تفکیک منطقی مسئولیت و tier محل فیزیکی اجرای جداگانه است.

## 785. Hexagonal design — What is an inbound port?

**Scenario** درگاه پرداخت فعلی REST است و تأمین‌کنندهٔ دوم از SOAP استفاده می‌کند.

Inbound Port در Hexagonal Architecture چیست؟

> قراردادی که قابلیت برنامه مثل پرداخت سفارش را به ورودی‌ها معرفی می‌کند.

## 786. Hexagonal design — What is an outbound port?

Outbound Port چیست؟

> نیازی که هسته از بیرون دارد مانند برداشت مبلغ از درگاه.

## 787. Hexagonal design — Who owns the port interface?

Interface یک Port متعلق به کدام لایه است؟

> بخشی که نیاز را تعریف می‌کند، معمولاً لایهٔ کاربرد یا دامنه.

## 788. Hexagonal design — Where are provider errors translated?

خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟

> adapter خطاهای اختصاصی را به نتیجه‌های معنایی مثل رد قطعی یا وضعیت مبهم تبدیل می‌کند.

## 789. Hexagonal design — What makes the core independently testable?

چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

> ورودی عادی و پیاده‌سازی حافظه‌ای port بدون شبکه یا فریم‌ورک کافی است.

## 790. Modular monolith — How do you enforce data ownership?

**Scenario** یک تیم شش‌نفره فروش، موجودی و ارسال را در یک برنامه نگهداری می‌کند.

چطور مالکیت داده را در Modular Monolith اعمال کنیم؟

> هر ماژول تنها نویسندهٔ جداول خودش است و قرارداد مشخص برای بقیه دارد.

## 791. Modular monolith — How do modules communicate?

ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟

> برای نتیجهٔ فوری از API داخلی و برای اعلان مستقل از رویداد استفاده می‌کنم.

## 792. Modular monolith — What turns a monolith into a tangled codebase?

چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟

> دسترسی مستقیم متقابل به جزئیات، چرخه و تغییر هم‌زمان ماژول‌های نامرتبط.

## 793. Modular monolith — How can a module be extracted later?

چطور بعداً یک ماژول را از مونولیت جدا کنیم؟

> مرز قرارداد، مالک داده و تست رفتار را پیش از افزودن شبکه تثبیت می‌کنم.

## 794. Modular monolith — How do you measure modularity?

چطور میزان ماژولار بودن را اندازه بگیریم؟

> وابستگی‌های ممنوع، تعداد ماژول‌های درگیر هر تغییر و امکان تست جدا را می‌سنجم.

## 795. Microservice boundaries — What is a distributed monolith?

**Scenario** تغییر کوچک تخفیف به انتشار هم‌زمان چهار سرویس نیاز دارد.

Distributed Monolith چیست؟

> اگر برای یک تغییر کوچک مجبورم چهار سرویس را با هم منتشر کنم، عملاً یک مونولیت توزیع‌شده دارم. هزینهٔ تماس شبکه را می‌دهم ولی هنوز استقلال انتشار ندارم.

**Example** اگر چهار سرویس با هم به یک جدول می‌نویسند، ابتدا مالک تخفیف و قراردادش را جدا می‌کنم. معیار موفقیت، انتشار تغییر بعدی بدون استقرار سه سرویس دیگر است.

## 796. Microservice boundaries — When should services merge?

چه زمانی دو Microservice را با هم ادغام کنیم؟

> اگر پیوسته با هم تغییر می‌کنند و بیشتر عملیاتشان به تراکنش یا تماس ریز مشترک نیاز دارد.

## 797. Microservice boundaries — How small should a service be?

مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟

> مرز قابلیت کسب‌وکار و مسئولیت عملیاتی مبناست، تعداد کلاس یا endpoint معیار کافی نیست.

## 798. Microservice boundaries — Why avoid a shared writable database?

چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟

> مصرف‌کننده می‌تواند قواعد مالک را دور بزند و انتشار schema به هماهنگی اجباری نیاز پیدا می‌کند.

## 799. Microservice boundaries — Can services share one database server?

آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟

> بله. با schema، دسترسی و مالکیت جدا، هرچند خرابی و ظرفیت سرور هنوز مشترک است.

## 800. Service communication — When should a call stay synchronous?

**Scenario** صفحهٔ خرید از سه سرویس قیمت، موجودی و پیشنهاد داده می‌گیرد.

چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟

> اگر تصمیم جاری بدون پاسخ معتبر مقصد ممکن نیست و تأخیر در بودجه جا می‌گیرد.

## 801. Service communication — How do you avoid chatty RPC?

چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟

> تماس‌های ریز را به عملیات دسته‌ای یا قرارداد درشت‌تر تبدیل می‌کنم.

## 802. Service communication — When does API composition work?

API Composition چه زمانی مناسب است؟

> اگر برای صفحهٔ سفارش فقط جواب دو سه سرویس مستقل را لازم دارم، می‌توانم همان لحظه آن‌ها را ترکیب کنم. باید از قبل بدانم اگر یکی دیر جواب داد چه چیزی به کاربر نشان بدهم.

## 803. Service communication — When is a materialized view better?

چه زمانی Materialized View بهتر است؟

> برای داشبوردی که زیاد خوانده می‌شود و چند ثانیه عقب بودنش اشکالی ندارد، نمای آماده بهتر از تماس مجدد با چند سرویس برای هر بازدید است.

## 804. Service communication — How do you prevent circular service calls?

چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟

> مالک هماهنگی را جدا می‌کنم یا یک وابستگی برگشتی را به اعلان رویداد تبدیل می‌کنم.

## 805. CQRS read models — What is a projection?

**Scenario** گزارش فروش هر شهر از رویداد ثبت و لغو سفارش ساخته می‌شود.

Projection در CQRS چیست؟

> به‌جای اینکه برای هر گزارش تمام رخدادهای فروش را از اول بخوانم، با هر خرید یا لغو، جمع فروش همان شهر را به‌روز می‌کنم. این نمای آمادهٔ خواندن یک projection است.

## 806. CQRS read models — How do you quantify staleness?

چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟

> زمان و موقعیت آخرین رخداد اعمال‌شده را با منبع مقایسه می‌کنم.

## 807. CQRS read models — How do you avoid double counting?

چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟

> شناسهٔ رخداد و تغییر شمارنده را در یک تراکنش محلی ثبت می‌کنم.

## 808. CQRS read models — How does a client wait for its own write?

Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟

> نسخهٔ ثبت‌شده را می‌گیرد و تا رسیدن projection به آن نسخه صبر محدود می‌کند.

## 809. CQRS read models — What is the migration path for a new read model?

چطور به یک Read Model جدید مهاجرت کنیم؟

> نمای تازه را موازی می‌سازم، با قدیمی تطبیق و سپس خواندن را منتقل می‌کنم.

## 810. Node workload placement — Which operations stay on the event loop?

**Scenario** همان سرویس درخواست کوتاه قیمت، ساخت PDF و همگام‌سازی شبانه دارد.

کدام عملیات روی Event Loop نود باقی بمانند؟

> منطق کوتاه و I/O غیرمسدود با حجم ورودی محدود.

## 811. Node workload placement — Which jobs belong in worker threads?

کدام Jobها باید در Worker Thread اجرا شوند؟

> محاسبهٔ سنگین JS با هزینهٔ انتقال دادهٔ قابل قبول و pool محدود.

## 812. Node workload placement — When do you isolate a separate process?

چه زمانی پردازش جداگانه ایجاد کنیم؟

> وقتی خرابی، رشد حافظه یا مقیاس مستقل باید از API جدا باشد.

## 813. Node workload placement — When do you need a broker?

چه زمانی به Message Broker نیاز داریم؟

> وقتی کار پس از پایان درخواست یا crash باید ادامه یابد و retry لازم است.

## 814. Node workload placement — How do you prevent background jobs starving requests?

چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

> منابع پردازش و سهم اتصال worker را از مسیر آنلاین جدا و سقف‌گذاری می‌کنم.

## 815. Multi-tenancy — Shared tables or separate databases?

**Scenario** دو شرکت از یک API استفاده می‌کنند ولی یکی به جداسازی و بازیابی مستقل نیاز دارد.

در Multi-Tenancy جدول مشترک بهتر است یا دیتابیس جدا؟

> جدول مشترک هزینهٔ کمتر و دیتابیس جدا مرز عملیات و بازیابی مستقل بهتری دارد.

## 816. Multi-tenancy — Where does tenant identity originate?

هویت Tenant از کجا می‌آید؟

> از هویت تأییدشده و عضویت کنترل‌شده. شناسهٔ دلخواه بدنه به‌تنهایی معتبر نیست.

## 817. Multi-tenancy — How do you avoid cross-tenant references?

چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟

> کلید خارجی و یکتایی را در صورت نیاز با tenantId ترکیب می‌کنم.

## 818. Multi-tenancy — What is a noisy neighbor?

Noisy Neighbor در چندمستأجری چیست؟

> مصرف زیاد یک مشتری منابع مشترک بقیه را محدود می‌کند. سهمیه و صف جدا کمک می‌کند.

## 819. Multi-tenancy — How do you migrate one tenant?

چطور یک Tenant را به منبع جدید منتقل کنیم؟

> مسیریابی مالکیت‌دار، کپی و تطبیق داده، توقف کوتاه نوشتن یا همگام‌سازی تغییر و انتقال مسیر.

## 820. Legacy modernization — How do characterization tests help?

**Scenario** قرار است صدور فاکتور از سامانهٔ قدیمی جدا شود و مشتری اختلال نبیند.

Characterization Test در بازسازی Legacy چه کمکی می‌کند؟

> رفتار قابل مشاهدهٔ فعلی را قبل از تغییر ثبت و اختلاف ناخواسته را آشکار می‌کنند.

## 821. Legacy modernization — What is branch by abstraction?

Branch by Abstraction چیست؟

> قرارداد واسطی می‌گذارم تا پیاده‌سازی قدیمی و تازه بدون شاخهٔ کد بلندمدت قابل تعویض شوند.

## 822. Legacy modernization — When is shadow traffic safe?

Shadow Traffic چه زمانی امن است؟

> فقط وقتی خروجی مسیر آزمایشی از کاربر و سیستم‌های واقعی جداست. مثلاً محاسبهٔ مبلغ را می‌توانیم دو بار انجام بدهیم ولی نباید درخواست واقعی برداشت را دو بار بفرستیم.

## 823. Legacy modernization — Why avoid naive dual writes?

چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟

> ثبت اول ممکن است موفق و دومی شکست بخورد. مالک واحد و انتقال قابل بازپخش لازم است.

## 824. Legacy modernization — What enables rollback after cutover?

چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

> پشتیبانی قرارداد قبلی و دسترسی آن به تغییرات جدید، همراه معیار روشن برگشت.

## 825. Architecture decisions — How do you compare build and buy?

**Scenario** تیم بین خرید خدمت گزارش و ساخت داخلی اختلاف دارد.

چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟

> هزینهٔ کل عمر، زمان تحویل، نیاز اختصاصی، سطح خدمت و خروج را با معیار واحد می‌سنجم.

## 826. Architecture decisions — What should a proof of concept validate?

Proof of Concept باید چه چیزی را اعتبارسنجی کند؟

> پرریسک‌ترین فرض را با داده و بار نماینده و آستانهٔ قبولی از قبل تعیین‌شده.

## 827. Architecture decisions — What is vendor lock-in?

Vendor Lock-in چیست؟

> هزینهٔ انتقال داده، رفتار و عملیات از تأمین‌کنندهٔ فعلی به گزینهٔ دیگر.

## 828. Architecture decisions — When should an ADR be revisited?

چه زمانی ADR معماری را دوباره بررسی کنیم؟

> وقتی فرض اصلی مثل نرخ بار، محدودیت قانونی یا هزینهٔ تأمین تغییر کند.

## 829. Architecture decisions — How do you prioritize technical debt?

چطور بدهی فنی را اولویت‌بندی کنیم؟

> احتمال و اثر خرابی و زمان ازدست‌رفتهٔ تغییر را در برابر هزینهٔ اصلاح مقایسه می‌کنم.

## 830. Team ownership — What does service ownership include?

**Scenario** یک اختلال چندسرویسی رخ داده و مشخص نیست چه کسی پاسخ‌گوست.

مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟

> طراحی، تحویل، پایش، راهنمای رخداد و نگهداری پس از انتشار.

## 831. Team ownership — Why align teams with business capabilities?

چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟

> تیم می‌تواند تغییر کامل یک قابلیت را با وابستگی و تحویل بین‌تیمی کمتر انجام دهد.

## 832. Team ownership — What should a platform team provide?

تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟

> مسیر استاندارد خودخدمت برای ساخت، انتشار و پایش با امکان خروج موجه.

## 833. Team ownership — How do you reduce single-person dependency?

چطور وابستگی فنی به یک نفر را کاهش دهیم؟

> بازبینی مشترک، چرخش مسئولیت، تمرین بازیابی و مستند تصمیم‌های حساس.

## 834. Team ownership — How do you assess architecture after release?

چطور معماری را بعد از انتشار ارزیابی کنیم؟

> شاخص تجربهٔ کاربر، زمان تحویل، نرخ شکست و هزینهٔ عملیات را با مبنا مقایسه می‌کنم.

## 835. API evolution — What counts as a semantic breaking change?

**Scenario** اپ‌های قدیمی تا شش ماه بعد از انتشار نسخهٔ جدید هنوز فعال‌اند.

تغییر ناسازگار معنایی API چیست؟

> تغییر معنا مثل واحد مبلغ حتی اگر نوع و نام فیلد همان باشد.

## 836. API evolution — Why can adding an enum member break clients?

چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟

> کلاینت با شاخه‌بندی کامل ممکن است مقدار ناشناخته را خطا بداند.

## 837. API evolution — How do consumer contracts help?

تست قرارداد مصرف‌کننده چه کمکی می‌کند؟

> فرض‌های واقعی مصرف‌کننده را قبل از انتشار روی ارائه‌دهنده اجرا می‌کنند.

## 838. API evolution — Why use a deprecation window?

چرا بازه Deprecation تعریف می‌کنیم؟

> برای مهاجرت، پایش مصرف باقی‌مانده و هماهنگی حذف فرصت می‌دهد.

## 839. API evolution — Where should version translation happen?

ترجمه بین نسخه‌های API کجا انجام شود؟

> در مرز قرارداد تا هسته مجبور به پشتیبانی از چند قالب انتقال نشود.

## 840. Reliability trade-offs — What is graceful degradation?

**Scenario** درگاه پرداخت کند شده ولی کاربران هنوز می‌توانند فهرست کالا را ببینند.

Graceful Degradation چیست؟

> قابلیت کمکی را محدود می‌کنم و بخش‌های مستقل سالم را فعال نگه می‌دارم.

## 841. Reliability trade-offs — What is a bulkhead?

Bulkhead در معماری چیست؟

> بودجهٔ جدا برای منابع هر وابستگی تا اشباع یکی بقیه را متوقف نکند.

## 842. Reliability trade-offs — What is a circuit breaker's half-open state?

حالت Half-Open در Circuit Breaker چیست؟

> پس از وقفه تعداد محدودی تماس آزمایشی مجاز می‌شود تا بهبود سنجیده شود.

## 843. Reliability trade-offs — Why propagate deadlines?

چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟

> هر لایه فقط به اندازهٔ وقت باقی‌مانده کار می‌کند و پس از انصراف تولید بار اضافی نمی‌کند.

## 844. Reliability trade-offs — When is fallback incorrect?

چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟

> وقتی نتیجهٔ جایگزین معنای موفقیت قطعی مثل برداشت انجام‌شده را بدون مدرک القا کند.

---

برای مطالعهٔ بیشتر · [DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) · [Node.js](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer)

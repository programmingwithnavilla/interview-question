# Messaging and Event-Driven Systems

## 001. When should you use event-driven architecture? ★

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

> Event-driven Architecture رو زمانی انتخاب می‌کنم که چند قابلیت مستقل باید به یک اتفاق کسب‌وکار واکنش نشون بدن، بدون اینکه Producer به نحوه اجرا یا نتیجه Consumerها وابسته باشه. Producer اتفاقی مثل OrderPaid رو منتشر می‌کنه و Consumerها هرکدوم مستقل مسئولیت خودشون رو انجام می‌دن. مزیت اصلی این معماری کاهش Temporal Coupling، افزایش Extensibility و امکان Scale مستقل Consumerهاست. در مقابل، باید چالش‌هایی مثل Eventual Consistency، مدیریت خطا، Message Ordering و Idempotency رو از ابتدا طراحی کنیم.

**Example** فرض کن بعد از پرداخت سفارش، انبار، حسابداری، سیستم امتیازدهی و Notification باید عملیات خودشون رو انجام بدن. به‌جای اینکه PaymentService مستقیماً تمام این سرویس‌ها رو فراخوانی کنه، یک Integration Event مثل OrderPaid منتشر می‌کنم و هر سرویس مستقل اون رو مصرف می‌کنه. در این حالت اضافه شدن Consumer جدید نیازی به تغییر PaymentService نداره.

**Follow-up** Event vs Command، Pub/Sub، Outbox، Idempotent Consumer و Saga.

**کلیدواژه‌ها** event driven architecture EDA ایونت درایون پیام رسانی غیرهمزمان

## 002. How do queues, Pub/Sub and event streams differ? ★

فرق Queue با Pub/Sub و Event Stream چیست؟

> تفاوت اصلی Queue، Pub/Sub و Event Stream در مدل مصرف پیام، چرخه عمر پیام و امکان Replay است. در Work Queue چند Consumer برای دریافت Job رقابت می‌کنن و هدف توزیع بار بین Workerهاست. پیام معمولاً بعد از پردازش موفق و ACK از صف حذف می‌شه، اما Retry ممکنه باعث پردازش تکراری بشه. در Pub/Sub یک Event به چند Subscription مستقل منتشر می‌شه تا سرویس‌های مختلف بتونن بدون وابستگی مستقیم به یکدیگر به اون واکنش نشون بدن. در Event Stream پیام‌ها در یک Append-only Log بر اساس سیاست Retention نگهداری می‌شن و مصرف پیام باعث حذف اون‌ها نمی‌شه. هر Consumer Group دارای Offset مستقله و می‌تونه در محدوده تاریخچه موجود، Eventها رو مجدداً پردازش کنه. این الگوها الزاماً از یکدیگر جدا نیستن و انتخاب بین اون‌ها به نیازهای Fan-out، Replay، Ordering، Delivery Guarantee و پیچیدگی عملیاتی بستگی داره.

**Example** برای تولید PDF از Work Queue، برای اطلاع‌رسانی رویداد OrderPaid به سرویس‌های مالی و انبار از Pub/Sub و برای بازسازی Read Model گزارش‌گیری از Event Stream مثل Kafka استفاده می‌کنم. البته این الگوها الزاماً از یکدیگر جدا نیستند و یک Message Broker می‌تواند چند الگو را پشتیبانی کند. در انتخاب نهایی، نیاز به Fan-out، Replay، Ordering، Delivery Guarantee و پیچیدگی عملیاتی را بررسی می‌کنم.

**Follow-up** Queue vs Topic، Consumer Group، Routing، Offset و Replay.

**کلیدواژه‌ها** صف کیو پاب ساب publish subscribe fanout log تاپیک topic

## 003. Kafka or RabbitMQ for a new service? ★

چه زمانی Kafka و چه زمانی RabbitMQ؟

> Kafka و RabbitMQ هر دو Message Broker هستن ولی مدل عملیاتی متفاوتی دارن. Kafka برای Event Stream ماندگار، Throughput بالا، Consumer Groupهای مستقل و Replay مناسب هست. RabbitMQ در مدل Queue و Exchange برای Work Queue، Routing انعطاف‌پذیر و ACK پیام‌ها کاربرد ساده‌ای داره. انتخابم براساس حجم، Ordering، نیاز Replay، Latency و توان عملیاتی تیمه.

**Example** برای تاریخچه سفارش‌هایی که گزارش‌ها باید دوباره ازش ساخته بشن Kafka رو ارزیابی می‌کنم. برای تولید تصویر و PDF، RabbitMQ یا Job Queue می‌تونه نیاز رو با پیچیدگی کمتر پوشش بده.

**Follow-up** Kafka partition/offset، RabbitMQ Exchange/Binding، Retention، Quorum Queue و DLQ.

**کلیدواژه‌ها** کافکا ربیت ام کیو broker مقایسه مسیج بروکر

## 004. What do at-most-once, at-least-once and exactly-once guarantee? ★

سه تضمین تحویل پیام چه تفاوتی دارند؟

> در At-most-once پیام حداکثر یک بار تحویل داده می‌شه، بنابراین احتمال از دست رفتن پیام وجود داره اما تحویل تکراری نداریم. در At-least-once پیام با مکانیزم‌هایی مثل ACK و Retry حداقل یک بار تحویل داده می‌شه، اما ممکنه چند بار دریافت بشه؛ بنابراین Consumer باید برای پردازش تکراری آماده باشه. در Exactly-once هدف اینه که اثر منطقی پردازش هر پیام در یک محدوده مشخص دقیقاً یک بار ثبت بشه، نه اینکه لزوماً کد Consumer فقط یک بار اجرا بشه. دستیابی به این تضمین نیازمند مکانیزم‌هایی مثل Idempotency، Deduplication یا Atomic Transaction است. تضمین Exactly-once در سطح Broker الزاماً به سیستم‌های خارجی منتقل نمی‌شه و برای تضمین End-to-End باید کل مسیر پردازش در نظر گرفته بشه.

**Example** در الگوی Consume-Process-Produce، تراکنش Kafka می‌تونه Offset پیام ورودی و رکوردهای خروجی رو به‌صورت Atomic با هم Commit کنه تا Consumerهای دارای read_committed خروجی پردازش تکراری رو مشاهده نکنن. اما اگر Consumer درخواست برداشت وجه رو به یک سرویس بانکی ارسال کنه و قبل از ثبت نتیجه دچار Crash بشه، پردازش مجدد پیام ممکنه باعث برداشت دوباره بشه. برای جلوگیری از این مشکل، باید از Idempotency Key با پشتیبانی سرویس پرداخت و مکانیزم استعلام و تطبیق نتیجه تراکنش (Reconciliation) استفاده کرد.

**Follow-up** Exactly-once semantics vs Effect-once، commit/ACK، Inbox و Transactional Outbox.

**کلیدواژه‌ها** at most once at least once exactly once delivery semantics تضمین تحویل یک بار

## 005. How do you prevent duplicate events from reducing stock twice? ★

اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟

> در سیستم At-least-once از Idempotent Consumer استفاده می‌کنم. برای هر Event یک eventId پایدار داریم و Consumer ترکیب ConsumerName و eventId رو با Unique Constraint در Inbox ثبت می‌کنه. ثبت Inbox و تغییر موجودی باید در یک Transaction انجام بشن و ACK بعد از Commit ارسال بشه. در Retry اگر Event قبلا پردازش شده بود اثر رو دوباره اعمال نمی‌کنم.

**Example** اگه موجودی کم شده ولی Worker قبل از ACK Crash کنه، Broker پیام رو دوباره می‌فرسته. Unique Constraint روی Inbox اجازه کم کردن دوباره موجودی رو نمی‌ده.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

**Follow-up** Race Condition، اثر خارجی، Retention رکورد Inbox و Duplicate Payload.

**کلیدواژه‌ها** idempotent consumer inbox deduplication duplicate تکراری ایدمپوتنت

## 006. How does the transactional outbox solve the dual-write problem? ★

چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

> Transactional Outbox مشکل Dual Write رو حل می‌کنه. اگر اول DB رو Commit کنیم و بعد Event رو Publish کنیم، Crash بین این دو ممکنه رویداد رو گم کنه. در Outbox تغییر اصلی و رکورد Event رو در یک Transaction می‌نویسیم، بعد یک Relay یا CDC Changes ثبت‌شده رو به Broker می‌رسونه. احتمال انتشار تکراری هنوز وجود داره و Consumer باید Idempotent باشه.

**Example** در ایجاد سفارش، رکورد orders و outbox_events با هم Commit می‌شن. Relay پیام OrderPlaced رو منتشر می‌کنه و بعد از Confirm وضعیت ارسال رو ثبت می‌کنه. ریست شدن Relay پس از Publish ممکنه باعث Retry بشه.

**Follow-up** Inbox، CDC، Publisher Confirm، Event Ordering و مانیتور کردن سن Outbox.

**کلیدواژه‌ها** transactional outbox dual write CDC اوت باکس اتمیک گم شدن پیام

## 007. How do you preserve event order per order ID in Kafka? ★

ترتیب پیام‌های یک سفارش را با چند مصرف‌کننده چطور حفظ کنیم؟

> در Kafka ترتیب پیام‌ها در سطح Partition تضمین می‌شه، نه کل Topic. برای حفظ ترتیب Eventهای هر سفارش، از orderId به‌عنوان Partition Key استفاده می‌کنم تا تمام Eventهای مربوط به یک سفارش وارد یک Partition بشن. Consumerها رو در یک Consumer Group قرار می‌دم تا در هر لحظه هر Partition فقط به یک Consumer اختصاص داشته باشه. داخل Consumer هم پردازش پیام‌های مربوط به یک سفارش رو به‌صورت سری انجام می‌دم، ولی سفارش‌های مختلف می‌تونن به‌صورت موازی پردازش بشن. از اونجایی که Retry، پردازش Async و تغییر تعداد Partitionها ممکنه ترتیب پردازش رو تحت تأثیر قرار بدن، در سطح Business Logic هم از Event Version و Idempotency استفاده می‌کنم تا پیام‌های تکراری یا خارج از ترتیب باعث تغییر اشتباه وضعیت سفارش نشن.

**Example** فرض کن برای یک سفارش دو Event به نام OrderPlaced با Version 1 و OrderPaid با Version 2 داریم. هر دو رو با orderId یکسان منتشر می‌کنم تا وارد یک Partition بشن. اگر پردازش OrderPlaced به خطا بخوره، اجازه نمی‌دم OrderPaid قبل از پردازش موفق Event قبلی وضعیت سفارش رو تغییر بده. همچنین اگر به هر دلیلی Version 2 قبل از Version 1 به مرحله اعمال تغییرات برسه، Consumer اختلاف Version رو تشخیص می‌ده و پردازش اون رو تا اعمال Version قبلی به تعویق می‌اندازه. به این شکل هم ترتیب پردازش در سطح Kafka و هم سازگاری وضعیت سفارش در سطح Business Logic حفظ می‌شه.

**Follow-up** Partition Key، Offset، Rebalance، Ordering per aggregate و Retry topology.

**کلیدواژه‌ها** ordering partition key sequence ترتیب کافکا پارتیشن موازی

## 008. How should retries and dead-letter queues handle a failing message? ★

وقتی پردازش پیام مرتب خطا می‌دهد چه کنیم؟

> اول نوع Failure رو تشخیص می‌دم. Transient Error مثل 503 رو با Retry محدود، Exponential Backoff و Jitter دوباره امتحان می‌کنم. برای Permanent Error مثل Payload ناسازگار یا پایان Retry Budget، پیام رو به Dead Letter Queue می‌فرستم. با Correlation ID، تعداد تلاش و علت شکست رو قابل پیگیری می‌کنم.

**Example** برای درگاه پیامک که موقتاً قطع شده Retry با فاصله انجام می‌دم. اگر شناسه مشتری در Event نامعتبر باشه، تلاش فوری بی‌پایان فایده نداره و DLQ جلوی Block شدن صف رو می‌گیره.

**Follow-up** NACK و requeue، DLX، Poison Message، Retry Budget و Idempotency.

**کلیدواژه‌ها** retry backoff jitter dead letter queue DLQ poison message ریتری خطای صف

## 009. What is the difference between a command, a query and an event?

تفاوت Event و Command و Query چیست؟

> Command بیانگر Intent یا درخواست انجام یک عملیات است که معمولاً با هدف تغییر وضعیت سیستم ارسال می‌شه، یک Logical Handler مسئول رسیدگی به اونه و ممکنه به دلیل Business Rule یا Validation رد بشه. Query درخواست دریافت اطلاعات از سیستمه که نتیجه برمی‌گردونه و طبق قرارداد نباید وضعیت کسب‌وکار رو تغییر بده. Event بیانگر یک Fact یا اتفاقیه که در گذشته رخ داده، تغییرناپذیره و می‌تونه صفر، یک یا چند Consumer مستقل داشته باشه. تفاوت اصلی این سه مفهوم در هدف، معنا و قرارداد تعامل اون‌هاست؛ Command می‌گه چه کاری باید انجام بشه، Query می‌پرسه وضعیت فعلی چیه و Event اعلام می‌کنه چه اتفاقی افتاده. Command و Query معمولاً گیرنده منطقی مشخص دارن، اما Event لزوماً از مصرف‌کنندگان خودش اطلاعی نداره. همچنین Command و Event الزاماً به مدل ارتباطی Synchronous یا Asynchronous خاصی محدود نیستن.

**Example** در فرآیند پرداخت سفارش، PayOrder یک Command برای درخواست پرداخت است که Handler می‌تونه اون رو بر اساس قوانین کسب‌وکار رد کنه. پس از پرداخت موفق، OrderPaid به‌عنوان یک Event منتشر می‌شه تا سرویس‌های مالی، انبار و اطلاع‌رسانی به‌صورت مستقل بهش واکنش نشون بدن. GetOrderStatus یک Query است که وضعیت سفارش رو بدون تغییر وضعیت کسب‌وکار برمی‌گردونه.

**Follow-up** CQRS، Command Handler، Domain Event و Integration Event.

**کلیدواژه‌ها** CQRS دستور رخداد درخواست notification

## 010. How do RabbitMQ consumer acknowledgements and publisher confirms differ?

در RabbitMQ فرق ACK و NACK و Publisher Confirm چیست؟

> در RabbitMQ، Consumer Acknowledgment و Publisher Confirm دو مکانیزم مستقل برای افزایش قابلیت اطمینان در دو سمت متفاوت ارتباط هستن. Publisher Confirm مربوط به ارتباط Producer و Broker هست و مشخص می‌کنه که Broker مسئولیت پیام منتشرشده رو پذیرفته یا نه. دریافت Confirm به این معنی نیست که پیام توسط Consumer پردازش شده یا حتی الزاماً به یک Queue مسیریابی شده. در سمت Consumer، از ACK بعد از پردازش موفق پیام و ثبت پایدار تغییرات استفاده می‌کنم تا Broker پیام رو از وضعیت Unacked خارج کنه. اگر پردازش پیام با خطا مواجه بشه، از NACK استفاده می‌کنم و بسته به نوع خطا تصمیم می‌گیرم که پیام مجدداً وارد Queue بشه یا در صورت تنظیم Dead Letter Exchange به مسیر Dead Letter منتقل بشه. برای جلوگیری از Retry Loop هم تعداد تلاش‌های مجدد رو محدود می‌کنم. نکته مهم اینه که هیچ‌کدوم از این مکانیزم‌ها به‌تنهایی تضمین Exactly-Once Processing یا موفقیت End-to-End منطق تجاری رو نمی‌دن. به همین دلیل در کنار اون‌ها از Idempotency استفاده می‌کنم.

**Example** فرض کن سرویس Payment یک Event به نام OrderPaid منتشر می‌کنه. با دریافت Publisher Confirm مطمئن می‌شم که RabbitMQ مسئولیت پیام رو پذیرفته، اما هنوز نمی‌دونم سرویس Order اون رو پردازش کرده یا نه. در سمت Consumer، ابتدا وضعیت سفارش رو در دیتابیس تغییر می‌دم و بعد از Commit موفق Transaction، پیام رو ACK می‌کنم. اگر دیتابیس موقتاً در دسترس نباشه، پیام رو NACK می‌کنم و وارد مسیر Retry کنترل‌شده می‌کنم. اگر Consumer بعد از Commit دیتابیس ولی قبل از ارسال ACK دچار Crash بشه، پیام مجدداً تحویل داده می‌شه و با بررسی EventId از اعمال دوباره تغییرات جلوگیری می‌کنم.

**Follow-up** mandatory و basic.return، Manual ACK، NACK، Durable Queue و Persistent Message.

**کلیدواژه‌ها** acknowledgment acknowledgement reject requeue تایید تحویل

## 011. How do RabbitMQ exchanges route messages?

Exchange در RabbitMQ چه نقشی دارد؟

> Exchange در RabbitMQ مسئول Routing پیام‌ها بین Producer و Queueهاست. Producer پیام رو به Exchange منتشر می‌کنه و Exchange براساس نوع خودش و Bindingهای تعریف‌شده مشخص می‌کنه که پیام به کدوم Queue یا Queueها منتقل بشه. در Direct Exchange تطابق دقیق Routing Key انجام می‌شه، در Topic Exchange مسیریابی براساس Pattern هست، در Fanout Exchange پیام بدون توجه به Routing Key به تمام صف‌های متصل ارسال می‌شه و در Headers Exchange مسیریابی براساس Headerهای پیام انجام می‌شه. انتخاب نوع Exchange رو براساس نیازمندی سیستم انجام می‌دم تا Producer وابستگی مستقیمی به Queueها و Consumerها نداشته باشه. نکته مهم اینه که Exchange مسئول مسیریابی پیامه، نه ذخیره‌سازی یا پردازش اون. اگر پیام با هیچ Binding مطابقت نداشته باشه، ممکنه بدون اینکه Producer متوجه بشه حذف بشه. برای مدیریت این وضعیت از قابلیت mandatory و Returned Message یا Alternate Exchange استفاده می‌کنم.

**Example** فرض کن در یک سیستم فروشگاهی، سرویس Order رویداد ایجاد سفارش رو با Routing Key برابر order.created به یک Topic Exchange منتشر می‌کنه. صف Accounting با Binding Key برابر order.# به Exchange متصل شده تا تمام رویدادهای مربوط به سفارش رو دریافت کنه، ولی صف Inventory با Binding Key برابر order.created فقط رویداد ایجاد سفارش رو دریافت می‌کنه. در این شرایط هر دو صف یک نسخه از پیام رو دریافت می‌کنن و Consumerهای اون‌ها به‌صورت مستقل پیام رو پردازش می‌کنن. اگر در آینده سرویس Notification هم به این رویداد نیاز داشته باشه، می‌تونم یک Queue و Binding جدید تعریف کنم، بدون اینکه نیازی به تغییر کد Producer داشته باشم.

**Follow-up** Binding Key، Routing Key، Mandatory، Alternate Exchange و Queue vs Exchange.

**کلیدواژه‌ها** binding routing key direct topic fanout headers اکسچنج

## 012. How do Kafka consumer groups and offsets work?

Consumer Group و Offset در Kafka چه هستند؟

> Consumer Group در Kafka یک مصرف‌کننده منطقی رو به چند عضو تقسیم می‌کنه. در گروه معمولی هر Partition به حداکثر یک عضو واگذار می‌شه و اعضای گروه می‌تونن Partitionهای مختلف رو موازی بخونن. Offset ثبت‌شده مشخص می‌کنه بعد از Restart از کجا ادامه بدن. گروه‌های متفاوت Offset مستقل دارن.

**Example** با شش Partition و چهار Consumer در یک Group، کار بین چهار عضو تقسیم می‌شه. سرویس گزارش با group.id جدا می‌تونه همان Eventها رو بدون رقابت با سرویس انبار بخونه.

**Follow-up** Partition assignment، Rebalance، Offset Commit، Consumer Lag و max.poll.interval.ms.

**کلیدواژه‌ها** lag rebalance commit گروه مصرف کننده آفست

## 013. What if producers outpace consumers?

اگر نرخ ورود پیام بیشتر از مصرف باشد چه می‌کنید؟

> وقتی Queue رشد می‌کنه، ابتدا Arrival Rate، Processing Rate و سن قدیمی‌ترین پیام رو بررسی می‌کنم تا گلوگاه معلوم بشه. اگر Worker ظرفیت کم داره Scale می‌کنم. اگر DB یا API مقصد اشباع شده، افزایش Worker مشکل رو شدیدتر می‌کنه. در این حالت Concurrency، Backpressure و Admission Control لازم هست.

**Example** ورودی ۱۲۰ پیام بر ثانیه و خروجی ۱۰۰ هست، پس هر دقیقه ۱۲۰۰ پیام اضافه می‌شه. اضافه کردن Worker فقط وقتی مؤثره که سرویس مقصد ظرفیت پردازش بیشتر داشته باشه.

**Follow-up** Consumer Lag، Queue Depth، Oldest Message Age، Prefetch و Autoscaling.

**کلیدواژه‌ها** backpressure lag prefetch flow control backlog فشار معکوس انباشت

## 014. How does a saga coordinate a distributed transaction?

Saga برای تراکنش چند سرویس چگونه کار می‌کند؟

> Saga برای هماهنگی یک Business Transaction بین چند سرویس مستقل استفاده می‌شه. هر سرویس Local Transaction خودش رو انجام می‌ده. اگر مرحله‌ای شکست قطعی بخوره، Compensating Action مراحل قبلی رو طبق قواعد دامنه جبران می‌کنه. می‌شه با Orchestration یا Choreography اون رو پیاده کرد.

**Example** برای سفارش اول کالا رزرو می‌شه، بعد Payment Processing انجام می‌شه و در نهایت ارسال شروع می‌شه. اگر پرداخت قطعا رد شد، رزرو با یک عملیات Idempotent آزاد می‌شه.

**Follow-up** Compensation failure، Unknown payment outcome، Outbox و Idempotency.

**کلیدواژه‌ها** distributed transaction orchestration choreography جبران ساگا

## 015. How do you evolve an event schema without breaking consumers?

چگونه قرارداد پیام را بدون شکستن مصرف‌کننده عوض کنیم؟

> Event Contract باید طوری تغییر کنه که Consumerهای موجود از کار نیفتن. افزودن فیلد Optional با رفتار پیش‌فرض اغلب تغییر سازگار هست. حذف فیلد لازم یا تغییر معنی یک مقدار ممکنه Breaking Change باشه و نیاز به Version جدید داشته باشه. قبل از انتشار Contract Test با نمونه پیام‌های قدیمی و جدید می‌گیرم.

**Example** اگر amount قبلا ریال بوده، تبدیلش به تومان با همون نام حتی اگه Type همچنان number باشه Breaking Change معناییه. فیلد currency و نسخه قرارداد رو جدا مشخص می‌کنم.

**Follow-up** Backward/Forward Compatibility، Schema Registry، Consumer-driven contract و Replay.

**کلیدواژه‌ها** schema evolution versioning backward compatibility contract آورو avro

## 016. How do you trace a missing or delayed message?

چگونه پیام گم‌شده یا کند را ردیابی می‌کنید؟

> برای Trace کردن پیام، eventId، correlationId و در صورت نیاز causationId رو روی مسیر انتشار و مصرف نگه می‌دارم. با این Metadata می‌تونم مشخص کنم مسئله در DB Outbox، Broker Routing، Consumer Retry یا ثبت اثر در مقصد ایجاد شده. مهمه لاگ هر مرحله وضعیت واقعی رو با شناسه مشترک نشون بده.

**Example** برای سفارش ۴۲ پرداخت ثبت شده ولی رسید نرسیده. اول Outbox رو با eventId پیدا می‌کنم، بعد Confirm و مسیر Queue رو بررسی می‌کنم و وضعیت Consumer یا DLQ رو دنبال می‌کنم.

**Follow-up** Distributed Tracing، Consumer Lag، DLQ، Sensitive data و Correlation.

**کلیدواژه‌ها** correlation id trace id observability tracing مانیتورینگ صف

## 017. How does event sourcing differ from publishing events?

فرق Event Sourcing با انتشار رویداد چیست؟

> در Event Sourcing، Event Store شامل تاریخچه رویدادهاست و Source of Truth وضعیت دامنه محسوب می‌شه. وضعیت فعلی رو با Replay رویدادهای Aggregate بازسازی می‌کنیم. انتشار رویداد به‌تنهایی Event Sourcing نیست، چون ممکنه جدول وضعیت فعلی همچنان مرجع اصلی سیستم باشه.

**Example** برای دفتر مالی، به‌جای بازنویسی مطلق مانده، رخدادهای Deposit و Withdrawal رو ذخیره می‌کنم و مانده از اون‌ها حاصل می‌شه. Snapshot می‌تونه زمان بازسازی رو کم کنه.

**Follow-up** Append-only، Optimistic Concurrency، Projection، Snapshot و Side Effect during Replay.

**کلیدواژه‌ها** event store projection snapshot replay ایونت سورسینگ

## 018. Can Redis Pub/Sub guarantee delivery after a disconnect?

Redis Pub/Sub برای تحویل مطمئن کافی است؟

> Redis Pub/Sub برای اعلان لحظه‌ای به Subscriberهای آنلاین مناسب هست و تاریخچه قابل Replay یا ACK مصرف‌کننده فراهم نمی‌کنه. اگه Consumer قطع باشه، پیام منتشرشده رو از دست می‌ده. برای پردازش قابل بازیابی به Redis Streams یا Broker ماندگار همراه قرارداد تحویل و Idempotency نیاز داریم.

**Example** برای اعلان حضور آنلاین، از دست رفتن پیام ممکنه قابل قبول باشه. برای ثبت فاکتور بعد از پرداخت، Stream یا Queue ماندگار انتخاب می‌کنم و بعد از Commit اثر، پیام رو تأیید می‌کنم.

**Follow-up** Redis Streams، Consumer Group، XPENDING، XACK و Retention.

**کلیدواژه‌ها** streams XACK pending offline مشترک قطع اتصال

## 152. How do you handle duplicate and out-of-order Amazon S3 events?

پیام‌های S3 تکراری و خارج از ترتیب می‌رسند. کدام نسخه را پردازش کنیم؟

> برای هر کلید شیء آخرین sequencer پذیرفته‌شده رو نگه می‌دارم. رویداد تازه رو با شرط اتمیک روی همان کلید می‌پذیرم و تکراری یا قدیمی رو کنار می‌ذارم. sequencer دو کلید مختلف قابل مقایسه نیست. برای مقایسه hexadecimal sequencer با طول متفاوت، مقدار کوتاه‌تر را از چپ با صفر هم‌طول می‌کنم. Update وضعیت و ثبت نسخه پذیرفته‌شده باید شرطی باشد تا Race بین دو Consumer موجب بازگشت وضعیت نشود.

**Example** در نمونهٔ فنی AWS برای پردازش فایل از DynamoDB برای نگهداری وضعیت استفاده شده است. فرض کن نسخهٔ تازهٔ عکس پیش از نسخهٔ قدیمی تمام شود. خروجی رو نسخه‌دار می‌نویسم و فقط اگر نسخه هنوز جاری بود اشاره‌گر عکس اصلی رو عوض می‌کنم. برای خرابی بین پذیرش و پایان هم وضعیت در حال پردازش و مهلت بازیابی می‌ذارم.

**Follow-up questions** #005 اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟ · #006 چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

**کلیدواژه‌ها** duplicate out of order S3 sequencer dynamodb ترتیب پیام تکراری

## 155. Kafka partitions — Why use an order ID as the key?

**Scenario** یک تاپیک ۱۲ پارتیشن دارد. اگر بار بین ۴ مصرف‌کننده یکسان تقسیم شود، به هر عضو ۳ پارتیشن می‌رسد.

چرا در Kafka شناسه سفارش را به‌عنوان Key پیام می‌گذاریم؟

> اگر دو سفارش مستقل باشن، معطل ماندن یکی نباید جلوی دیگری رو بگیرد. با کلید orderId و Partitioning ثابت، تغییرات یک سفارش کنار هم می‌مونن و سفارش‌های مختلف می‌تونن موازی پردازش شوند. این کار ترتیب را فقط داخل یک Partition حفظ می‌کند و Consumer هم نباید پردازش همان سفارش را خارج از ترتیب انجام دهد. توزیع واقعی Key و Hot Orderها را اندازه می‌گیرم.

**Example** OrderCreated و OrderPaid با orderId=42 وارد همان Partition می‌شوند.

**Follow-up questions** #156 آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟ · #157 اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟

## 156. Kafka partitions — Can one hot key slow the whole group?

آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟

> بله. پارتیشن داغ عقب می‌مونه. نرخ و lag رو جداگانه برای هر پارتیشن می‌سنجم. چون یک Partition در هر لحظه فقط به یک عضو گروه اختصاص دارد، افزایش Consumer همواره مشکل Hot Key را حل نمی‌کند. در صورت امکان تفکیک Key یا کاهش هزینه هر پیام لازم است.

**Example** Partition 3 با Lag زیاد و سایر Partitionها با Lag صفر نشانه توزیع نامتوازن است.

**Follow-up questions** #155 چرا در Kafka شناسه سفارش را به‌عنوان Key پیام می‌گذاریم؟ · #157 اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟

## 157. Kafka partitions — Will doubling partitions move existing records?

اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟

> رکورد قبلی جابه‌جا نمی‌شه ولی نگاشت کلید تازه ممکنه تغییر کند. برای ترتیب سخت مهاجرت کنترل‌شده لازم است. افزودن Partition ظرفیت آینده را تغییر می‌دهد اما تضمین نمی‌کند پیام‌های قدیم و جدید یک Key در همان Partition باشند. برای Ordering سخت، Drain و Cutover یا Topic جدید طراحی می‌کنم.

**Example** orderId=42 ممکن است قبل از تغییر به Partition 1 و بعد از آن به Partition 5 برود.

**Follow-up questions** #156 آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟ · #158 چند Consumer در یک گروه می‌توانند موازی کار کنند؟

## 158. Kafka partitions — How many consumers can work in parallel?

چند Consumer در یک گروه می‌توانند موازی کار کنند؟

> در گروه معمولی حداکثر به تعداد Partitionهای تخصیص‌یافته عضو فعال داریم. افزودن Consumer بیش از Partitionهای گروه باعث می‌شود برخی اعضا بدون Assignment بمانند. موازی‌سازی داخل هر Partition هم باید با Offset و Ordering هماهنگ شود.

**Example** با 6 Partition و 10 Consumer، حداکثر 6 عضو گروه Assignment دارند.

**Follow-up questions** #157 اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟ · #156 آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟

## 159. Kafka replication — What does the leader do?

**Scenario** با ضریب تکثیر ۳، حداقل ISR برابر ۲ و acks=all، خروج دو عضو از ISR نوشتن رو متوقف می‌کنه.

Leader پارتیشن Kafka چه کاری انجام می‌دهد؟

> نوشتن پارتیشن رو می‌پذیرد و followerها لاگ رو از آن کپی می‌کنن. Leader برای هر Partition مسیر اصلی Append و هماهنگی Replication است. در خرابی، Leader جدید از Replica مناسب انتخاب می‌شود؛ Client باید توپولوژی جدید را کشف کند.

**Example** Producer به Leader پارتیشن 2 می‌نویسد و followerها رکورد آن را Fetch می‌کنند.

**Follow-up questions** #162 چرا unclean leader election را غیرفعال می‌کنیم؟ · #160 ISR در Kafka چیست؟

## 160. Kafka replication — What is the ISR?

ISR در Kafka چیست؟

> مجموعهٔ replicaهای همگام با رهبر است. عضویت با عقب‌ماندگی تغییر می‌کنه. ISR یعنی Replicaهایی که بر اساس معیار Replication Lag در محدوده همگامی Leader هستند. کوچک شدن آن روی acks=all و ظرفیت تحمل خرابی اثر دارد و باید پایش شود.

**Example** از سه Replica اگر یکی عقب بماند، ممکن است ISR به دو عضو کاهش یابد.

**Follow-up questions** #159 Leader پارتیشن Kafka چه کاری انجام می‌دهد؟ · #161 آیا acks=all یعنی تمام Replicaهای تعریف‌شده باید تأیید کنند؟

## 161. Kafka replication — Does acks=all mean every configured replica?

آیا acks=all یعنی تمام Replicaهای تعریف‌شده باید تأیید کنند؟

> در acks=all همهٔ اعضای فعلی ISR باید تأیید کنند. اگر از سه کپی فقط دو عضو همگام مانده باشن و حداقل دو باشه، تأیید همین دو کافیه. min.insync.replicas کف ISR لازم برای پذیرفتن Write با acks=all را تعیین می‌کند. اگر ISR از این کف کمتر شود، خطای Write را مدیریت می‌کنم؛ acks=all به‌تنهایی تضمین نبود ازدست‌رفتن در همه مدل شکست نیست.

**Example** RF=3 و minISR=2 با دو عضو ISR مجاز است؛ با یک عضو باید ارسال شکست بخورد.

**Follow-up questions** #160 ISR در Kafka چیست؟ · #162 چرا unclean leader election را غیرفعال می‌کنیم؟

## 162. Kafka replication — Why disable unclean leader election?

چرا unclean leader election را غیرفعال می‌کنیم؟

> انتخاب کپی عقب‌مانده می‌تونه پیام تأییدشده رو از بین ببرد. برای دفترکل توقف موقت امن‌تر است. Unclean Election ممکن است Replica خارج از ISR را Leader کند و لاگ تأییدشده از بین برود. انتخاب میان Available بودن موقت و دوام داده به Invariant کسب‌وکار بستگی دارد.

**Example** اگر تنها Replica عقب‌مانده سالم است، برای سفارش حساس تا بازیابی Replica همگام Write را محدود می‌کنم.

**Follow-up questions** #159 Leader پارتیشن Kafka چه کاری انجام می‌دهد؟ · #161 آیا acks=all یعنی تمام Replicaهای تعریف‌شده باید تأیید کنند؟

## 163. Offset management — When is auto commit risky?

**Scenario** پردازش رکوردهای ۴۰ و ۴۲ تمام شده ولی ۴۱ هنوز معوق است. offset امن برای ادامه ۴۱ است.

Auto commit کردن offset چه زمانی خطرناک است؟

> Auto Commit زمانی خطرناکه که Offset قبل از تکمیل موفق پردازش پیام و ثبت پایدار نتیجه اون Commit بشه. این مشکل به‌خصوص زمانی پیش میاد که پردازش پیام‌ها به‌صورت Async انجام می‌شه. اگر Consumer بعد از Commit شدن Offset ولی قبل از تکمیل پردازش Crash کنه، بعد از Restart یا Rebalance، مصرف‌کننده از Offset ثبت‌شده ادامه می‌ده و پیام پردازش‌نشده از دست می‌ره. برای جلوگیری از این مشکل، Auto Commit رو غیرفعال می‌کنم و Offset رو بعد از پردازش موفق پیام و ثبت پایدار Side Effectها به‌صورت Manual Commit می‌کنم. البته چون ممکنه پردازش موفق باشه ولی Consumer قبل از Commit کردن Offset دچار Crash بشه، پردازش رو به‌صورت Idempotent طراحی می‌کنم تا دریافت مجدد پیام باعث اثر تکراری نشه. در پردازش موازی هم فقط تا آخرین Offset متوالی که با موفقیت پردازش شده Commit می‌کنم.

**Example** فرض کن Consumer رویداد OrderPaid رو دریافت می‌کنه و باید وضعیت سفارش رو در دیتابیس به Paid تغییر بده. اگر Auto Commit قبل از ثبت تغییرات در دیتابیس انجام بشه و Consumer در همین فاصله Crash کنه، بعد از Restart اون پیام دوباره دریافت نمی‌شه و وضعیت سفارش اشتباه باقی می‌مونه. برای جلوگیری از این اتفاق، ابتدا تغییرات دیتابیس رو با موفقیت ثبت می‌کنم و بعد Offset رو Commit می‌کنم. اگر Consumer بین این دو مرحله Crash کنه، پیام دوباره دریافت می‌شه، اما با بررسی EventId و پیاده‌سازی Idempotency از اعمال مجدد تغییرات جلوگیری می‌کنم. به این شکل At-Least-Once Processing رو با کنترل اثر پیام‌های تکراری پیاده‌سازی می‌کنم.

**Follow-up questions** #164 Consumer باید کدام Offset را commit کند؟ · #165 تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟

## 164. Offset management — Which offset should a consumer commit?

Consumer باید کدام Offset را commit کند؟

> در Kafka مقداری که به‌عنوان Offset ثبت می‌کنیم، Offset پیام بعدی برای خواندن هست، نه آخرین پیام پردازش‌شده. وقتی پردازش پیام‌ها به‌صورت موازی انجام می‌شه، ترتیب اتمام پردازش لزوماً با ترتیب دریافت پیام‌ها یکی نیست. به همین دلیل برای هر Partition، وضعیت پردازش Offsetها رو نگه می‌دارم و فقط Offset بعد از آخرین رکوردی رو Commit می‌کنم که تا اون نقطه تمام پیام‌ها با موفقیت پردازش شده باشن. اگر بین Offsetهای پردازش‌شده شکافی وجود داشته باشه، Commit رو از اون نقطه جلوتر نمی‌برم. این کار از دست رفتن پیام‌های پردازش‌نشده در زمان Crash یا Rebalance جلوگیری می‌کنه.

**Example** فرض کن رکوردهای 40، 41 و 42 از یک Partition دریافت شدن. پردازش رکوردهای 40 و 42 با موفقیت تموم شده، ولی رکورد 41 هنوز در حال پردازشه. در این شرایط Offset 41 رو Commit می‌کنم، نه 43. اگر Consumer دچار Crash بشه، پردازش از رکورد 41 ادامه پیدا می‌کنه و رکورد 42 هم مجدداً دریافت می‌شه که با Idempotency اثر تکراری اون رو کنترل می‌کنم. به‌محض اینکه پردازش رکورد 41 هم با موفقیت تموم بشه، می‌تونم Offset 43 رو Commit کنم، چون دیگه هیچ شکافی در ترتیب پردازش وجود نداره.

**Follow-up questions** #163 Auto commit کردن offset چه زمانی خطرناک است؟ · #165 تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟

## 165. Offset management — What does earliest reset change?

تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟

> تنظیم auto.offset.reset روی earliest در Kafka مشخص می‌کنه که اگر Consumer Group برای یک Partition هیچ Offset معتبری نداشته باشه، مصرف پیام‌ها از قدیمی‌ترین رکورد موجود در اون Partition شروع بشه. این حالت معمولاً زمانی اتفاق می‌افته که یک Consumer Group جدید ایجاد شده باشه یا Offset ثبت‌شده به دلیل Retention دیگه معتبر نباشه. نکته مهم اینه که اگر Consumer Group از قبل Offset معتبر داشته باشه، تغییر این تنظیم به earliest باعث پردازش مجدد پیام‌های قبلی نمی‌شه و Consumer از همون Offset ثبت‌شده ادامه می‌ده. اگر هدفم Replay کردن Eventهای قبلی باشه، از یک Consumer Group جدید یا Reset کردن صریح Offsetهای گروه فعلی استفاده می‌کنم. همچنین در نظر می‌گیرم که earliest فقط به قدیمی‌ترین پیام موجود دسترسی داره، نه پیام‌هایی که قبلاً به دلیل Retention حذف شدن.

**Example** فرض کن یک Topic شامل پیام‌هایی با Offset 100 تا 500 هست و Consumer Group فعلی Offset 400 رو Commit کرده. اگر auto.offset.reset رو روی earliest قرار بدم، Consumer همچنان از Offset 400 ادامه می‌ده. اما اگر یک Consumer Group جدید بدون Offset ثبت‌شده ایجاد کنم، پردازش از Offset 100 شروع می‌شه. اگر هدفم بازسازی وضعیت سفارش‌ها از طریق Replay کردن Eventها باشه، علاوه بر مدیریت Offset، مطمئن می‌شم که پردازش مجدد پیام‌ها باعث ایجاد Side Effect ناخواسته مثل پرداخت مجدد یا ارسال دوباره Notification نشه.

**Follow-up questions** #164 Consumer باید کدام Offset را commit کند؟ · #166 چطور رویدادهای دیروز را بدون ایجاد اثر تکراری دوباره پردازش کنیم؟

## 166. Offset management — How do you replay yesterday's events safely?

چطور رویدادهای دیروز را بدون ایجاد اثر تکراری دوباره پردازش کنیم؟

> برای Replay کردن Eventها ابتدا بررسی می‌کنم که Message Broker امکان خواندن مجدد پیام‌های مصرف‌شده رو داره یا باید از Event Store یا Event Archive استفاده کنم. بعد بازه زمانی موردنظر رو مشخص می‌کنم و پردازش مجدد رو در یک مسیر مستقل انجام می‌دم تا روی Consumerهای اصلی تأثیر نذاره. بسته به هدف Replay، Side Effectهایی مثل ارسال Notification، پرداخت و فراخوانی سرویس‌های خارجی رو غیرفعال یا کنترل می‌کنم. همچنین از Idempotency و Event Version استفاده می‌کنم تا پردازش مجدد باعث ایجاد داده تکراری یا بازگشت وضعیت سیستم به یک State قدیمی نشه. اگر هدف بازسازی داده‌ها باشه، ترجیح می‌دم ابتدا نتیجه رو در یک Storage جداگانه ایجاد و اعتبارسنجی کنم.

**Example** فرض کن به دلیل وجود یک Bug در محاسبه مبلغ سفارش‌ها، نیاز داریم Eventهای دیروز رو دوباره پردازش کنیم. اگر Broker از Replay پشتیبانی کنه، پیام‌های بازه زمانی دیروز رو از طریق یک Consumer مستقل می‌خونم؛ در غیر این صورت از Event Archive استفاده می‌کنم. محاسبات رو با نسخه اصلاح‌شده Business Logic انجام می‌دم، ولی عملیات‌هایی مثل برداشت وجه و ارسال پیامک رو غیرفعال می‌کنم. بعد نتایج رو اعتبارسنجی می‌کنم و تغییرات لازم رو به‌شکل کنترل‌شده روی داده‌های اصلی اعمال می‌کنم. به این شکل بدون ایجاد اختلال در جریان اصلی پردازش یا تکرار Side Effectها، داده‌های اشتباه رو اصلاح می‌کنم.

**Follow-up questions** #165 تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟ · #164 Consumer باید کدام Offset را commit کند؟

## 167. Kafka transactions — What does producer idempotence cover?

**Scenario** پردازشگر از orders می‌خواند و هم خروجی sales و هم offset ورودی رو در یک تراکنش Kafka ثبت می‌کنه.

Idempotence در Producer کافکا چه چیزی را تضمین می‌کند؟

> ارسال دوبارهٔ داخلی همان رکورد رو با شناسهٔ تولیدکننده و توالی کنترل می‌کنه. دو فراخوانی مستقل برنامه هنوز دو رکوردند. Idempotent Producer تکرار ناشی از Retry پروتکل را در محدوده Producer Session و Partition کنترل می‌کند. برای Duplicate تجاری هنوز Event ID و Dedup مقصد لازم است.

**Example** دو بار queue/send کردن OrderPaid توسط خود Application دو Event مستقل محسوب می‌شوند.

**Follow-up questions** #168 تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟ · #169 چرا transactional.id ثابت انتخاب می‌کنیم؟

## 168. Kafka transactions — What does read_committed filter?

تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟

> با read_committed پیام‌های تراکنش لغوشده به برنامه تحویل داده نمی‌شن. اگر یک تراکنش هنوز باز باشه، خواندن تا آخرین مرز پایدار جلو می‌رود. رکوردهای لاگ سر جای خودشان هستن. Consumer با این Isolation فقط داده Commit‌شده یا پیام‌های غیرتراکنشی را تحویل می‌دهد؛ تراکنش باز می‌تواند مرز قابل خواندن و Lag را تحت تأثیر بگذارد. اثر خارجی همچنان مستقل است.

**Example** تراکنشی که دو Event نوشته و Abort شده، در read_committed به Handler نمی‌رسد.

**Follow-up questions** #167 Idempotence در Producer کافکا چه چیزی را تضمین می‌کند؟ · #169 چرا transactional.id ثابت انتخاب می‌کنیم؟

## 169. Kafka transactions — Why use a stable transactional ID?

چرا transactional.id ثابت انتخاب می‌کنیم؟

> نسخهٔ جدید تولیدکننده می‌تونه نمونهٔ قدیمی همان هویت منطقی رو از ادامهٔ نوشتن منع کند. transactional.id برای هویت منطقی پایدار Producer استفاده می‌شود و Epoch جدید نمونه قبلی را Fence می‌کند. دو Producer همزمان نباید بدون قصد همین شناسه را داشته باشند.

**Example** بعد از Restart Worker، نمونه جدید transactional.id=orders-relay-1 نمونه قبلی را از Write بازمی‌دارد.

**Follow-up questions** #168 تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟ · #170 آیا ارسال ایمیل می‌تواند جزو تراکنش Kafka باشد؟

## 170. Kafka transactions — Can a Kafka transaction include an email?

آیا ارسال ایمیل می‌تواند جزو تراکنش Kafka باشد؟

> خیر. درخواست ارسال رو ماندگار می‌کنم و اثر واقعی رو با کلید یکتا و وضعیت ارائه‌دهنده تطبیق می‌دم. Kafka Transaction مرز Broker و رکوردهای Kafka را پوشش می‌دهد و ارسال ایمیل یا پرداخت خارجی را اتمیک نمی‌کند. اثر بیرونی باید با قرارداد Idempotency، وضعیت Pending و Reconciliation مدیریت شود.

**Example** Job ایمیل را در Topic ثبت می‌کنم، پس از ارسال نتیجه را با deliveryId ذخیره می‌کنم.

**Follow-up questions** #169 چرا transactional.id ثابت انتخاب می‌کنیم؟ · #168 تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟

## 171. Kafka retention — How does log compaction work?

**Scenario** لاگ تغییر آدرس یک مشتری پنج نسخه دارد. برای بازسازی وضعیت فعلی آخرین مقدار کافیه، برای حسابرسی همهٔ نسخه‌ها لازم‌اند.

Log Compaction در Kafka چطور کار می‌کند؟

> نسخه‌های قدیمی هر کلید رو در پس‌زمینه حذف می‌کنه. حذف فوری و وجود فقط یک نسخه تضمین نیست. Compaction حداقل آخرین وضعیت هر Key را برای بازسازی State نگه می‌دارد و بسته به تنظیمات و Cleaner نسخه‌های قدیمی تدریجی حذف می‌شوند. این مدل جای تاریخچه کامل Audit نیست.

**Example** در topic قیمت، چند تغییر price:42 ممکن است مدتی همزمان وجود داشته باشند.

**Follow-up questions** #172 پیام Tombstone در Kafka چیست؟ · #173 آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟

## 172. Kafka retention — What is a tombstone?

پیام Tombstone در Kafka چیست؟

> رکورد کلیددار با مقدار null در لاگ فشرده علامت حذف کلید است. Tombstone در Topic فشرده، حذف منطقی Key را بیان می‌کند و خود Marker نیز پس از دوره نگهداری مربوط قابل پاک شدن است. Consumer بازسازی‌کننده باید آن را اعمال کند.

**Example** رکورد key=42,value=null باعث حذف محصول 42 از Projection می‌شود.

**Follow-up questions** #171 Log Compaction در Kafka چطور کار می‌کند؟ · #173 آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟

## 173. Kafka retention — Can an offline consumer lose history?

آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟

> بله. انقضای segment منتظر خواندن همهٔ گروه‌ها نمی‌مونه. زمان نگهداری رو با بدترین زمان بازیابی تطبیق می‌دم. Retention مستقل از Offset گروه است. اگر Offset قدیمی از محدوده موجود خارج شود، سیاست auto.offset.reset یا خطا تعیین می‌کند از کجا ادامه بدهد؛ برای Replay واقعی تاریخچه لازم را آرشیو می‌کنم.

**Example** Consumer دو هفته قطع و Retention هفت روزه است؛ برخی Eventهای اولیه دیگر قابل خواندن نیستند.

**Follow-up questions** #172 پیام Tombstone در Kafka چیست؟ · #174 چطور فضای دیسک موردنیاز یک Topic را حساب کنیم؟

## 174. Kafka retention — How much disk does a topic need?

چطور فضای دیسک موردنیاز یک Topic را حساب کنیم؟

> نرخ بایت ذخیره‌شده رو در زمان نگهداری و ضریب تکثیر ضرب می‌کنم و برای جهش و بازتکثیر فضا می‌ذارم. برای برآورد، نرخ فشرده‌شده واقعی، Retention، Replication Factor، Segment سربار و ظرفیت آزاد هنگام Reassignment را می‌سنجم. عدد نهایی را با نرخ Peak و Disk Usage اعتبارسنجی می‌کنم.

**Example** نرخ 10MB/s با 24 ساعت و RF=3 تقریباً 2.59TB داده تکثیرشده پیش از سربار است.

**Follow-up questions** #173 آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟ · #172 پیام Tombstone در Kafka چیست؟

## 175. Consumer rebalancing — Why does max.poll.interval.ms matter?

**Scenario** پردازش فایل ۱۲ دقیقه طول می‌کشد و مصرف‌کننده در این مدت poll نمی‌زند. همان فایل روی عضو دیگری شروع می‌شه.

پراپرتی max.poll.interval.ms در Kafka چه کاربردی دارد؟

> پراپرتی max.poll.interval.ms در Kafka حداکثر فاصله زمانی مجاز بین دو فراخوانی متوالی poll رو مشخص می‌کنه. اگر Consumer در این بازه زمانی دوباره poll نکنه، Kafka فرض می‌کنه که Consumer دیگه پیشرفتی در پردازش پیام‌ها نداره و ممکنه با انجام Rebalance، پارتیشن‌های اون رو به Consumerهای دیگه واگذار کنه. این اتفاق حتی زمانی که Consumer همچنان Heartbeat ارسال می‌کنه هم ممکنه رخ بده. برخلاف session.timeout.ms که برای تشخیص در دسترس بودن Consumer استفاده می‌شه، max.poll.interval.ms برای تشخیص پیشرفت Consumer در چرخه مصرف پیام‌هاست. برای مدیریت این موضوع، ابتدا زمان پردازش پیام‌ها رو بررسی می‌کنم و با تنظیم max.poll.records تعداد پیام‌های دریافتی در هر poll رو کنترل می‌کنم. اگر پردازش ذاتاً زمان‌بر باشه، متناسب با زمان پردازش مقدار max.poll.interval.ms رو افزایش می‌دم یا پردازش رو از Poll Loop جدا می‌کنم، البته با در نظر گرفتن Backpressure، مدیریت Offset و ترتیب پردازش پیام‌ها.

**Example** فرض کن به دلیل وجود یک Bug در محاسبه مبلغ سفارش‌ها، نیاز داریم Eventهای دیروز رو دوباره پردازش کنیم. اگر Broker از Replay پشتیبانی کنه، پیام‌های بازه زمانی دیروز رو از طریق یک Consumer مستقل می‌خونم؛ در غیر این صورت از Event Archive استفاده می‌کنم. محاسبات رو با نسخه اصلاح‌شده Business Logic انجام می‌دم، ولی عملیات‌هایی مثل برداشت وجه و ارسال پیامک رو غیرفعال می‌کنم. بعد نتایج رو اعتبارسنجی می‌کنم و تغییرات لازم رو به‌شکل کنترل‌شده روی داده‌های اصلی اعمال می‌کنم. به این شکل بدون ایجاد اختلال در جریان اصلی پردازش یا تکرار Side Effectها، داده‌های اشتباه رو اصلاح می‌کنم.

**Follow-up questions** #176 هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟ · #177 چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟

## 176. Consumer rebalancing — How do you handle revoked partitions?

هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟

> قبل از واگذاری پارتیشن، گرفتن کار تازه رو متوقف می‌کنم. تا جایی که فرصت هست کارهای قبلی رو تمام می‌کنم و فقط تا اولین رکورد ناتمام جلو می‌روم. در Callback واگذاری، Fetch جدید را برای Partition متوقف، کار In-flight را Drain یا لغو و Offset پیوسته موفق را ثبت می‌کنم. پس از از دست دادن مالکیت نباید نتیجه قدیمی را بدون Idempotency اعمال کنم.

**Example** اگر Offset 42 هنوز ناتمام است، حتی با اتمام 43، نقطه Commit امن 42 خواهد بود.

**Follow-up questions** #175 پراپرتی max.poll.interval.ms در Kafka چه کاربردی دارد؟ · #177 چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟

## 177. Consumer rebalancing — How do you avoid a rebalance storm?

چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟

> مدت هر دسته رو محدود، سلامت اعضا رو پایش و از تغییر سریع تعداد اعضا جلوگیری می‌کنم. poll loop، max.poll.interval و اندازه Batch را متناسب با زمان پردازش می‌کنم و از Scale بالا و پایین رفتن سریع جلوگیری می‌کنم. در صورت پشتیبانی Cooperative Rebalancing وقفه انتقال را کم می‌کند.

**Example** اگر batch پردازش 60 ثانیه طول می‌کشد، تنظیمات Poll باید این زمان را تحمل کند.

**Follow-up questions** #176 هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟ · #178 آیا Heartbeat نشان می‌دهد پردازش پیام‌ها پیشرفت کرده است؟

## 178. Consumer rebalancing — Does a heartbeat prove processing progress?

آیا Heartbeat نشان می‌دهد پردازش پیام‌ها پیشرفت کرده است؟

> خیر. heartbeat نشانهٔ ارتباط است. برای پیشرفت واقعی سن آخرین موفقیت و lag رو هم می‌سنجم. ممکن است Consumer heartbeat بدهد ولی Handler درگیر I/O یا Deadlock باشد. Metric موفقیت پردازش، age قدیمی‌ترین پیام، lag و زمان Poll را مستقل بررسی می‌کنم.

**Example** Heartbeat سبز همراه با افزایش Lag و نبود Commit جدید نشان‌دهنده مشکل پیشرفت پردازش است.

**Follow-up questions** #177 چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟ · #176 هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟

## 179. RabbitMQ routing — How do star and hash bindings differ?

**Scenario** پیام order.eu.paid باید به حسابداری اروپا و بایگانی همهٔ سفارش‌ها برسد. دو صف با binding جدا می‌سازم.

تفاوت \* و # در Binding یک Topic Exchange چیست؟

> ددر Topic Exchange در RabbitMQ، از Wildcardهای _ و # برای تعریف الگوی مسیریابی پیام‌ها استفاده می‌کنم. Routing Key از چند بخش تشکیل می‌شه که با نقطه از هم جدا شدن. علامت _ دقیقاً با یک بخش و علامت # با صفر یا چند بخش مطابقت داره. مثلاً Binding Key برابر order.\* با order.created و order.paid مطابقت داره، ولی با order.eu.paid مطابقت نداره. در مقابل، order.# با تمام این Routing Keyها و حتی order مطابقت داره. انتخاب بین این دو به میزان انعطاف‌پذیری موردنیاز در Routing بستگی داره. معمولاً ساختار Routing Keyها رو براساس Domain، Region و Event Type استاندارد می‌کنم تا هر سرویس فقط Eventهای موردنیاز خودش رو دریافت کنه و از دریافت و پردازش پیام‌های غیرمرتبط جلوگیری بشه.

**Example** فرض کن سرویس Order رویداد پرداخت یک سفارش اروپایی رو با Routing Key برابر order.eu.paid منتشر می‌کنه. برای سرویس Accounting اروپا یک Queue با Binding Key برابر order.eu.\* و برای سرویس Archive یک Queue با Binding Key برابر order.# تعریف می‌کنم. در این شرایط هر دو صف پیام رو دریافت می‌کنن، اما اگر رویدادی با Routing Key برابر order.us.paid منتشر بشه، فقط صف Archive اون رو دریافت می‌کنه. به این شکل بدون تغییر کد Producer یا اضافه کردن شرط‌های مسیریابی داخل Consumer، می‌تونم مشخص کنم هر سرویس چه دسته‌ای از Eventها رو دریافت کنه.

**Follow-up questions** #180 آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟ · #181 چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟

## 180. RabbitMQ routing — Can two queues share a direct routing key?

آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟

> بله. هر صف منطبق نسخه‌ای می‌گیره. رقابت مصرف‌کننده‌ها داخل هر صف است. Direct Exchange همه Bindingهای دارای Routing Key دقیقاً منطبق را پیدا می‌کند. هر Queue یک نسخه مستقل دارد و Consumerهای همان صف با یکدیگر کار را تقسیم می‌کنند.

**Example** با key=order.paid و دو صف accounting و inventory، هر دو پیام خود را دریافت می‌کنند.

**Follow-up questions** #179 تفاوت \* و # در Binding یک Topic Exchange چیست؟ · #181 چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟

## 181. RabbitMQ routing — How do you detect an unroutable publish?

چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟

> mandatory و رسیدگی به پیام برگشتی رو فعال می‌کنم. تأیید انتشار جای کنترل مسیر رو نمی‌گیره. mandatory باعث برگشت پیام بدون مسیر به Publisher می‌شود و Publisher Confirm فقط وضعیت پذیرش انتشار را مشخص می‌کند. برای نتیجه مطمئن باید Return و Confirm را با هم و با شناسه پیام مدیریت کنم.

**Example** اگر Routing Key اشتباه باشد، پیام برگشتی را ثبت و بعد از اصلاح Binding دوباره منتشر می‌کنم.

**Follow-up questions** #180 آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟ · #182 Alternate Exchange در RabbitMQ چیست؟

## 182. RabbitMQ routing — What is an alternate exchange?

Alternate Exchange در RabbitMQ چیست؟

> مقصد جایگزین پیام‌هایی است که exchange اصلی نتوانسته به هیچ صفی مسیریابی کند. Alternate Exchange پیام فاقد Binding منطبق را به مسیری جایگزین می‌فرستد. برای این مسیر نیز Queue و Binding لازم است و باید خطاهای Routing را مانیتور کنم.

**Example** پیام اشتباه order.invalid به exchange.unrouted و صف بررسی خطا هدایت می‌شود.

**Follow-up questions** #181 چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟ · #180 آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟

## 183. RabbitMQ durability — Are durable queues enough?

**Scenario** سفارش تأییدشده باید بعد از راه‌اندازی مجدد Broker باقی بماند و خرابی یک ماشین رو تحمل کند.

آیا Durable بودن صف برای حفظ پیام کافی است؟

> برای صف کلاسیک ماندگار، پیام رو هم persistent منتشر و نتیجه رو با confirm دنبال می‌کنم. ماندگاری به‌تنهایی افزونگی نیست. Durable بودن تعریف Queue و Persistent بودن Message همراه Publisher Confirm برای مدل کلاسیک اهمیت دارند. برای تحمل خرابی گره باید نوع صف و Replication مناسب هم انتخاب شود.

**Example** برای Job سفارش صف durable، پیام persistent و confirm را فعال می‌کنم؛ برای HA از Quorum Queue بررسی می‌کنم.

**Follow-up questions** #184 چرا از Quorum Queue استفاده می‌کنیم؟ · #185 یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟

## 184. RabbitMQ durability — Why choose a quorum queue?

چرا از Quorum Queue استفاده می‌کنیم؟

> اگر یکی از سه گره از دست برود، دو عضو باقی‌مانده هنوز اکثریت دارند. این همان مزیتی است که برای صف سفارش از quorum queue می‌خوام. Quorum Queue مدل Replication مبتنی بر اجماع دارد و برای پیام‌های کاری پایدار مناسب است؛ هزینه شبکه و Disk نسبت به صف ساده بیشتر است. تعداد عضو فرد و توزیع Failure Domain را در نظر می‌گیرم.

**Example** سه Replica در سه Zone با خرابی یکی هنوز می‌توانند اکثریت تشکیل دهند.

**Follow-up questions** #183 آیا Durable بودن صف برای حفظ پیام کافی است؟ · #185 یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟

## 185. RabbitMQ durability — How many failures can five voting members tolerate?

یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟

> اکثریت پنج عضو سه است، پس دو خرابی مستقل با حفظ ارتباط بقیه قابل تحمل است. فرمول اکثریت floor(n/2)+1 است. تحمل خرابی فقط زمانی برقرار است که اعضای باقی‌مانده با یکدیگر ارتباط و ظرفیت کافی داشته باشند.

**Example** در 5 عضو با از دست رفتن دو گره، 3 عضو باقی می‌مانند؛ با از دست رفتن سه گره Write متوقف می‌شود.

**Follow-up questions** #184 چرا از Quorum Queue استفاده می‌کنیم؟ · #186 اگر Publisher تأیید انتشار را دریافت نکند چه کنیم؟

## 186. RabbitMQ durability — What if a publisher loses its confirm?

اگر Publisher تأیید انتشار را دریافت نکند چه کنیم؟

> نتیجه مبهم است. با همان شناسه دوباره منتشر و تکرار رو در گیرنده خنثی می‌کنم. قطع اتصال بعد از پذیرش پیام ولی قبل از Confirm، نتیجه را نامعلوم می‌کند. Retry با ID ثابت و Idempotent Consumer لازم است؛ Publisher نمی‌تواند صرف Timeout فرض کند پیام نرسیده است.

**Example** با eventId=42 دوباره Publish می‌کنم و Consumer با Unique Constraint از اثر تکراری جلوگیری می‌کند.

**Follow-up questions** #185 یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟ · #184 چرا از Quorum Queue استفاده می‌کنیم؟

## 187. RabbitMQ consumers — What does prefetch limit?

**Scenario** هر worker دو کار هم‌زمان جا دارد ولی صد پیام رو پیشاپیش گرفته و بقیهٔ workerها بیکارند.

خاصیت Prefetch در RabbitMQ چه چیزی را محدود می‌کند؟

> تعداد تحویل‌های تأییدنشده رو محدود می‌کنه. از عدد نزدیک به ظرفیت پردازش شروع و با اندازه‌گیری تنظیم می‌کنم. Prefetch محدودیت In-flight پیام‌های بدون ACK است و از اشغال حافظه و نابرابری Workerها جلوگیری می‌کند. مقدار کم ممکن است Throughput را محدود کند و مقدار زیاد Redelivery پس از Crash را بالا ببرد.

**Example** اگر هر Worker ظرفیت 10 Job همزمان دارد، Prefetch را حدود 10 شروع و با Latency و مصرف RAM تنظیم می‌کنم.

**Follow-up questions** #188 چرا ACK خودکار برای پردازش طولانی خطرناک است؟ · #189 آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟

## 188. RabbitMQ consumers — Why is automatic acknowledgement unsafe for long work?

چرا ACK خودکار برای پردازش طولانی خطرناک است؟

> Broker پیش از پایان کار مسئولیت رو تمام‌شده می‌داند. مرگ پردازشگر می‌تونه کار رو از بین ببرد. Auto-ack برای کار طولانی ممکن است قبل از ثبت اثر واقعی، پیام را غیرقابل Redelivery کند. Manual ACK را بعد از ثبت موفق و بادوام Side Effect ارسال می‌کنم و Handler را Idempotent می‌نویسم.

**Example** اگر Worker قبل از ذخیره PDF Crash کند، با Manual ACK پیام قابل تحویل مجدد است.

**Follow-up questions** #187 خاصیت Prefetch در RabbitMQ چه چیزی را محدود می‌کند؟ · #189 آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟

## 189. RabbitMQ consumers — Can another channel acknowledge a delivery tag?

آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟

> خیر. شناسه در محدودهٔ همان channel معتبر است و ACK باید روی همان کانال ارسال شود. Delivery Tag فقط در محدوده Channel همان تحویل معنا دارد. ACK روی Channel اشتباه ممکن است Protocol Error ایجاد کند؛ Consumer Context مربوط به Delivery را نگه می‌دارم.

**Example** پیام دریافت‌شده روی channel A را با context همان A تأیید می‌کنم حتی اگر channel B روی همان Connection باشد.

**Follow-up questions** #188 چرا ACK خودکار برای پردازش طولانی خطرناک است؟ · #190 ACK گروهی یا multiple چه زمانی خطرناک است؟

## 190. RabbitMQ consumers — When is a multiple ACK dangerous?

ACK گروهی یا multiple چه زمانی خطرناک است؟

> اگر کارها خارج از ترتیب تمام شوند تأیید تجمعی می‌تونه پیام پایین‌تری رو قبل از موفقیت حذف کند. multiple=true پیام‌های تأییدنشده تا Delivery Tag مشخص را ACK می‌کند. وقتی پردازش موازی خارج از ترتیب پایان می‌یابد، فقط مرز پیوسته موفق یا ACK منفرد امن است.

**Example** اگر tag 10 و 12 تمام و 11 ناتمام است، ACK تجمعی 12 خطر حذف 11 دارد.

**Follow-up questions** #189 آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟ · #188 چرا ACK خودکار برای پردازش طولانی خطرناک است؟

## 191. Dead lettering — How do you delay retries without blocking a worker?

**Scenario** برای خطای ۵۰۳ درگاه، تلاش‌ها پس از ۱۰، ۶۰ و ۳۰۰ ثانیه انجام می‌شن. شمارهٔ کارت نامعتبر مستقیم بررسی می‌شه.

چطور Retry با تأخیر انجام دهیم که Worker مسدود نشود؟

> زمان تلاش بعدی رو به زمان‌بند یا صف تأخیر با TTL و مسیر dead-letter می‌سپارم. کار شکست‌خورده نباید Worker را با sleep طولانی اشغال کند. زمان Retry را با Delay Queue، DLX یا Scheduler پایدار ثبت و Attempt Count، Backoff و Deadline را کنترل می‌کنم.

**Example** پیام ناموفق بعد از 5 ثانیه به صف اصلی برمی‌گردد و Worker در این فاصله پیام دیگری پردازش می‌کند.

**Follow-up questions** #192 چرا Requeue فوری پیام خطادار مناسب نیست؟ · #193 در رکورد DLQ چه اطلاعاتی نگه داریم؟

## 192. Dead lettering — Why avoid immediate requeue?

چرا Requeue فوری پیام خطادار مناسب نیست؟

> پیام خراب می‌تونه تمام ظرفیت مصرف رو در چرخهٔ تحویل و رد مجدد بگیرد. Immediate Requeue بدون Backoff برای خطای دائم باعث CPU، Network و Consumer Lag بالا می‌شود. خطای Validation را مستقیم جدا و خطای موقت را با Retry محدود و Jitter مدیریت می‌کنم.

**Example** اگر API خارجی قطعه است، چند هزار پیام باید Delay بگیرند، نه اینکه پشت سر هم NACK و Requeue شوند.

**Follow-up questions** #191 چطور Retry با تأخیر انجام دهیم که Worker مسدود نشود؟ · #193 در رکورد DLQ چه اطلاعاتی نگه داریم؟

## 193. Dead lettering — What should a DLQ record contain?

در رکورد DLQ چه اطلاعاتی نگه داریم؟

> شناسه، نسخهٔ schema، دلیل، زمان، مسیر اولیه و تعداد تلاش رو بدون اطلاعات محرمانه ثبت می‌کنم. علاوه بر Metadata لازم برای تشخیص علت، Payload حساس را Redact یا طبق سیاست امن ذخیره می‌کنم و مالک و Runbook برای DLQ تعیین می‌کنم. DLQ نباید قبرستان بدون پایش باشد.

**Example** پیام PaymentFailed شامل eventId، reasonCode، attempts و originalRoutingKey برای بررسی است.

**Follow-up questions** #194 چطور پیام‌های زیاد موجود در DLQ را دوباره پردازش کنیم؟ · #192 چرا Requeue فوری پیام خطادار مناسب نیست؟

## 194. Dead lettering — How do you redrive a large DLQ?

چطور پیام‌های زیاد موجود در DLQ را دوباره پردازش کنیم؟

> ابتدا چند مورد نماینده، سپس دسته‌های کنترل‌شده با همان شناسه‌ها و پایش نرخ خطا رو اجرا می‌کنم. قبل از Redrive علت اصلی شکست را رفع و Handler را Idempotent می‌کنم. با نرخ کنترل‌شده از نمونه کوچک شروع، میزان خطا و فشار DB را پایش و در صورت بدتر شدن توقف می‌کنم.

**Example** ابتدا 100 پیام بررسی‌شده را Replay می‌کنم، سپس سقف 50 msg/s برای باقی‌مانده می‌گذارم.

**Follow-up questions** #193 در رکورد DLQ چه اطلاعاتی نگه داریم؟ · #192 چرا Requeue فوری پیام خطادار مناسب نیست؟

## 195. Outbox relay — How can relays divide pending rows?

**Scenario** دو ناشر هم‌زمان هزار ردیف منتشرنشده رو می‌خوانند. یکی بعد از ارسال و پیش از ثبت موفقیت قطع می‌شه.

چطور چند Outbox Relay ردیف‌های ارسال‌نشده را بین هم تقسیم کنند؟

> هر ناشر در یک تراکنش کوتاه با FOR UPDATE SKIP LOCKED ردیف‌های آزاد رو انتخاب و برای خودش رزرو می‌کنه. بعد از commit سراغ Broker می‌رود تا زمان انتظار شبکه قفل دیتابیس رو نگه ندارد. در رزرو Outbox، owner و leaseUntil/version ذخیره می‌کنم و پس از confirm فقط همان Claim معتبر را sent می‌کنم. Crash بین Publish و MarkSent نیازمند Retry با eventId ثابت است.

**Example** دو Relay ردیف‌های جداگانه را Claim می‌کنند و هرکدام Publish را بیرون تراکنش انجام می‌دهند.

**Follow-up questions** #196 چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟ · #197 اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟

## 196. Outbox relay — Why avoid holding a database lock during publish?

چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟

> کندی شبکه قفل و اتصال رو نگه می‌دارد. رزرو کوتاه و ارسال بیرون تراکنش فشار رو کم می‌کنه. نگه داشتن Lock در زمان انتظار Broker باعث Pool Saturation و Block شدن تراکنش‌های دیگر می‌شود. Claim کوتاه باید Lease و امکان بازیابی پس از Crash داشته باشد و Publish Confirm جدا ثبت شود.

**Example** اگر Confirm پنج ثانیه طول بکشد، تراکنش DB را در این پنج ثانیه باز نگه نمی‌دارم.

**Follow-up questions** #195 چطور چند Outbox Relay ردیف‌های ارسال‌نشده را بین هم تقسیم کنند؟ · #197 اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟

## 197. Outbox relay — How are abandoned claims recovered?

اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟

> پس از پایان مهلت، کار رو با مالک و نسخهٔ جدید پس می‌گیرم تا نتیجهٔ کارگر قدیمی وضعیت رو خراب نکند. پس از Expiry، Relay جدید Claim را با Version/Fencing معتبر می‌گیرد؛ اگر Worker قدیمی بعداً نتیجه آورد، Update شرطی آن رد می‌شود. Publish تکراری هنوز باید در Consumer خنثی شود.

**Example** row نسخه 8 به Relay B واگذار شده؛ UPDATE مربوط به نسخه 7 Relay A هیچ ردیفی تغییر نمی‌دهد.

**Follow-up questions** #196 چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟ · #198 برای انتشار Outbox چه زمانی Polling و چه زمانی CDC به‌کار ببریم؟

## 198. Outbox relay — Polling or change data capture?

برای انتشار Outbox چه زمانی Polling و چه زمانی CDC به‌کار ببریم؟

> برای بار کم polling ساده‌تر است. CDC تغییرات commit‌شده رو از لاگ می‌خواند ولی نگهداری connector و offset لازم دارد. Polling ساده است اما Query و تاخیر بین دوره‌ها دارد. CDC می‌تواند سربار Query را کم و تغییرات Commit‌شده را سریع ارسال کند، اما نیاز به Connector، WAL Retention، Offset و مانیتورینگ مستقل دارد.

**Example** برای حجم کم Polling هر ثانیه مناسب است؛ برای ترافیک بالا Debezium و پایش Lag CDC را بررسی می‌کنم.

**Follow-up questions** #197 اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟ · #196 چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟

## 199. Inbox deduplication — Why scope the unique key by consumer?

**Scenario** یک رویداد پرداخت باید هم در انبار و هم در امتیاز وفاداری اعمال شود ولی در هر کدام فقط یک بار.

چرا در Inbox کلید یکتا را به‌ازای هر Consumer تعریف می‌کنیم؟

> اگر فقط eventId یکتا باشه مصرف موفق انبار ممکنه کار قانونی سرویس وفاداری رو مسدود کند. هر Consumer می‌تواند اثر مستقل خود را داشته باشد، بنابراین Unique Key باید هویت منطقی Consumer و eventId را شامل شود. اثر تجاری و MarkProcessed در یک تراکنش محلی ثبت می‌شوند.

**Example** OrderPaid توسط inventory و loyalty جدا پردازش می‌شود؛ هرکدام فقط Duplicate خودش را رد می‌کند.

**Follow-up questions** #200 شناسه‌های Deduplication را تا چه مدت نگه داریم؟ · #201 چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟

## 200. Inbox deduplication — How long should deduplication keys survive?

شناسه‌های Deduplication را تا چه مدت نگه داریم؟

> حداقل تا پایان پنجرهٔ retry و replay معتبر. اثر مالی مهم رو با قید دائمی دامنه هم محافظت می‌کنم. TTL کلید Dedup باید حداکثر Retention، Retry، DLQ Redrive و بازه Replay واقعی را پوشش دهد. اگر اثر غیرقابل تکرار مالی است، قید دامنه مستقل از TTL لازم است.

**Example** برای رویدادهای قابل Replay تا ۳۰ روز، Dedup یک روزه کافی نیست.

**Follow-up questions** #199 چرا در Inbox کلید یکتا را به‌ازای هر Consumer تعریف می‌کنیم؟ · #201 چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟

## 201. Inbox deduplication — Why is a read before insert insufficient?

چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟

> دو پردازش هم‌زمان ممکنه هر دو نبود رکورد رو ببینند. تصمیم رو به درج اتمیک با Unique Constraint می‌سپارم. Read-before-write یک Check-then-act Race است. از INSERT ON CONFLICT یا Unique Constraint استفاده می‌کنم و اثر تجاری را فقط در تراکنش موفق اجرا می‌کنم. خطای Conflict را Duplicate معتبر در نظر می‌گیرم.

**Example** دو Worker همزمان eventId=42 را دریافت می‌کنند، اما فقط INSERT یکی موفق می‌شود و دیگری اثر را تکرار نمی‌کند.

**Follow-up questions** #200 شناسه‌های Deduplication را تا چه مدت نگه داریم؟ · #202 اگر دو پیام ID یکسان اما Payload متفاوت داشته باشند چه کنیم؟

## 202. Inbox deduplication — What if the same ID has a different payload?

اگر دو پیام ID یکسان اما Payload متفاوت داشته باشند چه کنیم؟

> پیام رو تعارض قرارداد حساب می‌کنم، نسخه و اثرانگشت داده رو مقایسه و آن رو برای بررسی جدا می‌کنم. Event ID یکتا باید به یک رخداد معنایی ثابت اشاره کند. تغییر Payload با همان ID ممکن است Bug یا حمله باشد؛ آن را بدون اعمال اثر جدید بررسی و برای قرارداد Publisher هشدار صادر می‌کنم.

**Example** eventId یکسان با دو amount متفاوت وارد DLQ یا Quarantine می‌شود، نه اینکه یکی بی‌صدا نادیده گرفته شود.

**Follow-up questions** #201 چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟ · #200 شناسه‌های Deduplication را تا چه مدت نگه داریم؟

## 203. Saga recovery — Does a payment timeout mean failure?

**Scenario** سفارش رزرو شده و پاسخ برداشت بانکی قطع شده است. آزادسازی فوری ممکنه به پرداخت بدون کالا منجر شود.

آیا Timeout پرداخت به معنی شکست پرداخت است؟

> خیر. وضعیت رو نامعلوم نگه می‌دارم و با مرجع اولیه استعلام می‌کنم تا نتیجه قطعی شود. Timeout نتیجه واقعی Gateway بانکی را مشخص نمی‌کند؛ ممکن است پرداخت انجام شده ولی پاسخ نرسیده باشد. وضعیت Unknown/Pending را پایدار نگه می‌دارم و با Idempotency Key و استعلام یا Webhook معتبر تطبیق می‌دهم.

**Example** تا دریافت نتیجه قطعی، درخواست پرداخت جدید با شناسه مستقل صادر نمی‌کنم.

**Follow-up questions** #204 اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟ · #205 چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟

## 204. Saga recovery — What if compensation fails?

اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟

> جبران رو به عنوان کار ماندگار با تلاش محدود و مسیر رسیدگی دستی ثبت می‌کنم. Compensation خودش یک عملیات قابل شکست است و ممکن است به Retry و Reconciliation نیاز داشته باشد. وضعیت Saga باید Pending Compensation و امکان رسیدگی دستی همراه Audit را حفظ کند.

**Example** اگر Refund بانک شکست خورد، Saga را موفق یا جبران‌شده اعلام نمی‌کنم تا Refund یا تطبیق قطعی انجام شود.

**Follow-up questions** #203 آیا Timeout پرداخت به معنی شکست پرداخت است؟ · #205 چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟

## 205. Saga recovery — How do you prevent two sagas using the same stock?

چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟

> رزرو اتمیک و زمان‌دار در سرویس مالک موجودی می‌سازم. هماهنگی Saga جای قید محلی رو نمی‌گیره. مالک Inventory با Atomic Update، قید وضعیت و ReservationId مانع از فروش بیش از موجودی می‌شود. Lease رزرو Expiration و آزادسازی دارد و Saga فقط مراحل بین سرویس‌ها را هماهنگ می‌کند.

**Example** دو Saga برای آخرین کالا تلاش می‌کنند؛ فقط UPDATE شرطی موجودی>0 برای یکی موفق خواهد شد.

**Follow-up questions** #204 اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟ · #206 چه زمانی Orchestration مدیریت Saga را آسان‌تر می‌کند؟

## 206. Saga recovery — When is orchestration easier to operate?

چه زمانی Orchestration مدیریت Saga را آسان‌تر می‌کند؟

> برای گردش طولانی با مهلت‌ها و جبران‌های وابسته، ثبت وضعیت مرکزی تشخیص مرحلهٔ متوقف رو آسان می‌کنه. در Orchestration وضعیت Workflow، Timeout، مرحله بعد و Compensation در هماهنگ‌کننده پایدار ثبت می‌شود. برای جریان ساده Choreography سبک‌تر است اما جریان پیچیده نیازمند مالک و ردیابی صریح است.

**Example** Orchestrator Checkout پس از تأیید پرداخت، رزرو انبار را فراخوانی و در شکست مسیر Refund را ثبت می‌کند.

**Follow-up questions** #205 چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟ · #204 اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟

## 207. Event contracts — Can schema validation detect a unit change?

**Scenario** فیلد amount قبلاً ریال بوده و مصرف‌کنندهٔ جدید مبلغ رو به تومان می‌خواد. هر دو عدد صحیح‌اند.

آیا اعتبارسنجی Schema تغییر واحد مبلغ را تشخیص می‌دهد؟

> لزوماً خیر. واحد رو صریح مدل و مثال تبدیل رو در تست قرارداد ثابت می‌کنم. Schema فقط Shape و Type را بررسی می‌کند؛ تغییر واحد از ریال به تومان همچنان ممکن است در هر دو عدد معتبر باشد. Contract معنایی و Versoning باید واحد را صریح و تست سازگاری نمونه‌ها را اجرا کند.

**Example** amount=1000 IRR با amount=1000 تومان معنای مالی متفاوت دارد، حتی هر دو Integer هستند.

**Follow-up questions** #208 Backward Compatibility در قرارداد پیام چیست؟ · #209 Forward Compatibility در قرارداد رویداد چیست؟

## 208. Event contracts — What is backward compatibility?

Backward Compatibility در قرارداد پیام چیست؟

> خوانندهٔ جدید می‌تونه پیام قدیمی رو بخواند. برای فیلد تازه مسیر پیش‌فرض تعریف می‌کنم. در Backward Compatibility، Consumer جدید باید Event منتشرشده با Schema قبلی را پردازش کند. فیلد جدید را Optional یا دارای Default معتبر تعریف و نمونه نسخه قدیم را در CI تست می‌کنم.

**Example** Consumer v2 پیام v1 بدون currency جدید را با Default قرارداد قبلی می‌خواند.

**Follow-up questions** #209 Forward Compatibility در قرارداد رویداد چیست؟ · #207 آیا اعتبارسنجی Schema تغییر واحد مبلغ را تشخیص می‌دهد؟

## 209. Event contracts — What is forward compatibility?

Forward Compatibility در قرارداد رویداد چیست؟

> خوانندهٔ قدیمی همچنان پیام نویسندهٔ جدید رو درک می‌کنه. فیلد ناشناخته نباید باعث شکست آن شود. Forward Compatibility نیازمند تحمل Reader قدیمی در برابر Writer جدید است. افزودن Field سازگار، حفظ معنای Fieldهای قبلی و جلوگیری از مقدار Enum نامفهوم اهمیت دارند.

**Example** Producer v2 فیلد optional جدید می‌فرستد و Consumer v1 آن را نادیده می‌گیرد بدون اینکه مبلغ تغییر کند.

**Follow-up questions** #208 Backward Compatibility در قرارداد پیام چیست؟ · #210 چه زمانی خود داده را داخل Event بگذاریم و چه زمانی فقط ID؟

## 210. Event contracts — When should an event carry state instead of an ID?

چه زمانی خود داده را داخل Event بگذاریم و چه زمانی فقط ID؟

> اگر مصرف‌کننده به وضعیت زمان رخداد نیاز دارد دادهٔ لازم رو در پیام می‌ذارم تا تغییر بعدی منبع نتیجه رو عوض نکند. Event-carried State Transfer نیاز به Fetch جدا را کاهش و وضعیت زمان رویداد را حفظ می‌کند، ولی Payload حجیم‌تر و قرارداد تغییرپذیرتر می‌شود. فقط داده ضروری، نسخه و اطلاعات غیرحساس لازم را منتشر می‌کنم.

**Example** OrderPaid باید مبلغ قطعی همان لحظه را داشته باشد؛ Fetch قیمت فعلی بعد از تغییر می‌تواند مبلغ اشتباه بدهد.

**Follow-up questions** #209 Forward Compatibility در قرارداد رویداد چیست؟ · #208 Backward Compatibility در قرارداد پیام چیست؟

## 211. Event store — How does expected version prevent conflicts?

**Scenario** برای حسابی با ۵۰هزار تغییر، snapshot در نسخهٔ ۴۹هزار گرفته شده و دو برداشت هم‌زمان رسیده‌اند.

Expected Version در Event Store چطور از تعارض جلوگیری می‌کند؟

> append فقط با نسخهٔ مورد انتظار پذیرفته می‌شه. نویسندهٔ بازنده مانده رو دوباره محاسبه می‌کنه. Expected Version یک Optimistic Concurrency Control روی Stream Aggregate است. Append با شرط version=currentVersion اتمیک می‌شود و بازنده باید آخرین Eventها را خوانده، Invariant را دوباره بررسی کند.

**Example** دو Command روی version 5 اجرا می‌شوند؛ فقط یکی append نسخه 6 را انجام می‌دهد.

**Follow-up questions** #212 Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟ · #213 چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟

## 212. Event store — How do snapshots reduce recovery time?

Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟

> وضعیت ذخیره‌شده رو بارگذاری و فقط هزار رویداد پس از آن رو اعمال می‌کنم. Snapshot وضعیت Aggregate تا نسخه مشخص را ذخیره می‌کند و Replay فقط از نسخه بعدی انجام می‌شود. Snapshot باید نسخه و سازگاری Schema داشته باشد و Event Store مرجع اصلی باقی بماند.

**Example** برای 100 هزار Event با Snapshot روی نسخه 99 هزار، فقط 1000 Event آخر لازم است.

**Follow-up questions** #211 Expected Version در Event Store چطور از تعارض جلوگیری می‌کند؟ · #213 چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟

## 213. Event store — How do you correct an immutable event?

چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟

> رویداد اصلاحی با ارجاع به رخداد قبلی می‌نویسم تا سابقه و دلیل تغییر حفظ شود. تغییر Event قدیمی Audit و Projectionهای قبلی را ناسازگار می‌کند. Corrective Event معنای اصلاح، شناسه رخداد هدف و اثر لازم را مشخص می‌کند؛ Projection باید آن را Idempotent اعمال کند.

**Example** OrderAmountCorrected با reference به OrderPlaced قبلی اختلاف مبلغ را ثبت می‌کند.

**Follow-up questions** #212 Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟ · #214 چطور Read Model را بدون قطع سرویس بازسازی کنیم؟

## 214. Event store — How do you rebuild a read model online?

چطور Read Model را بدون قطع سرویس بازسازی کنیم؟

> نسخهٔ تازه رو از ابتدا می‌سازم، تا موقعیت زنده جلو می‌آورم و پس از تطبیق مسیر خواندن رو جابه‌جا می‌کنم. Projection جدید را در Storage جدا از نقطه قابل Replay می‌سازم، سپس Catch-up تا Checkpoint مشخص و تطبیق صحت انجام می‌دهم. Cutover اتمیک Read Route و مسیر Rollback لازم است.

**Example** کلاینت هنوز از readmodel_v1 می‌خواند تا v2 بازسازی و Lag آن صفر شود، سپس مسیر به v2 تغییر می‌کند.

**Follow-up questions** #213 چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟ · #212 Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟

## 215. Redis Streams — What does XPENDING show?

**Scenario** worker بعد از XREADGROUP و قبل از XACK از بین می‌رود و فاکتور در فهرست معوق می‌مونه.

دستور XPENDING در Redis Streams چه چیزی نشان می‌دهد؟

> تعداد و وضعیت پیام‌های تحویل‌شده ولی تأییدنشدهٔ گروه رو برای تشخیص کار رهاشده نشان می‌ده. XPENDING نمایی از Pending Entries List گروه شامل تعداد، Consumer و Idle Time می‌دهد. با بررسی این اطلاعات می‌توان پیام گیرکرده یا Consumer ناکام را شناسایی و سیاست Claim را تنظیم کرد.

**Example** اگر یک پیام بیش از مهلت معمول Pending است، وضعیت Worker و مدت واقعی کار را بررسی می‌کنم.

**Follow-up questions** #216 چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟ · #217 آیا XACK پیام را از Stream حذف می‌کند؟

## 216. Redis Streams — How do you reclaim idle entries?

چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟

> قبل از XAUTOCLAIM می‌بینم یک کار سالم معمولاً چقدر زمان می‌برد. اگر مهلت رو خیلی کوتاه بگذارم، ممکنه کار فعال رو به یک worker دیگر بدهم. XAUTOCLAIM پیام‌های Pending با Idle بالای آستانه را به Consumer دیگر اختصاص می‌دهد. انتخاب آستانه باید از مدت طبیعی پردازش و توقف‌ها بیشتر باشد و Handler باید Duplicate-safe باشد.

**Example** اگر کار معمولاً 30 ثانیه طول می‌کشد، Claim در 5 ثانیه ممکن است پردازش فعال را تکراری کند.

**Follow-up questions** #215 دستور XPENDING در Redis Streams چه چیزی نشان می‌دهد؟ · #217 آیا XACK پیام را از Stream حذف می‌کند؟

## 217. Redis Streams — Does XACK delete the stream entry?

آیا XACK پیام را از Stream حذف می‌کند؟

> نه. پیام رو از فهرست معوق آن گروه خارج می‌کنه. نگهداری خود stream سیاست جدا دارد. XACK فقط وضعیت Pending همان Consumer Group را پاک می‌کند؛ Groupهای دیگر و رکورد Stream مستقل‌اند. XDEL یا XTRIM طبق سیاست نگهداری محتوا را حذف می‌کنند.

**Example** گروه accounting پیام را ACK می‌کند، ولی inventory هنوز می‌تواند همان Event را بخواند.

**Follow-up questions** #216 چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟ · #218 آیا Trimming می‌تواند Consumer کند را دچار از دست رفتن پیام کند؟

## 218. Redis Streams — Can trimming hurt a slow reader?

آیا Trimming می‌تواند Consumer کند را دچار از دست رفتن پیام کند؟

> بله. اگر محتوا پیش از مصرف حذف شود داشتن شناسه برای بازیابی کافی نیست. نگهداری رو با کندترین گروه تنظیم می‌کنم. حذف فیزیکی محتوا با XTRIM می‌تواند Group کند را بدون Payload قابل استفاده باقی بگذارد. Retention را با کندترین Consumer و نیاز Replay هماهنگ و Lag/PEL را پایش می‌کنم.

**Example** اگر Group دو روز عقب باشد و Stream فقط یک روز نگه داشته شود، شناسه قدیمی به تنهایی کافی نیست.

**Follow-up questions** #217 آیا XACK پیام را از Stream حذف می‌کند؟ · #216 چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟

## 219. Queue capacity — How many workers prevent further growth?

**Scenario** ورودی ۸۰۰ پیام در ثانیه و ظرفیت هر worker برابر ۱۲۰ است. ۶۰هزار کار در صف مانده است.

چند Worker لازم است تا طول صف دیگر افزایش پیدا نکند؟

> حداقل ۷ worker با ظرفیت نظری ۸۴۰ لازم‌اند. برای نوسان و خرابی حاشیهٔ اضافه می‌ذارم. با نرخ ورود 800 msg/s و ظرفیت 120 هر Worker، ceil(800/120)=7 Worker برای رشد نکردن صف در حالت نظری لازم است. ظرفیت واقعی باید با DB، خطا و Headroom اندازه‌گیری شود.

**Example** با 7 Worker ظرفیت 840 است ولی خرابی یکی آن را به 720 زیر بار ورودی می‌رساند.

**Follow-up questions** #220 ده Worker در چه مدت صف معوق را خالی می‌کنند؟ · #221 چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟

## 220. Queue capacity — How fast can ten workers drain the queue?

ده Worker در چه مدت صف معوق را خالی می‌کنند؟

> ظرفیت اضافه ۴۰۰ در ثانیه است. با نرخ ثابت، ۶۰هزار پیام در ۱۵۰ ثانیه تخلیه می‌شه. زمان تخلیه از backlog تقسیم بر ظرفیت خالص به دست می‌آید؛ ظرفیت خالص برابر ظرفیت مصرف منهای نرخ ورود است، نه کل Throughput. اگر این تفاضل مثبت نباشد صف خالی نمی‌شود.

**Example** 10 Worker×120=1200، ورودی 800 و backlog=60000؛ زمان تقریبی 150 ثانیه.

**Follow-up questions** #219 چند Worker لازم است تا طول صف دیگر افزایش پیدا نکند؟ · #221 چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟

## 221. Queue capacity — Why track oldest message age alongside depth?

چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟

> تعداد ثابت می‌تونه پیام قدیمی گیرکرده رو پنهان کند. سن مستقیماً تأخیر کسب‌وکار رو نشان می‌ده. Queue Depth تعداد پیام را نشان می‌دهد، اما Age زمان انتظار کاربر یا رویداد قدیمی را بهتر بیان می‌کند. ممکن است صف کم‌عمق یک پیام Poison یا مسدودشده قدیمی داشته باشد.

**Example** صف 5 پیام دارد ولی قدیمی‌ترین پیام یک ساعت سن دارد؛ SLO پردازش پنج‌دقیقه‌ای نقض شده است.

**Follow-up questions** #220 ده Worker در چه مدت صف معوق را خالی می‌کنند؟ · #222 چه زمانی باید پذیرش درخواست جدید را محدود کنیم؟

## 222. Queue capacity — When should admission control start?

چه زمانی باید پذیرش درخواست جدید را محدود کنیم؟

> وقتی زمان تخلیه از مهلت معتبر کار می‌گذرد، درخواست کم‌اولویت رو عقب می‌اندازم یا رد می‌کنم. براساس Queue Age، Service Rate و Deadline تخمین می‌زنم کار قبل از زمان اعتبارش انجام می‌شود یا نه. برای کار کم‌اولویت Reject یا Delay و برای کار حیاتی ظرفیت رزرو می‌کنم.

**Example** اگر صف 60 دقیقه کار معوق دارد، پردازش اعلان مهلت‌دار پنج‌دقیقه‌ای باید محدود یا مسیر دیگری داده شود.

**Follow-up questions** #221 چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟ · #220 ده Worker در چه مدت صف معوق را خالی می‌کنند؟

## 223. Stream processing — Event time or processing time?

**Scenario** تراکنش ساعت ۱۰:۰۱ پس از بسته شدن گزارش پنج‌دقیقه‌ای در ۱۰:۰۸ می‌رسد.

تفاوت Event Time و Processing Time چیست؟

> برای فروش واقعی زمان وقوع و برای سنجش بار پردازش زمان دریافت رو مبنا می‌گیرم. Event Time زمان واقعی رخداد و Processing Time زمان ورود یا پردازش آن در سیستم است. برای حسابداری زمانی داده دیررس مهم است؛ برای پایش ظرفیت و Latency، زمان پردازش و اختلاف دو زمان را ثبت می‌کنم.

**Example** سفارش ساعت 10 ثبت ولی ساعت 10:05 دریافت می‌شود؛ گزارش فروش ساعت 10 از Event Time استفاده می‌کند.

**Follow-up questions** #224 Watermark در Stream Processing چه چیزی را نشان می‌دهد؟ · #225 پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟

## 224. Stream processing — What does a watermark represent?

Watermark در Stream Processing چه چیزی را نشان می‌دهد؟

> برآورد پیشرفت زمان رویداد است تا پردازشگر بداند چه زمانی پنجره رو نهایی کند. دیررس بودن همچنان ممکنه. Watermark تضمین قطعی نبود Event قدیمی نیست؛ نشان پیشرفت برآوردی Event Time بر اساس سیاست دیررسی است. پس از عبور watermark از پایان پنجره، داده دیررس طبق قرارداد مدیریت می‌شود.

**Example** با lateness مجاز 2 دقیقه، پنجره 10:00 تا 10:05 پس از watermark=10:05 بسته می‌شود و Late Event مسیر مشخص دارد.

**Follow-up questions** #223 تفاوت Event Time و Processing Time چیست؟ · #225 پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟

## 225. Stream processing — How do you handle late arrivals?

پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟

> تا حد مجاز پنجره رو اصلاح می‌کنم و بعد از آن رخداد رو به مسیر تطبیق و نسخهٔ اصلاحی گزارش می‌فرستم. Late Event تا Allowed Lateness می‌تواند نتیجه قبلی را Update یا Correction کند. بعد از مهلت، مسیر Side Output/Reconciliation با Audit و جلوگیری از شمارش تکراری لازم است.

**Example** Event فروش 10:03 در 10:07 می‌رسد و اگر در محدوده مجاز است، گزارش پنج‌دقیقه‌ای اصلاح می‌شود.

**Follow-up questions** #224 Watermark در Stream Processing چه چیزی را نشان می‌دهد؟ · #226 تفاوت پنجره‌های Tumbling و Sliding چیست؟

## 226. Stream processing — Tumbling or sliding windows?

تفاوت پنجره‌های Tumbling و Sliding چیست؟

> جمع فروش هر پنج دقیقه پنجره‌های مجزا می‌خواد. جمع پنج دقیقهٔ اخیر در هر دقیقه پنجرهٔ هم‌پوشان می‌خواد. Tumbling Window بازه ثابت و بدون همپوشانی دارد؛ Sliding Window با اندازه و Step مستقل بازه‌های همپوشان می‌سازد و یک Event می‌تواند در چند پنجره محاسبه شود. هزینه State و خروجی متفاوت است.

**Example** Tumbling پنج‌دقیقه‌ای فقط یک بار فروش را می‌شمارد؛ Sliding پنج دقیقه با Step یک دقیقه چند خروجی متحرک می‌سازد.

**Follow-up questions** #225 پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟ · #224 Watermark در Stream Processing چه چیزی را نشان می‌دهد؟

## 227. Request and reply — How do you match a reply to a request?

**Scenario** سرویس قیمت‌گذاری روی Broker پاسخ چند درخواست هم‌زمان رو با ترتیب متفاوت برمی‌گرداند.

چطور پاسخ RPC را به درخواست پیام‌رسانی مربوط کنیم؟

> شناسهٔ correlation یکتا رو در درخواست می‌ذارم و پاسخ با همان شناسه رو به انتظار مربوط وصل می‌کنم. Correlation ID درخواست را با پاسخ و انتظار Caller مرتبط می‌کند. ID باید یکتا در محدوده درخواست‌های همزمان، قابل اعتبارسنجی و جدا از Event ID تجاری باشد؛ Timeout و Reply تکراری نیز مدیریت می‌شوند.

**Example** Caller نقشه pending[requestId] دارد و پاسخ با همان ID دقیقاً Promise مرتبط را Resolve می‌کند.

**Follow-up questions** #228 پراپرتی reply-to چه کاربردی دارد؟ · #229 اگر پاسخ بعد از Timeout برسد چه می‌شود؟

## 228. Request and reply — Why use a reply-to address?

پراپرتی reply-to چه کاربردی دارد؟

> پاسخ‌دهنده بدون دانستن هویت ثابت کلاینت، نتیجه رو به مقصد اعلام‌شدهٔ مجاز می‌فرستد. Reply-to مسیر پاسخ را مشخص می‌کند و Correlation ID تشخیص درخواست را انجام می‌دهد. مقصد باید معتبر و تحت ACL باشد تا Client نتواند پاسخ حساس را به Queue دلخواه منحرف کند.

**Example** Client صف موقت پاسخ خودش را در Reply-to می‌گذارد و Worker نتیجه را با Correlation ID ارسال می‌کند.

**Follow-up questions** #227 چطور پاسخ RPC را به درخواست پیام‌رسانی مربوط کنیم؟ · #229 اگر پاسخ بعد از Timeout برسد چه می‌شود؟

## 229. Request and reply — What happens to late replies?

اگر پاسخ بعد از Timeout برسد چه می‌شود؟

> پس از مهلت، انتظار حافظه‌ای رو حذف می‌کنم. برای عملیات اثرگذار نتیجهٔ دیررس رو با وضعیت ماندگار تطبیق می‌دم. پس از Timeout، انتظار محلی پاک می‌شود تا حافظه رشد نکند. Reply دیررس نباید درخواست منقضی یا جدید را به‌اشتباه Resolve کند؛ برای اثر مهم وضعیت پایدار Reconcile می‌شود.

**Example** پرداخت دیررس پس از Timeout با paymentId ثبت می‌شود، حتی اگر Promise Caller قبلاً Reject شده باشد.

**Follow-up questions** #228 پراپرتی reply-to چه کاربردی دارد؟ · #230 چرا از زنجیره درخواست‌های هم‌زمان روی Message Broker دوری می‌کنیم؟

## 230. Request and reply — Why avoid chains of synchronous broker calls?

چرا از زنجیره درخواست‌های هم‌زمان روی Message Broker دوری می‌کنیم؟

> تأخیر و وابستگی زمانی جمع می‌شه و قطع یک سرویس منابع چند سرویس رو نگه می‌دارد. RPCهای زنجیره‌ای روی Broker همچنان وابستگی زمانی دارند و هر Hop بخشی از Deadline و ظرفیت In-flight را مصرف می‌کند. برای فرآیند بلندمدت از Workflow غیرهمزمان و حالت Pending استفاده می‌کنم.

**Example** اگر سفارش منتظر پرداخت، انبار و ارسال به‌صورت RPC زنجیره‌ای بماند، قطعی انبار تمام مسیر را معطل می‌کند.

**Follow-up questions** #229 اگر پاسخ بعد از Timeout برسد چه می‌شود؟ · #228 پراپرتی reply-to چه کاربردی دارد؟

## 231. Event design review — How do you stop a feedback loop?

**Scenario** هر بار تغییر عکس پروفایل، پردازشگر خروجی رو در همان مسیر ورودی ذخیره می‌کنه و دوباره تحریک می‌شه.

چطور از حلقه بی‌پایان رویدادها جلوگیری کنیم؟

> اول باید ببینیم حلقه رویدادها از کجا به وجود میاد. ممکنه خروجی یک Consumer دوباره ورودی خودش بشه یا چند سرویس با انتشار Event همدیگه رو به‌صورت مداوم تحریک کنن. برای جلوگیری از این مشکل، مسیرهای ورودی و خروجی رو جدا می‌کنم و هر Consumer رو فقط به رویدادهایی که واقعاً نیاز داره Subscribe می‌کنم. همچنین قبل از انتشار Event جدید بررسی می‌کنم که واقعاً تغییری در وضعیت کسب‌وکار اتفاق افتاده باشه. برای حلقه‌های پیچیده‌تر هم از Correlation ID و Causation ID کمک می‌گیرم تا بتونم مسیر رویدادها و منشأ مشکل رو پیدا کنم.

**Example** فرض کن بعد از آپلود عکس پروفایل، یک Worker تصویر رو Resize می‌کنه. اگر تصویر پردازش‌شده در همون مسیر ورودی ذخیره بشه، عملیات ذخیره‌سازی یک Event جدید تولید می‌کنه و Worker دوباره اجرا می‌شه. برای جلوگیری از این چرخه، مسیر تصاویر اصلی و پردازش‌شده رو جدا می‌کنم و Trigger رو فقط به مسیر تصاویر اصلی محدود می‌کنم.

**Follow-up questions** #232 برای Payload باینری حجیم در پیام‌رسانی چه راهی مناسب است؟ · #233 فرق correlationId و causationId چیست؟

## 232. Event design review — How do you handle large binary payloads?

برای Payload باینری حجیم در پیام‌رسانی چه راهی مناسب است؟

> برای Payloadهای باینری حجیم معمولاً از Claim Check Pattern استفاده می‌کنم. به‌جای اینکه خود فایل رو داخل پیام قرار بدم، اون رو در یک Object Storage ذخیره می‌کنم و فقط شناسه فایل، نسخه، اندازه و در صورت نیاز Checksum رو داخل پیام قرار می‌دم. Consumer بعد از دریافت پیام، فایل رو با دسترسی مجاز دریافت و پردازش می‌کنه. این کار باعث کاهش فشار روی Broker، شبکه و فضای ذخیره‌سازی می‌شه. همچنین باید مطمئن بشم فایل قبل از انتشار پیام قابل دریافت باشه و تا زمانی که احتمال Retry یا Replay پیام وجود داره، حذف نشه.

**Example** کاربر یک ویدیوی ۲۰۰ مگابایتی برای پردازش آپلود می‌کنه. به‌جای ارسال کل ویدیو به Broker، فایل رو در Object Storage مثل S3 ذخیره می‌کنم و فقط پیام کوچکی شامل شناسه فایل و اطلاعات موردنیاز منتشر می‌کنم. Worker بعد از دریافت پیام، فایل رو مستقیماً از Storage دریافت و پردازش می‌کنه.

**Follow-up questions** #231 چطور از حلقه بی‌پایان رویدادها جلوگیری کنیم؟ · #233 فرق correlationId و causationId چیست؟

## 233. Event design review — Why distinguish correlation ID from causation ID?

فرق correlationId و causationId چیست؟

> Correlation ID شناسه مشترکیه که پیام‌ها و رویدادهای مرتبط با یک فرآیند رو به هم وصل می‌کنه و در طول اون فرآیند ثابت می‌مونه. Causation ID به شناسه پیام یا رویدادی اشاره می‌کنه که مستقیماً باعث ایجاد پیام فعلی شده. تفاوتشون اینه که با Correlation ID می‌فهمم چه رویدادهایی به یک فرآیند تعلق دارن، اما با Causation ID می‌فهمم هر رویداد در نتیجه پردازش کدوم پیام ایجاد شده. استفاده از هر دو در سیستم‌های توزیع‌شده به Tracing، Debugging و پیدا کردن علت خطا کمک می‌کنه.

**Example** در فرآیند خرید، رویدادهای OrderCreated، PaymentCompleted و ReceiptSent همگی Correlation ID یکسانی دارن. اما Causation ID رویداد PaymentCompleted به Message ID رویداد OrderCreated و Causation ID رویداد ReceiptSent به Message ID رویداد PaymentCompleted اشاره می‌کنه، به شرطی که هر رویداد مستقیماً در نتیجه پردازش رویداد قبلی ایجاد شده باشه.

**Follow-up questions** #232 برای Payload باینری حجیم در پیام‌رسانی چه راهی مناسب است؟ · #234 چطور مطمئن شویم اصلاح Routing پیام درست کار می‌کند؟

## 234. Event design review — How do you verify a routing fix?

چطور مطمئن شویم اصلاح Routing پیام درست کار می‌کند؟

> ابتدا مشخص می‌کنم هر نوع پیام باید به کدوم مقصد برسه و به کدوم مقصد نباید برسه. بعد با یک Integration Test، پیام کنترل‌شده‌ای رو وارد Broker می‌کنم و بررسی می‌کنم که Consumerهای مورد انتظار اون رو دریافت کنن و پیام به مسیرهای اشتباه نره. همچنین بررسی می‌کنم که پردازش پیام باعث انتشار ناخواسته رویداد جدید یا ایجاد Event Loop نشه. برای اطمینان از اینکه تغییر Routing روی مسیرهای قبلی تأثیر منفی نداشته، Regression Test انجام می‌دم و بعد از Deployment هم با استفاده از Log، Metric و Tracing رفتار واقعی سیستم رو بررسی می‌کنم.

**Example** فرض کن Worker پردازش تصاویر قبلاً هم برای تصاویر اصلی و هم برای تصاویر پردازش‌شده اجرا می‌شد. بعد از اصلاح Routing، یک فایل در مسیر uploads/ و یک فایل در مسیر processed/ قرار می‌دم و بررسی می‌کنم که فقط فایل اول باعث اجرای Worker بشه. همچنین مطمئن می‌شم ذخیره خروجی در مسیر processed/ باعث اجرای مجدد Worker نشه.

**Follow-up questions** #233 فرق correlationId و causationId چیست؟ · #235 چطور Consumer جدید را بدون ایجاد اثر واقعی آزمایش و منتشر کنیم؟

## 235. Event design review — How do you deploy a new consumer without side effects?

چطور Consumer جدید را بدون ایجاد اثر واقعی آزمایش و منتشر کنیم؟

> برای این کار از Shadow Deployment استفاده می‌کنم. Consumer جدید رو در یک Consumer Group یا Subscription مستقل اجرا می‌کنم تا پیام‌های واقعی رو بدون ایجاد اختلال در Consumer فعلی دریافت کنه. تمام Side Effectها مثل تغییر دیتابیس، فراخوانی سرویس‌های خارجی و انتشار Eventهای بعدی رو غیرفعال می‌کنم یا به محیط آزمایشی منتقل می‌کنم. بعد نتیجه پردازش، نرخ خطا و زمان پاسخ رو با نسخه فعلی مقایسه می‌کنم. اگر رفتار نسخه جدید مطابق انتظار باشه، اون رو به‌تدریج وارد مسیر اصلی پردازش می‌کنم و در صورت مشاهده مشکل، امکان Rollback به نسخه قبلی رو در نظر می‌گیرم.

**Example** فرض کن نسخه جدید Consumer محاسبه هزینه ارسال سفارش رو توسعه دادیم. اون رو در یک Consumer Group مستقل اجرا می‌کنم تا همون رویدادهای سفارش رو دریافت کنه، اما به‌جای تغییر مبلغ سفارش در دیتابیس اصلی، نتیجه محاسبات رو در یک محیط جداگانه ذخیره کنه. بعد هزینه محاسبه‌شده و عملکرد دو نسخه رو مقایسه می‌کنم و در صورت تأیید، نسخه جدید رو به‌تدریج جایگزین نسخه قبلی می‌کنم.

**Follow-up questions** #234 چطور مطمئن شویم اصلاح Routing پیام درست کار می‌کند؟ · #233 فرق correlationId و causationId چیست؟

## 1601. What is event-driven architecture (EDA)?

معماری Event-driven یا EDA چیست؟

> در این معماری سرویس‌ها با انتشار و دریافت خبر یک اتفاق با هم کار می‌کنن. مثلا سرویس پرداخت بعد از ثبت موفق سفارش، OrderPaid رو منتشر می‌کنه و سرویس‌های انبار و پیامک مستقل به آن واکنش نشان می‌دن. ناشر لازم نیست مصرف‌کننده‌ها رو یکی‌یکی فراخوانی کند.

**Example** در فروشگاه اگر سرویس پیامک قطع باشه، پرداخت همچنان ثبت می‌شه و رویداد از مسیر ماندگار بعدا به پیامک می‌رسد. برای این رفتار به تحویل مطمئن، Retry و جلوگیری از اثر تکراری نیاز داریم.

**Follow-up** Event Producer، Event Consumer، Message Broker، نحوه مدیریت Eventual Consistency و Transactional Outbox.

**کلیدواژه‌ها** EDA event driven architecture معماری رویداد محور معماری ایونت درایون

## 1602. What is a message broker and why is it used?

Message Broker چیست و چرا از آن استفاده می‌کنیم؟

> Broker واسطهٔ ارسال و دریافت پیام است. پیام رو از Producer می‌گیره، طبق قرارداد به مقصد می‌رساند و بسته به فناوری آن رو نگه می‌دارد تا Consumer بتواند در زمان مناسب بخواند. مزیت Broker جداسازی زمان اجرا و فراهم کردن Routing، Buffer و سازوکار Delivery/Retry است. این واسطه جای قرارداد Idempotency، Schema و مالکیت داده را نمی‌گیرد.

**Example** اگر صد درخواست تولید PDF یکجا برسد، صف RabbitMQ آنها رو نگه می‌دارد تا چهار Worker با ظرفیت خودشان مصرف کنند. این کار فشار روی API رو از ظرفیت پردازش جدا می‌کنه.

**Follow-up** تفاوت Queue و Pub/Sub، ACK و Publisher Confirm.

**کلیدواژه‌ها** message broker middleware broker واسطه پیام مسیج بروکر RabbitMQ Kafka

## 1603. What is the difference between an event producer and an event consumer?

تفاوت Event Producer و Event Consumer چیست؟

> Producer واقعیت رخ‌داده رو تولید و منتشر می‌کنه. Consumer آن واقعیت رو دریافت می‌کنه و رفتار مرتبط خودش رو انجام می‌ده. یک Producer ممکنه چند Consumer مستقل داشته باشه. Producer مسئول تعریف رخداد و انتشار قابل اتکا است، Consumer مسئول پردازش و ثبت نتیجه طبق Delivery Contract. ممکن است مصرف‌کننده‌ها سرعت و Failure Mode متفاوتی داشته باشند.

**Example** سرویس سفارش OrderShipped می‌فرستد. Consumer اعلان پیام مشتری رو آماده می‌کنه و Consumer گزارش زمان ارسال رو ثبت می‌کنه. هر دو قرارداد مشترک رویداد رو رعایت می‌کنن.

**Follow-up** Consumer Group و Fan-out، تفاوت Event و Command.

**کلیدواژه‌ها** producer consumer publisher subscriber event تولید کننده مصرف کننده ناشر مشترک

## 1604. How does synchronous communication differ from asynchronous messaging?

تفاوت ارتباط Synchronous و Asynchronous در پیام‌رسانی چیست؟

> در ارتباط هم‌زمان، فراخواننده برای تصمیم جاری منتظر نتیجه طرف مقابل است. در مدل غیرهم‌زمان، کار یا رویداد رو ثبت می‌کنه و نتیجه ممکنه بعدا برسد. پذیرش پیام توسط Broker به معنی تمام شدن کار مقصد نیست. Synchronous برای نتیجه فوری و کنترل خطای مستقیم مناسب است؛ Asynchronous وابستگی زمانی کمتر و Queue/Retry دارد ولی نیاز به وضعیت قابل مشاهده و Eventual Consistency ایجاد می‌کند.

**Example** برای استعلام موجودی قبل از تأیید خرید RPC با Deadline می‌خوام. برای ساخت فایل رسید بعد از ثبت پرداخت، کار رو به صف می‌دم و وضعیت جدا نگه می‌دارم.

**Follow-up** Timeout، Idempotency و پاسخ دیررس.

**کلیدواژه‌ها** sync async asynchronous synchronous messaging همزمان غیرهمزمان RPC

## 1605. What is the difference between an event and a queued job?

تفاوت Event با Job در Message Queue چیست؟

> Event بیان می‌کنه یک اتفاق قبلا رخ داده است، مثل InvoiceIssued. Job کاری است که باید انجام شود، مثل GenerateInvoicePdf، و ممکنه هنوز موفق نشده باشه. مصرف‌کننده رویداد می‌تونه چند اثر مستقل داشته باشه.

**Example** با انتشار OrderPaid حسابداری و ارسال هر دو باخبر می‌شن. برای تولید فایل، Job مشخص رو به Workerهای تولید PDF می‌دم تا هر Job توسط یک Worker پردازش شود.

**Follow-up** Command، Event، Job Status و Retry.

**کلیدواژه‌ها** event job command task job queue رویداد تسک کار صف دستور

## 1606. What is fan-out in an event-driven system?

Fan-out در معماری Event-driven چیست؟

> یک پیام ورودی به چند مقصد مستقل تحویل داده می‌شه تا هر مصرف‌کننده پردازش خودش رو انجام دهد. این با چند Worker روی یک صف کاری فرق دارد که کارها رو بین خود تقسیم می‌کنن. در Work Queue یک Job به یک Worker از گروه داده می‌شود، ولی در Fan-out هر Subscriber منطقی نسخه خودش را دریافت می‌کند. هر مقصد Ack و Retry مستقل دارد.

**Example** در RabbitMQ یک Exchange و سه صف مستقل برای مالی، انبار و ایمیل می‌سازم. اگر ایمیل کند شود، صف انبار همچنان جدا پیش می‌رود.

**Follow-up** Binding، Routing Key، Consumer Group و Backpressure.

**کلیدواژه‌ها** fanout fan-out pub sub پخش رویداد چند مصرف کننده exchange

## 1607. What is a Kafka topic and how does it relate to partitions?

Topic در Kafka چیست و چه ارتباطی با Partition دارد؟

> Topic یک جریان منطقی از رکوردهای مرتبط است که به یک یا چند Partition تقسیم می‌شه. هر Partition ترتیب خودش و شماره Offset جدا دارد. Consumer Group می‌تونه Partitionها رو بین اعضا تقسیم کند. Partition واحد توزیع داده، Ordering و Assignment به Consumer است. Key انتخابی، میزان Parallelism، Hot Partition و Retention روی رفتار Topic اثر می‌گذارند.

**Example** برای orders.events با شش Partition، شش Consumer در یک گروه معمولی می‌تونن هم‌زمان از Partitionهای متفاوت بخوانند. ترتیب کل Topic یکپارچه تضمین نمی‌شه.

**Follow-up** Partition Key، Offset و Consumer Group Rebalance.

**کلیدواژه‌ها** Kafka topic partition تاپیک پارتیشن offset

## 1608. What are choreography and orchestration in event-driven architecture?

Choreography و Orchestration در معماری رویدادمحور چه تفاوتی دارند؟

> در Choreography سرویس‌ها با شنیدن رویدادهای یکدیگر گردش کار رو جلو می‌برند. در Orchestration یک هماهنگ‌کننده وضعیت مراحل و فرمان بعدی رو مشخص می‌کنه. هر دو ممکنه با پیام‌رسانی پیاده شوند. در Choreography مالکیت جریان پراکنده و Coupling مستقیم کمتر است، اما Trace و Compensation دشوارتر می‌شود. در Orchestration وضعیت Workflow و Timeout در هماهنگ‌کننده پایدار مدیریت می‌شود.

**Example** برای خریدی با رزرو، پرداخت، ارسال و جبران، Orchestrator می‌تونه Timeout پرداخت و آزادسازی رزرو رو صریح کنترل کند. برای واکنش‌های مستقل به OrderPaid، Choreography ساده است.

**Follow-up** Saga، Compensation و Correlation ID.

**کلیدواژه‌ها** choreography orchestration هماهنگ کننده ساگا معماری رویداد

## 1609. What does eventual consistency mean in an event-driven workflow?

Eventual Consistency در سیستم Event-driven یعنی چه؟

> به‌روزرسانی در سرویس‌های مستقل لزوما در یک لحظه دیده نمی‌شه. اگر تغییر تازه‌ای ایجاد نشود و مسیر انتشار و پردازش سالم بماند، نسخه‌ها در نهایت به وضعیت سازگار می‌رسند. این مدل نیاز به Contract تازگی، Retry پایدار، Idempotency و حل تغییرات خارج از ترتیب دارد. برای عملیات حساس نمی‌توان صرفاً انتظار همگرایی را قبول کرد و مرجع معتبر لازم است.

**Example** ممکنه پرداخت ثبت شده ولی داشبورد تا چند ثانیه OrderPaid رو نگرفته باشه. رابط وضعیت رو «در حال به‌روزرسانی» نشان می‌ده. برای مانده قطعی از مالک داده می‌خوانم.

**Follow-up** Read-your-writes، Replication Lag و Versioning.

**کلیدواژه‌ها** eventual consistency سازگاری نهایی lag delayed event

## 1610. What is a poison message and how do you identify it?

Poison Message چیست و چطور آن را تشخیص دهیم؟

> پیامی است که پردازش آن بارها شکست می‌خورد و تکرار معمولی مشکلش رو حل نمی‌کنه، مثلا Payload ناقص یا نسخه ناسازگار. باید علت و تعداد تلاش رو ثبت کنیم و بعد از حد مشخص، پیام رو از مسیر عادی جدا کنیم. Poison Message را از شکست گذرای Dependency جدا می‌کنم؛ Retry بی‌حد منابع را اشغال می‌کند. پس از سقف مناسب، پیام با reason و eventId به DLQ می‌رود و بعد از اصلاح Redrive می‌شود.

**Example** اگر quantity در یک پیام مقدار منفی و خلاف قرارداد باشه، Retry بی‌پایان صف رو معطل می‌کنه. با ثبت علت در DLQ بعد از بررسی داده یا کد می‌تونیم آن رو دوباره پردازش کنیم.

**Follow-up** تشخیص Transient Error از Permanent Error، Dead Letter Queue.

**کلیدواژه‌ها** poison message bad message DLQ retry پیام خراب

## 1611. What does queue durable=true do in RabbitMQ?

پراپرتی durable: true در Queue ربیت‌ام‌کیو چه کاری انجام می‌دهد؟

> Durable یعنی خود تعریف صف برای Restart Broker ماندگار است. برای نگهداری پیام‌های کاری، ماندگاری پیام و تضمین انتشار رو هم باید مطابق نوع صف تنظیم کرد. durable به‌تنهایی تأیید پردازش رو تضمین نمی‌کنه. Durable بودن صف تعریف آن را در Restart حفظ می‌کند ولی قابلیت دوام محتوا به نوع Queue، Persistent Message، Confirm و سازوکار Replication وابسته است.

**Example** در NestJS از queueOptions: { durable: true } برای صف orders استفاده می‌کنم و پیام‌های مهم رو ماندگار منتشر می‌کنم. بعد از Restart در تست باید صف و پیام‌های تأییدشدهٔ معوق باقی بمانند.

```ts
// NestJS RMQ microservice options
{
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://broker'],
    queue: 'orders.queue',
    queueOptions: { durable: true },
    noAck: false,
  },
}
```

**Follow-up** فرق Queue Durability با Persistent Message و Publisher Confirm.

**کلیدواژه‌ها** durable queueOptions RabbitMQ ماندگاری صف

## 1612. What does the exclusive queue property do?

پراپرتی exclusive در RabbitMQ چه کاری می‌کند؟

> صف Exclusive به اتصالی که آن رو اعلام کرده محدود است و با پایان آن اتصال حذف می‌شه. برای صف‌های موقتی پاسخ یک Client کاربرد دارد و برای صف مشترک Workerهای چند Pod مناسب نیست. طول عمر Exclusive Queue به Connection مالک وابسته است. اگر Connection قطع و بازسازی شود باید Queue/Binding جدید ساخته شود و سایر Connectionها نباید آن را مشترک مصرف کنند.

**Example** برای یک Client RPC می‌شه صف پاسخ با نام تولیدشده و exclusive تعریف کرد. اگر Podهای دیگر بخواهند همان صف رو مصرف کنند، محدودیت مالکیت اتصال مشکل ایجاد می‌کنه.

**Follow-up** فرق Exclusive و Auto-delete و رفتار هنگام قطع Connection.

**کلیدواژه‌ها** exclusive exclusive queue RabbitMQ صف اختصاصی

## 1613. What does autoDelete mean on a RabbitMQ queue?

پراپرتی autoDelete یا auto-delete در RabbitMQ چه کاری انجام می‌دهد؟

> صف Auto-delete که دست‌کم یک Consumer داشته، پس از جدا شدن آخرین Consumer حذف می‌شه. تعریف صف و پیام‌های باقیمانده همراه آن از بین می‌روند. صفی که هرگز Consumer نداشته الزاماً با این ویژگی حذف نمی‌شه. Auto-delete بعد از از دست رفتن آخرین Consumer فعال رفتار می‌کند و با exclusive که به مالک Connection وابسته است متفاوت است. روی Queue کاری پایدار Production باید کاربردش سنجیده شود.

**Example** برای اشتراک زندهٔ موقت مناسبه. برای صف ثبت فاکتور که باید تا برگشت Worker پیام‌ها رو نگه دارد autoDelete رو فعال نمی‌کنم.

**Follow-up** فرق Auto-delete با x-expires و Exclusive.

**کلیدواژه‌ها** autoDelete auto-delete queue صف موقت حذف خودکار

## 1614. What do persistent and deliveryMode=2 mean in RabbitMQ?

پراپرتی persistent و deliveryMode=2 در پیام RabbitMQ چه معنی دارند؟

> در AMQP 0-9-1 حالت ۲ پیام رو ماندگار علامت می‌زند و حالت ۱ موقت است. در صف کلاسیک Durable، برای پذیرش قابل اتکا از پیام ماندگار همراه Publisher Confirm استفاده می‌کنم. رفتار دقیق ذخیره و بازتکثیر به نوع صف وابسته است.

**Example** در amqplib انتشار با گزینه persistent: true انجام می‌شه. قطع شدن شبکه قبل از دریافت Confirm هنوز نتیجه رو مبهم می‌کنه، پس تکرار امن با messageId لازم است.

**Follow-up** Delivery Mode، نوع Queue و Publisher Confirms.

**کلیدواژه‌ها** persistent deliveryMode delivery_mode RabbitMQ ماندگاری پیام

## 1615. What is the difference between x-message-ttl and message expiration?

تفاوت x-message-ttl و پراپرتی expiration پیام در RabbitMQ چیست؟

> x-message-ttl محدودیت عمر پیام‌ها رو در یک صف مشخص می‌کنه. expiration عمر همان پیام رو هنگام انتشار تعیین می‌کنه. وقتی هر دو باشن، محدودیت کوتاه‌تر اعمال می‌شه. واحد زمان میلی‌ثانیه است و expiration در AMQP 0-9-1 به صورت رشته می‌آید.

**Example** صف اعلان می‌گوید TTL برابر ۶۰ هزار باشه ولی پیام کد یک‌بارمصرف expiration برابر ۱۰ هزار دارد. پس آن پیام بعد از حدود ده ثانیه دیگر برای تحویل معتبر نیست.

**Follow-up** تفاوت Message TTL با Queue TTL، نحوه Dead-letter شدن.

**کلیدواژه‌ها** x-message-ttl expiration TTL per message عمر پیام

## 1616. What does x-expires control in RabbitMQ?

پراپرتی x-expires در RabbitMQ چه چیزی را کنترل می‌کند؟

> عمر خود صفِ بدون استفاده رو تعیین می‌کنه. با منقضی شدن صف، تعریف و محتوای آن حذف می‌شه. x-expires برای عمر پیام‌های داخل صف استفاده نمی‌شه. x-expires برحسب زمان عدم استفاده صف عمل می‌کند و با x-message-ttl برای انقضای پیام‌ها متفاوت است. برای صف Dynamic موقت مناسب است و حذف آن تمام پیام‌های باقیمانده را متاثر می‌کند.

**Example** صف موقتی پاسخ رو می‌شه با x-expires برابر ۳۰۰۰۰۰ ساخت تا اگر مدت مجاز بدون استفاده ماند پاک شود. صف اصلی سفارش باید طبق نیاز نگهداری شود.

**Follow-up** فرق x-expires و x-message-ttl، Lifecycle Queue.

**کلیدواژه‌ها** x-expires expires queue TTL انقضای صف

## 1617. What does x-dead-letter-exchange do?

پراپرتی x-dead-letter-exchange در RabbitMQ چه کاری می‌کند؟

> Exchange مقصد برای پیام‌هایی است که از صف اولیه Dead-letter می‌شن، مثلا پس از Reject بدون Requeue یا انقضای TTL پیام. این Exchange باید مسیر Binding به صف مقصد داشته باشه تا پیام قابل رسیدگی شود. برای مسیر DLX باید Exchange و Binding مقصد وجود داشته و دسترسی لازم برقرار باشد. عدم امکان Routing یا خرابی مقصد می‌تواند رفتار از دست رفتن پیام را مطابق نوع Queue ایجاد کند؛ آن را تست می‌کنم.

**Example** برای orders.queue، orders.dlx رو مقصد خطا می‌ذارم و orders.failed رو به آن متصل می‌کنم. پیام نامعتبر رو NACK با requeue=false می‌کنم تا به مسیر خطا برود.

**Follow-up** Routing، NACK، TTL و DLQ Redrive.

**کلیدواژه‌ها** x-dead-letter-exchange DLX dead letter exchange صف خطا

## 1618. What does x-dead-letter-routing-key do?

پراپرتی x-dead-letter-routing-key در RabbitMQ چه کاری انجام می‌دهد؟

> هنگام Dead-letter کردن، Routing Key جدید رو برای انتشار به DLX تعیین می‌کنه. در نبود این تنظیم، کلید یا کلیدهای اصلی پیام طبق رفتار Broker استفاده می‌شن. Binding مقصد باید با کلید مورد انتظار هماهنگ باشه.

**Example** برای سفارش با Routing Key برابر order.created، کلید خطا رو orders.failed می‌ذارم تا همه شکست‌ها به صف مخصوص خطا برسند.

**Follow-up** Binding و مسیریابی پیام برگشتی، x-death Header.

**کلیدواژه‌ها** x-dead-letter-routing-key routing key DLQ کلید مسیریابی

## 1619. What does mandatory=true do when publishing a RabbitMQ message?

گزینه mandatory: true هنگام Publish پیام در RabbitMQ چه کاربردی دارد؟

> اگر Exchange نتواند پیام رو به هیچ صفی مسیریابی کند، پیام Mandatory به Publisher برگردانده می‌شه. برنامه باید رخداد Return رو مدیریت کند. Confirm موفق به‌تنهایی تضمین نمی‌کنه پیام به صف موردنظر رسیده باشه.

**Example** اگر Routing Key پیام اشتباه باشه، amqplib رویداد return رو می‌گیره. در نبود mandatory ممکنه پیام بی‌مسیر حذف شود و برنامه دیر متوجه خطا شود.

**Follow-up** basic.return، Publisher Confirm و Alternate Exchange.

**کلیدواژه‌ها** mandatory basic.return publisher confirm unroutable RabbitMQ

## 1620. What does x-max-length limit on a RabbitMQ queue?

پراپرتی x-max-length در RabbitMQ چه چیزی را محدود می‌کند؟

> حد تعداد پیام‌های آمادهٔ تحویل در یک صف رو مشخص می‌کنه. پیام‌های تحویل‌شده ولی تأییدنشده در این شمارش محدودیت طول صف وارد نمی‌شن. با رسیدن به سقف، سیاست Overflow تعیین می‌کنه چه اتفاقی بیفتد. صف طولانی باعث Memory، Disk و Latency بالا می‌شود؛ علاوه بر x-max-length، حجم بایت و Age پیام را پایش می‌کنم. unacked با Prefetch محدود می‌شود، نه صرفاً طول صف.

**Example** برای صف پیش‌نمایش تعداد پیام آماده رو مثلا به ده‌هزار محدود می‌کنم. برای صف حساس مالی بدون تصمیم دربارهٔ Reject یا Dead-letter سقف کورکورانه نمی‌ذارم.

**Follow-up** فرق Ready و Unacked، Overflow Policy و Backpressure.

**کلیدواژه‌ها** x-max-length queue length max length overflow ظرفیت صف

## 1621. What does x-overflow=reject-publish change?

پراپرتی x-overflow با مقدار reject-publish چه تغییری ایجاد می‌کند؟

> وقتی صف به حد طول خود برسد، انتشار جدید رو برای آن صف رد می‌کنه. با Publisher Confirm ناشر می‌تونه رد انتشار رو تشخیص دهد. در سیاست drop-head معمولا پیام آماده قدیمی‌تر کنار گذاشته می‌شه. Producer باید نتیجه NACK را شکست Publish در مسیر مربوط بداند و با Backpressure یا Retry محدود واکنش دهد. drop-head ممکن است پیام قدیمی را حذف کند و برای کار حساس بدون سیاست جبران مناسب نیست.

**Example** برای کار مهم، ترجیح می‌دم Publisher از عدم پذیرش خبر داشته باشه و با فشار کنترل‌شده دوباره تلاش کند. برای داده گذرا حذف قدیمی‌ها ممکنه قابل قبول باشه.

**Follow-up** Publisher Confirm ناموفق، سیاست پذیرش و retry.

**کلیدواژه‌ها** x-overflow reject-publish drop-head RabbitMQ سیاست سرریز

## 1622. What does x-queue-type=quorum select?

پراپرتی x-queue-type با مقدار quorum در RabbitMQ چه کاری انجام می‌دهد؟

> نوع صف رو مشخص می‌کنه. Quorum Queue با عضویت و تکثیر مبتنی بر اجماع کار می‌کنه و هدفش تحمل خرابی گره‌هاست. صف کلاسیک و Quorum رفتار و هزینه متفاوتی دارند. نوع صف باید با تنظیمات و نیاز ماندگاری سازگار باشه.

**Example** برای orders.queue مهم از x-queue-type: quorum روی چند گره استفاده می‌کنم و خرابی یک عضو رو در محیط آزمایش با Publish Confirm و مصرف بررسی می‌کنم.

**Follow-up** Replication، Quorum و سیاست Failover.

**کلیدواژه‌ها** x-queue-type quorum classic queue type RabbitMQ

## 1623. What does the RabbitMQ redelivered flag tell a consumer?

پراپرتی redelivered در پیام RabbitMQ چه چیزی نشان می‌دهد؟

> اگر true باشه، Broker نشان می‌ده این پیام قبلا تحویل شده و دوباره تحویل شده است. این پرچم ثابت نمی‌کنه اثر کسب‌وکار قبلی موفق بوده یا ناموفق. برای تصمیم درباره اثر تکراری از کلید یکتا استفاده می‌کنم. redelivered یک علامت کمکی برای مشاهده تحویل مجدد است و برای تشخیص یکتایی اثرکسب‌وکار کافی نیست؛ حتی پیام Publish تکراری می‌تواند با false برسد.

**Example** Worker قبلی موجودی رو کم کرده و قبل ACK قطع شده. redelivered=true می‌تونه دیده شود، اما فقط بررسی Inbox مشخص می‌کنه آیا کاهش موجودی انجام شده است.

**Follow-up** Delivery Tag، ACK، Inbox و Idempotency.

**کلیدواژه‌ها** redelivered redelivery delivery flag تحویل مجدد

## 1624. What is a consumerTag in RabbitMQ?

پراپرتی consumerTag در RabbitMQ چه کاربردی دارد؟

> شناسه یک Subscription مصرف‌کننده روی Channel است. کلاینت یا Broker آن رو تعیین می‌کنه و می‌شه از آن برای شناسایی و لغو همان مصرف‌کننده استفاده کرد. شناسه پیام یا Delivery Tag نیست. consumerTag برای لغو Subscription مانند basic.cancel و رهگیری Consumer است. Delivery Tag شناسه تحویل روی Channel برای ACK است و Event ID توسط دامنه یا Publisher تعیین می‌شود.

**Example** وقتی نمونه سرویس سفارش در حال Shutdown است، با Tag مصرف‌کننده دریافت کار جدید رو متوقف می‌کنم و برای تحویل‌های جاری تصمیم ACK یا بازتحویل می‌گیرم.

**Follow-up** Channel، Consumer Cancellation و Graceful Shutdown.

**کلیدواژه‌ها** consumerTag consumer tag basic.cancel shutdown RabbitMQ

## 1625. What does the headers property carry in a RabbitMQ message?

پراپرتی headers در پیام RabbitMQ چه چیزی را منتقل می‌کند؟

> Headers مجموعه Metadata دلخواه برنامه است. می‌شه نسخه قرارداد، شناسه رهگیری یا اطلاعات لازم برای Routing با Headers Exchange رو در آن قرار داد. Headerها نباید تنها مرجع احراز هویت یا حقیقت مالی باشن. Headers می‌توانند Correlation ID، Causation ID یا Schema Version داشته باشند، ولی Payload و Header باید اعتبارسنجی شوند؛ در Log اطلاعات حساس را حذف می‌کنم.

**Example** هدرهای schemaVersion و traceId رو کنار Payload می‌ذارم. مصرف‌کننده نسخه رو بررسی و traceId رو در لاگ ثبت می‌کنه. داده حساس مشتری رو داخل Header یا لاگ کپی نمی‌کنم.

**Follow-up** Headers Exchange، Trace ID و Schema Evolution.

**کلیدواژه‌ها** headers header exchange schemaVersion traceId metadata

## 1626. What does bootstrap.servers configure in Kafka?

پراپرتی bootstrap.servers در Kafka چه کاری انجام می‌دهد؟

> فهرست اولیه نشانی‌های Broker برای کشف Metadata خوشه رو تعیین می‌کنه. Client بعد از اتصال، اطلاعات Brokerها و Leaderهای پارتیشن رو از خوشه می‌گیره. لازم نیست تمام اعضا در Bootstrap باشن ولی چند نشانی معتبر مقاومت شروع رو بهتر می‌کنه.

**Example** در KafkaJS گزینه client.brokers نقش مشابه دارد. برای مثال سه آدرس داخلی Broker می‌دم تا خرابی یکی مانع کشف اولیه نشود.

**Follow-up** Advertised Listeners، Metadata و Broker Leader.

**کلیدواژه‌ها** bootstrap.servers brokers bootstrap Kafka KafkaJS

## 1627. How do group.id and client.id differ in Kafka?

تفاوت group.id و client.id در Kafka چیست؟

> group.id هویت گروه مصرف و محل مدیریت offsetهای ثبت‌شده آن رو مشخص می‌کنه. client.id برای شناسایی Client در درخواست‌ها، متریک و ردیابی سمت Broker مفید است. تغییر client.id معمولا گروه مصرف رو مستقل نمی‌کنه.

**Example** Consumerهای مالی از group.id=billing و انبار از group.id=inventory استفاده می‌کنن. هر نمونه می‌تونه client.id متمایز داشته باشه تا پایش آن ساده شود.

**Follow-up** Offset Scope، Consumer Group و Client Metrics.

**کلیدواژه‌ها** group.id client.id groupId clientId Kafka consumer group

## 1628. What does the producer acks setting control in Kafka?

پراپرتی acks در Producer کافکا چه چیزی را کنترل می‌کند؟

> acks سطح تأیید مورد انتظار برای ارسال رکورد رو تعیین می‌کنه. ۰ منتظر پاسخ Broker نمی‌مونه، ۱ منتظر ثبت Leader است و all یا -1 منتظر تأیید همه اعضای فعلی ISR با رعایت حداقل ISR می‌مونه. حالت all هزینه و دوام متفاوتی دارد.

**Example** برای رویداد مالی acks=all رو با ضریب تکثیر سه و min.insync.replicas=2 بررسی می‌کنم. اگر ISR به یک عضو برسد، ترجیح می‌دم نوشتن خطا بدهد تا تضمین موردنظر تضعیف نشود.

```properties
acks=all
enable.idempotence=true
# Topic config, with replication factor 3:
# min.insync.replicas=2
```

**Follow-up** ISR، min.insync.replicas و اثر خرابی Leader.

**کلیدواژه‌ها** acks acks=0 acks=1 acks=all min.insync.replicas producer Kafka

## 1629. What does enable.idempotence do for a Kafka producer?

پراپرتی enable.idempotence در Kafka Producer چه کاربردی دارد؟

> برای جلوگیری از بعضی ثبت‌های تکراری ناشی از تلاش دوباره یک Producer در Broker است. شناسه و شماره توالی Producer به تشخیص ارسال مجدد کمک می‌کنن. این قابلیت شناسه رویداد کسب‌وکار یا Idempotency مصرف‌کننده رو حذف نمی‌کنه.

**Example** اگر تأیید یک Batch به Producer نرسد و Client همان ارسال رو Retry کند، Idempotent Producer برای جلوگیری از ثبت دوباره آن مفید است. انتشار مجدد مستقل OrderPaid همچنان باید جدا کنترل شود.

**Follow-up** Producer Retry، max.in.flight و محدودیت Exactly-once.

**کلیدواژه‌ها** enable.idempotence idempotent producer Kafka KafkaJS idempotency

## 1630. What does max.in.flight.requests.per.connection limit?

پراپرتی max.in.flight.requests.per.connection در Kafka چه چیزی را محدود می‌کند؟

> تعداد درخواست‌های ارسال‌شده و هنوز بی‌پاسخ روی هر اتصال Producer رو محدود می‌کنه. بالا بودن آن می‌تونه توان ارسال رو زیاد کند. بدون Idempotence و با Retry ممکنه ترتیب Batchها عوض شود. برای تنظیمات Idempotent Producer محدودیت‌های Client رو رعایت می‌کنم.

**Example** اگر ارسال A خطا بخورد و B زودتر ثبت شود، Retry A بدون تضمین مناسب ممکنه ترتیب A و B رو تغییر دهد. برای رویداد سفارش ترتیب ثبت مهمه.

**Follow-up** Idempotence، Retry و حفظ ترتیب در Partition.

**کلیدواژه‌ها** max.in.flight.requests.per.connection maxInFlightRequests order producer

## 1631. How do retries and delivery.timeout.ms interact in Kafka?

تفاوت retries و delivery.timeout.ms در Kafka Producer چیست؟

> retries سقف تعداد تلاش دوباره رو تعیین می‌کنه و delivery.timeout.ms بودجه زمانی تحویل و گزارش موفقیت یا شکست رکورد رو محدود می‌کنه. رسیدن به سقف زمان یا خطای غیرقابل بازیابی می‌تونه قبل از مصرف تمام تلاش‌ها ارسال رو ناموفق کند.

**Example** اگر زمان مجاز تحویل سفارش ۳۰ ثانیه باشه، retries خیلی زیاد نباید باعث انتظار نامحدود درخواست شود. در KafkaJS نام و رفتار گزینه‌های Retry متفاوت است و مستند Client رو می‌سنجم.

**Follow-up** request.timeout.ms، Backoff و مدیریت زمان کل درخواست.

**کلیدواژه‌ها** retries delivery.timeout.ms request.timeout.ms retry timeout Kafka

## 1632. What does linger.ms control in a Kafka producer?

پراپرتی linger.ms در Kafka Producer چه کاری انجام می‌دهد؟

> فرصت کوتاهی برای پر شدن Batch قبل از ارسال می‌ده. وقتی Batch پر شود ممکنه زودتر فرستاده شود. مقدار بیشتر می‌تونه تعداد درخواست شبکه رو کم کند اما برای پیام‌های پراکنده تأخیر اضافه دارد. Batch کامل زودتر ارسال می‌شود و linger در بار کم احتمالاً Latency بیشتری می‌دهد. مقدار را با batch.size، Throughput، شبکه و p99 Publish تنظیم می‌کنم.

**Example** در ارسال لاگ پرحجم، چند میلی‌ثانیه انتظار برای دسته‌بندی ارزش دارد. برای اعلان فوری، Latency واقعی رو با مقدار کم در بار نماینده بررسی می‌کنم.

**Follow-up** batch.size، Throughput، Latency و تنظیمات KafkaJS.

**کلیدواژه‌ها** linger.ms lingerMs batching latency Kafka

## 1633. What does batch.size control in Kafka?

پراپرتی batch.size در Producer کافکا چه چیزی را تعیین می‌کند؟

> اندازه هدف دستهٔ رکوردهایی رو که Producer برای هر پارتیشن کنار هم می‌گذارد مشخص می‌کنه. این تنظیم حد اندازه تمام پیام‌های یک Topic نیست. فرستادن یک Batch می‌تونه با پر شدن اندازه یا رسیدن مهلت Linger رخ دهد.

**Example** برای پیام‌های حدود یک کیلوبایت، Batch چند ده کیلوبایتی می‌تونه تعداد ارسال‌ها رو کم کند. هم حافظه Producer و هم اندازه مجاز رکورد در Broker رو بررسی می‌کنم.

**Follow-up** linger.ms، max.request.size و ظرفیت حافظه Producer.

**کلیدواژه‌ها** batch.size batchSize Kafka producer batch

## 1634. What does compression.type change in Kafka?

پراپرتی compression.type در Kafka چه کاری انجام می‌دهد؟

> الگوریتم فشرده‌سازی داده تولیدشده رو در Producer تعیین می‌کنه. گزینه‌هایی مثل lz4 یا zstd بسته به Client پشتیبانی می‌شن. فشرده‌سازی معمولا ترافیک و حجم ذخیره رو کم می‌کنه و هزینه پردازش اضافه دارد. compression در سطح Batch می‌تواند CPU Producer/Consumer را بیشتر و مصرف شبکه و Disk را کمتر کند. الگوریتم را با اندازه Batch، نوع Payload و Benchmark واقعی انتخاب می‌کنم.

**Example** برای JSONهای تکرارشونده، مصرف CPU و اندازه Batch رو با lz4 و zstd روی داده مشابه مقایسه می‌کنم. فشرده‌سازی فایل تصویری از قبل فشرده ممکنه سود کمی داشته باشه.

**Follow-up** نسبت Compression، مصرف CPU و Benchmark.

**کلیدواژه‌ها** compression.type compression Kafka lz4 zstd gzip

## 1635. What does auto.offset.reset=latest do in a new Kafka consumer group?

پراپرتی auto.offset.reset با مقدار latest در گروه مصرف جدید Kafka چه کاری می‌کند؟

> اگر گروه Offset معتبر برای آن پارتیشن نداشته باشه، latest خواندن رو از انتهای فعلی لاگ شروع می‌کنه. earliest از ابتدای داده باقی‌مانده می‌خواند. وقتی Offset معتبر موجود است، تنظیم reset آن رو خودکار تغییر نمی‌ده.

**Example** گروه جدید گزارش که باید سفارش‌های قدیمی رو هم حساب کند با earliest شروع می‌کنه. گروه اعلان لحظه‌ای که فقط اتفاق‌های بعد از شروع رو می‌خواد ممکنه latest رو انتخاب کند.

**Follow-up** Offset موجود، Replay و تغییر تعداد Partition.

**کلیدواژه‌ها** auto.offset.reset latest earliest none fromBeginning KafkaJS

## 1636. What does enable.auto.commit=false change for a Kafka consumer?

پراپرتی enable.auto.commit: false در Kafka Consumer چه تغییری ایجاد می‌کند؟

> ثبت خودکار Offset رو غیرفعال می‌کنه تا برنامه بعد از رسیدن کار به نقطه اطمینان، ثبت Offset رو مدیریت کند. خودکار نبودن Commit به معنی Exactly-once نیست و ممکنه پس از Crash پیام دوباره تحویل شود. Manual Commit باید Offset پیام بعدی پس از آخرین رکورد متوالی موفق را ثبت کند. خرابی بعد از Side Effect و قبل Commit باعث Redelivery می‌شود و Idempotency مقصد لازم است.

**Example** اگر ثبت فاکتور موفق باشه ولی برنامه قبل از commit Offset قطع شود، دوباره همان رکورد رو می‌خواند. ثبت یکتای شناسه فاکتور مانع ایجاد فاکتور اضافه می‌شه.

**Follow-up** زمان Commit بعد از Commit DB، تفاوت Idempotency و Exactly-once.

**کلیدواژه‌ها** enable.auto.commit autoCommit commitOffsets Kafka Consumer

## 1637. What does max.poll.records limit in Kafka?

پراپرتی max.poll.records در Kafka Consumer چه چیزی را محدود می‌کند؟

> حداکثر تعداد رکوردهایی که یک فراخوانی poll به برنامه برمی‌گرداند رو تعیین می‌کنه. این تنظیم به‌تنهایی اندازه دریافت بایتی از Broker رو محدود نمی‌کنه. اندازه پردازش رو با مهلت Poll و حافظه برنامه هماهنگ می‌کنم.

**Example** اگر هر رکورد حدود نیم ثانیه کار بخواهد، Batch صدتاییِ سری ممکنه پنجاه ثانیه طول بکشد. تعداد رکورد و ظرفیت پردازش رو طوری تنظیم می‌کنم که گروه بی‌دلیل Rebalance نشود.

**Follow-up** max.poll.interval.ms، Backpressure و Consumer Rebalance.

**کلیدواژه‌ها** max.poll.records max poll records batch Kafka

## 1638. How do session.timeout.ms and heartbeat.interval.ms differ in Kafka?

تفاوت session.timeout.ms و heartbeat.interval.ms در Kafka Consumer چیست؟

> در پروتکل کلاسیک گروه، Session Timeout مهلت تشخیص از دست رفتن عضو گروه است و Heartbeat Interval فاصله ارسال اعلان زنده بودن است. فاصله Heartbeat باید با مهلت Session هماهنگ باشه. در پروتکل‌های جدید گروه بعضی تنظیمات در سمت Broker کنترل می‌شن.

**Example** اگر Session Timeout خیلی کم باشه، وقفه موقت شبکه باعث خروج عضو و Rebalance می‌شه. Heartbeat سالم هم جای سنجش پیشرفت واقعی پردازش رو نمی‌گیره.

**Follow-up** max.poll.interval.ms، تفاوت Session و پیشرفت پردازش.

**کلیدواژه‌ها** session.timeout.ms heartbeat.interval.ms sessionTimeout heartbeatInterval KafkaJS

## 1639. What do retention.ms and cleanup.policy configure in a Kafka topic?

پراپرتی‌های retention.ms و cleanup.policy در Kafka Topic چه کاربردی دارند؟

> cleanup.policy نوع مدیریت تاریخچه لاگ مانند delete یا compact رو مشخص می‌کنه. در سیاست delete، retention.ms بازه نگهداری زمانی قبل از واجد شرایط شدن Segmentهای قدیمی برای حذف رو تعیین می‌کنه. حذف دقیقا به‌ازای هر پیام در همان میلی‌ثانیه انجام نمی‌شه.

**Example** برای رویدادهای گزارش ممکنه هفت روز تاریخچه بخواهم. برای وضعیت آخر مشتری Compact رو بررسی می‌کنم. قبل از کوتاه کردن Retention باید نیاز Replay مصرف‌کننده‌ها رو بدانم.

**Follow-up** Retention بر اساس حجم، Log Compaction و Segment.

**کلیدواژه‌ها** retention.ms cleanup.policy compact delete retention Kafka

## 1640. What does specversion mean in a CloudEvents event?

پراپرتی specversion در CloudEvents چه چیزی را مشخص می‌کند؟

> نسخه مشخصات Envelope خود CloudEvents رو مشخص می‌کنه تا مصرف‌کننده بداند Metadata استاندارد رو چگونه تفسیر کند. نسخه Payload کسب‌وکار رو باید جدا با type یا dataschema یا قرارداد تعیین کرد. specversion نسخه قرارداد استاندارد CloudEvents است، نه نسخه Schema دامنه. Consumer ابتدا Envelope را مطابق specversion می‌خواند و سپس type/dataschema را اعتبارسنجی می‌کند.

**Example** در Event سفارش specversion برابر 1.0 است و type می‌تونه orders.paid.v2 باشه. تغییر نسخه Payload به v2 لزوما specversion رو عوض نمی‌کنه.

```json
{
  "specversion": "1.0",
  "type": "orders.paid.v2",
  "source": "/orders",
  "id": "evt-42",
  "subject": "orders/42",
  "datacontenttype": "application/json",
  "data": { "orderId": 42 }
}
```

**Follow-up** فرق Spec Version با Event Schema Version.

**کلیدواژه‌ها** specversion CloudEvents event version envelope

## 1641. What does the type attribute identify in a CloudEvents message?

پراپرتی type در یک CloudEvent چه کاربردی دارد؟

> نوع رویداد کسب‌وکار رو با نام مشخص می‌کنه تا مصرف‌کننده بفهمد کدام اتفاق رخ داده و Handler مربوط رو انتخاب کند. تعریف نام و نسخه رویداد باید در قرارداد توافق شده باشه. type نام پایدار رخداد و بخشی از Contract Routing و Dispatch است. تغییر ناسازگار Payload بهتر است با نسخه یا Schema صریح مدیریت شود.

**Example** type=orders.paid.v1 به Handler پرداخت‌شده می‌رسد ولی orders.cancelled.v1 رفتار لغو رو فعال می‌کنه. نوع ناشناخته رو طبق سیاست خطا ثبت می‌کنم.

**Follow-up** Event Contract، Naming و Schema Evolution.

**کلیدواژه‌ها** type event type CloudEvents eventName MessagePattern

## 1642. What do source and id identify in CloudEvents?

پراپرتی‌های source و id در CloudEvents چه کاری انجام می‌دهند؟

> source زمینه‌ای رو معرفی می‌کنه که رخداد در آن اتفاق افتاده و id شناسه رخداد در همان زمینه است. ترکیب این دو برای تشخیص یک رخداد تکراری استفاده می‌شه. id با شناسه Entity مثل orderId یکی نیست. id باید در scope تعریف‌شده source یکتا باشد. eventId ترکیبی برای Dedup مناسب است ولی subject یا entityId می‌تواند برای چند Event یکسان باشد.

**Example** source=/orders و id=evt-42 ممکنه پیام OrderPaid برای سفارش ۱۷ باشه. رویداد بعدی OrderShipped همان orderId رو دارد ولی شناسه رویداد تازه می‌گیره.

**Follow-up** Idempotent Consumer، Correlation ID و Aggregate ID.

**کلیدواژه‌ها** source id eventId CloudEvents deduplication شناسه رویداد

## 1643. What is the subject attribute for in CloudEvents?

پراپرتی subject در CloudEvents چه کاربردی دارد؟

> subject موضوع یا منبع مشخص‌تر رخداد در زمینه source رو مشخص می‌کنه و اختیاری است. می‌شه از آن برای فیلتر رویدادها بدون بررسی کل Payload استفاده کرد. subject یک شناسه مرتبط با Resource در محدوده source فراهم می‌کند و برای فیلتر و مشاهده جریان مفید است؛ جای id یکتای رخداد یا کنترل مجوز را نمی‌گیرد.

**Example** برای source=/orders، subject=orders/42 نشان می‌ده رویداد مربوط به کدام سفارش است. Consumer گزارش می‌تونه رویدادهای سفارش ۴۲ رو با آن دسته‌بندی کند.

**Follow-up** تفاوت Subject با source و شناسه Entity.

**کلیدواژه‌ها** subject CloudEvents subject routing event metadata

## 1644. What does the time attribute mean in a CloudEvents event?

پراپرتی time در CloudEvents چه زمانی را نشان می‌دهد؟

> در صورت وجود، زمان وقوع رخداد رو با قالب زمانی مشخص می‌کنه. این زمان با لحظه دریافت پیام در Consumer لزوما یکی نیست. برای رویداد دیررس می‌شه هر دو زمان رو جدا نگه داشت. time زمان Occurrence استاندارد و در صورت وجود طبق قالب زمانی مشخص است. Broker timestamp و receivedAt را جدا برای Lag و Late Arrival نگه می‌دارم.

**Example** اگر پرداخت ساعت ۱۰ انجام شده ولی به‌علت خرابی شبکه ساعت ۱۰:۰۵ مصرف شود، time برای رخداد پرداخت همان ساعت ۱۰ است. زمان دریافت برای اندازه‌گیری Lag ثبت می‌شه.

**Follow-up** Event Time، Processing Time و Watermark.

**کلیدواژه‌ها** time event time timestamp CloudEvents processing time

## 1645. How do data, datacontenttype and dataschema differ in CloudEvents?

تفاوت پراپرتی‌های data، datacontenttype و dataschema در CloudEvents چیست؟

> data محتوای کسب‌وکار رخداد است، datacontenttype در صورت وجود نوع رسانه آن محتوا رو توصیف می‌کنه و dataschema در صورت وجود مرجعی برای Schema همان داده است. قرارداد باید نوع و واحد فیلدهای مالی رو به‌روشنی مشخص کند.

**Example** برای data={"orderId":42,"amount":50000}، نوع محتوا application/json است و dataschema می‌تونه به نسخه قرارداد OrderPaid اشاره کند. Consumer قبل از اثر مالی داده رو اعتبارسنجی می‌کنه.

**Follow-up** Schema Registry، Content-Type و سازگاری نسخه‌ها.

**کلیدواژه‌ها** data datacontenttype dataschema payload CloudEvents schema

## 1646. What does noAck=false configure in NestJS RabbitMQ transport?

پراپرتی noAck: false در NestJS RabbitMQ چه کاری انجام می‌دهد؟

> noAck=false یعنی Manual Acknowledgement فعال هست. بعد از اینکه Handler کار تجاری رو با موفقیت انجام داد، باید روی همون Channel به Broker پیام ACK بده. اگر Consumer قبل از ACK قطع بشه، Broker می‌تونه Message رو دوباره تحویل بده. به همین دلیل Manual ACK رو همراه با Idempotent Consumer استفاده می‌کنم.

**Example** از RmqContext، پیام و Channel رو می‌گیرم. بعد از commit فاکتور channel.ack(message) می‌زنم. در خطای دائمی طبق مسیر DLQ، NACK بدون Requeue می‌دم.

```ts
@EventPattern('orders.paid')
async handlePaid(@Payload() event: OrderPaid, @Ctx() ctx: RmqContext) {
  // Idempotent operation; failure uses the configured retry/DLQ path.
  await this.invoiceService.createIdempotently(event);
  ctx.getChannelRef().ack(ctx.getMessage());
}
```

**Follow-up** prefetchCount، ACK بعد از Commit و NACK بدون Requeue.

**کلیدواژه‌ها** noAck false RmqContext manual ack NestJS RabbitMQ

## 1647. What does prefetchCount configure in NestJS RabbitMQ transport?

پراپرتی prefetchCount در NestJS RabbitMQ چه کاری می‌کند؟

> prefetchCount تعداد Messageهایی رو محدود می‌کنه که به Consumer تحویل داده شدن ولی هنوز ACK نشدن. این تنظیم برای Backpressure و توزیع مناسب کار بین Consumerها مفیده. ازش به‌عنوان جایگزین محدودیت Concurrency داخل خود Worker استفاده نمی‌کنم، چون کنترل Delivery و اجرای هم‌زمان کار دو موضوع مرتبط ولی متفاوت هستن.

**Example** برای Worker با توان پردازش دو سفارش هم‌زمان، prefetchCount نزدیک دو رو همراه noAck=false آزمایش می‌کنم. بعد از تکمیل هر سفارش و ACK، Broker می‌تونه پیام تازه بدهد.

**Follow-up** Manual ACK، تعداد Workerها و Backpressure.

**کلیدواژه‌ها** prefetchCount noAck prefetch NestJS RabbitMQ concurrency

## 1648. What does producerOnlyMode configure in NestJS Kafka transport?

پراپرتی producerOnlyMode در NestJS Kafka چه کاربردی دارد؟

> وقتی Client فقط برای انتشار رویداد استفاده می‌شه، این گزینه ثبت Consumer Group رو برای دریافت پاسخ غیرفعال می‌کنه. برای مسیر Request-Response که نیاز به Consumer پاسخ دارد مناسب نیست. Producer-only برای Clientی است که پاسخ RPC دریافت نمی‌کند و نیاز به Reply Consumer ندارد. تنظیم اشتباه در مسیر send یا Request-Response باعث نبود مسیر دریافت نتیجه می‌شود.

**Example** سرویس سفارش صرفا OrderPaid رو با emit می‌فرستد، پس Client مخصوص Producer می‌تونه از producerOnlyMode=true استفاده کند. برای send منتظر پاسخ قیمت‌گذاری، Client مناسب درخواست و پاسخ می‌سازم.

**Follow-up** تفاوت emit و send و Reply Topic.

**کلیدواژه‌ها** producerOnlyMode NestJS Kafka emit send consumer group

## 1649. What do attempts and backoff do when enqueueing a BullMQ job?

پراپرتی‌های attempts و backoff در BullMQ چه کاری انجام می‌دهند؟

> attempts حداکثر تعداد کل تلاش‌های اجرای Job رو مشخص می‌کنه و backoff فاصله تلاش‌های بعد از شکست رو تعیین می‌کنه. می‌شه از تأخیر ثابت یا نمایی استفاده کرد. خطای دائمی رو نباید بی‌جهت چند بار اجرا کرد. Retry فقط برای Error گذرا مناسب است و attempts شامل تلاش اولیه نیز می‌شود. Backoff نمایی و در صورت پشتیبانی Jitter باعث کاهش Retry Storm می‌شوند؛ Job باید Idempotent باشد.

**Example** برای سرویس ایمیل با خرابی موقت، attempts: 4 و backoff: { type: 'exponential', delay: 1000 } در نظر می‌گیرم. تلاش اول هم جزو آن چهار مورد است.

```ts
await queue.add(
  "send-receipt",
  { orderId: 42 },
  {
    attempts: 4,
    backoff: { type: "exponential", delay: 1000 },
  },
);
```

**Follow-up** Retry Budget، Failed Jobs و خطای دائمی.

**کلیدواژه‌ها** BullMQ attempts backoff exponential retry job

## 1650. How do jobId and removeOnComplete affect deduplication in BullMQ?

پراپرتی jobId و removeOnComplete چه اثری روی جلوگیری از Job تکراری در BullMQ دارند؟

> jobId شناسه یکتای Job در همان Queue است. اگر Job با همان ID هنوز در Queue ثبت شده باشه افزودن دوباره نادیده گرفته می‌شه. وقتی removeOnComplete باعث حذف Job قبلی شد، همان ID می‌تونه دوباره اضافه شود. Deduplication با jobId فقط تا زمان وجود Job قبلی در همان Queue معتبر است. اگر حذف شود یا Queue دیگری باشد، اثر تکراری را نمی‌گیرد؛ برای Side Effect مهم Unique Constraint مستقل لازم است.

**Example** برای فاکتور jobId برابر invoice-42 می‌ذارم. چون ممکنه Job تکمیل‌شده حذف شود، جلوگیری دائمی از صدور دوباره فاکتور باید با Unique Constraint خود دیتابیس انجام شود.

**Follow-up** Unique Constraint DB، removeOnFail و Idempotency.

**کلیدواژه‌ها** jobId removeOnComplete BullMQ deduplication idempotency job

## 1995. Why distinguish an event ID from a correlation ID?

تفاوت Correlation ID و Event ID چیست؟

> Event ID شناسهٔ یک رخداد مشخص است و برای Deduplication مفید است. Correlation ID چند رخداد و درخواست متعلق به یک جریان را به هم متصل می‌کند. استفاده از Correlation ID به‌عنوان کلید حذف تکرار ممکن است رخدادهای متمایز یک جریان را اشتباه حذف کند.

**Example** OrderCreated و OrderPaid یک Correlation ID مشترک دارند ولی هر Event یک ID مستقل دارد، پس Deduplication پرداخت را با eventId انجام می‌دهم.

**Follow-up** event ID، correlation ID، causation ID، deduplication.

**کلیدواژه‌ها** event ID، correlation ID، causation ID، deduplication

## 1999. How do Saga, transactional outbox and distributed transactions differ?

تفاوت Saga، Transactional Outbox و تراکنش توزیع‌شده چیست؟

> Saga چند تراکنش محلی را با مراحل موفقیت و جبران هماهنگ می‌کند. Outbox مشکل ثبت اتمی تغییر محلی و قصد انتشار رویداد را حل می‌کند، نه همهٔ هماهنگی Saga. تراکنش توزیع‌شده مطابق پروتکل انتخابی تلاش می‌کند هماهنگی تراکنشی میان مشارکت‌کنندگان ایجاد کند و هزینه‌های شبکه و دسترس‌پذیری دارد. انتخاب به Invariant دامنه و مدل شکست بستگی دارد.

**Example** ثبت سفارش و Outbox در یک تراکنش محلی، سپس Saga پرداخت و رزرو را هماهنگ می‌کند. 2PC فقط برای مشارکت‌کنندگان تراکنشی سازگار بررسی می‌شود.

**Follow-up** Saga، transactional outbox، 2PC، atomicity، compensation.

**کلیدواژه‌ها** Saga، transactional outbox، 2PC، atomicity، compensation

## 2032. How do you govern a shared message broker used by many teams?

یک Broker مشترک برای ۲۵ تیم با Lag بالا و شکست مکرر قراردادها داری. چه مدل حکمرانی پیشنهاد می‌دهی؟

> فهرست Topic، مالک، مصرف‌کننده، قرارداد، Retention و دامنهٔ ترتیب تعریف می‌کنم. سازگاری Schema در CI بررسی و سقف Payload، سهمیهٔ منابع و بودجهٔ ظرفیت پایین‌دستی اعمال می‌شود. برای هر جریان هدف سن پیام، Lag و خطا، مالک DLQ و Runbook بازپخش تعیین می‌کنم. میزان استفاده و حادثه‌ها معیار اصلاح سیاست هستند.

**Example** هر Topic مالک، Schema، Retention، Quota، SLO مربوط به Lag و Runbook مخصوص DLQ و Replay دارد.

**Follow-up** broker governance، schema registry، quotas، consumer lag، ownership.

**کلیدواژه‌ها** broker governance، schema registry، quotas، consumer lag، ownership

## 2033. How do you scale consumer groups without overwhelming downstream dependencies?

چطور ظرفیت Consumer Groupها را بدون اشباع پایگاه داده یا سرویس خارجی افزایش می‌دهی؟

> نرخ پردازش هر پیام، Lag هر Partition، سن پیام و ظرفیت پایدار وابستگی پایین‌دستی را مدل می‌کنم. سقف همزمانی کل و تعداد مصرف‌کنندگان را مطابق بودجه تعیین و Autoscaling را با محدودیت Partition و Key هماهنگ می‌کنم. در خرابی، Backpressure، توقف پذیرش و بازیابی تدریجی باید از پیش آزمایش شده باشند.

**Example** اگر DB فقط ۴۰۰ Write/s ظرفیت امن دارد، Consumerها را بر اساس تعداد Partition و سقف Concurrency کل تنظیم می‌کنم تا Lag با بار کنترل‌شده کم شود.

**Follow-up** consumer scaling، backpressure، database capacity، concurrency limit.

**کلیدواژه‌ها** consumer scaling، backpressure، database capacity، concurrency limit

## 2034. How do you govern auditable and safe replay across event-processing teams?

یک سیاست سازمانی برای Replay رویدادهای قدیمی پس از اصلاح یک باگ طراحی کن.

> ابتدا منبع، بازه، Schema و کامل بودن تاریخچه را بررسی می‌کنم. Handlerهای بازپخش‌پذیر را از ارسال پرداخت یا اعلان واقعی جدا می‌کنم و عملیات را در هدف ایزوله یا با کنترل Idempotency انجام می‌دهم. نرخ بازپخش را محدود می‌کنم، خروجی و Checkpoint را اعتبارسنجی کرده و پس از تأیید مسیر خواندن را عوض می‌کنم. مالک، Audit و امکان توقف ضروری‌اند.

**Example** Replay را با Consumer Group جدا، Warehouse آزمایشی، Checkpoint ثبت‌شده و محدودیت نرخ اجرا می‌کنم؛ هیچ پرداخت واقعی دوباره ایجاد نمی‌شود.

**Follow-up** replay governance، checkpoint، idempotency، audit، side effects.

**کلیدواژه‌ها** replay governance، checkpoint، idempotency، audit، side effects

## 2035. How do you assign ownership to an event-driven workflow spanning many services?

پنج سرویس جریان ثبت سفارش را با ۱۵ رویداد مدیریت می‌کنند و هیچ مالک مشخصی وجود ندارد. چه تغییر معماری پیشنهاد می‌دهی؟

> جریان وضعیت، Command، Event و شرایط شکست را ترسیم و مالک دامنه و Workflow را تعیین می‌کنم. اگر هماهنگی پیچیده، مهلت و جبران دشوار است، Orchestrator با وضعیت پایدار می‌تواند شفافیت بدهد؛ Event دامنه برای مصرف‌کنندگان مستقل باقی می‌ماند. مهاجرت مرحله‌ای، سازگاری قرارداد و SLO سرتاسری را مشخص می‌کنم.

**Example** Order Workflow مالک State Machine و مهلت مراحل است و پرداخت و انبار رویدادهای دامنه خود را منتشر می‌کنند. SLO سرتاسری مشخص است.

**Follow-up** workflow ownership، orchestration، choreography، saga، event contracts.

**کلیدواژه‌ها** workflow ownership، orchestration، choreography، saga، event contracts

## 2037. How do you prevent event storms and feedback loops across service teams?

چطور از ایجاد چرخهٔ رویداد و Event Storm بین چند سرویس جلوگیری می‌کنی؟

> برای هر Event مالک و معنا تعریف می‌کنم و رخداد فقط برای تغییر واقعی وضعیت منتشر می‌شود. شناسهٔ رخداد، Correlation و Causation را جدا می‌گذارم و واکنش‌های چرخه‌ای را در طراحی و تست جریان بررسی می‌کنم. Idempotency، محدودیت نرخ و هشدار رشد غیرعادی رخدادها ضروری‌اند. زنجیره‌های پیچیده به مالک Workflow و کنترل صریح نیاز دارند.

**Example** برای Event به‌روزرسانی تصویر، Causation ID و مالک نوع Event ثبت می‌کنم و Trigger مسیر خروجی را حذف می‌کنم؛ افزایش نرخ رخداد هشدار دارد.

**Follow-up** event storm، feedback loop، causation ID، idempotency، workflow ownership.

**کلیدواژه‌ها** event storm، feedback loop، causation ID، idempotency، workflow ownership

## 2065. How do RabbitMQ, Kafka and Redis Pub/Sub differ for messaging?

تفاوت RabbitMQ، Kafka و Redis Pub/Sub چیست و چه زمانی هرکدام را انتخاب می‌کنید؟

> RabbitMQ معمولاً مدل Queue/Exchange، Routing منعطف، ACK، Retry و صف پایدار را ارائه می‌دهد. Kafka بر Append-only Log، Partition، Consumer Group، Retention و Replay متمرکز است و برای جریان رویداد حجیم مناسب است. Redis Pub/Sub انتشار مستقیم به Subscriberهای حاضر است و پیام در حالت عادی برای Subscriber قطع‌شده نگهداری نمی‌شود. اگر دوام و خواندن مجدد در Redis لازم باشد، Redis Streams گزینه متفاوتی است. انتخاب بر اساس نیاز Ordering، Replay، Fan-out، Delivery Guarantee، ظرفیت، Latency و پیچیدگی عملیاتی است.

**Example** Job ساخت PDF را با Queue، تاریخچه سفارش برای Projection را با Kafka و اعلان زنده قابل از دست رفتن را با Redis Pub/Sub پیاده می‌کنم.

**Follow-up** RabbitMQ، Kafka، Redis Pub/Sub، Redis Streams، retention، delivery semantics.

**کلیدواژه‌ها** RabbitMQ، Kafka، Redis Pub/Sub، Redis Streams، retention، delivery semantics

## 2066. How do commands, events and queries differ in event-driven systems?

تفاوت Event، Command و Query در معماری رویدادمحور چیست؟

> Command بیان قصد انجام عملی مشخص است، ممکن است رد شود و معمولاً یک مالک برای تصمیم و اجرای آن دارد. Event گزارش واقعیتی است که رخ داده و مصرف‌کنندگان مختلف می‌توانند مستقل به آن واکنش نشان دهند. Query برای دریافت اطلاعات استفاده می‌شود و نباید عمداً وضعیت کسب‌وکار را تغییر دهد. نام Command معمولاً امری مثل ReserveStock و نام Event گذشته مثل StockReserved است. قرارداد Retry، Idempotency، مالکیت و هم‌زمان یا ناهم‌زمان بودن هر نوع پیام باید روشن باشد؛ وجود Message Broker به‌خودی‌خود معنای پیام را تعیین نمی‌کند.

**Example** PlaceOrder یک Command است؛ بعد از ثبت OrderPlaced منتشر می‌شود؛ GetOrderStatus یک Query است که Read Model را می‌خواند.

**Follow-up** command، event، query، CQRS، event-driven architecture.

**کلیدواژه‌ها** command، event، query، CQRS، event-driven architecture
---
مطالعهٔ تکمیلی · [Event-driven Architecture](https://aws.amazon.com/event-driven-architecture/) · [RabbitMQ Queues](https://www.rabbitmq.com/docs/queues) · [RabbitMQ Publishers](https://www.rabbitmq.com/docs/publishers) · [RabbitMQ ACK and Confirm](https://www.rabbitmq.com/docs/confirms) · [RabbitMQ TTL](https://www.rabbitmq.com/docs/ttl) · [RabbitMQ DLX](https://www.rabbitmq.com/docs/dlx) · [Kafka Producer Config](https://kafka.apache.org/44/configuration/producer-configs/) · [Kafka Consumer Config](https://kafka.apache.org/44/configuration/consumer-configs/) · [Kafka Topic Config](https://kafka.apache.org/44/configuration/topic-configs/) · [CloudEvents](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md) · [NestJS RabbitMQ](https://docs.nestjs.com/microservices/rabbitmq) · [NestJS Kafka](https://docs.nestjs.com/microservices/kafka) · [BullMQ Retry](https://docs.bullmq.io/guide/retrying-failing-jobs) · [BullMQ Job IDs](https://docs.bullmq.io/guide/jobs/job-ids)

مثال مستند · [AWS Storage Blog](https://aws.amazon.com/blogs/storage/manage-event-ordering-and-duplicate-events-with-amazon-s3-event-notifications/)

برای مطالعهٔ بیشتر · [RabbitMQ](https://www.rabbitmq.com/docs/reliability) · [Kafka](https://kafka.apache.org/documentation/) · [Outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [Redis Streams](https://redis.io/docs/latest/develop/data-types/streams/)

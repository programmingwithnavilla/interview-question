# Must Review — Technical Interview

سؤال‌های تعیین‌شده در must.md و مفاهیم مرتبط، با پاسخ و مثال مهندسی. در [HTML](index.html) از مجموعه Must Review استفاده کن.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

### 001. When should you use event-driven architecture?

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

Event-driven Architecture رو زمانی انتخاب می‌کنم که چند قابلیت مستقل باید به یک اتفاق کسب‌وکار واکنش نشون بدن، بدون اینکه Producer به نحوه اجرا یا نتیجه Consumerها وابسته باشه. Producer اتفاقی مثل OrderPaid رو منتشر می‌کنه و Consumerها هرکدوم مستقل مسئولیت خودشون رو انجام می‌دن. مزیت اصلی این معماری کاهش Temporal Coupling، افزایش Extensibility و امکان Scale مستقل Consumerهاست. در مقابل، باید چالش‌هایی مثل Eventual Consistency، مدیریت خطا، Message Ordering و Idempotency رو از ابتدا طراحی کنیم.

**Example** فرض کن بعد از پرداخت سفارش، انبار، حسابداری، سیستم امتیازدهی و Notification باید عملیات خودشون رو انجام بدن. به‌جای اینکه PaymentService مستقیماً تمام این سرویس‌ها رو فراخوانی کنه، یک Integration Event مثل OrderPaid منتشر می‌کنم و هر سرویس مستقل اون رو مصرف می‌کنه. در این حالت اضافه شدن Consumer جدید نیازی به تغییر PaymentService نداره.

**Follow-up** Event vs Command، Pub/Sub، Outbox، Idempotent Consumer و Saga.

### 005. How do you prevent duplicate events from reducing stock twice?

اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟

در سیستم At-least-once از Idempotent Consumer استفاده می‌کنم. برای هر Event یک eventId پایدار داریم و Consumer ترکیب ConsumerName و eventId رو با Unique Constraint در Inbox ثبت می‌کنه. ثبت Inbox و تغییر موجودی باید در یک Transaction انجام بشن و ACK بعد از Commit ارسال بشه. در Retry اگر Event قبلا پردازش شده بود اثر رو دوباره اعمال نمی‌کنم.

**Example** اگه موجودی کم شده ولی Worker قبل از ACK Crash کنه، Broker پیام رو دوباره می‌فرسته. Unique Constraint روی Inbox اجازه کم کردن دوباره موجودی رو نمی‌ده.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

**Follow-up** Race Condition، اثر خارجی، Retention رکورد Inbox و Duplicate Payload.

### 006. How does the transactional outbox solve the dual-write problem?

چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

Transactional Outbox مشکل Dual Write رو حل می‌کنه. اگر اول DB رو Commit کنیم و بعد Event رو Publish کنیم، Crash بین این دو ممکنه رویداد رو گم کنه. در Outbox تغییر اصلی و رکورد Event رو در یک Transaction می‌نویسیم، بعد یک Relay یا CDC Changes ثبت‌شده رو به Broker می‌رسونه. احتمال انتشار تکراری هنوز وجود داره و Consumer باید Idempotent باشه.

**Example** در ایجاد سفارش، رکورد orders و outbox_events با هم Commit می‌شن. Relay پیام OrderPlaced رو منتشر می‌کنه و بعد از Confirm وضعیت ارسال رو ثبت می‌کنه. ریست شدن Relay پس از Publish ممکنه باعث Retry بشه.

**Follow-up** Inbox، CDC، Publisher Confirm، Event Ordering و مانیتور کردن سن Outbox.

### 014. How does a saga coordinate a distributed transaction?

Saga برای تراکنش چند سرویس چگونه کار می‌کند؟

Saga برای هماهنگی یک Business Transaction بین چند سرویس مستقل استفاده می‌شه. هر سرویس Local Transaction خودش رو انجام می‌ده. اگر مرحله‌ای شکست قطعی بخوره، Compensating Action مراحل قبلی رو طبق قواعد دامنه جبران می‌کنه. می‌شه با Orchestration یا Choreography اون رو پیاده کرد.

**Example** برای سفارش اول کالا رزرو می‌شه، بعد Payment Processing انجام می‌شه و در نهایت ارسال شروع می‌شه. اگر پرداخت قطعا رد شد، رزرو با یک عملیات Idempotent آزاد می‌شه.

**Follow-up** Compensation failure، Unknown payment outcome، Outbox و Idempotency.

### 015. How do you evolve an event schema without breaking consumers?

چگونه قرارداد پیام را بدون شکستن مصرف‌کننده عوض کنیم؟

Event Contract باید طوری تغییر کنه که Consumerهای موجود از کار نیفتن. افزودن فیلد Optional با رفتار پیش‌فرض اغلب تغییر سازگار هست. حذف فیلد لازم یا تغییر معنی یک مقدار ممکنه Breaking Change باشه و نیاز به Version جدید داشته باشه. قبل از انتشار Contract Test با نمونه پیام‌های قدیمی و جدید می‌گیرم.

**Example** اگر amount قبلا ریال بوده، تبدیلش به تومان با همون نام حتی اگه Type همچنان number باشه Breaking Change معناییه. فیلد currency و نسخه قرارداد رو جدا مشخص می‌کنم.

**Follow-up** Backward/Forward Compatibility، Schema Registry، Consumer-driven contract و Replay.

### 1601. What is event-driven architecture (EDA)?

معماری Event-driven یا EDA چیست؟

در این معماری سرویس‌ها با انتشار و دریافت خبر یک اتفاق با هم کار می‌کنن. مثلا سرویس پرداخت بعد از ثبت موفق سفارش، OrderPaid رو منتشر می‌کنه و سرویس‌های انبار و پیامک مستقل به آن واکنش نشان می‌دن. ناشر لازم نیست مصرف‌کننده‌ها رو یکی‌یکی فراخوانی کند.

**Example** در فروشگاه اگر سرویس پیامک قطع باشه، پرداخت همچنان ثبت می‌شه و رویداد از مسیر ماندگار بعدا به پیامک می‌رسد. برای این رفتار به تحویل مطمئن، Retry و جلوگیری از اثر تکراری نیاز داریم.

**Follow-up** Event Producer، Event Consumer، Message Broker، نحوه مدیریت Eventual Consistency و Transactional Outbox.

### 1602. What is a message broker and why is it used?

Message Broker چیست و چرا از آن استفاده می‌کنیم؟

Broker واسطهٔ ارسال و دریافت پیام است. پیام رو از Producer می‌گیره، طبق قرارداد به مقصد می‌رساند و بسته به فناوری آن رو نگه می‌دارد تا Consumer بتواند در زمان مناسب بخواند. مزیت Broker جداسازی زمان اجرا و فراهم کردن Routing، Buffer و سازوکار Delivery/Retry است. این واسطه جای قرارداد Idempotency، Schema و مالکیت داده را نمی‌گیرد.

**Example** اگر صد درخواست تولید PDF یکجا برسد، صف RabbitMQ آنها رو نگه می‌دارد تا چهار Worker با ظرفیت خودشان مصرف کنند. این کار فشار روی API رو از ظرفیت پردازش جدا می‌کنه.

**Follow-up** تفاوت Queue و Pub/Sub، ACK و Publisher Confirm.

### 1614. What do persistent and deliveryMode=2 mean in RabbitMQ?

پراپرتی persistent و deliveryMode=2 در پیام RabbitMQ چه معنی دارند؟

در AMQP 0-9-1 حالت ۲ پیام رو ماندگار علامت می‌زند و حالت ۱ موقت است. در صف کلاسیک Durable، برای پذیرش قابل اتکا از پیام ماندگار همراه Publisher Confirm استفاده می‌کنم. رفتار دقیق ذخیره و بازتکثیر به نوع صف وابسته است.

**Example** در amqplib انتشار با گزینه persistent: true انجام می‌شه. قطع شدن شبکه قبل از دریافت Confirm هنوز نتیجه رو مبهم می‌کنه، پس تکرار امن با messageId لازم است.

**Follow-up** Delivery Mode، نوع Queue و Publisher Confirms.

## [System Design](topics/05-system.md)

### 065. How do you start a system design interview and estimate capacity?

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تونه منتظر بماند. بعد مسیر یک خواندن و یک نوشتن رو می‌کشم. از روی همین دو مسیر می‌شه فهمید کجا به Index، کش، صف یا نمونهٔ بیشتر نیاز داریم.

**Example** فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

**Follow-up questions**

- [488. Capacity estimation — What concurrency should you expect?](topics/05-system.md#488-capacity-estimation--what-concurrency-should-you-expect) · چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟
- [489. Capacity estimation — What is the read rate?](topics/05-system.md#489-capacity-estimation--what-is-the-read-rate) · نرخ خواندن را چطور حساب کنیم؟

### 066. How would you design a highly available order service?

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

در Vertical Scaling منابع سخت‌افزاری یک ماشین رو افزایش می‌دم، مثلاً CPU، RAM یا ظرفیت Disk رو بیشتر می‌کنم تا همون ماشین توان پردازش بالاتری داشته باشه. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و به‌تنهایی مشکل Single Point of Failure رو حل نمی‌کنه.در Horizontal Scaling به‌جای قوی‌تر کردن یک ماشین، تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. این روش ظرفیت پردازش و در صورت طراحی مناسب، Availability رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.در Replication نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن. معمولاً از Read Replica برای توزیع بار خواندن و از Replicaها برای High Availability و Failover استفاده می‌کنم. البته در Asynchronous Replication باید Replication Lag و احتمال خواندن داده قدیمی رو در نظر بگیرم. در معماری Primary-Replica معمولی، ظرفیت نوشتن مستقیماً افزایش پیدا نمی‌کنه.در Sharding داده‌ها براساس یک Shard Key بین چند دیتابیس مستقل تقسیم می‌شن و هر Shard بخشی از کل داده‌ها رو نگهداری می‌کنه. هدف افزایش ظرفیت ذخیره‌سازی و توزیع بار Read و Write هست. چالش اصلی انتخاب Shard Key مناسب، جلوگیری از Hot Shard و مدیریت Cross-Shard Query و Distributed Transaction هست.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up** SLA/SLO، RTO/RPO، Failure Domain، Quorum و Failover.

### 067. How do vertical scaling, horizontal scaling, replication and sharding differ?

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

**Vertical Scaling:** منابع سخت‌افزاری یک ماشین مثل CPU و RAM رو افزایش می‌دم. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و مشکل Single Point of Failure رو حل نمی‌کنه.
>
> **Horizontal Scaling:** تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. ظرفیت پردازش رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.
>
> **Replication:** نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن تا Read Scalability، High Availability و Failover فراهم بشه. در Asynchronous Replication باید Replication Lag رو در نظر بگیرم.
>
> **Sharding:** داده‌ها براساس یک Shard Key بین چند دیتابیس تقسیم می‌شن تا ظرفیت ذخیره‌سازی و بار Read و Write توزیع بشه. چالش اصلی انتخاب Shard Key، جلوگیری از Hot Shard و مدیریت Cross-Shard Transaction هست.
>
> **Difference:** در Vertical Scaling منابع ماشین رو افزایش می‌دم، در Horizontal Scaling تعداد ماشین‌ها رو بیشتر می‌کنم، در Replication داده‌ها رو تکثیر می‌کنم و در Sharding داده‌ها رو تقسیم می‌کنم.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up questions**

- [077. How do L4 and L7 load balancing differ?](topics/05-system.md#077-how-do-l4-and-l7-load-balancing-differ) · توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟
- [065. How do you start a system design interview and estimate capacity?](topics/05-system.md#065-how-do-you-start-a-system-design-interview-and-estimate-capacity-) · در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

### 068. How would you sell 100 tickets under 10,000 concurrent requests?

فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.

مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت رو در یک تراکنش انجام می‌دم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو رو عوض کند.

**Example** اگر پرداخت بعد از انقضا رسید، وضعیت رو خودکار به sold تغییر نمی‌دم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شه.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

**Follow-up questions**

- [520. Payment ledger — What invariant protects the ledger?](topics/05-system.md#520-payment-ledger--what-invariant-protects-the-ledger) · کدام قانون باید همیشه در دفتر مالی برقرار باشد؟
- [521. Payment ledger — How do you deduplicate a transfer?](topics/05-system.md#521-payment-ledger--how-do-you-deduplicate-a-transfer) · چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

### 070. How would you build a distributed rate limiter?

Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟

اگر روی هر Pod جدا سقف بگذارم، سهمیهٔ کاربر با تعداد Podها تغییر می‌کنه. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشه. اگر توکن نداشت 429 و زمان انتظار می‌دم.

**Example** با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکنه چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت رو محدود و برای خواندن عمومی سقف محلی موقت می‌ذارم.

**Follow-up questions**

- [550. Distributed cache topology — Why avoid modulo hashing on resize?](topics/05-system.md#550-distributed-cache-topology--why-avoid-modulo-hashing-on-resize) · چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟
- [551. Distributed cache topology — How does consistent hashing reduce movement?](topics/05-system.md#551-distributed-cache-topology--how-does-consistent-hashing-reduce-movement) · Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

### 072. How does CAP apply during a network partition?

CAP را با قطع ارتباط دو ناحیه توضیح دهید.

وقتی ارتباط دو ناحیه قطع می‌شه، اگر هر دو آخرین صندلی رو بفروشند دیگر نمی‌تونیم یک وضعیت سازگار داشته باشیم. برای رزرو فقط سمت دارای حق نوشتن رو فعال نگه می‌دارم. برای شمارندهٔ لایک می‌شه هر دو سمت رو باز گذاشت و بعداً تغییرات رو ادغام کرد.

**Example** برای آخرین صندلی فقط سمت دارای حق نوشتن رزرو قطعی می‌ده. برای شمارندهٔ پسند هر دو سمت می‌تونن تغییر رو بپذیرند و بعد ادغام کنند. availability در CAP با درصد uptime یکسان نیست.

**Follow-up questions**

- [071. Why might an order disappear immediately after a successful write?](topics/05-system.md#071-why-might-an-order-disappear-immediately-after-a-successful-write) · کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟
- [515. Consistency choices — What is read-your-writes?](topics/05-system.md#515-consistency-choices--what-is-read-your-writes) · Read Your Writes چیست؟

### 073. How do RTO, RPO, SLO and SLA differ?

فرق RTO و RPO و SLO و SLA چیست؟

RTO مشخص می‌کنه بعد از یک اختلال، حداکثر در چه مدت‌زمانی باید سرویس رو بازیابی کنیم. RPO مشخص می‌کنه از دست رفتن داده‌های چه بازه زمانی قابل‌قبوله. SLI شاخصی هست که برای اندازه‌گیری کیفیت سرویس استفاده می‌کنیم، مثل Availability یا Latency. SLO هدف تیم برای اون شاخص در یک بازه زمانی مشخصه و SLA تعهد رسمی به مشتری هست که نقض اون ممکنه پیامد قراردادی یا مالی داشته باشه. معمولاً SLO رو سخت‌گیرانه‌تر از SLA تعیین می‌کنم تا قبل از نقض تعهد مشتری فرصت اصلاح داشته باشیم.

**Example** فرض کن RTO یک سرویس ۳۰ دقیقه و RPO اون ۵ دقیقه باشه. یعنی باید سرویس رو حداکثر ظرف ۳۰ دقیقه بازیابی کنیم و حداکثر از دست رفتن داده‌های ۵ دقیقه اخیر قابل‌قبوله. درصد درخواست‌های موفق رو به‌عنوان SLI اندازه می‌گیریم، هدف ماهانه ۹۹.۹۵٪ رو به‌عنوان SLO تعیین می‌کنیم و ۹۹.۹٪ رو به‌عنوان SLA به مشتری تعهد می‌دیم.

**Follow-up questions**

- [066. How would you design a highly available order service?](topics/05-system.md#066-how-would-you-design-a-highly-available-order-service-) · چطور High Availability برای سرویس سفارش طراحی می‌کنید؟
- [495. Multi-zone reliability — Can the fleet survive one zone loss?](topics/05-system.md#495-multi-zone-reliability--can-the-fleet-survive-one-zone-loss) · آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

### 077. How do L4 and L7 load balancing differ?

توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟

در L4 Load Balancing تصمیم‌گیری در سطح Transport Layer و براساس اطلاعاتی مثل IP، Port و Protocol (TCP/UDP) انجام می‌شه، بدون اینکه محتوای درخواست بررسی بشه. در مقابل، L7 Load Balancing در سطح Application Layer عمل می‌کنه و می‌تونه براساس HTTP Path، Header، Host یا Cookie درخواست‌ها رو به سرویس مناسب هدایت کنه. L4 معمولاً سربار پردازشی کمتری داره، اما L7 انعطاف بیشتری برای Routing و مدیریت ترافیک فراهم می‌کنه. انتخاب الگوریتم Load Balancing هم به الگوی بار بستگی داره؛ برای درخواست‌هایی با هزینه پردازشی مشابه از Round Robin و برای اتصال‌هایی با مدت‌زمان متفاوت از Least Connections استفاده می‌کنم.

**Example** فرض کن یک سیستم Microservices داریم. با L7 Load Balancer می‌تونم درخواست‌های /orders رو به Order Service و /payments رو به Payment Service هدایت کنم. اما برای توزیع اتصال‌های TCP دیتابیس بین Nodeهای مناسب، می‌تونم از L4 Load Balancer استفاده کنم، بدون اینکه محتوای Queryها بررسی بشه.

**Follow-up questions**

- [067. How do vertical scaling, horizontal scaling, replication and sharding differ?](topics/05-system.md#067-how-do-vertical-scaling-horizontal-scaling-replication-and-sharding-differ-) · فرق Scaling عمودی، افقی، Replica و Sharding چیست؟
- [065. How do you start a system design interview and estimate capacity?](topics/05-system.md#065-how-do-you-start-a-system-design-interview-and-estimate-capacity-) · در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

### 1726. What is Scalability? How do Vertical and Horizontal Scaling differ?

مقیاس‌پذیری چیست و تفاوت مقیاس‌پذیری عمودی و افقی چیست؟

Scalability توانایی سیستم برای مدیریت افزایش بار با حفظ سطح قابل‌قبولی از کارایی هست. در Vertical Scaling منابع یک ماشین مثل CPU و RAM رو افزایش می‌دهیم؛ در Horizontal Scaling تعداد Instanceها یا Nodeها رو بیشتر می‌کنیم. مقیاس‌پذیری افقی ظرفیت و تحمل خرابی بهتری می‌دهد، اما به Stateless بودن سرویس، توزیع بار، هماهنگی داده و مدیریت خطا نیاز داره. انتخاب بین این دو به الگوی بار، محدودیت زیرساخت و هزینه پیچیدگی بستگی داره.

**Example** برای خواندن محصول اول API Stateless رو با چند Pod Scale می‌کنم و ظرفیت Database و Cache رو جدا اندازه می‌گیرم.

**Follow-up** What is a stateless service? · Why is horizontal scaling not always the best choice?

### 1727. What is High Availability and how do you achieve it?

دسترس‌پذیری بالا چیست و چطور آن را در یک سیستم پیاده‌سازی می‌کنید؟

High Availability یعنی سیستم در بازه زمانی مورد انتظار، با حداقل قطعی در دسترس باشد. برای رسیدن به آن از چند Instance، Load Balancer، Health Check، افزونگی در لایه‌های حیاتی و Failover استفاده می‌کنم. باید Single Point of Failureها رو شناسایی کرد و Availability رو با معیارهایی مثل SLA و SLO سنجید. افزونگی به‌تنهایی کافی نیست؛ مسیرهای بازیابی و وابستگی‌های مشترک هم باید بررسی شوند.

**Example** در Checkout سه Instance در Zoneهای متفاوت و دیتابیس با Failover دارم و خرابی Primary رو آزمایش می‌کنم.

**Follow-up** What is the difference between SLA, SLO and SLI? · What is a Single Point of Failure?

### 1728. What is Fault Tolerance and how is it different from High Availability?

تحمل خطا چیست و چه تفاوتی با دسترس‌پذیری بالا دارد؟

Fault Tolerance توانایی سیستم برای ادامه ارائه عملکرد موردنیاز هنگام خرابی یک یا چند جزء هست. High Availability بیشتر بر کاهش زمان قطعی تمرکز داره، درحالی‌که Fault Tolerance می‌شهد به ادامه بی‌وقفه یا با افت کنترل‌شده عملکرد اشاره کند. برای طراحی آن از افزونگی، ایزوله‌سازی خطا، Retry کنترل‌شده، Timeout و مسیر جایگزین استفاده می‌کنم. سطح تحمل خطا باید متناسب با اهمیت قابلیت و هزینه پیاده‌سازی باشد.

**Example** اگر Notification Service قطع شد، ثبت Order ادامه پیدا می‌کنه و پیام در Queue باقی می‌مونه تا Worker بازیابی بشه.

**Follow-up** What is graceful degradation? · How do bulkheads isolate failures?

### 1729. How does Load Balancing work?

Load Balancing چگونه کار می‌کند و چه الگوریتم‌هایی برای توزیع بار وجود دارد؟

Load Balancer درخواست‌ها یا اتصال‌ها رو بین چند مقصد سالم توزیع می‌کنه تا بار متعادل شود و خرابی یک Instance کل سرویس رو از دسترس خارج نکند. Round Robin مقصدها رو به‌ترتیب انتخاب می‌کنه؛ Least Connections مقصدی با اتصال فعال کمتر رو ترجیح می‌دهد؛ Weighted Round Robin ظرفیت متفاوت سرورها رو لحاظ می‌کنه. انتخاب الگوریتم به نوع ترافیک، طول اتصال‌ها و تفاوت ظرفیت Instanceها بستگی داره. Health Check نیز باید مقصد ناسالم رو از چرخه خارج کند.

**Example** برای WebSocketهای طولانی Least Connections و Session affinity متناسب رو بررسی می‌کنم؛ Readiness Probe مقصد ناسالم رو خارج می‌کنه.

**Follow-up** What is the difference between L4 and L7 Load Balancing? · What is Session Persistence?

### 1730. What is Caching and which caching strategies do you know?

کش چیست و چه استراتژی‌هایی برای استفاده از آن وجود دارد؟

Caching نگهداری موقت داده‌های پرتکرار یا پرهزینه برای کاهش Latency و فشار روی منبع اصلی هست. در Cache Aside برنامه ابتدا Cache رو می‌خواند و در صورت نبود داده، آن رو از دیتابیس گرفته و ذخیره می‌کنه. در Write Through نوشتن هم‌زمان در Cache و منبع اصلی انجام می‌شه؛ در Write Behind نوشتن در Cache انجام شده و انتقال به منبع اصلی با تأخیر صورت می‌گیره. TTL، Invalidation و مدیریت داده قدیمی باید از ابتدا طراحی شوند.

**Example** اطلاعات Product رو با Redis Cache Aside و TTL می‌خونم؛ بعد از تغییر قیمت Key رو Invalidate می‌کنم.

**Follow-up** What is Cache Stampede and how do you prevent it? · How do you handle Cache Invalidation?

### 1731. What is Database Replication and what problems can it introduce?

Database Replication چیست و چه مشکلاتی ممکن است ایجاد کند؟

Replication یعنی نگهداری نسخه‌هایی از داده در چند Node. در معماری Primary-Replica معمولاً نوشتن روی Primary انجام می‌شه و Replicaها می‌شهند بار خواندن رو کاهش دهند یا برای بازیابی استفاده شوند. در Replication ناهمگام ممکن است Replica از Primary عقب بماند و Replication Lag باعث خواندن داده قدیمی شود. برای خواندن حساس به تازگی، می‌شه موقتاً از Primary خواند یا تا رسیدن Replica به نسخه موردنظر صبر کرد.

**Example** بعد از POST سفارش اطلاعات فوری رو از Primary و گزارش تاریخی رو از Replica می‌خونم.

**Follow-up** What is the difference between synchronous and asynchronous replication? · How do you handle replication lag?

### 1732. What is Database Sharding and when should you use it?

Sharding چیست و چه زمانی باید از آن استفاده کرد؟

Sharding تقسیم داده‌ها بین چند دیتابیس یا Node مستقل است تا ظرفیت ذخیره‌سازی و بار پردازش، به‌ویژه بار نوشتن، توزیع شود. انتخاب Shard Key بسیار مهم است؛ کلیدی نامناسب می‌شهد Hot Shard ایجاد کند یا Queryهای پرتکرار رو به چند Shard بفرستد. Sharding پیچیدگی‌هایی مثل Cross-Shard Query، تراکنش توزیع‌شده و Rebalancing ایجاد می‌کنه؛ بنابراین معمولاً پس از بهینه‌سازی Query، Index و استفاده از Replica آن رو بررسی می‌کنم.

**Example** برای میلیون‌ها Tenant، قبل از Sharding tenant_id distribution و Queryهای Cross-shard رو اندازه می‌گیرم.

**Follow-up** What makes a good Shard Key? · What is the difference between Sharding and Partitioning?

### 1733. What is Database Partitioning?

Database Partitioning چیست و چه مزیتی نسبت به نگهداری یک جدول یکپارچه دارد؟

Partitioning یک جدول منطقی رو به بخش‌های کوچک‌تر تقسیم می‌کنه، درحالی‌که از دید برنامه همچنان می‌شهد یک جدول واحد باشد. در Range Partitioning داده‌ها بر اساس بازه‌ای مثل تاریخ، در List Partitioning بر اساس مقادیر مشخص و در Hash Partitioning بر اساس خروجی Hash تقسیم می‌شوند. Partition Pruning به دیتابیس اجازه می‌دهد فقط بخش‌های مرتبط رو بررسی کند. Partitioning مدیریت داده حجیم و حذف یا آرشیو بازه‌ها رو ساده‌تر می‌کنه، اما جایگزین Index مناسب نیست.

**Example** جدول Events رو ماهانه Range Partition می‌کنم تا حذف داده قدیمی با Drop Partition انجام بشه.

**Follow-up** What is Partition Pruning? · When can partitioning make query performance worse?

### 1734. What is the CAP Theorem?

قضیه CAP چیست و در زمان Network Partition چه محدودیتی برای سیستم ایجاد می‌کند؟

CAP می‌گوید هنگام وقوع Network Partition، یک سیستم توزیع‌شده نمی‌شهد هم‌زمان تضمین کامل Consistency و Availability رو حفظ کند. Consistency در این مدل یعنی هر خواندن، آخرین نوشتن موفق رو ببیند؛ Availability یعنی هر درخواست به یک پاسخ معتبر، هرچند احتمالاً قدیمی، برسد. Partition Tolerance یعنی سیستم بتواند با قطع ارتباط بین بخش‌های شبکه مواجه شود. چون Partition در سیستم توزیع‌شده ممکن است رخ دهد، هنگام آن باید بین رد یا معطل کردن برخی درخواست‌ها و پاسخ‌گویی با داده احتمالاً قدیمی تصمیم گرفت.

**Example** برای آخرین بلیت در Partition درخواست Region بدون Quorum رو رد می‌کنم، ولی نمایش Catalog می‌تونه AP باشه.

**Follow-up** Does CAP mean choosing only two out of three in normal operation? · How does CAP differ from PACELC?

### 1735. What is Eventual Consistency?

Eventual Consistency چیست و در چه سیستم‌هایی قابل‌قبول است؟

Eventual Consistency مدلی است که در آن تغییر داده ممکن است بلافاصله در تمام Replicaها دیده نشود، اما اگر نوشتن‌های جدید متوقف شوند و ارتباط برقرار بماند، نسخه‌ها در نهایت همگرا می‌شوند. این مدل می‌شهد دسترس‌پذیری و مقیاس‌پذیری رو در بعضی سیستم‌ها بهتر کند، اما برنامه باید نمایش موقت داده قدیمی و تعارض‌ها رو مدیریت کند. برای عملیات حساس مانند موجودی حساب یا تأیید پرداخت، باید تضمین سازگاری مناسب‌تری انتخاب کرد.

**Example** بعد از Payment موفق، صفحه گزارش ممکنه چند ثانیه بعد از Event به‌روز بشه؛ Pending رو به Client نشون می‌دم.

**Follow-up** What is Read-Your-Writes Consistency? · How can conflicting updates be resolved?

### 1736. What is a Message Broker and why is it used?

Message Broker چیست و چه مشکلی را در ارتباط بین سرویس‌ها حل می‌کند؟

Message Broker پیام رو از Producer دریافت می‌کنه و آن رو برای Consumer یا Consumerها نگه می‌داره و تحویل می‌دهد. این واسط وابستگی زمانی بین سرویس‌ها رو کاهش می‌دهد، امکان Buffer کردن بار و Retry رو فراهم می‌کنه و پردازش ناهمگام رو ممکن می‌سازد. باید درباره تضمین تحویل، Acknowledgment، ترتیب پیام، تعداد دفعات پردازش و Dead Letter Queue تصمیم گرفت. RabbitMQ بیشتر برای الگوهای صف و مسیریابی پیام و Kafka برای Event Streaming و نگهداری جریان رویدادها شناخته می‌شوند.

**Example** OrderCreated رو در RabbitMQ یا Kafka منتشر می‌کنم و Notification Service با Retry مستقل مصرف می‌کنه.

**Follow-up** What is the difference between a Queue and a Topic? · What is a Dead Letter Queue?

### 1737. What is Event-Driven Architecture?

معماری Event-Driven چیست و چه تفاوتی با ارتباط مستقیم سرویس‌ها دارد؟

در Event-Driven Architecture سرویس‌ها رویدادهای رخ‌داده رو منتشر می‌کنن و مصرف‌کنندگان مستقل به آن‌ها واکنش نشان می‌دن. برای مثال پس از ثبت سفارش، OrderCreated منتشر می‌شه و سرویس‌های انبار و اعلان آن رو مصرف می‌کنن. این معماری Coupling زمانی رو کاهش می‌دهد و توسعه مستقل رو آسان‌تر می‌کنه، اما ردیابی جریان، مدیریت ترتیب، تکرار پیام و سازگاری داده رو دشوارتر می‌کنه. Event باید معنای تجاری مشخص و قرارداد نسخه‌پذیر داشته باشد.

**Example** PaymentCaptured یک Event با eventId و schemaVersion هست و Consumerهای Billing و Analytics مستقل عمل می‌کنن.

**Follow-up** What is the difference between Command and Event? · How do you version event schemas?

### 1738. What is the Saga Pattern?

Saga Pattern چیست و چگونه تراکنش بین چند Microservice را مدیریت می‌کند؟

Saga یک تراکنش تجاری رو به چند Local Transaction در سرویس‌های مستقل تقسیم می‌کنه. اگر مرحله‌ای شکست بخورد، بسته به وضعیت فرایند، عملیات جبرانی برای خنثی یا اصلاح اثر مراحل قبلی اجرا می‌شه. در Choreography سرویس‌ها با Event به یکدیگر واکنش نشان می‌دن؛ در Orchestration یک هماهنگ‌کننده مراحل رو هدایت می‌کنه. Compensation الزاماً Rollback دیتابیسی نیست، بلکه می‌شهد یک عملیات تجاری جدید باشد. Timeout، Retry و Idempotency باید در طراحی لحاظ شوند.

**Example** اگر رزرو موجودی موفق و پرداخت شکست خورد، Saga دستور ReleaseStock رو صادر می‌کنه و وضعیت رو ثبت می‌کنه.

**Follow-up** What is the difference between Choreography and Orchestration? · Why is compensation not always a true rollback?

### 1739. What is Idempotency and how do you implement it?

Idempotency چیست و چطور از اجرای تکراری یک عملیات جلوگیری می‌کنید؟

Idempotency یعنی تکرار یک درخواست با همان هویت منطقی، اثر نهایی تکراری ایجاد نکند. برای مثال اگر پاسخ درخواست پرداخت به‌علت Timeout به کلاینت نرسد، ارسال مجدد نباید پرداخت دوم بسازد. کلاینت یک Idempotency Key می‌فرستد و سرور آن رو با نتیجه یا وضعیت درخواست در Storage پایدار ثبت می‌کنه. ثبت کلید و ایجاد اثر تجاری باید به‌شکل اتمیک یا با سازوکار قابل‌بازیابی انجام شود و محدوده اعتبار کلید نیز مشخص باشد.

**Example** Retry پرداخت با همان Idempotency Key باید به همان وضعیت و نتیجه برسه و یک Charge جدید نسازه.

**Follow-up** How do you handle two concurrent requests with the same idempotency key? · Where should idempotency state be stored?

### 1740. What is a Distributed Lock?

Distributed Lock چیست و چه زمانی به آن نیاز داریم؟

Distributed Lock برای هماهنگ کردن دسترسی چند Process یا Instance به یک منبع مشترک استفاده می‌شه. برخلاف قفل حافظه‌ای، قفل باید بین Nodeها قابل مشاهده باشد. پیاده‌سازی معمولاً به Lease یا زمان انقضا نیاز داره تا قفل رهاشده برای همیشه باقی نماند. باید انقضای قفل، تمدید Lease، مالکیت قفل و احتمال اجرای هم‌زمان پس از توقف طولانی یک Client بررسی شود. برای حفاظت از داده حیاتی، Fencing Token یا کنترل اتمیک در خود دیتابیس می‌شهد لازم باشد.

**Example** برای Job انحصاری از Lease و Fencing Token استفاده می‌کنم و Storage فقط Token جدیدتر رو می‌پذیره.

**Follow-up** What is a Fencing Token? · Why can a Redis lock be unsafe in some failure scenarios?

### 1741. What is Rate Limiting and which algorithms can be used?

Rate Limiting چیست و چه الگوریتم‌هایی برای پیاده‌سازی آن وجود دارد؟

Rate Limiting تعداد درخواست‌های مجاز یک کاربر، کلید یا منبع رو در یک بازه محدود می‌کنه تا از سوءاستفاده و اشباع سرویس جلوگیری شود. Fixed Window ساده است اما در مرز پنجره می‌شهد Burst ایجاد کند؛ Sliding Window محدودیت رو دقیق‌تر اعمال می‌کنه؛ Token Bucket امکان Burst کنترل‌شده می‌دهد و Leaky Bucket نرخ خروجی رو هموار می‌کنه. در معماری چند Instance باید شمارنده و تصمیم‌گیری به‌شکل هماهنگ، مثلاً با Redis، انجام شود.

**Example** برای API قیمت Token Bucket به ازای Tenant با عملیات اتمیک Redis می‌ذارم و پاسخ 429 می‌دم.

**Follow-up** What is the difference between Token Bucket and Leaky Bucket? · How do you design distributed rate limiting?

### 1742. What is a Circuit Breaker?

Circuit Breaker چیست و چگونه از انتشار خطا بین سرویس‌ها جلوگیری می‌کند؟

Circuit Breaker درخواست به سرویسی رو که پیوسته شکست می‌خورد موقتاً متوقف می‌کنه تا از مصرف بی‌فایده منابع و زنجیره‌ای شدن خطاها جلوگیری شود. در حالت Closed درخواست‌ها عبور می‌کنن؛ در Open درخواست‌ها سریع رد یا به مسیر جایگزین هدایت می‌شوند؛ در Half-Open تعداد محدودی درخواست آزمایشی برای بررسی بازیابی ارسال می‌شه. آستانه خطا، پنجره زمانی، Timeout و رفتار Fallback باید متناسب با سرویس تنظیم شوند.

**Example** اگر Payment Provider پشت سر هم Timeout داد Circuit باز می‌شه و درخواست‌های جدید با رفتار کنترل‌شده سریع Fail می‌شن.

**Follow-up** What is the difference between Circuit Breaker and Retry? · Why can aggressive retries make an outage worse?

### 1743. What is the role of an API Gateway?

API Gateway چیست و چه تفاوتی با BFF دارد؟

API Gateway نقطه ورودی مشترک برای درخواست‌های کلاینت است و می‌شهد Routing، احراز هویت، Rate Limiting، TLS Termination و سیاست‌های عمومی رو اجرا کند. BFF برای نیازهای یک نوع کلاینت، مثل وب یا موبایل، API متناسب فراهم می‌کنه و ممکن است چند Backend رو ترکیب کند. Gateway نباید به محل انباشته شدن منطق دامنه تبدیل شود؛ منطق کسب‌وکار باید در سرویس مالک آن باقی بماند. در بعضی معماری‌ها BFF پشت Gateway قرار می‌گیره.

**Example** Gateway درخواست /orders رو Route و Token رو بررسی می‌کنه؛ قواعد ثبت سفارش در OrdersService باقی می‌مونن.

**Follow-up** When should you use a BFF instead of a generic API Gateway? · What are the risks of putting business logic in an API Gateway?

### 1744. What is Observability and what are its three pillars?

Observability چیست و سه ستون اصلی آن چه اطلاعاتی در اختیار تیم می‌گذارند؟

Observability توانایی استنباط وضعیت داخلی سیستم از خروجی‌های قابل مشاهده آن هست. Logs جزئیات رویدادها رو ثبت می‌کنن؛ Metrics مقادیر عددی و روندهایی مثل نرخ خطا و Latency رو نشان می‌دن؛ Traces مسیر یک درخواست رو در چند سرویس دنبال می‌کنن. برای ارتباط این داده‌ها باید از شناسه‌هایی مثل Trace ID و ساختارهای استانداره استفاده کرد. داشبورد و Alert مناسب باید به تشخیص و اقدام منجر شود، نه صرفاً تولید حجم زیادی از داده.

**Example** Trace ID از Gateway تا Database و Broker منتقل می‌شه و با Histogram p95 و Error Log علت Latency رو پیدا می‌کنم.

**Follow-up** What is the difference between monitoring and observability? · What are RED and USE metrics?

### 1745. What is Backpressure and how do you handle overload?

Backpressure چیست و وقتی نرخ ورودی از ظرفیت پردازش بیشتر است چطور آن را مدیریت می‌کنید؟

Backpressure سازوکاری برای هماهنگ کردن نرخ تولید درخواست یا پیام با ظرفیت مصرف‌کننده هست. اگر Producer سریع‌تر از Consumer پیام تولید کند، صف می‌شهد رشد کند و باعث افزایش تأخیر یا تمام شدن حافظه شود. راهکارها شامل محدود کردن ورودی، کنترل تعداد پیامهای در حال پردازش، محدودیت اندازه صف، مقیاس‌دادن Consumer و Load Shedding هست. صرفاً افزایش ظرفیت Queue مشکل رو حل نمی‌کنه؛ باید نرخ ورود، نرخ پردازش و زمان انتظار رو پایش کرد.

**Example** اگر Queue Lag رشد کنه، Concurrency مصرف‌کننده رو با ظرفیت DB هماهنگ و ورودی رو کنترل می‌کنم.

**Follow-up** What is the difference between Backpressure and Rate Limiting? · What is Load Shedding and when should it be used?

### 1786. How do Round Robin and Least Connections load balancing differ?

Round Robin و Least Connections در Load Balancer چه تفاوتی دارند و Instance خراب چه می‌شود؟

Round Robin درخواست‌ها رو به نوبت بین Instanceهای سالم پخش می‌کنه. Least Connections به Instance با اتصال فعال کمتر می‌فرسته و برای Requestهای مدت‌دار مفیدتره. Health Check Instance ناسالم رو از Pool خارج می‌کنه. برای HTTP Keep-alive و ظرفیت متفاوت باید Metric و Weight مناسب رو انتخاب کنم.

**Example** در API کوتاه Round Robin کافیه، ولی برای Streaming با اتصال‌های طولانی Least Connections رو بررسی می‌کنم. Readiness Probe مانع ارسال ترافیک به Pod ناآماده می‌شه.

**Follow-up** L4/L7، Weighted Round Robin، Health Check، Connection Draining.

### 1787. How would you scale PostgreSQL for rising reads and writes?

وقتی بار read/write PostgreSQL زیاد می‌شود چگونه Database Scaling را انجام می‌دهید؟

اول Slow Query و EXPLAIN ANALYZE و Lockها رو بررسی می‌کنم. Index مناسب و Connection Pooling معمولاً قبل از افزایش ماشین کمک می‌کنن. Read Replica بار Read رو تقسیم می‌کنه و برای Read-after-write باید Lag رو مدیریت کرد. Partitioning حجم و Maintenance جدول رو بهتر می‌کنه. Sharding وقتی ظرفیت یک Primary واقعاً کمه داده و Write رو بین Nodeها تقسیم می‌کنه و پیچیدگی Query و Transaction رو بالا می‌بره.

**Example** در جدول سفارش ابتدا Index tenant_id و created_at و Pool مناسب می‌ذارم. گزارش‌های سنگین رو از Replica می‌گیرم و فقط با رشد واقعی Write به Sharding فکر می‌کنم.

**Follow-up** Indexing، Replication Lag، Shard Key، Partition Pruning، PgBouncer.

### 1788. How do Cache Aside, Write Through and Write Behind differ?

Cache Aside، Write Through و Write Behind چه تفاوتی دارند و Cache Invalidation چگونه است؟

در Cache Aside برنامه اول Cache رو می‌خونه و در Miss از دیتابیس می‌گیره و Cache می‌کنه. Write Through معمولاً Write رو همزمان به Cache و Storage معتبر منتقل می‌کنه. Write Behind ابتدا Write در Cache/Buffer پذیرفته و بعد Persist می‌شه که ریسک از دست رفتن داده داره. برای Data Staleness، TTL و Invalidation بعد Commit یا Event Version استفاده می‌کنم.

**Example** برای مشخصات کالا Redis Cache Aside با TTL و حذف Key بعد Update مناسب هست. برای موجودی و پرداخت دیتابیس Source of Truth باقی می‌مونه.

**Follow-up** TTL Jitter، Cache Stampede، Outbox، Consistency و Stale Read.

### 1789. What is Availability in the CAP theorem?

Availability در CAP چیست؟

در CAP، Availability یعنی هر Request به یک Node غیرخراب در نهایت پاسخ معتبر دریافت کنه. این تعریف از SLO دسترس‌پذیری عملیاتی متفاوته. در زمان Network Partition، اگر هر دو سمت همچنان Read/Write بپذیرن ممکنه Strong Consistency رو از دست بدن.

**Example** در سرویس پیشنهاد محصول می‌تونم داده کمی قدیمی نمایش بدم تا هنگام قطع ارتباط Regionها سرویس در دسترس بمونه.

**Follow-up** CAP، Network Partition، AP و Eventual Consistency.

### 1790. What is Consistency in the CAP theorem?

Consistency در CAP چیست؟

Consistency در CAP معمولاً به Linearizability اشاره داره؛ عملیات‌ها طوری دیده می‌شن که انگار روی یک Copy واحد با ترتیب زمانی سازگار اجرا شدن. در Partition برای حفظ این رفتار ممکنه بعضی Requestها Reject یا منتظر بمونن.

**Example** در تخصیص آخرین بلیت، دو Region نباید هر کدوم فروش موفق مستقل ثبت کنن. Writer/Quorum معتبر رو انتخاب می‌کنم.

**Follow-up** Linearizability، CP، Quorum و تفاوت با ACID Consistency.

### 1791. What is Partition Tolerance in a distributed system?

Partition Tolerance در CAP چیست؟

Partition Tolerance یعنی سیستم بتونه با قطع یا تأخیر شدید ارتباط بین بخش‌های شبکه رفتار از پیش تعریف‌شده داشته باشه. چون شبکه ممکنه Partition بشه، در اون وضعیت باید بین تضمین Consistency و Availability تصمیم بگیریم.

**Example** اگر دو Data Center نتونن با هم ارتباط برقرار کنن، سیستم Inventory یا درخواست بخش اقلیت رو متوقف می‌کنه یا با قبول ریسک ناسازگاری ادامه می‌ده.

**Follow-up** CAP، Split Brain، Quorum، Network Timeout.

### 1792. How does a message broker handle order events and failed consumers?

در سیستم سفارش چرا Message Broker مناسب است و با Down شدن Consumer و پیام تکراری چه می‌کنید؟

Broker پردازش‌های غیرهمزمان رو از مسیر ثبت سفارش جدا می‌کنه. RabbitMQ معمولاً Queue و ACK، Kafka Log پارتیشن‌بندی‌شده و Offset داره. اگر Consumer Down بشه پیام طبق Durability/Retention باقی می‌مونه و بعد دوباره مصرف می‌شه. برای Duplicate از eventId و Transactional Deduplication استفاده و بعد از Retry محدود پیام ناموفق رو به DLQ یا Error Topic منتقل می‌کنم.

**Example** OrderCreated برای ارسال SMS و Email منتشر می‌شه و پرداخت با قرارداد Saga مدیریت می‌شه تا شکست یا تکرار پیام اثر تجاری دو بار ایجاد نکنه.

**Follow-up** Queue vs Stream، ACK، Offset، DLQ، Outbox و Idempotency.

### 1793. What is orchestration in distributed workflows?

Orchestration در Distributed System و Saga چیست؟

در Orchestration یک Coordinator مسئول مدیریت جریان Workflow بین سرویس‌های مستقل هست. این Coordinator ترتیب مراحل رو مشخص می‌کنه، Commandها رو ارسال می‌کنه، نتیجه هر مرحله رو ثبت می‌کنه و در صورت شکست، عملیات Retry یا Compensation رو انجام می‌ده. برخلاف Choreography، جریان اجرای فرآیند به‌صورت متمرکز مدیریت می‌شه و مانیتورینگ و عیب‌یابی راحت‌تره. البته وضعیت Workflow باید به‌صورت پایدار ذخیره بشه تا در صورت Crash، پردازش از آخرین مرحله معتبر ادامه پیدا کنه. همچنین برای جلوگیری از اثر تکراری Commandها، عملیات سرویس‌ها رو Idempotent طراحی می‌کنم.

**Example** فرض کن در Checkout Saga، ابتدا ReserveStock، سپس ChargePayment و در نهایت ConfirmOrder اجرا می‌شه. اگر پرداخت به‌صورت قطعی شکست بخوره، Orchestrator با ارسال Command مربوط به ReleaseStock، موجودی رزروشده رو آزاد می‌کنه و سفارش رو به وضعیت Failed منتقل می‌کنه.

**Follow-up** Saga State Machine، Compensation، Timeout، Idempotency.

### 1794. What is choreography in Event-driven Architecture?

Choreography در Event-driven Architecture چیست؟

در Choreography سرویس‌ها با Publish/Subscribe به Eventها واکنش می‌دن و Coordinator مرکزی برای ترتیب همه مراحل وجود نداره. Coupling مستقیم کمتر می‌شه، ولی Tracking فرآیند، Loop و مدیریت خطا پیچیده‌تره. Correlation ID و قرارداد Event مهمن.

**Example** OrderCreated باعث ReserveStock می‌شه و StockReserved موجب آغاز پرداخت. PaymentFailed باعث آزادسازی موجودی می‌شه.

**Follow-up** Saga، Event Contracts، Observability، Eventual Consistency.

### 1795. What is an Idempotency Key and which layer should enforce it?

Idempotency Key چیست و در کدام لایه باید از پرداخت تکراری جلوگیری کرد؟

Idempotency Key شناسه ثابت یک Intent تجاریه که Client یا Caller همراه Retry می‌فرسته. در Boundary API Key و Fingerprint ورودی رو می‌گیرم و در Application/Persistence با Unique Constraint روی tenant، operation و key ثبت می‌کنم. نتیجه و State رو Transactional ذخیره می‌کنم. اگر همون Key با Payload متفاوت رسید Reject می‌کنم. برای Payment Provider هم Key معتبر و Status reconciliation لازمه.

**Example** اگر پاسخ بانک Timeout شد، Retry همون Key به نتیجه قبلی یا وضعیت pending می‌رسه و Charge جدید بدون بررسی ایجاد نمی‌شه.

**Follow-up** Unique Constraint، In-flight request، TTL، Outbox، Provider reconciliation.

### 1796. What is an Event Emitter and how does it differ from a Message Broker?

Event Emitter چیست و چه تفاوتی با Message Broker دارد؟

Event Emitter یک Pub/Sub داخل Process فراهم می‌کنه که به Listenerهای ثبت‌شده Event می‌فرسته. Broker بین Processها و سرویس‌ها حمل پیام، Buffer، Delivery و گاهی Persistence فراهم می‌کنه. Event Emitter عادی هنگام Restart داده رو حفظ نمی‌کنه.

**Example** در Node برای Log یک تغییر Local از EventEmitter استفاده می‌کنم. برای SendInvoice بعد از سفارش از Kafka/RabbitMQ و Consumer قابل Retry استفاده می‌کنم.

**Follow-up** EventEmitter.on/emit/off، durability، ACK و event-driven.

### 1797. What is Read Replication and how do you handle replica lag?

Read Replica چیست و Replication Lag را چگونه مدیریت می‌کنید؟

Replica نسخه‌ای از داده Primary هست که تغییرات رو از Log یا Stream دریافت می‌کنه و می‌تونه بخشی از بار Read رو پاسخ بده. در Asynchronous Replication ممکنه عقب باشه. برای Read-after-write حساس از Primary یا Consistency Token استفاده می‌کنم.

**Example** بعد از ثبت سفارش صفحه تأیید رو از Primary می‌خونم، ولی گزارش‌های تاریخی رو به Replica می‌فرستم.

**Follow-up** Replication Lag، Synchronous replication، Read-your-writes و Failover.

### 1798. What is Connection Pooling and how do you size it?

Connection Pooling چیست و برای چند Pod چگونه اندازه‌گیری می‌شود؟

Pool اتصال‌های آماده رو بین Requestها Reuse می‌کنه تا Handshake و تعداد Connection کنترل بشه. ظرفیت کل برابر مجموع Poolهای Instanceها و کارهای Background هست. اندازه زیاد می‌تونه دیتابیس رو Saturate کنه، اندازه کم Queue Wait ایجاد می‌کنه. بر اساس Metrics و محدودیت دیتابیس تنظیم می‌کنم.

**Example** اگر دیتابیس فقط ۱۰۰ Connection قابل استفاده داره و ۵ Pod داریم، بودجه Workerها و Admin رو جدا می‌کنم و مثلاً Pool کوچک‌تر از ۲۰ برای هر Pod می‌ذارم.

**Follow-up** PgBouncer، Max Connections، Pool Timeout، Saturation.

### 1799. What is a Dead Letter Queue in distributed messaging?

Dead Letter Queue چیست و چه زمانی پیام به آن منتقل می‌شود؟

DLQ جایی برای پیام‌هایی هست که بعد از Retry محدود، Reject یا خطای غیرقابل بازیابی نیاز به بررسی دارن. پیام رو با شناسه، علت و تعداد تلاش قابل مشاهده نگه می‌دارم و بعد از رفع مشکل Redrive کنترل‌شده انجام می‌دم. DLQ به‌تنهایی پیام رو اصلاح نمی‌کنه.

**Example** اگر Address یک سفارش نامعتبر باشه بعد از خطای Permanent به DLQ می‌ره تا بقیه سفارش‌ها معطل نشن.

**Follow-up** Poison Message، Retry Backoff، Redrive، DLX، Error topic.

### 1800. What is Statelessness in horizontally scaled applications?

Stateless Service چیست و چرا برای Horizontal Scaling مهم است؟

Stateless یعنی اطلاعات لازم برای پردازش Request به حافظه محلی یک Instance وابسته نباشه. Session و داده پایدار رو در Storage مشترک نگه می‌دارم و برای Cache محلی محدودیت Consistency در نظر می‌گیرم. Load Balancer می‌تونه Request بعدی رو به Instance دیگه بده.

**Example** در API سفارش Session کاربر در Redis یا Token معتبر قرار داره و Restart یک Pod باعث از دست رفتن سفارش نمی‌شه.

**Follow-up** Session Store، Sticky Sessions، Stateful workloads و Horizontal Scaling.

### 1801. What is the difference between SLA, SLO and SLI?

تفاوت SLA، SLO و SLI چیست؟

SLI Metric اندازه‌گیری‌شده کیفیت سرویسه، مثل درصد پاسخ‌های موفق. SLO هدف داخلی اون Metric در بازه مشخصه. SLA تعهد قراردادی با مشتریه که ممکنه پیامد نقض داشته باشه. Error Budget اختلاف هدف SLO با ۱۰۰ درصد رو مدیریت می‌کنه.

**Example** برای Checkout SLI درصد Request موفق زیر ۵۰۰ms، SLO برابر 99.9% در ماه و SLA طبق قرارداد تعریف می‌شه.

**Follow-up** Error Budget، Availability، Alert burn rate و Latency.

### 1802. What is a Single Point of Failure and how do you remove it?

Single Point of Failure چیست و چطور آن را حذف می‌کنید؟

SPOF جزئیه که خرابی اون کل مسیر حیاتی رو از دسترس خارج می‌کنه. Dependency Graph رو بررسی و Replication، Redundancy، Failover و Isolation رو متناسب با RTO/RPO طراحی می‌کنم. چند Replica که همه به یک Storage یا Zone مشترک وابسته باشن هنوز ممکنه Failure Domain مشترک داشته باشن.

**Example** سه API Pod با یک Redis بدون Failover همچنان SPOF دارن اگر همه Auth به Redis وابسته باشه. Failover و Recovery رو در محیط کنترل‌شده تست می‌کنم.

**Follow-up** Failure Domain، Redundancy، Quorum، Disaster Recovery و Chaos Test.

## [NestJS](topics/06-nest.md)

### 078. How does dependency injection work in NestJS?

Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟

Dependency Injection یعنی مسئولیت ساخت و تأمین Dependencyها رو از خود کلاس می‌گیریم و به یک Container واگذار می‌کنیم. در NestJS وابستگی‌ها رو در Constructor تعریف می‌کنیم و IoC Container با استفاده از Provider و Token، Instance مناسب رو Resolve می‌کنه. این کار مدیریت Scope و Lifecycle رو متمرکز می‌کنه و بالا رفتن Testability و کاهش Coupling رو راحت‌تر می‌کنه، به‌خصوص وقتی وابستگی رو به یک Abstraction تعریف کنیم.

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

### 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

در HTTP Request Lifecycle نست، Middleware اول Request رو آماده می‌کنه، بعد Guard تصمیم می‌گیره درخواست اجازه ادامه داره یا نه. Interceptor بخش Before رو اجرا می‌کنه و Pipeها ورودی Handler رو Validate/Transform می‌کنن، بعد Controller و Use Case اجرا می‌شن. Guard و مسیر ورود Interceptor از Global به Controller و Route هست و مسیر برگشت Interceptor معکوس اجرا می‌شه. Exception Filter برای Exception مدیریت‌نشده وارد عمل می‌شه و اولویت Filter از Route به Controller و Global هست؛ یک Exception به همه Filterها به شکل زنجیره‌ای تحویل داده نمی‌شه. Interceptor می‌تونه با Cache Response حتی Handler رو اجرا نکنه.

**Example** در ثبت سفارش Middleware یک Request ID می‌سازه، AuthGuard هویت رو چک می‌کنه، Interceptor زمان‌گیری رو شروع می‌کنه، ValidationPipe فیلدهای سفارش رو بررسی می‌کنه و بعد Controller متد CheckoutService رو صدا می‌زنه. چون Guard قبل از Pipe هست، تصمیم امنیتی Guard رو بر مبنای DTOیی که هنوز Transform نشده قرار نمی‌دم.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

**Follow-up** ترتیب Global → Controller → Route، برگشت Interceptor به ترتیب معکوس، Guard قبل از Pipe و Filter نزدیک‌تر به Handler.

### 082. How do singleton, request and transient provider scopes differ?

Scope پیش‌فرض، Request و Transient چه تفاوتی دارند؟

Scope تعیین می‌کنه Container یک Provider رو چند بار و تا چه زمانی نگه داره. Singleton که حالت پیش‌فرض NestJS هست، یک Instance مشترک برای Provider ثبت‌شده می‌ده. Request Scope برای هر Request Context یک Instance می‌سازه و Transient Scope برای هر Consumer که وابستگی رو دریافت می‌کنه یک Instance جدا می‌ده. این انتخاب روی هزینه ساخت و State برنامه اثر داره.

**Example** Database Pool رو معمولا Singleton نگه می‌دارم، چون ساختن اتصال جدید برای هر Request هزینه داره. اگر Provider باید اطلاعات هویت همون درخواست رو نگه داره، Request Scope یا AsyncLocalStorage رو بررسی می‌کنم.

**Follow-up** Request Scope به Providerهای وابسته سرایت می‌کنه. Transient لزوماً به معنی Instance جدید در هر فراخوانی متد نیست.

### 087. How do you shut down a NestJS service gracefully?

چطور هنگام توقف Nest اتصال‌ها را تمیز می‌بندید؟

Graceful Shutdown یعنی اول کار جدید رو متوقف کنیم، بعد به Requestها و Jobهای جاری تا یک Deadline مشخص فرصت بدیم و در آخر منابع مشترک مثل Database Connection و Broker Channel رو ببندیم. enableShutdownHooks باعث می‌شه Nest در پاسخ به Signalهای پشتیبانی‌شده Hookهای Application رو اجرا کنه. ترتیب بستن منابع باید با Lifecycle واقعی برنامه هماهنگ باشه.

**Example** در Kubernetes وقتی SIGTERM می‌رسه، Pod رو از مسیر ترافیک خارج می‌کنم، دریافت پیام تازه رو متوقف می‌کنم و بعد از Commit پیام جاری ACK می‌دم. اگر مهلت تمام شد، پیام تأییدنشده باید قابل بازتحویل باشه.

**Follow-up** onModuleDestroy، beforeApplicationShutdown، onApplicationShutdown، terminationGracePeriodSeconds و readiness.

### 1651. What is a Circular Dependency in NestJS?

Circular Dependency در NestJS چیست؟

Circular Dependency یا وابستگی حلقوی زمانی ایجاد می‌شه که دو یا چند Component به‌صورت مستقیم یا غیرمستقیم به هم وابسته باشن و مسیر وابستگی دوباره به نقطه شروع برگرده. در NestJS اگر OrdersService برای ساخته شدن به PaymentService نیاز داشته باشه و PaymentService هم در Constructor به OrdersService وابسته باشه، DI Container برای Resolve کردن اولین Provider دوباره به همان Provider می‌رسه. چنین چرخه‌ای می‌تونه در Providerها، imports مربوط به Moduleها یا حتی Importهای فایل‌های TypeScript اتفاق بیفته و باعث خطای Resolve شدن Dependency یا undefined شدن Reference در Runtime بشه. این وضعیت Coupling رو افزایش می‌ده و تست مستقل، تغییر و نگهداری Serviceها رو سخت‌تر می‌کنه. ابتدا بررسی می‌کنم که مسئولیت‌های دو Service به‌درستی جدا شده باشند. معمولاً با استخراج یک Application Service هماهنگ‌کننده، تعریف قرارداد محدود یا انتشار Event می‌تونم چرخه رو حذف کنم. اگر Refactor فوری ممکن نباشه، در مواردی که Nest پشتیبانی می‌کنه از forwardRef برای ارجاع حلقوی Providerها یا Moduleها استفاده می‌کنم. forwardRef ارزیابی Reference رو به تأخیر می‌اندازه و وابستگی معماری رو همچنان حفظ می‌کنه.

**Example** فرض کن OrdersService برای پرداخت سفارش، PaymentService رو Inject کرده و PaymentService هم برای تغییر وضعیت سفارش به OrdersService نیاز داره. این وابستگی به‌صورت OrdersService → PaymentService → OrdersService یک چرخه می‌سازه. برای حذف چرخه، CheckoutService مستقلی ایجاد می‌کنم که هر دو Provider رو Inject کنه. ابتدا پرداخت رو با PaymentService انجام می‌ده و بعد وضعیت سفارش رو با OrdersService به‌روز می‌کنه. به این شکل سرویس‌های سفارش و پرداخت دیگر به همدیگه وابستگی مستقیم ندارن. اگر ثبت وضعیت به‌شکل Async قابل قبول باشه، انتشار OrderPaid از طریق Event پایدار هم گزینه‌ای برای جداسازی این دو بخش است.

**Follow-up** فرق Circular Provider Dependency و Circular Module Import، forwardRef، ModuleRef و Refactoring.

### 1653. What does forwardRef() do in NestJS?

متد forwardRef در NestJS چه کاری انجام می‌دهد؟

forwardRef یک Callback می‌گیره تا Nest ارجاع به Class یا Module رو با تأخیر Resolve کنه. اگر Circular Dependency بین Moduleها وجود داشته باشه، در imports هر دو سمت forwardRef لازم می‌شه. برای Circular Provider Dependency هم می‌تونم @Inject(forwardRef(() => OtherService)) رو در وابستگی هر دو سمت تعریف کنم. ترتیب ساخت Providerهای داخل Cycle قابل اتکا نیست، پس در Constructor نباید فرض کنم طرف مقابل کاملاً آماده‌ست. این راهکار مشکل DI Resolution رو مدیریت می‌کنه اما Coupling معماری باقی می‌مونه. ابتدا Boundaryها، Barrel Importها و استخراج Use Case یا Abstraction مشترک رو بررسی می‌کنم.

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

### 1655. How do you resolve circular imports between NestJS modules?

چطور Circular Import بین دو Module را در NestJS رفع کنیم؟

اگر دو Module به API عمومی یکدیگر نیاز دارن، برای حل موقت ارجاع حلقوی می‌شه imports هر دو طرف رو با forwardRef تعریف کرد تا Nest Metadata رو در زمان مناسب Resolve کنه. Providerهایی هم که در Module دیگر مصرف می‌شن باید Export شده باشن. اگر خود Providerها هم چرخه Constructor دارن، اون بخش جداگانه نیاز به رسیدگی داره.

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

### 1664. How do ExecutionContext and ArgumentsHost differ in NestJS?

تفاوت Execution Context و ArgumentsHost در NestJS چیست؟

در NestJS، ArgumentsHost دسترسی به آرگومان‌های درخواست و نوع Context مثل HTTP، RPC و WebSocket رو فراهم می‌کنه و معمولاً در Exception Filter استفاده می‌شه. ExecutionContext از ArgumentsHost ارث‌بری می‌کنه و علاوه بر قابلیت‌های اون، با متدهای getClass() و getHandler() دسترسی به Controller و Handler جاری رو فراهم می‌کنه. به همین دلیل در Guard و Interceptor برای خواندن Metadata مربوط به Decoratorها و تصمیم‌گیری درباره رفتار درخواست کاربرد داره.

**Example** در یک RolesGuard با استفاده از ExecutionContext و Reflector، نقش‌های تعریف‌شده توسط Decorator مربوط به @Roles() رو می‌خونم و دسترسی کاربر رو بررسی می‌کنم. اما در Exception Filter با استفاده از ArgumentsHost به Request و Response دسترسی پیدا می‌کنم تا پاسخ خطای مناسب برگردونم.

**Follow-up** switchToHttp، switchToWs، getType و Reflector.

### 1665. What happens when a singleton provider depends on a request-scoped provider?

اگر Singleton Provider به Request-Scoped Provider وابسته باشد چه می‌شود؟

Request Scope می‌تونه از Dependency به Consumer سرایت کنه تا داده وابسته به Request بین درخواست‌های مختلف مشترک نشه. به همین دلیل Providerی که Request-scoped Provider رو دریافت می‌کنه معمولاً خودش در Context درخواست Resolve می‌شه. این انتخاب هزینه ساخت Instance و وابستگی‌ها رو بالا می‌بره.

**Example** اگر OrdersService به CurrentUserService با Scope.REQUEST وابسته باشه، ممکنه برای هر Request ساخته بشه. اگر فقط به User ID نیاز دارم، ترجیح می‌دم ID رو صریح به Use Case بدم یا جای مناسب از AsyncLocalStorage استفاده کنم.

**Follow-up** Scope bubbling، Singleton vs Request vs Transient، Performance و ContextId.

### 1746. How would you diagnose rising latency and RAM in a high-traffic NestJS API?

در شرایط پرترافیک با افزایش Response Time و RAM در NestJS چطور عیب‌یابی و Scaling می‌کنید؟

اول مشخص می‌کنم کندی از افزایش ترافیک اومده یا بعد از یک Release شروع شده. p95/p99، RPS، Error Rate، CPU، RSS و heapUsed هر Pod رو کنار Event Loop Delay و DB Pool Wait قرار می‌دم. با Trace زمان Query، Network و صف انتظار رو جدا می‌کنم. اگر CPU بالاست Profile می‌گیرم و اگر Baseline Heap بعد از GC در حال رشده Heap Snapshot مقایسه‌ای می‌گیرم. بعد بر اساس Bottleneck، Concurrency رو محدود، Query رو بهینه و Readهای قابل Cache رو با TTL و Invalidation مشخص Cache می‌کنم. برای Scale Out، Podها Stateless، Session و State مشترک بیرون Process و HPA بر اساس Metric مناسب دارن. تعداد Connectionهای DB در همه Replicaها و زمان Ready شدن Pod جدید رو هم در ظرفیت‌سنجی لحاظ می‌کنم.

**Example** فرض کن Catalog بعد از کمپین کند شده و RAM Podها رشد کرده. Trace نشون می‌ده هر Request صد Query اجرا می‌کنه و تعداد Connectionهای منتظر بالا رفته. N+1 رو با Batch Loading اصلاح می‌کنم، Page Size و تعداد عملیات همزمان رو محدود می‌کنم و برای لیست عمومی Cache TTLدار با Invalidation می‌ذارم. بعد در Load Test همان RPS و الگوی داده، p99، Error Rate و روند RAM رو مقایسه می‌کنم و فقط اگر ظرفیت کافی نبود Replica اضافه می‌کنم.

**Follow-up** Profiling، Heap Snapshot، Redis، Backpressure، HPA، p99 و Connection Pool.

### 1747. How do NestJS microservices communicate through RabbitMQ and Kafka?

در NestJS ارتباط Microservice با RabbitMQ یا Kafka چطور انجام می‌شود و Request-Response با Event-based چه تفاوتی دارد؟

NestJS با Transport و ClientProxy ارتباط رو Abstraction می‌کنه. Microservice با Transport.RMQ یا Kafka راه‌اندازی و با MessagePattern برای Request-Response یا EventPattern برای Event ثبت می‌شه. send نتیجه مورد انتظار داره و emit برای انتشار Event استفاده می‌شه. در Delivery حداقل یک‌بار ممکنه پیام تکرار بشه، پس Consumer رو Idempotent طراحی می‌کنم و ثبت eventId و تغییر Domain رو در یک Transaction می‌ذارم. ACK یا Offset Commit بعد از Persist موفق انجام می‌شه.

**Example** OrderCreated بعد از ثبت سفارش از Outbox منتشر می‌شه و Notification Service مستقل مصرفش می‌کنه. برای استعلامی که پاسخ فوری لازمه Request-Response همراه Deadline می‌ذارم.

**Follow-up** ClientProxy، send/emit، noAck، prefetchCount، Offset، Outbox و DLQ.

### 1748. How do you coordinate multiple repositories in one TypeORM transaction in NestJS?

در NestJS چگونه چند Repository را در یک TypeORM Transaction اجرا می‌کنید؟

مرز Transaction رو در Application Service یا Use Case مشخص می‌کنم. با DataSource.transaction(async manager => ...) همه Repositoryهای موردنیاز رو از همون Transactional EntityManager می‌گیرم. Repository تزریق‌شده معمولی لزوماً داخل همون Transaction نیست. برای کنترل دستی از QueryRunner و try/catch/finally با commitTransaction، rollbackTransaction و release استفاده می‌کنم. ارتباط با سرویس بانکی یا Broker رو داخل Transaction طولانی نگه نمی‌دارم.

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

### 1749. How do Custom Decorators work in NestJS?

Custom Decorator در NestJS چیست و تفاوت Class، Method و Parameter Decorator چیست؟

Decorator روی Class یا Method می‌تونه Metadata ثبت کنه؛ مثلاً @Roles روی Handler یا Controller. Guard با Reflector اون Metadata رو می‌خونه و Authorization رو اعمال می‌کنه. Parameter Decorator مثل createParamDecorator مقدار یک پارامتر Handler رو از Execution Context استخراج می‌کنه. Decorator به‌تنهایی مجوز رو اجرا نمی‌کنه؛ این رفتار به Guard و Pipeline مربوطه‌ست.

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

### 1750. How do you design consistent exception handling in NestJS?

چطور Exception Handling استاندارد در همه سرویس‌های NestJS طراحی می‌کنید؟

Nest خطای مدیریت‌نشده رو به Exception Layer می‌سپاره. HttpException Status و Response تعریف‌شده داره و Error معمولی معمولاً به 500 عمومی تبدیل می‌شه. Exception Filter با @Catch(Type) خطاهای مشخص و با @Catch() همه Exceptionهای مربوط به Context رو مدیریت می‌کنه. Global Filter رو با APP_FILTER از طریق DI ثبت می‌کنم و Domain Errorها رو به Status، Code و Message امن همراه Request ID Map می‌کنم. برای Express و Fastify می‌تونم از HttpAdapterHost استفاده کنم. Stack، SQL و Secret در پاسخ Client نمیان و Log داخلی هم Redaction داره. Filter مربوط به HTTP جای Error Policy مستقل برای Queue Job یا unhandled rejection رو نمی‌گیره.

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

### 1751. How do you design module boundaries for Users, Payments and Orders?

در پروژه بزرگ User، Payment و Order چگونه Module Architecture طراحی می‌کنید؟

Module رو حول Domain و قابلیت تجاری طراحی می‌کنم، نه بر اساس تعداد فایل‌ها. هر Module Providerهای داخلی خودش رو داره و Contract موردنیاز بقیه رو export می‌کنه. imports به Module واردشده دسترسی به Exportهای اون می‌ده. اگر Order و Payment دائماً همدیگه رو صدا می‌زنن، وابستگی رو با Application Orchestrator، Port یا Event بازطراحی می‌کنم. forwardRef برای Resolve چرخه کمک می‌کنه ولی تکرار استفاده ازش نشانه بررسی Boundary و Coupling هست.

**Example** CheckoutModule به OrderModule و PaymentModule وابسته‌ست و Use Case مشترک رو مدیریت می‌کنه. PaymentModule نیازی نداره OrdersService رو مستقیم Inject کنه.

**Follow-up** imports، providers، exports، forwardRef، Public Contract و Modular Monolith.

### 1752. What does imports do in a NestJS module?

پراپرتی imports در @Module چه کاری انجام می‌دهد؟

imports Moduleهایی رو مشخص می‌کنه که Module فعلی به Providerهای Exportشده اون‌ها نیاز داره. Nest موقع ساخت Dependency Graph این رابطه رو Resolve می‌کنه. Provider داخلی Module واردشده تا وقتی export نشه از بیرون قابل Inject نیست.

**Example** CheckoutModule با imports: [PaymentModule] می‌تونه PaymentGateway صادرشده رو Inject کنه.

**Follow-up** Module Encapsulation، exports، Dynamic Module، Global Module.

### 1753. What does providers do in a NestJS module?

پراپرتی providers در @Module چیست؟

providers به Container می‌گه برای Tokenها چه Providerهایی رو Register کنه و Dependencyها و Scope اون‌ها رو مدیریت کنه. Service یک Class معمولی با مسئولیت تجاریه که می‌تونه Provider باشه، اما Provider می‌تونه Value، Factory یا Alias هم باشه.

**Example** در PaymentModule از {provide: PAYMENT_GATEWAY,useClass: MellatGateway} استفاده می‌کنم.

**Follow-up** Provider Token، useValue، useFactory، useExisting، Scope.

### 1754. What does exports do in a NestJS module?

پراپرتی exports در @Module چه کاری انجام می‌دهد؟

exports Public API یک Module برای Dependency Injection رو مشخص می‌کنه. Provider ثبت‌شده‌ای که Export بشه برای Moduleهایی که این Module رو import کردن قابل Resolve هست. با Export کردن فقط Contract لازم، Coupling کمتر می‌شه.

**Example** PaymentModule Token پرداخت رو Export می‌کنه ولی Repository خصوصی خودش رو در دسترس همه Moduleها نمی‌ذاره.

**Follow-up** imports، Provider visibility، re-export، Module encapsulation.

### 1755. What is EventEmitter in NestJS and when should you use it?

EventEmitter در NestJS چیست و چه زمانی استفاده می‌شود؟

EventEmitter برای ارتباط Event-based داخل یک Process کاربرد داره. با EventEmitterModule.forRoot و EventEmitter2 Event رو emit می‌کنم و Handler با @OnEvent ثبت می‌شه. این کار Coupling مستقیم Serviceها رو کم می‌کنه ولی Durable Queue یا Delivery بین Podها فراهم نمی‌کنه. برای کار حساس یا بین Microserviceها از Outbox و Broker استفاده می‌کنم.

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

### 1756. What is createParamDecorator in NestJS?

createParamDecorator در NestJS چیست و چطور از آن استفاده می‌کنید؟

createParamDecorator یک Factory برای ساخت Parameter Decorator سفارشی هست. Callback اون data و ExecutionContext رو دریافت می‌کنه و مقدار پارامتر Controller رو برمی‌گردونه. برای استخراج داده مشترک Request مفیده و Authentication و Authorization همچنان باید در Guard انجام بشن.

**Example** @CurrentUser('id') می‌تونه از ctx.switchToHttp().getRequest().user.id مقدار User ID رو به Handler بده.

**Follow-up** ExecutionContext، switchToHttp، data، Pipe و Guard.

### 1757. What is a Provider and how does it differ from a Service and Module?

تفاوت Provider، Service و Module در NestJS چیست؟

Provider هر Dependency ثبت‌شده‌ایه که Container می‌تونه با Token Resolve کنه. Service معمولاً یک Class مسئول Domain/Application Logic هست و به‌عنوان Provider ثبت می‌شه. Module مرز سازمان‌دهی Providers، Controllers و imports/exports هست. DI ساخت و Lifecycle Dependencyها رو مدیریت می‌کنه.

**Example** OrdersService رو در OrdersModule Provider می‌کنم و فقط Contract موردنیاز CheckoutModule رو Export می‌کنم.

**Follow-up** Dependency Injection، Token، Provider Scope، Module encapsulation.

### 1758. How do DEFAULT, REQUEST and TRANSIENT provider scopes differ?

تفاوت DEFAULT، REQUEST و TRANSIENT Scope در NestJS و اثر Request Scope بر Performance چیست؟

DEFAULT معمولاً یک Instance به ازای Provider Registration در Container داره. REQUEST در Context هر Request Instance تازه می‌سازه و Scope می‌تونه به Service/Controllerهای وابسته سرایت کنه؛ TRANSIENT برای Consumerهای مختلف Instance اختصاصی فراهم می‌کنه. Request Scope هزینه Object Allocation، ساخت Dependency Graph و GC رو با Concurrency و طول عمر درخواست افزایش می‌ده و ممکنه p95/p99 بدتر بشه. این Scope ذاتاً Memory Leak نیست؛ Instance بدون Reference قابل جمع‌آوریه. Singleton نباید CurrentUser یا Tenant متغیر را در Field خودش نگه داره چون Requestهای همزمان بعد از await ممکنه داده هم رو overwrite کنن.

**Example** برای Request ID و Tenant Context از انتقال صریح پارامترها یا AsyncLocalStorage استفاده می‌کنم تا DB Pool، Redis و HTTP Client مشترک به ازای هر Request دوباره ساخته نشن. Request Scope رو وقتی به Lifecycle اختصاصی نیاز دارم انتخاب و با Load Test، Heap و Latency مقایسه می‌کنم.

**Follow-up** Scope bubbling، AsyncLocalStorage، Lifecycle، ContextId و Benchmark.

### 1759. When should you use Middleware, Guard and Interceptor?

برای Authentication، Authorization، Logging و Transform Response در NestJS چه زمانی Middleware، Guard یا Interceptor انتخاب می‌کنید؟

Middleware اول Request اجرا می‌شه و برای Request ID، Logging اولیه و آماده‌سازی Context مناسبه و معمولاً Metadata Handler رو نداره. Guard با ExecutionContext و Metadata Route تصمیم می‌گیره Handler مجازه اجرا بشه؛ برای AuthGuard، Token رو Verify و Identity معتبر رو در Request ثبت می‌کنم. Guard صرفاً اگر false برگردونه معمولاً 403 می‌گیریم، برای Credential نامعتبر 401 رو با UnauthorizedException صریح می‌کنم. Authorization مربوط به مالکیت Resource در Application Policy هم بررسی می‌شه. Interceptor با Wrap کردن Handler برای Timing، Logging و Response Mapping مناسبه و Pipe بعد از Guard ورودی رو Validate/Transform می‌کنه.

**Example** AuthGuard سراسری با Fail-closed Policy هویت رو بررسی می‌کنه و فقط Endpointهای عمومی با @Public() صریح مستثنا می‌شن. RolesGuard Metadata @Roles رو می‌خونه و DocumentService مالکیت و Tenant رو Validate می‌کنه. LoggingInterceptor زمان و نتیجه Handler رو ثبت می‌کنه.

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('reports')
getReports() { return this.reportsService.findAll(); }
```

**Follow-up** Request Lifecycle، APP_GUARD، RxJS، Pipe و Exception Filter.

## [JavaScript and Node.js](topics/07-javascript.md)

### 088. How do JavaScript Proxy and Reflect work?

Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟

Proxy در JavaScript یک واسطه روی Object هست که عملیات‌هایی مثل خواندن، نوشتن یا فراخوانی رو با Trap کنترل می‌کنه. Target منبع اصلی داده‌ست و Handler تعیین می‌کنه کدوم عملیات تغییر رفتار داشته باشه. Reflect کمک می‌کنه عملیات پیش‌فرض رو با Receiver درست انجام بدیم و از شکستن رفتار Object جلوگیری کنیم.

**Example** روی Object تنظیمات یک Proxy می‌ذارم تا در set مقدار نامعتبر قیمت رد بشه و بقیه تغییرات با Reflect.set روی Target اعمال بشن. این مکان مناسبی برای Metadata یا مشاهده تغییراته، اما مجوز دسترسی API باید در مرز درست کنترل بشه.

```js
const item = new Proxy({price:100},{
  set(target,key,value,receiver){
    if(key==='price' && (!Number.isFinite(value) || value<0))
      throw new RangeError('invalid price')
    return Reflect.set(target,key,value,receiver)
  }
})
item.price=120 // OK
// item.price=-1 throws RangeError
```

**Follow-up** Target، Handler، get/set Trap، Reflect و Proxy invariants.

### 089. How do you detect and prevent memory leaks in Node.js?

چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟

Memory Leak وقتی رخ می‌ده که Object دیگه موردنیاز برنامه نیست ولی هنوز از یک Reference زنده قابل دسترسیه، پس Garbage Collector نمی‌تونه اون رو آزاد کنه. برای تشخیص، یک بار کاری ثابت رو تکرار می‌کنم و روند heapUsed بعد از GC رو بررسی می‌کنم. با Heap Snapshot و Retaining Path دنبال Reference غیرضروری می‌گردم. رشد RSS همیشه به معنی نشتی JS Heap نیست.

**Example** در WebSocket، اگر برای هر Client یک Listener روی EventEmitter مشترک ثبت کنم ولی هنگام Disconnect حذفش نکنم، Listener می‌تونه Socket و داده‌های وابسته رو زنده نگه داره. در handleDisconnect با همون Reference از off استفاده و تعداد Listenerها رو پس از تکرار اتصال بررسی می‌کنم.

```js
function attach(socket,bus){
  const send = data => socket.emit('update',data)
  bus.on('update',send)
  socket.once('disconnect',()=>bus.off('update',send))
}
```

**Follow-up** heapUsed، RSS، external و arrayBuffers، Heap Snapshot و هزینه گرفتن Snapshot در Production.

### 091. In what order do synchronous code, promises and timers run?

ترتیب Promise و setTimeout و کد هم‌زمان چیست؟

وقتی کد روی Main Thread اجرا می‌شه، اول تمام دستورهای Synchronous روی Call Stack تموم می‌شن. بعد Runtime، Microtaskهای آماده مثل Promise.then رو پردازش می‌کنه و بعد وارد اجرای Timerها و Callbackهای I/O می‌شه. Delay صفر به معنی زمان اجرای قطعی نیست. یک Microtask Chain طولانی حتی می‌تونه رسیدگی به I/O رو عقب بندازه.

**Example** خروجی مثال زیر A، D، C، B هست. Promise.then جلوتر از Timer اجرا می‌شه. ترتیب setImmediate و setTimeout خارج از یک Context مشخص تضمین عمومی نداره.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**Follow-up** Microtask Queue، process.nextTick، libuv phases، Event Loop Lag.

### 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

Promise.all زمانی مناسبه که همه نتیجه‌ها لازم باشن و با اولین Rejection نتیجه کلی Reject می‌شه. allSettled نتیجه تک‌تک عملیات‌ها رو بعد از Settle شدن همه برمی‌گردونه. race اولین نتیجه موفق یا خطا و any اولین نتیجه موفق رو می‌ده. any در صورت شکست همه با AggregateError رد می‌شه. این متدها عملیات باقی‌مونده رو خودکار Cancel نمی‌کنن.

**Example** در داشبورد برای Profile و Orders مستقل از allSettled استفاده می‌کنم تا خطای یکی مانع نمایش بقیه نشه. برای Timeout درخواست از AbortController و برای تعداد زیاد عملیات از Concurrency Limit استفاده می‌کنم.

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب خروجی، Cancellation و Bounded Concurrency.

### 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی اگر Function بیرونی دیگه اجرا نشه. برای State خصوصی یا Callback مفیده. وقتی Closure رو در Listener یا Cache طولانی‌عمر نگه دارم، Referenceهای Captureشده هم ممکنه زنده بمونن و Memory Leak ایجاد کنن.

**Example** هر بار اجرای counter یک Binding مستقل می‌سازه. در یک EventEmitter مشترک Listenerهای وابسته به Socket رو هنگام Disconnect حذف می‌کنم تا Closureهای بلااستفاده نگه داشته نشن.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**Follow-up** Lexical Environment، Reachability، Garbage Collector و Retaining Path.

### 094. How does this differ in arrow functions and regular functions?

تفاوت this در تابع معمولی و arrow چیست؟

در Function معمولی مقدار this رو Call Site تعیین می‌کنه. وقتی Method رو از Object جدا می‌کنیم، Receiver ممکنه از دست بره. Arrow Function this رو از Lexical Scope بیرونی می‌گیره و call یا bind نمی‌تونه اون رو تغییر بده. Arrow Function همچنین Constructor نداره.

**Example** اگر service.run رو مستقیم به Queue Processor بدم، دسترسی به this.repository ممکنه خطا بده. از Wrapper مثل job => service.run(job) یا run.bind(service) استفاده می‌کنم.

**Follow-up** Call Site، Strict Mode، Explicit Binding، Lexical this و Function Identity.

### 095. How do shallow and deep copies differ?

فرق کپی سطحی و عمیق چیست؟

Shallow Copy یک Object جدید می‌سازه اما Reference مربوط به Propertyهای Nested همچنان مشترکه. Deep Copy ساختار داخلی رو هم مستقل می‌کنه. structuredClone برای نوع‌های قابل Clone مثل Date و Map و Cycle مناسبه، ولی Function و Prototype سفارشی Class رو به همون شکل حفظ نمی‌کنه.

**Example** در تغییر آدرس Order، Spread کردن Order کافی نیست. برای اصلاح city، Order و address رو جدا Spread می‌کنم تا نسخه اصلی Mutation نشه.

**Follow-up** Reference Identity، Structured Clone Algorithm، JSON serialization و Structural Sharing.

### 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

forEach خودش Synchronous Method هست و Promise برگشتی Callback async رو Await نمی‌کنه. بنابراین Function بیرونی ممکنه قبل از پایان عملیات Respond کنه و Rejection هم بدون Handler بمونه. برای اجرای ترتیبی از for...of با await و برای تعداد کم کار مستقل از Promise.all همراه map استفاده می‌کنم.

**Example** در ثبت ترتیب گردش حساب، بعد از هر عملیات منتظر نتیجه می‌مونم. برای ارسال ۵۰هزار ایمیل از Queue و Concurrency Limit استفاده می‌کنم تا سرویس بیرونی یا Connection Pool تحت فشار قرار نگیره.

**Follow-up** Promise.all، Async Iterator، Unhandled Rejection و Bounded Concurrency.

### 1666. How does the Event Loop work in JavaScript?

Event Loop در JavaScript چگونه کار می‌کند؟

Event Loop مکانیزمیه که به JavaScript اجازه می‌ده در یک Thread، اجرای کد و رسیدگی به عملیات Asynchronous رو مدیریت کنه. کد Synchronous روی Call Stack اجرا می‌شه و عملیات‌هایی مثل Network I/O توسط Runtime و سیستم‌عامل مدیریت می‌شن. وقتی Stack آزاد شد، Runtime می‌تونه Callbackهای آماده رو اجرا کنه. Microtaskها مثل Promise.then و queueMicrotask قبل از رفتن سراغ Task بعدی پردازش می‌شن. در Node.js، libuv این گردش رو در Phaseهایی مثل poll، check و timers مدیریت می‌کنه. اگر یک Callback محاسبه سنگین یا حلقه طولانی داشته باشه، حتی درخواست‌های کاملاً مستقل هم منتظر می‌مونن.

**Example** فرض کن توی API همزمان منتظر پاسخ دیتابیس هستیم و یک Timer هم داریم. در کد زیر خروجی A، D، C و B هست. Promise از Microtask Queue اجرا می‌شه و setTimeout با Delay صفر هم باید منتظر فرصت اجرای Timer بمونه.

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

**Follow-up** Call Stack، Microtask Queue، process.nextTick، setImmediate، Event Loop Lag و Starvation. ترتیب nextTick و Microtask در ESM و CommonJS می‌تونه متفاوت باشه.

### 1667. What is a Closure and how can it cause a memory leak?

Closure چیست و چطور می‌تواند باعث Memory Leak شود؟

Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی وقتی اجرای Function بیرونی تموم شده. این ویژگی برای نگه‌داری State خصوصی، Factory Function و Callback خیلی کاربردیه. مشکل حافظه وقتی ایجاد می‌شه که خود Closure از یک Reference زنده قابل دسترسی بمونه و داده‌هایی رو Capture کرده باشه که دیگه بهشون نیاز نداریم. چون Garbage Collector بر اساس Reachability تصمیم می‌گیره، تا وقتی اون مسیر برقرار باشه داده‌ها قابل جمع‌آوری نیستن. برای حل مشکل باید Lifecycle اون Callback و Referenceها رو مدیریت کنیم.

**Example** در WebSocket برای هر Client یک Listener روی EventEmitter مشترک ثبت می‌کنم. اگر موقع Disconnect حذفش نکنم، خود Listener ممکنه Socket و داده‌های Session رو زنده نگه داره. با همون Function Reference حذفش می‌کنم.

```js
function register(bus, socket) {
  const listener = data => socket.send(data);
  bus.on('message', listener);
  socket.once('close', () => bus.off('message', listener));
}
```

**Follow-up** Lexical Scope، Captured Variables، Garbage Collector، Retaining Path، listenerCount و تفاوت Closure معمولی با Memory Leak.

### 1668. What are the differences between Promise.all, allSettled, race and any?

تفاوت Promise.all، Promise.allSettled، Promise.race و Promise.any چیست؟

انتخاب این چهار متد به قرارداد کاری ما بستگی داره. Promise.all وقتی مناسبه که نتیجه همه عملیات‌ها رو لازم داریم و با اولین Rejection خروجی Reject می‌شه. allSettled منتظر نتیجه همه می‌مونه و برای هر مورد status و value یا reason می‌ده. race با اولین Promise که Settle بشه نتیجه می‌ده، چه موفق چه ناموفق. any اولین Fulfillment رو برمی‌گردونه و اگر همه Fail بشن با AggregateError رد می‌شه. هیچ‌کدوم به‌خودی‌خود عملیات‌های باقی‌مونده رو Cancel نمی‌کنن یا محدودیت Concurrency نمی‌ذارن.

**Example** در Checkout برای دریافت همزمان قیمت و موجودی از all استفاده می‌کنم، چون هردو لازمن. در داشبورد سفارش‌ها و اعلان‌ها مستقلن، پس allSettled اجازه می‌ده بخش سالم نمایش داده بشه. برای Timeout واقعی درخواست از AbortSignal کمک می‌گیرم.

```js
async function loadDashboard(getOrders, getAlerts) {
  const [orders, alerts] = await Promise.allSettled([getOrders(), getAlerts()]);
  return { orders, alerts };
}
```

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب نتایج، AbortController، Bounded Concurrency و اثر جانبی درخواست‌های باقی‌مونده.

### 1669. What is the difference between Shallow Copy and Deep Copy?

تفاوت Shallow Copy و Deep Copy چیست؟

Shallow Copy یک Container جدید می‌سازه اما مقادیر Reference در سطح اول رو همون‌طور منتقل می‌کنه. به همین دلیل اگر Property داخلی از نوع Object یا Array باشه، تغییر اون می‌تونه روی Object اصلی هم اثر بذاره. Deep Copy ساختار داخلی رو هم کپی می‌کنه تا وابستگی به Objectهای Nested اصلی از بین بره. برای داده‌های سازگار با Structured Clone Algorithm می‌تونم از structuredClone استفاده کنم. این API از Map، Date و Circular Reference پشتیبانی می‌کنه ولی برای Functionها یا حفظ Prototype سفارشی Class انتخاب مناسبی نیست. برای تغییر یک بخش از State، معمولاً Structural Sharing هزینه کمتری داره.

**Example** در سیستم سفارش، اگر برای پیش‌نمایش آدرس ارسال فقط Order رو Spread کنم، تغییر city آدرس اصلی رو هم عوض می‌کنه. برای تغییر محدود، خود address رو هم Copy می‌گیرم یا برای ساختار داده ساده از structuredClone استفاده می‌کنم.

```js
const order = { id: 1, address: { city: 'Tehran' } };
const shallow = { ...order };
shallow.address.city = 'Shiraz'; // order.address.city changes
const deep = structuredClone(order);
deep.address.city = 'Tabriz'; // does not change order
```

**Follow-up** Spread، Object.assign، Circular Reference، JSON serialization، Structured Clone Algorithm و Structural Sharing.

### 1670. What are the differences between var, let and const, and what is TDZ?

تفاوت var، let و const چیست و Temporal Dead Zone یا TDZ چه مفهومی دارد؟

var دارای Function Scope هست و Binding اون در شروع Scope با undefined مقداردهی می‌شه. var رو در همون Function می‌شه دوباره Declare کرد، اما ساخت Binding هم‌نام با let یا const در همون Block خطاست. let و const از ورود به Block تا رسیدن اجرا به Declaration در Temporal Dead Zone قرار دارن و در این بازه دسترسی به Binding باعث ReferenceError می‌شه. let اجازه Reassign داره، const بعد از Initialization اجازه Reassign نمی‌ده، ولی Propertyهای Object هنوز قابل Mutation هستن. برای Binding ثابت const و برای شمارنده یا State متغیر let انتخاب می‌کنم.

**Example** در ثبت Callback برای شناسایی Batchهای پردازش، var یک Binding مشترک در Function ایجاد می‌کنه و همه Callbackها ممکنه آخرین Index رو ببینن. let در هر Iteration یک Binding جدا می‌سازه.

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0 1 2
```

**Follow-up** Hoisting، Lexical Environment، TDZ و typeof، Closure در Loop، تفاوت Binding و Object Mutation.

### 1671. How is this determined in JavaScript and how do Arrow Functions differ?

مقدار this در JavaScript چگونه تعیین می‌شود و Arrow Function چه تفاوتی دارد؟

در Function معمولی، مقدار this به Call Site بستگی داره. اگر متد رو به شکل service.run() اجرا کنم، Receiver همون service هست، اما اگر متد رو جدا کنم و به‌صورت مستقل صدا بزنم، در Strict Mode مقدار this می‌تونه undefined باشه. Arrow Function Binding مستقل برای this نداره و مقدارش رو از Lexical Scope بیرونی می‌گیره. به همین دلیل call، apply یا bind نمی‌تونن this اون رو تغییر بدن. تفاوت دیگه اینه که Arrow Function قابل استفاده به‌عنوان Constructor نیست و arguments مستقل هم نداره.

**Example** اگر متد یک Service رو به Callback یک Job Scheduler بدم، ممکنه this.repo از دست بره. به‌جای ریختن منطق در Scheduler، از Wrapper یا bind استفاده می‌کنم تا Context درست حفظ بشه.

```js
const service = {
  prefix: 'order',
  format(id) { return `${this.prefix}:${id}`; }
};
const callback = service.format.bind(service);
console.log(callback(42)); // order:42
```

**Follow-up** Call Site، Strict Mode، Implicit/Explicit Binding، new Binding، Lexical this و bind در Callback.

### 1672. What is the Prototype Chain in JavaScript?

Prototype Chain در JavaScript چیست؟

هر Object معمولی در JavaScript یک Prototype داخلی داره که می‌تونه به Object دیگه یا null اشاره کنه. وقتی Property رو می‌خونم، موتور اول خود Object رو بررسی می‌کنه و اگر پیدا نشه، در Prototype Chain به سمت بالا حرکت می‌کنه. اگر تا null هم پیدا نشه معمولاً undefined برمی‌گرده. Classهای JavaScript هم از همین مکانیزم برای Inheritance و اشتراک Methodها استفاده می‌کنن. مثلاً Method کلاس معمولاً روی Class.prototype قرار داره و بین Instanceها مشترکه، درحالی‌که Propertyهای ساخته‌شده در Constructor روی هر Instance جدا هستن.

**Example** برای Workerهای پردازش سفارش، Method مشترک execute رو روی Prototype تعریف می‌کنم. هر Instance تنظیمات خودش رو داره، ولی نیازی نیست برای هر Instance یک Function جدید برای execute ساخته بشه.

```js
class Job {
  constructor(id) { this.id = id; }
  execute() { return this.id; }
}
const job = new Job(12);
console.log(Object.hasOwn(job, 'execute')); // false
console.log(Object.getPrototypeOf(job) === Job.prototype); // true
```

**Follow-up** [[Prototype]]، prototype روی Constructor، Object.create، Object.hasOwn، in، Shadowing و Prototype Pollution.

### 1673. How does async/await work with Promises?

async/await چگونه کار می‌کند و چه تفاوتی با Promise دارد؟

async/await یک Syntax روی Promiseهاست که جریان کد Asynchronous رو قابل خواندن‌تر می‌کنه. Function علامت‌گذاری‌شده با async همیشه Promise برمی‌گردونه. وقتی به await می‌رسیم، ادامه همون Function Suspend می‌شه و کنترل به Caller برمی‌گرده. بعد از آماده شدن مقدار، ادامه Function به‌صورت Microtask اجرا می‌شه. اگر Promise رد بشه، await خطا رو در همون نقطه Throw می‌کنه و می‌شه با try/catch مدیریتش کرد. await باعث Block شدن Main Thread نمی‌شه، ولی محاسبات Synchronous قبل یا بعدش همچنان می‌تونن Event Loop رو Block کنن.

**Example** در API پروفایل، دریافت Profile و Orders مستقلن. اگر دوتا await پشت سر هم بذارم، زمان I/Oها جمع می‌شه. هر دو درخواست رو با هم شروع می‌کنم تا Latency کم‌تر بشه و برای تعداد زیاد درخواست هم Concurrency Limit در نظر می‌گیرم.

```js
async function loadUser(userId, profileService, orderService) {
  const [profile, orders] = await Promise.all([
    profileService.get(userId), orderService.list(userId)
  ]);
  return { profile, orders };
}
```

**Follow-up** Promise Resolution، Microtasks، Error Propagation، Sequential vs Concurrent، await در Loop و return await داخل try/catch.

### 1674. How does the Garbage Collector reclaim memory, and when does it retain objects?

Garbage Collector چگونه حافظه را آزاد می‌کند و چه زمانی نمی‌تواند یک Object را حذف کند؟

Garbage Collector در JavaScript حافظه رو بر اساس Reachability مدیریت می‌کنه. موتور از GC Rootهایی مثل Stack فعال، Global و Referenceهای زنده Runtime شروع می‌کنه و Objectهای قابل دسترسی رو Mark می‌کنه. Objectهایی که دیگه از این مسیرها قابل دسترسی نیستن می‌تونن جمع‌آوری بشن. V8 از تکنیک‌هایی مثل Generational GC هم استفاده می‌کنه، چون بیشتر Objectهای کوتاه‌عمر زود از بین می‌رن. اگر Object از نظر منطق برنامه بلااستفاده باشه ولی هنوز داخل Cache، Listener یا Closure طولانی‌عمر نگه داشته بشه، Garbage Collector نمی‌تونه اون رو جمع‌آوری کنه. حتی Circular Reference بدون مسیر از GC Root قابل جمع‌آوریه.

**Example** اگر در یک Singleton Service نتیجه همه درخواست‌ها رو بدون TTL یا ظرفیت در Map نگه دارم، حافظه به‌مرور بالا می‌ره. Cache رو محدود می‌کنم، روند heapUsed بعد از GC رو زیر بار ثابت بررسی می‌کنم و با Heap Snapshot دنبال Retaining Path می‌گردم.

```js
const cache = new Map();
function remember(id, data) {
  cache.set(id, data);
  if (cache.size > 1000) cache.delete(cache.keys().next().value);
}
// Evicted objects can be collected if no other references exist.
```

**Follow-up** Mark-and-Sweep، Young/Old Generation، Strong Reference، WeakMap، RSS در برابر heapUsed و GC Pause.

### 1675. How can JavaScript handle concurrent I/O despite being single-threaded?

با وجود Single-thread بودن JavaScript، چطور عملیات I/O هم‌زمان انجام می‌شوند؟

در Node.js اجرای JavaScript برای هر Event Loop معمولاً روی یک Thread انجام می‌شه، اما تمام کار Runtime محدود به اون Thread نیست. Network I/O معمولاً با امکانات Non-blocking سیستم‌عامل مدیریت می‌شه. عملیات‌هایی مثل Async File System، بعضی DNSها مثل dns.lookup، Crypto و Zlib از libuv Thread Pool استفاده می‌کنن. بعد از آماده شدن نتیجه، Callback مربوطه روی Event Loop اجرا می‌شه. این تقسیم مسئولیت باعث می‌شه تعداد زیادی Request منتظر I/O باشن بدون اینکه برای هر Request یک Thread جدا لازم داشته باشیم. برای CPU-bound JavaScript سنگین باید از Worker Thread یا Process جدا استفاده کنم.

**Example** وقتی API در انتظار پاسخ PostgreSQL هست، Event Loop می‌تونه درخواست دیگه‌ای رو پردازش کنه. ولی اگر داخل Handler یک Loop سنگین برای محاسبه گزارش بذارم، پاسخ همه اون درخواست‌ها معطل می‌شه. محاسبه رو به Worker Pool با ظرفیت محدود می‌سپارم و Event Loop Lag رو اندازه می‌گیرم.

```js
const fs = require('node:fs');
console.log('start');
fs.readFile(__filename, (error, data) => {
  if (error) return console.error(error);
  console.log('read', data.length);
});
console.log('end');
```

**Follow-up** Concurrency vs Parallelism، libuv Thread Pool، UV_THREADPOOL_SIZE، Reactor Pattern، Worker Threads و Event Loop Lag.

### 1676. What is the difference between == and === in JavaScript?

تفاوت == و === در JavaScript چیست؟

=== از Strict Equality استفاده می‌کنه و بین Typeهای متفاوت تبدیل ضمنی انجام نمی‌ده. مثلاً عدد 5 و String با محتوای 5 برابر نیستن. == از قواعد Abstract Equality و Type Coercion استفاده می‌کنه. این قواعد همیشه به یک تبدیل ساده و مشترک محدود نیستن. برای Backend معمولاً === رو انتخاب می‌کنم تا رفتار شرط‌ها پیش‌بینی‌پذیر باشه. اگر داده از Query String یا API اومده، اول Validation و تبدیل Type رو صریح انجام می‌دم. برای Objectها هر دو مقایسه بر اساس Identity هستن، نه برابری محتوای Propertyها.

**Example** شناسه ارسال‌شده از Query String به شکل '42' دریافت می‌شه ولی شناسه دیتابیس number هست. در DTO اون رو تبدیل و اعتبارسنجی می‌کنم و بعد با === بررسی می‌کنم.

```js
console.log(5 == '5', 5 === '5'); // true false
console.log(null == undefined, null === undefined); // true false
console.log({ id: 1 } === { id: 1 }); // false
```

**Follow-up** Type Coercion، Object.is، NaN، -0، SameValueZero و کاربرد آگاهانه value == null.

### 1680. What are the differences between call, apply and bind?

تفاوت call، apply و bind در JavaScript چیست؟

هر سه روی Function معمولی برای کنترل this استفاده می‌شن. call و apply همون لحظه Function رو Invoke می‌کنن. call آرگومان‌ها رو جداگانه می‌گیره و apply اون‌ها رو به شکل Array یا Array-like دریافت می‌کنه. bind یک Function جدید برمی‌گردونه که this و در صورت نیاز چند آرگومان اون از قبل مشخص شدن. این مورد برای حفظ Receiver در Callback یا Partial Application کاربرد داره. وقتی Function از نوع Arrow باشه، مقدار this از Lexical Scope میاد و این سه متد نمی‌تونن اون رو Override کنن.

**Example** در یک Logger می‌خوام متد format رو به یک Queue Processor بدم. با bind، Context و Prefix رو یک بار تنظیم می‌کنم و تنها message موقع اجرای Job وارد می‌شه.

```js
function format(prefix, message) { return `${this.service} ${prefix} ${message}`; }
const ctx = { service: 'Orders' };
console.log(format.call(ctx, 'WARN', 'retry'));
console.log(format.apply(ctx, ['WARN', 'retry']));
const warn = format.bind(ctx, 'WARN');
console.log(warn('retry'));
```

**Follow-up** Explicit Binding، Partial Application، Function Identity در removeListener و Reflect.apply.

### 1690. How does WeakRef differ from a normal Strong Reference?

تفاوت WeakRef و Reference معمولی چیست؟

Strong Reference می‌تونه باعث بشه Object از مسیر GC Root همچنان Reachable بمونه. WeakRef فقط یک Reference ضعیف به Target نگه می‌داره و اگر Strong Reference دیگه‌ای وجود نداشته باشه، Target می‌تونه توسط Garbage Collector جمع‌آوری بشه. با deref مقدار رو می‌گیرم که ممکنه Object یا undefined باشه. زمان GC قطعی نیست، بنابراین منطق اصلی برنامه و Lifecycle منابعی مثل Socket، File Handle و Database Connection رو به WeakRef یا FinalizationRegistry وابسته نمی‌کنم. برای این منابع Cleanup صریح لازم داریم.

**Example** در Cache اختیاری برای نتیجه Parsing یک Object بزرگ، اگر deref مقدار نده می‌تونم نتیجه رو دوباره بسازم. برای جلوگیری از رشد Keyهای خود Cache همچنان سیاست محدودیت حافظه یا TTL لازم دارم.

```js
let result = { parsed: [1, 2, 3] };
const ref = new WeakRef(result);
result = null;
// Later, deref may return the object or undefined.
console.log(ref.deref());
```

**Follow-up** Strong Reference، WeakMap، FinalizationRegistry، Non-deterministic GC، زمان اعتبار نتیجه deref و Cache Eviction.

### 1693. Why is AbortController different from Promise.race when cancelling an operation?

چرا AbortController با Promise.race برای Cancel کردن یک عملیات تفاوت دارد؟

Promise.race فقط مشخص می‌کنه نتیجه کدوم Promise زودتر به Caller برسه. اگر Timeout برنده بشه، عملیات اصلی ممکنه همچنان در حال اجرا باشه و Resource مصرف کنه یا Side Effect ایجاد کنه. AbortController یک AbortSignal در اختیار API می‌ذاره تا خود API در صورت پشتیبانی بتونه Cancellation رو تشخیص بده و عملیات رو متوقف کنه. Cancellation به معنی Rollback شدن کاری که Server قبلاً انجام داده نیست. بنابراین برای درخواست‌هایی مثل Payment علاوه بر Timeout و Cancellation باید Idempotency Key و قرارداد Retry هم مشخص باشه.

**Example** در سرویس پرداخت برای جلوگیری از اشغال Connection هنگام کندی سرویس بیرونی signal رو به fetch پاس می‌دم و Timer رو در finally پاک می‌کنم. برای نتیجه نامشخص پرداخت از وضعیت تراکنش یا Idempotency Key استفاده می‌کنم.

```js
async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    return await response.json();
  } finally { clearTimeout(timer); }
}
```

**Follow-up** AbortSignal.timeout، AbortError، Promise.race، Cooperative Cancellation، Timeout Budget و Idempotency.

### 1694. What are the differences between CommonJS and ES Modules in Node.js?

تفاوت CommonJS و ES Modules در Node.js چیست؟

CommonJS از require و module.exports استفاده می‌کنه و require می‌تونه در زمان اجرای کد فراخوانی بشه. ES Modules استاندارد ماژول JavaScript هست و import/export استاتیک، Live Binding و Top-level await رو پشتیبانی می‌کنه. برای Load پویا هم import() داریم. ساختار استاتیک ESM به Toolهایی مثل Bundler کمک می‌کنه Dependencyها رو تحلیل کنن و Tree Shaking انجام بدن. در Node.js انتخاب سیستم ماژول به پسوند فایل، package.json و تنظیمات پروژه بستگی داره. در تعامل CommonJS و ESM باید تفاوت Default/Named Export و پشتیبانی Runtime از بارگذاری ESM رو در نظر بگیرم.

**Example** برای پروژه جدید NestJS اگر ESM انتخاب شده، package.json و تنظیمات module/moduleResolution در TypeScript رو هماهنگ می‌کنم. یک Dependency که فقط ESM ارائه می‌ده رو در پروژه CommonJS با import() پویا می‌تونم استفاده کنم.

```js
// CommonJS (.cjs): synchronous require
const { join } = require('node:path');
console.log(join('reports', 'order.csv'));
// ESM (.mjs): import { join } from 'node:path';
// Dynamic import is also available from CommonJS.
async function loadModule() { return import('node:path'); }
```

**Follow-up** package.json type، .mjs/.cjs، Dynamic Import، Circular Dependency، Module Cache و Tree Shaking.

### 1695. How do Worker Threads and Child Processes differ in Node.js?

تفاوت Worker Threads و Child Processes در Node.js چیست؟

Worker Threads اجازه می‌ده JavaScript رو روی Threadهای دیگه داخل یک Process اجرا کنیم. هر Worker محیط V8 و Event Loop خودش رو داره و با Message Passing، انتقال ArrayBuffer یا SharedArrayBuffer ارتباط برقرار می‌کنه. Child Process یک Process مستقل با Address Space جدا داره و می‌تونه برنامه Node.js با V8 و Event Loop مستقل یا یک Executable دیگه رو اجرا کنه. برای CPU-intensive JavaScript مثل محاسبات گزارش از Worker Pool استفاده می‌کنم تا هزینه ایجاد Worker برای هر Request تکرار نشه. وقتی Isolation سطح Process یا اجرای ابزار خارجی لازمه، Child Process انتخاب مناسب‌تریه، البته با هزینه IPC و حافظه بیشتر.

**Example** برای محاسبه گزارش حجیم داخل API، Job رو به Worker Pool محدود می‌سپارم تا Thread اصلی آزاد بمونه. برای اجرای FFmpeg از spawn با آرگومان‌های مشخص و بدون Shell استفاده می‌کنم و Exit Code، Timeout و stderr رو بررسی می‌کنم.

```js
const { spawn } = require('node:child_process');
const child = spawn('ffmpeg', ['-version'], { shell: false });
child.stdout.on('data', chunk => process.stdout.write(chunk));
child.stderr.on('data', chunk => process.stderr.write(chunk));
child.on('error', console.error);
child.on('exit', code => console.log('exit', code));
```

**Follow-up** Worker Pool، IPC، Transferable، SharedArrayBuffer و Atomics، Cluster، spawn vs exec vs fork و Resource Limits.

### 1760. What is the Call Stack in JavaScript?

Call Stack در JavaScript چیست؟

Call Stack ترتیب Functionهای در حال اجرا رو به‌صورت LIFO نگه می‌داره. وقتی Function فراخوانی می‌شه Execution Context به Stack اضافه و بعد از Return خارج می‌شه. یک عملیات Synchronous طولانی مانع اجرای Callback بعدی می‌شه و Recursion بدون توقف ممکنه Stack Overflow ایجاد کنه.

**Example** در HTTP Handler، controller سپس service و repository فراخوانی می‌شن. Error Stack کمک می‌کنه مسیر فراخوانی رو پیدا کنم.

**Follow-up** Execution Context، Stack Frame، Recursion، Event Loop.

### 1761. What is the Heap in JavaScript?

Heap در JavaScript چیست و چه تفاوتی با Call Stack دارد؟

Heap فضای مدیریت‌شده‌ای برای Allocation Objectها و داده‌های Dynamic در Runtime هست. Garbage Collector Objectهای غیرقابل‌دسترسی رو جمع‌آوری می‌کنه. Call Stack ساختار اجرای Functionهاست و Referenceها می‌تونن به Objectهای Heap اشاره کنن. جزئیات محل حافظه به بهینه‌سازی Engine بستگی داره.

**Example** یک Array از Orderهای نگه‌داری‌شده در Cache سراسری می‌تونه heapUsed رو بالا ببره. با Heap Snapshot و ظرفیت Cache بررسیش می‌کنم.

**Follow-up** V8 Heap، GC، RSS، external Memory، Heap Snapshot.

### 1762. What is an Execution Context in JavaScript?

Execution Context در JavaScript چیست؟

Execution Context وضعیت لازم برای اجرای کد JavaScript رو نگه می‌داره، از جمله Environment مربوط به Bindingها و Context اجرای Function. اجرای script/module یا Function Context مربوطه رو ایجاد می‌کنه و Active Context در Stack مدیریت می‌شه. this طبق نوع Function و نحوه Call مشخص می‌شه.

**Example** وقتی checkout(order) اجرا می‌شه، پارامترها و Local Bindingهای خودش رو داره و می‌تونه از Lexical Environment بیرونی هم استفاده کنه.

**Follow-up** Call Stack، Lexical Environment، Variable Environment، this و Hoisting.

### 1763. What is a Lexical Environment in JavaScript?

Lexical Environment در JavaScript چیست؟

Lexical Environment مدل نگه‌داری Bindingها و ارتباط با Environment بیرونی هست. Resolution نام از Environment فعلی شروع و به محیط بیرونی ادامه پیدا می‌کنه. Closure می‌تونه به Bindingهای محیط محل تعریفش بعد از پایان Function بیرونی دسترسی داشته باشه.

**Example** Factory ساخت Logger، serviceName رو در Scope بیرونی ثبت می‌کنه و Function برگشتی در هر فراخوانی همون Binding رو می‌بینه.

**Follow-up** Lexical Scope، Environment Record، Closure، TDZ و Shadowing.

### 1764. What is Type Coercion in JavaScript?

Type Coercion در JavaScript چیست؟

Type Coercion تبدیل implicit مقدار از یک Type به Type دیگه بر اساس قواعد زبان هست. مثلاً + می‌تونه Concatenation ایجاد کنه و == در بعضی ترکیب‌ها تبدیل انجام می‌ده. Explicit Conversion با Number، String یا Boolean مشخص‌تره. در Backend ورودی‌های API رو قبل از منطق تجاری Validate و Convert می‌کنم.

**Example** '5' + 2 برابر '52' هست ولی '5' - 2 برابر 3. مبلغ ورودی رو صریح تبدیل و Finite بودنش رو بررسی می‌کنم.

**Follow-up** ToPrimitive، Strict Equality، Truthy/Falsy، NaN.

### 1765. What does Promise.all do and when does it fail?

Promise.all چیست و در چه شرایطی Reject می‌شود؟

Promise.all نتیجه همه Promiseهای ورودی رو با ترتیب ورودی برمی‌گردونه. با اولین Rejection، Promise خروجی Reject می‌شه ولی بقیه عملیات‌ها ادامه پیدا می‌کنن مگر اینکه لغو جداگانه پشتیبانی بشه. برای تعداد بسیار زیاد Job باید Concurrency محدود بشه.

**Example** برای محاسبه Checkout، قیمت و موجودی هر دو لازمن. Promise.all هر دو درخواست رو جمع می‌کنه و در صورت شکست یکی خطا رو مدیریت می‌کنم.

**Follow-up** Fail-fast، AbortController، order preservation، Bounded Concurrency.

### 1766. What does Promise.allSettled return?

Promise.allSettled چیست و چه خروجی می‌دهد؟

این متد منتظر Settle شدن تمام ورودی‌ها می‌مونه و Array از Result با status برابر fulfilled یا rejected و value یا reason برمی‌گردونه. برای کارهایی که موفقیت مستقل دارن مفیده. خطای یک عملیات بقیه نتیجه‌ها رو پنهان نمی‌کنه.

**Example** در ارسال Batch اعلان‌ها، موفق و ناموفق رو جدا ثبت می‌کنم و فقط موارد قابل Retry رو دوباره می‌فرستم.

**Follow-up** Partial failure، Result order، Retry policy و concurrency.

### 1767. What does Promise.race do?

Promise.race چیست و آیا بازنده را Cancel می‌کند؟

Promise.race با اولین Promiseی که Settle بشه، چه fulfilled چه rejected، نتیجه می‌ده. عملیات‌های بازنده خودکار Cancel نمی‌شن. Timeout واقعی نیاز به Cooperation API مثل AbortSignal داره. race با نخستین fulfilled یا rejected شدن هر ورودی settle می‌شود. روی iterable خالی promise pending باقی می‌ماند و عملیات دیگر خودکار cancel نمی‌شوند.

**Example** برای deadline یک درخواست HTTP، race فقط زمان انتظار رو محدود می‌کنه. به fetch سیگنال لغو هم می‌دم.

**Follow-up** Timeout، AbortController، Promise.any، cleanup.

### 1768. What does Promise.any do?

Promise.any چیست و چه زمانی AggregateError می‌دهد؟

Promise.any با اولین Fulfillment نتیجه موفق رو برمی‌گردونه، حتی اگر چند Promise زودتر Reject شده باشن. اگر همه ورودی‌ها Reject بشن، Promise خروجی با AggregateError شامل خطاهای ورودی رد می‌شه. Promise.any نخستین fulfilled value را برمی‌گرداند و rejectionهای اولیه را نادیده می‌گیرد. اگر همه رد شوند، AggregateError می‌دهد.

**Example** برای خواندن اطلاعات عمومی از دو Endpoint مستقل، اولین پاسخ موفق رو می‌گیرم. برای عملیات دارای Side Effect مثل Payment موازی‌سازی بدون Idempotency خطرناکه.

**Follow-up** AggregateError، Promise.race، Cancellation و Hedged Request.

### 1769. How do callback, Promise and async/await compare?

تفاوت Callback، Promise و async/await از نظر Error Handling، Loop و Cancellation چیست؟

Callback نتیجه رو با فراخوانی Function منتقل می‌کنه و در Node معمولاً Error-first هست. Promise وضعیت Pending/Fulfilled/Rejected داره و Chaining و Composition رو ساده می‌کنه. async/await روی Promise جریان کد رو خواناتر و try/catch رو طبیعی می‌کنه. async forEach منتظر کارها نمی‌مونه و برای Cancellation باید API سازگار با AbortSignal داشته باشیم.

**Example** برای چند I/O مستقل از Promise.all و برای مراحل وابسته از await ترتیبی استفاده می‌کنم. Callback قدیمی Node رو با promisify سازگار می‌کنم.

**Follow-up** Error propagation، Microtask، Promise composition، callbacks، AbortSignal.

### 1770. How do you analyze and improve JavaScript application performance?

چطور Performance یک اپلیکیشن JavaScript سمت Backend و Frontend را تحلیل می‌کنید؟

قبل از تغییر، Baseline می‌گیرم. در Node.js از p95، Event Loop Delay، CPU Profile، Heap Snapshot و Trace استفاده می‌کنم. در Browser با Performance Panel، Long Task، Network و Core Web Vitals مثل LCP، INP و CLS مشکل رو جدا می‌کنم. در Backend Query و Concurrency Limit و Worker Pool، در Frontend Bundle Size، Code Splitting، Virtualization و Web Worker رو بر اساس Bottleneck بهینه می‌کنم.

**Example** اگر Dashboard با لیست بزرگ کند شده، ابتدا Profile می‌گیرم. اگر DOM عامل باشه Virtualization و اگر CPU محاسبه عامل باشه Worker. اگر API کند باشه Trace دیتابیس رو بررسی می‌کنم.

**Follow-up** LCP، INP، CLS، Long Task، Event Loop Lag و profiling.

### 1771. How do you secure a JavaScript application against common risks?

ریسک‌های امنیتی رایج JavaScript و راهکارهای مقابله با XSS، CSRF، Prototype Pollution و Dependency Risk چیست؟

ورودی خارجی رو Validate می‌کنم و برای نمایش از Context-aware Encoding و Sanitization در HTML مجاز استفاده می‌کنم. برای Auth مبتنی بر Cookie از CSRF Token، SameSite و Origin Check کمک می‌گیرم. Merge کردن Object کنترل‌نشده و Keyهای خطرناک رو محدود می‌کنم. CSP لایه دفاعیه و Dependencyها رو با Lockfile، SCA و Update کنترل می‌کنم. Secretها فقط سمت سرور نگه‌داری می‌شن.

**Example** در React از Render معمول متن استفاده می‌کنم، برای HTML کاربر Sanitizer، و در API فقط Fieldهای مجاز DTO رو می‌پذیرم.

**Follow-up** CSP، SSRF، Prototype Pollution، OWASP، SCA و Secret Manager.

### 1772. How does Node.js concurrency work and how do you handle backpressure?

مدل Concurrency در Node.js و مدیریت Backpressure چگونه است؟

Node.js کد JavaScript هر Event Loop رو روی Thread خودش اجرا می‌کنه. وقتی عملیات I/O غیرمسدودکننده مثل درخواست شبکه شروع می‌شه، libuv اون رو با سازوکار سیستم‌عامل یا برای بعضی عملیات با Thread Pool مدیریت می‌کنه و Event Loop می‌تونه به Requestهای دیگه رسیدگی کنه. وقتی نتیجه آماده شد، Callback یا Promise Continuation در Loop اجرا می‌شه. برای CPU-bound سنگین Worker Thread و برای Isolation پردازشی یا اجرای ابزار خارجی Child Process مناسب‌تره. اگر Concurrency از ظرفیت DB یا حافظه بیشتر بشه، با In-flight Limit، Queue محدود و Stream Backpressure نرخ ورود کار رو کنترل می‌کنم.

**Example** در Import CSV به‌جای خواندن کل فایل، Stream و Batchهای محدود می‌سازم و برای Write به دیتابیس ظرفیت Pool رو کنترل می‌کنم.

**Follow-up** libuv، Worker Threads، Child Process، highWaterMark، pipeline و Event Loop Lag.

### 1833. What is Node.js EventEmitter and how do on, once, emit and off work?

EventEmitter در Node.js چیست و متدهای on، once، emit و off چه کاری انجام می‌دهند؟

EventEmitter یک سازوکار Event-based داخل Process هست. on یک Listener رو ثبت می‌کنه، once اون رو برای یک بار اجرا نگه می‌داره، emit Listenerهای Event رو به ترتیب ثبت به شکل Synchronous فراخوانی می‌کنه و off با همان Function Reference اون رو حذف می‌کنه. اگر Listener async باشه، emit منتظر Promise نمی‌مونه. Event ویژه error بدون Listener می‌تونه خطا ایجاد کنه، پس مدیریت Exception و Lifecycle مهمه.

**Example** در WebSocket یک Listener مشترک برای به‌روزرسانی Order دارم و هنگام Disconnect حذفش می‌کنم. برای انتقال Durable Event بین سرویس‌ها Broker مناسب هست.

```js
const { EventEmitter } = require('node:events');
const bus = new EventEmitter();
const handler = order => console.log(order.id);
bus.on('order.updated', handler);
bus.once('ready', () => console.log('ready'));
bus.emit('order.updated', { id: 42 });
bus.off('order.updated', handler);
```

**Follow-up** listenerCount، error Event، captureRejections، MaxListenersExceededWarning، memory leak و EventEmitter2.

## [Databases](topics/10-database.md)

### 118. How do PostgreSQL transaction isolation levels differ?

سطوح Isolation چه فرقی دارند؟

PostgreSQL چهار سطح استاندارد Isolation رو قبول می‌کنه، اما Read Uncommitted عملاً مثل Read Committed رفتار می‌کنه. Read Committed برای هر Statement Snapshot جدید می‌گیره و ممکنه دو SELECT یک Transaction داده متفاوت ببینن. Repeatable Read Snapshot باثبات داره و Dirty، Non-repeatable و Phantom Read معمول رو حذف می‌کنه، اما Write Skew ممکنه رخ بده. Serializable نتیجه Transactionهای موفق رو با یک ترتیب سری معتبر سازگار می‌کنه و در تعارض می‌تونه خطای Serialization Failure بده. برای انتخاب سطح باید Invariant، هزینه Contention و Retry رو بررسی کنم.

**Example** دو پزشک هر دو در Snapshot می‌بینن دیگری در شیفته و همزمان از شیفت خارج می‌شن. برای حفظ قانون حداقل یک پزشک، یا یک رکورد مشترک شیفت رو با ترتیب مناسب Lock می‌کنم یا از Serializable با Retry کامل Transaction و بررسی مجدد Rule استفاده می‌کنم.

**Follow-up** Dirty Read، Non-repeatable Read، Phantom Read، Lost Update، Write Skew، MVCC و SQLSTATE 40001.

## [Caching and Redis](topics/11-cache.md)

### 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

Cache Stampede زمانی است که انقضا یا حذف یک کلید پرمصرف باعث شود تعداد زیادی درخواست هم‌زمان برای بازسازی همان کلید به مبدأ برسند. Cache Penetration درخواست مکرر یا تصادفی برای داده ناموجود است که دائماً Miss تولید می‌کند. Cache Avalanche زمانی رخ می‌دهد که تعداد زیادی کلید تقریباً هم‌زمان منقضی شوند یا کل Cache از دسترس خارج شود و ناگهان بار DB بالا برود. برای Stampede از Singleflight، Lock محدود و Stale-While-Revalidate، برای Penetration از Negative Cache، اعتبارسنجی و Bloom Filter، و برای Avalanche از TTL Jitter، Warmup تدریجی و Admission Control استفاده می‌کنم. همه این روش‌ها باید با سقف Staleness، Capacity و پایش Hit/Miss و DB هماهنگ باشند.

**Example** برای صفحه اصلی پربازدید فقط یک Refresh فعال می‌کنم؛ برای شناسه محصول ناموجود Cache منفی کوتاه دارم و TTL میلیون‌ها کلید را تصادفی پخش می‌کنم تا هم‌زمان منقضی نشوند.

**Follow-up questions**

- [1049. Stampede control — What does singleflight do?](topics/11-cache.md#1049-stampede-control--what-does-singleflight-do) · Singleflight چه کاری انجام می‌دهد؟
- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods) · آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

## [Design Patterns and Modular Architecture](topics/12-patterns.md)

### 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

Strategy برای تغییر الگوریتم یا رفتار یک عملیات طراحی شده است. Factory مسئول انتخاب و ساخت Object مناسب است و Adapter وظیفه تبدیل Interface ناسازگار به Interface موردنیاز سیستم را دارد. بنابراین Strategy مشخص می‌کند عملیات چگونه انجام شود، Factory مشخص می‌کند کدام پیاده‌سازی ساخته شود و Adapter ارتباط آن پیاده‌سازی را با یک سیستم یا کتابخانه خارجی ممکن می‌کند. این سه Pattern می‌توانند همزمان در یک سیستم استفاده شوند، چون هرکدام مسئله مستقلی را حل می‌کنند.

**Example** ShippingFactory بر اساس نوع ارسال، StandardShipping یا ExpressShipping Strategy انتخاب می‌کنه. PostAdapter درخواست داخلی CalculateShipping رو به فرمت API شرکت پست تبدیل می‌کنه.

**Follow-up** Strategy vs State، Factory Method، Abstract Factory، Ports and Adapters.

## [Node.js Performance](topics/13-performance.md)

### 134. Where do you start when a Node.js API slows down?

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

اول مشخص می‌کنم کندی محدود به یک Endpoint، یک Pod یا کل سیستم هست و از چه زمانی شروع شده. p95/p99، Throughput و Error Rate رو کنار CPU، RSS، Heap، Event Loop Delay و وضعیت Connection Pool بررسی می‌کنم. با Distributed Trace زمان Request رو به Queue Wait، Database، Network و پردازش داخل Node تقسیم می‌کنم. اگر CPU یا Event Loop مسئله باشه CPU Profile می‌گیرم و اگر حافظه در حال رشده Heap Snapshot و مسیر Retention رو بررسی می‌کنم. بعد روی Bottleneck واقعی تغییر می‌دم و قبل و بعدش رو با Workload یکسان می‌سنجم.

**Example** فرض کن p99 ثبت سفارش از ۲۰۰ms به ۹۰۰ms رسیده. Trace نشون می‌ده Query فقط ۳۰ms طول می‌کشه ولی درخواست ۷۰۰ms منتظر Connection هست. Transactionهای طولانی و Pool Saturation رو اصلاح و تعداد Connectionهای هر Pod رو با ظرفیت DB هماهنگ می‌کنم. اگر کمبود ظرفیت تأیید شد، Scale Out رو بر اساس بار واقعی انتخاب می‌کنم.

**Follow-up** Profiling، APM، Event Loop Utilization، p99، Connection Pooling و Load Testing.

### 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

در Node.js کد JavaScript هر Event Loop روی Thread خودش اجرا می‌شه. libuv کارهای I/O غیرمسدودکننده شبکه رو با سیستم عامل مدیریت می‌کنه و برای بعضی عملیات مثل FS، Crypto و dns.lookup یک Thread Pool داره. Worker Threads برای اجرای JavaScript CPU-bound در Thread جدا و داخل همون Process کاربرد دارن و هر Worker V8 Isolate خودش رو داره. Cluster چند Process مستقل با حافظه و Event Loop مستقل ایجاد می‌کنه که می‌تونن ترافیک HTTP رو بین خودشون تقسیم کنن. در Kubernetes معمولاً چند Pod با Process مستقل هم این نقش Scale Out رو انجام می‌دن. در Vertical Scaling منابع CPU و RAM یک Instance رو افزایش می‌دم و برای استفاده از Coreهای بیشتر باید از Process یا Worker مناسب استفاده کنم. در Horizontal Scaling تعداد Instanceها رو زیاد می‌کنم و ترافیک رو با Load Balancer بین آن‌ها توزیع می‌کنم. برای API Stateless، Session و داده پایدار رو خارج از حافظه محلی نگه می‌دارم تا هر Instance بتونه درخواست بعدی رو پاسخ بده. برای سرویس Stateful، مالکیت و جابه‌جایی State، Replication و Consistency باید جدا طراحی بشه. ظرفیت DB، Cache، Broker و Poolها رو هم بررسی می‌کنم، چون افزایش Instanceهای API ممکنه Bottleneck رو به Dependency منتقل کنه.

**Example** برای گزارش‌گیری CPU-bound از Worker Pool محدود استفاده می‌کنم، اما برای سرویس HTTP پرترافیک چند Pod قرار می‌دم و Pool دیتابیس رو با تعداد Replicaها تنظیم می‌کنم. برای Query یا HTTP معمولی معمولاً Worker Thread اضافه لازم نیست.

**Follow-up** Worker Threads، Cluster، UV_THREADPOOL_SIZE، SharedArrayBuffer، IPC، Vertical Scaling، Horizontal Scaling، Stateless و Stateful.

### 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

وقتی فایل حجیم رو کامل در Buffer بخونم، حافظه هر Request متناسب با اندازه فایل رشد می‌کنه. Stream اجازه می‌ده داده رو در قطعه‌های کوچک دریافت و به مقصد ارسال کنم. Backpressure سرعت خواندن منبع رو با توان Writable هماهنگ می‌کنه تا صف داخلی نامحدود نشه. pipeline هم Error، پایان و Cleanup Streamها رو مدیریت می‌کنه. highWaterMark آستانه Buffering هست و برای سقف واقعی حافظه باید تعداد Streamهای همزمان و بافرهای همه مراحل رو در نظر بگیرم.

**Example** در API دانلود سند چند گیگابایتی از createReadStream و pipeline به HTTP Response استفاده می‌کنم. اگر Client کند باشه سرعت دریافت داده از Disk متناسب کم می‌شه و ۳GB وارد RAM Process نمی‌شه. برای قطع اتصال Client و خطای Stream هم Cleanup انجام می‌شه.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**Follow-up** Readable/Writable، highWaterMark، drain، pipeline، AbortSignal و Object Mode.

### 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

async/await باعث می‌شه Function بتونه هنگام انتظار برای Promise اجرای خودش رو موقتاً متوقف کنه و Thread آزاد بشه. اما کد Synchronous قبل و بعد از await روی همان Event Loop اجرا می‌شه. مثالش JSON.parse یا Loop سنگین داخل یک async Function هست که سایر Requestها رو تا پایان محاسبه معطل می‌کنه. برای CPU-bound سنگین Worker Thread یا Job مستقل در نظر می‌گیرم و برای محاسبه قابل تقسیم از Chunkهای محدود و Yield واقعی به Event Loop استفاده می‌کنم.

**Example** اگر یک Endpoint فایل JSON ۱۰۰MB رو parse کنه، async بودن Handler کمکی به آزاد شدن Thread هنگام parse نمی‌کنه. حجم ورودی رو محدود می‌کنم و Parse مرحله‌ای یا Worker متناسب با Workload ارزیابی می‌کنم.

**Follow-up** Call Stack، Microtask starvation، CPU-bound vs I/O-bound، Event Loop Delay.

### 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

Latency زمان تکمیل هر Request هست، Throughput تعداد Requestهای پردازش‌شده در واحد زمانه و Percentile مثل p99 رفتار کندترین بخش کاربران رو قابل مشاهده می‌کنه. p99 برابر مقداریه که حدود ۹۹ درصد نمونه‌ها حداکثر در اون زمان تکمیل شدن. Average ممکنه تعداد کمی Timeout یا Request خیلی کند رو پنهان کنه. در بررسی Performance معمولاً p50 و p95/p99 رو کنار Throughput و Error Rate می‌ذارم تا سرعت به قیمت افزایش خطا ارزیابی نشه.

**Example** در ۱۰۰هزار درخواست با p99=800ms تقریباً هزار مورد در Tail کند قرار دارن. اگر Throughput زیاد شده ولی p99 و Timeout بدتر شدن، ظرفیت واقعی مورد قبول SLO افزایش پیدا نکرده.

**Follow-up** Percentile، Tail Latency، RPS، Little's Law، Histogram و SLO.

### 1229. Event loop metrics — What is event loop delay?

Event Loop Delay چیست؟

Event Loop Delay یا Lag نشون می‌ده Event Loop چقدر دیر می‌تونه کار زمان‌بندی‌شده رو اجرا کنه. اگر یک Callback طولانی، GC Pause یا عملیات Sync داشته باشم، Timerها و I/O Callbackهای منتظر دیرتر اجرا می‌شن. در Node با monitorEventLoopDelay توزیع Delay رو ثبت می‌کنم و p95/p99 اون رو کنار CPU، ELU و Latency API بررسی می‌کنم. Delay بالا نشونه وجود فشار یا Blocking هست و برای پیدا کردن Function مشکل‌دار ممکنه به CPU Profile نیاز داشته باشم.

**Example** اگر p99 Event Loop Delay همزمان با p99 API بالا بره و CPU Profile یک JSON.parse سنگین نشون بده، Parsing یا اندازه ورودی رو کنترل می‌کنم.

**Follow-up** perf_hooks، histogram nanoseconds، ELU، GC pause و CPU profile.

### 1230. Event loop metrics — What is event loop utilization?

Event Loop Utilization چیست؟

Event Loop Utilization یا ELU نسبت زمان Active به مجموع Active و Idle در Event Loop هست. این Metric می‌گه Loop در چه سهمی از زمان مشغول بوده، اما Active Time لزوماً CPU Time نیست؛ یک Sync Call که Thread رو در انتظار نگه می‌داره هم Active محسوب می‌شه. برای نتیجه‌گیری ELU رو کنار Event Loop Delay و CPU Process نگاه می‌کنم. ELU و Delay بالا همراه CPU بالا احتمال پردازش سنگین JavaScript رو بیشتر می‌کنه.

**Example** ELU نزدیک ۱ و CPU پایین ممکنه نشونه Sync I/O یا عملیات Blocking باشه. ELU بالا همراه CPU بالا معمولاً به پردازش سنگین JS نزدیک‌تره.

```js
const { performance } = require('node:perf_hooks');
let previous = performance.eventLoopUtilization();
const timer = setInterval(() => {
  const current = performance.eventLoopUtilization();
  const interval = performance.eventLoopUtilization(current, previous);
  console.log({ elu: interval.utilization, active: interval.active });
  previous = current;
}, 5000);
timer.unref();
```

**Follow-up** performance.eventLoopUtilization، active/idle، interval delta، event loop delay.

### 1234. libuv pool — Which tasks commonly use the pool?

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

libuv Thread Pool در Node.js برای عملیات مشخصی مثل بخش زیادی از APIهای Async فایل، بعضی Cryptoها مثل pbkdf2 و scrypt، zlib و dns.lookup به کار می‌ره. Network Socket معمولاً از I/O غیرمسدودکننده سیستم عامل استفاده می‌کنه و برای هر Connection یک Worker نیاز نداره. این Pool در Process مشترکه و اندازه پیش‌فرض معمولاً چهار Thread هست. وقتی چند API سنگین همزمان ازش استفاده کنن باید Concurrency رو کنترل کنم.

**Example** اگر همزمان هزار pbkdf2 async انجام بدم، fs.readFile هم ممکنه به خاطر Queue Pool دیر شروع بشه.

**Follow-up** UV_THREADPOOL_SIZE، dns.lookup vs dns.resolve، crypto، fs.

### 1247. Heap diagnostics — How do you compare heap snapshots?

چطور دو Heap Snapshot را مقایسه کنیم؟

برای بررسی Memory Leak، در وضعیت پایه یک Heap Snapshot می‌گیرم، Workload مشخصی رو اجرا می‌کنم و بعد از فرصت مناسب برای GC دوباره Snapshot می‌گیرم. در Comparison View تعداد و Retained Size Objectهای رشدکرده رو بررسی می‌کنم و Retaining Path رو تا GC Root دنبال می‌کنم. معمولاً Listener، Cache، Timer یا Closureی پیدا می‌شه که Reference رو زنده نگه داشته. بعد از اصلاح همان Workload رو تکرار می‌کنم.

**Example** در Socket Gateway قبل و بعد از هزار Connect/Disconnect، تعداد Socket و Listener باقی‌مونده رو مقایسه می‌کنم و مسیر Reference به EventEmitter رو پیدا می‌کنم.

**Follow-up** Chrome DevTools Memory، comparison view، writeHeapSnapshot، retaining path.

### 1254. Stream internals — What does highWaterMark control?

پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟

highWaterMark آستانه Buffering در Stream هست. در Writable وقتی Buffer به این آستانه می‌رسه، write می‌تونه false برگردونه تا Producer قبل از ارسال بیشتر منتظر drain بمونه. در Readable هم روی میزان داده Bufferشده اثر داره. highWaterMark محدودیت قطعی حافظه نیست و یک Chunk می‌تونه از آستانه بزرگ‌تر باشه. اندازه مناسب رو با نوع داده، تعداد Streamهای همزمان و Throughput می‌سنجم.

**Example** برای خواندن فایل با createReadStream و Writable کند، highWaterMark متناسب با Chunk و Latency تنظیم می‌کنم. صرفاً بزرگ‌تر کردنش می‌تونه RAM مصرفی همزمانی زیاد رو بالا ببره.

**Follow-up** Readable/Writable buffer، drain، backpressure، objectMode.

### 1269. Database bottlenecks — What is the first pool metric to inspect?

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

وقتی API کند شده و Trace زمان DB بالایی نشون می‌ده، قبل از تغییر Query زمان انتظار دریافت Connection از Pool رو از Query Execution Time جدا می‌کنم. Pool Wait، Active/Idle Connection و طول Transactionها می‌گن آیا ظرفیت Connection در اشغاله یا SQL واقعاً کند اجرا می‌شه. افزایش Pool بدون بررسی ظرفیت Database می‌تونه تعداد Queryهای رقابتی و Lock Wait رو بیشتر کنه.

**Example** در PostgreSQL Query p95=20ms ولی انتظار Pool=600ms هست. Long Transactionها و Client release رو بررسی می‌کنم قبل از افزایش max pool.

**Follow-up** Connection pooling، acquisition time، pg_stat_activity، saturation.

### 1292. Capacity limits — How does a bounded queue help?

صف با ظرفیت محدود چه کمکی می‌کند؟

Bounded Queue یعنی تعداد Jobهایی که می‌تونن داخل صف منتظر بمونن محدود باشه. اگر Producer سریع‌تر از Consumer باشه، صف بدون حد به رشد RAM و Latency نامحدود تبدیل می‌شه. وقتی صف پره، باید Backpressure، Reject کنترل‌شده یا انتقال به صف Durable متناسب با Requirement داشته باشم. Queue Depth، Wait Time و Drop/Reject Rate رو هم مانیتور می‌کنم.

**Example** در Worker Pipeline حداکثر ۲۰۰ Job In-flight/Queued می‌پذیرم و اضافه‌ها Queue Durable یا 429/503 با Retry-After می‌گیرن.

**Follow-up** Backpressure، queue depth، load shedding، admission control.

### 1979. What is the difference between concurrency and parallelism in Node.js?

Concurrency و Parallelism در Node.js چه تفاوتی دارند؟

Concurrency یعنی چند کار در بازه زمانی مشترک در حال پیشرفت باشن، حتی اگر یک Thread اون‌ها رو نوبتی مدیریت کنه. Parallelism یعنی چند کار واقعاً همزمان روی چند Core یا Thread اجرا بشن. Node با Event Loop و Non-blocking I/O اجازه می‌ده هزاران Request در حال انتظار شبکه باشن، در حالی که JavaScript اصلی روی یک Thread اجرا می‌شه. برای محاسبات CPU-bound می‌تونم با Worker Threads یا Processهای مستقل Parallelism ایجاد کنم. تعداد عملیات همزمان رو با ظرفیت منابع محدود می‌کنم.

**Example** صد درخواست HTTP به بانک رو می‌شه همزمان منتظر نگه داشت، ولی اجرای صد JSON.parse حجیم روی Event Loop باعث توقف بقیه Requestها می‌شه. برای محاسبات حجیم Worker Pool با تعداد Worker متناسب CPU و Queue محدود انتخاب می‌کنم.

**Follow-up** Event Loop، libuv، Non-blocking I/O، Worker Threads، Child Process و Backpressure.

### 1980. How do CPU-bound and I/O-bound workloads differ?

CPU-bound و I/O-bound چه تفاوتی دارند و هرکدام در Node.js چطور مدیریت می‌شوند؟

CPU-bound یعنی بخش اصلی زمان یک Task صرف محاسبه می‌شه، مثل پردازش تصویر یا الگوریتم روی داده حجیم. I/O-bound بیشتر منتظر پاسخ Network، DB یا Disk هست. در Node عملیات I/O غیرمسدودکننده اجازه می‌ده Event Loop در زمان انتظار به درخواست‌های دیگه رسیدگی کنه، ولی محاسبه سنگین JavaScript می‌تونه Loop رو Block کنه. برای CPU سنگین Worker Threads یا Process جدا در نظر می‌گیرم و برای I/O تعداد درخواست‌های In-flight، Connection Pool و Timeout رو تنظیم می‌کنم.

**Example** API دریافت وضعیت پرداخت I/O-bound هست و می‌تونه چندین درخواست معطل پاسخ بانک داشته باشه. ساخت گزارش PDF از هزاران رکورد CPU-bound هم می‌شه؛ اون رو به Worker Pool محدود انتقال می‌دم تا Latency مسیر دریافت وضعیت پرداخت افزایش پیدا نکنه.

**Follow-up** Event Loop Delay، CPU Profile، Worker Pool، Connection Pool و Resource Saturation.

### 1981. How do you limit asynchronous concurrency in Node.js?

چطور تعداد عملیات Async همزمان را در Node.js محدود کنیم؟

async بودن یک Function به معنی نامحدود بودن ظرفیت سیستم نیست. اگر برای ده هزار رکورد یک Promise.all بسازم، ممکنه ده هزار عملیات و داده مرتبط همزمان در حافظه یا صف Connection Pool قرار بگیرن. از Concurrency Limit استفاده می‌کنم تا حداکثر تعداد Jobهای In-flight مشخص باشه. در Failure باید Deadline، Abort در صورت پشتیبانی و نحوه ذخیره Progress مشخص باشه. مقدار Limit رو بر اساس ظرفیت Dependency، Throughput و p99 تنظیم می‌کنم.

**Example** برای Sync کردن تعداد زیادی Customer با سرویس خارجی، حداکثر چند درخواست همزمان اجرا می‌کنم. نمونه زیر Batchهای محدود رو پشت سرهم اجرا می‌کنه. برای Workload با زمان نامتوازن، Worker Queue با Slotهای ثابت می‌تونه از صبر برای کندترین عضو هر Batch جلوگیری کنه.

```js
async function syncInBatches(ids, syncCustomer, limit = 10) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('limit must be a positive integer');
  }
  for (let offset = 0; offset < ids.length; offset += limit) {
    const results = await Promise.allSettled(
      ids.slice(offset, offset + limit).map(id => syncCustomer(id))
    );
    if (results.some(result => result.status === 'rejected')) {
      throw new Error('Batch failed; reconcile completed work before retry');
    }
  }
}
```

**Follow-up** Promise.all، Promise.allSettled، Semaphore، Bounded Queue، Backpressure و Idempotency.

### 1982. How do memory leaks, high memory usage and memory pressure differ?

Memory Leak چه تفاوتی با مصرف بالای RAM و Memory Pressure دارد؟

Memory Leak یعنی Object یا Resourceی که دیگه لازم نیست همچنان از مسیر یک Reference قابل دسترسی بمونه یا آزاد نشه. مصرف بالای حافظه ممکنه برای Workload واقعی مثل Cache محدود، Buffer یا Dataset بزرگ طبیعی باشه. Memory Pressure زمانی ایجاد می‌شه که منابع حافظه برای بار فعلی کافی نباشن و GC، Stall یا OOM رخ بده. برای تشخیص به روند Heap بعد از GC، RSS، external، Allocation Rate و Retaining Path نگاه می‌کنم و رفتار رو بعد از کم شدن بار هم بررسی می‌کنم.

**Example** اگر بعد از پایان Import، Heap به Baseline قبلی برگرده اما RSS کمی بالا بمونه، ممکنه Allocator حافظه رو نگه داشته باشه. اگر هر Import تعداد Listener و Retained Object رو بیشتر کنه و Baseline Heap دائماً رشد کنه، Heap Snapshot مقایسه‌ای می‌گیرم و مسیر Retention رو تا Listener یا Cache پیدا می‌کنم.

**Follow-up** Garbage Collector، Heap Snapshot، RSS، external، EventEmitter و Cache Eviction.

## [Web Security](topics/14-security.md)

### 139. How do authentication and authorization differ?

Authentication و Authorization چه فرقی دارند؟

Authentication مشخص می‌کنه Caller کیه، مثلاً با Password، MFA یا Token معتبر. Authorization بعد از شناخت هویت تصمیم می‌گیره اون Identity برای Action روی Resource مشخص چه مجوزی داره. حتی کاربر Authenticateشده ممکنه اجازه دسترسی نداشته باشه.

**Example** در NestJS AuthGuard هویت رو Validate می‌کنه و Policy/Guard مالکیت Order و Tenant رو بررسی می‌کنه. نبود هویت معمولاً 401 و نبود مجوز 403 هست.

**Follow-up** RBAC، ABAC، ACL، 401/403 و BOLA.

### 140. What should you validate in a JWT?

در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟

JWT رو فقط Decode نمی‌کنم؛ Signature با Key و Algorithm مورداعتماد، issuer، audience، exp و nbf طبق Policy بررسی می‌شن. Token باید برای همون API و نوع دسترسی صادر شده باشه. برای Revocation فوری Access Token کوتاه‌عمر یا کنترل Server-side در نظر می‌گیرم.

**Example** API پرداخت فقط Token صادرشده از IdP معتبر و Audience payment-api رو می‌پذیره. Payload حساس هم داخل JWT معمولی نمی‌ذارم.

**Follow-up** JWS/JWE، JWKS، Key Rotation، Clock Skew، OAuth/OIDC.

### 141. How do CORS, CSRF and XSS differ?

تفاوت CORS و CSRF و XSS چیست؟

CORS تعیین می‌کنه مرورگر اجازه خواندن Response Cross-origin رو داره. CSRF سوءاستفاده از Credential خودکار مرورگر برای درخواست ناخواسته‌ست. XSS اجرای محتوای Script مخرب در Context سایت قربانیه. هرکدوم کنترل متفاوت داره.

**Example** در Cookie Session از CSRF Token و SameSite، برای XSS از Context-aware Encoding و Sanitization، و برای CORS از Origin Allowlist استفاده می‌کنم.

**Follow-up** SOP، preflight، CSP، HttpOnly، Origin Check.

### 142. How should an application store passwords?

رمز عبور کاربر را چگونه ذخیره کنیم؟

پسورد رو با Password Hashing اختصاصی مثل Argon2id و Salt تصادفی منحصر به‌فرد ذخیره می‌کنم. Work Factor رو با Benchmark انتخاب می‌کنم تا Brute Force پرهزینه و Login قابل تحمل باشه. SHA256 سریع برای این کار کافی نیست. در صورت نیاز Pepper جدا از DB در Secret Manager می‌مونه.

**Example** در Login Hash رو با Library معتبر Verify می‌کنم و در صورت قدیمی بودن پارامترها بعد Login موفق Rehash انجام می‌دم.

```ts
import * as argon2 from 'argon2';
const hash = await argon2.hash(password, { type: argon2.argon2id });
const valid = await argon2.verify(hash, submittedPassword);
// Store hash; benchmark memory/time cost under expected login load.
```

**Follow-up** Argon2id، bcrypt، Salt، Pepper، Rate Limit و Credential Stuffing.

### 143. How do you prevent SQL injection in QueryBuilder?

چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟

برای SQL Injection باید ساختار Query از Value ورودی جدا باشه. از Parameterized Query یا QueryBuilder با Placeholder استفاده می‌کنم و برای نام Column/Sort که Parameter Value نیست از Allowlist. ORM در صورت Raw String Concatenation همچنان ممکنه آسیب‌پذیر باشه.

**Example** repository.createQueryBuilder('u').where('u.email = :email',{email}) مقدار رو پارامتری می‌فرسته و Database User مجوز محدود داره.

```ts
const columns = { name: 'u.name', created: 'u.createdAt' } as const;
const sort = input.sort === 'name' ? columns.name : columns.created;
return repository.createQueryBuilder('u')
  .where('u.email = :email', { email: input.email })
  .orderBy(sort, input.direction === 'ASC' ? 'ASC' : 'DESC')
  .getMany();
```

**Follow-up** Prepared Statements، dynamic identifiers، Least Privilege و Validation.

### 1706. What is the difference between Authentication and Authorization?

فرق Authentication و Authorization چیست؟

Authentication هویت کاربر رو تأیید می‌کنه، درحالی‌که Authorization مشخص می‌کنه کاربر پس از احراز هویت اجازه انجام چه عملیات و دسترسی به چه منابعی رو داره. مثلاً Login موفق به معنی مجاز بودن کاربر برای مشاهده تمام اسناد نیست. بررسی Authorization باید در سمت Backend و متناسب با منبع و عملیات انجام شود.

**Example** در API سفارش JWT هویت کاربر رو مشخص می‌کنه و Guard/Policy بررسی می‌کنه کاربر اجازه دسترسی به Order همان Tenant رو داره.

**Follow-up** What is Multi-Factor Authentication? · What is Role-Based Access Control?

### 1707. What is the difference between Encryption, Hashing, and Encoding?

فرق Encryption و Hashing و Encoding چیست؟

Encryption داده رو با استفاده از کلید به فرمتی غیرقابل خواندن تبدیل می‌کنه و امکان بازیابی آن با کلید مناسب وجود داره. Hashing یک تبدیل یک‌طرفه است و برای ذخیره پسورد از الگوریتم‌هایی مانند Argon2 استفاده می‌کنیم. Encoding صرفاً تغییر فرمت داده برای انتقال یا ذخیره‌سازی است و هدف امنیتی نداره؛ مانند Base64.

**Example** رمز دیتابیس قابل بازیابی رو Encryption، پسورد حساب رو Argon2id و داده Binary در JSON رو Base64 می‌کنم.

**Follow-up** What is AES-GCM? · What is a Digital Signature?

### 1708. What is SQL Injection and how can you prevent it?

حمله SQL Injection چیست و چگونه از آن جلوگیری می‌کنید؟

SQL Injection زمانی اتفاق می‌افتد که ورودی کنترل‌نشده کاربر وارد ساختار Query شود و مهاجم بتواند منطق اجرای SQL رو تغییر دهد. مهم‌ترین راهکار جلوگیری، استفاده از Parameterized Queries و Prepared Statements هست. همچنین باید سطح دسترسی Database User رو محدود کنیم و از ساخت Query با String Concatenation اجتناب کنیم.

**Example** در TypeORM از where("user.email = :email", {email}) استفاده می‌کنم. برای Sort Field از Allowlist استفاده می‌کنم.

**Follow-up** What are Prepared Statements? · Can ORM completely prevent SQL Injection?

### 1709. What is Cross-Site Scripting (XSS)?

حمله XSS چیست و چه انواعی دارد؟

XSS آسیب‌پذیری‌ای است که مهاجم از طریق آن می‌شهد اسکریپت مخرب رو در مرورگر قربانی اجرا کند. سه نوع اصلی آن Stored XSS، Reflected XSS و DOM-based XSS هستن. برای جلوگیری باید از Output Encoding، Sanitization، Content Security Policy و روش‌های امن نمایش داده استفاده کنیم. در React خروجی معمولی JSX به‌صورت پیش‌فرض Escape می‌شه، اما استفاده ناامن از dangerouslySetInnerHTML همچنان می‌شهد خطرناک باشد.

**Example** در React توضیح سفارش رو به صورت Text Render می‌کنم و اگر Rich Text لازم شد Sanitizer معتبر و CSP می‌ذارم.

**Follow-up** What is Content Security Policy? · What is the difference between XSS and CSRF?

### 1710. What is Cross-Site Request Forgery (CSRF)?

حمله CSRF چیست و چگونه از آن جلوگیری می‌کنید؟

CSRF حمله‌ای است که در آن مهاجم کاربر احراز هویت‌شده رو فریب می‌دهد تا بدون اطلاع خودش درخواستی به یک سرویس ارسال کند. این حمله معمولاً زمانی خطرناک است که مرورگر اعتبارنامه‌هایی مانند Cookie رو به‌صورت خودکار همراه درخواست ارسال کند. برای جلوگیری از آن می‌شه از CSRF Token، تنظیم SameSite برای Cookie و بررسی Origin استفاده کرد. HttpOnly به‌تنهایی جلوی CSRF رو نمی‌گیره.

**Example** در تغییر Email با Cookie Session از CSRF Token و Origin Check استفاده می‌کنم و GET رو بدون تغییر State نگه می‌دارم.

**Follow-up** What is the SameSite Cookie attribute? · Why does HttpOnly not prevent CSRF?

### 1711. How does JWT work and how does it differ from Session-based Authentication?

JWT چگونه کار می‌کند و چه تفاوتی با Session دارد؟

JWT ساختاری برای انتقال Claims بین دو طرف است و از سه بخش Header، Payload و Signature تشکیل می‌شه. سرور با بررسی Signature و Claims اعتبار Token رو تأیید می‌کنه. در Session-based Authentication وضعیت نشست معمولاً سمت سرور نگهداری می‌شه، اما JWT می‌شهد بدون نگهداری Session در هر درخواست اعتبارسنجی شود. بااین‌حال ابطال فوری JWT نیازمند مکانیزم تکمیلی است و JWT همیشه انتخاب بهتری نسبت به Session نیست.

**Example** برای API بین سرویس‌ها JWT با issuer/audience معتبر و کوتاه‌عمر مناسب هست؛ پنل داخلی می‌تونه Session Redis با Revoke ساده داشته باشه.

**Follow-up** What is JWT Signature Validation? · How can you revoke a JWT?

### 1712. What is the difference between Access Token and Refresh Token?

تفاوت Access Token و Refresh Token چیست؟

Access Token برای دسترسی به APIها استفاده می‌شه و معمولاً عمر کوتاهی داره. Refresh Token برای دریافت Access Token جدید استفاده می‌شه و معمولاً اعتبار طولانی‌تری داره. برای امنیت بیشتر باید Refresh Token رو به‌صورت امن نگهداری کنیم، از Rotation استفاده کنیم و امکان Revoke کردن آن رو فراهم کنیم. همچنین باید استفاده مجدد از Token باطل‌شده رو شناسایی کنیم.

**Example** در Refresh endpoint توکن قبلی رو اتمیک Consume و توکن تازه صادر می‌کنم؛ Reuse مشکوک باعث Revoke خانواده می‌شه.

**Follow-up** What is Refresh Token Rotation? · How do you detect Refresh Token Reuse?

### 1713. What is the difference between RBAC, ABAC, and ACL?

تفاوت RBAC و ABAC و ACL چیست؟

RBAC دسترسی رو بر اساس نقش کاربر تعیین می‌کنه. ABAC بر اساس ویژگی‌های کاربر، منبع، عملیات و شرایط محیطی تصمیم‌گیری می‌کنه. ACL نیز برای هر منبع، لیستی از کاربران یا گروه‌ها و مجوزهای آن‌ها نگهداری می‌کنه. در یک سامانه مدیریت اسناد می‌شه از RBAC برای مجوزهای کلی و ABAC برای بررسی مالکیت، سازمان و وضعیت سند استفاده کرد.

**Example** در سیستم اسناد Role Editor دسترسی کلی می‌ده، ABAC tenantId و وضعیت سند رو می‌سنجه و ACL اشتراک سند خاص رو تعیین می‌کنه.

**Follow-up** What is Policy-Based Access Control? · How would you implement Authorization in a multi-tenant system?

### 1714. What is the Principle of Least Privilege?

اصل حداقل سطح دسترسی چیست؟

این اصل بیان می‌کنه هر کاربر، سرویس یا پردازش باید فقط به حداقل منابع و مجوزهای موردنیاز برای انجام وظیفه خود دسترسی داشته باشد. مثلاً سرویس Document نباید دسترسی کامل به دیتابیس Payment داشته باشد. این اصل رو می‌شه با Database Permissions، Kubernetes RBAC، Service Account و Network Policies پیاده‌سازی کرد.

**Example** Notification فقط به Queue خودش دسترسی Publish/Consume داره و Database User اون به جدول Payment دسترسی نداره.

**Follow-up** What is Privilege Escalation? · How does Least Privilege reduce the Blast Radius?

### 1715. Why is using SHA256 for password storage insecure?

چرا استفاده از SHA256 برای ذخیره پسورد ناامن است؟

SHA256 یک الگوریتم Hash سریع و عمومی هست. این سرعت باعث می‌شه مهاجم بتواند تعداد زیادی Hash رو برای حدس زدن پسوردها محاسبه کند. برای ذخیره پسورد بهتر است از الگوریتم‌های اختصاصی مانند Argon2id، bcrypt یا scrypt استفاده کنیم. Salt برای هر پسورد مقدار تصادفی و منحصربه‌فردی ایجاد می‌کنه و Pepper یک مقدار محرمانه اضافی است که باید جدا از دیتابیس نگهداری شود.

**Example** برای Password جدید Argon2id با Salt خودکار و Cost تنظیم‌شده انتخاب می‌کنم و Hash قدیمی رو بعد Login موفق Upgrade می‌کنم.

**Follow-up** What is Salt and Pepper? · What is the difference between bcrypt and Argon2?

### 1716. What is Broken Access Control?

آسیب‌پذیری Broken Access Control چیست؟

زمانی اتفاق می‌افتد که سیستم نتواند مجوزهای دسترسی کاربران رو به‌درستی کنترل کند. مثلاً کاربر A با تغییر شناسه سند در URL بتواند سند کاربر B رو مشاهده کند. این حالت یکی از نمونه‌های IDOR هست. برای جلوگیری باید مالکیت منبع و مجوز کاربر در Backend بررسی شود. استفاده از UUID به‌تنهایی مشکل رو حل نمی‌کنه.

**Example** در GET /orders/:id علاوه بر معتبر بودن Token شرط tenantId و مالکیت رو در Service/Query بررسی می‌کنم.

**Follow-up** What is IDOR? · What is Horizontal and Vertical Privilege Escalation?

### 1717. What is Rate Limiting and how does it differ from Throttling?

Rate Limiting چیست و چه تفاوتی با Throttling دارد؟

Rate Limiting تعداد درخواست‌های مجاز رو در یک بازه زمانی مشخص محدود می‌کنه. Throttling نرخ پردازش یا ارسال درخواست‌ها رو کنترل می‌کنه و می‌شهد باعث تأخیر یا کاهش سرعت پردازش شود. در معماری Distributed باید از یک منبع مشترک مانند Redis استفاده کنیم تا محدودیت بین تمام Instanceها هماهنگ باشد. الگوریتم‌هایی مانند Token Bucket و Sliding Window برای این کار استفاده می‌شوند.

**Example** در Login نرخ Request به ازای IP و Account رو محدود می‌کنم و Worker ارسال Email رو با Concurrency جدا کنترل می‌کنم.

**Follow-up** What is Token Bucket Algorithm? · How do you implement Distributed Rate Limiting with Redis?

### 1718. What is CORS and does it protect against server-side attacks?

CORS چیست و آیا جلوی حملات سمت سرور را می‌گیرد؟

CORS مکانیزمی مبتنی بر HTTP Header است که مشخص می‌کنه مرورگر اجازه داره پاسخ درخواست‌های Cross-Origin رو در اختیار JavaScript قرار دهد یا خیر. این مکانیزم مبتنی بر Same-Origin Policy است و به‌تنهایی ابزار کنترل دسترسی Backend محسوب نمی‌شه. حتی با تنظیم صحیح CORS باید Authentication و Authorization مستقل از آن در سمت سرور انجام شوند.

**Example** در API داخلی فقط Origin دقیق پنل رو Allow می‌کنم و Credentials و Vary: Origin رو متناسب تنظیم می‌کنم؛ Authorization در Backend اجرا می‌شه.

**Follow-up** What is Same-Origin Policy? · What is a CORS Preflight Request?

### 1719. What is Server-Side Request Forgery (SSRF)?

حمله SSRF چیست؟

SSRF زمانی اتفاق می‌افتد که مهاجم بتواند Backend رو وادار کند به URL یا منابعی درخواست ارسال کند که نباید به آن‌ها دسترسی داشته باشد. مثلاً یک API دریافت URL می‌شهد برای دسترسی به سرویس‌های داخلی یا Metadata زیرساخت مورد سوءاستفاده قرار بگیرد. برای جلوگیری باید از Allowlist، اعتبارسنجی مقصد، مسدود کردن IPهای خصوصی و محدود کردن Egress Network استفاده کنیم.

**Example** برای Image Import مقصدهای مجاز، DNS/IP مقصد واقعی و Redirectها رو بررسی و Egress شبکه رو محدود می‌کنم.

**Follow-up** What is DNS Rebinding? · How can Network Policies prevent SSRF?

### 1720. How does TLS protect data in transit?

TLS چگونه از اطلاعات در حال انتقال محافظت می‌کند؟

TLS پروتکلی برای ایجاد ارتباط امن بین دو سیستم است و سه ویژگی اصلی محرمانگی، یکپارچگی و احراز هویت رو فراهم می‌کنه. در TLS Handshake طرفین پارامترهای ارتباط و کلیدهای موردنیاز رو توافق می‌کنن. Certificate نیز برای تأیید هویت سرور استفاده می‌شه. HTTPS در واقع پروتکل HTTP است که روی TLS اجرا می‌شه.

**Example** در Client پرداخت Certificate Chain و Hostname رو Validate می‌کنم و TLS Termination رو در Gateway با ارتباط امن بالادست طراحی می‌کنم.

**Follow-up** What happens during TLS Handshake? · What is the role of Certificate Authority?

### 1721. What is a Man-in-the-Middle (MITM) attack?

حمله MITM چیست؟

MITM زمانی اتفاق می‌افتد که مهاجم بتواند در مسیر ارتباط دو طرف قرار بگیرد و اطلاعات رو شنود یا دست‌کاری کند. استفاده از TLS معتبر، بررسی Certificate، فعال‌سازی HSTS و جلوگیری از اتصال به Certificateهای نامعتبر از راهکارهای مقابله هستن. اگر کلاینت Certificate رو به‌درستی اعتبارسنجی نکند، حتی استفاده از TLS هم ممکن است در برابر برخی حملات بی‌اثر شود.

**Example** اگر Certificate اشتباه باشه Client اتصال رو Reject می‌کنه؛ validate کردن هویت مقصد برای جلوگیری از MITM مهمه.

**Follow-up** What is HSTS? · What is Certificate Pinning?

### 1722. What is Secrets Management?

مدیریت اطلاعات محرمانه چیست؟

Secrets Management فرآیند ذخیره‌سازی، دسترسی، چرخش و مدیریت اطلاعات حساس مانند API Key، Password و Private Key هست. قرار دادن این اطلاعات در Git خطرناک است، چون ممکن است حتی بعد از حذف فایل در تاریخچه Repository باقی بمانند. بهتر است از ابزارهایی مانند Vault یا Secret Manager استفاده کنیم و دسترسی به Secretها رو محدود و قابل Audit کنیم.

**Example** Database Password رو از Secret Manager با Workload Identity دریافت می‌کنم. Env var ممکنه در Diagnostics یا Process Dump افشا بشه؛ Logging رو Redact می‌کنم.

**Follow-up** What is Secret Rotation? · How do Kubernetes Secrets work?

### 1723. How do you prevent lateral movement after a Kubernetes service is compromised?

اگر یکی از سرویس‌های Kubernetes مورد نفوذ قرار بگیرد، چگونه از گسترش حمله جلوگیری می‌کنید؟

هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement هست. برای این کار از Network Policies جهت محدود کردن ارتباط Podها، RBAC برای محدود کردن مجوزها، Service Account مجزا برای هر سرویس و Secret Management برای محافظت از اطلاعات حساس استفاده می‌کنیم. همچنین اجرای Container با کاربر غیر Root، حذف Capabilities غیرضروری و استفاده از mTLS برای ارتباط سرویس‌ها اهمیت داره.

**Example** Pod آسیب‌دیده فقط به سرویس‌های مجاز از طریق NetworkPolicy و Service Account محدود دسترسی داره؛ Privileged و Mount غیرضروری ممنوعه.

**Follow-up** What is Kubernetes RBAC? · What is Network Segmentation?

### 1724. What is the difference between Vulnerability, Threat, and Risk?

تفاوت Vulnerability و Threat و Risk چیست؟

Vulnerability یک ضعف یا آسیب‌پذیری در سیستم هست. Threat عامل یا شرایطی است که می‌شهد از این ضعف سوءاستفاده کند. Risk احتمال وقوع یک اتفاق نامطلوب همراه با میزان تأثیر آن هست. مثلاً SQL Injection یک Vulnerability است، مهاجمی که قصد سوءاستفاده از آن رو داره Threat محسوب می‌شه و احتمال افشای اطلاعات مشتریان Risk هست.

**Example** SQL Injection در API عمومی با امکان دسترسی به جدول مشتری Risk بالاتری از ضعف مشابه در محیط ایزوله تست داره.

**Follow-up** What is CVSS? · How do you prioritize security risks?

### 1725. How would you prevent privilege escalation after an account compromise?

اگر یک حساب کاربری مورد نفوذ قرار بگیرد، چگونه از گسترش نفوذ جلوگیری می‌کنید؟

ابتدا باید دامنه نفوذ و فعالیت‌های مشکوک رو شناسایی کنیم و در صورت نیاز حساب، Session و Tokenهای مربوطه رو مسدود یا باطل کنیم. سپس با استفاده از Least Privilege، Authorization، MFA، Network Segmentation و Audit Logging از گسترش دسترسی جلوگیری می‌کنیم. همچنین باید امکان تشخیص رفتار غیرعادی و اجرای Incident Response رو فراهم کنیم. هدف اصلی محدود کردن Blast Radius و جلوگیری از Lateral Movement هست.

**Example** حساب افشاشده رو Suspend و Sessionها رو Revoke می‌کنم، Audit Trail رو حفظ و Permissionهای استفاده‌شده رو بررسی می‌کنم تا Incident Scope مشخص بشه.

**Follow-up** What is Defense in Depth? · What is Zero Trust Architecture?

### 1803. What is Encryption and when should you use it?

Encryption چیست و چه کاربردی دارد؟

Encryption داده رو با Key به Ciphertext تبدیل می‌کنه تا فقط طرف دارای Key مناسب بتونه اون رو Decrypt کنه. برای داده حساس قابل بازیابی از Authenticated Encryption مثل AES-GCM و مدیریت درست Key و Nonce استفاده می‌کنم. برای پسورد معمولاً Password Hashing لازمه.

**Example** شماره حساب موردنیاز سرویس رو با KMS-managed Key رمزنگاری می‌کنم و دسترسی Decrypt رو محدود می‌کنم.

**Follow-up** Symmetric/Asymmetric، AES-GCM، KMS، Key Rotation و Nonce.

### 1804. What is Hashing and what does it guarantee?

Hashing چیست و چه کاربردی دارد؟

Hash Function از ورودی یک Digest می‌سازه و برای بررسی Integrity، Content Addressing و مقایسه Fingerprint استفاده می‌شه. Hash معمولی Key نداره و قابل Decrypt نیست، ولی داده کم‌تنوع ممکنه با Guess پیدا بشه. برای Password از Argon2id با Salt و برای Authenticity از HMAC یا Signature استفاده می‌کنم.

**Example** Hash فایل آپلودشده رو با Digest مورد انتظار مقایسه می‌کنم. برای تأیید اصالت Webhook از HMAC با Secret استفاده می‌کنم.

**Follow-up** Collision، Preimage، SHA-256، HMAC و Password Hashing.

### 1805. What is Encoding and how does it differ from Encryption?

Encoding چیست و با Encryption چه تفاوتی دارد؟

Encoding نمایش داده رو برای انتقال، ذخیره یا سازگاری تغییر می‌ده. فرایند معمولاً با قواعد عمومی قابل Decode هست و Key محرمانه لازم نداره. Encryption با Key محرمانگی فراهم می‌کنه. Encoding مثل UTF-8 یا Base64 خودش کنترل امنیتی نیست.

**Example** برای انتقال Binary در JSON از Base64 استفاده می‌کنم. برای محرمانه موندن همون داده اول Encryption مناسب انجام می‌دم.

**Follow-up** UTF-8، URL Encoding، Base64، Context-aware Output Encoding.

### 1806. What is Base64 and does it protect secrets?

Base64 چیست و آیا اطلاعات محرمانه را محافظت می‌کند؟

Base64 روشی برای نمایش Byteها با حروف قابل انتقال در Text هست. هر سه Byte معمولاً به چهار کاراکتر تبدیل می‌شن و Data بزرگ‌تر می‌شه. Decode با الگوریتم عمومی انجام می‌شه؛ برای Secret باید Encryption و Access Control داشته باشیم.

**Example** یک فایل کوچک رو در JSON با Buffer.from(bytes).toString('base64') منتقل می‌کنم. برای فایل بزرگ Stream مناسب‌تره.

**Follow-up** Base64url، Padding، JSON، JWT Payload و Encoding.

### 1807. What is Session-based Authentication?

Session-based Authentication چیست و چگونه کار می‌کند؟

بعد از احراز هویت Server یک Session ID تصادفی ایجاد می‌کنه و State مربوط به کاربر رو در Session Store نگه می‌داره. Client شناسه رو معمولاً در Cookie با HttpOnly، Secure و SameSite مناسب ارسال می‌کنه. Server Session و Policy انقضا رو بررسی می‌کنه و Logout می‌تونه با حذف Session انجام بشه.

**Example** در چند Pod از Redis Session Store مشترک استفاده می‌کنم و بعد از Login Session ID رو Rotate می‌کنم.

**Follow-up** Session Fixation، CSRF، Cookie flags، Idle/Absolute timeout.

### 1808. What is RBAC?

RBAC یا Role-Based Access Control چیست؟

RBAC Permissionها رو به Role و Roleها رو به Identity اختصاص می‌ده. هنگام Request، Authorization Policy بررسی می‌کنه Roleهای کاربر اجازه Action موردنظر رو دارن. برای مالکیت Resource باید Scope یا Policy اضافی بررسی بشه.

**Example** Role Editor می‌تونه Draft رو ویرایش کنه، ولی فقط سند مربوط به Tenant خودش رو. Role alone مالکیت رو تضمین نمی‌کنه.

**Follow-up** Permission، Role hierarchy، ABAC، Deny by default.

### 1809. What is ABAC?

ABAC یا Attribute-Based Access Control چیست؟

ABAC بر اساس Attributeهای Subject، Resource، Action و Environment تصمیم Authorization می‌گیره. برای سیاست‌هایی که نقش ثابت کافی نیست مفیده. Evaluation باید در Server با Attributeهای معتبر و Policy قابل آزمون انجام بشه.

**Example** کاربر اجازه دانلود سند رو فقط وقتی داره که tenantId برابر Tenant سند، Classification مجاز و حساب فعال باشه.

**Follow-up** Policy Engine، RBAC، Subject/Resource attributes، Audit.

### 1810. What is an Access Control List (ACL)?

ACL یا Access Control List چیست؟

ACL برای یک Resource مشخص فهرست Principalها و Permissionهای اون‌ها رو نگه می‌داره. برای اشتراک‌گذاری دقیق Resource مناسب هست و در مقیاس زیاد باید Query و Revocation رو مدیریت کرد. ACL لیستی از principalها و مجوزهای action مربوط به resource است. برای sharing مبتنی بر object مناسب است و بررسی inheritance یا deny به مدل بستگی دارد.

**Example** در Document Service سند ۱۰۱ برای User A خواندنی و برای Group Finance قابل ویرایشه. Server ACL و Tenant رو بررسی می‌کنه.

**Follow-up** RBAC، ABAC، Object-level Authorization، Permission inheritance.

### 1811. What is Rate Limiting?

Rate Limiting در API چیست؟

Rate Limiting حداکثر تعداد درخواست در بازه زمانی یا نرخ مجاز رو بر اساس User، IP یا Tenant تعیین می‌کنه. برای چند Instance از Store مشترک یا Gateway استفاده می‌کنم و الگوریتم Token Bucket یا Sliding Window رو مطابق Burst Policy انتخاب می‌کنم.

**Example** برای Login محدودیت جدا برای Account و IP می‌ذارم و پاسخ 429 و Retry-After مناسب می‌دم.

**Follow-up** Token Bucket، Sliding Window، Redis atomicity، DDoS و Quota.

### 1812. What is Throttling and when should it be used?

Throttling چیست و چه تفاوتی با Rate Limiting دارد؟

Throttling نرخ اجرای کار یا پذیرش درخواست رو کنترل می‌کنه تا ظرفیت سیستم پر نشه. بسته به طراحی ممکنه درخواست Delay، Queue یا Reject بشه. Rate Limiting معمولاً سقف مجاز رو تعریف می‌کنه. این دو اصطلاح در بعضی سیستم‌ها همپوشانی دارن.

**Example** برای API Partner سقف ۱۰۰ RPS می‌ذارم و Consumer پردازش Background رو با Concurrency محدود Throttle می‌کنم.

**Follow-up** Rate Limit، Backpressure، Queue، Load Shedding.

### 1813. What are Stored, Reflected and DOM-based XSS?

تفاوت Stored XSS، Reflected XSS و DOM-based XSS چیست؟

Stored XSS وقتی داده مخرب ذخیره و بعد در صفحه اجرا بشه رخ می‌ده. Reflected XSS ورودی رو در Response بدون Encoding مناسب بازتاب می‌ده. DOM-based از جریان داده کنترل‌نشده به Sink خطرناک در Browser ناشی می‌شه. در React خروجی متنی معمول Escape می‌شه ولی HTML خام و URL نیاز به کنترل دارن.

**Example** در نمایش توضیح سفارش از متن عادی استفاده می‌کنم. اگر Rich Text لازمه Sanitizer معتبر با Allowlist و CSP اضافه می‌کنم.

**Follow-up** Output Encoding، Sanitization، CSP، DOM Sink و HttpOnly.

### 1814. What is Same-Origin Policy and how does CORS relate to it?

Same-Origin Policy چیست و چه ارتباطی با CORS دارد؟

Same-Origin Policy رفتار دسترسی JavaScript مرورگر به منابع Origin دیگر رو محدود می‌کنه. CORS پروتکل Headerهای HTTP هست که Server اجازه خواندن Cross-origin Response رو به Browser اعلام می‌کنه. Server-side authorization همچنان ضروریه. برای Credentialed Request باید Origin مشخص و معتبر رو Allow کنم.

**Example** Dashboard روی app.example.com به API روی api.example.com نیاز داره. فقط Origin مجاز رو Allow می‌کنم و Cookie policy جدا تنظیم می‌شه.

**Follow-up** Preflight، Access-Control-Allow-Origin، Credentials، Vary Origin و CSRF.

### 1815. What is Defense in Depth?

Defense in Depth چیست؟

Defense in Depth یعنی کنترل‌های مستقل در چند سطح طراحی کنم تا شکست یک کنترل به نفوذ کامل تبدیل نشه. Application Authorization، شبکه محدود، Least Privilege روی DB و Service Account و Audit هرکدوم بخشی از ریسک رو پوشش می‌دن.

**Example** اگر Token کاربر سرقت شد، Object Authorization جلوی دسترسی Tenant دیگه و Network Policy جلوی ارتباط سرویس با دیتابیس‌های نامرتبط رو می‌گیره.

**Follow-up** Least Privilege، Segmentation، MFA، Monitoring و Incident Response.

### 1816. What is Zero Trust in service-to-service security?

Zero Trust در معماری Distributed System چیست؟

Zero Trust یعنی اعتماد رو فقط به موقعیت شبکه یا داخلی بودن Service گره نزنم. هر هویت سرویس باید Authenticate بشه و Authorization بر اساس Resource و Action با حداقل مجوز انجام بشه. Credentials کوتاه‌عمر و Policy متناسب با Context کمک می‌کنه.

**Example** Payment Service در Kubernetes با Workload Identity و mTLS به Ledger وصل می‌شه و Service Account فقط اجازه ثبت Ledger لازم رو داره.

**Follow-up** mTLS، Workload Identity، Policy Enforcement، Least Privilege.

### 1817. What is TLS and how does it differ from HTTPS?

TLS چیست و TLS با HTTPS چه تفاوتی دارد؟

TLS برای ارتباط امن Transport، Encryption، Integrity و Authentication طرف مقابل با Certificate فراهم می‌کنه. HTTPS یعنی HTTP روی TLS. Client باید Certificate Chain، Expiry و Hostname رو Validate کنه. TLS از Logic امنیتی Application مثل Authorization بی‌نیاز نمی‌کنه.

**Example** در API پرداخت HTTPS و TLS معتبر می‌ذارم و میان سرویس‌های حساس mTLS رو در صورت نیاز استفاده می‌کنم.

**Follow-up** CA، Certificate Validation، Handshake، mTLS، HSTS.

### 1832. How do Encryption, Hashing, Encoding and Base64 differ?

تفاوت Encryption، Hashing، Encoding و Base64 چیست و هرکدام کجا کاربرد دارند؟

Encryption با Key داده رو برای محرمانگی به Ciphertext تبدیل می‌کنه و با Key مناسب قابل Decrypt هست. Hashing یک Digest از داده می‌سازه و برای Integrity یا Fingerprint کاربرد داره؛ برای Password از KDF کند مثل Argon2id استفاده می‌کنم. Encoding نمایش داده رو تغییر می‌ده تا قابل انتقال یا پردازش باشه. Base64 یک نوع Encoding باینری به Text هست و Key محرمانه نداره، پس امنیت ایجاد نمی‌کنه.

**Example** برای نگه‌داری داده قابل بازیابی از AES-GCM و مدیریت Key استفاده می‌کنم؛ برای Password از Argon2id با Salt و برای انتقال Binary در JSON از Base64. برای بررسی اصالت پیام با Secret از HMAC کمک می‌گیرم.

**Follow-up** AES-GCM، SHA-256، Argon2id، HMAC، Digital Signature و Base64url در JWT.

### 2069. How do encryption, hashing, encoding and Base64 differ?

تفاوت Encryption، Hashing، Encoding و Base64 چیست؟

Encryption برای محرمانگی و بازیابی داده با کلید طراحی می‌شود. Hashing خروجی ثابت و یک‌طرفه برای Fingerprint یا بررسی یکپارچگی تولید می‌کند و برای Password باید الگوریتم اختصاصی مثل Argon2id استفاده شود. Encoding شکل نمایش داده را تغییر می‌دهد و معمولاً بدون کلید قابل برگشت است. Base64 یکی از روش‌های Encoding برای تبدیل Byteها به متن قابل حمل است و محافظت امنیتی فراهم نمی‌کند. برای یکپارچگی احراز هویت‌شده از MAC یا Signature مناسب استفاده می‌کنم و Hash تنها جلوی تغییر عمدی توسط مهاجم را تضمین نمی‌کند.

**Example** اطلاعاتی که باید بازیابی شود Encrypt می‌شود، پسورد با Salt و Argon2id Hash می‌شود و نمایش فایل کوچک در JSON می‌تواند Base64 باشد.

**Follow-up** encryption، hashing، encoding، Base64، Argon2id، confidentiality.

## [Testing](topics/15-testing.md)

### 144. How do unit, integration and end-to-end tests differ?

Unit و Integration و E2E چه تفاوتی دارند؟

وقتی Test Strategy طراحی می‌کنم، اول مشخص می‌کنم هر نوع Test چه ریسکی رو باید پوشش بده. Unit Test روی یک Function یا Service و Business Rule اون با Dependencyهای کنترل‌شده تمرکز داره. Integration Test تعامل واقعی اجزا مثل DataSource، Transaction یا Message Broker رو بررسی می‌کنه. E2E Test از ورودی واقعی سیستم مثل HTTP Request تا نتیجه‌ای که Client می‌بینه ادامه پیدا می‌کنه. ترکیب این سه به من Feedback سریع برای تغییرات کوچک و اطمینان از رفتار واقعی سیستم می‌ده.

**Example** در Checkout ده‌ها حالت تخفیف رو Unit تست می‌کنم، رزرو موجودی همزمان و Rollback رو با PostgreSQL واقعی Integration می‌زنم و چند سناریوی اصلی مثل ثبت و پرداخت سفارش رو از HTTP تا وضعیت نهایی سفارش E2E بررسی می‌کنم.

**Follow-up** Test Pyramid، Testcontainers، Supertest، Mocking.

### 145. How do you test a message consumer under failure?

برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟

در Message Consumer مهم‌ترین مسئله اینه که Redelivery یا Crash باعث دوباره انجام شدن Business Operation نشه. برای حالت عادی قرارداد پیام و نتیجه Transaction رو بررسی می‌کنم. بعد پیام تکراری، Failure قبل از Commit، Failure بعد از Commit و قبل از ACK، Timeout و Poison Message رو با Broker واقعی شبیه‌سازی می‌کنم. در تست Idempotency صرفاً تعداد ACKها رو نمی‌شمرم؛ State نهایی دیتابیس و Side Effectهای واقعی باید درست باشن.

**Example** برای Invoice Consumer یک eventId مشخص Publish می‌کنم. بعد از Commit و قبل از ACK، اتصال Worker رو قطع می‌کنم. پیام بعد از اتصال دوباره تحویل داده می‌شه ولی Unique Constraint یا Inbox اجازه نمی‌ده Invoice دوم ساخته بشه. پیام خراب هم طبق Retry Policy به DLQ می‌ره.

**Follow-up** At-least-once، Idempotency، DLQ، real broker.

### 146. How do mocks, stubs and fakes differ?

Mock و Stub و Fake چه فرقی دارند؟

Mock، Stub و Fake همه نوعی Test Double هستن و کاربردهای متفاوتی دارن. Stub پاسخ قابل پیش‌بینی تولید می‌کنه تا مسیر خاصی رو تست کنم. Mock اجازه می‌ده تعامل و انتظارم از Callها رو بررسی کنم. Fake یک Implementation ساده ولی دارای رفتار واقعی محدوده. در Jest یک jest.fn می‌تونه هم Stub باشه هم Mock، بسته به اینکه فقط پاسخ می‌ده یا روی فراخوانی‌هاش Assertion می‌ذارم.

**Example** برای Checkout، بانک Stub خطای InsufficientBalance می‌ده، Mock بررسی می‌کنه ShipmentGateway صدا زده نشده و Fake Repository سفارش‌ها رو در حافظه نگه می‌داره. رفتار Lock و Unique Constraint رو جدا با دیتابیس واقعی تست می‌کنم.

**Follow-up** Spy، Test Double، jest.fn، Integration Test.

### 147. How do you diagnose a flaky test?

تست ناپایدار را چگونه درست می‌کنید؟

Flaky Test یعنی بدون تغییر منطقی در کد، یک بار Pass و یک بار Fail بشه. اول Failureهای CI، Seed، زمان اجرا و ترتیب تست‌ها رو نگه می‌دارم و تست رو هم مستقل و هم در Suite تکرار می‌کنم. معمولاً علت Race Condition، زمان واقعی، Shared State یا Dependency غیرقابل پیش‌بینیه. به جای زیاد کردن Sleep، منتظر شرط واقعی با Timeout مشخص می‌مونم و Fixture، Clock و منابع هر Test رو مستقل می‌کنم.

**Example** در تست Message Consumer به جای sleep ثابت یک ثانیه، تا Deadline مشخص بررسی می‌کنم Invoice با eventId همان تست ایجاد شده باشه. برای جلوگیری از تداخل Workerهای موازی، ID یکتا و منابع مجزا تعریف می‌کنم.

**Follow-up** Test isolation، fake timers، race condition، quarantine.

### 1818. How would you design a testing strategy for a large JavaScript backend?

برای پروژه بزرگ JavaScript و NestJS چه Testing Strategy طراحی می‌کنید؟

برای پروژه بزرگ JavaScript و NestJS، اول Critical Journeyها و ریسک‌های معماری رو مشخص می‌کنم. Unit Test برای Business Rule و Domain Logic Feedback سریع می‌ده، Integration Test برای رفتار واقعی دیتابیس، Transaction و Broker لازمه، E2E مسیرهای حیاتی رو از HTTP تا نتیجه قابل مشاهده می‌سنجه و Contract Test جلوی Breaking Change بین تیم‌ها رو می‌گیره. در Mocking فقط Dependencyهای لازم رو کنترل می‌کنم. در CI/CD، Unit و Contract و Integrationهای حیاتی روی PR اجرا می‌شن؛ تست‌های سنگین‌تر مثل Load و Soak در Stage مناسب قبل انتشار یا دوره‌ای. Code Coverage رو برای کشف Gap و Branchهای حساس می‌بینم و کیفیت Assertion و زمان Feedback رو هم در تصمیم لحاظ می‌کنم.

**Example** در Checkout یک Unit Test برای DiscountPolicy و خطای مبلغ، Integration با PostgreSQL برای Stock و Rollback، RabbitMQ Test برای Redelivery و Idempotency، Contract Test برای Payment API و E2E کامل ثبت و پرداخت سفارش می‌نویسم. اگر Pipeline کند شد اول زمان و ارزش Failure هر Test رو اندازه می‌گیرم، نه اینکه همه تست‌های Integration رو حذف کنم.

**Follow-up** Test Pyramid، Testcontainers، Jest، Supertest، CI/CD، Coverage و Flaky Tests.

### 1819. What is a Unit Test?

Unit Test چیست و در Backend چه چیزی را پوشش می‌دهد؟

Unit Test رفتار یک واحد نرم‌افزار مثل Function، Class یا Service رو در شرایط قابل کنترل بررسی می‌کنه. برای مثال اگر CheckoutService به PaymentGateway وابسته باشه، اون Gateway رو با Mock یا Stub جایگزین می‌کنم تا بدون نیاز به بانک واقعی بتونم مسیرهای موفق و ناموفق رو تست کنم. Unit Test باید سریع، مستقل و قابل تکرار باشه. Assertion رو روی Business Rule و خروجی قابل مشاهده می‌ذارم تا Refactorهای داخلی بی‌دلیل Test رو خراب نکنن.

**Example** برای DiscountPolicy مبلغ ۱۰۰۰ با تخفیف ۱۰ درصد، مبلغ صفر و مبلغ نامعتبر رو تست می‌کنم. خود محاسبه به Database یا HTTP وابستگی نداره و هر Test چند میلی‌ثانیه طول می‌کشه.

```ts
describe('discount', () => {
  it('applies the eligible 10 percent discount', () => {
    expect(calculateTotal({ amount: 1000, eligible: true })).toBe(900);
  });
  it('rejects negative amounts', () => {
    expect(() => calculateTotal({ amount: -1, eligible: true })).toThrow();
  });
});
```

**Follow-up** Arrange Act Assert، Test Double، Pure Function، Boundary Value.

### 1820. What is an Integration Test?

Integration Test چیست و چه زمانی ضروری است؟

Integration Test بررسی می‌کنه چند Component و Dependency واقعی در کنار هم رفتار مورد انتظار رو دارن. ممکنه یک Repository به صورت Unit درست به نظر برسه ولی Query، Unique Constraint یا Transaction در PostgreSQL مشکل داشته باشه. به همین خاطر I/O مهم و Framework Wiring رو در این لایه با Engine واقعی، داده مشخص و Cleanup مستقل تست می‌کنم. این تست هزینه بیشتری داره ولی بخشی از ریسک معماری رو پوشش می‌ده که Unit Test نمی‌تونه.

**Example** در API رزرو موجودی PostgreSQL واقعی رو با Testcontainers اجرا می‌کنم و دو Transaction همزمان برای آخرین کالا می‌سازم. نتیجه باید یک رزرو موفق و موجودی صفر باشه و Update دوم از Invariant تخطی نکنه.

**Follow-up** Testcontainers، Transaction isolation، Fixtures و Cleanup.

### 1821. What is an End-to-End Test?

E2E Test چیست و چه محدودیت‌هایی دارد؟

End-to-End Test مسیر کامل قابل مشاهده برای Client رو از Entry Point تا نتیجه نهایی سیستم بررسی می‌کنه. در یک NestJS Backend معمولاً Route، Guard، ValidationPipe، Service و Persistence واقعی درگیر هستن. این مدل تست اطمینان خوبی می‌ده، ولی به خاطر Startup و محیط وابسته کندتره و پیدا کردن علت Failure ممکنه سخت‌تر باشه. به همین دلیل E2E رو روی Journeyهای تجاری مهم نگه می‌دارم و Ruleهای جزئی رو در لایه‌های کوچک‌تر می‌سنجم.

**Example** با Supertest یک POST /orders با Token معتبر می‌زنم، سپس با GET وضعیت سفارش و ثبت شدنش رو بررسی می‌کنم. سناریوی Token نامعتبر و نبود موجودی رو جدا پوشش می‌دم.

```ts
const response = await request(app.getHttpServer())
  .post('/orders').set('Authorization', 'Bearer ' + token)
  .send({ productId: 10, quantity: 1 }).expect(201);
await request(app.getHttpServer())
  .get('/orders/' + response.body.id)
  .set('Authorization', 'Bearer ' + token)
  .expect(200).expect(res => expect(res.body.id).toBe(response.body.id));
```

**Follow-up** Test Pyramid، Test Environment، E2E vs Integration، Flaky Test.

### 1822. What is Contract Testing?

Contract Testing چیست و با Integration چه تفاوتی دارد؟

Contract Testing برای بررسی توافق بین Consumer و Provider روی رفتار قابل مشاهده API یا Event هست. مثلاً تیم Checkout مشخص می‌کنه کدوم فیلدها و Statusهای Payment API برای پردازش سفارش ضروریه. با ابزاری مثل Pact، این انتظار ثبت و در CI سمت Provider Verify می‌شه تا قبل از Deploy تغییر ناسازگار رو پیدا کنیم. این روش ریسک توسعه مستقل تیم‌ها رو کمتر می‌کنه و با تست Integration واقعی تکمیل می‌شه.

**Example** Checkout انتظار داره پاسخ موفق Payment شامل transactionId و status باشه. اگر Provider نام transactionId رو تغییر بده یا نوع اون رو عوض کنه، قرارداد باید Fail بشه حتی اگر سرویس Payment در تست‌های داخلی خودش سالم باشه.

**Follow-up** Pact، OpenAPI، Schema evolution، Consumer-driven contract.

### 1823. What is Mocking and how does it differ from Stubbing?

Mocking چیست و با Stub یا Fake چه تفاوتی دارد؟

Mocking یعنی Dependency مورد استفاده در Test رو با یک Test Double کنترل‌شده جایگزین کنم و در صورت نیاز تعامل با اون رو بررسی کنم. Stub مقدار یا Error از پیش تعیین‌شده می‌ده، Mock روی انتظار فراخوانی‌ها Assertion داره و Fake رفتار ساده‌ای شبیه Component واقعی ارائه می‌کنه. Jest با jest.fn و spyOn امکان این حالت‌ها رو می‌ده. برای انتخاب نوع Double اول مشخص می‌کنم هدف تست نتیجه Business Rule هست یا Side Effect مهم.

**Example** در Checkout، Stub بانک خطای رد پرداخت می‌ده تا مسیر Failure رو تست کنم. با Mock بررسی می‌کنم بعد از رد پرداخت Shipment صدا زده نشده و با Fake Repository وضعیت اولیه Order رو کنترل می‌کنم. Transaction واقعی رو در Integration جدا می‌سنجم.

**Follow-up** Spy، jest.fn، mockResolvedValue، Mock vs Integration.

### 1824. What does code coverage measure and what does it miss?

Code Coverage چیست و چرا درصد بالا کافی نیست؟

Code Coverage به من نشون می‌ده چه Line، Statement، Function و Branchهایی هنگام اجرای Test لمس شدن. ممکنه Coverage صد درصد باشه ولی تست نتیجه اشتباه رو Assert نکرده باشه، پس این Metric رو برای پیدا کردن بخش‌های بدون تست استفاده می‌کنم. در مسیرهای مالی و امنیتی Branch Coverage، Boundary Test و Mutation Testing رو جدی‌تر می‌گیرم. Coverage Gate باید به کاهش Risk کمک کنه و با کیفیت Assertion بررسی بشه.

**Example** اگر تست تخفیف همه خط‌ها رو اجرا کنه ولی مبلغ نهایی رو بررسی نکنه، خطای ضرب در درصد همچنان ممکنه دیده نشه. مقدار دقیق مبلغ، حالت مرزی eligibility و خطای ورودی رو Assert می‌کنم.

**Follow-up** Line/Branch Coverage، Mutation Testing، Risk-based testing و CI.

### 1825. What is a regression test and when do you add it?

Regression Test چیست و چه زمانی می‌نویسید؟

Regression Test سناریوی باگی رو که قبلاً وجود داشته به یک Test قابل تکرار تبدیل می‌کنه تا در تغییرات بعدی دوباره برنگرده. اول باگ رو با داده و شرایط واقعی بازتولید می‌کنم و Test باید روی نسخه قبل از Fix شکست بخوره. بعد از اصلاح Pass می‌شه و حالت‌های اطراف سناریو رو هم بررسی می‌کنم. نزدیک‌ترین لایه‌ای رو انتخاب می‌کنم که علت واقعی باگ رو نشان بده.

**Example** برای باگ پرداخت تکراری بعد از Timeout، روی DB و Gateway آزمایشی دو درخواست با یک Key می‌فرستم و تعداد Transaction مالی موفق و وضعیت Order رو بررسی می‌کنم.

**Follow-up** Reproduction، Test isolation، Bug fix، Idempotency.

### 1826. What is a test pyramid and how do you choose test levels?

Test Pyramid چیست و چطور تعداد انواع Test را تعیین می‌کنید؟

Test Pyramid یک مدل برای تعادل بین سرعت Feedback و اطمینان از رفتار واقعی سیستمه. تعداد زیادی Unit Test سریع برای Ruleهای کوچک، Integration Test برای Boundaryهای مهم و E2E محدود برای Journeyهای حیاتی می‌ذارم. نسبت دقیق ثابت نیست؛ یک سرویس CRUD که بخش اصلی ریسکش SQL و Permission هست ممکنه Integration بیشتری از Domain Unit داشته باشه. معیار انتخاب هزینه نگه‌داری و Failure واقعی هر لایه‌ست.

**Example** در Banking API محاسبه کارمزد رو Unit تست می‌کنم، انتقال وجه و Transaction Rollback رو با دیتابیس واقعی Integration می‌زنم و ورود تا ثبت انتقال رو با چند E2E بررسی می‌کنم.

**Follow-up** Testing Trophy، Risk-based testing، Pipeline speed و Test maintainability.

### 1827. How do you test authentication and authorization in NestJS?

در NestJS چگونه Authentication و Authorization را تست می‌کنید؟

برای Authentication ابتدا Guard و Token Validation رو در حالت معتبر، منقضی و نامعتبر بررسی می‌کنم. برای Authorization، Policy رو بر اساس هویت، Role، Tenant و Resource می‌سنجم. در HTTP Integration یا E2E از Guard واقعی استفاده می‌کنم تا Status مناسب مثل 401 و 403 یا 404 طبق سیاست مخفی‌سازی Resource و همچنین نداشتن Side Effect تأیید بشه. فقط Mock کردن Guard برای تست Security کافی نیست.

**Example** در سامانه مدیریت اسناد، کاربر Tenant A با Token معتبر تلاش می‌کنه سند Tenant B رو PATCH کنه. Response طبق سیاست دسترسی Reject می‌شه و بعد مستقیم از Repository بررسی می‌کنم title سند تغییری نکرده.

```ts
await request(app.getHttpServer())
  .patch('/documents/' + tenantBDocument.id)
  .set('Authorization', 'Bearer ' + tenantAToken)
  .send({ title: 'unauthorized change' })
  .expect(404); // resource-concealment policy
const after = await repository.findOneByOrFail({ id: tenantBDocument.id });
expect(after.title).toBe(tenantBDocument.title);
```

**Follow-up** JWT، RolesGuard، BOLA، Supertest، Global Guards.

## [Git and Version Control](topics/16-git.md)

### 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

Merge تاریخچه دو Branch رو با حفظ Commitهای موجود ترکیب می‌کنه و در صورت نیاز Merge Commit می‌سازه. Rebase Commitهای Branch رو مجدداً روی Base جدید اعمال می‌کنه و Hash اون‌ها می‌تونه تغییر کنه. برای Branch شخصی مرتب‌سازی با Rebase و برای History مشترک طبق سیاست تیم Merge رو انتخاب می‌کنم.

**Example** قبل PR شاخه feature رو روی origin/main Rebase می‌کنم تا Conflictها حل بشن. روی Branch مشترک بدون هماهنگی History Rewrite انجام نمی‌دم.

**Follow-up** Fast-forward، Merge Commit، Conflict و force-with-lease.

### 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

Reset موقعیت Branch/HEAD و بر اساس Mode، Index و Working Tree رو تغییر می‌ده. Revert اثر Commit قبلی رو با Commit جدید معکوس می‌کنه. Restore مسیر فایل یا Index رو به نسخه مشخص برمی‌گردونه. برای تغییر منتشرشده Revert و برای اصلاح Commit محلی Reset مناسب‌تره.

**Example** برای حذف اثر Release خراب از git revert <hash> استفاده می‌کنم. برای Unstage فایل بدون حذف Editها از git restore --staged <file> استفاده می‌کنم.

**Follow-up** Soft/Mixed/Hard، reflog، revert merge و path-specific reset.

### 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

Cherry-pick تغییرات Commit انتخابی رو روی Branch فعلی اعمال می‌کنه و Commit جدید می‌سازه. Bisect با جستجوی دودویی بین Commit سالم و خراب منشأ Regression رو پیدا می‌کنه. هر دو با تست قابل تکرار و Context نسخه بهتر نتیجه می‌دن.

**Example** Fix امنیتی main رو روی release/2.x backport می‌کنم. اگر Latency API بعد یکی از ۳۰ Commit بالا رفته، Bisect رو با Benchmark پایدار اجرا می‌کنم.

**Follow-up** -x، git bisect run، good/bad، Conflict.

### 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

برای چند Release در روز Trunk-based Development با Branchهای کوتاه مدت، PR کوچک، CI اجباری و Feature Flag انتخاب مناسبیه. Main باید قابل Release باشه و Deploy با Tag یا Image Digest قابل Trace بمونه. برای چند نسخه تحت پشتیبانی می‌تونیم Release Branch محدود داشته باشیم.

**Example** تیم Orders و Payment هر روز Merge می‌کنن و قابلیت ناقص پشت Flag هست. Hotfix نسخه قبلی با Backport و تست مستقل منتشر می‌شه.

**Follow-up** GitFlow، Protected Branch، Merge Queue، Release Strategy.

### 1505. Git data model — What is the working tree?

Working Tree در Git چیست؟

Working Tree همون فایل‌های Checkoutشده و تغییرات فعلی Developer هست. می‌تونه شامل تغییرات Tracked و فایل‌های جدید Untracked باشه. Git وضعیتش رو مقابل Index می‌سنجه. Working tree فایل‌های قابل مشاهده و ویرایش در دایرکتوری checkout است. تغییر این فایل‌ها تا زمان stage و commit در snapshot جدید ثبت نمی‌شود.

**Example** git status وضعیت Working Tree، Index و Branch فعلی رو نشون می‌ده. قبل از Commit فایل‌های لازم رو Stage می‌کنم.

**Follow-up** Index، HEAD، Untracked files و git status.

### 1507. Git data model — What does HEAD point to?

HEAD به چه چیزی اشاره می‌کند؟

HEAD در حالت معمول Symbolic Ref به Branch فعلیه و Branch به Commit Tip اشاره می‌کنه. در Detached HEAD مستقیماً Commit مشخص رو نگه می‌داره. HEAD معمولاً symbolic ref به branch فعلی است و آن branch به commit اشاره می‌کند. در detached HEAD مستقیماً به commit اشاره می‌شود.

**Example** git symbolic-ref HEAD در حالت معمول Ref Branch رو می‌ده و git rev-parse HEAD شناسه Commit رو.

**Follow-up** Detached HEAD، ref، Branch Tip و Reflog.

### 1509. Git data model — What is a branch internally?

Branch در داخل Git چیست؟

Branch یک Reference قابل جابه‌جایی به Commit هست. Commit جدید روی Branch فعلی باعث حرکت Ref می‌شه و ایجاد Branch به معنی کپی Repository نیست. Branch یک ref قابل حرکت به commit است. ایجاد branch معمولاً فقط یک ref ایجاد می‌کند و checkout ممکن است فایل‌ها را تغییر دهد.

**Example** git branch feature/payment فقط Ref جدید به Commit فعلی می‌سازه تا تاریخچه کار مستقل ادامه پیدا کنه.

**Follow-up** HEAD، refs/heads، Commit DAG.

### 1516. Commit quality — What makes a commit atomic?

چه چیزی باعث Atomic بودن یک Commit می‌شود؟

Commit Atomic یک تغییر منطقی مستقل با پیام روشن و ترجیحاً تست مرتبط هست. Review، Revert و Bisect رو ساده‌تر می‌کنه و از وابستگی پنهان میان اصلاحات جلوگیری می‌کنه. Commit اتمیک یک هدف منطقی مستقل، buildable و قابل review دارد. در صورت برگشت باید بتوان اثر همان تغییر را جدا کرد.

**Example** اضافه کردن Endpoint سفارش و Fix نامرتبط Login رو دو Commit می‌کنم تا Rollback یکی دیگری رو خراب نکنه.

**Follow-up** Commit message، PR Scope، Bisect و Review.

### 1541. Interactive rebase — What does pick do?

دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟

pick در Interactive Rebase یعنی Commit در همون ترتیب یا ترتیب انتخابی دوباره روی Base اعمال بشه. Hash ممکنه به دلیل Parent جدید عوض بشه. pick patch commit انتخاب‌شده را در ترتیب جدید replay می‌کند. حتی با message ثابت ممکن است hash به دلیل parent جدید تغییر کند.

**Example** در git rebase -i HEAD~3 برای Commit Feature اصلی pick رو نگه می‌دارم.

**Follow-up** reword، edit، squash، fixup و drop.

### 1542. Interactive rebase — What does reword change?

reword چه چیزی را در Commit تغییر می‌دهد؟

reword تغییرات Commit رو حفظ می‌کنه ولی Message رو برای ویرایش باز می‌کنه. تغییر Message Commit ID و در ادامه Parentهای Commitهای بعدی رو عوض می‌کنه. reword اجازه تغییر message commit را هنگام replay می‌دهد. تغییر message نیز hash را عوض می‌کند.

**Example** Message مبهم WIP رو قبل PR به fix(order): validate quantity تغییر می‌دم.

**Follow-up** Interactive rebase، amend، History Rewrite.

### 1543. Interactive rebase — Squash or fixup?

تفاوت squash و fixup چیست؟

squash و fixup تغییرات Commit رو با قبلی ترکیب می‌کنن. squash Message ترکیبی برای ویرایش می‌ده، fixup در حالت معمول Message اصلاحی رو حذف می‌کنه. squash commit را با قبلی ادغام و امکان ویرایش message ترکیبی را می‌دهد. fixup معمولی message commit fixup را کنار می‌گذارد.

**Example** Feature اصلی و دو Commit اصلاح Typo رو با fixup ترکیب می‌کنم؛ اگر توضیح هر دو مهمه squash مناسب‌تره.

**Follow-up** autosquash، fixup -c، pick.

### 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

edit در Interactive Rebase بعد از اعمال Commit متوقف می‌شه تا فایل‌ها یا Message رو تغییر بدم یا Commit رو Split کنم. بعد amend و rebase --continue اجرا می‌شه. edit rebase را بعد از replay commit متوقف می‌کند تا تغییر یا split انجام شود. بعد از stage و amend با continue پیش می‌روم.

**Example** Commit بزرگ را برای جدا کردن Migration و Logic در Branch شخصی Split می‌کنم.

**Follow-up** reset، amend، rebase --continue و Reflog.

### 1553. Safe collaboration — What does force-with-lease check?

force-with-lease چه چیزی را بررسی می‌کند؟

force-with-lease فقط اگر Remote Ref هنوز به Expected Revision اشاره کنه اجازه Non-fast-forward Push می‌ده. از حذف تغییر غیرمنتظره جلوگیری می‌کنه ولی جای Review و هماهنگی History نیست. force-with-lease یک شرط درباره مقدار جاری remote ref اعمال می‌کند و در صورت ناسازگاری از overwrite جلوگیری می‌کند. expected revision مهم است.

**Example** در Branch شخصی Rebaseشده، Push با Lease رد می‌شه اگر همکار بعد از Expected Ref تغییر داده باشه.

**Follow-up** Explicit expected SHA، background fetch، branch protection.

### 1556. Release rollback — Why prefer revert on shared history?

چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

Revert یک Commit جدید برای معکوس‌کردن اثر Commit قبلی می‌سازه و History مشترک رو حفظ می‌کنه. بنابراین همکارها می‌تونن تغییر رو Fetch و Trace کنن. Revert یک commit معکوس ایجاد می‌کند و ancestry مشترک حفظ می‌شود. به همین دلیل برای تاریخچه منتشرشده قابل پیگیری است.

**Example** بعد از Deploy Feature خراب به main، git revert <hash> رو در PR و با تست سازگاری منتشر می‌کنم.

**Follow-up** Reset، revert merge، roll forward.

### 1561. Recovery — What is the reflog?

Reflog چیست؟

Reflog تغییرهای قبلی Refهای محلی مثل HEAD و Branch Tip رو ثبت می‌کنه. برای یافتن Commit قبل از Reset یا Rebase مفیده، حتی وقتی Ref فعلی به اون Commit اشاره نداره. Reflog تغییر موقعیت refها مثل HEAD را به شکل محلی ثبت می‌کند. commitهای از دسترس branch خارج‌شده ممکن است موقتاً قابل یافتن باشند.

**Example** git reflog و git show HEAD@{2} رو بررسی و با git branch recovery <hash> Commit رو حفظ می‌کنم.

```bash
git reflog --date=iso
```

**Follow-up** Expiry، Garbage Collection، recovery و ORIG_HEAD.

### 1581. Bisect — What makes bisect efficient?

چرا git bisect سریع است؟

Bisect فاصله Commit خوب و خراب رو با انتخاب Commit میانی نصف می‌کنه. اگر رفتار Test بین دو نقطه قابل تشخیص باشه، تعداد بررسی‌ها تقریباً Logarithmic می‌شه. Bisect با انتخاب commitهای میانی تعداد آزمون‌ها را در حالت مناسب تقریبا لگاریتمی می‌کند. وجود good و bad و predicate پایدار لازم است.

**Example** git bisect start، git bisect bad، git bisect good <known-good> و git bisect run npm test ... برای یافتن منشأ Regression.

**Follow-up** Binary search، skip، bisect reset، deterministic test.

### 1586. Tags and versions — Lightweight or annotated tag?

تفاوت Lightweight Tag و Annotated Tag چیست؟

Lightweight Tag فقط Ref به Object هست. Annotated Tag یک Git Object با Message، Tagger و در صورت نیاز Signature داره. برای Release رسمی Annotated یا Signed Tag مناسبه. Lightweight tag تنها ref است و annotated tag object شامل tagger، زمان، message و امکان امضا ایجاد می‌کند.

**Example** git tag -a v1.4.0 -m 'Release 1.4.0' و Publish Artifact مربوط به همون Commit.

**Follow-up** git tag -s، SemVer، tag object.

### 1696. How does Git manage changes internally?

معماری داخلی Git چگونه کار می‌کند؟ تفاوت Working Directory، Staging Area و Repository چیست؟

Git سه فضای اصلی داره: Working Directory محل تغییر فایل‌ها، Staging Area محل آماده‌سازی تغییرات برای Commit و Repository محل نگهداری Objectها و تاریخچه هست. با `git add` محتوای فایل به‌صورت Blob ذخیره و Index به آن اشاره می‌کنه. با `git commit` یک Commit Object ساخته می‌شه که به Tree و Commit والد اشاره داره.

**Example** سه فایل تغییر کردن ولی فقط git add src/user.service.ts رو اجرا می‌کنم و دقیقاً همون تغییر رو با git commit ثبت می‌کنم.

**Follow-up** Git Objects چیست؟ · تفاوت HEAD و Branch چیست؟

### 1697. What are the four main Git objects?

چهار نوع اصلی Git Object یعنی Blob، Tree، Commit و Tag را توضیح دهید.

Blob محتوای فایل رو نگهداری می‌کنه. Tree ساختار دایرکتوری و ارجاع به Blobها و Treeهای دیگر رو نگهداری می‌کنه. Commit به یک Tree، Commitهای والد و اطلاعاتی مانند Author و Message اشاره می‌کنه. Tag برای نام‌گذاری یک نسخه یا Object مشخص استفاده می‌شه. Git مبتنی بر Snapshot است، نه ذخیره صرفاً Diff تغییرات؛ البته برای بهینه‌سازی از مکانیزم‌هایی مانند Delta Compression استفاده می‌کنه.

**Example** git cat-file -p HEAD به Tree و Parent اشاره می‌کنه. git ls-tree HEAD محتوای Snapshot رو نشون می‌ده. Annotated Tag خودش یک Object هست.

**Follow-up** Lightweight Tag و Annotated Tag چه تفاوتی دارند؟ · Git Hash چگونه تولید می‌شود؟

### 1698. What are HEAD and Detached HEAD?

مفهوم HEAD چیست؟ تفاوت HEAD، Branch و Detached HEAD را توضیح دهید.

HEAD یک Reference است که موقعیت فعلی Checkout رو مشخص می‌کنه. در حالت معمول به Branch فعلی اشاره داره و Branch نیز به آخرین Commit خود اشاره می‌کنه. در Detached HEAD مستقیماً روی یک Commit قرار می‌گیریم. اگر در این وضعیت Commit جدیدی ایجاد کنیم، Commit ساخته می‌شه اما Branch معمولی به‌صورت خودکار به آن اشاره نمی‌کنه.

**Example** اگر روی git switch --detach <hash> تغییر مفید ساختم، با git switch -c recovered قبل از ترک Detached HEAD یک Ref قابل دسترسی می‌سازم.

```bash
git switch -c feature/recovered-work
```

**Follow-up** تفاوت SHA-1 و SHA-256 چیست؟ · چرا Rebase شناسه Commitها را تغییر می‌دهد؟

### 1699. How does Git identify objects using hashes?

Git چگونه از Hash برای شناسایی Objectها استفاده می‌کند؟ چرا تغییر یک کاراکتر می‌تواند Hash یک Object را تغییر دهد؟

Git از Content Addressable Storage استفاده می‌کنه؛ یعنی هر Object براساس محتوای خود شناسه دریافت می‌کنه. در محاسبه Hash، نوع Object، اندازه و محتوای آن دخیل هستن. با تغییر محتوا، Hash جدیدی تولید می‌شه. Git به‌صورت سنتی از SHA-1 استفاده می‌کنه و SHA-256 نیز در Repositoryهای جدید پشتیبانی می‌شه.

**Example** git hash-object src/app.ts شناسه Blob رو می‌ده. در Commit تغییر Message یا Parent هم Hash جدید تولید می‌کنه.

**Follow-up** Git Merge و Rebase چه تفاوتی دارند؟ · Three-way Merge چگونه کار می‌کند؟

### 1700. How do merge and rebase differ in a team workflow?

فرق merge و rebase چیست؟

Merge دو تاریخچه رو به هم می‌رساند و ممکن است یک Commit ادغام بسازد. Rebase تغییرات شاخه رو روی مبنای تازه دوباره اعمال می‌کنه، پس شناسه Commitهای بازپخش‌شده عوض می‌شه. برای شاخه شخصی قبل از PR از Rebase استفاده می‌کنم. بازنویسی شاخه مشترک نیاز به هماهنگی داره.

**Example** Feature Branch شخصی رو روی origin/main Rebase می‌کنم و برای Branch مشترک Merge یا Policy تیم رو دنبال می‌کنم.

**Follow-up** Fast-Forward Merge چیست؟ · Three-way Merge چگونه کار می‌کند؟

### 1701. How do you resolve merge conflicts?

Git چگونه Merge Conflict را تشخیص می‌دهد و چطور باید آن را حل کرد؟

Git معمولاً از Three-way Merge استفاده می‌کنه و سه نسخه Base، Ours و Theirs رو بررسی می‌کنه. اگر تغییرات دو شاخه ناسازگار باشند و Git نتواند نتیجه نهایی رو تشخیص دهد، Conflict ایجاد می‌شه. ابتدا فایل‌های دارای تعارض رو شناسایی می‌کنم، منطق هر دو تغییر رو بررسی می‌کنم، نتیجه مناسب رو پیاده‌سازی می‌کنم و پس از اجرای تست‌ها تغییرات رو Stage می‌کنم.

**Example** با git diff --name-only --diff-filter=U فایل‌ها رو پیدا می‌کنم. منطق هر دو تغییر رو با Test بررسی و فایل حل‌شده رو Stage می‌کنم.

```bash
git diff --name-only --diff-filter=U
git add src/payment.service.ts
git commit
```

**Follow-up** تفاوت Ours و Theirs چیست؟ · چگونه Conflictهای مکرر را کاهش می‌دهیم؟

### 1702. What are the differences between reset, revert and restore?

تفاوت Reset، Revert و Restore چیست و هرکدام چه کاربردی دارند؟

Reset برای جابه‌جایی HEAD و تغییر وضعیت Index و Working Directory استفاده می‌شه. در Soft فقط HEAD جابه‌جا می‌شه، در Mixed علاوه بر HEAD، Index هم بازنشانی می‌شه و در Hard هر سه بخش تغییر می‌کنن. Revert یک Commit جدید برای معکوس کردن اثر Commit قبلی می‌سازد. Restore برای بازگرداندن محتوای فایل‌ها استفاده می‌شه.

**Example** برای Commit اشتباه روی main از git revert <hash> و برای آماده‌سازی دوباره Commit محلی از git reset --soft HEAD~1 استفاده می‌کنم. Hard reset ممکنه تغییرات محلی رو حذف کنه.

```bash
git reset --soft HEAD~1
git revert <commit-hash>
git restore src/app.ts
```

**Follow-up** تفاوت Reset Soft و Mixed چیست؟ · چرا Revert برای Main امن‌تر است؟

### 1703. How can you recover lost commits using reflog?

Git Reflog چیست و چگونه می‌توان Commitهای ازدست‌رفته را بازیابی کرد؟

Reflog تاریخچه جابه‌جایی Referenceهای محلی رو نگهداری می‌کنه. برخلاف Git Log که Commitهای قابل دسترس از Referenceهای فعلی رو نمایش می‌دهد، Reflog حرکت‌های قبلی HEAD و Referenceها رو نیز ثبت می‌کنه. اگر اشتباهاً Reset انجام داده باشیم، می‌تونیم شناسه Commit قبلی رو پیدا کنیم و یک Branch جدید برای بازیابی آن بسازیم.

**Example** با git reflog شناسه Tip قبلی رو پیدا می‌کنم، با git show بررسی و با git branch recovery <hash> حفظ می‌کنم.

```bash
git reflog
git branch recovery <commit-hash>
```

**Follow-up** تفاوت Git Log و Reflog چیست؟ · Garbage Collection در Git چیست؟

### 1704. How do fetch and pull differ?

تفاوت Git Fetch و Pull چیست؟ Remote Tracking Branch چه کاربردی دارد؟

Local Branch شاخه موجود در Repository محلی هست. Remote Tracking Branch یک Reference محلی است که آخرین وضعیت شناخته‌شده Branch راه دور رو نگهداری می‌کنه. Fetch اطلاعات جدید رو دریافت می‌کنه و Remote Tracking Branchها رو به‌روزرسانی می‌کنه، اما Branch فعلی رو ادغام نمی‌کنه. Pull معمولاً ابتدا Fetch و سپس Merge یا Rebase انجام می‌دهد.

**Example** git fetch origin رو اجرا و git log HEAD..origin/main رو بررسی می‌کنم؛ سپس طبق Workflow با merge یا rebase ادغام می‌کنم.

```bash
git fetch origin
git log --oneline --graph --all
```

**Follow-up** تفاوت Origin و Upstream چیست؟ · تفاوت Pull با Rebase و Pull با Merge چیست؟

### 1705. What are the risks of force push?

تفاوت `git push --force` و `git push --force-with-lease` چیست و چرا Force Push خطرناک است؟

Force Push برای بازنویسی Reference راه دور استفاده می‌شه و ممکن است Commitهای جدیدی رو که دیگران Push کرده‌اند از تاریخچه Branch حذف کند. Force With Lease قبل از بازنویسی بررسی می‌کنه که Reference راه دور هنوز با مقدار مورد انتظار مطابقت داشته باشد. در تیم چندنفره برای جلوگیری از حذف تغییرات دیگران، Force With Lease رو به Force Push ترجیح می‌دم.

**Example** برای Branch شخصی بعد از Rebase از git push --force-with-lease با Expected Ref معتبر استفاده می‌کنم. main و release Protected هستن.

```bash
git push --force-with-lease
```

**Follow-up** تفاوت Force With Lease و Force چیست؟ · Branch Protection چه مشکلاتی را حل می‌کند؟

### 1773. What is a Git Blob object?

Blob در Git چیست؟

Blob محتوای یک فایل رو به شکل Object ذخیره می‌کنه و نام فایل یا Path رو نداره. شناسه Blob از نوع، اندازه و محتوا محاسبه می‌شه؛ فایل‌های دارای محتوای یکسان می‌تونن به همون Blob اشاره کنن. Blob محتوای فایل را بدون نام و مسیر ذخیره می‌کند و با object ID شناخته می‌شود. نام فایل در tree ثبت است.

**Example** با git hash-object src/app.ts شناسه Blob محتوای فایل رو بررسی می‌کنم. تغییر نام بدون تغییر محتوا لزوماً Blob جدید نمی‌سازه.

**Follow-up** Content-addressable storage، Tree و Git Hash.

### 1774. What is a Git Tree object?

Tree در Git چیست؟

Tree ساختار یک دایرکتوری رو ثبت می‌کنه. برای هر Entry نام، Mode و شناسه Blob یا Tree زیرشاخه رو نگه می‌داره. Commit به Tree ریشه Snapshot اشاره می‌کنه. Tree فهرست entryهای شامل نام، mode و object ID یک blob، tree یا gitlink را دارد. این ساختار snapshot دایرکتوری را می‌سازد.

**Example** git ls-tree HEAD رو برای دیدن Objectهای دایرکتوری ریشه Commit اجرا می‌کنم.

**Follow-up** Blob، Commit، File Mode و Snapshot.

### 1775. What is a Git Commit object?

Commit Object در Git چیست؟

Commit به Tree مربوط به Snapshot، Parentهای قبلی، Author، Committer و Message اشاره می‌کنه. چون شناسه از این محتوا ساخته می‌شه، تغییر Parent یا Message شناسه جدید ایجاد می‌کنه. Commit object به root tree و parentها همراه author، committer، timestamp و message اشاره دارد. merge commit می‌تواند چند parent داشته باشد.

**Example** git cat-file -p HEAD اطلاعات Commit و Tree رو نشون می‌ده. در Merge Commit معمولاً دو Parent داریم.

**Follow-up** Commit DAG، SHA، Rebase و Amend.

### 1776. What is a Git Tag object?

Tag در Git چیست؟

Tag برای علامت‌گذاری یک Object مشخص مثل نسخه منتشرشده استفاده می‌شه. Lightweight Tag فقط Ref هست ولی Annotated Tag یک Object جدا با Tagger، Message و Target داره و می‌تونه امضاشده باشه. Annotated tag object شامل هدف، نوع، نام tag، tagger و message و گاهی signature است. lightweight tag تنها ref است.

**Example** برای انتشار v2.3.0 از git tag -a v2.3.0 -m 'Release 2.3.0' استفاده می‌کنم و CI رو به همون Commit/Image وصل می‌کنم.

**Follow-up** Annotated vs Lightweight، signed tag، Release و immutability.

### 1777. What does git cherry-pick do?

Cherry-pick در Git چیست و چه زمانی استفاده می‌شود؟

cherry-pick اثر تغییر Commit مشخص رو روی Branch فعلی اعمال می‌کنه و معمولاً Commit جدید با Parent و Hash جدید می‌سازه. برای Backport مناسب هست و ممکنه Conflict ایجاد کنه. Cherry-pick تغییر یک commit را روی HEAD فعلی اعمال و معمولاً commit تازه می‌سازد. ممکن است conflict یا تغییر hash رخ دهد.

**Example** برای اصلاح امنیتی روی release/2.x، Commit اصلاحی main رو با git cherry-pick -x <hash> منتقل می‌کنم و تست نسخه قدیمی رو اجرا می‌کنم.

**Follow-up** Conflict، --continue، --abort، -x و Duplicate changes.

### 1778. What does squash do during interactive rebase?

دستور squash در Interactive Rebase چه کاری انجام می‌دهد؟

squash تغییرات Commit فعلی رو با Commit قبلی ترکیب می‌کنه و امکان ویرایش Commit Message ترکیبی رو می‌ده. نتیجه Commit جدید با شناسه جدیده و برای مرتب‌سازی تاریخچه Branch شخصی قبل PR کاربرد داره. در interactive rebase، squash تغییر commit را با commit قبلی ترکیب می‌کند و message نهایی قابل ویرایش است. ترتیب مهم است.

**Example** در git rebase -i HEAD~3، Commit اول pick و دو Commit اصلاحی squash می‌شن تا یک تغییر منطقی باقی بمونه.

**Follow-up** fixup، pick، reword، History Rewrite.

### 1779. What does fixup do during interactive rebase?

دستور fixup در Interactive Rebase چیست؟

fixup مثل squash تغییرات Commit رو با قبلی ترکیب می‌کنه ولی در حالت معمول Message Commit اصلاحی رو کنار می‌ذاره. با git commit --fixup و rebase --autosquash می‌تونم اصلاح کوچک رو به Commit هدف وصل کنم.

**Example** بعد از Review روی Commit افزودن Validation، یک Fixup ایجاد و قبل از Merge تاریخچه شخصی رو Autosquash می‌کنم.

**Follow-up** squash، autosquash، fixup -c، Branch Protection.

### 1780. What does drop do during interactive rebase?

دستور drop در Interactive Rebase چیست؟

drop یک Commit رو از فهرست Rebase حذف می‌کنه تا اثر اون در Series جدید دوباره اعمال نشه. چون Commitهای بعدی ممکنه به تغییرش وابسته باشن، نتیجه نهایی رو با Diff و Test بررسی می‌کنم. drop commit انتخاب‌شده را از سری replay کنار می‌گذارد. commitهای بعدی که به تغییر آن وابسته‌اند ممکن است conflict ایجاد کنند.

**Example** یک Commit موقت Debug Log در Branch شخصی دارم و با drop حذفش می‌کنم. اگر تاریخچه منتشر شده باشه با تیم هماهنگ می‌کنم.

**Follow-up** History Rewrite، Reflog، Revert و rebase --abort.

### 1781. How would you choose a Git workflow and commit strategy for a real backend project?

برای یک پروژه واقعی چندتیمی Backend چه Git Workflow و Commit Strategy انتخاب می‌کنید؟

بر اساس تعداد Release و تیم، Trunk-based Development با Branch کوتاه‌عمر، PR کوچک، Protected Main و CI اجباری انتخاب خوبی برای Release مستمره. Commitها رو Atomic و Message رو معنادار می‌نویسم. برای نسخه‌های پشتیبانی‌شده Release Branch جدا و Hotfix با Backport کنترل‌شده دارم. Tag و Image Digest رو به Deploy وصل می‌کنم.

**Example** در SaaS با سه تیم، Feature Flag برای قابلیت ناتمام و Merge Queue برای جلوگیری از خرابی main می‌ذارم و هر PR شامل تست و Migration Plan هست.

**Follow-up** GitFlow، Trunk-based، Conventional Commits، Squash Merge، Release Branch.

### 1782. What are Git Hooks and where should they be enforced?

Git Hooks چیست و چگونه در تیم استفاده می‌شود؟

Hook Script در نقطه مشخصی از عملیات Git اجرا می‌شه؛ مثلاً pre-commit، commit-msg یا pre-push. برای Feedback محلی سریع مفیده ولی Client-side Hook ممکنه نصب نشده یا Skip بشه. Policy قابل اتکا رو در CI و Branch Protection اجرا می‌کنم.

**Example** pre-commit فقط lint فایل‌های Stageشده رو می‌گیره و CI تست کامل و Secret Scan رو اجرا می‌کنه.

**Follow-up** Husky، core.hooksPath، pre-receive، --no-verify و CI.

### 1783. What is Git Submodule?

Git Submodule چیست و چه کاربردی دارد؟

Submodule یک Repository مستقل رو در Path مشخص داخل Repository والد نگه می‌داره. Parent فقط Gitlink به Commit مشخص Submodule و تنظیمات .gitmodules رو ثبت می‌کنه؛ تاریخچه داخلی مستقل باقی می‌مونه. Clone و Update باید Submodule رو هم دریافت کنن.

**Example** برای SDK داخلی با نسخه Pinشده از git submodule update --init --recursive استفاده می‌کنم و تغییر Pointer رو جدا Review می‌کنم.

**Follow-up** Gitlink، .gitmodules، detached HEAD، recursion و dependency version.

### 1784. What is Git Subtree and how does it differ from Submodule?

Git Subtree چیست و با Submodule چه تفاوتی دارد؟

Git Subtree محتوای Repository دیگه رو در یک Subdirectory داخل تاریخچه والد ادغام می‌کنه. Clone معمولی محتوا رو داره و نیاز به Init جدا نیست. Synchronization upstream با subtree pull/push انجام می‌شه و ممکنه تاریخچه یا Conflict بیشتری داشته باشیم.

**Example** برای ابزار مشترک نسبتاً ثابت که تیم باید بدون Setup اضافی Clone کنه از subtree استفاده می‌کنم؛ اگر Pin مستقل و مالکیت جدا مهم باشه Submodule رو بررسی می‌کنم.

**Follow-up** git subtree add/pull/push، --squash، Submodule و Monorepo.

### 1785. What is a Git hash and how do you inspect an object's content?

Git Hash چیست و چگونه محتوای Object را بررسی می‌کنید؟

Git Object ID از Header نوع و اندازه و محتوای Object محاسبه می‌شه و در Repositoryهای معمول SHA-1 یا در قالب SHA-256 استفاده می‌شه. Commit با تغییر Parent یا Metadata شناسه جدید می‌گیره. Hash به Integrity و Content Addressing کمک می‌کنه.

**Example** git rev-parse HEAD شناسه Commit و git cat-file -t HEAD نوع Object رو نشون می‌ده. git cat-file -p HEAD محتوا رو نمایش می‌ده.

**Follow-up** SHA-1، SHA-256، Commit ID، Object Database و Signature.

### 1828. What is git reset and how do soft, mixed and hard differ?

Git Reset چیست و Modeهای Soft، Mixed و Hard چه تفاوتی دارند؟

در Reset روی Commit مقصد، --soft موقعیت HEAD/Branch رو عوض می‌کنه و Index و Working Tree رو دست نمی‌زنه. --mixed (پیش‌فرض) علاوه بر HEAD، Index رو Reset می‌کنه ولی فایل‌های فعلی باقی می‌مونن. --hard هر سه رو با Commit مقصد مطابق می‌کنه و تغییرات Tracked محلی ممکنه از دست برن. برای History عمومی معمولاً Revert استفاده می‌کنم.

**Example** اگر Commit آخر محلی هنوز Push نشده و می‌خوام دوباره Commit Message یا محتوای Stage رو اصلاح کنم از git reset --soft HEAD~1 استفاده می‌کنم. قبل Hard Reset وضعیت Working Tree رو بررسی می‌کنم.

**Follow-up** git restore، reflog، ORIG_HEAD، Reset path-specific و Revert.

### 1829. What is git revert and when should a team use it?

Git Revert چیست و چه زمانی در تیم استفاده می‌شود؟

Revert تغییرات Commit مشخص رو معکوس و یک Commit جدید ایجاد می‌کنه. History مشترک حذف یا بازنویسی نمی‌شه و اثر اصلاح قابل Audit هست. اگر Commitهای بعدی به تغییرات قبلی وابسته باشن ممکنه Conflict یا Regression رخ بده. برای Merge Commit باید Mainline Parent مشخص بشه.

**Example** بعد از ورود Bug به main، با git revert <commit-hash> یک PR Rollback می‌سازم و سازگاری Migration و وضعیت داده رو جدا بررسی می‌کنم.

**Follow-up** Reset، Revert Merge -m، Revert of Revert، Roll forward.

### 1830. What is a Git Workflow?

Git Workflow چیست و چه نقشی در همکاری تیم دارد؟

Git Workflow توافق تیم درباره ساخت Branch، Review، Merge، Release و Rollback هست. Trunk-based با Branchهای کوتاه‌عمر و Integration مداوم برای Release پرتکرار مناسبه. GitFlow با Branchهای feature، develop و release می‌تونه در مدل نشر زمان‌بندی‌شده کاربرد داشته باشه ولی هزینه هماهنگی بیشتری داره.

**Example** تیم Backend با PR کوچک به main، Required CI و Feature Flag کار می‌کنه و یک Release Branch فقط برای نسخه‌های تحت پشتیبانی نگه می‌داره.

**Follow-up** GitFlow، Trunk-based، Release Branch، Merge Queue و Branch Protection.

### 1831. What is a Commit Strategy for a software team?

Commit Strategy چیست و چطور Commitهای قابل Review و Rollback می‌سازید؟

Commit Strategy یعنی تغییرات رو به واحدهای منطقی، مستقل و قابل بررسی تقسیم کنیم، پیام روشن داشته باشیم و سیاست Merge/Squash متناسب با پروژه رو مشخص کنیم. این کار Revert، Bisect و پیگیری تغییر را آسان‌تر می‌کنه. Code Formatting، Migration و Business Logic رو اگر مستقل هستن جدا نگه می‌دارم.

**Example** در توسعه Payment Endpoint، ابتدا Migration سازگار، بعد Domain Logic و Test مرتبط، سپس Integration تغییر می‌دن. هر PR باید قابل ساخت و تست باشه و CI روی Commit/PR اجرا بشه.

**Follow-up** Atomic Commit، Conventional Commits، Squash Merge، PR Review.

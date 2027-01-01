# Interview Drills — Messaging & NestJS

سؤال‌های تکمیلی در Messaging شامل معماری Event-driven و تنظیمات Kafka، RabbitMQ، CloudEvents و BullMQ و سؤال‌های تکمیلی در NestJS درباره DI، Circular Dependency و Execution Context.

## [Messaging and Event-Driven Systems](topics/01-messaging.md)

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

### 1603. What is the difference between an event producer and an event consumer?

تفاوت Event Producer و Event Consumer چیست؟

Producer واقعیت رخ‌داده رو تولید و منتشر می‌کنه. Consumer آن واقعیت رو دریافت می‌کنه و رفتار مرتبط خودش رو انجام می‌ده. یک Producer ممکنه چند Consumer مستقل داشته باشه. Producer مسئول تعریف رخداد و انتشار قابل اتکا است، Consumer مسئول پردازش و ثبت نتیجه طبق Delivery Contract. ممکن است مصرف‌کننده‌ها سرعت و Failure Mode متفاوتی داشته باشند.

**Example** سرویس سفارش OrderShipped می‌فرستد. Consumer اعلان پیام مشتری رو آماده می‌کنه و Consumer گزارش زمان ارسال رو ثبت می‌کنه. هر دو قرارداد مشترک رویداد رو رعایت می‌کنن.

**Follow-up** Consumer Group و Fan-out، تفاوت Event و Command.

### 1604. How does synchronous communication differ from asynchronous messaging?

تفاوت ارتباط Synchronous و Asynchronous در پیام‌رسانی چیست؟

در ارتباط هم‌زمان، فراخواننده برای تصمیم جاری منتظر نتیجه طرف مقابل است. در مدل غیرهم‌زمان، کار یا رویداد رو ثبت می‌کنه و نتیجه ممکنه بعدا برسد. پذیرش پیام توسط Broker به معنی تمام شدن کار مقصد نیست. Synchronous برای نتیجه فوری و کنترل خطای مستقیم مناسب است؛ Asynchronous وابستگی زمانی کمتر و Queue/Retry دارد ولی نیاز به وضعیت قابل مشاهده و Eventual Consistency ایجاد می‌کند.

**Example** برای استعلام موجودی قبل از تأیید خرید RPC با Deadline می‌خوام. برای ساخت فایل رسید بعد از ثبت پرداخت، کار رو به صف می‌دم و وضعیت جدا نگه می‌دارم.

**Follow-up** Timeout، Idempotency و پاسخ دیررس.

### 1605. What is the difference between an event and a queued job?

تفاوت Event با Job در Message Queue چیست؟

Event بیان می‌کنه یک اتفاق قبلا رخ داده است، مثل InvoiceIssued. Job کاری است که باید انجام شود، مثل GenerateInvoicePdf، و ممکنه هنوز موفق نشده باشه. مصرف‌کننده رویداد می‌تونه چند اثر مستقل داشته باشه.

**Example** با انتشار OrderPaid حسابداری و ارسال هر دو باخبر می‌شن. برای تولید فایل، Job مشخص رو به Workerهای تولید PDF می‌دم تا هر Job توسط یک Worker پردازش شود.

**Follow-up** Command، Event، Job Status و Retry.

### 1606. What is fan-out in an event-driven system?

Fan-out در معماری Event-driven چیست؟

یک پیام ورودی به چند مقصد مستقل تحویل داده می‌شه تا هر مصرف‌کننده پردازش خودش رو انجام دهد. این با چند Worker روی یک صف کاری فرق دارد که کارها رو بین خود تقسیم می‌کنن. در Work Queue یک Job به یک Worker از گروه داده می‌شود، ولی در Fan-out هر Subscriber منطقی نسخه خودش را دریافت می‌کند. هر مقصد Ack و Retry مستقل دارد.

**Example** در RabbitMQ یک Exchange و سه صف مستقل برای مالی، انبار و ایمیل می‌سازم. اگر ایمیل کند شود، صف انبار همچنان جدا پیش می‌رود.

**Follow-up** Binding، Routing Key، Consumer Group و Backpressure.

### 1607. What is a Kafka topic and how does it relate to partitions?

Topic در Kafka چیست و چه ارتباطی با Partition دارد؟

Topic یک جریان منطقی از رکوردهای مرتبط است که به یک یا چند Partition تقسیم می‌شه. هر Partition ترتیب خودش و شماره Offset جدا دارد. Consumer Group می‌تونه Partitionها رو بین اعضا تقسیم کند. Partition واحد توزیع داده، Ordering و Assignment به Consumer است. Key انتخابی، میزان Parallelism، Hot Partition و Retention روی رفتار Topic اثر می‌گذارند.

**Example** برای orders.events با شش Partition، شش Consumer در یک گروه معمولی می‌تونن هم‌زمان از Partitionهای متفاوت بخوانند. ترتیب کل Topic یکپارچه تضمین نمی‌شه.

**Follow-up** Partition Key، Offset و Consumer Group Rebalance.

### 1608. What are choreography and orchestration in event-driven architecture?

Choreography و Orchestration در معماری رویدادمحور چه تفاوتی دارند؟

در Choreography سرویس‌ها با شنیدن رویدادهای یکدیگر گردش کار رو جلو می‌برند. در Orchestration یک هماهنگ‌کننده وضعیت مراحل و فرمان بعدی رو مشخص می‌کنه. هر دو ممکنه با پیام‌رسانی پیاده شوند. در Choreography مالکیت جریان پراکنده و Coupling مستقیم کمتر است، اما Trace و Compensation دشوارتر می‌شود. در Orchestration وضعیت Workflow و Timeout در هماهنگ‌کننده پایدار مدیریت می‌شود.

**Example** برای خریدی با رزرو، پرداخت، ارسال و جبران، Orchestrator می‌تونه Timeout پرداخت و آزادسازی رزرو رو صریح کنترل کند. برای واکنش‌های مستقل به OrderPaid، Choreography ساده است.

**Follow-up** Saga، Compensation و Correlation ID.

### 1609. What does eventual consistency mean in an event-driven workflow?

Eventual Consistency در سیستم Event-driven یعنی چه؟

به‌روزرسانی در سرویس‌های مستقل لزوما در یک لحظه دیده نمی‌شه. اگر تغییر تازه‌ای ایجاد نشود و مسیر انتشار و پردازش سالم بماند، نسخه‌ها در نهایت به وضعیت سازگار می‌رسند. این مدل نیاز به Contract تازگی، Retry پایدار، Idempotency و حل تغییرات خارج از ترتیب دارد. برای عملیات حساس نمی‌توان صرفاً انتظار همگرایی را قبول کرد و مرجع معتبر لازم است.

**Example** ممکنه پرداخت ثبت شده ولی داشبورد تا چند ثانیه OrderPaid رو نگرفته باشه. رابط وضعیت رو «در حال به‌روزرسانی» نشان می‌ده. برای مانده قطعی از مالک داده می‌خوانم.

**Follow-up** Read-your-writes، Replication Lag و Versioning.

### 1610. What is a poison message and how do you identify it?

Poison Message چیست و چطور آن را تشخیص دهیم؟

پیامی است که پردازش آن بارها شکست می‌خورد و تکرار معمولی مشکلش رو حل نمی‌کنه، مثلا Payload ناقص یا نسخه ناسازگار. باید علت و تعداد تلاش رو ثبت کنیم و بعد از حد مشخص، پیام رو از مسیر عادی جدا کنیم. Poison Message را از شکست گذرای Dependency جدا می‌کنم؛ Retry بی‌حد منابع را اشغال می‌کند. پس از سقف مناسب، پیام با reason و eventId به DLQ می‌رود و بعد از اصلاح Redrive می‌شود.

**Example** اگر quantity در یک پیام مقدار منفی و خلاف قرارداد باشه، Retry بی‌پایان صف رو معطل می‌کنه. با ثبت علت در DLQ بعد از بررسی داده یا کد می‌تونیم آن رو دوباره پردازش کنیم.

**Follow-up** تشخیص Transient Error از Permanent Error، Dead Letter Queue.

### 1611. What does queue durable=true do in RabbitMQ?

پراپرتی durable: true در Queue ربیت‌ام‌کیو چه کاری انجام می‌دهد؟

Durable یعنی خود تعریف صف برای Restart Broker ماندگار است. برای نگهداری پیام‌های کاری، ماندگاری پیام و تضمین انتشار رو هم باید مطابق نوع صف تنظیم کرد. durable به‌تنهایی تأیید پردازش رو تضمین نمی‌کنه. Durable بودن صف تعریف آن را در Restart حفظ می‌کند ولی قابلیت دوام محتوا به نوع Queue، Persistent Message، Confirm و سازوکار Replication وابسته است.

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

### 1612. What does the exclusive queue property do?

پراپرتی exclusive در RabbitMQ چه کاری می‌کند؟

صف Exclusive به اتصالی که آن رو اعلام کرده محدود است و با پایان آن اتصال حذف می‌شه. برای صف‌های موقتی پاسخ یک Client کاربرد دارد و برای صف مشترک Workerهای چند Pod مناسب نیست. طول عمر Exclusive Queue به Connection مالک وابسته است. اگر Connection قطع و بازسازی شود باید Queue/Binding جدید ساخته شود و سایر Connectionها نباید آن را مشترک مصرف کنند.

**Example** برای یک Client RPC می‌شه صف پاسخ با نام تولیدشده و exclusive تعریف کرد. اگر Podهای دیگر بخواهند همان صف رو مصرف کنند، محدودیت مالکیت اتصال مشکل ایجاد می‌کنه.

**Follow-up** فرق Exclusive و Auto-delete و رفتار هنگام قطع Connection.

### 1613. What does autoDelete mean on a RabbitMQ queue?

پراپرتی autoDelete یا auto-delete در RabbitMQ چه کاری انجام می‌دهد؟

صف Auto-delete که دست‌کم یک Consumer داشته، پس از جدا شدن آخرین Consumer حذف می‌شه. تعریف صف و پیام‌های باقیمانده همراه آن از بین می‌روند. صفی که هرگز Consumer نداشته الزاماً با این ویژگی حذف نمی‌شه. Auto-delete بعد از از دست رفتن آخرین Consumer فعال رفتار می‌کند و با exclusive که به مالک Connection وابسته است متفاوت است. روی Queue کاری پایدار Production باید کاربردش سنجیده شود.

**Example** برای اشتراک زندهٔ موقت مناسبه. برای صف ثبت فاکتور که باید تا برگشت Worker پیام‌ها رو نگه دارد autoDelete رو فعال نمی‌کنم.

**Follow-up** فرق Auto-delete با x-expires و Exclusive.

### 1614. What do persistent and deliveryMode=2 mean in RabbitMQ?

پراپرتی persistent و deliveryMode=2 در پیام RabbitMQ چه معنی دارند؟

در AMQP 0-9-1 حالت ۲ پیام رو ماندگار علامت می‌زند و حالت ۱ موقت است. در صف کلاسیک Durable، برای پذیرش قابل اتکا از پیام ماندگار همراه Publisher Confirm استفاده می‌کنم. رفتار دقیق ذخیره و بازتکثیر به نوع صف وابسته است.

**Example** در amqplib انتشار با گزینه persistent: true انجام می‌شه. قطع شدن شبکه قبل از دریافت Confirm هنوز نتیجه رو مبهم می‌کنه، پس تکرار امن با messageId لازم است.

**Follow-up** Delivery Mode، نوع Queue و Publisher Confirms.

### 1615. What is the difference between x-message-ttl and message expiration?

تفاوت x-message-ttl و پراپرتی expiration پیام در RabbitMQ چیست؟

x-message-ttl محدودیت عمر پیام‌ها رو در یک صف مشخص می‌کنه. expiration عمر همان پیام رو هنگام انتشار تعیین می‌کنه. وقتی هر دو باشن، محدودیت کوتاه‌تر اعمال می‌شه. واحد زمان میلی‌ثانیه است و expiration در AMQP 0-9-1 به صورت رشته می‌آید.

**Example** صف اعلان می‌گوید TTL برابر ۶۰ هزار باشه ولی پیام کد یک‌بارمصرف expiration برابر ۱۰ هزار دارد. پس آن پیام بعد از حدود ده ثانیه دیگر برای تحویل معتبر نیست.

**Follow-up** تفاوت Message TTL با Queue TTL، نحوه Dead-letter شدن.

### 1616. What does x-expires control in RabbitMQ?

پراپرتی x-expires در RabbitMQ چه چیزی را کنترل می‌کند؟

عمر خود صفِ بدون استفاده رو تعیین می‌کنه. با منقضی شدن صف، تعریف و محتوای آن حذف می‌شه. x-expires برای عمر پیام‌های داخل صف استفاده نمی‌شه. x-expires برحسب زمان عدم استفاده صف عمل می‌کند و با x-message-ttl برای انقضای پیام‌ها متفاوت است. برای صف Dynamic موقت مناسب است و حذف آن تمام پیام‌های باقیمانده را متاثر می‌کند.

**Example** صف موقتی پاسخ رو می‌شه با x-expires برابر ۳۰۰۰۰۰ ساخت تا اگر مدت مجاز بدون استفاده ماند پاک شود. صف اصلی سفارش باید طبق نیاز نگهداری شود.

**Follow-up** فرق x-expires و x-message-ttl، Lifecycle Queue.

### 1617. What does x-dead-letter-exchange do?

پراپرتی x-dead-letter-exchange در RabbitMQ چه کاری می‌کند؟

Exchange مقصد برای پیام‌هایی است که از صف اولیه Dead-letter می‌شن، مثلا پس از Reject بدون Requeue یا انقضای TTL پیام. این Exchange باید مسیر Binding به صف مقصد داشته باشه تا پیام قابل رسیدگی شود. برای مسیر DLX باید Exchange و Binding مقصد وجود داشته و دسترسی لازم برقرار باشد. عدم امکان Routing یا خرابی مقصد می‌تواند رفتار از دست رفتن پیام را مطابق نوع Queue ایجاد کند؛ آن را تست می‌کنم.

**Example** برای orders.queue، orders.dlx رو مقصد خطا می‌ذارم و orders.failed رو به آن متصل می‌کنم. پیام نامعتبر رو NACK با requeue=false می‌کنم تا به مسیر خطا برود.

**Follow-up** Routing، NACK، TTL و DLQ Redrive.

### 1618. What does x-dead-letter-routing-key do?

پراپرتی x-dead-letter-routing-key در RabbitMQ چه کاری انجام می‌دهد؟

هنگام Dead-letter کردن، Routing Key جدید رو برای انتشار به DLX تعیین می‌کنه. در نبود این تنظیم، کلید یا کلیدهای اصلی پیام طبق رفتار Broker استفاده می‌شن. Binding مقصد باید با کلید مورد انتظار هماهنگ باشه.

**Example** برای سفارش با Routing Key برابر order.created، کلید خطا رو orders.failed می‌ذارم تا همه شکست‌ها به صف مخصوص خطا برسند.

**Follow-up** Binding و مسیریابی پیام برگشتی، x-death Header.

### 1619. What does mandatory=true do when publishing a RabbitMQ message?

گزینه mandatory: true هنگام Publish پیام در RabbitMQ چه کاربردی دارد؟

اگر Exchange نتواند پیام رو به هیچ صفی مسیریابی کند، پیام Mandatory به Publisher برگردانده می‌شه. برنامه باید رخداد Return رو مدیریت کند. Confirm موفق به‌تنهایی تضمین نمی‌کنه پیام به صف موردنظر رسیده باشه.

**Example** اگر Routing Key پیام اشتباه باشه، amqplib رویداد return رو می‌گیره. در نبود mandatory ممکنه پیام بی‌مسیر حذف شود و برنامه دیر متوجه خطا شود.

**Follow-up** basic.return، Publisher Confirm و Alternate Exchange.

### 1620. What does x-max-length limit on a RabbitMQ queue?

پراپرتی x-max-length در RabbitMQ چه چیزی را محدود می‌کند؟

حد تعداد پیام‌های آمادهٔ تحویل در یک صف رو مشخص می‌کنه. پیام‌های تحویل‌شده ولی تأییدنشده در این شمارش محدودیت طول صف وارد نمی‌شن. با رسیدن به سقف، سیاست Overflow تعیین می‌کنه چه اتفاقی بیفتد. صف طولانی باعث Memory، Disk و Latency بالا می‌شود؛ علاوه بر x-max-length، حجم بایت و Age پیام را پایش می‌کنم. unacked با Prefetch محدود می‌شود، نه صرفاً طول صف.

**Example** برای صف پیش‌نمایش تعداد پیام آماده رو مثلا به ده‌هزار محدود می‌کنم. برای صف حساس مالی بدون تصمیم دربارهٔ Reject یا Dead-letter سقف کورکورانه نمی‌ذارم.

**Follow-up** فرق Ready و Unacked، Overflow Policy و Backpressure.

### 1621. What does x-overflow=reject-publish change?

پراپرتی x-overflow با مقدار reject-publish چه تغییری ایجاد می‌کند؟

وقتی صف به حد طول خود برسد، انتشار جدید رو برای آن صف رد می‌کنه. با Publisher Confirm ناشر می‌تونه رد انتشار رو تشخیص دهد. در سیاست drop-head معمولا پیام آماده قدیمی‌تر کنار گذاشته می‌شه. Producer باید نتیجه NACK را شکست Publish در مسیر مربوط بداند و با Backpressure یا Retry محدود واکنش دهد. drop-head ممکن است پیام قدیمی را حذف کند و برای کار حساس بدون سیاست جبران مناسب نیست.

**Example** برای کار مهم، ترجیح می‌دم Publisher از عدم پذیرش خبر داشته باشه و با فشار کنترل‌شده دوباره تلاش کند. برای داده گذرا حذف قدیمی‌ها ممکنه قابل قبول باشه.

**Follow-up** Publisher Confirm ناموفق، سیاست پذیرش و retry.

### 1622. What does x-queue-type=quorum select?

پراپرتی x-queue-type با مقدار quorum در RabbitMQ چه کاری انجام می‌دهد؟

نوع صف رو مشخص می‌کنه. Quorum Queue با عضویت و تکثیر مبتنی بر اجماع کار می‌کنه و هدفش تحمل خرابی گره‌هاست. صف کلاسیک و Quorum رفتار و هزینه متفاوتی دارند. نوع صف باید با تنظیمات و نیاز ماندگاری سازگار باشه.

**Example** برای orders.queue مهم از x-queue-type: quorum روی چند گره استفاده می‌کنم و خرابی یک عضو رو در محیط آزمایش با Publish Confirm و مصرف بررسی می‌کنم.

**Follow-up** Replication، Quorum و سیاست Failover.

### 1623. What does the RabbitMQ redelivered flag tell a consumer?

پراپرتی redelivered در پیام RabbitMQ چه چیزی نشان می‌دهد؟

اگر true باشه، Broker نشان می‌ده این پیام قبلا تحویل شده و دوباره تحویل شده است. این پرچم ثابت نمی‌کنه اثر کسب‌وکار قبلی موفق بوده یا ناموفق. برای تصمیم درباره اثر تکراری از کلید یکتا استفاده می‌کنم. redelivered یک علامت کمکی برای مشاهده تحویل مجدد است و برای تشخیص یکتایی اثرکسب‌وکار کافی نیست؛ حتی پیام Publish تکراری می‌تواند با false برسد.

**Example** Worker قبلی موجودی رو کم کرده و قبل ACK قطع شده. redelivered=true می‌تونه دیده شود، اما فقط بررسی Inbox مشخص می‌کنه آیا کاهش موجودی انجام شده است.

**Follow-up** Delivery Tag، ACK، Inbox و Idempotency.

### 1624. What is a consumerTag in RabbitMQ?

پراپرتی consumerTag در RabbitMQ چه کاربردی دارد؟

شناسه یک Subscription مصرف‌کننده روی Channel است. کلاینت یا Broker آن رو تعیین می‌کنه و می‌شه از آن برای شناسایی و لغو همان مصرف‌کننده استفاده کرد. شناسه پیام یا Delivery Tag نیست. consumerTag برای لغو Subscription مانند basic.cancel و رهگیری Consumer است. Delivery Tag شناسه تحویل روی Channel برای ACK است و Event ID توسط دامنه یا Publisher تعیین می‌شود.

**Example** وقتی نمونه سرویس سفارش در حال Shutdown است، با Tag مصرف‌کننده دریافت کار جدید رو متوقف می‌کنم و برای تحویل‌های جاری تصمیم ACK یا بازتحویل می‌گیرم.

**Follow-up** Channel، Consumer Cancellation و Graceful Shutdown.

### 1625. What does the headers property carry in a RabbitMQ message?

پراپرتی headers در پیام RabbitMQ چه چیزی را منتقل می‌کند؟

Headers مجموعه Metadata دلخواه برنامه است. می‌شه نسخه قرارداد، شناسه رهگیری یا اطلاعات لازم برای Routing با Headers Exchange رو در آن قرار داد. Headerها نباید تنها مرجع احراز هویت یا حقیقت مالی باشن. Headers می‌توانند Correlation ID، Causation ID یا Schema Version داشته باشند، ولی Payload و Header باید اعتبارسنجی شوند؛ در Log اطلاعات حساس را حذف می‌کنم.

**Example** هدرهای schemaVersion و traceId رو کنار Payload می‌ذارم. مصرف‌کننده نسخه رو بررسی و traceId رو در لاگ ثبت می‌کنه. داده حساس مشتری رو داخل Header یا لاگ کپی نمی‌کنم.

**Follow-up** Headers Exchange، Trace ID و Schema Evolution.

### 1626. What does bootstrap.servers configure in Kafka?

پراپرتی bootstrap.servers در Kafka چه کاری انجام می‌دهد؟

فهرست اولیه نشانی‌های Broker برای کشف Metadata خوشه رو تعیین می‌کنه. Client بعد از اتصال، اطلاعات Brokerها و Leaderهای پارتیشن رو از خوشه می‌گیره. لازم نیست تمام اعضا در Bootstrap باشن ولی چند نشانی معتبر مقاومت شروع رو بهتر می‌کنه.

**Example** در KafkaJS گزینه client.brokers نقش مشابه دارد. برای مثال سه آدرس داخلی Broker می‌دم تا خرابی یکی مانع کشف اولیه نشود.

**Follow-up** Advertised Listeners، Metadata و Broker Leader.

### 1627. How do group.id and client.id differ in Kafka?

تفاوت group.id و client.id در Kafka چیست؟

group.id هویت گروه مصرف و محل مدیریت offsetهای ثبت‌شده آن رو مشخص می‌کنه. client.id برای شناسایی Client در درخواست‌ها، متریک و ردیابی سمت Broker مفید است. تغییر client.id معمولا گروه مصرف رو مستقل نمی‌کنه.

**Example** Consumerهای مالی از group.id=billing و انبار از group.id=inventory استفاده می‌کنن. هر نمونه می‌تونه client.id متمایز داشته باشه تا پایش آن ساده شود.

**Follow-up** Offset Scope، Consumer Group و Client Metrics.

### 1628. What does the producer acks setting control in Kafka?

پراپرتی acks در Producer کافکا چه چیزی را کنترل می‌کند؟

acks سطح تأیید مورد انتظار برای ارسال رکورد رو تعیین می‌کنه. ۰ منتظر پاسخ Broker نمی‌مونه، ۱ منتظر ثبت Leader است و all یا -1 منتظر تأیید همه اعضای فعلی ISR با رعایت حداقل ISR می‌مونه. حالت all هزینه و دوام متفاوتی دارد.

**Example** برای رویداد مالی acks=all رو با ضریب تکثیر سه و min.insync.replicas=2 بررسی می‌کنم. اگر ISR به یک عضو برسد، ترجیح می‌دم نوشتن خطا بدهد تا تضمین موردنظر تضعیف نشود.

```properties
acks=all
enable.idempotence=true
# Topic config, with replication factor 3:
# min.insync.replicas=2
```

**Follow-up** ISR، min.insync.replicas و اثر خرابی Leader.

### 1629. What does enable.idempotence do for a Kafka producer?

پراپرتی enable.idempotence در Kafka Producer چه کاربردی دارد؟

برای جلوگیری از بعضی ثبت‌های تکراری ناشی از تلاش دوباره یک Producer در Broker است. شناسه و شماره توالی Producer به تشخیص ارسال مجدد کمک می‌کنن. این قابلیت شناسه رویداد کسب‌وکار یا Idempotency مصرف‌کننده رو حذف نمی‌کنه.

**Example** اگر تأیید یک Batch به Producer نرسد و Client همان ارسال رو Retry کند، Idempotent Producer برای جلوگیری از ثبت دوباره آن مفید است. انتشار مجدد مستقل OrderPaid همچنان باید جدا کنترل شود.

**Follow-up** Producer Retry، max.in.flight و محدودیت Exactly-once.

### 1630. What does max.in.flight.requests.per.connection limit?

پراپرتی max.in.flight.requests.per.connection در Kafka چه چیزی را محدود می‌کند؟

تعداد درخواست‌های ارسال‌شده و هنوز بی‌پاسخ روی هر اتصال Producer رو محدود می‌کنه. بالا بودن آن می‌تونه توان ارسال رو زیاد کند. بدون Idempotence و با Retry ممکنه ترتیب Batchها عوض شود. برای تنظیمات Idempotent Producer محدودیت‌های Client رو رعایت می‌کنم.

**Example** اگر ارسال A خطا بخورد و B زودتر ثبت شود، Retry A بدون تضمین مناسب ممکنه ترتیب A و B رو تغییر دهد. برای رویداد سفارش ترتیب ثبت مهمه.

**Follow-up** Idempotence، Retry و حفظ ترتیب در Partition.

### 1631. How do retries and delivery.timeout.ms interact in Kafka?

تفاوت retries و delivery.timeout.ms در Kafka Producer چیست؟

retries سقف تعداد تلاش دوباره رو تعیین می‌کنه و delivery.timeout.ms بودجه زمانی تحویل و گزارش موفقیت یا شکست رکورد رو محدود می‌کنه. رسیدن به سقف زمان یا خطای غیرقابل بازیابی می‌تونه قبل از مصرف تمام تلاش‌ها ارسال رو ناموفق کند.

**Example** اگر زمان مجاز تحویل سفارش ۳۰ ثانیه باشه، retries خیلی زیاد نباید باعث انتظار نامحدود درخواست شود. در KafkaJS نام و رفتار گزینه‌های Retry متفاوت است و مستند Client رو می‌سنجم.

**Follow-up** request.timeout.ms، Backoff و مدیریت زمان کل درخواست.

### 1632. What does linger.ms control in a Kafka producer?

پراپرتی linger.ms در Kafka Producer چه کاری انجام می‌دهد؟

فرصت کوتاهی برای پر شدن Batch قبل از ارسال می‌ده. وقتی Batch پر شود ممکنه زودتر فرستاده شود. مقدار بیشتر می‌تونه تعداد درخواست شبکه رو کم کند اما برای پیام‌های پراکنده تأخیر اضافه دارد. Batch کامل زودتر ارسال می‌شود و linger در بار کم احتمالاً Latency بیشتری می‌دهد. مقدار را با batch.size، Throughput، شبکه و p99 Publish تنظیم می‌کنم.

**Example** در ارسال لاگ پرحجم، چند میلی‌ثانیه انتظار برای دسته‌بندی ارزش دارد. برای اعلان فوری، Latency واقعی رو با مقدار کم در بار نماینده بررسی می‌کنم.

**Follow-up** batch.size، Throughput، Latency و تنظیمات KafkaJS.

### 1633. What does batch.size control in Kafka?

پراپرتی batch.size در Producer کافکا چه چیزی را تعیین می‌کند؟

اندازه هدف دستهٔ رکوردهایی رو که Producer برای هر پارتیشن کنار هم می‌گذارد مشخص می‌کنه. این تنظیم حد اندازه تمام پیام‌های یک Topic نیست. فرستادن یک Batch می‌تونه با پر شدن اندازه یا رسیدن مهلت Linger رخ دهد.

**Example** برای پیام‌های حدود یک کیلوبایت، Batch چند ده کیلوبایتی می‌تونه تعداد ارسال‌ها رو کم کند. هم حافظه Producer و هم اندازه مجاز رکورد در Broker رو بررسی می‌کنم.

**Follow-up** linger.ms، max.request.size و ظرفیت حافظه Producer.

### 1634. What does compression.type change in Kafka?

پراپرتی compression.type در Kafka چه کاری انجام می‌دهد؟

الگوریتم فشرده‌سازی داده تولیدشده رو در Producer تعیین می‌کنه. گزینه‌هایی مثل lz4 یا zstd بسته به Client پشتیبانی می‌شن. فشرده‌سازی معمولا ترافیک و حجم ذخیره رو کم می‌کنه و هزینه پردازش اضافه دارد. compression در سطح Batch می‌تواند CPU Producer/Consumer را بیشتر و مصرف شبکه و Disk را کمتر کند. الگوریتم را با اندازه Batch، نوع Payload و Benchmark واقعی انتخاب می‌کنم.

**Example** برای JSONهای تکرارشونده، مصرف CPU و اندازه Batch رو با lz4 و zstd روی داده مشابه مقایسه می‌کنم. فشرده‌سازی فایل تصویری از قبل فشرده ممکنه سود کمی داشته باشه.

**Follow-up** نسبت Compression، مصرف CPU و Benchmark.

### 1635. What does auto.offset.reset=latest do in a new Kafka consumer group?

پراپرتی auto.offset.reset با مقدار latest در گروه مصرف جدید Kafka چه کاری می‌کند؟

اگر گروه Offset معتبر برای آن پارتیشن نداشته باشه، latest خواندن رو از انتهای فعلی لاگ شروع می‌کنه. earliest از ابتدای داده باقی‌مانده می‌خواند. وقتی Offset معتبر موجود است، تنظیم reset آن رو خودکار تغییر نمی‌ده.

**Example** گروه جدید گزارش که باید سفارش‌های قدیمی رو هم حساب کند با earliest شروع می‌کنه. گروه اعلان لحظه‌ای که فقط اتفاق‌های بعد از شروع رو می‌خواد ممکنه latest رو انتخاب کند.

**Follow-up** Offset موجود، Replay و تغییر تعداد Partition.

### 1636. What does enable.auto.commit=false change for a Kafka consumer?

پراپرتی enable.auto.commit: false در Kafka Consumer چه تغییری ایجاد می‌کند؟

ثبت خودکار Offset رو غیرفعال می‌کنه تا برنامه بعد از رسیدن کار به نقطه اطمینان، ثبت Offset رو مدیریت کند. خودکار نبودن Commit به معنی Exactly-once نیست و ممکنه پس از Crash پیام دوباره تحویل شود. Manual Commit باید Offset پیام بعدی پس از آخرین رکورد متوالی موفق را ثبت کند. خرابی بعد از Side Effect و قبل Commit باعث Redelivery می‌شود و Idempotency مقصد لازم است.

**Example** اگر ثبت فاکتور موفق باشه ولی برنامه قبل از commit Offset قطع شود، دوباره همان رکورد رو می‌خواند. ثبت یکتای شناسه فاکتور مانع ایجاد فاکتور اضافه می‌شه.

**Follow-up** زمان Commit بعد از Commit DB، تفاوت Idempotency و Exactly-once.

### 1637. What does max.poll.records limit in Kafka?

پراپرتی max.poll.records در Kafka Consumer چه چیزی را محدود می‌کند؟

حداکثر تعداد رکوردهایی که یک فراخوانی poll به برنامه برمی‌گرداند رو تعیین می‌کنه. این تنظیم به‌تنهایی اندازه دریافت بایتی از Broker رو محدود نمی‌کنه. اندازه پردازش رو با مهلت Poll و حافظه برنامه هماهنگ می‌کنم.

**Example** اگر هر رکورد حدود نیم ثانیه کار بخواهد، Batch صدتاییِ سری ممکنه پنجاه ثانیه طول بکشد. تعداد رکورد و ظرفیت پردازش رو طوری تنظیم می‌کنم که گروه بی‌دلیل Rebalance نشود.

**Follow-up** max.poll.interval.ms، Backpressure و Consumer Rebalance.

### 1638. How do session.timeout.ms and heartbeat.interval.ms differ in Kafka?

تفاوت session.timeout.ms و heartbeat.interval.ms در Kafka Consumer چیست؟

در پروتکل کلاسیک گروه، Session Timeout مهلت تشخیص از دست رفتن عضو گروه است و Heartbeat Interval فاصله ارسال اعلان زنده بودن است. فاصله Heartbeat باید با مهلت Session هماهنگ باشه. در پروتکل‌های جدید گروه بعضی تنظیمات در سمت Broker کنترل می‌شن.

**Example** اگر Session Timeout خیلی کم باشه، وقفه موقت شبکه باعث خروج عضو و Rebalance می‌شه. Heartbeat سالم هم جای سنجش پیشرفت واقعی پردازش رو نمی‌گیره.

**Follow-up** max.poll.interval.ms، تفاوت Session و پیشرفت پردازش.

### 1639. What do retention.ms and cleanup.policy configure in a Kafka topic?

پراپرتی‌های retention.ms و cleanup.policy در Kafka Topic چه کاربردی دارند؟

cleanup.policy نوع مدیریت تاریخچه لاگ مانند delete یا compact رو مشخص می‌کنه. در سیاست delete، retention.ms بازه نگهداری زمانی قبل از واجد شرایط شدن Segmentهای قدیمی برای حذف رو تعیین می‌کنه. حذف دقیقا به‌ازای هر پیام در همان میلی‌ثانیه انجام نمی‌شه.

**Example** برای رویدادهای گزارش ممکنه هفت روز تاریخچه بخواهم. برای وضعیت آخر مشتری Compact رو بررسی می‌کنم. قبل از کوتاه کردن Retention باید نیاز Replay مصرف‌کننده‌ها رو بدانم.

**Follow-up** Retention بر اساس حجم، Log Compaction و Segment.

### 1640. What does specversion mean in a CloudEvents event?

پراپرتی specversion در CloudEvents چه چیزی را مشخص می‌کند؟

نسخه مشخصات Envelope خود CloudEvents رو مشخص می‌کنه تا مصرف‌کننده بداند Metadata استاندارد رو چگونه تفسیر کند. نسخه Payload کسب‌وکار رو باید جدا با type یا dataschema یا قرارداد تعیین کرد. specversion نسخه قرارداد استاندارد CloudEvents است، نه نسخه Schema دامنه. Consumer ابتدا Envelope را مطابق specversion می‌خواند و سپس type/dataschema را اعتبارسنجی می‌کند.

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

### 1641. What does the type attribute identify in a CloudEvents message?

پراپرتی type در یک CloudEvent چه کاربردی دارد؟

نوع رویداد کسب‌وکار رو با نام مشخص می‌کنه تا مصرف‌کننده بفهمد کدام اتفاق رخ داده و Handler مربوط رو انتخاب کند. تعریف نام و نسخه رویداد باید در قرارداد توافق شده باشه. type نام پایدار رخداد و بخشی از Contract Routing و Dispatch است. تغییر ناسازگار Payload بهتر است با نسخه یا Schema صریح مدیریت شود.

**Example** type=orders.paid.v1 به Handler پرداخت‌شده می‌رسد ولی orders.cancelled.v1 رفتار لغو رو فعال می‌کنه. نوع ناشناخته رو طبق سیاست خطا ثبت می‌کنم.

**Follow-up** Event Contract، Naming و Schema Evolution.

### 1642. What do source and id identify in CloudEvents?

پراپرتی‌های source و id در CloudEvents چه کاری انجام می‌دهند؟

source زمینه‌ای رو معرفی می‌کنه که رخداد در آن اتفاق افتاده و id شناسه رخداد در همان زمینه است. ترکیب این دو برای تشخیص یک رخداد تکراری استفاده می‌شه. id با شناسه Entity مثل orderId یکی نیست. id باید در scope تعریف‌شده source یکتا باشد. eventId ترکیبی برای Dedup مناسب است ولی subject یا entityId می‌تواند برای چند Event یکسان باشد.

**Example** source=/orders و id=evt-42 ممکنه پیام OrderPaid برای سفارش ۱۷ باشه. رویداد بعدی OrderShipped همان orderId رو دارد ولی شناسه رویداد تازه می‌گیره.

**Follow-up** Idempotent Consumer، Correlation ID و Aggregate ID.

### 1643. What is the subject attribute for in CloudEvents?

پراپرتی subject در CloudEvents چه کاربردی دارد؟

subject موضوع یا منبع مشخص‌تر رخداد در زمینه source رو مشخص می‌کنه و اختیاری است. می‌شه از آن برای فیلتر رویدادها بدون بررسی کل Payload استفاده کرد. subject یک شناسه مرتبط با Resource در محدوده source فراهم می‌کند و برای فیلتر و مشاهده جریان مفید است؛ جای id یکتای رخداد یا کنترل مجوز را نمی‌گیرد.

**Example** برای source=/orders، subject=orders/42 نشان می‌ده رویداد مربوط به کدام سفارش است. Consumer گزارش می‌تونه رویدادهای سفارش ۴۲ رو با آن دسته‌بندی کند.

**Follow-up** تفاوت Subject با source و شناسه Entity.

### 1644. What does the time attribute mean in a CloudEvents event?

پراپرتی time در CloudEvents چه زمانی را نشان می‌دهد؟

در صورت وجود، زمان وقوع رخداد رو با قالب زمانی مشخص می‌کنه. این زمان با لحظه دریافت پیام در Consumer لزوما یکی نیست. برای رویداد دیررس می‌شه هر دو زمان رو جدا نگه داشت. time زمان Occurrence استاندارد و در صورت وجود طبق قالب زمانی مشخص است. Broker timestamp و receivedAt را جدا برای Lag و Late Arrival نگه می‌دارم.

**Example** اگر پرداخت ساعت ۱۰ انجام شده ولی به‌علت خرابی شبکه ساعت ۱۰:۰۵ مصرف شود، time برای رخداد پرداخت همان ساعت ۱۰ است. زمان دریافت برای اندازه‌گیری Lag ثبت می‌شه.

**Follow-up** Event Time، Processing Time و Watermark.

### 1645. How do data, datacontenttype and dataschema differ in CloudEvents?

تفاوت پراپرتی‌های data، datacontenttype و dataschema در CloudEvents چیست؟

data محتوای کسب‌وکار رخداد است، datacontenttype در صورت وجود نوع رسانه آن محتوا رو توصیف می‌کنه و dataschema در صورت وجود مرجعی برای Schema همان داده است. قرارداد باید نوع و واحد فیلدهای مالی رو به‌روشنی مشخص کند.

**Example** برای data={"orderId":42,"amount":50000}، نوع محتوا application/json است و dataschema می‌تونه به نسخه قرارداد OrderPaid اشاره کند. Consumer قبل از اثر مالی داده رو اعتبارسنجی می‌کنه.

**Follow-up** Schema Registry، Content-Type و سازگاری نسخه‌ها.

### 1646. What does noAck=false configure in NestJS RabbitMQ transport?

پراپرتی noAck: false در NestJS RabbitMQ چه کاری انجام می‌دهد؟

noAck=false یعنی Manual Acknowledgement فعال هست. بعد از اینکه Handler کار تجاری رو با موفقیت انجام داد، باید روی همون Channel به Broker پیام ACK بده. اگر Consumer قبل از ACK قطع بشه، Broker می‌تونه Message رو دوباره تحویل بده. به همین دلیل Manual ACK رو همراه با Idempotent Consumer استفاده می‌کنم.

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

### 1647. What does prefetchCount configure in NestJS RabbitMQ transport?

پراپرتی prefetchCount در NestJS RabbitMQ چه کاری می‌کند؟

prefetchCount تعداد Messageهایی رو محدود می‌کنه که به Consumer تحویل داده شدن ولی هنوز ACK نشدن. این تنظیم برای Backpressure و توزیع مناسب کار بین Consumerها مفیده. ازش به‌عنوان جایگزین محدودیت Concurrency داخل خود Worker استفاده نمی‌کنم، چون کنترل Delivery و اجرای هم‌زمان کار دو موضوع مرتبط ولی متفاوت هستن.

**Example** برای Worker با توان پردازش دو سفارش هم‌زمان، prefetchCount نزدیک دو رو همراه noAck=false آزمایش می‌کنم. بعد از تکمیل هر سفارش و ACK، Broker می‌تونه پیام تازه بدهد.

**Follow-up** Manual ACK، تعداد Workerها و Backpressure.

### 1648. What does producerOnlyMode configure in NestJS Kafka transport?

پراپرتی producerOnlyMode در NestJS Kafka چه کاربردی دارد؟

وقتی Client فقط برای انتشار رویداد استفاده می‌شه، این گزینه ثبت Consumer Group رو برای دریافت پاسخ غیرفعال می‌کنه. برای مسیر Request-Response که نیاز به Consumer پاسخ دارد مناسب نیست. Producer-only برای Clientی است که پاسخ RPC دریافت نمی‌کند و نیاز به Reply Consumer ندارد. تنظیم اشتباه در مسیر send یا Request-Response باعث نبود مسیر دریافت نتیجه می‌شود.

**Example** سرویس سفارش صرفا OrderPaid رو با emit می‌فرستد، پس Client مخصوص Producer می‌تونه از producerOnlyMode=true استفاده کند. برای send منتظر پاسخ قیمت‌گذاری، Client مناسب درخواست و پاسخ می‌سازم.

**Follow-up** تفاوت emit و send و Reply Topic.

### 1649. What do attempts and backoff do when enqueueing a BullMQ job?

پراپرتی‌های attempts و backoff در BullMQ چه کاری انجام می‌دهند؟

attempts حداکثر تعداد کل تلاش‌های اجرای Job رو مشخص می‌کنه و backoff فاصله تلاش‌های بعد از شکست رو تعیین می‌کنه. می‌شه از تأخیر ثابت یا نمایی استفاده کرد. خطای دائمی رو نباید بی‌جهت چند بار اجرا کرد. Retry فقط برای Error گذرا مناسب است و attempts شامل تلاش اولیه نیز می‌شود. Backoff نمایی و در صورت پشتیبانی Jitter باعث کاهش Retry Storm می‌شوند؛ Job باید Idempotent باشد.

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

### 1650. How do jobId and removeOnComplete affect deduplication in BullMQ?

پراپرتی jobId و removeOnComplete چه اثری روی جلوگیری از Job تکراری در BullMQ دارند؟

jobId شناسه یکتای Job در همان Queue است. اگر Job با همان ID هنوز در Queue ثبت شده باشه افزودن دوباره نادیده گرفته می‌شه. وقتی removeOnComplete باعث حذف Job قبلی شد، همان ID می‌تونه دوباره اضافه شود. Deduplication با jobId فقط تا زمان وجود Job قبلی در همان Queue معتبر است. اگر حذف شود یا Queue دیگری باشد، اثر تکراری را نمی‌گیرد؛ برای Side Effect مهم Unique Constraint مستقل لازم است.

**Example** برای فاکتور jobId برابر invoice-42 می‌ذارم. چون ممکنه Job تکمیل‌شده حذف شود، جلوگیری دائمی از صدور دوباره فاکتور باید با Unique Constraint خود دیتابیس انجام شود.

**Follow-up** Unique Constraint DB، removeOnFail و Idempotency.

### 1995. Why distinguish an event ID from a correlation ID?

تفاوت Correlation ID و Event ID چیست؟

Event ID شناسهٔ یک رخداد مشخص است و برای Deduplication مفید است. Correlation ID چند رخداد و درخواست متعلق به یک جریان را به هم متصل می‌کند. استفاده از Correlation ID به‌عنوان کلید حذف تکرار ممکن است رخدادهای متمایز یک جریان را اشتباه حذف کند.

**Example** OrderCreated و OrderPaid یک Correlation ID مشترک دارند ولی هر Event یک ID مستقل دارد، پس Deduplication پرداخت را با eventId انجام می‌دهم.

**Follow-up** event ID، correlation ID، causation ID، deduplication.

### 1999. How do Saga, transactional outbox and distributed transactions differ?

تفاوت Saga، Transactional Outbox و تراکنش توزیع‌شده چیست؟

Saga چند تراکنش محلی را با مراحل موفقیت و جبران هماهنگ می‌کند. Outbox مشکل ثبت اتمی تغییر محلی و قصد انتشار رویداد را حل می‌کند، نه همهٔ هماهنگی Saga. تراکنش توزیع‌شده مطابق پروتکل انتخابی تلاش می‌کند هماهنگی تراکنشی میان مشارکت‌کنندگان ایجاد کند و هزینه‌های شبکه و دسترس‌پذیری دارد. انتخاب به Invariant دامنه و مدل شکست بستگی دارد.

**Example** ثبت سفارش و Outbox در یک تراکنش محلی، سپس Saga پرداخت و رزرو را هماهنگ می‌کند. 2PC فقط برای مشارکت‌کنندگان تراکنشی سازگار بررسی می‌شود.

**Follow-up** Saga، transactional outbox، 2PC، atomicity، compensation.

### 2032. How do you govern a shared message broker used by many teams?

یک Broker مشترک برای ۲۵ تیم با Lag بالا و شکست مکرر قراردادها داری. چه مدل حکمرانی پیشنهاد می‌دهی؟

فهرست Topic، مالک، مصرف‌کننده، قرارداد، Retention و دامنهٔ ترتیب تعریف می‌کنم. سازگاری Schema در CI بررسی و سقف Payload، سهمیهٔ منابع و بودجهٔ ظرفیت پایین‌دستی اعمال می‌شود. برای هر جریان هدف سن پیام، Lag و خطا، مالک DLQ و Runbook بازپخش تعیین می‌کنم. میزان استفاده و حادثه‌ها معیار اصلاح سیاست هستند.

**Example** هر Topic مالک، Schema، Retention، Quota، SLO مربوط به Lag و Runbook مخصوص DLQ و Replay دارد.

**Follow-up** broker governance، schema registry، quotas، consumer lag، ownership.

### 2033. How do you scale consumer groups without overwhelming downstream dependencies?

چطور ظرفیت Consumer Groupها را بدون اشباع پایگاه داده یا سرویس خارجی افزایش می‌دهی؟

نرخ پردازش هر پیام، Lag هر Partition، سن پیام و ظرفیت پایدار وابستگی پایین‌دستی را مدل می‌کنم. سقف همزمانی کل و تعداد مصرف‌کنندگان را مطابق بودجه تعیین و Autoscaling را با محدودیت Partition و Key هماهنگ می‌کنم. در خرابی، Backpressure، توقف پذیرش و بازیابی تدریجی باید از پیش آزمایش شده باشند.

**Example** اگر DB فقط ۴۰۰ Write/s ظرفیت امن دارد، Consumerها را بر اساس تعداد Partition و سقف Concurrency کل تنظیم می‌کنم تا Lag با بار کنترل‌شده کم شود.

**Follow-up** consumer scaling، backpressure، database capacity، concurrency limit.

### 2034. How do you govern auditable and safe replay across event-processing teams?

یک سیاست سازمانی برای Replay رویدادهای قدیمی پس از اصلاح یک باگ طراحی کن.

ابتدا منبع، بازه، Schema و کامل بودن تاریخچه را بررسی می‌کنم. Handlerهای بازپخش‌پذیر را از ارسال پرداخت یا اعلان واقعی جدا می‌کنم و عملیات را در هدف ایزوله یا با کنترل Idempotency انجام می‌دهم. نرخ بازپخش را محدود می‌کنم، خروجی و Checkpoint را اعتبارسنجی کرده و پس از تأیید مسیر خواندن را عوض می‌کنم. مالک، Audit و امکان توقف ضروری‌اند.

**Example** Replay را با Consumer Group جدا، Warehouse آزمایشی، Checkpoint ثبت‌شده و محدودیت نرخ اجرا می‌کنم؛ هیچ پرداخت واقعی دوباره ایجاد نمی‌شود.

**Follow-up** replay governance، checkpoint، idempotency، audit، side effects.

### 2035. How do you assign ownership to an event-driven workflow spanning many services?

پنج سرویس جریان ثبت سفارش را با ۱۵ رویداد مدیریت می‌کنند و هیچ مالک مشخصی وجود ندارد. چه تغییر معماری پیشنهاد می‌دهی؟

جریان وضعیت، Command، Event و شرایط شکست را ترسیم و مالک دامنه و Workflow را تعیین می‌کنم. اگر هماهنگی پیچیده، مهلت و جبران دشوار است، Orchestrator با وضعیت پایدار می‌تواند شفافیت بدهد؛ Event دامنه برای مصرف‌کنندگان مستقل باقی می‌ماند. مهاجرت مرحله‌ای، سازگاری قرارداد و SLO سرتاسری را مشخص می‌کنم.

**Example** Order Workflow مالک State Machine و مهلت مراحل است و پرداخت و انبار رویدادهای دامنه خود را منتشر می‌کنند. SLO سرتاسری مشخص است.

**Follow-up** workflow ownership، orchestration، choreography، saga، event contracts.

### 2037. How do you prevent event storms and feedback loops across service teams?

چطور از ایجاد چرخهٔ رویداد و Event Storm بین چند سرویس جلوگیری می‌کنی؟

برای هر Event مالک و معنا تعریف می‌کنم و رخداد فقط برای تغییر واقعی وضعیت منتشر می‌شود. شناسهٔ رخداد، Correlation و Causation را جدا می‌گذارم و واکنش‌های چرخه‌ای را در طراحی و تست جریان بررسی می‌کنم. Idempotency، محدودیت نرخ و هشدار رشد غیرعادی رخدادها ضروری‌اند. زنجیره‌های پیچیده به مالک Workflow و کنترل صریح نیاز دارند.

**Example** برای Event به‌روزرسانی تصویر، Causation ID و مالک نوع Event ثبت می‌کنم و Trigger مسیر خروجی را حذف می‌کنم؛ افزایش نرخ رخداد هشدار دارد.

**Follow-up** event storm، feedback loop، causation ID، idempotency، workflow ownership.

### 2065. How do RabbitMQ, Kafka and Redis Pub/Sub differ for messaging?

تفاوت RabbitMQ، Kafka و Redis Pub/Sub چیست و چه زمانی هرکدام را انتخاب می‌کنید؟

RabbitMQ معمولاً مدل Queue/Exchange، Routing منعطف، ACK، Retry و صف پایدار را ارائه می‌دهد. Kafka بر Append-only Log، Partition، Consumer Group، Retention و Replay متمرکز است و برای جریان رویداد حجیم مناسب است. Redis Pub/Sub انتشار مستقیم به Subscriberهای حاضر است و پیام در حالت عادی برای Subscriber قطع‌شده نگهداری نمی‌شود. اگر دوام و خواندن مجدد در Redis لازم باشد، Redis Streams گزینه متفاوتی است. انتخاب بر اساس نیاز Ordering، Replay، Fan-out، Delivery Guarantee، ظرفیت، Latency و پیچیدگی عملیاتی است.

**Example** Job ساخت PDF را با Queue، تاریخچه سفارش برای Projection را با Kafka و اعلان زنده قابل از دست رفتن را با Redis Pub/Sub پیاده می‌کنم.

**Follow-up** RabbitMQ، Kafka، Redis Pub/Sub، Redis Streams، retention، delivery semantics.

### 2066. How do commands, events and queries differ in event-driven systems?

تفاوت Event، Command و Query در معماری رویدادمحور چیست؟

Command بیان قصد انجام عملی مشخص است، ممکن است رد شود و معمولاً یک مالک برای تصمیم و اجرای آن دارد. Event گزارش واقعیتی است که رخ داده و مصرف‌کنندگان مختلف می‌توانند مستقل به آن واکنش نشان دهند. Query برای دریافت اطلاعات استفاده می‌شود و نباید عمداً وضعیت کسب‌وکار را تغییر دهد. نام Command معمولاً امری مثل ReserveStock و نام Event گذشته مثل StockReserved است. قرارداد Retry، Idempotency، مالکیت و هم‌زمان یا ناهم‌زمان بودن هر نوع پیام باید روشن باشد؛ وجود Message Broker به‌خودی‌خود معنای پیام را تعیین نمی‌کند.

**Example** PlaceOrder یک Command است؛ بعد از ثبت OrderPlaced منتشر می‌شود؛ GetOrderStatus یک Query است که Read Model را می‌خواند.

**Follow-up** command، event، query، CQRS، event-driven architecture.

## [NestJS](topics/06-nest.md)

### 1651. What is a Circular Dependency in NestJS?

Circular Dependency در NestJS چیست؟

Circular Dependency یا وابستگی حلقوی زمانی ایجاد می‌شه که دو یا چند Component به‌صورت مستقیم یا غیرمستقیم به هم وابسته باشن و مسیر وابستگی دوباره به نقطه شروع برگرده. در NestJS اگر OrdersService برای ساخته شدن به PaymentService نیاز داشته باشه و PaymentService هم در Constructor به OrdersService وابسته باشه، DI Container برای Resolve کردن اولین Provider دوباره به همان Provider می‌رسه. چنین چرخه‌ای می‌تونه در Providerها، imports مربوط به Moduleها یا حتی Importهای فایل‌های TypeScript اتفاق بیفته و باعث خطای Resolve شدن Dependency یا undefined شدن Reference در Runtime بشه. این وضعیت Coupling رو افزایش می‌ده و تست مستقل، تغییر و نگهداری Serviceها رو سخت‌تر می‌کنه. ابتدا بررسی می‌کنم که مسئولیت‌های دو Service به‌درستی جدا شده باشند. معمولاً با استخراج یک Application Service هماهنگ‌کننده، تعریف قرارداد محدود یا انتشار Event می‌تونم چرخه رو حذف کنم. اگر Refactor فوری ممکن نباشه، در مواردی که Nest پشتیبانی می‌کنه از forwardRef برای ارجاع حلقوی Providerها یا Moduleها استفاده می‌کنم. forwardRef ارزیابی Reference رو به تأخیر می‌اندازه و وابستگی معماری رو همچنان حفظ می‌کنه.

**Example** فرض کن OrdersService برای پرداخت سفارش، PaymentService رو Inject کرده و PaymentService هم برای تغییر وضعیت سفارش به OrdersService نیاز داره. این وابستگی به‌صورت OrdersService → PaymentService → OrdersService یک چرخه می‌سازه. برای حذف چرخه، CheckoutService مستقلی ایجاد می‌کنم که هر دو Provider رو Inject کنه. ابتدا پرداخت رو با PaymentService انجام می‌ده و بعد وضعیت سفارش رو با OrdersService به‌روز می‌کنه. به این شکل سرویس‌های سفارش و پرداخت دیگر به همدیگه وابستگی مستقیم ندارن. اگر ثبت وضعیت به‌شکل Async قابل قبول باشه، انتشار OrderPaid از طریق Event پایدار هم گزینه‌ای برای جداسازی این دو بخش است.

**Follow-up** فرق Circular Provider Dependency و Circular Module Import، forwardRef، ModuleRef و Refactoring.

### 1652. How do circular provider dependencies differ from circular module imports?

تفاوت Circular Dependency بین Providerها با Circular Import بین Moduleها چیست؟

Circular Provider Dependency یعنی Object Graph ساخت Instanceها چرخه داره، حتی ممکنه کلاس‌ها در یک Module باشن. Circular Module Import یعنی Module A در imports به Module B وابسته است و B دوباره A رو Import کرده. ممکنه هر دو مشکل هم‌زمان وجود داشته باشن. باید مشخص کنم خطا از Metadata Moduleهاست یا از Constructor Dependencyها.

**Example** اگر Nest هنگام خواندن imports پیام undefined بده، مسیر Module Import رو بررسی می‌کنم. اگر خطا درباره Resolve کردن Constructor پارامتر Service باشه، Token و Provider Graph اون رو دنبال می‌کنم.

**Follow-up** Barrel files، forwardRef در imports و @Inject(forwardRef()) در Provider.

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

### 1654. How do you resolve a circular dependency between NestJS providers?

چطور Circular Dependency دو Provider را در NestJS مدیریت کنیم؟

ابتدا بررسی می‌کنم چرخه واقعا لازم هست یا نتیجه مسئولیت‌های اشتباهه. اگر Refactoring فوری ممکن نباشه، Nest امکان استفاده از @Inject همراه forwardRef در دو طرف ارجاع حلقوی رو می‌ده. باید از وابستگی به ترتیب ایجاد Instanceها در constructor خودداری کنیم.

**Example** در چرخه OrdersService و PaymentService، هر دو Dependency حلقوی رو با forwardRef تعریف می‌کنم. سپس برنامه رو Bootstrap و مسیر واقعی Checkout رو تست می‌کنم. در فرصت بعدی منطق هماهنگی رو به CheckoutService منتقل می‌کنم.

```ts
// In OrdersService:
constructor(
  @Inject(forwardRef(() => PaymentService))
  private readonly payments: PaymentService,
) {}
```

**Follow-up** تفاوت Provider cycle و Module cycle، forwardRef، عدم اتکاء به ترتیب constructor.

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

### 1656. How can ModuleRef help with circular dependencies?

ModuleRef چه کمکی به Circular Dependency در NestJS می‌کند؟

ModuleRef اجازه می‌ده در زمان مناسب یک Provider رو از Container دریافت کنیم، بدون اینکه هر دو طرف حتماً در Constructor به هم وابسته باشن. برای یک Provider ثابت از get و برای Scoped Provider از resolve با ContextId مناسبهفاده می‌کنم. چون این Dependency دیگه در Constructor واضح نیست، اون رو با دلیل محدود به موارد لازم می‌کنم.

**Example** یک Adapter قدیمی بعد از Initialize شدن Module به AuditService نیاز داره. به جای ساختن دستی AuditService، با ModuleRef.get به Provider موجود دسترسی می‌گیرم و ترتیب استفاده رو مدیریت می‌کنم.

```ts
// orders.module.ts
@Module({
  imports: [forwardRef(() => PaymentsModule)],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
```

**Follow-up** ModuleRef.get و resolve، onModuleInit، strict: false و Service Locator.

### 1657. Why can barrel files cause circular dependencies in NestJS?

چرا Barrel File مثل index.ts می‌تواند Circular Dependency ایجاد کند؟

Barrel File معمولاً چند Export رو از فایل‌های مختلف دوباره Export می‌کنه. اگر فایل داخلی یک Feature برای دسترسی به کلاس هم‌خانواده از index.ts همون Feature Import کنه، ممکنه چرخه Import در Runtime ساخته بشه و یک Token یا Module هنگام ارزیابی undefined باشه.

**Example** در OrdersController برای OrdersService از مسیر مستقیم './orders.service' استفاده می‌کنم، نه از Barrel File خود orders. نمودار Importها رو هم در بازبینی بررسی می‌کنم.

**Follow-up** Circular Import در JavaScript، import type، Module Resolution و Dependency metadata.

### 1658. How would you remove a circular dependency without forwardRef?

چطور Circular Dependency را بدون استفاده از forwardRef از معماری حذف کنیم؟

اول مسئولیت‌های دو طرف رو بررسی می‌کنم تا ببینم چرا هرکدوم به جزئیات دیگری نیاز دارن. معمولا یک Use Case هماهنگ‌کننده، یک Abstraction محدود یا ارتباط با Domain/Integration Event می‌تونه چرخه رو بشکنه. انتخاب به نیاز هم‌زمان یا ناهم‌زمان بودن عملیات بستگی داره.

**Example** CheckoutService مرحله پرداخت و ثبت سفارش رو هماهنگ می‌کنه. PaymentService مسئول پرداخت و OrdersService مسئول وضعیت سفارش باقی می‌مونن. برای اطلاع‌رسانی بعد از Commit هم می‌تونم Event منتشر کنم.

**Follow-up** Coupling، DIP، Mediator، Application Service و Outbox.

### 1659. How do IoC and Dependency Injection differ in NestJS?

تفاوت IoC و Dependency Injection در NestJS چیست؟

Inversion of Control یک مفهوم کلیه که در اون Framework یا Container کنترل ساخت اجزا و بخشی از اجرای برنامه رو برعهده می‌گیره. Dependency Injection یکی از روش‌های پیاده‌سازی IoC برای تأمین Dependencyهاست. Nest Container Object Graph رو می‌سازه و وابستگی‌ها رو بر اساس Token تأمین می‌کنه.

**Example** CheckoutService خودش PaymentService رو نمی‌سازه. Module تعریف می‌کنه کدوم Provider به کدوم Token وصل بشه و Nest اون Dependency رو در Constructor قرار می‌ده.

**Follow-up** IoC Container، DI، DIP و Composition Root.

### 1660. How would you apply Dependency Inversion in a NestJS module?

چطور Dependency Inversion را در Module نست رعایت کنیم؟

در DIP منطق High-level باید به Abstraction وابسته باشه و Infrastructure یک Implementation برای اون قرارداد ارائه بده. DI Container ارتباط Token و Concrete Provider رو در Composition Root برقرار می‌کنه. در TypeScript، Interface در Runtime حذف می‌شه، پس Nest برای resolve کردن Dependency به Token قابل اشاره مثل Symbol یا Abstract Class نیاز داره. این ساختار تغییر Gateway، کاهش Coupling و Testability رو بهتر مدیریت می‌کنه. Abstraction رو برای مرز واقعی تغییر تعریف می‌کنم؛ ساخت Interface برای هر کلاس ساده ممکنه فقط پیچیدگی اضافه کنه. برای Adapterها Contract Test و Integration Test هم لازم دارم تا جایگزینی Implementation رفتار تجاری رو بی‌صدا عوض نکنه.

**Example** یک Interface به نام PaymentGateway و Token برابر PAYMENT_GATEWAY تعریف می‌کنم. CheckoutService از @Inject(PAYMENT_GATEWAY) استفاده می‌کنه و PaymentsModule Implementation بانک واقعی یا Fake تست رو ثبت می‌کنه.

```ts
export const PAYMENT_GATEWAY = Symbol("PAYMENT_GATEWAY");
export interface PaymentGateway {
  pay(amount: number): Promise<string>;
}
@Injectable()
class CheckoutService {
  constructor(
    @Inject(PAYMENT_GATEWAY)
    private gateway: PaymentGateway,
  ) {}
}
// Module: providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatGateway }]
```

**Follow-up** فرق DI و DIP، Interface در Runtime، Provider Token و Hexagonal Architecture.

### 1661. What does @Inject() do and when do you need it in NestJS?

دکوراتور @Inject در NestJS چه کاری انجام می‌دهد و چه زمانی لازم است؟

@Inject به Container می‌گه برای پارامتر Constructor یا وابستگی مشخص از چه Tokenی استفاده کنه. اگر Dependency یک Class معمولی و Metadata قابل استفاده داشته باشه، Nest اغلب نوع کلاس رو از Metadata پیدا می‌کنه. وقتی Token سفارشی مثل Symbol یا String داریم باید اون رو صریح مشخص کنیم.

**Example** Constructor مربوط به CheckoutService با @Inject(PAYMENT_GATEWAY) private gateway: PaymentGateway تعریف می‌شه. Interface فقط قرارداد TypeScript هست و Symbol هویت Provider در Runtime رو مشخص می‌کنه.

**Follow-up** @Injectable، Custom Providers، Token identity و useExisting.

### 1662. What is the difference between useExisting and useClass in a singleton provider?

فرق useExisting و useClass در تعریف Singleton Provider چیست؟

در NestJS، useClass مشخص می‌کنه که DI Container برای یک Token از چه Class Implementationای استفاده کنه و Lifecycle اون رو مدیریت کنه. اگر یک Class رو با دو Token مستقل و useClass ثبت کنم، حتی در Scope پیش‌فرض Singleton، دو Instance جداگانه ایجاد می‌شه. در مقابل، useExisting یک Alias برای Provider ثبت‌شده ایجاد می‌کنه و هر دو Token به همون Instance دسترسی دارن. بنابراین اگر هدفم استفاده از یک Instance مشترک با چند Injection Token باشه، از useExisting استفاده می‌کنم.

**Example** فرض کن LoggerService رو ثبت کردم و می‌خوام از طریق Token دیگری به نام APP_LOGGER هم به همون Instance دسترسی داشته باشم. در این حالت فقط یک Instance از LoggerService داریم، اما اگر به‌جای useExisting از useClass استفاده کنم، دو Instance مستقل ایجاد می‌شه.

```typescript
providers: [
  LoggerService,
  {
    provide: "APP_LOGGER",
    useExisting: LoggerService,
  },
];
```

**Follow-up** Singleton محدود به Container registration، Token alias و Scope Transient.

### 1663. How does NestJS discover constructor dependencies at runtime?

NestJS چطور Dependencyهای Constructor را در Runtime تشخیص می‌دهد؟

در NestJS مکانیزم Dependency Injection براساس Reflection، Decorator Metadata و Provider Token کار می‌کنه. وقتی یک Class با دکوراتوری مثل @Injectable() یا @Controller() تعریف می‌شه و تنظیمات experimentalDecorators و emitDecoratorMetadata در TypeScript فعال باشن، کامپایلر علاوه بر تبدیل TypeScript به JavaScript، اطلاعات نوع پارامترهای Constructor رو تحت Metadataای به نام design:paramtypes در خروجی قرار می‌ده. در زمان Runtime، Nest با استفاده از کتابخانه reflect-metadata و متد Reflect.getMetadata() این اطلاعات رو می‌خونه و تشخیص می‌ده که Class به چه Dependencyهایی نیاز داره. سپس DI Container براساس Token هر Dependency، Provider مربوط به اون رو در Module فعلی یا Moduleهای Importشده‌ای که Provider رو Export کردن پیدا می‌کنه. اگر Provider وابستگی‌های دیگه‌ای داشته باشه، اون‌ها هم به‌صورت بازگشتی Resolve می‌شن و در نهایت Nest با توجه به Scope هر Provider، Instance موجود رو استفاده می‌کنه یا Instance جدیدی می‌سازه و به Constructor پاس می‌ده. در تزریق معمولی Classها، خود Reference کلاس به‌عنوان Injection Token استفاده می‌شه، نه نام کلاس یا نام پارامتر Constructor. اما Interface و Type Alias به‌خودی‌خود بعد از Compile هویت مستقلی در Runtime ندارن و Nest نمی‌تونه از روی اون‌ها Provider مناسب رو تشخیص بده. در این شرایط از @Inject() همراه با یک Token صریح مثل String، Symbol یا Class استفاده می‌کنم. این Token جایگزین Metadata استنباط‌شده برای پارامتر مربوطه می‌شه و Nest براساس اون Dependency رو Resolve می‌کنه. نکته مهم اینه که @Injectable() به‌تنهایی Provider رو در Container ثبت نمی‌کنه و Provider باید در ساختار Moduleها ثبت و در Context مصرف‌کننده قابل دسترس باشه.

**Example** فرض کن OrderService به PaymentService و OrderRepository وابسته باشه. TypeScript اطلاعات نوع این دو Dependency رو در Metadata کلاس OrderService قرار می‌ده. Nest هنگام ساخت OrderService این Metadata رو می‌خونه، Providerهای مربوطه رو Resolve می‌کنه و Instance اون‌ها رو به Constructor پاس می‌ده. اگر به‌جای PaymentService از یک Interface مثل PaymentGateway استفاده کنم، باید با @Inject و یک Token مشخص تعیین کنم چه Implementationای تزریق بشه.

**Follow-up** reflect-metadata، emitDecoratorMetadata، Token صریح و Type erasure.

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

### 1956. How do you use QueryRunner for manual transaction control in NestJS and TypeORM?

در NestJS و TypeORM برای کنترل دستی Commit، Rollback و Connection یک Transaction چگونه از QueryRunner استفاده می‌کنید؟

وقتی باید Lifecycle یک Transaction رو به‌صورت دستی کنترل کنم، از QueryRunner استفاده می‌کنم. QueryRunner از DataSource یک Connection مشخص می‌گیره و با startTransaction، commitTransaction و rollbackTransaction مرز عملیات رو کنترل می‌کنیم. تمام Queryها و Repositoryهای درگیر باید از runner.manager استفاده کنن تا روی همون Connection و Transaction اجرا بشن. در finally حتماً release انجام می‌دم تا Connection Leak ایجاد نشه. اگر کنترل دستی لازم نباشه، DataSource.transaction با Callback ساده‌تره و Commit/Rollback رو خودش مدیریت می‌کنه.

**Example** برای ثبت Order و OrderItemها اگر یک Insert شکست خورد، همه عملیات Rollback می‌شن. Transaction کوتاه می‌مونه و درخواست بانک یا Broker رو داخلش منتظر نمی‌ذارم. برای انتشار Event بعد از ثبت سفارش، Outbox در همون Commit ثبت می‌شه.

```ts
const runner = dataSource.createQueryRunner();
try {
  await runner.connect();
  await runner.startTransaction();
  await runner.manager.save(Order, order);
  await runner.manager.save(OrderItem, items);
  await runner.commitTransaction();
} catch (error) {
  if (runner.isTransactionActive) await runner.rollbackTransaction();
  throw error;
} finally {
  await runner.release();
}
```

**Follow-up** Transactional EntityManager، Isolation Level، Connection Pool، Deadlock/40001، Retry کامل Transaction و Outbox.

### 1957. How do you diagnose and eliminate N+1 queries in a NestJS API?

مشکل N+1 Query در NestJS و TypeORM چیست و چگونه آن را تشخیص می‌دهید و برطرف می‌کنید؟

N+1 وقتی رخ می‌ده که یک Query برای دریافت N رکورد اجرا کنم و بعد برای Relation هر رکورد یک Query جدا بزنم. مثلاً ۱۰۰ User و سفارش‌هاشون می‌تونه ۱۰۱ Query تولید کنه. Lazy Loading، Loop داخل Service و GraphQL Resolver از محل‌های رایج ایجادش هستن. Promise.all تعداد Queryها رو کم نمی‌کنه و حتی می‌تونه Connection Pool رو اشباع کنه. با Query Count در Trace/Log مشکل رو پیدا و بر اساس حجم داده از Join، Batch Query با IN، DataLoader وابسته به Request یا Projection استفاده می‌کنم. Join چند رابطه one-to-many ممکنه Row Multiplication و Hydration پرهزینه بسازه.

**Example** برای لیست ۲۰ User همراه Orders ابتدا Userهای همون Page رو می‌گیرم و بعد سفارش‌ها رو با یک Query بر اساس userIdهای همون صفحه می‌خونم. اگر فقط count سفارش رو لازم دارم، Aggregate Query می‌زنم و کل Relation رو Load نمی‌کنم.

```ts
const users = await userRepository.find({ take: 20, order: { id: "ASC" } });
const ids = users.map((user) => user.id);
const orders = ids.length
  ? await orderRepository.findBy({ userId: In(ids) })
  : [];
const byUser = new Map<number, Order[]>();
for (const order of orders) {
  const list = byUser.get(order.userId) ?? [];
  list.push(order);
  byUser.set(order.userId, list);
}
return users.map((user) => ({
  id: user.id,
  orders: byUser.get(user.id) ?? [],
}));
```

**Follow-up** leftJoinAndSelect، Lazy/Eager Loading، DataLoader، Row Multiplication، Pagination و EXPLAIN ANALYZE.

### 1958. How can Event Listener registration cause a memory leak in a long-lived NestJS service?

چطور ثبت مکرر Event Listener در یک سرویس طولانی‌عمر NestJS باعث Memory Leak می‌شود و چطور آن را رفع می‌کنید؟

وقتی Listener روی EventEmitter ثبت می‌شه، Emitter یک Reference به Function نگه می‌داره. اگر در هر Request یا Reconnect یک Callback جدید ثبت کنم و حذفش نکنم، Listenerهای قبلی زنده می‌مونن و Closure اون‌ها ممکنه به Request، User، Socket یا Buffer اشاره کنه. این هم Retention حافظه ایجاد می‌کنه و هم باعث می‌شه یک Event چند بار پردازش بشه. برای Listener دائمی Lifecycle ثبت و حذف رو مشخص می‌کنم و برای Listener موقت، همون Function Reference رو در finally با off آزاد می‌کنم. once هم اگر Event هیچ‌وقت نرسه نیازمند Deadline و Cleanup هست.

**Example** در Gateway WebSocket برای هر Socket یک Listener روی bus ثبت می‌کنم و هنگام Disconnect پاکش می‌کنم. تعداد listenerCount را بعد از تعداد ثابتی Connect/Disconnect و Heap Snapshotها رو بررسی می‌کنم. MaxListenersExceededWarning علامت احتمالی Retention هست و افزایش setMaxListeners مشکل اصلی رو رفع نمی‌کنه.

```ts
const listener = (data: Update) => processUpdate(data);
emitter.on("updated", listener);
try {
  await doWork();
} finally {
  emitter.off("updated", listener);
}
```

**Follow-up** Closure، Strong Reference، Retaining Path، onModuleDestroy، once، --trace-warnings و Timer Cleanup.

### 1959. How would you choose a modular monolith for a small NestJS product with coupled domains?

برای محصول NestJS با تیم کوچک و Domainهای وابسته، Modular Monolith یا Microservices را چطور انتخاب می‌کنید؟

در این شرایط معمولاً Modular Monolith نقطه شروع منطقیه چون تیم با یک Deployment و زیرساخت کمتر می‌تونه روی Domain و Product تمرکز کنه. Microservices امکان Scale و Release مستقل رو می‌دن، اما هزینه Network Failure، Observability، Distributed Consistency و عملیات سرویس‌ها رو به تیم تحمیل می‌کنن. Monolith رو با Moduleهای Cohesive، Public Contract کوچک، مالکیت داده و جهت وابستگی صریح طراحی می‌کنم. اگر Boundary هنوز مشخص نیست، جدا کردن زودهنگام سرویس می‌تونه Distributed Monolith بسازه. تصمیم استخراج سرویس رو براساس نیاز واقعی Scale، Deployment یا Isolation و توان تیم می‌گیرم.

**Example** OrdersModule، PaymentsModule و InventoryModule در یک NestJS App هستن. Orders فقط Contract رزرو موجودی و ثبت پرداخت رو مصرف می‌کنه و به Repository داخلی Inventory دست نمی‌زنه. CheckoutUseCase هماهنگی جریان رو انجام می‌ده. اگر گزارش‌گیری Workload مستقل سنگینی پیدا کرد، اون بخش رو با Contract و مالکیت مشخص جدا می‌کنم.

**Follow-up** DDD Bounded Context، Module imports/exports، Distributed Monolith، ADR، Strangler Pattern و Failure Isolation.

### 1960. How would you implement reliable asynchronous communication using NestJS and RabbitMQ?

برای ارتباط قابل‌اطمینان بین دو سرویس NestJS چرا از RabbitMQ استفاده می‌کنید و تفاوت آن با EventEmitter چیست؟

EventEmitter داخل همون Process برای اعلان Event به Listenerهای ثبت‌شده مناسبه و Delivery پایدار بعد از Restart فراهم نمی‌کنه. RabbitMQ پیام‌ها رو بین Processها و سرویس‌ها Route و Buffer می‌کنه و با تنظیمات مناسب می‌تونه Redelivery و Durability فراهم کنه. در Production از Durable Queue و Persistent Message، Publisher Confirm و کنترل پیام Unroutable استفاده می‌کنم. برای Consumer noAck:false، Prefetch متناسب، ACK بعد از Commit، Retry محدود و DLQ تعریف می‌کنم. Publisher Confirm یعنی Broker پیام رو طبق قرارداد پذیرفته، نه اینکه پردازش Business Logic Consumer تمام شده. Outbox و Idempotent Consumer مرز DB و Messaging رو هماهنگ می‌کنن.

**Example** OrderService پس از Commit رویداد OrderCreated رو از Outbox به RabbitMQ منتشر می‌کنه. InvoiceWorker حتی بعد از تمام شدن HTTP Request اون رو دریافت می‌کنه. اگر Worker قبل ACK از کار افتاد، پیام ممکنه دوباره تحویل داده بشه و اثر تجاری با messageId یکتا کنترل می‌شه.

```text
Order DB transaction → Outbox → Producer / Publisher Confirm
 → Exchange → Durable Queue → Consumer DB transaction → ACK
```

**Follow-up** @EventPattern، ClientProxy.emit، Quorum Queue، Publisher Confirm، noAck، prefetchCount، DLX/DLQ و Idempotency.

### 1961. How would you design JWT authentication and authorization in a NestJS API?

در NestJS امضای JWT چه چیزی را تضمین می‌کند، Payload رمزنگاری شده است و Refresh Token و Authorization چگونه مدیریت می‌شوند؟

JWT امضاشده معمولاً به شکل JWS شامل Header، Payload و Signature هست. اگر Algorithm و Key معتبر باشن، Signature به بررسی Integrity و Authenticity محتوای امضاشده کمک می‌کنه. Payload Base64URL فقط Encoding و قابل خوندنه؛ برای Confidentiality باید از راهکار جدا مثل JWE استفاده کرد و Secret غیرضروری داخل Token نمی‌ذارم. AuthGuard باید Allowlist الگوریتم، Signature، exp، nbf، iss، aud و نوع Token رو طبق قرارداد بررسی کنه. Authentication هویت رو مشخص می‌کنه و Authorization مجوز Action/Resource رو بررسی می‌کنه. Access Token معمولاً کوتاه‌عمره و Refresh Token می‌تونه opaque باشه؛ Rotation، Reuse Detection یا روش Sender-constrained و Revocation مناسب مهمن.

**Example** JwtAuthGuard هویت معتبر رو در request.user قرار می‌ده و Policy جدا بررسی می‌کنه آیا کاربر اجازه حذف سند Tenant خودش رو داره. Credential نامعتبر 401 و Identity فاقد مجوز معمولاً 403 می‌گیره. Refresh Endpoint توکن قبلی رو اتمیک Consume می‌کنه و Token جدید صادر می‌کنه.

```ts
@UseGuards(JwtAuthGuard, DocumentPolicyGuard)
@Delete(':id')
remove(@Param('id') id: string, @CurrentUser() user: Principal) {
  return this.documents.removeForPrincipal(id, user);
}
```

**Follow-up** JWS vs JWE، HS256/RS256، JWKS، Refresh Rotation، 401/403، Cookie/CSRF و Token Revocation.

### 1962. How would you investigate intermittent API timeouts with growing Pod memory and low CPU?

در Production یک NestJS API گاهی Timeout می‌دهد، CPU پایین است اما Memory Pod به‌مرور رشد می‌کند. چگونه Root Cause را پیدا می‌کنید؟

ابتدا Impact حادثه رو با p95/p99، Error Rate، RPS، Endpoint/Podهای متأثر و زمان Deploy مشخص می‌کنم و در صورت نیاز Mitigation کنترل‌شده مثل Rollback یا Load Shedding انجام می‌دم. بعد heapUsed بعد از GC، RSS، external و arrayBuffers را با Memory Container و OOMKilled مقایسه می‌کنم تا Retention JS رو از Buffer/Native Allocation و Fragmentation جدا کنم. CPU پایین می‌تونه به معنی انتظار I/O باشه، پس در Trace، DB Pool Wait، Lock، Slow Query، HTTP Timeout، In-flight Request، Retry، Queue Lag، Event Loop Delay و GC Pause رو بررسی می‌کنم. در Replica ایزوله با فضای کافی Heap Snapshot یا Allocation Profile می‌گیرم و Retaining Path رو دنبال می‌کنم. Fix رو با Soak Test و Workload یکسان و معیار پایداری Memory و Latency تأیید می‌کنم.

**Example** اگر heapUsed بعد GC ثابت بمونه ولی external و RSS همراه دانلودهای کند رشد کنن، مسیر Buffer/Stream و Backpressure رو بررسی می‌کنم. اگر Pool Wait بالا باشه، شاید Transaction باز یا Connection Leak باعث انباشته شدن Promiseهای در انتظار شده باشه. افزایش Memory Limit فقط موقتاً Impact رو کم می‌کنه؛ بعد Fix، Alert و Regression Test تعریف می‌کنم.

```js
const { rss, heapUsed, heapTotal, external, arrayBuffers } =
  process.memoryUsage();
console.log({ rss, heapUsed, heapTotal, external, arrayBuffers });
```

**Follow-up** Incident Triage، Retained Size، Heap Snapshot Overhead، Pool Exhaustion، Event Loop Utilization، Soak Test و Postmortem.

### 1963. How would you implement observability for NestJS microservices in production?

برای Observability سامانه Microservice با NestJS در Production چه Logging، Metrics و Distributed Tracing طراحی می‌کنید؟

سه Signal رو با Context مشترک طراحی می‌کنم. Logging ساختاریافته JSON مثل Pino با service، environment، requestId، traceId و errorCode برای جزئیات واقعه مناسبه؛ داده حساس رو Redact می‌کنم. Metrics با Prometheus و Grafana نرخ Request، Error و Duration بر اساس RED و همچنین CPU، RSS، Event Loop، Pool Wait و Queue Lag رو می‌سنجه. Distributed Trace با OpenTelemetry و Collector مثل Tempo/Jaeger مسیر HTTP، Query و Broker رو نشان می‌ده و Trace Context در Header یا Metadata پیام منتقل می‌شه. برای عملیات async بسته به رابطه واقعی از Parent/Child یا Span Link استفاده می‌کنم. SLI/SLO، Alert قابل اقدام، Sampling و Runbook هم بخشی از طراحی هستن.

**Example** وقتی Checkout کند شده، با p99 Endpoint مشکل رو پیدا می‌کنم و Trace نشون می‌ده Query فقط ۳۰ms بوده ولی Pool Wait ۷۰۰ms. traceId همون Request در Log برای دیدن Error Code استفاده می‌شه. userId و requestId رو Label Prometheus نمی‌کنم چون Cardinality رو بالا می‌برن.

```text
HTTP trace → Orders Service → DB pool wait → SQL span
                           → RabbitMQ publish → Consumer span / link
```

**Follow-up** RED/USE، W3C Trace Context، OpenTelemetry، Pino، Prometheus Histogram، High Cardinality، Error Budget و Sampling.

### 1964. How would you implement an idempotent RabbitMQ consumer after a database commit in NestJS?

در NestJS RabbitMQ اگر Consumer بعد از Commit و قبل از ACK متوقف شود، چگونه جلوی اجرای تکراری عملیات را می‌گیرید؟

در At-least-once Delivery ممکنه Business Transaction Commit شده باشه ولی Broker ACK نگرفته باشه و Message رو دوباره تحویل بده. Idempotent Consumer رو با الگوی Inbox یا Processed Messages پیاده می‌کنم. برای ترکیب consumer_name و message_id یک Unique Constraint دارم. در همان DB Transaction ابتدا تلاش می‌کنم با INSERT ON CONFLICT DO NOTHING RETURNING شناسه پیام رو ثبت کنم؛ اگر جدید بود Business Logic اجرا می‌شه و اگر تکراری بود عملیات اصلی تکرار نمی‌شه. بعد از Commit موفق ACK می‌دم. اگر Transaction Rollback شد طبق نوع Failure، Retry محدود یا DLQ طراحی می‌کنم. برای اثر خارجی مثل Charge، DB Transaction به‌تنهایی کافی نیست و Outbox یا Idempotency Provider و Reconciliation لازمن.

**Example** InvoiceConsumer پس از ثبت فاکتور Crash می‌کنه. تحویل مجدد پیام با همون messageId به رکورد Inbox برخورد می‌کنه، Transaction بدون ساخت فاکتور جدید Commit و پیام ACK می‌شه. Retention جدول Dedup باید با حداکثر Replay/Redelivery سازگار باشه.

```ts
// processed_messages: PRIMARY KEY (consumer_name, message_id)
await dataSource.transaction(async (manager) => {
  const inserted = await manager.query(
    `INSERT INTO processed_messages(consumer_name, message_id)
     VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING message_id`,
    ["invoice-consumer", event.id],
  );
  if (inserted.length) await createInvoice(manager, event);
});
context.getChannelRef().ack(context.getMessage());
```

**Follow-up** Manual ACK، Unique Constraint، At-least-once، Inbox/Outbox، Redelivery، Poison Message، Retry Budget و DLQ.

### 1965. How would you optimize a slow tenant document list endpoint in NestJS?

Endpoint لیست اسناد در NestJS با دیتابیس بزرگ کند شده. چطور Query، Index، Pagination و Serialization را بهینه می‌کنید؟

اول Latency رو به DB Pool Wait، Query Execution، Network، ORM Hydration و Serialization تفکیک می‌کنم. SQL واقعی و Parameterها رو با EXPLAIN ANALYZE/BUFFERS در محیط امن بررسی می‌کنم تا N+1، Scan غیرضروری، Sort یا برآورد اشتباه مشخص بشه. Index رو مطابق WHERE و ORDER BY می‌سازم. در لیست بزرگ Page Size سقف داره و برای صفحات عمیق از Keyset Pagination با ترتیب قطعی و DTO Projection استفاده می‌کنم. بعد Query Count، تعداد Row، p95/p99، Payload و DB Load رو دوباره می‌سنجم. Cache Tenant-aware یا Replica رو فقط بر اساس Freshness و Bottleneck واقعی بررسی می‌کنم.

**Example** لیست آخرین اسناد یک Tenant روی created_at و id نزولی مرتب می‌شه. Cursor شامل هر دو مقدار هست و tenantId از Context معتبر گرفته می‌شه. فیلدهای Blob/Text سنگین برای لیست Load نمی‌شن و شمارش دقیق همه رکوردها فقط در صورت نیاز انجام می‌شه.

```sql
CREATE INDEX idx_documents_tenant_date_id
ON documents (tenant_id, created_at DESC, id DESC);
SELECT id, title, created_at FROM documents
WHERE tenant_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC LIMIT $4;
```

**Follow-up** Composite Index، Cursor Validation، Keyset vs OFFSET، N+1، Read Replica Lag، Tenant-aware Cache و Query Projection؛ صفحه اول شرط Cursor نداره.

### 1966. How do you prevent cross-tenant data leakage in a NestJS multi-tenant application?

در یک سامانه Multi-tenant با NestJS چطور Tenant Isolation را در دیتابیس، Cache و Jobها تضمین می‌کنید؟

Tenant از Session یا Token معتبر و Membership فعلی تعیین می‌شه؛ header یا URL فقط می‌تونه انتخاب Tenant باشه و باید Authorization بشه. Context رو صریح یا با AsyncLocalStorage منتقل می‌کنم و تمام SELECT/UPDATE/DELETE/INSERTهای Tenant-owned و Policy سطح Resource باید اون رو رعایت کنن. برای Shared Schema در PostgreSQL، RLS با USING و WITH CHECK لایه دفاعی اضافه می‌ده؛ Role اجرایی نباید Owner، Superuser یا BYPASSRLS باشه و Tenant Context به شکل Transaction-local روی همون Connection تنظیم می‌شه. Unique/FKهای Tenant-aware، Cache Key، Queue Payload، Storage و Search هم باید Scope داشته باشن. نبود Context باید Fail-closed باشه.

**Example** سند با id و tenantId معتبر Query می‌شه و Policy دسترسی کاربر هم جدا بررسی می‌شه. Cache از کلید tenant:{tenantId}:document:{id} استفاده می‌کنه. با دو Tenant در E2E سناریوهای Read، Write، List، Export و Job رو بررسی می‌کنم تا کاربر Tenant A نتونه به سند B دسترسی پیدا کنه.

```sql
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_scope ON documents
USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);
-- In the same application transaction and connection:
-- SELECT set_config('app.tenant_id', $1, true);
```

**Follow-up** BOLA/IDOR، Row-Level Security، FORCE RLS، Membership، AsyncLocalStorage، Shared DB/Schema/DB-per-Tenant و Cross-tenant Test.

### 1967. How do you manage configuration and secrets in a production NestJS project?

در پروژه NestJS چگونه Database URL، JWT Secret، Timeout و تنظیمات Environment را مدیریت می‌کنید؟

Configuration رو از کد جدا و با ConfigModule/ConfigService به‌صورت مرکزی، Typed و Validateشده در اختیار Providerها می‌ذارم. مقادیر ضروری در Startup بررسی می‌شن تا برنامه با Config ناقص Ready نشه. با Joi یا Validator مناسب، Type، Range و قرارداد Environment رو کنترل می‌کنم؛ Custom Configuration Factory هم Validation خودش رو می‌خواد. برای Local از .env خارج Git و .env.example بدون Secret، و در Production از Secret Manager یا Kubernetes Secret همراه RBAC و Encryption at Rest مناسب استفاده می‌کنم. Secretها در Log/Health/Exception ظاهر نمی‌شن. Rotation، Reload/Rollout، Credentialهای مجزا هر Environment و Timeout Budget سراسری رو طراحی می‌کنم.

**Example** ConfigModule قبل از Bootstrap چک می‌کنه DATABASE_URL معتبر و HTTP_TIMEOUT_MS عدد مثبت در Range مجازه. TypeOrmModule.forRootAsync و useFactory از ConfigService استفاده می‌کنن. JWT متقارن نیاز به Key تصادفی متناسب با Algorithm داره و بررسی طول تنها sanity check هست؛ در مدل نامتقارن Private/Public Key یا JWKS جدا مدیریت می‌شه.

```ts
ConfigModule.forRoot({
  isGlobal: true,
  validationSchema: Joi.object({
    NODE_ENV: Joi.string()
      .valid("development", "test", "production")
      .required(),
    DATABASE_URL: Joi.string()
      .uri({ scheme: ["postgres", "postgresql"] })
      .required(),
    JWT_SECRET: Joi.string().min(32).required(),
    HTTP_TIMEOUT_MS: Joi.number().integer().positive().max(60000).default(5000),
  }),
});
```

**Follow-up** ConfigService.getOrThrow، forRootAsync، registerAs، Secret Rotation، Vault، ConfigMap، Fail-fast و Timeout Budget.

### 1990. What are the responsibilities of a module, controller and provider in NestJS?

Module، Controller و Provider در NestJS چه وظیفه‌ای دارند؟

Module اجزای مرتبط و وابستگی‌های آن‌ها را سازمان‌دهی می‌کند. Controller مسیرهای ورودی مانند HTTP را تعریف می‌کند. Provider یک وابستگی قابل تزریق مانند Service یا Repository است که Container نست آن را مدیریت می‌کند.

**Example** OrdersModule کنترلر و Providerهای سفارش را ثبت می‌کند، OrdersController درخواست HTTP را دریافت می‌کند و OrdersService Use Case را اجرا می‌کند.

**Follow-up** NestJS modules، controller، provider، service، dependency injection.

### 2022. How do you refactor boundaries in a large NestJS monorepo with an oversized CommonModule?

یک Monorepo دارای ۴۰ Module نست و CommonModule بسیار بزرگ است. مرزها را چطور اصلاح می‌کنی؟

قابلیت‌های کسب‌وکار، وابستگی‌ها و مالک هر ماژول را مشخص می‌کنم. زیرساخت عمومی را از قراردادهای دامنه جدا، Import و Export را محدود و چرخه‌ها را مرحله‌ای حذف می‌کنم. با Architecture Test و قرارداد سازگار از برگشت وابستگی‌های نامناسب جلوگیری می‌کنم. شروع از یک قابلیت و سنجش کاهش Coupling و زمان Build بهتر از بازطراحی یکباره است.

**Example** قرارداد Logger را در زیرساخت مشترک نگه می‌دارم و Serviceهای Order و Payment را از CommonModule خارج می‌کنم؛ Lint مرز Import را کنترل می‌کند.

**Follow-up** monorepo، CommonModule، module boundary، circular dependency، architecture test.

### 2023. How do you standardize NestJS bootstrap and observability across services?

چطور استاندارد مشترک راه‌اندازی و پایش NestJS برای تمام سرویس‌ها تعریف می‌کنی؟

قالب سبک برای Config اعتبارسنجی‌شده، Logging ساختاریافته، Trace Context، خطای پایدار، Health Check، خاموش‌شدن امن و محدودیت ورودی فراهم می‌کنم. خود سرویس مالک قواعد دامنه و SLO می‌ماند. نسخه‌بندی، آزمون سازگاری و مسیر ارتقای بستهٔ مشترک تعریف می‌کنم و میزان استفاده، هزینه و اثر آن بر حادثه‌های واقعی را می‌سنجم.

**Example** یک بسته Setup سبک برای Config، Trace ID، Validation، Health Check و Shutdown ارائه می‌کنم و آن را با چند سرویس پایلوت آزمایش می‌کنم.

**Follow-up** NestJS bootstrap، observability، configuration، graceful shutdown، platform.

### 2024. Should all NestJS teams use exactly the same Clean Architecture layers?

آیا بهتر است تمام تیم‌ها به یک ساختار دقیق Clean Architecture در NestJS ملزم شوند؟

خیر؛ جهت وابستگی و مالکیت دامنه ارزشمند است ولی تعداد لایه و Interface باید متناسب با پیچیدگی باشد. قواعد مشترک روی مرزهای پرریسک، جداسازی Transport از منطق و قابلیت تست متمرکز می‌شوند. سرویس CRUD ساده نباید مجبور به ایجاد لایه‌های بدون ارزش شود. موارد استثنا و نتیجهٔ معماری با شواهد بررسی می‌شوند.

**Example** برای سرویس CRUD ساده Controller و Application Service کافی است؛ برای پرداخت پیچیده Domain و Portهای مستقل را جدا می‌کنم.

**Follow-up** Clean Architecture، design trade off، overengineering، NestJS، domain.

### 2047. How do NestJS request lifecycle components contribute to performance overhead?

در NestJS چه عواملی ممکن است overhead درخواست را افزایش دهند؟ نقش middleware، guard، interceptor، pipe، exception filter و serialization را در مسیر request تحلیل کنید.

هر لایه می‌تواند هزینه CPU، تخصیص حافظه یا I/O اضافه کند. Middleware برای کار مشترک سبک، Guard برای authorization قبل از handler، Interceptor برای زمان‌سنجی و transform و Pipe برای validation ورودی استفاده می‌شود. Exception Filter روی مسیر خطا اثر دارد. Serialization اشیای بزرگ، Request Scope، reflection پرهزینه، logging همگام و فراخوانی تکراری DB یا سرویس خارجی منابع را درگیر می‌کنند. با Trace، CPU Profile، Event Loop Delay و تست بار مقایسه‌ای هزینه هر مرحله را اندازه می‌گیرم و Validation و Authorization ضروری را حفظ می‌کنم. Cache معتبر، Singleton مناسب، DTO کوچک و حذف کار تکراری می‌تواند مفید باشد.

**Example** اگر Guard برای هر Request سه Query مجزا اجرا کند، Trace هزینه آن را جدا نشان می‌دهد. Lookup مجوز را دسته‌بندی و با Cache کوتاه‌عمر قابل ابطال بهینه می‌کنم.

**Follow-up** NestJS request lifecycle، overhead، guard، interceptor، pipe، serialization.

### 2060. How do you build a reusable NestJS dynamic module with custom providers?

چگونه یک Dynamic Module قابل استفاده مجدد با Custom Provider در NestJS طراحی می‌کنید؟

یک Module با متد register یا registerAsync تعریف می‌کنم که DynamicModule شامل providers، imports و exports را برگرداند. گزینه‌ها با Injection Token مستقل و Factory Provider ثبت می‌شوند تا Service از Config صریح و تست‌پذیر استفاده کند. برای انواع Provider از useValue، useFactory یا useExisting متناسب با Lifecycle استفاده می‌کنم. Tokenهای لازم را Export می‌کنم و جزئیات داخلی را پنهان نگه می‌دارم. اگر چند تنظیم متفاوت لازم باشد، نام یا Token هر Registration را جدا می‌کنم و از Global Module بدون نیاز اجتناب می‌کنم. در TestingModule نیز همان Token را Override می‌کنم.

**Example** StorageModule.registerAsync با ConfigService، Client مناسب S3 را در Provider با Token STORAGE_CLIENT می‌سازد. سایر Moduleها فقط StorageService صادرشده را Inject می‌کنند.

**Follow-up** DynamicModule، registerAsync، custom provider، injection token، module exports.

### 2061. How do you implement a reusable dynamic ACL guard using NestJS metadata?

چگونه با Custom Decorator، Reflector و Guard، سیستم ACL پویا و قابل استفاده در چند سرویس NestJS طراحی می‌کنید؟

Decorator مثل RequirePermission فقط Metadata عملیات موردنیاز را با SetMetadata ثبت می‌کند. Guard با Reflector و ExecutionContext Metadata کلاس و Handler را می‌خواند و Principal احراز هویت‌شده را دریافت می‌کند. سپس Policy Service با tenantId، resourceId و action مجوز ACL/RBAC/ABAC را بررسی می‌کند. پیش‌فرض Deny و کنترل مالکیت Resource در Query یا Service دامنه ضروری است. Policy Cache باید نسخه و امکان ابطال داشته باشد. قرارداد Permission را مشترک نگه می‌دارم ولی مالکیت داده و اجرای قید Tenant در سرویس دامنه باقی می‌ماند.

**Example** @RequirePermission('order:read') روی Route ثبت می‌شود و Guard پس از خواندن Metadata، مجوز خواندن همان Order و Tenant را از PolicyService بررسی می‌کند.

**Follow-up** ACL، Reflector، Guard، custom decorator، RBAC، permission policy.

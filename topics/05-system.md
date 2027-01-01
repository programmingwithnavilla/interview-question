# System Design

## 065. How do you start a system design interview and estimate capacity? ★

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

> اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تونه منتظر بماند. بعد مسیر یک خواندن و یک نوشتن رو می‌کشم. از روی همین دو مسیر می‌شه فهمید کجا به Index، کش، صف یا نمونهٔ بیشتر نیاز داریم.

فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

**Follow-up questions** #488 چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟ · #489 نرخ خواندن را چطور حساب کنیم؟

**کلیدواژه‌ها** system design estimation ظرفیت تخمین throughput rps qps concurrency طراحی سامانه

## 066. How would you design a highly available order service? ★

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

> در Vertical Scaling منابع سخت‌افزاری یک ماشین رو افزایش می‌دم، مثلاً CPU، RAM یا ظرفیت Disk رو بیشتر می‌کنم تا همون ماشین توان پردازش بالاتری داشته باشه. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و به‌تنهایی مشکل Single Point of Failure رو حل نمی‌کنه.در Horizontal Scaling به‌جای قوی‌تر کردن یک ماشین، تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. این روش ظرفیت پردازش و در صورت طراحی مناسب، Availability رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.در Replication نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن. معمولاً از Read Replica برای توزیع بار خواندن و از Replicaها برای High Availability و Failover استفاده می‌کنم. البته در Asynchronous Replication باید Replication Lag و احتمال خواندن داده قدیمی رو در نظر بگیرم. در معماری Primary-Replica معمولی، ظرفیت نوشتن مستقیماً افزایش پیدا نمی‌کنه.در Sharding داده‌ها براساس یک Shard Key بین چند دیتابیس مستقل تقسیم می‌شن و هر Shard بخشی از کل داده‌ها رو نگهداری می‌کنه. هدف افزایش ظرفیت ذخیره‌سازی و توزیع بار Read و Write هست. چالش اصلی انتخاب Shard Key مناسب، جلوگیری از Hot Shard و مدیریت Cross-Shard Query و Distributed Transaction هست.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up** SLA/SLO، RTO/RPO، Failure Domain، Quorum و Failover.

**کلیدواژه‌ها** HA high availability دسترس پذیری بالا failover replica redundancy SPOF های اویلیبیلیتی

## 067. How do vertical scaling, horizontal scaling, replication and sharding differ? ★

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

> **Vertical Scaling:** منابع سخت‌افزاری یک ماشین مثل CPU و RAM رو افزایش می‌دم. پیاده‌سازی ساده‌تری داره، اما محدودیت سخت‌افزاری داره و مشکل Single Point of Failure رو حل نمی‌کنه.
>
> **Horizontal Scaling:** تعداد Nodeها یا Instanceها رو افزایش می‌دم و بار رو بین اون‌ها توزیع می‌کنم. ظرفیت پردازش رو افزایش می‌ده، اما مدیریت سیستم توزیع‌شده پیچیده‌تر می‌شه.
>
> **Replication:** نسخه‌هایی از داده‌های یک دیتابیس روی Nodeهای دیگه نگهداری می‌شن تا Read Scalability، High Availability و Failover فراهم بشه. در Asynchronous Replication باید Replication Lag رو در نظر بگیرم.
>
> **Sharding:** داده‌ها براساس یک Shard Key بین چند دیتابیس تقسیم می‌شن تا ظرفیت ذخیره‌سازی و بار Read و Write توزیع بشه. چالش اصلی انتخاب Shard Key، جلوگیری از Hot Shard و مدیریت Cross-Shard Transaction هست.
>
> **Difference:** در Vertical Scaling منابع ماشین رو افزایش می‌دم، در Horizontal Scaling تعداد ماشین‌ها رو بیشتر می‌کنم، در Replication داده‌ها رو تکثیر می‌کنم و در Sharding داده‌ها رو تقسیم می‌کنم.

**Example** فرض کن یک فروشگاه آنلاین داریم که ۹۵٪ درخواست‌های دیتابیس مربوط به خواندن محصولات هست. ابتدا Query Plan، Indexها و Cache رو بررسی می‌کنم و در صورت نیاز Read Replica اضافه می‌کنم. اما اگر Bottleneck مربوط به حجم داده یا Write Throughput باشه، Sharding رو بررسی می‌کنم. در انتخاب Shard Key هم به الگوی واقعی بار توجه می‌کنم، چون مثلاً Sharding براساس tenantId لزوماً فشار یک Tenant پرترافیک رو بین چند Shard توزیع نمی‌کنه.

**Follow-up questions** #077 توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟ · #065 در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

**کلیدواژه‌ها** scale up out horizontal vertical scalability replication scaling مقیاس پذیری رپلیکا شارد

## 068. How would you sell 100 tickets under 10,000 concurrent requests? ★

فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.

> مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت رو در یک تراکنش انجام می‌دم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو رو عوض کند.

اگر پرداخت بعد از انقضا رسید، وضعیت رو خودکار به sold تغییر نمی‌دم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شه.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

**Follow-up questions** #520 کدام قانون باید همیشه در دفتر مالی برقرار باشد؟ · #521 چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

**کلیدواژه‌ها** flash sale ticket booking oversell concurrency رزرو بلیت خرید همزمان ظرفیت

## 069. How would you design a URL shortener at scale? ★

یک URL Shortener در مقیاس بالا طراحی کنید.

> برای هر لینک شناسهٔ یکتا می‌سازم و نمایش Base62 آن رو به عنوان کد کوتاه می‌دم. موقع باز کردن لینک، اول کش و بعد جدول نگاشت رو می‌خوانم. اگر مقصد قابل تغییر باشه redirect موقت می‌دم. آمار کلیک رو جدا ثبت می‌کنم تا باز شدن لینک معطل نماند.

با ۱ میلیون لینک روزانه، در ۵ سال حدود ۱٫۸۲۵ میلیارد لینک داریم. فضای ۶ رقم Base62 حدود ۵۶٫۸ میلیارد است. این ظرفیت مانع تصادم کد تصادفی نمی‌شه و Unique Constraint لازم است. شمارش کلیک رو غیرهم‌زمان و مقصد رو از نظر سوءاستفاده کنترل می‌کنم.

**Follow-up questions** #525 Fan-out on Write در Feed چیست؟ · #526 Fan-out on Read چیست؟

**کلیدواژه‌ها** کوتاه کننده لینک short url base62 redirect 301 302 design

## 070. How would you build a distributed rate limiter? ★

Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟

> اگر روی هر Pod جدا سقف بگذارم، سهمیهٔ کاربر با تعداد Podها تغییر می‌کنه. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشه. اگر توکن نداشت 429 و زمان انتظار می‌دم.

با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکنه چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت رو محدود و برای خواندن عمومی سقف محلی موقت می‌ذارم.

**Follow-up questions** #550 چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟ · #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

**کلیدواژه‌ها** token bucket sliding window leaky bucket fixed window ریت لیمیت محدودیت نرخ 429

## 071. Why might an order disappear immediately after a successful write?

کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟

> اول نگاه می‌کنم نوشتن و خواندن از کدام دیتابیس بوده. ممکنه سفارش روی primary ثبت شده ولی replica هنوز به آن نرسیده باشه. برای نمایش بلافاصله بعد از خرید از primary می‌خوانم یا صبر می‌کنم تا replica به نسخهٔ ثبت‌شده برسد.

نمونهٔ مستند GitHub از رخداد نوامبر ۲۰۲۰ نشان می‌ده عقب‌ماندگی MySQL و افزایش Queryها باعث شد بخشی از درخواست‌های توکن GitHub App روی دادهٔ قدیمی شکست بخورد. سناریوی سفارش کاربرد همین درس است. retry بدون سقف بار رو بیشتر می‌کنه.

**Follow-up questions** #518 چه زمانی Last Write Wins خطرناک است؟ · #519 چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

**کلیدواژه‌ها** read after write read your writes stale replication lag eventual consistency تاخیر رپلیکا

## 072. How does CAP apply during a network partition?

CAP را با قطع ارتباط دو ناحیه توضیح دهید.

> وقتی ارتباط دو ناحیه قطع می‌شه، اگر هر دو آخرین صندلی رو بفروشند دیگر نمی‌تونیم یک وضعیت سازگار داشته باشیم. برای رزرو فقط سمت دارای حق نوشتن رو فعال نگه می‌دارم. برای شمارندهٔ لایک می‌شه هر دو سمت رو باز گذاشت و بعداً تغییرات رو ادغام کرد.

برای آخرین صندلی فقط سمت دارای حق نوشتن رزرو قطعی می‌ده. برای شمارندهٔ پسند هر دو سمت می‌تونن تغییر رو بپذیرند و بعد ادغام کنند. availability در CAP با درصد uptime یکسان نیست.

**Follow-up questions** #071 کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟ · #515 Read Your Writes چیست؟

**کلیدواژه‌ها** consistency availability partition tolerance CP AP سازگاری نهایی strong

## 073. How do RTO, RPO, SLO and SLA differ?

فرق RTO و RPO و SLO و SLA چیست؟

> RTO مشخص می‌کنه بعد از یک اختلال، حداکثر در چه مدت‌زمانی باید سرویس رو بازیابی کنیم. RPO مشخص می‌کنه از دست رفتن داده‌های چه بازه زمانی قابل‌قبوله. SLI شاخصی هست که برای اندازه‌گیری کیفیت سرویس استفاده می‌کنیم، مثل Availability یا Latency. SLO هدف تیم برای اون شاخص در یک بازه زمانی مشخصه و SLA تعهد رسمی به مشتری هست که نقض اون ممکنه پیامد قراردادی یا مالی داشته باشه. معمولاً SLO رو سخت‌گیرانه‌تر از SLA تعیین می‌کنم تا قبل از نقض تعهد مشتری فرصت اصلاح داشته باشیم.

**Example** فرض کن RTO یک سرویس ۳۰ دقیقه و RPO اون ۵ دقیقه باشه. یعنی باید سرویس رو حداکثر ظرف ۳۰ دقیقه بازیابی کنیم و حداکثر از دست رفتن داده‌های ۵ دقیقه اخیر قابل‌قبوله. درصد درخواست‌های موفق رو به‌عنوان SLI اندازه می‌گیریم، هدف ماهانه ۹۹.۹۵٪ رو به‌عنوان SLO تعیین می‌کنیم و ۹۹.۹٪ رو به‌عنوان SLA به مشتری تعهد می‌دیم.

**Follow-up questions** #066 چطور High Availability برای سرویس سفارش طراحی می‌کنید؟ · #495 آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

**کلیدواژه‌ها** disaster recovery backup بازیابی بحران 99.9 SLI error budget

## 074. How would you design an email, SMS and push notification service?

یک سیستم اعلان ایمیل، پیامک و پوش طراحی کنید.

> با ثبت رویداد، برای هر گیرنده و هر کانال یک کار مستقل می‌سازم. اگر سرویس پیامک قطع شد، ارسال ایمیل باید ادامه پیدا کند. کلید ترکیبی رویداد، گیرنده و کانال جلوی ایجاد دو کار یکسان رو می‌گیره. Outbox تغییر دامنه را پایدار منتشر می‌کند؛ Router براساس ترجیح کاربر و Template، Jobهای مستقل ایجاد می‌کند. برای هر Provider از Pool محدود، Retry و DLQ جدا، Callback وضعیت و Idempotency Key استفاده می‌کنم.

**Example** اگر پیامک قطع شد ایمیل نباید معطل بماند. برای timeout ارسال از شناسهٔ ارائه‌دهنده نتیجه رو تطبیق می‌دم. پیام رمز یک‌بارمصرف منقضی رو دوباره نمی‌فرستم. نرخ تحویل و سن صف رو به تفکیک کانال می‌سنجم.

**Follow-up questions** #075 یک چت با ۱۰۰هزار اتصال هم‌زمان طراحی کنید. · #545 چطور راننده‌های نزدیک را ایندکس کنیم؟

**کلیدواژه‌ها** notification service fan out sms ایمیل نوتیفیکیشن

## 075. How would you design chat for 100,000 concurrent connections?

یک چت با ۱۰۰هزار اتصال هم‌زمان طراحی کنید.

> اتصال‌ها بین چند Gateway تقسیم می‌شن. پیام رو با شمارهٔ ترتیبی داخل همان گفتگو ذخیره می‌کنم و بعد به Gateway گیرنده می‌رسانم. اگر گیرنده آفلاین بود، موقع برگشت از روی آخرین شمارهٔ دریافتی ادامه می‌ده.

اگر هر Gateway در تست با heartbeat و اندازهٔ پیام واقعی ۱۰هزار اتصال رو تحمل کند، ۱۰ حداقل خام است. برای خرابی و طوفان reconnect حاشیه ظرفیت و jitter لازم دارم. برای گروه بزرگ می‌شه به‌جای کپی برای هر عضو، تاریخچهٔ مشترک و cursor داشت.

**Follow-up questions** #074 یک سیستم اعلان ایمیل، پیامک و پوش طراحی کنید. · #545 چطور راننده‌های نزدیک را ایندکس کنیم؟

**کلیدواژه‌ها** chat design websocket presence message history آنلاین پیام رسان

## 076. How do you prevent cascading failures from a slow dependency?

اگر یک سرویس پایین‌دستی کند شود چطور جلوی خرابی زنجیره‌ای را می‌گیرید؟

> نمی‌ذارم کندی یک سرویس تمام اتصال‌ها رو مصرف کند. برای هر وابستگی مهلت و سقف هم‌زمانی جدا می‌ذارم. اگر خطا ادامه داشت با circuit breaker موقتاً تماس رو قطع و بعد با چند درخواست محدود وضعیت رو امتحان می‌کنم.

برای صفحهٔ کالا پیشنهادهای شخصی رو می‌شه حذف کرد اما قیمت نامعتبر رو قطعی نشان نمی‌دم. سه لایه با سه تلاش در هر لایه ممکنه ۲۷ درخواست به مقصد بفرستند. retry رو در یک نقطه با بودجه محدود می‌کنم.

**Follow-up questions** #563 چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟ · #560 وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟

**کلیدواژه‌ها** timeout retry circuit breaker bulkhead graceful degradation cascading failure تاب آوری

## 077. How do L4 and L7 load balancing differ?

توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟

> در L4 Load Balancing تصمیم‌گیری در سطح Transport Layer و براساس اطلاعاتی مثل IP، Port و Protocol (TCP/UDP) انجام می‌شه، بدون اینکه محتوای درخواست بررسی بشه. در مقابل، L7 Load Balancing در سطح Application Layer عمل می‌کنه و می‌تونه براساس HTTP Path، Header، Host یا Cookie درخواست‌ها رو به سرویس مناسب هدایت کنه. L4 معمولاً سربار پردازشی کمتری داره، اما L7 انعطاف بیشتری برای Routing و مدیریت ترافیک فراهم می‌کنه. انتخاب الگوریتم Load Balancing هم به الگوی بار بستگی داره؛ برای درخواست‌هایی با هزینه پردازشی مشابه از Round Robin و برای اتصال‌هایی با مدت‌زمان متفاوت از Least Connections استفاده می‌کنم.

**Example** فرض کن یک سیستم Microservices داریم. با L7 Load Balancer می‌تونم درخواست‌های /orders رو به Order Service و /payments رو به Payment Service هدایت کنم. اما برای توزیع اتصال‌های TCP دیتابیس بین Nodeهای مناسب، می‌تونم از L4 Load Balancer استفاده کنم، بدون اینکه محتوای Queryها بررسی بشه.

**Follow-up questions** #067 فرق Scaling عمودی، افقی، Replica و Sharding چیست؟ · #065 در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

**کلیدواژه‌ها** load balancer round robin least connections consistent hashing لود بالانسر

## 488. Capacity estimation — What concurrency should you expect?

**Scenario** در پیک ۶۰۰۰ درخواست در ثانیه با متوسط ۲۵۰ms، سهم خواندن ۹۰٪ و پاسخ متوسط ۲۰KB است.

چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟

> برای تخمین تعداد درخواست‌های هم‌زمان از Little’s Law استفاده می‌کنم که براساس اون، تعداد متوسط درخواست‌های در حال پردازش یا انتظار برابر با Throughput ضربدر Average Response Time هست. اگر سیستم ۶۰۰۰ درخواست در ثانیه دریافت کنه و میانگین Response Time برابر ۲۵۰ میلی‌ثانیه باشه، در حالت پایدار حدود ۱۵۰۰ درخواست هم‌زمان در سیستم داریم. البته برای Capacity Planning، علاوه بر این میانگین، Peak Traffic و Tail Latency رو هم در نظر می‌گیرم.

**Follow-up questions** #489 نرخ خواندن را چطور حساب کنیم؟ · #490 چه میزان پهنای باند خروجی نیاز داریم؟

## 489. Capacity estimation — What is the read rate?

نرخ خواندن را چطور حساب کنیم؟

> اگر سیستم ۶۰۰۰ درخواست در ثانیه داشته باشه و نسبت Read به Write برابر ۹۰ به ۱۰ باشه، انتظار دارم ۵۴۰۰ درخواست Read و ۶۰۰ درخواست Write در ثانیه داشته باشم. از این اعداد برای Capacity Planning و طراحی Load Test متناسب با الگوی واقعی ترافیک استفاده می‌کنم، چون هزینه پردازش و Bottleneck مسیرهای Read و Write لزوماً یکسان نیست.

**Follow-up questions** #488 چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟ · #490 چه میزان پهنای باند خروجی نیاز داریم؟

## 490. Capacity estimation — How much outbound bandwidth is needed?

چه میزان پهنای باند خروجی نیاز داریم؟

> برای تخمین Outbound Bandwidth، تعداد درخواست‌ها در ثانیه رو در میانگین حجم Response ضرب می‌کنم. اگر ۶۰۰۰ درخواست در ثانیه داشته باشیم و میانگین حجم پاسخ ۲۰ KB باشه، حدود ۱۲۰ MB/s یا ۹۶۰ Mbps پهنای باند خروجی نیاز داریم. برای Capacity Planning، سربار پروتکل‌های شبکه، تأثیر Compression، Peak Traffic و ظرفیت رزرو (Headroom) رو هم در نظر می‌گیرم.

```bash
Calculation
- 6000 × 20 KB = 120 MB/s
- 120 × 8 = 960 Mbps
نکته: با توجه به سربار شبکه و نوسانات ترافیک، ظرفیت ۱ Gbps بدون فشرده‌سازی احتمالاً کافی نیست و باید ظرفیت بیشتری در نظر بگیرم.

```

**Follow-up questions** #489 نرخ خواندن را چطور حساب کنیم؟ · #491 چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟

## 491. Capacity estimation — How many 500 RPS instances are necessary?

چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟

> اگر Peak Traffic برابر ۶۰۰۰ RPS باشه و هر Instance ظرفیت پردازش ۵۰۰ RPS رو داشته باشه، حداقل به ۱۲ Instance نیاز دارم. اما این تعداد هیچ ظرفیت اضافه‌ای برای خرابی یا افزایش ترافیک نداره. برای تحمل خرابی یک Instance در زمان پیک، حداقل ۱۳ Instance در نظر می‌گیرم. در محیط Production براساس Load Test، Target Utilization و Headroom تعداد مناسب Instanceها رو تعیین می‌کنم تا سرویس دائماً در حداکثر ظرفیت کار نکنه.

**Follow-up questions** #490 چه میزان پهنای باند خروجی نیاز داریم؟ · #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

## 492. Capacity estimation — What if a cache absorbs 80 percent of reads?

اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

> ۱۰۸۰ خواندن در ثانیه به مبدأ می‌رسد. از ظرفیت نوشتن چیزی کم نشده است. ظرفیت مبدأ برابر readRPS×(1−hitRatio) است و Writeها مستقل باید در مدل ظرفیت بمانند. هنگام Cold Cache یا افت Hit، بار خواندن می‌تواند چند برابر شود و Headroom مهم است.

**Example** 5400 خواندن با Hit=80%، 1080 Read/s روی DB ایجاد می‌کند.

**Follow-up questions** #491 چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟ · #493 آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟

## 493. Capacity estimation — Can p99 replace the mean in Little's law?

آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟

> خیر. در Little’s Law باید از Average Response Time و میانگین Throughput در شرایط پایدار استفاده کنم تا Average Concurrency به دست بیاد. استفاده از p99 به‌جای میانگین، نتیجه معتبری برای محاسبه تعداد متوسط درخواست‌های هم‌زمان نمی‌ده. از p99 به‌صورت جداگانه برای ارزیابی Tail Latency، بررسی SLO و شناسایی Bottleneckهای سیستم استفاده می‌کنم.

**Follow-up questions** #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟ · #494 چطور جهش ناگهانی ترافیک را تست کنیم؟

## 494. Capacity estimation — How do you test a traffic burst?

چطور جهش ناگهانی ترافیک را تست کنیم؟

> برای بررسی رفتار سیستم در برابر افزایش ناگهانی ترافیک، از Spike Test استفاده می‌کنم. ابتدا سیستم رو تحت بار عادی به وضعیت پایدار می‌رسونم، سپس نرخ درخواست‌ها رو به‌صورت ناگهانی تا Peak Traffic یا بالاتر افزایش می‌دم. در طول تست، Response Time، Error Rate، CPU، Memory، Queue Depth، Connection Pool و رفتار Auto Scaling رو مانیتور می‌کنم. بعد از کاهش ترافیک هم Recovery Time و تخلیه Backlog رو بررسی می‌کنم تا مطمئن بشم سیستم بدون مداخله دستی به وضعیت پایدار برمی‌گرده.

**Example** فرض کن بار عادی سیستم ۱۰۰۰ RPS هست. با ابزاری مثل k6 ترافیک رو ناگهان به ۶۰۰۰ RPS افزایش می‌دم و بعد از دو دقیقه به بار عادی برمی‌گردونم. بررسی می‌کنم Auto Scaling چقدر سریع واکنش نشون می‌ده، آیا سیستم دچار Cascading Failure می‌شه و چقدر زمان می‌بره تا Latency و Queue Depth به وضعیت عادی برگردن.

**Follow-up questions** #493 آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟ · #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

## 495. Multi-zone reliability — Can the fleet survive one zone loss?

**Scenario** سه ناحیه هر کدام ۴ نمونه با ظرفیت ۲۰۰ درخواست در ثانیه دارند. پیک ۱۸۰۰ است.

آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

> خیر. برای بررسی Multi-zone Reliability فقط ظرفیت کل سیستم رو در شرایط عادی در نظر نمی‌گیرم، بلکه ظرفیت باقی‌مانده بعد از خرابی یک Availability Zone رو هم محاسبه می‌کنم. با از دست رفتن یک Zone، فقط ۸ Instance باقی می‌مونه که هرکدوم ظرفیت ۲۰۰ RPS دارن. بنابراین ظرفیت باقی‌مانده ۱۶۰۰ RPS هست، در حالی که Peak Traffic برابر ۱۸۰۰ RPS هست. یعنی سیستم ۲۰۰ RPS کمبود ظرفیت داره و نمی‌تونه بدون افت کیفیت سرویس، خرابی کامل یک Zone رو تحمل کنه.

**Example** اگر ۳ Availability Zone داشته باشم، به‌جای ۴ Instance در هر Zone، حداقل ۵ Instance قرار می‌دم. در این حالت با خرابی یک Zone، تعداد ۱۰ Instance با ظرفیت مجموع ۲۰۰۰ RPS باقی می‌مونه که می‌تونه پیک ۱۸۰۰ RPS رو پوشش بده. البته برای Production باید Headroom مناسب رو هم در نظر بگیرم.

**Follow-up questions** #496 چند Replica یکسان در هر Zone کافی است؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 496. Multi-zone reliability — How many equal replicas per zone suffice?

چند Replica یکسان در هر Zone کافی است؟

> برای تحمل خرابی یک Availability Zone از مجموع سه Zone، حداقل ۵ Instance در هر Zone در نظر می‌گیرم. در صورت خرابی یک Zone، تعداد ۱۰ Instance با ظرفیت مجموع ۲۰۰۰ RPS باقی می‌مونه که می‌تونه Peak Traffic برابر ۱۸۰۰ RPS رو پوشش بده. البته در Production برای جلوگیری از فعالیت دائمی نزدیک حداکثر ظرفیت، Headroom بیشتری در نظر می‌گیرم.

**Follow-up questions** #495 آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 497. Multi-zone reliability — Why use anti-affinity?

Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

> قرارگرفتن همهٔ نسخه‌ها روی یک میزبان باعث خرابی مشترک می‌شه. Anti-affinity یا Topology Spread توزیع Replicaها را بین Node/Zoneهای مستقل تحمیل یا ترجیح می‌دهد. ظرفیت و وابستگی مشترک را هم باید بررسی کرد؛ صرف تعداد Pod کافی نیست.

**Example** سه Pod در سه Failure Domain قرار می‌گیرند تا خرابی یک میزبان همه APIها را متوقف نکند.

**Follow-up questions** #496 چند Replica یکسان در هر Zone کافی است؟ · #498 چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟

## 498. Multi-zone reliability — Why is multi-zone compute insufficient?

چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟

> High Availability باید برای کل مسیر Request طراحی بشه. قرار دادن چند Instance از یک Stateless API در Zoneهای مستقل باعث می‌شه Load Balancer بعد از خرابی یک Zone ترافیک رو به Instanceهای سالم هدایت کنه. اما اگر Database، Message Broker، Session Store، شبکه یا سرویس Authentication همچنان به یک Zone یا Instance وابسته باشه، آن Dependency می‌تونه کل سیستم رو از دسترس خارج کنه. برای هر جزء وضعیت State، Replication، Failure Domain و Failover رو مشخص می‌کنم، ظرفیت باقی‌مانده بعد از دست رفتن یک Zone رو با بار واقعی و SLO می‌سنجم و مقدار RTO و RPO موردنیاز رو در انتخاب روش Replication در نظر می‌گیرم.

**Example** اگر سه Pod سفارش در سه Zone داشته باشم اما PostgreSQL و Redis تنها در یک Zone اجرا بشن، قطعی آن Zone همچنان ثبت سفارش رو متوقف می‌کنه. اگر Database و Session Store دارای Failover و ظرفیت کافی در Zoneهای دیگر باشند، سرویس Stateless می‌تونه پس از هدایت دوباره ترافیک به کار ادامه بده.

**Follow-up questions** #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟ · #499 چطور Failover را آزمایش کنیم؟

## 499. Multi-zone reliability — How do you verify failover?

چطور Failover را آزمایش کنیم؟

> یک ناحیه رو در آزمون کنترل‌شده خارج می‌کنم و تأخیر، نرخ موفقیت و صحت داده رو می‌سنجم. پیش از آزمایش، SLO، RTO/RPO، دامنه اثر و توقف ایمن را تعیین می‌کنم. Redirect ترافیک، سلامت Dependencyها، ظرفیت N-1 و صحت Write را با بار نماینده اندازه‌گیری می‌کنم.

**Example** Zone اول را ایزوله و بررسی می‌کنم Checkout روی دو Zone باقی‌مانده بدون Oversell ادامه دارد.

**Follow-up questions** #498 چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 500. Primary failover — What is split brain?

**Scenario** رهبر دیتابیس از شبکه جدا شده ولی هنوز به بخشی از برنامه پاسخ می‌ده.

Split Brain چیست؟

> Split Brain زمانی رخ می‌ده که بعد از Network Partition یا اختلال در Heartbeat، دو Node مستقل هرکدام تصور کنن Primary معتبر هستند و هم‌زمان Write بپذیرن. چون تغییرات جداگانه انجام شده، ممکنه پس از اتصال دوباره داده‌های ناسازگار، Lost Update یا نقض Business Invariant داشته باشیم. برای جلوگیری، Leader Election رو با Consensus و Quorum انجام می‌دم و از Term یا Fencing Token استفاده می‌کنم تا رهبر قدیمی حتی اگر هنوز زنده باشه نتونه روی Storage بنویسه. انتخاب Failover خودکار فقط با Timeout کافی نیست و باید وضعیت Replication و تضمین Consistency هم مشخص باشه. در موارد حساس، رد موقت Write در بخش فاقد Quorum از پذیرش تغییرات ناسازگار بهتره.

**Example** اگر Primary قبلی از شبکه مدیریت قطع شده ولی هنوز به بخشی از سرویس‌ها پاسخ می‌ده، Primary جدید نباید بدون Fencing آن فعال شود. Storage در صورت دریافت Term قدیمی، Write قبلی رو رد می‌کنه تا دو سفارش برای یک موجودی ثبت نشن.

**Follow-up questions** #501 Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 501. Primary failover — How does fencing help?

Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟

> منبع مقصد عملیات با نسل رهبری قدیمی رو رد می‌کنه حتی اگر پردازش قبلی دوباره فعال شود. Fencing Token نسل یا Epoch افزایشی مالک را به مقصد می‌دهد. مقصد باید Update با Token کوچک‌تر از آخرین نسل معتبر را رد کند؛ Lock یا Lease به‌تنهایی کافی نیست.

**Example** Writer قدیمی با Token=7 درخواست می‌دهد ولی Storage نسل 8 را ثبت کرده و آن را رد می‌کند.

**Follow-up questions** #500 Split Brain چیست؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 502. Primary failover — Why require quorum?

چرا برای انتخاب رهبر به Quorum نیاز داریم؟

> Quorum یعنی برای یک تصمیم توزیع‌شده تعداد مشخصی از اعضای معتبر باید مشارکت کنن. در سیستم Consensus معمولاً اکثریت اعضا لازم است، چون هر دو اکثریت حداقل یک عضو مشترک دارند. الگوریتم‌هایی مثل Raft با ثبت رأی و Term و قوانین مربوط به Log از این هم‌پوشانی استفاده می‌کنن تا در یک Term فقط یک Leader معتبر انتخاب شود. هنگام Network Partition، بخش دارای اکثریت می‌تونه طبق پروتکل ادامه بده و بخش فاقد Quorum نباید رهبر مستقلی برای Write انتخاب کنه. این طراحی Strong Consistency را در برابر بخشی از Failureها حفظ می‌کنه، ولی ممکنه Availability عملیات Write در بخش اقلیت کاهش پیدا کنه. داشتن اکثریت بدون قواعد Consensus و ثبت پایدار رأی به‌تنهایی تضمین کافی نیست.

**Example** در یک Cluster پنج‌عضوی، Quorum برابر سه است. اگر شبکه به گروه‌های دو و سه‌عضوی تقسیم شود، فقط گروه سه‌عضوی امکان انتخاب Leader جدید طبق Consensus را دارد.

**Follow-up questions** #501 Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟ · #503 کدام Replica را به Primary ارتقا دهیم؟

## 503. Primary failover — Which replica should be promoted?

کدام Replica را به Primary ارتقا دهیم؟

> گره واجد شرایط با تاریخچهٔ معتبر و بیشترین پیشرفت تأییدشده رو طبق پروتکل انتخاب می‌کنم. انتخاب صرفاً Replica کم‌Lag کافی نیست؛ پروتکل باید Quorum، Term و وضعیت Commit را رعایت کند. Fencing رهبر قبلی و اعتبارسنجی داده پیش از Accept Write ضروری است.

**Example** Replica با بیشترین LSN معتبر و شرایط پروتکل به Primary ارتقا می‌یابد و Writer قبلی مسدود می‌شود.

**Follow-up questions** #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟ · #504 چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟

## 504. Primary failover — When can failover lose acknowledged data?

چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟

> اگر ثبت روی primary قبل از رسیدن به کپی منتخب تأیید شده و سپس primary از دست برود. در Replication ناهم‌زمان، Acknowledge از Primary وقوع Commit در Replica را تضمین نمی‌کند. Synchronous Replication یا Quorum می‌تواند RPO را بهتر کند، ولی با هزینه Latency و محدودیت Availability.

**Example** ثبت Order در Primary تأیید و قبل از رسیدن به Replica قطع می‌شود؛ پس از Failover ممکن است Order دیده نشود.

**Follow-up questions** #503 کدام Replica را به Primary ارتقا دهیم؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 505. Data partitioning — How do you choose a shard key?

**Scenario** ۹۰٪ سفارش‌ها بین هزار فروشگاه پخش‌اند و یک فروشگاه به تنهایی ۱۰٪ بار دارد.

چطور Shard Key انتخاب کنیم؟

> Shard Key مشخص می‌کنه هر رکورد در کدام Shard قرار بگیره و تأثیر زیادی روی Horizontal Database Scaling داره. ابتدا الگوی Queryها، نرخ Read/Write هر مقدار، Cardinality و محل تراکنش‌های مرتبط رو بررسی می‌کنم. کلید باید تا حد ممکن بار و حجم داده یکنواخت ایجاد کنه و Queryهای رایج رو به یک یا تعداد کمی Shard هدایت کنه تا Scatter-Gather و Distributed Transaction کمتر بشه. Hash Partitioning معمولاً توزیع بهتری می‌ده، در حالی که Range Partitioning می‌تونه Range Query رو ساده‌تر کنه و Hot Range ایجاد کنه. اگر یک Tenant بسیار بزرگ داشته باشیم، Sharding فقط بر اساس tenantId ممکنه Hot Shard بسازه. قبل از انتخاب نهایی، توزیع واقعی، رشد آینده و هزینه تغییر Shard Key و Resharding رو می‌سنجم.

**Example** در فروشگاه چندمستاجری، سفارش‌های عادی رو بر اساس tenantId شارد می‌کنم تا Queryهای هر Tenant محلی باشند. اگر یک Tenant به‌تنهایی ۱۰٪ بار داشته باشه، برای همان Tenant تقسیم بر کلید ترکیبی tenantId و Bucket یا مسیر اختصاصی رو بررسی می‌کنم.

**Follow-up questions** #506 تفاوت پارتیشن‌بندی Hash و Range چیست؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 506. Data partitioning — Hash or range partitioning?

تفاوت پارتیشن‌بندی Hash و Range چیست؟

> هش برای توزیع، بازه برای پیمایش مرتب بهتر است. بازهٔ زمانی تازه ممکنه داغ شود. Hash Partitioning معمولاً بار را پخش می‌کند اما Range Query به چند Shard نیاز پیدا می‌کند. Range Partitioning حفظ ترتیب و Retention را آسان می‌کند ولی Hot Range و عدم تعادل ممکن است.

**Example** Hash(orderId) برای توزیع سفارش و Range(createdAt) برای Query بازه زمانی مناسب‌تر است.

**Follow-up questions** #505 چطور Shard Key انتخاب کنیم؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 507. Data partitioning — How do you split a heavy tenant?

چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

> شناسهٔ فروشگاه رو با سطل محاسبه‌شده از orderId ترکیب و هزینهٔ گزارش چندبخشی رو می‌پذیرم. Tenant بزرگ را با Sub-sharding از بقیه جدا می‌کنم تا یک Shard گلوگاه نشود. Transaction و Queryهای Cross-bucket پیچیده‌تر می‌شوند و باید Routing و Aggregation طراحی شود.

**Example** tenant42:bucket(hash(orderId)%8) بار سفارش‌ها را بین چند Shard پخش می‌کند.

**Follow-up questions** #506 تفاوت پارتیشن‌بندی Hash و Range چیست؟ · #508 Scatter-Gather چیست؟

## 508. Data partitioning — What is scatter-gather?

Scatter-Gather چیست؟

> در نبود کلید مسیریابی، پرس‌وجو به چند شارد می‌رود و پاسخ‌ها تجمیع می‌شن. کندترین عضو مهم می‌شه. Scatter-Gather هزینه Fan-out، شبکه، Tail Latency و Merge را بالا می‌برد. با Shard Key مناسب، Parallelism محدود، Deadline و Paging سراسری تعداد تماس‌ها را کنترل می‌کنم.

**Example** برای گزارش همه فروشگاه‌ها، هر Shard بخشی را Aggregate و Coordinator نتیجه را Merge می‌کند.

**Follow-up questions** #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟ · #509 چطور Resharding را بدون قطع سرویس انجام دهیم؟

## 509. Data partitioning — How do you reshard online?

چطور Resharding را بدون قطع سرویس انجام دهیم؟

> کپی اولیه، دریافت تغییرات جدید، تطبیق و تغییر مالکیت نسخه‌دار رو با مسیر بازگشت اجرا می‌کنم. در Resharding، ابتدا نسخه اولیه داده را منتقل و تغییرات جدید را با CDC یا Log دنبال می‌کنم. پس از شمارش و تطبیق، Routing Version تغییر می‌کند و Writer قدیمی Fence می‌شود.

**Example** Shard قدیمی تا تکمیل Backfill و Catch-up فعال می‌ماند؛ سپس Tenant به مقصد Cutover می‌شود.

**Follow-up questions** #508 Scatter-Gather چیست؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 510. Distributed IDs — UUID or sequence?

**Scenario** سه مرکز داده بدون تماس در هر درخواست باید شناسهٔ یکتای سفارش بسازند.

برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟

> UUID تولید مستقل می‌ده. شمارندهٔ مرکزی مرتب‌تر است ولی هماهنگی و وابستگی ایجاد می‌کنه. Sequence متمرکز ساده و فشرده است اما به مالک تولید ID وابسته است. UUID تولید مستقل با فضای بزرگ می‌دهد، هرچند اندازه Index و Locality ممکن است متفاوت باشد. انتخاب براساس نیاز Order و مقیاس است.

**Example** برای کلید داخلی DB Sequence و برای Event ID بین سرویس‌ها UUID مناسب است.

**Follow-up questions** #511 شناسه Snowflake چطور ساخته می‌شود؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 511. Distributed IDs — How does a Snowflake-style ID work?

شناسه Snowflake چطور ساخته می‌شود؟

> زمان، شناسهٔ یکتای مولد و شمارندهٔ همان بازه در بخش‌های جدا قرار می‌گیرن. Snowflake-style معمولاً بیت‌های timestamp، workerId و Sequence را ترکیب می‌کند تا مولدها بدون هماهنگی هر بار ID بسازند. تخصیص Worker ID یکتا و کنترل Clock Rollback ضروری است.

**Example** اگر در یک میلی‌ثانیه چند ID تولید شود Sequence افزایش می‌یابد و در میلی‌ثانیه بعد reset می‌شود.

**Follow-up questions** #510 برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 512. Distributed IDs — What if the clock moves backward?

اگر ساعت سیستم عقب برود چه کنیم؟

> تولید رو تا زمان امن متوقف یا از ساعت منطقی کنترل‌شده استفاده می‌کنم تا شناسه تکرار نشود. Clock Rollback می‌تواند همان بخش زمان و شمارنده را دوباره تولید کند. با آخرین Timestamp معتبر، انتظار محدود یا Logical Clock و تخصیص Worker ID معتبر جلوی Collision را می‌گیرم.

**Example** اگر ساعت از t=1000 به t=990 برگردد، تولیدکننده تا رسیدن به زمان امن یا مسیر منطقی ادامه نمی‌دهد.

**Follow-up questions** #511 شناسه Snowflake چطور ساخته می‌شود؟ · #513 آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟

## 513. Distributed IDs — Can ID order prove causality?

آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟

> خیر. اختلاف ساعت و پردازش موازی ترتیب واقعی وابستگی رو تضمین نمی‌کنه. ترتیب ناشی از Timestamp یا ID افزایشی بین Nodeهای مستقل لزوماً Happened-before نیست. برای Causality از Version Aggregate، Causation ID یا Logical Clock مناسب استفاده می‌کنم.

**Example** Event پاسخ ممکن است ID کوچک‌تر از رویداد پیش‌نیاز داشته باشد اگر Clockها همگام نباشند.

**Follow-up questions** #512 اگر ساعت سیستم عقب برود چه کنیم؟ · #514 چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

## 514. Distributed IDs — How do allocated ID ranges scale?

چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

> هر گره بلوک مستقل می‌گیره و محلی مصرف می‌کنه. در خرابی ممکنه شماره‌ها فاصله پیدا کنند. با تخصیص بلوک شناسه، هماهنگی مرکزی فقط در پایان بلوک لازم است. اندازه بلوک، عدم استفاده مجدد پس از Crash و نبود تضمین Gapless از Trade-offهای آن است.

**Example** گره A IDs 1–1000 و B IDs 1001–2000 را محلی تولید می‌کنند.

**Follow-up questions** #513 آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 515. Consistency choices — What is read-your-writes?

**Scenario** کاربر آدرس رو عوض می‌کنه، سفارش می‌ده و هم‌زمان اپ دومش رو باز می‌کنه.

Read Your Writes چیست؟

> Read-Your-Writes یک تضمین Session Consistency است که می‌گه کاربر باید بعد از Write موفق، نتیجه تغییر خودش یا نسخه جدیدتری از همان داده رو در Readهای بعدی ببینه. این تضمین به معنی Strong Consistency سراسری برای همه کاربران نیست و در معماری دارای Read Replica یا Cache اهمیت زیادی داره، چون Replication Lag می‌تونه داده قدیمی برگردونه. برای Readهای حساس بعد از Write می‌تونم به Primary هدایت کنم یا Version، LSN یا Consistency Token رو همراه Request بفرستم و فقط از Replicaای استفاده کنم که به آن نسخه رسیده باشه. در این حالت بین Latency، ظرفیت Primary و تازگی داده Trade-off داریم. اگر این تضمین باید بین دستگاه‌های یک کاربر هم برقرار باشه، اطلاعات نسخه لازم رو در سطح حساب یا مسیر Read سازگار مدیریت می‌کنم.

**Example** کاربر آدرس ارسال رو تغییر می‌ده و سریع صفحه سفارش رو باز می‌کنه. Read بعدی نباید از Replica عقب‌افتاده آدرس قبلی رو بگیره، پس آن Request رو به Primary یا Replica تأییدشده براساس نسخه هدایت می‌کنم.

**Follow-up questions** #516 Monotonic Reads یعنی چه؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 516. Consistency choices — What are monotonic reads?

Monotonic Reads یعنی چه؟

> پس از مشاهدهٔ نسخهٔ ۸ همان نشست نباید با رفتن به کپی دیگر نسخهٔ ۷ ببیند. Monotonic Reads یک تضمین نشست است: Versionهای دیده‌شده عقب نمی‌روند حتی اگر Read بین Replicaها جابه‌جا شود. با Session Version یا Routing به Replica به‌اندازه کافی جلوتر اجرا می‌شود.

**Example** کاربر نسخه 8 پروفایل را دیده؛ درخواست بعدی باید حداقل نسخه 8 دریافت کند.

**Follow-up questions** #515 Read Your Writes چیست؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 517. Consistency choices — Where is causal consistency useful?

Causal Consistency کجا به کار می‌آید؟

> پاسخ به تغییر آدرس نباید قبل از خود تغییر برای مشاهده‌گر نمایان شود. Causal Consistency ترتیب وابستگی معنایی رخدادها را برای مشاهده‌گر حفظ می‌کند، ولی برای عملیات مستقل ترتیب جهانی الزام ندارد. با Version یا Dependency Metadata می‌توان نمایش را کنترل کرد.

**Example** پاسخ یک Comment نباید قبل از Comment اصلی به همان کاربر نمایش داده شود.

**Follow-up questions** #516 Monotonic Reads یعنی چه؟ · #518 چه زمانی Last Write Wins خطرناک است؟

## 518. Consistency choices — When is last-write-wins unsafe?

چه زمانی Last Write Wins خطرناک است؟

> برای دو تغییر مستقل مثل افزودن دو کالا، انتخاب آخرین مقدار ممکنه یک تغییر معتبر رو حذف کند. Last-write-wins معمولاً یکی از تغییرات رقابتی را حذف می‌کند و Clock Skew ممکن است برنده را اشتباه تعیین کند. برای Invariant حساس Merge معنایی، Version Check یا Transaction مناسب انتخاب می‌کنم.

**Example** دو نفر همزمان دو قلم مستقل به سبد اضافه می‌کنند؛ LWW ممکن است یکی را از دست بدهد.

**Follow-up questions** #517 Causal Consistency کجا به کار می‌آید؟ · #519 چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

## 519. Consistency choices — Why snapshot order details?

چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

> نسخهٔ آدرس زمان خرید جزئی از قرارداد ارسال است و ویرایش بعدی نباید تاریخچه رو عوض کند. Order Snapshot وضعیت قراردادی زمان خرید مانند قیمت، آدرس، ارز و نام کالا را ثبت می‌کند. تغییر Master Data نباید تاریخچه سند مالی و ارسال را بازنویسی کند.

**Example** اگر مشتری پس از خرید آدرس خود را عوض کند، Order ثبت‌شده همچنان آدرس زمان خرید را دارد.

**Follow-up questions** #518 چه زمانی Last Write Wins خطرناک است؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 520. Payment ledger — What invariant protects the ledger?

**Scenario** در انتقال ۵۰۰ واحد از الف به ب، پاسخ ثبت پس از commit از دست می‌رود.

کدام قانون باید همیشه در دفتر مالی برقرار باشد؟

> مجموع بدهکار و بستانکار هر سند در یک ارز باید برابر باشه. Ledger دوبل باید هر Entry متوازن، Currency مشخص، شناسه یکتا و تاریخچه قابل حسابرسی داشته باشد. سند ناقص در همان تراکنش Rollback و قیدها در مرجع مالی enforce می‌شوند.

**Example** انتقال 100 بین دو حساب، بدهکار100 و بستانکار100 در همان ارز دارد.

**Follow-up questions** #521 چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 521. Payment ledger — How do you deduplicate a transfer?

چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

> شناسهٔ انتقال رو همراه سند با Unique Constraint در همان تراکنش ثبت می‌کنم. برای جلوگیری از Duplicate اثر مالی، eventId یا transferId یکتا را در Transaction همراه Ledger ثبت و نتیجه قبلی را برمی‌گردانم. Cache به‌تنهایی مرجع Dedup مالی نیست.

**Example** Retry انتقال T42 بعد از Timeout همان سند را پیدا می‌کند و برداشت دوم نمی‌زند.

**Follow-up questions** #520 کدام قانون باید همیشه در دفتر مالی برقرار باشد؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 522. Payment ledger — How do you reverse a settled payment?

چطور یک پرداخت تسویه‌شده را برگردانیم؟

> سند جبرانی با مرجع سند اصلی می‌سازم تا حسابرسی باقی بماند. سند مالی نهایی Append-only نگه داشته می‌شود؛ Reversal سند جبرانی متوازن با reference و دلیل می‌سازد. وضعیت Refund خارجی باید جدا Reconcile شود.

**Example** پرداخت 100 ثبت شده؛ بازپرداخت سند جدید با لینک به paymentId اصلی ایجاد می‌کند.

**Follow-up questions** #521 چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟ · #523 چطور اختلاف تسویه را تشخیص دهیم؟

## 523. Payment ledger — How do you detect settlement discrepancies?

چطور اختلاف تسویه را تشخیص دهیم؟

> دفتر داخلی و گزارش درگاه رو با مرجع، مبلغ، ارز و وضعیت تطبیق می‌دم. Reconciliation اختلاف مبلغ، ارز، وضعیت، Fee و شناسه‌های گمشده یا تکراری را کشف می‌کند. موارد مبهم به Queue بررسی با Audit و مالک منتقل می‌شوند.

**Example** Gateway پرداخت 42 را موفق نشان می‌دهد ولی Ledger سند ندارد؛ فرآیند تطبیق آن را علامت می‌زند.

**Follow-up questions** #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟ · #524 مانده حساب را محاسبه کنیم یا ذخیره؟

## 524. Payment ledger — Should balance be derived or stored?

مانده حساب را محاسبه کنیم یا ذخیره؟

> دفتر منبع حقیقت است. ماندهٔ آماده رو برای سرعت در همان مرز سازگاری نگه می‌دارم و بازبینی می‌کنم. Balance محاسبه‌شده از Ledger بازسازی‌پذیر است و Balance ذخیره‌شده برای سرعت مانند Projection معتبر در تراکنش هماهنگ می‌شود. اختلاف را با Periodic Reconciliation کنترل می‌کنم.

**Example** برای حساب پرتراکنش، balance را همراه posting سند اتمیک تغییر می‌دهم و دوره‌ای از Ledger محاسبه می‌کنم.

**Follow-up questions** #523 چطور اختلاف تسویه را تشخیص دهیم؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 525. Feed design — What is fan-out on write?

**Scenario** یک شبکهٔ اجتماعی شامل کاربران عادی با ۲۰۰ دنبال‌کننده و چند حساب میلیونی است.

Fan-out on Write در Feed چیست؟

> هنگام انتشار شناسهٔ پست رو به صندوق دنبال‌کنندگان می‌فرستم. خواندن سریع و نوشتن پرهزینه می‌شه. Fan-out on Write برای هر Follower یک Entry feed می‌سازد و خواندن را سریع می‌کند. هزینه افزایش Write، صف پردازش، Hot account و Invalidation حریم خصوصی باید بررسی شود.

**Example** پست کاربر 100 فالوئر به 100 Inbox با Job دسته‌ای منتقل می‌شود.

**Follow-up questions** #526 Fan-out on Read چیست؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 526. Feed design — What is fan-out on read?

Fan-out on Read چیست؟

> هنگام درخواست، پست منابع دنبال‌شده رو ادغام می‌کنم. انتشار ارزان‌تر و خواندن کندتر است. Fan-out on Read داده را دیرهنگام از منابع جمع می‌کند و هزینه انتشار برای صاحب فالوئر زیاد را کم می‌کند. Merge، Cache، Ranking و Tail Latency در مسیر Read اهمیت پیدا می‌کند.

**Example** پست حساب میلیونی فقط یک بار ذخیره و هنگام باز کردن Feed با پست‌های بقیه ادغام می‌شود.

**Follow-up questions** #525 Fan-out on Write در Feed چیست؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 527. Feed design — How do you handle celebrities?

با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

> پست کاربر عادی رو موقع انتشار وارد فهرست دنبال‌کننده‌هایش می‌کنم. برای حساب میلیونی، موقع باز شدن صفحه چند پست آخرش رو با بقیهٔ فهرست ترکیب می‌کنم. رویکرد Hybrid را بر اساس تعداد Follower و نرخ انتشار انتخاب و Threshold را با ظرفیت Write/Read تنظیم می‌کنم. Dedup و Cursor مشترک برای Merge دو منبع لازم است.

**Example** برای Celebrity از Pull-on-read و برای افراد عادی Push-on-write انجام می‌دهم.

**Follow-up questions** #526 Fan-out on Read چیست؟ · #528 چطور از پست تکراری در Feed جلوگیری کنیم؟

## 528. Feed design — How do you avoid duplicate feed entries?

چطور از پست تکراری در Feed جلوگیری کنیم؟

> شناسهٔ پست رو در ادغام یکتا و ترتیب رو با نمره و شناسه قطعی می‌کنم. در Feed ترکیبی، postId را در مرز خروجی Dedup و Sort Key ترکیبی rank/time/id را برای Cursor ثابت تعیین می‌کنم. در تغییر Ranking بین صفحات ممکن است Snapshot لازم باشد.

**Example** اگر Post42 از Inbox و Celebrity Source بیاید، فقط یک بار نمایش داده می‌شود.

**Follow-up questions** #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟ · #529 چطور تغییر حریم خصوصی در Feed اعمال شود؟

## 529. Feed design — How do privacy changes propagate?

چطور تغییر حریم خصوصی در Feed اعمال شود؟

> مجوز فعلی رو هنگام نمایش هم می‌سنجم و نسخه‌های کش‌شدهٔ نامعتبر رو حذف می‌کنم. Cache و Feed ماندگار ممکن است بعد از حذف مجوز قدیمی شوند. Invalidation نسخه‌دار همراه بررسی ACL فعلی در مسیر حساس، از نمایش پست نامعتبر جلوگیری می‌کند.

**Example** After unfollow یا Private شدن پست، Entry قبلی حذف و قبل از نمایش نیز مجوز بررسی می‌شود.

**Follow-up questions** #528 چطور از پست تکراری در Feed جلوگیری کنیم؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 530. Autocomplete service — Where do you normalize input?

**Scenario** پیشنهادهای جست‌وجوی فارسی باید با چند حرف در کمتر از ۱۰۰ms برگردند.

ورودی Autocomplete را کجا نرمال کنیم؟

> در ساخت Index و پرس‌وجو به شکل یکسان، از جمله ی و ک و فاصله. Normalization باید در زمان Indexing و Query مطابق یک قرارداد باشد؛ تغییر آن به Reindex یا نسخه‌بندی نیاز دارد. متن اصلی را جدا برای نمایش حفظ می‌کنم.

**Example** «كالا» و «کالا» به Token canonical یکسان تبدیل می‌شوند ولی متن نمایشی حفظ می‌شود.

**Follow-up questions** #531 برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 531. Autocomplete service — Trie or database prefix lookup?

برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟

> برای حجم کوچک Index پیشوندی کافیه. برای ترافیک زیاد trie با پیشنهادهای از پیش محاسبه‌شده مناسبه. Trie Prefix Lookup سریع دارد ولی ساخت و حافظه و Update پیشنهادها هزینه دارد. Database Index برای داده کم یا تغییرات زیاد ساده‌تر است؛ Recall و p99 را با بار واقعی مقایسه می‌کنم.

**Example** برای میلیون Query روزانه Top K در Prefix Node cache می‌شود؛ داده کوچک با DB indexed پاسخ می‌گیرد.

**Follow-up questions** #530 ورودی Autocomplete را کجا نرمال کنیم؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 532. Autocomplete service — How do you rank suggestions?

چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

> فراوانی، تازگی و ارتباط رو ترکیب و موفقیت رو با انتخاب و تکمیل جست‌وجو می‌سنجم. Score باید از ارتباط Prefix، Popularity، تازگی و زمینه کاربر ساخته و Bias و Queryهای جدید بررسی شود. A/B Test با CTR، نرخ اصلاح Query و Latency معیار است.

**Example** برای prefix «iph» پیشنهاد محبوب و مرتبط بالا می‌آید؛ پیشنهاد نامرتبط صرفاً به علت فراوانی نباید اول باشد.

**Follow-up questions** #531 برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟ · #533 چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟

## 533. Autocomplete service — How do you refresh the index safely?

چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟

> نسخهٔ جدید رو جدا می‌سازم، اعتبارسنجی و سپس اشاره‌گر خواندن رو عوض می‌کنم. Index جدید را در Shadow Version می‌سازم، تا آخرین تغییر Catch-up و کیفیت/Count را مقایسه می‌کنم. Alias اتمیک و Rollback به نسخه قبلی جلوی Downtime می‌گیرد.

**Example** autocomplete_v2 کامل می‌شود و سپس alias خواندن از v1 به v2 تغییر می‌کند.

**Follow-up questions** #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟ · #534 چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

## 534. Autocomplete service — How do you prevent old responses overwriting new ones?

چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

> در کلاینت درخواست قبلی رو لغو یا پاسخ با شمارهٔ قدیمی رو کنار می‌ذارم. به دلیل اختلاف Latency، پاسخ درخواست قدیمی ممکن است بعد از جدید برسد. با AbortController و Sequence ID در Client، فقط جدیدترین نتیجه را نمایش می‌دهم.

**Example** کاربر «c» سپس «ca» می‌نویسد؛ پاسخ دیررس «c» بعد از «ca» نادیده گرفته می‌شود.

**Follow-up questions** #533 چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 535. Object storage — Where should metadata live?

**Scenario** عکس اصلی ۸MB و هر تصویر کوچک ۸۰KB است. روزانه ده‌هزار عکس آپلود می‌شه.

Metadata فایل را کجا ذخیره کنیم؟

> فایل در object storage و مالک، نسخه، وضعیت و کلید در دیتابیس قابل جست‌وجو می‌مونه. Object Storage برای بایت و Database برای Metadata قابل Query، مالکیت و وضعیت Lifecycle مناسب است. ارتباط ObjectKey و نسخه در DB ثبت و حذف/آپلود با Saga یا Cleanup کنترل می‌شود.

**Example** فایل ویدیو در S3 و status، ownerId، checksum و objectKey در جدول Upload ذخیره می‌شود.

**Follow-up questions** #536 حجم خام ذخیره‌سازی روزانه چقدر است؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 536. Object storage — How much raw storage per day?

حجم خام ذخیره‌سازی روزانه چقدر است؟

> حدود ۸۰GB برای اصل و ۸۰۰MB برای یک تصویر کوچک هر عکس، پیش از تکثیر. محاسبه ظرفیت باید تعداد فایل، متوسط حجم، نسخه‌های مشتق، Retention، Replication و Overhead را لحاظ کند. رشد Peak و Cleanup را با ظرفیت ذخیره‌سازی تطبیق می‌دهم.

**Example** اگر روزانه 40 هزار عکس 2MB و Thumbnail بیست‌کیلوبایتی داشته باشیم، حدود 80GB و 800MB داده خام ایجاد می‌شود.

**Follow-up questions** #535 Metadata فایل را کجا ذخیره کنیم؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 537. Object storage — How do you generate thumbnails?

چطور Thumbnail تصویر بسازیم؟

> پس از تأیید آپلود، worker نسخهٔ تصویر رو پردازش و با کلید قطعی ثبت می‌کنه. پردازش Thumbnail از Upload Event جدا و Idempotent است. Worker فایل اصلی را Stream یا با Memory محدود Load، خروجی با نسخه مشخص تولید و پس از موفقیت Metadata را ثبت می‌کند.

**Example** object v3 به thumbnail:v3 تبدیل می‌شود و Duplicate Event همان خروجی قطعی را بازسازی می‌کند.

**Follow-up questions** #536 حجم خام ذخیره‌سازی روزانه چقدر است؟ · #538 چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟

## 538. Object storage — How do you remove orphaned uploads?

چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟

> فایل‌های بدون مرجع رو بعد از مهلت تکمیل و کنترل دوبارهٔ وضعیت پاک‌سازی می‌کنم. Orphan Cleanup باید با Checkpoint وضعیت آپلود و مهلت Grace اجرا شود تا فایل در حال Upload یا Reference تازه حذف نشود. Objectهای بی‌مرجع را Batch و با Audit پاک می‌کنم.

**Example** فایل فاقد DB reference پس از 24h دوباره بررسی می‌شود؛ اگر هنوز orphan بود حذف می‌شود.

**Follow-up questions** #537 چطور Thumbnail تصویر بسازیم؟ · #539 چطور محتوای موجود در CDN را به‌روز کنیم؟

## 539. Object storage — How do you update a CDN asset?

چطور محتوای موجود در CDN را به‌روز کنیم؟

> برای محتوای تازه نشانی نسخه‌دار می‌سازم تا کش قدیمی با نسخهٔ جدید اشتباه نشود. URL دارای Content Hash یا Version برای دارایی Immutable اجازه TTL بلند در CDN می‌دهد. لینک Metadata به نسخه تازه تغییر می‌کند و در صورت نیاز Purge نسخه قدیم انجام می‌شود.

**Example** /logo.v2.png به جای Overwrite همان /logo.png منتشر می‌شود.

**Follow-up questions** #538 چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 540. Job scheduler — How do you store recurrence?

**Scenario** هزار شرکت گزارش روزانه رو در ساعت ۸ محلی می‌خواهند و زمان اجرای هر گزارش متفاوت است.

قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟

> قاعدهٔ تکرار و منطقهٔ زمانی رو ثبت و زمان اجرای بعدی رو به UTC محاسبه می‌کنم. برای Recurring Job قاعده، IANA Time Zone و قرارداد DST/Overlap را ذخیره می‌کنم. nextRunAt به UTC محاسبه می‌شود و پس از اجرا نوبت منطقی بعد با Idempotency Key ثبت می‌شود.

**Example** گزارش روزانه ساعت 9 Europe/Berlin با تغییر DST هنوز ساعت محلی 9 اجرا می‌شود.

**Follow-up questions** #541 چطور Workerها یک Job را برای خود رزرو کنند؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 541. Job scheduler — How do workers claim jobs?

چطور Workerها یک Job را برای خود رزرو کنند؟

> با رزرو اتمیک و مهلت مالکیت، کار آماده رو به یک worker می‌دم. Claim اتمیک با row lock یا قید نسخه و leaseUntil از پردازش هم‌زمان جلوگیری می‌کند. پس از پایان Lease، مالک جدید با Fencing Token کار را بازپس می‌گیرد؛ اثر Job Idempotent است.

**Example** Worker با SKIP LOCKED رکورد pending را رزرو و پس از Commit کار را انجام می‌دهد.

**Follow-up questions** #540 قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 542. Job scheduler — How do you avoid duplicate scheduled reports?

چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

> روی ترکیب شرکت، نوع گزارش و نوبت منطقی اجرا Unique Constraint می‌ذارم. شناسه نوبت منطقی را مستقل از زمان Retry می‌سازم و در مرجع پایدار Unique می‌کنم. مقدار نتیجه قبلی برای Replay یا Retry قابل بازیابی است.

**Example** tenant42:monthly-report:2026-01 فقط یک رکورد Job معتبر می‌سازد.

**Follow-up questions** #541 چطور Workerها یک Job را برای خود رزرو کنند؟ · #543 با اجرای زمان‌بندی‌شده جامانده چه کنیم؟

## 543. Job scheduler — How do you handle missed runs?

با اجرای زمان‌بندی‌شده جامانده چه کنیم؟

> طبق نیاز یا هر نوبت عقب‌افتاده رو اجرا می‌کنم یا فقط آخرین وضعیت رو می‌سازم. سیاست Missed Run به معنای کار بستگی دارد؛ Catch-up هر نوبت برای سند مالی و Coalesce برای Refresh داده کافی است. سقف Backlog و اولویت را مشخص می‌کنم.

**Example** پس از قطعی پنج نوبت گزارش مالی باید جدا تولید شوند ولی Refresh داشبورد فقط جدیدترین Snapshot را می‌خواهد.

**Follow-up questions** #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟ · #544 چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

## 544. Job scheduler — How do you ensure tenant fairness?

چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

> سهمیهٔ هم‌زمانی و نوبت‌بندی جدا مانع مصرف همهٔ ظرفیت توسط یک شرکت می‌شه. سرعت پردازش و صف را به ازای Tenant محدود می‌کنم و از Fair Scheduling یا Weighted Queue استفاده می‌کنم. ظرفیت بلااستفاده می‌تواند طبق Policy قرض داده شود تا Throughput خوب بماند.

**Example** Tenant بزرگ حداکثر 10 Job همزمان دارد تا مشتری‌های کوچک ماه‌ها منتظر نمانند.

**Follow-up questions** #543 با اجرای زمان‌بندی‌شده جامانده چه کنیم؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 545. Geo search — How do you index nearby drivers?

**Scenario** درخواست یافتن نزدیک‌ترین راننده تا شعاع سه کیلومتر هر چند ثانیه تکرار می‌شه.

چطور راننده‌های نزدیک را ایندکس کنیم؟

> با Index مکانی یا سلول جغرافیایی محدودهٔ نامزدها رو کم می‌کنم. Geo Index مانند PostGIS GiST، geohash یا H3 برای کاهش Candidateهای نزدیک استفاده می‌شود. سپس فاصله واقعی و شرایط وضعیت راننده را اعمال می‌کنم؛ Index تقریبی به تنهایی کافی نیست.

**Example** ابتدا سلول‌های اطراف مسافر را می‌خوانم، سپس فاصله راننده‌های آزاد را رتبه‌بندی می‌کنم.

**Follow-up questions** #546 چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 546. Geo search — Why search adjacent cells?

چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟

> رانندهٔ نزدیک ممکنه درست آن طرف مرز سلول باشه. مرز سلول جغرافیایی مصنوعی است و فاصله واقعی با مرز سلول هماهنگ نیست. همسایه‌ها را بر اساس Radius و Resolution جست‌وجو و بعد فیلتر دقیق اعمال می‌کنم.

**Example** راننده 100 متر دورتر اما در Cell مجاور باید در نتیجه شعاع 500 متر ظاهر شود.

**Follow-up questions** #545 چطور راننده‌های نزدیک را ایندکس کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 547. Geo search — How do you filter approximate results?

چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

> فاصلهٔ دقیق نامزدها رو محاسبه و سپس شرط شعاع و مرتب‌سازی رو اجرا می‌کنم. Index مکانی Candidateها را سریع محدود می‌کند. با محاسبه فاصله مناسب کره زمین یا تابع مکانی DB، موارد خارج Radius را حذف و نتیجه را با Distance و Tie-breaker مرتب می‌کنم.

**Example** geohash مشترک الزاماً داخل شعاع نیست، پس Haversine یا ST_DWithin برای بررسی دقیق لازم است.

**Follow-up questions** #546 چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟ · #548 با موقعیت مکانی قدیمی راننده چه کنیم؟

## 548. Geo search — What about stale positions?

با موقعیت مکانی قدیمی راننده چه کنیم؟

> موقعیت با زمان قدیمی رو حتی اگر نزدیک باشه کنار می‌ذارم. Position باید eventTime و lastSeen داشته باشد. در صورت Lag یا قطع GPS ممکن است راننده دیگر نزدیک نباشد؛ TTL و حد تازگی تعیین و درخواست وضعیت تازه می‌دهم.

**Example** راننده‌ای که آخرین موقعیتش 10 دقیقه قبل ثبت شده از لیست تخصیص فوری حذف می‌شود.

**Follow-up questions** #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟ · #549 چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

## 549. Geo search — How do you avoid assigning one driver twice?

چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

> گذار آزاد به رزروشده رو شرطی و اتمیک می‌کنم. جست‌وجوی نزدیک صرفاً پیشنهاد است. نتیجه Geo Search فقط Candidate است. مالک Driver State باید Update شرطی AVAILABLE→RESERVED با ReservationId و TTL را اتمیک انجام دهد و Duplicate درخواست را کنترل کند.

**Example** UPDATE drivers ... WHERE id=42 AND status='available' فقط برای یک مسافر Row Count=1 می‌دهد.

**Follow-up questions** #548 با موقعیت مکانی قدیمی راننده چه کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 550. Distributed cache topology — Why avoid modulo hashing on resize?

**Scenario** با افزودن یک گره، کش چهارنودی نباید یک‌باره سرد شود.

چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

> تغییر تعداد گره‌ها با پیمانهٔ ساده محل بخش بزرگی از کلیدها رو عوض می‌کنه. در hash(key)%N با تغییر N، بیشتر نگاشت‌ها عوض می‌شوند و Cache Miss و انتقال داده زیاد رخ می‌دهد. Consistent Hashing یا Slot ثابت مقدار جابه‌جایی را کاهش می‌دهد.

**Example** تغییر سه Node به چهار Node می‌تواند بخش بزرگی از Keyهای قدیم را به Node دیگر هدایت کند.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

## 551. Distributed cache topology — How does consistent hashing reduce movement?

Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

> در Consistent Hashing، هم Keyها و هم Nodeها روی یک فضای Hash مشترک، معمولاً به‌شکل Ring، قرار می‌گیرن. هر Key رو به نزدیک‌ترین Node بعدی در جهت مشخص روی Ring اختصاص می‌دم. وقتی یک Node اضافه یا حذف می‌شه، فقط بازه‌هایی که مالکشان تغییر کرده باید جابه‌جا شوند. در روش ساده hash(key) % N با تغییر تعداد Nodeها معمولاً بخش بزرگی از Keyها دوباره توزیع می‌شن و Cache Miss یا انتقال داده زیادی ایجاد می‌شه. Virtual Nodeها برای توزیع یکنواخت‌تر و درنظر گرفتن ظرفیت متفاوت Nodeها کمک می‌کنن. Consistent Hashing افزودن ظرفیت و Horizontal Scaling رو کم‌هزینه‌تر می‌کنه، ولی برای High Availability هنوز Replication و مدیریت خرابی لازم است و Hot Key به‌تنهایی با این روش حل نمی‌شه.

**Example** با اضافه کردن یک Cache Node به Ring چهارگره‌ای، در توزیع ایده‌آل حدود یک‌پنجم کلیدها به Node جدید منتقل می‌شن و بیشتر کلیدهای دیگر در همان Cache قبلی باقی می‌مونن.

**Follow-up questions** #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟ · #550 چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

## 552. Distributed cache topology — What do virtual nodes improve?

Virtual Node چه چیزی را بهتر می‌کند؟

> سهم هر ماشین رو به چند بازه پخش می‌کنن تا توزیع متوازن‌تر شود. Virtual Node چند موقعیت برای یک ماشین فیزیکی روی Ring می‌دهد تا توزیع Hash و ظرفیت متفاوت Nodeها بهتر مدل شود. تعداد VNode با Memory و هزینه Rebalance توازن دارد.

**Example** یک Node قوی‌تر می‌تواند VNodeهای بیشتری داشته باشد و سهم بیشتری از Keyها بگیرد.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

## 553. Distributed cache topology — Can consistent hashing solve a single hot key?

آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

> خیر. برای کلید داغ به تکثیر خواندن، کش محلی یا تجمیع درخواست نیاز دارم. یک Key مشخص همچنان به یک مالک نگاشت می‌شود و ترافیک زیاد آن Node را اشباع می‌کند. برای Read از Replication/L1 و برای Write از تجمیع یا Shard منطقی در صورت سازگاری استفاده می‌کنم.

**Example** کلید global:catalog بسیار داغ با اضافه کردن Cache Nodeها خودکار تقسیم نمی‌شود.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #550 چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

## 554. Distributed cache topology — How do you handle cold start?

چطور Cold Start کش را مدیریت کنیم؟

> کلیدهای داغ رو پیش‌گرم و بار رو تدریجی منتقل می‌کنم تا دیتابیس اشباع نشود. Cold Cache می‌تواند Origin را ناگهانی اشباع کند. Warmup Keyهای پرتکرار، Singleflight، Rate Limit و انتقال تدریجی Traffic را با Metricهای Hit/Miss و DB Pool هماهنگ می‌کنم.

**Example** ابتدا 5% Traffic بعد از پیش‌گرم‌سازی به Cluster جدید می‌رود.

**Follow-up questions** #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟ · #552 Virtual Node چه چیزی را بهتر می‌کند؟

## 555. Disaster recovery — Is a nightly backup sufficient?

**Scenario** داده هر شب پشتیبان‌گیری می‌شه ولی هدف از دست رفتن داده حداکثر پنج دقیقه است.

آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟

> نه. به ثبت پیوستهٔ لاگ تغییرات یا سازوکاری با فاصلهٔ سازگار با RPO نیاز است. Backup شبانه حداکثر تا حدود یک روز تغییر بعد از Snapshot را پوشش نمی‌دهد. با WAL Archive یا Backup افزایشی بر اساس RPO هدف، PITR و Restore Test طراحی می‌کنم.

**Example** برای RPO پنج دقیقه‌ای باید Log تغییرات با فاصله مناسب به Storage مستقل برسد.

**Follow-up questions** #556 چرا Replication جای Backup را نمی‌گیرد؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 556. Disaster recovery — Why is replication not a backup?

چرا Replication جای Backup را نمی‌گیرد؟

> Replication برای نگهداری نسخه‌های به‌روز داده و افزایش High Availability، Failover یا Read Scaling استفاده می‌شه. اما تغییر اشتباه، حذف ناخواسته، خرابی منطقی یا عملیات مخرب هم می‌تونه به Replicaها منتقل بشه، بنابراین Replica معمولاً تاریخچه مستقل قابل بازیابی نیست. Backup یک نسخه ماندگار از داده در زمان مشخص است که باید خارج از Failure Domain اصلی نگهداری و در برابر حذف یا تغییر ناخواسته محافظت بشه. برای Databaseهای حساس از Backup منظم و Point-in-Time Recovery با Log تغییرات استفاده می‌کنم. زمان و تناوب Backup رو با RPO و زمان Restore رو با RTO هماهنگ می‌کنم و بازیابی واقعی رو آزمایش می‌کنم، چون داشتن فایل Backup به‌تنهایی موفقیت Restore رو ثابت نمی‌کنه.

**Example** اگر ساعت ۱۴:۰۰ یک UPDATE اشتباه موجودی محصولات رو صفر کنه، Replica هم ممکنه همان تغییر را دریافت کند. Backup و WAL امکان Restore به زمان قبل از خطا و بازیابی کنترل‌شده داده رو فراهم می‌کنن.

**Follow-up questions** #555 آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 557. Disaster recovery — How do you test point-in-time recovery?

چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

> در محیط جدا تا لحظهٔ پیش از تغییر اشتباه بازیابی و قیود و دادهٔ شاهد رو کنترل می‌کنم. Backup و Logها را در محیط Isolated بازیابی می‌کنم و زمان توقف را قبل از عملیات مخرب انتخاب می‌کنم. Count، Constraint، نمونه داده و زمان Restore را با RPO/RTO و نسخه اصلی مقایسه می‌کنم.

**Example** DB را تا 13:59:59 پیش از DELETE اشتباه ساعت 14 بازیابی و چند Order شاهد بررسی می‌کنم.

**Follow-up questions** #556 چرا Replication جای Backup را نمی‌گیرد؟ · #558 تفاوت Cold Standby و Warm Standby چیست؟

## 558. Disaster recovery — Cold or warm standby?

تفاوت Cold Standby و Warm Standby چیست؟

> آماده‌باش گرم زمان بازیابی رو با هزینهٔ زیرساخت فعال کاهش می‌ده. Cold Standby منابع کم‌فعال دارد و هزینه پایین‌تر ولی Recovery طولانی‌تر است. Warm Standby بخشی از سرویس و Replication آماده دارد و Scale Up در بحران سریع‌تر است. انتخاب با RTO/RPO و هزینه است.

**Example** برای سرویس حیاتی با RTO چند دقیقه، Warm Standby از نصب مجدد تمام زیرساخت مناسب‌تر است.

**Follow-up questions** #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟ · #559 در برنامه Failback چه مراحلی لازم است؟

## 559. Disaster recovery — What belongs in a failback plan?

در برنامه Failback چه مراحلی لازم است؟

> همگام‌سازی تغییرات زمان بحران، تعیین تنها نویسنده و انتقال تدریجی ترافیک به مبدأ. Failback باید تغییرات Region فعال در بحران را به مبدأ بازگرداند، صحت داده را تطبیق و فقط یک Writer معتبر نگه دارد. پس از آزمایش و Cutover تدریجی، مسیر Rollback روشن باشد.

**Example** Region A بعد از بازگشت تا همگام شدن با B حق پذیرش Write مستقل ندارد.

**Follow-up questions** #558 تفاوت Cold Standby و Warm Standby چیست؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 560. Dependency budgets — How do serial dependencies affect availability?

**Scenario** دو وابستگی ضروری مستقل با دسترس‌پذیری ۹۹٫۹٪ پشت سر هم فراخوانی می‌شن.

وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟

> وقتی موفقیت هر Request به موفقیت تمام Dependencyهای ضروری زنجیره وابسته باشه، Availability مسیر انتهابه‌انتها از Availability هر جزء کمتر یا مساوی آن خواهد بود. اگر Failureها مستقل باشند، Availability مسیر برابر حاصل ضرب Availability اجزاست. مثلاً دو سرویس ضروری با 99.9% دسترس‌پذیری، در مجموع حدود 99.8001% Availability دارند، پیش از در نظر گرفتن خود API. در عمل خرابی‌های هم‌بسته مثل شبکه یا Zone مشترک این فرض رو تغییر می‌دن. برای افزایش High Availability تعداد تماس‌های حیاتی رو کم می‌کنم، سرویس اختیاری رو از مسیر Sync خارج می‌کنم و در موارد مجاز از Cache، Fallback، Circuit Breaker و Redundancy استفاده می‌کنم. موفقیت و Latency کل مسیر رو هم با SLO جداگانه اندازه می‌گیرم.

**Example** ثبت سفارش نباید به ارسال موفق ایمیل وابسته باشه. سفارش رو با نتیجه قطعی پرداخت ثبت می‌کنم و ارسال رسید رو از طریق Event پایدار Async انجام می‌دم تا قطعی سرویس ایمیل مانع ثبت سفارش نشه.

**Follow-up questions** #561 اگر دو وابستگی در یک Zone مشترک باشند چه؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 561. Dependency budgets — What if both share the same zone?

اگر دو وابستگی در یک Zone مشترک باشند چه؟

> خرابی‌ها همبسته‌اند و محاسبهٔ استقلال برای ارزیابی افزونگی معتبر نیست. Failure مشترک Zone یا شبکه باعث همزمانی خرابی دو Dependency می‌شود. مدل ضرب Availability با فرض استقلال در این حالت معتبر نیست و افزونگی باید Failure Domain مستقل داشته باشد.

**Example** دو Replica روی یک سرور هنگام خرابی همان سرور هر دو از دسترس خارج می‌شوند.

**Follow-up questions** #560 وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 562. Dependency budgets — When can a dependency become optional?

چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

> اگر نبود نتیجه مانند پیشنهاد خرید همچنان قرارداد اصلی رو حفظ کند. Dependency اختیاری وقتی می‌تواند از مسیر حیاتی خارج شود که پاسخ اصلی هنوز معتبر و Business Invariant رعایت شود. Fallback، حالت Degraded و Observability جدا تعریف می‌کنم.

**Example** خرابی Recommendation نباید Checkout را متوقف کند؛ پرداخت معتبر همچنان انجام می‌شود.

**Follow-up questions** #561 اگر دو وابستگی در یک Zone مشترک باشند چه؟ · #563 چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟

## 563. Dependency budgets — How do you isolate a slow provider?

چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟

> صف، pool و مهلت مستقل می‌ذارم تا کارهای سالم پشت آن نمانند. Bulkhead منابع مصرفی هر Provider را جدا می‌کند؛ Pool مستقل، Concurrency Limit، Deadline و Circuit Breaker مانع اشباع منابع مشترک می‌شوند. Fallback فقط اگر Contract اجازه بدهد.

**Example** Provider SMS کند فقط Pool اعلان را درگیر می‌کند و پرداخت از آن Pool استفاده نمی‌کند.

**Follow-up questions** #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟ · #564 Load Shedding چیست؟

## 564. Dependency budgets — What is load shedding?

Load Shedding چیست؟

> Load Shedding رو زمانی اعمال می‌کنم که Offered Load از ظرفیت مفید سیستم بیشتر شده و ادامه پذیرش همه Requestها باعث رشد Queue، Timeout و Cascading Failure می‌شه. در این حالت بر اساس اولویت، Saturation، Queue Depth و Deadline، بخشی از درخواست‌ها رو قبل از مصرف منابع گران با پاسخ کنترل‌شده رد می‌کنم یا کیفیت پاسخ کم‌اهمیت رو کاهش می‌دم. Rate Limiting معمولاً سهمیه مشخصی برای Client یا Tenant تعیین می‌کنه، در حالی که Load Shedding به فشار فعلی سیستم واکنش می‌ده. هدف حفظ Goodput، p99 و Availability عملیات حیاتی است. Autoscaling هم کمک می‌کنه، ولی چون Scale-up زمان می‌بره باید Admission Control، Backpressure و Retry Budget مستقل از آن وجود داشته باشند.

**Example** هنگام فروش پرترافیک، درخواست Recommendation و گزارش سنگین رو با 503 و Retry-After محدود می‌کنم تا ظرفیت Database و API برای ثبت سفارش و پرداخت باقی بمونه. نرخ درخواست‌های ردشده هم جزو Metricهای SLO ثبت می‌شه.

**Follow-up questions** #563 چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 565. Observability design — Which dimensions isolate the fault?

**Scenario** فقط کاربران یک ناحیه پس از انتشار جدید با کندی پرداخت مواجه شده‌اند.

کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟

> تأخیر و خطا رو به تفکیک ناحیه، نسخه و مسیر با گروه سالم مقایسه می‌کنم. Metricها را به بعدهای کم‌Cardinality مثل service/version/region/endpoint تفکیک و با Baseline سالم مقایسه می‌کنم. Trace و Log برای Drill-down مورد خاص استفاده می‌شوند.

**Example** اگر افزایش خطا فقط در نسخه v3 یک Zone است، Deployment همان Scope بررسی می‌شود.

**Follow-up questions** #566 چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 566. Observability design — Why avoid user IDs in metric labels?

چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟

> تعداد سری‌های زمانی رو بسیار زیاد می‌کنه. شناسه رو در لاگ محافظت‌شده یا trace می‌ذارم. Metric Label با cardinality بالا مثل userId حافظه و هزینه Storage/Query سیستم مانیتورینگ را افزایش می‌دهد. شناسه موردی را در Trace یا Log دارای کنترل دسترسی ذخیره می‌کنم.

**Example** برای Rate Error از endpoint و status استفاده می‌کنم، نه یک Time Series برای هر یک از میلیون‌ها User.

**Follow-up questions** #565 کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 567. Observability design — What should a trace show?

Trace یک درخواست چه چیزهایی را نشان دهد؟

> مرز هر فراخوانی، مدت، نتیجه و رابطهٔ والد و فرزند برای پیدا کردن مسیر بحرانی. Trace باید مسیر Request را با Span ID، Parent، زمان، وضعیت و Context قابل انتقال نشان دهد. با Breakdown می‌توان Queue Wait، DB، Network و Critical Path را جدا کرد.

**Example** Trace ثبت سفارش مشخص می‌کند 600ms از زمان مربوط به Connection Pool Wait است.

**Follow-up questions** #566 چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟ · #568 چطور درخواست‌های نادر و کند را ثبت کنیم؟

## 568. Observability design — How do you capture rare slow requests?

چطور درخواست‌های نادر و کند را ثبت کنیم؟

> نمونه‌گیری بر اساس نتیجهٔ نهایی با اولویت خطا و تأخیر بالا انجام می‌دم. Tail Sampling تصمیم نمونه‌گیری را بعد از مشاهده Outcome می‌گیرد و خطا یا Latency بالا را بیشتر نگه می‌دارد. هزینه Collector، حفظ تمام Spanهای Trace و Budget نمونه‌گیری را کنترل می‌کنم.

**Example** Traceهای موفق سریع را 1% و خطاها یا p99 کند را با نرخ بالاتر ذخیره می‌کنم.

**Follow-up questions** #567 Trace یک درخواست چه چیزهایی را نشان دهد؟ · #569 چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

## 569. Observability design — When should an alert page a human?

چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

> وقتی اثر قابل اقدام روی کاربر یا مصرف سریع بودجهٔ خطا دیده شود. Alert قابل Page باید مرتبط با SLO، دارای اثر واقعی، شرایط مشخص و Runbook قابل اقدام باشد. برای مشکل غیرحیاتی Ticket یا Dashboard کافی است تا Alert Fatigue کم شود.

**Example** Burn rate بالا در چند پنجره زمانی Checkout به On-call پیام می‌دهد، ولی CPU معمولی فقط Dashboard است.

**Follow-up questions** #568 چطور درخواست‌های نادر و کند را ثبت کنیم؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 570. Multi-region design — Active-passive or active-active?

**Scenario** کاربران دو قاره به خواندن محلی سریع و خرید با موجودی مشترک نیاز دارند.

تفاوت معماری Active-Passive و Active-Active چیست؟

> در Active-Passive یک Region ترافیک اصلی رو پردازش می‌کنه و Region دوم آماده Failover است. این مدل معمولاً Write Ownership و Consistency رو ساده‌تر می‌کنه، ولی ظرفیت Standby ممکنه کمتر استفاده بشه و زمان Failover به RTO وابسته است. در Active-Active چند Region به‌طور هم‌زمان ترافیک می‌پذیرن و Latency محلی و ظرفیت افقی بهبود پیدا می‌کنه، اما برای داده Stateful باید محل Write، Replication Lag، Conflict Resolution و رفتار هنگام Network Partition رو تعیین کنم. Stateless APIها رو می‌تونم در همه Regionها پشت Global Load Balancer اجرا کنم، در حالی که برای داده حساس به Consistency ممکنه یک Write Leader یا اجماع بین Regionها نیاز باشه. انتخاب مدل بر اساس SLO دسترس‌پذیری، RTO/RPO، Latency جغرافیایی و هزینه عملیات انجام می‌شه.

**Example** برای فروشگاه جهانی، کاربران هر Region از Stateless API و Read Replica محلی استفاده می‌کنن، اما کاهش موجودی مشترک رو به Write Owner هماهنگ هدایت می‌کنم. اگر Region مالک از دسترس خارج شد، Failover فقط بعد از احراز شرایط Replication و Fencing انجام می‌شه تا Oversell اتفاق نیفته.

**Follow-up questions** #571 عملیات نوشتن را به کدام Region بفرستیم؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 571. Multi-region design — Where should writes go?

عملیات نوشتن را به کدام Region بفرستیم؟

> برای هر کالای محدود یک مالک نوشتن یا سهمیهٔ مستقل منطقه تعیین می‌کنم. برای داده Shared و Invariant قوی، Single Writer یا مالکیت Key/Region را مشخص می‌کنم؛ Multi-writer نیازمند Conflict Resolution یا اجماع است. ترافیک Read می‌تواند محلی باشد.

**Example** Write موجودی محصول 42 به Region مالک می‌رود ولی Catalog از Replica نزدیک خوانده می‌شود.

**Follow-up questions** #570 تفاوت معماری Active-Passive و Active-Active چیست؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 572. Multi-region design — How can regions sell during a partition?

چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

> موجودی رو از قبل به سهم‌های غیرهم‌پوشان تقسیم می‌کنم. پس از اتمام سهم، فروش آن منطقه متوقف می‌شه. Escrow یا سهمیه مستقل منطقه اجازه می‌دهد فروش در Partition تا حد مالکیت از پیش تخصیص‌یافته ادامه یابد. انتقال سهمیه در زمان قطع نیازمند هماهنگی است و فروش بیش از سهم مجاز نیست.

**Example** از 100 بلیت، 60 به Region A و 40 به B اختصاص می‌دهم؛ هر Region فقط سهم خودش را می‌فروشد.

**Follow-up questions** #571 عملیات نوشتن را به کدام Region بفرستیم؟ · #573 چرا DNS Failover گاهی کند است؟

## 573. Multi-region design — Why can DNS failover be slow?

چرا DNS Failover گاهی کند است؟

> کش resolver و اتصال‌های موجود تغییر مقصد رو با تأخیر منعکس می‌کنن. DNS TTL کم هم تضمین Failover فوری نیست، چون Resolver و Client ممکن است پاسخ را مدت متفاوت Cache کنند و اتصال موجود هنوز مقصد قبلی داشته باشد. Health Check و Traffic Routing جایگزین و Retry امن لازم‌اند.

**Example** بعد از تغییر DNS، بعضی Clientها همچنان به IP قدیمی وصل هستند تا TTL یا Connection پایان یابد.

**Follow-up questions** #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟ · #574 چطور خرابی کامل یک Region را تمرین کنیم؟

## 574. Multi-region design — How do you rehearse a regional outage?

چطور خرابی کامل یک Region را تمرین کنیم؟

> ترافیک آزمایشی رو منتقل و ظرفیت مقصد، اختلاف داده، تأخیر و امکان بازگشت رو ثبت می‌کنم. Game Day را با سناریوی خرابی، SLO/Hypothesis، Blast Radius محدود، توقف امن و Rollback برنامه‌ریزی می‌کنم. Failover و Failback، ظرفیت مقصد، Replication Lag و Invariant داده را آزمایش می‌کنم.

**Example** ترافیک نمونه را به Region B منتقل می‌کنم و RTO، RPO، error rate و عدم ثبت دوباره سفارش را بررسی می‌کنم.

**Follow-up questions** #573 چرا DNS Failover گاهی کند است؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 1726. What is Scalability? How do Vertical and Horizontal Scaling differ?

مقیاس‌پذیری چیست و تفاوت مقیاس‌پذیری عمودی و افقی چیست؟

> Scalability توانایی سیستم برای مدیریت افزایش بار با حفظ سطح قابل‌قبولی از کارایی هست. در Vertical Scaling منابع یک ماشین مثل CPU و RAM رو افزایش می‌دهیم؛ در Horizontal Scaling تعداد Instanceها یا Nodeها رو بیشتر می‌کنیم. مقیاس‌پذیری افقی ظرفیت و تحمل خرابی بهتری می‌دهد، اما به Stateless بودن سرویس، توزیع بار، هماهنگی داده و مدیریت خطا نیاز داره. انتخاب بین این دو به الگوی بار، محدودیت زیرساخت و هزینه پیچیدگی بستگی داره.

**Example** برای خواندن محصول اول API Stateless رو با چند Pod Scale می‌کنم و ظرفیت Database و Cache رو جدا اندازه می‌گیرم.

**Follow-up** What is a stateless service? · Why is horizontal scaling not always the best choice?

**کلیدواژه‌ها** Scalability Vertical Scaling Horizontal Scaling Stateless Stateful

## 1727. What is High Availability and how do you achieve it?

دسترس‌پذیری بالا چیست و چطور آن را در یک سیستم پیاده‌سازی می‌کنید؟

> High Availability یعنی سیستم در بازه زمانی مورد انتظار، با حداقل قطعی در دسترس باشد. برای رسیدن به آن از چند Instance، Load Balancer، Health Check، افزونگی در لایه‌های حیاتی و Failover استفاده می‌کنم. باید Single Point of Failureها رو شناسایی کرد و Availability رو با معیارهایی مثل SLA و SLO سنجید. افزونگی به‌تنهایی کافی نیست؛ مسیرهای بازیابی و وابستگی‌های مشترک هم باید بررسی شوند.

**Example** در Checkout سه Instance در Zoneهای متفاوت و دیتابیس با Failover دارم و خرابی Primary رو آزمایش می‌کنم.

**Follow-up** What is the difference between SLA, SLO and SLI? · What is a Single Point of Failure?

**کلیدواژه‌ها** High Availability Redundancy Failover SLA SLO Health Check

## 1728. What is Fault Tolerance and how is it different from High Availability?

تحمل خطا چیست و چه تفاوتی با دسترس‌پذیری بالا دارد؟

> Fault Tolerance توانایی سیستم برای ادامه ارائه عملکرد موردنیاز هنگام خرابی یک یا چند جزء هست. High Availability بیشتر بر کاهش زمان قطعی تمرکز داره، درحالی‌که Fault Tolerance می‌شهد به ادامه بی‌وقفه یا با افت کنترل‌شده عملکرد اشاره کند. برای طراحی آن از افزونگی، ایزوله‌سازی خطا، Retry کنترل‌شده، Timeout و مسیر جایگزین استفاده می‌کنم. سطح تحمل خطا باید متناسب با اهمیت قابلیت و هزینه پیاده‌سازی باشد.

**Example** اگر Notification Service قطع شد، ثبت Order ادامه پیدا می‌کنه و پیام در Queue باقی می‌مونه تا Worker بازیابی بشه.

**Follow-up** What is graceful degradation? · How do bulkheads isolate failures?

**کلیدواژه‌ها** Fault Tolerance Resilience Graceful Degradation Redundancy Bulkhead

## 1729. How does Load Balancing work?

Load Balancing چگونه کار می‌کند و چه الگوریتم‌هایی برای توزیع بار وجود دارد؟

> Load Balancer درخواست‌ها یا اتصال‌ها رو بین چند مقصد سالم توزیع می‌کنه تا بار متعادل شود و خرابی یک Instance کل سرویس رو از دسترس خارج نکند. Round Robin مقصدها رو به‌ترتیب انتخاب می‌کنه؛ Least Connections مقصدی با اتصال فعال کمتر رو ترجیح می‌دهد؛ Weighted Round Robin ظرفیت متفاوت سرورها رو لحاظ می‌کنه. انتخاب الگوریتم به نوع ترافیک، طول اتصال‌ها و تفاوت ظرفیت Instanceها بستگی داره. Health Check نیز باید مقصد ناسالم رو از چرخه خارج کند.

**Example** برای WebSocketهای طولانی Least Connections و Session affinity متناسب رو بررسی می‌کنم؛ Readiness Probe مقصد ناسالم رو خارج می‌کنه.

**Follow-up** What is the difference between L4 and L7 Load Balancing? · What is Session Persistence?

**کلیدواژه‌ها** Load Balancer Round Robin Least Connections L4 L7 Health Check

## 1730. What is Caching and which caching strategies do you know?

کش چیست و چه استراتژی‌هایی برای استفاده از آن وجود دارد؟

> Caching نگهداری موقت داده‌های پرتکرار یا پرهزینه برای کاهش Latency و فشار روی منبع اصلی هست. در Cache Aside برنامه ابتدا Cache رو می‌خواند و در صورت نبود داده، آن رو از دیتابیس گرفته و ذخیره می‌کنه. در Write Through نوشتن هم‌زمان در Cache و منبع اصلی انجام می‌شه؛ در Write Behind نوشتن در Cache انجام شده و انتقال به منبع اصلی با تأخیر صورت می‌گیره. TTL، Invalidation و مدیریت داده قدیمی باید از ابتدا طراحی شوند.

**Example** اطلاعات Product رو با Redis Cache Aside و TTL می‌خونم؛ بعد از تغییر قیمت Key رو Invalidate می‌کنم.

**Follow-up** What is Cache Stampede and how do you prevent it? · How do you handle Cache Invalidation?

**کلیدواژه‌ها** Cache Aside Write Through Write Behind TTL Cache Invalidation

## 1731. What is Database Replication and what problems can it introduce?

Database Replication چیست و چه مشکلاتی ممکن است ایجاد کند؟

> Replication یعنی نگهداری نسخه‌هایی از داده در چند Node. در معماری Primary-Replica معمولاً نوشتن روی Primary انجام می‌شه و Replicaها می‌شهند بار خواندن رو کاهش دهند یا برای بازیابی استفاده شوند. در Replication ناهمگام ممکن است Replica از Primary عقب بماند و Replication Lag باعث خواندن داده قدیمی شود. برای خواندن حساس به تازگی، می‌شه موقتاً از Primary خواند یا تا رسیدن Replica به نسخه موردنظر صبر کرد.

**Example** بعد از POST سفارش اطلاعات فوری رو از Primary و گزارش تاریخی رو از Replica می‌خونم.

**Follow-up** What is the difference between synchronous and asynchronous replication? · How do you handle replication lag?

**کلیدواژه‌ها** Replication Primary Replica Replication Lag Synchronous Asynchronous

## 1732. What is Database Sharding and when should you use it?

Sharding چیست و چه زمانی باید از آن استفاده کرد؟

> Sharding تقسیم داده‌ها بین چند دیتابیس یا Node مستقل است تا ظرفیت ذخیره‌سازی و بار پردازش، به‌ویژه بار نوشتن، توزیع شود. انتخاب Shard Key بسیار مهم است؛ کلیدی نامناسب می‌شهد Hot Shard ایجاد کند یا Queryهای پرتکرار رو به چند Shard بفرستد. Sharding پیچیدگی‌هایی مثل Cross-Shard Query، تراکنش توزیع‌شده و Rebalancing ایجاد می‌کنه؛ بنابراین معمولاً پس از بهینه‌سازی Query، Index و استفاده از Replica آن رو بررسی می‌کنم.

**Example** برای میلیون‌ها Tenant، قبل از Sharding tenant_id distribution و Queryهای Cross-shard رو اندازه می‌گیرم.

**Follow-up** What makes a good Shard Key? · What is the difference between Sharding and Partitioning?

**کلیدواژه‌ها** Sharding Shard Key Hot Shard Rebalancing Cross-Shard Query

## 1733. What is Database Partitioning?

Database Partitioning چیست و چه مزیتی نسبت به نگهداری یک جدول یکپارچه دارد؟

> Partitioning یک جدول منطقی رو به بخش‌های کوچک‌تر تقسیم می‌کنه، درحالی‌که از دید برنامه همچنان می‌شهد یک جدول واحد باشد. در Range Partitioning داده‌ها بر اساس بازه‌ای مثل تاریخ، در List Partitioning بر اساس مقادیر مشخص و در Hash Partitioning بر اساس خروجی Hash تقسیم می‌شوند. Partition Pruning به دیتابیس اجازه می‌دهد فقط بخش‌های مرتبط رو بررسی کند. Partitioning مدیریت داده حجیم و حذف یا آرشیو بازه‌ها رو ساده‌تر می‌کنه، اما جایگزین Index مناسب نیست.

**Example** جدول Events رو ماهانه Range Partition می‌کنم تا حذف داده قدیمی با Drop Partition انجام بشه.

**Follow-up** What is Partition Pruning? · When can partitioning make query performance worse?

**کلیدواژه‌ها** Partitioning Range List Hash Partition Pruning Index

## 1734. What is the CAP Theorem?

قضیه CAP چیست و در زمان Network Partition چه محدودیتی برای سیستم ایجاد می‌کند؟

> CAP می‌گوید هنگام وقوع Network Partition، یک سیستم توزیع‌شده نمی‌شهد هم‌زمان تضمین کامل Consistency و Availability رو حفظ کند. Consistency در این مدل یعنی هر خواندن، آخرین نوشتن موفق رو ببیند؛ Availability یعنی هر درخواست به یک پاسخ معتبر، هرچند احتمالاً قدیمی، برسد. Partition Tolerance یعنی سیستم بتواند با قطع ارتباط بین بخش‌های شبکه مواجه شود. چون Partition در سیستم توزیع‌شده ممکن است رخ دهد، هنگام آن باید بین رد یا معطل کردن برخی درخواست‌ها و پاسخ‌گویی با داده احتمالاً قدیمی تصمیم گرفت.

**Example** برای آخرین بلیت در Partition درخواست Region بدون Quorum رو رد می‌کنم، ولی نمایش Catalog می‌تونه AP باشه.

**Follow-up** Does CAP mean choosing only two out of three in normal operation? · How does CAP differ from PACELC?

**کلیدواژه‌ها** CAP Consistency Availability Partition Tolerance Network Partition

## 1735. What is Eventual Consistency?

Eventual Consistency چیست و در چه سیستم‌هایی قابل‌قبول است؟

> Eventual Consistency مدلی است که در آن تغییر داده ممکن است بلافاصله در تمام Replicaها دیده نشود، اما اگر نوشتن‌های جدید متوقف شوند و ارتباط برقرار بماند، نسخه‌ها در نهایت همگرا می‌شوند. این مدل می‌شهد دسترس‌پذیری و مقیاس‌پذیری رو در بعضی سیستم‌ها بهتر کند، اما برنامه باید نمایش موقت داده قدیمی و تعارض‌ها رو مدیریت کند. برای عملیات حساس مانند موجودی حساب یا تأیید پرداخت، باید تضمین سازگاری مناسب‌تری انتخاب کرد.

**Example** بعد از Payment موفق، صفحه گزارش ممکنه چند ثانیه بعد از Event به‌روز بشه؛ Pending رو به Client نشون می‌دم.

**Follow-up** What is Read-Your-Writes Consistency? · How can conflicting updates be resolved?

**کلیدواژه‌ها** Eventual Consistency Strong Consistency Replica Convergence Conflict Resolution

## 1736. What is a Message Broker and why is it used?

Message Broker چیست و چه مشکلی را در ارتباط بین سرویس‌ها حل می‌کند؟

> Message Broker پیام رو از Producer دریافت می‌کنه و آن رو برای Consumer یا Consumerها نگه می‌داره و تحویل می‌دهد. این واسط وابستگی زمانی بین سرویس‌ها رو کاهش می‌دهد، امکان Buffer کردن بار و Retry رو فراهم می‌کنه و پردازش ناهمگام رو ممکن می‌سازد. باید درباره تضمین تحویل، Acknowledgment، ترتیب پیام، تعداد دفعات پردازش و Dead Letter Queue تصمیم گرفت. RabbitMQ بیشتر برای الگوهای صف و مسیریابی پیام و Kafka برای Event Streaming و نگهداری جریان رویدادها شناخته می‌شوند.

**Example** OrderCreated رو در RabbitMQ یا Kafka منتشر می‌کنم و Notification Service با Retry مستقل مصرف می‌کنه.

**Follow-up** What is the difference between a Queue and a Topic? · What is a Dead Letter Queue?

**کلیدواژه‌ها** Message Broker Producer Consumer Acknowledgment Retry DLQ

## 1737. What is Event-Driven Architecture?

معماری Event-Driven چیست و چه تفاوتی با ارتباط مستقیم سرویس‌ها دارد؟

> در Event-Driven Architecture سرویس‌ها رویدادهای رخ‌داده رو منتشر می‌کنن و مصرف‌کنندگان مستقل به آن‌ها واکنش نشان می‌دن. برای مثال پس از ثبت سفارش، OrderCreated منتشر می‌شه و سرویس‌های انبار و اعلان آن رو مصرف می‌کنن. این معماری Coupling زمانی رو کاهش می‌دهد و توسعه مستقل رو آسان‌تر می‌کنه، اما ردیابی جریان، مدیریت ترتیب، تکرار پیام و سازگاری داده رو دشوارتر می‌کنه. Event باید معنای تجاری مشخص و قرارداد نسخه‌پذیر داشته باشد.

**Example** PaymentCaptured یک Event با eventId و schemaVersion هست و Consumerهای Billing و Analytics مستقل عمل می‌کنن.

**Follow-up** What is the difference between Command and Event? · How do you version event schemas?

**کلیدواژه‌ها** Event-Driven Architecture Event Producer Consumer Loose Coupling Schema Versioning

## 1738. What is the Saga Pattern?

Saga Pattern چیست و چگونه تراکنش بین چند Microservice را مدیریت می‌کند؟

> Saga یک تراکنش تجاری رو به چند Local Transaction در سرویس‌های مستقل تقسیم می‌کنه. اگر مرحله‌ای شکست بخورد، بسته به وضعیت فرایند، عملیات جبرانی برای خنثی یا اصلاح اثر مراحل قبلی اجرا می‌شه. در Choreography سرویس‌ها با Event به یکدیگر واکنش نشان می‌دن؛ در Orchestration یک هماهنگ‌کننده مراحل رو هدایت می‌کنه. Compensation الزاماً Rollback دیتابیسی نیست، بلکه می‌شهد یک عملیات تجاری جدید باشد. Timeout، Retry و Idempotency باید در طراحی لحاظ شوند.

**Example** اگر رزرو موجودی موفق و پرداخت شکست خورد، Saga دستور ReleaseStock رو صادر می‌کنه و وضعیت رو ثبت می‌کنه.

**Follow-up** What is the difference between Choreography and Orchestration? · Why is compensation not always a true rollback?

**کلیدواژه‌ها** Saga Local Transaction Compensation Choreography Orchestration

## 1739. What is Idempotency and how do you implement it?

Idempotency چیست و چطور از اجرای تکراری یک عملیات جلوگیری می‌کنید؟

> Idempotency یعنی تکرار یک درخواست با همان هویت منطقی، اثر نهایی تکراری ایجاد نکند. برای مثال اگر پاسخ درخواست پرداخت به‌علت Timeout به کلاینت نرسد، ارسال مجدد نباید پرداخت دوم بسازد. کلاینت یک Idempotency Key می‌فرستد و سرور آن رو با نتیجه یا وضعیت درخواست در Storage پایدار ثبت می‌کنه. ثبت کلید و ایجاد اثر تجاری باید به‌شکل اتمیک یا با سازوکار قابل‌بازیابی انجام شود و محدوده اعتبار کلید نیز مشخص باشد.

**Example** Retry پرداخت با همان Idempotency Key باید به همان وضعیت و نتیجه برسه و یک Charge جدید نسازه.

**Follow-up** How do you handle two concurrent requests with the same idempotency key? · Where should idempotency state be stored?

**کلیدواژه‌ها** Idempotency Idempotency Key Duplicate Request Atomicity Payment

## 1740. What is a Distributed Lock?

Distributed Lock چیست و چه زمانی به آن نیاز داریم؟

> Distributed Lock برای هماهنگ کردن دسترسی چند Process یا Instance به یک منبع مشترک استفاده می‌شه. برخلاف قفل حافظه‌ای، قفل باید بین Nodeها قابل مشاهده باشد. پیاده‌سازی معمولاً به Lease یا زمان انقضا نیاز داره تا قفل رهاشده برای همیشه باقی نماند. باید انقضای قفل، تمدید Lease، مالکیت قفل و احتمال اجرای هم‌زمان پس از توقف طولانی یک Client بررسی شود. برای حفاظت از داده حیاتی، Fencing Token یا کنترل اتمیک در خود دیتابیس می‌شهد لازم باشد.

**Example** برای Job انحصاری از Lease و Fencing Token استفاده می‌کنم و Storage فقط Token جدیدتر رو می‌پذیره.

**Follow-up** What is a Fencing Token? · Why can a Redis lock be unsafe in some failure scenarios?

**کلیدواژه‌ها** Distributed Lock Lease Fencing Token Race Condition Redis

## 1741. What is Rate Limiting and which algorithms can be used?

Rate Limiting چیست و چه الگوریتم‌هایی برای پیاده‌سازی آن وجود دارد؟

> Rate Limiting تعداد درخواست‌های مجاز یک کاربر، کلید یا منبع رو در یک بازه محدود می‌کنه تا از سوءاستفاده و اشباع سرویس جلوگیری شود. Fixed Window ساده است اما در مرز پنجره می‌شهد Burst ایجاد کند؛ Sliding Window محدودیت رو دقیق‌تر اعمال می‌کنه؛ Token Bucket امکان Burst کنترل‌شده می‌دهد و Leaky Bucket نرخ خروجی رو هموار می‌کنه. در معماری چند Instance باید شمارنده و تصمیم‌گیری به‌شکل هماهنگ، مثلاً با Redis، انجام شود.

**Example** برای API قیمت Token Bucket به ازای Tenant با عملیات اتمیک Redis می‌ذارم و پاسخ 429 می‌دم.

**Follow-up** What is the difference between Token Bucket and Leaky Bucket? · How do you design distributed rate limiting?

**کلیدواژه‌ها** Rate Limiting Fixed Window Sliding Window Token Bucket Leaky Bucket

## 1742. What is a Circuit Breaker?

Circuit Breaker چیست و چگونه از انتشار خطا بین سرویس‌ها جلوگیری می‌کند؟

> Circuit Breaker درخواست به سرویسی رو که پیوسته شکست می‌خورد موقتاً متوقف می‌کنه تا از مصرف بی‌فایده منابع و زنجیره‌ای شدن خطاها جلوگیری شود. در حالت Closed درخواست‌ها عبور می‌کنن؛ در Open درخواست‌ها سریع رد یا به مسیر جایگزین هدایت می‌شوند؛ در Half-Open تعداد محدودی درخواست آزمایشی برای بررسی بازیابی ارسال می‌شه. آستانه خطا، پنجره زمانی، Timeout و رفتار Fallback باید متناسب با سرویس تنظیم شوند.

**Example** اگر Payment Provider پشت سر هم Timeout داد Circuit باز می‌شه و درخواست‌های جدید با رفتار کنترل‌شده سریع Fail می‌شن.

**Follow-up** What is the difference between Circuit Breaker and Retry? · Why can aggressive retries make an outage worse?

**کلیدواژه‌ها** Circuit Breaker Closed Open Half-Open Retry Timeout Fallback

## 1743. What is the role of an API Gateway?

API Gateway چیست و چه تفاوتی با BFF دارد؟

> API Gateway نقطه ورودی مشترک برای درخواست‌های کلاینت است و می‌شهد Routing، احراز هویت، Rate Limiting، TLS Termination و سیاست‌های عمومی رو اجرا کند. BFF برای نیازهای یک نوع کلاینت، مثل وب یا موبایل، API متناسب فراهم می‌کنه و ممکن است چند Backend رو ترکیب کند. Gateway نباید به محل انباشته شدن منطق دامنه تبدیل شود؛ منطق کسب‌وکار باید در سرویس مالک آن باقی بماند. در بعضی معماری‌ها BFF پشت Gateway قرار می‌گیره.

**Example** Gateway درخواست /orders رو Route و Token رو بررسی می‌کنه؛ قواعد ثبت سفارش در OrdersService باقی می‌مونن.

**Follow-up** When should you use a BFF instead of a generic API Gateway? · What are the risks of putting business logic in an API Gateway?

**کلیدواژه‌ها** API Gateway BFF Routing Authentication Aggregation TLS

## 1744. What is Observability and what are its three pillars?

Observability چیست و سه ستون اصلی آن چه اطلاعاتی در اختیار تیم می‌گذارند؟

> Observability توانایی استنباط وضعیت داخلی سیستم از خروجی‌های قابل مشاهده آن هست. Logs جزئیات رویدادها رو ثبت می‌کنن؛ Metrics مقادیر عددی و روندهایی مثل نرخ خطا و Latency رو نشان می‌دن؛ Traces مسیر یک درخواست رو در چند سرویس دنبال می‌کنن. برای ارتباط این داده‌ها باید از شناسه‌هایی مثل Trace ID و ساختارهای استانداره استفاده کرد. داشبورد و Alert مناسب باید به تشخیص و اقدام منجر شود، نه صرفاً تولید حجم زیادی از داده.

**Example** Trace ID از Gateway تا Database و Broker منتقل می‌شه و با Histogram p95 و Error Log علت Latency رو پیدا می‌کنم.

**Follow-up** What is the difference between monitoring and observability? · What are RED and USE metrics?

**کلیدواژه‌ها** Observability Logging Metrics Distributed Tracing Trace ID RED USE

## 1745. What is Backpressure and how do you handle overload?

Backpressure چیست و وقتی نرخ ورودی از ظرفیت پردازش بیشتر است چطور آن را مدیریت می‌کنید؟

> Backpressure سازوکاری برای هماهنگ کردن نرخ تولید درخواست یا پیام با ظرفیت مصرف‌کننده هست. اگر Producer سریع‌تر از Consumer پیام تولید کند، صف می‌شهد رشد کند و باعث افزایش تأخیر یا تمام شدن حافظه شود. راهکارها شامل محدود کردن ورودی، کنترل تعداد پیامهای در حال پردازش، محدودیت اندازه صف، مقیاس‌دادن Consumer و Load Shedding هست. صرفاً افزایش ظرفیت Queue مشکل رو حل نمی‌کنه؛ باید نرخ ورود، نرخ پردازش و زمان انتظار رو پایش کرد.

**Example** اگر Queue Lag رشد کنه، Concurrency مصرف‌کننده رو با ظرفیت DB هماهنگ و ورودی رو کنترل می‌کنم.

**Follow-up** What is the difference between Backpressure and Rate Limiting? · What is Load Shedding and when should it be used?

**کلیدواژه‌ها** Backpressure Queue Depth Consumer Throughput Load Shedding Overload

## 1786. How do Round Robin and Least Connections load balancing differ?

Round Robin و Least Connections در Load Balancer چه تفاوتی دارند و Instance خراب چه می‌شود؟

> Round Robin درخواست‌ها رو به نوبت بین Instanceهای سالم پخش می‌کنه. Least Connections به Instance با اتصال فعال کمتر می‌فرسته و برای Requestهای مدت‌دار مفیدتره. Health Check Instance ناسالم رو از Pool خارج می‌کنه. برای HTTP Keep-alive و ظرفیت متفاوت باید Metric و Weight مناسب رو انتخاب کنم.

**Example** در API کوتاه Round Robin کافیه، ولی برای Streaming با اتصال‌های طولانی Least Connections رو بررسی می‌کنم. Readiness Probe مانع ارسال ترافیک به Pod ناآماده می‌شه.

**Follow-up** L4/L7، Weighted Round Robin، Health Check، Connection Draining.

**کلیدواژه‌ها** load balancer round robin least connections instance

## 1787. How would you scale PostgreSQL for rising reads and writes?

وقتی بار read/write PostgreSQL زیاد می‌شود چگونه Database Scaling را انجام می‌دهید؟

> اول Slow Query و EXPLAIN ANALYZE و Lockها رو بررسی می‌کنم. Index مناسب و Connection Pooling معمولاً قبل از افزایش ماشین کمک می‌کنن. Read Replica بار Read رو تقسیم می‌کنه و برای Read-after-write باید Lag رو مدیریت کرد. Partitioning حجم و Maintenance جدول رو بهتر می‌کنه. Sharding وقتی ظرفیت یک Primary واقعاً کمه داده و Write رو بین Nodeها تقسیم می‌کنه و پیچیدگی Query و Transaction رو بالا می‌بره.

**Example** در جدول سفارش ابتدا Index tenant_id و created_at و Pool مناسب می‌ذارم. گزارش‌های سنگین رو از Replica می‌گیرم و فقط با رشد واقعی Write به Sharding فکر می‌کنم.

**Follow-up** Indexing، Replication Lag، Shard Key، Partition Pruning، PgBouncer.

**کلیدواژه‌ها** database scaling PostgreSQL indexing read replica sharding partitioning connection pooling

## 1788. How do Cache Aside, Write Through and Write Behind differ?

Cache Aside، Write Through و Write Behind چه تفاوتی دارند و Cache Invalidation چگونه است؟

> در Cache Aside برنامه اول Cache رو می‌خونه و در Miss از دیتابیس می‌گیره و Cache می‌کنه. Write Through معمولاً Write رو همزمان به Cache و Storage معتبر منتقل می‌کنه. Write Behind ابتدا Write در Cache/Buffer پذیرفته و بعد Persist می‌شه که ریسک از دست رفتن داده داره. برای Data Staleness، TTL و Invalidation بعد Commit یا Event Version استفاده می‌کنم.

**Example** برای مشخصات کالا Redis Cache Aside با TTL و حذف Key بعد Update مناسب هست. برای موجودی و پرداخت دیتابیس Source of Truth باقی می‌مونه.

**Follow-up** TTL Jitter، Cache Stampede، Outbox، Consistency و Stale Read.

**کلیدواژه‌ها** cache aside write through write behind cache invalidation Redis

## 1789. What is Availability in the CAP theorem?

Availability در CAP چیست؟

> در CAP، Availability یعنی هر Request به یک Node غیرخراب در نهایت پاسخ معتبر دریافت کنه. این تعریف از SLO دسترس‌پذیری عملیاتی متفاوته. در زمان Network Partition، اگر هر دو سمت همچنان Read/Write بپذیرن ممکنه Strong Consistency رو از دست بدن.

**Example** در سرویس پیشنهاد محصول می‌تونم داده کمی قدیمی نمایش بدم تا هنگام قطع ارتباط Regionها سرویس در دسترس بمونه.

**Follow-up** CAP، Network Partition، AP و Eventual Consistency.

**کلیدواژه‌ها** availability CAP AP

## 1790. What is Consistency in the CAP theorem?

Consistency در CAP چیست؟

> Consistency در CAP معمولاً به Linearizability اشاره داره؛ عملیات‌ها طوری دیده می‌شن که انگار روی یک Copy واحد با ترتیب زمانی سازگار اجرا شدن. در Partition برای حفظ این رفتار ممکنه بعضی Requestها Reject یا منتظر بمونن.

**Example** در تخصیص آخرین بلیت، دو Region نباید هر کدوم فروش موفق مستقل ثبت کنن. Writer/Quorum معتبر رو انتخاب می‌کنم.

**Follow-up** Linearizability، CP، Quorum و تفاوت با ACID Consistency.

**کلیدواژه‌ها** consistency CAP strong consistency linearizability CP

## 1791. What is Partition Tolerance in a distributed system?

Partition Tolerance در CAP چیست؟

> Partition Tolerance یعنی سیستم بتونه با قطع یا تأخیر شدید ارتباط بین بخش‌های شبکه رفتار از پیش تعریف‌شده داشته باشه. چون شبکه ممکنه Partition بشه، در اون وضعیت باید بین تضمین Consistency و Availability تصمیم بگیریم.

**Example** اگر دو Data Center نتونن با هم ارتباط برقرار کنن، سیستم Inventory یا درخواست بخش اقلیت رو متوقف می‌کنه یا با قبول ریسک ناسازگاری ادامه می‌ده.

**Follow-up** CAP، Split Brain، Quorum، Network Timeout.

**کلیدواژه‌ها** partition tolerance CAP network partition

## 1792. How does a message broker handle order events and failed consumers?

در سیستم سفارش چرا Message Broker مناسب است و با Down شدن Consumer و پیام تکراری چه می‌کنید؟

> Broker پردازش‌های غیرهمزمان رو از مسیر ثبت سفارش جدا می‌کنه. RabbitMQ معمولاً Queue و ACK، Kafka Log پارتیشن‌بندی‌شده و Offset داره. اگر Consumer Down بشه پیام طبق Durability/Retention باقی می‌مونه و بعد دوباره مصرف می‌شه. برای Duplicate از eventId و Transactional Deduplication استفاده و بعد از Retry محدود پیام ناموفق رو به DLQ یا Error Topic منتقل می‌کنم.

**Example** OrderCreated برای ارسال SMS و Email منتشر می‌شه و پرداخت با قرارداد Saga مدیریت می‌شه تا شکست یا تکرار پیام اثر تجاری دو بار ایجاد نکنه.

**Follow-up** Queue vs Stream، ACK، Offset، DLQ، Outbox و Idempotency.

**کلیدواژه‌ها** message broker RabbitMQ Kafka consumer failure message queue event streaming

## 1793. What is orchestration in distributed workflows?

Orchestration در Distributed System و Saga چیست؟

> در Orchestration یک Coordinator مسئول مدیریت جریان Workflow بین سرویس‌های مستقل هست. این Coordinator ترتیب مراحل رو مشخص می‌کنه، Commandها رو ارسال می‌کنه، نتیجه هر مرحله رو ثبت می‌کنه و در صورت شکست، عملیات Retry یا Compensation رو انجام می‌ده. برخلاف Choreography، جریان اجرای فرآیند به‌صورت متمرکز مدیریت می‌شه و مانیتورینگ و عیب‌یابی راحت‌تره. البته وضعیت Workflow باید به‌صورت پایدار ذخیره بشه تا در صورت Crash، پردازش از آخرین مرحله معتبر ادامه پیدا کنه. همچنین برای جلوگیری از اثر تکراری Commandها، عملیات سرویس‌ها رو Idempotent طراحی می‌کنم.

**Example** فرض کن در Checkout Saga، ابتدا ReserveStock، سپس ChargePayment و در نهایت ConfirmOrder اجرا می‌شه. اگر پرداخت به‌صورت قطعی شکست بخوره، Orchestrator با ارسال Command مربوط به ReleaseStock، موجودی رزروشده رو آزاد می‌کنه و سفارش رو به وضعیت Failed منتقل می‌کنه.

**Follow-up** Saga State Machine، Compensation، Timeout، Idempotency.

**کلیدواژه‌ها** orchestration saga workflow coordinator

## 1794. What is choreography in Event-driven Architecture?

Choreography در Event-driven Architecture چیست؟

> در Choreography سرویس‌ها با Publish/Subscribe به Eventها واکنش می‌دن و Coordinator مرکزی برای ترتیب همه مراحل وجود نداره. Coupling مستقیم کمتر می‌شه، ولی Tracking فرآیند، Loop و مدیریت خطا پیچیده‌تره. Correlation ID و قرارداد Event مهمن.

**Example** OrderCreated باعث ReserveStock می‌شه و StockReserved موجب آغاز پرداخت. PaymentFailed باعث آزادسازی موجودی می‌شه.

**Follow-up** Saga، Event Contracts، Observability، Eventual Consistency.

**کلیدواژه‌ها** choreography event driven saga

## 1795. What is an Idempotency Key and which layer should enforce it?

Idempotency Key چیست و در کدام لایه باید از پرداخت تکراری جلوگیری کرد؟

> Idempotency Key شناسه ثابت یک Intent تجاریه که Client یا Caller همراه Retry می‌فرسته. در Boundary API Key و Fingerprint ورودی رو می‌گیرم و در Application/Persistence با Unique Constraint روی tenant، operation و key ثبت می‌کنم. نتیجه و State رو Transactional ذخیره می‌کنم. اگر همون Key با Payload متفاوت رسید Reject می‌کنم. برای Payment Provider هم Key معتبر و Status reconciliation لازمه.

**Example** اگر پاسخ بانک Timeout شد، Retry همون Key به نتیجه قبلی یا وضعیت pending می‌رسه و Charge جدید بدون بررسی ایجاد نمی‌شه.

**Follow-up** Unique Constraint، In-flight request، TTL، Outbox، Provider reconciliation.

**کلیدواژه‌ها** idempotency key payment retry duplicate layer

## 1796. What is an Event Emitter and how does it differ from a Message Broker?

Event Emitter چیست و چه تفاوتی با Message Broker دارد؟

> Event Emitter یک Pub/Sub داخل Process فراهم می‌کنه که به Listenerهای ثبت‌شده Event می‌فرسته. Broker بین Processها و سرویس‌ها حمل پیام، Buffer، Delivery و گاهی Persistence فراهم می‌کنه. Event Emitter عادی هنگام Restart داده رو حفظ نمی‌کنه.

**Example** در Node برای Log یک تغییر Local از EventEmitter استفاده می‌کنم. برای SendInvoice بعد از سفارش از Kafka/RabbitMQ و Consumer قابل Retry استفاده می‌کنم.

**Follow-up** EventEmitter.on/emit/off، durability، ACK و event-driven.

**کلیدواژه‌ها** event emitter message broker Node.js EventEmitter

## 1797. What is Read Replication and how do you handle replica lag?

Read Replica چیست و Replication Lag را چگونه مدیریت می‌کنید؟

> Replica نسخه‌ای از داده Primary هست که تغییرات رو از Log یا Stream دریافت می‌کنه و می‌تونه بخشی از بار Read رو پاسخ بده. در Asynchronous Replication ممکنه عقب باشه. برای Read-after-write حساس از Primary یا Consistency Token استفاده می‌کنم.

**Example** بعد از ثبت سفارش صفحه تأیید رو از Primary می‌خونم، ولی گزارش‌های تاریخی رو به Replica می‌فرستم.

**Follow-up** Replication Lag، Synchronous replication، Read-your-writes و Failover.

**کلیدواژه‌ها** read replica replication lag primary

## 1798. What is Connection Pooling and how do you size it?

Connection Pooling چیست و برای چند Pod چگونه اندازه‌گیری می‌شود؟

> Pool اتصال‌های آماده رو بین Requestها Reuse می‌کنه تا Handshake و تعداد Connection کنترل بشه. ظرفیت کل برابر مجموع Poolهای Instanceها و کارهای Background هست. اندازه زیاد می‌تونه دیتابیس رو Saturate کنه، اندازه کم Queue Wait ایجاد می‌کنه. بر اساس Metrics و محدودیت دیتابیس تنظیم می‌کنم.

**Example** اگر دیتابیس فقط ۱۰۰ Connection قابل استفاده داره و ۵ Pod داریم، بودجه Workerها و Admin رو جدا می‌کنم و مثلاً Pool کوچک‌تر از ۲۰ برای هر Pod می‌ذارم.

**Follow-up** PgBouncer، Max Connections، Pool Timeout، Saturation.

**کلیدواژه‌ها** connection pooling database pod

## 1799. What is a Dead Letter Queue in distributed messaging?

Dead Letter Queue چیست و چه زمانی پیام به آن منتقل می‌شود؟

> DLQ جایی برای پیام‌هایی هست که بعد از Retry محدود، Reject یا خطای غیرقابل بازیابی نیاز به بررسی دارن. پیام رو با شناسه، علت و تعداد تلاش قابل مشاهده نگه می‌دارم و بعد از رفع مشکل Redrive کنترل‌شده انجام می‌دم. DLQ به‌تنهایی پیام رو اصلاح نمی‌کنه.

**Example** اگر Address یک سفارش نامعتبر باشه بعد از خطای Permanent به DLQ می‌ره تا بقیه سفارش‌ها معطل نشن.

**Follow-up** Poison Message، Retry Backoff، Redrive، DLX، Error topic.

**کلیدواژه‌ها** dead letter queue DLQ messaging retry

## 1800. What is Statelessness in horizontally scaled applications?

Stateless Service چیست و چرا برای Horizontal Scaling مهم است؟

> Stateless یعنی اطلاعات لازم برای پردازش Request به حافظه محلی یک Instance وابسته نباشه. Session و داده پایدار رو در Storage مشترک نگه می‌دارم و برای Cache محلی محدودیت Consistency در نظر می‌گیرم. Load Balancer می‌تونه Request بعدی رو به Instance دیگه بده.

**Example** در API سفارش Session کاربر در Redis یا Token معتبر قرار داره و Restart یک Pod باعث از دست رفتن سفارش نمی‌شه.

**Follow-up** Session Store، Sticky Sessions، Stateful workloads و Horizontal Scaling.

**کلیدواژه‌ها** stateless service horizontal scaling

## 1801. What is the difference between SLA, SLO and SLI?

تفاوت SLA، SLO و SLI چیست؟

> SLI Metric اندازه‌گیری‌شده کیفیت سرویسه، مثل درصد پاسخ‌های موفق. SLO هدف داخلی اون Metric در بازه مشخصه. SLA تعهد قراردادی با مشتریه که ممکنه پیامد نقض داشته باشه. Error Budget اختلاف هدف SLO با ۱۰۰ درصد رو مدیریت می‌کنه.

**Example** برای Checkout SLI درصد Request موفق زیر ۵۰۰ms، SLO برابر 99.9% در ماه و SLA طبق قرارداد تعریف می‌شه.

**Follow-up** Error Budget، Availability، Alert burn rate و Latency.

**کلیدواژه‌ها** SLA SLO SLI availability error budget

## 1802. What is a Single Point of Failure and how do you remove it?

Single Point of Failure چیست و چطور آن را حذف می‌کنید؟

> SPOF جزئیه که خرابی اون کل مسیر حیاتی رو از دسترس خارج می‌کنه. Dependency Graph رو بررسی و Replication، Redundancy، Failover و Isolation رو متناسب با RTO/RPO طراحی می‌کنم. چند Replica که همه به یک Storage یا Zone مشترک وابسته باشن هنوز ممکنه Failure Domain مشترک داشته باشن.

**Example** سه API Pod با یک Redis بدون Failover همچنان SPOF دارن اگر همه Auth به Redis وابسته باشه. Failover و Recovery رو در محیط کنترل‌شده تست می‌کنم.

**Follow-up** Failure Domain، Redundancy، Quorum، Disaster Recovery و Chaos Test.

**کلیدواژه‌ها** single point of failure SPOF redundancy failover

## 2019. How do you design a multi-service payment workflow that preserves financial correctness?

چطور یک سیستم پردازش پرداخت با چند سرویس طراحی می‌کنی که خطاهای جزئی مانع صحت مالی نشوند؟

> Invariantهای مبلغ، وضعیت و یکتایی اثر را در مرجع قابل Audit تعریف می‌کنم. عملیات داخلی را تراکنشی، ارتباط بیرونی را Idempotent و وضعیت مبهم را قابل Reconciliation می‌کنم. برای هماهنگی چندمرحله‌ای، ماشین وضعیت پایدار، Outbox، Retry محدود، مسیر جبران و رسیدگی دستی تعریف می‌کنم. موفقیت تنها پاسخ HTTP نیست؛ تطبیق مالی، صحت وضعیت و بازیابی را معیار قرار می‌دهم.

**Example** Payment با Idempotency Key و Ledger ثبت می‌شود؛ اگر پاسخ بانک مبهم بود وضعیت Pending و Reconciliation داریم و اعلان جداگانه است.

**Follow-up** payment ledger، idempotency، reconciliation، state machine، saga.

**کلیدواژه‌ها** payment ledger، idempotency، reconciliation، state machine، saga

## 2036. How do you define a good user experience under eventual consistency?

چطور برای Eventual Consistency تجربهٔ کاربری قابل قبول تعریف می‌کنی؟

> مشخص می‌کنم کدام جریان به خواندن فوری نیاز دارد و کدام Projection می‌تواند عقب باشد. برای تغییرات خود کاربر، Read Your Writes یا پاسخ نسخه‌دار و مسیر خواندن معتبر در نظر می‌گیرم. برای پردازش دیرهنگام وضعیت Pending، سقف تأخیر، امکان Reconciliation و مشاهدهٔ وضعیت تعریف می‌شود. هدف تازگی باید از نیاز محصول و صحت داده استخراج شود.

**Example** پس از پرداخت وضعیت Pending به همراه شناسه و زمان مورد انتظار نشان داده می‌شود. مشتری با نسخه معتبر می‌تواند تغییر خود را ببیند.

**Follow-up** eventual consistency، user experience، pending state، reconciliation، freshness.

**کلیدواژه‌ها** eventual consistency، user experience، pending state، reconciliation، freshness

## 2039. How do SLOs and error budgets guide product and reliability decisions?

چطور SLO و Error Budget را به تصمیم‌های توسعه و عملیات متصل می‌کنی؟

> از شاخص مبتنی بر تجربهٔ کاربر مانند نرخ موفقیت درخواست‌های معتبر و هدف Latency شروع می‌کنم. SLO و پنجرهٔ زمانی با مالکان محصول و سرویس توافق می‌شوند. هشدار براساس سرعت مصرف بودجهٔ خطا تعریف می‌شود و در صورت مصرف بیش از حد، کار اصلاح قابلیت اطمینان اولویت می‌گیرد. بودجهٔ خطا نباید مجوز نادیده‌گرفتن امنیت یا صحت داده باشد.

**Example** با SLO 99.9% در پنجره ۳۰روزه، پس از مصرف غیرعادی بودجه خطا، انتشارهای پرریسک را تا رفع علت محدود می‌کنم.

**Follow-up** SLO، SLI، error budget، burn rate، reliability policy.

**کلیدواژه‌ها** SLO، SLI، error budget، burn rate، reliability policy
---
برای مطالعهٔ بیشتر · [GitHub incident](https://github.blog/news-insights/company-news/github-availability-report-december-2020/) · [AWS Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) · [SRE](https://sre.google/sre-book/handling-overload/) · [SRE](https://sre.google/sre-book/monitoring-distributed-systems/)

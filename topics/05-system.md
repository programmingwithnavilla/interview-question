# System Design

## 065. How do you start a system design interview and estimate capacity? ★

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

> اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تواند منتظر بماند. بعد مسیر یک خواندن و یک نوشتن را می‌کشم. از روی همین دو مسیر می‌شود فهمید کجا به ایندکس، کش، صف یا نمونهٔ بیشتر نیاز داریم.

فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

**کلیدواژه‌ها** system design estimation ظرفیت تخمین throughput rps qps concurrency طراحی سامانه

## 066. How would you design a highly available order service? ★

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

> اول بررسی می‌کنم با حذف یک ماشین یا یک ناحیه چه چیزی از کار می‌افتد. API را در چند ناحیه پشت load balancer می‌گذارم. برای DB هم replica، انتخاب رهبر و جلوگیری از نوشتن هم‌زمان دو رهبر لازم است. در آخر باید نشان بدهم ظرفیت باقی‌مانده جواب پیک را می‌دهد.

مثلاً با ۶ Pod در ۳ ناحیه، خرابی یک ناحیه ۴ Pod باقی می‌گذارد. اگر پیک به ۵ نیاز دارد طرح کافی نیست. قطع یک ناحیه را آزمایش می‌کنم و نرخ موفقیت، تأخیر و دادهٔ ازدست‌رفته را می‌سنجم.

**کلیدواژه‌ها** HA high availability دسترس پذیری بالا failover replica redundancy SPOF های اویلیبیلیتی

## 067. How do vertical scaling, horizontal scaling, replication and sharding differ? ★

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

> اگر به همان ماشین CPU و RAM اضافه کنم مقیاس عمودی است. اگر تعداد ماشین‌ها را بیشتر کنم افقی است. Replica کپی همان داده است و به خواندن و بازیابی کمک می‌کند. در Sharding هر گره بخشی از داده را نگه می‌دارد تا بار ذخیره و نوشتن پخش شود.

برای کاتالوگ با ۹۵٪ خواندن ابتدا plan و cache، سپس read replica را بررسی می‌کنم. اگر نوشتن یک tenant بسیار داغ است، شارد صرفاً با tenantId فشار او را پخش نمی‌کند. کلید را از الگوی بار انتخاب می‌کنم.

**کلیدواژه‌ها** scale up out horizontal vertical scalability replication scaling مقیاس پذیری رپلیکا شارد

## 068. How would you sell 100 tickets under 10,000 concurrent requests? ★

فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.

> مهم‌ترین شرط این است که فروش و رزرو معتبر جمعاً از ۱۰۰ بیشتر نشود. کم کردن ظرفیت و ثبت رزرو موقت را در یک تراکنش انجام می‌دهم. پرداخت بیرون تراکنش است. موقع تأیید یا انقضا فقط یکی از این دو عملیات باید بتواند وضعیت رزرو را عوض کند.

اگر پرداخت بعد از انقضا رسید، وضعیت را خودکار به sold تغییر نمی‌دهم و طبق قرارداد بازپرداخت یا تطبیق می‌کنم. آزمون بار باید نشان دهد مجموع رزرو معتبر و فروش از ۱۰۰ بیشتر نشده، درخواست تکراری اثر اضافه ندارد و رزرو مرده آزاد می‌شود.

```sql
UPDATE events SET available=available-1
WHERE id=$1 AND available>0 RETURNING id;
-- Insert reservation in the same transaction on success.
```

**کلیدواژه‌ها** flash sale ticket booking oversell concurrency رزرو بلیت خرید همزمان ظرفیت

## 069. How would you design a URL shortener at scale? ★

یک URL Shortener در مقیاس بالا طراحی کنید.

> برای هر لینک شناسهٔ یکتا می‌سازم و نمایش Base62 آن را به عنوان کد کوتاه می‌دهم. موقع باز کردن لینک، اول کش و بعد جدول نگاشت را می‌خوانم. اگر مقصد قابل تغییر باشد redirect موقت می‌دهم. آمار کلیک را جدا ثبت می‌کنم تا باز شدن لینک معطل نماند.

با ۱ میلیون لینک روزانه، در ۵ سال حدود ۱٫۸۲۵ میلیارد لینک داریم. فضای ۶ رقم Base62 حدود ۵۶٫۸ میلیارد است. این ظرفیت مانع تصادم کد تصادفی نمی‌شود و قید یکتا لازم است. شمارش کلیک را غیرهم‌زمان و مقصد را از نظر سوءاستفاده کنترل می‌کنم.

**کلیدواژه‌ها** کوتاه کننده لینک short url base62 redirect 301 302 design

## 070. How would you build a distributed rate limiter? ★

Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟

> اگر روی هر پاد جدا سقف بگذارم، سهمیهٔ کاربر با تعداد پادها تغییر می‌کند. در Token Bucket برای هر کاربر و مسیر یک سطل مشترک در Redis دارم. محاسبهٔ توکن‌های اضافه‌شده و مصرف توکن باید اتمیک باشد. اگر توکن نداشت 429 و زمان انتظار می‌دهم.

با ظرفیت ۲۰ و نرخ ۵ در ثانیه، پس از مصرف فوری ۲۰ توکن، ۲۰۰ms بعد یکی آزاد است. شمارندهٔ محلی با ۴ Pod ممکن است چهار برابر اجازه بدهد. برای خرابی Redis مسیر پرداخت را محدود و برای خواندن عمومی سقف محلی موقت می‌گذارم.

**کلیدواژه‌ها** token bucket sliding window leaky bucket fixed window ریت لیمیت محدودیت نرخ 429

## 071. Why might an order disappear immediately after a successful write?

کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟

> اول نگاه می‌کنم نوشتن و خواندن از کدام دیتابیس بوده. ممکن است سفارش روی primary ثبت شده ولی replica هنوز به آن نرسیده باشد. برای نمایش بلافاصله بعد از خرید از primary می‌خوانم یا صبر می‌کنم تا replica به نسخهٔ ثبت‌شده برسد.

نمونهٔ مستند GitHub از رخداد نوامبر ۲۰۲۰ نشان می‌دهد عقب‌ماندگی MySQL و افزایش کوئری‌ها باعث شد بخشی از درخواست‌های توکن GitHub App روی دادهٔ قدیمی شکست بخورد. سناریوی سفارش کاربرد همین درس است. retry بدون سقف بار را بیشتر می‌کند.

**کلیدواژه‌ها** read after write read your writes stale replication lag eventual consistency تاخیر رپلیکا

## 072. How does CAP apply during a network partition?

CAP را با قطع ارتباط دو ناحیه توضیح دهید.

> وقتی ارتباط دو ناحیه قطع می‌شود، اگر هر دو آخرین صندلی را بفروشند دیگر نمی‌توانیم یک وضعیت سازگار داشته باشیم. برای رزرو فقط سمت دارای حق نوشتن را فعال نگه می‌دارم. برای شمارندهٔ لایک می‌توان هر دو سمت را باز گذاشت و بعداً تغییرات را ادغام کرد.

برای آخرین صندلی فقط سمت دارای حق نوشتن رزرو قطعی می‌دهد. برای شمارندهٔ پسند هر دو سمت می‌توانند تغییر را بپذیرند و بعد ادغام کنند. availability در CAP با درصد uptime یکسان نیست.

**کلیدواژه‌ها** consistency availability partition tolerance CP AP سازگاری نهایی strong

## 073. How do RTO, RPO, SLO and SLA differ?

فرق RTO و RPO و SLO و SLA چیست؟

> RTO می‌گوید تا چه مدت باید سرویس را برگردانیم. RPO می‌گوید از دست رفتن دادهٔ چه بازه‌ای قابل قبول است. SLI چیزی است که می‌سنجیم، SLO هدف تیم برای آن شاخص است و SLA تعهدی است که به مشتری داده‌ایم.

برای RTO سی دقیقه و RPO پنج دقیقه باید بازیابی واقعی و به‌روز بودن log را تست کرد. SLO زمانی ۹۹٫۹٪ در ۳۰ روز حدود ۴۳ دقیقه و ۱۲ ثانیه بودجهٔ قطعی دارد. در SLO مبتنی بر درخواست، بودجه با تعداد درخواست سنجیده می‌شود.

**کلیدواژه‌ها** disaster recovery backup بازیابی بحران 99.9 SLI error budget

## 074. How would you design an email, SMS and push notification service?

یک سیستم اعلان ایمیل، پیامک و پوش طراحی کنید.

> با ثبت رویداد، برای هر گیرنده و هر کانال یک کار مستقل می‌سازم. اگر سرویس پیامک قطع شد، ارسال ایمیل باید ادامه پیدا کند. کلید ترکیبی رویداد، گیرنده و کانال جلوی ایجاد دو کار یکسان را می‌گیرد.

اگر پیامک قطع شد ایمیل نباید معطل بماند. برای timeout ارسال از شناسهٔ ارائه‌دهنده نتیجه را تطبیق می‌دهم. پیام رمز یک‌بارمصرف منقضی را دوباره نمی‌فرستم. نرخ تحویل و سن صف را به تفکیک کانال می‌سنجم.

**کلیدواژه‌ها** notification service fan out sms ایمیل نوتیفیکیشن

## 075. How would you design chat for 100,000 concurrent connections?

یک چت با ۱۰۰هزار اتصال هم‌زمان طراحی کنید.

> اتصال‌ها بین چند Gateway تقسیم می‌شوند. پیام را با شمارهٔ ترتیبی داخل همان گفتگو ذخیره می‌کنم و بعد به Gateway گیرنده می‌رسانم. اگر گیرنده آفلاین بود، موقع برگشت از روی آخرین شمارهٔ دریافتی ادامه می‌دهد.

اگر هر Gateway در تست با heartbeat و اندازهٔ پیام واقعی ۱۰هزار اتصال را تحمل کند، ۱۰ حداقل خام است. برای خرابی و طوفان reconnect حاشیه ظرفیت و jitter لازم دارم. برای گروه بزرگ می‌توان به‌جای کپی برای هر عضو، تاریخچهٔ مشترک و cursor داشت.

**کلیدواژه‌ها** chat design websocket presence message history آنلاین پیام رسان

## 076. How do you prevent cascading failures from a slow dependency?

اگر یک سرویس پایین‌دستی کند شود چطور جلوی خرابی زنجیره‌ای را می‌گیرید؟

> نمی‌گذارم کندی یک سرویس تمام اتصال‌ها را مصرف کند. برای هر وابستگی مهلت و سقف هم‌زمانی جدا می‌گذارم. اگر خطا ادامه داشت با circuit breaker موقتاً تماس را قطع و بعد با چند درخواست محدود وضعیت را امتحان می‌کنم.

برای صفحهٔ کالا پیشنهادهای شخصی را می‌توان حذف کرد اما قیمت نامعتبر را قطعی نشان نمی‌دهم. سه لایه با سه تلاش در هر لایه ممکن است ۲۷ درخواست به مقصد بفرستند. retry را در یک نقطه با بودجه محدود می‌کنم.

**کلیدواژه‌ها** timeout retry circuit breaker bulkhead graceful degradation cascading failure تاب آوری

## 077. How do L4 and L7 load balancing differ?

توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟

> L4 از اطلاعات اتصال مثل IP و پورت برای انتخاب مقصد استفاده می‌کند. L7 مسیر HTTP را هم می‌فهمد و می‌تواند مثلاً /orders را جدا بفرستد. برای درخواست‌های هم‌اندازه round robin خوب است. برای اتصال‌های طولانی تعداد اتصال فعال هم اهمیت دارد.

برای اتصال‌های طولانی WebSocket تعداد اتصال شاخص بهتری از تعداد درخواست است ولی هزینهٔ پیام‌ها هم مهم است. برای cache توزیع‌شده، consistent hashing جابه‌جایی کلید هنگام تغییر تعداد گره‌ها را کاهش می‌دهد.

**کلیدواژه‌ها** load balancer round robin least connections consistent hashing لود بالانسر

## 488. Capacity estimation — What concurrency should you expect?

**Scenario** در پیک ۶۰۰۰ درخواست در ثانیه با متوسط ۲۵۰ms، سهم خواندن ۹۰٪ و پاسخ متوسط ۲۰KB است.

چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟

> طبق قانون لیتل، ۶۰۰۰ ضربدر ۰٫۲۵ یعنی حدود ۱۵۰۰ درخواست در حال اجرا در حالت پایدار.

## 489. Capacity estimation — What is the read rate?

نرخ خواندن را چطور حساب کنیم؟

> ۵۴۰۰ خواندن و ۶۰۰ نوشتن در ثانیه، مبنای آزمون بار جداگانهٔ دو مسیر است.

## 490. Capacity estimation — How much outbound bandwidth is needed?

چه میزان پهنای باند خروجی نیاز داریم؟

> حدود ۱۲۰ مگابایت در ثانیه یا ۹۶۰ مگابیت، پیش از سربار و فشرده‌سازی.

## 491. Capacity estimation — How many 500 RPS instances are necessary?

چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟

> حداقل خام ۱۲ نمونه. برای تحمل خرابی یک نمونه در همین پیک دست‌کم ۱۳ نمونه لازم است.

## 492. Capacity estimation — What if a cache absorbs 80 percent of reads?

اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

> ۱۰۸۰ خواندن در ثانیه به مبدأ می‌رسد. از ظرفیت نوشتن چیزی کم نشده است.

## 493. Capacity estimation — Can p99 replace the mean in Little's law?

آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟

> نه. قانون از میانگین زمان حضور و نرخ پایدار استفاده می‌کند. صدک برای هدف تأخیر جداست.

## 494. Capacity estimation — How do you test a traffic burst?

چطور جهش ناگهانی ترافیک را تست کنیم؟

> نرخ را ناگهانی از بار عادی به پیک می‌رسانم و زمان بازیابی، خطا و عمق صف را می‌سنجم.

## 495. Multi-zone reliability — Can the fleet survive one zone loss?

**Scenario** سه ناحیه هر کدام ۴ نمونه با ظرفیت ۲۰۰ درخواست در ثانیه دارند. پیک ۱۸۰۰ است.

آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

> با از دست دادن یک ناحیه فقط ۸ نمونه می‌ماند. هر کدام ۲۰۰ درخواست را جواب می‌دهد، یعنی ظرفیت ۱۶۰۰ است. در پیک هنوز ۲۰۰ درخواست در ثانیه کم می‌آوریم.

## 496. Multi-zone reliability — How many equal replicas per zone suffice?

چند Replica یکسان در هر Zone کافی است؟

> حداقل پنج نمونه در هر ناحیه تا پس از خرابی، ده نمونه ظرفیت ۲۰۰۰ بدهند.

## 497. Multi-zone reliability — Why use anti-affinity?

Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

> قرارگرفتن همهٔ نسخه‌ها روی یک میزبان باعث خرابی مشترک می‌شود.

## 498. Multi-zone reliability — Why is multi-zone compute insufficient?

چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟

> دیتابیس، صف، مسیر شبکه و مدیریت هویت هم نباید نقطهٔ تک‌خرابی باشند.

## 499. Multi-zone reliability — How do you verify failover?

چطور Failover را آزمایش کنیم؟

> یک ناحیه را در آزمون کنترل‌شده خارج می‌کنم و تأخیر، نرخ موفقیت و صحت داده را می‌سنجم.

## 500. Primary failover — What is split brain?

**Scenario** رهبر دیتابیس از شبکه جدا شده ولی هنوز به بخشی از برنامه پاسخ می‌دهد.

Split Brain چیست؟

> دو نویسنده خود را رهبر می‌دانند و تغییرات ناسازگار می‌پذیرند.

## 501. Primary failover — How does fencing help?

Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟

> منبع مقصد عملیات با نسل رهبری قدیمی را رد می‌کند حتی اگر پردازش قبلی دوباره فعال شود.

## 502. Primary failover — Why require quorum?

چرا برای انتخاب رهبر به Quorum نیاز داریم؟

> اکثریت‌های معتبر عضو مشترک دارند و اجماع مانع انتخاب مستقل دو رهبر معتبر در یک دوره می‌شود.

## 503. Primary failover — Which replica should be promoted?

کدام Replica را به Primary ارتقا دهیم؟

> گره واجد شرایط با تاریخچهٔ معتبر و بیشترین پیشرفت تأییدشده را طبق پروتکل انتخاب می‌کنم.

## 504. Primary failover — When can failover lose acknowledged data?

چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟

> اگر ثبت روی primary قبل از رسیدن به کپی منتخب تأیید شده و سپس primary از دست برود.

## 505. Data partitioning — How do you choose a shard key?

**Scenario** ۹۰٪ سفارش‌ها بین هزار فروشگاه پخش‌اند و یک فروشگاه به تنهایی ۱۰٪ بار دارد.

چطور Shard Key انتخاب کنیم؟

> توزیع یکنواخت، محل تراکنش و الگوی خواندن را با دادهٔ واقعی مقایسه می‌کنم.

## 506. Data partitioning — Hash or range partitioning?

تفاوت پارتیشن‌بندی Hash و Range چیست؟

> هش برای توزیع، بازه برای پیمایش مرتب بهتر است. بازهٔ زمانی تازه ممکن است داغ شود.

## 507. Data partitioning — How do you split a heavy tenant?

چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

> شناسهٔ فروشگاه را با سطل محاسبه‌شده از orderId ترکیب و هزینهٔ گزارش چندبخشی را می‌پذیرم.

## 508. Data partitioning — What is scatter-gather?

Scatter-Gather چیست؟

> در نبود کلید مسیریابی، پرس‌وجو به چند شارد می‌رود و پاسخ‌ها تجمیع می‌شوند. کندترین عضو مهم می‌شود.

## 509. Data partitioning — How do you reshard online?

چطور Resharding را بدون قطع سرویس انجام دهیم؟

> کپی اولیه، دریافت تغییرات جدید، تطبیق و تغییر مالکیت نسخه‌دار را با مسیر بازگشت اجرا می‌کنم.

## 510. Distributed IDs — UUID or sequence?

**Scenario** سه مرکز داده بدون تماس در هر درخواست باید شناسهٔ یکتای سفارش بسازند.

برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟

> UUID تولید مستقل می‌دهد. شمارندهٔ مرکزی مرتب‌تر است ولی هماهنگی و وابستگی ایجاد می‌کند.

## 511. Distributed IDs — How does a Snowflake-style ID work?

شناسه Snowflake چطور ساخته می‌شود؟

> زمان، شناسهٔ یکتای مولد و شمارندهٔ همان بازه در بخش‌های جدا قرار می‌گیرند.

## 512. Distributed IDs — What if the clock moves backward?

اگر ساعت سیستم عقب برود چه کنیم؟

> تولید را تا زمان امن متوقف یا از ساعت منطقی کنترل‌شده استفاده می‌کنم تا شناسه تکرار نشود.

## 513. Distributed IDs — Can ID order prove causality?

آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟

> خیر. اختلاف ساعت و پردازش موازی ترتیب واقعی وابستگی را تضمین نمی‌کند.

## 514. Distributed IDs — How do allocated ID ranges scale?

چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

> هر گره بلوک مستقل می‌گیرد و محلی مصرف می‌کند. در خرابی ممکن است شماره‌ها فاصله پیدا کنند.

## 515. Consistency choices — What is read-your-writes?

**Scenario** کاربر آدرس را عوض می‌کند، سفارش می‌دهد و هم‌زمان اپ دومش را باز می‌کند.

Read Your Writes چیست؟

> اگر کاربر همین الان آدرسش را عوض کرده، در صفحهٔ بعد باید همان آدرس یا نسخه‌ای جدیدتر را ببیند، حتی اگر بقیهٔ کاربرها هنوز نسخهٔ قبلی را ببینند.

## 516. Consistency choices — What are monotonic reads?

Monotonic Reads یعنی چه؟

> پس از مشاهدهٔ نسخهٔ ۸ همان نشست نباید با رفتن به کپی دیگر نسخهٔ ۷ ببیند.

## 517. Consistency choices — Where is causal consistency useful?

Causal Consistency کجا به کار می‌آید؟

> پاسخ به تغییر آدرس نباید قبل از خود تغییر برای مشاهده‌گر نمایان شود.

## 518. Consistency choices — When is last-write-wins unsafe?

چه زمانی Last Write Wins خطرناک است؟

> برای دو تغییر مستقل مثل افزودن دو کالا، انتخاب آخرین مقدار ممکن است یک تغییر معتبر را حذف کند.

## 519. Consistency choices — Why snapshot order details?

چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

> نسخهٔ آدرس زمان خرید جزئی از قرارداد ارسال است و ویرایش بعدی نباید تاریخچه را عوض کند.

## 520. Payment ledger — What invariant protects the ledger?

**Scenario** در انتقال ۵۰۰ واحد از الف به ب، پاسخ ثبت پس از commit از دست می‌رود.

کدام قانون باید همیشه در دفتر مالی برقرار باشد؟

> مجموع بدهکار و بستانکار هر سند در یک ارز باید برابر باشد.

## 521. Payment ledger — How do you deduplicate a transfer?

چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

> شناسهٔ انتقال را همراه سند با قید یکتا در همان تراکنش ثبت می‌کنم.

## 522. Payment ledger — How do you reverse a settled payment?

چطور یک پرداخت تسویه‌شده را برگردانیم؟

> سند جبرانی با مرجع سند اصلی می‌سازم تا حسابرسی باقی بماند.

## 523. Payment ledger — How do you detect settlement discrepancies?

چطور اختلاف تسویه را تشخیص دهیم؟

> دفتر داخلی و گزارش درگاه را با مرجع، مبلغ، ارز و وضعیت تطبیق می‌دهم.

## 524. Payment ledger — Should balance be derived or stored?

مانده حساب را محاسبه کنیم یا ذخیره؟

> دفتر منبع حقیقت است. ماندهٔ آماده را برای سرعت در همان مرز سازگاری نگه می‌دارم و بازبینی می‌کنم.

## 525. Feed design — What is fan-out on write?

**Scenario** یک شبکهٔ اجتماعی شامل کاربران عادی با ۲۰۰ دنبال‌کننده و چند حساب میلیونی است.

Fan-out on Write در Feed چیست؟

> هنگام انتشار شناسهٔ پست را به صندوق دنبال‌کنندگان می‌فرستم. خواندن سریع و نوشتن پرهزینه می‌شود.

## 526. Feed design — What is fan-out on read?

Fan-out on Read چیست؟

> هنگام درخواست، پست منابع دنبال‌شده را ادغام می‌کنم. انتشار ارزان‌تر و خواندن کندتر است.

## 527. Feed design — How do you handle celebrities?

با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

> پست کاربر عادی را موقع انتشار وارد فهرست دنبال‌کننده‌هایش می‌کنم. برای حساب میلیونی، موقع باز شدن صفحه چند پست آخرش را با بقیهٔ فهرست ترکیب می‌کنم.

## 528. Feed design — How do you avoid duplicate feed entries?

چطور از پست تکراری در Feed جلوگیری کنیم؟

> شناسهٔ پست را در ادغام یکتا و ترتیب را با نمره و شناسه قطعی می‌کنم.

## 529. Feed design — How do privacy changes propagate?

چطور تغییر حریم خصوصی در Feed اعمال شود؟

> مجوز فعلی را هنگام نمایش هم می‌سنجم و نسخه‌های کش‌شدهٔ نامعتبر را حذف می‌کنم.

## 530. Autocomplete service — Where do you normalize input?

**Scenario** پیشنهادهای جست‌وجوی فارسی باید با چند حرف در کمتر از ۱۰۰ms برگردند.

ورودی Autocomplete را کجا نرمال کنیم؟

> در ساخت ایندکس و پرس‌وجو به شکل یکسان، از جمله ی و ک و فاصله.

## 531. Autocomplete service — Trie or database prefix lookup?

برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟

> برای حجم کوچک ایندکس پیشوندی کافی است. برای ترافیک زیاد trie با پیشنهادهای از پیش محاسبه‌شده مناسب است.

## 532. Autocomplete service — How do you rank suggestions?

چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

> فراوانی، تازگی و ارتباط را ترکیب و موفقیت را با انتخاب و تکمیل جست‌وجو می‌سنجم.

## 533. Autocomplete service — How do you refresh the index safely?

چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟

> نسخهٔ جدید را جدا می‌سازم، اعتبارسنجی و سپس اشاره‌گر خواندن را عوض می‌کنم.

## 534. Autocomplete service — How do you prevent old responses overwriting new ones?

چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

> در کلاینت درخواست قبلی را لغو یا پاسخ با شمارهٔ قدیمی را کنار می‌گذارم.

## 535. Object storage — Where should metadata live?

**Scenario** عکس اصلی ۸MB و هر تصویر کوچک ۸۰KB است. روزانه ده‌هزار عکس آپلود می‌شود.

Metadata فایل را کجا ذخیره کنیم؟

> فایل در object storage و مالک، نسخه، وضعیت و کلید در دیتابیس قابل جست‌وجو می‌ماند.

## 536. Object storage — How much raw storage per day?

حجم خام ذخیره‌سازی روزانه چقدر است؟

> حدود ۸۰GB برای اصل و ۸۰۰MB برای یک تصویر کوچک هر عکس، پیش از تکثیر.

## 537. Object storage — How do you generate thumbnails?

چطور Thumbnail تصویر بسازیم؟

> پس از تأیید آپلود، worker نسخهٔ تصویر را پردازش و با کلید قطعی ثبت می‌کند.

## 538. Object storage — How do you remove orphaned uploads?

چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟

> فایل‌های بدون مرجع را بعد از مهلت تکمیل و کنترل دوبارهٔ وضعیت پاک‌سازی می‌کنم.

## 539. Object storage — How do you update a CDN asset?

چطور محتوای موجود در CDN را به‌روز کنیم؟

> برای محتوای تازه نشانی نسخه‌دار می‌سازم تا کش قدیمی با نسخهٔ جدید اشتباه نشود.

## 540. Job scheduler — How do you store recurrence?

**Scenario** هزار شرکت گزارش روزانه را در ساعت ۸ محلی می‌خواهند و زمان اجرای هر گزارش متفاوت است.

قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟

> قاعدهٔ تکرار و منطقهٔ زمانی را ثبت و زمان اجرای بعدی را به UTC محاسبه می‌کنم.

## 541. Job scheduler — How do workers claim jobs?

چطور Workerها یک Job را برای خود رزرو کنند؟

> با رزرو اتمیک و مهلت مالکیت، کار آماده را به یک worker می‌دهم.

## 542. Job scheduler — How do you avoid duplicate scheduled reports?

چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

> روی ترکیب شرکت، نوع گزارش و نوبت منطقی اجرا قید یکتا می‌گذارم.

## 543. Job scheduler — How do you handle missed runs?

با اجرای زمان‌بندی‌شده جامانده چه کنیم؟

> طبق نیاز یا هر نوبت عقب‌افتاده را اجرا می‌کنم یا فقط آخرین وضعیت را می‌سازم.

## 544. Job scheduler — How do you ensure tenant fairness?

چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

> سهمیهٔ هم‌زمانی و نوبت‌بندی جدا مانع مصرف همهٔ ظرفیت توسط یک شرکت می‌شود.

## 545. Geo search — How do you index nearby drivers?

**Scenario** درخواست یافتن نزدیک‌ترین راننده تا شعاع سه کیلومتر هر چند ثانیه تکرار می‌شود.

چطور راننده‌های نزدیک را ایندکس کنیم؟

> با ایندکس مکانی یا سلول جغرافیایی محدودهٔ نامزدها را کم می‌کنم.

## 546. Geo search — Why search adjacent cells?

چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟

> رانندهٔ نزدیک ممکن است درست آن طرف مرز سلول باشد.

## 547. Geo search — How do you filter approximate results?

چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

> فاصلهٔ دقیق نامزدها را محاسبه و سپس شرط شعاع و مرتب‌سازی را اجرا می‌کنم.

## 548. Geo search — What about stale positions?

با موقعیت مکانی قدیمی راننده چه کنیم؟

> موقعیت با زمان قدیمی را حتی اگر نزدیک باشد کنار می‌گذارم.

## 549. Geo search — How do you avoid assigning one driver twice?

چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

> گذار آزاد به رزروشده را شرطی و اتمیک می‌کنم. جست‌وجوی نزدیک صرفاً پیشنهاد است.

## 550. Distributed cache topology — Why avoid modulo hashing on resize?

**Scenario** با افزودن یک گره، کش چهارنودی نباید یک‌باره سرد شود.

چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

> تغییر تعداد گره‌ها با پیمانهٔ ساده محل بخش بزرگی از کلیدها را عوض می‌کند.

## 551. Distributed cache topology — How does consistent hashing reduce movement?

Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

> فقط بخش‌هایی از فضای کلید به مالک تازه منتقل می‌شوند.

## 552. Distributed cache topology — What do virtual nodes improve?

Virtual Node چه چیزی را بهتر می‌کند؟

> سهم هر ماشین را به چند بازه پخش می‌کنند تا توزیع متوازن‌تر شود.

## 553. Distributed cache topology — Can consistent hashing solve a single hot key?

آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

> خیر. برای کلید داغ به تکثیر خواندن، کش محلی یا تجمیع درخواست نیاز دارم.

## 554. Distributed cache topology — How do you handle cold start?

چطور Cold Start کش را مدیریت کنیم؟

> کلیدهای داغ را پیش‌گرم و بار را تدریجی منتقل می‌کنم تا دیتابیس اشباع نشود.

## 555. Disaster recovery — Is a nightly backup sufficient?

**Scenario** داده هر شب پشتیبان‌گیری می‌شود ولی هدف از دست رفتن داده حداکثر پنج دقیقه است.

آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟

> نه. به ثبت پیوستهٔ لاگ تغییرات یا سازوکاری با فاصلهٔ سازگار با RPO نیاز است.

## 556. Disaster recovery — Why is replication not a backup?

چرا Replication جای Backup را نمی‌گیرد؟

> حذف اشتباه هم می‌تواند تکثیر شود. نسخهٔ تاریخی مستقل لازم است.

## 557. Disaster recovery — How do you test point-in-time recovery?

چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

> در محیط جدا تا لحظهٔ پیش از تغییر اشتباه بازیابی و قیود و دادهٔ شاهد را کنترل می‌کنم.

## 558. Disaster recovery — Cold or warm standby?

تفاوت Cold Standby و Warm Standby چیست؟

> آماده‌باش گرم زمان بازیابی را با هزینهٔ زیرساخت فعال کاهش می‌دهد.

## 559. Disaster recovery — What belongs in a failback plan?

در برنامه Failback چه مراحلی لازم است؟

> همگام‌سازی تغییرات زمان بحران، تعیین تنها نویسنده و انتقال تدریجی ترافیک به مبدأ.

## 560. Dependency budgets — How do serial dependencies affect availability?

**Scenario** دو وابستگی ضروری مستقل با دسترس‌پذیری ۹۹٫۹٪ پشت سر هم فراخوانی می‌شوند.

وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟

> در فرض استقلال حاصل ضرب یعنی حدود ۹۹٫۸۰۰۱٪، پیش از حساب خود سرویس.

## 561. Dependency budgets — What if both share the same zone?

اگر دو وابستگی در یک Zone مشترک باشند چه؟

> خرابی‌ها همبسته‌اند و محاسبهٔ استقلال برای ارزیابی افزونگی معتبر نیست.

## 562. Dependency budgets — When can a dependency become optional?

چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

> اگر نبود نتیجه مانند پیشنهاد خرید همچنان قرارداد اصلی را حفظ کند.

## 563. Dependency budgets — How do you isolate a slow provider?

چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟

> صف، pool و مهلت مستقل می‌گذارم تا کارهای سالم پشت آن نمانند.

## 564. Dependency budgets — What is load shedding?

Load Shedding چیست؟

> در اشباع، کار کم‌ارزش را زود رد می‌کنم تا ظرفیت برای درخواست ضروری باقی بماند.

## 565. Observability design — Which dimensions isolate the fault?

**Scenario** فقط کاربران یک ناحیه پس از انتشار جدید با کندی پرداخت مواجه شده‌اند.

کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟

> تأخیر و خطا را به تفکیک ناحیه، نسخه و مسیر با گروه سالم مقایسه می‌کنم.

## 566. Observability design — Why avoid user IDs in metric labels?

چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟

> تعداد سری‌های زمانی را بسیار زیاد می‌کند. شناسه را در لاگ محافظت‌شده یا trace می‌گذارم.

## 567. Observability design — What should a trace show?

Trace یک درخواست چه چیزهایی را نشان دهد؟

> مرز هر فراخوانی، مدت، نتیجه و رابطهٔ والد و فرزند برای پیدا کردن مسیر بحرانی.

## 568. Observability design — How do you capture rare slow requests?

چطور درخواست‌های نادر و کند را ثبت کنیم؟

> نمونه‌گیری بر اساس نتیجهٔ نهایی با اولویت خطا و تأخیر بالا انجام می‌دهم.

## 569. Observability design — When should an alert page a human?

چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

> وقتی اثر قابل اقدام روی کاربر یا مصرف سریع بودجهٔ خطا دیده شود.

## 570. Multi-region design — Active-passive or active-active?

**Scenario** کاربران دو قاره به خواندن محلی سریع و خرید با موجودی مشترک نیاز دارند.

تفاوت معماری Active-Passive و Active-Active چیست؟

> حالت دوم تأخیر محلی را کاهش می‌دهد ولی هماهنگی نوشتن و حل تعارض دشوارتر می‌شود.

## 571. Multi-region design — Where should writes go?

عملیات نوشتن را به کدام Region بفرستیم؟

> برای هر کالای محدود یک مالک نوشتن یا سهمیهٔ مستقل منطقه تعیین می‌کنم.

## 572. Multi-region design — How can regions sell during a partition?

چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

> موجودی را از قبل به سهم‌های غیرهم‌پوشان تقسیم می‌کنم. پس از اتمام سهم، فروش آن منطقه متوقف می‌شود.

## 573. Multi-region design — Why can DNS failover be slow?

چرا DNS Failover گاهی کند است؟

> کش resolver و اتصال‌های موجود تغییر مقصد را با تأخیر منعکس می‌کنند.

## 574. Multi-region design — How do you rehearse a regional outage?

چطور خرابی کامل یک Region را تمرین کنیم؟

> ترافیک آزمایشی را منتقل و ظرفیت مقصد، اختلاف داده، تأخیر و امکان بازگشت را ثبت می‌کنم.

---

برای مطالعهٔ بیشتر · [GitHub incident](https://github.blog/news-insights/company-news/github-availability-report-december-2020/) · [AWS Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) · [SRE](https://sre.google/sre-book/handling-overload/) · [SRE](https://sre.google/sre-book/monitoring-distributed-systems/)

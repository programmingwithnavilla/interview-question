# System Design

## 065. How do you start a system design interview and estimate capacity? ★

در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

> اول می‌پرسم در شلوغ‌ترین ساعت چند درخواست داریم، کدام داده نباید از دست برود و کاربر چقدر می‌تونه منتظر بماند. بعد مسیر یک خواندن و یک نوشتن رو می‌کشم. از روی همین دو مسیر می‌شه فهمید کجا به Index، کش، صف یا نمونهٔ بیشتر نیاز داریم.

فرض کنیم روزی ۸٫۶۴ میلیون درخواست داریم، یعنی میانگین ۱۰۰ در ثانیه. پیک ده‌برابری ۱۰۰۰ است. با میانگین پاسخ ۲۰۰ms در پیک پایدار، طبق قانون لیتل حدود ۲۰۰ درخواست هم‌زمان داریم. اگر هر Pod در محدودهٔ SLO تا ۲۵۰ درخواست در ثانیه پاسخ دهد، ۴ نمونه لازم است و با تحمل از دست دادن یک نمونه حداقل ۵.

**Follow-up questions** #488 چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟ · #489 نرخ خواندن را چطور حساب کنیم؟

**کلیدواژه‌ها** system design estimation ظرفیت تخمین throughput rps qps concurrency طراحی سامانه

## 066. How would you design a highly available order service? ★

چطور High Availability برای سرویس سفارش طراحی می‌کنید؟

> High Availability یعنی سیستم در برابر خرابی‌های تعریف‌شده همچنان قابلیت پاسخ معتبر داشته باشه. برای API از Replicaهای Stateless در Failure Domainهای مختلف و Load Balancer استفاده می‌کنم. دیتابیس هم باید Replication، Failover و جلوگیری از Split Brain داشته باشه. ظرفیت بعد از خرابی و وابستگی‌های مشترک رو هم اندازه می‌گیرم.

**Example** اگه سه Zone داریم و بعد از خروج یک Zone ظرفیت سرویس به ۱۶۰۰ RPS می‌رسه اما پیک ۱۸۰۰ RPS هست، طرح با وجود Replica کافی نیست و باید ظرفیت یا سیاست Load Shedding رو اصلاح کنیم.

**Follow-up** SLA/SLO، RTO/RPO، Failure Domain، Quorum و Failover.

**کلیدواژه‌ها** HA high availability دسترس پذیری بالا failover replica redundancy SPOF های اویلیبیلیتی

## 067. How do vertical scaling, horizontal scaling, replication and sharding differ? ★

فرق Scaling عمودی، افقی، Replica و Sharding چیست؟

> اگر به همان ماشین CPU و RAM اضافه کنم مقیاس عمودی است. اگر تعداد ماشین‌ها رو بیشتر کنم افقی است. Replica کپی همان داده است و به خواندن و بازیابی کمک می‌کنه. در Sharding هر گره بخشی از داده رو نگه می‌دارد تا بار ذخیره و نوشتن پخش شود.

برای کاتالوگ با ۹۵٪ خواندن ابتدا plan و cache، سپس read replica رو بررسی می‌کنم. اگر نوشتن یک tenant بسیار داغ است، شارد صرفاً با tenantId فشار او رو پخش نمی‌کنه. کلید رو از الگوی بار انتخاب می‌کنم.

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

> RTO می‌گوید تا چه مدت باید سرویس رو برگردانیم. RPO می‌گوید از دست رفتن دادهٔ چه بازه‌ای قابل قبول است. SLI چیزی است که می‌سنجیم، SLO هدف تیم برای آن شاخص است و SLA تعهدی است که به مشتری داده‌ایم.

برای RTO سی دقیقه و RPO پنج دقیقه باید بازیابی واقعی و به‌روز بودن log رو تست کرد. SLO زمانی ۹۹٫۹٪ در ۳۰ روز حدود ۴۳ دقیقه و ۱۲ ثانیه بودجهٔ قطعی دارد. در SLO مبتنی بر درخواست، بودجه با تعداد درخواست سنجیده می‌شه.

**Follow-up questions** #066 چطور High Availability برای سرویس سفارش طراحی می‌کنید؟ · #495 آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

**کلیدواژه‌ها** disaster recovery backup بازیابی بحران 99.9 SLI error budget

## 074. How would you design an email, SMS and push notification service?

یک سیستم اعلان ایمیل، پیامک و پوش طراحی کنید.

> با ثبت رویداد، برای هر گیرنده و هر کانال یک کار مستقل می‌سازم. اگر سرویس پیامک قطع شد، ارسال ایمیل باید ادامه پیدا کند. کلید ترکیبی رویداد، گیرنده و کانال جلوی ایجاد دو کار یکسان رو می‌گیره.

اگر پیامک قطع شد ایمیل نباید معطل بماند. برای timeout ارسال از شناسهٔ ارائه‌دهنده نتیجه رو تطبیق می‌دم. پیام رمز یک‌بارمصرف منقضی رو دوباره نمی‌فرستم. نرخ تحویل و سن صف رو به تفکیک کانال می‌سنجم.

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

> L4 از اطلاعات اتصال مثل IP و پورت برای انتخاب مقصد استفاده می‌کنه. L7 مسیر HTTP رو هم می‌فهمد و می‌تونه مثلاً /orders رو جدا بفرستد. برای درخواست‌های هم‌اندازه round robin خوب است. برای اتصال‌های طولانی تعداد اتصال فعال هم اهمیت دارد.

برای اتصال‌های طولانی WebSocket تعداد اتصال شاخص بهتری از تعداد درخواست است ولی هزینهٔ پیام‌ها هم مهمه. برای cache توزیع‌شده، consistent hashing جابه‌جایی کلید هنگام تغییر تعداد گره‌ها رو کاهش می‌ده.

**Follow-up questions** #067 فرق Scaling عمودی، افقی، Replica و Sharding چیست؟ · #065 در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟

**کلیدواژه‌ها** load balancer round robin least connections consistent hashing لود بالانسر

## 488. Capacity estimation — What concurrency should you expect?

**Scenario** در پیک ۶۰۰۰ درخواست در ثانیه با متوسط ۲۵۰ms، سهم خواندن ۹۰٪ و پاسخ متوسط ۲۰KB است.

چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟

> طبق قانون لیتل، ۶۰۰۰ ضربدر ۰٫۲۵ یعنی حدود ۱۵۰۰ درخواست در حال اجرا در حالت پایدار.

**Follow-up questions** #489 نرخ خواندن را چطور حساب کنیم؟ · #490 چه میزان پهنای باند خروجی نیاز داریم؟

## 489. Capacity estimation — What is the read rate?

نرخ خواندن را چطور حساب کنیم؟

> ۵۴۰۰ خواندن و ۶۰۰ نوشتن در ثانیه، مبنای آزمون بار جداگانهٔ دو مسیر است.

**Follow-up questions** #488 چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟ · #490 چه میزان پهنای باند خروجی نیاز داریم؟

## 490. Capacity estimation — How much outbound bandwidth is needed?

چه میزان پهنای باند خروجی نیاز داریم؟

> حدود ۱۲۰ مگابایت در ثانیه یا ۹۶۰ مگابیت، پیش از سربار و فشرده‌سازی.

**Follow-up questions** #489 نرخ خواندن را چطور حساب کنیم؟ · #491 چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟

## 491. Capacity estimation — How many 500 RPS instances are necessary?

چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟

> حداقل خام ۱۲ نمونه. برای تحمل خرابی یک نمونه در همین پیک دست‌کم ۱۳ نمونه لازم است.

**Follow-up questions** #490 چه میزان پهنای باند خروجی نیاز داریم؟ · #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

## 492. Capacity estimation — What if a cache absorbs 80 percent of reads?

اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

> ۱۰۸۰ خواندن در ثانیه به مبدأ می‌رسد. از ظرفیت نوشتن چیزی کم نشده است.

**Follow-up questions** #491 چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟ · #493 آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟

## 493. Capacity estimation — Can p99 replace the mean in Little's law?

آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟

> نه. قانون از میانگین زمان حضور و نرخ پایدار استفاده می‌کنه. صدک برای هدف تأخیر جداست.

**Follow-up questions** #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟ · #494 چطور جهش ناگهانی ترافیک را تست کنیم؟

## 494. Capacity estimation — How do you test a traffic burst?

چطور جهش ناگهانی ترافیک را تست کنیم؟

> نرخ رو ناگهانی از بار عادی به پیک می‌رسانم و زمان بازیابی، خطا و عمق صف رو می‌سنجم.

**Follow-up questions** #493 آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟ · #492 اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟

## 495. Multi-zone reliability — Can the fleet survive one zone loss?

**Scenario** سه ناحیه هر کدام ۴ نمونه با ظرفیت ۲۰۰ درخواست در ثانیه دارند. پیک ۱۸۰۰ است.

آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟

> با از دست دادن یک ناحیه فقط ۸ نمونه می‌مونه. هر کدام ۲۰۰ درخواست رو جواب می‌ده، یعنی ظرفیت ۱۶۰۰ است. در پیک هنوز ۲۰۰ درخواست در ثانیه کم می‌آوریم.

**Follow-up questions** #496 چند Replica یکسان در هر Zone کافی است؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 496. Multi-zone reliability — How many equal replicas per zone suffice?

چند Replica یکسان در هر Zone کافی است؟

> حداقل پنج نمونه در هر ناحیه تا پس از خرابی، ده نمونه ظرفیت ۲۰۰۰ بدهند.

**Follow-up questions** #495 آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 497. Multi-zone reliability — Why use anti-affinity?

Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

> قرارگرفتن همهٔ نسخه‌ها روی یک میزبان باعث خرابی مشترک می‌شه.

**Follow-up questions** #496 چند Replica یکسان در هر Zone کافی است؟ · #498 چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟

## 498. Multi-zone reliability — Why is multi-zone compute insufficient?

چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟

> دیتابیس، صف، مسیر شبکه و مدیریت هویت هم نباید نقطهٔ تک‌خرابی باشن.

**Follow-up questions** #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟ · #499 چطور Failover را آزمایش کنیم؟

## 499. Multi-zone reliability — How do you verify failover?

چطور Failover را آزمایش کنیم؟

> یک ناحیه رو در آزمون کنترل‌شده خارج می‌کنم و تأخیر، نرخ موفقیت و صحت داده رو می‌سنجم.

**Follow-up questions** #498 چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟ · #497 Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟

## 500. Primary failover — What is split brain?

**Scenario** رهبر دیتابیس از شبکه جدا شده ولی هنوز به بخشی از برنامه پاسخ می‌ده.

Split Brain چیست؟

> دو نویسنده خود رو رهبر می‌دانند و تغییرات ناسازگار می‌پذیرند.

**Follow-up questions** #501 Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 501. Primary failover — How does fencing help?

Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟

> منبع مقصد عملیات با نسل رهبری قدیمی رو رد می‌کنه حتی اگر پردازش قبلی دوباره فعال شود.

**Follow-up questions** #500 Split Brain چیست؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 502. Primary failover — Why require quorum?

چرا برای انتخاب رهبر به Quorum نیاز داریم؟

> اکثریت‌های معتبر عضو مشترک دارند و اجماع مانع انتخاب مستقل دو رهبر معتبر در یک دوره می‌شه.

**Follow-up questions** #501 Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟ · #503 کدام Replica را به Primary ارتقا دهیم؟

## 503. Primary failover — Which replica should be promoted?

کدام Replica را به Primary ارتقا دهیم؟

> گره واجد شرایط با تاریخچهٔ معتبر و بیشترین پیشرفت تأییدشده رو طبق پروتکل انتخاب می‌کنم.

**Follow-up questions** #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟ · #504 چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟

## 504. Primary failover — When can failover lose acknowledged data?

چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟

> اگر ثبت روی primary قبل از رسیدن به کپی منتخب تأیید شده و سپس primary از دست برود.

**Follow-up questions** #503 کدام Replica را به Primary ارتقا دهیم؟ · #502 چرا برای انتخاب رهبر به Quorum نیاز داریم؟

## 505. Data partitioning — How do you choose a shard key?

**Scenario** ۹۰٪ سفارش‌ها بین هزار فروشگاه پخش‌اند و یک فروشگاه به تنهایی ۱۰٪ بار دارد.

چطور Shard Key انتخاب کنیم؟

> توزیع یکنواخت، محل تراکنش و الگوی خواندن رو با دادهٔ واقعی مقایسه می‌کنم.

**Follow-up questions** #506 تفاوت پارتیشن‌بندی Hash و Range چیست؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 506. Data partitioning — Hash or range partitioning?

تفاوت پارتیشن‌بندی Hash و Range چیست؟

> هش برای توزیع، بازه برای پیمایش مرتب بهتر است. بازهٔ زمانی تازه ممکنه داغ شود.

**Follow-up questions** #505 چطور Shard Key انتخاب کنیم؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 507. Data partitioning — How do you split a heavy tenant?

چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

> شناسهٔ فروشگاه رو با سطل محاسبه‌شده از orderId ترکیب و هزینهٔ گزارش چندبخشی رو می‌پذیرم.

**Follow-up questions** #506 تفاوت پارتیشن‌بندی Hash و Range چیست؟ · #508 Scatter-Gather چیست؟

## 508. Data partitioning — What is scatter-gather?

Scatter-Gather چیست؟

> در نبود کلید مسیریابی، پرس‌وجو به چند شارد می‌رود و پاسخ‌ها تجمیع می‌شن. کندترین عضو مهم می‌شه.

**Follow-up questions** #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟ · #509 چطور Resharding را بدون قطع سرویس انجام دهیم؟

## 509. Data partitioning — How do you reshard online?

چطور Resharding را بدون قطع سرویس انجام دهیم؟

> کپی اولیه، دریافت تغییرات جدید، تطبیق و تغییر مالکیت نسخه‌دار رو با مسیر بازگشت اجرا می‌کنم.

**Follow-up questions** #508 Scatter-Gather چیست؟ · #507 چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟

## 510. Distributed IDs — UUID or sequence?

**Scenario** سه مرکز داده بدون تماس در هر درخواست باید شناسهٔ یکتای سفارش بسازند.

برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟

> UUID تولید مستقل می‌ده. شمارندهٔ مرکزی مرتب‌تر است ولی هماهنگی و وابستگی ایجاد می‌کنه.

**Follow-up questions** #511 شناسه Snowflake چطور ساخته می‌شود؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 511. Distributed IDs — How does a Snowflake-style ID work?

شناسه Snowflake چطور ساخته می‌شود؟

> زمان، شناسهٔ یکتای مولد و شمارندهٔ همان بازه در بخش‌های جدا قرار می‌گیرن.

**Follow-up questions** #510 برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 512. Distributed IDs — What if the clock moves backward?

اگر ساعت سیستم عقب برود چه کنیم؟

> تولید رو تا زمان امن متوقف یا از ساعت منطقی کنترل‌شده استفاده می‌کنم تا شناسه تکرار نشود.

**Follow-up questions** #511 شناسه Snowflake چطور ساخته می‌شود؟ · #513 آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟

## 513. Distributed IDs — Can ID order prove causality?

آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟

> خیر. اختلاف ساعت و پردازش موازی ترتیب واقعی وابستگی رو تضمین نمی‌کنه.

**Follow-up questions** #512 اگر ساعت سیستم عقب برود چه کنیم؟ · #514 چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

## 514. Distributed IDs — How do allocated ID ranges scale?

چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

> هر گره بلوک مستقل می‌گیره و محلی مصرف می‌کنه. در خرابی ممکنه شماره‌ها فاصله پیدا کنند.

**Follow-up questions** #513 آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟ · #512 اگر ساعت سیستم عقب برود چه کنیم؟

## 515. Consistency choices — What is read-your-writes?

**Scenario** کاربر آدرس رو عوض می‌کنه، سفارش می‌ده و هم‌زمان اپ دومش رو باز می‌کنه.

Read Your Writes چیست؟

> اگر کاربر همین الان آدرسش رو عوض کرده، در صفحهٔ بعد باید همان آدرس یا نسخه‌ای جدیدتر رو ببیند، حتی اگر بقیهٔ کاربرها هنوز نسخهٔ قبلی رو ببینند.

**Follow-up questions** #516 Monotonic Reads یعنی چه؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 516. Consistency choices — What are monotonic reads?

Monotonic Reads یعنی چه؟

> پس از مشاهدهٔ نسخهٔ ۸ همان نشست نباید با رفتن به کپی دیگر نسخهٔ ۷ ببیند.

**Follow-up questions** #515 Read Your Writes چیست؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 517. Consistency choices — Where is causal consistency useful?

Causal Consistency کجا به کار می‌آید؟

> پاسخ به تغییر آدرس نباید قبل از خود تغییر برای مشاهده‌گر نمایان شود.

**Follow-up questions** #516 Monotonic Reads یعنی چه؟ · #518 چه زمانی Last Write Wins خطرناک است؟

## 518. Consistency choices — When is last-write-wins unsafe?

چه زمانی Last Write Wins خطرناک است؟

> برای دو تغییر مستقل مثل افزودن دو کالا، انتخاب آخرین مقدار ممکنه یک تغییر معتبر رو حذف کند.

**Follow-up questions** #517 Causal Consistency کجا به کار می‌آید؟ · #519 چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

## 519. Consistency choices — Why snapshot order details?

چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟

> نسخهٔ آدرس زمان خرید جزئی از قرارداد ارسال است و ویرایش بعدی نباید تاریخچه رو عوض کند.

**Follow-up questions** #518 چه زمانی Last Write Wins خطرناک است؟ · #517 Causal Consistency کجا به کار می‌آید؟

## 520. Payment ledger — What invariant protects the ledger?

**Scenario** در انتقال ۵۰۰ واحد از الف به ب، پاسخ ثبت پس از commit از دست می‌رود.

کدام قانون باید همیشه در دفتر مالی برقرار باشد؟

> مجموع بدهکار و بستانکار هر سند در یک ارز باید برابر باشه.

**Follow-up questions** #521 چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 521. Payment ledger — How do you deduplicate a transfer?

چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟

> شناسهٔ انتقال رو همراه سند با Unique Constraint در همان تراکنش ثبت می‌کنم.

**Follow-up questions** #520 کدام قانون باید همیشه در دفتر مالی برقرار باشد؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 522. Payment ledger — How do you reverse a settled payment?

چطور یک پرداخت تسویه‌شده را برگردانیم؟

> سند جبرانی با مرجع سند اصلی می‌سازم تا حسابرسی باقی بماند.

**Follow-up questions** #521 چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟ · #523 چطور اختلاف تسویه را تشخیص دهیم؟

## 523. Payment ledger — How do you detect settlement discrepancies?

چطور اختلاف تسویه را تشخیص دهیم؟

> دفتر داخلی و گزارش درگاه رو با مرجع، مبلغ، ارز و وضعیت تطبیق می‌دم.

**Follow-up questions** #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟ · #524 مانده حساب را محاسبه کنیم یا ذخیره؟

## 524. Payment ledger — Should balance be derived or stored?

مانده حساب را محاسبه کنیم یا ذخیره؟

> دفتر منبع حقیقت است. ماندهٔ آماده رو برای سرعت در همان مرز سازگاری نگه می‌دارم و بازبینی می‌کنم.

**Follow-up questions** #523 چطور اختلاف تسویه را تشخیص دهیم؟ · #522 چطور یک پرداخت تسویه‌شده را برگردانیم؟

## 525. Feed design — What is fan-out on write?

**Scenario** یک شبکهٔ اجتماعی شامل کاربران عادی با ۲۰۰ دنبال‌کننده و چند حساب میلیونی است.

Fan-out on Write در Feed چیست؟

> هنگام انتشار شناسهٔ پست رو به صندوق دنبال‌کنندگان می‌فرستم. خواندن سریع و نوشتن پرهزینه می‌شه.

**Follow-up questions** #526 Fan-out on Read چیست؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 526. Feed design — What is fan-out on read?

Fan-out on Read چیست؟

> هنگام درخواست، پست منابع دنبال‌شده رو ادغام می‌کنم. انتشار ارزان‌تر و خواندن کندتر است.

**Follow-up questions** #525 Fan-out on Write در Feed چیست؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 527. Feed design — How do you handle celebrities?

با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

> پست کاربر عادی رو موقع انتشار وارد فهرست دنبال‌کننده‌هایش می‌کنم. برای حساب میلیونی، موقع باز شدن صفحه چند پست آخرش رو با بقیهٔ فهرست ترکیب می‌کنم.

**Follow-up questions** #526 Fan-out on Read چیست؟ · #528 چطور از پست تکراری در Feed جلوگیری کنیم؟

## 528. Feed design — How do you avoid duplicate feed entries?

چطور از پست تکراری در Feed جلوگیری کنیم؟

> شناسهٔ پست رو در ادغام یکتا و ترتیب رو با نمره و شناسه قطعی می‌کنم.

**Follow-up questions** #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟ · #529 چطور تغییر حریم خصوصی در Feed اعمال شود؟

## 529. Feed design — How do privacy changes propagate?

چطور تغییر حریم خصوصی در Feed اعمال شود؟

> مجوز فعلی رو هنگام نمایش هم می‌سنجم و نسخه‌های کش‌شدهٔ نامعتبر رو حذف می‌کنم.

**Follow-up questions** #528 چطور از پست تکراری در Feed جلوگیری کنیم؟ · #527 با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟

## 530. Autocomplete service — Where do you normalize input?

**Scenario** پیشنهادهای جست‌وجوی فارسی باید با چند حرف در کمتر از ۱۰۰ms برگردند.

ورودی Autocomplete را کجا نرمال کنیم؟

> در ساخت Index و پرس‌وجو به شکل یکسان، از جمله ی و ک و فاصله.

**Follow-up questions** #531 برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 531. Autocomplete service — Trie or database prefix lookup?

برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟

> برای حجم کوچک Index پیشوندی کافیه. برای ترافیک زیاد trie با پیشنهادهای از پیش محاسبه‌شده مناسبه.

**Follow-up questions** #530 ورودی Autocomplete را کجا نرمال کنیم؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 532. Autocomplete service — How do you rank suggestions?

چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

> فراوانی، تازگی و ارتباط رو ترکیب و موفقیت رو با انتخاب و تکمیل جست‌وجو می‌سنجم.

**Follow-up questions** #531 برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟ · #533 چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟

## 533. Autocomplete service — How do you refresh the index safely?

چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟

> نسخهٔ جدید رو جدا می‌سازم، اعتبارسنجی و سپس اشاره‌گر خواندن رو عوض می‌کنم.

**Follow-up questions** #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟ · #534 چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

## 534. Autocomplete service — How do you prevent old responses overwriting new ones?

چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

> در کلاینت درخواست قبلی رو لغو یا پاسخ با شمارهٔ قدیمی رو کنار می‌ذارم.

**Follow-up questions** #533 چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟ · #532 چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟

## 535. Object storage — Where should metadata live?

**Scenario** عکس اصلی ۸MB و هر تصویر کوچک ۸۰KB است. روزانه ده‌هزار عکس آپلود می‌شه.

Metadata فایل را کجا ذخیره کنیم؟

> فایل در object storage و مالک، نسخه، وضعیت و کلید در دیتابیس قابل جست‌وجو می‌مونه.

**Follow-up questions** #536 حجم خام ذخیره‌سازی روزانه چقدر است؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 536. Object storage — How much raw storage per day?

حجم خام ذخیره‌سازی روزانه چقدر است؟

> حدود ۸۰GB برای اصل و ۸۰۰MB برای یک تصویر کوچک هر عکس، پیش از تکثیر.

**Follow-up questions** #535 Metadata فایل را کجا ذخیره کنیم؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 537. Object storage — How do you generate thumbnails?

چطور Thumbnail تصویر بسازیم؟

> پس از تأیید آپلود، worker نسخهٔ تصویر رو پردازش و با کلید قطعی ثبت می‌کنه.

**Follow-up questions** #536 حجم خام ذخیره‌سازی روزانه چقدر است؟ · #538 چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟

## 538. Object storage — How do you remove orphaned uploads?

چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟

> فایل‌های بدون مرجع رو بعد از مهلت تکمیل و کنترل دوبارهٔ وضعیت پاک‌سازی می‌کنم.

**Follow-up questions** #537 چطور Thumbnail تصویر بسازیم؟ · #539 چطور محتوای موجود در CDN را به‌روز کنیم؟

## 539. Object storage — How do you update a CDN asset?

چطور محتوای موجود در CDN را به‌روز کنیم؟

> برای محتوای تازه نشانی نسخه‌دار می‌سازم تا کش قدیمی با نسخهٔ جدید اشتباه نشود.

**Follow-up questions** #538 چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟ · #537 چطور Thumbnail تصویر بسازیم؟

## 540. Job scheduler — How do you store recurrence?

**Scenario** هزار شرکت گزارش روزانه رو در ساعت ۸ محلی می‌خواهند و زمان اجرای هر گزارش متفاوت است.

قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟

> قاعدهٔ تکرار و منطقهٔ زمانی رو ثبت و زمان اجرای بعدی رو به UTC محاسبه می‌کنم.

**Follow-up questions** #541 چطور Workerها یک Job را برای خود رزرو کنند؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 541. Job scheduler — How do workers claim jobs?

چطور Workerها یک Job را برای خود رزرو کنند؟

> با رزرو اتمیک و مهلت مالکیت، کار آماده رو به یک worker می‌دم.

**Follow-up questions** #540 قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 542. Job scheduler — How do you avoid duplicate scheduled reports?

چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

> روی ترکیب شرکت، نوع گزارش و نوبت منطقی اجرا Unique Constraint می‌ذارم.

**Follow-up questions** #541 چطور Workerها یک Job را برای خود رزرو کنند؟ · #543 با اجرای زمان‌بندی‌شده جامانده چه کنیم؟

## 543. Job scheduler — How do you handle missed runs?

با اجرای زمان‌بندی‌شده جامانده چه کنیم؟

> طبق نیاز یا هر نوبت عقب‌افتاده رو اجرا می‌کنم یا فقط آخرین وضعیت رو می‌سازم.

**Follow-up questions** #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟ · #544 چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

## 544. Job scheduler — How do you ensure tenant fairness?

چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

> سهمیهٔ هم‌زمانی و نوبت‌بندی جدا مانع مصرف همهٔ ظرفیت توسط یک شرکت می‌شه.

**Follow-up questions** #543 با اجرای زمان‌بندی‌شده جامانده چه کنیم؟ · #542 چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟

## 545. Geo search — How do you index nearby drivers?

**Scenario** درخواست یافتن نزدیک‌ترین راننده تا شعاع سه کیلومتر هر چند ثانیه تکرار می‌شه.

چطور راننده‌های نزدیک را ایندکس کنیم؟

> با Index مکانی یا سلول جغرافیایی محدودهٔ نامزدها رو کم می‌کنم.

**Follow-up questions** #546 چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 546. Geo search — Why search adjacent cells?

چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟

> رانندهٔ نزدیک ممکنه درست آن طرف مرز سلول باشه.

**Follow-up questions** #545 چطور راننده‌های نزدیک را ایندکس کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 547. Geo search — How do you filter approximate results?

چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

> فاصلهٔ دقیق نامزدها رو محاسبه و سپس شرط شعاع و مرتب‌سازی رو اجرا می‌کنم.

**Follow-up questions** #546 چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟ · #548 با موقعیت مکانی قدیمی راننده چه کنیم؟

## 548. Geo search — What about stale positions?

با موقعیت مکانی قدیمی راننده چه کنیم؟

> موقعیت با زمان قدیمی رو حتی اگر نزدیک باشه کنار می‌ذارم.

**Follow-up questions** #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟ · #549 چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

## 549. Geo search — How do you avoid assigning one driver twice?

چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

> گذار آزاد به رزروشده رو شرطی و اتمیک می‌کنم. جست‌وجوی نزدیک صرفاً پیشنهاد است.

**Follow-up questions** #548 با موقعیت مکانی قدیمی راننده چه کنیم؟ · #547 چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟

## 550. Distributed cache topology — Why avoid modulo hashing on resize?

**Scenario** با افزودن یک گره، کش چهارنودی نباید یک‌باره سرد شود.

چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

> تغییر تعداد گره‌ها با پیمانهٔ ساده محل بخش بزرگی از کلیدها رو عوض می‌کنه.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

## 551. Distributed cache topology — How does consistent hashing reduce movement?

Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟

> فقط بخش‌هایی از فضای کلید به مالک تازه منتقل می‌شن.

**Follow-up questions** #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟ · #550 چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

## 552. Distributed cache topology — What do virtual nodes improve?

Virtual Node چه چیزی را بهتر می‌کند؟

> سهم هر ماشین رو به چند بازه پخش می‌کنن تا توزیع متوازن‌تر شود.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

## 553. Distributed cache topology — Can consistent hashing solve a single hot key?

آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟

> خیر. برای کلید داغ به تکثیر خواندن، کش محلی یا تجمیع درخواست نیاز دارم.

**Follow-up questions** #551 Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟ · #550 چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟

## 554. Distributed cache topology — How do you handle cold start?

چطور Cold Start کش را مدیریت کنیم؟

> کلیدهای داغ رو پیش‌گرم و بار رو تدریجی منتقل می‌کنم تا دیتابیس اشباع نشود.

**Follow-up questions** #553 آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟ · #552 Virtual Node چه چیزی را بهتر می‌کند؟

## 555. Disaster recovery — Is a nightly backup sufficient?

**Scenario** داده هر شب پشتیبان‌گیری می‌شه ولی هدف از دست رفتن داده حداکثر پنج دقیقه است.

آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟

> نه. به ثبت پیوستهٔ لاگ تغییرات یا سازوکاری با فاصلهٔ سازگار با RPO نیاز است.

**Follow-up questions** #556 چرا Replication جای Backup را نمی‌گیرد؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 556. Disaster recovery — Why is replication not a backup?

چرا Replication جای Backup را نمی‌گیرد؟

> حذف اشتباه هم می‌تونه تکثیر شود. نسخهٔ تاریخی مستقل لازم است.

**Follow-up questions** #555 آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 557. Disaster recovery — How do you test point-in-time recovery?

چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

> در محیط جدا تا لحظهٔ پیش از تغییر اشتباه بازیابی و قیود و دادهٔ شاهد رو کنترل می‌کنم.

**Follow-up questions** #556 چرا Replication جای Backup را نمی‌گیرد؟ · #558 تفاوت Cold Standby و Warm Standby چیست؟

## 558. Disaster recovery — Cold or warm standby?

تفاوت Cold Standby و Warm Standby چیست؟

> آماده‌باش گرم زمان بازیابی رو با هزینهٔ زیرساخت فعال کاهش می‌ده.

**Follow-up questions** #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟ · #559 در برنامه Failback چه مراحلی لازم است؟

## 559. Disaster recovery — What belongs in a failback plan?

در برنامه Failback چه مراحلی لازم است؟

> همگام‌سازی تغییرات زمان بحران، تعیین تنها نویسنده و انتقال تدریجی ترافیک به مبدأ.

**Follow-up questions** #558 تفاوت Cold Standby و Warm Standby چیست؟ · #557 چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟

## 560. Dependency budgets — How do serial dependencies affect availability?

**Scenario** دو وابستگی ضروری مستقل با دسترس‌پذیری ۹۹٫۹٪ پشت سر هم فراخوانی می‌شن.

وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟

> در فرض استقلال حاصل ضرب یعنی حدود ۹۹٫۸۰۰۱٪، پیش از حساب خود سرویس.

**Follow-up questions** #561 اگر دو وابستگی در یک Zone مشترک باشند چه؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 561. Dependency budgets — What if both share the same zone?

اگر دو وابستگی در یک Zone مشترک باشند چه؟

> خرابی‌ها همبسته‌اند و محاسبهٔ استقلال برای ارزیابی افزونگی معتبر نیست.

**Follow-up questions** #560 وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 562. Dependency budgets — When can a dependency become optional?

چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

> اگر نبود نتیجه مانند پیشنهاد خرید همچنان قرارداد اصلی رو حفظ کند.

**Follow-up questions** #561 اگر دو وابستگی در یک Zone مشترک باشند چه؟ · #563 چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟

## 563. Dependency budgets — How do you isolate a slow provider?

چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟

> صف، pool و مهلت مستقل می‌ذارم تا کارهای سالم پشت آن نمانند.

**Follow-up questions** #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟ · #564 Load Shedding چیست؟

## 564. Dependency budgets — What is load shedding?

Load Shedding چیست؟

> در اشباع، کار کم‌ارزش رو زود رد می‌کنم تا ظرفیت برای درخواست ضروری باقی بماند.

**Follow-up questions** #563 چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟ · #562 چه زمانی می‌توان یک وابستگی را اختیاری کرد؟

## 565. Observability design — Which dimensions isolate the fault?

**Scenario** فقط کاربران یک ناحیه پس از انتشار جدید با کندی پرداخت مواجه شده‌اند.

کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟

> تأخیر و خطا رو به تفکیک ناحیه، نسخه و مسیر با گروه سالم مقایسه می‌کنم.

**Follow-up questions** #566 چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 566. Observability design — Why avoid user IDs in metric labels?

چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟

> تعداد سری‌های زمانی رو بسیار زیاد می‌کنه. شناسه رو در لاگ محافظت‌شده یا trace می‌ذارم.

**Follow-up questions** #565 کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 567. Observability design — What should a trace show?

Trace یک درخواست چه چیزهایی را نشان دهد؟

> مرز هر فراخوانی، مدت، نتیجه و رابطهٔ والد و فرزند برای پیدا کردن مسیر بحرانی.

**Follow-up questions** #566 چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟ · #568 چطور درخواست‌های نادر و کند را ثبت کنیم؟

## 568. Observability design — How do you capture rare slow requests?

چطور درخواست‌های نادر و کند را ثبت کنیم؟

> نمونه‌گیری بر اساس نتیجهٔ نهایی با اولویت خطا و تأخیر بالا انجام می‌دم.

**Follow-up questions** #567 Trace یک درخواست چه چیزهایی را نشان دهد؟ · #569 چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

## 569. Observability design — When should an alert page a human?

چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

> وقتی اثر قابل اقدام روی کاربر یا مصرف سریع بودجهٔ خطا دیده شود.

**Follow-up questions** #568 چطور درخواست‌های نادر و کند را ثبت کنیم؟ · #567 Trace یک درخواست چه چیزهایی را نشان دهد؟

## 570. Multi-region design — Active-passive or active-active?

**Scenario** کاربران دو قاره به خواندن محلی سریع و خرید با موجودی مشترک نیاز دارند.

تفاوت معماری Active-Passive و Active-Active چیست؟

> حالت دوم تأخیر محلی رو کاهش می‌ده ولی هماهنگی نوشتن و حل تعارض دشوارتر می‌شه.

**Follow-up questions** #571 عملیات نوشتن را به کدام Region بفرستیم؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 571. Multi-region design — Where should writes go?

عملیات نوشتن را به کدام Region بفرستیم؟

> برای هر کالای محدود یک مالک نوشتن یا سهمیهٔ مستقل منطقه تعیین می‌کنم.

**Follow-up questions** #570 تفاوت معماری Active-Passive و Active-Active چیست؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 572. Multi-region design — How can regions sell during a partition?

چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

> موجودی رو از قبل به سهم‌های غیرهم‌پوشان تقسیم می‌کنم. پس از اتمام سهم، فروش آن منطقه متوقف می‌شه.

**Follow-up questions** #571 عملیات نوشتن را به کدام Region بفرستیم؟ · #573 چرا DNS Failover گاهی کند است؟

## 573. Multi-region design — Why can DNS failover be slow?

چرا DNS Failover گاهی کند است؟

> کش resolver و اتصال‌های موجود تغییر مقصد رو با تأخیر منعکس می‌کنن.

**Follow-up questions** #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟ · #574 چطور خرابی کامل یک Region را تمرین کنیم؟

## 574. Multi-region design — How do you rehearse a regional outage?

چطور خرابی کامل یک Region را تمرین کنیم؟

> ترافیک آزمایشی رو منتقل و ظرفیت مقصد، اختلاف داده، تأخیر و امکان بازگشت رو ثبت می‌کنم.

**Follow-up questions** #573 چرا DNS Failover گاهی کند است؟ · #572 چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟

## 1629. What is Scalability? How do Vertical and Horizontal Scaling differ?

مقیاس‌پذیری چیست و تفاوت مقیاس‌پذیری عمودی و افقی چیست؟

> Scalability توانایی سیستم برای مدیریت افزایش بار با حفظ سطح قابل‌قبولی
> از کارایی است. در Vertical Scaling منابع یک ماشین مثل CPU و RAM را
> افزایش می‌دهیم؛ در Horizontal Scaling تعداد Instanceها یا Nodeها را
> بیشتر می‌کنیم. مقیاس‌پذیری افقی ظرفیت و تحمل خرابی بهتری می‌دهد، اما به
> Stateless بودن سرویس، توزیع بار، هماهنگی داده و مدیریت خطا نیاز دارد.
> انتخاب بین این دو به الگوی بار، محدودیت زیرساخت و هزینه پیچیدگی بستگی
> دارد.

**Follow-up questions** #1649 What is a stateless service? · #1650 Why
is horizontal scaling not always the best choice?

**کلیدواژه‌ها** Scalability Vertical Scaling Horizontal Scaling Stateless
Stateful

## 1630. What is High Availability and how do you achieve it?

دسترس‌پذیری بالا چیست و چطور آن را در یک سیستم پیاده‌سازی می‌کنید؟

> High Availability یعنی سیستم در بازه زمانی مورد انتظار، با حداقل قطعی
> در دسترس باشد. برای رسیدن به آن از چند Instance، Load Balancer، Health
> Check، افزونگی در لایه‌های حیاتی و Failover استفاده می‌کنم. باید Single
> Point of Failureها را شناسایی کرد و Availability را با معیارهایی مثل
> SLA و SLO سنجید. افزونگی به‌تنهایی کافی نیست؛ مسیرهای بازیابی و
> وابستگی‌های مشترک هم باید بررسی شوند.

**Follow-up questions** #1651 What is the difference between SLA, SLO
and SLI? · #1652 What is a Single Point of Failure?

**کلیدواژه‌ها** High Availability Redundancy Failover SLA SLO Health
Check

## 1631. What is Fault Tolerance and how is it different from High Availability?

تحمل خطا چیست و چه تفاوتی با دسترس‌پذیری بالا دارد؟

> Fault Tolerance توانایی سیستم برای ادامه ارائه عملکرد موردنیاز هنگام
> خرابی یک یا چند جزء است. High Availability بیشتر بر کاهش زمان قطعی
> تمرکز دارد، درحالی‌که Fault Tolerance می‌تواند به ادامه بی‌وقفه یا با افت
> کنترل‌شده عملکرد اشاره کند. برای طراحی آن از افزونگی، ایزوله‌سازی خطا،
> Retry کنترل‌شده، Timeout و مسیر جایگزین استفاده می‌کنم. سطح تحمل خطا
> باید متناسب با اهمیت قابلیت و هزینه پیاده‌سازی باشد.

**Follow-up questions** #1653 What is graceful degradation? · #1654 How
do bulkheads isolate failures?

**کلیدواژه‌ها** Fault Tolerance Resilience Graceful Degradation
Redundancy Bulkhead

## 1632. How does Load Balancing work?

Load Balancing چگونه کار می‌کند و چه الگوریتم‌هایی برای توزیع بار وجود
دارد؟

> Load Balancer درخواست‌ها یا اتصال‌ها را بین چند مقصد سالم توزیع می‌کند تا
> بار متعادل شود و خرابی یک Instance کل سرویس را از دسترس خارج نکند.
> Round Robin مقصدها را به‌ترتیب انتخاب می‌کند؛ Least Connections مقصدی با
> اتصال فعال کمتر را ترجیح می‌دهد؛ Weighted Round Robin ظرفیت متفاوت
> سرورها را لحاظ می‌کند. انتخاب الگوریتم به نوع ترافیک، طول اتصال‌ها و
> تفاوت ظرفیت Instanceها بستگی دارد. Health Check نیز باید مقصد ناسالم
> را از چرخه خارج کند.

**Follow-up questions** #1655 What is the difference between L4 and L7
Load Balancing? · #1656 What is Session Persistence?

**کلیدواژه‌ها** Load Balancer Round Robin Least Connections L4 L7 Health
Check

## 1633. What is Caching and which caching strategies do you know?

کش چیست و چه استراتژی‌هایی برای استفاده از آن وجود دارد؟

> Caching نگهداری موقت داده‌های پرتکرار یا پرهزینه برای کاهش Latency و
> فشار روی منبع اصلی است. در Cache Aside برنامه ابتدا Cache را می‌خواند و
> در صورت نبود داده، آن را از دیتابیس گرفته و ذخیره می‌کند. در Write
> Through نوشتن هم‌زمان در Cache و منبع اصلی انجام می‌شود؛ در Write Behind
> نوشتن در Cache انجام شده و انتقال به منبع اصلی با تأخیر صورت می‌گیرد.
> TTL، Invalidation و مدیریت داده قدیمی باید از ابتدا طراحی شوند.

**Follow-up questions** #1657 What is Cache Stampede and how do you
prevent it? · #1658 How do you handle Cache Invalidation?

**کلیدواژه‌ها** Cache Aside Write Through Write Behind TTL Cache
Invalidation

## 1634. What is Database Replication and what problems can it introduce?

Database Replication چیست و چه مشکلاتی ممکن است ایجاد کند؟

> Replication یعنی نگهداری نسخه‌هایی از داده در چند Node. در معماری
> Primary-Replica معمولاً نوشتن روی Primary انجام می‌شود و Replicaها
> می‌توانند بار خواندن را کاهش دهند یا برای بازیابی استفاده شوند. در
> Replication ناهمگام ممکن است Replica از Primary عقب بماند و
> Replication Lag باعث خواندن داده قدیمی شود. برای خواندن حساس به تازگی،
> می‌توان موقتاً از Primary خواند یا تا رسیدن Replica به نسخه موردنظر صبر
> کرد.

**Follow-up questions** #1659 What is the difference between synchronous
and asynchronous replication? · #1660 How do you handle replication lag?

**کلیدواژه‌ها** Replication Primary Replica Replication Lag Synchronous
Asynchronous

## 1635. What is Database Sharding and when should you use it?

Sharding چیست و چه زمانی باید از آن استفاده کرد؟

> Sharding تقسیم داده‌ها بین چند دیتابیس یا Node مستقل است تا ظرفیت
> ذخیره‌سازی و بار پردازش، به‌ویژه بار نوشتن، توزیع شود. انتخاب Shard Key
> بسیار مهم است؛ کلیدی نامناسب می‌تواند Hot Shard ایجاد کند یا Queryهای
> پرتکرار را به چند Shard بفرستد. Sharding پیچیدگی‌هایی مثل Cross-Shard
> Query، تراکنش توزیع‌شده و Rebalancing ایجاد می‌کند؛ بنابراین معمولاً پس
> از بهینه‌سازی Query، Index و استفاده از Replica آن را بررسی می‌کنم.

**Follow-up questions** #1661 What makes a good Shard Key? · #1662 What
is the difference between Sharding and Partitioning?

**کلیدواژه‌ها** Sharding Shard Key Hot Shard Rebalancing Cross-Shard
Query

## 1636. What is Database Partitioning?

Database Partitioning چیست و چه مزیتی نسبت به نگهداری یک جدول یکپارچه
دارد؟

> Partitioning یک جدول منطقی را به بخش‌های کوچک‌تر تقسیم می‌کند، درحالی‌که
> از دید برنامه همچنان می‌تواند یک جدول واحد باشد. در Range Partitioning
> داده‌ها بر اساس بازه‌ای مثل تاریخ، در List Partitioning بر اساس مقادیر
> مشخص و در Hash Partitioning بر اساس خروجی Hash تقسیم می‌شوند. Partition
> Pruning به دیتابیس اجازه می‌دهد فقط بخش‌های مرتبط را بررسی کند.
> Partitioning مدیریت داده حجیم و حذف یا آرشیو بازه‌ها را ساده‌تر می‌کند،
> اما جایگزین Index مناسب نیست.

**Follow-up questions** #1663 What is Partition Pruning? · #1664 When
can partitioning make query performance worse?

**کلیدواژه‌ها** Partitioning Range List Hash Partition Pruning Index

## 1637. What is the CAP Theorem?

قضیه CAP چیست و در زمان Network Partition چه محدودیتی برای سیستم ایجاد
می‌کند؟

> CAP می‌گوید هنگام وقوع Network Partition، یک سیستم توزیع‌شده نمی‌تواند
> هم‌زمان تضمین کامل Consistency و Availability را حفظ کند. Consistency
> در این مدل یعنی هر خواندن، آخرین نوشتن موفق را ببیند؛ Availability
> یعنی هر درخواست به یک پاسخ معتبر، هرچند احتمالاً قدیمی، برسد. Partition
> Tolerance یعنی سیستم بتواند با قطع ارتباط بین بخش‌های شبکه مواجه شود.
> چون Partition در سیستم توزیع‌شده ممکن است رخ دهد، هنگام آن باید بین رد
> یا معطل کردن برخی درخواست‌ها و پاسخ‌گویی با داده احتمالاً قدیمی تصمیم
> گرفت.

**Follow-up questions** #1665 Does CAP mean choosing only two out of
three in normal operation? · #1666 How does CAP differ from PACELC?

**کلیدواژه‌ها** CAP Consistency Availability Partition Tolerance Network
Partition

## 1638. What is Eventual Consistency?

Eventual Consistency چیست و در چه سیستم‌هایی قابل‌قبول است؟

> Eventual Consistency مدلی است که در آن تغییر داده ممکن است بلافاصله در
> تمام Replicaها دیده نشود، اما اگر نوشتن‌های جدید متوقف شوند و ارتباط
> برقرار بماند، نسخه‌ها در نهایت همگرا می‌شوند. این مدل می‌تواند دسترس‌پذیری
> و مقیاس‌پذیری را در بعضی سیستم‌ها بهتر کند، اما برنامه باید نمایش موقت
> داده قدیمی و تعارض‌ها را مدیریت کند. برای عملیات حساس مانند موجودی حساب
> یا تأیید پرداخت، باید تضمین سازگاری مناسب‌تری انتخاب کرد.

**Follow-up questions** #1667 What is Read-Your-Writes Consistency? ·
#1668 How can conflicting updates be resolved?

**کلیدواژه‌ها** Eventual Consistency Strong Consistency Replica
Convergence Conflict Resolution

## 1639. What is a Message Broker and why is it used?

Message Broker چیست و چه مشکلی را در ارتباط بین سرویس‌ها حل می‌کند؟

> Message Broker پیام را از Producer دریافت می‌کند و آن را برای Consumer
> یا Consumerها نگه می‌دارد و تحویل می‌دهد. این واسط وابستگی زمانی بین
> سرویس‌ها را کاهش می‌دهد، امکان Buffer کردن بار و Retry را فراهم می‌کند و
> پردازش ناهمگام را ممکن می‌سازد. باید درباره تضمین تحویل،
> Acknowledgment، ترتیب پیام، تعداد دفعات پردازش و Dead Letter Queue
> تصمیم گرفت. RabbitMQ بیشتر برای الگوهای صف و مسیریابی پیام و Kafka
> برای Event Streaming و نگهداری جریان رویدادها شناخته می‌شوند.

**Follow-up questions** #1669 What is the difference between a Queue and
a Topic? · #1670 What is a Dead Letter Queue?

**کلیدواژه‌ها** Message Broker Producer Consumer Acknowledgment Retry DLQ

## 1640. What is Event-Driven Architecture?

معماری Event-Driven چیست و چه تفاوتی با ارتباط مستقیم سرویس‌ها دارد؟

> در Event-Driven Architecture سرویس‌ها رویدادهای رخ‌داده را منتشر می‌کنند
> و مصرف‌کنندگان مستقل به آن‌ها واکنش نشان می‌دهند. برای مثال پس از ثبت
> سفارش، OrderCreated منتشر می‌شود و سرویس‌های انبار و اعلان آن را مصرف
> می‌کنند. این معماری Coupling زمانی را کاهش می‌دهد و توسعه مستقل را
> آسان‌تر می‌کند، اما ردیابی جریان، مدیریت ترتیب، تکرار پیام و سازگاری
> داده را دشوارتر می‌کند. Event باید معنای تجاری مشخص و قرارداد نسخه‌پذیر
> داشته باشد.

**Follow-up questions** #1671 What is the difference between Command and
Event? · #1672 How do you version event schemas?

**کلیدواژه‌ها** Event-Driven Architecture Event Producer Consumer Loose
Coupling Schema Versioning

## 1641. What is the Saga Pattern?

Saga Pattern چیست و چگونه تراکنش بین چند Microservice را مدیریت می‌کند؟

> Saga یک تراکنش تجاری را به چند Local Transaction در سرویس‌های مستقل
> تقسیم می‌کند. اگر مرحله‌ای شکست بخورد، بسته به وضعیت فرایند، عملیات
> جبرانی برای خنثی یا اصلاح اثر مراحل قبلی اجرا می‌شود. در Choreography
> سرویس‌ها با Event به یکدیگر واکنش نشان می‌دهند؛ در Orchestration یک
> هماهنگ‌کننده مراحل را هدایت می‌کند. Compensation الزاماً Rollback
> دیتابیسی نیست، بلکه می‌تواند یک عملیات تجاری جدید باشد. Timeout، Retry
> و Idempotency باید در طراحی لحاظ شوند.

**Follow-up questions** #1673 What is the difference between
Choreography and Orchestration? · #1674 Why is compensation not always a
true rollback?

**کلیدواژه‌ها** Saga Local Transaction Compensation Choreography
Orchestration

## 1642. What is Idempotency and how do you implement it?

Idempotency چیست و چطور از اجرای تکراری یک عملیات جلوگیری می‌کنید؟

> Idempotency یعنی تکرار یک درخواست با همان هویت منطقی، اثر نهایی تکراری
> ایجاد نکند. برای مثال اگر پاسخ درخواست پرداخت به‌علت Timeout به کلاینت
> نرسد، ارسال مجدد نباید پرداخت دوم بسازد. کلاینت یک Idempotency Key
> می‌فرستد و سرور آن را با نتیجه یا وضعیت درخواست در Storage پایدار ثبت
> می‌کند. ثبت کلید و ایجاد اثر تجاری باید به‌شکل اتمیک یا با سازوکار
> قابل‌بازیابی انجام شود و محدوده اعتبار کلید نیز مشخص باشد.

**Follow-up questions** #1675 How do you handle two concurrent requests
with the same idempotency key? · #1676 Where should idempotency state be
stored?

**کلیدواژه‌ها** Idempotency Idempotency Key Duplicate Request Atomicity
Payment

## 1643. What is a Distributed Lock?

Distributed Lock چیست و چه زمانی به آن نیاز داریم؟

> Distributed Lock برای هماهنگ کردن دسترسی چند Process یا Instance به یک
> منبع مشترک استفاده می‌شود. برخلاف قفل حافظه‌ای، قفل باید بین Nodeها قابل
> مشاهده باشد. پیاده‌سازی معمولاً به Lease یا زمان انقضا نیاز دارد تا قفل
> رهاشده برای همیشه باقی نماند. باید انقضای قفل، تمدید Lease، مالکیت قفل
> و احتمال اجرای هم‌زمان پس از توقف طولانی یک Client بررسی شود. برای
> حفاظت از داده حیاتی، Fencing Token یا کنترل اتمیک در خود دیتابیس
> می‌تواند لازم باشد.

**Follow-up questions** #1677 What is a Fencing Token? · #1678 Why can a
Redis lock be unsafe in some failure scenarios?

**کلیدواژه‌ها** Distributed Lock Lease Fencing Token Race Condition Redis

## 1644. What is Rate Limiting and which algorithms can be used?

Rate Limiting چیست و چه الگوریتم‌هایی برای پیاده‌سازی آن وجود دارد؟

> Rate Limiting تعداد درخواست‌های مجاز یک کاربر، کلید یا منبع را در یک
> بازه محدود می‌کند تا از سوءاستفاده و اشباع سرویس جلوگیری شود. Fixed
> Window ساده است اما در مرز پنجره می‌تواند Burst ایجاد کند؛ Sliding
> Window محدودیت را دقیق‌تر اعمال می‌کند؛ Token Bucket امکان Burst
> کنترل‌شده می‌دهد و Leaky Bucket نرخ خروجی را هموار می‌کند. در معماری چند
> Instance باید شمارنده و تصمیم‌گیری به‌شکل هماهنگ، مثلاً با Redis، انجام
> شود.

**Follow-up questions** #1679 What is the difference between Token
Bucket and Leaky Bucket? · #1680 How do you design distributed rate
limiting?

**کلیدواژه‌ها** Rate Limiting Fixed Window Sliding Window Token Bucket
Leaky Bucket

## 1645. What is a Circuit Breaker?

Circuit Breaker چیست و چگونه از انتشار خطا بین سرویس‌ها جلوگیری می‌کند؟

> Circuit Breaker درخواست به سرویسی را که پیوسته شکست می‌خورد موقتاً متوقف
> می‌کند تا از مصرف بی‌فایده منابع و زنجیره‌ای شدن خطاها جلوگیری شود. در
> حالت Closed درخواست‌ها عبور می‌کنند؛ در Open درخواست‌ها سریع رد یا به
> مسیر جایگزین هدایت می‌شوند؛ در Half-Open تعداد محدودی درخواست آزمایشی
> برای بررسی بازیابی ارسال می‌شود. آستانه خطا، پنجره زمانی، Timeout و
> رفتار Fallback باید متناسب با سرویس تنظیم شوند.

**Follow-up questions** #1681 What is the difference between Circuit
Breaker and Retry? · #1682 Why can aggressive retries make an outage
worse?

**کلیدواژه‌ها** Circuit Breaker Closed Open Half-Open Retry Timeout
Fallback

## 1646. What is the role of an API Gateway?

API Gateway چیست و چه تفاوتی با BFF دارد؟

> API Gateway نقطه ورودی مشترک برای درخواست‌های کلاینت است و می‌تواند
> Routing، احراز هویت، Rate Limiting، TLS Termination و سیاست‌های عمومی
> را اجرا کند. BFF برای نیازهای یک نوع کلاینت، مثل وب یا موبایل، API
> متناسب فراهم می‌کند و ممکن است چند Backend را ترکیب کند. Gateway نباید
> به محل انباشته شدن منطق دامنه تبدیل شود؛ منطق کسب‌وکار باید در سرویس
> مالک آن باقی بماند. در بعضی معماری‌ها BFF پشت Gateway قرار می‌گیرد.

**Follow-up questions** #1683 When should you use a BFF instead of a
generic API Gateway? · #1684 What are the risks of putting business
logic in an API Gateway?

**کلیدواژه‌ها** API Gateway BFF Routing Authentication Aggregation TLS

## 1647. What is Observability and what are its three pillars?

Observability چیست و سه ستون اصلی آن چه اطلاعاتی در اختیار تیم می‌گذارند؟

> Observability توانایی استنباط وضعیت داخلی سیستم از خروجی‌های قابل
> مشاهده آن است. Logs جزئیات رویدادها را ثبت می‌کنند؛ Metrics مقادیر عددی
> و روندهایی مثل نرخ خطا و Latency را نشان می‌دهند؛ Traces مسیر یک
> درخواست را در چند سرویس دنبال می‌کنند. برای ارتباط این داده‌ها باید از
> شناسه‌هایی مثل Trace ID و ساختارهای استاندارد استفاده کرد. داشبورد و
> Alert مناسب باید به تشخیص و اقدام منجر شود، نه صرفاً تولید حجم زیادی از
> داده.

**Follow-up questions** #1685 What is the difference between monitoring
and observability? · #1686 What are RED and USE metrics?

**کلیدواژه‌ها** Observability Logging Metrics Distributed Tracing Trace
ID RED USE

## 1648. What is Backpressure and how do you handle overload?

Backpressure چیست و وقتی نرخ ورودی از ظرفیت پردازش بیشتر است چطور آن را
مدیریت می‌کنید؟

> Backpressure سازوکاری برای هماهنگ کردن نرخ تولید درخواست یا پیام با
> ظرفیت مصرف‌کننده است. اگر Producer سریع‌تر از Consumer پیام تولید کند،
> صف می‌تواند رشد کند و باعث افزایش تأخیر یا تمام شدن حافظه شود. راهکارها
> شامل محدود کردن ورودی، کنترل تعداد پیامهای در حال پردازش، محدودیت
> اندازه صف، مقیاس‌دادن Consumer و Load Shedding است. صرفاً افزایش ظرفیت
> Queue مشکل را حل نمی‌کند؛ باید نرخ ورود، نرخ پردازش و زمان انتظار را
> پایش کرد.

**Follow-up questions** #1687 What is the difference between
Backpressure and Rate Limiting? · #1688 What is Load Shedding and when
should it be used?

**کلیدواژه‌ها** Backpressure Queue Depth Consumer Throughput Load
Shedding Overload

---

برای مطالعهٔ بیشتر · [GitHub incident](https://github.blog/news-insights/company-news/github-availability-report-december-2020/) · [AWS Reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html) · [SRE](https://sre.google/sre-book/handling-overload/) · [SRE](https://sre.google/sre-book/monitoring-distributed-systems/)

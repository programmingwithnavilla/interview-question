# Caching and Redis

## 124. How does cache-aside work and how do you limit stale reads? ★

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

> در Cache-aside مسئول مدیریت کش خود Application است. ابتدا Cache Key مناسب را بررسی می‌کنم و در Hit مقدار معتبر را برمی‌گردانم. در Miss از Database می‌خوانم و نتیجه را با TTL در Redis قرار می‌دهم. در مسیر Write ابتدا تغییر DB را Commit و سپس Cache Invalidation را انجام می‌دهم تا خواننده بعدی مقدار جدید را بگیرد. چون DB و Cache یک تراکنش مشترک ندارند، حذف کلید ممکن است شکست بخورد یا یک خواننده قدیمی مقدار قبلی را بعد از حذف دوباره ذخیره کند. برای کاهش ناسازگاری از Outbox و Retry پایدار، Version Check و TTL محدود استفاده می‌کنم. برای موجودی یا قیمت نهایی پرداخت، مرجع معتبر تصمیم‌گیری خود Database است.

**Example** برای price:tenant:42 ابتدا Redis را می‌خوانم. اگر موجود نبود از DB می‌گیرم و TTL کوتاه می‌گذارم. بعد از تغییر قیمت، Cache را با Event پایدار باطل می‌کنم و مبلغ سفارش را دوباره از DB اعتبارسنجی می‌کنم.

**Follow-up questions** #1030 بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

**کلیدواژه‌ها** redis cache aside invalidation ttl کش ردیس نامعتبرسازی

## 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

> Cache Stampede زمانی است که انقضا یا حذف یک کلید پرمصرف باعث شود تعداد زیادی درخواست هم‌زمان برای بازسازی همان کلید به مبدأ برسند. Cache Penetration درخواست مکرر یا تصادفی برای داده ناموجود است که دائماً Miss تولید می‌کند. Cache Avalanche زمانی رخ می‌دهد که تعداد زیادی کلید تقریباً هم‌زمان منقضی شوند یا کل Cache از دسترس خارج شود و ناگهان بار DB بالا برود. برای Stampede از Singleflight، Lock محدود و Stale-While-Revalidate، برای Penetration از Negative Cache، اعتبارسنجی و Bloom Filter، و برای Avalanche از TTL Jitter، Warmup تدریجی و Admission Control استفاده می‌کنم. همه این روش‌ها باید با سقف Staleness، Capacity و پایش Hit/Miss و DB هماهنگ باشند.

**Example** برای صفحه اصلی پربازدید فقط یک Refresh فعال می‌کنم؛ برای شناسه محصول ناموجود Cache منفی کوتاه دارم و TTL میلیون‌ها کلید را تصادفی پخش می‌کنم تا هم‌زمان منقضی نشوند.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1050 آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

**کلیدواژه‌ها** thundering herd singleflight jitter negative caching ازدحام انقضا

## 126. How do write-through and write-behind caching differ?

Write Through و Write Behind چه فرقی دارند؟

> در Write-through نوشتن از مسیر Cache-aware انجام می‌شود و قبل از اعلام موفقیت، تغییر لازم در Storage اصلی هم ثبت می‌شود. این رویکرد خواندن بعدی را سریع‌تر می‌کند اما Write Latency به هر دو لایه وابسته است و شکست میان آن‌ها هنوز نیازمند طراحی Consistency است. در Write-behind یا Write-back، تغییر در Cache یا صف نوشتن پذیرفته می‌شود و بعداً به Storage اصلی منتقل می‌شود. این روش Batching و Throughput را بهتر می‌کند، ولی تأخیر ثبت، از دست رفتن تغییرات Pending و ترتیب عملیات ریسک‌های اصلی‌اند. اگر تحمل از دست رفتن داده کم باشد، مسیر Write باید Durable و دارای Checkpoint، Retry و Idempotency باشد. انتخاب بر اساس Invariant داده، RPO و نیاز پاسخ‌گویی انجام می‌شود.

**Example** برای شمارنده بازدید، افزایش‌ها را در Redis تجمیع و دوره‌ای Persist می‌کنم؛ در سیستم مالی مبلغ را قبل از پاسخ موفق در Ledger تراکنشی ثبت می‌کنم.

**Follow-up questions** #128 چه زمانی cache محلی و چه زمانی Redis؟ · #1033 چه زمانی هزینه کش از منفعتش بیشتر است؟

**کلیدواژه‌ها** write back read through lazy loading راهبرد نوشتن

## 127. How do TTL, eviction, LRU and LFU differ?

تفاوت TTL و Eviction و LRU و LFU چیست؟

> TTL مشخص می‌کند کلید پس از چه زمانی از نظر سیاست Expiration قابل استفاده نیست. Eviction حذف پیش از انقضا برای رعایت سقف حافظه Redis است و با Expiration تفاوت دارد. در LRU کلید کمتر اخیراً استفاده‌شده اولویت حذف دارد، در LFU کلید کم‌تکرارتر شانس حذف بیشتری دارد. Redis پیاده‌سازی تقریبی این سیاست‌ها را دارد. سیاست allkeys همه کلیدها و volatile فقط کلیدهای دارای Expiry را نامزد می‌کند. TTL را بر اساس تازگی و Eviction Policy را بر اساس الگوی دسترسی، maxmemory و قابلیت بازسازی داده تعیین می‌کنم؛ کلید دارای TTL از Eviction مصون نیست.

**Example** Cache محصولات قابل بازسازی را با allkeys-lfu و TTL مناسب نگه می‌دارم. Session یا State حساس را در Instance جدا با سیاست متناسب با دوام و هشدار ظرفیت قرار می‌دهم.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

**کلیدواژه‌ها** expiration maxmemory eviction policy انقضا حذف حافظه

## 128. When should you use local caching or Redis?

چه زمانی cache محلی و چه زمانی Redis؟

> Local Cache داخل حافظه هر Process یا Pod قرار دارد و دسترسی بدون رفت‌وبرگشت شبکه را فراهم می‌کند. برای داده کوچک، نسبتاً ثابت و قابل بازسازی مناسب است، ولی هر Instance نسخه جداگانه دارد و Invalidation سراسری دشوارتر است. Redis یک Cache مشترک شبکه‌ای است و برای هماهنگی بین Instanceها، TTL، ساختارهای داده و عملیات اتمیک مشترک مناسب‌تر است؛ هزینه Network Latency و Dependency جدید را اضافه می‌کند. برای Hot Keyها می‌توان L1 محلی جلوی L2 Redis قرار داد، به شرط تعیین TTL و نسخه معتبر. برای شمارنده سراسری یا Lock، حافظه محلی چند Pod نمی‌تواند هماهنگی مشترک تضمین کند.

**Example** فهرست استان‌ها را با LRU محلی نگه می‌دارم ولی Rate Limit کاربر را با INCR یا Lua در Redis مشترک اعمال می‌کنم. p95، Hit Ratio و حجم حافظه هر لایه را جدا می‌سنجم.

**Follow-up questions** #1122 اگر Redis قطع شود چه می‌کنیم؟ · #126 Write Through و Write Behind چه فرقی دارند؟

**کلیدواژه‌ها** in memory distributed l1 l2 cache hit ratio

## 1029. Cache economics — How do you compute hit ratio?

**Scenario** از ۱۰هزار درخواست، ۸۵۰۰ بار داده در کش موجود است. هر miss به یک Query نیاز دارد.

Cache Hit Ratio را چطور حساب کنیم؟

> Cache Hit Ratio نسبت تعداد Lookupهایی است که پاسخ قابل استفاده در کش پیدا کرده‌اند به مجموع Hit و Miss. فرمول آن H/(H+M) × 100 است. در این سناریو ۸۵۰۰ درخواست از ۱۰هزار Lookup Hit بوده و ۱۵۰۰ درخواست Miss شده، پس Hit Ratio برابر ۸۵٪ است. Timeout Redis یا Bypass سیاست Cache را جدا اندازه می‌گیرم تا نرخ Hit گمراه‌کننده نشود. آمار را به تفکیک Endpoint، Tenant و بازه زمانی بررسی می‌کنم.

**Example** 8500 / (8500 + 1500) × 100 = 85%. اگر ۱۰۰ درخواست به علت قطع Redis عمداً Bypass شده‌اند، نرخ Bypass را هم کنار این عدد گزارش می‌کنم.

**Follow-up questions** #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟ · #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟

## 1030. Cache economics — How many database reads remain?

بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟

> در مدل ساده‌ای که هر Cache Miss دقیقاً یک Query به DB ایجاد می‌کند، تعداد خواندن باقی‌مانده برابر Total Requests × (1 − Hit Ratio) است. از ۱۰هزار درخواست و Hit Ratio برابر ۸۵٪، تعداد Miss برابر ۱۵۰۰ است و بار خواندن DB در مقایسه با نبود کش ۸۵٪ کم می‌شود. این محاسبه به فرض یک Query برای هر Miss وابسته است؛ Singleflight ممکن است چند Miss را به یک Query تبدیل کند و Retry یا N+1 می‌تواند تعداد واقعی را بیشتر کند. Query Count واقعی DB را برای تأیید بررسی می‌کنم.

**Example** اگر بار ورودی به‌طور میانگین ۱۰۰۰ RPS باشد، با Hit Ratio 85% حدود ۱۵۰ خواندن در ثانیه به DB می‌رسد، پیش از سایر Queryهای سرویس.

**Follow-up questions** #1029 Cache Hit Ratio را چطور حساب کنیم؟ · #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

## 1031. Cache economics — What if hit ratio drops to 70 percent?

اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

> اگر Hit Ratio از ۸۵٪ به ۷۰٪ کاهش یابد، Miss Rate از ۱۵٪ به ۳۰٪ می‌رسد. با ثابت بودن ۱۰هزار درخواست و یک Query به ازای هر Miss، تعداد Queryهای DB از ۱۵۰۰ به ۳۰۰۰ می‌رسد؛ یعنی بار دو برابر می‌شود. کاهش ۱۵ واحد درصد Hit Ratio تأثیر غیرخطی نسبی روی بار باقی‌مانده دارد. در Capacity Planning، سقوط Hit Rate در زمان Eviction یا Warmup را هم شبیه‌سازی می‌کنم.

**Example** اگر DB در حالت عادی ظرفیت ۲۰۰۰ خواندن در این بازه داشته باشد، افت Hit Ratio به ۷۰٪ آن را از ظرفیت عبور می‌دهد؛ قبل از وقوع، Load Shedding و Warmup لازم است.

**Follow-up questions** #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

## 1032. Cache economics — Why is hit ratio alone insufficient?

چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟

> Hit Ratio فقط تعداد درخواست‌های موفق از کش را نشان می‌دهد و ارزش یا هزینه هر درخواست را اندازه نمی‌گیرد. تعداد کمی Miss برای Query گران یا Hot Key می‌تواند DB، Pool و p99 را اشباع کند، حتی اگر Hit Ratio بالا باشد. همچنین Cache Hit ممکن است پاسخ حجیم، قدیمی یا پرهزینه برای Serialization داشته باشد. برای سنجش واقعی، Hit و Miss Latency، DB Query Count و CPU، Byte Hit Ratio در صورت نیاز، Memory، Eviction و Staleness را کنار هم تحلیل می‌کنم.

**Example** اگر ۹۹٪ درخواست محصولات ارزان Hit باشند اما ۱٪ Miss گزارش سنگین ایجاد کند، p99 و CPU DB همچنان ممکن است از SLO خارج شوند.

**Follow-up questions** #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

## 1033. Cache economics — When is caching a net loss?

چه زمانی هزینه کش از منفعتش بیشتر است؟

> کش زمانی هزینه خالص ایجاد می‌کند که احتمال استفاده مجدد پایین باشد، محاسبه یا Query اصلی ارزان باشد، یا هزینه خواندن Redis، شبکه، Serialization، حافظه و Invalidation از سود cache بیشتر شود. تقریباً هزینه مورد انتظار هر درخواست را با مجموع Cache Lookup، Miss Cost و هزینه بازسازی مقایسه می‌کنم. برای داده با Cardinality بالا یا تغییر سریع، Hit Ratio کم و Key Churn زیاد می‌شود. Benchmark را با بار واقعی انجام می‌دهم و در صورت نبود منفعت، Cache را حذف یا فقط بخش گران و پرتکرار را Cache می‌کنم.

**Example** اگر Query ساده Indexed در ۰٫۵ms پاسخ دهد اما تماس Redis و تبدیل داده ۲ms هزینه داشته باشد و بیشتر درخواست‌ها یکتا باشند، نگهداری Cache برای آن مسیر ممکن است کندتر باشد.

**Follow-up questions** #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟ · #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

## 1034. Cache keys — What belongs in the key?

**Scenario** دو شرکت محصول شمارهٔ ۴۲ دارند و قیمت‌ها با ارز و گروه مشتری تغییر می‌کنن.

چه اطلاعاتی در Cache Key قرار بگیرد؟

> Cache Key باید تمام ابعاد مؤثر بر Representation را مشخص کند؛ Resource ID به تنهایی در سیستم چندمستاجری کافی نیست. Tenant معتبر، نسخه Schema، پارامترهای نرمال‌شده، ارز، زبان و Scope یا سطح دسترسی مؤثر را در صورت نیاز لحاظ می‌کنم. تعیین Tenant و Authorization باید سمت سرور انجام شود، نه با مقدار کنترل‌شده توسط Client. Keyها را قابل پیش‌بینی، دارای Namespace و بدون داده حساس خام طراحی می‌کنم. برای Migration قالب از Version Prefix و TTL استفاده می‌کنم و خطای Cross-Tenant را با تست بررسی می‌کنم.

**Example** price:v2:shop17:42:IRR:retail با price:v2:shop18:42:IRR:wholesale متفاوت است و هرکدام تنها پس از اعتبارسنجی Tenant و مجوز خوانده می‌شوند.

**Follow-up questions** #1036 چطور قالب Cache Key را مهاجرت دهیم؟ · #1038 چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

## 1035. Cache keys — Why normalize query parameters?

چرا پارامترهای Query را برای ساخت کلید نرمال می‌کنیم؟

> اگر دو Query از نظر قرارداد خروجی یکسانی تولید کنند، باید Cache Key یکسان داشته باشند؛ در غیراین صورت Duplicate Key و افت Hit Ratio ایجاد می‌شود. پارامترها را با ترتیب پایدار Sort می‌کنم، Defaultهای معادل را یکسان می‌کنم و Encoding و Case را فقط مطابق معنای واقعی API Canonical می‌کنم. اگر ترتیب یک پارامتر تکراری در نتیجه اثر دارد، آن ترتیب باید حفظ شود. فیلتر نامعتبر را قبل از ساخت Key رد می‌کنم و Key از نمایش Canonical و در صورت نیاز Hash آن ساخته می‌شود.

**Example** برای API محصول، ?page=1&sort=name و ?sort=name&page=1 اگر معنا یکسان باشد همان Key می‌گیرند؛ sort=name و sort=price باید Key متفاوت داشته باشند.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1036. Cache keys — How do you migrate key formats?

چطور قالب Cache Key را مهاجرت دهیم؟

> برای تغییر قالب Cache Key ابتدا Namespace نسخه جدید ایجاد می‌کنم تا داده قدیمی با Schema جدید اشتباه تفسیر نشود. در دوره مهاجرت می‌توان در صورت سازگاری از نسخه قدیمی به عنوان Fallback خواند و داده را به نسخه جدید Promote کرد یا نسخه جدید را تدریجی Warm کرد. هر Write باید Invalidation نسخه‌های فعال را طبق قرارداد انجام دهد. بعد از انتقال کنترل‌شده ترافیک و بررسی Hit Ratio و بار DB، خواندن نسخه قدیمی را متوقف می‌کنم و TTL یا پاک‌سازی تدریجی کلیدها را بازنشسته می‌کند.

**Example** در مهاجرت price:v1 به price:v2 ابتدا Tenant پایلوت را به v2 می‌برم و در صورت Miss از v1 سازگار یا DB می‌خوانم؛ حذف یکباره کل v1 می‌تواند Miss Storm بسازد.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1038 چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

## 1037. Cache keys — Why avoid raw personal data in keys?

چرا داده شخصی خام را در کلید کش قرار ندهیم؟

> کلیدهای Redis ممکن است در Log، Monitoring، SCAN، Backup و ابزار عملیاتی دیده شوند. قرار دادن ایمیل، شماره موبایل، JWT یا اطلاعات شخصی خام در Key دامنه افشا را بیشتر می‌کند و Cache Key را به داده حساس تبدیل می‌کند. ترجیح می‌دهم شناسه داخلی غیرحساس استفاده کنم و هرجا Token قابل‌پیش‌بینی باید محافظت شود، در صورت نیاز از HMAC با کلید سروری برای شناسه مشتق‌شده استفاده کنم. Hash ساده داده کم‌دامنه ممکن است قابل حدس باشد. کنترل دسترسی، TLS و Redaction برای Key و Value همچنان لازم است.

**Example** به جای session:user@example.com از session:user:4821 استفاده می‌کنم و هیچ Access Token یا شماره کارت را در Key، Log یا Metric Label قرار نمی‌دهم.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1038. Cache keys — What causes key explosion?

چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

> Key Explosion زمانی است که ترکیب پارامترها، شناسه‌های تصادفی، صفحه‌بندی، Tenant یا Scope تعداد زیادی کلید کم‌استفاده تولید کند. این حالت Memory، Eviction و نرخ Miss را بالا می‌برد و در برخی حمله‌ها خود Cache را اشباع می‌کند. پارامترها را اعتبارسنجی و Canonical می‌کنم، فقط Queryهای پرتکرار و محدود را Cache می‌کنم، برای Cache منفی و Tenant سهمیه و TTL در نظر می‌گیرم و Metric تعداد Keyها و Memory هر Namespace را پایش می‌کنم. Cache تمام ترکیب‌های فیلتر همواره ارزش ندارد.

**Example** اگر فیلتر آزاد جستجو شامل میلیون‌ها عبارت یکتا باشد، فقط نتایج پرتکرار یا صفحات اول را Cache می‌کنم و Queryهای تصادفی را با Rate Limit و بودجه Memory کنترل می‌کنم.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1039. Expiration — How do you pick a TTL?

**Scenario** قیمت تا ده ثانیه و توضیحات تا یک ساعت می‌تونن کهنه باشن.

TTL کش را چطور انتخاب کنیم؟

> TTL را بر اساس حداکثر Staleness قابل قبول کسب‌وکار، نرخ تغییر داده، هزینه بازسازی و الگوی دسترسی انتخاب می‌کنم. TTL کوتاه احتمال ماندگاری داده قدیمی را کاهش می‌دهد ولی Miss و بار DB را زیاد می‌کند. TTL بلند Hit بیشتر اما ریسک پاسخ کهنه بالاتر دارد، به‌خصوص اگر Invalidation نامطمئن باشد. برای داده حساس به تازگی Version یا Invalidation پایدار و برای داده کم‌تغییر TTL بلندتر مناسب است. با Metricهای Hit Ratio، Origin Load و Stale Read مقدار TTL را تنظیم می‌کنم.

**Example** برای قیمت نمایشی سقف کهنگی ۱۰ ثانیه تعیین می‌کنم، ولی توضیحات محصول می‌تواند تا یک ساعت Cache شود. قیمت نهایی سفارش از DB خوانده می‌شود.

**Follow-up questions** #1043 آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟ · #1040 تفاوت Absolute Expiry و Sliding Expiry چیست؟

## 1040. Expiration — Absolute or sliding expiry?

تفاوت Absolute Expiry و Sliding Expiry چیست؟

> Absolute Expiry زمان پایان اعتبار را نسبت به لحظه ایجاد یا Refresh داده مشخص می‌کند، حتی اگر کلید بارها خوانده شود. Sliding Expiry با هر دسترسی مجاز زمان انقضا را تمدید می‌کند و برای Session Idle Timeout یا داده Hot کاربرد دارد. Redis TTL معمولی Sliding نیست و خواندن GET به تنهایی انقضا را تمدید نمی‌کند؛ باید عملیات صریح مانند EXPIRE یا GETEX متناسب با نیاز داشته باشم. بهتر است Sliding را با سقف عمر مطلق یا Version Check ترکیب کنم تا داده قدیمی یا Session بیش‌ازحد زنده نماند.

**Example** برای Session می‌توان Idle Timeout سی دقیقه‌ای و Absolute Timeout هشت ساعته داشت. برای قیمت کالا TTL مطلق کوتاه تعیین می‌کنم تا دسترسی زیاد عمر داده قدیمی را تمدید نکند.

**Follow-up questions** #1041 چرا برای Sliding Expiration سقف تعیین می‌کنیم؟ · #1039 TTL کش را چطور انتخاب کنیم؟

## 1041. Expiration — Why cap sliding expiration?

چرا برای Sliding Expiration سقف تعیین می‌کنیم؟

> اگر TTL با هر Hit تمدید شود و کلید مرتب خوانده شود، ممکن است مدت بسیار طولانی همان نسخه قبلی باقی بماند حتی وقتی داده اصلی تغییر کرده است. این رفتار مخصوصاً برای قیمت، Permission یا Session امنیتی مشکل ایجاد می‌کند. یک Absolute Deadline مستقل از آخرین دسترسی تعیین می‌کنم و Sliding TTL را از زمان باقی‌مانده بیشتر نمی‌گذارم. Invalidation بر اساس نسخه یا Event و Refresh کنترل‌شده هم برای داده متغیر لازم است. تفاوت عمر آخرین دسترسی و عمر نسخه داده را در مدل نگه می‌دارم.

**Example** Session با Idle Timeout سی دقیقه و Absolute Expiry هشت ساعت پس از هشت ساعت نیاز به احراز هویت مجدد دارد، حتی اگر کاربر هر دقیقه درخواست بفرستد.

**Follow-up questions** #1040 تفاوت Absolute Expiry و Sliding Expiry چیست؟ · #1042 چطور به TTL مقدار Jitter اضافه کنیم؟

## 1042. Expiration — How do you add jitter safely?

چطور به TTL مقدار Jitter اضافه کنیم؟

> TTL Jitter یعنی به مدت اعتبار کلیدها مقدار تصادفی کنترل‌شده اضافه یا از آن کم کنم تا کلیدهای یک Batch هم‌زمان منقضی نشوند. بازه Jitter را بر اساس مقدار پایه و سقف تازگی مشخص می‌کنم. اگر داده حداکثر ۱۰ ثانیه قابل کهنه بودن است، TTL تصادفی ۸ تا ۱۰ ثانیه مناسب‌تر از ۱۰ تا ۱۲ ثانیه است. این روش Avalanche ناشی از انقضای هماهنگ را کاهش می‌دهد ولی برای Hot Key منفرد هنوز Singleflight یا Refresh Ahead لازم است.

**Example** به جای TTL ثابت ۶۰ دقیقه برای میلیون‌ها Cache Key توضیحات، در صورت مجاز بودن TTL را بین ۵۰ تا ۶۰ دقیقه توزیع می‌کنم و Expiry Rate را پایش می‌کنم.

**Follow-up questions** #1041 چرا برای Sliding Expiration سقف تعیین می‌کنیم؟ · #1043 آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟

## 1043. Expiration — Does a short TTL prevent stale reads?

آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟

> TTL کوتاه فقط حداکثر مدت نگهداری نسخه Cache‌شده را محدود می‌کند و تضمین نمی‌کند بلافاصله پس از Write نسخه جدید خوانده شود. همچنین اگر خواننده قدیمی بعد از تغییر DB، داده قبلی را دوباره با TTL جدید ذخیره کند یا Replica عقب باشد، Staleness ممکن است از انتظار بیشتر شود. برای Readهای حساس از Primary یا منبع معتبر، Version Check، Invalidation پس از Commit و Retry پایدار استفاده می‌کنم. TTL یک شبکه ایمنی است و به‌تنهایی Strong Consistency ایجاد نمی‌کند.

**Example** اگر قیمت در ثانیه ۱ تغییر کند ولی کلید قبلی تا ثانیه ۱۰ اعتبار داشته باشد، کاربر می‌تواند هنوز قیمت قدیمی را ببیند. هنگام پرداخت قیمت را از مرجع معتبر محاسبه می‌کنم.

**Follow-up questions** #1039 TTL کش را چطور انتخاب کنیم؟ · #1042 چطور به TTL مقدار Jitter اضافه کنیم؟

## 1044. Invalidation — Why invalidate after commit?

**Scenario** نام یک کالا هم در جزئیات و هم در صد صفحهٔ دسته‌بندی دیده می‌شه.

چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟

> اگر Cache را قبل از Commit دیتابیس باطل کنم، یک خواننده بین حذف Cache و ثبت تغییر می‌تواند داده قدیمی را از DB بخواند و دوباره Cache کند. اگر تراکنش Rollback شود، حذف کلید هم بی‌دلیل رخ داده است. بنابراین ابتدا تغییر DB را Commit و سپس Cache Invalidation را اجرا می‌کنم. این ترتیب پنجره Race دیگری مثل خواننده دیررس را کامل حذف نمی‌کند و عملیات DB و Redis مشترکاً اتمیک نیستند. برای Invalidation قابل اتکا Outbox، Version Check و TTL در نظر می‌گیرم.

**Example** بعد از تغییر نام محصول، ابتدا UPDATE و Commit انجام می‌شود؛ سپس Cache محصول و صفحات وابسته با Event پایدار باطل می‌شوند.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1045 Tagهای کش چه کمکی به Invalidation می‌کنند؟

## 1045. Invalidation — How do tags help?

Tagهای کش چه کمکی به Invalidation می‌کنند؟

> Cache Tag راهی برای ثبت رابطه بین یک Resource و چند Cache Key مشتق‌شده است. موقع Populate کردن Cache، کلید را به Tag مرتبط با محصول یا Tenant وصل می‌کنم و بعد از تغییر Resource، مجموعه کلیدهای وابسته را برای حذف هدفمند پیدا می‌کنم. در Redis می‌توان یک Set از Keyها برای هر Tag نگه داشت؛ باید Memory، TTL Metadata، حذف Keyهای منقضی و Race ثبت Tag را مدیریت کرد. برای تعداد بسیار زیاد وابستگی‌ها، Namespace Version ممکن است از پیمایش تک‌تک کلیدها ارزان‌تر باشد.

**Example** product:42 در صفحه جزئیات و صد صفحه دسته‌بندی دیده می‌شود. Tag product:42 کلیدهای مرتبط را نگه می‌دارد تا با تغییر نام، همان صفحات باطل شوند.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1044 چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟

## 1046. Invalidation — When is namespace rotation cheaper?

چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟

> Namespace Rotation یعنی به جای حذف تعداد زیادی Key، نسخه فعلی یک گروه را تغییر می‌دهم و درخواست‌های بعدی فقط Keyهای نسخه جدید را می‌خوانند. این کار Invalidation منطقی تعداد زیادی Key را به تغییر یک Version تقلیل می‌دهد و هزینه SCAN یا DEL انبوه را کم می‌کند. کلیدهای نسخه قبلی باید TTL و پاک‌سازی تدریجی داشته باشند چون هنوز Memory مصرف می‌کنند. افزایش نسخه باید با Commit و ارسال Event هماهنگ و نسخه جدید به‌صورت معتبر خوانده شود. Warmup و Backpressure برای جلوگیری از Miss Storm لازم است.

**Example** برای صفحه دسته‌بندی، namespace از category:7:v12 به v13 تغییر می‌کند. کلیدهای v12 دیگر استفاده نمی‌شوند و به‌تدریج منقضی می‌شوند.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1045 Tagهای کش چه کمکی به Invalidation می‌کنند؟

## 1047. Invalidation — What if invalidation delivery fails?

اگر پیام Invalidation نرسد چه کنیم؟

> شکست Invalidation پس از Commit باعث می‌شود Database نسخه جدید و Cache نسخه قبلی داشته باشند. برای رفع Dual-write، درخواست Invalidation را در Transactional Outbox همراه تغییر DB ثبت می‌کنم و Worker آن را با Retry محدود، Backoff و Idempotency اجرا می‌کند. حذف یا به‌روز کردن باید نسبت به ترتیب نسخه‌ها امن باشد. TTL ماندن نسخه قدیمی را محدود می‌کند و برای عملیات حساس Read از مرجع معتبر انجام می‌شود. Lag، سن قدیمی‌ترین Outbox Event و نرخ خطای Invalidation را پایش و در صورت عبور از SLO هشدار می‌دهم.

**Example** اگر Redis هنگام ویرایش قیمت قطع باشد، Commit DB و Outbox انجام می‌شود. بعد از بازگشت Redis، Worker رویداد را دوباره انجام می‌دهد و نسخه قدیمی باطل می‌شود.

**Follow-up questions** #1046 چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟ · #1048 چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

## 1048. Invalidation — How do you reject a late stale fill?

چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

> در Race دیرهنگام، خواننده نسخه v1 را از DB گرفته اما قبل از نوشتن Cache، Writer نسخه v2 را Commit و Cache را حذف می‌کند؛ سپس خواننده می‌تواند v1 را دوباره ذخیره کند. برای جلوگیری از این حالت یک Version یا Watermark معتبر جدا از Key قابل حذف نگه می‌دارم و هنگام Cache Fill، نسخه داده را با Minimum Valid Version اتمیک مقایسه می‌کنم. اگر نسخه قدیمی باشد نتیجه ذخیره نمی‌شود و Refresh جدید لازم است. استفاده صرف از Version داخل همان Key کافی نیست چون پس از DEL ممکن است هیچ نسخه‌ای برای مقایسه نماند. Redis Lua یا Transaction مشروط می‌تواند مقایسه و ثبت را روی همان Slot انجام دهد.

**Example** Reader با version=7 بعد از تغییر نسخه 8 می‌خواهد Cache را پر کند. Watermark برابر 8 است و اسکریپت، نوشتن version=7 را رد می‌کند.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1046 چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟

## 1049. Stampede control — What does singleflight do?

**Scenario** هزار درخواست هم‌زمان پس از انقضای صفحهٔ اصلی می‌رسد.

Singleflight چه کاری انجام می‌دهد؟

> Singleflight درخواست‌های هم‌زمان برای یک Cache Key را روی یک عملیات Load مشترک جمع می‌کند. اولین درخواست Promise مربوط به خواندن DB را ایجاد و بقیه همان Promise را دریافت می‌کنند؛ پس از Success یا Error باید In-flight Entry پاک شود. این روش تعداد Queryها را در یک Process کاهش می‌دهد ولی بین Podهای مستقل به‌تنهایی هماهنگی ندارد. برای چند Pod از Lock محدود یا سازوکار مشترک مناسب استفاده می‌کنم و برای Waiterها Deadline، Error Handling و Fallback تعریف می‌کنم. تعداد عملیات فعال و بار DB را با تست هم‌زمانی بررسی می‌کنم.

**Example** اگر ۱۰۰۰ درخواست در یک Pod برای همان Key و با Load دویست میلی‌ثانیه‌ای برسند، فقط یک فراخوانی load انتظار می‌رود و همه نتیجه مشترک را دریافت می‌کنند.

```js
const inflight = new Map()
function oncePerKey(key,load) {
  if (!inflight.has(key)) {
    const pending = Promise.resolve().then(() => load(key))
      .finally(() => inflight.delete(key))
    inflight.set(key,pending)
  }
  return inflight.get(key)
}
```

**Follow-up questions** #1050 آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟ · #1051 Stale-While-Revalidate چطور عمل می‌کند؟

## 1050. Stampede control — Does a process-local lock protect all pods?

آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

> Lock محلی، Mutex یا Map مربوط به Singleflight فقط Threadها یا کارهای هم‌زمان همان Process را هماهنگ می‌کند. اگر ده Pod داشته باشم، هر Pod می‌تواند مستقلاً Cache Miss بگیرد و تا ده Load هم‌زمان به DB برسد. برای Hot Key سراسری از هماهنگی مشترک مانند Redis SET NX PX با Owner Token و TTL مناسب استفاده می‌کنم، یا از سرویس بازسازی مستقل و Queue محدود کمک می‌گیرم. مالکیت Lock به معنای تضمین نهایی صحت داده نیست؛ Version Check و Invariant لازم باید در مرجع معتبر اعمال شوند.

**Example** در ۱۰ Pod، Singleflight محلی Loadها را از ۱۰۰۰ به حداکثر ۱۰ کاهش می‌دهد. با Lock توزیع‌شده و انتظار محدود می‌توان تعداد Refresh هم‌زمان همان Key را کمتر کرد.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1051 Stale-While-Revalidate چطور عمل می‌کند؟

## 1051. Stampede control — How does stale-while-revalidate work?

Stale-While-Revalidate چطور عمل می‌کند؟

> Stale-While-Revalidate دو بازه تعریف می‌کند: Fresh TTL برای پاسخ عادی و Stale Window محدود که داده قبلی هنوز از نظر محصول قابل ارائه است. پس از عبور از Fresh TTL، Cache می‌تواند پاسخ قدیمی را سریع برگرداند و یک Refresh پس‌زمینه شروع کند. Singleflight یا Lock از شروع هزار Refresh جلوگیری می‌کند. اگر Refresh شکست بخورد، فقط تا پایان مهلت مجاز از Stale Data استفاده می‌کنم و سپس Fallback یا Error مناسب می‌دهم. برای داده مالی یا مجوز امنیتی که تازگی آن الزامی است سیاست Stale باید محدود یا غیرفعال باشد.

**Example** صفحه عمومی محصولات ۶۰ ثانیه تازه و تا ۳۰ ثانیه دیگر قابل Stale Serving است. پس از ثانیه ۶۰ فقط یک Worker نسخه جدید را می‌گیرد.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1050 آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

## 1052. Stampede control — What is early refresh?

Early Refresh چیست؟

> Refresh Ahead یا Early Refresh یعنی داده را پیش از Expiration کامل و زمانی که هنوز نسخه فعلی معتبر است، تازه کنم. می‌توان بر اساس نرخ دسترسی، هزینه Load و زمان باقی‌مانده تصمیم به Refresh احتمالی یا زمان‌بندی‌شده گرفت. این کار برای Hot Keyها تأخیر Miss و Stampede را کم می‌کند، ولی Refresh داده‌ای که دیگر استفاده نمی‌شود هزینه Origin را بالا می‌برد. Refresh باید تک‌اجرایی، محدود و دارای Deadline باشد و هنگام شکست نباید نسخه نامعتبر یا قدیمی‌تر را روی نسخه جدید بنویسد.

**Example** برای صفحه اصلی با TTL ۶۰ ثانیه، در ۱۰ ثانیه آخر اگر کلید پرترافیک است یک Refresh آغاز می‌کنم و کاربران تا آماده شدن نتیجه از نسخه هنوز معتبر استفاده می‌کنند.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1051 Stale-While-Revalidate چطور عمل می‌کند؟

## 1053. Stampede control — What should waiters do on timeout?

درخواست‌های منتظر بازسازی کش هنگام Timeout چه کار کنند؟

> Waiterهایی که پشت Singleflight یا Lock منتظر هستند نباید بدون محدودیت منتظر بمانند یا همگی بعد از Timeout مستقیم به DB بروند. Deadline هر درخواست را از زمان باقی‌مانده تعیین می‌کنم و در صورت مجاز بودن Stale Data را پاسخ می‌دهم. اگر داده تازه اجباری باشد، می‌توان خطای کنترل‌شده یا Retry-After ارائه کرد و تلاش مجدد را با Backoff و Jitter محدود کرد. Timeout یک Waiter نباید Shared Load موردنیاز دیگر Waiterها را بی‌دلیل لغو کند. ظرفیت Origin و صف In-flight را با Backpressure محافظت می‌کنم.

**Example** اگر بازسازی صفحه ۵۰۰ms طول بکشد و بودجه Waiter فقط ۱۵۰ms باشد، پاسخ قبلی مجاز یا 503 کنترل‌شده می‌دهم؛ هزار درخواست را هم‌زمان به DB نمی‌فرستم.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1052 Early Refresh چیست؟

## 1054. Negative caching — What is a negative entry?

**Scenario** شناسهٔ کالای حذف‌شده هزار بار در دقیقه درخواست می‌شه.

Negative Cache Entry چیست؟

> Negative Cache نتیجه قطعی ناموجود بودن یک Resource را به شکل Marker مشخص و با TTL کوتاه ذخیره می‌کند. این روش درخواست‌های تکراری برای شناسه حذف‌شده یا ناموجود را بدون Query دوباره به DB پاسخ می‌دهد. مقدار Negative Entry باید از Cache Miss عادی و خطای موقت Origin قابل تشخیص باشد. TTL کوتاه و Invalidation هنگام ایجاد Resource ضروری است. برای حجم بالای شناسه‌های تصادفی، سقف Memory و Rate Limit تعیین می‌کنم تا خود Negative Cache اشباع نشود.

**Example** product:42 با مقدار مشخص NOT_FOUND و TTL پانزده ثانیه Cache می‌شود. اگر محصول بعداً ساخته شد، همان Key حذف یا با نسخه معتبر جایگزین می‌شود.

**Follow-up questions** #1055 چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1055. Negative caching — Why distinguish missing from unavailable?

چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟

> عدم وجود داده زمانی قطعی است که منبع معتبر با موفقیت بررسی کند و رکوردی پیدا نشود. Timeout، Connection Error یا خرابی DB به معنای ناموجود بودن نیست و تبدیل آن به Negative Cache باعث نمایش اشتباه 404 در طول TTL می‌شود. خطای موقت را به‌عنوان Failure جداگانه با Retry محدود، Circuit Breaker و در صورت مجاز بودن Stale Data مدیریت می‌کنم. فقط نتیجه معتبر NOT_FOUND را Cache می‌کنم و Metricهای Negative Hit و Origin Error را جدا نگه می‌دارم.

**Example** اگر DB برای پیدا کردن محصول Timeout بدهد، پاسخ 503 یا نسخه Stale مجاز می‌دهم؛ NOT_FOUND فقط زمانی ثبت می‌شود که Query موفق هیچ محصولی پیدا نکند.

**Follow-up questions** #1054 Negative Cache Entry چیست؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1056. Negative caching — What if the product is created later?

اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

> وقتی Resource جدید ساخته می‌شود، Negative Entry قدیمی ممکن است تا پایان TTL هنوز NOT_FOUND برگرداند. بعد از Commit ایجاد، Key منفی همان Resource را باطل یا با نسخه مثبت معتبر جایگزین می‌کنم. برای Invalidation مطمئن از Event پایدار و Retry استفاده می‌کنم و TTL منفی کوتاه را به‌عنوان مسیر بازیابی نگه می‌دارم. اگر Create و Read هم‌زمان باشند، Version Check مانع ثبت Marker قدیمی بعد از ایجاد جدید می‌شود. پاسخ Create می‌تواند در صورت نیاز Read-Your-Writes را از منبع معتبر تضمین کند.

**Example** محصول ۴۲ امروز ساخته می‌شود؛ Outbox بعد از Commit رویداد ProductCreated را منتشر می‌کند و Negative Cache مربوط به آن حذف می‌شود.

**Follow-up questions** #1055 چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟ · #1057 Bloom Filter چطور به Negative Caching کمک می‌کند؟

## 1057. Negative caching — How does a Bloom filter help?

Bloom Filter چطور به Negative Caching کمک می‌کند؟

> Bloom Filter ساختار احتمال‌محور برای بررسی Membership است و با Bit Array و چند Hash Function کار می‌کند. اگر Filter کامل و به‌روز باشد، پاسخ منفی یعنی عضو در مجموعه ثبت‌شده وجود ندارد، اما پاسخ مثبت ممکن است False Positive باشد و برای تصمیم قطعی باید Storage واقعی بررسی شود. اندازه Filter، تعداد Hash و ظرفیت پیش‌بینی‌شده را با نرخ خطای قابل‌قبول تعیین می‌کنم. حذف ساده عضو در Bloom Filter معمولی امن نیست و ایجادهای جدید باید هماهنگ به آن اضافه شوند. برای داده حساس به وجود فوری، Filter قدیمی نباید به اشتباه درخواست معتبر را رد کند.

**Example** برای میلیون‌ها Product ID، درخواست شناسه تصادفی که Filter آن را منفی می‌داند رد می‌شود؛ نتیجه مثبت به Cache یا DB هدایت می‌شود.

**Follow-up questions** #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟ · #1058 چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

## 1058. Negative caching — Why protect against random miss traffic?

چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

> اگر Client دائماً شناسه‌های تصادفی و ناموجود بفرستد، حتی Negative Cache می‌تواند تعداد Keyهای یکتا و Memory را بالا ببرد و DB نیز اولین Miss هر شناسه را تحمل کند. ابتدا شکل شناسه و مجوز دسترسی را اعتبارسنجی می‌کنم، سپس Rate Limit چندبعدی، Budget برای Miss و سقف Memory/TTL کش منفی اعمال می‌کنم. Bloom Filter معتبر می‌تواند بخشی از Queryهای غیرضروری را حذف کند. الگوی Cardinality کلیدها، Miss Rate به ازای Tenant/IP و Origin Load را پایش می‌کنم تا حمله Penetration زود تشخیص داده شود.

**Example** برای API محصول، Request دارای قالب شناسه نامعتبر بدون Query رد می‌شود و کاربری با هزار Miss یکتا در دقیقه تحت Rate Limit و محدودیت بودجه Origin قرار می‌گیرد.

**Follow-up questions** #1057 Bloom Filter چطور به Negative Caching کمک می‌کند؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1059. Redis strings — Why prefer INCR to GET plus SET?

**Scenario** شمار بازدید صفحه و یک پرچم کوتاه‌عمر برای شروع کار لازم است.

چرا INCR بهتر از GET و بعد SET است؟

> GET و سپس SET دو فرمان مستقل‌اند. اگر دو Client هم‌زمان مقدار ۱۰ را بخوانند و هر دو ۱۱ بنویسند، یکی از افزایش‌ها از دست می‌رود. INCR مقدار رشته‌ای که عدد صحیح معتبر است را در یک فرمان اتمیک یک واحد افزایش می‌دهد و در نبود کلید از صفر شروع می‌کند. برای مقدار دیگر از INCRBY استفاده می‌کنم. اگر افزایش همراه بررسی Limit یا تعیین TTL باشد و قرار است همه بخش‌ها اتمیک باشند، Lua یا عملیات مناسب واحد لازم است. اگر پاسخ INCR در شبکه گم شود، Retry کورکورانه می‌تواند افزایش تکراری ایجاد کند.

**Example** دو درخواست روی views:42 که مقدارش 10 است همزمان INCR می‌زنند. نتیجه نهایی 12 خواهد بود، نه 11.

**Follow-up questions** #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟ · #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

## 1060. Redis strings — What does SET NX do?

گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

> SET با گزینه NX فقط زمانی مقدار را ثبت می‌کند که Key هنوز وجود نداشته باشد. بررسی وجود کلید و نوشتن در یک فرمان انجام می‌شوند، بنابراین چند Client نمی‌توانند با همین فرمان همزمان موفق به ایجاد همان Key شوند. برای Lock یا Marker محدود معمولاً NX را با PX یا EX و Owner Token یکتا ترکیب می‌کنم تا Crash باعث قفل دائمی نشود. پاسخ موفق یا Null باید بررسی شود. این فرمان روی یک Redis Primary اتمیک است، ولی Failover ناهم‌زمان و از دست رفتن Lease را به‌تنهایی حل نمی‌کند.

**Example** SET lock:job:42 worker-abc NX PX 10000 فقط در نبود Lock آن را برای ده ثانیه ایجاد می‌کند. اگر پاسخ Null باشد، Worker حق ورود به Critical Section ندارد.

**Follow-up questions** #1059 چرا INCR بهتر از GET و بعد SET است؟ · #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

## 1061. Redis strings — How do you create a key with a TTL atomically?

چطور کلید دارای TTL را اتمیک بسازیم؟

> برای ساخت Key و تعیین انقضا، از SET key value EX seconds یا PX milliseconds استفاده می‌کنم تا مقدار و TTL در یک فرمان اتمیک ثبت شوند. اجرای SET و بعد EXPIRE دو مرحله مستقل دارد؛ اگر Client بین آن‌ها Crash شود ممکن است کلید بدون TTL باقی بماند. در صورت نیاز به ایجاد مشروط، NX را هم اضافه می‌کنم. برای Updateهای پیچیده‌تر که چند کلید یا شرط دارند، Redis Lua یا Transaction مناسب را بررسی می‌کنم. PTTL را برای بررسی اعتبار باقی‌مانده و خطای نبود TTL استفاده می‌کنم.

**Example** SET session:42 payload EX 1800 یک کلید با اعتبار ۳۰ دقیقه می‌سازد. SET job:42 token NX PX 5000 ایجاد Marker را به نبود کلید محدود می‌کند.

**Follow-up questions** #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟ · #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

## 1062. Redis strings — What happens to TTL on ordinary SET overwrite?

هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

> SET معمولی مقدار Key را جایگزین می‌کند و TTL قبلی را حذف می‌کند، بنابراین کلید ممکن است Persistent شود. اگر قصد دارم Expiration قبلی حفظ شود از KEEPTTL در نسخه پشتیبان استفاده می‌کنم و اگر می‌خواهم عمر جدیدی شروع شود EX یا PX را همراه SET می‌دهم. بعضی فرمان‌های تغییر درجا مثل INCR یا HSET وقتی کلید موجود است TTL را حفظ می‌کنند. هنگام Update Cache باید رفتار موردنظر را صریح تعیین کنم تا کلید حساس ناخواسته بدون انقضا باقی نماند.

**Example** اگر price:42 با TTL ده ثانیه موجود باشد، SET price:42 500 شکل معمول TTL را حذف می‌کند. SET price:42 500 EX 10 TTL جدید و SET price:42 500 KEEPTTL TTL باقی‌مانده را حفظ می‌کند.

**Follow-up questions** #1061 چطور کلید دارای TTL را اتمیک بسازیم؟ · #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

## 1063. Redis strings — When is MGET useful?

چه زمانی MGET مفید است؟

> MGET چند Key رشته‌ای را در یک فرمان می‌خواند و پاسخ را مطابق ترتیب Keyهای ورودی برمی‌گرداند. برای Key ناموجود یا مقداری که نوع رشته‌ای مناسب ندارد، نتیجه آن موقعیت Null است. به این ترتیب Network Round Trip در مقایسه با GETهای جدا کمتر می‌شود و می‌توان فقط Missها را از Database بارگیری کرد. در Redis Cluster، فرمان چندکلیدی باید Keyهای هم‌Slot داشته باشد؛ Client ممکن است درخواست‌های جدا برای Slotهای مختلف بسازد. اندازه Batch و حجم پاسخ را محدود می‌کنم تا Network و حافظه اشباع نشوند.

**Example** برای جزئیات ۲۰ محصول با Keyهای مناسب، MGET می‌زنم و فقط نتیجه‌های Null را با Query دسته‌ای از DB می‌گیرم؛ ترتیب نتیجه با ورودی حفظ می‌شود.

**Follow-up questions** #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟ · #1061 چطور کلید دارای TTL را اتمیک بسازیم؟

## 1064. Redis collections — When should you use a hash?

**Scenario** برای سبد، برچسب یکتا، رتبه‌بندی و فهرست اخیر باید ساختار مناسب انتخاب شود.

چه زمانی از Hash در Redis استفاده کنیم؟

> Redis Hash مجموعه‌ای از Field و Value داخل یک Key است و برای مدل کوچک با ویژگی‌های مستقل مانند سبد خرید یا Profile موقت مناسب است. با HSET، HGET و HINCRBY می‌توان یک Field را بدون خواندن و Serialize دوباره کل Object تغییر داد. در مدل سبد، productId به‌عنوان Field و quantity به‌عنوان Value ذخیره می‌شود. باید تعداد Fieldها، اندازه Key، TTL کل ساختار و Hot Hash را بررسی کنم. در مقایسه با JSON string، Hash برای Update جزئی مناسب‌تر است، ولی برای ساختار تودرتو یا Query پیچیده نیاز به طراحی دیگری داریم.

**Example** با HINCRBY cart:42 product:17 1 تعداد یک قلم را اتمیک زیاد می‌کنم؛ برای خواندن کل سبد HGETALL فقط زمانی مناسب است که اندازه آن محدود باشد.

**Follow-up questions** #1065 Redis Set چه کاربردی دارد؟ · #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟

## 1065. Redis collections — Why use a set?

Redis Set چه کاربردی دارد؟

> Redis Set یک مجموعه بدون ترتیب و بدون عضو تکراری است. SADD عضویت را اضافه، SREM آن را حذف و SISMEMBER بررسی می‌کند که عضو موجود است یا نه. SINTER و SUNION برای عملیات اشتراک و اجتماع مجموعه‌ها مفیدند، ولی روی Set بزرگ باید هزینه پردازش و اندازه خروجی را در نظر گرفت. Set برای Membership، Tag و Deduplication موقت مناسب است؛ اگر نیاز به ترتیب، تکرار یا Score داشته باشم ساختار دیگری انتخاب می‌کنم. TTL و Lifecycle مجموعه باید تعیین شود تا بدون محدودیت رشد نکند.

**Example** برای ثبت کاربرانی که یک Badge گرفته‌اند، SADD badge:gold user:42 را اجرا می‌کنم. اجرای دوباره همان فرمان عضو جدید تکراری ایجاد نمی‌کند.

**Follow-up questions** #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟ · #1064 چه زمانی از Hash در Redis استفاده کنیم؟

## 1066. Redis collections — When does a sorted set fit?

Sorted Set برای چه نوع داده‌ای مناسب است؟

> Sorted Set عضوی یکتا همراه Score عددی نگه می‌دارد و عناصر را بر اساس Score مرتب می‌کند. ZADD عضو را اضافه یا به‌روز می‌کند، ZINCRBY Score را اتمیک تغییر می‌دهد و ZRANGE یا ZREVRANK برای Top K و رتبه‌بندی کاربرد دارند. افزودن و حذف معمولاً O(log N) و دریافت بازه وابسته به تعداد نتیجه است. اگر هدف یک Leaderboard با Query مکرر Top K، صف زمان‌بندی یا Sliding Window باشد مناسب است. برای Score برابر باید قانون Tie-break دامنه را مشخص کنم و از تبدیل نادرست عددهای بزرگ به Score پرهیز کنم.

**Example** برای جدول امتیازات، userId عضو و Score تعداد امتیازات است. با ZRANGE leaderboard 0 9 REV WITHSCORES ده بازیکن اول را می‌خوانم.

**Follow-up questions** #1065 Redis Set چه کاربردی دارد؟ · #1067 چرا اندازه Redis List را محدود کنیم؟

## 1067. Redis collections — Why cap a list?

چرا اندازه Redis List را محدود کنیم؟

> List ساختار مرتب قابل تکرار برای Queue ساده یا فهرست Recent Activity است. اگر همیشه LPUSH انجام دهم ولی داده قدیمی حذف نشود، اندازه List، حافظه Redis و هزینه خواندن رشد می‌کند. با LTRIM می‌توان آخرین N عنصر را نگه داشت؛ اگر ترکیب LPUSH و LTRIM باید بدون تداخل باشد از Transaction یا Lua استفاده می‌کنم. برای خواندن از LRANGE با بازه محدود استفاده می‌کنم و TTL متناسب تعیین می‌کنم. اگر نیاز به پردازش پایدار با ACK، Replay یا Consumer Group وجود دارد، Redis Streams یا Broker مناسب را بررسی می‌کنم.

**Example** برای ۱۰۰ فعالیت آخر کاربر، LPUSH recent:42 eventId و LTRIM recent:42 0 99 را در یک Transaction قرار می‌دهم.

**Follow-up questions** #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟ · #1068 HyperLogLog چه کاربردی دارد؟

## 1068. Redis collections — What is HyperLogLog good for?

HyperLogLog چه کاربردی دارد؟

> HyperLogLog برای تخمین Cardinality مقادیر متمایز با حافظه بسیار کمتر از نگهداری تمام اعضا استفاده می‌شود. در Redis با PFADD مقدارها را اضافه و با PFCOUNT تعداد یکتا را تخمین می‌زنم؛ PFMERGE می‌تواند شمارش مجموعه‌های سازگار را ترکیب کند. نتیجه تقریبی است و نمی‌توان از HyperLogLog برای بررسی دقیق Membership یا بازیابی لیست اعضا استفاده کرد. اگر تعداد دقیق برای صورتحساب یا مجوز لازم باشد از Set، Database یا ساختار دقیق متناسب با حجم استفاده می‌کنم.

**Example** برای تخمین بازدیدکننده یکتای روزانه یک HLL برای هر روز می‌سازم؛ اگر به شناسه تمام بازدیدکنندگان برای Audit نیاز داشته باشم، داده خام را جدا ثبت می‌کنم.

**Follow-up questions** #1067 چرا اندازه Redis List را محدود کنیم؟ · #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟

## 1069. Leaderboard — How do you increment a score?

**Scenario** بازیکن A امتیاز ۸۰ و B امتیاز ۹۰ دارد و A بیست امتیاز می‌گیره.

چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟

> ZINCRBY Score عضو Sorted Set را به‌صورت اتمیک به اندازه Delta مشخص افزایش یا کاهش می‌دهد. اگر عضو وجود نداشته باشد، از Score صفر آغاز می‌شود. این روش Race ناشی از ZSCORE و ZADD جدا را حذف می‌کند و رتبه‌بندی را همراه تغییر Score به‌روز نگه می‌دارد. پاسخ فرمان Score جدید است. اگر Event بازی ممکن است تکرار شود، اتمیک بودن Increment به معنی Idempotency نیست و باید شناسه بازی را همراه تغییر امتیاز کنترل کنم.

**Example** بازیکن A با ۸۰ امتیاز، ZINCRBY leaderboard 20 A می‌گیرد؛ Score جدید 100 می‌شود و از B با ۹۰ امتیاز جلو می‌زند.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1070. Leaderboard — How do you get the highest scores?

چطور بالاترین امتیازها را در Leaderboard بگیریم؟

> برای خواندن اعضای بالاتر Sorted Set با Score نزولی از ZRANGE key start stop REV و در صورت نیاز WITHSCORES استفاده می‌کنم. Start و Stop اندیس رتبه و صفرمبنا هستند و Stop شامل همان اندیس است. در نسخه‌های قدیمی‌تر Redis می‌توان از ZREVRANGE استفاده کرد. هزینه خواندن بازه به تعداد اعضای خروجی وابسته است؛ برای Leaderboard بزرگ فقط K مورد لازم را می‌خوانم و تمام Set را به Application منتقل نمی‌کنم. قانون Tie-break را در قرارداد نمایش مشخص می‌کنم.

**Example** با ZRANGE leaderboard 0 9 REV WITHSCORES ده نفر اول را برمی‌گردانم. پس از اضافه شدن ۲۰ امتیاز به A، نفر اول A با امتیاز 100 است.

```text
ZRANGE board 0 9 REV WITHSCORES
```

**Follow-up questions** #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟ · #1069 چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟

## 1071. Leaderboard — How do you return a player's rank?

چطور رتبه یک بازیکن را برگردانیم؟

> ZREVRANK رتبه عضو Sorted Set را در ترتیب نزولی Score، از اندیس صفر، برمی‌گرداند. برای نمایش رتبه انسانی معمولاً یک واحد به جواب اضافه می‌کنم. اگر عضو وجود نداشته باشد، نتیجه Null است و باید وضعیت «بدون رتبه» نشان داده شود. ZRANK برعکس در ترتیب صعودی است. اگر محصول برای Score برابر رتبه مشترک مانند 1,1,3 می‌خواهد، ZREVRANK به‌تنهایی کافی نیست و باید تعداد اعضای دارای Score بالاتر و قانون تساوی را محاسبه کنم.

**Example** A با Score 100 بالاتر از B با 90 است. ZREVRANK leaderboard A برابر صفر می‌شود و UI رتبه 1 را نمایش می‌دهد.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟

## 1072. Leaderboard — How are equal scores handled?

در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟

> Redis Sorted Set در Score برابر، اعضا را بر اساس ترتیب لغوی بایتی آن‌ها مرتب می‌کند. در خواندن نزولی با REV، ترتیب تساوی نیز معکوس ترتیب صعودی می‌شود. این Tie-break فنی ممکن است با قانون مسابقه مثل اولویت زمان رسیدن، رتبه مشترک یا تعداد برد برابر نباشد. برای قانون دامنه باید داده کمکی، ساختار ثانویه یا محاسبه رتبه مشترک طراحی کنم. استفاده از Score ترکیبی بدون کنترل Precision عدد Double ممکن است نتیجه را خراب کند.

**Example** اگر A و B هر دو ۱۰۰ امتیاز داشته باشند، Redis بر اساس Member ترتیب ثابت می‌دهد. اگر مسابقه اولویت زمان ثبت را بخواهد، timestamp معتبر و قانون رتبه را جداگانه اعمال می‌کنم.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1073. Leaderboard — How do you avoid scoring a replay twice?

چطور از ثبت دوباره امتیاز یک بازی جلوگیری کنیم؟

> اگر Event نتیجه بازی دوباره تحویل شود، ZINCRBY تکراری امتیاز را دو بار افزایش می‌دهد. برای جلوگیری، یک eventId یا gameId یکتا تعیین می‌کنم و بررسی ثبت قبلی، علامت‌گذاری نتیجه و افزایش Score را در یک مرز اتمیک از نظر Interleaving انجام می‌دهم، مثلاً Lua روی Keyهای هم‌Slot. زمان نگهداری کلید Dedup باید حداقل افق بازپخش مجاز را پوشش دهد. Lua در خطای Runtime تغییرات موفق قبلی را خودکار Rollback نمی‌کند، پس پارامترها را پیش از Write بررسی و شکست عملیات را قابل Reconciliation می‌کنم. برای امتیاز مالی یا جایزه قابل برداشت، Database دارای Unique Constraint و تراکنش مرجع لازم است. از Retry بدون Idempotency پس از Timeout اجتناب می‌کنم.

**Example** اسکریپت ابتدا وجود result:game42 را بررسی می‌کند؛ تنها اگر ثبت نشده باشد Marker را ایجاد و ZINCRBY انجام می‌دهد. تحویل مجدد Score را تغییر نمی‌دهد.

**Follow-up questions** #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1074. Pipelining — What does pipelining reduce?

**Scenario** برنامه برای هر درخواست صد فرمان مستقل به Redis با فاصلهٔ شبکهٔ ۲ms می‌فرستد.

Pipelining در Redis چه هزینه‌ای را کم می‌کند؟

> Pipelining چند فرمان Redis را پشت‌سرهم روی Connection می‌فرستد و Client منتظر پاسخ هر فرمان قبل از ارسال فرمان بعدی نمی‌ماند. این روش هزینه رفت‌وبرگشت شبکه را تجمیع می‌کند، اما Redis همچنان باید همه فرمان‌ها را اجرا و تمام پاسخ‌ها را ارسال کند. برای عملیات مستقل و Batch محدود مناسب است و اتمیک نیست. اگر نتیجه یک فرمان برای تولید فرمان بعد لازم باشد، Pipeline معمولی کمک محدودی دارد. اندازه Batch را بر اساس RTT، حجم پاسخ و p99 تنظیم می‌کنم.

**Example** ۱۰۰ فرمان مستقل روی Connection با RTT دو میلی‌ثانیه در حالت ترتیبی حدود ۲۰۰ms فقط هزینه انتظار شبکه دارند. Pipeline بخش عمده این RTTهای تکراری را حذف می‌کند.

**Follow-up questions** #1075 آیا Pipeline اتمیک است؟ · #1076 چرا اندازه Pipeline را محدود کنیم؟

## 1075. Pipelining — Does a pipeline provide atomicity?

آیا Pipeline اتمیک است؟

> Pipeline یک بهینه‌سازی I/O است و به معنای Transaction یا Atomicity نیست. ممکن است بین اجرای فرمان‌های آن، Redis فرمان Client دیگری را اجرا کند. هر فرمان به‌تنهایی رفتار اتمیک خود را دارد، ولی گروه به عنوان یک واحد ایزوله نیست. برای اجرای چند فرمان پشت‌سرهم بدون Interleaving از MULTI/EXEC و برای منطق شرطی وابسته به داده از Lua یا WATCH استفاده می‌کنم. توجه می‌کنم Redis Transaction در خطای Runtime برخی فرمان‌ها Rollback خودکار همگانی ندارد.

**Example** اگر باید ظرفیت موجودی را بررسی و کم کنم، GET و DECR را فقط داخل Pipeline نمی‌گذارم، چون Client دیگر ممکن است بین آن‌ها موجودی را تغییر دهد.

**Follow-up questions** #1076 چرا اندازه Pipeline را محدود کنیم؟ · #1074 Pipelining در Redis چه هزینه‌ای را کم می‌کند؟

## 1076. Pipelining — Why bound pipeline size?

چرا اندازه Pipeline را محدود کنیم؟

> Pipeline بزرگ‌تر همیشه سریع‌تر نیست. Client و Redis ممکن است حجم زیادی از فرمان‌ها و پاسخ‌های معوق را در Buffer نگه دارند و ارسال آن‌ها باعث Memory Pressure، Head-of-line Delay و Tail Latency سایر کاربران شود. Batch را بر اساس تعداد فرمان، اندازه Byte پاسخ، RTT و سقف Concurrency محدود می‌کنم. در کارهای Background، Budget جدا و Backpressure برای جلوگیری از اشباع Connection و Event Loop لازم است. با اندازه‌گیری p95/p99 و حافظه Redis و Client، اندازه مفید را پیدا می‌کنم.

**Example** به‌جای Pipeline یک میلیون GET، آن‌ها را در Batchهای کوچک‌تر اجرا می‌کنم و تا تخلیه پاسخ Batch قبلی تعداد درخواست‌های In-flight را محدود نگه می‌دارم.

**Follow-up questions** #1075 آیا Pipeline اتمیک است؟ · #1077 آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟

## 1077. Pipelining — Can pipelining solve dependent reads?

آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟

> اگر فرمان دوم برای ساخته شدن به مقدار پاسخ فرمان اول وابسته باشد، Pipeline ساده نمی‌تواند آن وابستگی را حذف کند؛ Client باید ابتدا نتیجه را بداند. برای Readهای وابسته، Query را طوری بازطراحی می‌کنم که Keyها از قبل معلوم شوند، از فرمان چندکلیدی مناسب استفاده می‌کنم یا منطق کوتاه شرطی را با Lua در Redis اجرا می‌کنم. اگر نیاز به Compare-and-set باشد، WATCH/MULTI/EXEC نیز گزینه‌ای است. در Cluster، Keyهای منطق چندکلیدی باید در Slot مناسب قرار بگیرند.

**Example** برای خواندن اعتبار و سپس کم کردن آن براساس شرط، یک Lua Script کوتاه اجرا می‌کنم؛ لازم نیست GET در شبکه برگردد و بعد درخواست دوم ارسال شود.

**Follow-up questions** #1076 چرا اندازه Pipeline را محدود کنیم؟ · #1078 اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟

## 1078. Pipelining — How do you handle partial failure?

اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟

> در Pipeline باید پاسخ هر فرمان را جداگانه بررسی کنم، چون شکست یک فرمان لزوماً بقیه را متوقف نمی‌کند. اگر Connection قطع شود، ممکن است بعضی فرمان‌ها اجرا شده باشند ولی پاسخشان به Client نرسیده باشد. بنابراین Retry کل Batch برای عملیات غیر-Idempotent مثل INCR خطر دارد. کارهای امن را دوباره می‌فرستم یا برای تغییرات مهم Idempotency Key، Checkpoint و Reconciliation تعریف می‌کنم. در صورت دریافت خطای مشخص، فقط فرمان‌های مشمول Retry را طبق Deadline و سیاست شکست دوباره اجرا می‌کنم.

**Example** اگر Pipeline شامل INCR سه شمارنده باشد و پاسخ دوم گم شود، نمی‌توانم همه INCRها را کورکورانه تکرار کنم؛ از Marker یکتای عملیات یا بررسی وضعیت مرجع استفاده می‌کنم.

**Follow-up questions** #1077 آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟ · #1076 چرا اندازه Pipeline را محدود کنیم؟

## 1079. Redis transactions — What does MULTI do?

**Scenario** دو درخواست به طور هم‌زمان ظرفیت باقیماندهٔ کد تخفیف رو می‌خوانند.

دستور MULTI در Redis چه کاری انجام می‌دهد؟

> MULTI Connection را در حالت Queue کردن فرمان‌ها قرار می‌دهد. EXEC فرمان‌های ثبت‌شده را پشت‌سرهم بدون Interleaving فرمان Client دیگر اجرا و نتیجه هر فرمان را برمی‌گرداند. DISCARD قبل از EXEC صف را لغو می‌کند. MULTI به‌تنهایی از تغییر داده‌ای که قبل از شروع Transaction خوانده‌ام محافظت نمی‌کند و Rollback خودکار برای همه خطاهای Runtime هم ندارد. برای تصمیم وابسته به مقدار قبلی، قبل از Read از WATCH استفاده می‌کنم یا شرط و تغییر را داخل Lua اجرا می‌کنم. Connection اختصاصی و کوتاه بودن Transaction مهم‌اند.

**Example** دو درخواست مقدار coupon:remaining برابر 1 را می‌خوانند. MULTI/DECR/EXEC هر دو را کم می‌کند؛ WATCH یا Lua شرط remaining>0 را برای جلوگیری از مصرف دوگانه اعمال می‌کند.

```text
WATCH coupon:remaining
GET coupon:remaining
# Only proceed if the returned value is > 0
MULTI
DECR coupon:remaining
EXEC
```

**Follow-up questions** #1080 WATCH در تراکنش Redis چه کاربردی دارد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1080. Redis transactions — What does WATCH provide?

WATCH در تراکنش Redis چه کاربردی دارد؟

> WATCH یک روش Optimistic Concurrency Control برای Redis است. پیش از خواندن مقدار، Keyهای مؤثر را روی همان Connection Watch می‌کنم. اگر بین WATCH و EXEC کلید تغییر کند، Redis تراکنش مشروط را لغو می‌کند و هیچ فرمان Queue شده‌ای را اجرا نمی‌کند. این تغییر می‌تواند از Client دیگر یا در نسخه‌های جدید به علت Expiration/Eviction باشد. بعد از لغو باید Read و تصمیم کسب‌وکار تکرار شوند. WATCH قفل انحصاری نمی‌گیرد و در Contention بالا Retry فراوان می‌تواند هزینه‌ساز باشد؛ Lua کوتاه گزینه دیگر است.

**Example** WATCH coupon:remaining، سپس GET و بررسی مقدار، بعد MULTI، DECR و EXEC. اگر رقیب مقدار را تغییر دهد، EXEC نتیجه لغو می‌دهد و دوباره شرط را بررسی می‌کنم.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1081. Redis transactions — How do you handle an aborted EXEC?

اگر EXEC لغو شد چه کنیم؟

> اگر EXEC به دلیل تغییر Key تحت WATCH لغو شود، فرمان‌های تراکنش اجرا نشده‌اند و نتیجه Null یا نمایش معادل آن در Client دریافت می‌شود. با یک Retry محدود، WATCH را دوباره روی Keyهای لازم انجام می‌دهم، مقدار تازه را می‌خوانم و شرط Business را از ابتدا ارزیابی می‌کنم. Backoff و Jitter برای محدود کردن Contention مفیدند. اگر موجودی تمام شده، Deadline پایان یافته یا سقف Retry رسیده، پاسخ Conflict یا خطای موقت مناسب می‌دهم. قطع اتصال پس از EXEC با لغو WATCH فرق دارد، چون وضعیت اجرای فرمان ممکن است نامعلوم باشد.

**Example** اگر مقدار کد تخفیف از 1 به 0 تغییر کرده، بعد از EXEC لغوشده دوباره مقدار را بررسی می‌کنم و درخواست را رد می‌کنم؛ Retry نباید تخفیف را منفی کند.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1080 WATCH در تراکنش Redis چه کاربردی دارد؟

## 1082. Redis transactions — Does Redis roll back runtime command errors?

آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟

> Redis Transaction با MULTI/EXEC، اجرای فرمان‌ها را بدون تداخل سایر Clientها انجام می‌دهد، ولی Rollback خودکار SQL-style برای خطای اجرای یک فرمان ندارد. خطای Queue-time مانند Syntax نامعتبر می‌تواند باعث رد کل EXEC شود؛ خطای Runtime مانند WRONGTYPE هنگام اجرا به‌صورت نتیجه خطای همان فرمان برمی‌گردد و فرمان‌های دیگر ممکن است موفق شده باشند. بنابراین ورودی و Type Keyها را قبل از تغییر اعتبارسنجی و پاسخ همه فرمان‌ها را بررسی می‌کنم. برای منطق حساس، ترتیب عملیات و مدل جبران را طوری می‌چینم که خطا داده ناسازگار نسازد.

**Example** در MULTI، فرمان SET a x و سپس INCR a اجرا شوند؛ INCR به علت مقدار غیرعددی خطا می‌دهد ولی اثر SET ممکن است باقی بماند.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1083. Redis transactions — When is a short Lua script appropriate?

چه زمانی اسکریپت کوتاه Lua مناسب است؟

> Lua Script برای منطق کوتاهی مناسب است که باید چند Read و Write را بدون Interleaving روی Redis انجام دهد. Server اجرای Script را به‌صورت واحد اتمیک نسبت به Clientهای دیگر انجام می‌دهد؛ در نتیجه Check-and-update مانند Rate Limiter، Deduplication یا Compare-and-delete Lock بدون RTT اضافی ممکن می‌شود. Script دارای Loop بزرگ یا Query نامحدود Event Loop Redis را اشغال و Latency همه Clientها را بالا می‌برد. ورودی و شرط‌ها را قبل از Write بررسی می‌کنم، چون خطای بعد از Write لزوماً Rollback ایجاد نمی‌کند. در Cluster Keyهای Script باید هم‌Slot باشند و از KEYS و ARGV برای پارامتر استفاده می‌کنم.

**Example** برای کاهش coupon:remaining، Script ابتدا مقدار را می‌خواند و اگر بیشتر از صفر بود DECR می‌کند و نتیجه موفقیت برمی‌گرداند؛ اگر صفر باشد هیچ تغییری نمی‌دهد.

```lua
local remaining = tonumber(redis.call("GET", KEYS[1]) or "0")
if remaining == nil or remaining <= 0 then
  return 0
end
redis.call("DECR", KEYS[1])
return 1
```

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1082 آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟

## 1084. Lease safety — Why store an owner token?

**Scenario** کار ۱۲ ثانیه طول کشیده ولی مهلت قفل در ثانیهٔ دهم تمام شده است.

چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟

> برای Lock توزیع‌شده مالک را با Value یکتا و تصادفی در Key ذخیره می‌کنم تا هر بار Acquire هویت مستقل داشته باشد. TTL ممکن است قبل از پایان کار مالک قبلی تمام شود و Worker دیگری همان Lock را بگیرد. هنگام Release، فقط اگر Value هنوز برابر Owner Token من باشد Lock را اتمیک حذف می‌کنم. این Token جلوی حذف Lock متعلق به Worker دیگر را می‌گیرد، اما با Fencing Token فرق دارد و جلوی Write دیررس مالک قبلی در سرویس خارجی را به‌تنهایی نمی‌گیرد. برای عملیات حساس Worker قدیمی باید در مرجع مقصد هم تشخیص داده شود.

**Example** A با token-a قفل را گرفته و پس از ده ثانیه Lease منقضی شده است. B با token-b Lock جدید را دارد؛ A بعد از تکمیل کار نباید Lock متعلق به B را حذف کند.

**Follow-up questions** #1085 چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1085. Lease safety — Why is GET followed by DEL unsafe?

چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟

> در روش GET و سپس DEL، بین دو فرمان یک پنجره Race وجود دارد. ممکن است GET مقدار Owner Token خودم را بخواند ولی قبل از DEL، TTL تمام و Client جدید Lock را بگیرد؛ DEL سپس Lock مالک جدید را حذف می‌کند. برای Release، مقایسه Value با Token من و حذف Key را به صورت یک فرمان شرطی اتمیک پشتیبانی‌شده یا Lua اجرا می‌کنم. اگر Token برابر نباشد، هیچ تغییری انجام نمی‌شود. این عملیات باید روی Redis Primary مناسب و همان Key اجرا شود.

**Example** Lua با شرط redis.call('GET', KEYS[1]) == ARGV[1] فقط در صورت تطابق Token، DEL را اجرا می‌کند. در غیر این صورت صفر برمی‌گرداند.

```lua
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
end
return 0
```

**Follow-up questions** #1084 چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1086. Lease safety — Why does a lease need expiration?

چرا Lease باید Expiration داشته باشد؟

> Lease بدون Expiration ممکن است در صورت Crash، قطع شبکه یا فراموشی Release برای همیشه باقی بماند و سایر Workerها نتوانند پیشرفت کنند. TTL زمان اعتبار محدود برای مالک تعریف می‌کند و پس از آن Client دیگری می‌تواند Acquire کند. TTL را بر اساس مدت کار، تأخیر شبکه و حاشیه ایمنی انتخاب می‌کنم و در صورت نیاز با مقایسه Owner Token تمدید می‌کنم. TTL خیلی کوتاه می‌تواند باعث هم‌پوشانی دو مالک و TTL بلند Recovery را کند کند. برای منابع حساس Fencing یا قید مرجع مستقل لازم است.

**Example** Worker A بعد از گرفتن Lock ده‌ثانیه‌ای Crash می‌کند. Worker B بعد از انقضا می‌تواند با Token جدید کار را شروع کند؛ بدون TTL ممکن بود کار متوقف بماند.

**Follow-up questions** #1085 چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟ · #1087 آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟

## 1087. Lease safety — Can renewal alone guarantee correctness?

آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟

> تمدید Lease فقط تا زمانی مفید است که Worker زنده، متصل و هنوز مالک همان Token باشد. GC Pause، توقف Process یا قطع شبکه ممکن است باعث شود مهلت بگذرد و Worker دیگری Lock را بگیرد، در حالی که Worker قبلی بعداً دوباره اجرا می‌شود. حتی اگر تمدید دوره‌ای داشته باشم، برای عملیات حساس یک Fencing Token صعودی یا Version Check در مقصد لازم است تا Write با مالکیت قدیمی رد شود. همچنین در صورت شکست Renewal، Worker باید توقف یا لغو عملیات را آغاز کند. تمدید Lease تضمین صحت تراکنش خارجی نیست.

**Example** A پس از GC Pause طولانی می‌خواهد Write انجام دهد ولی B با Fencing Token 22 مالک جدید است. Storage در صورت دریافت Token 21 متعلق به A درخواست را رد می‌کند.

**Follow-up questions** #1086 چرا Lease باید Expiration داشته باشد؟ · #1088 چه چیزی از تغییر حساس مالی محافظت می‌کند؟

## 1088. Lease safety — What protects a critical financial update?

چه چیزی از تغییر حساس مالی محافظت می‌کند؟

> برای تغییر حساس مالی مرجع نهایی باید سازگاری و دوام مورد نیاز را تضمین کند. Redis Lock می‌تواند احتمال رقابت را کاهش دهد، اما Expiration، Network Partition و Failover ممکن است مالکیت را نامطمئن کنند. پرداخت را در Ledger یا Database تراکنشی با Unique Constraint روی Idempotency Key، Atomic Update، Isolation یا Version/Fencing لازم انجام می‌دهم. اثر خارجی مثل پرداخت بانکی نیازمند قرارداد Idempotency و Reconciliation است. در این صورت حتی اگر دو Worker وارد شوند، Invariant مالی در Storage مرجع حفظ می‌شود.

**Example** دو Worker درخواست پرداخت یکسانی می‌گیرند. Unique Constraint روی payment_id و Transaction تضمین می‌کند فقط یک Ledger Entry معتبر ایجاد شود؛ نتیجه قبلی به درخواست تکراری برمی‌گردد.

**Follow-up questions** #1087 آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1089. Redis persistence — What is RDB?

**Scenario** پس از restart، شمارنده‌های موقت قابل بازسازی‌اند ولی سوابق کار نباید بی‌دلیل از بین بروند.

RDB در Redis چیست؟

> RDB یک Snapshot نقطه‌ای از Dataset Redis روی Disk است. هنگام BGSAVE معمولاً پردازش فرزند Snapshot را می‌نویسد و Redis به کار ادامه می‌دهد، اما Fork و Copy-on-write می‌توانند Memory و Latency مصرف کنند. برای Restore، Snapshot آخر بارگذاری می‌شود و تغییرات انجام‌شده بعد از آخرین Snapshot در خرابی ممکن است از دست بروند. RDB برای Backup و شروع سریع مناسب است ولی RPO وابسته به فاصله Snapshotهاست. زمان آخرین Backup موفق، مدت BGSAVE، فضای دیسک و مصرف حافظه هنگام Snapshot را پایش می‌کنم.

**Example** اگر آخرین RDB ساعت ۱۴:۰۰ و Crash ساعت ۱۴:۰۴ باشد، در صورت نبود AOF ممکن است چهار دقیقه تغییر را از دست بدهم؛ برای Cache قابل بازسازی این ریسک می‌تواند قابل قبول باشد.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1090. Redis persistence — What is AOF?

AOF در Redis چیست؟

> AOF یا Append Only File تغییرات Write در Redis را به شکل لاگ قابل بازپخش نگه می‌دارد. هنگام Restart با خواندن AOF وضعیت Dataset بازسازی می‌شود. دوام واقعی به appendfsync، وضعیت Disk و مدل خرابی بستگی دارد؛ ثبت عملیات در AOF به معنی Fsync فوری همه Writeها نیست. در نسخه‌های جدید Redis، AOF می‌تواند از فایل پایه و فایل‌های افزایشی تشکیل شود و Rewrite برای کم کردن حجم تاریخچه انجام می‌شود. AOF معمولاً RPO بهتری از Snapshot دوره‌ای دارد، اما هزینه I/O و زمان بازیابی باید اندازه‌گیری شود.

**Example** برای شمارنده‌ای که از دست رفتن چند تغییر محدود پذیرفته شده، AOF everysec را در کنار Backup طراحی می‌کنم؛ برای Ledger مالی به‌جای تکیه صرف بر AOF از Database مرجع استفاده می‌کنم.

**Follow-up questions** #1092 چرا AOF را Rewrite می‌کنیم؟ · #1089 RDB در Redis چیست؟

## 1091. Redis persistence — What does fsync policy trade off?

سیاست fsync چه توازنی ایجاد می‌کند؟

> appendfsync مشخص می‌کند Redis چه زمانی تغییرات AOF را از Buffer سیستم‌عامل به Disk Flush کند. در حالت always، انتظار Fsync برای Writeها دوام بیشتر ولی I/O و Latency بالاتر دارد. everysec معمولاً توازن خوبی فراهم می‌کند و در خرابی می‌تواند حدود یک ثانیه تغییر اخیر از دست برود، با این حال این عدد تحت اختلال I/O تضمین مطلق نیست. در حالت no، Flush به سیستم‌عامل واگذار و ریسک از دست رفتن داده بیشتر می‌شود. انتخاب براساس RPO، Storage و SLO Write است و Failover async هنوز مستقل از Policy Fsync می‌تواند داده از دست بدهد.

**Example** برای Cache بازسازی‌پذیر شاید Persistence لازم نباشد؛ برای State مهم، everysec و always را با تست p99، Disk Latency و شرایط Crash مقایسه می‌کنم.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1092 چرا AOF را Rewrite می‌کنیم؟

## 1092. Redis persistence — Why rewrite AOF?

چرا AOF را Rewrite می‌کنیم؟

> AOF با ادامه تغییرات Dataset رشد می‌کند، حتی اگر بسیاری از فرمان‌های قبلی دیگر برای بازسازی وضعیت نهایی لازم نباشند. AOF Rewrite وضعیت فعلی را در یک نمایش فشرده‌تر می‌سازد و تغییرات جدید در این مدت حفظ می‌شوند. در Redis جدید، فایل پایه بازنویسی‌شده همراه فایل‌های افزایشی و Manifest جایگزین می‌شود. این عملیات اندازه Disk و زمان Replay را کاهش می‌دهد ولی Fork، Copy-on-write و I/O موقت هزینه دارند. Threshold بازنویسی، فضای آزاد، RSS و Latency هنگام Rewrite را پایش می‌کنم.

**Example** شمارنده‌ای که هزار بار INCR شده ممکن است در AOF جدید با یک فرمان بازسازی مقدار نهایی ذخیره شود و تغییرهای بعدی در فایل افزایشی ادامه یابند.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1093. Redis persistence — When can persistence be disabled?

چه زمانی Persistence را غیرفعال کنیم؟

> Persistence را می‌توان غیرفعال کرد اگر Redis فقط Cache موقت داده‌ای باشد که از Origin معتبر قابل بازسازی است و از دست رفتن کل Dataset در Restart پذیرفته شده باشد. این کار هزینه Snapshot و AOF را حذف می‌کند، ولی Cold Start، Miss Storm و زمان Warmup باید در Capacity Planning دیده شوند. برای Session، Queue، Marker Idempotency یا State مالی ابتدا دوام و RPO/RTO را بررسی می‌کنم؛ Replication به‌تنهایی Backup محسوب نمی‌شود. Policy ماندگاری را با Failure Test و ظرفیت Origin تعیین می‌کنم.

**Example** Cache توضیحات محصول را بدون Persistence اجرا می‌کنم و Warmup محدود دارم. برای Job State که نباید گم شود، ذخیره ماندگار و بازیابی طراحی می‌کنم.

**Follow-up questions** #1092 چرا AOF را Rewrite می‌کنیم؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1094. Redis high availability — What does Sentinel manage?

**Scenario** یک primary و دو replica برای نشست کاربران در نظر گرفته شده است.

Redis Sentinel چه چیزی را مدیریت می‌کند؟

> Redis Sentinel برای Redis غیرکلاستری، Primary و Replicaها را مانیتور می‌کند و در صورت تشخیص خرابی، با مشارکت Sentinelهای لازم Replica مناسب را به Primary ارتقا و توپولوژی را به‌روز می‌کند. Client آگاه به Sentinel می‌تواند آدرس Primary فعلی را از آن کشف کند. برای جلوگیری از تصمیم تک‌نقطه‌ای، چند Sentinel در Failure Domainهای مستقل و تنظیم Quorum مناسب قرار می‌دهم. Sentinel قابلیت High Availability می‌دهد ولی Sharding انجام نمی‌دهد و Replication معمولاً ناهم‌زمان است، پس RPO صفر تضمین نمی‌شود.

**Example** یک Primary و دو Replica برای Session داریم. سه Sentinel مستقل پس از خرابی Primary درباره Failover هماهنگ می‌شوند و Client به Primary جدید متصل می‌شود.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1095. Redis high availability — Does Sentinel shard keys?

آیا Sentinel کلیدها را Shard می‌کند؟

> Sentinel برای Failover و کشف Primary در یک مجموعه Replication است. همه کلیدهای Dataset معمولاً در Primary و Replicaهای همان مجموعه وجود دارند و Sentinel بار Write یا حافظه را روی چند Shard تقسیم نمی‌کند. Redis Cluster فضا را به Hash Slot تقسیم و مالکیت آن‌ها را میان Primaryها توزیع می‌کند؛ هر Primary می‌تواند Replica برای HA داشته باشد. اگر حجم داده و Throughput از ظرفیت یک Primary عبور کند، Cluster یا Sharding طراحی‌شده مناسب‌تر است. انتخاب Client، عملیات چندکلیدی و هزینه Resharding را هم بررسی می‌کنم.

**Example** اگر Dataset در RAM یک سرور جا نمی‌شود، افزودن Sentinel بیشتر مشکل حافظه را حل نمی‌کند. Cluster با چند Primary و Replica برای هر Shard ظرفیت و Failover را جداگانه تأمین می‌کند.

**Follow-up questions** #1094 Redis Sentinel چه چیزی را مدیریت می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1096. Redis high availability — Can a replica return stale data?

آیا Replica می‌تواند داده قدیمی برگرداند؟

> Replicate شدن تغییرات Redis از Primary به Replica معمولاً ناهم‌زمان است. پس از موفقیت Write در Primary، Replica ممکن است هنوز آن فرمان را دریافت یا اعمال نکرده باشد و Read قدیمی برگرداند. برای داده دارای Read-Your-Writes یا نیاز تازگی، خواندن Primary یا سیاست نسخه معتبر را انتخاب می‌کنم. WAIT می‌تواند تأیید رسیدن تغییر به تعداد مشخصی Replica را بهتر کند، اما تضمین کامل Strong Consistency یا Failover بدون از دست رفتن Write نیست. Replication Lag و مسیرهای Read را مانیتور می‌کنم.

**Example** بلافاصله بعد از ثبت Session جدید، Read از Replica عقب‌مانده احتمالاً Session را پیدا نمی‌کند. برای Auth حساس از Primary معتبر استفاده می‌کنم.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1097 Client هنگام تغییر Primary چه کاری انجام دهد؟

## 1097. Redis high availability — How should clients handle a primary change?

Client هنگام تغییر Primary چه کاری انجام دهد؟

> Client آگاه به Sentinel یا Cluster باید تغییر توپولوژی و خطاهایی مانند قطع Connection یا READONLY را تشخیص دهد و Primary جدید را کشف کند. Connectionهای نامعتبر را به‌روزرسانی می‌کنم و Retry با Deadline، Backoff و Jitter محدود می‌گذارم. عملیات Read یا Write Idempotent را طبق قرارداد می‌توان تکرار کرد، اما وقتی پاسخ فرمان غیرتکرارپذیر مانند INCR گم شده، قبل از Retry باید وضعیت اثر را مشخص یا Deduplication داشته باشم. همچنین Load Test هنگام Failover لازم است تا Reconnect Storm و Pool Saturation دیده شوند.

**Example** پس از Failover، Client تلاش می‌کند Primary جدید را از Sentinel پیدا کند. SET با مقدار ثابت طبق Policy قابل Retry است، ولی INCR نامعلوم را بدون Marker عملیات دوباره نمی‌فرستم.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1098. Redis high availability — Why can an acknowledged key disappear?

چرا ممکن است کلیدی که نوشتنش تأیید شده ناپدید شود؟

> تغییر روی Redis Primary ممکن است قبل از دریافت توسط Replica به Client تأیید شود. اگر Primary قبل از Replication کامل از دسترس خارج و Replica عقب‌مانده Promote شود، Write تأییدشده می‌تواند در Primary جدید وجود نداشته باشد. WAIT، تنظیم حداقل Replicaهای سالم، Persistence و انتخاب توپولوژی مناسب ریسک را کاهش می‌دهند، ولی Redis Replication معمولی را به سیستم هماهنگی قوی با RPO صفر تبدیل نمی‌کنند. برای داده حساس، مرجع حقیقت باید تضمین‌های تراکنشی و دوام سازگار با مدل شکست داشته باشد. Failover Test و اندازه‌گیری Replication Lag ضروری‌اند.

**Example** کاهش موجودی در Redis قبل از کپی شدن روی Replica تأیید شده و Primary Crash می‌کند. Replica جدید مقدار قبلی را دارد؛ بنابراین موجودی نهایی باید در Database مرجع کنترل شود.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1097 Client هنگام تغییر Primary چه کاری انجام دهد؟

## 1099. Redis Cluster — What is a hash slot?

**Scenario** سبد و شناسهٔ نسخهٔ هر مشتری باید در یک عملیات چندکلیدی تغییر کنند.

Hash Slot در Redis Cluster چیست؟

> Redis Cluster فضای Keyها را به ۱۶۳۸۴ Hash Slot منطقی تقسیم می‌کند. برای Key معمولی با CRC16 و باقیمانده 16384، Slot تعیین می‌شود و هر Slot در حالت پایدار به یک Primary تعلق دارد. Primaryها مجموعه متفاوتی از Slotها را میزبانی می‌کنند و می‌توانند Replica داشته باشند. Client نقشه Slot→Node را نگه می‌دارد و فرمان را به مقصد درست ارسال می‌کند. Hash Slot یک Node نیست و هنگام Scale یا Resharding مالکیت آن می‌تواند جابه‌جا شود. برای فرمان‌های چندکلیدی، کلیدها اغلب باید Slot مشترک داشته باشند.

**Example** اگر سه Primary داشته باشم، ۱۶۳۸۴ Slot بین آن‌ها تقسیم می‌شوند. افزودن Primary جدید با انتقال بخشی از Slotها داده و ظرفیت را بازتوزیع می‌کند.

**Follow-up questions** #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟ · #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟

## 1100. Redis Cluster — What does CROSSSLOT mean?

خطای CROSSSLOT چه معنی دارد؟

> CROSSSLOT زمانی رخ می‌دهد که یک فرمان چندکلیدی در Redis Cluster به Keyهایی نیاز داشته باشد که Hash Slot مشترک ندارند. Cluster در حالت استاندارد تراکنش یا عملیات اتمیک عمومی میان چند Shard ارائه نمی‌کند. اگر Keyها واقعاً یک واحد عملیاتی هستند، از Hash Tag مشترک برای هم‌مکانی آن‌ها استفاده می‌کنم. برای Keyهای مستقل می‌توان فرمان‌ها را بر اساس Slot دسته‌بندی و پاسخ‌ها را در Client تجمیع کرد، ولی این کار Transaction سراسری ایجاد نمی‌کند. در طراحی Key باید هم به Atomicity و هم توزیع بار توجه کرد.

**Example** MGET cart:42 version:42 ممکن است CROSSSLOT بدهد. با cart:{42} و version:{42} می‌توان هر دو Key را روی Slot یکسان قرار داد.

**Follow-up questions** #1099 Hash Slot در Redis Cluster چیست؟ · #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟

## 1101. Redis Cluster — How do hash tags help?

Hash Tag در Redis Cluster چه کمکی می‌کند؟

> Hash Tag بخش خاصی از نام Key است که بین آکولاد قرار می‌گیرد. وقتی Redis Cluster یک بخش غیرخالی معتبر داخل نخستین جفت آکولاد را پیدا کند، به‌جای کل Key از آن برای محاسبه Slot استفاده می‌کند. با Tag مشترک می‌توان چند ساختار وابسته را روی یک Shard قرار داد و فرمان چندکلیدی، Lua یا Transaction مناسب را اجرا کرد. Tag را براساس مرز واقعی Aggregation مانند orderId یا userId انتخاب می‌کنم تا توزیع بار حفظ شود و Tenant یا Shard خاص Hot نشود.

**Example** cart:{42} و version:{42} و discount:{42} بر اساس 42 به یک Slot می‌روند؛ cart:{99} می‌تواند روی Slot دیگری باشد.

**Follow-up questions** #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟ · #1099 Hash Slot در Redis Cluster چیست؟

## 1102. Redis Cluster — Why avoid one global hash tag?

چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟

> اگر همه Keyها را با Hash Tag یکسان مثل {global} بسازم، محاسبه Hash برای همگی به یک Slot می‌رسد. در نتیجه بیشتر ظرفیت Cluster بلااستفاده می‌ماند و Memory و CPU یک Primary به گلوگاه تبدیل می‌شود. بهتر است Scope Tag فقط Keyهایی باشد که باید در یک عملیات اتمیک با هم استفاده شوند. برای شمارنده یا ساختار سراسری، Sharding منطقی و Merge نتیجه یا تغییر معماری را بررسی می‌کنم. توزیع Key و دسترسی، نه فقط تعداد Slotها، معیار Health Cluster است.

**Example** همه cart:{global}:userIdها روی یک Slot قرار می‌گیرند. با cart:{userId} و version:{userId} فقط کلیدهای هر سبد هم‌مکان و سبدهای مختلف توزیع می‌شوند.

**Follow-up questions** #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟ · #1099 Hash Slot در Redis Cluster چیست؟

## 1103. Redis Cluster — How do MOVED and ASK differ?

تفاوت MOVED و ASK چیست؟

> MOVED یعنی Node دریافت‌کننده مالک فعلی Slot نیست و Client باید فرمان را به Node اعلام‌شده ارسال و نقشه توپولوژی را به‌روز کند. ASK معمولاً در دوره Migration Slot رخ می‌دهد و به Client می‌گوید همین فرمان را موقتاً به مقصد دیگر بفرستد، بدون اینکه Slot را برای همه درخواست‌های بعدی مالک دائمی مقصد بداند. Client برای ASK باید روی Connection مقصد ASKING را پیش از فرمان لازم ارسال کند. از کتابخانه Cluster-aware با محدودیت Redirect، Deadline و Retry Policy مناسب استفاده می‌کنم.

**Example** در Resharding، Client برای Key سبد ممکن است ASK دریافت کند و این درخواست را با ASKING به Node مقصد بفرستد. پس از تثبیت توپولوژی، MOVED باعث اصلاح Map دائمی Slot می‌شود.

**Follow-up questions** #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟ · #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟

## 1104. Eviction policy — How does allkeys-lru choose candidates?

**Scenario** حافظهٔ Redis به سقف رسیده و برخی کلیدها TTL ندارند.

allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟

> allkeys-lru برای Eviction، تمام Keyهای Dataset را صرف‌نظر از وجود TTL نامزد حذف می‌کند. LRU به زمان آخرین دسترسی نگاه می‌کند؛ Redis برای کاهش حافظه و CPU از تقریب نمونه‌گیری استفاده می‌کند و الزاماً فهرست دقیق LRU همه Keyها را ندارد. سیاست allkeys برای Cache‌ای که تمام داده‌های آن قابل بازسازی‌اند مناسب است. اگر Key حساس یا Persistent هم در همان Instance قرار دارد، ممکن است ناخواسته حذف شود. maxmemory، نرخ Eviction، Hit Ratio و توزیع بار را برای تنظیم سیاست بررسی می‌کنم.

**Example** اگر محصول A مدت‌ها خوانده نشده و محصول B مرتب Hit دارد، هنگام فشار حافظه احتمال حذف A بیشتر است، حتی اگر A هیچ TTL نداشته باشد.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1105. Eviction policy — How does volatile-lru differ?

تفاوت volatile-lru و allkeys-lru چیست؟

> در allkeys-lru همه Keyها می‌توانند Evict شوند، اما volatile-lru فقط Keyهایی را نامزد می‌کند که Expiry دارند و از میان آن‌ها تقریباً کمترین استفاده اخیر را انتخاب می‌کند. اگر کلیدهای دارای TTL کافی نباشند، Redis ممکن است با فشار Memory رفتاری شبیه noeviction داشته باشد و Write نیازمند حافظه را رد کند. volatile-lru برای جداسازی منطقی محدود در یک Instance مفید است، ولی State حساس و Cache قابل حذف بهتر است Failure Domain و Capacity جدا داشته باشند.

**Example** اگر ۸۰٪ حافظه Keyهای بدون TTL و ۲۰٪ Cache با TTL باشد، volatile-lru فقط Cache را حذف می‌کند. در صورت پر شدن حافظه از بخش Persistent ممکن است Write شکست بخورد.

**Follow-up questions** #1104 allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1106. Eviction policy — What does noeviction do?

سیاست noeviction چه کاری انجام می‌دهد؟

> noeviction سیاستی است که Redis برای رسیدن به سقف maxmemory، Keyهای موجود را صرفاً جهت آزاد کردن حافظه حذف نمی‌کند. در عوض فرمان‌هایی که نیازمند افزایش حافظه هستند می‌توانند با OOM Error رد شوند؛ بسیاری از Readها و فرمان‌های کاهنده حافظه همچنان ممکن است اجرا شوند. Expiration معمولی همچنان اعمال می‌شود. noeviction به‌تنهایی Persistence یا Durability تضمین نمی‌کند و باید Capacity Planning، Alert، Quota و رفتار Client در OOM تعریف شود. برای Cache قابل بازسازی Policy تخلیه مناسب اغلب ارزش بیشتری دارد.

**Example** اگر Store نشست‌ها noeviction دارد و حافظه پر شود، ایجاد Session جدید ممکن است خطا بخورد. باید قبل از این مرحله هشدار ظرفیت و مسیر مدیریت خطای Login داشته باشم.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1107. Eviction policy — When does LFU beat LRU?

LFU چه زمانی از LRU بهتر است؟

> LRU بر مبنای تازگی آخرین دسترسی و LFU بر مبنای فراوانی تقریبی دسترسی تصمیم Eviction می‌گیرند. اگر Workload دارای دسته کوچکی از Keyهای بسیار محبوب و اسکن دوره‌ای تعداد زیادی Key کم‌مصرف باشد، LFU معمولاً بهتر از LRU از اقلام دائماً محبوب محافظت می‌کند. LFU باید فراموشی تدریجی فرکانس را نیز داشته باشد تا محبوبیت قدیمی برای همیشه باقی نماند؛ Redis برای این کار از شمارش تقریبی و Decay استفاده می‌کند. انتخاب نهایی را با Workload واقعی، Hit/Miss، p99 و Memory Pressure مقایسه می‌کنم.

**Example** اگر چند محصول همیشه بسیار پرطرفدارند ولی یک Report هر شب هزاران کالا را یک بار می‌خواند، allkeys-lfu می‌تواند Hit Rate محصولات اصلی را بهتر حفظ کند.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1104 allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟

## 1108. Eviction policy — Why monitor evicted and expired separately?

چرا evicted_keys و expired_keys را جدا پایش کنیم؟

> expired_keys تعداد Keyهایی است که به علت پایان TTL حذف شده‌اند؛ evicted_keys تعداد Keyهایی است که برای رعایت maxmemory و Eviction Policy از حافظه خارج شده‌اند. افزایش Expired معمولاً به سیاست TTL و الگوی انقضا مرتبط است و ممکن است باعث موج Miss شود. افزایش Evicted نشانه فشار حافظه یا سیاست تخلیه است و می‌تواند کلید را قبل از انقضا حذف کند. این Counterها را به صورت Rate در طول زمان بررسی و با used_memory، maxmemory، Hit Ratio و Origin Load همبسته می‌کنم. صرف یک Counter تجمعی بدون Baseline کافی نیست.

**Example** اگر بعد از Deploy evicted_keys ناگهان افزایش یابد و used_memory به سقف برسد، اندازه Value و تعداد Keyهای جدید را بررسی می‌کنم؛ اگر expired_keys جهش کند، TTL هماهنگ و Jitter را بررسی می‌کنم.

**Follow-up questions** #1107 LFU چه زمانی از LRU بهتر است؟ · #1106 سیاست noeviction چه کاری انجام می‌دهد؟

## 1109. Cache diagnostics — What does SLOWLOG measure?

**Scenario** p99 سرویس زیاد شده است ولی زمان اجرای بیشتر دستورهای Redis پایین است.

دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟

> Redis SLOWLOG مدت اجرای فرمان در Server را اندازه می‌گیرد و شامل بیشتر زمان رفت‌وبرگشت شبکه و هزینه ارسال پاسخ به Client نیست. Threshold و تعداد Entryها با تنظیمات مربوط به Slowlog کنترل می‌شوند. از آن برای شناسایی فرمان‌های گران مانند کار روی ساختار بزرگ یا Lua طولانی استفاده می‌کنم. اگر SLOWLOG سالم است ولی p99 Client بالاست، زمان انتظار Connection، Network، صف درخواست، Payload و Serialization را بررسی می‌کنم. ورودی Slowlog ممکن است آرگومان حساس داشته باشد، پس دسترسی و Redaction ابزار مشاهده مهم است.

**Example** Client درخواست را در ۴۰۰ms دریافت می‌کند ولی فرمان GET در Redis فقط چند میکروثانیه اجرا شده است؛ در این حالت Pool Wait، Network یا پردازش پاسخ در برنامه را اندازه می‌گیرم.

**Follow-up questions** #1110 چرا Valueهای حجیم باعث Latency بالا می‌شوند؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1110. Cache diagnostics — Why can large values hurt latency?

چرا Valueهای حجیم باعث Latency بالا می‌شوند؟

> Value بزرگ حتی اگر فرمان GET زمان اجرای کوتاهی داشته باشد، مقدار زیادی Network Bandwidth، Buffer و حافظه Client و Server مصرف می‌کند. Serialization و Deserialization نیز می‌توانند Event Loop برنامه را مسدود یا GC را افزایش دهند. Hot Key بسیار بزرگ باعث Tail Latency سایر درخواست‌ها می‌شود و Eviction یک مقدار بزرگ ممکن است هزینه آزادسازی داشته باشد. اندازه Payload را محدود، Fieldهای ضروری را Projection و در صورت نیاز ساختار را به بخش‌های کوچک یا Storage مناسب فایل تقسیم می‌کنم. با Metric حجم پاسخ، RSS و p99 اثر را می‌سنجم.

**Example** به جای ذخیره JSON ده مگابایتی کل Catalog در یک Key، جزئیات محصول را جدا Cache می‌کنم و خروجی لیست را صفحه‌بندی می‌کنم.

**Follow-up questions** #1109 دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1111. Cache diagnostics — Why prefer SCAN over KEYS in a live service?

چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

> KEYS کل فضای Key را در یک بار پیمایش می‌کند و روی Dataset بزرگ می‌تواند اجرای فرمان‌های دیگر را طولانی متوقف کند. SCAN با Cursor به‌صورت تدریجی Keyها را برمی‌گرداند و COUNT فقط Hint اندازه کار است، نه تضمین تعداد دقیق. SCAN Snapshot سازگار ایجاد نمی‌کند و هنگام تغییر Keyspace ممکن است تکرار رخ دهد، پس پردازش باید Idempotent باشد. در Cluster باید پیمایش Nodeهای لازم را مدیریت کنم و حذف دسته‌ای را با محدودیت نرخ و UNLINK در صورت مناسب بودن انجام دهم. هیچ‌کدام جای Index یا Tag هدفمند را برای مسیر عادی Request نمی‌گیرند.

**Example** برای پاک‌سازی نسخه قدیمی price:v1:*، از SCAN MATCH با Batch محدود استفاده می‌کنم و Keyها را با UNLINK تدریجی حذف می‌کنم، نه KEYS روی Production.

**Follow-up questions** #1110 چرا Valueهای حجیم باعث Latency بالا می‌شوند؟ · #1112 چطور کندی سمت Client را از کندی Redis جدا کنیم؟

## 1112. Cache diagnostics — How do you isolate client-side delay?

چطور کندی سمت Client را از کندی Redis جدا کنیم؟

> Latency مشاهده‌شده توسط برنامه شامل انتظار برای Connection یا صف Client، Encode فرمان، RTT شبکه، انتظار و اجرای Redis و دریافت و Decode پاسخ است. ابتدا Instrumentation سمت Client را با Command Latency سمت Redis، SLOWLOG و Latency Monitor مقایسه می‌کنم. سپس وضعیت Connection Pool، تعداد درخواست In-flight، TCP/TLS، Event Loop Delay، اندازه Value و CPU هر Node را بررسی می‌کنم. برای Cluster توزیع بار و Redirectهای MOVED/ASK هم ممکن است اثرگذار باشند. قبل از افزایش Pool یا Scale، گلوگاه واقعی را با تست بار جدا می‌کنم.

**Example** اگر Redis SLOWLOG کندی ندارد ولی Client Queue Wait بالا رفته، محدودیت Connection یا اشباع Event Loop را اصلاح می‌کنم و p99 را دوباره می‌سنجم.

**Follow-up questions** #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟ · #1113 چطور Hot Key را تشخیص دهیم؟

## 1113. Cache diagnostics — How do you identify a hot key?

چطور Hot Key را تشخیص دهیم؟

> Hot Key زمانی رخ می‌دهد که یک Key کوچک یا بزرگ بخش نامتناسبی از ترافیک را جذب کند و Primary یا Slot مربوطه را اشباع کند. از نمونه‌گیری دسترسی در Application، Metric هر Shard، Network، CPU و ابزارهای مناسب Redis برای یافتن Key پرمصرف استفاده می‌کنم؛ نباید اطلاعات حساس Keyها را بدون کنترل لاگ کنم. برای خواندن پرتکرار می‌توان L1 Cache و Singleflight، Replica Read در صورت تازگی مجاز یا توزیع داده را استفاده کرد. برای Write پرتکرار، Sharding منطقی شمارنده و تجمیع دوره‌ای تنها اگر Invariant اجازه دهد مناسب است. افزودن Node به‌تنهایی یک Key را تقسیم نمی‌کند.

**Example** اگر product:42 نیمی از GETهای یک Shard را دارد، L1 کوتاه‌عمر در Podها و Refresh تک‌اجرایی فشار را کاهش می‌دهد؛ Staleness قیمت را جدا کنترل می‌کنم.

**Follow-up questions** #1112 چطور کندی سمت Client را از کندی Redis جدا کنیم؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1114. HTTP cache — What does private mean?

**Scenario** صفحهٔ عمومی خبر ده دقیقه معتبر است ولی پاسخ حساب کاربر شخصی است.

دستور private در Cache-Control چه معنی دارد؟

> Cache-Control: private به Shared Cacheهایی مثل CDN و Proxy می‌گوید کل Response را برای استفاده مشترک ذخیره نکنند، ولی Cache خصوصی Client مانند مرورگر می‌تواند طبق سایر دستورها آن را ذخیره کند. private به معنی رمزنگاری یا منع ذخیره در دستگاه کاربر نیست. برای پاسخ بسیار حساس که نباید روی Cache مرورگر بماند، no-store مناسب‌تر است. Authorization باید قبل از ساخت Response شخصی انجام شود و Cache Key و Vary در صورت کاربرد متناسب با Representation باشند.

**Example** برای صفحه حساب کاربر Cache-Control: private, no-store یا سیاست مشخص حساسیت داده می‌گذارم. صفحه عمومی خبر می‌تواند public با TTL مجاز CDN داشته باشد.

**Follow-up questions** #1115 تفاوت no-store و no-cache چیست؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1115. HTTP cache — no-store or no-cache?

تفاوت no-store و no-cache چیست؟

> no-store یعنی Cache نباید عمداً Response را ذخیره کند. no-cache ذخیره پاسخ را منع نمی‌کند، ولی برای استفاده مجدد باید ابتدا پاسخ را با Origin اعتبارسنجی کند و در صورت معتبر بودن ممکن است 304 دریافت کند. no-cache می‌تواند پهنای باند را با ETag کاهش دهد در حالی که تازگی بررسی می‌شود. هردو مفهوم به Cache رفتار HTTP مربوط‌اند و جای احراز هویت یا کنترل امنیتی سمت سرور را نمی‌گیرند. برای داده مالی حساس از Policy سخت‌گیرانه‌تر و برای داده عمومی قابل اعتبارسنجی از ETag مناسب استفاده می‌کنم.

**Example** برای Token پاسخ no-store می‌دهم. برای فهرست عمومی با ETag از no-cache استفاده می‌کنم تا Browser در هر بار استفاده، تغییر نکردن محتوا را از Server بررسی کند.

**Follow-up questions** #1114 دستور private در Cache-Control چه معنی دارد؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1116. HTTP cache — max-age or s-maxage?

تفاوت max-age و s-maxage چیست؟

> max-age در Cache-Control حداکثر مدت تازگی Response را بر حسب ثانیه برای Cacheهای معمولی مشخص می‌کند. s-maxage برای Shared Cache مثل CDN یا Proxy در نظر گرفته شده و در Shared Cache، روی max-age اولویت دارد. با این دو می‌توان مدت استفاده مرورگر و CDN را جدا تنظیم کرد. شرایط public/private، Authorization، Vary و Invalidation باید با نوع پاسخ سازگار باشد. اگر داده در Origin تغییر کند، TTL به‌تنهایی ابطال فوری نسخه‌های قبلی را تضمین نمی‌کند.

**Example** Cache-Control: public, max-age=60, s-maxage=300 یعنی مرورگر معمولاً ۶۰ ثانیه و CDN مشترک ۳۰۰ ثانیه پاسخ را تازه در نظر می‌گیرد.

**Follow-up questions** #1117 هدر Age چه چیزی را نشان می‌دهد؟ · #1115 تفاوت no-store و no-cache چیست؟

## 1117. HTTP cache — What does Age indicate?

هدر Age چه چیزی را نشان می‌دهد؟

> Age یک Header HTTP است که تخمینی از مدت سپری‌شده از تولید یا اعتبارسنجی پاسخ Origin را در Cache Chain بر حسب ثانیه نشان می‌دهد. مقدار Age با max-age یا s-maxage برای تعیین تازگی باقی‌مانده مرتبط است. اگر Age برابر ۱۲۰ و max-age برابر ۳۰۰ باشد، در شرایط ساده حدود ۱۸۰ ثانیه تازگی باقی مانده است. Age لزوماً زمان حضور در یک CDN خاص نیست چون ممکن است پاسخ از چند Cache عبور کرده باشد. با Age، Date، Cache-Control و Headerهای Cache Status مسیر واقعی را بررسی می‌کنم.

**Example** روی پاسخ Catalog با Age: 480 و s-maxage: 600، انتظار دارم حدود ۱۲۰ ثانیه دیگر تازگی در Cache مشترک باقی مانده باشد.

**Follow-up questions** #1116 تفاوت max-age و s-maxage چیست؟ · #1118 stale-if-error چه کاری انجام می‌دهد؟

## 1118. HTTP cache — What does stale-if-error allow?

stale-if-error چه کاری انجام می‌دهد؟

> stale-if-error اجازه می‌دهد Cache در شرایط خطای مناسب Origin، پاسخ منقضی‌شده را تا سقف زمانی مشخص به مشتری ارائه کند. این روش در قطعی موقت Origin Availability را برای داده‌ای که Staleness آن قابل قبول است افزایش می‌دهد. سیاست باید حداکثر سن اضافه پس از Expiry را محدود کند و Client یا CDN باید از Directive پشتیبانی کند. برای قیمت نهایی، موجودی یا مجوز حساس نباید بدون بررسی از مقدار قدیمی استفاده کنم. Metric Stale Served و Error Origin را پایش می‌کنم تا خرابی پشت Cache پنهان نماند.

**Example** صفحه عمومی خبر با max-age=600 و stale-if-error=300 می‌تواند پس از انقضا، در صورت خطای Origin تا پنج دقیقه دیگر از نسخه قبلی مجاز استفاده کند.

**Follow-up questions** #1117 هدر Age چه چیزی را نشان می‌دهد؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1119. Two-level caching — Why add an L1 cache?

**Scenario** هر Pod یک کش حافظه‌ای دارد و Redis منبع لایهٔ دوم است.

چرا یک کش L1 جلوی Redis اضافه کنیم؟

> L1 Cache در حافظه Process قرار دارد و معمولاً سریع‌ترین مسیر خواندن است. L2 Redis مقدار مشترک بین Instanceها فراهم می‌کند و Database مرجع داده باقی می‌ماند. الگوی خواندن ابتدا L1، سپس L2 و در نهایت Origin است. برای Key پرمصرف، L1 رفت‌وبرگشت شبکه و بار Redis را کم می‌کند. هزینه آن مصرف تکراری Memory در Podها، ناسازگاری نسخه محلی و Invalidation پیچیده‌تر است. L1 را با سقف اندازه، TTL کوتاه‌تر، versioning و Metricهای جداگانه طراحی می‌کنم.

**Example** فهرست استان‌ها ابتدا از In-memory LRU Pod خوانده می‌شود؛ در Miss به Redis می‌رویم و اگر آن هم Miss بود از DB بارگیری می‌کنیم.

**Follow-up questions** #1123 چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟ · #1120 چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟

## 1120. Two-level caching — How do you invalidate all L1 copies?

چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟

> چون هر Pod نسخه مستقل L1 دارد، حذف Key در Redis لزوماً Cache محلی سایر Podها را حذف نمی‌کند. پس از Write موفق، نسخه یا پیام Invalidation را از مسیر Pub/Sub یا Broker مناسب به Instanceها ارسال می‌کنم. هر Consumer فقط نسخه قدیمی مربوطه را حذف یا به‌روز می‌کند. Redis Pub/Sub پیام را برای Subscriber قطع‌شده نگه نمی‌دارد، پس TTL کوتاه، Version Check و در موارد نیاز پیام پایدار یا Resync پس از Reconnect لازم‌اند. برای خواندن حساس از L1 بدون تأیید نسخه استفاده نمی‌کنم.

**Example** هنگام تغییر product:42، نسخه 8 منتشر می‌شود و Podها نسخه 7 محلی را باطل می‌کنند. Podی که اتصالش قطع بوده پس از Reconnect نسخه‌ها را دوباره بررسی می‌کند.

**Follow-up questions** #1119 چرا یک کش L1 جلوی Redis اضافه کنیم؟ · #1121 TTL لایه اول چه نسبتی با L2 داشته باشد؟

## 1121. Two-level caching — How should L1 TTL relate to L2?

TTL لایه اول چه نسبتی با L2 داشته باشد؟

> TTL لایه L1 باید عمر باقی‌مانده نسخه دریافت‌شده از L2 و سقف Staleness مورد قبول Product را رعایت کند. اگر L2 فقط ۵ ثانیه دیگر اعتبار دارد و L1 آن مقدار را برای ۳۰ ثانیه تازه Cache کند، نسخه قدیمی بیش از قرارداد اولیه زنده می‌ماند. بنابراین TTL محلی را بر اساس min(remaining L2 TTL, local TTL budget) تعیین می‌کنم. اگر Stale-While-Revalidate داریم، Fresh TTL و Hard Expiry را جدا نگه می‌دارم. برای داده‌ای که از DB بارگیری شده نیز Version و زمان ایجاد نسخه را حفظ می‌کنم.

**Example** اگر PTTL در Redis برابر 5000 باشد و TTL معمول L1 برابر 10000 میلی‌ثانیه، L1 حداکثر حدود ۵ ثانیه نسخه فعلی را تازه در نظر می‌گیرد.

**Follow-up questions** #1120 چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟ · #1122 اگر Redis قطع شود چه می‌کنیم؟

## 1122. Two-level caching — What happens if Redis goes down?

اگر Redis قطع شود چه می‌کنیم؟

> هنگام قطعی Redis، فرستادن بی‌حد تمام Cache Missها به DB می‌تواند به Cascading Failure تبدیل شود. ابتدا Timeout کوتاه، Circuit Breaker و Backpressure برای Redis قرار می‌دهم. برای داده مجاز از L1 یا Stale Data محدود استفاده می‌کنم و Fallback DB را با Semaphore، Rate Limit و اولویت درخواست‌های ضروری کنترل می‌کنم. اگر Cache نقش Security یا Rate Limit حساس دارد، سیاست Fail-open یا Fail-closed باید صریح و متناسب با ریسک تعیین شود. بازیابی Redis، Error Rate، Origin Load و بعد Cold Start را مانیتور می‌کنم.

**Example** در قطعی Redis، Catalog از L1 کهنه قابل قبول پاسخ می‌دهد و فقط تعداد محدودی Query به DB می‌رسد؛ برای مجوز مالی بدون مرجع معتبر Fail-closed عمل می‌کنم.

**Follow-up questions** #1121 TTL لایه اول چه نسبتی با L2 داشته باشد؟ · #1123 چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟

## 1123. Two-level caching — How do you prevent cache recovery overload?

چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟

> پس از برگشت Redis ممکن است بسیاری از Keyها خالی یا منقضی باشند و تمام Podها هم‌زمان تلاش برای پر کردن Cache کنند. Warmup را با کلیدهای Hot، ترتیب اولویت و نرخ محدود انجام می‌دهم و ترافیک را مرحله‌ای از Fallback به Redis برمی‌گردانم. Singleflight، TTL Jitter و Queue محدود جلوی هم‌پوشانی بازسازی را می‌گیرند. در این مدت ظرفیت DB، Pool Wait، Cache Hit Ratio و p99 را بررسی می‌کنم و وقتی پایدار شدند Limitهای اضطراری را تدریجی کاهش می‌دهم. اگر Warmup شکست بخورد باید بتوانم روند افزایش بار را متوقف کنم.

**Example** ابتدا فقط ۵٪ Traffic را دوباره به Cache سرد می‌فرستم و ۱۰۰۰ Key پربازدید را با سقف Query پر می‌کنم. پس از پایدار شدن DB و Hit Rate، درصد ترافیک را افزایش می‌دهم.

**Follow-up questions** #1119 چرا یک کش L1 جلوی Redis اضافه کنیم؟ · #1122 اگر Redis قطع شود چه می‌کنیم؟

## 2014. How do you govern Redis usage for disposable caches and critical financial state?

چند تیم از Redis هم برای کش موقت و هم برای وضعیت مالی استفاده می‌کنند. چه سیاست معماری می‌گذاری؟

> ابتدا داده‌ها را براساس Source of Truth، تحمل از دست رفتن، Freshness و نیاز به Consistency طبقه‌بندی می‌کنم. Cache موقت برای داده قابل بازسازی است و می‌تواند TTL، Eviction و Warmup داشته باشد؛ Ledger، موجودی قطعی یا Idempotency Record مالی نیازمند تضمین مستقل دوام و صحت است. Redis ممکن است با Persistence و Replication برای برخی Stateها مناسب باشد، ولی Failover async و خطای کاربر ممکن است تغییر تأییدشده را از بین ببرد و noeviction فقط از حذف برای حافظه جلوگیری می‌کند. Cache و State حساس را در Deployment، ACL، Capacity، Policy و Failure Domain جدا می‌کنم. برای داده حساس RPO/RTO، Backup مستقل، Restore Test، Reconciliation و کنترل قید در Database مرجع تعریف می‌کنم. معیار استاندارد، اثر واقعی Failure بر داده است.

**Example** اطلاعات قیمت قابل بازسازی را در Redis با TTL و Eviction نگه می‌دارم، اما Ledger مالی و Idempotency Key پرداخت را در Database تراکنشی می‌گذارم. قطعی Cache نباید ثبت مالی را نادرست کند.

**Follow-up** Redis durability، source of truth، eviction، RPO، financial state.

**کلیدواژه‌ها** Redis durability، source of truth، eviction، RPO، financial state

## 2015. How do you migrate a multi-terabyte cache without a miss storm?

چطور مهاجرت یک کش چندترابایتی با ترافیک بالا را بدون Miss Storm انجام می‌دهی؟

> پیش از مهاجرت Cache بزرگ، Keyspace، نسخه Schema، نرخ Hit، ظرفیت DB و هزینه بازسازی را اندازه می‌گیرم. Cache جدید را با Namespace یا Cluster جدا ایجاد و Keyهای Hot را به‌تدریج Warm می‌کنم. برای دوره انتقال می‌توان Read از نسخه جدید و Fallback به نسخه قدیم سازگار را ترکیب کرد، ولی پس از Write باید Invalidation هر دو نسخه فعال هماهنگ باشد. نرخ بازسازی را با Singleflight، Budget و Batch محدود می‌کنم. ترافیک را با Canary به‌تدریج منتقل و Hit Ratio، Staleness، پایداری DB، Memory و Error Rate را بررسی می‌کنم. در صورت شکست به مسیر قبلی برمی‌گردم و فقط پس از اعتبارسنجی کامل، نسخه قدیمی را با TTL یا Cleanup تدریجی بازنشسته می‌کنم.

**Example** برای مهاجرت price:v1 به price:v2 در کش چندترابایتی، ابتدا Tenantهای کم‌خطر و Keyهای پرترافیک را Warm کرده و Fallback v1 را حفظ می‌کنم؛ پس از تثبیت بار DB، درصد انتقال را افزایش می‌دهم.

**Follow-up** cache migration، warming، miss storm، versioned keys، rollback.

**کلیدواژه‌ها** cache migration، warming، miss storm، versioned keys، rollback

## 2016. How do you maintain consistency across CDN, process-local and Redis caches?

چطور برای چند لایه کش شامل CDN، حافظهٔ محلی و Redis سیاست سازگاری تعیین می‌کنی؟

> برای Cache چندلایه ابتدا مسئولیت و دامنه اشتراک هر لایه را مشخص می‌کنم. CDN برای داده عمومی قابل اشتراک با Cache-Control و Vary، L1 برای داده کم‌حجم و پرتکرار محلی و L2 Redis برای داده مشترک برنامه است. برای هر Representation یک بودجه Staleness از نیاز محصول تعریف می‌کنم و TTL لایه پایین‌تر را طوری تعیین می‌کنم که داده قدیمی با ورود به لایه دیگر عمر تازه نامحدود پیدا نکند. Version Key، Event Invalidation و در صورت نیاز Purge CDN را پس از Commit هماهنگ می‌کنم. برای داده خصوصی، Tenant و Scope معتبر و Policy عدم اشتراک لازم است. در خرابی یکی از لایه‌ها، Fallback و Backpressure باید از Origin محافظت کنند. Stale Read Rate و بار مبدأ را با تست قطع پیام و مهاجرت اندازه می‌گیرم.

**Example** Catalog عمومی در CDN و Redis TTL دارد و L1 تنها تا عمر باقی‌مانده نسخه را نگه می‌دارد. بعد از تغییر محصول، نسخه جدید برای Invalidation Redis و L1 منتشر و CDN طبق Policy پاک می‌شود.

**Follow-up** CDN، L1 cache، L2 cache، cache consistency، versioning.

**کلیدواژه‌ها** CDN، L1 cache، L2 cache، cache consistency، versioning

## 2050. How do Redis volatile-lru, allkeys-lru, volatile-ttl and noeviction differ?

Redis eviction policyهای volatile-lru، allkeys-lru، volatile-ttl و noeviction چه تفاوتی دارند؟ برای cache عمومی و داده‌ای که از دست رفتن آن مجاز نیست چه سیاستی مناسب است؟

> allkeys-lru همه Keyها را برای حذف بر مبنای تازگی استفاده نامزد می‌کند. volatile-lru فقط Keyهای دارای TTL را نامزد می‌کند و volatile-ttl از میان آن‌ها Keyهای نزدیک‌تر به انقضا را ترجیح می‌دهد. noeviction هنگام فشار maxmemory، Write نیازمند حافظه را رد می‌کند و Key موجود را برای ایجاد فضا حذف نمی‌کند؛ Expiration عادی همچنان برقرار است. Redis انتخاب‌های LRU/LFU را به‌شکل تقریبی انجام می‌دهد و رفتار volatile در نبود کلید قابل حذف می‌تواند مانند noeviction باشد. برای Cache عمومی allkeys-lru یا allkeys-lfu را براساس الگوی واقعی دسترسی انتخاب می‌کنم. برای داده حساس Policy noeviction، جداسازی Store، ظرفیت رزرو، Alert، Persistence، Replication و Backup باید با RPO/RTO سازگار باشند. هیچ Eviction Policy به‌تنهایی تضمین دوام مالی نیست.

**Example** در Cache محصول allkeys-lru می‌گذارم، اما Redis جداگانه برای State مهم با noeviction، Capacity Alert و مدل بازیابی طراحی می‌شود. اگر داده مهم مرجع مالی باشد، Database تراکنشی را منبع حقیقت قرار می‌دهم.

**Follow-up** Redis eviction، volatile lru، allkeys lru، volatile ttl، noeviction، maxmemory.

**کلیدواژه‌ها** Redis eviction، volatile lru، allkeys lru، volatile ttl، noeviction، maxmemory

## 2051. How do you prevent cache poisoning and cross-tenant cache-key collisions?

چگونه از cache poisoning، key collision منطقی، stampede و دسترسی tenant به داده cacheشده tenant دیگر جلوگیری می‌کنید؟ طراحی key و مرزهای امنیتی را شرح دهید.

> Cache Key باید تمام ابعاد مؤثر بر پاسخ مانند Tenant معتبر، Resource ID، نسخه Schema، پارامترهای Canonical، ارز، زبان و سطح دسترسی را پوشش دهد. Tenant را از هویت احراز‌شده استخراج و Authorize می‌کنم و اجازه نمی‌دهم Host یا Header کنترل‌شده به Cache مشترک پاسخ نامعتبر تزریق کند. داده ورودی و پاسخ قبل از Cache شدن اعتبارسنجی می‌شوند و Cache عمومی برای پاسخ خصوصی مناسب نیست. Prefix به تنهایی مرز امنیتی نیست؛ ACL Redis، جداسازی واقعی Cache، TLS، قیدهای دسترسی Application و عدم ثبت Key/Value حساس لازم است. برای Stampede، Singleflight، TTL Jitter و محدودیت Load Origin در نظر می‌گیرم. تست Cross-Tenant، Cache Key Collision و Cache Poisoning را همراه تست concurrent Miss اجرا می‌کنم.

**Example** برای سفارش، order:v2:tenant17:42 را فقط پس از بررسی Tenant معتبر و مجوز Resource می‌خوانم. پاسخ کاربر شخصی را در CDN مشترک Cache نمی‌کنم و Lock بازسازی فقط همان Namespace را پوشش می‌دهد.

**Follow-up** cache poisoning، key collision، tenant isolation، authorization، cache stampede.

**کلیدواژه‌ها** cache poisoning، key collision، tenant isolation، authorization، cache stampede

---
برای مطالعهٔ بیشتر · [Redis](https://redis.io/docs/latest/develop/use/keyspace/) · [Cache Aside](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) · [Redis transactions](https://redis.io/docs/latest/develop/using-commands/transactions/) · [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) · [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) · [Redis distributed locks](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/)

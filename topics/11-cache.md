# Caching and Redis

## 124. How does cache-aside work and how do you limit stale reads? ★

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

> اول دنبال کالا در کش می‌گردم. اگر نبود از DB می‌خوانم و با TTL در کش می‌گذارم. در ویرایش، اول تغییر را commit می‌کنم و بعد کلید کش را حذف می‌کنم. برای مبلغ قطعی خرید باز هم به منبع اصلی رجوع می‌کنم چون احتمال خواندن مقدار قدیمی هست.

اگر خوانندهٔ قدیمی بعد از حذف کلید دوباره مقدار قبلی را بنویسد، TTL تنها عمر خطا را محدود می‌کند. برای قیمت حساس، نسخهٔ داده را کنترل و مبلغ نهایی را از منبع معتبر محاسبه می‌کنم.

**کلیدواژه‌ها** redis cache aside invalidation ttl کش ردیس نامعتبرسازی

## 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

> اگر هزار نفر هم‌زمان بعد از انقضای یک کلید سراغ DB بروند stampede داریم. اگر مرتب چیزی را بخواهند که اصلاً وجود ندارد penetration است. اگر تعداد زیادی کلید هم‌زمان از دست بروند avalanche است. برای هرکدام راه‌حل جدا لازم است.

برای صفحهٔ محصول پربازدید بازسازی را یکی می‌کنم، برای شناسهٔ ناموجود cache منفی کوتاه می‌گذارم و برای کلیدهای زیاد به TTL مقدار تصادفی اضافه می‌کنم.

**کلیدواژه‌ها** thundering herd singleflight jitter negative caching ازدحام انقضا

## 126. How do write-through and write-behind caching differ?

Write Through و Write Behind چه فرقی دارند؟

> در write-through قبل از اینکه موفقیت اعلام کنیم، تغییر به ذخیره‌ساز اصلی هم می‌رسد. در write-behind زودتر جواب می‌دهیم و نوشتن اصلی بعداً انجام می‌شود. برای شمارندهٔ بازدید شاید ارزشش را داشته باشد ولی برای ثبت قطعی مبلغ باید تکلیف تغییرات معوق معلوم باشد.

برای شمارندهٔ بازدید با بخشودگی خطا می‌توان نوشتن‌ها را تجمیع کرد. ماندهٔ قطعی حساب نیاز به ثبت بادوام پیش از پاسخ دارد.

**کلیدواژه‌ها** write back read through lazy loading راهبرد نوشتن

## 127. How do TTL, eviction, LRU and LFU differ?

تفاوت TTL و Eviction و LRU و LFU چیست؟

> TTL می‌گوید داده تا کی معتبر است. اگر حافظه زودتر پر شود، eviction ممکن است کلید را قبل از انقضا حذف کند. LRU بیشتر به زمان آخرین استفاده نگاه می‌کند و LFU به تعداد دفعات استفاده.

ممکن است کلید پیش از TTL حذف شود. اگر حذف session باعث خروج نامطلوب کاربران می‌شود آن را با cache مصرفی تحت یک سیاست حذف مشترک نمی‌گذارم.

**کلیدواژه‌ها** expiration maxmemory eviction policy انقضا حذف حافظه

## 128. When should you use local caching or Redis?

چه زمانی cache محلی و چه زمانی Redis؟

> برای فهرست کم‌تغییر استان‌ها کش محلی ساده و سریع است. ولی اگر چهار پاد باید یک سهمیهٔ درخواست را مشترک حساب کنند، چهار شمارندهٔ محلی جواب نمی‌دهد. برای آن از عملیات اتمیک Redis استفاده می‌کنم.

فهرست ثابت استان‌ها محلی مناسب است. برای سهمیهٔ مشترک کاربر به عملیات اتمیک مشترک نیاز دارم. نرخ hit را همراه p95 و بار DB می‌سنجم.

**کلیدواژه‌ها** in memory distributed l1 l2 cache hit ratio

## 1029. Cache economics — How do you compute hit ratio?

**Scenario** از ۱۰هزار درخواست، ۸۵۰۰ بار داده در کش موجود است. هر miss به یک کوئری نیاز دارد.

Cache Hit Ratio را چطور حساب کنیم؟

> تعداد hit تقسیم بر کل مراجعه‌ها، اینجا ۸۵٪ است.

## 1030. Cache economics — How many database reads remain?

بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟

> ۱۵۰۰ درخواست miss می‌شوند و به دیتابیس می‌رسند.

## 1031. Cache economics — What if hit ratio drops to 70 percent?

اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

> تعداد خواندن مبدأ به ۳۰۰۰ می‌رسد، یعنی دو برابر.

## 1032. Cache economics — Why is hit ratio alone insufficient?

چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟

> اگر missها گران باشند p99 یا مصرف دیتابیس با hit بالا هم بد می‌ماند.

## 1033. Cache economics — When is caching a net loss?

چه زمانی هزینه کش از منفعتش بیشتر است؟

> اگر هزینهٔ شبکه و تبدیل داده بیشتر از محاسبهٔ مجدد و استفادهٔ دوباره کم باشد.

## 1034. Cache keys — What belongs in the key?

**Scenario** دو شرکت محصول شمارهٔ ۴۲ دارند و قیمت‌ها با ارز و گروه مشتری تغییر می‌کنند.

چه اطلاعاتی در Cache Key قرار بگیرد؟

> باید دو درخواستی که خروجی متفاوت دارند کلید متفاوتی بگیرند. اگر قیمت کالا به شرکت، ارز و سطح مشتری وابسته است، productId به‌تنهایی کلید درستی نیست.

**Example** اگر فقط product:42 را کلید بگیرم، قیمت عمده ممکن است به خرده‌فروش شرکت دیگر نشان داده شود. نمونهٔ تفکیک‌شده price:v2:shop17:42:IRR:retail است.

## 1035. Cache keys — Why normalize query parameters?

چرا پارامترهای Query را برای ساخت کلید نرمال می‌کنیم؟

> ترتیب متفاوت پارامترهای هم‌معنا نباید برای یک نتیجه چند کلید بسازد.

## 1036. Cache keys — How do you migrate key formats?

چطور قالب Cache Key را مهاجرت دهیم؟

> نسخهٔ namespace را عوض و کلید قدیمی را با TTL محدود بازنشسته می‌کنم.

## 1037. Cache keys — Why avoid raw personal data in keys?

چرا داده شخصی خام را در کلید کش قرار ندهیم؟

> کلیدها ممکن است در ابزارهای عملیات دیده شوند. از شناسهٔ غیرحساس استفاده می‌کنم.

## 1038. Cache keys — What causes key explosion?

چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

> ترکیب کنترل‌نشدهٔ فیلترهای پرتعداد، کلیدهای کم‌مصرف با حافظهٔ زیاد می‌سازد.

## 1039. Expiration — How do you pick a TTL?

**Scenario** قیمت تا ده ثانیه و توضیحات تا یک ساعت می‌توانند کهنه باشند.

TTL کش را چطور انتخاب کنیم؟

> بودجهٔ کهنگی کسب‌وکار، نرخ تغییر و هزینهٔ بازسازی را با هم می‌سنجم.

## 1040. Expiration — Absolute or sliding expiry?

تفاوت Absolute Expiry و Sliding Expiry چیست؟

> مطلق از زمان ثبت و لغزان از آخرین دسترسی حساب می‌شود.

## 1041. Expiration — Why cap sliding expiration?

چرا برای Sliding Expiration سقف تعیین می‌کنیم؟

> کلید داغ با تمدید پیاپی ممکن است برای همیشه کهنه بماند.

## 1042. Expiration — How do you add jitter safely?

چطور به TTL مقدار Jitter اضافه کنیم؟

> تأخیر تصادفی را طوری انتخاب می‌کنم که از سقف مجاز کهنگی نگذرد.

## 1043. Expiration — Does a short TTL prevent stale reads?

آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟

> نه. بین نوشتن و انقضا هنوز پنجرهٔ خواندن مقدار قبل وجود دارد.

## 1044. Invalidation — Why invalidate after commit?

**Scenario** نام یک کالا هم در جزئیات و هم در صد صفحهٔ دسته‌بندی دیده می‌شود.

چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟

> حذف پیش از ثبت اجازه می‌دهد خواننده مقدار قدیمی را دوباره ذخیره کند.

## 1045. Invalidation — How do tags help?

Tagهای کش چه کمکی به Invalidation می‌کنند؟

> کلیدهای وابسته به یک موجودیت را برای حذف هدفمند گروه‌بندی می‌کنم.

## 1046. Invalidation — When is namespace rotation cheaper?

چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟

> وقتی پیمایش همهٔ کلیدهای وابسته گران است، نسخهٔ گروه را تغییر می‌دهم.

## 1047. Invalidation — What if invalidation delivery fails?

اگر پیام Invalidation نرسد چه کنیم؟

> اگر بعد از commit نتوانم کلید را حذف کنم، نسخهٔ قدیمی همچنان خوانده می‌شود. برای همین کار حذف را در Outbox ثبت می‌کنم تا دوباره امتحان شود. TTL هم جلوی ماندن نامحدود مقدار قبلی را می‌گیرد.

**Example** اگر پایگاه داده ثبت کند و Redis قطع باشد، worker بعد از اتصال رویداد تغییر محصول را دوباره اجرا می‌کند. سن قدیمی‌ترین رویداد معیار تأخیر حذف است.

## 1048. Invalidation — How do you reject a late stale fill?

چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

> نسخهٔ داده را اتمیک با نسخهٔ مجاز مقایسه و نوشتن مقدار عقب‌مانده را رد می‌کنم.

## 1049. Stampede control — What does singleflight do?

**Scenario** هزار درخواست هم‌زمان پس از انقضای صفحهٔ اصلی می‌رسد.

Singleflight چه کاری انجام می‌دهد؟

> وقتی هزار درخواست برای یک کلید منقضی‌شده می‌رسد، فقط درخواست اول داده را از DB می‌خواند. بقیه منتظر همان نتیجه می‌مانند. اگر این کار فقط داخل یک پردازش انجام شود، هر پاد ممکن است یک بار جداگانه به DB مراجعه کند.

**Example** در یک پردازش اگر خواندن DB دویست میلی‌ثانیه طول بکشد، همهٔ تقاضاهای هم‌زمان همان Promise را می‌گیرند. در تست فقط یک فراخوانی load انتظار می‌رود.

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

## 1050. Stampede control — Does a process-local lock protect all pods?

آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

> نه. با ده پاد هنوز تا ده بازسازی مستقل ممکن است.

## 1051. Stampede control — How does stale-while-revalidate work?

Stale-While-Revalidate چطور عمل می‌کند؟

> دادهٔ قبلی را در بازهٔ مجاز می‌دهم و یک بار در پس‌زمینه تازه می‌کنم.

## 1052. Stampede control — What is early refresh?

Early Refresh چیست؟

> کلید داغ را قبل از پایان اعتبار با فاصلهٔ کنترل‌شده بازسازی می‌کنم.

## 1053. Stampede control — What should waiters do on timeout?

درخواست‌های منتظر بازسازی کش هنگام Timeout چه کار کنند؟

> با مهلت محدود مقدار کهنهٔ مجاز یا خطای قابل تکرار می‌دهم تا همه به DB نریزند.

## 1054. Negative caching — What is a negative entry?

**Scenario** شناسهٔ کالای حذف‌شده هزار بار در دقیقه درخواست می‌شود.

Negative Cache Entry چیست؟

> پاسخ مشخص نبود منبع را با عمر کوتاه ذخیره می‌کنم.

## 1055. Negative caching — Why distinguish missing from unavailable?

چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟

> timeout مبدأ دلیل نبود کالا نیست و نباید به عنوان 404 پایدار شود.

## 1056. Negative caching — What if the product is created later?

اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

> هنگام ایجاد، کلید منفی همان شناسه را باطل می‌کنم.

## 1057. Negative caching — How does a Bloom filter help?

Bloom Filter چطور به Negative Caching کمک می‌کند؟

> پاسخ منفی در فیلتر کامل و به‌روز نبود را نشان می‌دهد. پاسخ مثبت ممکن است کاذب باشد.

## 1058. Negative caching — Why protect against random miss traffic?

چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

> شناسه‌های بی‌پایان خود کش منفی را پر می‌کنند. اعتبارسنجی، سقف اندازه و سهمیه لازم‌اند.

## 1059. Redis strings — Why prefer INCR to GET plus SET?

**Scenario** شمار بازدید صفحه و یک پرچم کوتاه‌عمر برای شروع کار لازم است.

چرا INCR بهتر از GET و بعد SET است؟

> افزایش در یک عملیات اتمیک انجام و تغییر موازی گم نمی‌شود.

## 1060. Redis strings — What does SET NX do?

گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

> فقط در نبود کلید مقدار را ثبت می‌کند.

## 1061. Redis strings — How do you create a key with a TTL atomically?

چطور کلید دارای TTL را اتمیک بسازیم؟

> در همان SET زمان EX یا PX می‌دهم تا میان ثبت و انقضا شکاف نباشد.

## 1062. Redis strings — What happens to TTL on ordinary SET overwrite?

هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

> به‌طور معمول زمان انقضای قبلی حذف می‌شود مگر حفظ یا زمان تازه صریحاً تعیین شود.

## 1063. Redis strings — When is MGET useful?

چه زمانی MGET مفید است؟

> اگر جزئیات چند کلید مستقل را با هم لازم دارم با MGET آن‌ها را در یک رفت‌وبرگشت می‌گیرم. در Redis Cluster فرمان چندکلیدی باید محدودیت slot را رعایت کند.

## 1064. Redis collections — When should you use a hash?

**Scenario** برای سبد، برچسب یکتا، رتبه‌بندی و فهرست اخیر باید ساختار مناسب انتخاب شود.

چه زمانی از Hash در Redis استفاده کنیم؟

> در سبد خرید، شناسهٔ کالا را فیلد Hash و تعداد را مقدارش می‌گذارم. برای اضافه کردن یک قلم لازم نیست کل سبد را بخوانم و دوباره بنویسم.

## 1065. Redis collections — Why use a set?

Redis Set چه کاربردی دارد؟

> اگر عضویت تکراری معنا نداشته باشد Set مناسب است. مثلاً با گرفتن اشتراک دو Set می‌توان اعضای مشترک دو گروه را پیدا کرد.

## 1066. Redis collections — When does a sorted set fit?

Sorted Set برای چه نوع داده‌ای مناسب است؟

> در جدول امتیازات، شناسهٔ بازیکن عضو Sorted Set و امتیازش score است. هم رتبه را می‌توانم بگیرم هم ده نفر اول را.

## 1067. Redis collections — Why cap a list?

چرا اندازه Redis List را محدود کنیم؟

> فهرست فعالیت اخیر بدون حد حافظه را پر می‌کند. فقط آخرین تعداد لازم را نگه می‌دارم.

## 1068. Redis collections — What is HyperLogLog good for?

HyperLogLog چه کاربردی دارد؟

> تخمین تعداد مقادیر متمایز با حافظهٔ کم، وقتی فهرست دقیق اعضا لازم نیست.

## 1069. Leaderboard — How do you increment a score?

**Scenario** بازیکن A امتیاز ۸۰ و B امتیاز ۹۰ دارد و A بیست امتیاز می‌گیرد.

چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟

> با ZINCRBY امتیاز عضو را اتمیک تغییر می‌دهم.

## 1070. Leaderboard — How do you get the highest scores?

چطور بالاترین امتیازها را در Leaderboard بگیریم؟

> با ZRANGE و REV از رتبهٔ صفر شروع می‌کنم.

```text
ZRANGE board 0 9 REV WITHSCORES
```

## 1071. Leaderboard — How do you return a player's rank?

چطور رتبه یک بازیکن را برگردانیم؟

> ZREVRANK از صفر شروع می‌شود، برای نمایش انسانی یک واحد اضافه می‌کنم.

## 1072. Leaderboard — How are equal scores handled?

در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟

> Redis ترتیب اعضا را در تساوی با مقایسهٔ بایتی تعیین می‌کند. قانون مسابقه را جدا تعریف می‌کنم.

## 1073. Leaderboard — How do you avoid scoring a replay twice?

چطور از ثبت دوباره امتیاز یک بازی جلوگیری کنیم؟

> شناسهٔ نتیجهٔ بازی را همراه تغییر امتیاز در مرز اتمیک کنترل می‌کنم.

## 1074. Pipelining — What does pipelining reduce?

**Scenario** برنامه برای هر درخواست صد فرمان مستقل به Redis با فاصلهٔ شبکهٔ ۲ms می‌فرستد.

Pipelining در Redis چه هزینه‌ای را کم می‌کند؟

> تعداد انتظارهای جدا برای رفت‌وبرگشت شبکه را با ارسال پشت سر هم کم می‌کند.

## 1075. Pipelining — Does a pipeline provide atomicity?

آیا Pipeline اتمیک است؟

> نه. برای اجرای گروه بدون تداخل از تراکنش یا عملیات واحد استفاده می‌کنم.

## 1076. Pipelining — Why bound pipeline size?

چرا اندازه Pipeline را محدود کنیم؟

> درخواست و پاسخ‌های معوق می‌توانند حافظه و تأخیر سایر کاربران را بالا ببرند.

## 1077. Pipelining — Can pipelining solve dependent reads?

آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟

> اگر دستور بعد به نتیجهٔ قبلی نیاز دارد باید منطق را بازطراحی یا نزدیک داده اجرا کنم.

## 1078. Pipelining — How do you handle partial failure?

اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟

> پاسخ هر فرمان و امکان اثر قبلی را بررسی می‌کنم و کل دستهٔ غیرتکرارپذیر را دوباره نمی‌فرستم.

## 1079. Redis transactions — What does MULTI do?

**Scenario** دو درخواست به طور هم‌زمان ظرفیت باقیماندهٔ کد تخفیف را می‌خوانند.

دستور MULTI در Redis چه کاری انجام می‌دهد؟

> بعد از MULTI، Redis فرمان‌ها را برای EXEC نگه می‌دارد. موقع اجرا فرمان کاربر دیگری وسط این مجموعه قرار نمی‌گیرد. اگر تصمیم به مقداری بستگی دارد که قبلاً خوانده‌ام، باید تغییر آن مقدار را با WATCH هم کنترل کنم.

**Example** اگر هر دو عدد یک را خوانده باشند، MULTI به‌تنهایی تصمیم قبلی را معتبر نمی‌کند. با WATCH پیش از خواندن، تغییر توسط رقیب باعث لغو EXEC می‌شود و باید شرط را دوباره سنجید.

## 1080. Redis transactions — What does WATCH provide?

WATCH در تراکنش Redis چه کاربردی دارد؟

> اگر کلید زیر نظر پیش از EXEC تغییر کند اجرای مشروط لغو می‌شود.

## 1081. Redis transactions — How do you handle an aborted EXEC?

اگر EXEC لغو شد چه کنیم؟

> مقدار جدید را می‌خوانم و با سقف تلاش شرط کسب‌وکار را دوباره می‌سنجم.

## 1082. Redis transactions — Does Redis roll back runtime command errors?

آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟

> نه. خطای زمان اجرای یک فرمان لزوماً اثر فرمان‌های موفق را برنمی‌گرداند.

## 1083. Redis transactions — When is a short Lua script appropriate?

چه زمانی اسکریپت کوتاه Lua مناسب است؟

> اگر باید چند مقدار را روی همان گره بخوانم و بر اساس آن‌ها تصمیم بگیرم، یک اسکریپت کوتاه Lua کار را اتمیک انجام می‌دهد. اسکریپت طولانی اجرای بقیهٔ فرمان‌ها را عقب می‌اندازد.

## 1084. Lease safety — Why store an owner token?

**Scenario** کار ۱۲ ثانیه طول کشیده ولی مهلت قفل در ثانیهٔ دهم تمام شده است.

چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟

> تا کارگر قدیمی قفل کارگر جدید را متعلق به خود نداند.

## 1085. Lease safety — Why is GET followed by DEL unsafe?

چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟

> مالکیت بین دو فرمان می‌تواند عوض شود. مقایسه و حذف را اتمیک می‌کنم.

## 1086. Lease safety — Why does a lease need expiration?

چرا Lease باید Expiration داشته باشد؟

> در صورت مرگ مالک، دیگران پس از مهلت امکان پیشرفت دارند.

## 1087. Lease safety — Can renewal alone guarantee correctness?

آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟

> نه. توقف طولانی ممکن است مالکیت را از بین ببرد. مقصد باید نسخهٔ معتبر را کنترل کند.

## 1088. Lease safety — What protects a critical financial update?

چه چیزی از تغییر حساس مالی محافظت می‌کند؟

> قید یکتا و تراکنش پایگاه مرجع، حتی هنگام شکست هماهنگی کش.

## 1089. Redis persistence — What is RDB?

**Scenario** پس از restart، شمارنده‌های موقت قابل بازسازی‌اند ولی سوابق کار نباید بی‌دلیل از بین بروند.

RDB در Redis چیست؟

> تصویر نقطه‌ای از مجموعهٔ داده که تغییرات بعد از آخرین تصویر ممکن است در خرابی از دست بروند.

## 1090. Redis persistence — What is AOF?

AOF در Redis چیست؟

> لاگ عملیات نوشتن که برای بازسازی وضعیت بازپخش می‌شود.

## 1091. Redis persistence — What does fsync policy trade off?

سیاست fsync چه توازنی ایجاد می‌کند؟

> دفعات بیشتر همگام‌سازی ریسک از دست رفتن داده را با هزینهٔ I/O و تأخیر کمتر می‌کند.

## 1092. Redis persistence — Why rewrite AOF?

چرا AOF را Rewrite می‌کنیم؟

> اگر یک شمارنده هزار بار زیاد شده باشد برای بازسازی وضعیت فعلی لازم نیست همیشه آن هزار فرمان را از اول اجرا کنیم. بازنویسی AOF نمایش کوتاه‌تری از وضعیت می‌سازد.

## 1093. Redis persistence — When can persistence be disabled?

چه زمانی Persistence را غیرفعال کنیم؟

> اگر تمام داده از منبع دیگری برمی‌گردد و زیرساخت شروع با کش خالی را تحمل می‌کند، می‌توان از ماندگار کردن آن صرف‌نظر کرد.

## 1094. Redis high availability — What does Sentinel manage?

**Scenario** یک primary و دو replica برای نشست کاربران در نظر گرفته شده است.

Redis Sentinel چه چیزی را مدیریت می‌کند؟

> پایش و هماهنگی ارتقای کپی در خرابی primary برای آرایش غیرکلاستری.

## 1095. Redis high availability — Does Sentinel shard keys?

آیا Sentinel کلیدها را Shard می‌کند؟

> Sentinel مسئول پیدا کردن primary سالم و هماهنگی failover است. اگر هدف تقسیم کلیدها بین چند primary باشد، Redis Cluster را بررسی می‌کنم.

**Example** اگر داده در حافظهٔ یک میزبان جا نمی‌شود، افزودن Sentinel مشکل ظرفیت را حل نمی‌کند. تقسیم داده بین primaryها و افزونگی هرکدام لازم است.

## 1096. Redis high availability — Can a replica return stale data?

آیا Replica می‌تواند داده قدیمی برگرداند؟

> بله. تکثیر معمول ناهم‌زمان است و رسیدن آخرین نوشتن را نباید فرض کرد.

## 1097. Redis high availability — How should clients handle a primary change?

Client هنگام تغییر Primary چه کاری انجام دهد؟

> از client آگاه به توپولوژی با کشف دوباره و تلاش محدود استفاده می‌کنم.

## 1098. Redis high availability — Why can an acknowledged key disappear?

چرا ممکن است کلیدی که نوشتنش تأیید شده ناپدید شود؟

> اگر گره اصلی قبل از تکثیر تغییر از دست برود، کپی ارتقایافته ممکن است آن را نداشته باشد.

## 1099. Redis Cluster — What is a hash slot?

**Scenario** سبد و شناسهٔ نسخهٔ هر مشتری باید در یک عملیات چندکلیدی تغییر کنند.

Hash Slot در Redis Cluster چیست؟

> فضای کلید به ۱۶۳۸۴ بخش منطقی تقسیم می‌شود و هر بخش مالک دارد.

## 1100. Redis Cluster — What does CROSSSLOT mean?

خطای CROSSSLOT چه معنی دارد؟

> کلیدهای فرمان چندکلیدی لازم روی یک slot مشترک نیستند.

## 1101. Redis Cluster — How do hash tags help?

Hash Tag در Redis Cluster چه کمکی می‌کند؟

> قسمت مشترک داخل آکولاد مثل cart:{42} و version:{42} کلیدها را هم‌مکان می‌کند.

## 1102. Redis Cluster — Why avoid one global hash tag?

چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟

> همهٔ داده روی یک slot متمرکز و توان توزیع بار از دست می‌رود.

## 1103. Redis Cluster — How do MOVED and ASK differ?

تفاوت MOVED و ASK چیست؟

> با MOVED کلاینت باید نگاشت slot را به‌روز کند. ASK یعنی برای این درخواست در حین جابه‌جایی موقتاً به مقصد دیگر برو. کتابخانهٔ سازگار با Cluster این تفاوت را مدیریت می‌کند.

## 1104. Eviction policy — How does allkeys-lru choose candidates?

**Scenario** حافظهٔ Redis به سقف رسیده و برخی کلیدها TTL ندارند.

allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟

> در allkeys-lru تمام کلیدها، حتی کلید بدون TTL، نامزد حذف هستند. Redis به‌صورت تقریبی سراغ کلیدی می‌رود که مدت بیشتری از آخرین استفاده‌اش گذشته است.

## 1105. Eviction policy — How does volatile-lru differ?

تفاوت volatile-lru و allkeys-lru چیست؟

> فقط کلیدهای دارای انقضا نامزد حذف‌اند.

## 1106. Eviction policy — What does noeviction do?

سیاست noeviction چه کاری انجام می‌دهد؟

> در سقف حافظه، فرمان‌های نیازمند رشد ممکن است خطا بدهند و برنامه باید آن را مدیریت کند.

## 1107. Eviction policy — When does LFU beat LRU?

LFU چه زمانی از LRU بهتر است؟

> اگر چند محصول همیشه محبوب‌اند و یک اسکن اتفاقی هزاران کالای دیگر را فقط یک‌ بار می‌خواند، LFU شانس نگه داشتن اقلام واقعاً پرمصرف را بالا می‌برد.

## 1108. Eviction policy — Why monitor evicted and expired separately?

چرا evicted_keys و expired_keys را جدا پایش کنیم؟

> اگر expired زیاد شده، عمر کلیدها به پایان رسیده است. اگر evicted زیاد شده، حافظه تحت فشار است و Redis قبل از انقضا کلیدها را بیرون می‌اندازد.

## 1109. Cache diagnostics — What does SLOWLOG measure?

**Scenario** p99 سرویس زیاد شده است ولی زمان اجرای بیشتر دستورهای Redis پایین است.

دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟

> زمان اجرای فرمان روی سرور، جدا از بیشتر زمان انتقال شبکه و انتظار کلاینت.

## 1110. Cache diagnostics — Why can large values hurt latency?

چرا Valueهای حجیم باعث Latency بالا می‌شوند؟

> انتقال، تبدیل و نگهداری پاسخ بزرگ منابع مشترک را اشغال می‌کند.

## 1111. Cache diagnostics — Why prefer SCAN over KEYS in a live service?

چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

> پیمایش تدریجی وقفهٔ طولانی یک‌باره را کم می‌کند. امکان تکرار در حین تغییر داده وجود دارد.

## 1112. Cache diagnostics — How do you isolate client-side delay?

چطور کندی سمت Client را از کندی Redis جدا کنیم؟

> زمان صف client، شبکه، اجرای سرور و تبدیل پاسخ را جدا اندازه می‌گیرم.

## 1113. Cache diagnostics — How do you identify a hot key?

چطور Hot Key را تشخیص دهیم؟

> توزیع نمونه‌ای دسترسی و بار هر شارد را بدون ثبت دادهٔ حساس مقایسه می‌کنم.

## 1114. HTTP cache — What does private mean?

**Scenario** صفحهٔ عمومی خبر ده دقیقه معتبر است ولی پاسخ حساب کاربر شخصی است.

دستور private در Cache-Control چه معنی دارد؟

> پاسخ برای کش خصوصی است و نباید در کش مشترک نگهداری شود.

## 1115. HTTP cache — no-store or no-cache?

تفاوت no-store و no-cache چیست؟

> با no-store پاسخ نباید ذخیره شود. با no-cache ذخیره مجاز است ولی قبل از استفادهٔ دوباره باید اعتبار پاسخ از سرور پرسیده شود.

## 1116. HTTP cache — max-age or s-maxage?

تفاوت max-age و s-maxage چیست؟

> max-age مدت تازگی عادی پاسخ را مشخص می‌کند. اگر بخواهم CDN و مرورگر زمان متفاوتی داشته باشند، برای کش مشترک s-maxage می‌گذارم.

## 1117. HTTP cache — What does Age indicate?

هدر Age چه چیزی را نشان می‌دهد؟

> برآورد زمان سپری‌شده از تولید یا اعتبارسنجی پاسخ در زنجیرهٔ کش، بر حسب ثانیه.

## 1118. HTTP cache — What does stale-if-error allow?

stale-if-error چه کاری انجام می‌دهد؟

> در خطای مجاز مبدأ، تا سقف تعیین‌شده استفاده از پاسخ قبلی را در کش پشتیبان ممکن می‌کند.

## 1119. Two-level caching — Why add an L1 cache?

**Scenario** هر پاد یک کش حافظه‌ای دارد و Redis منبع لایهٔ دوم است.

چرا یک کش L1 جلوی Redis اضافه کنیم؟

> برای کلید داغ، رفت‌وبرگشت شبکه و فشار مشترک را کاهش می‌دهد.

## 1120. Two-level caching — How do you invalidate all L1 copies?

چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟

> اعلان نسخه یا حذف را به پادها می‌فرستم و عمر محلی کوتاه برای اعلان ازدست‌رفته می‌گذارم.

## 1121. Two-level caching — How should L1 TTL relate to L2?

TTL لایه اول چه نسبتی با L2 داشته باشد؟

> اعتبار محلی را از زمان باقیماندهٔ داده و حد کهنگی مصرف‌کننده بیشتر نمی‌گذارم.

## 1122. Two-level caching — What happens if Redis goes down?

اگر Redis قطع شود چه می‌کنیم؟

> با سهمیهٔ محدود به مبدأ می‌روم و برای دادهٔ مجاز نسخهٔ قدیمی محلی را موقتاً ارائه می‌کنم.

## 1123. Two-level caching — How do you prevent cache recovery overload?

چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟

> گرم‌سازی و بازگشت ترافیک را تدریجی با سقف درخواست هم‌زمان انجام می‌دهم.

---

برای مطالعهٔ بیشتر · [Redis](https://redis.io/docs/latest/develop/use/keyspace/) · [Cache Aside](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) · [Redis transactions](https://redis.io/docs/latest/develop/using-commands/transactions/)

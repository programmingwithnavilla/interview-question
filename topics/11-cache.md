# Caching and Redis

## 124. How does cache-aside work and how do you limit stale reads? ★

Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟

> اول دنبال کالا در کش می‌گردم. اگر نبود از DB می‌خوانم و با TTL در کش می‌ذارم. در ویرایش، اول تغییر رو commit می‌کنم و بعد کلید کش رو حذف می‌کنم. برای مبلغ قطعی خرید باز هم به منبع اصلی رجوع می‌کنم چون احتمال خواندن مقدار قدیمی هست.

اگر خوانندهٔ قدیمی بعد از حذف کلید دوباره مقدار قبلی رو بنویسد، TTL تنها عمر خطا رو محدود می‌کنه. برای قیمت حساس، نسخهٔ داده رو کنترل و مبلغ نهایی رو از منبع معتبر محاسبه می‌کنم.

**Follow-up questions** #1030 بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

**کلیدواژه‌ها** redis cache aside invalidation ttl کش ردیس نامعتبرسازی

## 125. How do cache stampede, penetration and avalanche differ?

Cache Stampede و Penetration و Avalanche چیست؟

> اگر هزار نفر هم‌زمان بعد از انقضای یک کلید سراغ DB بروند stampede داریم. اگر مرتب چیزی رو بخواهند که اصلاً وجود ندارد penetration است. اگر تعداد زیادی کلید هم‌زمان از دست بروند avalanche است. برای هرکدام راه‌حل جدا لازم است.

برای صفحهٔ محصول پربازدید بازسازی رو یکی می‌کنم، برای شناسهٔ ناموجود cache منفی کوتاه می‌ذارم و برای کلیدهای زیاد به TTL مقدار تصادفی اضافه می‌کنم.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1050 آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

**کلیدواژه‌ها** thundering herd singleflight jitter negative caching ازدحام انقضا

## 126. How do write-through and write-behind caching differ?

Write Through و Write Behind چه فرقی دارند؟

> در write-through قبل از اینکه موفقیت اعلام کنیم، تغییر به ذخیره‌ساز اصلی هم می‌رسد. در write-behind زودتر جواب می‌دیم و نوشتن اصلی بعداً انجام می‌شه. برای شمارندهٔ بازدید شاید ارزشش رو داشته باشه ولی برای ثبت قطعی مبلغ باید تکلیف تغییرات معوق معلوم باشه.

برای شمارندهٔ بازدید با بخشودگی خطا می‌شه نوشتن‌ها رو تجمیع کرد. ماندهٔ قطعی حساب نیاز به ثبت بادوام پیش از پاسخ دارد.

**Follow-up questions** #128 چه زمانی cache محلی و چه زمانی Redis؟ · #1033 چه زمانی هزینه کش از منفعتش بیشتر است؟

**کلیدواژه‌ها** write back read through lazy loading راهبرد نوشتن

## 127. How do TTL, eviction, LRU and LFU differ?

تفاوت TTL و Eviction و LRU و LFU چیست؟

> TTL می‌گوید داده تا کی معتبر است. اگر حافظه زودتر پر شود، eviction ممکنه کلید رو قبل از انقضا حذف کند. LRU بیشتر به زمان آخرین استفاده نگاه می‌کنه و LFU به تعداد دفعات استفاده.

ممکنه کلید پیش از TTL حذف شود. اگر حذف session باعث خروج نامطلوب کاربران می‌شه آن رو با cache مصرفی تحت یک سیاست حذف مشترک نمی‌ذارم.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

**کلیدواژه‌ها** expiration maxmemory eviction policy انقضا حذف حافظه

## 128. When should you use local caching or Redis?

چه زمانی cache محلی و چه زمانی Redis؟

> برای فهرست کم‌تغییر استان‌ها کش محلی ساده و سریع است. ولی اگر چهار Pod باید یک سهمیهٔ درخواست رو مشترک حساب کنند، چهار شمارندهٔ محلی جواب نمی‌ده. برای آن از عملیات اتمیک Redis استفاده می‌کنم.

فهرست ثابت استان‌ها محلی مناسبه. برای سهمیهٔ مشترک کاربر به عملیات اتمیک مشترک نیاز دارم. نرخ hit رو همراه p95 و بار DB می‌سنجم.

**Follow-up questions** #1122 اگر Redis قطع شود چه می‌کنیم؟ · #126 Write Through و Write Behind چه فرقی دارند؟

**کلیدواژه‌ها** in memory distributed l1 l2 cache hit ratio

## 1029. Cache economics — How do you compute hit ratio?

**Scenario** از ۱۰هزار درخواست، ۸۵۰۰ بار داده در کش موجود است. هر miss به یک Query نیاز دارد.

Cache Hit Ratio را چطور حساب کنیم؟

> تعداد hit تقسیم بر کل مراجعه‌ها، اینجا ۸۵٪ است.

**Follow-up questions** #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟ · #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟

## 1030. Cache economics — How many database reads remain?

بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟

> ۱۵۰۰ درخواست miss می‌شن و به دیتابیس می‌رسند.

**Follow-up questions** #1029 Cache Hit Ratio را چطور حساب کنیم؟ · #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

## 1031. Cache economics — What if hit ratio drops to 70 percent?

اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

> تعداد خواندن مبدأ به ۳۰۰۰ می‌رسد، یعنی دو برابر.

**Follow-up questions** #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

## 1032. Cache economics — Why is hit ratio alone insufficient?

چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟

> اگر missها گران باشن p99 یا مصرف دیتابیس با hit بالا هم بد می‌مونه.

**Follow-up questions** #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟ · #1029 Cache Hit Ratio را چطور حساب کنیم؟

## 1033. Cache economics — When is caching a net loss?

چه زمانی هزینه کش از منفعتش بیشتر است؟

> اگر هزینهٔ شبکه و تبدیل داده بیشتر از محاسبهٔ مجدد و استفادهٔ دوباره کم باشه.

**Follow-up questions** #1032 چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟ · #1031 اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟

## 1034. Cache keys — What belongs in the key?

**Scenario** دو شرکت محصول شمارهٔ ۴۲ دارند و قیمت‌ها با ارز و گروه مشتری تغییر می‌کنن.

چه اطلاعاتی در Cache Key قرار بگیرد؟

> باید دو درخواستی که خروجی متفاوت دارند کلید متفاوتی بگیرند. اگر قیمت کالا به شرکت، ارز و سطح مشتری وابسته است، productId به‌تنهایی کلید درستی نیست.

**Example** اگر فقط product:42 رو کلید بگیرم، قیمت عمده ممکنه به خرده‌فروش شرکت دیگر نشان داده شود. نمونهٔ تفکیک‌شده price:v2:shop17:42:IRR:retail است.

**Follow-up questions** #1036 چطور قالب Cache Key را مهاجرت دهیم؟ · #1038 چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

## 1035. Cache keys — Why normalize query parameters?

چرا پارامترهای Query را برای ساخت کلید نرمال می‌کنیم؟

> ترتیب متفاوت پارامترهای هم‌معنا نباید برای یک نتیجه چند کلید بسازد.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1036. Cache keys — How do you migrate key formats?

چطور قالب Cache Key را مهاجرت دهیم؟

> نسخهٔ namespace رو عوض و کلید قدیمی رو با TTL محدود بازنشسته می‌کنم.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1038 چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

## 1037. Cache keys — Why avoid raw personal data in keys?

چرا داده شخصی خام را در کلید کش قرار ندهیم؟

> کلیدها ممکنه در ابزارهای عملیات دیده شوند. از شناسهٔ غیرحساس استفاده می‌کنم.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1038. Cache keys — What causes key explosion?

چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟

> ترکیب کنترل‌نشدهٔ فیلترهای پرتعداد، کلیدهای کم‌مصرف با حافظهٔ زیاد می‌سازد.

**Follow-up questions** #1034 چه اطلاعاتی در Cache Key قرار بگیرد؟ · #1036 چطور قالب Cache Key را مهاجرت دهیم؟

## 1039. Expiration — How do you pick a TTL?

**Scenario** قیمت تا ده ثانیه و توضیحات تا یک ساعت می‌تونن کهنه باشن.

TTL کش را چطور انتخاب کنیم؟

> بودجهٔ کهنگی کسب‌وکار، نرخ تغییر و هزینهٔ بازسازی رو با هم می‌سنجم.

**Follow-up questions** #1043 آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟ · #1040 تفاوت Absolute Expiry و Sliding Expiry چیست؟

## 1040. Expiration — Absolute or sliding expiry?

تفاوت Absolute Expiry و Sliding Expiry چیست؟

> مطلق از زمان ثبت و لغزان از آخرین دسترسی حساب می‌شه.

**Follow-up questions** #1041 چرا برای Sliding Expiration سقف تعیین می‌کنیم؟ · #1039 TTL کش را چطور انتخاب کنیم؟

## 1041. Expiration — Why cap sliding expiration?

چرا برای Sliding Expiration سقف تعیین می‌کنیم؟

> کلید داغ با تمدید پیاپی ممکنه برای همیشه کهنه بماند.

**Follow-up questions** #1040 تفاوت Absolute Expiry و Sliding Expiry چیست؟ · #1042 چطور به TTL مقدار Jitter اضافه کنیم؟

## 1042. Expiration — How do you add jitter safely?

چطور به TTL مقدار Jitter اضافه کنیم؟

> تأخیر تصادفی رو طوری انتخاب می‌کنم که از سقف مجاز کهنگی نگذرد.

**Follow-up questions** #1041 چرا برای Sliding Expiration سقف تعیین می‌کنیم؟ · #1043 آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟

## 1043. Expiration — Does a short TTL prevent stale reads?

آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟

> نه. بین نوشتن و انقضا هنوز پنجرهٔ خواندن مقدار قبل وجود دارد.

**Follow-up questions** #1039 TTL کش را چطور انتخاب کنیم؟ · #1042 چطور به TTL مقدار Jitter اضافه کنیم؟

## 1044. Invalidation — Why invalidate after commit?

**Scenario** نام یک کالا هم در جزئیات و هم در صد صفحهٔ دسته‌بندی دیده می‌شه.

چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟

> حذف پیش از ثبت اجازه می‌ده خواننده مقدار قدیمی رو دوباره ذخیره کند.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1045 Tagهای کش چه کمکی به Invalidation می‌کنند؟

## 1045. Invalidation — How do tags help?

Tagهای کش چه کمکی به Invalidation می‌کنند؟

> کلیدهای وابسته به یک موجودیت رو برای حذف هدفمند گروه‌بندی می‌کنم.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1044 چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟

## 1046. Invalidation — When is namespace rotation cheaper?

چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟

> وقتی پیمایش همهٔ کلیدهای وابسته گران است، نسخهٔ گروه رو تغییر می‌دم.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1045 Tagهای کش چه کمکی به Invalidation می‌کنند؟

## 1047. Invalidation — What if invalidation delivery fails?

اگر پیام Invalidation نرسد چه کنیم؟

> اگر بعد از commit نتوانم کلید رو حذف کنم، نسخهٔ قدیمی همچنان خوانده می‌شه. برای همین کار حذف رو در Outbox ثبت می‌کنم تا دوباره امتحان شود. TTL هم جلوی ماندن نامحدود مقدار قبلی رو می‌گیره.

**Example** اگر پایگاه داده ثبت کند و Redis قطع باشه، worker بعد از اتصال رویداد تغییر محصول رو دوباره اجرا می‌کنه. سن قدیمی‌ترین رویداد معیار تأخیر حذف است.

**Follow-up questions** #1046 چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟ · #1048 چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

## 1048. Invalidation — How do you reject a late stale fill?

چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟

> نسخهٔ داده رو اتمیک با نسخهٔ مجاز مقایسه و نوشتن مقدار عقب‌مانده رو رد می‌کنم.

**Follow-up questions** #1047 اگر پیام Invalidation نرسد چه کنیم؟ · #1046 چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟

## 1049. Stampede control — What does singleflight do?

**Scenario** هزار درخواست هم‌زمان پس از انقضای صفحهٔ اصلی می‌رسد.

Singleflight چه کاری انجام می‌دهد؟

> وقتی هزار درخواست برای یک کلید منقضی‌شده می‌رسد، فقط درخواست اول داده رو از DB می‌خواند. بقیه منتظر همان نتیجه می‌مونن. اگر این کار فقط داخل یک پردازش انجام شود، هر Pod ممکنه یک بار جداگانه به DB مراجعه کند.

**Example** در یک پردازش اگر خواندن DB دویست میلی‌ثانیه طول بکشد، همهٔ تقاضاهای هم‌زمان همان Promise رو می‌گیرن. در تست فقط یک فراخوانی load انتظار می‌رود.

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

> نه. با ده Pod هنوز تا ده بازسازی مستقل ممکنه.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1051 Stale-While-Revalidate چطور عمل می‌کند؟

## 1051. Stampede control — How does stale-while-revalidate work?

Stale-While-Revalidate چطور عمل می‌کند؟

> دادهٔ قبلی رو در بازهٔ مجاز می‌دم و یک بار در پس‌زمینه تازه می‌کنم.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1050 آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟

## 1052. Stampede control — What is early refresh?

Early Refresh چیست؟

> کلید داغ رو قبل از پایان اعتبار با فاصلهٔ کنترل‌شده بازسازی می‌کنم.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1051 Stale-While-Revalidate چطور عمل می‌کند؟

## 1053. Stampede control — What should waiters do on timeout?

درخواست‌های منتظر بازسازی کش هنگام Timeout چه کار کنند؟

> با مهلت محدود مقدار کهنهٔ مجاز یا خطای قابل تکرار می‌دم تا همه به DB نریزند.

**Follow-up questions** #1049 Singleflight چه کاری انجام می‌دهد؟ · #1052 Early Refresh چیست؟

## 1054. Negative caching — What is a negative entry?

**Scenario** شناسهٔ کالای حذف‌شده هزار بار در دقیقه درخواست می‌شه.

Negative Cache Entry چیست؟

> پاسخ مشخص نبود منبع رو با عمر کوتاه ذخیره می‌کنم.

**Follow-up questions** #1055 چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1055. Negative caching — Why distinguish missing from unavailable?

چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟

> timeout مبدأ دلیل نبود کالا نیست و نباید به عنوان 404 پایدار شود.

**Follow-up questions** #1054 Negative Cache Entry چیست؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1056. Negative caching — What if the product is created later?

اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

> هنگام ایجاد، کلید منفی همان شناسه رو باطل می‌کنم.

**Follow-up questions** #1055 چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟ · #1057 Bloom Filter چطور به Negative Caching کمک می‌کند؟

## 1057. Negative caching — How does a Bloom filter help?

Bloom Filter چطور به Negative Caching کمک می‌کند؟

> پاسخ منفی در فیلتر کامل و به‌روز نبود رو نشان می‌ده. پاسخ مثبت ممکنه کاذب باشه.

**Follow-up questions** #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟ · #1058 چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

## 1058. Negative caching — Why protect against random miss traffic?

چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

> شناسه‌های بی‌پایان خود کش منفی رو پر می‌کنن. اعتبارسنجی، سقف اندازه و سهمیه لازم‌اند.

**Follow-up questions** #1057 Bloom Filter چطور به Negative Caching کمک می‌کند؟ · #1056 اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟

## 1059. Redis strings — Why prefer INCR to GET plus SET?

**Scenario** شمار بازدید صفحه و یک پرچم کوتاه‌عمر برای شروع کار لازم است.

چرا INCR بهتر از GET و بعد SET است؟

> افزایش در یک عملیات اتمیک انجام و تغییر موازی گم نمی‌شه.

**Follow-up questions** #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟ · #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

## 1060. Redis strings — What does SET NX do?

گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

> فقط در نبود کلید مقدار رو ثبت می‌کنه.

**Follow-up questions** #1059 چرا INCR بهتر از GET و بعد SET است؟ · #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

## 1061. Redis strings — How do you create a key with a TTL atomically?

چطور کلید دارای TTL را اتمیک بسازیم؟

> در همان SET زمان EX یا PX می‌دم تا میان ثبت و انقضا شکاف نباشه.

**Follow-up questions** #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟ · #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

## 1062. Redis strings — What happens to TTL on ordinary SET overwrite?

هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟

> به‌طور معمول زمان انقضای قبلی حذف می‌شه مگر حفظ یا زمان تازه صریحاً تعیین شود.

**Follow-up questions** #1061 چطور کلید دارای TTL را اتمیک بسازیم؟ · #1060 گزینه NX در SET ردیس چه کاری انجام می‌دهد؟

## 1063. Redis strings — When is MGET useful?

چه زمانی MGET مفید است؟

> اگر جزئیات چند کلید مستقل رو با هم لازم دارم با MGET آن‌ها رو در یک رفت‌وبرگشت می‌گیرم. در Redis Cluster فرمان چندکلیدی باید محدودیت slot رو رعایت کند.

**Follow-up questions** #1062 هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟ · #1061 چطور کلید دارای TTL را اتمیک بسازیم؟

## 1064. Redis collections — When should you use a hash?

**Scenario** برای سبد، برچسب یکتا، رتبه‌بندی و فهرست اخیر باید ساختار مناسب انتخاب شود.

چه زمانی از Hash در Redis استفاده کنیم؟

> در سبد خرید، شناسهٔ کالا رو فیلد Hash و تعداد رو مقدارش می‌ذارم. برای اضافه کردن یک قلم لازم نیست کل سبد رو بخوانم و دوباره بنویسم.

**Follow-up questions** #1065 Redis Set چه کاربردی دارد؟ · #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟

## 1065. Redis collections — Why use a set?

Redis Set چه کاربردی دارد؟

> اگر عضویت تکراری معنا نداشته باشه Set مناسبه. مثلاً با گرفتن اشتراک دو Set می‌شه اعضای مشترک دو گروه رو پیدا کرد.

**Follow-up questions** #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟ · #1064 چه زمانی از Hash در Redis استفاده کنیم؟

## 1066. Redis collections — When does a sorted set fit?

Sorted Set برای چه نوع داده‌ای مناسب است؟

> در جدول امتیازات، شناسهٔ بازیکن عضو Sorted Set و امتیازش score است. هم رتبه رو می‌تونم بگیرم هم ده نفر اول رو.

**Follow-up questions** #1065 Redis Set چه کاربردی دارد؟ · #1067 چرا اندازه Redis List را محدود کنیم؟

## 1067. Redis collections — Why cap a list?

چرا اندازه Redis List را محدود کنیم؟

> فهرست فعالیت اخیر بدون حد حافظه رو پر می‌کنه. فقط آخرین تعداد لازم رو نگه می‌دارم.

**Follow-up questions** #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟ · #1068 HyperLogLog چه کاربردی دارد؟

## 1068. Redis collections — What is HyperLogLog good for?

HyperLogLog چه کاربردی دارد؟

> تخمین تعداد مقادیر متمایز با حافظهٔ کم، وقتی فهرست دقیق اعضا لازم نیست.

**Follow-up questions** #1067 چرا اندازه Redis List را محدود کنیم؟ · #1066 Sorted Set برای چه نوع داده‌ای مناسب است؟

## 1069. Leaderboard — How do you increment a score?

**Scenario** بازیکن A امتیاز ۸۰ و B امتیاز ۹۰ دارد و A بیست امتیاز می‌گیره.

چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟

> با ZINCRBY امتیاز عضو رو اتمیک تغییر می‌دم.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1070. Leaderboard — How do you get the highest scores?

چطور بالاترین امتیازها را در Leaderboard بگیریم؟

> با ZRANGE و REV از رتبهٔ صفر شروع می‌کنم.

```text
ZRANGE board 0 9 REV WITHSCORES
```

**Follow-up questions** #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟ · #1069 چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟

## 1071. Leaderboard — How do you return a player's rank?

چطور رتبه یک بازیکن را برگردانیم؟

> ZREVRANK از صفر شروع می‌شه، برای نمایش انسانی یک واحد اضافه می‌کنم.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟

## 1072. Leaderboard — How are equal scores handled?

در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟

> Redis ترتیب اعضا رو در تساوی با مقایسهٔ بایتی تعیین می‌کنه. قانون مسابقه رو جدا تعریف می‌کنم.

**Follow-up questions** #1070 چطور بالاترین امتیازها را در Leaderboard بگیریم؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1073. Leaderboard — How do you avoid scoring a replay twice?

چطور از ثبت دوباره امتیاز یک بازی جلوگیری کنیم؟

> شناسهٔ نتیجهٔ بازی رو همراه تغییر امتیاز در مرز اتمیک کنترل می‌کنم.

**Follow-up questions** #1072 در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟ · #1071 چطور رتبه یک بازیکن را برگردانیم؟

## 1074. Pipelining — What does pipelining reduce?

**Scenario** برنامه برای هر درخواست صد فرمان مستقل به Redis با فاصلهٔ شبکهٔ ۲ms می‌فرستد.

Pipelining در Redis چه هزینه‌ای را کم می‌کند؟

> تعداد انتظارهای جدا برای رفت‌وبرگشت شبکه رو با ارسال پشت سر هم کم می‌کنه.

**Follow-up questions** #1075 آیا Pipeline اتمیک است؟ · #1076 چرا اندازه Pipeline را محدود کنیم؟

## 1075. Pipelining — Does a pipeline provide atomicity?

آیا Pipeline اتمیک است؟

> نه. برای اجرای گروه بدون تداخل از تراکنش یا عملیات واحد استفاده می‌کنم.

**Follow-up questions** #1076 چرا اندازه Pipeline را محدود کنیم؟ · #1074 Pipelining در Redis چه هزینه‌ای را کم می‌کند؟

## 1076. Pipelining — Why bound pipeline size?

چرا اندازه Pipeline را محدود کنیم؟

> درخواست و پاسخ‌های معوق می‌تونن حافظه و تأخیر سایر کاربران رو بالا ببرند.

**Follow-up questions** #1075 آیا Pipeline اتمیک است؟ · #1077 آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟

## 1077. Pipelining — Can pipelining solve dependent reads?

آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟

> اگر دستور بعد به نتیجهٔ قبلی نیاز دارد باید منطق رو بازطراحی یا نزدیک داده اجرا کنم.

**Follow-up questions** #1076 چرا اندازه Pipeline را محدود کنیم؟ · #1078 اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟

## 1078. Pipelining — How do you handle partial failure?

اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟

> پاسخ هر فرمان و امکان اثر قبلی رو بررسی می‌کنم و کل دستهٔ غیرتکرارپذیر رو دوباره نمی‌فرستم.

**Follow-up questions** #1077 آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟ · #1076 چرا اندازه Pipeline را محدود کنیم؟

## 1079. Redis transactions — What does MULTI do?

**Scenario** دو درخواست به طور هم‌زمان ظرفیت باقیماندهٔ کد تخفیف رو می‌خوانند.

دستور MULTI در Redis چه کاری انجام می‌دهد؟

> بعد از MULTI، Redis فرمان‌ها رو برای EXEC نگه می‌دارد. موقع اجرا فرمان کاربر دیگری وسط این مجموعه قرار نمی‌گیره. اگر تصمیم به مقداری بستگی دارد که قبلاً خوانده‌ام، باید تغییر آن مقدار رو با WATCH هم کنترل کنم.

**Example** اگر هر دو عدد یک رو خوانده باشن، MULTI به‌تنهایی تصمیم قبلی رو معتبر نمی‌کنه. با WATCH پیش از خواندن، تغییر توسط رقیب باعث لغو EXEC می‌شه و باید شرط رو دوباره سنجید.

**Follow-up questions** #1080 WATCH در تراکنش Redis چه کاربردی دارد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1080. Redis transactions — What does WATCH provide?

WATCH در تراکنش Redis چه کاربردی دارد؟

> اگر کلید زیر نظر پیش از EXEC تغییر کند اجرای مشروط لغو می‌شه.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1081. Redis transactions — How do you handle an aborted EXEC?

اگر EXEC لغو شد چه کنیم؟

> مقدار جدید رو می‌خوانم و با سقف تلاش شرط کسب‌وکار رو دوباره می‌سنجم.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1080 WATCH در تراکنش Redis چه کاربردی دارد؟

## 1082. Redis transactions — Does Redis roll back runtime command errors?

آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟

> نه. خطای زمان اجرای یک فرمان لزوماً اثر فرمان‌های موفق رو برنمی‌گرداند.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1081 اگر EXEC لغو شد چه کنیم؟

## 1083. Redis transactions — When is a short Lua script appropriate?

چه زمانی اسکریپت کوتاه Lua مناسب است؟

> اگر باید چند مقدار رو روی همان گره بخوانم و بر اساس آن‌ها تصمیم بگیرم، یک اسکریپت کوتاه Lua کار رو اتمیک انجام می‌ده. اسکریپت طولانی اجرای بقیهٔ فرمان‌ها رو عقب می‌اندازد.

**Follow-up questions** #1079 دستور MULTI در Redis چه کاری انجام می‌دهد؟ · #1082 آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟

## 1084. Lease safety — Why store an owner token?

**Scenario** کار ۱۲ ثانیه طول کشیده ولی مهلت قفل در ثانیهٔ دهم تمام شده است.

چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟

> تا کارگر قدیمی قفل کارگر جدید رو متعلق به خود نداند.

**Follow-up questions** #1085 چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1085. Lease safety — Why is GET followed by DEL unsafe?

چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟

> مالکیت بین دو فرمان می‌تونه عوض شود. مقایسه و حذف رو اتمیک می‌کنم.

**Follow-up questions** #1084 چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1086. Lease safety — Why does a lease need expiration?

چرا Lease باید Expiration داشته باشد؟

> در صورت مرگ مالک، دیگران پس از مهلت امکان پیشرفت دارند.

**Follow-up questions** #1085 چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟ · #1087 آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟

## 1087. Lease safety — Can renewal alone guarantee correctness?

آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟

> نه. توقف طولانی ممکنه مالکیت رو از بین ببرد. مقصد باید نسخهٔ معتبر رو کنترل کند.

**Follow-up questions** #1086 چرا Lease باید Expiration داشته باشد؟ · #1088 چه چیزی از تغییر حساس مالی محافظت می‌کند؟

## 1088. Lease safety — What protects a critical financial update?

چه چیزی از تغییر حساس مالی محافظت می‌کند؟

> Unique Constraint و تراکنش پایگاه مرجع، حتی هنگام شکست هماهنگی کش.

**Follow-up questions** #1087 آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟ · #1086 چرا Lease باید Expiration داشته باشد؟

## 1089. Redis persistence — What is RDB?

**Scenario** پس از restart، شمارنده‌های موقت قابل بازسازی‌اند ولی سوابق کار نباید بی‌دلیل از بین بروند.

RDB در Redis چیست؟

> تصویر نقطه‌ای از مجموعهٔ داده که تغییرات بعد از آخرین تصویر ممکنه در خرابی از دست بروند.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1090. Redis persistence — What is AOF?

AOF در Redis چیست؟

> لاگ عملیات نوشتن که برای بازسازی وضعیت بازپخش می‌شه.

**Follow-up questions** #1092 چرا AOF را Rewrite می‌کنیم؟ · #1089 RDB در Redis چیست؟

## 1091. Redis persistence — What does fsync policy trade off?

سیاست fsync چه توازنی ایجاد می‌کند؟

> دفعات بیشتر همگام‌سازی ریسک از دست رفتن داده رو با هزینهٔ I/O و تأخیر کمتر می‌کنه.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1092 چرا AOF را Rewrite می‌کنیم؟

## 1092. Redis persistence — Why rewrite AOF?

چرا AOF را Rewrite می‌کنیم؟

> اگر یک شمارنده هزار بار زیاد شده باشه برای بازسازی وضعیت فعلی لازم نیست همیشه آن هزار فرمان رو از اول اجرا کنیم. بازنویسی AOF نمایش کوتاه‌تری از وضعیت می‌سازد.

**Follow-up questions** #1090 AOF در Redis چیست؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1093. Redis persistence — When can persistence be disabled?

چه زمانی Persistence را غیرفعال کنیم؟

> اگر تمام داده از منبع دیگری برمی‌گردد و زیرساخت شروع با کش خالی رو تحمل می‌کنه، می‌شه از ماندگار کردن آن صرف‌نظر کرد.

**Follow-up questions** #1092 چرا AOF را Rewrite می‌کنیم؟ · #1091 سیاست fsync چه توازنی ایجاد می‌کند؟

## 1094. Redis high availability — What does Sentinel manage?

**Scenario** یک primary و دو replica برای نشست کاربران در نظر گرفته شده است.

Redis Sentinel چه چیزی را مدیریت می‌کند؟

> پایش و هماهنگی ارتقای کپی در خرابی primary برای آرایش غیرکلاستری.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1095. Redis high availability — Does Sentinel shard keys?

آیا Sentinel کلیدها را Shard می‌کند؟

> Sentinel مسئول پیدا کردن primary سالم و هماهنگی failover است. اگر هدف تقسیم کلیدها بین چند primary باشه، Redis Cluster رو بررسی می‌کنم.

**Example** اگر داده در حافظهٔ یک میزبان جا نمی‌شه، افزودن Sentinel مشکل ظرفیت رو حل نمی‌کنه. تقسیم داده بین primaryها و افزونگی هرکدام لازم است.

**Follow-up questions** #1094 Redis Sentinel چه چیزی را مدیریت می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1096. Redis high availability — Can a replica return stale data?

آیا Replica می‌تواند داده قدیمی برگرداند؟

> بله. تکثیر معمول ناهم‌زمان است و رسیدن آخرین نوشتن رو نباید فرض کرد.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1097 Client هنگام تغییر Primary چه کاری انجام دهد؟

## 1097. Redis high availability — How should clients handle a primary change?

Client هنگام تغییر Primary چه کاری انجام دهد؟

> از client آگاه به توپولوژی با کشف دوباره و تلاش محدود استفاده می‌کنم.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1096 آیا Replica می‌تواند داده قدیمی برگرداند؟

## 1098. Redis high availability — Why can an acknowledged key disappear?

چرا ممکن است کلیدی که نوشتنش تأیید شده ناپدید شود؟

> اگر گره اصلی قبل از تکثیر تغییر از دست برود، کپی ارتقایافته ممکنه آن رو نداشته باشه.

**Follow-up questions** #1095 آیا Sentinel کلیدها را Shard می‌کند؟ · #1097 Client هنگام تغییر Primary چه کاری انجام دهد؟

## 1099. Redis Cluster — What is a hash slot?

**Scenario** سبد و شناسهٔ نسخهٔ هر مشتری باید در یک عملیات چندکلیدی تغییر کنند.

Hash Slot در Redis Cluster چیست؟

> فضای کلید به ۱۶۳۸۴ بخش منطقی تقسیم می‌شه و هر بخش مالک دارد.

**Follow-up questions** #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟ · #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟

## 1100. Redis Cluster — What does CROSSSLOT mean?

خطای CROSSSLOT چه معنی دارد؟

> کلیدهای فرمان چندکلیدی لازم روی یک slot مشترک نیستن.

**Follow-up questions** #1099 Hash Slot در Redis Cluster چیست؟ · #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟

## 1101. Redis Cluster — How do hash tags help?

Hash Tag در Redis Cluster چه کمکی می‌کند؟

> قسمت مشترک داخل آکولاد مثل cart:{42} و version:{42} کلیدها رو هم‌مکان می‌کنه.

**Follow-up questions** #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟ · #1099 Hash Slot در Redis Cluster چیست؟

## 1102. Redis Cluster — Why avoid one global hash tag?

چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟

> همهٔ داده روی یک slot متمرکز و توان توزیع بار از دست می‌رود.

**Follow-up questions** #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟ · #1099 Hash Slot در Redis Cluster چیست؟

## 1103. Redis Cluster — How do MOVED and ASK differ?

تفاوت MOVED و ASK چیست؟

> با MOVED کلاینت باید نگاشت slot رو به‌روز کند. ASK یعنی برای این درخواست در حین جابه‌جایی موقتاً به مقصد دیگر برو. کتابخانهٔ سازگار با Cluster این تفاوت رو مدیریت می‌کنه.

**Follow-up questions** #1102 چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟ · #1101 Hash Tag در Redis Cluster چه کمکی می‌کند؟

## 1104. Eviction policy — How does allkeys-lru choose candidates?

**Scenario** حافظهٔ Redis به سقف رسیده و برخی کلیدها TTL ندارند.

allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟

> در allkeys-lru تمام کلیدها، حتی کلید بدون TTL، نامزد حذف هستن. Redis به‌صورت تقریبی سراغ کلیدی می‌رود که مدت بیشتری از آخرین استفاده‌اش گذشته است.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1105. Eviction policy — How does volatile-lru differ?

تفاوت volatile-lru و allkeys-lru چیست؟

> فقط کلیدهای دارای انقضا نامزد حذف‌اند.

**Follow-up questions** #1104 allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1106. Eviction policy — What does noeviction do?

سیاست noeviction چه کاری انجام می‌دهد؟

> در سقف حافظه، فرمان‌های نیازمند رشد ممکنه خطا بدهند و برنامه باید آن رو مدیریت کند.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1107 LFU چه زمانی از LRU بهتر است؟

## 1107. Eviction policy — When does LFU beat LRU?

LFU چه زمانی از LRU بهتر است؟

> اگر چند محصول همیشه محبوب‌اند و یک اسکن اتفاقی هزاران کالای دیگر رو فقط یک‌ بار می‌خواند، LFU شانس نگه داشتن اقلام واقعاً پرمصرف رو بالا می‌برد.

**Follow-up questions** #1105 تفاوت volatile-lru و allkeys-lru چیست؟ · #1104 allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟

## 1108. Eviction policy — Why monitor evicted and expired separately?

چرا evicted_keys و expired_keys را جدا پایش کنیم؟

> اگر expired زیاد شده، عمر کلیدها به پایان رسیده است. اگر evicted زیاد شده، حافظه تحت فشار است و Redis قبل از انقضا کلیدها رو بیرون می‌اندازد.

**Follow-up questions** #1107 LFU چه زمانی از LRU بهتر است؟ · #1106 سیاست noeviction چه کاری انجام می‌دهد؟

## 1109. Cache diagnostics — What does SLOWLOG measure?

**Scenario** p99 سرویس زیاد شده است ولی زمان اجرای بیشتر دستورهای Redis پایین است.

دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟

> زمان اجرای فرمان روی سرور، جدا از بیشتر زمان انتقال شبکه و انتظار کلاینت.

**Follow-up questions** #1110 چرا Valueهای حجیم باعث Latency بالا می‌شوند؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1110. Cache diagnostics — Why can large values hurt latency?

چرا Valueهای حجیم باعث Latency بالا می‌شوند؟

> انتقال، تبدیل و نگهداری پاسخ بزرگ منابع مشترک رو اشغال می‌کنه.

**Follow-up questions** #1109 دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1111. Cache diagnostics — Why prefer SCAN over KEYS in a live service?

چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

> پیمایش تدریجی وقفهٔ طولانی یک‌باره رو کم می‌کنه. امکان تکرار در حین تغییر داده وجود دارد.

**Follow-up questions** #1110 چرا Valueهای حجیم باعث Latency بالا می‌شوند؟ · #1112 چطور کندی سمت Client را از کندی Redis جدا کنیم؟

## 1112. Cache diagnostics — How do you isolate client-side delay?

چطور کندی سمت Client را از کندی Redis جدا کنیم؟

> زمان صف client، شبکه، اجرای سرور و تبدیل پاسخ رو جدا اندازه می‌گیرم.

**Follow-up questions** #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟ · #1113 چطور Hot Key را تشخیص دهیم؟

## 1113. Cache diagnostics — How do you identify a hot key?

چطور Hot Key را تشخیص دهیم؟

> توزیع نمونه‌ای دسترسی و بار هر شارد رو بدون ثبت دادهٔ حساس مقایسه می‌کنم.

**Follow-up questions** #1112 چطور کندی سمت Client را از کندی Redis جدا کنیم؟ · #1111 چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟

## 1114. HTTP cache — What does private mean?

**Scenario** صفحهٔ عمومی خبر ده دقیقه معتبر است ولی پاسخ حساب کاربر شخصی است.

دستور private در Cache-Control چه معنی دارد؟

> پاسخ برای کش خصوصی است و نباید در کش مشترک نگهداری شود.

**Follow-up questions** #1115 تفاوت no-store و no-cache چیست؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1115. HTTP cache — no-store or no-cache?

تفاوت no-store و no-cache چیست؟

> با no-store پاسخ نباید ذخیره شود. با no-cache ذخیره مجاز است ولی قبل از استفادهٔ دوباره باید اعتبار پاسخ از سرور پرسیده شود.

**Follow-up questions** #1114 دستور private در Cache-Control چه معنی دارد؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1116. HTTP cache — max-age or s-maxage?

تفاوت max-age و s-maxage چیست؟

> max-age مدت تازگی عادی پاسخ رو مشخص می‌کنه. اگر بخواهم CDN و مرورگر زمان متفاوتی داشته باشن، برای کش مشترک s-maxage می‌ذارم.

**Follow-up questions** #1117 هدر Age چه چیزی را نشان می‌دهد؟ · #1115 تفاوت no-store و no-cache چیست؟

## 1117. HTTP cache — What does Age indicate?

هدر Age چه چیزی را نشان می‌دهد؟

> برآورد زمان سپری‌شده از تولید یا اعتبارسنجی پاسخ در زنجیرهٔ کش، بر حسب ثانیه.

**Follow-up questions** #1116 تفاوت max-age و s-maxage چیست؟ · #1118 stale-if-error چه کاری انجام می‌دهد؟

## 1118. HTTP cache — What does stale-if-error allow?

stale-if-error چه کاری انجام می‌دهد؟

> در خطای مجاز مبدأ، تا سقف تعیین‌شده استفاده از پاسخ قبلی رو در کش پشتیبان ممکن می‌کنه.

**Follow-up questions** #1117 هدر Age چه چیزی را نشان می‌دهد؟ · #1116 تفاوت max-age و s-maxage چیست؟

## 1119. Two-level caching — Why add an L1 cache?

**Scenario** هر Pod یک کش حافظه‌ای دارد و Redis منبع لایهٔ دوم است.

چرا یک کش L1 جلوی Redis اضافه کنیم؟

> برای کلید داغ، رفت‌وبرگشت شبکه و فشار مشترک رو کاهش می‌ده.

**Follow-up questions** #1123 چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟ · #1120 چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟

## 1120. Two-level caching — How do you invalidate all L1 copies?

چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟

> اعلان نسخه یا حذف رو به Podها می‌فرستم و عمر محلی کوتاه برای اعلان ازدست‌رفته می‌ذارم.

**Follow-up questions** #1119 چرا یک کش L1 جلوی Redis اضافه کنیم؟ · #1121 TTL لایه اول چه نسبتی با L2 داشته باشد؟

## 1121. Two-level caching — How should L1 TTL relate to L2?

TTL لایه اول چه نسبتی با L2 داشته باشد؟

> اعتبار محلی رو از زمان باقیماندهٔ داده و حد کهنگی مصرف‌کننده بیشتر نمی‌ذارم.

**Follow-up questions** #1120 چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟ · #1122 اگر Redis قطع شود چه می‌کنیم؟

## 1122. Two-level caching — What happens if Redis goes down?

اگر Redis قطع شود چه می‌کنیم؟

> با سهمیهٔ محدود به مبدأ می‌روم و برای دادهٔ مجاز نسخهٔ قدیمی محلی رو موقتاً ارائه می‌کنم.

**Follow-up questions** #1121 TTL لایه اول چه نسبتی با L2 داشته باشد؟ · #1123 چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟

## 1123. Two-level caching — How do you prevent cache recovery overload?

چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟

> گرم‌سازی و بازگشت ترافیک رو تدریجی با سقف درخواست هم‌زمان انجام می‌دم.

**Follow-up questions** #1119 چرا یک کش L1 جلوی Redis اضافه کنیم؟ · #1122 اگر Redis قطع شود چه می‌کنیم؟

---

برای مطالعهٔ بیشتر · [Redis](https://redis.io/docs/latest/develop/use/keyspace/) · [Cache Aside](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside) · [Redis transactions](https://redis.io/docs/latest/develop/using-commands/transactions/)

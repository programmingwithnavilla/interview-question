# Node.js Performance

## 134. Where do you start when a Node.js API slows down? ★

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

> اول با یک درخواست کند شروع می‌کنم و روی trace می‌بینم وقت کجا رفته. مثلاً ممکنه SQL فقط ۳۰ms طول کشیده باشه ولی سرویس ۷۰۰ms منتظر اتصال مانده باشه. در آن حالت قبل از تغییر Index سراغ pool و تراکنش‌های طولانی می‌روم.

اگر در پاسخ ۹۰۰ms فقط ۳۰ms SQL اجرا شده و ۷۰۰ms انتظار اتصال داریم، ابتدا تراکنش طولانی و اندازهٔ pool رو بررسی می‌کنم. بعد از تغییر همان بار رو تکرار و p95 و نرخ خطا رو مقایسه می‌کنم.

**Follow-up questions** #1224 چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟ · #1225 CPU Profile چه اطلاعاتی ثبت می‌کند؟

**کلیدواژه‌ها** performance bottleneck profiling latency p95 p99 event loop lag cpu bound کندی پرفورمنس

## 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

> Worker Thread برای اجرای محاسبهٔ JS روی thread جداست. Cluster چند پردازش Node با حافظهٔ مستقل راه می‌اندازد. libuv هم برای بعضی کارهای داخلی مثل خواندن فایل و فشرده‌سازی pool دارد. هر درخواست شبکه لزوماً یک thread اشغال نمی‌کنه.

برای پردازش تصویر CPU‌بر از pool کارگر استفاده می‌کنم. فراخوانی شبکهٔ async معمولاً Worker نمی‌خواد. افزایش تعداد process روی هر Pod ممکنه تعداد اتصال DB رو چند برابر کند.

**Follow-up questions** #1239 چرا از Worker Pool استفاده کنیم؟ · #1240 تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

**کلیدواژه‌ها** multi thread process thread pool nodejs تک نخی کلاستر

## 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

> فایل رو کامل در حافظه نمی‌ریزم. با stream تکه‌تکه می‌خوانم و با pipeline به پاسخ وصل می‌کنم. اگر دانلود کاربر کند باشه، backpressure سرعت خواندن رو پایین می‌آورد تا داده پشت سر هم در حافظه جمع نشود.

در نوشتن دستی، وقتی write مقدار false داد تا drain صبر می‌کنم. خواندن کل فایل در حافظه با ده دانلود هم‌زمان خطر OOM دارد.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**Follow-up questions** #1254 پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟ · #1255 در Object Mode چه چیزی در Stream تغییر می‌کند؟

**کلیدواژه‌ها** stream pipeline backpressure drain buffer استریم فشار برگشتی

## 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

> اگر ابتدای تابع async یک محاسبهٔ دوثانیه‌ای داشته باشم، همان دو ثانیه بقیهٔ درخواست‌ها معطل می‌مونن. async فقط نحوهٔ برگشت نتیجه رو به Promise تبدیل می‌کنه. برای محاسبهٔ سنگین باید کار رو تقسیم کرد یا به worker سپرد.

JSON.parse روی ورودی عظیم داخل async همچنان مسدودکننده است. محدودیت اندازه، parser جریانی یا worker رو با اندازه‌گیری انتخاب می‌کنم.

**Follow-up questions** #1229 Event Loop Delay چیست؟ · #1230 Event Loop Utilization چیست؟

**کلیدواژه‌ها** blocking cpu async await event loop node

## 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

> اگر p99 برابر ۸۰۰ms باشه، تقریباً ۹۹ درصد درخواست‌ها حداکثر در همین مدت جواب گرفته‌اند. میانگین به‌تنهایی نمی‌گوید کندترین کاربران چقدر معطل شده‌اند. throughput هم تعداد کارهایی است که در یک بازه واقعاً تمام شده‌اند.

در ۱۰۰هزار درخواست، کندترین یک درصد حدود هزار تجربه است. برای Memory Leak تست طولانی، برای سقف ظرفیت تست فشار و برای بار عادی تست بار نماینده می‌گیرم.

**Follow-up questions** #1220 آیا می‌توان p99 چند Pod را میانگین گرفت؟ · #1221 چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

**کلیدواژه‌ها** percentile benchmark load stress soak test ریسپانس تایم

## 1219. Latency analysis — Why measure percentiles by endpoint?

**Scenario** میانگین پاسخ ۸۰ms است ولی ۲٪ کاربران بیش از ۳ ثانیه منتظرند.

چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟

> ترافیک سبک یک مسیر پرتعداد می‌تونه کندی مسیر حیاتی رو در آمار کل پنهان کند.

**Follow-up questions** #1222 چرا Latency را از سمت Client هم اندازه بگیریم؟ · #1220 آیا می‌توان p99 چند Pod را میانگین گرفت؟

## 1220. Latency analysis — Can you average p99 across pods?

آیا می‌توان p99 چند Pod را میانگین گرفت؟

> نه. توزیع یا histogram قابل تجمیع رو ترکیب و سپس صدک رو محاسبه می‌کنم.

**Follow-up questions** #1219 چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟ · #1221 چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

## 1221. Latency analysis — How do you isolate queue time?

چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

> از زمان ورود تا شروع واقعی پردازش رو جدا از زمان اجرای handler ثبت می‌کنم.

**Follow-up questions** #1220 آیا می‌توان p99 چند Pod را میانگین گرفت؟ · #1222 چرا Latency را از سمت Client هم اندازه بگیریم؟

## 1222. Latency analysis — Why measure client latency?

چرا Latency را از سمت Client هم اندازه بگیریم؟

> تأخیر اتصال، شبکه و انتقال بدنه در زمان handler سرور دیده نمی‌شه.

**Follow-up questions** #1219 چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟ · #1221 چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

## 1223. Latency analysis — Which errors belong in a latency report?

کدام خطاها باید در گزارش Latency لحاظ شوند؟

> timeout و درخواست ناموفق رو جداگانه گزارش می‌کنم تا حذف کندترین موارد آمار رو خوش‌بینانه نکند.

**Follow-up questions** #1222 چرا Latency را از سمت Client هم اندازه بگیریم؟ · #1221 چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

## 1224. Node profiling — Why can one core limit a Node service?

**Scenario** یک هسته کاملاً اشباع است ولی ماشین هشت‌هسته‌ای فقط حدود ۱۲٪ مصرف نشان می‌ده.

چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟

> اجرای JS هر isolate روی thread اصلی خودش انجام می‌شه و یک تابع سنگین همان مسیر رو اشباع می‌کنه.

**Follow-up questions** #1225 CPU Profile چه اطلاعاتی ثبت می‌کند؟ · #1226 عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟

## 1225. Node profiling — What does a CPU profile capture?

CPU Profile چه اطلاعاتی ثبت می‌کند؟

> نمونه‌هایی از پشتهٔ اجرای فعال برای پیدا کردن توابع پرمصرف.

**Follow-up questions** #1228 چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟ · #1224 چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟

## 1226. Node profiling — What does flame graph width represent?

عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟

> سهم نمونه‌های مشاهده‌شده در یک مسیر پشته، نه لزوماً مدت یک فراخوانی منفرد.

**Follow-up questions** #1225 CPU Profile چه اطلاعاتی ثبت می‌کند؟ · #1227 تفاوت Self Time و Total Time چیست؟

## 1227. Node profiling — Self time or total time?

تفاوت Self Time و Total Time چیست؟

> اگر تابع گزارش ۲۰۰ms زمان ببرد و ۱۸۰ms آن در تابع فرزند صرف شود، total time برابر ۲۰۰ و self time فقط ۲۰ms است.

**Follow-up questions** #1226 عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟ · #1228 چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟

## 1228. Node profiling — How do you validate a CPU optimization?

چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟

> با همان داده و نرخ بار، زمان CPU به ازای درخواست، توان و p99 رو قبل و بعد مقایسه می‌کنم.

**Follow-up questions** #1225 CPU Profile چه اطلاعاتی ثبت می‌کند؟ · #1227 تفاوت Self Time و Total Time چیست؟

## 1229. Event loop metrics — What is event loop delay?

**Scenario** در یک Pod هنگام سریال‌سازی گزارش، درخواست سلامت هم دیر جواب می‌گیره.

Event Loop Delay چیست؟

> اگر قرار بود یک timer بعد از ده میلی‌ثانیه اجرا شود ولی حلقهٔ رویداد دیرتر توانسته به آن برسد، این عقب‌افتادگی رو event loop delay می‌نامیم. معمولاً دنبال کار طولانی JS یا وقفهٔ GC می‌گردم.

**Example** اگر زمان اجرای timer ده‌میلی‌ثانیه‌ای ۱۶۰ms طول بکشد، حدود ۱۵۰ms تأخیر مشاهده شده است. برای تشخیص علت این بازه رو با CPU profile تطبیق می‌دم.

**Follow-up questions** #1230 Event Loop Utilization چیست؟ · #1231 چطور مقدار Event Loop Lag را اندازه بگیریم؟

## 1230. Event loop metrics — What is event loop utilization?

Event Loop Utilization چیست؟

> سهم زمان غیر idle حلقه نسبت به کل بازه است و معادل درصد CPU کل ماشین نیست.

**Follow-up questions** #1229 Event Loop Delay چیست؟ · #1231 چطور مقدار Event Loop Lag را اندازه بگیریم؟

## 1231. Event loop metrics — How do you measure loop lag?

چطور مقدار Event Loop Lag را اندازه بگیریم؟

> با monitorEventLoopDelay توزیع رو می‌گیرم و نانوثانیه رو برای نمایش به میلی‌ثانیه تبدیل می‌کنم.

**Follow-up questions** #1232 چرا Garbage Collection ممکن است باعث Lag شود؟ · #1229 Event Loop Delay چیست؟

## 1232. Event loop metrics — Why can GC cause lag?

چرا Garbage Collection ممکن است باعث Lag شود؟

> برخی مرحله‌های Garbage Collection اجرای JS رو موقتاً متوقف می‌کنن.

**Follow-up questions** #1231 چطور مقدار Event Loop Lag را اندازه بگیریم؟ · #1229 Event Loop Delay چیست؟

## 1233. Event loop metrics — How do you reduce long callbacks?

چطور مدت اجرای Callbackهای طولانی را کاهش دهیم؟

> اندازهٔ ورودی و کار یک نوبت رو محدود و محاسبهٔ سنگین رو به worker می‌سپارم.

**Follow-up questions** #1229 Event Loop Delay چیست؟ · #1232 چرا Garbage Collection ممکن است باعث Lag شود؟

## 1234. libuv pool — Which tasks commonly use the pool?

**Scenario** هم‌زمان با پردازش فایل‌های فشرده، خواندن فایل تنظیمات هم کند می‌شه.

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

> در Node خیلی از عملیات فایل، فشرده‌سازی و dns.lookup از pool مشترک libuv استفاده می‌کنن. برای همین گاهی اجرای هم‌زمان چند کار فشرده‌سازی باعث می‌شه خواندن یک فایل کوچک هم دیر تمام شود.

**Example** اگر تمام workerها در حال فشرده‌سازی باشن، خواندن فایل کوچک هم ممکنه در صف بماند. سقف concurrency فشرده‌سازی رو پایین می‌آورم و تأخیر فایل رو دوباره می‌سنجم.

**Follow-up questions** #1238 چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟ · #1235 آیا هر Socket یک Thread اشغال می‌کند؟

## 1235. libuv pool — Does every socket consume a thread?

آیا هر Socket یک Thread اشغال می‌کند؟

> نه. آمادگی بسیاری از سوکت‌ها با امکانات رویدادی سیستم‌عامل گزارش می‌شه.

**Follow-up questions** #1234 کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟ · #1236 چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

## 1236. libuv pool — Why can unrelated APIs compete?

چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

> چند دسته کار بومی ممکنه یک pool محدود رو اشغال کنند.

**Follow-up questions** #1234 کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟ · #1235 آیا هر Socket یک Thread اشغال می‌کند؟

## 1237. libuv pool — When should pool size change?

چه زمانی اندازه Thread Pool را تغییر دهیم؟

> پس از اثبات صف انتظار در pool و وجود ظرفیت واقعی CPU یا I/O تنظیم و دوباره تست می‌کنم.

**Follow-up questions** #1234 کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟ · #1236 چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

## 1238. libuv pool — How do you protect short tasks?

چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟

> هم‌زمانی پردازش حجیم رو محدود یا آن رو در پردازش مستقل اجرا می‌کنم.

**Follow-up questions** #1234 کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟ · #1237 چه زمانی اندازه Thread Pool را تغییر دهیم؟

## 1239. Worker threads — Why use a worker pool?

**Scenario** پردازش هر تصویر ۱۲۰ms محاسبه و فقط ۲ms خواندن داده دارد.

چرا از Worker Pool استفاده کنیم؟

> هزینهٔ ساخت thread رو بین کارها تقسیم و تعداد محاسبات موازی رو محدود می‌کنه.

**Follow-up questions** #1240 تعداد مناسب Worker Threadها را چطور تعیین کنیم؟ · #1241 Structured Clone چه هزینه‌ای دارد؟

## 1240. Worker threads — How many workers should run?

تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

> با توجه به سهم CPU کانتینر، حافظه و نیاز حلقهٔ اصلی تست می‌کنم.

**Follow-up questions** #1239 چرا از Worker Pool استفاده کنیم؟ · #1241 Structured Clone چه هزینه‌ای دارد؟

## 1241. Worker threads — What does structured clone cost?

Structured Clone چه هزینه‌ای دارد؟

> کپی پیام بزرگ زمان و حافظه می‌خواد و می‌تونه سود انتقال کار رو از بین ببرد.

**Follow-up questions** #1240 تعداد مناسب Worker Threadها را چطور تعیین کنیم؟ · #1242 چه زمانی Transfer List کمک می‌کند؟

## 1242. Worker threads — When can a transfer list help?

چه زمانی Transfer List کمک می‌کند؟

> با انتقال مالکیت ArrayBuffer قابل انتقال از کپی کامل جلوگیری می‌شه و فرستنده دیگر مالک قبلی نیست.

**Follow-up questions** #1241 Structured Clone چه هزینه‌ای دارد؟ · #1243 اگر Worker وسط Job متوقف شد چه کنیم؟

## 1243. Worker threads — What if a worker exits mid-job?

اگر Worker وسط Job متوقف شد چه کنیم؟

> نتیجه رو ناموفق یا نامعلوم ثبت، worker رو جایگزین و فقط کار قابل تکرار رو دوباره اجرا می‌کنم.

**Follow-up questions** #1242 چه زمانی Transfer List کمک می‌کند؟ · #1241 Structured Clone چه هزینه‌ای دارد؟

## 1244. Heap diagnostics — Why compare post-GC baselines?

**Scenario** پس از هر دورهٔ ده‌دقیقه‌ای، حافظه از ۳۰۰ به ۴۰۰ و سپس ۵۰۰MB می‌رسد.

چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟

> نوسان تخصیص موقت رو از رشد مقدار واقعاً زنده جدا می‌کنه.

**Follow-up questions** #1247 چطور دو Heap Snapshot را مقایسه کنیم؟ · #1245 تفاوت RSS و heapUsed چیست؟

## 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

> heapUsed اندازهٔ بخش استفاده‌شده از heap JavaScript رو می‌گوید. RSS حافظهٔ مقیم کل پردازش رو نشان می‌ده. ممکنه بافرها زیاد شوند، RSS بالا برود و heapUsed تقریباً ثابت بماند.

**Example** اگر heapUsed نزدیک ۱۰۰MB ثابت بماند ولی RSS رشد کند، قبل از نتیجه‌گیری دربارهٔ نشت اشیای JS، مصرف buffer و حافظهٔ بومی رو مقایسه می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

**Follow-up questions** #1244 چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟ · #1246 Retained Size در تحلیل Heap چیست؟

## 1246. Heap diagnostics — What is retained size?

Retained Size در تحلیل Heap چیست؟

> تخمین حافظه‌ای که با حذف نگهدارنده و نبود مسیر دیگر قابل آزاد شدن است.

**Follow-up questions** #1245 تفاوت RSS و heapUsed چیست؟ · #1247 چطور دو Heap Snapshot را مقایسه کنیم؟

## 1247. Heap diagnostics — How do you compare heap snapshots?

چطور دو Heap Snapshot را مقایسه کنیم؟

> بعد از گرم شدن و تکرار بار یکسان، رشد تعداد اشیا و مسیر ارجاع رو مقایسه می‌کنم.

**Follow-up questions** #1248 چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟ · #1244 چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟

## 1248. Heap diagnostics — Why isolate heap snapshots?

چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟

> گرفتن تصویر می‌تونه پردازش رو متوقف و مصرف حافظه رو موقتاً زیاد کند.

**Follow-up questions** #1247 چطور دو Heap Snapshot را مقایسه کنیم؟ · #1245 تفاوت RSS و heapUsed چیست؟

## 1249. Allocation pressure — What is allocation rate?

**Scenario** هر درخواست چند هزار شیء موقت می‌سازد و دفعات GC بالا رفته است.

Allocation Rate چیست؟

> حجم حافظهٔ تخصیص‌یافته در واحد زمان، حتی اگر بعدها آزاد شود.

**Follow-up questions** #1250 چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟ · #1251 چطور ساخت اشیای موقت را کاهش دهیم؟

## 1250. Allocation pressure — Why can short-lived allocations hurt?

چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟

> تعداد زیاد تخصیص، جمع‌آوری مکرر و مصرف CPU ایجاد می‌کنه.

**Follow-up questions** #1249 Allocation Rate چیست؟ · #1251 چطور ساخت اشیای موقت را کاهش دهیم؟

## 1251. Allocation pressure — How do you reduce object churn?

چطور ساخت اشیای موقت را کاهش دهیم؟

> نگاشت‌های پیاپی، کپی‌های غیرضروری و ستون‌های اضافی رو بعد از profile حذف می‌کنم.

**Follow-up questions** #1250 چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟ · #1252 چرا بی‌دلیل Heap Size را بالا نبریم؟

## 1252. Allocation pressure — Why not increase heap size blindly?

چرا بی‌دلیل Heap Size را بالا نبریم؟

> ریشهٔ نگهداری داده حل نمی‌شه و مصرف کلی یا مدت برخی توقف‌ها بیشتر می‌شه.

**Follow-up questions** #1251 چطور ساخت اشیای موقت را کاهش دهیم؟ · #1253 آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟

## 1253. Allocation pressure — Can a small buffer retain a large allocation?

آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟

> بله. نمای کوچک روی حافظهٔ مشترک ممکنه کل بافر اصلی رو زنده نگه دارد.

**Follow-up questions** #1252 چرا بی‌دلیل Heap Size را بالا نبریم؟ · #1251 چطور ساخت اشیای موقت را کاهش دهیم؟

## 1254. Stream internals — What does highWaterMark control?

**Scenario** خواندن دیسک ۱۰۰MB/s و ارسال به کاربر فقط ۵MB/s سرعت دارد.

پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟

> آستانهٔ درخواست توقف تولید یا پر کردن بافر است و سقف سخت کل حافظه نیست.

**Follow-up questions** #1255 در Object Mode چه چیزی در Stream تغییر می‌کند؟ · #1256 اگر stream.write مقدار false برگرداند یعنی چه؟

## 1255. Stream internals — What changes in object mode?

در Object Mode چه چیزی در Stream تغییر می‌کند؟

> آستانه بر حسب تعداد شیء است و اندازهٔ بایتی هر شیء می‌تونه متفاوت باشه.

**Follow-up questions** #1254 پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟ · #1256 اگر stream.write مقدار false برگرداند یعنی چه؟

## 1256. Stream internals — What does write returning false mean?

اگر stream.write مقدار false برگرداند یعنی چه؟

> قطعه پذیرفته شده ولی تولیدکننده باید برای drain صبر کند، بدون ارسال مجدد همان قطعه.

**Follow-up questions** #1255 در Object Mode چه چیزی در Stream تغییر می‌کند؟ · #1257 چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟

## 1257. Stream internals — Why use pipeline instead of manual piping?

چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟

> انتشار خطا و پاک‌سازی جریان‌های متصل رو یکپارچه‌تر مدیریت می‌کنه.

**Follow-up questions** #1256 اگر stream.write مقدار false برگرداند یعنی چه؟ · #1258 چطور بعد از قطع اتصال Client پردازش را متوقف کنیم؟

## 1258. Stream internals — How do you stop work after disconnect?

چطور بعد از قطع اتصال Client پردازش را متوقف کنیم؟

> رویداد قطع رو به لغو pipeline و بستن منبع فایل یا cursor وصل می‌کنم.

**Follow-up questions** #1257 چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟ · #1256 اگر stream.write مقدار false برگرداند یعنی چه؟

## 1259. Serialization — Why can JSON.stringify block requests?

**Scenario** API فقط ۲۰ فیلد نشان می‌ده ولی graph کامل Entity رو بارگذاری می‌کنه.

چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟

> تبدیل شیء بزرگ در JS به‌صورت هم‌زمان روی thread اصلی انجام می‌شه.

**Follow-up questions** #1261 چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟ · #1260 چطور هزینه Serialization داده را کاهش دهیم؟

## 1260. Serialization — How do you reduce serialization cost?

چطور هزینه Serialization داده را کاهش دهیم؟

> projection در Query و DTO کم‌حجم می‌سازم تا دادهٔ غیرضروری اصلاً وارد پردازش نشود.

**Follow-up questions** #1259 چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟ · #1261 چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

## 1261. Serialization — Why stream large JSON as NDJSON?

چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

> هر رکورد مستقل پردازش می‌شه و لازم نیست کل آرایه پیش از ارسال ساخته شود.

**Follow-up questions** #1259 چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟ · #1260 چطور هزینه Serialization داده را کاهش دهیم؟

## 1262. Serialization — How do you handle accidental circular data?

با داده دارای Circular Reference ناخواسته چه کنیم؟

> رابطه‌های برگشتی رو از مدل خروجی حذف و شناسهٔ مرجع رو جایگزین می‌کنم.

**Follow-up questions** #1261 چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟ · #1263 چطور اثر کاهش Payload را اندازه بگیریم؟

## 1263. Serialization — How do you measure payload improvement?

چطور اثر کاهش Payload را اندازه بگیریم؟

> بایت پیش و پس از فشرده‌سازی، زمان تبدیل و زمان تا آخرین بایت رو مقایسه می‌کنم.

**Follow-up questions** #1262 با داده دارای Circular Reference ناخواسته چه کنیم؟ · #1261 چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

## 1264. HTTP connection reuse — Why reuse TCP connections?

**Scenario** هر درخواست خرید به سه API داخلی ثابت متصل می‌شه.

چرا از اتصال TCP دوباره استفاده می‌کنیم؟

> از هزینهٔ اتصال و مذاکرهٔ مجدد TLS برای هر فراخوانی کم می‌کنه.

**Follow-up questions** #1265 چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟ · #1266 چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

## 1265. HTTP connection reuse — How do you bound sockets per origin?

چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟

> در client یا dispatcher برای هر مقصد سقف اتصال و زمان انتظار تعیین می‌کنم.

**Follow-up questions** #1264 چرا از اتصال TCP دوباره استفاده می‌کنیم؟ · #1266 چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

## 1266. HTTP connection reuse — What causes a stale keep-alive socket?

چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

> ممکنه واسطه اتصال بیکار رو پیش از استفادهٔ بعدی کلاینت بسته باشه.

**Follow-up questions** #1265 چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟ · #1267 چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟

## 1267. HTTP connection reuse — Why consume or cancel response bodies?

چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟

> اتصال و بافر برای استفادهٔ بعدی آزاد می‌شن و pool معطل نمی‌مونه.

**Follow-up questions** #1266 چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟ · #1268 تفاوت Connection Timeout و Deadline کل درخواست چیست؟

## 1268. HTTP connection reuse — Connect timeout or total deadline?

تفاوت Connection Timeout و Deadline کل درخواست چیست؟

> connect timeout فقط برای برقراری اتصال فرصت می‌ده. deadline کل درخواست باید دریافت پاسخ رو هم پوشش بدهد، چون ممکنه اتصال سریع باشه ولی پاسخ هیچ‌وقت نرسد.

**Follow-up questions** #1267 چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟ · #1266 چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

## 1269. Database bottlenecks — What is the first pool metric to inspect?

**Scenario** زمان SQL پنج میلی‌ثانیه است ولی دریافت connection گاهی یک ثانیه طول می‌کشد.

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

> قبل از تغییر SQL می‌بینم چند درخواست منتظر اتصال‌اند و هر کدام چقدر در صف مانده‌اند. اگر pool پر باشه، بعد دنبال این می‌گردم که کدام مسیر اتصال رو بیشتر از حد لازم نگه داشته است.

**Example** اگر هر ۲۰ اتصال مشغول و ۴۰ درخواست منتظر باشن، ابتدا اتصال‌های آزاد‌نشده و تراکنش‌های طولانی رو پیدا می‌کنم. سریع‌تر کردن SQL پنج‌میلی‌ثانیه‌ای به تنهایی انتظار یک‌ثانیه‌ای رو رفع نمی‌کنه.

**Follow-up questions** #1270 چطور Connection آزاد نشده را پیدا کنیم؟ · #1271 چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

## 1270. Database bottlenecks — How do you find a leaked client?

چطور Connection آزاد نشده را پیدا کنیم؟

> مسیرهایی رو که اتصال می‌گیرن با مسیر release در موفقیت و استثنا تطبیق می‌دم.

**Follow-up questions** #1269 در Connection Pool ابتدا کدام Metric را بررسی کنیم؟ · #1271 چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

## 1271. Database bottlenecks — Why can an idle transaction hurt throughput?

چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

> اتصال و احتمالاً قفل و snapshot رو بدون کار مفید اشغال می‌کنه.

**Follow-up questions** #1269 در Connection Pool ابتدا کدام Metric را بررسی کنیم؟ · #1270 چطور Connection آزاد نشده را پیدا کنیم؟

## 1272. Database bottlenecks — Can fewer concurrent queries be faster?

آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟

> بله. در رقابت شدید قفل و دیسک، محدودیت مناسب زمان انتظار و جابه‌جایی رو کم می‌کنه.

**Follow-up questions** #1269 در Connection Pool ابتدا کدام Metric را بررسی کنیم؟ · #1271 چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

## 1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?

چطور مشکل N+1 را از SQL کند تشخیص دهیم؟

> تعداد و مجموع زمان Queryهای یکسان در هر trace رو می‌سنجم، حتی اگر تک‌تک سریع باشن.

**Follow-up questions** #1269 در Connection Pool ابتدا کدام Metric را بررسی کنیم؟ · #1272 آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟

## 1274. Batch processing — Why not load the entire input?

**Scenario** یک میلیون ردیف CSV باید وارد شوند و ردیف‌های معیوب قابل پیگیری باشن.

چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟

> حافظه با اندازهٔ فایل رشد می‌کنه. parser جریانی و دستهٔ محدود می‌خوام.

**Follow-up questions** #1275 چطور Batch Size را انتخاب کنیم؟ · #1276 چرا برای هر رکورد یک تراکنش جدا نگیریم؟

## 1275. Batch processing — How do you choose batch size?

چطور Batch Size را انتخاب کنیم؟

> اندازه رو تا تعادل رفت‌وبرگشت، قفل، حافظه و هزینهٔ retry با بار واقعی افزایش می‌دم.

**Follow-up questions** #1274 چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟ · #1276 چرا برای هر رکورد یک تراکنش جدا نگیریم؟

## 1276. Batch processing — Why avoid one transaction per record?

چرا برای هر رکورد یک تراکنش جدا نگیریم؟

> تعداد commit و رفت‌وبرگشت زیاد می‌شه. دستهٔ کوچک هزینه رو تقسیم می‌کنه.

**Follow-up questions** #1275 چطور Batch Size را انتخاب کنیم؟ · #1277 چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟

## 1277. Batch processing — How do you resume after failure?

چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟

> شمارهٔ بخش تأییدشده رو با نتیجهٔ همان دسته ذخیره و درج‌ها رو تکرارپذیر می‌کنم.

**Follow-up questions** #1276 چرا برای هر رکورد یک تراکنش جدا نگیریم؟ · #1278 چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟

## 1278. Batch processing — How do you isolate bad records?

چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟

> اعتبارسنجی اولیه و ثبت شمارهٔ ردیف، سپس تقسیم دستهٔ خطادار رو انجام می‌دم.

**Follow-up questions** #1277 چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟ · #1276 چرا برای هر رکورد یک تراکنش جدا نگیریم؟

## 1279. Parallel fan-out — What is the ideal serial latency?

**Scenario** سه سرویس مستقل به ترتیب ۸۰، ۱۲۰ و ۲۰۰ms زمان لازم دارند.

Latency ایدئال اجرای سری چند عملیات چقدر است؟

> جمع زمان سه عملیات یعنی ۴۰۰ms بدون سربار دیگر.

**Follow-up questions** #1280 Latency ایدئال اجرای موازی چند عملیات چقدر است؟ · #1281 چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

## 1280. Parallel fan-out — What is the ideal parallel latency?

Latency ایدئال اجرای موازی چند عملیات چقدر است؟

> اگر هر سه تماس با هم شروع شوند و به هم وابسته نباشن، منتظر طولانی‌ترین تماس می‌مانیم. در این مثال حدود ۲۰۰ms طول می‌کشد.

**Follow-up questions** #1279 Latency ایدئال اجرای سری چند عملیات چقدر است؟ · #1281 چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

## 1281. Parallel fan-out — Why can fan-out increase tail latency?

چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

> با شاخه‌های بیشتر احتمال کند بودن حداقل یک مقصد در هر درخواست بالا می‌رود.

**Follow-up questions** #1280 Latency ایدئال اجرای موازی چند عملیات چقدر است؟ · #1279 Latency ایدئال اجرای سری چند عملیات چقدر است؟

## 1282. Parallel fan-out — What is the critical path?

Critical Path چیست؟

> طولانی‌ترین زنجیرهٔ عملیات وابسته که تکمیل کل درخواست منتظر آن است.

**Follow-up questions** #1281 چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟ · #1283 چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟

## 1283. Parallel fan-out — When can redundant requests help?

چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟

> برای خواندن تکرارپذیر و ظرفیت آزاد، نسخهٔ تأخیری محدود می‌تونه دم تأخیر رو کم کند ولی بار اضافه دارد.

**Follow-up questions** #1282 Critical Path چیست؟ · #1281 چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

## 1284. Load testing — What is an open workload model?

**Scenario** هدف سامانه p95 زیر ۳۰۰ms در ۲۰۰۰ درخواست بر ثانیه است.

Open Workload Model در تست بار چیست؟

> در مدل باز، درخواست‌ها با نرخ از پیش تعیین‌شده می‌رسند. اگر سرویس کند شود، مولد برای پاسخ قبلی صبر نمی‌کنه. این کمک می‌کنه صفی که در پیک واقعی ایجاد می‌شه در تست هم دیده شود.

**Example** در بار باز، مولد حتی با کندشدن سرویس تلاش می‌کنه هر ثانیه ۲۰۰۰ کار جدید بفرستد. تعداد واقعی ارسال و درخواست‌های جاافتاده رو همراه p95 گزارش می‌کنم.

**Follow-up questions** #1287 چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟ · #1285 Coordinated Omission چیست؟

## 1285. Load testing — What is coordinated omission?

Coordinated Omission چیست؟

> اگر تولیدکننده هنگام کندی منتظر بماند درخواست‌های ازدست‌رفته در آمار تأخیر دیده نمی‌شن.

**Follow-up questions** #1284 Open Workload Model در تست بار چیست؟ · #1286 چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

## 1286. Load testing — Why include a warm-up phase?

چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

> اثر شروع، JIT، باز شدن اتصال و گرم شدن cache از حالت پایدار جدا می‌شه.

**Follow-up questions** #1284 Open Workload Model در تست بار چیست؟ · #1285 Coordinated Omission چیست؟

## 1287. Load testing — Why model realistic data skew?

چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟

> محبوبیت متفاوت کالاها روی نرخ hit، قفل و توزیع پارتیشن اثر مستقیم دارد.

**Follow-up questions** #1284 Open Workload Model در تست بار چیست؟ · #1286 چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

## 1288. Load testing — How do you detect a generator bottleneck?

چطور گلوگاه مولد بار را تشخیص دهیم؟

> منابع مولد و نرخ واقعی ارسال رو با برنامهٔ بار مقایسه و در صورت نیاز مولدها رو توزیع می‌کنم.

**Follow-up questions** #1284 Open Workload Model در تست بار چیست؟ · #1287 چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟

## 1289. Capacity limits — What is the CPU throughput ceiling?

**Scenario** هر درخواست ۲۰ms زمان CPU می‌خواد و ظرفیت واقعی دو هسته است.

حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟

> در مدل ایدئال با استفادهٔ واقعی از دو هسته حدود صد درخواست در ثانیه.

**Follow-up questions** #1290 چرا Headroom یا ظرفیت ذخیره داشته باشیم؟ · #1291 Saturation Knee در نمودار بار چیست؟

## 1290. Capacity limits — Why leave headroom?

چرا Headroom یا ظرفیت ذخیره داشته باشیم؟

> برای نوسان ورودی، GC، کار سیستم و خرابی یک نمونه ظرفیت اضافی لازم است.

**Follow-up questions** #1289 حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟ · #1291 Saturation Knee در نمودار بار چیست؟

## 1291. Capacity limits — What is the saturation knee?

Saturation Knee در نمودار بار چیست؟

> نقطه‌ای که بار اضافه رشد کم throughput ولی جهش تأخیر ایجاد می‌کنه.

**Follow-up questions** #1290 چرا Headroom یا ظرفیت ذخیره داشته باشیم؟ · #1292 صف با ظرفیت محدود چه کمکی می‌کند؟

## 1292. Capacity limits — How does a bounded queue help?

صف با ظرفیت محدود چه کمکی می‌کند؟

> حافظه و زمان انتظار رو محدود و رد زودهنگام کار بی‌فرصت رو ممکن می‌کنه.

**Follow-up questions** #1291 Saturation Knee در نمودار بار چیست؟ · #1293 چرا Retry ممکن است Overload را بدتر کند؟

## 1293. Capacity limits — Why can retries worsen overload?

چرا Retry ممکن است Overload را بدتر کند؟

> وقتی ظرفیت ثابت است هر تلاش اضافه صف رو بلندتر و فرصت بازیابی رو کمتر می‌کنه.

**Follow-up questions** #1292 صف با ظرفیت محدود چه کمکی می‌کند؟ · #1291 Saturation Knee در نمودار بار چیست؟

## 1294. Logging overhead — Why can logging slow a hot path?

**Scenario** یک endpoint پرترافیک برای هر درخواست کل بدنه و نتیجه رو لاگ می‌کنه.

چرا Logging مسیر پرترافیک را کند می‌کند؟

> سریال‌سازی، فشار خروجی و نوشتن مقصد زمان و حافظه می‌گیرن.

**Follow-up questions** #1295 در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟ · #1296 چه زمانی Sampling لاگ مناسب است؟

## 1295. Logging overhead — What should high-rate logs contain?

در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟

> شناسه، مسیر قالبی، وضعیت و زمان لازم، با حذف دادهٔ حساس.

**Follow-up questions** #1294 چرا Logging مسیر پرترافیک را کند می‌کند؟ · #1296 چه زمانی Sampling لاگ مناسب است؟

## 1296. Logging overhead — When is sampling appropriate?

چه زمانی Sampling لاگ مناسب است؟

> برای درخواست موفق پرتکرار می‌شه از هر صد مورد چند نمونه نگه داشت. رویداد حسابرسی ضروری و خطای مهم رو از این سیاست جدا می‌کنم.

**Follow-up questions** #1295 در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟ · #1297 چطور اندازه بافر لاگ را محدود کنیم؟

## 1297. Logging overhead — How do you bound logging buffers?

چطور اندازه بافر لاگ را محدود کنیم؟

> سقف حافظه و سیاست روشن کاهش لاگ کم‌اهمیت هنگام اختلال مقصد می‌ذارم.

**Follow-up questions** #1296 چه زمانی Sampling لاگ مناسب است؟ · #1298 چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟

## 1298. Logging overhead — How do you measure instrumentation overhead?

چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟

> بار یکسان رو با سطح‌های مختلف telemetry اجرا و CPU و صدک تأخیر رو مقایسه می‌کنم.

**Follow-up questions** #1297 چطور اندازه بافر لاگ را محدود کنیم؟ · #1296 چه زمانی Sampling لاگ مناسب است؟

## 1299. Performance regressions — How do you isolate a release regression?

**Scenario** بعد از انتشار فقط نسخهٔ جدید در درخواست‌های بزرگ دو برابر کندتر است.

چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟

> دو نسخه رو با ترافیک مشابه و گروه‌بندی اندازهٔ ورودی مقایسه می‌کنم.

**Follow-up questions** #1300 چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟ · #1301 چرا نسخه وابستگی‌ها را بررسی کنیم؟

## 1300. Performance regressions — Why compare query counts per request?

چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟

> افزودن یک رابطه ممکنه تعداد Query رو متناسب با طول ورودی افزایش داده باشه.

**Follow-up questions** #1299 چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟ · #1301 چرا نسخه وابستگی‌ها را بررسی کنیم؟

## 1301. Performance regressions — Why inspect dependency versions?

چرا نسخه وابستگی‌ها را بررسی کنیم؟

> تغییر کتابخانهٔ تبدیل یا درایور می‌تونه الگوی تخصیص و اتصال رو عوض کند.

**Follow-up questions** #1300 چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟ · #1302 چه زمانی Microbenchmark گمراه‌کننده است؟

## 1302. Performance regressions — When is a microbenchmark misleading?

چه زمانی Microbenchmark گمراه‌کننده است؟

> وقتی ورودی، بهینه‌سازی موتور، I/O یا هم‌زمانی نمایندهٔ مسیر تولید نیست.

**Follow-up questions** #1301 چرا نسخه وابستگی‌ها را بررسی کنیم؟ · #1303 چطور از تکرار Regression عملکرد جلوگیری کنیم؟

## 1303. Performance regressions — How do you prevent recurrence?

چطور از تکرار Regression عملکرد جلوگیری کنیم؟

> یک تست عملکرد تکرارپذیر با بودجه و دامنهٔ نوسان قابل قبول به CI اضافه می‌کنم.

**Follow-up questions** #1302 چه زمانی Microbenchmark گمراه‌کننده است؟ · #1301 چرا نسخه وابستگی‌ها را بررسی کنیم؟

## 1304. Algorithmic bottlenecks — What is the naive complexity?

**Scenario** ادغام ده‌هزار سفارش و مشتری با find داخل حلقه انجام می‌شه.

پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟

> برای n سفارش و m مشتری در بدترین حالت O(nm) مقایسه داریم.

**Follow-up questions** #1305 Map چطور پیچیدگی این Join را بهبود می‌دهد؟ · #1306 هزینه حافظه Map در برابر کاهش زمان چیست؟

## 1305. Algorithmic bottlenecks — How does a Map improve this?

Map چطور پیچیدگی این Join را بهبود می‌دهد؟

> ساخت Index در حافظه و lookup میانگین ثابت، زمان رو به O(n+m) می‌رساند.

**Follow-up questions** #1304 پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟ · #1306 هزینه حافظه Map در برابر کاهش زمان چیست؟

## 1306. Algorithmic bottlenecks — What is the memory trade-off?

هزینه حافظه Map در برابر کاهش زمان چیست؟

> برای m مشتری حافظهٔ اضافی O(m) می‌گیرم. با حجم بالا دسته‌بندی یا JOIN بهتر است.

**Follow-up questions** #1305 Map چطور پیچیدگی این Join را بهبود می‌دهد؟ · #1307 چه زمانی Join را به دیتابیس بسپاریم؟

## 1307. Algorithmic bottlenecks — When should the database perform the join?

چه زمانی Join را به دیتابیس بسپاریم؟

> وقتی داده آنجاست و Index و فیلتر می‌تونه حجم انتقال به برنامه رو کم کند.

**Follow-up questions** #1306 هزینه حافظه Map در برابر کاهش زمان چیست؟ · #1308 چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟

## 1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?

چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟

> اگر کلید یکتا نیست به جای آخرین مقدار، آرایهٔ رکوردهای همان کلید رو در Map می‌ذارم.

**Follow-up questions** #1307 چه زمانی Join را به دیتابیس بسپاریم؟ · #1306 هزینه حافظه Map در برابر کاهش زمان چیست؟

## 1309. Compression — Which payloads benefit most?

**Scenario** API پاسخ‌های JSON بزرگ و فایل‌های JPEG آماده رو از یک مسیر تحویل می‌ده.

کدام Payloadها بیشتر از Compression سود می‌برند؟

> متن و JSON تکراری معمولاً بیشتر از فایل تصویری از قبل فشرده سود می‌برند.

**Follow-up questions** #1310 چرا برای شروع Compression حداقل اندازه تعیین کنیم؟ · #1311 فایل‌های Static را کجا می‌توان فشرده کرد؟

## 1310. Compression — Why set a minimum compression size?

چرا برای شروع Compression حداقل اندازه تعیین کنیم؟

> برای پاسخ کوچک، هزینهٔ CPU و سربار فرمت ممکنه از صرفهٔ انتقال بیشتر باشه.

**Follow-up questions** #1309 کدام Payloadها بیشتر از Compression سود می‌برند؟ · #1311 فایل‌های Static را کجا می‌توان فشرده کرد؟

## 1311. Compression — Where can static assets be compressed?

فایل‌های Static را کجا می‌توان فشرده کرد؟

> هنگام build یا روی CDN تا هر درخواست مجبور به محاسبهٔ تکراری نباشه.

**Follow-up questions** #1310 چرا برای شروع Compression حداقل اندازه تعیین کنیم؟ · #1312 چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟

## 1312. Compression — Why vary by Accept-Encoding?

چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟

> واسطه باید نسخهٔ فشرده و عادی رو برای قابلیت کلاینت‌های مختلف جدا نگه دارد.

**Follow-up questions** #1311 فایل‌های Static را کجا می‌توان فشرده کرد؟ · #1313 چطور Compression Level مناسب را انتخاب کنیم؟

## 1313. Compression — How do you choose compression level?

چطور Compression Level مناسب را انتخاب کنیم؟

> حجم خروجی، زمان CPU و تأخیر کاربر روی شبکهٔ واقعی رو برای چند سطح مقایسه می‌کنم.

**Follow-up questions** #1312 چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟ · #1311 فایل‌های Static را کجا می‌توان فشرده کرد؟

---

برای مطالعهٔ بیشتر · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Node performance](https://nodejs.org/api/perf_hooks.html)

# Node.js Performance

## 134. Where do you start when a Node.js API slows down? ★

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

> اول با یک درخواست کند شروع می‌کنم و روی trace می‌بینم وقت کجا رفته. مثلاً ممکن است SQL فقط ۳۰ms طول کشیده باشد ولی سرویس ۷۰۰ms منتظر اتصال مانده باشد. در آن حالت قبل از تغییر ایندکس سراغ pool و تراکنش‌های طولانی می‌روم.

اگر در پاسخ ۹۰۰ms فقط ۳۰ms SQL اجرا شده و ۷۰۰ms انتظار اتصال داریم، ابتدا تراکنش طولانی و اندازهٔ pool را بررسی می‌کنم. بعد از تغییر همان بار را تکرار و p95 و نرخ خطا را مقایسه می‌کنم.

**کلیدواژه‌ها** performance bottleneck profiling latency p95 p99 event loop lag cpu bound کندی پرفورمنس

## 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

> Worker Thread برای اجرای محاسبهٔ JS روی thread جداست. Cluster چند پردازش Node با حافظهٔ مستقل راه می‌اندازد. libuv هم برای بعضی کارهای داخلی مثل خواندن فایل و فشرده‌سازی pool دارد. هر درخواست شبکه لزوماً یک thread اشغال نمی‌کند.

برای پردازش تصویر CPU‌بر از pool کارگر استفاده می‌کنم. فراخوانی شبکهٔ async معمولاً Worker نمی‌خواهد. افزایش تعداد process روی هر Pod ممکن است تعداد اتصال DB را چند برابر کند.

**کلیدواژه‌ها** multi thread process thread pool nodejs تک نخی کلاستر

## 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

> فایل را کامل در حافظه نمی‌ریزم. با stream تکه‌تکه می‌خوانم و با pipeline به پاسخ وصل می‌کنم. اگر دانلود کاربر کند باشد، backpressure سرعت خواندن را پایین می‌آورد تا داده پشت سر هم در حافظه جمع نشود.

در نوشتن دستی، وقتی write مقدار false داد تا drain صبر می‌کنم. خواندن کل فایل در حافظه با ده دانلود هم‌زمان خطر OOM دارد.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**کلیدواژه‌ها** stream pipeline backpressure drain buffer استریم فشار برگشتی

## 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

> اگر ابتدای تابع async یک محاسبهٔ دوثانیه‌ای داشته باشم، همان دو ثانیه بقیهٔ درخواست‌ها معطل می‌مانند. async فقط نحوهٔ برگشت نتیجه را به Promise تبدیل می‌کند. برای محاسبهٔ سنگین باید کار را تقسیم کرد یا به worker سپرد.

JSON.parse روی ورودی عظیم داخل async همچنان مسدودکننده است. محدودیت اندازه، parser جریانی یا worker را با اندازه‌گیری انتخاب می‌کنم.

**کلیدواژه‌ها** blocking cpu async await event loop node

## 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

> اگر p99 برابر ۸۰۰ms باشد، تقریباً ۹۹ درصد درخواست‌ها حداکثر در همین مدت جواب گرفته‌اند. میانگین به‌تنهایی نمی‌گوید کندترین کاربران چقدر معطل شده‌اند. throughput هم تعداد کارهایی است که در یک بازه واقعاً تمام شده‌اند.

در ۱۰۰هزار درخواست، کندترین یک درصد حدود هزار تجربه است. برای نشت حافظه تست طولانی، برای سقف ظرفیت تست فشار و برای بار عادی تست بار نماینده می‌گیرم.

**کلیدواژه‌ها** percentile benchmark load stress soak test ریسپانس تایم

## 1219. Latency analysis — Why measure percentiles by endpoint?

**Scenario** میانگین پاسخ ۸۰ms است ولی ۲٪ کاربران بیش از ۳ ثانیه منتظرند.

چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟

> ترافیک سبک یک مسیر پرتعداد می‌تواند کندی مسیر حیاتی را در آمار کل پنهان کند.

## 1220. Latency analysis — Can you average p99 across pods?

آیا می‌توان p99 چند Pod را میانگین گرفت؟

> نه. توزیع یا histogram قابل تجمیع را ترکیب و سپس صدک را محاسبه می‌کنم.

## 1221. Latency analysis — How do you isolate queue time?

چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

> از زمان ورود تا شروع واقعی پردازش را جدا از زمان اجرای handler ثبت می‌کنم.

## 1222. Latency analysis — Why measure client latency?

چرا Latency را از سمت Client هم اندازه بگیریم؟

> تأخیر اتصال، شبکه و انتقال بدنه در زمان handler سرور دیده نمی‌شود.

## 1223. Latency analysis — Which errors belong in a latency report?

کدام خطاها باید در گزارش Latency لحاظ شوند؟

> timeout و درخواست ناموفق را جداگانه گزارش می‌کنم تا حذف کندترین موارد آمار را خوش‌بینانه نکند.

## 1224. Node profiling — Why can one core limit a Node service?

**Scenario** یک هسته کاملاً اشباع است ولی ماشین هشت‌هسته‌ای فقط حدود ۱۲٪ مصرف نشان می‌دهد.

چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟

> اجرای JS هر isolate روی thread اصلی خودش انجام می‌شود و یک تابع سنگین همان مسیر را اشباع می‌کند.

## 1225. Node profiling — What does a CPU profile capture?

CPU Profile چه اطلاعاتی ثبت می‌کند؟

> نمونه‌هایی از پشتهٔ اجرای فعال برای پیدا کردن توابع پرمصرف.

## 1226. Node profiling — What does flame graph width represent?

عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟

> سهم نمونه‌های مشاهده‌شده در یک مسیر پشته، نه لزوماً مدت یک فراخوانی منفرد.

## 1227. Node profiling — Self time or total time?

تفاوت Self Time و Total Time چیست؟

> اگر تابع گزارش ۲۰۰ms زمان ببرد و ۱۸۰ms آن در تابع فرزند صرف شود، total time برابر ۲۰۰ و self time فقط ۲۰ms است.

## 1228. Node profiling — How do you validate a CPU optimization?

چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟

> با همان داده و نرخ بار، زمان CPU به ازای درخواست، توان و p99 را قبل و بعد مقایسه می‌کنم.

## 1229. Event loop metrics — What is event loop delay?

**Scenario** در یک پاد هنگام سریال‌سازی گزارش، درخواست سلامت هم دیر جواب می‌گیرد.

Event Loop Delay چیست؟

> اگر قرار بود یک timer بعد از ده میلی‌ثانیه اجرا شود ولی حلقهٔ رویداد دیرتر توانسته به آن برسد، این عقب‌افتادگی را event loop delay می‌نامیم. معمولاً دنبال کار طولانی JS یا وقفهٔ GC می‌گردم.

**Example** اگر زمان اجرای timer ده‌میلی‌ثانیه‌ای ۱۶۰ms طول بکشد، حدود ۱۵۰ms تأخیر مشاهده شده است. برای تشخیص علت این بازه را با CPU profile تطبیق می‌دهم.

## 1230. Event loop metrics — What is event loop utilization?

Event Loop Utilization چیست؟

> سهم زمان غیر idle حلقه نسبت به کل بازه است و معادل درصد CPU کل ماشین نیست.

## 1231. Event loop metrics — How do you measure loop lag?

چطور مقدار Event Loop Lag را اندازه بگیریم؟

> با monitorEventLoopDelay توزیع را می‌گیرم و نانوثانیه را برای نمایش به میلی‌ثانیه تبدیل می‌کنم.

## 1232. Event loop metrics — Why can GC cause lag?

چرا Garbage Collection ممکن است باعث Lag شود؟

> برخی مرحله‌های جمع‌آوری حافظه اجرای JS را موقتاً متوقف می‌کنند.

## 1233. Event loop metrics — How do you reduce long callbacks?

چطور مدت اجرای Callbackهای طولانی را کاهش دهیم؟

> اندازهٔ ورودی و کار یک نوبت را محدود و محاسبهٔ سنگین را به worker می‌سپارم.

## 1234. libuv pool — Which tasks commonly use the pool?

**Scenario** هم‌زمان با پردازش فایل‌های فشرده، خواندن فایل تنظیمات هم کند می‌شود.

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

> در Node خیلی از عملیات فایل، فشرده‌سازی و dns.lookup از pool مشترک libuv استفاده می‌کنند. برای همین گاهی اجرای هم‌زمان چند کار فشرده‌سازی باعث می‌شود خواندن یک فایل کوچک هم دیر تمام شود.

**Example** اگر تمام workerها در حال فشرده‌سازی باشند، خواندن فایل کوچک هم ممکن است در صف بماند. سقف concurrency فشرده‌سازی را پایین می‌آورم و تأخیر فایل را دوباره می‌سنجم.

## 1235. libuv pool — Does every socket consume a thread?

آیا هر Socket یک Thread اشغال می‌کند؟

> نه. آمادگی بسیاری از سوکت‌ها با امکانات رویدادی سیستم‌عامل گزارش می‌شود.

## 1236. libuv pool — Why can unrelated APIs compete?

چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

> چند دسته کار بومی ممکن است یک pool محدود را اشغال کنند.

## 1237. libuv pool — When should pool size change?

چه زمانی اندازه Thread Pool را تغییر دهیم؟

> پس از اثبات صف انتظار در pool و وجود ظرفیت واقعی CPU یا I/O تنظیم و دوباره تست می‌کنم.

## 1238. libuv pool — How do you protect short tasks?

چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟

> هم‌زمانی پردازش حجیم را محدود یا آن را در پردازش مستقل اجرا می‌کنم.

## 1239. Worker threads — Why use a worker pool?

**Scenario** پردازش هر تصویر ۱۲۰ms محاسبه و فقط ۲ms خواندن داده دارد.

چرا از Worker Pool استفاده کنیم؟

> هزینهٔ ساخت thread را بین کارها تقسیم و تعداد محاسبات موازی را محدود می‌کند.

## 1240. Worker threads — How many workers should run?

تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

> با توجه به سهم CPU کانتینر، حافظه و نیاز حلقهٔ اصلی تست می‌کنم.

## 1241. Worker threads — What does structured clone cost?

Structured Clone چه هزینه‌ای دارد؟

> کپی پیام بزرگ زمان و حافظه می‌خواهد و می‌تواند سود انتقال کار را از بین ببرد.

## 1242. Worker threads — When can a transfer list help?

چه زمانی Transfer List کمک می‌کند؟

> با انتقال مالکیت ArrayBuffer قابل انتقال از کپی کامل جلوگیری می‌شود و فرستنده دیگر مالک قبلی نیست.

## 1243. Worker threads — What if a worker exits mid-job?

اگر Worker وسط Job متوقف شد چه کنیم؟

> نتیجه را ناموفق یا نامعلوم ثبت، worker را جایگزین و فقط کار قابل تکرار را دوباره اجرا می‌کنم.

## 1244. Heap diagnostics — Why compare post-GC baselines?

**Scenario** پس از هر دورهٔ ده‌دقیقه‌ای، حافظه از ۳۰۰ به ۴۰۰ و سپس ۵۰۰MB می‌رسد.

چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟

> نوسان تخصیص موقت را از رشد مقدار واقعاً زنده جدا می‌کند.

## 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

> heapUsed اندازهٔ بخش استفاده‌شده از heap جاوااسکریپت را می‌گوید. RSS حافظهٔ مقیم کل پردازش را نشان می‌دهد. ممکن است بافرها زیاد شوند، RSS بالا برود و heapUsed تقریباً ثابت بماند.

**Example** اگر heapUsed نزدیک ۱۰۰MB ثابت بماند ولی RSS رشد کند، قبل از نتیجه‌گیری دربارهٔ نشت اشیای JS، مصرف buffer و حافظهٔ بومی را مقایسه می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

## 1246. Heap diagnostics — What is retained size?

Retained Size در تحلیل Heap چیست؟

> تخمین حافظه‌ای که با حذف نگهدارنده و نبود مسیر دیگر قابل آزاد شدن است.

## 1247. Heap diagnostics — How do you compare heap snapshots?

چطور دو Heap Snapshot را مقایسه کنیم؟

> بعد از گرم شدن و تکرار بار یکسان، رشد تعداد اشیا و مسیر ارجاع را مقایسه می‌کنم.

## 1248. Heap diagnostics — Why isolate heap snapshots?

چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟

> گرفتن تصویر می‌تواند پردازش را متوقف و مصرف حافظه را موقتاً زیاد کند.

## 1249. Allocation pressure — What is allocation rate?

**Scenario** هر درخواست چند هزار شیء موقت می‌سازد و دفعات GC بالا رفته است.

Allocation Rate چیست؟

> حجم حافظهٔ تخصیص‌یافته در واحد زمان، حتی اگر بعدها آزاد شود.

## 1250. Allocation pressure — Why can short-lived allocations hurt?

چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟

> تعداد زیاد تخصیص، جمع‌آوری مکرر و مصرف CPU ایجاد می‌کند.

## 1251. Allocation pressure — How do you reduce object churn?

چطور ساخت اشیای موقت را کاهش دهیم؟

> نگاشت‌های پیاپی، کپی‌های غیرضروری و ستون‌های اضافی را بعد از profile حذف می‌کنم.

## 1252. Allocation pressure — Why not increase heap size blindly?

چرا بی‌دلیل Heap Size را بالا نبریم؟

> ریشهٔ نگهداری داده حل نمی‌شود و مصرف کلی یا مدت برخی توقف‌ها بیشتر می‌شود.

## 1253. Allocation pressure — Can a small buffer retain a large allocation?

آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟

> بله. نمای کوچک روی حافظهٔ مشترک ممکن است کل بافر اصلی را زنده نگه دارد.

## 1254. Stream internals — What does highWaterMark control?

**Scenario** خواندن دیسک ۱۰۰MB/s و ارسال به کاربر فقط ۵MB/s سرعت دارد.

پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟

> آستانهٔ درخواست توقف تولید یا پر کردن بافر است و سقف سخت کل حافظه نیست.

## 1255. Stream internals — What changes in object mode?

در Object Mode چه چیزی در Stream تغییر می‌کند؟

> آستانه بر حسب تعداد شیء است و اندازهٔ بایتی هر شیء می‌تواند متفاوت باشد.

## 1256. Stream internals — What does write returning false mean?

اگر stream.write مقدار false برگرداند یعنی چه؟

> قطعه پذیرفته شده ولی تولیدکننده باید برای drain صبر کند، بدون ارسال مجدد همان قطعه.

## 1257. Stream internals — Why use pipeline instead of manual piping?

چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟

> انتشار خطا و پاک‌سازی جریان‌های متصل را یکپارچه‌تر مدیریت می‌کند.

## 1258. Stream internals — How do you stop work after disconnect?

چطور بعد از قطع اتصال Client پردازش را متوقف کنیم؟

> رویداد قطع را به لغو pipeline و بستن منبع فایل یا cursor وصل می‌کنم.

## 1259. Serialization — Why can JSON.stringify block requests?

**Scenario** API فقط ۲۰ فیلد نشان می‌دهد ولی graph کامل Entity را بارگذاری می‌کند.

چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟

> تبدیل شیء بزرگ در JS به‌صورت هم‌زمان روی thread اصلی انجام می‌شود.

## 1260. Serialization — How do you reduce serialization cost?

چطور هزینه Serialization داده را کاهش دهیم؟

> projection در کوئری و DTO کم‌حجم می‌سازم تا دادهٔ غیرضروری اصلاً وارد پردازش نشود.

## 1261. Serialization — Why stream large JSON as NDJSON?

چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

> هر رکورد مستقل پردازش می‌شود و لازم نیست کل آرایه پیش از ارسال ساخته شود.

## 1262. Serialization — How do you handle accidental circular data?

با داده دارای Circular Reference ناخواسته چه کنیم؟

> رابطه‌های برگشتی را از مدل خروجی حذف و شناسهٔ مرجع را جایگزین می‌کنم.

## 1263. Serialization — How do you measure payload improvement?

چطور اثر کاهش Payload را اندازه بگیریم؟

> بایت پیش و پس از فشرده‌سازی، زمان تبدیل و زمان تا آخرین بایت را مقایسه می‌کنم.

## 1264. HTTP connection reuse — Why reuse TCP connections?

**Scenario** هر درخواست خرید به سه API داخلی ثابت متصل می‌شود.

چرا از اتصال TCP دوباره استفاده می‌کنیم؟

> از هزینهٔ اتصال و مذاکرهٔ مجدد TLS برای هر فراخوانی کم می‌کند.

## 1265. HTTP connection reuse — How do you bound sockets per origin?

چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟

> در client یا dispatcher برای هر مقصد سقف اتصال و زمان انتظار تعیین می‌کنم.

## 1266. HTTP connection reuse — What causes a stale keep-alive socket?

چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

> ممکن است واسطه اتصال بیکار را پیش از استفادهٔ بعدی کلاینت بسته باشد.

## 1267. HTTP connection reuse — Why consume or cancel response bodies?

چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟

> اتصال و بافر برای استفادهٔ بعدی آزاد می‌شوند و pool معطل نمی‌ماند.

## 1268. HTTP connection reuse — Connect timeout or total deadline?

تفاوت Connection Timeout و Deadline کل درخواست چیست؟

> connect timeout فقط برای برقراری اتصال فرصت می‌دهد. deadline کل درخواست باید دریافت پاسخ را هم پوشش بدهد، چون ممکن است اتصال سریع باشد ولی پاسخ هیچ‌وقت نرسد.

## 1269. Database bottlenecks — What is the first pool metric to inspect?

**Scenario** زمان SQL پنج میلی‌ثانیه است ولی دریافت connection گاهی یک ثانیه طول می‌کشد.

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

> قبل از تغییر SQL می‌بینم چند درخواست منتظر اتصال‌اند و هر کدام چقدر در صف مانده‌اند. اگر pool پر باشد، بعد دنبال این می‌گردم که کدام مسیر اتصال را بیشتر از حد لازم نگه داشته است.

**Example** اگر هر ۲۰ اتصال مشغول و ۴۰ درخواست منتظر باشند، ابتدا اتصال‌های آزاد‌نشده و تراکنش‌های طولانی را پیدا می‌کنم. سریع‌تر کردن SQL پنج‌میلی‌ثانیه‌ای به تنهایی انتظار یک‌ثانیه‌ای را رفع نمی‌کند.

## 1270. Database bottlenecks — How do you find a leaked client?

چطور Connection آزاد نشده را پیدا کنیم؟

> مسیرهایی را که اتصال می‌گیرند با مسیر release در موفقیت و استثنا تطبیق می‌دهم.

## 1271. Database bottlenecks — Why can an idle transaction hurt throughput?

چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

> اتصال و احتمالاً قفل و snapshot را بدون کار مفید اشغال می‌کند.

## 1272. Database bottlenecks — Can fewer concurrent queries be faster?

آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟

> بله. در رقابت شدید قفل و دیسک، محدودیت مناسب زمان انتظار و جابه‌جایی را کم می‌کند.

## 1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?

چطور مشکل N+1 را از SQL کند تشخیص دهیم؟

> تعداد و مجموع زمان کوئری‌های یکسان در هر trace را می‌سنجم، حتی اگر تک‌تک سریع باشند.

## 1274. Batch processing — Why not load the entire input?

**Scenario** یک میلیون ردیف CSV باید وارد شوند و ردیف‌های معیوب قابل پیگیری باشند.

چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟

> حافظه با اندازهٔ فایل رشد می‌کند. parser جریانی و دستهٔ محدود می‌خواهم.

## 1275. Batch processing — How do you choose batch size?

چطور Batch Size را انتخاب کنیم؟

> اندازه را تا تعادل رفت‌وبرگشت، قفل، حافظه و هزینهٔ retry با بار واقعی افزایش می‌دهم.

## 1276. Batch processing — Why avoid one transaction per record?

چرا برای هر رکورد یک تراکنش جدا نگیریم؟

> تعداد commit و رفت‌وبرگشت زیاد می‌شود. دستهٔ کوچک هزینه را تقسیم می‌کند.

## 1277. Batch processing — How do you resume after failure?

چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟

> شمارهٔ بخش تأییدشده را با نتیجهٔ همان دسته ذخیره و درج‌ها را تکرارپذیر می‌کنم.

## 1278. Batch processing — How do you isolate bad records?

چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟

> اعتبارسنجی اولیه و ثبت شمارهٔ ردیف، سپس تقسیم دستهٔ خطادار را انجام می‌دهم.

## 1279. Parallel fan-out — What is the ideal serial latency?

**Scenario** سه سرویس مستقل به ترتیب ۸۰، ۱۲۰ و ۲۰۰ms زمان لازم دارند.

Latency ایدئال اجرای سری چند عملیات چقدر است؟

> جمع زمان سه عملیات یعنی ۴۰۰ms بدون سربار دیگر.

## 1280. Parallel fan-out — What is the ideal parallel latency?

Latency ایدئال اجرای موازی چند عملیات چقدر است؟

> اگر هر سه تماس با هم شروع شوند و به هم وابسته نباشند، منتظر طولانی‌ترین تماس می‌مانیم. در این مثال حدود ۲۰۰ms طول می‌کشد.

## 1281. Parallel fan-out — Why can fan-out increase tail latency?

چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

> با شاخه‌های بیشتر احتمال کند بودن حداقل یک مقصد در هر درخواست بالا می‌رود.

## 1282. Parallel fan-out — What is the critical path?

Critical Path چیست؟

> طولانی‌ترین زنجیرهٔ عملیات وابسته که تکمیل کل درخواست منتظر آن است.

## 1283. Parallel fan-out — When can redundant requests help?

چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟

> برای خواندن تکرارپذیر و ظرفیت آزاد، نسخهٔ تأخیری محدود می‌تواند دم تأخیر را کم کند ولی بار اضافه دارد.

## 1284. Load testing — What is an open workload model?

**Scenario** هدف سامانه p95 زیر ۳۰۰ms در ۲۰۰۰ درخواست بر ثانیه است.

Open Workload Model در تست بار چیست؟

> در مدل باز، درخواست‌ها با نرخ از پیش تعیین‌شده می‌رسند. اگر سرویس کند شود، مولد برای پاسخ قبلی صبر نمی‌کند. این کمک می‌کند صفی که در پیک واقعی ایجاد می‌شود در تست هم دیده شود.

**Example** در بار باز، مولد حتی با کندشدن سرویس تلاش می‌کند هر ثانیه ۲۰۰۰ کار جدید بفرستد. تعداد واقعی ارسال و درخواست‌های جاافتاده را همراه p95 گزارش می‌کنم.

## 1285. Load testing — What is coordinated omission?

Coordinated Omission چیست؟

> اگر تولیدکننده هنگام کندی منتظر بماند درخواست‌های ازدست‌رفته در آمار تأخیر دیده نمی‌شوند.

## 1286. Load testing — Why include a warm-up phase?

چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

> اثر شروع، JIT، باز شدن اتصال و گرم شدن cache از حالت پایدار جدا می‌شود.

## 1287. Load testing — Why model realistic data skew?

چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟

> محبوبیت متفاوت کالاها روی نرخ hit، قفل و توزیع پارتیشن اثر مستقیم دارد.

## 1288. Load testing — How do you detect a generator bottleneck?

چطور گلوگاه مولد بار را تشخیص دهیم؟

> منابع مولد و نرخ واقعی ارسال را با برنامهٔ بار مقایسه و در صورت نیاز مولدها را توزیع می‌کنم.

## 1289. Capacity limits — What is the CPU throughput ceiling?

**Scenario** هر درخواست ۲۰ms زمان CPU می‌خواهد و ظرفیت واقعی دو هسته است.

حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟

> در مدل ایدئال با استفادهٔ واقعی از دو هسته حدود صد درخواست در ثانیه.

## 1290. Capacity limits — Why leave headroom?

چرا Headroom یا ظرفیت ذخیره داشته باشیم؟

> برای نوسان ورودی، GC، کار سیستم و خرابی یک نمونه ظرفیت اضافی لازم است.

## 1291. Capacity limits — What is the saturation knee?

Saturation Knee در نمودار بار چیست؟

> نقطه‌ای که بار اضافه رشد کم throughput ولی جهش تأخیر ایجاد می‌کند.

## 1292. Capacity limits — How does a bounded queue help?

صف با ظرفیت محدود چه کمکی می‌کند؟

> حافظه و زمان انتظار را محدود و رد زودهنگام کار بی‌فرصت را ممکن می‌کند.

## 1293. Capacity limits — Why can retries worsen overload?

چرا Retry ممکن است Overload را بدتر کند؟

> وقتی ظرفیت ثابت است هر تلاش اضافه صف را بلندتر و فرصت بازیابی را کمتر می‌کند.

## 1294. Logging overhead — Why can logging slow a hot path?

**Scenario** یک endpoint پرترافیک برای هر درخواست کل بدنه و نتیجه را لاگ می‌کند.

چرا Logging مسیر پرترافیک را کند می‌کند؟

> سریال‌سازی، فشار خروجی و نوشتن مقصد زمان و حافظه می‌گیرند.

## 1295. Logging overhead — What should high-rate logs contain?

در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟

> شناسه، مسیر قالبی، وضعیت و زمان لازم، با حذف دادهٔ حساس.

## 1296. Logging overhead — When is sampling appropriate?

چه زمانی Sampling لاگ مناسب است؟

> برای درخواست موفق پرتکرار می‌توان از هر صد مورد چند نمونه نگه داشت. رویداد حسابرسی ضروری و خطای مهم را از این سیاست جدا می‌کنم.

## 1297. Logging overhead — How do you bound logging buffers?

چطور اندازه بافر لاگ را محدود کنیم؟

> سقف حافظه و سیاست روشن کاهش لاگ کم‌اهمیت هنگام اختلال مقصد می‌گذارم.

## 1298. Logging overhead — How do you measure instrumentation overhead?

چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟

> بار یکسان را با سطح‌های مختلف telemetry اجرا و CPU و صدک تأخیر را مقایسه می‌کنم.

## 1299. Performance regressions — How do you isolate a release regression?

**Scenario** بعد از انتشار فقط نسخهٔ جدید در درخواست‌های بزرگ دو برابر کندتر است.

چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟

> دو نسخه را با ترافیک مشابه و گروه‌بندی اندازهٔ ورودی مقایسه می‌کنم.

## 1300. Performance regressions — Why compare query counts per request?

چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟

> افزودن یک رابطه ممکن است تعداد کوئری را متناسب با طول ورودی افزایش داده باشد.

## 1301. Performance regressions — Why inspect dependency versions?

چرا نسخه وابستگی‌ها را بررسی کنیم؟

> تغییر کتابخانهٔ تبدیل یا درایور می‌تواند الگوی تخصیص و اتصال را عوض کند.

## 1302. Performance regressions — When is a microbenchmark misleading?

چه زمانی Microbenchmark گمراه‌کننده است؟

> وقتی ورودی، بهینه‌سازی موتور، I/O یا هم‌زمانی نمایندهٔ مسیر تولید نیست.

## 1303. Performance regressions — How do you prevent recurrence?

چطور از تکرار Regression عملکرد جلوگیری کنیم؟

> یک تست عملکرد تکرارپذیر با بودجه و دامنهٔ نوسان قابل قبول به CI اضافه می‌کنم.

## 1304. Algorithmic bottlenecks — What is the naive complexity?

**Scenario** ادغام ده‌هزار سفارش و مشتری با find داخل حلقه انجام می‌شود.

پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟

> برای n سفارش و m مشتری در بدترین حالت O(nm) مقایسه داریم.

## 1305. Algorithmic bottlenecks — How does a Map improve this?

Map چطور پیچیدگی این Join را بهبود می‌دهد؟

> ساخت ایندکس در حافظه و lookup میانگین ثابت، زمان را به O(n+m) می‌رساند.

## 1306. Algorithmic bottlenecks — What is the memory trade-off?

هزینه حافظه Map در برابر کاهش زمان چیست؟

> برای m مشتری حافظهٔ اضافی O(m) می‌گیرم. با حجم بالا دسته‌بندی یا JOIN بهتر است.

## 1307. Algorithmic bottlenecks — When should the database perform the join?

چه زمانی Join را به دیتابیس بسپاریم؟

> وقتی داده آنجاست و ایندکس و فیلتر می‌تواند حجم انتقال به برنامه را کم کند.

## 1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?

چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟

> اگر کلید یکتا نیست به جای آخرین مقدار، آرایهٔ رکوردهای همان کلید را در Map می‌گذارم.

## 1309. Compression — Which payloads benefit most?

**Scenario** API پاسخ‌های JSON بزرگ و فایل‌های JPEG آماده را از یک مسیر تحویل می‌دهد.

کدام Payloadها بیشتر از Compression سود می‌برند؟

> متن و JSON تکراری معمولاً بیشتر از فایل تصویری از قبل فشرده سود می‌برند.

## 1310. Compression — Why set a minimum compression size?

چرا برای شروع Compression حداقل اندازه تعیین کنیم؟

> برای پاسخ کوچک، هزینهٔ CPU و سربار فرمت ممکن است از صرفهٔ انتقال بیشتر باشد.

## 1311. Compression — Where can static assets be compressed?

فایل‌های Static را کجا می‌توان فشرده کرد؟

> هنگام build یا روی CDN تا هر درخواست مجبور به محاسبهٔ تکراری نباشد.

## 1312. Compression — Why vary by Accept-Encoding?

چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟

> واسطه باید نسخهٔ فشرده و عادی را برای قابلیت کلاینت‌های مختلف جدا نگه دارد.

## 1313. Compression — How do you choose compression level?

چطور Compression Level مناسب را انتخاب کنیم؟

> حجم خروجی، زمان CPU و تأخیر کاربر روی شبکهٔ واقعی را برای چند سطح مقایسه می‌کنم.

---

برای مطالعهٔ بیشتر · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Node performance](https://nodejs.org/api/perf_hooks.html)

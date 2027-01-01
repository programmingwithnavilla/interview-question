# Node.js Performance

## 134. Where do you start when a Node.js API slows down? ★

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

> اول مشخص می‌کنم کندی محدود به یک Endpoint، یک Pod یا کل سیستم هست و از چه زمانی شروع شده. p95/p99، Throughput و Error Rate رو کنار CPU، RSS، Heap، Event Loop Delay و وضعیت Connection Pool بررسی می‌کنم. با Distributed Trace زمان Request رو به Queue Wait، Database، Network و پردازش داخل Node تقسیم می‌کنم. اگر CPU یا Event Loop مسئله باشه CPU Profile می‌گیرم و اگر حافظه در حال رشده Heap Snapshot و مسیر Retention رو بررسی می‌کنم. بعد روی Bottleneck واقعی تغییر می‌دم و قبل و بعدش رو با Workload یکسان می‌سنجم.

**Example** فرض کن p99 ثبت سفارش از ۲۰۰ms به ۹۰۰ms رسیده. Trace نشون می‌ده Query فقط ۳۰ms طول می‌کشه ولی درخواست ۷۰۰ms منتظر Connection هست. Transactionهای طولانی و Pool Saturation رو اصلاح و تعداد Connectionهای هر Pod رو با ظرفیت DB هماهنگ می‌کنم. اگر کمبود ظرفیت تأیید شد، Scale Out رو بر اساس بار واقعی انتخاب می‌کنم.

**Follow-up** Profiling، APM، Event Loop Utilization، p99، Connection Pooling و Load Testing.

**کلیدواژه‌ها** performance bottleneck profiling latency p95 p99 event loop lag cpu bound کندی پرفورمنس

## 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

> در Node.js کد JavaScript هر Event Loop روی Thread خودش اجرا می‌شه. libuv کارهای I/O غیرمسدودکننده شبکه رو با سیستم عامل مدیریت می‌کنه و برای بعضی عملیات مثل FS، Crypto و dns.lookup یک Thread Pool داره. Worker Threads برای اجرای JavaScript CPU-bound در Thread جدا و داخل همون Process کاربرد دارن و هر Worker V8 Isolate خودش رو داره. Cluster چند Process مستقل با حافظه و Event Loop مستقل ایجاد می‌کنه که می‌تونن ترافیک HTTP رو بین خودشون تقسیم کنن. در Kubernetes معمولاً چند Pod با Process مستقل هم این نقش Scale Out رو انجام می‌دن. در Vertical Scaling منابع CPU و RAM یک Instance رو افزایش می‌دم و برای استفاده از Coreهای بیشتر باید از Process یا Worker مناسب استفاده کنم. در Horizontal Scaling تعداد Instanceها رو زیاد می‌کنم و ترافیک رو با Load Balancer بین آن‌ها توزیع می‌کنم. برای API Stateless، Session و داده پایدار رو خارج از حافظه محلی نگه می‌دارم تا هر Instance بتونه درخواست بعدی رو پاسخ بده. برای سرویس Stateful، مالکیت و جابه‌جایی State، Replication و Consistency باید جدا طراحی بشه. ظرفیت DB، Cache، Broker و Poolها رو هم بررسی می‌کنم، چون افزایش Instanceهای API ممکنه Bottleneck رو به Dependency منتقل کنه.

**Example** برای گزارش‌گیری CPU-bound از Worker Pool محدود استفاده می‌کنم، اما برای سرویس HTTP پرترافیک چند Pod قرار می‌دم و Pool دیتابیس رو با تعداد Replicaها تنظیم می‌کنم. برای Query یا HTTP معمولی معمولاً Worker Thread اضافه لازم نیست.

**Follow-up** Worker Threads، Cluster، UV_THREADPOOL_SIZE، SharedArrayBuffer، IPC، Vertical Scaling، Horizontal Scaling، Stateless و Stateful.

**کلیدواژه‌ها** multi thread process thread pool nodejs تک نخی کلاستر scalability horizontal scaling vertical scaling scale out scale up stateless stateful load balancer

## 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

> وقتی فایل حجیم رو کامل در Buffer بخونم، حافظه هر Request متناسب با اندازه فایل رشد می‌کنه. Stream اجازه می‌ده داده رو در قطعه‌های کوچک دریافت و به مقصد ارسال کنم. Backpressure سرعت خواندن منبع رو با توان Writable هماهنگ می‌کنه تا صف داخلی نامحدود نشه. pipeline هم Error، پایان و Cleanup Streamها رو مدیریت می‌کنه. highWaterMark آستانه Buffering هست و برای سقف واقعی حافظه باید تعداد Streamهای همزمان و بافرهای همه مراحل رو در نظر بگیرم.

**Example** در API دانلود سند چند گیگابایتی از createReadStream و pipeline به HTTP Response استفاده می‌کنم. اگر Client کند باشه سرعت دریافت داده از Disk متناسب کم می‌شه و ۳GB وارد RAM Process نمی‌شه. برای قطع اتصال Client و خطای Stream هم Cleanup انجام می‌شه.

```js
const {pipeline}=require('node:stream/promises')
const {createReadStream}=require('node:fs')
async function download(path,res){
  await pipeline(createReadStream(path),res)
}
```

**Follow-up** Readable/Writable، highWaterMark، drain، pipeline، AbortSignal و Object Mode.

**کلیدواژه‌ها** stream pipeline backpressure drain buffer استریم فشار برگشتی

## 137. Why does async code still block the event loop?

چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟

> async/await باعث می‌شه Function بتونه هنگام انتظار برای Promise اجرای خودش رو موقتاً متوقف کنه و Thread آزاد بشه. اما کد Synchronous قبل و بعد از await روی همان Event Loop اجرا می‌شه. مثالش JSON.parse یا Loop سنگین داخل یک async Function هست که سایر Requestها رو تا پایان محاسبه معطل می‌کنه. برای CPU-bound سنگین Worker Thread یا Job مستقل در نظر می‌گیرم و برای محاسبه قابل تقسیم از Chunkهای محدود و Yield واقعی به Event Loop استفاده می‌کنم.

**Example** اگر یک Endpoint فایل JSON ۱۰۰MB رو parse کنه، async بودن Handler کمکی به آزاد شدن Thread هنگام parse نمی‌کنه. حجم ورودی رو محدود می‌کنم و Parse مرحله‌ای یا Worker متناسب با Workload ارزیابی می‌کنم.

**Follow-up** Call Stack، Microtask starvation، CPU-bound vs I/O-bound، Event Loop Delay.

**کلیدواژه‌ها** blocking cpu async await event loop node

## 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

> Latency زمان تکمیل هر Request هست، Throughput تعداد Requestهای پردازش‌شده در واحد زمانه و Percentile مثل p99 رفتار کندترین بخش کاربران رو قابل مشاهده می‌کنه. p99 برابر مقداریه که حدود ۹۹ درصد نمونه‌ها حداکثر در اون زمان تکمیل شدن. Average ممکنه تعداد کمی Timeout یا Request خیلی کند رو پنهان کنه. در بررسی Performance معمولاً p50 و p95/p99 رو کنار Throughput و Error Rate می‌ذارم تا سرعت به قیمت افزایش خطا ارزیابی نشه.

**Example** در ۱۰۰هزار درخواست با p99=800ms تقریباً هزار مورد در Tail کند قرار دارن. اگر Throughput زیاد شده ولی p99 و Timeout بدتر شدن، ظرفیت واقعی مورد قبول SLO افزایش پیدا نکرده.

**Follow-up** Percentile، Tail Latency، RPS، Little's Law، Histogram و SLO.

**کلیدواژه‌ها** percentile benchmark load stress soak test ریسپانس تایم

## 1219. Latency analysis — Why measure percentiles by endpoint?

چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟

> اگر p99 تمام Endpointها رو در یک Metric ترکیب کنیم، کندی یک مسیر کم‌ترافیک زیر حجم Requestهای سریع پنهان می‌شه. Latency رو بر اساس Route Template و Method و در صورت نیاز Status Group دسته‌بندی می‌کنم. URL خام یا userId رو Label نمی‌کنم چون Cardinality بالا و هزینه مانیتورینگ ایجاد می‌کنه. این تفکیک کمک می‌کنه Bottleneck مسیر واقعی پیدا بشه.

**Example** GET /catalog هشتاد میلی‌ثانیه‌ست و حجم زیادی داره، اما POST /checkout p99 سه ثانیه‌ست. p99 کل API ممکنه مسئله Checkout رو کمتر نشون بده.

**Follow-up** Histogram buckets، endpoint-level SLO، label cardinality، p95/p99.

## 1220. Latency analysis — Can you average p99 across pods?

آیا می‌توان p99 چند Pod را میانگین گرفت؟

> p99 یک عدد آماری از Distribution نمونه‌هاست و میانگین p99 چند Pod معمولاً p99 کل Service رو نمی‌ده، خصوصاً وقتی تعداد Requestها بین Podها متفاوت باشه. برای محاسبه Percentile تجمعی، Histogram Bucketهای سازگار یا نمونه‌های قابل ترکیب رو Aggregate می‌کنم و بعد p99 می‌گیرم. Percentile هر Pod رو هم جدا برای پیدا کردن Instance کند حفظ می‌کنم.

**Example** Pod A با ۱۰۰ درخواست کند و Pod B با ۱۰هزار درخواست سریع دارن. به جای Average کردن p99ها، Histogramهای هر دو رو جمع و p99 تجمیعی می‌گیرم.

**Follow-up** Histogram aggregation، histogram_quantile، Summary vs Histogram، sampling.

## 1221. Latency analysis — How do you isolate queue time?

چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

> زمان کل Request می‌تونه شامل انتظار داخل Queue یا Pool و زمان اجرای واقعی Operation باشه. برای تشخیص این دو، زمان ورود، زمان دریافت Resource و زمان پایان رو جدا Instrument می‌کنم. اگر Service Time ثابت ولی Queue Wait رو به افزایشه، احتمال Saturation منبع مشترک یا Concurrency نامناسب وجود داره. در چنین شرایطی بهینه کردن خود Query شاید اثری روی مشکل اصلی نداشته باشه.

**Example** در Query درخواست ۵۰۰ms منتظر گرفتن Connection و فقط ۲۰ms اجرای SQL داره. اول Pool Saturation و Transactionهای باز رو بررسی می‌کنم.

**Follow-up** Queueing theory، Little’s Law، pool acquisition time و saturation.

## 1222. Latency analysis — Why measure client latency?

چرا Latency را از سمت Client هم اندازه بگیریم؟

> Latency اندازه‌گیری‌شده داخل Server فقط بخشی از تجربه Client هست. Client ممکنه زمان DNS، TCP/TLS، Connection Pool Wait، Gateway، Network و دریافت Body رو هم تحمل کنه. با OpenTelemetry و Client-side Timing، زمان End-to-End رو با Server Span مقایسه می‌کنم. اگر Server سریع اما Client کند باشه، مسیر ارتباط، Connection Reuse و Payload از اولویت‌های بررسیه.

**Example** در سرور ۱۲۰ms ثبت می‌شه ولی Client ۹۰۰ms می‌بینه. Network/TLS، CDN Cache Miss یا دانلود Payload بزرگ رو بررسی می‌کنم.

**Follow-up** TTFB، end-to-end latency، connection reuse، synthetic monitoring.

## 1223. Latency analysis — Which errors belong in a latency report?

کدام خطاها باید در گزارش Latency لحاظ شوند؟

> در گزارش Latency فقط موفقیت‌ها رو لحاظ کردن می‌تونه تصویر اشتباهی بده، چون Timeout و Errorهای کند از نمودار حذف می‌شن. من Success Latency، Error Latency، Error Rate و Timeout رو جدا و کنار هم گزارش می‌کنم. Requestی که زود با 500 Fail می‌شه نیز موفقیت Performance نیست. معیار SLO باید از سمت تجربه واقعی Client تعریف بشه.

**Example** در Load Test، API ۳۰٪ Request رو Timeout می‌کنه و p95 موفق‌ها خوبه. Error Rate و زمان انتظار Requestهای ناموفق نشان می‌ده SLO نقض شده.

**Follow-up** SLO/SLI، error budget، timeout histogram، success latency.

## 1224. Node profiling — Why can one core limit a Node service?

چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟

> یک Event Loop در Node.js معمولاً اجرای JavaScript اصلی رو روی یک Thread انجام می‌ده، پس یک Handler CPU-bound می‌تونه یک Core رو کامل درگیر کنه در حالی که بقیه Coreها ظرفیت آزاد دارن. در Dashboard میانگین CPU کل ماشین ممکنه درصد کمی نشون بده. CPU هر Process یا Thread، Event Loop Delay و Profile رو بررسی می‌کنم و برای کار محاسباتی Worker Pool یا توزیع Processها رو در نظر می‌گیرم.

**Example** روی ماشین ۸ Core، CPU کل ۱۵٪ ولی یک Thread نزدیک سقف و p99 بالا هست. Profile می‌گیرم و محاسبه سنگین رو به Worker Pool می‌سپارم.

**Follow-up** CPU saturation، main thread، Worker Threads، cgroup CPU quota.

## 1225. Node profiling — What does a CPU profile capture?

CPU Profile چه اطلاعاتی ثبت می‌کند؟

> CPU Profile با Sample گرفتن از Call Stack در طول زمان مشخص می‌کنه Process وقت CPU خودش رو بیشتر داخل کدوم Functionها صرف کرده. از روی Self Time و Total Time می‌تونم مسیرهایی مثل JSON Serialization، Regex، Loop یا Crypto رو پیدا کنم. Profile رو در Workload نماینده می‌گیرم و بعد از تغییر با شرایط یکسان مقایسه می‌کنم. برای زمان انتظار DB یا Network به Trace و Metric مربوط به I/O هم نیاز دارم.

**Example** در API گزارش، Profile نشون می‌ده JSON.stringify و mapping رکوردها بیشترین زمان CPU رو گرفتن. ابتدا Payload و الگوریتم Transformation رو اصلاح می‌کنم.

```bash
# Run a representative workload while profiling a test process.
node --cpu-prof --cpu-prof-dir=./profiles dist/main.js
# Open the resulting .cpuprofile in Chrome DevTools.
```

**Follow-up** node --cpu-prof، Inspector، Chrome DevTools، flame graph.

**کلیدواژه‌ها** CPU profile CPU profiling cpu-prof inspector

## 1226. Node profiling — What does flame graph width represent?

عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟

> در Flame Graph عرض هر Frame معمولاً نسبت Sampleهایی رو نشون می‌ده که اون Function یا Stack در اون‌ها دیده شده. Frame پهن‌تر می‌تونه مصرف CPU بیشتری رو مشخص کنه. محور افقی معمولاً Timeline اجرای واقعی نیست و ارتفاع رابطه Call Stack رو نشون می‌ده. برای پیدا کردن Bottleneck هم Frameهای پهن در بالا و هم مسیر فراخوانی اون‌ها از Caller رو بررسی می‌کنم.

**Example** اگر serializeOrder پهن‌ترین Stack باشه، بررسی می‌کنم هزینه در خود تابع یا در Calleeهایی مثل JSON.stringify هست.

**Follow-up** Flame Chart vs Flame Graph، inclusive/self time، sampling.

**کلیدواژه‌ها** flame graph flame chart sampling

## 1227. Node profiling — Self time or total time?

تفاوت Self Time و Total Time چیست؟

> Self Time زمانی هست که CPU مستقیماً در خود Function صرف شده و Total Time زمان همون Function به همراه Callهای فرزندشه. ممکنه Controller Total Time بالایی داشته باشه چون یک Parser سنگین رو صدا زده، ولی Self Timeش پایین باشه. به همین خاطر روی Functionی که Self Time بالا یا مسیر فرزند پرهزینه داره تمرکز می‌کنم و قبل از Refactor با نمونه Profile واقعی علت رو تأیید می‌کنم.

**Example** OrdersController Total بالایی داره، ولی Self کم و jsonEncoder Self زیاد داره. بهینه‌سازی Controller نتیجه زیادی نمی‌ده؛ Encoder رو هدف می‌گیرم.

**Follow-up** CPU Profile، call stack، hot path، inline optimization.

## 1228. Node profiling — How do you validate a CPU optimization?

چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟

> برای اعتبارسنجی CPU Optimization قبل و بعد رو با Node Version، Dataset، تنظیمات و Workload یکسان تست می‌کنم. CPU Time per Request، Throughput، p99، Memory Allocation و Error Rate رو کنار هم می‌سنجم. ممکنه یک تغییر CPU رو کم کنه ولی حافظه یا Latency خارج از انتظار رشد کنه. در آخر CPU Profile جدید رو بررسی می‌کنم تا مطمئن بشم Bottleneck واقعاً کاهش پیدا کرده.

**Example** بعد جایگزینی nested find با Map، روی داده تولیدی زمان پردازش و ظرفیت API رو اندازه می‌گیرم و Test حفظ Order و Duplicateها رو اجرا می‌کنم.

**Follow-up** Benchmark reproducibility، JIT warm-up، performance regression و complexity.

## 1229. Event loop metrics — What is event loop delay?

Event Loop Delay چیست؟

> Event Loop Delay یا Lag نشون می‌ده Event Loop چقدر دیر می‌تونه کار زمان‌بندی‌شده رو اجرا کنه. اگر یک Callback طولانی، GC Pause یا عملیات Sync داشته باشم، Timerها و I/O Callbackهای منتظر دیرتر اجرا می‌شن. در Node با monitorEventLoopDelay توزیع Delay رو ثبت می‌کنم و p95/p99 اون رو کنار CPU، ELU و Latency API بررسی می‌کنم. Delay بالا نشونه وجود فشار یا Blocking هست و برای پیدا کردن Function مشکل‌دار ممکنه به CPU Profile نیاز داشته باشم.

**Example** اگر p99 Event Loop Delay همزمان با p99 API بالا بره و CPU Profile یک JSON.parse سنگین نشون بده، Parsing یا اندازه ورودی رو کنترل می‌کنم.

**Follow-up** perf_hooks، histogram nanoseconds، ELU، GC pause و CPU profile.

**کلیدواژه‌ها** event loop delay event loop lag

## 1230. Event loop metrics — What is event loop utilization?

Event Loop Utilization چیست؟

> Event Loop Utilization یا ELU نسبت زمان Active به مجموع Active و Idle در Event Loop هست. این Metric می‌گه Loop در چه سهمی از زمان مشغول بوده، اما Active Time لزوماً CPU Time نیست؛ یک Sync Call که Thread رو در انتظار نگه می‌داره هم Active محسوب می‌شه. برای نتیجه‌گیری ELU رو کنار Event Loop Delay و CPU Process نگاه می‌کنم. ELU و Delay بالا همراه CPU بالا احتمال پردازش سنگین JavaScript رو بیشتر می‌کنه.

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

**کلیدواژه‌ها** event loop utilization ELU performance.eventLoopUtilization

## 1231. Event loop metrics — How do you measure loop lag?

چطور مقدار Event Loop Lag را اندازه بگیریم؟

> برای اندازه‌گیری Lag از monitorEventLoopDelay در node:perf_hooks استفاده می‌کنم. بعد از enable کردن Histogram، در بازه مشخص p95 یا p99 رو می‌خونم، چون خروجی Histogram بر حسب Nanosecond هست برای گزارش ms بر یک میلیون تقسیم می‌کنم و Histogram رو برای بازه بعد Reset می‌کنم. Resolution باید متناسب با دقت لازم باشه. در Shutdown هم Timer و Monitor رو آزاد می‌کنم.

**Example** در Prometheus Histogram لگ هر Pod رو کنار CPU و GC Duration مانیتور می‌کنم. نمونه‌گیری ۲۰ms ممکنه Delayهای خیلی کوچک رو خوب تفکیک نکنه.

```js
const { monitorEventLoopDelay } = require('node:perf_hooks');
const delay = monitorEventLoopDelay({ resolution: 20 });
delay.enable();
const timer = setInterval(() => {
  console.log({ p99Ms: delay.percentile(99) / 1e6 });
  delay.reset();
}, 10000);
timer.unref();
// On shutdown: clearInterval(timer); delay.disable();
```

**Follow-up** monitorEventLoopDelay، nanoseconds، histogram، resolution.

**کلیدواژه‌ها** monitorEventLoopDelay perf_hooks event loop lag

## 1232. Event loop metrics — Why can GC cause lag?

چرا Garbage Collection ممکن است باعث Lag شود؟

> Garbage Collector در V8 برای آزاد کردن Objectهای غیرقابل دسترس کار می‌کنه؛ بخشی از مراحل GC می‌تونه اجرای JavaScript رو موقتاً متوقف کنه. اگر Allocation Rate بالا باشه یا تعداد Objectهای زنده رشد کنه، فشار GC ممکنه Event Loop Delay و p99 رو بالا ببره. GC Duration رو کنار روند Heap و Allocation Profile می‌بینم تا بفهمم مشکل Memory Leak، Object Churn یا فقط افزایش طبیعی بار هست.

**Example** در API import اگر برای هر سطر چند Clone بزرگ بسازم، GC زیاد و p99 Event Loop Delay بالا می‌ره. Allocation Profile و Heap Metric رو بررسی می‌کنم.

**Follow-up** V8 GC، allocation rate، young/old generation، stop-the-world.

## 1233. Event loop metrics — How do you reduce long callbacks?

چطور مدت اجرای Callbackهای طولانی را کاهش دهیم؟

> Callback طولانی فرصت اجرای درخواست‌های دیگه رو از Event Loop می‌گیره. ابتدا پیچیدگی الگوریتم و اندازه Input رو بررسی می‌کنم، بعد کار قابل تقسیم رو به Chunkهای کوچک با setImmediate یا روش Yield مناسب تقسیم می‌کنم. اگر کار CPU-bound سنگین هست، Worker Pool مناسب‌تره. Yield کردن صرفاً با Promise.resolve ممکنه Microtaskهای پشت سر هم بسازه و به I/O فرصت کافی نده.

**Example** در تبدیل ۵۰ هزار Record، پردازش به Batchهای کوتاه تقسیم می‌شه و بین Batchها به Event Loop فرصت اجرا می‌دم. برای گزارش بسیار سنگین Job/Worker انتخاب بهتریه.

```js
const { setImmediate: yieldToLoop } = require('node:timers/promises');
async function processInChunks(items, processItem) {
  for (let i = 0; i < items.length; i++) {
    processItem(items[i]);
    if ((i + 1) % 500 === 0) await yieldToLoop();
  }
}
```

**Follow-up** Chunking، setImmediate، worker threads، event loop starvation.

## 1234. libuv pool — Which tasks commonly use the pool?

کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟

> libuv Thread Pool در Node.js برای عملیات مشخصی مثل بخش زیادی از APIهای Async فایل، بعضی Cryptoها مثل pbkdf2 و scrypt، zlib و dns.lookup به کار می‌ره. Network Socket معمولاً از I/O غیرمسدودکننده سیستم عامل استفاده می‌کنه و برای هر Connection یک Worker نیاز نداره. این Pool در Process مشترکه و اندازه پیش‌فرض معمولاً چهار Thread هست. وقتی چند API سنگین همزمان ازش استفاده کنن باید Concurrency رو کنترل کنم.

**Example** اگر همزمان هزار pbkdf2 async انجام بدم، fs.readFile هم ممکنه به خاطر Queue Pool دیر شروع بشه.

**Follow-up** UV_THREADPOOL_SIZE، dns.lookup vs dns.resolve، crypto، fs.

**کلیدواژه‌ها** libuv thread pool UV_THREADPOOL_SIZE fs crypto dns.lookup

## 1235. libuv pool — Does every socket consume a thread?

آیا هر Socket یک Thread اشغال می‌کند؟

> در Node.js یک Socket شبکه لزوماً یک Thread اختصاصی نمی‌گیره. libuv روی سازوکار I/O سیستم عامل مثل epoll، kqueue یا IOCP تکیه می‌کنه و Event Loop وقتی عملیات آماده یا کامل شد Callback مربوطه رو اجرا می‌کنه. برای تعداد زیاد Connection، محدودیت File Descriptor، Buffer Memory، TLS و هزینه Callbackها اهمیت داره. DNS lookup و بعضی عملیات Crypto می‌تونن Resource جداگانه مصرف کنن.

**Example** ۱۰هزار WebSocket Connection می‌تونه روی تعداد کمی Thread مدیریت بشه، به شرطی که Buffer، heartbeat و CPU Callbackها کنترل بشن.

**Follow-up** Non-blocking I/O، epoll/kqueue/IOCP، libuv، connection limits.

## 1236. libuv pool — Why can unrelated APIs compete?

چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

> چند API که ظاهراً ارتباطی با هم ندارن ممکنه از libuv Pool مشترک استفاده کنن. اگر تعداد زیادی pbkdf2 سنگین Queue بشه، fs.readFile یا dns.lookup هم برای گرفتن Thread منتظر می‌مونن. این حالت رو با زمان انتظار عملیات Pool-dependent و میزان Concurrency تشخیص می‌دم، حتی اگر Event Loop JavaScript سالم باشه. محدود کردن کار سنگین یا انتقالش به Process جدا به جلوگیری از تداخل کمک می‌کنه.

**Example** Batch رمزنگاری PBKDF2 در کنار File Download باعث کند شدن fs.readFile می‌شه. Concurrency محدود یا جداسازی Workload در Process/Worker معماری رو بهتر می‌کنه.

**Follow-up** Thread Pool Queue، crypto، file system، noisy neighbor.

## 1237. libuv pool — When should pool size change?

چه زمانی اندازه Thread Pool را تغییر دهیم؟

> UV_THREADPOOL_SIZE تعداد Threadهای Pool libuv رو تنظیم می‌کنه و بهتره قبل از Startup Process مشخص بشه. بزرگ‌تر کردن Pool ممکنه برای بعضی عملیات I/O که زمان انتظار بالایی دارن مفید باشه، اما در CPU-bound اگر Threadها از CPU Quota بیشتر باشن هزینه Context Switching و Memory افزایش پیدا می‌کنه. اول نوع Workload و Bottleneck رو اندازه می‌گیرم و چند مقدار رو زیر بار نماینده مقایسه می‌کنم.

**Example** اگر بسیاری از عملیات fs منتظر I/O هستن، چند اندازه Pool رو زیر بار واقعی مقایسه می‌کنم. برای KDF CPU-intensive صرفاً زیاد کردن Pool احتمالاً مشکل رو منتقل می‌کنه.

**Follow-up** UV_THREADPOOL_SIZE، OS scheduling، CPU quotas، benchmark.

**کلیدواژه‌ها** UV_THREADPOOL_SIZE libuv pool sizing

## 1238. libuv pool — How do you protect short tasks?

چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟

> برای اینکه عملیات کوتاه پشت کارهای حجیم معطل نشن، Batchهای سنگین رو با Concurrency Limit و Queue محدود مدیریت می‌کنم. اگر دو Workload Target Latency متفاوت دارن، Bulkhead یا Process جدا با Pool و Resource مستقل استفاده می‌کنم. Queue Wait و Service Time رو جدا ثبت می‌کنم تا ببینم آیا جداسازی واقعاً p99 درخواست‌های حساس رو بهتر کرده.

**Example** برای Image Processing صف با ۴ Worker محدود در یک Process جدا می‌ذارم تا File Metadata و DNS Requestهای API تعاملی معطل نشن.

**Follow-up** Bulkhead، bounded queue، thread pool saturation، prioritization.

## 1239. Worker threads — Why use a worker pool?

چرا از Worker Pool استفاده کنیم؟

> ساخت Worker Thread به ازای هر Request هزینه ساخت V8 Isolate، Memory و Startup داره. Worker Pool تعداد محدودی Worker رو آماده نگه می‌داره و Jobها رو از Queue کنترل‌شده به اون‌ها تحویل می‌ده. با این کار CPU Parallelism رو در حد ظرفیت استفاده می‌کنم و Backpressure دارم. برای Timeout، Crash Worker، پاسخ Job و Cleanup هم قرارداد مشخص در نظر می‌گیرم.

**Example** برای تولید PDFهای CPU-bound یک Pool محدود دارم و Taskها با Job ID ارسال می‌شن. HTTP Handler سریع کار رو Queue می‌کنه یا منتظر نتیجه با Deadline می‌مونه.

**Follow-up** Worker pool، backpressure، async resource، process isolation.

**کلیدواژه‌ها** worker pool worker threads CPU intensive

## 1240. Worker threads — How many workers should run?

تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

> تعداد Workerها رو با CPU قابل استفاده برای Process و نوع کار تعیین می‌کنم. اگر Pod محدودیت دو vCPU داره، ده Worker CPU-bound معمولاً ظرفیت واقعی بیشتری نمی‌سازه و رقابت Scheduler و مصرف RAM رو بالا می‌بره. برای Event Loop اصلی Headroom در نظر می‌گیرم، سپس چند اندازه Worker Pool رو با p99، Throughput و CPU Throttling Benchmark می‌کنم.

**Example** Pod با ۲ vCPU، Main Thread و Workerها برای همون بودجه رقابت می‌کنن. با ۱ و ۲ Worker تست می‌کنم و Throughput و Latency API رو مقایسه می‌کنم.

**Follow-up** os.availableParallelism، cgroup limits، context switching، pool sizing.

## 1241. Worker threads — What does structured clone cost?

Structured Clone چه هزینه‌ای دارد؟

> وقتی Object رو با postMessage به Worker می‌فرستم، معمولاً Structured Clone برای انتقال داده انجام می‌شه و کپی یا Serialization می‌تونه هزینه CPU و حافظه داشته باشه. مخصوصاً ارسال Bufferهای حجیم در هر Job ممکنه سود Parallelism رو از بین ببره. حجم پیام و زمان انتقال رو اندازه می‌گیرم و در صورت مناسب بودن از TransferList یا SharedArrayBuffer با Synchronization صریح استفاده می‌کنم.

**Example** اگر فایل ۱۰۰MB رو به Worker بفرستم، Copy Payload می‌تونه Latency زیادی قبل از محاسبه ایجاد کنه. Transfer List یا پردازش Stream/Chunk رو بررسی می‌کنم.

**Follow-up** structured clone، ArrayBuffer transfer، SharedArrayBuffer، serialization.

## 1242. Worker threads — When can a transfer list help?

چه زمانی Transfer List کمک می‌کند؟

> TransferList اجازه می‌ده مالکیت یک ArrayBuffer قابل انتقال از یک Worker به Worker دیگه منتقل بشه و نیاز به Copy تمام محتوا کمتر بشه. بعد از انتقال، Buffer اصلی در سمت فرستنده Detach می‌شه و نباید دوباره استفاده بشه. این روش برای داده حجیم و مالکیت مشخص مناسبه؛ برای Bufferهای Pool-backed باید محدودیت انتقال و اثر روی Viewهای مشترک رو بررسی کنم.

**Example** برای یک Uint8Array با ArrayBuffer اختصاصی، worker.postMessage(bytes,[bytes.buffer]) ارسال می‌کنم و بعد دیگه از Buffer قبلی استفاده نمی‌کنم.

```js
const bytes = new Uint8Array(1024); // dedicated ArrayBuffer
worker.postMessage({ bytes }, [bytes.buffer]);
// The sender's ArrayBuffer is detached after transfer.
console.log(bytes.byteLength); // 0
```

**Follow-up** Transferable، detached buffer، pooled Buffer limitations، Atomics.

## 1243. Worker threads — What if a worker exits mid-job?

اگر Worker وسط Job متوقف شد چه کنیم؟

> Worker ممکنه در وسط Job با Error یا Exit متوقف بشه. در Pool، هر Job رو با شناسه و وضعیت In-flight ثبت می‌کنم و هنگام Exit Promise متناظر رو Reject یا طبق Policy دوباره Queue می‌کنم. برای کار دارای Side Effect فقط وقتی Retry امنه انجامش می‌دم و Idempotency رو در نظر می‌گیرم. Worker تازه ساخته می‌شه و Deadline Job جلوی انتظار نامحدود رو می‌گیره.

**Example** Job ساخت گزارش Worker Crash می‌کنه. نتیجه ناقص با temporary key ذخیره و بعد از Restart Job از وضعیت ثبت‌شده با همون ID تکرار می‌شه.

**Follow-up** Worker error/exit، job timeout، retry budget، idempotency.

## 1244. Heap diagnostics — Why compare post-GC baselines?

چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟

> بالا و پایین رفتن Heap بین GCها طبیعیه. برای تشخیص Memory Leak بهتره روند حافظه اشیای باقی‌مانده بعد از GC رو زیر Workload مشابه ببینم. اگر Baseline بعد از چند چرخه مرتب رشد کنه، احتمال Retention ناخواسته وجود داره. این روند رو با RSS، Count اشیای مشکوک و Heap Snapshot مقایسه می‌کنم؛ بالا بودن Heap به تنهایی برای نتیجه‌گیری کافی نیست.

**Example** WebSocketها رو بارها Connect/Disconnect می‌کنم. اگر Heap بعد از دوره‌های GC همچنان بالا بره و Socket Retainer زیاد بشه، Listener Cleanup رو بررسی می‌کنم.

**Follow-up** GC baseline، soak test، heap snapshot، memory leak.

## 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

> heapUsed مقدار حافظه مصرفی Objectهای JavaScript داخل V8 Heap رو نشون می‌ده، heapTotal اندازه Heap تخصیص‌یافته و RSS کل حافظه Resident Process شامل Heap، Native Memory، Code و Stack رو شامل می‌شه. external و arrayBuffers هم برای بررسی Buffer و حافظه بیرون از Heap مهمن. اگر RSS رشد می‌کنه ولی heapUsed ثابت مونده، علاوه بر JS Objectها سراغ Buffer، Native Addon و Memory Allocator می‌رم.

**Example** در Upload بزرگ heapUsed ثابت ولی external و RSS بالا می‌رن. Stream Buffering و Retention Native Bufferها رو بررسی می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

**Follow-up** process.memoryUsage، external، arrayBuffers، fragmentation.

**کلیدواژه‌ها** RSS heapUsed heapTotal external arrayBuffers process.memoryUsage

## 1246. Heap diagnostics — What is retained size?

Retained Size در تحلیل Heap چیست؟

> Retained Size در Heap Snapshot یعنی با حذف یک Object مشخص، حدود چه مقدار حافظه از Objectهایی که فقط از طریق اون قابل دسترسی‌اند می‌تونه آزاد بشه. Shallow Size فقط خود Object رو می‌سنجه. ممکنه یک Map کوچک Retained Size خیلی بزرگی داشته باشه چون Reference به هزاران Session رو نگه می‌داره. برای پیدا کردن Leak از Dominator Tree و مسیر Retainer کمک می‌گیرم.

**Example** یک Closure چند Byte منطقی ممکنه به Array بزرگی از داده Request Reference داشته باشه و از طریق Global Listener چند MB حافظه نگه داره.

**Follow-up** Retainers، Dominator tree، GC roots، Heap Snapshot.

## 1247. Heap diagnostics — How do you compare heap snapshots?

چطور دو Heap Snapshot را مقایسه کنیم؟

> برای بررسی Memory Leak، در وضعیت پایه یک Heap Snapshot می‌گیرم، Workload مشخصی رو اجرا می‌کنم و بعد از فرصت مناسب برای GC دوباره Snapshot می‌گیرم. در Comparison View تعداد و Retained Size Objectهای رشدکرده رو بررسی می‌کنم و Retaining Path رو تا GC Root دنبال می‌کنم. معمولاً Listener، Cache، Timer یا Closureی پیدا می‌شه که Reference رو زنده نگه داشته. بعد از اصلاح همان Workload رو تکرار می‌کنم.

**Example** در Socket Gateway قبل و بعد از هزار Connect/Disconnect، تعداد Socket و Listener باقی‌مونده رو مقایسه می‌کنم و مسیر Reference به EventEmitter رو پیدا می‌کنم.

**Follow-up** Chrome DevTools Memory، comparison view، writeHeapSnapshot، retaining path.

**کلیدواژه‌ها** heap snapshot Chrome DevTools memory leak retaining path

## 1248. Heap diagnostics — Why isolate heap snapshots?

چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟

> گرفتن Heap Snapshot عملیاتی سنگین هست و می‌تونه اجرای Process رو برای مدتی متوقف کنه و حافظه قابل توجه اضافه مصرف کنه. اگر Pod نزدیک Memory Limit باشه حتی احتمال Restart وجود داره. برای بررسی Incident یک Replica کم‌ترافیک یا محیط نماینده انتخاب می‌کنم، ظرفیت کافی در نظر می‌گیرم و مسیر امن دسترسی به Snapshot رو رعایت می‌کنم، چون Objectهای حساس ممکنه داخلش باشن.

**Example** در Production یک Pod قابل جایگزینی رو از ترافیک Drain و بعد Snapshot می‌گیرم تا درخواست کاربر قطع نشه و Secretهای حافظه رو محافظت می‌کنم.

**Follow-up** Heap Snapshot overhead، OOM، drain، access control.

## 1249. Allocation pressure — What is allocation rate?

Allocation Rate چیست؟

> Allocation Rate نشون می‌ده Process در واحد زمان چه مقدار Object یا حافظه جدید تخصیص می‌ده. حتی اگر بیشتر Objectها کوتاه‌عمر باشن و Leak نداشته باشیم، Allocation زیاد باعث دفعات بیشتر GC و مصرف CPU می‌شه. با Allocation Profiling مسیرهایی که Objectهای حجیم یا تعداد زیادی Object می‌سازن رو پیدا می‌کنم و ارتباطش رو با Throughput و GC Duration می‌سنجم.

**Example** در هر API Response اگر چند بار Arrayهای بزرگ را map/filter و clone کنم، تعداد Allocation بالا می‌ره و GC بیشتر اجرا می‌شه.

**Follow-up** Allocation profiling، GC frequency، object churn، heapUsed.

## 1250. Allocation pressure — Why can short-lived allocations hurt?

چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟

> Objectهای کوتاه‌عمر معمولاً نسبتاً سریع در نسل جوان Heap جمع‌آوری می‌شن، ولی اگر با نرخ بسیار زیاد ساخته بشن، هزینه Allocation و GC بالا می‌ره. مثلاً ساخت Arrayهای موقت متعدد برای هر Request می‌تونه Tail Latency رو افزایش بده. قبل از ایجاد Object Pool دستی، Allocation Profile می‌گیرم و کپی‌ها یا Transformationهای غیرضروری رو کم می‌کنم.

**Example** در Transformation لیست ۱۰هزار Order، ساخت چند Intermediate Array باعث Allocation اضافی می‌شه؛ Projection مستقیم و یک Pass رو Benchmark می‌کنم.

**Follow-up** Young generation، minor GC، allocation pressure، ephemeral objects.

## 1251. Allocation pressure — How do you reduce object churn?

چطور ساخت اشیای موقت را کاهش دهیم؟

> برای کاهش Object Churn اول با Profile می‌فهمم کدوم مسیرها Object و Buffer زیاد می‌سازن. معمولاً Projection کوچک‌تر دیتابیس، حذف map/filterهای تکراری روی داده حجیم و Streaming کمک می‌کنه. Reuse کردن Object فقط وقتی مناسبه که مالکیت و Mutation کنترل باشه، چون در Node چند Request می‌تونن State مشترک رو خراب کنن. نتیجه رو با Allocation Rate و Latency اندازه می‌گیرم.

**Example** برای DTO، یک map با destructuring ساده به جای ساخت چند Copy متوالی استفاده می‌کنم و خروجی رو با Contract Test بررسی می‌کنم.

**Follow-up** Allocation Profile، structural sharing، object pooling trade-off.

## 1252. Allocation pressure — Why not increase heap size blindly?

چرا بی‌دلیل Heap Size را بالا نبریم؟

> بالا بردن max-old-space-size ممکنه زمان وقوع OOM رو عقب بندازه یا برای Workloadی که واقعاً Heap بزرگ لازم داره کمک کنه. اگر علت رشد Heap یک Reference نگه‌داشته‌شده باشه، Leak ادامه پیدا می‌کنه و ممکنه Pauseهای GC سنگین‌تر بشن. قبل از افزایش Heap، Memory Limit Container، RSS و Heap پس از GC رو بررسی می‌کنم و علت Retention یا Allocation رو پیدا می‌کنم.

**Example** اگر heapUsed بعد از GC هر دقیقه بالا می‌ره، ابتدا Retaining Path و Cache Bound رو Fix می‌کنم. max-old-space-size رو فقط طبق Memory Budget و Profile تنظیم می‌کنم.

**Follow-up** V8 heap limits، --max-old-space-size، RSS، cgroup memory limit.

## 1253. Allocation pressure — Can a small buffer retain a large allocation?

آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟

> در Buffer و TypedArray، یک View کوچک ممکنه به همون Backing Array بزرگ اشاره کنه. تا وقتی View زنده‌ست Allocation اصلی هم می‌تونه باقی بمونه. اگر فقط چند بایت از فایل حجیم رو برای Cache طولانی لازم دارم، یک Copy مستقل و کوچک می‌سازم تا Reference به Buffer بزرگ نگه ندارم. برای تصمیم این کار اندازه و طول عمر داده رو در نظر می‌گیرم.

**Example** از فایل ۵۰MB فقط Header ۱KB رو در Cache ذخیره می‌کنم. Buffer.from(buffer.subarray(0,1024)) کپی جدا ایجاد می‌کنه تا Reference به Buffer بزرگ باقی نمونه.

```js
const large = Buffer.alloc(50 * 1024 * 1024);
const view = large.subarray(0, 1024); // shares allocation
const header = Buffer.from(view);    // copies only the 1 KB header
// Keep header and release references to large and view.
```

**Follow-up** Buffer.slice/subarray، ArrayBuffer، external memory، copy vs view.

**کلیدواژه‌ها** buffer subarray slice backing allocation memory

## 1254. Stream internals — What does highWaterMark control?

پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟

> highWaterMark آستانه Buffering در Stream هست. در Writable وقتی Buffer به این آستانه می‌رسه، write می‌تونه false برگردونه تا Producer قبل از ارسال بیشتر منتظر drain بمونه. در Readable هم روی میزان داده Bufferشده اثر داره. highWaterMark محدودیت قطعی حافظه نیست و یک Chunk می‌تونه از آستانه بزرگ‌تر باشه. اندازه مناسب رو با نوع داده، تعداد Streamهای همزمان و Throughput می‌سنجم.

**Example** برای خواندن فایل با createReadStream و Writable کند، highWaterMark متناسب با Chunk و Latency تنظیم می‌کنم. صرفاً بزرگ‌تر کردنش می‌تونه RAM مصرفی همزمانی زیاد رو بالا ببره.

**Follow-up** Readable/Writable buffer، drain، backpressure، objectMode.

**کلیدواژه‌ها** highWaterMark stream backpressure

## 1255. Stream internals — What changes in object mode?

در Object Mode چه چیزی در Stream تغییر می‌کند؟

> در Object Mode، Stream به جای Byte با Objectهای JavaScript کار می‌کنه و highWaterMark تعداد Objectها رو محدود می‌کنه. اگر هر Object یک Payload بزرگ یا Reference به Buffer حجیم داشته باشه، تعداد کم هم می‌تونه Memory زیادی مصرف کنه. برای Pipeline پردازش پیام علاوه بر Object Count، حداکثر اندازه ورودی و تعداد Pipelineهای همزمان رو کنترل می‌کنم.

**Example** CSV Parser رکورد به صورت Object می‌ده. highWaterMark=16 یعنی حدود ۱۶ Object در Buffer مدنظر هست و هر رکورد بسیار بزرگ همچنان ممکنه حافظه زیادی بگیره.

**Follow-up** objectMode، highWaterMark، Transform Stream، null EOF.

## 1256. Stream internals — What does write returning false mean?

اگر stream.write مقدار false برگرداند یعنی چه؟

> Writable.write وقتی false برمی‌گردونه به این معنیه که داده پذیرفته شده ولی Buffering به آستانه highWaterMark رسیده. Producer باید فعلاً نوشتن رو متوقف کنه و بعد از drain ادامه بده. اگر بدون توجه به false همچنان write کنم، داده داخل RAM جمع می‌شه. در عمل pipeline یا async iteration همراه Backpressure مدیریت این وضعیت رو ساده‌تر می‌کنه.

**Example** در نوشتن دستی فایل، برای هر Chunk write می‌زنم و اگر false بود await once(writable,'drain') انجام می‌دم. pipeline برای مسیر معمول امن‌تر و ساده‌تره.

```js
const { once } = require('node:events');
async function writeChunk(writable, chunk, signal) {
  signal.throwIfAborted();
  if (!writable.write(chunk)) {
    await once(writable, 'drain', { signal });
  }
}
// The caller owns the stream lifecycle and aborts on disconnect/close.
```

**Follow-up** drain، write return value، writableLength، error handling.

**کلیدواژه‌ها** write false drain writable backpressure

## 1257. Stream internals — Why use pipeline instead of manual piping?

چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟

> pipeline در Node Stream چند مرحله مثل Readable، Transform و Writable رو به هم وصل می‌کنه و مدیریت Error، پایان و Destroy منابع رو در مسیر Failure هماهنگ می‌کنه. در pipe دستی به Listenerهای Error و احتمال باقی موندن Resource باید دقت بیشتری داشته باشم. نسخه Promise-based pipeline اجازه می‌ده عملیات رو await کنم و با AbortSignal خاتمه کنترل‌شده در نظر بگیرم.

**Example** برای فشرده کردن فایل و نوشتن خروجی، await pipeline(readable, createGzip(), writable) می‌زنم تا خطای هر Stage به Caller منتقل و منابع جمع بشن.

```js
const { pipeline } = require('node:stream/promises');
const { createReadStream, createWriteStream } = require('node:fs');
const { createGzip } = require('node:zlib');
async function compress(input, output) {
  await pipeline(createReadStream(input), createGzip(), createWriteStream(output));
}
```

**Follow-up** pipeline callback/promises، AbortSignal، finished، cleanup.

**کلیدواژه‌ها** stream pipeline pipe error cleanup

## 1258. Stream internals — How do you stop work after disconnect?

چطور بعد از قطع اتصال Client پردازش را متوقف کنیم؟

> اگر Client هنگام دریافت گزارش قطع بشه، ادامه Query یا Stream ممکنه CPU، حافظه و Connection Pool رو بی‌دلیل درگیر کنه. Disconnect مناسب را روی Response یا Request تشخیص می‌دم، سپس AbortController یا Cancellation API رو به عملیات پایین‌دستی منتقل می‌کنم. Streamها و Resourceهای باز رو در finally آزاد می‌کنم و توجه دارم که AbortSignal فقط در Dependencyهایی اثر واقعی داره که از Cancellation پشتیبانی کنن.

**Example** در دانلود گزارش req/res close رو با وضعیت completion بررسی می‌کنم و Query Cursor و Stream فایل رو در خروج زودهنگام آزاد می‌کنم.

```js
const { pipeline } = require('node:stream/promises');
const { createReadStream } = require('node:fs');
async function download(file, res) {
  const controller = new AbortController();
  res.once('close', () => {
    if (!res.writableFinished) controller.abort();
  });
  await pipeline(createReadStream(file), res, { signal: controller.signal });
}
```

**Follow-up** AbortSignal، HTTP close، pipeline، resource lifecycle.

## 1259. Serialization — Why can JSON.stringify block requests?

چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟

> JSON.stringify یک عملیات Synchronous روی JavaScript Thread هست. وقتی Object بزرگ، Nested یا دارای toJSON پرهزینه باشه، Serialization می‌تونه Event Loop رو برای مدت قابل توجهی متوقف کنه. مراقب DTO و حجم Response هستم، از Pagination و Projection داده استفاده می‌کنم و برای Exportهای بزرگ فرمت Streamable در نظر می‌گیرم. CPU Profile و اندازه Payload کمک می‌کنن هزینه واقعی رو پیدا کنم.

**Example** Endpoint خروجی همه سفارش‌های یک سال رو به JSON بزرگ تبدیل می‌کنه. Projection، Pagination، NDJSON یا Export Job رو بر اساس Use Case انتخاب می‌کنم.

**Follow-up** Serialization cost، JSON.parse، event loop delay، memory usage.

## 1260. Serialization — How do you reduce serialization cost?

چطور هزینه Serialization داده را کاهش دهیم؟

> برای کم کردن هزینه Serialization ابتدا فیلدهای غیرضروری و Relationهای حجیم رو از Query و DTO حذف می‌کنم. در API لیست از Pagination استفاده می‌کنم تا Node مجبور به ساخت یک Object Graph بزرگ نباشه. اگر Response ثابت و قابل Cache باشه، Serialization تکراری رو می‌شه کاهش داد. قبل و بعد اندازه Body، CPU Time، Allocation و Latency رو بررسی می‌کنم.

**Example** به جای Load کردن Entityهای کامل Order با Relation، فقط id و status و amount برای لیست UI انتخاب می‌کنم و حجم Payload و CPU Profile رو مقایسه می‌کنم.

**Follow-up** Projection، DTO، schema-based serialization، compression.

## 1261. Serialization — Why stream large JSON as NDJSON?

چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

> NDJSON هر رکورد رو در یک خط JSON مستقل ارسال می‌کنه و برای پردازش تدریجی dataset حجیم مناسبه. برخلاف آرایه JSON کامل، Consumer می‌تونه هر خط رو قبل از پایان کل Response بخونه و پردازش کنه. با Stream و Backpressure حافظه Server و Client رو محدود نگه می‌دارم. قرارداد خطا و قطع شدن Stream باید مشخص باشه چون پاسخ ممکنه بعد از ارسال بعضی رکوردها Fail بشه.

**Example** برای Export میلیون رکورد، Cursor دیتابیس هر Batch رو به NDJSON منتقل می‌کنه و Writer با Backpressure خروجی می‌ده.

**Follow-up** Streaming JSON، content type، cursor pagination، partial failure.

## 1262. Serialization — How do you handle accidental circular data?

با داده دارای Circular Reference ناخواسته چه کنیم؟

> اگر Object Graph دارای Reference حلقوی باشه، JSON.stringify معمولاً خطای Circular Structure می‌ده. این وضعیت در Entityهای ORM با Relation دوطرفه رایجه. به جای ارسال مستقیم Domain Entity، DTO مشخص با فیلدهای لازم تعریف می‌کنم و Relation رو در صورت نیاز با ID نمایش می‌دم. حذف تصادفی فیلدها با Replacer عمومی می‌تونه قرارداد API رو مبهم کنه.

**Example** Order.customer.orders دوباره به Order اشاره می‌کنه. در Response فقط customerId و فیلدهای لازم را Map می‌کنم تا Loop و Data Exposure ایجاد نشه.

**Follow-up** Circular references، DTO mapping، serializer replacer، TypeORM relations.

## 1263. Serialization — How do you measure payload improvement?

چطور اثر کاهش Payload را اندازه بگیریم؟

> بهبود Payload رو فقط با حجم قبل و بعد نمی‌سنجم. اندازه Uncompressed و Transferred، CPU Serialization، Network Time، p95 سمت Client و Error Rate رو برای یک Workload نماینده بررسی می‌کنم. اگر فیلد کم شده ولی Client مجبور به Requestهای بیشتر بشه، هزینه End-to-End ممکنه ثابت بمونه یا افزایش پیدا کنه. انتخاب DTO باید متناسب با Use Case مصرف‌کننده باشه.

**Example** پس از حذف Fieldهای اضافه، Payload لیست از ۵۰۰KB به ۸۰KB می‌رسه؛ p95 API، bytes on wire و زمان Render Client رو مقایسه می‌کنم.

**Follow-up** Content-Length، compression ratio، network latency، CPU budget.

## 1264. HTTP connection reuse — Why reuse TCP connections?

چرا از اتصال TCP دوباره استفاده می‌کنیم؟

> هر بار ایجاد Connection جدید ممکنه DNS، TCP Handshake و TLS Negotiation داشته باشه. با Connection Reuse یا Keep-Alive، درخواست‌های بعدی می‌تونن روی اتصال موجود ارسال بشن و Latency و هزینه CPU کمتر بشه. Agent یا Client Pool رو در Lifecycle سرویس Reuse می‌کنم و حداکثر Socket، Idle Timeout و Deadline رو مطابق ظرفیت Dependency تنظیم می‌کنم.

**Example** PaymentClient به API بانک چند درخواست در دقیقه می‌فرسته. Client/Agent مشترک نگه می‌دارم تا برای هر درخواست Connection جدید ساخته نشه.

**Follow-up** HTTP Agent، Undici Pool، keep-alive، TLS reuse، socket limits.

## 1265. HTTP connection reuse — How do you bound sockets per origin?

چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟

> در HTTP Client می‌تونم تعداد Connectionهای همزمان به یک Origin رو با Pool یا Agent محدود کنم. در Node HTTP Agent گزینه maxSockets برای هر Origin هست و maxTotalSockets محدودیت کلی ایجاد می‌کنه. اگر تعداد درخواست‌ها از ظرفیت Connection بیشتر بشه، بخشی از اون‌ها منتظر می‌مونن. پس علاوه بر Socket Count، Queue Wait و Deadline رو هم کنترل می‌کنم تا Downstream زیر فشار از کار نیفته.

**Example** Payment Service فقط ۲۰ اتصال مجاز به Provider داره؛ Pool رو محدود می‌کنم و درخواست اضافه با Deadline یا Queue کنترل‌شده منتظر می‌مونه.

```js
const { Agent } = require('node:https');
const agent = new Agent({
  keepAlive: true,
  maxSockets: 20,
  maxTotalSockets: 50,
});
// Reuse this agent in https.request options; destroy it at shutdown.
```

**Follow-up** http.Agent، maxSockets، Undici connections، pool saturation.

**کلیدواژه‌ها** http agent maxSockets maxTotalSockets undici pool

## 1266. HTTP connection reuse — What causes a stale keep-alive socket?

چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟

> یک Keep-Alive Socket ممکنه از دید Client هنوز قابل استفاده باشه ولی Load Balancer یا Server طرف مقابل به خاطر Idle Timeout اون رو بسته باشه. تلاش برای استفاده مجدد از چنین اتصالی گاهی به ECONNRESET منجر می‌شه. Idle Timeout دو سمت و Connection Pool رو بررسی می‌کنم و Retry رو فقط برای عملیات امن یا دارای Idempotency و داخل Deadline انجام می‌دم.

**Example** اگر Provider بعد ۵ ثانیه Idle ارتباط رو می‌بنده، Idle Timeout Client و Pool رو تنظیم می‌کنم و فقط Request قابل Retry با Idempotency مجاز رو دوباره می‌فرستم.

**Follow-up** ECONNRESET، keep-alive timeout، stale connections، retries.

## 1267. HTTP connection reuse — Why consume or cancel response bodies?

چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟

> در HTTP Client اگر Body پاسخ رو کامل نخونم یا به شکل مناسب Cancel نکنم، Connection ممکنه برای Reuse آماده نشه و Resourceهای Pool اشغال بمونن. در مسیر success و error مشخص می‌کنم Body مصرف می‌شه یا Abort/Destroy مناسب انجام می‌دم. مخصوصاً Fetchهای پرتعداد با پاسخ بزرگ اگر Cleanup نداشته باشن ممکنه Pool Saturation و حافظه بالا ایجاد کنن.

**Example** در fetch اگر status ناموفق بود، body رو با response.body?.cancel() یا خواندن محدود Error Body مدیریت می‌کنم تا منابع شبکه معطل نمونن.

**Follow-up** Undici، response.body، drain/cancel، connection reuse.

## 1268. HTTP connection reuse — Connect timeout or total deadline?

تفاوت Connection Timeout و Deadline کل درخواست چیست؟

> Connect Timeout سقف زمان برقراری Connection رو کنترل می‌کنه ولی Total Deadline باید کل Operation، از Pool Wait و DNS تا دریافت Response رو پوشش بده. اگر فقط Connect Timeout داشته باشم، یک Server که اتصال رو می‌پذیره اما جواب نمی‌ده ممکنه همچنان Request رو معطل کنه. Deadline کلی رو به Dependencyهای داخلی منتقل و در صورت پشتیبانی با AbortSignal عملیات رو لغو می‌کنم.

**Example** Checkout 800ms Budget برای بانک داره؛ Connect ممکنه 100ms و Total 800ms باشه. اگر یه Attempt 600ms گرفت، Retry نباید Budget کلی رو رد کنه.

**Follow-up** Timeout budget، read timeout، AbortSignal، retries.

## 1269. Database bottlenecks — What is the first pool metric to inspect?

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

> وقتی API کند شده و Trace زمان DB بالایی نشون می‌ده، قبل از تغییر Query زمان انتظار دریافت Connection از Pool رو از Query Execution Time جدا می‌کنم. Pool Wait، Active/Idle Connection و طول Transactionها می‌گن آیا ظرفیت Connection در اشغاله یا SQL واقعاً کند اجرا می‌شه. افزایش Pool بدون بررسی ظرفیت Database می‌تونه تعداد Queryهای رقابتی و Lock Wait رو بیشتر کنه.

**Example** در PostgreSQL Query p95=20ms ولی انتظار Pool=600ms هست. Long Transactionها و Client release رو بررسی می‌کنم قبل از افزایش max pool.

**Follow-up** Connection pooling، acquisition time، pg_stat_activity، saturation.

**کلیدواژه‌ها** database connection pool acquisition wait pool saturation

## 1270. Database bottlenecks — How do you find a leaked client?

چطور Connection آزاد نشده را پیدا کنیم؟

> Connection Leak وقتی اتفاق می‌افته که Client از Pool گرفته بشه ولی در همه مسیرها Release نشه. روند Active Connection، Idle Transaction، انتظار Acquire و Stack یا Trace مسیر دریافت Client رو بررسی می‌کنم. در کد getConnection رو با try/finally جفت می‌کنم تا Exception هم باعث باقی موندن Resource نشه. در TypeORM همین نکته برای QueryRunner.release مهمه.

**Example** مسیر exception قبل client.release باعث اشغال Connection می‌شه. با try/finally و تست Failure، بعد از هر Request تعداد اتصال‌های فعال به سطح قبلی برمی‌گرده.

```js
async function loadOrder(pool, id) {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM orders WHERE id = $1', [id]);
    return result.rows[0];
  } finally {
    client.release();
  }
}
```

**Follow-up** pool.connect، client.release، QueryRunner.release، resource lifecycle.

## 1271. Database bottlenecks — Why can an idle transaction hurt throughput?

چرا تراکنش بیکار می‌تواند Throughput را کم کند؟

> Transaction باز حتی وقتی Query فعالی نداره ممکنه Connection و Lock نگه داره و در PostgreSQL بسته به وضعیت Transaction و Snapshot، مانع Cleanup بعضی نسخه‌های قدیمی داده بشه. از Sessionهای idle in transaction و Lock Wait مانیتور می‌گیرم. عملیات شبکه مثل تماس بانک رو خارج Transaction طولانی طراحی می‌کنم و Transaction رو فقط به تغییرات DB لازم محدود نگه می‌دارم.

**Example** بعد از BEGIN برای سفارش منتظر API بانک می‌مونیم و Connection برای چند ثانیه اشغال می‌شه. الگوی Saga/Outbox رو برای مراحل خارجی جدا بررسی می‌کنم.

**Follow-up** idle in transaction، MVCC، lock contention، statement timeout.

## 1272. Database bottlenecks — Can fewer concurrent queries be faster?

آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟

> Concurrency بیشتر تا وقتی Resource ظرفیت داشته باشه Throughput رو افزایش می‌ده. بعد از Saturation، Queryهای بیشتر برای CPU، Lock، Disk و Connection رقابت می‌کنن و زمان انتظار افزایش پیدا می‌کنه. با محدود کردن In-flight Queryها ممکنه p99 کمتر و Throughput مفید بیشتر بشه. اندازه کار همزمان و Pool رو با Load Test روی Database واقعی تنظیم می‌کنم.

**Example** ImportWorker با ۲۰۰ Query همزمان p99 بالا و TPS کمتر داره؛ با ۲۰ Query همزمان زیر بار واقعی Throughput پایدارتر می‌شه.

**Follow-up** Bounded concurrency، DB pool، saturation knee، load testing.

## 1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?

چطور مشکل N+1 را از SQL کند تشخیص دهیم؟

> N+1 معمولاً یعنی برای گرفتن یک لیست یک Query اجرا کنم و بعد برای هر Record یک Query جدا بزنم. ممکنه همه Queryها سریع باشن ولی تعداد Round Trip زیاد Latency و بار DB رو بالا می‌بره. در Trace، تعداد Query به ازای Request و طول هر Query رو می‌بینم. برای N+1 از JOIN یا Batch Loading مناسب و برای SQL کند از EXPLAIN ANALYZE و Index/Query Optimization کمک می‌گیرم.

**Example** لیست ۱۰۰ Order باعث ۱۰۱ Query customer می‌شه؛ از Join/Batch loading مناسب استفاده می‌کنم. اگر یک Query Join کند بود Index و Plan رو بررسی می‌کنم.

**Follow-up** Eager/lazy loading، DataLoader، EXPLAIN ANALYZE، Query count.

## 1274. Batch processing — Why not load the entire input?

چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟

> اگر برای Import فایل تمام داده رو وارد Array کنم، مصرف RAM با اندازه فایل رشد می‌کنه و GC Pressure بالا می‌ره. داده رو با Stream یا Cursor می‌خونم و در Batchهای محدود پردازش می‌کنم تا حافظه و تعداد عملیات همزمان مشخص بمونه. Checkpoint و Idempotency لازمه تا در صورت Failure از نقطه معتبر ادامه بدم. برای Backpressure سرعت Producer با ظرفیت DB تنظیم می‌شه.

**Example** CSV یک میلیون سطری رو Stream می‌کنم و Batchهای محدود برای Validation و Insert می‌سازم، نه اینکه readFile و split کل فایل انجام بدم.

```js
async function importRows(source, repository, batchSize = 500) {
  let batch = [];
  for await (const row of source) {
    batch.push(row);
    if (batch.length === batchSize) {
      await repository.insert(batch);
      batch = [];
    }
  }
  if (batch.length) await repository.insert(batch);
}
```

**Follow-up** Streaming، cursor pagination، highWaterMark، batch checkpoint.

## 1275. Batch processing — How do you choose batch size?

چطور Batch Size را انتخاب کنیم؟

> Batch Size مناسب به اندازه رکورد، هزینه Round Trip، ظرفیت RAM، محدودیت Parameter و طول Lock/Transaction بستگی داره. اندازه خیلی کوچک Query و Commitهای زیادی ایجاد می‌کنه و خیلی بزرگ می‌تونه Memory و Lock Wait رو بالا ببره. چند اندازه نماینده رو در Load Test مقایسه می‌کنم و بر اساس Throughput پایدار، p99 و مصرف منابع انتخاب می‌کنم.

**Example** برای Import سفارش ۱۰۰، ۵۰۰ و ۱۰۰۰ سطر رو تست می‌کنم. اگر ۱۰۰۰ سطر زمان Lock یا Retry Failure را زیاد کرد، Batch کوچک‌تر مناسب‌تره.

**Follow-up** Batch insert، transaction duration، max parameters، throughput.

## 1276. Batch processing — Why avoid one transaction per record?

چرا برای هر رکورد یک تراکنش جدا نگیریم؟

> Transaction جدا برای هر رکورد باعث زیاد شدن Round Trip و Commit overhead می‌شه و ممکنه زمان Import بسیار بالا بره. اگر Rule تجاری اجازه بده، رکوردهای یک Batch محدود رو در یک Transaction ثبت می‌کنم تا عملیات Set-based و تعداد Commit کمتر بشه. Scope Transaction نباید بیش از حد بزرگ باشه؛ Recovery، Lock Duration و رفتار رکورد خراب رو مشخص می‌کنم.

**Example** ۱۰هزار رکورد رو با Batchهای ۵۰۰تایی Insert می‌کنم و هر Batch رو Commit می‌زنم. خطا و Resume رو در سطح Batch ثبت می‌کنم.

**Follow-up** Bulk insert، WAL، transaction batching، atomicity trade-off.

## 1277. Batch processing — How do you resume after failure?

چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟

> در پردازش Batch به جای نگه داشتن Progress فقط در RAM، Checkpoint یا شناسه آخرین رکورد موفق رو به شکل معتبر ذخیره می‌کنم. در Restart از همان نقطه ادامه می‌دم و عملیات مقصد رو تا حد امکان Idempotent طراحی می‌کنم چون ممکنه آخرین Batch Commit شده ولی Checkpoint ثبت نشده باشه. وقتی داده و Checkpoint در DB یکسان هستن، ثبت اتمیکشون احتمال اختلاف رو کمتر می‌کنه.

**Example** ImportJob آخرین cursor یا batchId پردازش‌شده رو ذخیره می‌کنه. بعد از Restart از همون نقطه ادامه و با Unique Constraint موارد تکراری رو کنترل می‌کنم.

**Follow-up** Checkpoint، idempotency، transaction، cursor pagination.

## 1278. Batch processing — How do you isolate bad records?

چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟

> وجود یک رکورد خراب در Import نباید بدون Policy مشخص باعث Retry بی‌پایان کل فایل بشه. Validation اولیه، وضعیت هر Batch و خطای رکورد رو ثبت می‌کنم. بسته به نیاز اتمیک بودن، Batch کامل Rollback و بعد با اندازه کوچک‌تر بررسی می‌شه یا رکورد معیوب به مسیر Quarantine می‌ره. موفقیت جزئی و تعداد رکورد ردشده باید برای کاربر و عملیات قابل مشاهده باشه.

**Example** اگر CSV شامل چند Email نامعتبره، اون سطرها در Validation Report می‌رن و بقیه ثبت می‌شن. قطع DB باعث Retry تمام Batch قابل بازیابی می‌شه.

**Follow-up** Poison records، DLQ، savepoint، validation vs transient error.

## 1279. Parallel fan-out — What is the ideal serial latency?

Latency ایدئال اجرای سری چند عملیات چقدر است؟

> اگر Taskهای یک Operation کاملاً Serial اجرا بشن، زمان ایده‌آل مسیر تقریباً مجموع Latency تک‌تک اون‌هاست. قبل از Parallel کردن بررسی می‌کنم آیا Task دوم واقعاً به نتیجه اول وابسته‌ست یا فقط به خاطر نحوه کدنویسی پشت سرش اجرا می‌شه. Trace و Dependency Graph کمک می‌کنن بخش‌های قابل موازی‌سازی رو پیدا کنم، سپس ظرفیت Dependencyها و Failure Handling رو در نظر می‌گیرم.

**Example** اگر getProfile=100ms و getOrders=200ms و getAlerts=50ms باشن، سه await ترتیبی حدود 350ms زمان می‌برن.

**Follow-up** Sequential awaits، dependency graph، critical path، promise composition.

## 1280. Parallel fan-out — What is the ideal parallel latency?

Latency ایدئال اجرای موازی چند عملیات چقدر است؟

> اگر چند Request مستقل بدون محدودیت Resource همزمان اجرا بشن، زمان ایده‌آل پایان اون‌ها تقریباً برابر کندترین Task به علاوه سربار Coordination هست. Promise.all برای عملیات مستقل I/O مناسبه، اما با Reject شدن یکی از Promiseها الزاماً بقیه Cancel نمی‌شن. برای Fan-out زیاد، Concurrency Limit و Deadline در نظر می‌گیرم تا سریع‌تر شدن یک Request به Saturation کل سیستم منجر نشه.

**Example** همون سه API با Promise.all حدود 200ms طول می‌کشن، به شرطی که همزمانی ظرفیت مقصد رو پر نکنه.

```js
async function dashboard(id, profileApi, ordersApi, alertsApi) {
  const [profile, orders, alerts] = await Promise.all([
    profileApi.get(id), ordersApi.list(id), alertsApi.list(id),
  ]);
  return { profile, orders, alerts };
}
```

**Follow-up** Promise.all، bounded concurrency، critical path، parallelism vs concurrency.

## 1281. Parallel fan-out — Why can fan-out increase tail latency?

چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟

> وقتی یک Request به چند Dependency همزمان وابسته باشه، پاسخ نهایی اغلب باید منتظر کندترین اون‌ها بمونه. با افزایش تعداد Callها احتمال برخورد با یک پاسخ کندتر بیشتر می‌شه و Tail Latency می‌تونه بالا بره. در کنار محدود کردن Fan-out، بررسی می‌کنم کدوم داده‌ها اختیاری هستن، امکان Batch یا Cache وجود داره و کجا Timeout یا Fallback منطقیه.

**Example** Dashboard با ۲۰ API مستقل احتمال Tail Latency بالاتری نسبت به ۳ API داره. بخش غیرحیاتی رو Optional/Deferred و تعداد Callها رو کم می‌کنم.

**Follow-up** Tail at scale، partial response، timeout، bulkhead.

## 1282. Parallel fan-out — What is the critical path?

Critical Path چیست؟

> Critical Path طولانی‌ترین زنجیره از کارهای وابسته‌ایه که پایان Operation رو تعیین می‌کنه. اگر چند کار موازی دارم و فقط یکی کندتره، سریع‌تر کردن شاخه دیگر الزاماً زمان نهایی رو کاهش نمی‌ده. با Distributed Trace مسیر وابستگی Callها رو پیدا می‌کنم و اول زمان Wait یا Service Time روی Critical Path رو هدف می‌گیرم.

**Example** در Checkout، قیمت و موجودی موازی ولی Payment به هر دو وابسته‌ست. زمان کل تقریباً max(price,stock)+payment هست.

**Follow-up** DAG، parallel fan-out، serial dependencies، tracing.

## 1283. Parallel fan-out — When can redundant requests help?

چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟

> Hedged Request یعنی وقتی یک Read بیشتر از Threshold مشخص طول کشید، همان درخواست رو به Replica دیگری هم ارسال کنم و اولین پاسخ معتبر رو استفاده کنم. این روش ممکنه Tail Latency رو کم کنه ولی بار اضافی روی Dependency ایجاد می‌کنه. فقط برای عملیات امن یا کاملاً Idempotent و با Budget، Deadline و Cancellation مناسب به کار می‌برم. Consistency پاسخ Replicaها هم باید با نیاز محصول سازگار باشه. در Asynchronous Replication، یک Replica سریع ممکنه داده قدیمی داشته باشه، پس برای Read پس از Write حساس، Primary یا Replicaای که Version لازم رو دریافت کرده انتخاب می‌کنم. برای Catalog یا گزارش که Eventual Consistency قابل قبوله می‌تونم ترافیک Read رو بین Replicaها توزیع کنم. برای Strong Consistency مسیر خواندن و هماهنگی موردنیاز باید طبق تضمین Database تعیین بشه، حتی اگر هزینه شبکه و Latency بالاتری داشته باشه. علاوه بر p99، Replication Lag، Stale Read و بار اضافه ناشی از درخواست‌های تکراری رو اندازه می‌گیرم.

**Example** برای Search Read کند پس از p95 Probe به Replica دیگر ارسال می‌کنم؛ بازنده رو در صورت پشتیبانی Cancel می‌کنم. برای Charge Payment بدون تضمین Idempotency استفاده نمی‌کنم.

**Follow-up** Hedging، tail latency، request cancellation، retry budget، Strong Consistency، Eventual Consistency و Read-Your-Writes.

**کلیدواژه‌ها** hedged requests consistency strong consistency eventual consistency replication lag read replica read your writes stale read tail latency read scaling

## 1284. Load testing — What is an open workload model?

Open Workload Model در تست بار چیست؟

> در Open Workload Model نرخ شروع درخواست‌ها مستقل از سرعت پاسخ سرور تعیین می‌شه. اگر سرویس کند بشه، بار ورودی همچنان سعی می‌کنه با نرخ هدف وارد بشه و Queue و Overload دیده می‌شن. در Closed Model تعداد Userهای فعال مشخصه و هر User معمولاً بعد از پایان درخواست قبلی دوباره درخواست می‌ده. برای سرویس با RPS ورودی ثابت، Open Model نماینده بهتریه و Dropped Iteration رو هم گزارش می‌کنم.

**Example** در k6 از constant-arrival-rate برای ۱۰۰۰ RPS استفاده می‌کنم تا اگر API کند شد نرخ ورودی به شکل مصنوعی کم نشه؛ Dropped Iteration را هم بررسی می‌کنم.

**Follow-up** Open/closed workload، arrival rate، coordinated omission.

**کلیدواژه‌ها** open workload model constant arrival rate k6

## 1285. Load testing — What is coordinated omission?

Coordinated Omission چیست؟

> Coordinated Omission وقتی پیش میاد که Load Generator به خاطر کندی سیستم، Requestهای مورد انتظار در اون بازه رو شروع یا اندازه‌گیری نمی‌کنه. مثلاً اگر بعد از هر Response درخواست بعدی رو بفرسته، هنگام Stall تعداد نمونه‌هایی که باید وارد صف می‌شدن از دست می‌رن و p99 ممکنه بهتر از واقعیت به نظر برسه. از Arrival Rate مستقل و ثبت Dropped Iteration برای آشکار شدن چنین وضعیتی کمک می‌گیرم.

**Example** اگر سرور ۱ ثانیه Freeze شه و Generator فقط یک Request ثبت کنه، ۹۹ عملیات بالقوه معطل نادیده گرفته می‌شن. مدل ورود مستقل این مشکل رو بهتر آشکار می‌کنه.

**Follow-up** Open workload، histogram correction، HdrHistogram، tail latency.

**کلیدواژه‌ها** coordinated omission tail latency load testing

## 1286. Load testing — Why include a warm-up phase?

چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

> Node.js هنگام شروع کار ممکنه هزینه JIT Compilation، ایجاد Connection، Cache Miss و Initialization اولیه داشته باشه. با Warm-up قبل از اندازه‌گیری Steady-state اجازه می‌دم سیستم به وضعیت نماینده برسه. اگر Cold Start خودش سناریوی مهم محصوله، اون رو جدا اندازه می‌گیرم. شرایط Warm-up، Dataset و مدت Test باید در مقایسه نسخه‌ها ثابت بمونه.

**Example** قبل Load Test نود یک بازه چند دقیقه Workload ثابت اجرا می‌کنم تا Connectionها و Cache گرم بشن، سپس Metricهای اصلی رو ثبت می‌کنم.

**Follow-up** V8 JIT، cold start، steady state، benchmark reproducibility.

## 1287. Load testing — Why model realistic data skew?

چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟

> در Production درخواست‌ها معمولاً یکنواخت بین تمام داده‌ها توزیع نمی‌شن. تعداد کمی Product یا Tenant ممکنه بیشتر ترافیک رو داشته باشن و باعث Hot Key، Redis Cache Hit متفاوت یا Lock Contention بشن. برای Load Test از Dataset نماینده و توزیع مشابه رفتار واقعی استفاده می‌کنم. در مقایسه Cache و Index می‌سنجم نتیجه فقط محصول توزیع Random مصنوعی نباشه.

**Example** اگر ۵٪ کالاها ۸۰٪ Readها رو دارن، Load Test کاملاً Random hit ratio و contention واقعی Redis/DB رو بازنمایی نمی‌کنه.

**Follow-up** Zipf distribution، hot key، tenant skew، cache hit ratio.

## 1288. Load testing — How do you detect a generator bottleneck?

چطور گلوگاه مولد بار را تشخیص دهیم؟

> گاهی Load Generator خودش به سقف CPU، Network، Connection یا تعداد Virtual User می‌رسه. در این حالت ممکنه Throughput هدف ایجاد نشه در حالی که سیستم Backend ظرفیت آزاد داره. Metricهای Client مثل Dropped Iteration، CPU، نرخ ارسال واقعی و Socket Error رو همراه Metric سرور بررسی می‌کنم. در صورت نیاز مولد بار رو از Server جدا یا توزیع‌شده اجرا می‌کنم.

**Example** k6 روی لپ‌تاپ CPU ۱۰۰٪ و dropped iterations داره درحالی‌که API CPU ۴۰٪ هست. Generator توزیع‌شده یا ظرفیت بیشتر استفاده می‌کنم.

**Follow-up** Load generator saturation، distributed load test، network limits.

## 1289. Capacity limits — What is the CPU throughput ceiling?

حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟

> برای کار CPU-bound می‌تونم سقف ایده‌آل Throughput رو از ظرفیت CPU قابل استفاده تقسیم بر CPU Time هر Request برآورد کنم. مثلاً یک Core حدود یک ثانیه CPU در هر ثانیه داره، پس Requestی با ۵ms CPU حداکثر نظری حدود ۲۰۰RPS می‌ده. در اجرا GC، Scheduling، Shared Resource و SLO ظرفیت واقعی رو تغییر می‌دن. با Load Test نقطه امن پایین‌تر از سقف نظری رو تعیین می‌کنم.

**Example** اگر هر Request حدود ۵ms CPU و یک Core کامل داشته باشم، سقف ایده‌آل ۲۰۰ Request/s هست. زیر SLO و Headroom عملی کمتر تعیین می‌کنم.

**Follow-up** CPU service demand، core capacity، throughput، cgroup quota.

## 1290. Capacity limits — Why leave headroom?

چرا Headroom یا ظرفیت ذخیره داشته باشیم؟

> Headroom بخشی از ظرفیت رزرو سیستم برای Burst، GC، Rolling Deployment و خرابی Replica هست. اگر همه Podها نزدیک Saturation باشن، از دست رفتن یک Pod بار بقیه رو بیشتر و Queue Wait رو شدیدتر می‌کنه. مقدار Headroom رو بر اساس p99 در بار عادی و سناریوی N-1 Capacity می‌سنجم و HPA رو طوری تنظیم می‌کنم که Scale-out قبل از تمام شدن ظرفیت اتفاق بیفته. برای High Availability باید Instanceهای مستقل در Failure Domainهای متفاوت داشته باشم، Health Check و Load Balancer روی حذف Instance ناسالم درست عمل کنن و Dependencyهای Stateful مثل Database هم Failover داشته باشن. ظرفیت سرویس رو در حالت خرابی یک Pod یا Zone با توجه به SLO، Error Rate، Throughput و زمان بازیابی آزمایش می‌کنم. Autoscaling برای بار افزایشی مناسبه، اما به دلیل زمان راه‌اندازی Instance جدید باید ظرفیت رزرو، Backpressure و Load Shedding هم در نظر گرفته شوند.

**Example** فرض کن چهار Pod داریم و ظرفیت امن هر Pod زیر SLO برابر ۵۰۰RPS است. با بار ۱۴۰۰RPS، اگر یک Pod از دست بره، سه Pod سالم مجموعاً ۱۵۰۰RPS ظرفیت امن دارن. اگر خرابی یک Zone ممکنه هم‌زمان دو Pod رو خارج کنه، این ظرفیت کافی نیست و باید توزیع Replica یا تعداد آن‌ها رو تغییر بدم.

**Follow-up** Utilization، queueing delay، autoscaling، N+1 redundancy، High Availability، Failover، SLO و Failure Domain.

**کلیدواژه‌ها** high availability HA scalability headroom autoscaling horizontal scaling failover redundancy SLO fault tolerance load balancer capacity planning

## 1291. Capacity limits — What is the saturation knee?

Saturation Knee در نمودار بار چیست؟

> Saturation Knee نقطه‌ای در نمودار Throughput و Latency هست که با افزایش Offered Load، مقدار Throughput دیگه رشد متناسبی نداره و زمان انتظار سریع افزایش پیدا می‌کنه. معمولاً یکی از منابع مثل CPU، DB Pool یا Broker به سقف رسیده. با Load Test مرحله‌ای این نقطه رو پیدا می‌کنم و ظرفیت عملی سرویس رو با Headroom و SLO قبل از اون تعیین می‌کنم.

**Example** API تا ۸۰۰RPS p95 پایدار داره، اما بالاتر از ۹۰۰RPS Pool Wait چند برابر و TPS تقریباً ثابت می‌شه. ظرفیت هدف رو قبل Knee تنظیم می‌کنم.

**Follow-up** Throughput-latency curve، saturation، capacity planning، overload.

**کلیدواژه‌ها** saturation knee throughput latency capacity

## 1292. Capacity limits — How does a bounded queue help?

صف با ظرفیت محدود چه کمکی می‌کند؟

> Bounded Queue یعنی تعداد Jobهایی که می‌تونن داخل صف منتظر بمونن محدود باشه. اگر Producer سریع‌تر از Consumer باشه، صف بدون حد به رشد RAM و Latency نامحدود تبدیل می‌شه. وقتی صف پره، باید Backpressure، Reject کنترل‌شده یا انتقال به صف Durable متناسب با Requirement داشته باشم. Queue Depth، Wait Time و Drop/Reject Rate رو هم مانیتور می‌کنم.

**Example** در Worker Pipeline حداکثر ۲۰۰ Job In-flight/Queued می‌پذیرم و اضافه‌ها Queue Durable یا 429/503 با Retry-After می‌گیرن.

**Follow-up** Backpressure، queue depth، load shedding، admission control.

## 1293. Capacity limits — Why can retries worsen overload?

چرا Retry ممکن است Overload را بدتر کند؟

> در Overload، Retryهای فوری می‌تونن بار رو چند برابر کنن، چون درخواست قبلی ممکنه هنوز در Dependency در حال اجرا باشه. اگر هر Layer مستقل Retry کنه، تعداد Attemptها به شکل ضربی افزایش پیدا می‌کنه. Retry رو به یک Policy مشخص با Deadline، Backoff، Jitter و Budget محدود می‌کنم. فقط Failure قابل بازیابی و عملیات امن یا Idempotent رو تکرار می‌کنم.

**Example** سه لایه Gateway، Service و SDK هر کدوم سه تلاش داشته باشن، یک درخواست ممکنه ده‌ها تماس پایین‌دستی ایجاد کنه. Retry Policy رو متمرکز می‌کنم.

**Follow-up** Retry amplification، exponential backoff، jitter، idempotency.

## 1294. Logging overhead — Why can logging slow a hot path?

چرا Logging مسیر پرترافیک را کند می‌کند؟

> Logging در مسیر پرترافیک هزینه Formatting، Serialization، Allocation و انتقال خروجی داره. اگر Transport کند یا Blocking بشه، Log می‌تونه خودش Event Loop Delay یا مصرف RAM ایجاد کنه. Structured Logger با Log Level مناسب و Buffering محدود استفاده می‌کنم و Payloadهای بزرگ رو خلاصه می‌کنم. برای اطمینان، CPU Profile و p99 رو با تنظیمات مشابه Production مقایسه می‌کنم.

**Example** ثبت کامل Response بزرگ در هر Request باعث افزایش JSON serialization و Disk I/O می‌شه. فقط فیلدهای ضروری رو ثبت می‌کنم و CPU Profile قبل/بعد می‌گیرم.

**Follow-up** Structured logging، pino، serialization overhead، stdout backpressure.

## 1295. Logging overhead — What should high-rate logs contain?

در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟

> برای Trace کردن Request، Log باید فیلدهای معنادار مثل timestamp، level، service، route، status، duration و requestId یا traceId داشته باشه. با Structured Logging امکان فیلتر و ارتباط با Trace بیشتر می‌شه. داده حساس مثل Token و اطلاعات مالی رو Redact می‌کنم و تمام Payload رو برای هر Request ثبت نمی‌کنم. Policy نگه‌داری و سطح Log رو با ارزش تشخیصی هماهنگ می‌کنم.

**Example** در Checkout یک Log پایان Request با durationMs، status و traceId می‌ذارم. جزئیات Failure با Error Code و Stack داخلی در سطح مناسب ثبت می‌شه.

**Follow-up** Correlation ID، JSON logs، redaction، log level، observability.

## 1296. Logging overhead — When is sampling appropriate?

چه زمانی Sampling لاگ مناسب است؟

> وقتی حجم Log یا Trace بسیار بالاست، Sampling کمک می‌کنه اطلاعات نماینده با هزینه کمتر نگه دارم. برای درخواست‌های موفق پرتکرار می‌تونم درصدی نمونه تصادفی بگیرم؛ برای Traceهای کند و Errorهای مهم Tail Sampling یا قواعد مشخص لازم دارم. Audit Eventهای دارای الزام نگه‌داری مسیر جدا می‌خوان. نرخ Sampling رو هم ثبت می‌کنم تا تحلیل به تعداد واقعی رخدادها اشتباه تعبیر نشه.

**Example** از Request موفق Catalog یک درصد Trace می‌گیرم، اما Errorهای پرداخت و Traceهای Latency بالا طبق Policy حفظ می‌شن.

**Follow-up** Head/tail sampling، audit log، trace sampling، bias.

## 1297. Logging overhead — How do you bound logging buffers?

چطور اندازه بافر لاگ را محدود کنیم؟

> اگر مقصد Log موقتاً از کار بیفته یا کند بشه، Buffer نامحدود می‌تونه به Memory Leak ظاهری و OOM تبدیل بشه. Queue محدود، Batch Sending و Policy مشخص برای Backpressure یا Drop تعریف می‌کنم. اطلاعات حیاتی Audit باید مسیر مطمئن متناسب با الزامات داشته باشه. Metric تعداد پیام Dropشده و Queue Lag کمک می‌کنه Failure مقصد Log قابل شناسایی باشه.

**Example** در Log Pipeline، Debug Log پرتعداد هنگام فشار طبق سیاست Drop می‌شه و Metric شمارش Drop بالا می‌ره. Audit Log مسیر پایدار و Policy جدا داره.

**Follow-up** Bounded buffers، transport failure، log sampling، memory limits.

## 1298. Logging overhead — How do you measure instrumentation overhead?

چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟

> Telemetry هم بخشی از Workload محسوب می‌شه و ساخت Span، Attribute، Log و Export ممکنه CPU و حافظه مصرف کنه. برای اندازه‌گیری Overhead، یک بار ثابت رو با تنظیمات مختلف Instrumentation و Collector نماینده اجرا می‌کنم. CPU Time، Allocation، Throughput و p99 رو مقایسه می‌کنم. Sampling و Attributeهای لازم رو طوری تنظیم می‌کنم که هزینه کاهش پیدا کنه و اطلاعات Incident ضروری باقی بمونه.

**Example** وقتی Trace همه درخواست‌ها CPU رو ۲۰٪ افزایش می‌ده، نرخ Sampling و Attributeهای بزرگ رو کاهش و نتیجه Incident Visibility رو ارزیابی می‌کنم.

**Follow-up** Instrumentation benchmark، sampling، cardinality، OpenTelemetry.

## 1299. Performance regressions — How do you isolate a release regression?

چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟

> وقتی بعد از Release عملکرد افت می‌کنه، ابتدا Deploy Timeline رو با p99، Error Rate و Version هر Pod تطبیق می‌دم. نسخه قبلی و جدید رو در Canary یا محیط تست با داده و نرخ یکسان مقایسه می‌کنم و Trace، Query Count و CPU Profile رو کنار هم می‌بینم. اگر ریسک کاربر بالاست و Schema سازگاره، Rollback یا Feature Flag می‌تونه اثر Incident رو محدود کنه. بعد علت دقیق رو اصلاح و همان Benchmark رو تکرار می‌کنم.

**Example** بعد از Deploy جدید p99 Checkout دو برابر شده. فقط Podهای Image جدید مشکل دارن و Trace Query Count بالا رو نشان می‌ده؛ تغییر Repository رو بررسی می‌کنم.

```bash
git bisect start
git bisect bad
git bisect good <known-good-commit>
# Use a stable benchmark command with a deterministic pass/fail threshold.
git bisect run npm run test:performance
git bisect reset
```

**Follow-up** Canary، release correlation، profiling، rollback، git bisect.

## 1300. Performance regressions — Why compare query counts per request?

چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟

> تعداد Query به ازای Request یک Metric مهم برای پیدا کردن Regressionهای ORM هست. گاهی بعد از افزودن Relation یا Serializer، هر Query هنوز سریع اجرا می‌شه ولی تعدادش از چند Query به ده‌ها Query می‌رسه و بار DB و Latency بالا می‌ره. Query Count رو به تفکیک Route و Version در Trace مقایسه می‌کنم و برای مسیرهای حساس تست بودجه Query تعریف می‌کنم.

**Example** بعد اضافه کردن relation در Serializer تعداد Queryها از ۳ به ۱۰۳ رسیده. با Projection یا Batch Load رابطه رو اصلاح می‌کنم و Metric را دوباره می‌سنجم.

**Follow-up** N+1، Query tracing، EXPLAIN، data loader.

## 1301. Performance regressions — Why inspect dependency versions?

چرا نسخه وابستگی‌ها را بررسی کنیم؟

> تغییر Dependency ممکنه حتی بدون تغییر مستقیم Business Logic باعث تغییر رفتار Serialization، ORM Query، Promise Scheduling یا Connection Pool بشه. در Regression بعد از Deploy، Lockfile، Node Version و Release وابستگی‌ها رو بررسی می‌کنم و نسخه قبل و بعد رو با Test قابل تکرار مقایسه می‌کنم. اگر اختلاف از SDK یا Library مشخصی باشه، Fix یا نسخه سازگار رو با شواهد انتخاب می‌کنم.

**Example** بعد Upgrade ORM، Query Plan و eager loading متفاوت شده. نسخه قبلی و جدید رو با Dataset یکسان A/B تست می‌کنم و Fix/Pin کنترل‌شده انجام می‌دم.

**Follow-up** Lockfile، dependency regression، release notes، compatibility tests.

## 1302. Performance regressions — When is a microbenchmark misleading?

چه زمانی Microbenchmark گمراه‌کننده است؟

> Microbenchmark برای مقایسه هزینه یک عملیات محدود مفیده، ولی ممکنه رفتار JIT، Warm-up، GC، Input واقعی و I/O سیستم رو نماینده نکنه. تابعی که در Loop مصنوعی سریع‌تره لزوماً p99 یک API واقعی رو بهتر نمی‌کنه. Benchmark رو با Dataset و Pattern استفاده واقعی اجرا می‌کنم و نتیجه رو با Load Test سطح Endpoint تأیید می‌کنم.

**Example** Map در Loop مصنوعی سریع‌تره اما ساخت Map بزرگ برای هر Request شاید در اندازه واقعی هزینه بیشتری داشته باشه؛ با حجم داده واقعی تست می‌کنم.

**Follow-up** Benchmark bias، dead-code elimination، warm-up، allocation cost.

## 1303. Performance regressions — How do you prevent recurrence?

چطور از تکرار Regression عملکرد جلوگیری کنیم؟

> بعد از رفع Performance Regression، یک Metric یا تست قابل تکرار برای همون Failure تعریف می‌کنم. مثلاً Query Count در مسیر لیست سفارش، p95 در Workload ثابت یا Allocation Rate روی Input حجیم. Threshold رو با Baseline و تغییرپذیری طبیعی محیط تنظیم می‌کنم تا Gate خودش Flaky نشه. در Code Review و Canary هم رفتار Version جدید رو با Budget مقایسه می‌کنم.

**Example** بعد رفع N+1، تست Integration سقف Query Count برای ۱۰۰ Order رو بررسی می‌کنه و Load Test دوره‌ای p95/p99 رو پایش می‌کنه.

**Follow-up** Performance regression test، CI gate، Query count، alerting.

## 1304. Algorithmic bottlenecks — What is the naive complexity?

پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟

> وقتی برای هر Record مجموعه اول با Array.find کل مجموعه دوم رو می‌گردم، در بدترین حالت برای n و m رکورد هزینه O(n*m) ایجاد می‌شه. روی Dataset کوچک شاید مهم نباشه ولی با رشد داده CPU و Event Loop Delay افزایش پیدا می‌کنه. قبل از انتخاب راه‌حل، تعداد عناصر، تکرار Lookup و Memory Budget رو بررسی می‌کنم.

**Example** برای هزار Order و هزار User، orders.map(order => users.find(...)) می‌تونه حدود یک میلیون بررسی انجام بده. ابتدا کاربران رو با id Index می‌کنم.

**Follow-up** Time complexity، nested loop، hash map، CPU profiling.

## 1305. Algorithmic bottlenecks — How does a Map improve this?

Map چطور پیچیدگی این Join را بهبود می‌دهد؟

> می‌تونم از مجموعه دوم یک Map بر اساس Key بسازم و بعد برای هر رکورد مجموعه اول Lookup انجام بدم. برای پیاده‌سازی رایج Map در V8، Lookup معمولاً هزینه متوسط نزدیک ثابت داره، بنابراین زمان الگوریتم معمولاً از O(n*m) به حدود O(n+m) می‌رسه و O(m) حافظه اضافه مصرف می‌کنه. اگر کلید تکراری یا رابطه one-to-many دارم، مقدار Map باید Collection مربوط به اون Key باشه.

**Example** const userById = new Map(users.map(user => [user.id,user])) و بعد برای هر Order از userById.get(order.userId) استفاده می‌کنم.

```js
const users = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Sara' }];
const orders = [{ id: 10, userId: 2 }, { id: 11, userId: 1 }];
const byId = new Map(users.map(user => [user.id, user]));
const result = orders.map(order => ({ ...order, user: byId.get(order.userId) }));
console.log(result);
```

**Follow-up** Space complexity، Map vs Object، duplicate keys، algorithmic complexity.

**کلیدواژه‌ها** Map array find nested loop complexity

## 1306. Algorithmic bottlenecks — What is the memory trade-off?

هزینه حافظه Map در برابر کاهش زمان چیست؟

> ساخت Map برای Lookup هزینه حافظه اضافه و زمان اولیه ساخت داره. وقتی یک مجموعه بزرگ رو بارها جست‌وجو می‌کنم، این هزینه با کاهش Loopهای تکراری جبران می‌شه. برای چند عنصر یا فقط یک Lookup، Array.find می‌تونه ساده و کافی باشه. تصمیم رو بر اساس اندازه داده، تعداد Lookup و Memory/CPU Profile انجام می‌دم.

**Example** در یک Batch هزار Order استفاده مکرر از Map مفیده، ولی برای یافتن یک Feature Flag در Array ده‌تایی ساخت Map لازم نیست.

**Follow-up** Time-space trade-off، allocation، garbage collection، cache reuse.

## 1307. Algorithmic bottlenecks — When should the database perform the join?

چه زمانی Join را به دیتابیس بسپاریم؟

> اگر هر دو مجموعه داده داخل یک Database هستن، SQL Join و Filter معمولاً اجازه می‌ده Query Optimizer از Index و اجرای Set-based استفاده کنه و فقط نتیجه لازم وارد Node بشه. اگر من تمام Tableها رو جدا وارد حافظه Node کنم، علاوه بر CPU هزینه Network و RAM دارم. Query Plan و حجم خروجی رو بررسی می‌کنم؛ برای داده‌های چند منبع مستقل ممکنه Application Join با Batch محدود مناسب‌تر باشه.

**Example** برای لیست Order و Customer از JOIN با Projection لازم استفاده می‌کنم تا هزاران رکورد جدا وارد RAM نشن. Plan رو با EXPLAIN بررسی می‌کنم.

**Follow-up** SQL Join، indexes، query plan، network transfer، N+1.

## 1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?

چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟

> Map برای هر Key یک Value نگه می‌داره و set مجدد روی همان Key مقدار قبلی رو جایگزین می‌کنه. اگر رابطه one-to-many دارم، Map رو با Array یا Collection دیگری به‌عنوان مقدار طراحی می‌کنم تا همه رکوردهای مرتبط حفظ بشن. برای رابطه one-to-one هم رفتار Duplicate رو مشخص می‌کنم تا داده ناخواسته از بین نره. در تست، تعداد و ترتیب موردنیاز رکوردها رو بررسی می‌کنم.

**Example** در Group کردن OrderItemها، هر productId ممکنه چند Item داشته باشه. به جای map.set(id,item)، Array مربوط به Key رو append می‌کنم.

```js
const items = [{ orderId: 1, id: 'a' }, { orderId: 1, id: 'b' }];
const itemsByOrder = new Map();
for (const item of items) {
  if (!itemsByOrder.has(item.orderId)) itemsByOrder.set(item.orderId, []);
  itemsByOrder.get(item.orderId).push(item);
}
console.log(itemsByOrder.get(1)); // both items
```

**Follow-up** Grouping، one-to-many، Map buckets، duplicate preservation.

## 1309. Compression — Which payloads benefit most?

کدام Payloadها بیشتر از Compression سود می‌برند؟

> Payload متنی مثل JSON معمولاً الگوهای تکراری زیادی داره و با gzip یا Brotli حجمش کمتر می‌شه. فایل‌هایی مثل JPEG، MP4 و ZIP قبلاً فشرده شدن و Compression مجدد اغلب سود کمی با هزینه CPU اضافه داره. برای فعال کردن Compression، Accept-Encoding، Content-Type و اندازه Response رو در نظر می‌گیرم و Latency سمت Client رو در کنار CPU سرور اندازه می‌گیرم.

**Example** در API گزارش JSON چند صد KB رو gzip/br طبق Accept-Encoding فشرده می‌کنم، ولی برای دانلود ZIP دوباره Compression فعال نمی‌کنم.

**Follow-up** gzip، Brotli، content type، compression ratio، CPU budget.

## 1310. Compression — Why set a minimum compression size?

چرا برای شروع Compression حداقل اندازه تعیین کنیم؟

> هر بار Compression هزینه Initialization و پردازش دیتا داره. برای Responseهای خیلی کوچک ممکنه کاهش حجم به اندازه این هزینه ارزش نداشته باشه. Threshold مناسب رو با Benchmark روی Payloadهای واقعی و Network هدف پیدا می‌کنم. محتوایی که قبلاً فشرده شده یا به دلایل خاص نباید Compress بشه رو هم بر اساس Policy کنار می‌ذارم.

**Example** برای JSONهای چند صد Byte، Compression ممکنه تغییر چشمگیری نداشته باشه. برای پاسخ‌های بزرگ‌تر از Threshold مناسب فعالش می‌کنم و p95 را مقایسه می‌کنم.

**Follow-up** Compression threshold، overhead، small payload، TTFB.

## 1311. Compression — Where can static assets be compressed?

فایل‌های Static را کجا می‌توان فشرده کرد؟

> برای Static Asset با Content Hash می‌شه در Build نسخه‌های gzip و Brotli تولید کرد و CDN یا Reverse Proxy بر اساس Accept-Encoding نسخه مناسب رو تحویل بده. به این ترتیب CPU برای فشرده کردن هر Request تکرار نمی‌شه و Cache می‌تونه اثر بیشتری داشته باشه. Content-Encoding، Vary، Cache-Control و نسخه فایل باید با هم سازگار باشن.

**Example** Bundle frontend با Hash Content در CI نسخه .br و .gz تولید می‌کنه. CDN طبق Accept-Encoding نسخه مناسب رو با Cache immutable تحویل می‌ده.

**Follow-up** Precompression، CDN، cache busting، content encoding.

## 1312. Compression — Why vary by Accept-Encoding?

چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟

> وقتی پاسخ بر اساس Accept-Encoding ممکنه با gzip، Brotli یا بدون Compression ارسال بشه، Header Vary: Accept-Encoding به Cache می‌گه این تفاوت در انتخاب پاسخ مهمه. بدون Cache Key سازگار، ممکنه یک Client نسخه‌ای دریافت کنه که پشتیبانی نمی‌کنه. CDN و Reverse Proxy رو بررسی می‌کنم که Variantها و Metadata مرتبط به درستی مدیریت بشن.

**Example** Browser دارای Brotli پاسخ br می‌گیره، Client ساده نسخه identity. Vary از Reuse اشتباه یک نسخه برای دیگری جلوگیری می‌کنه.

**Follow-up** HTTP negotiation، Vary، CDN cache key، ETag.

## 1313. Compression — How do you choose compression level?

چطور Compression Level مناسب را انتخاب کنیم؟

> Compression Level بالاتر معمولاً فرصت بیشتری برای کاهش حجم ایجاد می‌کنه ولی CPU و زمان پردازش بیشتری می‌گیره. برای Dynamic Response باید Cost هر Request رو در نظر بگیرم و برای فایل ثابت می‌تونم زمان بیشتری در Build صرف کنم. چند سطح gzip یا Brotli رو با Payload واقعی، CPU Utilization و p99 سمت Client مقایسه می‌کنم و تنظیم مناسب رو انتخاب می‌کنم.

**Example** برای JSON پرترافیک gzip Level متوسط رو تست می‌کنم و برای فایل ثابت در Build Brotli قوی‌تر رو بررسی می‌کنم. اگر CPU Saturate شد Compression در Proxy/CDN می‌تونه مناسب‌تر باشه.

**Follow-up** zlib levels، Brotli quality، thread pool، precompression، benchmarking.

**کلیدواژه‌ها** compression level gzip brotli zlib CPU

## 1979. What is the difference between concurrency and parallelism in Node.js?

Concurrency و Parallelism در Node.js چه تفاوتی دارند؟

> Concurrency یعنی چند کار در بازه زمانی مشترک در حال پیشرفت باشن، حتی اگر یک Thread اون‌ها رو نوبتی مدیریت کنه. Parallelism یعنی چند کار واقعاً همزمان روی چند Core یا Thread اجرا بشن. Node با Event Loop و Non-blocking I/O اجازه می‌ده هزاران Request در حال انتظار شبکه باشن، در حالی که JavaScript اصلی روی یک Thread اجرا می‌شه. برای محاسبات CPU-bound می‌تونم با Worker Threads یا Processهای مستقل Parallelism ایجاد کنم. تعداد عملیات همزمان رو با ظرفیت منابع محدود می‌کنم.

**Example** صد درخواست HTTP به بانک رو می‌شه همزمان منتظر نگه داشت، ولی اجرای صد JSON.parse حجیم روی Event Loop باعث توقف بقیه Requestها می‌شه. برای محاسبات حجیم Worker Pool با تعداد Worker متناسب CPU و Queue محدود انتخاب می‌کنم.

**Follow-up** Event Loop، libuv، Non-blocking I/O، Worker Threads، Child Process و Backpressure.

**کلیدواژه‌ها** concurrency parallelism nodejs single threaded asynchronous همزمانی موازی سازی

## 1980. How do CPU-bound and I/O-bound workloads differ?

CPU-bound و I/O-bound چه تفاوتی دارند و هرکدام در Node.js چطور مدیریت می‌شوند؟

> CPU-bound یعنی بخش اصلی زمان یک Task صرف محاسبه می‌شه، مثل پردازش تصویر یا الگوریتم روی داده حجیم. I/O-bound بیشتر منتظر پاسخ Network، DB یا Disk هست. در Node عملیات I/O غیرمسدودکننده اجازه می‌ده Event Loop در زمان انتظار به درخواست‌های دیگه رسیدگی کنه، ولی محاسبه سنگین JavaScript می‌تونه Loop رو Block کنه. برای CPU سنگین Worker Threads یا Process جدا در نظر می‌گیرم و برای I/O تعداد درخواست‌های In-flight، Connection Pool و Timeout رو تنظیم می‌کنم.

**Example** API دریافت وضعیت پرداخت I/O-bound هست و می‌تونه چندین درخواست معطل پاسخ بانک داشته باشه. ساخت گزارش PDF از هزاران رکورد CPU-bound هم می‌شه؛ اون رو به Worker Pool محدود انتقال می‌دم تا Latency مسیر دریافت وضعیت پرداخت افزایش پیدا نکنه.

**Follow-up** Event Loop Delay، CPU Profile، Worker Pool، Connection Pool و Resource Saturation.

**کلیدواژه‌ها** CPU-bound I/O-bound cpu intensive io intensive nodejs blocking عملیات محاسباتی

## 1981. How do you limit asynchronous concurrency in Node.js?

چطور تعداد عملیات Async همزمان را در Node.js محدود کنیم؟

> async بودن یک Function به معنی نامحدود بودن ظرفیت سیستم نیست. اگر برای ده هزار رکورد یک Promise.all بسازم، ممکنه ده هزار عملیات و داده مرتبط همزمان در حافظه یا صف Connection Pool قرار بگیرن. از Concurrency Limit استفاده می‌کنم تا حداکثر تعداد Jobهای In-flight مشخص باشه. در Failure باید Deadline، Abort در صورت پشتیبانی و نحوه ذخیره Progress مشخص باشه. مقدار Limit رو بر اساس ظرفیت Dependency، Throughput و p99 تنظیم می‌کنم.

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

**کلیدواژه‌ها** bounded concurrency limit parallel promises semaphore کنترل کانکارنسی محدودیت همزمانی

## 1982. How do memory leaks, high memory usage and memory pressure differ?

Memory Leak چه تفاوتی با مصرف بالای RAM و Memory Pressure دارد؟

> Memory Leak یعنی Object یا Resourceی که دیگه لازم نیست همچنان از مسیر یک Reference قابل دسترسی بمونه یا آزاد نشه. مصرف بالای حافظه ممکنه برای Workload واقعی مثل Cache محدود، Buffer یا Dataset بزرگ طبیعی باشه. Memory Pressure زمانی ایجاد می‌شه که منابع حافظه برای بار فعلی کافی نباشن و GC، Stall یا OOM رخ بده. برای تشخیص به روند Heap بعد از GC، RSS، external، Allocation Rate و Retaining Path نگاه می‌کنم و رفتار رو بعد از کم شدن بار هم بررسی می‌کنم.

**Example** اگر بعد از پایان Import، Heap به Baseline قبلی برگرده اما RSS کمی بالا بمونه، ممکنه Allocator حافظه رو نگه داشته باشه. اگر هر Import تعداد Listener و Retained Object رو بیشتر کنه و Baseline Heap دائماً رشد کنه، Heap Snapshot مقایسه‌ای می‌گیرم و مسیر Retention رو تا Listener یا Cache پیدا می‌کنم.

**Follow-up** Garbage Collector، Heap Snapshot، RSS، external، EventEmitter و Cache Eviction.

**کلیدواژه‌ها** memory leak memory pressure memory bloat heap growth retained objects نشت حافظه رشد رم

## 1998. How do you benchmark a NestJS migration from Express to Fastify?

چطور ثابت می‌کنی مهاجرت NestJS از Express به Fastify واقعاً مفید است؟

> دو نسخه را با مسیرها، Middleware، اعتبارسنجی، Payload و وابستگی‌های مشابه تحت بار نماینده مقایسه می‌کنم. p50، p95، p99، نرخ خطا، CPU، حافظه، توان پاسخ‌دهی و سازگاری قابلیت‌ها را می‌سنجم. Benchmark یک Hello World برای تصمیم معماری کافی نیست؛ هزینهٔ مهاجرت و مسیر برگشت را نیز بررسی می‌کنم.

**Example** هر دو Adapter را با همان Queryها و Validation، Payload و نرخ درخواست تست می‌کنم و p99، مصرف CPU و Compatibility را کنار هم مقایسه می‌کنم.

**Follow-up** Express، Fastify، benchmark، latency، throughput، migration.

**کلیدواژه‌ها** Express، Fastify، benchmark، latency، throughput، migration

## 2012. How do you balance theoretical complexity and real data-structure performance?

در مقیاس بزرگ چگونه انتخاب ساختمان داده را میان پیچیدگی نظری و کارایی واقعی متعادل می‌کنی؟

> ابتدا عملیات پرتکرار، اندازه و توزیع داده و محدودیت حافظه را مشخص می‌کنم. Big-O نامزدها را محدود می‌کند ولی Locality حافظه، هزینهٔ تخصیص، I/O و مقدار ثابت‌ها نیز اثر دارند. Benchmark نماینده و آزمون بدترین حالت را اجرا می‌کنم. معیار انتخاب باید هزینهٔ کل، صحت و قابلیت نگهداری باشد، نه فقط زمان اجرای یک Microbenchmark.

**Example** بعضی جست‌وجوهای آرایه کوچک به‌دلیل locality از Map سریع‌ترند. با Dataset و الگوی دسترسی واقعی مقایسه می‌کنم.

**Follow-up** Big O، memory locality، allocation، benchmarking، data structures.

**کلیدواژه‌ها** Big O، memory locality، allocation، benchmarking، data structures

## 2013. When is moving a CPU-bound Node.js workload to Go or Rust justified?

چه زمانی انتقال یک قابلیت CPU-bound از Node به Go یا Rust منطقی است؟

> ابتدا Profile تعیین می‌کند محاسبه واقعاً گلوگاه است و بهینه‌سازی الگوریتم یا Worker کافی است یا نه. اگر هدف ظرفیت و تأخیر با گزینه‌های ساده تأمین نشود، نمونهٔ پیاده‌سازی جایگزین را با هزینهٔ انتقال داده، ارتباط، استقرار و نگهداری مقایسه می‌کنم. مهاجرت باید مرز پایدار، قرارداد، آزمون برابری خروجی، Canary و معیار بازگشت روشن داشته باشد.

**Example** اگر Worker Pool برای تبدیل تصویر هنوز SLO را برآورده نکند، نسخه Rust را با هزینه IPC، حافظه، Throughput و هزینه عملیات مقایسه می‌کنم.

**Follow-up** CPU bound، Node.js، Go، Rust، worker threads، profiling.

**کلیدواژه‌ها** CPU bound، Node.js، Go، Rust، worker threads، profiling

---
برای مطالعهٔ بیشتر · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Node performance](https://nodejs.org/api/perf_hooks.html) · [Stream API](https://nodejs.org/api/stream.html) · [Heap snapshots](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [HTTP Agent](https://nodejs.org/api/http.html) · [Buffer](https://nodejs.org/api/buffer.html)

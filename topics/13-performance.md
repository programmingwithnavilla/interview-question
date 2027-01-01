# Node.js Performance

## 134. Where do you start when a Node.js API slows down? ★

وقتی API نود کند می‌شود از کجا شروع می‌کنید؟

> اول Baseline می‌گیرم و p95/p99، Throughput، Error Rate، CPU، RSS/heapUsed و Event Loop Delay رو به تفکیک Endpoint و Pod بررسی می‌کنم. بعد Distributed Trace کمک می‌کنه Latency به Queue Wait، Database، Network یا CPU تفکیک بشه. CPU Profile برای محاسبه سنگین و Heap Snapshot برای Retention مفیدن. تغییر رو بر اساس Bottleneck انجام می‌دم و با همان Workload و Error Budget دوباره اندازه می‌گیرم.

**Example** اگر API پرداخت ۹۰۰ms طول می‌کشه ولی Query واقعی ۳۰ms و Pool Wait حدود ۷۰۰ms هست، اول Transaction طولانی و Connection Saturation رو اصلاح می‌کنم. اضافه کردن Index به Query سریع مشکل اصلی رو حل نمی‌کنه.

**Follow-up** Profiling، APM، Event Loop Utilization، p99، Connection Pooling و Load Testing.

**کلیدواژه‌ها** performance bottleneck profiling latency p95 p99 event loop lag cpu bound کندی پرفورمنس

## 135. How do worker threads, cluster and libuv differ?

فرق Worker Threads و Cluster و libuv چیست؟

> Worker Threads برای اجرای JavaScript موازی در Threadهای جدا داخل یک Process هستن و هر Worker محیط V8/Event Loop خودش رو داره. Cluster چند Process مستقل Node.js با حافظه جدا ایجاد می‌کنه که می‌تونن روی Port مشترک ترافیک بگیرن. libuv Thread Pool برای بعضی APIهای داخلی مثل File System، Crypto و DNS lookup استفاده می‌شه. Network I/O معمولاً با Kernel مدیریت می‌شه.

**Example** برای محاسبه CPU-bound گزارش، Worker Pool محدود می‌ذارم. برای افزایش ظرفیت HTTP چند Pod/Process می‌ذارم و تعداد کل Connectionهای DB رو متناسب تنظیم می‌کنم. I/O معمولی نیازی به Worker اضافی نداره.

**Follow-up** Worker Threads، Cluster، UV_THREADPOOL_SIZE، SharedArrayBuffer، IPC و Horizontal Scaling.

**کلیدواژه‌ها** multi thread process thread pool nodejs تک نخی کلاستر

## 136. How do you stream multi-gigabyte files with bounded memory?

چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟

> Stream داده رو مرحله‌ای منتقل می‌کنه تا مجبور نباشم کل فایل رو در RAM نگه دارم. Backpressure سرعت Producer رو با توان Consumer هماهنگ می‌کنه. با pipeline جریان Error، پایان و Destroy منابع بهتر مدیریت می‌شه. highWaterMark یک Threshold برای Buffering هست و Memory Limit قطعی کل Pipeline نیست. Disconnect و Cancellation رو هم پوشش می‌دم.

**Example** در API دانلود گزارش ۳GB از createReadStream و pipeline به HTTP Response استفاده می‌کنم. اگر Client کندتر بخونه، Bufferها به شکل کنترل‌شده رفتار می‌کنن و خواندن سریع‌تر از ظرفیت مصرف متوقف/کند می‌شه.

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

> async/await اجرای ادامه Function رو برای Promise Suspend می‌کنه، ولی کد Synchronous داخل Function هنوز روی همون Thread اجرا می‌شه. اگر JSON.parse بزرگ، Loop سنگین یا Sync I/O داشته باشم، Event Loop نمی‌تونه سایر Callbackها رو اجرا کنه. برای کار CPU-bound از Worker Pool یا تقسیم حساب‌شده به Chunk استفاده می‌کنم.

**Example** یک Endpoint با JSON بزرگ حتی اگر async باشه p99 بقیه درخواست‌ها رو بالا می‌بره. ابتدا محدودیت اندازه و Profile می‌گیرم و بعد Parsing جریانی یا Worker رو انتخاب می‌کنم.

**Follow-up** Call Stack، Microtask starvation، CPU-bound vs I/O-bound، Event Loop Delay.

**کلیدواژه‌ها** blocking cpu async await event loop node

## 138. How do p99 latency, throughput and average response time differ?

p99 و throughput و میانگین چه تفاوتی دارند؟

> Latency زمان تکمیل یک Request هست و Throughput تعداد عملیات تکمیل‌شده در واحد زمان. Average به Outlier حساسه و توزیع را کامل نشون نمی‌ده. p99 مقداریه که تقریباً ۹۹ درصد نمونه‌ها کمتر یا مساوی اونن. Threshold باید بر اساس SLO و Endpoint مشخص بشه و Error Rate هم کنار Latency گزارش بشه.

**Example** در ۱۰۰هزار درخواست با p99=800ms تقریباً هزار مورد در Tail کند قرار دارن. اگر Throughput زیاد شده ولی p99 و Timeout بدتر شدن، ظرفیت واقعی مورد قبول SLO افزایش پیدا نکرده.

**Follow-up** Percentile، Tail Latency، RPS، Little's Law، Histogram و SLO.

**کلیدواژه‌ها** percentile benchmark load stress soak test ریسپانس تایم

## 1219. Latency analysis — Why measure percentiles by endpoint?

چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟

> توزیع Latency در Endpointهای مختلف متفاوته و ترکیب همه درخواست‌ها می‌تونه کندی مسیر کم‌ترافیک ولی مهم رو پنهان کنه. با Histogram و Label محدود مثل route template، method و status داده قابل تحلیل جمع می‌کنم و Cardinality رو کنترل می‌کنم.

**Example** GET /catalog هشتاد میلی‌ثانیه‌ست و حجم زیادی داره، اما POST /checkout p99 سه ثانیه‌ست. p99 کل API ممکنه مسئله Checkout رو کمتر نشون بده.

**Follow-up** Histogram buckets، endpoint-level SLO، label cardinality، p95/p99.

## 1220. Latency analysis — Can you average p99 across pods?

آیا می‌توان p99 چند Pod را میانگین گرفت؟

> p99 یک Quantile از توزیع داده‌ست و میانگین p99 چند Pod معمولاً p99 کل Requests نیست. Weight تعداد Request هم به‌تنهایی توزیع Tail رو بازسازی نمی‌کنه. باید Raw Samples یا Histogram با Bucketهای سازگار رو تجمیع و بعد Quantile محاسبه کنم.

**Example** Pod A با ۱۰۰ درخواست کند و Pod B با ۱۰هزار درخواست سریع دارن. به جای Average کردن p99ها، Histogramهای هر دو رو جمع و p99 تجمیعی می‌گیرم.

**Follow-up** Histogram aggregation، histogram_quantile، Summary vs Histogram، sampling.

## 1221. Latency analysis — How do you isolate queue time?

چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟

> Queue Time فاصله ورود کار تا شروع پردازشه؛ Service Time از شروع واقعی اجرا تا پایان عملیات اندازه‌گیری می‌شه. با Timestampهای جدا و Trace Span برای Pool Wait، Queue Wait و Execution Time علت افزایش Latency رو مشخص می‌کنم.

**Example** در Query درخواست ۵۰۰ms منتظر گرفتن Connection و فقط ۲۰ms اجرای SQL داره. اول Pool Saturation و Transactionهای باز رو بررسی می‌کنم.

**Follow-up** Queueing theory، Little’s Law، pool acquisition time و saturation.

## 1222. Latency analysis — Why measure client latency?

چرا Latency را از سمت Client هم اندازه بگیریم؟

> Client Latency شامل DNS، Connection/TLS، مسیر شبکه، Gateway، Queue و زمان خواندن Response هست. Server Metric فقط بخش داخلی رو می‌بینه. با Trace و Real User یا Synthetic Monitoring اختلاف این دو رو بررسی می‌کنم.

**Example** در سرور ۱۲۰ms ثبت می‌شه ولی Client ۹۰۰ms می‌بینه. Network/TLS، CDN Cache Miss یا دانلود Payload بزرگ رو بررسی می‌کنم.

**Follow-up** TTFB، end-to-end latency، connection reuse، synthetic monitoring.

## 1223. Latency analysis — Which errors belong in a latency report?

کدام خطاها باید در گزارش Latency لحاظ شوند؟

> Latency Report رو با Status و Outcome جدا می‌کنم و Failureها، Timeout و Cancellation رو هم ثبت می‌کنم. اگر فقط Requestهای موفق سریع اندازه‌گیری بشن، Overload و Tail Experience واقعی پنهان می‌مونه. 4xx و 5xx رو با معنای متفاوت تحلیل می‌کنم.

**Example** در Load Test، API ۳۰٪ Request رو Timeout می‌کنه و p95 موفق‌ها خوبه. Error Rate و زمان انتظار Requestهای ناموفق نشان می‌ده SLO نقض شده.

**Follow-up** SLO/SLI، error budget، timeout histogram، success latency.

## 1224. Node profiling — Why can one core limit a Node service?

چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟

> JavaScript هر Event Loop روی یک Thread اجرا می‌شه. یک CPU-bound Callback می‌تونه یک Core رو Saturate کنه حتی اگر مجموع CPU ماشین چند Core پایین به نظر برسه. برای تشخیص CPU per-process/thread، ELU و Event Loop Delay رو بررسی می‌کنم.

**Example** روی ماشین ۸ Core، CPU کل ۱۵٪ ولی یک Thread نزدیک سقف و p99 بالا هست. Profile می‌گیرم و محاسبه سنگین رو به Worker Pool می‌سپارم.

**Follow-up** CPU saturation، main thread، Worker Threads، cgroup CPU quota.

## 1225. Node profiling — What does a CPU profile capture?

CPU Profile چه اطلاعاتی ثبت می‌کند؟

> CPU Profile با Sampling یا Instrumentation مسیرهای اجرا و زمان CPU مصرف‌شده Functionها رو ثبت می‌کنه. می‌تونم Hot Path و هزینه Self/Inclusive رو پیدا کنم. زمان انتظار I/O لزوماً به شکل CPU Time در Profile دیده نمی‌شه، بنابراین Trace هم مفیده.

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

> در Flame Graph مبتنی بر Sampling، عرض Frame معمولاً سهم Sampleهای مربوط به اون Stack رو نشون می‌ده؛ Frame وسیع به معنی سهم بیشتر از زمان نمونه‌گیریه. ارتفاع Depth فراخوانی رو نشان می‌ده و محور افقی Flame Graph کلاسیک ترتیب زمانی نیست.

**Example** اگر serializeOrder پهن‌ترین Stack باشه، بررسی می‌کنم هزینه در خود تابع یا در Calleeهایی مثل JSON.stringify هست.

**Follow-up** Flame Chart vs Flame Graph، inclusive/self time، sampling.

**کلیدواژه‌ها** flame graph flame chart sampling

## 1227. Node profiling — Self time or total time?

تفاوت Self Time و Total Time چیست؟

> Self Time هزینه مستقیم خود Function رو می‌سنجه و Total/Inclusive Time هزینه Function همراه Calleeها رو شامل می‌شه. تابع واسطه ممکنه Total زیاد ولی Self کم داشته باشه. برای Optimization باید Hot Function واقعی رو پیدا کنم.

**Example** OrdersController Total بالایی داره، ولی Self کم و jsonEncoder Self زیاد داره. بهینه‌سازی Controller نتیجه زیادی نمی‌ده؛ Encoder رو هدف می‌گیرم.

**Follow-up** CPU Profile، call stack، hot path، inline optimization.

## 1228. Node profiling — How do you validate a CPU optimization?

چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟

> بهینه‌سازی CPU رو با Workload نماینده، محیط و Version یکسان قبل/بعد مقایسه می‌کنم. باید Warm-up و Variance رو در نظر بگیرم و p95/p99، RPS، CPU، Memory و correctness رو کنار هم بررسی کنم. Microbenchmark به تنهایی کافی نیست.

**Example** بعد جایگزینی nested find با Map، روی داده تولیدی زمان پردازش و ظرفیت API رو اندازه می‌گیرم و Test حفظ Order و Duplicateها رو اجرا می‌کنم.

**Follow-up** Benchmark reproducibility، JIT warm-up، performance regression و complexity.

## 1229. Event loop metrics — What is event loop delay?

Event Loop Delay چیست؟

> Event Loop Delay نشان می‌ده Callback زمان‌بندی‌شده چقدر دیرتر از فرصت مورد انتظار اجرا می‌شه. افزایشش می‌تونه از CPU-bound Callback، GC Pause، Blocking I/O یا Scheduler Pressure باشه. با monitorEventLoopDelay می‌تونم Distribution Lag رو اندازه بگیرم و با CPU و Trace تفسیر کنم.

**Example** اگر p99 Event Loop Delay همزمان با p99 API بالا بره و CPU Profile یک JSON.parse سنگین نشون بده، Parsing یا اندازه ورودی رو کنترل می‌کنم.

**Follow-up** perf_hooks، histogram nanoseconds، ELU، GC pause و CPU profile.

**کلیدواژه‌ها** event loop delay event loop lag

## 1230. Event loop metrics — What is event loop utilization?

Event Loop Utilization چیست؟

> Event Loop Utilization نسبت زمانی رو می‌ده که Event Loop در بازه اندازه‌گیری Active بوده نسبت به Active+Idle. این Metric مشابه CPU Utilization به نظر می‌رسه ولی CPU Time نیست؛ Blocking Sync Operation هم می‌تونه ELU رو بالا ببره. برای تحلیل باید Delay و CPU رو هم ببینم.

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

> در Node.js از monitorEventLoopDelay در node:perf_hooks استفاده می‌کنم. Sampling Resolution و Interval گزارش رو تنظیم می‌کنم، Histogram رو به میلی‌ثانیه تبدیل و p95/p99 بازه رو صادر و Reset می‌کنم. ابزار باید Overhead کم و Label محدود داشته باشه.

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

> Garbage Collector برای بعضی فازها Main Thread رو Pause می‌کنه. Allocation زیاد یا Heap دارای Objectهای زنده فراوان می‌تونه Pause و CPU مربوط به GC رو زیاد کنه. V8 بعضی کارهای GC رو Concurrent/Incremental انجام می‌ده، اما Pause به‌طور کامل حذف نمی‌شه.

**Example** در API import اگر برای هر سطر چند Clone بزرگ بسازم، GC زیاد و p99 Event Loop Delay بالا می‌ره. Allocation Profile و Heap Metric رو بررسی می‌کنم.

**Follow-up** V8 GC، allocation rate، young/old generation، stop-the-world.

## 1233. Event loop metrics — How do you reduce long callbacks?

چطور مدت اجرای Callbackهای طولانی را کاهش دهیم؟

> Callbackهای بلند کار سایر درخواست‌ها رو عقب می‌ندازن. می‌تونم حجم کار هر Callback رو محدود و Chunkها رو در Taskهای بعدی با setImmediate ادامه بدم یا CPU کار سنگین رو به Worker Pool بفرستم. microtask chain نامحدود ممکنه I/O رو Starve کنه.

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

> libuv Thread Pool برای عملیات خاصی از Node مانند بسیاری از Async File System APIها، dns.lookup و برخی Crypto/Zlib APIها استفاده می‌شه. همه I/Oها از Pool نمی‌رن؛ Network Socket معمولاً توسط Kernel و Event Loop مدیریت می‌شه. Pool مشترک بین کارهای مرتبط ظرفیت محدودی داره.

**Example** اگر همزمان هزار pbkdf2 async انجام بدم، fs.readFile هم ممکنه به خاطر Queue Pool دیر شروع بشه.

**Follow-up** UV_THREADPOOL_SIZE، dns.lookup vs dns.resolve، crypto، fs.

**کلیدواژه‌ها** libuv thread pool UV_THREADPOOL_SIZE fs crypto dns.lookup

## 1235. libuv pool — Does every socket consume a thread?

آیا هر Socket یک Thread اشغال می‌کند؟

> Network Socket در Node معمولاً Non-blocking هست و libuv از امکانات OS برای readiness/completion استفاده می‌کنه. هر Socket یک Thread اختصاصی اشغال نمی‌کنه. البته DNS lookup یا Crypto مرتبط ممکنه Work Pool/CPU مصرف کنن.

**Example** ۱۰هزار WebSocket Connection می‌تونه روی تعداد کمی Thread مدیریت بشه، به شرطی که Buffer، heartbeat و CPU Callbackها کنترل بشن.

**Follow-up** Non-blocking I/O، epoll/kqueue/IOCP، libuv، connection limits.

## 1236. libuv pool — Why can unrelated APIs compete?

چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟

> وقتی چند API از libuv Thread Pool مشترک استفاده می‌کنن، Jobهای سنگین می‌تونن Threadها رو اشغال و کار کوتاه دیگر رو در Queue معطل کنن. علائم شامل افزایش Latency API Pool-dependent بدون افزایش مشابه CPU JS هست.

**Example** Batch رمزنگاری PBKDF2 در کنار File Download باعث کند شدن fs.readFile می‌شه. Concurrency محدود یا جداسازی Workload در Process/Worker معماری رو بهتر می‌کنه.

**Follow-up** Thread Pool Queue، crypto، file system، noisy neighbor.

## 1237. libuv pool — When should pool size change?

چه زمانی اندازه Thread Pool را تغییر دهیم؟

> UV_THREADPOOL_SIZE رو بر اساس تعداد Core/Quota، نوع کار و تست Saturation تغییر می‌دم و قبل از راه‌اندازی Process تنظیم می‌کنم. افزایش Thread برای کار CPU-bound بیش از ظرفیت می‌تونه Context Switching و Memory مصرفی رو بیشتر کنه. اول Concurrency و Workload رو بررسی می‌کنم.

**Example** اگر بسیاری از عملیات fs منتظر I/O هستن، چند اندازه Pool رو زیر بار واقعی مقایسه می‌کنم. برای KDF CPU-intensive صرفاً زیاد کردن Pool احتمالاً مشکل رو منتقل می‌کنه.

**Follow-up** UV_THREADPOOL_SIZE، OS scheduling، CPU quotas، benchmark.

**کلیدواژه‌ها** UV_THREADPOOL_SIZE libuv pool sizing

## 1238. libuv pool — How do you protect short tasks?

چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟

> برای محافظت از Taskهای کوتاه، کار سنگین رو دسته‌بندی و Concurrency مربوطه رو محدود می‌کنم تا Pool مشترک کامل پر نشه. Bulkhead یا Process جدا برای Workload پرهزینه به Isolation کمک می‌کنه. زمان Queue Wait و Service Time رو ثبت می‌کنم.

**Example** برای Image Processing صف با ۴ Worker محدود در یک Process جدا می‌ذارم تا File Metadata و DNS Requestهای API تعاملی معطل نشن.

**Follow-up** Bulkhead، bounded queue، thread pool saturation، prioritization.

## 1239. Worker threads — Why use a worker pool?

چرا از Worker Pool استفاده کنیم؟

> ساخت Worker برای هر Task هزینه Startup، V8 Isolate، Memory و Message Passing داره. Worker Pool تعداد ثابتی Worker رو Reuse می‌کنه و Queue و Concurrency رو کنترل می‌کنه. Failure Worker و Cancellation Job هم باید مدیریت بشه.

**Example** برای تولید PDFهای CPU-bound یک Pool محدود دارم و Taskها با Job ID ارسال می‌شن. HTTP Handler سریع کار رو Queue می‌کنه یا منتظر نتیجه با Deadline می‌مونه.

**Follow-up** Worker pool، backpressure، async resource، process isolation.

**کلیدواژه‌ها** worker pool worker threads CPU intensive

## 1240. Worker threads — How many workers should run?

تعداد مناسب Worker Threadها را چطور تعیین کنیم؟

> تعداد Worker رو بر اساس Coreهای قابل استفاده، CPU Quota، کار CPU-bound یا mixed و نیاز Main Thread تعیین می‌کنم. معمولاً Benchmark با تعداد محدود نزدیک ظرفیت Coreها شروع مناسبیه. تعداد بیشتر از Core برای CPU-bound ممکنه Throughput رو کم و p99 رو زیاد کنه.

**Example** Pod با ۲ vCPU، Main Thread و Workerها برای همون بودجه رقابت می‌کنن. با ۱ و ۲ Worker تست می‌کنم و Throughput و Latency API رو مقایسه می‌کنم.

**Follow-up** os.availableParallelism، cgroup limits، context switching، pool sizing.

## 1241. Worker threads — What does structured clone cost?

Structured Clone چه هزینه‌ای دارد؟

> Message Passing در Worker Threads معمولاً Structured Clone انجام می‌ده. Copy کردن Object بزرگ هزینه CPU، Allocation و حافظه همزمان در فرستنده/گیرنده ایجاد می‌کنه. ساختارهای قابل Clone محدودیت دارن و Function/Prototype سفارشی به شکل معمول منتقل نمی‌شن.

**Example** اگر فایل ۱۰۰MB رو به Worker بفرستم، Copy Payload می‌تونه Latency زیادی قبل از محاسبه ایجاد کنه. Transfer List یا پردازش Stream/Chunk رو بررسی می‌کنم.

**Follow-up** structured clone، ArrayBuffer transfer، SharedArrayBuffer، serialization.

## 1242. Worker threads — When can a transfer list help?

چه زمانی Transfer List کمک می‌کند؟

> Transfer List برای ArrayBuffer قابل انتقال مالکیت رو به گیرنده منتقل می‌کنه تا Copy کامل داده لازم نباشه. Buffer مبدا پس از Transfer ممکنه Detach بشه و استفاده دوباره مجاز نباشه. SharedArrayBuffer حافظه مشترک ایجاد می‌کنه و نیاز به Synchronization داره.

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

> اگر Worker وسط Job Exit کنه، باید Taskهای In-flight شناخته‌شده رو Failed یا Retry قابل بازیابی کنم و Worker جایگزین بسازم. Retry فقط وقتی امنه که اثر تجاری Idempotent یا قابل Reconcile باشه. برای کار طولانی Durable Queue و Checkpoint کمک می‌کنه.

**Example** Job ساخت گزارش Worker Crash می‌کنه. نتیجه ناقص با temporary key ذخیره و بعد از Restart Job از وضعیت ثبت‌شده با همون ID تکرار می‌شه.

**Follow-up** Worker error/exit، job timeout، retry budget، idempotency.

## 1244. Heap diagnostics — Why compare post-GC baselines?

چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟

> heapUsed در طول اجرای برنامه به شکل طبیعی بالا و پایین می‌ره. برای تشخیص Leak روند Baseline بعد از GC یا Workload ثابت رو در چند چرخه مقایسه می‌کنم. رشد مستمر Objectهای زنده همراه Retaining Path نشانه مهم‌تری از یک Peak هست.

**Example** WebSocketها رو بارها Connect/Disconnect می‌کنم. اگر Heap بعد از دوره‌های GC همچنان بالا بره و Socket Retainer زیاد بشه، Listener Cleanup رو بررسی می‌کنم.

**Follow-up** GC baseline، soak test، heap snapshot، memory leak.

## 1245. Heap diagnostics — RSS or heapUsed?

تفاوت RSS و heapUsed چیست؟

> heapUsed حافظه Objectهای JS در Heap و heapTotal ظرفیت فعلی V8 Heap رو نشان می‌ده. RSS کل صفحات حافظه Resident Process شامل Heap، Stack، Native Allocation و Code هست. external و arrayBuffers برای Buffer/Native data هم مهمن. افزایش RSS همیشه Leak در JS Heap نیست.

**Example** در Upload بزرگ heapUsed ثابت ولی external و RSS بالا می‌رن. Stream Buffering و Retention Native Bufferها رو بررسی می‌کنم.

```js
const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage()
console.log({ rss, heapUsed, external, arrayBuffers })
```

**Follow-up** process.memoryUsage، external، arrayBuffers، fragmentation.

**کلیدواژه‌ها** RSS heapUsed heapTotal external arrayBuffers process.memoryUsage

## 1246. Heap diagnostics — What is retained size?

Retained Size در تحلیل Heap چیست؟

> Shallow Size اندازه خود Object و Retained Size اندازه حافظه‌ایه که در صورت حذف مسیرهای مربوط به اون Object ممکنه آزاد بشه؛ معمولاً بر اساس Dominator Graph محاسبه می‌شه. Object کوچک می‌تونه Retained Size زیادی داشته باشه.

**Example** یک Closure چند Byte منطقی ممکنه به Array بزرگی از داده Request Reference داشته باشه و از طریق Global Listener چند MB حافظه نگه داره.

**Follow-up** Retainers، Dominator tree، GC roots، Heap Snapshot.

## 1247. Heap diagnostics — How do you compare heap snapshots?

چطور دو Heap Snapshot را مقایسه کنیم؟

> بعد از Warm-up و اجرای Workload مشکوک Snapshot اولیه می‌گیرم، همان چرخه رو چند بار تکرار و Snapshot دوم رو مقایسه می‌کنم. در Chrome DevTools Comparison، تعداد Instance، Retained Size و Retaining Path تغییرات مثبت رو می‌بینم. داده حساس Snapshot و هزینه ثبتش رو مدیریت می‌کنم.

**Example** در Socket Gateway قبل و بعد از هزار Connect/Disconnect، تعداد Socket و Listener باقی‌مونده رو مقایسه می‌کنم و مسیر Reference به EventEmitter رو پیدا می‌کنم.

**Follow-up** Chrome DevTools Memory، comparison view، writeHeapSnapshot، retaining path.

**کلیدواژه‌ها** heap snapshot Chrome DevTools memory leak retaining path

## 1248. Heap diagnostics — Why isolate heap snapshots?

چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟

> گرفتن Heap Snapshot ممکنه Main Thread رو Pause کنه و حافظه زیادی برای ساخت Snapshot مصرف کنه؛ حتی در شرایط کمبود RAM باعث OOM بشه. در محیط تست یا Replica ایزوله با ظرفیت کافی این کار رو انجام می‌دم و دسترسی به فایل Snapshot محدود هست.

**Example** در Production یک Pod قابل جایگزینی رو از ترافیک Drain و بعد Snapshot می‌گیرم تا درخواست کاربر قطع نشه و Secretهای حافظه رو محافظت می‌کنم.

**Follow-up** Heap Snapshot overhead، OOM، drain، access control.

## 1249. Allocation pressure — What is allocation rate?

Allocation Rate چیست؟

> Allocation Rate مقدار حافظه‌ایه که در واحد زمان Object و Buffer جدید برایش تخصیص پیدا می‌کنه. حتی اگر Heap نهایی رشد نکنه، Allocation زیاد باعث افزایش کار GC و CPU می‌شه. با Allocation Profiler و GC Metrics می‌سنجم.

**Example** در هر API Response اگر چند بار Arrayهای بزرگ را map/filter و clone کنم، تعداد Allocation بالا می‌ره و GC بیشتر اجرا می‌شه.

**Follow-up** Allocation profiling، GC frequency، object churn، heapUsed.

## 1250. Allocation pressure — Why can short-lived allocations hurt?

چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟

> Objectهای کوتاه‌عمر معمولاً در Young Generation جمع‌آوری می‌شن و این فرایند بهینه‌ست، ولی ساخت تعداد زیاد Object در Hot Path می‌تونه GC Frequency، CPU و Pause رو بالا ببره. باید با Profile هزینه واقعی رو ثابت کنم.

**Example** در Transformation لیست ۱۰هزار Order، ساخت چند Intermediate Array باعث Allocation اضافی می‌شه؛ Projection مستقیم و یک Pass رو Benchmark می‌کنم.

**Follow-up** Young generation، minor GC، allocation pressure، ephemeral objects.

## 1251. Allocation pressure — How do you reduce object churn?

چطور ساخت اشیای موقت را کاهش دهیم؟

> برای کاهش Object Churn اول Hot Allocation Site رو پیدا می‌کنم. Intermediate Array غیرضروری، Deep Clone بزرگ و Serialization تکراری رو حذف می‌کنم و در صورت مناسب Batch/Stream استفاده می‌کنم. Object Pooling دستی همیشه سودمند نیست و ممکنه Objectها رو بیش از نیاز زنده نگه داره.

**Example** برای DTO، یک map با destructuring ساده به جای ساخت چند Copy متوالی استفاده می‌کنم و خروجی رو با Contract Test بررسی می‌کنم.

**Follow-up** Allocation Profile، structural sharing، object pooling trade-off.

## 1252. Allocation pressure — Why not increase heap size blindly?

چرا بی‌دلیل Heap Size را بالا نبریم؟

> افزایش Heap Size ممکنه دفعات GC یا OOM ناشی از ظرفیت رو موقتاً تغییر بده ولی Leak یا Allocation مشکل‌دار رو حل نمی‌کنه. Heap بزرگ‌تر می‌تونه مصرف RAM و بعضی Pauseها رو زیاد کنه و در Container به Memory Limit برخورد کنه.

**Example** اگر heapUsed بعد از GC هر دقیقه بالا می‌ره، ابتدا Retaining Path و Cache Bound رو Fix می‌کنم. max-old-space-size رو فقط طبق Memory Budget و Profile تنظیم می‌کنم.

**Follow-up** V8 heap limits، --max-old-space-size، RSS، cgroup memory limit.

## 1253. Allocation pressure — Can a small buffer retain a large allocation?

آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟

> Buffer.subarray یا slice در Node می‌تونه View روی حافظه اصلی بسازه. حتی اگر View کوچیک باشه، Reference به Backing Allocation ممکنه بخش بزرگ‌تر حافظه رو قابل دسترسی نگه داره. وقتی فقط قسمت کوچیک بلندعمر لازم دارم، Copy مستقل رو بررسی می‌کنم.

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

> highWaterMark Threshold مربوط به Buffering Stream هست که بر Backpressure اثر می‌ذاره. در حالت Byte/Buffer بر حسب Bytes و در Object Mode بر حسب تعداد Objectهاست. سقف قطعی حافظه کل Pipeline نیست و Chunk بزرگ یا چند Buffer می‌تونن مصرف رو بالاتر ببرن.

**Example** برای خواندن فایل با createReadStream و Writable کند، highWaterMark متناسب با Chunk و Latency تنظیم می‌کنم. صرفاً بزرگ‌تر کردنش می‌تونه RAM مصرفی همزمانی زیاد رو بالا ببره.

**Follow-up** Readable/Writable buffer، drain، backpressure، objectMode.

**کلیدواژه‌ها** highWaterMark stream backpressure

## 1255. Stream internals — What changes in object mode?

در Object Mode چه چیزی در Stream تغییر می‌کند؟

> در Object Mode Stream می‌تونه مقدارهای JS به جز null رو منتقل کنه و highWaterMark بر تعداد Objectها اعمال می‌شه، نه اندازه حافظه اون‌ها. اندازه هر Object ممکنه متفاوت باشه و باید Budget داده رو جدا کنترل کنم.

**Example** CSV Parser رکورد به صورت Object می‌ده. highWaterMark=16 یعنی حدود ۱۶ Object در Buffer مدنظر هست و هر رکورد بسیار بزرگ همچنان ممکنه حافظه زیادی بگیره.

**Follow-up** objectMode، highWaterMark، Transform Stream، null EOF.

## 1256. Stream internals — What does write returning false mean?

اگر stream.write مقدار false برگرداند یعنی چه؟

> وقتی Writable.write مقدار false برمی‌گردونه، داده پذیرفته شده ولی Buffer به حد آستانه رسیده یا ازش عبور کرده. Producer باید نوشتن جدید رو متوقف و تا drain یا Error/Close منتظر بمونه. false به معنی Drop شدن داده نیست.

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

> pipeline زنجیره چند Stream رو با Error Propagation، پایان و Cleanup مدیریت می‌کنه. pipe به‌تنهایی برای ساخت زنجیره ساده مفیده اما مدیریت Error/Destroy همه مراحل رو باید خودم کامل انجام بدم. pipeline Promise-based اجازه await و AbortSignal هم داره.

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

> اگر Client Disconnect بشه باید کارهای مربوط به Response را Cancel و Streamها را Destroy کنم تا CPU و Connection بی‌جهت مصرف نشه. pipeline و AbortController کمک می‌کنن Signal به Stageهای پشتیبانی‌کننده منتقل بشه. Side Effect Commitشده نیاز به Reconciliation داره.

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

> JSON.stringify یک عملیات Synchronous هست و روی Object بزرگ به CPU و Allocation نیاز داره. روی Main Thread می‌تونه سایر Requestها رو مسدود و p99 رو زیاد کنه. Circular Reference خطا می‌ده و ساخت رشته کامل هم حافظه موقت مصرف می‌کنه.

**Example** Endpoint خروجی همه سفارش‌های یک سال رو به JSON بزرگ تبدیل می‌کنه. Projection، Pagination، NDJSON یا Export Job رو بر اساس Use Case انتخاب می‌کنم.

**Follow-up** Serialization cost، JSON.parse، event loop delay، memory usage.

## 1260. Serialization — How do you reduce serialization cost?

چطور هزینه Serialization داده را کاهش دهیم؟

> هزینه Serialization رو با حذف Fieldهای غیرضروری، DTO Projection در Query، جلوگیری از Transform تکراری و استفاده از Pagination/Stream کاهش می‌دم. Format فشرده یا Serializer تخصصی فقط بعد از Benchmark و بررسی Compatibility مناسبه.

**Example** به جای Load کردن Entityهای کامل Order با Relation، فقط id و status و amount برای لیست UI انتخاب می‌کنم و حجم Payload و CPU Profile رو مقایسه می‌کنم.

**Follow-up** Projection، DTO، schema-based serialization، compression.

## 1261. Serialization — Why stream large JSON as NDJSON?

چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟

> NDJSON هر Record رو به شکل یک JSON مستقل در یک Line قرار می‌ده. Client می‌تونه تدریجی Parse کنه و Server لازم نیست Array کامل در RAM بسازه. قرارداد خطا، پایان Stream و Content-Type باید مشخص باشه.

**Example** برای Export میلیون رکورد، Cursor دیتابیس هر Batch رو به NDJSON منتقل می‌کنه و Writer با Backpressure خروجی می‌ده.

**Follow-up** Streaming JSON، content type، cursor pagination، partial failure.

## 1262. Serialization — How do you handle accidental circular data?

با داده دارای Circular Reference ناخواسته چه کنیم؟

> JSON عادی Circular Reference را Serialize نمی‌کنه. برای API بهتره Cycle رو با DTO یا Projection صریح حذف و Contract خروجی رو مشخص کنم؛ Serializer با placeholder یا reference IDs فقط وقتی Client اون Format رو می‌شناسه مفیده.

**Example** Order.customer.orders دوباره به Order اشاره می‌کنه. در Response فقط customerId و فیلدهای لازم را Map می‌کنم تا Loop و Data Exposure ایجاد نشه.

**Follow-up** Circular references، DTO mapping، serializer replacer، TypeORM relations.

## 1263. Serialization — How do you measure payload improvement?

چطور اثر کاهش Payload را اندازه بگیریم؟

> بهبود Payload رو با تعداد Bytes خام و فشرده، Serialization CPU، TTFB، زمان انتقال و Parse Client اندازه می‌گیرم. کاهش حجم ممکنه هزینه CPU Compression رو بالا ببره و نتیجه باید روی Endpoint واقعی سنجیده بشه.

**Example** پس از حذف Fieldهای اضافه، Payload لیست از ۵۰۰KB به ۸۰KB می‌رسه؛ p95 API، bytes on wire و زمان Render Client رو مقایسه می‌کنم.

**Follow-up** Content-Length، compression ratio، network latency، CPU budget.

## 1264. HTTP connection reuse — Why reuse TCP connections?

چرا از اتصال TCP دوباره استفاده می‌کنیم؟

> Reuse کردن Connection هزینه TCP handshake و در HTTPS هزینه TLS Setup رو برای Requestهای متوالی کاهش می‌ده. Connection Pool تعداد Socketهای فعال رو مدیریت می‌کنه. Keep-alive و Timeout سمت Client و Server باید متناسب باشن.

**Example** PaymentClient به API بانک چند درخواست در دقیقه می‌فرسته. Client/Agent مشترک نگه می‌دارم تا برای هر درخواست Connection جدید ساخته نشه.

**Follow-up** HTTP Agent، Undici Pool، keep-alive، TLS reuse، socket limits.

## 1265. HTTP connection reuse — How do you bound sockets per origin?

چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟

> در Node HTTP Agent می‌تونم maxSockets و maxTotalSockets رو طبق Workload تنظیم کنم. برای fetch مبتنی بر Undici، Dispatcher/Pool و connection limits مناسب استفاده می‌شه. Queue Wait و Timeout جدا می‌سنجم تا تعداد Socket بیش از ظرفیت مقصد نشه.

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

> Connection idle ممکنه توسط Server، Proxy یا Load Balancer بسته شده باشه، درحالی‌که Client هنوز اون Socket رو برای Reuse مناسب فرض کرده. Race هنگام بسته شدن ممکنه ECONNRESET ایجاد کنه. Keep-alive Timeoutها و Retry امن را هماهنگ می‌کنم.

**Example** اگر Provider بعد ۵ ثانیه Idle ارتباط رو می‌بنده، Idle Timeout Client و Pool رو تنظیم می‌کنم و فقط Request قابل Retry با Idempotency مجاز رو دوباره می‌فرستم.

**Follow-up** ECONNRESET، keep-alive timeout، stale connections، retries.

## 1267. HTTP connection reuse — Why consume or cancel response bodies?

چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟

> در HTTP Client اگر Response Body مصرف یا لغو نشه، ممکنه Connection تا زمان Cleanup آزاد نشه و Pool Saturate بشه. برای پاسخ موردنیاز Body رو کامل consume یا Stream می‌کنم و در حالت Skip به شکل مناسب cancel/destroy انجام می‌دم.

**Example** در fetch اگر status ناموفق بود، body رو با response.body?.cancel() یا خواندن محدود Error Body مدیریت می‌کنم تا منابع شبکه معطل نمونن.

**Follow-up** Undici، response.body، drain/cancel، connection reuse.

## 1268. HTTP connection reuse — Connect timeout or total deadline?

تفاوت Connection Timeout و Deadline کل درخواست چیست؟

> Connect Timeout زمان بازشدن Connection (بسته به Client شامل مراحل مشخص) رو محدود می‌کنه. Total Deadline کل زمان منطقی درخواست شامل Wait، Handshake، ارسال و دریافت Body رو پوشش می‌ده. برای Retry هم از همون Budget کلی استفاده می‌کنم.

**Example** Checkout 800ms Budget برای بانک داره؛ Connect ممکنه 100ms و Total 800ms باشه. اگر یه Attempt 600ms گرفت، Retry نباید Budget کلی رو رد کنه.

**Follow-up** Timeout budget، read timeout، AbortSignal، retries.

## 1269. Database bottlenecks — What is the first pool metric to inspect?

در Connection Pool ابتدا کدام Metric را بررسی کنیم؟

> برای Bottleneck دیتابیس اول Acquisition Wait و تعداد Connection Active/Idle/Pending رو کنار زمان واقعی Query و Transaction بررسی می‌کنم. Pool Wait زیاد می‌تونه نشانه Connection Leak، Query کند، Transaction طولانی یا Pool/DB محدود باشه.

**Example** در PostgreSQL Query p95=20ms ولی انتظار Pool=600ms هست. Long Transactionها و Client release رو بررسی می‌کنم قبل از افزایش max pool.

**Follow-up** Connection pooling، acquisition time، pg_stat_activity، saturation.

**کلیدواژه‌ها** database connection pool acquisition wait pool saturation

## 1270. Database bottlenecks — How do you find a leaked client?

چطور Connection آزاد نشده را پیدا کنیم؟

> در Node Clientهای Borrowشده باید در finally به Pool برگردن. برای Leak، تعداد acquisition و release، pending wait، State اتصال در DB و Trace مسیر خطا رو بررسی می‌کنم.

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

> Transaction Idle ممکنه Lockها یا Snapshot قدیمی رو نگه داره، Connection Pool رو اشغال و در PostgreSQL Vacuum Cleanup رو مختل کنه. Transaction Boundary رو کوتاه و I/O خارجی رو خارج Transaction نگه می‌دارم.

**Example** بعد از BEGIN برای سفارش منتظر API بانک می‌مونیم و Connection برای چند ثانیه اشغال می‌شه. الگوی Saga/Outbox رو برای مراحل خارجی جدا بررسی می‌کنم.

**Follow-up** idle in transaction، MVCC، lock contention، statement timeout.

## 1272. Database bottlenecks — Can fewer concurrent queries be faster?

آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟

> وقتی Concurrent Query از ظرفیت CPU/I/O/Lock دیتابیس بیشتر بشه، زمان انتظار و Context Switching افزایش پیدا می‌کنه و Throughput ممکنه افت کنه. محدود کردن Concurrency باعث کاهش Queue داخل DB و بهبود Tail می‌شه. باید با Benchmark اندازه مناسب پیدا کنیم.

**Example** ImportWorker با ۲۰۰ Query همزمان p99 بالا و TPS کمتر داره؛ با ۲۰ Query همزمان زیر بار واقعی Throughput پایدارتر می‌شه.

**Follow-up** Bounded concurrency، DB pool، saturation knee، load testing.

## 1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?

چطور مشکل N+1 را از SQL کند تشخیص دهیم؟

> N+1 یعنی به ازای هر Record اصلی Query اضافه اجرا می‌شه، پس Query Count با تعداد Record رشد می‌کنه. Slow SQL یک یا چند Query منفرد با Execution Time بالا هست. با Trace Query count و SQL timing و EXPLAIN مشکل رو جدا می‌کنم.

**Example** لیست ۱۰۰ Order باعث ۱۰۱ Query customer می‌شه؛ از Join/Batch loading مناسب استفاده می‌کنم. اگر یک Query Join کند بود Index و Plan رو بررسی می‌کنم.

**Follow-up** Eager/lazy loading، DataLoader، EXPLAIN ANALYZE، Query count.

## 1274. Batch processing — Why not load the entire input?

چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟

> بارگذاری کل ورودی بزرگ Memory و GC Pressure ایجاد می‌کنه و قبل پردازش Latency رو بالا می‌بره. با Cursor، Stream و Batch محدود، مصرف حافظه متناسب با اندازه Batch و Backpressure کنترل می‌شه. Failure/Resume هم ساده‌تر قابل طراحی هست.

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

> Batch Size یک Trade-off بین Round-trip/Transaction overhead، RAM، Lock Duration و DB توان پردازشه. اندازه‌های مختلف رو روی داده واقعی Benchmark می‌کنم و سقف Payload و Timeout رو هم در نظر می‌گیرم.

**Example** برای Import سفارش ۱۰۰، ۵۰۰ و ۱۰۰۰ سطر رو تست می‌کنم. اگر ۱۰۰۰ سطر زمان Lock یا Retry Failure را زیاد کرد، Batch کوچک‌تر مناسب‌تره.

**Follow-up** Batch insert، transaction duration، max parameters، throughput.

## 1276. Batch processing — Why avoid one transaction per record?

چرا برای هر رکورد یک تراکنش جدا نگیریم؟

> هر Transaction هزینه Begin/Commit، Logging و Round-trip داره. ثبت هر رکورد در Transaction جدا برای حجم زیاد Throughput رو کم می‌کنه. Batch Transaction می‌تونه کاراتر باشه، ولی نباید اونقدر بزرگ بشه که Lock طولانی و Rollback حجیم ایجاد کنه.

**Example** ۱۰هزار رکورد رو با Batchهای ۵۰۰تایی Insert می‌کنم و هر Batch رو Commit می‌زنم. خطا و Resume رو در سطح Batch ثبت می‌کنم.

**Follow-up** Bulk insert، WAL، transaction batching، atomicity trade-off.

## 1277. Batch processing — How do you resume after failure?

چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟

> برای Resume باید Checkpoint پایدار، شناسه/Sequence مشخص و عملیات Idempotent داشته باشم. Checkpoint بعد از Commit اثر تجاری ثبت می‌شه یا با همون Transaction هماهنگ می‌شه تا Retry سطر تکراری نسازه.

**Example** ImportJob آخرین cursor یا batchId پردازش‌شده رو ذخیره می‌کنه. بعد از Restart از همون نقطه ادامه و با Unique Constraint موارد تکراری رو کنترل می‌کنم.

**Follow-up** Checkpoint، idempotency، transaction، cursor pagination.

## 1278. Batch processing — How do you isolate bad records?

چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟

> رکورد مشکل‌دار رو با شماره سطر، Error Code و ریشه خطا ثبت می‌کنم. برای داده‌ای که Atomicity کلی نیاز نداره، رکورد نامعتبر را جدا و موارد سالم رو Batch Persist می‌کنم. خطای Infrastructure رو با خرابی داده قاطی نمی‌کنم.

**Example** اگر CSV شامل چند Email نامعتبره، اون سطرها در Validation Report می‌رن و بقیه ثبت می‌شن. قطع DB باعث Retry تمام Batch قابل بازیابی می‌شه.

**Follow-up** Poison records، DLQ، savepoint، validation vs transient error.

## 1279. Parallel fan-out — What is the ideal serial latency?

Latency ایدئال اجرای سری چند عملیات چقدر است؟

> وقتی چند عملیات مستقل به شکل ترتیبی اجرا بشن، Latency ایده‌آل تقریباً مجموع مدت اون‌هاست، به علاوه Overhead و Queueing. اگر Dependency بین مرحله‌ها وجود داشته باشه Serial Execution لازم می‌شه.

**Example** اگر getProfile=100ms و getOrders=200ms و getAlerts=50ms باشن، سه await ترتیبی حدود 350ms زمان می‌برن.

**Follow-up** Sequential awaits، dependency graph، critical path، promise composition.

## 1280. Parallel fan-out — What is the ideal parallel latency?

Latency ایدئال اجرای موازی چند عملیات چقدر است؟

> برای عملیات مستقل Concurrent، Latency ایده‌آل تقریباً زمان کندترین Operation به اضافه Overhead هست. این کاهش زمانی زمانی برقرار می‌مونه که Pool، شبکه و DB Saturate نشن و کارها Dependency نداشته باشن.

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

> Fan-out زیاد احتمال مواجهه با Dependency کند را افزایش می‌ده، چون پاسخ کلی منتظر کندترین Call می‌مونه. علاوه بر این Concurrency زیاد می‌تونه Queueing مشترک و Retry Amplification بسازه. Timeout Budget و تعداد Branchها رو کنترل می‌کنم.

**Example** Dashboard با ۲۰ API مستقل احتمال Tail Latency بالاتری نسبت به ۳ API داره. بخش غیرحیاتی رو Optional/Deferred و تعداد Callها رو کم می‌کنم.

**Follow-up** Tail at scale، partial response، timeout، bulkhead.

## 1282. Parallel fan-out — What is the critical path?

Critical Path چیست؟

> Critical Path طولانی‌ترین مسیر Dependencyهای لازم برای تکمیل یک Operation هست. بهینه‌سازی Task خارج اون مسیر تا وقتی زمان کل رو تعیین نمی‌کنه، Latency کلی رو کم نمی‌کنه. Trace Spanها و Dependency Graph کمک می‌کنن مسیر رو پیدا کنم.

**Example** در Checkout، قیمت و موجودی موازی ولی Payment به هر دو وابسته‌ست. زمان کل تقریباً max(price,stock)+payment هست.

**Follow-up** DAG، parallel fan-out، serial dependencies، tracing.

## 1283. Parallel fan-out — When can redundant requests help?

چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟

> Hedged Request یعنی بعد از آستانه تأخیر، درخواست Read مشابه به Replica دیگری بفرستم و اولین نتیجه معتبر رو بگیرم. Tail Latency می‌تونه کاهش پیدا کنه ولی بار افزایش می‌یابه، پس فقط برای عملیات امن/Idempotent، Budget مشخص و Cancellation مناسب کاربرد داره.

**Example** برای Search Read کند پس از p95 Probe به Replica دیگر ارسال می‌کنم؛ بازنده رو در صورت پشتیبانی Cancel می‌کنم. برای Charge Payment بدون تضمین Idempotency استفاده نمی‌کنم.

**Follow-up** Hedging، tail latency، request cancellation، retry budget.

## 1284. Load testing — What is an open workload model?

Open Workload Model در تست بار چیست؟

> در Open Workload Model ورود Requestها با نرخ زمانی مستقل از زمان پاسخ سیستم تعریف می‌شه. در Closed Workload تعداد کاربر ثابت معمولاً بعد از پایان Request بعدی رو شروع می‌کنن. برای مدل کردن RPS واقعی زیر Overload، Open Model اغلب مفیده.

**Example** در k6 از constant-arrival-rate برای ۱۰۰۰ RPS استفاده می‌کنم تا اگر API کند شد نرخ ورودی به شکل مصنوعی کم نشه؛ Dropped Iteration را هم بررسی می‌کنم.

**Follow-up** Open/closed workload، arrival rate، coordinated omission.

**کلیدواژه‌ها** open workload model constant arrival rate k6

## 1285. Load testing — What is coordinated omission?

Coordinated Omission چیست؟

> Coordinated Omission وقتی رخ می‌ده که Load Generator در زمان Stall منتظر پاسخ می‌مونه و Requestهایی که باید در بازه Stall شروع می‌شدن اندازه‌گیری نمی‌شن. نتیجه می‌تونه Tail Latency کمتر از تجربه واقعی نشان بده. از Arrival Rate مستقل یا Corrected Histogram مناسب استفاده می‌کنم.

**Example** اگر سرور ۱ ثانیه Freeze شه و Generator فقط یک Request ثبت کنه، ۹۹ عملیات بالقوه معطل نادیده گرفته می‌شن. مدل ورود مستقل این مشکل رو بهتر آشکار می‌کنه.

**Follow-up** Open workload، histogram correction، HdrHistogram، tail latency.

**کلیدواژه‌ها** coordinated omission tail latency load testing

## 1286. Load testing — Why include a warm-up phase?

چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟

> Warm-up کمک می‌کنه JIT Compilation، Cache، Connection Pool و Lazy Initialization به وضعیت نماینده برسن. نتایج Warm-up رو جدا از Steady-state گزارش می‌کنم و Cold Start رو هم اگر برای محصول مهمه مستقل اندازه می‌گیرم.

**Example** قبل Load Test نود یک بازه چند دقیقه Workload ثابت اجرا می‌کنم تا Connectionها و Cache گرم بشن، سپس Metricهای اصلی رو ثبت می‌کنم.

**Follow-up** V8 JIT، cold start، steady state، benchmark reproducibility.

## 1287. Load testing — Why model realistic data skew?

چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟

> داده واقعی معمولاً Skew داره و دسترسی‌ها یکنواخت نیستن. Hot Key، Tenant بزرگ و Queryهای متنوع می‌تونن Cache Hit، Lock و DB Plan رو تغییر بدن. Dataset و توزیع بار نماینده انتخاب می‌کنم.

**Example** اگر ۵٪ کالاها ۸۰٪ Readها رو دارن، Load Test کاملاً Random hit ratio و contention واقعی Redis/DB رو بازنمایی نمی‌کنه.

**Follow-up** Zipf distribution، hot key، tenant skew، cache hit ratio.

## 1288. Load testing — How do you detect a generator bottleneck?

چطور گلوگاه مولد بار را تشخیص دهیم؟

> Generator خودش ممکنه CPU، Network، Socket یا Virtual User Limit رو Saturate کنه. اگر Throughput کمتر از هدفه ولی Server منابع آزاد داره، Metric Generator، dropped iteration و latency تولید رو بررسی می‌کنم.

**Example** k6 روی لپ‌تاپ CPU ۱۰۰٪ و dropped iterations داره درحالی‌که API CPU ۴۰٪ هست. Generator توزیع‌شده یا ظرفیت بیشتر استفاده می‌کنم.

**Follow-up** Load generator saturation، distributed load test، network limits.

## 1289. Capacity limits — What is the CPU throughput ceiling?

حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟

> برای Workload CPU-bound، سقف تقریبی Throughput از CPU Capacity قابل استفاده تقسیم بر CPU Time هر عملیات به دست میاد. این یک برآورد ایده‌آله و GC، Scheduler، I/O و Quota می‌تونن ظرفیت قابل قبول رو کاهش بدن.

**Example** اگر هر Request حدود ۵ms CPU و یک Core کامل داشته باشم، سقف ایده‌آل ۲۰۰ Request/s هست. زیر SLO و Headroom عملی کمتر تعیین می‌کنم.

**Follow-up** CPU service demand، core capacity، throughput، cgroup quota.

## 1290. Capacity limits — Why leave headroom?

چرا Headroom یا ظرفیت ذخیره داشته باشیم؟

> Headroom ظرفیت استفاده‌نشده برای Burst، خرابی Instance، GC، Deploy و تغییر الگوی بار فراهم می‌کنه. نزدیک ۱۰۰٪ Saturation زمان انتظار به سرعت رشد می‌کنه. مقدار مناسب رو با SLO و تست سناریوی از دست رفتن Replica تعیین می‌کنم.

**Example** اگر هر Pod حداکثر ۵۰۰RPS قبل از p99 بد داره، بار هدف رو پایین‌تر می‌ذارم تا در Rolling Deploy یا Spike ظرفیت باقی بمونه.

**Follow-up** Utilization، queueing delay، autoscaling، N+1 redundancy.

## 1291. Capacity limits — What is the saturation knee?

Saturation Knee در نمودار بار چیست؟

> Saturation Knee نقطه‌ایه که با افزایش بار، Latency/Queue شروع به رشد شدید می‌کنه ولی Throughput به همان نسبت زیاد نمی‌شه. این نقطه با Load Test افزایشی و Metricهای CPU/DB/Queue مشخص می‌شه.

**Example** API تا ۸۰۰RPS p95 پایدار داره، اما بالاتر از ۹۰۰RPS Pool Wait چند برابر و TPS تقریباً ثابت می‌شه. ظرفیت هدف رو قبل Knee تنظیم می‌کنم.

**Follow-up** Throughput-latency curve، saturation، capacity planning، overload.

**کلیدواژه‌ها** saturation knee throughput latency capacity

## 1292. Capacity limits — How does a bounded queue help?

صف با ظرفیت محدود چه کمکی می‌کند؟

> Bounded Queue حداکثر کار منتظر را محدود می‌کنه تا Overload به رشد حافظه و زمان انتظار نامحدود تبدیل نشه. وقتی ظرفیت پر باشه باید Backpressure یا Reject/Load Shedding کنترل‌شده انجام بدیم و Policy Priority هم مشخص باشه.

**Example** در Worker Pipeline حداکثر ۲۰۰ Job In-flight/Queued می‌پذیرم و اضافه‌ها Queue Durable یا 429/503 با Retry-After می‌گیرن.

**Follow-up** Backpressure، queue depth، load shedding، admission control.

## 1293. Capacity limits — Why can retries worsen overload?

چرا Retry ممکن است Overload را بدتر کند؟

> Retry زیر Overload می‌تونه تعداد درخواست‌ها رو چند برابر کنه و Dependency کند رو بیشتر Saturate کنه. Timeout، Deadline، Exponential Backoff با Jitter، Retry Budget و Circuit Breaker کمک می‌کنن. فقط خطای Transient و عملیات قابل Retry رو تکرار می‌کنم.

**Example** سه لایه Gateway، Service و SDK هر کدوم سه تلاش داشته باشن، یک درخواست ممکنه ده‌ها تماس پایین‌دستی ایجاد کنه. Retry Policy رو متمرکز می‌کنم.

**Follow-up** Retry amplification، exponential backoff، jitter، idempotency.

## 1294. Logging overhead — Why can logging slow a hot path?

چرا Logging مسیر پرترافیک را کند می‌کند؟

> Logging در Hot Path می‌تونه CPU برای Stringify، Allocation، Formatting و I/O Output مصرف کنه. اگر Transport Blocking یا Buffer نامحدود باشه Latency بالا می‌ره. Structured Logging، Level مناسب و Backpressure برای مسیر ارسال اهمیت داره.

**Example** ثبت کامل Response بزرگ در هر Request باعث افزایش JSON serialization و Disk I/O می‌شه. فقط فیلدهای ضروری رو ثبت می‌کنم و CPU Profile قبل/بعد می‌گیرم.

**Follow-up** Structured logging، pino، serialization overhead، stdout backpressure.

## 1295. Logging overhead — What should high-rate logs contain?

در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟

> Log پرتعداد باید فیلدهای لازم برای تحلیل مثل Timestamp، level، service، requestId، route template، status و duration داشته باشه. Payload کامل، داده محرمانه یا فیلدهای بزرگ رو حذف/Redact می‌کنم. برای Metric از Cardinality محدود استفاده می‌کنم.

**Example** در Checkout یک Log پایان Request با durationMs، status و traceId می‌ذارم. جزئیات Failure با Error Code و Stack داخلی در سطح مناسب ثبت می‌شه.

**Follow-up** Correlation ID، JSON logs، redaction، log level، observability.

## 1296. Logging overhead — When is sampling appropriate?

چه زمانی Sampling لاگ مناسب است؟

> Sampling برای Log/Trace پرتعداد که ارزش تکراری پایین دارن مفیده. Sampling تصادفی یا Tail-based باید متناسب با هدف باشه و Failureهای مهم و Audit Eventهای الزامی رو حفظ کنه. نرخ نمونه رو صریح ثبت می‌کنم.

**Example** از Request موفق Catalog یک درصد Trace می‌گیرم، اما Errorهای پرداخت و Traceهای Latency بالا طبق Policy حفظ می‌شن.

**Follow-up** Head/tail sampling، audit log، trace sampling، bias.

## 1297. Logging overhead — How do you bound logging buffers?

چطور اندازه بافر لاگ را محدود کنیم؟

> اگر مقصد Logger کند بشه، Buffer بدون حد می‌تونه RAM رو اشغال کنه. Queue محدود، ارسال Batch، Backpressure و Policy Drop/Blocking بر اساس اهمیت Event تعریف می‌کنم. Drop Count و Queue Lag باید observable باشن.

**Example** در Log Pipeline، Debug Log پرتعداد هنگام فشار طبق سیاست Drop می‌شه و Metric شمارش Drop بالا می‌ره. Audit Log مسیر پایدار و Policy جدا داره.

**Follow-up** Bounded buffers، transport failure، log sampling، memory limits.

## 1298. Logging overhead — How do you measure instrumentation overhead?

چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟

> Overhead Instrumentation رو با اجرای Workload یکسان با تنظیمات مختلف Telemetry می‌سنجم و CPU، Allocation، Throughput و p99 رو مقایسه می‌کنم. باید Collector و Sampling واقعی مشابه Production باشه. هدف کاهش هزینه با حفظ Visibility لازمه.

**Example** وقتی Trace همه درخواست‌ها CPU رو ۲۰٪ افزایش می‌ده، نرخ Sampling و Attributeهای بزرگ رو کاهش و نتیجه Incident Visibility رو ارزیابی می‌کنم.

**Follow-up** Instrumentation benchmark، sampling، cardinality، OpenTelemetry.

## 1299. Performance regressions — How do you isolate a release regression?

چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟

> برای Regression Release، ابتدا زمان آغاز افت و Version/Pod متأثر رو با Deploy Timeline و Metrics تطبیق می‌دم. در Canary یا محیط تست Version قدیم و جدید رو با Workload یکسان مقایسه و Trace/Profile Diff می‌کنم. اگر اثر مهمه Rollback/Flag طبق سازگاری انجام می‌شه.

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

> Query Count per Request نشون می‌ده Regression از افزایش Round-tripها یا N+1 اومده یا زمان هر Query تغییر کرده. این Metric رو کنار total SQL time، pool wait و Rows scanned می‌سنجم.

**Example** بعد اضافه کردن relation در Serializer تعداد Queryها از ۳ به ۱۰۳ رسیده. با Projection یا Batch Load رابطه رو اصلاح می‌کنم و Metric را دوباره می‌سنجم.

**Follow-up** N+1، Query tracing، EXPLAIN، data loader.

## 1301. Performance regressions — Why inspect dependency versions?

چرا نسخه وابستگی‌ها را بررسی کنیم؟

> Dependency Version می‌تونه الگوریتم، Serialization، Connection Reuse یا Runtime Behavior رو عوض کنه حتی اگر کد Business تغییر نکرده باشه. Diff Lockfile، Release Note و Profile Versionها کمک می‌کنه علت رو مشخص کنم.

**Example** بعد Upgrade ORM، Query Plan و eager loading متفاوت شده. نسخه قبلی و جدید رو با Dataset یکسان A/B تست می‌کنم و Fix/Pin کنترل‌شده انجام می‌دم.

**Follow-up** Lockfile، dependency regression، release notes، compatibility tests.

## 1302. Performance regressions — When is a microbenchmark misleading?

چه زمانی Microbenchmark گمراه‌کننده است؟

> Microbenchmark عملکرد یک Operation در شرایط محدود رو اندازه می‌گیره. JIT، GC، Cache Warm-up، Engine Optimization و Dataset مصنوعی ممکنه نتیجه رو متفاوت از Workload واقعی کنن. برای تصمیم Production باید End-to-end Benchmark هم انجام بشه.

**Example** Map در Loop مصنوعی سریع‌تره اما ساخت Map بزرگ برای هر Request شاید در اندازه واقعی هزینه بیشتری داشته باشه؛ با حجم داده واقعی تست می‌کنم.

**Follow-up** Benchmark bias، dead-code elimination، warm-up، allocation cost.

## 1303. Performance regressions — How do you prevent recurrence?

چطور از تکرار Regression عملکرد جلوگیری کنیم؟

> بعد از رفع Regression، Benchmark یا Test مربوط به علت رو قابل تکرار می‌کنم و Performance Budget روی Metric مناسب در CI/Canary قرار می‌دم. Baseline نسخه و Dataset رو نگه می‌دارم و Variance آزمایش رو در Threshold لحاظ می‌کنم.

**Example** بعد رفع N+1، تست Integration سقف Query Count برای ۱۰۰ Order رو بررسی می‌کنه و Load Test دوره‌ای p95/p99 رو پایش می‌کنه.

**Follow-up** Performance regression test، CI gate، Query count، alerting.

## 1304. Algorithmic bottlenecks — What is the naive complexity?

پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟

> اگر برای هر عضو Array اول با find کل Array دوم رو جستجو کنم، برای n و m عضو تقریباً O(n*m) زمان دارم. وقتی اندازه‌ها نزدیک باشه رفتار Quadratic می‌شه و Event Loop CPU زیادی مصرف می‌کنه. برای Join مبتنی بر شناسه از Index یا Map مناسب استفاده می‌کنم.

**Example** برای هزار Order و هزار User، orders.map(order => users.find(...)) می‌تونه حدود یک میلیون بررسی انجام بده. ابتدا کاربران رو با id Index می‌کنم.

**Follow-up** Time complexity، nested loop، hash map، CPU profiling.

## 1305. Algorithmic bottlenecks — How does a Map improve this?

Map چطور پیچیدگی این Join را بهبود می‌دهد؟

> ساخت Map از مجموعه دوم حدود O(m) هزینه و Lookup معمولاً زیرخطی/نزدیک ثابت داره. با یک Pass روی مجموعه اول مجموع هزینه میانگین به O(n+m) نزدیک می‌شه. باید Key یکتا، Duplicate و هزینه Memory رو در نظر بگیرم.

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

> Map برای سریع‌تر کردن Lookup حافظه O(m) و هزینه ساخت Index مصرف می‌کنه. اگر داده کوچک یا فقط یک Lookup لازم باشه Array.find می‌تونه ساده‌تر و ارزان‌تر باشه. انتخاب رو با اندازه داده، تعداد Lookup و Memory Budget می‌سنجم.

**Example** در یک Batch هزار Order استفاده مکرر از Map مفیده، ولی برای یافتن یک Feature Flag در Array ده‌تایی ساخت Map لازم نیست.

**Follow-up** Time-space trade-off، allocation، garbage collection، cache reuse.

## 1307. Algorithmic bottlenecks — When should the database perform the join?

چه زمانی Join را به دیتابیس بسپاریم؟

> وقتی داده‌ها در همان Database هستن و Join/Filter در SQL قابل انجامه، Database از Index و Query Optimizer و اجرای Set-based استفاده می‌کنه و می‌تونه انتقال داده به Node رو کم کنه. برای Cross-source یا Transformation خاص، Application Join رو بر اساس هزینه انتخاب می‌کنم.

**Example** برای لیست Order و Customer از JOIN با Projection لازم استفاده می‌کنم تا هزاران رکورد جدا وارد RAM نشن. Plan رو با EXPLAIN بررسی می‌کنم.

**Follow-up** SQL Join، indexes، query plan، network transfer، N+1.

## 1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?

چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟

> Map با یک Value برای هر Key، در صورت Duplicate فقط آخرین مقدار رو حفظ می‌کنه. برای رابطه one-to-many باید Map<Key, Value[]> یا ساختار مناسب داشته باشم تا همه Recordهای مرتبط باقی بمونن. ترتیب و Missing Relationship رو هم طبق Contract مدیریت می‌کنم.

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

> Payloadهای متنی تکرارشونده مثل JSON، HTML، CSS و JavaScript معمولاً از Compression سود زیادی می‌برن. فایل‌های از قبل فشرده مثل JPEG، MP4 یا ZIP اغلب Gain کمی دارن و CPU اضافه مصرف می‌کنن. انتخاب با Ratio، حجم و Client Latency سنجیده می‌شه.

**Example** در API گزارش JSON چند صد KB رو gzip/br طبق Accept-Encoding فشرده می‌کنم، ولی برای دانلود ZIP دوباره Compression فعال نمی‌کنم.

**Follow-up** gzip، Brotli، content type، compression ratio، CPU budget.

## 1310. Compression — Why set a minimum compression size?

چرا برای شروع Compression حداقل اندازه تعیین کنیم؟

> Compression هزینه راه‌اندازی و CPU داره و برای Payloadهای کوچک ممکنه سود شبکه کمتر از سربار باشه. Minimum Threshold بر اساس اندازه Response و Benchmark تعیین می‌کنم و Header/Format قابل فشرده‌سازی رو هم بررسی می‌کنم.

**Example** برای JSONهای چند صد Byte، Compression ممکنه تغییر چشمگیری نداشته باشه. برای پاسخ‌های بزرگ‌تر از Threshold مناسب فعالش می‌کنم و p95 را مقایسه می‌کنم.

**Follow-up** Compression threshold، overhead، small payload، TTFB.

## 1311. Compression — Where can static assets be compressed?

فایل‌های Static را کجا می‌توان فشرده کرد؟

> Static Asset تغییرناپذیر رو می‌شه در Build یا CDN/Reverse Proxy از قبل با gzip و Brotli فشرده کرد تا هزینه CPU برای هر Request تکرار نشه. Cache-Control و Content-Encoding باید با محتوای واقعی و Client سازگار باشن.

**Example** Bundle frontend با Hash Content در CI نسخه .br و .gz تولید می‌کنه. CDN طبق Accept-Encoding نسخه مناسب رو با Cache immutable تحویل می‌ده.

**Follow-up** Precompression، CDN، cache busting، content encoding.

## 1312. Compression — Why vary by Accept-Encoding?

چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟

> اگر Response بسته به Accept-Encoding متفاوت باشه، Vary: Accept-Encoding به Cache اعلام می‌کنه نسخه gzip، Brotli و identity رو جدا نگه داره. در غیر این صورت ممکنه Client فرمت پشتیبانی‌نشده دریافت کنه. CDN باید Cache Key و ETag سازگار داشته باشه.

**Example** Browser دارای Brotli پاسخ br می‌گیره، Client ساده نسخه identity. Vary از Reuse اشتباه یک نسخه برای دیگری جلوگیری می‌کنه.

**Follow-up** HTTP negotiation، Vary، CDN cache key، ETag.

## 1313. Compression — How do you choose compression level?

چطور Compression Level مناسب را انتخاب کنیم؟

> سطح Compression بر اساس نسبت کاهش حجم، Latency و CPU Budget انتخاب می‌شه. Level بالا معمولاً Ratio بهتر و زمان پردازش بیشتر داره، پس برای Dynamic Response و Static Build تنظیم متفاوت می‌ذارم و Benchmark می‌گیرم.

**Example** برای JSON پرترافیک gzip Level متوسط رو تست می‌کنم و برای فایل ثابت در Build Brotli قوی‌تر رو بررسی می‌کنم. اگر CPU Saturate شد Compression در Proxy/CDN می‌تونه مناسب‌تر باشه.

**Follow-up** zlib levels، Brotli quality، thread pool، precompression، benchmarking.

**کلیدواژه‌ها** compression level gzip brotli zlib CPU

---

برای مطالعهٔ بیشتر · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Node performance](https://nodejs.org/api/perf_hooks.html) · [Stream API](https://nodejs.org/api/stream.html) · [Heap snapshots](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [HTTP Agent](https://nodejs.org/api/http.html) · [Buffer](https://nodejs.org/api/buffer.html)

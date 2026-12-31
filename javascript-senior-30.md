# Senior Backend JavaScript — 30 Questions

۱۰ سؤال اصلی و ۲۰ سؤال تکمیلی مطابق فایل ارائه‌شده، با پاسخ مصاحبه، مثال عملی و Follow-up. شماره‌ها با بانک اصلی یکسان‌اند. در [نسخه HTML](index.html) گزینه JavaScript 30 را انتخاب کن.

## Main 10

### 1666. How does the Event Loop work in JavaScript?

Event Loop در JavaScript چگونه کار می‌کند؟

Event Loop مکانیزمیه که به JavaScript اجازه می‌ده در یک Thread، اجرای کد و رسیدگی به عملیات Asynchronous رو مدیریت کنه. کد Synchronous روی Call Stack اجرا می‌شه و عملیات‌هایی مثل Network I/O توسط Runtime و سیستم‌عامل مدیریت می‌شن. وقتی Stack آزاد شد، Runtime می‌تونه Callbackهای آماده رو اجرا کنه. Microtaskها مثل Promise.then و queueMicrotask قبل از رفتن سراغ Task بعدی پردازش می‌شن. در Node.js، libuv این گردش رو در Phaseهایی مثل poll، check و timers مدیریت می‌کنه. اگر یک Callback محاسبه سنگین یا حلقه طولانی داشته باشه، حتی درخواست‌های کاملاً مستقل هم منتظر می‌مونن.

**Example** فرض کن توی API همزمان منتظر پاسخ دیتابیس هستیم و یک Timer هم داریم. در کد زیر خروجی A، D، C و B هست. Promise از Microtask Queue اجرا می‌شه و setTimeout با Delay صفر هم باید منتظر فرصت اجرای Timer بمونه.

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

**Follow-up** Call Stack، Microtask Queue، process.nextTick، setImmediate، Event Loop Lag و Starvation. ترتیب nextTick و Microtask در ESM و CommonJS می‌تونه متفاوت باشه.

### 1667. What is a Closure and how can it cause a memory leak?

Closure چیست و چطور می‌تواند باعث Memory Leak شود؟

Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی وقتی اجرای Function بیرونی تموم شده. این ویژگی برای نگه‌داری State خصوصی، Factory Function و Callback خیلی کاربردیه. مشکل حافظه وقتی ایجاد می‌شه که خود Closure از یک Reference زنده قابل دسترسی بمونه و داده‌هایی رو Capture کرده باشه که دیگه بهشون نیاز نداریم. چون Garbage Collector بر اساس Reachability تصمیم می‌گیره، تا وقتی اون مسیر برقرار باشه داده‌ها قابل جمع‌آوری نیستن. برای حل مشکل باید Lifecycle اون Callback و Referenceها رو مدیریت کنیم.

**Example** در WebSocket برای هر Client یک Listener روی EventEmitter مشترک ثبت می‌کنم. اگر موقع Disconnect حذفش نکنم، خود Listener ممکنه Socket و داده‌های Session رو زنده نگه داره. با همون Function Reference حذفش می‌کنم.

```js
function register(bus, socket) {
  const listener = data => socket.send(data);
  bus.on('message', listener);
  socket.once('close', () => bus.off('message', listener));
}
```

**Follow-up** Lexical Scope، Captured Variables، Garbage Collector، Retaining Path، listenerCount و تفاوت Closure معمولی با Memory Leak.

### 1668. What are the differences between Promise.all, allSettled, race and any?

تفاوت Promise.all، Promise.allSettled، Promise.race و Promise.any چیست؟

انتخاب این چهار متد به قرارداد کاری ما بستگی داره. Promise.all وقتی مناسبه که نتیجه همه عملیات‌ها رو لازم داریم و با اولین Rejection خروجی Reject می‌شه. allSettled منتظر نتیجه همه می‌مونه و برای هر مورد status و value یا reason می‌ده. race با اولین Promise که Settle بشه نتیجه می‌ده، چه موفق چه ناموفق. any اولین Fulfillment رو برمی‌گردونه و اگر همه Fail بشن با AggregateError رد می‌شه. هیچ‌کدوم به‌خودی‌خود عملیات‌های باقی‌مونده رو Cancel نمی‌کنن یا محدودیت Concurrency نمی‌ذارن.

**Example** در Checkout برای دریافت همزمان قیمت و موجودی از all استفاده می‌کنم، چون هردو لازمن. در داشبورد سفارش‌ها و اعلان‌ها مستقلن، پس allSettled اجازه می‌ده بخش سالم نمایش داده بشه. برای Timeout واقعی درخواست از AbortSignal کمک می‌گیرم.

```js
async function loadDashboard(getOrders, getAlerts) {
  const [orders, alerts] = await Promise.allSettled([getOrders(), getAlerts()]);
  return { orders, alerts };
}
```

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب نتایج، AbortController، Bounded Concurrency و اثر جانبی درخواست‌های باقی‌مونده.

### 1669. What is the difference between Shallow Copy and Deep Copy?

تفاوت Shallow Copy و Deep Copy چیست؟

Shallow Copy یک Container جدید می‌سازه اما مقادیر Reference در سطح اول رو همون‌طور منتقل می‌کنه. به همین دلیل اگر Property داخلی از نوع Object یا Array باشه، تغییر اون می‌تونه روی Object اصلی هم اثر بذاره. Deep Copy ساختار داخلی رو هم کپی می‌کنه تا وابستگی به Objectهای Nested اصلی از بین بره. برای داده‌های سازگار با Structured Clone Algorithm می‌تونم از structuredClone استفاده کنم. این API از Map، Date و Circular Reference پشتیبانی می‌کنه ولی برای Functionها یا حفظ Prototype سفارشی Class انتخاب مناسبی نیست. برای تغییر یک بخش از State، معمولاً Structural Sharing هزینه کمتری داره.

**Example** در سیستم سفارش، اگر برای پیش‌نمایش آدرس ارسال فقط Order رو Spread کنم، تغییر city آدرس اصلی رو هم عوض می‌کنه. برای تغییر محدود، خود address رو هم Copy می‌گیرم یا برای ساختار داده ساده از structuredClone استفاده می‌کنم.

```js
const order = { id: 1, address: { city: 'Tehran' } };
const shallow = { ...order };
shallow.address.city = 'Shiraz'; // order.address.city changes
const deep = structuredClone(order);
deep.address.city = 'Tabriz'; // does not change order
```

**Follow-up** Spread، Object.assign، Circular Reference، JSON serialization، Structured Clone Algorithm و Structural Sharing.

### 1670. What are the differences between var, let and const, and what is TDZ?

تفاوت var، let و const چیست و Temporal Dead Zone یا TDZ چه مفهومی دارد؟

var دارای Function Scope هست و Binding اون در شروع Scope با undefined مقداردهی می‌شه. var رو در همون Function می‌شه دوباره Declare کرد، اما ساخت Binding هم‌نام با let یا const در همون Block خطاست. let و const از ورود به Block تا رسیدن اجرا به Declaration در Temporal Dead Zone قرار دارن و در این بازه دسترسی به Binding باعث ReferenceError می‌شه. let اجازه Reassign داره، const بعد از Initialization اجازه Reassign نمی‌ده، ولی Propertyهای Object هنوز قابل Mutation هستن. برای Binding ثابت const و برای شمارنده یا State متغیر let انتخاب می‌کنم.

**Example** در ثبت Callback برای شناسایی Batchهای پردازش، var یک Binding مشترک در Function ایجاد می‌کنه و همه Callbackها ممکنه آخرین Index رو ببینن. let در هر Iteration یک Binding جدا می‌سازه.

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0 1 2
```

**Follow-up** Hoisting، Lexical Environment، TDZ و typeof، Closure در Loop، تفاوت Binding و Object Mutation.

### 1671. How is this determined in JavaScript and how do Arrow Functions differ?

مقدار this در JavaScript چگونه تعیین می‌شود و Arrow Function چه تفاوتی دارد؟

در Function معمولی، مقدار this به Call Site بستگی داره. اگر متد رو به شکل service.run() اجرا کنم، Receiver همون service هست، اما اگر متد رو جدا کنم و به‌صورت مستقل صدا بزنم، در Strict Mode مقدار this می‌تونه undefined باشه. Arrow Function Binding مستقل برای this نداره و مقدارش رو از Lexical Scope بیرونی می‌گیره. به همین دلیل call، apply یا bind نمی‌تونن this اون رو تغییر بدن. تفاوت دیگه اینه که Arrow Function قابل استفاده به‌عنوان Constructor نیست و arguments مستقل هم نداره.

**Example** اگر متد یک Service رو به Callback یک Job Scheduler بدم، ممکنه this.repo از دست بره. به‌جای ریختن منطق در Scheduler، از Wrapper یا bind استفاده می‌کنم تا Context درست حفظ بشه.

```js
const service = {
  prefix: 'order',
  format(id) { return `${this.prefix}:${id}`; }
};
const callback = service.format.bind(service);
console.log(callback(42)); // order:42
```

**Follow-up** Call Site، Strict Mode، Implicit/Explicit Binding، new Binding، Lexical this و bind در Callback.

### 1672. What is the Prototype Chain in JavaScript?

Prototype Chain در JavaScript چیست؟

هر Object معمولی در JavaScript یک Prototype داخلی داره که می‌تونه به Object دیگه یا null اشاره کنه. وقتی Property رو می‌خونم، موتور اول خود Object رو بررسی می‌کنه و اگر پیدا نشه، در Prototype Chain به سمت بالا حرکت می‌کنه. اگر تا null هم پیدا نشه معمولاً undefined برمی‌گرده. Classهای JavaScript هم از همین مکانیزم برای Inheritance و اشتراک Methodها استفاده می‌کنن. مثلاً Method کلاس معمولاً روی Class.prototype قرار داره و بین Instanceها مشترکه، درحالی‌که Propertyهای ساخته‌شده در Constructor روی هر Instance جدا هستن.

**Example** برای Workerهای پردازش سفارش، Method مشترک execute رو روی Prototype تعریف می‌کنم. هر Instance تنظیمات خودش رو داره، ولی نیازی نیست برای هر Instance یک Function جدید برای execute ساخته بشه.

```js
class Job {
  constructor(id) { this.id = id; }
  execute() { return this.id; }
}
const job = new Job(12);
console.log(Object.hasOwn(job, 'execute')); // false
console.log(Object.getPrototypeOf(job) === Job.prototype); // true
```

**Follow-up** [[Prototype]]، prototype روی Constructor، Object.create، Object.hasOwn، in، Shadowing و Prototype Pollution.

### 1673. How does async/await work with Promises?

async/await چگونه کار می‌کند و چه تفاوتی با Promise دارد؟

async/await یک Syntax روی Promiseهاست که جریان کد Asynchronous رو قابل خواندن‌تر می‌کنه. Function علامت‌گذاری‌شده با async همیشه Promise برمی‌گردونه. وقتی به await می‌رسیم، ادامه همون Function Suspend می‌شه و کنترل به Caller برمی‌گرده. بعد از آماده شدن مقدار، ادامه Function به‌صورت Microtask اجرا می‌شه. اگر Promise رد بشه، await خطا رو در همون نقطه Throw می‌کنه و می‌شه با try/catch مدیریتش کرد. await باعث Block شدن Main Thread نمی‌شه، ولی محاسبات Synchronous قبل یا بعدش همچنان می‌تونن Event Loop رو Block کنن.

**Example** در API پروفایل، دریافت Profile و Orders مستقلن. اگر دوتا await پشت سر هم بذارم، زمان I/Oها جمع می‌شه. هر دو درخواست رو با هم شروع می‌کنم تا Latency کم‌تر بشه و برای تعداد زیاد درخواست هم Concurrency Limit در نظر می‌گیرم.

```js
async function loadUser(userId, profileService, orderService) {
  const [profile, orders] = await Promise.all([
    profileService.get(userId), orderService.list(userId)
  ]);
  return { profile, orders };
}
```

**Follow-up** Promise Resolution، Microtasks، Error Propagation، Sequential vs Concurrent، await در Loop و return await داخل try/catch.

### 1674. How does the Garbage Collector reclaim memory, and when does it retain objects?

Garbage Collector چگونه حافظه را آزاد می‌کند و چه زمانی نمی‌تواند یک Object را حذف کند؟

Garbage Collector در JavaScript حافظه رو بر اساس Reachability مدیریت می‌کنه. موتور از GC Rootهایی مثل Stack فعال، Global و Referenceهای زنده Runtime شروع می‌کنه و Objectهای قابل دسترسی رو Mark می‌کنه. Objectهایی که دیگه از این مسیرها قابل دسترسی نیستن می‌تونن جمع‌آوری بشن. V8 از تکنیک‌هایی مثل Generational GC هم استفاده می‌کنه، چون بیشتر Objectهای کوتاه‌عمر زود از بین می‌رن. اگر Object از نظر منطق برنامه بلااستفاده باشه ولی هنوز داخل Cache، Listener یا Closure طولانی‌عمر نگه داشته بشه، Garbage Collector نمی‌تونه اون رو جمع‌آوری کنه. حتی Circular Reference بدون مسیر از GC Root قابل جمع‌آوریه.

**Example** اگر در یک Singleton Service نتیجه همه درخواست‌ها رو بدون TTL یا ظرفیت در Map نگه دارم، حافظه به‌مرور بالا می‌ره. Cache رو محدود می‌کنم، روند heapUsed بعد از GC رو زیر بار ثابت بررسی می‌کنم و با Heap Snapshot دنبال Retaining Path می‌گردم.

```js
const cache = new Map();
function remember(id, data) {
  cache.set(id, data);
  if (cache.size > 1000) cache.delete(cache.keys().next().value);
}
// Evicted objects can be collected if no other references exist.
```

**Follow-up** Mark-and-Sweep، Young/Old Generation، Strong Reference، WeakMap، RSS در برابر heapUsed و GC Pause.

### 1675. How can JavaScript handle concurrent I/O despite being single-threaded?

با وجود Single-thread بودن JavaScript، چطور عملیات I/O هم‌زمان انجام می‌شوند؟

در Node.js اجرای JavaScript برای هر Event Loop معمولاً روی یک Thread انجام می‌شه، اما تمام کار Runtime محدود به اون Thread نیست. Network I/O معمولاً با امکانات Non-blocking سیستم‌عامل مدیریت می‌شه. عملیات‌هایی مثل Async File System، بعضی DNSها مثل dns.lookup، Crypto و Zlib از libuv Thread Pool استفاده می‌کنن. بعد از آماده شدن نتیجه، Callback مربوطه روی Event Loop اجرا می‌شه. این تقسیم مسئولیت باعث می‌شه تعداد زیادی Request منتظر I/O باشن بدون اینکه برای هر Request یک Thread جدا لازم داشته باشیم. برای CPU-bound JavaScript سنگین باید از Worker Thread یا Process جدا استفاده کنم.

**Example** وقتی API در انتظار پاسخ PostgreSQL هست، Event Loop می‌تونه درخواست دیگه‌ای رو پردازش کنه. ولی اگر داخل Handler یک Loop سنگین برای محاسبه گزارش بذارم، پاسخ همه اون درخواست‌ها معطل می‌شه. محاسبه رو به Worker Pool با ظرفیت محدود می‌سپارم و Event Loop Lag رو اندازه می‌گیرم.

```js
const fs = require('node:fs');
console.log('start');
fs.readFile(__filename, (error, data) => {
  if (error) return console.error(error);
  console.log('read', data.length);
});
console.log('end');
```

**Follow-up** Concurrency vs Parallelism، libuv Thread Pool، UV_THREADPOOL_SIZE، Reactor Pattern، Worker Threads و Event Loop Lag.

## Additional 20

### 1676. What is the difference between == and === in JavaScript?

تفاوت == و === در JavaScript چیست؟

=== از Strict Equality استفاده می‌کنه و بین Typeهای متفاوت تبدیل ضمنی انجام نمی‌ده. مثلاً عدد 5 و String با محتوای 5 برابر نیستن. == از قواعد Abstract Equality و Type Coercion استفاده می‌کنه. این قواعد همیشه به یک تبدیل ساده و مشترک محدود نیستن. برای Backend معمولاً === رو انتخاب می‌کنم تا رفتار شرط‌ها پیش‌بینی‌پذیر باشه. اگر داده از Query String یا API اومده، اول Validation و تبدیل Type رو صریح انجام می‌دم. برای Objectها هر دو مقایسه بر اساس Identity هستن، نه برابری محتوای Propertyها.

**Example** شناسه ارسال‌شده از Query String به شکل '42' دریافت می‌شه ولی شناسه دیتابیس number هست. در DTO اون رو تبدیل و اعتبارسنجی می‌کنم و بعد با === بررسی می‌کنم.

```js
console.log(5 == '5', 5 === '5'); // true false
console.log(null == undefined, null === undefined); // true false
console.log({ id: 1 } === { id: 1 }); // false
```

**Follow-up** Type Coercion، Object.is، NaN، -0، SameValueZero و کاربرد آگاهانه value == null.

### 1677. How do null, undefined and NaN differ?

تفاوت null، undefined و NaN چیست؟

undefined معمولاً یعنی Binding هنوز مقدار نگرفته یا Property موردنظر وجود نداره. null یک مقدار صریحه که برای نشان دادن نبود مقدار یا پاک شدن یک رابطه استفاده می‌کنیم. NaN یک مقدار ویژه از نوع number هست که نتیجه محاسبه یا تبدیل عددی نامعتبر رو نشون می‌ده. حتی NaN === NaN هم false می‌شه و برای تشخیصش Number.isNaN رو استفاده می‌کنم، چون Type Coercion انجام نمی‌ده. در طراحی API باید قرارداد null و undefined مشخص باشه، به‌خصوص در PATCH که نبود فیلد با درخواست پاک کردن اون فرق داره.

**Example** در PATCH پروفایل، اگر nickname ارسال نشده باشه مقدار قبلی رو حفظ می‌کنم ولی nickname: null می‌تونه درخواست پاک کردن لقب باشه. ورودی age رو هم تبدیل و با Number.isFinite و محدوده معتبر بررسی می‌کنم.

```js
console.log(typeof undefined, typeof null, typeof NaN); // undefined object number
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN('oops')); // false
```

**Follow-up** Nullish Coalescing، Optional Chaining، JSON.stringify، strictNullChecks و Number.isFinite.

### 1678. What are the differences between Map and WeakMap?

تفاوت Map و WeakMap چیست؟

Map یک Collection از Key و Value هست و Key می‌تونه از هر Type باشه. Map نسبت به Keyها Strong Reference نگه می‌داره و قابلیت Iterate شدن، size و حذف صریح داره. WeakMap برای اطلاعاتی مناسبه که Lifecycle اون‌ها به یک Object وابسته‌ست. Key باید Object یا در Runtimeهای جدید Non-registered Symbol باشه و صرفاً قرار داشتن در WeakMap مانع Garbage Collection اون Key نمی‌شه. WeakMap به همین دلیل size و پیمایش Keyها رو نداره، چون نمی‌خوایم نتیجه اجرای برنامه به زمان غیرقابل پیش‌بینی GC وابسته بشه.

**Example** اگر برای هر Request Object یک Metadata موقت ثبت کنم، WeakMap اجازه می‌ده وقتی Request از Scope خارج شد و Reference زنده‌ای باقی نموند، داده وابسته هم قابل جمع‌آوری بشه. برای Cache سفارش با Key عددی از Map همراه با سیاست TTL یا LRU استفاده می‌کنم.

```js
const metadata = new WeakMap();
let req = { id: 'r-1' };
metadata.set(req, { startedAt: Date.now() });
req = null; // eligible for GC if no other reference exists
```

**Follow-up** Strong/Weak Reference، Ephemeron، WeakSet، Non-registered Symbol و تفاوت WeakMap با Cache دارای TTL.

### 1679. What is the difference between Set and Array?

تفاوت Set و Array چیست؟

Array برای یک Sequence از داده‌ها مناسبه، می‌تونه مقدار تکراری داشته باشه و با Index به اعضاش دسترسی داریم. Set برای نگه‌داری مقدارهای Unique و Membership Test طراحی شده و ترتیب درج رو حفظ می‌کنه. Set.has معمولاً از جست‌وجوی خطی Array.includes سریع‌تره، مخصوصاً وقتی بررسی عضویت زیاد داریم. برابری Set بر اساس SameValueZero هست، پس دو Object با محتوای مشابه ولی Identity جدا، دو عضو مستقل محسوب می‌شن. انتخاب به نوع کاری که روی داده انجام می‌دم بستگی داره.

**Example** برای جلوگیری از ارسال چند اعلان تکراری در یک Batch، شناسه Userها رو با Set یکتا می‌کنم. Deduplication بین چند Pod یا Retry یک Job رو باید با شناسه Idempotency و ذخیره مشترک مدیریت کنم.

```js
const ids = [2, 3, 2, 4];
const uniqueIds = [...new Set(ids)]; // [2, 3, 4]
console.log(new Set([{ id: 2 }, { id: 2 }]).size); // 2
```

**Follow-up** SameValueZero، Set.has، Array.includes، Deduplication با Key و حافظه مصرفی Collectionها.

### 1680. What are the differences between call, apply and bind?

تفاوت call، apply و bind در JavaScript چیست؟

هر سه روی Function معمولی برای کنترل this استفاده می‌شن. call و apply همون لحظه Function رو Invoke می‌کنن. call آرگومان‌ها رو جداگانه می‌گیره و apply اون‌ها رو به شکل Array یا Array-like دریافت می‌کنه. bind یک Function جدید برمی‌گردونه که this و در صورت نیاز چند آرگومان اون از قبل مشخص شدن. این مورد برای حفظ Receiver در Callback یا Partial Application کاربرد داره. وقتی Function از نوع Arrow باشه، مقدار this از Lexical Scope میاد و این سه متد نمی‌تونن اون رو Override کنن.

**Example** در یک Logger می‌خوام متد format رو به یک Queue Processor بدم. با bind، Context و Prefix رو یک بار تنظیم می‌کنم و تنها message موقع اجرای Job وارد می‌شه.

```js
function format(prefix, message) { return `${this.service} ${prefix} ${message}`; }
const ctx = { service: 'Orders' };
console.log(format.call(ctx, 'WARN', 'retry'));
console.log(format.apply(ctx, ['WARN', 'retry']));
const warn = format.bind(ctx, 'WARN');
console.log(warn('retry'));
```

**Follow-up** Explicit Binding، Partial Application، Function Identity در removeListener و Reflect.apply.

### 1681. How do Synchronous and Asynchronous execution differ?

تفاوت Synchronous و Asynchronous چیست؟

در اجرای Synchronous، Caller منتظر می‌مونه Function تمام بشه و بعد دستور بعدی رو اجرا می‌کنه. در مدل Asynchronous، نتیجه ممکنه بعداً آماده بشه و Caller در این فاصله کار دیگه‌ای انجام بده. در JavaScript نتیجه معمولاً با Callback یا Promise دریافت می‌شه. Asynchronous بودن به‌تنهایی نشون نمی‌ده کار روی چند Thread اجرا می‌شه، یا اینکه کد هیچ‌وقت Block نمی‌کنه. اگر یک تابع async خودش محاسبه سنگین داشته باشه، اون بخش کد هنوز روی Thread اجراکننده Event Loop اجرا می‌شه.

**Example** خواندن فایل با fs.readFileSync داخل HTTP Handler باعث می‌شه بقیه Requestها هم معطل بشن. با fs.promises.readFile و await می‌تونم فقط ادامه همون Handler رو منتظر نگه دارم تا Event Loop به سایر درخواست‌ها رسیدگی کنه.

```js
console.log('start');
setTimeout(() => console.log('timer'), 0);
console.log('end'); // start, end, timer
```

**Follow-up** Blocking vs Non-blocking، Concurrency vs Parallelism، Event Loop و CPU-bound vs I/O-bound.

### 1682. How do forEach, map and filter differ?

تفاوت forEach، map و filter چیست؟

forEach برای انجام Side Effect روی اعضای Array مناسبه و نتیجه Callbackها رو جمع نمی‌کنه. map برای Transformation استفاده می‌شه و یک Array جدید با طول مشابه ورودی می‌سازه. filter یک Array جدید شامل اعضایی می‌سازه که Predicate اون‌ها Truthy باشه. هیچ‌کدوم Objectهای داخل Array رو Deep Copy نمی‌کنن. نکته مهم سمت Backend اینه که forEach منتظر Promise برگشتی از Callback async نمی‌مونه و map با Callback async یک Array از Promiseها می‌ده. بنابراین برای انتظار ترتیبی از for...of همراه await و برای اجرای همزمان محدود از Worker Pool یا Promise.all استفاده می‌کنم.

**Example** برای آماده کردن Response سفارش، اول موارد فعال رو filter می‌کنم و بعد فقط فیلدهای DTO رو map می‌کنم. اگر برای هر سفارش لازم باشه I/O انجام بدم باید رفتار Await و Concurrency رو جدا مدیریت کنم.

```js
const orders = [{id: 1, active: true}, {id: 2, active: false}];
const dto = orders.filter(order => order.active).map(({id}) => ({id}));
orders.forEach(order => console.log(order.id));
```

**Follow-up** Side Effect، reduce، find، Sparse Array، async map و forEach(async) در مقابل for...of.

### 1683. What is the difference between Object.freeze and Object.seal?

تفاوت Object.freeze و Object.seal چیست؟

Object.seal باعث می‌شه Object قابل Extend نباشه و Propertyهای موجود Non-configurable بشن. بنابراین نمی‌تونم Property اضافه یا حذف کنم، ولی اگر یک Data Property هنوز Writable باشه می‌تونم مقدارش رو تغییر بدم. Object.freeze علاوه بر این‌ها Data Propertyهای موجود رو Non-writable می‌کنه. هر دو Shallow هستن و به‌صورت خودکار Objectهای Nested رو محدود نمی‌کنن. همچنین Accessor Setter یا Internal Slotهایی مثل Map به این شکل الزاماً Immutable نمی‌شن. برای Config ساده و ثابت freeze مناسبه، ولی برای تضمین Immutability عمیق باید ساختار داده رو هم بررسی کنم.

**Example** تنظیمات Worker رو Freeze می‌کنم تا مقدار مستقیم concurrency تغییر نکنه، اما اگر تنظیمات Nested داشته باشه باید اون Object داخلی رو هم جدا مدیریت کنم.

```js
const config = Object.freeze({ concurrency: 5, retry: { max: 3 } });
config.retry.max = 4; // nested object can still change
const state = Object.seal({ count: 0 });
state.count++; // allowed
```

**Follow-up** Object.preventExtensions، Property Descriptor، writable، configurable، Shallow Freeze و Strict Mode.

### 1684. What is a Symbol and how does it differ from a String property key?

Symbol چیست و چه تفاوتی با String به‌عنوان Object Key دارد؟

Symbol یک Primitive Type هست که برای تولید Identity مستقل کاربرد داره. هر بار Symbol('name') یک مقدار متفاوت می‌سازه، حتی اگر Description یکی باشه. Object Property Key می‌تونه String یا Symbol باشه. Symbol برای جلوگیری از Key Collision مناسبه و در Object.keys یا for...in نمایش داده نمی‌شه، ولی Reflect.ownKeys و Object.getOwnPropertySymbols می‌تونن اون رو ببینن. Symbol.for برعکس Symbol معمولی از Registry مشترک استفاده می‌کنه و برای یک Key مشخص همون Symbol رو می‌ده. Symbol برای قراردادی مثل Symbol.iterator و شناسه Dependency Injection هم کاربردیه.

**Example** در NestJS برای دو Provider با قراردادهای مشابه از Symbol Token استفاده می‌کنم تا اسم String یکسان به Provider دیگری اشاره نکنه. Symbol تعریف‌شده رو Export می‌کنم و همه Moduleها همون Identity رو Import می‌کنن.

```js
const PAYMENT_GATEWAY = Symbol('gateway');
const LOG_GATEWAY = Symbol('gateway');
console.log(PAYMENT_GATEWAY === LOG_GATEWAY); // false
console.log(Symbol.for('gateway') === Symbol.for('gateway')); // true
```

**Follow-up** Symbol.for، Symbol.keyFor، Symbol.iterator، Reflect.ownKeys، Serialization و Identity در Provider Token.

### 1685. What is Immutability and why is it useful in backend applications?

Immutability چیست و چرا در پروژه‌های Backend اهمیت دارد؟

Immutability یعنی State یک مقدار بعد از ساخته شدن مستقیماً تغییر نکنه و برای نمایش تغییر، مقدار یا ساختار جدید بسازیم. این رویکرد Side Effectهای ناخواسته رو کم می‌کنه و مقایسه تغییرات و تست Domain Logic رو راحت‌تر می‌کنه. برای Objectهای Nested باید بخش‌هایی که تغییر می‌کنن جداگانه Copy بشن؛ Spread ساده فقط Shallow Copy هست. Immutability همیشه به معنی Deep Copy کل ساختار نیست. با Structural Sharing می‌تونم بخش‌های تغییر نکرده رو مشترک نگه دارم و هزینه Allocation رو کنترل کنم.

**Example** در Order Domain برای تغییر وضعیت، یک Snapshot جدید از سفارش با status جدید می‌سازم. Snapshot قبلی برای Audit یا مقایسه تغییرات موجود می‌مونه. اگر چند Request همزمان Order رو تغییر بدن همچنان به Optimistic Lock یا Transaction نیاز دارم.

```js
const order = { id: 3, status: 'pending', items: [10, 20] };
const paid = { ...order, status: 'paid' };
console.log(order.status, paid.status); // pending paid
```

**Follow-up** Pure Function، Structural Sharing، Object.freeze، Mutation، Optimistic Concurrency و تفاوت Immutability با const.

### 1686. How does Object.create differ from the new operator?

تفاوت Object.create و استفاده از new چیست؟

Object.create یک Object با Prototype مشخص می‌سازه و به شکل اختیاری Property Descriptor هم دریافت می‌کنه. اون Prototype می‌تونه Object دلخواه یا null باشه. new علاوه بر ساخت Instance و اتصال Prototype، Constructor رو اجرا می‌کنه تا Initialization انجام بشه. در Constructor Function معمولی اگر به‌صراحت یک Object برگردونم، همون Object می‌تونه نتیجه new باشه. وقتی مدل Data یا Service نیاز به Initialization و Invariant داره از Class یا Factory استفاده می‌کنم و برای کنترل مستقیم Prototype یا ساخت Dictionary بدون Prototype از Object.create کمک می‌گیرم.

**Example** در یک Job، new Job(id) باعث اجرای Constructor و تنظیم id می‌شه. Object.create(Job.prototype) فقط Prototype رو وصل می‌کنه و id بدون Initialization می‌مونه.

```js
class Job { constructor(id) { this.id = id; } }
const a = new Job(10);
const b = Object.create(Job.prototype);
console.log(a.id, b.id); // 10 undefined
```

**Follow-up** Constructor، new.target، Prototype Chain، Object.create(null)، instanceof و Property Descriptor.

### 1687. What is the difference between for...in and for...of?

تفاوت for...in و for...of چیست؟

for...in روی String Keyهای Enumerable یک Object پیمایش می‌کنه و Propertyهای Enumerable ارث‌رسیده از Prototype رو هم می‌تونه ببینه. for...of از Iterator Protocol استفاده می‌کنه و مقدارهای یک Iterable مثل Array، Map، Set یا String رو به ترتیب Iterator می‌گیره. Object معمولی به شکل پیش‌فرض Iterable نیست. اگر هدف فقط Propertyهای متعلق به خود Object باشه، معمولاً Object.keys یا Object.entries رو استفاده می‌کنم. وقتی لازم باشه داخل Loop منتظر I/O بمونم، for...of همراه await رفتار ترتیبی قابل پیش‌بینی داره.

**Example** در تبدیل یک جدول تنظیمات، Object.entries رو استفاده می‌کنم تا Property ارث‌رسیده ناخواسته وارد پردازش نشه. برای پردازش ترتیبی Itemهای سفارش از for...of استفاده می‌کنم.

```js
const options = Object.create({ inherited: true });
options.limit = 20;
for (const key in options) console.log(key); // limit, inherited
for (const [key, value] of Object.entries(options)) console.log(key, value);
```

**Follow-up** Enumerable، Object.hasOwn، Iterator Protocol، Symbol.iterator و for await...of.

### 1688. What is the difference between Debounce and Throttle?

تفاوت Debounce و Throttle چیست؟

Debounce و Throttle برای کنترل تعداد اجرای یک Function در برابر جریان Eventها استفاده می‌شن. Debounce در حالت Trailing صبر می‌کنه تا برای یک بازه مشخص Event جدیدی نرسه و بعد Function رو اجرا می‌کنه. Throttle اجازه می‌ده Function در طول جریان Eventها با Rate محدود اجرا بشه. انتخاب Leading یا Trailing تعیین می‌کنه شروع یا آخر یک بازه چطور مدیریت بشه. هر دو در یک Process می‌تونن مفید باشن، ولی در سیستم چند Pod برای محدود کردن نرخ سراسری باید از Shared State یا Rate Limiter توزیع‌شده استفاده کنم.

**Example** برای یک WebSocket Dashboard که چندین به‌روزرسانی موجودی در ثانیه می‌گیره، Throttle می‌ذارم تا ارسال Snapshot مثلاً هر ۲۵۰ میلی‌ثانیه انجام بشه. برای ذخیره آخرین تغییر تنظیمات بعد از توقف ویرایش، Trailing Debounce مناسبه.

```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
function throttle(fn, delay) {
  let lastRun = -Infinity;
  return function (...args) {
    const now = performance.now();
    if (now - lastRun < delay) return;
    lastRun = now;
    fn.apply(this, args); // leading-only throttle
  };
}
```

**Follow-up** Leading/Trailing، Max Wait، clearTimeout، Cleanup، Token Bucket و تفاوت با Bounded Concurrency.

### 1689. What is Currying in JavaScript?

Currying چیست و چه کاربردی دارد؟

Currying یعنی تبدیل Function چندآرگومانی به زنجیره‌ای از Functionهای تک‌آرگومانی، به‌طوری که هر مرحله بخشی از ورودی رو دریافت کنه. Function داخلی به کمک Closure مقادیر قبلی رو نگه می‌داره. از این الگو برای Composition و ساخت Functionهای تخصصی‌تر با تنظیمات از پیش مشخص استفاده می‌کنم. Partial Application مفهوم نزدیکیه که در اون چند آرگومان یک Function رو از قبل ثابت می‌کنیم، ولی الزاماً همه Functionهای زنجیره تک‌آرگومانی نیستن. برای من معیار استفاده از این تکنیک خوانایی و Reusability هست.

**Example** در سیستم محاسبه مالیات می‌تونم نرخ ثابت یک گروه کالا رو یک بار تنظیم کنم و تابع حاصل رو روی لیست مبالغ اجرا کنم. برای پول واقعی بهتره مبلغ رو با واحد کوچک پول یا Decimal دقیق و سیاست Rounding محاسبه کنم.

```js
const addFee = rate => amount => amount + Math.round(amount * rate);
const withServiceFee = addFee(0.05);
console.log([1000, 2000].map(withServiceFee)); // [1050, 2100]
```

**Follow-up** Closure، Partial Application، Higher-order Function، Function Composition و Pure Function.

### 1690. How does WeakRef differ from a normal Strong Reference?

تفاوت WeakRef و Reference معمولی چیست؟

Strong Reference می‌تونه باعث بشه Object از مسیر GC Root همچنان Reachable بمونه. WeakRef فقط یک Reference ضعیف به Target نگه می‌داره و اگر Strong Reference دیگه‌ای وجود نداشته باشه، Target می‌تونه توسط Garbage Collector جمع‌آوری بشه. با deref مقدار رو می‌گیرم که ممکنه Object یا undefined باشه. زمان GC قطعی نیست، بنابراین منطق اصلی برنامه و Lifecycle منابعی مثل Socket، File Handle و Database Connection رو به WeakRef یا FinalizationRegistry وابسته نمی‌کنم. برای این منابع Cleanup صریح لازم داریم.

**Example** در Cache اختیاری برای نتیجه Parsing یک Object بزرگ، اگر deref مقدار نده می‌تونم نتیجه رو دوباره بسازم. برای جلوگیری از رشد Keyهای خود Cache همچنان سیاست محدودیت حافظه یا TTL لازم دارم.

```js
let result = { parsed: [1, 2, 3] };
const ref = new WeakRef(result);
result = null;
// Later, deref may return the object or undefined.
console.log(ref.deref());
```

**Follow-up** Strong Reference، WeakMap، FinalizationRegistry، Non-deterministic GC، زمان اعتبار نتیجه deref و Cache Eviction.

### 1691. What is a Generator Function and how does it work?

Generator Function چیست و چگونه کار می‌کند؟

Generator Function با function* تعریف می‌شه و با فراخوانی اون یک Generator Object می‌گیریم که هم Iterator هست و هم Iterable. بدنه با اولین next شروع می‌شه و با رسیدن به yield یک مقدار می‌ده و State اجرای Function رو حفظ می‌کنه. next بعدی از همون نقطه ادامه می‌ده و نتیجه شامل value و done هست. وقتی تولید داده Lazy باشه، لازم نیست کل داده رو قبل از مصرف در حافظه بسازیم. برای دریافت Pageهای متوالی از یک API می‌تونم از Async Generator استفاده کنم که با for await...of مصرف می‌شه.

**Example** در یک Export Job، سفارش‌ها رو Page به Page از Repository می‌گیرم و به Writer می‌دم. Async Generator اجازه می‌ده تا وقتی Consumer یک Page رو مصرف نکرده، Page بعدی درخواست نشه.

```js
async function* pages(repository) {
  let cursor;
  do {
    const page = await repository.list({ cursor, limit: 100 });
    yield page.items;
    cursor = page.nextCursor;
  } while (cursor != null);
}
```

**Follow-up** yield، next، return، Iterator Protocol، Async Generator، Backpressure و Cleanup با finally.

### 1692. What is Event Delegation and why is it useful?

Event Delegation چیست و چه مزیتی دارد؟

Event Delegation در DOM یعنی به‌جای ثبت Listener جدا روی هر Element، Listener رو روی یک Ancestor مشترک ثبت و از Event Bubbling استفاده کنیم. با event.target یا closest تشخیص می‌دیم Event از کدوم بخش اومده و Action مربوطه رو اجرا می‌کنیم. به این ترتیب تعداد Listenerها کم می‌شه و Elementهایی که بعداً اضافه می‌شن هم پوشش داده می‌شن. event.currentTarget همون Elementیه که Listener روی اون ثبت شده. در Node.js، EventEmitter مثل DOM زنجیره والد و فرزند و Bubbling خودکار نداره؛ برای Routing رویداد در Backend باید Dispatcher یا Handlerهای صریح داشته باشم.

**Example** در پنل مدیریت سفارش‌ها، روی لیست سفارش یک Click Listener ثبت می‌کنم و از data-order-id برای پیدا کردن ردیف انتخاب‌شده استفاده می‌کنم. اضافه شدن سفارش جدید دیگه Listener جدید لازم نداره.

```js
const list = document.querySelector('#orders');
list.addEventListener('click', event => {
  const row = event.target instanceof Element && event.target.closest('[data-order-id]');
  if (row && list.contains(row)) console.log(row.dataset.orderId);
});
```

**Follow-up** Event Bubbling/Capturing، target vs currentTarget، stopPropagation، Shadow DOM و EventEmitter در Node.js.

### 1693. Why is AbortController different from Promise.race when cancelling an operation?

چرا AbortController با Promise.race برای Cancel کردن یک عملیات تفاوت دارد؟

Promise.race فقط مشخص می‌کنه نتیجه کدوم Promise زودتر به Caller برسه. اگر Timeout برنده بشه، عملیات اصلی ممکنه همچنان در حال اجرا باشه و Resource مصرف کنه یا Side Effect ایجاد کنه. AbortController یک AbortSignal در اختیار API می‌ذاره تا خود API در صورت پشتیبانی بتونه Cancellation رو تشخیص بده و عملیات رو متوقف کنه. Cancellation به معنی Rollback شدن کاری که Server قبلاً انجام داده نیست. بنابراین برای درخواست‌هایی مثل Payment علاوه بر Timeout و Cancellation باید Idempotency Key و قرارداد Retry هم مشخص باشه.

**Example** در سرویس پرداخت برای جلوگیری از اشغال Connection هنگام کندی سرویس بیرونی signal رو به fetch پاس می‌دم و Timer رو در finally پاک می‌کنم. برای نتیجه نامشخص پرداخت از وضعیت تراکنش یا Idempotency Key استفاده می‌کنم.

```js
async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    return await response.json();
  } finally { clearTimeout(timer); }
}
```

**Follow-up** AbortSignal.timeout، AbortError، Promise.race، Cooperative Cancellation، Timeout Budget و Idempotency.

### 1694. What are the differences between CommonJS and ES Modules in Node.js?

تفاوت CommonJS و ES Modules در Node.js چیست؟

CommonJS از require و module.exports استفاده می‌کنه و require می‌تونه در زمان اجرای کد فراخوانی بشه. ES Modules استاندارد ماژول JavaScript هست و import/export استاتیک، Live Binding و Top-level await رو پشتیبانی می‌کنه. برای Load پویا هم import() داریم. ساختار استاتیک ESM به Toolهایی مثل Bundler کمک می‌کنه Dependencyها رو تحلیل کنن و Tree Shaking انجام بدن. در Node.js انتخاب سیستم ماژول به پسوند فایل، package.json و تنظیمات پروژه بستگی داره. در تعامل CommonJS و ESM باید تفاوت Default/Named Export و پشتیبانی Runtime از بارگذاری ESM رو در نظر بگیرم.

**Example** برای پروژه جدید NestJS اگر ESM انتخاب شده، package.json و تنظیمات module/moduleResolution در TypeScript رو هماهنگ می‌کنم. یک Dependency که فقط ESM ارائه می‌ده رو در پروژه CommonJS با import() پویا می‌تونم استفاده کنم.

```js
// CommonJS (.cjs): synchronous require
const { join } = require('node:path');
console.log(join('reports', 'order.csv'));
// ESM (.mjs): import { join } from 'node:path';
// Dynamic import is also available from CommonJS.
async function loadModule() { return import('node:path'); }
```

**Follow-up** package.json type، .mjs/.cjs، Dynamic Import، Circular Dependency، Module Cache و Tree Shaking.

### 1695. How do Worker Threads and Child Processes differ in Node.js?

تفاوت Worker Threads و Child Processes در Node.js چیست؟

Worker Threads اجازه می‌ده JavaScript رو روی Threadهای دیگه داخل یک Process اجرا کنیم. هر Worker محیط V8 و Event Loop خودش رو داره و با Message Passing، انتقال ArrayBuffer یا SharedArrayBuffer ارتباط برقرار می‌کنه. Child Process یک Process مستقل با Address Space جدا داره و می‌تونه برنامه Node.js با V8 و Event Loop مستقل یا یک Executable دیگه رو اجرا کنه. برای CPU-intensive JavaScript مثل محاسبات گزارش از Worker Pool استفاده می‌کنم تا هزینه ایجاد Worker برای هر Request تکرار نشه. وقتی Isolation سطح Process یا اجرای ابزار خارجی لازمه، Child Process انتخاب مناسب‌تریه، البته با هزینه IPC و حافظه بیشتر.

**Example** برای محاسبه گزارش حجیم داخل API، Job رو به Worker Pool محدود می‌سپارم تا Thread اصلی آزاد بمونه. برای اجرای FFmpeg از spawn با آرگومان‌های مشخص و بدون Shell استفاده می‌کنم و Exit Code، Timeout و stderr رو بررسی می‌کنم.

```js
const { spawn } = require('node:child_process');
const child = spawn('ffmpeg', ['-version'], { shell: false });
child.stdout.on('data', chunk => process.stdout.write(chunk));
child.stderr.on('data', chunk => process.stderr.write(chunk));
child.on('error', console.error);
child.on('exit', code => console.log('exit', code));
```

**Follow-up** Worker Pool، IPC، Transferable، SharedArrayBuffer و Atomics، Cluster، spawn vs exec vs fork و Resource Limits.

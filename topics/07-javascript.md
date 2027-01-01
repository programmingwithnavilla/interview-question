# JavaScript and TypeScript

## 088. How do JavaScript Proxy and Reflect work? ★

Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟

> Proxy در JavaScript یک واسطه روی Object هست که عملیات‌هایی مثل خواندن، نوشتن یا فراخوانی رو با Trap کنترل می‌کنه. Target منبع اصلی داده‌ست و Handler تعیین می‌کنه کدوم عملیات تغییر رفتار داشته باشه. Reflect کمک می‌کنه عملیات پیش‌فرض رو با Receiver درست انجام بدیم و از شکستن رفتار Object جلوگیری کنیم.

**Example** روی Object تنظیمات یک Proxy می‌ذارم تا در set مقدار نامعتبر قیمت رد بشه و بقیه تغییرات با Reflect.set روی Target اعمال بشن. این مکان مناسبی برای Metadata یا مشاهده تغییراته، اما مجوز دسترسی API باید در مرز درست کنترل بشه.

```js
const item = new Proxy({price:100},{
  set(target,key,value,receiver){
    if(key==='price' && (!Number.isFinite(value) || value<0))
      throw new RangeError('invalid price')
    return Reflect.set(target,key,value,receiver)
  }
})
item.price=120 // OK
// item.price=-1 throws RangeError
```

**Follow-up** Target، Handler، get/set Trap، Reflect و Proxy invariants.

**کلیدواژه‌ها** پراکسی پروکسی proxy traps get set handler reflect جاوا اسکریپت

## 089. How do you detect and prevent memory leaks in Node.js? ★

چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟

> Memory Leak وقتی رخ می‌ده که Object دیگه موردنیاز برنامه نیست ولی هنوز از یک Reference زنده قابل دسترسیه، پس Garbage Collector نمی‌تونه اون رو آزاد کنه. برای تشخیص، یک بار کاری ثابت رو تکرار می‌کنم و روند heapUsed بعد از GC رو بررسی می‌کنم. با Heap Snapshot و Retaining Path دنبال Reference غیرضروری می‌گردم. رشد RSS همیشه به معنی نشتی JS Heap نیست.

**Example** در WebSocket، اگر برای هر Client یک Listener روی EventEmitter مشترک ثبت کنم ولی هنگام Disconnect حذفش نکنم، Listener می‌تونه Socket و داده‌های وابسته رو زنده نگه داره. در handleDisconnect با همون Reference از off استفاده و تعداد Listenerها رو پس از تکرار اتصال بررسی می‌کنم.

```js
function attach(socket,bus){
  const send = data => socket.emit('update',data)
  bus.on('update',send)
  socket.once('disconnect',()=>bus.off('update',send))
}
```

**Follow-up** heapUsed، RSS، external و arrayBuffers، Heap Snapshot و هزینه گرفتن Snapshot در Production.

**کلیدواژه‌ها** نشت حافظه مموری لیک memory leak heap snapshot garbage collection gc listener closure timer

## 090. How do TypeScript generics preserve type information? ★

Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟

> Generic در TypeScript اجازه می‌ده رابطه Type ورودی و خروجی رو بدون از دست دادن Type Safety بیان کنیم. برخلاف any، Compiler می‌تونه نوع واقعی رو Infer کنه و با Constraintهایی مثل extends بررسی کنه Type ورودی قابلیت لازم رو داره. Generic در Runtime به‌تنهایی Validation داده ایجاد نمی‌کنه.

**Example** یک تابع getProperty<T, K extends keyof T> تعریف می‌کنم که Object و نام فیلد رو بگیره و مقدار از نوع T[K] رو برگردونه. اگر User فقط id و name داشته باشه، ارسال کلید amount در زمان Compile خطاست.

```ts
function pickField<T, K extends keyof T>(obj:T,key:K):T[K]{
  return obj[key]
}
const order = {id:42,status:'paid'}
const id = pickField(order,'id') // number
// pickField(order,'amount') // compile error
```

**Follow-up** Generic Constraint، keyof، Type Inference، Type Erasure و Runtime Validation.

**کلیدواژه‌ها** جنریک ژنریک generics type parameter constraint keyof extends تایپ اسکریپت

## 091. In what order do synchronous code, promises and timers run?

ترتیب Promise و setTimeout و کد هم‌زمان چیست؟

> وقتی کد روی Main Thread اجرا می‌شه، اول تمام دستورهای Synchronous روی Call Stack تموم می‌شن. بعد Runtime، Microtaskهای آماده مثل Promise.then رو پردازش می‌کنه و بعد وارد اجرای Timerها و Callbackهای I/O می‌شه. Delay صفر به معنی زمان اجرای قطعی نیست. یک Microtask Chain طولانی حتی می‌تونه رسیدگی به I/O رو عقب بندازه.

**Example** خروجی مثال زیر A، D، C، B هست. Promise.then جلوتر از Timer اجرا می‌شه. ترتیب setImmediate و setTimeout خارج از یک Context مشخص تضمین عمومی نداره.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**Follow-up** Microtask Queue، process.nextTick، libuv phases، Event Loop Lag.

**کلیدواژه‌ها** event loop microtask macrotask ایونت لوپ صف nextTick setImmediate async await

## 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

> Promise.all زمانی مناسبه که همه نتیجه‌ها لازم باشن و با اولین Rejection نتیجه کلی Reject می‌شه. allSettled نتیجه تک‌تک عملیات‌ها رو بعد از Settle شدن همه برمی‌گردونه. race اولین نتیجه موفق یا خطا و any اولین نتیجه موفق رو می‌ده. any در صورت شکست همه با AggregateError رد می‌شه. این متدها عملیات باقی‌مونده رو خودکار Cancel نمی‌کنن.

**Example** در داشبورد برای Profile و Orders مستقل از allSettled استفاده می‌کنم تا خطای یکی مانع نمایش بقیه نشه. برای Timeout درخواست از AbortController و برای تعداد زیاد عملیات از Concurrency Limit استفاده می‌کنم.

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب خروجی، Cancellation و Bounded Concurrency.

**کلیدواژه‌ها** parallel concurrent promise rejection abortcontroller موازی پرامیس

## 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

> Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی اگر Function بیرونی دیگه اجرا نشه. برای State خصوصی یا Callback مفیده. وقتی Closure رو در Listener یا Cache طولانی‌عمر نگه دارم، Referenceهای Captureشده هم ممکنه زنده بمونن و Memory Leak ایجاد کنن.

**Example** هر بار اجرای counter یک Binding مستقل می‌سازه. در یک EventEmitter مشترک Listenerهای وابسته به Socket رو هنگام Disconnect حذف می‌کنم تا Closureهای بلااستفاده نگه داشته نشن.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**Follow-up** Lexical Environment، Reachability، Garbage Collector و Retaining Path.

**کلیدواژه‌ها** کلوژر lexical scope var let بستار

## 094. How does this differ in arrow functions and regular functions?

تفاوت this در تابع معمولی و arrow چیست؟

> در Function معمولی مقدار this رو Call Site تعیین می‌کنه. وقتی Method رو از Object جدا می‌کنیم، Receiver ممکنه از دست بره. Arrow Function this رو از Lexical Scope بیرونی می‌گیره و call یا bind نمی‌تونه اون رو تغییر بده. Arrow Function همچنین Constructor نداره.

**Example** اگر service.run رو مستقیم به Queue Processor بدم، دسترسی به this.repository ممکنه خطا بده. از Wrapper مثل job => service.run(job) یا run.bind(service) استفاده می‌کنم.

**Follow-up** Call Site، Strict Mode، Explicit Binding، Lexical this و Function Identity.

**کلیدواژه‌ها** bind call apply lexical this فلش

## 095. How do shallow and deep copies differ?

فرق کپی سطحی و عمیق چیست؟

> Shallow Copy یک Object جدید می‌سازه اما Reference مربوط به Propertyهای Nested همچنان مشترکه. Deep Copy ساختار داخلی رو هم مستقل می‌کنه. structuredClone برای نوع‌های قابل Clone مثل Date و Map و Cycle مناسبه، ولی Function و Prototype سفارشی Class رو به همون شکل حفظ نمی‌کنه.

**Example** در تغییر آدرس Order، Spread کردن Order کافی نیست. برای اصلاح city، Order و address رو جدا Spread می‌کنم تا نسخه اصلی Mutation نشه.

**Follow-up** Reference Identity، Structured Clone Algorithm، JSON serialization و Structural Sharing.

**کلیدواژه‌ها** spread shallow deep clone structuredClone reference کپی آبجکت

## 096. How do unknown, any and never differ in TypeScript?

فرق unknown و any و never چیست؟

> any عملاً بررسی Type رو برای اون مقدار کنار می‌ذاره. unknown یعنی Type فعلاً معلوم نیست و قبل از استفاده باید با Narrowing یا Validation مشخصش کنم. never مجموعه مقادیریه که هیچ عضو ممکن نداره و برای مسیرهای غیرقابل‌دسترسی یا Exhaustiveness استفاده می‌شه.

**Example** پاسخ سرویس بیرونی رو unknown می‌گیرم و Zod یا DTO Validation انجام می‌دم. برای switch روی وضعیت Order از never استفاده می‌کنم تا اضافه شدن وضعیت جدید بدون Handler خطای Compile بده.

**Follow-up** Type Guard، Exhaustive Check، Type Assertion و Runtime Validation.

**کلیدواژه‌ها** type guard narrowing exhaustive union نوع ناشناخته

## 097. When do you use interfaces, type aliases and utility types?

فرق interface و type و Utility Type چیست؟

> Interface و type alias هر دو می‌تونن Contract ساختاری تعریف کنن. Interface قابلیت Declaration Merging داره و برای Object Contract مناسبه. type alias علاوه بر Object می‌تونه Union، Tuple و Type Transformation تعریف کنه. Utility Typeها مثل Pick و Partial از Type موجود Type جدید می‌سازن و تکرار Contract رو کم می‌کنن.

**Example** برای UpdateProfile فقط name و photo رو از User انتخاب می‌کنم و با Partial اختیاری‌شون می‌کنم. role و id از Contract آپدیت کنار می‌مونن و ورودی هم باید در Runtime اعتبارسنجی بشه.

```ts
type User = {id:number; name:string; photo:string; role:string}
type UpdateProfile = Partial<Pick<User,'name' | 'photo'>>
```

**Follow-up** Declaration Merging، Intersection vs extends، Utility Types و Type Erasure.

**کلیدواژه‌ها** partial pick omit readonly record mapped types اینترفیس type alias

## 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

> forEach خودش Synchronous Method هست و Promise برگشتی Callback async رو Await نمی‌کنه. بنابراین Function بیرونی ممکنه قبل از پایان عملیات Respond کنه و Rejection هم بدون Handler بمونه. برای اجرای ترتیبی از for...of با await و برای تعداد کم کار مستقل از Promise.all همراه map استفاده می‌کنم.

**Example** در ثبت ترتیب گردش حساب، بعد از هر عملیات منتظر نتیجه می‌مونم. برای ارسال ۵۰هزار ایمیل از Queue و Concurrency Limit استفاده می‌کنم تا سرویس بیرونی یا Connection Pool تحت فشار قرار نگیره.

**Follow-up** Promise.all، Async Iterator، Unhandled Rejection و Bounded Concurrency.

**کلیدواژه‌ها** async loop map for of concurrency await promise حلقه غیرهمزمان

## 665. JavaScript scope — Why does var often print the final counter?

چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

> var داخل یک Function یک Binding مشترک داره. هر Callbackی که در Loop ساخته می‌شه به همون Binding دسترسی داره و زمان اجرا مقدار فعلی رو می‌بینه. اگر Callbackها بعد از اتمام Loop اجرا بشن، همه مقدار پایانی رو می‌بینن.

**Example** در ساخت سه Job با var i و setTimeout، هر Callback مقدار ۳ رو می‌بینه. let برای هر Iteration یک Binding جدا در نظر می‌گیره.

**Follow-up** Function Scope، Closure، Lexical Environment و let per-iteration Binding.

## 666. JavaScript scope — How does let change a loop capture?

let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟

> let در بخش Initialization حلقه for برای هر Iteration یک Binding جدا ایجاد می‌کنه. هر Closure ساخته‌شده در اون Iteration به Binding مربوط به همون دور دسترسی داره. بنابراین لازم نیست با Factory جداگانه مقدار Index رو Capture کنم.

**Example** وقتی برای هر Batch یک Callback می‌سازم، for (let i=0; i<3; i++) باعث می‌شه Callbackها Indexهای ۰، ۱، ۲ رو ببینن.

**Follow-up** Block Scope، Closure، فرق let خارج و داخل Loop و var.

## 667. JavaScript scope — What is the temporal dead zone?

Temporal Dead Zone چیست؟

> Temporal Dead Zone فاصله بین شروع Lexical Scope تا Initialization متغیر let یا const هست. Binding از قبل وجود داره اما تا Initialization اجازه دسترسی به اون رو نداریم و حتی typeof روی همون Binding می‌تونه ReferenceError بده.

**Example** اگر داخل یک Block قبل از خط const config = loadConfig() مقدار config رو Log کنم، خطا می‌گیرم. این رفتار استفاده زودهنگام از Dependency رو مشخص می‌کنه.

**Follow-up** Hoisting، Lexical Environment، var initialization و ReferenceError.

## 668. JavaScript scope — Can const objects change?

آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟

> const مانع Reassign کردن Binding می‌شه. اگر مقدار به یک Object اشاره کنه، تغییر Propertyهای اون Object همچنان مجازه. برای جلوگیری از Mutation باید از الگوی Immutable Update یا Object.freeze متناسب با داده استفاده کنم.

**Example** const options = {retry:3} رو می‌تونم با options.retry = 5 تغییر بدم، اما options = {} خطا می‌ده.

**Follow-up** Binding vs Mutation، Object.freeze، Shallow Freeze و Readonly در TypeScript.

## 669. JavaScript scope — What is lexical shadowing?

Lexical Shadowing چیست؟

> Lexical Shadowing وقتی رخ می‌ده که در یک Scope داخلی Binding با نام مشابه Scope بیرونی تعریف کنم. Resolution نام از نزدیک‌ترین Lexical Environment شروع می‌شه، پس در اون Block دسترسی مستقیم به Binding بیرونی پنهان می‌شه.

**Example** در Handler اگر پارامتر user و یک const user داخل Block داشته باشم، ممکنه اشتباهی حساب کاربر دیگری رو بررسی کنم. نام‌های currentUser و targetUser رو جدا می‌کنم.

**Follow-up** Lexical Scope، Identifier Resolution، TDZ و ESLint no-shadow.

## 670. JavaScript scope — What is hoisted for var?

در var چه چیزی Hoist می‌شود؟

> در var، هنگام ساخت Execution Context، Binding از قبل با undefined مقداردهی می‌شه. Declaration به این شکل قابل دسترسیه ولی Assignment فقط وقتی خط مربوطه اجرا بشه انجام می‌شه. این یکی از دلیل‌های رفتار غیرمنتظره var هست.

**Example** console.log(retry); var retry = 3 مقدار undefined چاپ می‌کنه، درحالی‌که شکل مشابه با let قبل از Initialization خطا می‌ده.

**Follow-up** Execution Context، Hoisting، Function Declaration و TDZ.

## 671. Equality and coercion — Why prefer strict equality?

چرا از عملگر مقایسه دقیق === استفاده کنیم؟

> Strict Equality با === تبدیل ضمنی Type انجام نمی‌ده و برای شرط‌های تجاری رفتار مشخص‌تری ایجاد می‌کنه. == طبق Abstract Equality ممکنه قبل از مقایسه Coercion انجام بده. در API Type داده رو اول Validate می‌کنم و بعد مقایسه می‌کنم.

**Example** اگر Query String شناسه '42' داشته باشه و Repository شناسه number بخواد، اول تبدیل معتبر انجام می‌دم. مقایسه 42 === '42' خروجی false داره.

**Follow-up** Type Coercion، Object.is، SameValueZero و null == undefined.

## 672. Equality and coercion — When does nullish coalescing beat logical OR?

چه زمانی عملگر ?? بهتر از OR است؟

> عملگر ?? فقط وقتی مقدار سمت چپ null یا undefined باشه مقدار پیش‌فرض رو برمی‌گردونه. Logical OR هر مقدار Falsy مثل صفر، false و String خالی رو جایگزین می‌کنه. بنابراین برای Config باید بدونم صفر یا false معنی معتبر دارن یا خیر.

**Example** در pagination اگر offset برابر صفر باشه، offset ?? 10 همچنان صفر می‌ده ولی Logical OR بین offset و 10 عدد ۱۰ می‌ده.

**Follow-up** Nullish Values، Falsy Values، Optional Chaining و Default Parameters.

## 673. Equality and coercion — What does optional chaining guard?

Optional Chaining جلوی چه خطایی را می‌گیرد؟

> Optional Chaining اجازه می‌ده اگر Receiver برابر null یا undefined بود، ادامه همون زنجیره دسترسی متوقف و undefined برگرده. این مکانیزم Validation ساختار ورودی نیست و برای سایر خطاها مثل خواندن Method غیرقابل فراخوانی تضمین ایجاد نمی‌کنه.

**Example** در نمایش اطلاعات اختیاری سفارش از order.customer?.address?.city استفاده می‌کنم، ولی فیلد اجباری customerId رو قبل از Domain Logic Validate می‌کنم.

**Follow-up** Nullish Coalescing، Short-circuiting، Optional Call و Type Narrowing.

## 674. Equality and coercion — Why use Number.isNaN?

چرا از Number.isNaN استفاده می‌کنیم؟

> Number.isNaN تنها وقتی true می‌ده که مقدار واقعاً NaN با Type number باشه. isNaN سراسری قبل از بررسی Type Coercion انجام می‌ده و ممکنه برای String نامعتبر هم true بده. برای عدد قابل استفاده در Backend معمولاً Number.isFinite رو هم بررسی می‌کنم.

**Example** بعد از تبدیل Query String مربوط به amount با Number، اعتبار مقدار، محدوده و Finite بودن اون رو جدا بررسی می‌کنم.

**Follow-up** NaN، Infinity، Number.isFinite و Number.isInteger.

## 675. Equality and coercion — How does Object.is differ from strict equality?

تفاوت Object.is و === چیست؟

> Object.is مثل Strict Equality تبدیل Type نداره اما دو تفاوت مهم داره. NaN رو با خودش برابر می‌دونه و +0 و -0 رو متفاوت در نظر می‌گیره. برای Objectها همچنان Identity مهمه.

**Example** اگر نتیجه محاسبه در Cache به NaN تبدیل شده باشه، Object.is(NaN, NaN) برابر true و NaN === NaN برابر false هست.

**Follow-up** SameValue، SameValueZero، Map/Set equality و Object Identity.

## 676. Prototypes — How is a missing property resolved?

وقتی پراپرتی در خود شیء نیست، چطور پیدا می‌شود؟

> Property Lookup اول Own Property رو بررسی می‌کنه و اگر وجود نداشت، در Prototype Chain ادامه می‌ده تا به Property یا null برسه. اگر Property از نوع Getter باشه، Receiver هم در رفتار اون مهمه. تعریف Property هم‌نام روی Instance می‌تونه Property ارثی رو Shadow کنه.

**Example** در کلاس BaseJob متد execute روی Prototype هست. Instance جدید بدون ذخیره Function جدا می‌تونه execute رو از Prototype پیدا کنه.

**Follow-up** [[Prototype]]، Own Property، Getter Receiver و Shadowing.

## 677. Prototypes — What does Object.hasOwn check?

Object.hasOwn چه چیزی را بررسی می‌کند؟

> Object.hasOwn بررسی می‌کنه Key مستقیماً متعلق به Object هست یا نه، حتی اگر مقدارش undefined باشه. این متد برای Object بدون Prototype یا Objectی که hasOwnProperty روی اون Shadow شده هم قابل استفاده‌ست.

**Example** در PATCH اگر Object.hasOwn(dto,'nickname') برابر true باشه، می‌فهمم فیلد ارسال شده و می‌تونم بر اساس مقدارش تصمیم بگیرم.

**Follow-up** Own Property vs inherited، in، Object.keys و Null-prototype Object.

## 678. Prototypes — How does the in operator differ?

تفاوت عملگر in با Object.hasOwn چیست؟

> in وجود Property رو روی خود Object و Prototype Chain بررسی می‌کنه. Object.hasOwn فقط Own Property رو در نظر می‌گیره. برای تشخیص حضور ورودی کاربر اغلب Own Property مهمه، ولی برای تشخیص قابلیت یک Object ممکنه Property ارثی هم معتبر باشه.

**Example** 'toString' in {} برابر true هست، اما Object.hasOwn({},'toString') برابر false. این تفاوت در پردازش Dictionary قابل توجهه.

**Follow-up** Prototype Chain، enumerable، Reflect.has و Prototype Pollution.

## 679. Prototypes — Where do class instance methods live?

متدهای نمونه یک Class کجا قرار دارند؟

> متد معمولی Class روی Class.prototype تعریف می‌شه و Instanceها می‌تونن از همون Function مشترک استفاده کنن. Arrow Function که به‌عنوان Class Field تعریف شده معمولاً در ساخت هر Instance جدا ایجاد می‌شه و this رو Capture می‌کنه.

**Example** برای Service با متدهای زیاد، Method عادی استفاده می‌کنم. فقط جایی که Handler باید Receiver رو در Callback حفظ کنه، Arrow Field یا bind رو بررسی می‌کنم.

**Follow-up** Class Fields، Prototype Method، static Method، Memory Allocation و this.

## 680. Prototypes — What does Object.create(null) provide?

Object.create(null) چه چیزی ایجاد می‌کند؟

> Object.create(null) یک Object بدون Prototype می‌سازه. در نتیجه متدهای ارثی مثل toString و hasOwnProperty رو نداره و Keyهای ارثی با Keyهای داده تداخل نمی‌کنن. برای Dictionary عمومی، Map هم گزینه قابل بررسیه.

**Example** اگر Keyهای یک Index از ورودی Dynamic بیان، یک Map یا Null-prototype Object نگه می‌دارم و برای بررسی مالکیت از Object.hasOwn استفاده می‌کنم.

**Follow-up** Prototype Pollution، Map، Object.getPrototypeOf و Dictionary Key.

## 681. Property descriptors — What does enumerable control?

پراپرتی enumerable چه چیزی را کنترل می‌کند؟

> enumerable در Property Descriptor مشخص می‌کنه Property در عملیات پیمایش معمول دیده بشه یا نه. Object.keys فقط Own Enumerable String Keyها رو می‌گیره. Spread نیز Own Enumerable Propertyها از جمله Symbolهای Enumerable رو کپی می‌کنه.

**Example** برای Metadata داخلی یک Result ممکنه Property رو Non-enumerable تعریف کنم تا در Object.keys نیاد. برای مخفی کردن داده حساس در API از DTO صریح استفاده می‌کنم.

**Follow-up** Object.defineProperty، Object.keys، Reflect.ownKeys و Serialization.

## 682. Property descriptors — What does writable control?

پراپرتی writable چه کاری انجام می‌دهد؟

> writable روی Data Property مشخص می‌کنه Assignment اجازه تغییر مقدارش رو داره یا نه. اگه false باشه، Assignment در Strict Mode خطا می‌ده و در حالت عادی ممکنه نادیده گرفته بشه. writable با configurable و enumerable مستقل تعریف می‌شه.

**Example** برای Property read-only روی یک Config Object از Descriptor با writable:false استفاده می‌کنم. اگر مقدار اون خودش Object باشه، Nested State همچنان می‌تونه تغییر کنه.

**Follow-up** Property Descriptor، Strict Mode، Object.freeze و Accessor Property.

## 683. Property descriptors — What does configurable control?

پراپرتی configurable چه چیزی را کنترل می‌کند؟

> configurable مشخص می‌کنه Property تا چه حد قابل حذف یا تعریف دوباره‌ست. وقتی false بشه، نمی‌شه Property رو حذف کرد یا نوع Descriptor و enumerable رو عوض کرد. یک Data Property که هنوز writable هست می‌تونه مقدار جدید بگیره و writable از true به false تغییر کنه.

**Example** در تعریف Property ثابت روی یک Plugin Contract، configurable:false از حذف اون Property جلوگیری می‌کنه ولی قبل از انتخاب باید نیاز به Override یا Mock رو بررسی کنم.

**Follow-up** Object.defineProperty، Descriptor Invariants، writable و Object.seal.

## 684. Property descriptors — How does seal differ from freeze?

تفاوت Object.seal و Object.freeze چیست؟

> Object.seal اجازه اضافه و حذف Property رو می‌گیره و همه Own Propertyها رو Non-configurable می‌کنه. Object.freeze علاوه بر اون، Data Propertyها رو Non-writable می‌کنه. هر دو Shallow هستن و روی بعضی Internal Slotها مثل Map اثر مورد انتظار Immutability ندارن.

**Example** یک Counter Object رو seal می‌کنم تا Shape تغییر نکنه و count قابل تغییر بمونه. برای تنظیمات ثابت ساده freeze مناسب‌تره.

**Follow-up** Object.preventExtensions، isFrozen/isSealed، Accessor Property و Deep Freeze.

## 685. Property descriptors — Is Object.freeze recursive?

آیا Object.freeze تودرتو عمل می‌کند؟

> Object.freeze فقط خود Object رو محدود می‌کنه. اگر Property اون به Object دیگه‌ای اشاره کنه، Propertyهای Object داخلی هنوز قابل تغییرن، مگر اینکه اون رو هم Freeze کنیم. برای ساختار Circular، Deep Freeze باید Referenceهای دیده‌شده رو مدیریت کنه.

**Example** در config = Object.freeze({retry:{max:3}})، تغییر config.retry.max هنوز مجازه. برای Immutable Config Nested، ساختار رو مناسب طراحی می‌کنم.

**Follow-up** Shallow Copy، Recursive Freeze، WeakSet و Immutability.

## 686. Proxy traps — What does the get trap receive?

Trap مربوط به get در Proxy چه آرگومان‌هایی دارد؟

> get Trap در Proxy سه پارامتر target، property و receiver دریافت می‌کنه. target همون Object اصلیه و property هم می‌تونه String یا Symbol باشه. receiver مقداریه که در Getter به‌عنوان this استفاده می‌شه. برای رفتار استاندارد از Reflect.get کمک می‌گیرم.

**Example** در Config Proxy برای ثبت دسترسی به Key یا دادن مقدار Default قبل از خواندن Property، get Trap می‌ذارم و در حالت عادی Reflect.get(target,key,receiver) رو برمی‌گردونم.

**Follow-up** Proxy Handler، Reflect.get، Receiver و Invariants.

## 687. Proxy traps — Why forward receiver through Reflect.get?

چرا receiver را به Reflect.get می‌دهیم؟

> اگر داخل get Trap مستقیماً target[key] رو برگردونم، Getter ممکنه this رو target ببینه و دسترسی بعدی از Proxy عبور نکنه. Reflect.get با receiver اصلی رفتار Property Lookup رو بهتر حفظ می‌کنه، مخصوصاً در Inheritance و Getterها.

**Example** در Proxy ثبت دسترسی Config، Getter computed به this.base دسترسی داره. ارسال receiver کمک می‌کنه دسترسی base هم طبق رفتار Proxy انجام بشه.

**Follow-up** Getter، Prototype Chain، Receiver، Reflect.set و Private Fields در Proxy.

## 688. Proxy traps — What does ownKeys intercept?

Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟

> ownKeys Trap عملیات مربوط به دریافت Own Property Keyها مثل Reflect.ownKeys یا Object.keys رو تحت تأثیر قرار می‌ده. خروجی باید مجموعه String یا Symbol بدون تکرار باشه و Invariantهایی مثل حضور Non-configurable Propertyها رو رعایت کنه.

**Example** اگر برای Debug View یک Proxy بخوام بعضی Keyها رو فیلتر کنم، ابتدا Descriptor و Extensibility Target رو بررسی می‌کنم. برای پاسخ API همچنان از DTO استفاده می‌کنم.

**Follow-up** Reflect.ownKeys، enumerable، getOwnPropertyDescriptor و Proxy Invariants.

## 689. Proxy traps — How do you disable a temporary proxy?

چطور یک Proxy موقت را غیرفعال کنیم؟

> Proxy.revocable یک Proxy و یک Function به نام revoke برمی‌گردونه. بعد از اجرای revoke، عملیات روی همون Proxy با TypeError مواجه می‌شه. Reference مستقیم به Target همچنان می‌تونه کار کنه، بنابراین Revocation جایگزین کنترل دسترسی معماری نیست.

**Example** برای Plugin Session یک دسترسی موقت به Facade می‌دم و هنگام پایان Session، Proxy رو Revoke می‌کنم. عملیات جاری هم باید Cleanup و Authorization خودش رو داشته باشه.

**Follow-up** Revocable Proxy، Proxy Invariants، Lifecycle و Referenceهای مستقیم Target.

## 690. Collections — Map or plain object?

چه زمانی از Map و چه زمانی از Object ساده استفاده کنیم؟

> Map برای Keyهای هر Type و Membership و پیمایش Collection مناسبه و size رو مستقیم می‌ده. Object بیشتر برای Record با Fieldهای مشخص و تعامل با JSON کاربرد داره. Map و Object بر اساس Use Case انتخاب می‌شن و Map به‌تنهایی سیاست Eviction نداره.

**Example** برای نگه‌داری Job به‌ازای ID عددی از Map استفاده می‌کنم. برای DTO با Fieldهای ثابت مثل id و status یک Object معمولی خواناتر و مناسب Serialization هست.

**Follow-up** Map Key equality، Object Key coercion، Iteration Order و TTL/LRU.

## 691. Collections — How does Set deduplicate objects?

Set چطور اشیای تکراری را تشخیص می‌دهد؟

> Set اعضا رو با SameValueZero مقایسه می‌کنه. برای Primitiveها یکتا‌سازی بر اساس مقدار انجام می‌شه، اما برای Objectها Identity مهمه، حتی اگر همه Propertyها برابر باشن.

**Example** برای حذف سفارش‌های تکراری با id یکسان، new Set(orders) کافی نیست. از Map با Key برابر order.id یا Set شناسه‌ها استفاده می‌کنم.

**Follow-up** Reference Identity، SameValueZero، Set.has و Deduplication.

## 692. Collections — Why use WeakMap for metadata?

چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

> WeakMap امکان نگه‌داشتن Metadata مرتبط با Object رو بدون ایجاد Strong Reference به Key فراهم می‌کنه. اگر Object از جای دیگه Reachable نباشه، Garbage Collector می‌تونه اون رو جمع‌آوری کنه و Entry مربوطه هم قابل جمع‌آوریه.

**Example** در Instrumentation مربوط به Request Object، زمان ورود رو در WeakMap نگه می‌دارم تا Map سراسری باعث زنده موندن همه Requestها نشه.

**Follow-up** Weak Reference، GC Reachability، Object/Symbol Key و Lifecycle Metadata.

## 693. Collections — Why is WeakMap not enumerable?

چرا WeakMap قابل پیمایش نیست؟

> WeakMap قابلیت Iteration یا size نداره، چون حذف Keyها به زمان غیرقابل پیش‌بینی Garbage Collection وابسته‌ست. API اون عمداً اجازه مشاهده لیست Keyهای زنده رو نمی‌ده و با داشتن Key می‌تونیم get/has/delete انجام بدیم.

**Example** اگر برای Cache به تعداد ورودی‌ها یا Metrics نیاز دارم، Map محدود با Eviction انتخاب مناسب‌تریه. WeakMap رو برای Metadata وابسته به Lifecycle Object می‌ذارم.

**Follow-up** Non-deterministic GC، Ephemeron و WeakSet.

## 694. Collections — Can WeakMap replace an LRU cache?

آیا WeakMap می‌تواند جای کش LRU را بگیرد؟

> WeakMap برای Cache‌ای مناسبه که طول عمر Entry با Object Key هم‌راستا باشه. LRU بر اساس ظرفیت و ترتیب آخرین دسترسی، Eviction مشخص انجام می‌ده. WeakMap نه ظرفیت تنظیم‌شدنی داره، نه امکان پیمایش برای انتخاب قدیمی‌ترین Entry.

**Example** برای Cache نتیجه Query با ID عددی، LRU با Max Size و TTL در نظر می‌گیرم. WeakMap برای Data مرتبط با یک Request Object مفیده.

**Follow-up** Cache Eviction، TTL، Strong Reference و Memory Budget.

## 695. Array methods — map or forEach?

تفاوت map و forEach چیست؟

> map برای تبدیل هر عضو به مقدار جدید و بازگرداندن Array استفاده می‌شه. forEach برای اجرای Side Effect روی اعضا کاربرد داره و مقدار Callback رو جمع نمی‌کنه. هیچ‌کدوم Copy عمیق از Objectها نمی‌سازن.

**Example** برای Response لیست سفارش از map و DTO Projection استفاده می‌کنم. برای Log کردن id هر سفارش از forEach استفاده می‌کنم.

**Follow-up** Pure Transformation، Side Effect، Sparse Array و async Callback.

## 696. Array methods — find or filter?

تفاوت find و filter چیست؟

> find با پیدا کردن اولین عضو مطابق Predicate متوقف می‌شه و اون مقدار یا undefined رو می‌ده. filter همه اعضای مطابق رو در یک Array جدید برمی‌گردونه. اگر فقط بررسی وجود لازم باشه some هم یک گزینه مناسب هست.

**Example** برای یافتن Provider با Token مشخص از find استفاده می‌کنم. برای فهرست همه Orderهای paid از filter استفاده می‌کنم.

**Follow-up** findIndex، some، every، Short-circuiting و Complexity.

## 697. Array methods — Why pass a reduce initial value?

چرا به reduce مقدار اولیه بدهیم؟

> reduce یک Accumulator رو روی Array به‌روزرسانی می‌کنه. Initial Value هم نوع Accumulator رو مشخص می‌کنه و هم اجازه می‌ده Array خالی نتیجه مشخص داشته باشه. بدون Initial Value و با Array خالی TypeError می‌گیریم.

**Example** برای مجموع مبلغ سفارش‌ها، reduce((sum,order)=>sum+order.amount,0) حتی با لیست خالی صفر می‌ده. برای پول از واحد کوچک یا Decimal استفاده می‌کنم.

**Follow-up** Accumulator، Type Inference، Empty Array و Numerical Precision.

## 698. Array methods — slice or splice?

تفاوت slice و splice چیست؟

> slice بخشی از Array رو به شکل Shallow Copy برمی‌گردونه بدون اینکه خود Array ورودی رو تغییر بده. splice با Index و Delete Count، اعضا رو در همون Array حذف یا اضافه می‌کنه و اعضای حذف‌شده رو برمی‌گردونه.

**Example** برای ساخت Page موقتی از Results از slice استفاده می‌کنم. اگر یک صف محلی عمداً باید Mutation بشه splice مناسب‌تره؛ برای صف بزرگ ساختار داده بهتری در نظر می‌گیرم.

**Follow-up** Mutation، Shallow Copy، toSpliced و هزینه جابه‌جایی عناصر.

## 699. Array methods — Why can map with parseInt fail?

چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟

> Callback متد map با سه آرگومان value، index و array فراخوانی می‌شه. parseInt آرگومان دوم رو Radix در نظر می‌گیره، پس map(parseInt) ناخواسته Index رو به‌عنوان مبنا پاس می‌ده.

**Example** برای ورودی ['10','10','10'] از map(value=>parseInt(value,10)) استفاده می‌کنم. برای Validation کامل عدد ورودی، نصفه خواندن String توسط parseInt رو هم بررسی می‌کنم.

**Follow-up** Callback arity، Radix، Number conversion و NaN.

## 700. Promise chaining — Why return a promise inside then?

چرا داخل then باید Promise را return کنیم؟

> then یک Promise جدید برمی‌گردونه که نتیجه Callback رو دنبال می‌کنه. اگر داخل then یک عملیات Promise-based دارم باید Promise رو return کنم تا Chain منتظر نتیجه و Rejection اون بمونه. بدون return، مرحله بعد ممکنه قبل از اتمام عملیات اجرا بشه.

**Example** اگر بعد از createOrder داخل then پرداخت رو شروع کنم، return payment.charge(order) باعث می‌شه مرحله بعد نتیجه پرداخت رو دریافت کنه.

**Follow-up** Promise Resolution Procedure، Error Propagation و Floating Promise.

## 701. Promise chaining — What happens when catch returns a value?

اگر catch یک مقدار برگرداند چه می‌شود؟

> catch یک Rejection Handler هست و مثل then یک Promise جدید می‌ده. اگر Handler یک مقدار معمولی Return کنه، Chain بعد از اون Fulfilled می‌شه. اگر Error رو دوباره Throw کنه یا Promise ردشده برگردونه، Rejection ادامه پیدا می‌کنه.

**Example** در خواندن Cache وقتی خطا قابل Recovery هست به Repository Fallback می‌زنم و نتیجه رو return می‌کنم. برای خطای پرداخت، صرفاً Log نمی‌کنم که شکست به‌اشتباه موفقیت تلقی بشه.

**Follow-up** Error Recovery، catch chaining، Fallback و Rethrow.

## 702. Promise chaining — Can finally change the outcome?

آیا finally می‌تواند نتیجه Promise را عوض کند؟

> finally در هر دو حالت Fulfillment و Rejection اجرا می‌شه و معمولاً نتیجه اولیه رو بدون تغییر عبور می‌ده. اگر خودش Error Throw کنه یا Promise ردشده برگردونه، نتیجه نهایی می‌تونه به Rejection تغییر کنه. Promise برگشتی از finally قبل از ادامه Chain Await می‌شه.

**Example** برای پاک‌کردن Timer یا release کردن Connection از finally استفاده می‌کنم و در مدیریت خطای Cleanup مراقب Mask شدن خطای اصلی هستم.

**Follow-up** Cleanup، try/finally، Rejection Propagation و Resource Lifecycle.

## 703. Promise chaining — When does the Promise executor run?

Executor یک Promise چه زمانی اجرا می‌شود؟

> Executor تابعی که به new Promise پاس می‌دم همون موقع به‌صورت Synchronous اجرا می‌شه. resolve/reject نتیجه Promise رو مشخص می‌کنن، اما Callbackهای then بعداً در Microtask Queue اجرا می‌شن. شروع Async Operation هم ممکنه در خود Executor اتفاق بیفته.

**Example** در new Promise(resolve=>{ console.log('A'); resolve(); }).then(()=>console.log('B'))، اگر بعدش console.log('C') باشه، ترتیب A، C، B هست.

**Follow-up** Promise Executor، Microtask Queue، Promise Constructor و async executor anti-pattern.

## 704. Promise chaining — Does Promise.race cancel the loser?

آیا Promise.race عملیات بازنده را لغو می‌کند؟

> Promise.race با اولین Promiseی که Settle بشه نتیجه می‌ده. هیچ قرارداد Cancel برای Promiseهای بازنده تعریف نمی‌کنه. برای عملیات سازگار از AbortController یا API لغو اختصاصی استفاده می‌کنم.

**Example** در Timeout یک درخواست HTTP، فقط race کردن fetch با Timer ممکنه Socket شبکه رو مدتی درگیر نگه داره. signal رو به fetch پاس می‌دم و Timer رو Cleanup می‌کنم.

**Follow-up** AbortSignal، Cooperative Cancellation، Timeout و Idempotent Retry.

## 705. Node event loop — Why can a zero-delay timer be late?

چرا Timer با تأخیر صفر ممکن است دیر اجرا شود؟

> setTimeout با Delay صفر فقط Callback رو برای اجرای بعدی Timer آماده می‌کنه. Event Loop باید اول Stack و کارهای آماده قبلش رو پردازش کنه. اگر Callback سنگین، GC Pause یا Microtask Chain طولانی وجود داشته باشه، زمان اجرا دیرتر می‌شه.

**Example** در یک API که JSON خیلی بزرگی رو Parse می‌کنه، Timer مربوط به Heartbeat هم ممکنه دیر اجرا بشه. Event Loop Delay رو همراه CPU بررسی می‌کنم.

**Follow-up** Timer Threshold، Microtask Starvation، Event Loop Lag و setImmediate.

## 706. Node event loop — When is setImmediate useful?

چه زمانی setImmediate مفید است؟

> setImmediate Callback رو برای Check Phase در Event Loop Node.js زمان‌بندی می‌کنه. برای واگذاری فرصت اجرا به I/O بعد از یک بخش محاسباتی یا از داخل I/O Callback مفیده. ترتیبش با setTimeout صفر در سطح Top-level تضمین عمومی نداره.

**Example** وقتی تبدیل یک Batch کوچک به چند بخش تقسیم شده، بعد از هر Chunk با setImmediate فرصت رسیدگی به I/O می‌دم. برای محاسبات سنگین Worker Thread بهتره.

**Follow-up** Check/Poll Phase، setTimeout، queueMicrotask و CPU-bound Work.

## 707. Node event loop — How can nextTick starve I/O?

چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

> process.nextTick Callbackها رو قبل از ادامه عادی Phaseهای Event Loop اجرا می‌کنه. اگر هر Callback دوباره nextTick ثبت کنه و صف مرتب پر بمونه، I/O و Timerها ممکنه Starve بشن. این موضوع برای Throughput API مهمه.

**Example** در پردازش لیست Jobها، از حلقه بازگشتی نامحدود nextTick استفاده نمی‌کنم. Chunk محدود و setImmediate یا Worker Pool جلوی توقف طولانی I/O رو می‌گیره.

**Follow-up** Next Tick Queue، Microtasks، Starvation و تفاوت ESM/CommonJS.

## 708. Node event loop — Does await pause the entire process?

آیا await تمام پردازش Node را متوقف می‌کند؟

> await ادامه Function async رو Suspend می‌کنه تا Promise موردنظر آماده بشه. کنترل به Caller و Runtime برمی‌گرده و سایر درخواست‌ها می‌تونن اجرا بشن. محاسبات Synchronous اون Function قبل و بعد از await همچنان Event Loop رو اشغال می‌کنن.

**Example** await repository.find() اجازه رسیدگی به Requestهای دیگه رو می‌ده. اجرای یک Loop محاسبه گزارش قبل از await این مزیت رو نداره.

**Follow-up** Async Function، Microtask، CPU-bound vs I/O-bound و Parallelism.

## 709. Node event loop — Why split CPU work into chunks?

چرا محاسبات CPU را به قطعات کوچک تقسیم می‌کنیم؟

> یک محاسبه طولانی در Main Thread باعث افزایش Event Loop Lag می‌شه. با تقسیم کار به Chunkهای محدود و زمان‌بندی ادامه در Task بعدی، I/O بین Chunkها فرصت اجرا پیدا می‌کنه. این کار Parallelism ایجاد نمی‌کنه و برای کارهای سنگین Worker Pool مناسب‌تره.

**Example** در پردازش لیست کوچک داده، بعد از هر Chunk به Event Loop فرصت می‌دم. برای رمزنگاری سفارشی یا پردازش تصویر CPU-intensive از Worker Thread استفاده می‌کنم.

**Follow-up** Time Slicing، setImmediate، Worker Pool و Latency p99.

## 710. Memory management — What makes an object collectible?

چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟

> Object زمانی برای Garbage Collection قابل جمع‌آوریه که دیگه از GC Rootها با Strong Reference قابل دسترسی نباشه. تعداد Reference به‌تنهایی معیار کافی نیست. موتور می‌تونه Cycleهای جدا افتاده رو هم جمع‌آوری کنه، اما زمان دقیق آزاد شدن حافظه مشخص نیست.

**Example** وقتی Request تمام شده و Listener و Timer و Cache به اون اشاره ندارن، Objectهای مربوط به Request می‌تونن جمع‌آوری بشن.

**Follow-up** Reachability، Mark-and-Sweep، Generation و Retaining Path.

## 711. Memory management — Do circular references always leak?

آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟

> Circular Reference یعنی دو Object یا بیشتر به هم Reference دارن. Garbage Collectorهای مدرن به‌جای شمارش ساده Reference از Reachability استفاده می‌کنن. اگر هیچ مسیر زنده‌ای از GC Root به Cycle وجود نداشته باشه، Objectهای داخل Cycle قابل جمع‌آوری هستن.

**Example** اگر parent و child به هم اشاره کنن ولی هیچ Map یا Listener سراسری به اون‌ها اشاره نکنه، Cycle به‌خودی‌خود Leak ایجاد نمی‌کنه.

**Follow-up** Mark-and-Sweep، Strong Reference، WeakMap و Cycle در Serialization.

## 712. Memory management — Why does removing an anonymous listener fail?

چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

> EventEmitter برای حذف Listener به همون Function Reference ثبت‌شده نیاز داره. دو Arrow Function با بدنه یکسان Identity یکسان ندارن، پس off با Function تازه Listener قبلی رو حذف نمی‌کنه. Reference رو ذخیره و در Lifecycle مناسب Cleanup می‌کنم.

**Example** در Gateway یک const listener = data => socket.send(data) تعریف و با bus.on ثبت می‌کنم. در Disconnect با bus.off('update',listener) همون Callback رو حذف می‌کنم.

**Follow-up** Function Identity، bind، once، listenerCount و Memory Leak.

## 713. Memory management — What is a retaining path?

Retaining Path در Heap Snapshot چیست؟

> Retaining Path مسیر Referenceها از یک GC Root تا Object مورد بررسی رو نشون می‌ده و کمک می‌کنه بفهمم چرا Object قابل جمع‌آوری نیست. با مقایسه Heap Snapshot قبل و بعد از Workload مشابه می‌تونم Retainerهای غیرمنتظره رو پیدا کنم.

**Example** اگر Socketهای قطع‌شده در Heap زیاد شدن، مسیر Global EventEmitter تا Listener و Closure مربوط به Socket رو پیدا می‌کنم و Cleanup رو اصلاح می‌کنم.

**Follow-up** Heap Snapshot، Retained Size، Shallow Size، Dominator و هزینه Snapshot در Production.

## 714. Memory management — How can buffers grow outside the heap?

چطور Bufferها خارج از JS Heap رشد می‌کنند؟

> بخشی از حافظه Buffer و ArrayBuffer خارج از JS Heap مدیریت می‌شه و می‌تونه RSS یا external رو بالا ببره بدون اینکه heapUsed به همون اندازه رشد کنه. برای عیب‌یابی همه Metricهای process.memoryUsage رو کنار هم بررسی می‌کنم.

**Example** در File Upload اگر Stream رو به Bufferهای بزرگ تبدیل و نگه داریم، external و arrayBuffers رشد می‌کنن. Streaming با Backpressure و آزاد کردن Referenceها رو ترجیح می‌دم.

**Follow-up** RSS، heapUsed، external، arrayBuffers و Backpressure.

## 715. Async control — Why is Promise.all insufficient for throttling?

چرا Promise.all برای Throttling کافی نیست؟

> Promise.all خودش یک Concurrency Limiter نیست. Promiseهای ورودی معمولاً قبل از فراخوانی all ساخته و شروع شدن. اگر ده‌هزار عملیات I/O رو همزمان شروع کنم می‌تونم Connection Pool یا API مقصد رو Saturate کنم.

**Example** برای ارسال Notification به صد هزار کاربر، عملیات‌ها رو با Queue و تعداد Worker محدود پردازش می‌کنم و Retry و Rate Limit مقصد رو در نظر می‌گیرم.

**Follow-up** Bounded Concurrency، Backpressure، Promise.allSettled و Rate Limiting.

## 716. Async control — How do you implement bounded concurrency?

چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟

> برای محدود کردن Concurrency، تعداد کارهای In-flight رو ثابت نگه می‌دارم و با پایان هر کار، Job بعدی شروع می‌شه. می‌تونم از یک Worker Pool یا Semaphore و Libraryهایی مثل p-limit استفاده کنم. Error Policy و Cancellation باید مشخص باشن.

**Example** در Import فایل، حداکثر ۱۰ Validation یا Write فعال می‌ذارم و ظرفیت Connection Pool و Latency رو اندازه می‌گیرم تا Limit مناسب انتخاب بشه.

```js
async function bounded(ids, load) {
  let next = 0
  const out = new Array(ids.length)
  async function worker() {
    while (next < ids.length) {
      const i = next++
      out[i] = await load(ids[i])
    }
  }
  await Promise.all(Array.from({length: Math.min(ids.length,20)}, worker))
  return out
}
```

**Follow-up** Semaphore، Queue، Backpressure، Retry و Fairness.

## 717. Async control — How do you preserve output order?

چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

> در اجرای Concurrent، ترتیب پایان کارها لزوماً با ترتیب ورودی یکسان نیست. Promise.all نتیجه‌ها رو بر اساس ترتیب Iterable ورودی برمی‌گردونه. اگر خودم Worker Pool بسازم، همراه Task، Index اولیه رو حفظ می‌کنم و نتیجه رو در همون موقعیت می‌ذارم.

**Example** اگر برای ۲۰ سفارش همزمان Shipment Quote بگیرم، Quote شماره ۷ ممکنه اول برگرده، ولی Response رو با orderId یا Index درست تطبیق می‌دم.

**Follow-up** Ordered Output، Promise.allSettled، Correlation ID و Buffering.

## 718. Async control — How does AbortSignal propagate cancellation?

AbortSignal چطور لغو عملیات را منتقل می‌کند؟

> AbortSignal یک سیگنال Cooperative Cancellation هست. Caller اون رو به API یا Function پایین‌دستی پاس می‌ده. Function باید قبل یا حین کار وضعیت aborted رو بررسی کنه یا به Event مربوطه گوش بده و Resource رو آزاد کنه. Cancellation کاری که قبلاً Commit شده رو Undo نمی‌کنه.

**Example** اگر Request کلاینت قطع بشه، سیگنال Cancellation رو به fetchهای وابسته پاس می‌دم و در کارهای Chunk شده با signal.throwIfAborted() خروج کنترل‌شده انجام می‌دم.

**Follow-up** AbortController، AbortSignal.timeout، AbortSignal.any، Cleanup و Idempotency.

## 719. Async control — How do you avoid unhandled rejections?

چطور از Unhandled Rejection جلوگیری کنیم؟

> Unhandled Rejection وقتی رخ می‌ده که Promise رد بشه ولی Handler مناسب به اون متصل نشده باشه. هر عملیات Promise-based باید Await، Return یا به شکل صریح با catch مدیریت بشه. در کارهای Background هم شکست رو ثبت و طبق Policy مدیریت می‌کنم.

**Example** اگر داخل HTTP Handler بدون await ایمیل ارسال کنم، Rejection ممکنه بیرون try/catch اتفاق بیفته. ارسال ایمیل رو با Job Queue مدیریت می‌کنم یا Promise رو صریح Await می‌کنم.

**Follow-up** Floating Promise، Error Propagation، unhandledRejection و Queue Retry.

## 720. Generators — What does yield do?

yield در Generator چه کاری انجام می‌دهد؟

> yield مقدار فعلی رو از Generator خارج می‌کنه و Execution Context اون رو Suspend می‌کنه. next دوباره اجرا رو از همون نقطه ادامه می‌ده و می‌تونه مقداری به عبارت yield ارسال کنه. نتیجه Iterator شامل value و done هست.

**Example** برای تولید Batchهای کوچک Export، Generator تا زمان مصرف Batch بعدی ادامه پیدا نمی‌کنه. این کار نیاز به ساخت Array بزرگ در حافظه رو کم می‌کنه.

**Follow-up** function*، next(value)، return، throw و Lazy Evaluation.

## 721. Generators — What is the iterator protocol?

Iterator Protocol چیست؟

> Iterator Protocol یک قرارداد برای پیمایش داده‌ست. Objectی که متد next داشته باشه و نتیجه {value,done} برگردونه Iterator محسوب می‌شه. با done:true پیمایش به پایان می‌رسه. متدهای اختیاری return و throw می‌تونن Cleanup یا Exception رو مدیریت کنن.

**Example** برای خواندن تدریجی رکوردها از یک Cursor، Iterator می‌سازم که هر next رکورد یا وضعیت پایان رو برگردونه.

**Follow-up** Iterable Protocol، Symbol.iterator، Generator و Iterator Cleanup.

## 722. Generators — What makes an object iterable?

چه چیزی یک شیء را Iterable می‌کند؟

> Object وقتی Iterable هست که متد Symbol.iterator داشته باشه و اون متد یک Iterator معتبر برگردونه. Array و Set و Map به‌صورت پیش‌فرض این قرارداد رو پیاده‌سازی کردن. با for...of یا Spread می‌شه Iterable رو مصرف کرد.

**Example** برای مدل Batch Collection سفارشی، Symbol.iterator تعریف می‌کنم تا Caller بتونه با for...of روی Jobها حرکت کنه.

**Follow-up** Iterator Protocol، Generator، for...of و Async Iterable.

## 723. Generators — When is an async generator useful?

چه زمانی Async Generator مفید است؟

> Async Generator با async function* تعریف می‌شه و می‌تونه بین yieldها منتظر عملیات I/O بمونه. Consumer با for await...of داده رو مرحله‌ای دریافت می‌کنه. این مدل برای Pagination و Stream Processing کمک می‌کنه تولید داده به نیاز مصرف‌کننده نزدیک باشه.

**Example** در Repository داده‌ها رو Page به Page از دیتابیس می‌گیرم و با Async Generator به Export Writer می‌دم. لازم نیست همه رکوردها یک‌جا در حافظه باشن.

**Follow-up** Async Iterator، Backpressure، yield، Cursor Pagination و Cleanup.

## 724. Generators — How do you consume an async iterable?

چطور یک Async Iterable را پیمایش کنیم؟

> برای مصرف Async Iterable از for await...of استفاده می‌کنم. در هر دور، متد next به شکل Asynchronous آماده شدن value یا done رو مشخص می‌کنه. در خروج زودهنگام، Iterator می‌تونه با return منابعش رو Cleanup کنه.

**Example** در خواندن Readable Stream برای Import، هر Chunk رو در for await...of پردازش می‌کنم و هنگام شکست، Cleanup Stream رو مدیریت می‌کنم.

**Follow-up** Async Generator، Symbol.asyncIterator، Stream، Backpressure و `finally`.

## 725. TypeScript generics — Why use two type parameters for map?

چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

> با Generic مستقل T و U برای map، رابطه Type ورودی و خروجی رو به Compiler می‌گم. T از Array ورودی و U از نتیجه Mapper Infer می‌شه. لازم نیست هردو یک Type باشن و Type Safety حفظ می‌شه.

**Example** در map<User,UserDto> ورودی از Repository میاد و خروجی DTO هست. اگر Mapper Property اجباری UserDto رو نده، Compiler خطا می‌ده.

**Follow-up** Generic Inference، Type Parameter، Generic Constraint و Array.map.

## 726. TypeScript generics — What does keyof produce?

keyof در TypeScript چه نوعی تولید می‌کند؟

> keyof یک Union از Keyهای قابل دسترسی Type می‌سازه. برای یک Object Type شامل id و name، نتیجه 'id' یا 'name' هست. وقتی Index Signature وجود داشته باشه نتیجه ممکنه string یا number هم باشه. این کمک می‌کنه Key نامعتبر در Compile رد بشه.

**Example** در Utility مربوط به انتخاب Fieldهای User، K extends keyof User جلوی ارسال Field ناموجود رو می‌گیره.

**Follow-up** Indexed Access Type، keyof any، Index Signature و Generic Constraint.

## 727. TypeScript generics — How does indexed access T[K] work?

Indexed Access Type یعنی T[K] چطور عمل می‌کند؟

> Indexed Access Type مثل T[K] نوع Property مربوط به K روی T رو به دست می‌ده. اگر K یک Union از چند Key باشه، خروجی هم Union مقدار Typeهای اون Propertyهاست. در Generic Getter رابطه Key و Value رو حفظ می‌کنه.

**Example** get<T,K extends keyof T>(data:T,key:K):T[K] باعث می‌شه get(user,'id') نوع id رو برگردونه، بدون any.

**Follow-up** keyof، Generic Constraint، Union و Type Inference.

## 728. TypeScript generics — When is a default type useful?

چه زمانی Default Type برای Generic مفید است؟

> Default Type Parameter وقتی Type Argument به‌صراحت داده نشده و Inference هم Candidate مناسب پیدا نمی‌کنه، Type پیش‌فرض مشخص می‌کنه. این قابلیت برای APIهای Generic انعطاف و Contract خوانا ایجاد می‌کنه.

**Example** در ApiResponse<T = unknown> مصرف‌کننده می‌تونه Type نتیجه رو مشخص کنه و اگر مشخص نکرد، داده ناشناخته بمونه تا Validate بشه.

**Follow-up** Generic Defaults، Type Inference، unknown و Constraints.

## 729. Type narrowing — What is a discriminated union?

Discriminated Union چیست؟

> Discriminated Union چند شکل معتبر از داده رو با یک Property مشترک از نوع Literal مدل می‌کنه. TypeScript بعد از بررسی اون Discriminant می‌تونه Type هر Branch رو Narrow کنه. برای State Machine و نتیجه عملیات کاربرد زیادی داره.

**Example** PaymentResult رو با status برابر 'paid' و transactionId یا 'failed' و reason تعریف می‌کنم تا Branch موفق و ناموفق Contract جدا داشته باشن.

**Follow-up** Literal Types، Type Narrowing، Exhaustive switch و never.

## 730. Type narrowing — Why prefer unions over optional fields?

چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟

> Union اجازه می‌ده ترکیب‌های معتبر Propertyها رو صریح تعریف کنم. اگر همه Fieldها Optional باشن، وضعیت‌های نامعتبر مثل پرداخت موفق بدون transactionId هم از Type Checker عبور می‌کنن. Discriminated Union Contract رو دقیق‌تر بیان می‌کنه.

**Example** برای JobResult حالت success با result و failure با error تعریف می‌کنم. Caller باید ابتدا status رو بررسی کنه و بعد به Field مربوطه دسترسی بگیره.

**Follow-up** Discriminated Union، Optional Properties، Domain Invariants و Exhaustiveness.

## 731. Type narrowing — What is a type predicate?

Type Predicate در TypeScript چیست؟

> Type Predicate در Return Type تابع به Compiler می‌گه اگر نتیجه true بود، پارامتر Type مشخصی داره. مثلاً value is User. اون Function باید واقعاً بررسی لازم رو انجام بده، چون Compiler صحت پیاده‌سازی شرط رو به‌صورت کامل تضمین نمی‌کنه.

**Example** برای Filter کردن Eventهای معتبر از یک Guard استفاده می‌کنم که type و shape مورد نیاز رو بررسی کنه. برای ورودی خارجی Schema Validation کامل انجام می‌دم.

**Follow-up** User-defined Type Guard، unknown، Assertion Function و Runtime Validation.

## 732. Type narrowing — Why is a type assertion risky?

چرا Type Assertion ممکن است خطرناک باشد؟

> Type Assertion با as به Compiler اعلام می‌کنه من درباره Type اطلاعات بیشتری دارم. این کار مقدار رو در Runtime تبدیل یا Validate نمی‌کنه و Assertion اشتباه می‌تونه باعث Runtime Error بشه. برای داده خارجی از Type Guard یا Schema Validation استفاده می‌کنم.

**Example** اگر JSON سرویس خارجی رو مستقیم as PaymentResponse بزنم، ممکنه amount وجود نداشته باشه ولی Compiler اجازه استفاده بده. قبل از استفاده Contract رو Validate می‌کنم.

**Follow-up** Type Erasure، unknown، Type Predicate و Double Assertion.

## 733. Type transformations — What does Readonly enforce?

Readonly چه چیزی را در TypeScript تضمین می‌کند؟

> Readonly<T> Propertyهای مستقیم یک Type رو هنگام Compile Read-only می‌کنه. TypeScript اجازه Assignment مجدد به اون Propertyها رو نمی‌ده، اما این محدودیت Shallow هست و در Runtime هم Object رو Freeze نمی‌کنه.

**Example** برای Config Service از Readonly<Config> استفاده می‌کنم تا بقیه سرویس‌ها مقادیر مستقیم Config رو تغییر ندن. برای Nested State به Deep Readonly یا طراحی Immutable نیاز دارم.

**Follow-up** Mapped Type، readonly Array، as const و Object.freeze.

## 734. Type transformations — What does Required change?

Required چه چیزی را در Type تغییر می‌دهد؟

> Required<T> با یک Mapped Type علامت Optional رو از Propertyها حذف می‌کنه. این کار تضمین می‌کنه در سطح Type همه Fieldهای موردنیاز حاضر باشن، ولی Runtime Default یا Validation ایجاد نمی‌کنه.

**Example** Config خام ممکنه Partial باشه. بعد از اعمال Default و Validation، خروجی رو به Type کامل Config تبدیل می‌کنم و فقط اون رو به Service می‌دم.

**Follow-up** Partial، Required، exactOptionalPropertyTypes و Runtime Defaults.

## 735. Type transformations — When is Record a good choice?

چه زمانی Record انتخاب خوبی است؟

> Record<K,V> یک Object Type با مجموعه Keyهای مشخص و Value Type مشترک می‌سازه. اگر K یک Union محدود باشه، Compiler حضور همه Keyهای اون Union رو بررسی می‌کنه. اگر K برابر string باشه، وجود هر Key در Runtime تضمین نمی‌شه.

**Example** برای Stateهای Order، Record<OrderStatus,StatusHandler> تعریف می‌کنم تا هیچ وضعیت شناخته‌شده‌ای بدون Handler نمونه.

**Follow-up** Index Signature، keyof، noUncheckedIndexedAccess و Map.

## 736. Type transformations — How does a mapped type work?

Mapped Type در TypeScript چطور عمل می‌کند؟

> Mapped Type روی Union از Keyها با in پیمایش می‌کنه و برای هر Key یک Property Type جدید می‌سازه. می‌تونم Modifierهایی مثل readonly و optional رو اضافه یا حذف کنم و با as Key Remapping انجام بدم.

**Example** برای تبدیل Model به یک Patch Contract، با الگوی [K in keyof T]?: T[K] همه Fieldها رو Optional می‌کنم. در پروژه واقعی Fieldهای مجاز رو هم جدا انتخاب می‌کنم.

**Follow-up** keyof، Indexed Access، Partial، Key Remapping و Conditional Types.

## 737. Type transformations — What does conditional infer extract?

infer در Conditional Type چه چیزی را استخراج می‌کند؟

> infer داخل Conditional Type اجازه می‌ده بخشی از یک Type Pattern رو استخراج کنم. Compiler در صورت Match شدن Pattern، Type مربوطه رو Infer می‌کنه و در Branch مثبت در دسترسم می‌ذاره.

**Example** برای استخراج نوع خروجی Function از T extends (...args:any[]) => infer R ? R : never استفاده می‌کنم. Utility Type استاندارد ReturnType همین نیاز رو پوشش می‌ده.

**Follow-up** Conditional Type، ReturnType، Parameters و Distributive Conditional Types.

## 738. Type transformations — How does Awaited help?

Awaited چه کمکی به نوع خروجی Promise می‌کند؟

> Awaited<T> نوع نهایی مقداری رو که از await به دست میاد مدل می‌کنه و Promiseهای Nested و Thenableهای سازگار رو هم باز می‌کنه. این Utility برای ترکیب Type نتیجه Async Functionها مفیده.

**Example** با Awaited<ReturnType<typeof loadUser>> نوع نتیجه User رو از Function موجود می‌گیرم و لازم نیست Contract خروجی رو دوباره دستی تعریف کنم.

**Follow-up** Promise<T>، Thenable، ReturnType و Type Inference.

## 739. Type safety — Why enable strictNullChecks?

چرا strictNullChecks را فعال کنیم؟

> strictNullChecks باعث می‌شه null و undefined Typeهای مستقل داشته باشن و نتونم بدون بررسی اون‌ها رو در Type عادی استفاده کنم. این کمک می‌کنه مسیرهای داده غایب یا Relation اختیاری قبل از Runtime مشخص بشن.

**Example** repository.findOne ممکنه null برگردونه. قبل از دسترسی به user.id وضعیت نبود User رو مدیریت می‌کنم تا API خطای قابل کنترل بده.

**Follow-up** Narrowing، Optional Chaining، Non-null Assertion و Nullable Contract.

## 740. Type safety — What does noUncheckedIndexedAccess add?

noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟

> noUncheckedIndexedAccess برای دسترسی‌هایی که وجود Key یا Index تضمین نشده، undefined رو به Type خروجی اضافه می‌کنه. در Dictionary و Array که داده Runtime دارد این موضوع جلوی فرض اشتباه وجود مقدار رو می‌گیره.

**Example** اگر handlers یک Record<string,Handler> باشه و Key از Request بیاد، Compiler مجبورم می‌کنه نبود Handler رو بررسی کنم.

**Follow-up** Index Signature، Array Bounds، Record و Type Narrowing.

## 741. Type safety — What does as const preserve?

as const چه اطلاعاتی را حفظ می‌کند؟

> as const از Widening بعضی Literalها جلوگیری می‌کنه و Literal Object Propertyها رو readonly و Array Literal رو Readonly Tuple در نظر می‌گیره. این یک Type-level Assertion هست و Runtime Object رو Freeze نمی‌کنه.

**Example** برای EVENT_TYPES = ['order.created','order.paid'] as const، با typeof EVENT_TYPES[number] یک Union دقیق از نام Eventها می‌سازم.

**Follow-up** Literal Widening، Readonly Tuple، Type Erasure و satisfies.

## 742. Type safety — How does satisfies differ from an annotation?

تفاوت satisfies با Type Annotation چیست؟

> satisfies بررسی می‌کنه Expression با Type مشخص‌شده سازگار باشه و در عین حال Type Infer شده خود Expression رو برای استفاده بعدی حفظ می‌کنه. Annotation عادی می‌تونه Type ظاهری متغیر رو عمومی‌تر کنه. satisfies هم Validation Runtime انجام نمی‌ده.

**Example** در یک Mapping از نوع Record<OrderStatus,Handler> از satisfies استفاده می‌کنم تا وجود همه Handlerها بررسی بشه و اطلاعات دقیق نوع هر Handler برای Type Inference باقی بمونه.

**Follow-up** Type Annotation، as Assertion، Literal Type Inference و Record.

## 743. Type safety — Can TypeScript validate incoming JSON alone?

آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟

> TypeScript Typeها رو هنگام Compile حذف می‌کنه و محتوای JSON ورودی رو در Runtime به‌طور خودکار بررسی نمی‌کنه. حتی اگر مقدار رو با Type مشخص دریافت کنم، ورودی نامعتبر هنوز می‌تونه وارد برنامه بشه. برای مرز HTTP، Queue یا API خارجی Schema Validation لازم دارم.

**Example** در NestJS با DTO و ValidationPipe یا Schema مثل Zod اعتبارسنجی می‌کنم و بعد داده معتبر رو به Domain Service پاس می‌دم.

**Follow-up** Type Erasure، DTO، ValidationPipe، Runtime Schema و unknown.

## 744. Modules and builds — CommonJS or ESM?

تفاوت CommonJS و ESM چیست؟

> CommonJS از require و module.exports استفاده می‌کنه و Load می‌تونه در زمان اجرا انجام بشه. ESM از import/export استاندارد و Static Dependency Graph و Live Binding پشتیبانی می‌کنه. Node.js هر دو رو بر اساس Extension و package.json و تنظیمات Runtime تفسیر می‌کنه.

**Example** اگر پروژه TypeScript رو به ESM منتقل کنم، moduleResolution و Extensionهای Import، Test Runner و Dependencyهای CommonJS رو هم بررسی می‌کنم.

**Follow-up** .mjs/.cjs، package.json type، import()، Top-level await و Module Cache.

## 745. Modules and builds — What does import type remove?

import type چه چیزی را از خروجی حذف می‌کند؟

> import type به Compiler اعلام می‌کنه Import فقط برای Type Checking استفاده می‌شه. این Import در JavaScript خروجی حذف می‌شه، پس از اون برای Runtime Dependency یا Constructor Token نمی‌تونم استفاده کنم.

**Example** Interface مربوط به PaymentGateway رو import type می‌کنم، ولی Symbol Token و Provider Class باید Value Import باشن تا NestJS در Runtime اون‌ها رو ببینه.

**Follow-up** Type Erasure، verbatimModuleSyntax، Value Import و Dependency Injection Metadata.

## 746. Modules and builds — Why can path aliases fail at runtime?

چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

> paths در TypeScript کمک می‌کنه Compiler نام Import رو Resolve کنه، اما به‌صورت پیش‌فرض مسیر Import خروجی رو برای Node.js بازنویسی نمی‌کنه. باید Runtime، Bundler یا Loader همون Alias رو بشناسه.

**Example** ممکنه import از '@/orders' در IDE درست باشه ولی اجرای dist با MODULE_NOT_FOUND شکست بخوره. از package imports یا تنظیم Runtime/Bundler هماهنگ استفاده می‌کنم.

**Follow-up** baseUrl، paths، moduleResolution، package.json imports و Build Output.

## 747. Modules and builds — Why avoid circular module imports?

چرا از Circular Import دوری کنیم؟

> Circular Module Import یعنی دو یا چند Module به شکل مستقیم یا غیرمستقیم همدیگه رو Import کنن. بسته به CommonJS یا ESM، Initialization ممکنه با Export ناقص یا TDZ مواجه بشه. اگر در NestJS Provider Cycle هم داشته باشیم باید چرخه فایل و DI رو جدا تشخیص بدیم.

**Example** اگر OrdersModule و PaymentsModule با Barrel File همدیگه رو Import می‌کنن، Import مستقیم و استخراج Contract یا Use Case مشترک رو بررسی می‌کنم.

**Follow-up** CommonJS partial exports، ESM Live Binding، forwardRef، Barrel File و Dependency Inversion.

## 748. Modules and builds — What is a declaration file?

فایل Declaration چیست؟

> Declaration File با پسوند .d.ts قرارداد Type یک Module یا API رو برای TypeScript تعریف می‌کنه بدون اینکه Implementation اجرایی ارائه بده. Compiler از اون برای IntelliSense و Type Checking استفاده می‌کنه. درستی Declaration باید با رفتار واقعی Runtime هماهنگ باشه.

**Example** برای کتابخانه JavaScript داخلی شرکت، فایل Declaration منتشر می‌کنم تا تیم‌های TypeScript امضا و Type خروجی SDK رو داشته باشن.

**Follow-up** declaration config، DefinitelyTyped، Ambient Module و API Compatibility.

## 749. Functional utilities — Debounce or throttle?

تفاوت Debounce و Throttle چیست؟

> Debounce در حالت Trailing بعد از توقف جریان رویداد برای مدت مشخص Function رو اجرا می‌کنه. Throttle در طول جریان، نرخ اجرا رو محدود می‌کنه. انتخاب Leading/Trailing و Cleanup Timer باید بر اساس رفتار مطلوب انجام بشه.

**Example** در Dashboard از Throttle برای انتشار خلاصه تغییرات هر ۲۵۰ میلی‌ثانیه استفاده می‌کنم. برای پردازش آخرین تغییر Config، Debounce می‌ذارم.

**Follow-up** Timer Cleanup، Leading/Trailing، Max Wait و Rate Limit توزیع‌شده.

## 750. Functional utilities — When does memoization work?

Memoization چه زمانی مناسب است؟

> Memoization نتیجه محاسبه رو بر اساس ورودی ذخیره می‌کنه تا اجرای دوباره با ورودی یکسان هزینه کمتری داشته باشه. برای Pure Function پرهزینه و ورودی تکرارشونده مفیده. باید Key، Invalidations و ظرفیت رو مشخص کنم تا نتیجه کهنه یا رشد حافظه نداشته باشم.

**Example** برای Parse کردن Ruleهای ثابت تخفیف، نتیجه Parse رو با Version Rule Cache می‌کنم و ظرفیت محدودی می‌ذارم. داده‌ای که هر بار تغییر می‌کنه از Cache حذف می‌شه.

**Follow-up** Pure Function، Cache Key، TTL/LRU، Cache Hit Ratio و Memory Leak.

## 751. Functional utilities — What is currying?

Currying چیست؟

> Currying یک Function چندآرگومانی رو به زنجیره Functionهای تک‌آرگومانی تبدیل می‌کنه. هر مرحله با Closure ورودی قبلی رو نگه می‌داره و Function تخصصی‌تر می‌سازه. Partial Application مشابه این تکنیکه اما الزاماً ساختار تک‌آرگومانی نداره.

**Example** در Logger، createLog = service => level => message => ... تعریف می‌کنم و برای Orders یک Logger با service و level ثابت می‌سازم.

**Follow-up** Higher-order Function، Closure، Partial Application و Composition.

## 752. Functional utilities — Why prefer a pure transformation?

چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟

> Pure Function برای ورودی مشخص نتیجه قابل پیش‌بینی می‌ده و Side Effect قابل مشاهده روی محیط بیرونی ایجاد نمی‌کنه. این ویژگی تست Unit و استفاده مجدد رو ساده می‌کنه. Boundaryهای I/O رو جدا نگه می‌دارم تا منطق Domain قابل آزمون بمونه.

**Example** محاسبه مبلغ سفارش رو به Functionی با ورودی قیمت و تخفیف و خروجی Amount تبدیل می‌کنم. ذخیره دیتابیس و ارسال Event در Application Service انجام می‌شه.

**Follow-up** Determinism، Side Effect، Immutability، Domain Logic و Testability.

## 753. Functional utilities — How do you avoid stale closure state?

چطور از وضعیت قدیمی داخل Closure جلوگیری کنیم؟

> Closure به Bindingهای Scope محل تعریف خودش دسترسی داره. اگر Callback با State یا Snapshot قدیمی ساخته شده باشه، ممکنه در اجرای بعدی هم اطلاعات قدیمی رو مصرف کنه. برای جلوگیری، داده متغیر رو در زمان اجرا بگیرم یا Callback رو با Dependencyهای درست دوباره ایجاد کنم.

**Example** در Job زمان‌بندی‌شده به‌جای Capture کردن Config اولیه، هنگام هر اجرا Config فعلی رو از Provider می‌گیرم. برای Eventی که باید Snapshot تاریخی داشته باشه، Version صریح ذخیره می‌کنم.

**Follow-up** Lexical Binding، Snapshot vs Live State، Callback Lifecycle و Stale Data.

## 1666. How does the Event Loop work in JavaScript?

Event Loop در JavaScript چگونه کار می‌کند؟

> Event Loop مکانیزمیه که به JavaScript اجازه می‌ده در یک Thread، اجرای کد و رسیدگی به عملیات Asynchronous رو مدیریت کنه. کد Synchronous روی Call Stack اجرا می‌شه و عملیات‌هایی مثل Network I/O توسط Runtime و سیستم‌عامل مدیریت می‌شن. وقتی Stack آزاد شد، Runtime می‌تونه Callbackهای آماده رو اجرا کنه. Microtaskها مثل Promise.then و queueMicrotask قبل از رفتن سراغ Task بعدی پردازش می‌شن. در Node.js، libuv این گردش رو در Phaseهایی مثل poll، check و timers مدیریت می‌کنه. اگر یک Callback محاسبه سنگین یا حلقه طولانی داشته باشه، حتی درخواست‌های کاملاً مستقل هم منتظر می‌مونن.

**Example** فرض کن توی API همزمان منتظر پاسخ دیتابیس هستیم و یک Timer هم داریم. در کد زیر خروجی A، D، C و B هست. Promise از Microtask Queue اجرا می‌شه و setTimeout با Delay صفر هم باید منتظر فرصت اجرای Timer بمونه.

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

**Follow-up** Call Stack، Microtask Queue، process.nextTick، setImmediate، Event Loop Lag و Starvation. ترتیب nextTick و Microtask در ESM و CommonJS می‌تونه متفاوت باشه.

**کلیدواژه‌ها** event loop call stack microtask macrotask task queue timers poll libuv ایونت لوپ ترتیب اجرای جاوا اسکریپت

## 1667. What is a Closure and how can it cause a memory leak?

Closure چیست و چطور می‌تواند باعث Memory Leak شود؟

> Closure یعنی یک Function به Lexical Environment محل تعریف خودش دسترسی داره، حتی وقتی اجرای Function بیرونی تموم شده. این ویژگی برای نگه‌داری State خصوصی، Factory Function و Callback خیلی کاربردیه. مشکل حافظه وقتی ایجاد می‌شه که خود Closure از یک Reference زنده قابل دسترسی بمونه و داده‌هایی رو Capture کرده باشه که دیگه بهشون نیاز نداریم. چون Garbage Collector بر اساس Reachability تصمیم می‌گیره، تا وقتی اون مسیر برقرار باشه داده‌ها قابل جمع‌آوری نیستن. برای حل مشکل باید Lifecycle اون Callback و Referenceها رو مدیریت کنیم.

**Example** در WebSocket برای هر Client یک Listener روی EventEmitter مشترک ثبت می‌کنم. اگر موقع Disconnect حذفش نکنم، خود Listener ممکنه Socket و داده‌های Session رو زنده نگه داره. با همون Function Reference حذفش می‌کنم.

```js
function register(bus, socket) {
  const listener = data => socket.send(data);
  bus.on('message', listener);
  socket.once('close', () => bus.off('message', listener));
}
```

**Follow-up** Lexical Scope، Captured Variables، Garbage Collector، Retaining Path، listenerCount و تفاوت Closure معمولی با Memory Leak.

**کلیدواژه‌ها** closure lexical environment lexical scope captured variables memory leak listener کلوژر نشت حافظه

## 1668. What are the differences between Promise.all, allSettled, race and any?

تفاوت Promise.all، Promise.allSettled، Promise.race و Promise.any چیست؟

> انتخاب این چهار متد به قرارداد کاری ما بستگی داره. Promise.all وقتی مناسبه که نتیجه همه عملیات‌ها رو لازم داریم و با اولین Rejection خروجی Reject می‌شه. allSettled منتظر نتیجه همه می‌مونه و برای هر مورد status و value یا reason می‌ده. race با اولین Promise که Settle بشه نتیجه می‌ده، چه موفق چه ناموفق. any اولین Fulfillment رو برمی‌گردونه و اگر همه Fail بشن با AggregateError رد می‌شه. هیچ‌کدوم به‌خودی‌خود عملیات‌های باقی‌مونده رو Cancel نمی‌کنن یا محدودیت Concurrency نمی‌ذارن.

**Example** در Checkout برای دریافت همزمان قیمت و موجودی از all استفاده می‌کنم، چون هردو لازمن. در داشبورد سفارش‌ها و اعلان‌ها مستقلن، پس allSettled اجازه می‌ده بخش سالم نمایش داده بشه. برای Timeout واقعی درخواست از AbortSignal کمک می‌گیرم.

```js
async function loadDashboard(getOrders, getAlerts) {
  const [orders, alerts] = await Promise.allSettled([getOrders(), getAlerts()]);
  return { orders, alerts };
}
```

**Follow-up** Fail-fast، AggregateError، حفظ ترتیب نتایج، AbortController، Bounded Concurrency و اثر جانبی درخواست‌های باقی‌مونده.

**کلیدواژه‌ها** promise.all promise.allSettled promise.race promise.any aggregateerror fail fast fulfillment rejection concurrency پرامیس

## 1669. What is the difference between Shallow Copy and Deep Copy?

تفاوت Shallow Copy و Deep Copy چیست؟

> Shallow Copy یک Container جدید می‌سازه اما مقادیر Reference در سطح اول رو همون‌طور منتقل می‌کنه. به همین دلیل اگر Property داخلی از نوع Object یا Array باشه، تغییر اون می‌تونه روی Object اصلی هم اثر بذاره. Deep Copy ساختار داخلی رو هم کپی می‌کنه تا وابستگی به Objectهای Nested اصلی از بین بره. برای داده‌های سازگار با Structured Clone Algorithm می‌تونم از structuredClone استفاده کنم. این API از Map، Date و Circular Reference پشتیبانی می‌کنه ولی برای Functionها یا حفظ Prototype سفارشی Class انتخاب مناسبی نیست. برای تغییر یک بخش از State، معمولاً Structural Sharing هزینه کمتری داره.

**Example** در سیستم سفارش، اگر برای پیش‌نمایش آدرس ارسال فقط Order رو Spread کنم، تغییر city آدرس اصلی رو هم عوض می‌کنه. برای تغییر محدود، خود address رو هم Copy می‌گیرم یا برای ساختار داده ساده از structuredClone استفاده می‌کنم.

```js
const order = { id: 1, address: { city: 'Tehran' } };
const shallow = { ...order };
shallow.address.city = 'Shiraz'; // order.address.city changes
const deep = structuredClone(order);
deep.address.city = 'Tabriz'; // does not change order
```

**Follow-up** Spread، Object.assign، Circular Reference، JSON serialization، Structured Clone Algorithm و Structural Sharing.

**کلیدواژه‌ها** shallow copy deep copy structuredClone spread reference immutability کپی سطحی کپی عمیق

## 1670. What are the differences between var, let and const, and what is TDZ?

تفاوت var، let و const چیست و Temporal Dead Zone یا TDZ چه مفهومی دارد؟

> var دارای Function Scope هست و Binding اون در شروع Scope با undefined مقداردهی می‌شه. var رو در همون Function می‌شه دوباره Declare کرد، اما ساخت Binding هم‌نام با let یا const در همون Block خطاست. let و const از ورود به Block تا رسیدن اجرا به Declaration در Temporal Dead Zone قرار دارن و در این بازه دسترسی به Binding باعث ReferenceError می‌شه. let اجازه Reassign داره، const بعد از Initialization اجازه Reassign نمی‌ده، ولی Propertyهای Object هنوز قابل Mutation هستن. برای Binding ثابت const و برای شمارنده یا State متغیر let انتخاب می‌کنم.

**Example** در ثبت Callback برای شناسایی Batchهای پردازش، var یک Binding مشترک در Function ایجاد می‌کنه و همه Callbackها ممکنه آخرین Index رو ببینن. let در هر Iteration یک Binding جدا می‌سازه.

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0 1 2
```

**Follow-up** Hoisting، Lexical Environment، TDZ و typeof، Closure در Loop، تفاوت Binding و Object Mutation.

**کلیدواژه‌ها** var let const TDZ temporal dead zone hoisting block scope function scope declaration

## 1671. How is this determined in JavaScript and how do Arrow Functions differ?

مقدار this در JavaScript چگونه تعیین می‌شود و Arrow Function چه تفاوتی دارد؟

> در Function معمولی، مقدار this به Call Site بستگی داره. اگر متد رو به شکل service.run() اجرا کنم، Receiver همون service هست، اما اگر متد رو جدا کنم و به‌صورت مستقل صدا بزنم، در Strict Mode مقدار this می‌تونه undefined باشه. Arrow Function Binding مستقل برای this نداره و مقدارش رو از Lexical Scope بیرونی می‌گیره. به همین دلیل call، apply یا bind نمی‌تونن this اون رو تغییر بدن. تفاوت دیگه اینه که Arrow Function قابل استفاده به‌عنوان Constructor نیست و arguments مستقل هم نداره.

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

**کلیدواژه‌ها** this arrow function lexical this regular function call site receiver bind context

## 1672. What is the Prototype Chain in JavaScript?

Prototype Chain در JavaScript چیست؟

> هر Object معمولی در JavaScript یک Prototype داخلی داره که می‌تونه به Object دیگه یا null اشاره کنه. وقتی Property رو می‌خونم، موتور اول خود Object رو بررسی می‌کنه و اگر پیدا نشه، در Prototype Chain به سمت بالا حرکت می‌کنه. اگر تا null هم پیدا نشه معمولاً undefined برمی‌گرده. Classهای JavaScript هم از همین مکانیزم برای Inheritance و اشتراک Methodها استفاده می‌کنن. مثلاً Method کلاس معمولاً روی Class.prototype قرار داره و بین Instanceها مشترکه، درحالی‌که Propertyهای ساخته‌شده در Constructor روی هر Instance جدا هستن.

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

**کلیدواژه‌ها** prototype chain inheritance object.getPrototypeOf class prototype پروتوتایپ ارث بری

## 1673. How does async/await work with Promises?

async/await چگونه کار می‌کند و چه تفاوتی با Promise دارد؟

> async/await یک Syntax روی Promiseهاست که جریان کد Asynchronous رو قابل خواندن‌تر می‌کنه. Function علامت‌گذاری‌شده با async همیشه Promise برمی‌گردونه. وقتی به await می‌رسیم، ادامه همون Function Suspend می‌شه و کنترل به Caller برمی‌گرده. بعد از آماده شدن مقدار، ادامه Function به‌صورت Microtask اجرا می‌شه. اگر Promise رد بشه، await خطا رو در همون نقطه Throw می‌کنه و می‌شه با try/catch مدیریتش کرد. await باعث Block شدن Main Thread نمی‌شه، ولی محاسبات Synchronous قبل یا بعدش همچنان می‌تونن Event Loop رو Block کنن.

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

**کلیدواژه‌ها** async await promise microtask asynchronous error handling sequential concurrent async function

## 1674. How does the Garbage Collector reclaim memory, and when does it retain objects?

Garbage Collector چگونه حافظه را آزاد می‌کند و چه زمانی نمی‌تواند یک Object را حذف کند؟

> Garbage Collector در JavaScript حافظه رو بر اساس Reachability مدیریت می‌کنه. موتور از GC Rootهایی مثل Stack فعال، Global و Referenceهای زنده Runtime شروع می‌کنه و Objectهای قابل دسترسی رو Mark می‌کنه. Objectهایی که دیگه از این مسیرها قابل دسترسی نیستن می‌تونن جمع‌آوری بشن. V8 از تکنیک‌هایی مثل Generational GC هم استفاده می‌کنه، چون بیشتر Objectهای کوتاه‌عمر زود از بین می‌رن. اگر Object از نظر منطق برنامه بلااستفاده باشه ولی هنوز داخل Cache، Listener یا Closure طولانی‌عمر نگه داشته بشه، Garbage Collector نمی‌تونه اون رو جمع‌آوری کنه. حتی Circular Reference بدون مسیر از GC Root قابل جمع‌آوریه.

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

**کلیدواژه‌ها** garbage collector garbage collection GC reachability mark sweep memory retention gc roots heap snapshot

## 1675. How can JavaScript handle concurrent I/O despite being single-threaded?

با وجود Single-thread بودن JavaScript، چطور عملیات I/O هم‌زمان انجام می‌شوند؟

> در Node.js اجرای JavaScript برای هر Event Loop معمولاً روی یک Thread انجام می‌شه، اما تمام کار Runtime محدود به اون Thread نیست. Network I/O معمولاً با امکانات Non-blocking سیستم‌عامل مدیریت می‌شه. عملیات‌هایی مثل Async File System، بعضی DNSها مثل dns.lookup، Crypto و Zlib از libuv Thread Pool استفاده می‌کنن. بعد از آماده شدن نتیجه، Callback مربوطه روی Event Loop اجرا می‌شه. این تقسیم مسئولیت باعث می‌شه تعداد زیادی Request منتظر I/O باشن بدون اینکه برای هر Request یک Thread جدا لازم داشته باشیم. برای CPU-bound JavaScript سنگین باید از Worker Thread یا Process جدا استفاده کنم.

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

**کلیدواژه‌ها** single thread single-threaded non blocking IO I/O libuv thread pool parallelism همزمانی

## 1676. What is the difference between == and === in JavaScript?

تفاوت == و === در JavaScript چیست؟

> === از Strict Equality استفاده می‌کنه و بین Typeهای متفاوت تبدیل ضمنی انجام نمی‌ده. مثلاً عدد 5 و String با محتوای 5 برابر نیستن. == از قواعد Abstract Equality و Type Coercion استفاده می‌کنه. این قواعد همیشه به یک تبدیل ساده و مشترک محدود نیستن. برای Backend معمولاً === رو انتخاب می‌کنم تا رفتار شرط‌ها پیش‌بینی‌پذیر باشه. اگر داده از Query String یا API اومده، اول Validation و تبدیل Type رو صریح انجام می‌دم. برای Objectها هر دو مقایسه بر اساس Identity هستن، نه برابری محتوای Propertyها.

**Example** شناسه ارسال‌شده از Query String به شکل '42' دریافت می‌شه ولی شناسه دیتابیس number هست. در DTO اون رو تبدیل و اعتبارسنجی می‌کنم و بعد با === بررسی می‌کنم.

```js
console.log(5 == '5', 5 === '5'); // true false
console.log(null == undefined, null === undefined); // true false
console.log({ id: 1 } === { id: 1 }); // false
```

**Follow-up** Type Coercion، Object.is، NaN، -0، SameValueZero و کاربرد آگاهانه value == null.

**کلیدواژه‌ها** == === equality strict equality loose equality coercion مقایسه برابری

## 1677. How do null, undefined and NaN differ?

تفاوت null، undefined و NaN چیست؟

> undefined معمولاً یعنی Binding هنوز مقدار نگرفته یا Property موردنظر وجود نداره. null یک مقدار صریحه که برای نشان دادن نبود مقدار یا پاک شدن یک رابطه استفاده می‌کنیم. NaN یک مقدار ویژه از نوع number هست که نتیجه محاسبه یا تبدیل عددی نامعتبر رو نشون می‌ده. حتی NaN === NaN هم false می‌شه و برای تشخیصش Number.isNaN رو استفاده می‌کنم، چون Type Coercion انجام نمی‌ده. در طراحی API باید قرارداد null و undefined مشخص باشه، به‌خصوص در PATCH که نبود فیلد با درخواست پاک کردن اون فرق داره.

**Example** در PATCH پروفایل، اگر nickname ارسال نشده باشه مقدار قبلی رو حفظ می‌کنم ولی nickname: null می‌تونه درخواست پاک کردن لقب باشه. ورودی age رو هم تبدیل و با Number.isFinite و محدوده معتبر بررسی می‌کنم.

```js
console.log(typeof undefined, typeof null, typeof NaN); // undefined object number
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN('oops')); // false
```

**Follow-up** Nullish Coalescing، Optional Chaining، JSON.stringify، strictNullChecks و Number.isFinite.

**کلیدواژه‌ها** null undefined NaN Number.isNaN nullish missing value patch

## 1678. What are the differences between Map and WeakMap?

تفاوت Map و WeakMap چیست؟

> Map یک Collection از Key و Value هست و Key می‌تونه از هر Type باشه. Map نسبت به Keyها Strong Reference نگه می‌داره و قابلیت Iterate شدن، size و حذف صریح داره. WeakMap برای اطلاعاتی مناسبه که Lifecycle اون‌ها به یک Object وابسته‌ست. Key باید Object یا در Runtimeهای جدید Non-registered Symbol باشه و صرفاً قرار داشتن در WeakMap مانع Garbage Collection اون Key نمی‌شه. WeakMap به همین دلیل size و پیمایش Keyها رو نداره، چون نمی‌خوایم نتیجه اجرای برنامه به زمان غیرقابل پیش‌بینی GC وابسته بشه.

**Example** اگر برای هر Request Object یک Metadata موقت ثبت کنم، WeakMap اجازه می‌ده وقتی Request از Scope خارج شد و Reference زنده‌ای باقی نموند، داده وابسته هم قابل جمع‌آوری بشه. برای Cache سفارش با Key عددی از Map همراه با سیاست TTL یا LRU استفاده می‌کنم.

```js
const metadata = new WeakMap();
let req = { id: 'r-1' };
metadata.set(req, { startedAt: Date.now() });
req = null; // eligible for GC if no other reference exists
```

**Follow-up** Strong/Weak Reference، Ephemeron، WeakSet، Non-registered Symbol و تفاوت WeakMap با Cache دارای TTL.

**کلیدواژه‌ها** map weakmap weak map strong reference garbage collection metadata keys

## 1679. What is the difference between Set and Array?

تفاوت Set و Array چیست؟

> Array برای یک Sequence از داده‌ها مناسبه، می‌تونه مقدار تکراری داشته باشه و با Index به اعضاش دسترسی داریم. Set برای نگه‌داری مقدارهای Unique و Membership Test طراحی شده و ترتیب درج رو حفظ می‌کنه. Set.has معمولاً از جست‌وجوی خطی Array.includes سریع‌تره، مخصوصاً وقتی بررسی عضویت زیاد داریم. برابری Set بر اساس SameValueZero هست، پس دو Object با محتوای مشابه ولی Identity جدا، دو عضو مستقل محسوب می‌شن. انتخاب به نوع کاری که روی داده انجام می‌دم بستگی داره.

**Example** برای جلوگیری از ارسال چند اعلان تکراری در یک Batch، شناسه Userها رو با Set یکتا می‌کنم. Deduplication بین چند Pod یا Retry یک Job رو باید با شناسه Idempotency و ذخیره مشترک مدیریت کنم.

```js
const ids = [2, 3, 2, 4];
const uniqueIds = [...new Set(ids)]; // [2, 3, 4]
console.log(new Set([{ id: 2 }, { id: 2 }]).size); // 2
```

**Follow-up** SameValueZero، Set.has، Array.includes، Deduplication با Key و حافظه مصرفی Collectionها.

**کلیدواژه‌ها** Set Array unique membership deduplication samevaluezero set.has array.includes

## 1680. What are the differences between call, apply and bind?

تفاوت call، apply و bind در JavaScript چیست؟

> هر سه روی Function معمولی برای کنترل this استفاده می‌شن. call و apply همون لحظه Function رو Invoke می‌کنن. call آرگومان‌ها رو جداگانه می‌گیره و apply اون‌ها رو به شکل Array یا Array-like دریافت می‌کنه. bind یک Function جدید برمی‌گردونه که this و در صورت نیاز چند آرگومان اون از قبل مشخص شدن. این مورد برای حفظ Receiver در Callback یا Partial Application کاربرد داره. وقتی Function از نوع Arrow باشه، مقدار this از Lexical Scope میاد و این سه متد نمی‌تونن اون رو Override کنن.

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

**کلیدواژه‌ها** call apply bind this binding receiver partial application function prototype

## 1681. How do Synchronous and Asynchronous execution differ?

تفاوت Synchronous و Asynchronous چیست؟

> در اجرای Synchronous، Caller منتظر می‌مونه Function تمام بشه و بعد دستور بعدی رو اجرا می‌کنه. در مدل Asynchronous، نتیجه ممکنه بعداً آماده بشه و Caller در این فاصله کار دیگه‌ای انجام بده. در JavaScript نتیجه معمولاً با Callback یا Promise دریافت می‌شه. Asynchronous بودن به‌تنهایی نشون نمی‌ده کار روی چند Thread اجرا می‌شه، یا اینکه کد هیچ‌وقت Block نمی‌کنه. اگر یک تابع async خودش محاسبه سنگین داشته باشه، اون بخش کد هنوز روی Thread اجراکننده Event Loop اجرا می‌شه.

**Example** خواندن فایل با fs.readFileSync داخل HTTP Handler باعث می‌شه بقیه Requestها هم معطل بشن. با fs.promises.readFile و await می‌تونم فقط ادامه همون Handler رو منتظر نگه دارم تا Event Loop به سایر درخواست‌ها رسیدگی کنه.

```js
console.log('start');
setTimeout(() => console.log('timer'), 0);
console.log('end'); // start, end, timer
```

**Follow-up** Blocking vs Non-blocking، Concurrency vs Parallelism، Event Loop و CPU-bound vs I/O-bound.

**کلیدواژه‌ها** synchronous asynchronous sync async blocking non blocking callback event loop

## 1682. How do forEach, map and filter differ?

تفاوت forEach، map و filter چیست؟

> forEach برای انجام Side Effect روی اعضای Array مناسبه و نتیجه Callbackها رو جمع نمی‌کنه. map برای Transformation استفاده می‌شه و یک Array جدید با طول مشابه ورودی می‌سازه. filter یک Array جدید شامل اعضایی می‌سازه که Predicate اون‌ها Truthy باشه. هیچ‌کدوم Objectهای داخل Array رو Deep Copy نمی‌کنن. نکته مهم سمت Backend اینه که forEach منتظر Promise برگشتی از Callback async نمی‌مونه و map با Callback async یک Array از Promiseها می‌ده. بنابراین برای انتظار ترتیبی از for...of همراه await و برای اجرای همزمان محدود از Worker Pool یا Promise.all استفاده می‌کنم.

**Example** برای آماده کردن Response سفارش، اول موارد فعال رو filter می‌کنم و بعد فقط فیلدهای DTO رو map می‌کنم. اگر برای هر سفارش لازم باشه I/O انجام بدم باید رفتار Await و Concurrency رو جدا مدیریت کنم.

```js
const orders = [{id: 1, active: true}, {id: 2, active: false}];
const dto = orders.filter(order => order.active).map(({id}) => ({id}));
orders.forEach(order => console.log(order.id));
```

**Follow-up** Side Effect، reduce، find، Sparse Array، async map و forEach(async) در مقابل for...of.

**کلیدواژه‌ها** forEach map filter array methods async loop transformation predicate

## 1683. What is the difference between Object.freeze and Object.seal?

تفاوت Object.freeze و Object.seal چیست؟

> Object.seal باعث می‌شه Object قابل Extend نباشه و Propertyهای موجود Non-configurable بشن. بنابراین نمی‌تونم Property اضافه یا حذف کنم، ولی اگر یک Data Property هنوز Writable باشه می‌تونم مقدارش رو تغییر بدم. Object.freeze علاوه بر این‌ها Data Propertyهای موجود رو Non-writable می‌کنه. هر دو Shallow هستن و به‌صورت خودکار Objectهای Nested رو محدود نمی‌کنن. همچنین Accessor Setter یا Internal Slotهایی مثل Map به این شکل الزاماً Immutable نمی‌شن. برای Config ساده و ثابت freeze مناسبه، ولی برای تضمین Immutability عمیق باید ساختار داده رو هم بررسی کنم.

**Example** تنظیمات Worker رو Freeze می‌کنم تا مقدار مستقیم concurrency تغییر نکنه، اما اگر تنظیمات Nested داشته باشه باید اون Object داخلی رو هم جدا مدیریت کنم.

```js
const config = Object.freeze({ concurrency: 5, retry: { max: 3 } });
config.retry.max = 4; // nested object can still change
const state = Object.seal({ count: 0 });
state.count++; // allowed
```

**Follow-up** Object.preventExtensions، Property Descriptor، writable، configurable، Shallow Freeze و Strict Mode.

**کلیدواژه‌ها** object.freeze object.seal descriptor writable configurable deep freeze immutability

## 1684. What is a Symbol and how does it differ from a String property key?

Symbol چیست و چه تفاوتی با String به‌عنوان Object Key دارد؟

> Symbol یک Primitive Type هست که برای تولید Identity مستقل کاربرد داره. هر بار Symbol('name') یک مقدار متفاوت می‌سازه، حتی اگر Description یکی باشه. Object Property Key می‌تونه String یا Symbol باشه. Symbol برای جلوگیری از Key Collision مناسبه و در Object.keys یا for...in نمایش داده نمی‌شه، ولی Reflect.ownKeys و Object.getOwnPropertySymbols می‌تونن اون رو ببینن. Symbol.for برعکس Symbol معمولی از Registry مشترک استفاده می‌کنه و برای یک Key مشخص همون Symbol رو می‌ده. Symbol برای قراردادی مثل Symbol.iterator و شناسه Dependency Injection هم کاربردیه.

**Example** در NestJS برای دو Provider با قراردادهای مشابه از Symbol Token استفاده می‌کنم تا اسم String یکسان به Provider دیگری اشاره نکنه. Symbol تعریف‌شده رو Export می‌کنم و همه Moduleها همون Identity رو Import می‌کنن.

```js
const PAYMENT_GATEWAY = Symbol('gateway');
const LOG_GATEWAY = Symbol('gateway');
console.log(PAYMENT_GATEWAY === LOG_GATEWAY); // false
console.log(Symbol.for('gateway') === Symbol.for('gateway')); // true
```

**Follow-up** Symbol.for، Symbol.keyFor، Symbol.iterator، Reflect.ownKeys، Serialization و Identity در Provider Token.

**کلیدواژه‌ها** symbol symbol.for symbol.keyFor object key unique token symbol.iterator reflect ownkeys

## 1685. What is Immutability and why is it useful in backend applications?

Immutability چیست و چرا در پروژه‌های Backend اهمیت دارد؟

> Immutability یعنی State یک مقدار بعد از ساخته شدن مستقیماً تغییر نکنه و برای نمایش تغییر، مقدار یا ساختار جدید بسازیم. این رویکرد Side Effectهای ناخواسته رو کم می‌کنه و مقایسه تغییرات و تست Domain Logic رو راحت‌تر می‌کنه. برای Objectهای Nested باید بخش‌هایی که تغییر می‌کنن جداگانه Copy بشن؛ Spread ساده فقط Shallow Copy هست. Immutability همیشه به معنی Deep Copy کل ساختار نیست. با Structural Sharing می‌تونم بخش‌های تغییر نکرده رو مشترک نگه دارم و هزینه Allocation رو کنترل کنم.

**Example** در Order Domain برای تغییر وضعیت، یک Snapshot جدید از سفارش با status جدید می‌سازم. Snapshot قبلی برای Audit یا مقایسه تغییرات موجود می‌مونه. اگر چند Request همزمان Order رو تغییر بدن همچنان به Optimistic Lock یا Transaction نیاز دارم.

```js
const order = { id: 3, status: 'pending', items: [10, 20] };
const paid = { ...order, status: 'paid' };
console.log(order.status, paid.status); // pending paid
```

**Follow-up** Pure Function، Structural Sharing، Object.freeze، Mutation، Optimistic Concurrency و تفاوت Immutability با const.

**کلیدواژه‌ها** immutability immutable mutation structural sharing side effect state تغییرناپذیری

## 1686. How does Object.create differ from the new operator?

تفاوت Object.create و استفاده از new چیست؟

> Object.create یک Object با Prototype مشخص می‌سازه و به شکل اختیاری Property Descriptor هم دریافت می‌کنه. اون Prototype می‌تونه Object دلخواه یا null باشه. new علاوه بر ساخت Instance و اتصال Prototype، Constructor رو اجرا می‌کنه تا Initialization انجام بشه. در Constructor Function معمولی اگر به‌صراحت یک Object برگردونم، همون Object می‌تونه نتیجه new باشه. وقتی مدل Data یا Service نیاز به Initialization و Invariant داره از Class یا Factory استفاده می‌کنم و برای کنترل مستقیم Prototype یا ساخت Dictionary بدون Prototype از Object.create کمک می‌گیرم.

**Example** در یک Job، new Job(id) باعث اجرای Constructor و تنظیم id می‌شه. Object.create(Job.prototype) فقط Prototype رو وصل می‌کنه و id بدون Initialization می‌مونه.

```js
class Job { constructor(id) { this.id = id; } }
const a = new Job(10);
const b = Object.create(Job.prototype);
console.log(a.id, b.id); // 10 undefined
```

**Follow-up** Constructor، new.target، Prototype Chain، Object.create(null)، instanceof و Property Descriptor.

**کلیدواژه‌ها** Object.create new constructor prototype instance instantiation object.create(null)

## 1687. What is the difference between for...in and for...of?

تفاوت for...in و for...of چیست؟

> for...in روی String Keyهای Enumerable یک Object پیمایش می‌کنه و Propertyهای Enumerable ارث‌رسیده از Prototype رو هم می‌تونه ببینه. for...of از Iterator Protocol استفاده می‌کنه و مقدارهای یک Iterable مثل Array، Map، Set یا String رو به ترتیب Iterator می‌گیره. Object معمولی به شکل پیش‌فرض Iterable نیست. اگر هدف فقط Propertyهای متعلق به خود Object باشه، معمولاً Object.keys یا Object.entries رو استفاده می‌کنم. وقتی لازم باشه داخل Loop منتظر I/O بمونم، for...of همراه await رفتار ترتیبی قابل پیش‌بینی داره.

**Example** در تبدیل یک جدول تنظیمات، Object.entries رو استفاده می‌کنم تا Property ارث‌رسیده ناخواسته وارد پردازش نشه. برای پردازش ترتیبی Itemهای سفارش از for...of استفاده می‌کنم.

```js
const options = Object.create({ inherited: true });
options.limit = 20;
for (const key in options) console.log(key); // limit, inherited
for (const [key, value] of Object.entries(options)) console.log(key, value);
```

**Follow-up** Enumerable، Object.hasOwn، Iterator Protocol، Symbol.iterator و for await...of.

**کلیدواژه‌ها** for in for of for...in for...of iterable enumerable loop iterator object.entries

## 1688. What is the difference between Debounce and Throttle?

تفاوت Debounce و Throttle چیست؟

> Debounce و Throttle برای کنترل تعداد اجرای یک Function در برابر جریان Eventها استفاده می‌شن. Debounce در حالت Trailing صبر می‌کنه تا برای یک بازه مشخص Event جدیدی نرسه و بعد Function رو اجرا می‌کنه. Throttle اجازه می‌ده Function در طول جریان Eventها با Rate محدود اجرا بشه. انتخاب Leading یا Trailing تعیین می‌کنه شروع یا آخر یک بازه چطور مدیریت بشه. هر دو در یک Process می‌تونن مفید باشن، ولی در سیستم چند Pod برای محدود کردن نرخ سراسری باید از Shared State یا Rate Limiter توزیع‌شده استفاده کنم.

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

**کلیدواژه‌ها** debounce throttle rate limit leading trailing timer batching

## 1689. What is Currying in JavaScript?

Currying چیست و چه کاربردی دارد؟

> Currying یعنی تبدیل Function چندآرگومانی به زنجیره‌ای از Functionهای تک‌آرگومانی، به‌طوری که هر مرحله بخشی از ورودی رو دریافت کنه. Function داخلی به کمک Closure مقادیر قبلی رو نگه می‌داره. از این الگو برای Composition و ساخت Functionهای تخصصی‌تر با تنظیمات از پیش مشخص استفاده می‌کنم. Partial Application مفهوم نزدیکیه که در اون چند آرگومان یک Function رو از قبل ثابت می‌کنیم، ولی الزاماً همه Functionهای زنجیره تک‌آرگومانی نیستن. برای من معیار استفاده از این تکنیک خوانایی و Reusability هست.

**Example** در سیستم محاسبه مالیات می‌تونم نرخ ثابت یک گروه کالا رو یک بار تنظیم کنم و تابع حاصل رو روی لیست مبالغ اجرا کنم. برای پول واقعی بهتره مبلغ رو با واحد کوچک پول یا Decimal دقیق و سیاست Rounding محاسبه کنم.

```js
const addFee = rate => amount => amount + Math.round(amount * rate);
const withServiceFee = addFee(0.05);
console.log([1000, 2000].map(withServiceFee)); // [1050, 2100]
```

**Follow-up** Closure، Partial Application، Higher-order Function، Function Composition و Pure Function.

**کلیدواژه‌ها** currying curry partial application closure function composition higher order function

## 1690. How does WeakRef differ from a normal Strong Reference?

تفاوت WeakRef و Reference معمولی چیست؟

> Strong Reference می‌تونه باعث بشه Object از مسیر GC Root همچنان Reachable بمونه. WeakRef فقط یک Reference ضعیف به Target نگه می‌داره و اگر Strong Reference دیگه‌ای وجود نداشته باشه، Target می‌تونه توسط Garbage Collector جمع‌آوری بشه. با deref مقدار رو می‌گیرم که ممکنه Object یا undefined باشه. زمان GC قطعی نیست، بنابراین منطق اصلی برنامه و Lifecycle منابعی مثل Socket، File Handle و Database Connection رو به WeakRef یا FinalizationRegistry وابسته نمی‌کنم. برای این منابع Cleanup صریح لازم داریم.

**Example** در Cache اختیاری برای نتیجه Parsing یک Object بزرگ، اگر deref مقدار نده می‌تونم نتیجه رو دوباره بسازم. برای جلوگیری از رشد Keyهای خود Cache همچنان سیاست محدودیت حافظه یا TTL لازم دارم.

```js
let result = { parsed: [1, 2, 3] };
const ref = new WeakRef(result);
result = null;
// Later, deref may return the object or undefined.
console.log(ref.deref());
```

**Follow-up** Strong Reference، WeakMap، FinalizationRegistry، Non-deterministic GC، زمان اعتبار نتیجه deref و Cache Eviction.

**کلیدواژه‌ها** weakref weak reference strong reference deref finalizationregistry garbage collector

## 1691. What is a Generator Function and how does it work?

Generator Function چیست و چگونه کار می‌کند؟

> Generator Function با function* تعریف می‌شه و با فراخوانی اون یک Generator Object می‌گیریم که هم Iterator هست و هم Iterable. بدنه با اولین next شروع می‌شه و با رسیدن به yield یک مقدار می‌ده و State اجرای Function رو حفظ می‌کنه. next بعدی از همون نقطه ادامه می‌ده و نتیجه شامل value و done هست. وقتی تولید داده Lazy باشه، لازم نیست کل داده رو قبل از مصرف در حافظه بسازیم. برای دریافت Pageهای متوالی از یک API می‌تونم از Async Generator استفاده کنم که با for await...of مصرف می‌شه.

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

**کلیدواژه‌ها** generator function function* yield iterator async generator lazy evaluation pagination

## 1692. What is Event Delegation and why is it useful?

Event Delegation چیست و چه مزیتی دارد؟

> Event Delegation در DOM یعنی به‌جای ثبت Listener جدا روی هر Element، Listener رو روی یک Ancestor مشترک ثبت و از Event Bubbling استفاده کنیم. با event.target یا closest تشخیص می‌دیم Event از کدوم بخش اومده و Action مربوطه رو اجرا می‌کنیم. به این ترتیب تعداد Listenerها کم می‌شه و Elementهایی که بعداً اضافه می‌شن هم پوشش داده می‌شن. event.currentTarget همون Elementیه که Listener روی اون ثبت شده. در Node.js، EventEmitter مثل DOM زنجیره والد و فرزند و Bubbling خودکار نداره؛ برای Routing رویداد در Backend باید Dispatcher یا Handlerهای صریح داشته باشم.

**Example** در پنل مدیریت سفارش‌ها، روی لیست سفارش یک Click Listener ثبت می‌کنم و از data-order-id برای پیدا کردن ردیف انتخاب‌شده استفاده می‌کنم. اضافه شدن سفارش جدید دیگه Listener جدید لازم نداره.

```js
const list = document.querySelector('#orders');
list.addEventListener('click', event => {
  const row = event.target instanceof Element && event.target.closest('[data-order-id]');
  if (row && list.contains(row)) console.log(row.dataset.orderId);
});
```

**Follow-up** Event Bubbling/Capturing، target vs currentTarget، stopPropagation، Shadow DOM و EventEmitter در Node.js.

**کلیدواژه‌ها** event delegation bubbling capturing DOM event target currentTarget closest EventEmitter

## 1693. Why is AbortController different from Promise.race when cancelling an operation?

چرا AbortController با Promise.race برای Cancel کردن یک عملیات تفاوت دارد؟

> Promise.race فقط مشخص می‌کنه نتیجه کدوم Promise زودتر به Caller برسه. اگر Timeout برنده بشه، عملیات اصلی ممکنه همچنان در حال اجرا باشه و Resource مصرف کنه یا Side Effect ایجاد کنه. AbortController یک AbortSignal در اختیار API می‌ذاره تا خود API در صورت پشتیبانی بتونه Cancellation رو تشخیص بده و عملیات رو متوقف کنه. Cancellation به معنی Rollback شدن کاری که Server قبلاً انجام داده نیست. بنابراین برای درخواست‌هایی مثل Payment علاوه بر Timeout و Cancellation باید Idempotency Key و قرارداد Retry هم مشخص باشه.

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

**کلیدواژه‌ها** AbortController AbortSignal promise.race cancellation cancel timeout retry abort error

## 1694. What are the differences between CommonJS and ES Modules in Node.js?

تفاوت CommonJS و ES Modules در Node.js چیست؟

> CommonJS از require و module.exports استفاده می‌کنه و require می‌تونه در زمان اجرای کد فراخوانی بشه. ES Modules استاندارد ماژول JavaScript هست و import/export استاتیک، Live Binding و Top-level await رو پشتیبانی می‌کنه. برای Load پویا هم import() داریم. ساختار استاتیک ESM به Toolهایی مثل Bundler کمک می‌کنه Dependencyها رو تحلیل کنن و Tree Shaking انجام بدن. در Node.js انتخاب سیستم ماژول به پسوند فایل، package.json و تنظیمات پروژه بستگی داره. در تعامل CommonJS و ESM باید تفاوت Default/Named Export و پشتیبانی Runtime از بارگذاری ESM رو در نظر بگیرم.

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

**کلیدواژه‌ها** CommonJS CJS ESM ES Modules require import export top-level await module resolution

## 1695. How do Worker Threads and Child Processes differ in Node.js?

تفاوت Worker Threads و Child Processes در Node.js چیست؟

> Worker Threads اجازه می‌ده JavaScript رو روی Threadهای دیگه داخل یک Process اجرا کنیم. هر Worker محیط V8 و Event Loop خودش رو داره و با Message Passing، انتقال ArrayBuffer یا SharedArrayBuffer ارتباط برقرار می‌کنه. Child Process یک Process مستقل با Address Space جدا داره و می‌تونه برنامه Node.js با V8 و Event Loop مستقل یا یک Executable دیگه رو اجرا کنه. برای CPU-intensive JavaScript مثل محاسبات گزارش از Worker Pool استفاده می‌کنم تا هزینه ایجاد Worker برای هر Request تکرار نشه. وقتی Isolation سطح Process یا اجرای ابزار خارجی لازمه، Child Process انتخاب مناسب‌تریه، البته با هزینه IPC و حافظه بیشتر.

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

**کلیدواژه‌ها** worker threads child process multiprocessing multithreading CPU bound IPC shared memory node.js spawn

## 1760. What is the Call Stack in JavaScript?

Call Stack در JavaScript چیست؟

> Call Stack ترتیب Functionهای در حال اجرا رو به‌صورت LIFO نگه می‌داره. وقتی Function فراخوانی می‌شه Execution Context به Stack اضافه و بعد از Return خارج می‌شه. یک عملیات Synchronous طولانی مانع اجرای Callback بعدی می‌شه و Recursion بدون توقف ممکنه Stack Overflow ایجاد کنه.

**Example** در HTTP Handler، controller سپس service و repository فراخوانی می‌شن. Error Stack کمک می‌کنه مسیر فراخوانی رو پیدا کنم.

**Follow-up** Execution Context، Stack Frame، Recursion، Event Loop.

**کلیدواژه‌ها** call stack stack frame execution context JavaScript

## 1761. What is the Heap in JavaScript?

Heap در JavaScript چیست و چه تفاوتی با Call Stack دارد؟

> Heap فضای مدیریت‌شده‌ای برای Allocation Objectها و داده‌های Dynamic در Runtime هست. Garbage Collector Objectهای غیرقابل‌دسترسی رو جمع‌آوری می‌کنه. Call Stack ساختار اجرای Functionهاست و Referenceها می‌تونن به Objectهای Heap اشاره کنن. جزئیات محل حافظه به بهینه‌سازی Engine بستگی داره.

**Example** یک Array از Orderهای نگه‌داری‌شده در Cache سراسری می‌تونه heapUsed رو بالا ببره. با Heap Snapshot و ظرفیت Cache بررسیش می‌کنم.

**Follow-up** V8 Heap، GC، RSS، external Memory، Heap Snapshot.

**کلیدواژه‌ها** heap memory stack allocation V8 JavaScript

## 1762. What is an Execution Context in JavaScript?

Execution Context در JavaScript چیست؟

> Execution Context وضعیت لازم برای اجرای کد JavaScript رو نگه می‌داره، از جمله Environment مربوط به Bindingها و Context اجرای Function. اجرای script/module یا Function Context مربوطه رو ایجاد می‌کنه و Active Context در Stack مدیریت می‌شه. this طبق نوع Function و نحوه Call مشخص می‌شه.

**Example** وقتی checkout(order) اجرا می‌شه، پارامترها و Local Bindingهای خودش رو داره و می‌تونه از Lexical Environment بیرونی هم استفاده کنه.

**Follow-up** Call Stack، Lexical Environment، Variable Environment، this و Hoisting.

**کلیدواژه‌ها** Execution Context JavaScript runtime scope call stack

## 1763. What is a Lexical Environment in JavaScript?

Lexical Environment در JavaScript چیست؟

> Lexical Environment مدل نگه‌داری Bindingها و ارتباط با Environment بیرونی هست. Resolution نام از Environment فعلی شروع و به محیط بیرونی ادامه پیدا می‌کنه. Closure می‌تونه به Bindingهای محیط محل تعریفش بعد از پایان Function بیرونی دسترسی داشته باشه.

**Example** Factory ساخت Logger، serviceName رو در Scope بیرونی ثبت می‌کنه و Function برگشتی در هر فراخوانی همون Binding رو می‌بینه.

**Follow-up** Lexical Scope، Environment Record، Closure، TDZ و Shadowing.

**کلیدواژه‌ها** lexical environment lexical scope closure JavaScript

## 1764. What is Type Coercion in JavaScript?

Type Coercion در JavaScript چیست؟

> Type Coercion تبدیل implicit مقدار از یک Type به Type دیگه بر اساس قواعد زبان هست. مثلاً + می‌تونه Concatenation ایجاد کنه و == در بعضی ترکیب‌ها تبدیل انجام می‌ده. Explicit Conversion با Number، String یا Boolean مشخص‌تره. در Backend ورودی‌های API رو قبل از منطق تجاری Validate و Convert می‌کنم.

**Example** '5' + 2 برابر '52' هست ولی '5' - 2 برابر 3. مبلغ ورودی رو صریح تبدیل و Finite بودنش رو بررسی می‌کنم.

**Follow-up** ToPrimitive، Strict Equality، Truthy/Falsy، NaN.

**کلیدواژه‌ها** type coercion implicit conversion JavaScript

## 1765. What does Promise.all do and when does it fail?

Promise.all چیست و در چه شرایطی Reject می‌شود؟

> Promise.all نتیجه همه Promiseهای ورودی رو با ترتیب ورودی برمی‌گردونه. با اولین Rejection، Promise خروجی Reject می‌شه ولی بقیه عملیات‌ها ادامه پیدا می‌کنن مگر اینکه لغو جداگانه پشتیبانی بشه. برای تعداد بسیار زیاد Job باید Concurrency محدود بشه.

**Example** برای محاسبه Checkout، قیمت و موجودی هر دو لازمن. Promise.all هر دو درخواست رو جمع می‌کنه و در صورت شکست یکی خطا رو مدیریت می‌کنم.

**Follow-up** Fail-fast، AbortController، order preservation، Bounded Concurrency.

**کلیدواژه‌ها** Promise.all fail fast all

## 1766. What does Promise.allSettled return?

Promise.allSettled چیست و چه خروجی می‌دهد؟

> این متد منتظر Settle شدن تمام ورودی‌ها می‌مونه و Array از Result با status برابر fulfilled یا rejected و value یا reason برمی‌گردونه. برای کارهایی که موفقیت مستقل دارن مفیده. خطای یک عملیات بقیه نتیجه‌ها رو پنهان نمی‌کنه.

**Example** در ارسال Batch اعلان‌ها، موفق و ناموفق رو جدا ثبت می‌کنم و فقط موارد قابل Retry رو دوباره می‌فرستم.

**Follow-up** Partial failure، Result order، Retry policy و concurrency.

**کلیدواژه‌ها** Promise.allSettled allsettled status value reason

## 1767. What does Promise.race do?

Promise.race چیست و آیا بازنده را Cancel می‌کند؟

> Promise.race با اولین Promiseی که Settle بشه، چه fulfilled چه rejected، نتیجه می‌ده. عملیات‌های بازنده خودکار Cancel نمی‌شن. Timeout واقعی نیاز به Cooperation API مثل AbortSignal داره.

**Example** برای deadline یک درخواست HTTP، race فقط زمان انتظار رو محدود می‌کنه. به fetch سیگنال لغو هم می‌دم.

**Follow-up** Timeout، AbortController، Promise.any، cleanup.

**کلیدواژه‌ها** Promise.race race first settle

## 1768. What does Promise.any do?

Promise.any چیست و چه زمانی AggregateError می‌دهد؟

> Promise.any با اولین Fulfillment نتیجه موفق رو برمی‌گردونه، حتی اگر چند Promise زودتر Reject شده باشن. اگر همه ورودی‌ها Reject بشن، Promise خروجی با AggregateError شامل خطاهای ورودی رد می‌شه.

**Example** برای خواندن اطلاعات عمومی از دو Endpoint مستقل، اولین پاسخ موفق رو می‌گیرم. برای عملیات دارای Side Effect مثل Payment موازی‌سازی بدون Idempotency خطرناکه.

**Follow-up** AggregateError، Promise.race، Cancellation و Hedged Request.

**کلیدواژه‌ها** Promise.any first fulfilled AggregateError

## 1769. How do callback, Promise and async/await compare?

تفاوت Callback، Promise و async/await از نظر Error Handling، Loop و Cancellation چیست؟

> Callback نتیجه رو با فراخوانی Function منتقل می‌کنه و در Node معمولاً Error-first هست. Promise وضعیت Pending/Fulfilled/Rejected داره و Chaining و Composition رو ساده می‌کنه. async/await روی Promise جریان کد رو خواناتر و try/catch رو طبیعی می‌کنه. async forEach منتظر کارها نمی‌مونه و برای Cancellation باید API سازگار با AbortSignal داشته باشیم.

**Example** برای چند I/O مستقل از Promise.all و برای مراحل وابسته از await ترتیبی استفاده می‌کنم. Callback قدیمی Node رو با promisify سازگار می‌کنم.

**Follow-up** Error propagation، Microtask، Promise composition، callbacks، AbortSignal.

**کلیدواژه‌ها** callback promise async await promisify cancellation

## 1770. How do you analyze and improve JavaScript application performance?

چطور Performance یک اپلیکیشن JavaScript سمت Backend و Frontend را تحلیل می‌کنید؟

> قبل از تغییر، Baseline می‌گیرم. در Node.js از p95، Event Loop Delay، CPU Profile، Heap Snapshot و Trace استفاده می‌کنم. در Browser با Performance Panel، Long Task، Network و Core Web Vitals مثل LCP، INP و CLS مشکل رو جدا می‌کنم. در Backend Query و Concurrency Limit و Worker Pool، در Frontend Bundle Size، Code Splitting، Virtualization و Web Worker رو بر اساس Bottleneck بهینه می‌کنم.

**Example** اگر Dashboard با لیست بزرگ کند شده، ابتدا Profile می‌گیرم. اگر DOM عامل باشه Virtualization و اگر CPU محاسبه عامل باشه Worker. اگر API کند باشه Trace دیتابیس رو بررسی می‌کنم.

**Follow-up** LCP، INP، CLS، Long Task، Event Loop Lag و profiling.

**کلیدواژه‌ها** JavaScript performance frontend backend core web vitals code splitting virtualization

## 1771. How do you secure a JavaScript application against common risks?

ریسک‌های امنیتی رایج JavaScript و راهکارهای مقابله با XSS، CSRF، Prototype Pollution و Dependency Risk چیست؟

> ورودی خارجی رو Validate می‌کنم و برای نمایش از Context-aware Encoding و Sanitization در HTML مجاز استفاده می‌کنم. برای Auth مبتنی بر Cookie از CSRF Token، SameSite و Origin Check کمک می‌گیرم. Merge کردن Object کنترل‌نشده و Keyهای خطرناک رو محدود می‌کنم. CSP لایه دفاعیه و Dependencyها رو با Lockfile، SCA و Update کنترل می‌کنم. Secretها فقط سمت سرور نگه‌داری می‌شن.

**Example** در React از Render معمول متن استفاده می‌کنم، برای HTML کاربر Sanitizer، و در API فقط Fieldهای مجاز DTO رو می‌پذیرم.

**Follow-up** CSP، SSRF، Prototype Pollution، OWASP، SCA و Secret Manager.

**کلیدواژه‌ها** JavaScript security XSS CSRF prototype pollution dependency CSP

## 1772. How does Node.js concurrency work and how do you handle backpressure?

مدل Concurrency در Node.js و مدیریت Backpressure چگونه است؟

> Node.js کد JavaScript هر Event Loop رو روی Thread خودش اجرا می‌کنه. وقتی عملیات I/O غیرمسدودکننده مثل درخواست شبکه شروع می‌شه، libuv اون رو با سازوکار سیستم‌عامل یا برای بعضی عملیات با Thread Pool مدیریت می‌کنه و Event Loop می‌تونه به Requestهای دیگه رسیدگی کنه. وقتی نتیجه آماده شد، Callback یا Promise Continuation در Loop اجرا می‌شه. برای CPU-bound سنگین Worker Thread و برای Isolation پردازشی یا اجرای ابزار خارجی Child Process مناسب‌تره. اگر Concurrency از ظرفیت DB یا حافظه بیشتر بشه، با In-flight Limit، Queue محدود و Stream Backpressure نرخ ورود کار رو کنترل می‌کنم.

**Example** در Import CSV به‌جای خواندن کل فایل، Stream و Batchهای محدود می‌سازم و برای Write به دیتابیس ظرفیت Pool رو کنترل می‌کنم.

**Follow-up** libuv، Worker Threads، Child Process، highWaterMark، pipeline و Event Loop Lag.

**کلیدواژه‌ها** Node.js concurrency non blocking IO backpressure worker threads child processes

## 1833. What is Node.js EventEmitter and how do on, once, emit and off work?

EventEmitter در Node.js چیست و متدهای on، once، emit و off چه کاری انجام می‌دهند؟

> EventEmitter یک سازوکار Event-based داخل Process هست. on یک Listener رو ثبت می‌کنه، once اون رو برای یک بار اجرا نگه می‌داره، emit Listenerهای Event رو به ترتیب ثبت به شکل Synchronous فراخوانی می‌کنه و off با همان Function Reference اون رو حذف می‌کنه. اگر Listener async باشه، emit منتظر Promise نمی‌مونه. Event ویژه error بدون Listener می‌تونه خطا ایجاد کنه، پس مدیریت Exception و Lifecycle مهمه.

**Example** در WebSocket یک Listener مشترک برای به‌روزرسانی Order دارم و هنگام Disconnect حذفش می‌کنم. برای انتقال Durable Event بین سرویس‌ها Broker مناسب هست.

```js
const { EventEmitter } = require('node:events');
const bus = new EventEmitter();
const handler = order => console.log(order.id);
bus.on('order.updated', handler);
bus.once('ready', () => console.log('ready'));
bus.emit('order.updated', { id: 42 });
bus.off('order.updated', handler);
```

**Follow-up** listenerCount، error Event، captureRejections، MaxListenersExceededWarning، memory leak و EventEmitter2.

**کلیدواژه‌ها** Node.js EventEmitter event emitter event emiter on once emit off listener

---

برای مطالعهٔ بیشتر · [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Meta_programming) · [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [Memory](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) · [Worker Pool](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Child Process](https://nodejs.org/api/child_process.html) · [WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) · [WeakRef](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) · [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) · [Modules](https://nodejs.org/api/esm.html)

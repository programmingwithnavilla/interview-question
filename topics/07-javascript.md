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

> اول کد هم‌زمان اجرا می‌شه. بعد نوبت microtaskهای آماده مثل then است و پس از آن timer فرصت اجرا پیدا می‌کنه. setTimeout با زمان صفر فقط می‌گوید تأخیر عمدی نمی‌خوام، تضمین نمی‌کنه callback همین الان اجرا شود.

خروجی این کد A D C B است. در Node ترتیب setImmediate و setTimeout خارج از زمینهٔ مشخص تضمین عمومی ندارد. زنجیرهٔ بی‌پایان microtask می‌تونه I/O رو معطل کند.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**Follow-up questions** #703 Executor یک Promise چه زمانی اجرا می‌شود؟ · #717 چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

**کلیدواژه‌ها** event loop microtask macrotask ایونت لوپ صف nextTick setImmediate async await

## 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

> اگر همهٔ نتایج رو لازم دارم از all استفاده می‌کنم. اگر شکست یکی نباید بقیهٔ نتایج رو پنهان کند allSettled مناسبه. race اولین نتیجه، حتی خطا، رو می‌ده. any منتظر اولین موفقیت می‌مونه.

برای نمایش داشبورد ناقص allSettled مناسبه. شکست all بقیه رو خودکار لغو نمی‌کنه. برای عملیات سازگار از AbortController و برای هزار درخواست از محدودیت هم‌زمانی استفاده می‌کنم.

**Follow-up questions** #704 آیا Promise.race عملیات بازنده را لغو می‌کند؟ · #715 چرا Promise.all برای Throttling کافی نیست؟

**کلیدواژه‌ها** parallel concurrent promise rejection abortcontroller موازی پرامیس

## 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

> تابع حتی بعد از تمام شدن تابع بیرونی به متغیرهای محیطی که در آن تعریف شده دسترسی دارد. به این می‌گوییم closure. برای شمارنده مفید است ولی اگر تابع رو جایی دائمی ثبت کنیم ممکنه دادهٔ بزرگی رو هم زنده نگه دارد.

هر بار ساخت شمارنده محیط جدا دارد. اگر callback ثبت‌شده در یک emitter سراسری دادهٔ بزرگ درخواست رو capture کند، آن داده تا حذف مرجع باقی می‌مونه.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**Follow-up questions** #094 تفاوت this در تابع معمولی و arrow چیست؟ · #665 چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

**کلیدواژه‌ها** کلوژر lexical scope var let بستار

## 094. How does this differ in arrow functions and regular functions?

تفاوت this در تابع معمولی و arrow چیست؟

> در تابع معمولی مهمه تابع رو چطور صدا زده‌ایم. اگر متد رو از شیء جدا کنیم ممکنه this تغییر کند. تابع arrow مقدار this رو از محیط بیرونی می‌گیره و با bind هم نمی‌شه آن رو عوض کرد.

اگر متد service.run رو جدا به callback بدهم ممکنه گیرنده رو از دست بدهد. از تابع پوشاننده یا bind با همان service استفاده می‌کنم.

**Follow-up questions** #093 Closure چیست و چه ربطی به حافظه دارد؟ · #665 چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

**کلیدواژه‌ها** bind call apply lexical this فلش

## 095. How do shallow and deep copies differ?

فرق کپی سطحی و عمیق چیست؟

> اگر از سفارش با spread کپی بگیرم، خود سفارش تازه است ولی address هنوز همان شیء قبلی است. برای تغییر شهر باید از address هم کپی بگیرم یا اگر نوع داده پشتیبانی می‌شه از structuredClone استفاده کنم.

در کپی سفارش، تغییر address.city روی نسخهٔ سطحی می‌تونه نسخهٔ اصلی رو تغییر دهد. برای اصلاح محدود، مسیر address رو هم جدا کپی می‌کنم. structuredClone تابع رو کپی نمی‌کنه.

**Follow-up questions** #675 تفاوت Object.is و === چیست؟ · #678 تفاوت عملگر in با Object.hasOwn چیست؟

**کلیدواژه‌ها** spread shallow deep clone structuredClone reference کپی آبجکت

## 096. How do unknown, any and never differ in TypeScript?

فرق unknown و any و never چیست؟

> با any می‌تونم تقریباً هر کاری بکنم و بررسی نوع رو از دست می‌دم. با unknown اول باید معلوم کنم چه داده‌ای دارم. never یعنی در آن نقطه نباید هیچ مقدار ممکنی باقی مانده باشه، مثلاً بعد از رسیدگی به تمام حالت‌های یک union.

پاسخ سرویس خارجی رو unknown می‌گیرم و schema رو می‌سنجم. در switch روی union با قرار دادن مقدار باقی‌مانده در never، اضافه شدن حالت جدید بدون رسیدگی خطای کامپایل می‌ده.

**Follow-up questions** #090 Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟ · #725 چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

**کلیدواژه‌ها** type guard narrowing exhaustive union نوع ناشناخته

## 097. When do you use interfaces, type aliases and utility types?

فرق interface و type و Utility Type چیست؟

> برای شکل یک شیء هم type دارم هم interface. اگر بخواهم چند تعریف هم‌نام با هم ادغام شوند interface مناسبه. برای union یا tuple معمولاً type می‌نویسم. با Pick و Omit هم نوع جدید رو از روی فیلدهای نوع قبلی می‌سازم.

برای ویرایش پروفایل، نوع ورودی رو فقط از نام و عکس می‌سازم. Omit در زمان اجرا فیلد password رو از JSON حذف نمی‌کنه.

```ts
type User = {id:number; name:string; photo:string; role:string}
type UpdateProfile = Partial<Pick<User,'name' | 'photo'>>
```

**Follow-up questions** #733 Readonly چه چیزی را در TypeScript تضمین می‌کند؟ · #734 Required چه چیزی را در Type تغییر می‌دهد؟

**کلیدواژه‌ها** partial pick omit readonly record mapped types اینترفیس type alias

## 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

> forEach به Promise برگشتی از callback کاری ندارد و قبل از تمام شدن درخواست‌ها برمی‌گردد. اگر ترتیب مهم باشه از for of و await استفاده می‌کنم. برای چند کار مستقل از Promise.all با map استفاده می‌کنم.

اگر ترتیب ثبت گردش‌های حساب مهمه، اجرای سری مناسبه. برای ۵۰هزار ایمیل صف کار با concurrency محدود می‌ذارم تا همه یکجا شروع نشوند.

**Follow-up questions** #716 چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟ · #715 چرا Promise.all برای Throttling کافی نیست؟

**کلیدواژه‌ها** async loop map for of concurrency await promise حلقه غیرهمزمان

## 665. JavaScript scope — Why does var often print the final counter?

**Scenario** در حلقه سه callback ساخته می‌شن و بعد از اتمام حلقه اجرا می‌شن.

چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

> همهٔ callbackها به یک binding تابعی مشترک اشاره دارند.

**Follow-up questions** #670 در var چه چیزی Hoist می‌شود؟ · #666 let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟

## 666. JavaScript scope — How does let change a loop capture?

let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟

> در حلقهٔ for برای هر دور binding جدا می‌سازد و هر callback مقدار همان دور رو می‌بیند.

**Follow-up questions** #668 آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟ · #665 چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

## 667. JavaScript scope — What is the temporal dead zone?

Temporal Dead Zone چیست؟

> از ورود به بلوک تا مقداردهی let یا const دسترسی به آن binding خطاست.

**Follow-up questions** #666 let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟ · #668 آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟

## 668. JavaScript scope — Can const objects change?

آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟

> خود مرجع دوباره مقدار نمی‌گیره اما ویژگی‌های شیء می‌تونن عوض شوند.

**Follow-up questions** #666 let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟ · #667 Temporal Dead Zone چیست؟

## 669. JavaScript scope — What is lexical shadowing?

Lexical Shadowing چیست؟

> تعریف محلی هم‌نام، دسترسی مستقیم به نام محیط بیرونی رو در آن محدوده می‌پوشاند.

**Follow-up questions** #668 آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟ · #670 در var چه چیزی Hoist می‌شود؟

## 670. JavaScript scope — What is hoisted for var?

در var چه چیزی Hoist می‌شود؟

> binding پیش از اجرای دستور ساخته و با undefined آغاز می‌شه. مقدار انتساب بعداً می‌رسد.

**Follow-up questions** #665 چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟ · #669 Lexical Shadowing چیست؟

## 671. Equality and coercion — Why prefer strict equality?

**Scenario** فرم تنظیمات مقادیر صفر، رشتهٔ خالی، false و null رو جداگانه می‌پذیرد.

چرا از عملگر مقایسه دقیق === استفاده کنیم؟

> بدون تبدیل ضمنی نوع مقایسه می‌کنه و صفر رو با رشتهٔ صفر یکی نمی‌گیره.

**Follow-up questions** #675 تفاوت Object.is و === چیست؟ · #672 چه زمانی عملگر ?? بهتر از OR است؟

## 672. Equality and coercion — When does nullish coalescing beat logical OR?

چه زمانی عملگر ?? بهتر از OR است؟

> فقط null و undefined رو جایگزین می‌کنه و صفر و false معتبر رو نگه می‌دارد.

**Follow-up questions** #671 چرا از عملگر مقایسه دقیق === استفاده کنیم؟ · #673 Optional Chaining جلوی چه خطایی را می‌گیرد؟

## 673. Equality and coercion — What does optional chaining guard?

Optional Chaining جلوی چه خطایی را می‌گیرد؟

> دسترسی زنجیره‌ای در برخورد با null یا undefined متوقف و undefined برمی‌گرداند.

**Follow-up questions** #672 چه زمانی عملگر ?? بهتر از OR است؟ · #674 چرا از Number.isNaN استفاده می‌کنیم؟

## 674. Equality and coercion — Why use Number.isNaN?

چرا از Number.isNaN استفاده می‌کنیم؟

> بدون تبدیل ورودی فقط مقدار عددی NaN رو تشخیص می‌ده.

**Follow-up questions** #673 Optional Chaining جلوی چه خطایی را می‌گیرد؟ · #675 تفاوت Object.is و === چیست؟

## 675. Equality and coercion — How does Object.is differ from strict equality?

تفاوت Object.is و === چیست؟

> NaN رو با خودش برابر و مثبت صفر رو از منفی صفر متمایز می‌کنه.

**Follow-up questions** #671 چرا از عملگر مقایسه دقیق === استفاده کنیم؟ · #674 چرا از Number.isNaN استفاده می‌کنیم؟

## 676. Prototypes — How is a missing property resolved?

**Scenario** صدها شیء یک متد مشترک دارند و یکی از نمونه‌ها همان نام رو بازنویسی می‌کنه.

وقتی پراپرتی در خود شیء نیست، چطور پیدا می‌شود؟

> پس از خود شیء زنجیرهٔ prototype تا یافتن ویژگی یا رسیدن به null پیموده می‌شه.

**Follow-up questions** #677 Object.hasOwn چه چیزی را بررسی می‌کند؟ · #678 تفاوت عملگر in با Object.hasOwn چیست؟

## 677. Prototypes — What does Object.hasOwn check?

Object.hasOwn چه چیزی را بررسی می‌کند؟

> مالکیت مستقیم ویژگی رو حتی اگر مقدار undefined باشه بررسی می‌کنه.

**Follow-up questions** #680 Object.create(null) چه چیزی ایجاد می‌کند؟ · #676 وقتی پراپرتی در خود شیء نیست، چطور پیدا می‌شود؟

## 678. Prototypes — How does the in operator differ?

تفاوت عملگر in با Object.hasOwn چیست؟

> اگر ویژگی فقط روی prototype باشه، in باز هم true می‌ده ولی Object.hasOwn روی خود نمونه false است.

**Follow-up questions** #677 Object.hasOwn چه چیزی را بررسی می‌کند؟ · #679 متدهای نمونه یک Class کجا قرار دارند؟

## 679. Prototypes — Where do class instance methods live?

متدهای نمونه یک Class کجا قرار دارند؟

> متد معمول کلاس روی prototype مشترک است، فیلد arrow معمولاً برای هر نمونه ساخته می‌شه.

**Follow-up questions** #678 تفاوت عملگر in با Object.hasOwn چیست؟ · #680 Object.create(null) چه چیزی ایجاد می‌کند؟

## 680. Prototypes — What does Object.create(null) provide?

Object.create(null) چه چیزی ایجاد می‌کند؟

> شیء بدون prototype برای فرهنگ کلیدها، بدون متدهای ارثی معمول.

**Follow-up questions** #677 Object.hasOwn چه چیزی را بررسی می‌کند؟ · #679 متدهای نمونه یک Class کجا قرار دارند؟

## 681. Property descriptors — What does enumerable control?

**Scenario** کد سفارش باید خواندنی بماند ولی برخی فیلدها در پیمایش دیده نشوند.

پراپرتی enumerable چه چیزی را کنترل می‌کند؟

> حضور ویژگی در پیمایش‌های معمول مانند Object.keys و کپی spread.

**Follow-up questions** #682 پراپرتی writable چه کاری انجام می‌دهد؟ · #683 پراپرتی configurable چه چیزی را کنترل می‌کند؟

## 682. Property descriptors — What does writable control?

پراپرتی writable چه کاری انجام می‌دهد؟

> امکان تغییر مقدار ویژگی داده‌ای از طریق انتساب.

**Follow-up questions** #681 پراپرتی enumerable چه چیزی را کنترل می‌کند؟ · #683 پراپرتی configurable چه چیزی را کنترل می‌کند؟

## 683. Property descriptors — What does configurable control?

پراپرتی configurable چه چیزی را کنترل می‌کند؟

> امکان حذف و تغییر بخش‌های اساسی توصیفگر ویژگی.

**Follow-up questions** #682 پراپرتی writable چه کاری انجام می‌دهد؟ · #681 پراپرتی enumerable چه چیزی را کنترل می‌کند؟

## 684. Property descriptors — How does seal differ from freeze?

تفاوت Object.seal و Object.freeze چیست؟

> seal افزودن و حذف رو می‌بندد. freeze تغییر فیلد داده‌ای موجود رو هم محدود می‌کنه.

**Follow-up questions** #685 آیا Object.freeze تودرتو عمل می‌کند؟ · #683 پراپرتی configurable چه چیزی را کنترل می‌کند؟

## 685. Property descriptors — Is Object.freeze recursive?

آیا Object.freeze تودرتو عمل می‌کند؟

> نه. اشیای تودرتو باید جداگانه مدیریت شوند.

**Follow-up questions** #684 تفاوت Object.seal و Object.freeze چیست؟ · #683 پراپرتی configurable چه چیزی را کنترل می‌کند؟

## 686. Proxy traps — What does the get trap receive?

**Scenario** شیئی تغییرات تنظیمات رو ثبت می‌کنه و برای خواندن مقدار پیش‌فرض دارد.

Trap مربوط به get در Proxy چه آرگومان‌هایی دارد؟

> شیء هدف، کلید و گیرنده که برای اجرای getter مهمه.

**Follow-up questions** #687 چرا receiver را به Reflect.get می‌دهیم؟ · #688 Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟

## 687. Proxy traps — Why forward receiver through Reflect.get?

چرا receiver را به Reflect.get می‌دهیم؟

> تا this در getter مطابق گیرندهٔ واقعی دسترسی باشه.

**Follow-up questions** #686 Trap مربوط به get در Proxy چه آرگومان‌هایی دارد؟ · #688 Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟

## 688. Proxy traps — What does ownKeys intercept?

Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟

> فهرست کلیدهای خود شیء رو با رعایت محدودیت ویژگی‌های غیرقابل پیکربندی کنترل می‌کنه.

**Follow-up questions** #687 چرا receiver را به Reflect.get می‌دهیم؟ · #689 چطور یک Proxy موقت را غیرفعال کنیم؟

## 689. Proxy traps — How do you disable a temporary proxy?

چطور یک Proxy موقت را غیرفعال کنیم؟

> با Proxy.revocable و اجرای revoke دسترسی‌های بعدی از همان واسطه رو متوقف می‌کنم.

**Follow-up questions** #688 Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟ · #687 چرا receiver را به Reflect.get می‌دهیم؟

## 690. Collections — Map or plain object?

**Scenario** شناسهٔ کاربر عددی است و برای اشیای موقت metadata نگه می‌داریم.

چه زمانی از Map و چه زمانی از Object ساده استفاده کنیم؟

> Map کلید با نوع دلخواه و ترتیب درج دارد. شیء برای ساختار فیلدهای معلوم مناسبه.

**Follow-up questions** #691 Set چطور اشیای تکراری را تشخیص می‌دهد؟ · #692 چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

## 691. Collections — How does Set deduplicate objects?

Set چطور اشیای تکراری را تشخیص می‌دهد؟

> با هویت مرجع، پس دو شیء جدا با محتوای مشابه یکتا محسوب می‌شن.

**Follow-up questions** #690 چه زمانی از Map و چه زمانی از Object ساده استفاده کنیم؟ · #692 چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

## 692. Collections — Why use WeakMap for metadata?

چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

> وجود کلید شیء در WeakMap به‌تنهایی مانع جمع‌آوری آن نمی‌شه.

**Follow-up questions** #693 چرا WeakMap قابل پیمایش نیست؟ · #694 آیا WeakMap می‌تواند جای کش LRU را بگیرد؟

## 693. Collections — Why is WeakMap not enumerable?

چرا WeakMap قابل پیمایش نیست؟

> قابل مشاهده بودن فهرست کلیدها به زمان غیرقطعی Garbage Collection وابسته می‌شد.

**Follow-up questions** #692 چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟ · #694 آیا WeakMap می‌تواند جای کش LRU را بگیرد؟

## 694. Collections — Can WeakMap replace an LRU cache?

آیا WeakMap می‌تواند جای کش LRU را بگیرد؟

> WeakMap برای وصل کردن اطلاعات به عمر یک شیء خوب است ولی نمی‌تونم کلیدهایش رو به ترتیب استفاده مرور کنم یا بگویم وقتی به صد مورد رسید قدیمی‌ترین رو حذف کند.

**Follow-up questions** #693 چرا WeakMap قابل پیمایش نیست؟ · #692 چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

## 695. Array methods — map or forEach?

**Scenario** برای فاکتور، اقلام ناموجود حذف و مجموع قیمت بقیه محاسبه می‌شه.

تفاوت map و forEach چیست؟

> map آرایهٔ تبدیل‌شده می‌ده. forEach برای اثر جانبی است و نتیجهٔ callbackها رو جمع نمی‌کنه.

**Follow-up questions** #699 چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟ · #696 تفاوت find و filter چیست؟

## 696. Array methods — find or filter?

تفاوت find و filter چیست؟

> find اولین تطابق یا undefined و filter آرایهٔ همهٔ تطابق‌ها رو می‌ده.

**Follow-up questions** #695 تفاوت map و forEach چیست؟ · #697 چرا به reduce مقدار اولیه بدهیم؟

## 697. Array methods — Why pass a reduce initial value?

چرا به reduce مقدار اولیه بدهیم؟

> نوع و نتیجهٔ ورودی خالی مشخص می‌شه و خطای reduce روی آرایهٔ خالی رخ نمی‌ده.

**Follow-up questions** #696 تفاوت find و filter چیست؟ · #698 تفاوت slice و splice چیست؟

## 698. Array methods — slice or splice?

تفاوت slice و splice چیست؟

> slice بخش جدید برمی‌گرداند. splice خود آرایه رو با حذف یا درج تغییر می‌ده.

**Follow-up questions** #697 چرا به reduce مقدار اولیه بدهیم؟ · #699 چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟

## 699. Array methods — Why can map with parseInt fail?

چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟

> اندیس به عنوان پارامتر مبنای parseInt می‌رسد. تابع تک‌آرگومانی با مبنای ۱۰ می‌دم.

**Follow-up questions** #695 تفاوت map و forEach چیست؟ · #698 تفاوت slice و splice چیست؟

## 700. Promise chaining — Why return a promise inside then?

**Scenario** تابع ذخیره بعد از اعتبارسنجی اجرا می‌شه و شکست هر مرحله باید به فراخواننده برسد.

چرا داخل then باید Promise را return کنیم؟

> تا زنجیره منتظر نتیجهٔ مرحله بماند و خطا به catch برسد.

**Follow-up questions** #701 اگر catch یک مقدار برگرداند چه می‌شود؟ · #702 آیا finally می‌تواند نتیجه Promise را عوض کند؟

## 701. Promise chaining — What happens when catch returns a value?

اگر catch یک مقدار برگرداند چه می‌شود؟

> زنجیره با همان مقدار موفق می‌شه. برای انتشار خطا باید دوباره throw کرد.

**Follow-up questions** #700 چرا داخل then باید Promise را return کنیم؟ · #702 آیا finally می‌تواند نتیجه Promise را عوض کند؟

## 702. Promise chaining — Can finally change the outcome?

آیا finally می‌تواند نتیجه Promise را عوض کند؟

> اگر خطا دهد یا Promise ردشده برگرداند نتیجهٔ قبلی رو با شکست تازه جایگزین می‌کنه.

**Follow-up questions** #701 اگر catch یک مقدار برگرداند چه می‌شود؟ · #703 Executor یک Promise چه زمانی اجرا می‌شود؟

## 703. Promise chaining — When does the Promise executor run?

Executor یک Promise چه زمانی اجرا می‌شود؟

> هنگام ساخت Promise به شکل هم‌زمان اجرا می‌شه. handlerهای then بعداً اجرا می‌شن.

**Follow-up questions** #702 آیا finally می‌تواند نتیجه Promise را عوض کند؟ · #704 آیا Promise.race عملیات بازنده را لغو می‌کند؟

## 704. Promise chaining — Does Promise.race cancel the loser?

آیا Promise.race عملیات بازنده را لغو می‌کند؟

> خیر. منابع عملیات بازنده رو با لغو صریح و پاک‌سازی آزاد می‌کنم.

**Follow-up questions** #703 Executor یک Promise چه زمانی اجرا می‌شود؟ · #702 آیا finally می‌تواند نتیجه Promise را عوض کند؟

## 705. Node event loop — Why can a zero-delay timer be late?

**Scenario** در callback خواندن فایل، چند timer، microtask و setImmediate ثبت شده است.

چرا Timer با تأخیر صفر ممکن است دیر اجرا شود؟

> تأخیر تنها آستانهٔ آمادگی است. کار جاری و صف‌های قبلی اجرای آن رو عقب می‌اندازند.

**Follow-up questions** #706 چه زمانی setImmediate مفید است؟ · #707 چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

## 706. Node event loop — When is setImmediate useful?

چه زمانی setImmediate مفید است؟

> وقتی داخل callback یک عملیات I/O هستم و می‌خوام بخشی از کار رو به مرحلهٔ check بعد از poll بسپارم، از setImmediate استفاده می‌کنم.

**Follow-up questions** #705 چرا Timer با تأخیر صفر ممکن است دیر اجرا شود؟ · #707 چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

## 707. Node event loop — How can nextTick starve I/O?

چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

> ثبت بازگشتی مداوم اجازهٔ بازگشت کنترل به حلقهٔ رویداد رو نمی‌ده.

**Follow-up questions** #706 چه زمانی setImmediate مفید است؟ · #708 آیا await تمام پردازش Node را متوقف می‌کند؟

## 708. Node event loop — Does await pause the entire process?

آیا await تمام پردازش Node را متوقف می‌کند؟

> نه. ادامهٔ همان تابع رو تا تعیین تکلیف خروجی عقب می‌اندازد.

**Follow-up questions** #707 چطور process.nextTick می‌تواند I/O را عقب بیندازد؟ · #709 چرا محاسبات CPU را به قطعات کوچک تقسیم می‌کنیم؟

## 709. Node event loop — Why split CPU work into chunks?

چرا محاسبات CPU را به قطعات کوچک تقسیم می‌کنیم؟

> بین قطعه‌ها به I/O فرصت می‌دم. برای موازی‌سازی واقعی worker لازم است.

**Follow-up questions** #708 آیا await تمام پردازش Node را متوقف می‌کند؟ · #707 چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

## 710. Memory management — What makes an object collectible?

**Scenario** بعد از هر بار اتصال و قطع، تعداد listenerها و اندازهٔ heap افزایش می‌یابد.

چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟

> GC وقتی می‌تونه یک شیء رو جمع کند که دیگر از ریشه‌های زندهٔ برنامه مسیر ارجاع قوی به آن نرسد. زمان دقیق آزاد شدن حافظه دست ما نیست.

**Example** اگر بعد از ۱۰۰ بار قطع، bus هنوز ۱۰۰ تابع نگهدارندهٔ socket رو داشته باشه، GC نمی‌تونه آن‌ها رو جمع کند. بعد از off شمار listener باید به مقدار پایه برگردد.

**Follow-up questions** #711 آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟ · #712 چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

## 711. Memory management — Do circular references always leak?

آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟

> نه. یک چرخهٔ غیرقابل دسترسی توسط GC قابل جمع‌آوری است.

**Follow-up questions** #710 چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟ · #712 چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

## 712. Memory management — Why does removing an anonymous listener fail?

چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

> تابع تازه با همان بدنه هویت متفاوت دارد. مرجع ثبت‌شده رو برای off نگه می‌دارم.

**Follow-up questions** #710 چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟ · #711 آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟

## 713. Memory management — What is a retaining path?

Retaining Path در Heap Snapshot چیست؟

> زنجیرهٔ ارجاع از ریشه تا شیء باقی‌مانده که علت آزاد نشدن رو نشان می‌ده.

**Follow-up questions** #710 چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟ · #712 چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

## 714. Memory management — How can buffers grow outside the heap?

چطور Bufferها خارج از JS Heap رشد می‌کنند؟

> حافظهٔ بایت‌ها می‌تونه خارج از heap اصلی باشه. external و arrayBuffers و RSS رو بررسی می‌کنم.

**Follow-up questions** #710 چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟ · #713 Retaining Path در Heap Snapshot چیست؟

## 715. Async control — Why is Promise.all insufficient for throttling?

**Scenario** برای هزار درخواست بیرونی بیش از ۲۰ کار هم‌زمان مجاز نیست.

چرا Promise.all برای Throttling کافی نیست؟

> اگر map کارها رو قبلاً آغاز کند all فقط نتایج رو جمع می‌کنه.

**Follow-up questions** #716 چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟ · #717 چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

## 716. Async control — How do you implement bounded concurrency?

چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟

> به‌جای اینکه هزار Promise رو یکجا شروع کنم، بیست worker راه می‌اندازم. هر کدام پس از تمام شدن کار فعلی، درخواست بعدی رو از صف برمی‌دارد. به این ترتیب هیچ‌وقت بیش از بیست درخواست فعال ندارم.

**Example** در نمونهٔ زیر حتی برای هزار شناسه حداکثر بیست عملیات هم‌زمان آغاز می‌شه. خروجی به ترتیب ورودی می‌مونه. برای کنترل خطا در هر کار باید سیاست جدا تعریف شود.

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

**Follow-up questions** #715 چرا Promise.all برای Throttling کافی نیست؟ · #717 چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

## 717. Async control — How do you preserve output order?

چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

> نتیجهٔ هر کار رو در اندیس اولیه ذخیره می‌کنم، حتی اگر تکمیل‌ها نامرتب باشن.

**Follow-up questions** #716 چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟ · #718 AbortSignal چطور لغو عملیات را منتقل می‌کند؟

## 718. Async control — How does AbortSignal propagate cancellation?

AbortSignal چطور لغو عملیات را منتقل می‌کند؟

> signal مشترک رو به توابع پشتیبان می‌دم و کارهای صف‌شده قبل از شروع آن رو بررسی می‌کنن.

**Follow-up questions** #716 چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟ · #717 چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

## 719. Async control — How do you avoid unhandled rejections?

چطور از Unhandled Rejection جلوگیری کنیم؟

> مالک هر Promise باید آن رو await یا return کند یا خطایش رو صریح مدیریت کند.

**Follow-up questions** #716 چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟ · #718 AbortSignal چطور لغو عملیات را منتقل می‌کند؟

## 720. Generators — What does yield do?

**Scenario** پروندهٔ بزرگ باید رکورد به رکورد و تا رسیدن به اولین خطا خوانده شود.

yield در Generator چه کاری انجام می‌دهد؟

> مقدار رو تحویل می‌ده و وضعیت اجرای generator رو تا next بعدی حفظ می‌کنه.

**Follow-up questions** #721 Iterator Protocol چیست؟ · #722 چه چیزی یک شیء را Iterable می‌کند؟

## 721. Generators — What is the iterator protocol?

Iterator Protocol چیست؟

> متد next نتیجه‌ای با value و done برای ادامه یا پایان می‌ده.

**Follow-up questions** #720 yield در Generator چه کاری انجام می‌دهد؟ · #722 چه چیزی یک شیء را Iterable می‌کند؟

## 722. Generators — What makes an object iterable?

چه چیزی یک شیء را Iterable می‌کند؟

> متد Symbol.iterator باید iterator قابل پیمایش بسازد.

**Follow-up questions** #724 چطور یک Async Iterable را پیمایش کنیم؟ · #721 Iterator Protocol چیست؟

## 723. Generators — When is an async generator useful?

چه زمانی Async Generator مفید است؟

> وقتی دریافت هر بخش داده به انتظار شبکه یا دیسک نیاز دارد.

**Follow-up questions** #724 چطور یک Async Iterable را پیمایش کنیم؟ · #722 چه چیزی یک شیء را Iterable می‌کند؟

## 724. Generators — How do you consume an async iterable?

چطور یک Async Iterable را پیمایش کنیم؟

> با for await of هر بخش رو می‌گیرم و در پایان زودهنگام منابع رو در finally آزاد می‌کنم.

**Follow-up questions** #723 چه زمانی Async Generator مفید است؟ · #722 چه چیزی یک شیء را Iterable می‌کند؟

## 725. TypeScript generics — Why use two type parameters for map?

**Scenario** تابع عمومی فهرست نتایج رو می‌گیره و خروجی رو با حفظ نوع تبدیل می‌کنه.

چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

> نوع هر عنصر ورودی T و نوع خروجی تابع U است و نتیجه U[] می‌شه.

**Follow-up questions** #728 چه زمانی Default Type برای Generic مفید است؟ · #726 keyof در TypeScript چه نوعی تولید می‌کند؟

## 726. TypeScript generics — What does keyof produce?

keyof در TypeScript چه نوعی تولید می‌کند؟

> اتحاد کلیدهای مجاز نوع رو برای محدودکردن دسترسی می‌ده.

**Follow-up questions** #725 چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟ · #727 Indexed Access Type یعنی T[K] چطور عمل می‌کند؟

## 727. TypeScript generics — How does indexed access T[K] work?

Indexed Access Type یعنی T[K] چطور عمل می‌کند؟

> نوع مقدار کلید K رو از T استخراج می‌کنه و رابطهٔ کلید با خروجی حفظ می‌شه.

**Follow-up questions** #726 keyof در TypeScript چه نوعی تولید می‌کند؟ · #728 چه زمانی Default Type برای Generic مفید است؟

## 728. TypeScript generics — When is a default type useful?

چه زمانی Default Type برای Generic مفید است؟

> برای نتیجهٔ عمومی با نوع خطای معمول، نوع پیش‌فرض می‌دم و امکان تخصصی‌سازی می‌مونه.

**Follow-up questions** #725 چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟ · #727 Indexed Access Type یعنی T[K] چطور عمل می‌کند؟

## 729. Type narrowing — What is a discriminated union?

**Scenario** پاسخ پرداخت یا موفق با receipt است یا ناموفق با reason.

Discriminated Union چیست؟

> حالت‌های مجزا با یک فیلد مشترک دارای مقدار لفظی متمایز تعریف می‌شن.

**Follow-up questions** #730 چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟ · #731 Type Predicate در TypeScript چیست؟

## 730. Type narrowing — Why prefer unions over optional fields?

چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟

> ترکیب‌های غیرممکن مثل موفقیت بدون رسید در مدل قابل ساخت نیستن.

**Follow-up questions** #729 Discriminated Union چیست؟ · #731 Type Predicate در TypeScript چیست؟

## 731. Type narrowing — What is a type predicate?

Type Predicate در TypeScript چیست؟

> تابع با خروجی مانند value is Order که پس از بررسی نوع رو محدود می‌کنه.

**Follow-up questions** #730 چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟ · #732 چرا Type Assertion ممکن است خطرناک باشد؟

## 732. Type narrowing — Why is a type assertion risky?

چرا Type Assertion ممکن است خطرناک باشد؟

> فقط نظر کامپایلر رو تغییر می‌ده و دادهٔ ورودی رو اعتبارسنجی نمی‌کنه.

**Follow-up questions** #731 Type Predicate در TypeScript چیست؟ · #730 چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟

## 733. Type transformations — What does Readonly enforce?

**Scenario** از مدل سفارش، قرارداد فقط‌خواندنی و نسخهٔ ویرایش محدود ساخته می‌شه.

Readonly چه چیزی را در TypeScript تضمین می‌کند؟

> انتساب مجدد ویژگی‌های سطح اول رو در زمان کامپایل منع می‌کنه.

**Follow-up questions** #734 Required چه چیزی را در Type تغییر می‌دهد؟ · #735 چه زمانی Record انتخاب خوبی است؟

## 734. Type transformations — What does Required change?

Required چه چیزی را در Type تغییر می‌دهد؟

> اختیاری بودن ویژگی‌ها رو حذف می‌کنه. دادهٔ واقعی ناقص رو کامل نمی‌کنه.

**Follow-up questions** #733 Readonly چه چیزی را در TypeScript تضمین می‌کند؟ · #735 چه زمانی Record انتخاب خوبی است؟

## 735. Type transformations — When is Record a good choice?

چه زمانی Record انتخاب خوبی است؟

> اگر برای هر وضعیت سفارش باید یک پیام داشته باشم، با Record<OrderStatus, string> نبود یکی از وضعیت‌ها رو همان موقع کامپایل می‌بینم.

**Follow-up questions** #734 Required چه چیزی را در Type تغییر می‌دهد؟ · #736 Mapped Type در TypeScript چطور عمل می‌کند؟

## 736. Type transformations — How does a mapped type work?

Mapped Type در TypeScript چطور عمل می‌کند؟

> با پیمایش کلیدهای نوع، قرارداد تازه‌ای از ویژگی‌ها می‌سازد.

**Follow-up questions** #735 چه زمانی Record انتخاب خوبی است؟ · #737 infer در Conditional Type چه چیزی را استخراج می‌کند؟

## 737. Type transformations — What does conditional infer extract?

infer در Conditional Type چه چیزی را استخراج می‌کند؟

> نوع بخشی از ساختار منطبق رو داخل شاخهٔ شرط استخراج می‌کنه.

**Follow-up questions** #736 Mapped Type در TypeScript چطور عمل می‌کند؟ · #738 Awaited چه کمکی به نوع خروجی Promise می‌کند؟

## 738. Type transformations — How does Awaited help?

Awaited چه کمکی به نوع خروجی Promise می‌کند؟

> نوع حاصل پس از باز کردن Promiseهای تودرتو رو مدل می‌کنه.

**Follow-up questions** #737 infer در Conditional Type چه چیزی را استخراج می‌کند؟ · #736 Mapped Type در TypeScript چطور عمل می‌کند؟

## 739. Type safety — Why enable strictNullChecks?

**Scenario** خطای تولید از خواندن کلید ناموجود یک دیکشنری در کد ظاهراً تایپ‌شده آمده است.

چرا strictNullChecks را فعال کنیم؟

> null و undefined جدا بررسی می‌شن و پیش از دسترسی باید وضعیتشان معلوم باشه.

**Follow-up questions** #740 noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟ · #741 as const چه اطلاعاتی را حفظ می‌کند؟

## 740. Type safety — What does noUncheckedIndexedAccess add?

noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟

> برای دسترسی اندیسی نامطمئن امکان undefined رو وارد نوع می‌کنه.

**Follow-up questions** #739 چرا strictNullChecks را فعال کنیم؟ · #741 as const چه اطلاعاتی را حفظ می‌کند؟

## 741. Type safety — What does as const preserve?

as const چه اطلاعاتی را حفظ می‌کند؟

> نوع‌های لفظی و ویژگی‌های فقط‌خواندنی عبارت ثابت رو حفظ می‌کنه.

**Follow-up questions** #740 noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟ · #742 تفاوت satisfies با Type Annotation چیست؟

## 742. Type safety — How does satisfies differ from an annotation?

تفاوت satisfies با Type Annotation چیست؟

> سازگاری رو بررسی می‌کنه و معمولاً اطلاعات دقیق‌تر inferred عبارت رو حفظ می‌کنه.

**Follow-up questions** #741 as const چه اطلاعاتی را حفظ می‌کند؟ · #743 آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟

## 743. Type safety — Can TypeScript validate incoming JSON alone?

آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟

> نه. نوع‌ها هنگام اجرا حذف می‌شن و schema معتبرسنج لازم است.

**Follow-up questions** #742 تفاوت satisfies با Type Annotation چیست؟ · #741 as const چه اطلاعاتی را حفظ می‌کند؟

## 744. Modules and builds — CommonJS or ESM?

**Scenario** پکیج مشترک Node در توسعه کار می‌کنه ولی در نسخهٔ build با خطای import روبه‌روست.

تفاوت CommonJS و ESM چیست؟

> در CommonJS معمولاً ماژول رو با require می‌گیریم و با module.exports خروجی می‌دیم. ESM از import و export استفاده می‌کنه و binding واردشده می‌تونه تغییر مقدار صادرشده رو منعکس کند.

**Follow-up questions** #745 import type چه چیزی را از خروجی حذف می‌کند؟ · #746 چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

## 745. Modules and builds — What does import type remove?

import type چه چیزی را از خروجی حذف می‌کند؟

> وابستگی صرفاً نوعی از خروجی اجرا پاک می‌شه. برای کلاس موردنیاز DI کافی نیست.

**Follow-up questions** #744 تفاوت CommonJS و ESM چیست؟ · #746 چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

## 746. Modules and builds — Why can path aliases fail at runtime?

چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

> تنظیم paths الزاماً نشانی خروجی رو بازنویسی نمی‌کنه. loader یا build باید همان نگاشت رو بشناسد.

**Follow-up questions** #745 import type چه چیزی را از خروجی حذف می‌کند؟ · #747 چرا از Circular Import دوری کنیم؟

## 747. Modules and builds — Why avoid circular module imports?

چرا از Circular Import دوری کنیم؟

> خواندن مقدار پیش از مقداردهی یا export ناقص به ترتیب اجرا وابسته می‌شه.

**Follow-up questions** #746 چرا Path Alias ممکن است موقع اجرا خطا بدهد؟ · #748 فایل Declaration چیست؟

## 748. Modules and builds — What is a declaration file?

فایل Declaration چیست؟

> فایل d.ts شکل نوعی API رو برای کامپایلر بیان می‌کنه و پیاده‌سازی اجرایی ندارد.

**Follow-up questions** #747 چرا از Circular Import دوری کنیم؟ · #746 چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

## 749. Functional utilities — Debounce or throttle?

**Scenario** کادر جست‌وجو با هر حرف درخواست می‌فرستد و اسکرول هم متریک ثبت می‌کنه.

تفاوت Debounce و Throttle چیست؟

> برای کادر جست‌وجو با debounce صبر می‌کنم تا کاربر کمی از تایپ دست بکشد. برای اسکرول با throttle حتی اگر کاربر متوقف نشود، تعداد اجراها رو در هر ثانیه محدود می‌کنم.

**Follow-up questions** #750 Memoization چه زمانی مناسب است؟ · #751 Currying چیست؟

## 750. Functional utilities — When does memoization work?

Memoization چه زمانی مناسب است؟

> وقتی محاسبه پرهزینه است و برای ورودی یکسان نتیجه تفاوت نمی‌کنه، ذخیرهٔ نتیجه می‌ارزد. اگر بیشتر ورودی‌ها فقط یک بار دیده شوند، memoization ممکنه صرفاً مصرف حافظه رو زیاد کند.

**Follow-up questions** #749 تفاوت Debounce و Throttle چیست؟ · #751 Currying چیست؟

## 751. Functional utilities — What is currying?

Currying چیست؟

> تبدیل تابع چندورودی به زنجیرهٔ توابع تک‌ورودی برای تخصصی‌سازی تدریجی.

**Follow-up questions** #750 Memoization چه زمانی مناسب است؟ · #752 چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟

## 752. Functional utilities — Why prefer a pure transformation?

چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟

> بدون تغییر ورودی یا اثر خارجی، نتیجه قابل پیش‌بینی و تست مستقل است.

**Follow-up questions** #751 Currying چیست؟ · #753 چطور از وضعیت قدیمی داخل Closure جلوگیری کنیم؟

## 753. Functional utilities — How do you avoid stale closure state?

چطور از وضعیت قدیمی داخل Closure جلوگیری کنیم؟

> مقدار به‌روز رو در زمان اجرا دریافت می‌کنم یا callback رو با وابستگی صحیح دوباره می‌سازم.

**Follow-up questions** #752 چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟ · #751 Currying چیست؟

---

برای مطالعهٔ بیشتر · [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Meta_programming) · [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [Memory](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

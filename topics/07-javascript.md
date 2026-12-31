# JavaScript and TypeScript

## 088. How do JavaScript Proxy and Reflect work? ★

Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟

> Proxy به من اجازه می‌دهد وقتی کسی یک ویژگی شیء را می‌خواند یا تغییر می‌دهد، وسط کار یک قاعده اجرا کنم. مثلاً در set قیمت منفی را رد می‌کنم و بقیهٔ مقدارها را با Reflect.set به همان روش عادی روی شیء می‌نویسم.

در این مثال قیمت منفی رد می‌شود. trap مربوط به set باید نتیجهٔ بولی موفقیت را برگرداند. دسترسی مستقیم به شیء اصلی از Proxy عبور نمی‌کند، بنابراین اعتبارسنجی سمت سرور هنوز لازم است.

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

**کلیدواژه‌ها** پراکسی پروکسی proxy traps get set handler reflect جاوا اسکریپت

## 089. How do you detect and prevent memory leaks in Node.js? ★

چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟

> اگر بعد از هر قطع اتصال، listener هنوز socket را نگه داشته باشد، GC نمی‌تواند حافظه‌اش را آزاد کند. اول چند بار یک بار کاری ثابت را تکرار می‌کنم. اگر کف heap بعد از GC بالا برود، دو snapshot را مقایسه می‌کنم تا ببینم چه چیزی هنوز به آن اشیا ارجاع دارد.

مثلاً با هر اتصال سوکت یک listener روی bus می‌ماند و کل socket را نگه می‌دارد. هنگام قطع آن را حذف می‌کنم و تست اتصال و قطع را تکرار می‌کنم. رشد RSS با heap ثابت ممکن است بیرون heap باشد. snapshot را روی نمونهٔ ایزوله می‌گیرم چون حافظه و توقف زیادی می‌خواهد.

```js
function attach(socket,bus){
  const send = data => socket.emit('update',data)
  bus.on('update',send)
  socket.once('disconnect',()=>bus.off('update',send))
}
```

**کلیدواژه‌ها** نشت حافظه مموری لیک memory leak heap snapshot garbage collection gc listener closure timer

## 090. How do TypeScript generics preserve type information? ★

Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟

> فرض کنیم تابعی یک شیء و نام یکی از فیلدهایش را می‌گیرد. با Generic می‌توانم بگویم کلید باید متعلق به همین شیء باشد و نتیجه هم دقیقاً نوع همان فیلد را داشته باشد. با any اگر نام فیلد را غلط بنویسم احتمالاً تازه موقع اجرا متوجه می‌شوم.

برای شیء سفارش، انتخاب id خروجی عدد می‌دهد و کلید ساختگی در زمان کامپایل خطاست. این تضمین دادهٔ خام دریافتی از شبکه را در runtime اعتبارسنجی نمی‌کند.

```ts
function pickField<T, K extends keyof T>(obj:T,key:K):T[K]{
  return obj[key]
}
const order = {id:42,status:'paid'}
const id = pickField(order,'id') // number
// pickField(order,'amount') // compile error
```

**کلیدواژه‌ها** جنریک ژنریک generics type parameter constraint keyof extends تایپ اسکریپت

## 091. In what order do synchronous code, promises and timers run?

ترتیب Promise و setTimeout و کد هم‌زمان چیست؟

> اول کد هم‌زمان اجرا می‌شود. بعد نوبت microtaskهای آماده مثل then است و پس از آن timer فرصت اجرا پیدا می‌کند. setTimeout با زمان صفر فقط می‌گوید تأخیر عمدی نمی‌خواهم، تضمین نمی‌کند callback همین الان اجرا شود.

خروجی این کد A D C B است. در Node ترتیب setImmediate و setTimeout خارج از زمینهٔ مشخص تضمین عمومی ندارد. زنجیرهٔ بی‌پایان microtask می‌تواند I/O را معطل کند.

```js
console.log('A')
setTimeout(()=>console.log('B'),0)
Promise.resolve().then(()=>console.log('C'))
console.log('D')
```

**کلیدواژه‌ها** event loop microtask macrotask ایونت لوپ صف nextTick setImmediate async await

## 092. How do Promise.all, allSettled, race and any differ?

فرق Promise.all و allSettled و race و any چیست؟

> اگر همهٔ نتایج را لازم دارم از all استفاده می‌کنم. اگر شکست یکی نباید بقیهٔ نتایج را پنهان کند allSettled مناسب است. race اولین نتیجه، حتی خطا، را می‌دهد. any منتظر اولین موفقیت می‌ماند.

برای نمایش داشبورد ناقص allSettled مناسب است. شکست all بقیه را خودکار لغو نمی‌کند. برای عملیات سازگار از AbortController و برای هزار درخواست از محدودیت هم‌زمانی استفاده می‌کنم.

**کلیدواژه‌ها** parallel concurrent promise rejection abortcontroller موازی پرامیس

## 093. How can a closure retain memory?

Closure چیست و چه ربطی به حافظه دارد؟

> تابع حتی بعد از تمام شدن تابع بیرونی به متغیرهای محیطی که در آن تعریف شده دسترسی دارد. به این می‌گوییم closure. برای شمارنده مفید است ولی اگر تابع را جایی دائمی ثبت کنیم ممکن است دادهٔ بزرگی را هم زنده نگه دارد.

هر بار ساخت شمارنده محیط جدا دارد. اگر callback ثبت‌شده در یک emitter سراسری دادهٔ بزرگ درخواست را capture کند، آن داده تا حذف مرجع باقی می‌ماند.

```js
function counter(){ let n=0; return ()=>++n }
const next=counter() // next() → 1, next() → 2
```

**کلیدواژه‌ها** کلوژر lexical scope var let بستار

## 094. How does this differ in arrow functions and regular functions?

تفاوت this در تابع معمولی و arrow چیست؟

> در تابع معمولی مهم است تابع را چطور صدا زده‌ایم. اگر متد را از شیء جدا کنیم ممکن است this تغییر کند. تابع arrow مقدار this را از محیط بیرونی می‌گیرد و با bind هم نمی‌شود آن را عوض کرد.

اگر متد service.run را جدا به callback بدهم ممکن است گیرنده را از دست بدهد. از تابع پوشاننده یا bind با همان service استفاده می‌کنم.

**کلیدواژه‌ها** bind call apply lexical this فلش

## 095. How do shallow and deep copies differ?

فرق کپی سطحی و عمیق چیست؟

> اگر از سفارش با spread کپی بگیرم، خود سفارش تازه است ولی address هنوز همان شیء قبلی است. برای تغییر شهر باید از address هم کپی بگیرم یا اگر نوع داده پشتیبانی می‌شود از structuredClone استفاده کنم.

در کپی سفارش، تغییر address.city روی نسخهٔ سطحی می‌تواند نسخهٔ اصلی را تغییر دهد. برای اصلاح محدود، مسیر address را هم جدا کپی می‌کنم. structuredClone تابع را کپی نمی‌کند.

**کلیدواژه‌ها** spread shallow deep clone structuredClone reference کپی آبجکت

## 096. How do unknown, any and never differ in TypeScript?

فرق unknown و any و never چیست؟

> با any می‌توانم تقریباً هر کاری بکنم و بررسی نوع را از دست می‌دهم. با unknown اول باید معلوم کنم چه داده‌ای دارم. never یعنی در آن نقطه نباید هیچ مقدار ممکنی باقی مانده باشد، مثلاً بعد از رسیدگی به تمام حالت‌های یک union.

پاسخ سرویس خارجی را unknown می‌گیرم و schema را می‌سنجم. در switch روی union با قرار دادن مقدار باقی‌مانده در never، اضافه شدن حالت جدید بدون رسیدگی خطای کامپایل می‌دهد.

**کلیدواژه‌ها** type guard narrowing exhaustive union نوع ناشناخته

## 097. When do you use interfaces, type aliases and utility types?

فرق interface و type و Utility Type چیست؟

> برای شکل یک شیء هم type دارم هم interface. اگر بخواهم چند تعریف هم‌نام با هم ادغام شوند interface مناسب است. برای union یا tuple معمولاً type می‌نویسم. با Pick و Omit هم نوع جدید را از روی فیلدهای نوع قبلی می‌سازم.

برای ویرایش پروفایل، نوع ورودی را فقط از نام و عکس می‌سازم. Omit در زمان اجرا فیلد password را از JSON حذف نمی‌کند.

```ts
type User = {id:number; name:string; photo:string; role:string}
type UpdateProfile = Partial<Pick<User,'name' | 'photo'>>
```

**کلیدواژه‌ها** partial pick omit readonly record mapped types اینترفیس type alias

## 098. Why does forEach fail to wait for async callbacks?

چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟

> forEach به Promise برگشتی از callback کاری ندارد و قبل از تمام شدن درخواست‌ها برمی‌گردد. اگر ترتیب مهم باشد از for of و await استفاده می‌کنم. برای چند کار مستقل از Promise.all با map استفاده می‌کنم.

اگر ترتیب ثبت گردش‌های حساب مهم است، اجرای سری مناسب است. برای ۵۰هزار ایمیل صف کار با concurrency محدود می‌گذارم تا همه یکجا شروع نشوند.

**کلیدواژه‌ها** async loop map for of concurrency await promise حلقه غیرهمزمان

## 665. JavaScript scope — Why does var often print the final counter?

**Scenario** در حلقه سه callback ساخته می‌شوند و بعد از اتمام حلقه اجرا می‌شوند.

چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟

> همهٔ callbackها به یک binding تابعی مشترک اشاره دارند.

## 666. JavaScript scope — How does let change a loop capture?

let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟

> در حلقهٔ for برای هر دور binding جدا می‌سازد و هر callback مقدار همان دور را می‌بیند.

## 667. JavaScript scope — What is the temporal dead zone?

Temporal Dead Zone چیست؟

> از ورود به بلوک تا مقداردهی let یا const دسترسی به آن binding خطاست.

## 668. JavaScript scope — Can const objects change?

آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟

> خود مرجع دوباره مقدار نمی‌گیرد اما ویژگی‌های شیء می‌توانند عوض شوند.

## 669. JavaScript scope — What is lexical shadowing?

Lexical Shadowing چیست؟

> تعریف محلی هم‌نام، دسترسی مستقیم به نام محیط بیرونی را در آن محدوده می‌پوشاند.

## 670. JavaScript scope — What is hoisted for var?

در var چه چیزی Hoist می‌شود؟

> binding پیش از اجرای دستور ساخته و با undefined آغاز می‌شود. مقدار انتساب بعداً می‌رسد.

## 671. Equality and coercion — Why prefer strict equality?

**Scenario** فرم تنظیمات مقادیر صفر، رشتهٔ خالی، false و null را جداگانه می‌پذیرد.

چرا از عملگر مقایسه دقیق === استفاده کنیم؟

> بدون تبدیل ضمنی نوع مقایسه می‌کند و صفر را با رشتهٔ صفر یکی نمی‌گیرد.

## 672. Equality and coercion — When does nullish coalescing beat logical OR?

چه زمانی عملگر ?? بهتر از OR است؟

> فقط null و undefined را جایگزین می‌کند و صفر و false معتبر را نگه می‌دارد.

## 673. Equality and coercion — What does optional chaining guard?

Optional Chaining جلوی چه خطایی را می‌گیرد؟

> دسترسی زنجیره‌ای در برخورد با null یا undefined متوقف و undefined برمی‌گرداند.

## 674. Equality and coercion — Why use Number.isNaN?

چرا از Number.isNaN استفاده می‌کنیم؟

> بدون تبدیل ورودی فقط مقدار عددی NaN را تشخیص می‌دهد.

## 675. Equality and coercion — How does Object.is differ from strict equality?

تفاوت Object.is و === چیست؟

> NaN را با خودش برابر و مثبت صفر را از منفی صفر متمایز می‌کند.

## 676. Prototypes — How is a missing property resolved?

**Scenario** صدها شیء یک متد مشترک دارند و یکی از نمونه‌ها همان نام را بازنویسی می‌کند.

وقتی پراپرتی در خود شیء نیست، چطور پیدا می‌شود؟

> پس از خود شیء زنجیرهٔ prototype تا یافتن ویژگی یا رسیدن به null پیموده می‌شود.

## 677. Prototypes — What does Object.hasOwn check?

Object.hasOwn چه چیزی را بررسی می‌کند؟

> مالکیت مستقیم ویژگی را حتی اگر مقدار undefined باشد بررسی می‌کند.

## 678. Prototypes — How does the in operator differ?

تفاوت عملگر in با Object.hasOwn چیست؟

> اگر ویژگی فقط روی prototype باشد، in باز هم true می‌دهد ولی Object.hasOwn روی خود نمونه false است.

## 679. Prototypes — Where do class instance methods live?

متدهای نمونه یک Class کجا قرار دارند؟

> متد معمول کلاس روی prototype مشترک است، فیلد arrow معمولاً برای هر نمونه ساخته می‌شود.

## 680. Prototypes — What does Object.create(null) provide?

Object.create(null) چه چیزی ایجاد می‌کند؟

> شیء بدون prototype برای فرهنگ کلیدها، بدون متدهای ارثی معمول.

## 681. Property descriptors — What does enumerable control?

**Scenario** کد سفارش باید خواندنی بماند ولی برخی فیلدها در پیمایش دیده نشوند.

پراپرتی enumerable چه چیزی را کنترل می‌کند؟

> حضور ویژگی در پیمایش‌های معمول مانند Object.keys و کپی spread.

## 682. Property descriptors — What does writable control?

پراپرتی writable چه کاری انجام می‌دهد؟

> امکان تغییر مقدار ویژگی داده‌ای از طریق انتساب.

## 683. Property descriptors — What does configurable control?

پراپرتی configurable چه چیزی را کنترل می‌کند؟

> امکان حذف و تغییر بخش‌های اساسی توصیفگر ویژگی.

## 684. Property descriptors — How does seal differ from freeze?

تفاوت Object.seal و Object.freeze چیست؟

> seal افزودن و حذف را می‌بندد. freeze تغییر فیلد داده‌ای موجود را هم محدود می‌کند.

## 685. Property descriptors — Is Object.freeze recursive?

آیا Object.freeze تودرتو عمل می‌کند؟

> نه. اشیای تودرتو باید جداگانه مدیریت شوند.

## 686. Proxy traps — What does the get trap receive?

**Scenario** شیئی تغییرات تنظیمات را ثبت می‌کند و برای خواندن مقدار پیش‌فرض دارد.

Trap مربوط به get در Proxy چه آرگومان‌هایی دارد؟

> شیء هدف، کلید و گیرنده که برای اجرای getter مهم است.

## 687. Proxy traps — Why forward receiver through Reflect.get?

چرا receiver را به Reflect.get می‌دهیم؟

> تا this در getter مطابق گیرندهٔ واقعی دسترسی باشد.

## 688. Proxy traps — What does ownKeys intercept?

Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟

> فهرست کلیدهای خود شیء را با رعایت محدودیت ویژگی‌های غیرقابل پیکربندی کنترل می‌کند.

## 689. Proxy traps — How do you disable a temporary proxy?

چطور یک Proxy موقت را غیرفعال کنیم؟

> با Proxy.revocable و اجرای revoke دسترسی‌های بعدی از همان واسطه را متوقف می‌کنم.

## 690. Collections — Map or plain object?

**Scenario** شناسهٔ کاربر عددی است و برای اشیای موقت metadata نگه می‌داریم.

چه زمانی از Map و چه زمانی از Object ساده استفاده کنیم؟

> Map کلید با نوع دلخواه و ترتیب درج دارد. شیء برای ساختار فیلدهای معلوم مناسب است.

## 691. Collections — How does Set deduplicate objects?

Set چطور اشیای تکراری را تشخیص می‌دهد؟

> با هویت مرجع، پس دو شیء جدا با محتوای مشابه یکتا محسوب می‌شوند.

## 692. Collections — Why use WeakMap for metadata?

چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟

> وجود کلید شیء در WeakMap به‌تنهایی مانع جمع‌آوری آن نمی‌شود.

## 693. Collections — Why is WeakMap not enumerable?

چرا WeakMap قابل پیمایش نیست؟

> قابل مشاهده بودن فهرست کلیدها به زمان غیرقطعی جمع‌آوری حافظه وابسته می‌شد.

## 694. Collections — Can WeakMap replace an LRU cache?

آیا WeakMap می‌تواند جای کش LRU را بگیرد؟

> WeakMap برای وصل کردن اطلاعات به عمر یک شیء خوب است ولی نمی‌توانم کلیدهایش را به ترتیب استفاده مرور کنم یا بگویم وقتی به صد مورد رسید قدیمی‌ترین را حذف کند.

## 695. Array methods — map or forEach?

**Scenario** برای فاکتور، اقلام ناموجود حذف و مجموع قیمت بقیه محاسبه می‌شود.

تفاوت map و forEach چیست؟

> map آرایهٔ تبدیل‌شده می‌دهد. forEach برای اثر جانبی است و نتیجهٔ callbackها را جمع نمی‌کند.

## 696. Array methods — find or filter?

تفاوت find و filter چیست؟

> find اولین تطابق یا undefined و filter آرایهٔ همهٔ تطابق‌ها را می‌دهد.

## 697. Array methods — Why pass a reduce initial value?

چرا به reduce مقدار اولیه بدهیم؟

> نوع و نتیجهٔ ورودی خالی مشخص می‌شود و خطای reduce روی آرایهٔ خالی رخ نمی‌دهد.

## 698. Array methods — slice or splice?

تفاوت slice و splice چیست؟

> slice بخش جدید برمی‌گرداند. splice خود آرایه را با حذف یا درج تغییر می‌دهد.

## 699. Array methods — Why can map with parseInt fail?

چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟

> اندیس به عنوان پارامتر مبنای parseInt می‌رسد. تابع تک‌آرگومانی با مبنای ۱۰ می‌دهم.

## 700. Promise chaining — Why return a promise inside then?

**Scenario** تابع ذخیره بعد از اعتبارسنجی اجرا می‌شود و شکست هر مرحله باید به فراخواننده برسد.

چرا داخل then باید Promise را return کنیم؟

> تا زنجیره منتظر نتیجهٔ مرحله بماند و خطا به catch برسد.

## 701. Promise chaining — What happens when catch returns a value?

اگر catch یک مقدار برگرداند چه می‌شود؟

> زنجیره با همان مقدار موفق می‌شود. برای انتشار خطا باید دوباره throw کرد.

## 702. Promise chaining — Can finally change the outcome?

آیا finally می‌تواند نتیجه Promise را عوض کند؟

> اگر خطا دهد یا Promise ردشده برگرداند نتیجهٔ قبلی را با شکست تازه جایگزین می‌کند.

## 703. Promise chaining — When does the Promise executor run?

Executor یک Promise چه زمانی اجرا می‌شود؟

> هنگام ساخت Promise به شکل هم‌زمان اجرا می‌شود. handlerهای then بعداً اجرا می‌شوند.

## 704. Promise chaining — Does Promise.race cancel the loser?

آیا Promise.race عملیات بازنده را لغو می‌کند؟

> خیر. منابع عملیات بازنده را با لغو صریح و پاک‌سازی آزاد می‌کنم.

## 705. Node event loop — Why can a zero-delay timer be late?

**Scenario** در callback خواندن فایل، چند timer، microtask و setImmediate ثبت شده است.

چرا Timer با تأخیر صفر ممکن است دیر اجرا شود؟

> تأخیر تنها آستانهٔ آمادگی است. کار جاری و صف‌های قبلی اجرای آن را عقب می‌اندازند.

## 706. Node event loop — When is setImmediate useful?

چه زمانی setImmediate مفید است؟

> وقتی داخل callback یک عملیات I/O هستم و می‌خواهم بخشی از کار را به مرحلهٔ check بعد از poll بسپارم، از setImmediate استفاده می‌کنم.

## 707. Node event loop — How can nextTick starve I/O?

چطور process.nextTick می‌تواند I/O را عقب بیندازد؟

> ثبت بازگشتی مداوم اجازهٔ بازگشت کنترل به حلقهٔ رویداد را نمی‌دهد.

## 708. Node event loop — Does await pause the entire process?

آیا await تمام پردازش Node را متوقف می‌کند؟

> نه. ادامهٔ همان تابع را تا تعیین تکلیف خروجی عقب می‌اندازد.

## 709. Node event loop — Why split CPU work into chunks?

چرا محاسبات CPU را به قطعات کوچک تقسیم می‌کنیم؟

> بین قطعه‌ها به I/O فرصت می‌دهم. برای موازی‌سازی واقعی worker لازم است.

## 710. Memory management — What makes an object collectible?

**Scenario** بعد از هر بار اتصال و قطع، تعداد listenerها و اندازهٔ heap افزایش می‌یابد.

چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟

> GC وقتی می‌تواند یک شیء را جمع کند که دیگر از ریشه‌های زندهٔ برنامه مسیر ارجاع قوی به آن نرسد. زمان دقیق آزاد شدن حافظه دست ما نیست.

**Example** اگر بعد از ۱۰۰ بار قطع، bus هنوز ۱۰۰ تابع نگهدارندهٔ socket را داشته باشد، GC نمی‌تواند آن‌ها را جمع کند. بعد از off شمار listener باید به مقدار پایه برگردد.

## 711. Memory management — Do circular references always leak?

آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟

> نه. یک چرخهٔ غیرقابل دسترسی توسط GC قابل جمع‌آوری است.

## 712. Memory management — Why does removing an anonymous listener fail?

چرا حذف Listener ناشناس ممکن است ناموفق باشد؟

> تابع تازه با همان بدنه هویت متفاوت دارد. مرجع ثبت‌شده را برای off نگه می‌دارم.

## 713. Memory management — What is a retaining path?

Retaining Path در Heap Snapshot چیست؟

> زنجیرهٔ ارجاع از ریشه تا شیء باقی‌مانده که علت آزاد نشدن را نشان می‌دهد.

## 714. Memory management — How can buffers grow outside the heap?

چطور Bufferها خارج از JS Heap رشد می‌کنند؟

> حافظهٔ بایت‌ها می‌تواند خارج از heap اصلی باشد. external و arrayBuffers و RSS را بررسی می‌کنم.

## 715. Async control — Why is Promise.all insufficient for throttling?

**Scenario** برای هزار درخواست بیرونی بیش از ۲۰ کار هم‌زمان مجاز نیست.

چرا Promise.all برای Throttling کافی نیست؟

> اگر map کارها را قبلاً آغاز کند all فقط نتایج را جمع می‌کند.

## 716. Async control — How do you implement bounded concurrency?

چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟

> به‌جای اینکه هزار Promise را یکجا شروع کنم، بیست worker راه می‌اندازم. هر کدام پس از تمام شدن کار فعلی، درخواست بعدی را از صف برمی‌دارد. به این ترتیب هیچ‌وقت بیش از بیست درخواست فعال ندارم.

**Example** در نمونهٔ زیر حتی برای هزار شناسه حداکثر بیست عملیات هم‌زمان آغاز می‌شود. خروجی به ترتیب ورودی می‌ماند. برای کنترل خطا در هر کار باید سیاست جدا تعریف شود.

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

## 717. Async control — How do you preserve output order?

چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟

> نتیجهٔ هر کار را در اندیس اولیه ذخیره می‌کنم، حتی اگر تکمیل‌ها نامرتب باشند.

## 718. Async control — How does AbortSignal propagate cancellation?

AbortSignal چطور لغو عملیات را منتقل می‌کند؟

> signal مشترک را به توابع پشتیبان می‌دهم و کارهای صف‌شده قبل از شروع آن را بررسی می‌کنند.

## 719. Async control — How do you avoid unhandled rejections?

چطور از Unhandled Rejection جلوگیری کنیم؟

> مالک هر Promise باید آن را await یا return کند یا خطایش را صریح مدیریت کند.

## 720. Generators — What does yield do?

**Scenario** پروندهٔ بزرگ باید رکورد به رکورد و تا رسیدن به اولین خطا خوانده شود.

yield در Generator چه کاری انجام می‌دهد؟

> مقدار را تحویل می‌دهد و وضعیت اجرای generator را تا next بعدی حفظ می‌کند.

## 721. Generators — What is the iterator protocol?

Iterator Protocol چیست؟

> متد next نتیجه‌ای با value و done برای ادامه یا پایان می‌دهد.

## 722. Generators — What makes an object iterable?

چه چیزی یک شیء را Iterable می‌کند؟

> متد Symbol.iterator باید iterator قابل پیمایش بسازد.

## 723. Generators — When is an async generator useful?

چه زمانی Async Generator مفید است؟

> وقتی دریافت هر بخش داده به انتظار شبکه یا دیسک نیاز دارد.

## 724. Generators — How do you consume an async iterable?

چطور یک Async Iterable را پیمایش کنیم؟

> با for await of هر بخش را می‌گیرم و در پایان زودهنگام منابع را در finally آزاد می‌کنم.

## 725. TypeScript generics — Why use two type parameters for map?

**Scenario** تابع عمومی فهرست نتایج را می‌گیرد و خروجی را با حفظ نوع تبدیل می‌کند.

چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

> نوع هر عنصر ورودی T و نوع خروجی تابع U است و نتیجه U[] می‌شود.

## 726. TypeScript generics — What does keyof produce?

keyof در TypeScript چه نوعی تولید می‌کند؟

> اتحاد کلیدهای مجاز نوع را برای محدودکردن دسترسی می‌دهد.

## 727. TypeScript generics — How does indexed access T[K] work?

Indexed Access Type یعنی T[K] چطور عمل می‌کند؟

> نوع مقدار کلید K را از T استخراج می‌کند و رابطهٔ کلید با خروجی حفظ می‌شود.

## 728. TypeScript generics — When is a default type useful?

چه زمانی Default Type برای Generic مفید است؟

> برای نتیجهٔ عمومی با نوع خطای معمول، نوع پیش‌فرض می‌دهم و امکان تخصصی‌سازی می‌ماند.

## 729. Type narrowing — What is a discriminated union?

**Scenario** پاسخ پرداخت یا موفق با receipt است یا ناموفق با reason.

Discriminated Union چیست؟

> حالت‌های مجزا با یک فیلد مشترک دارای مقدار لفظی متمایز تعریف می‌شوند.

## 730. Type narrowing — Why prefer unions over optional fields?

چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟

> ترکیب‌های غیرممکن مثل موفقیت بدون رسید در مدل قابل ساخت نیستند.

## 731. Type narrowing — What is a type predicate?

Type Predicate در TypeScript چیست؟

> تابع با خروجی مانند value is Order که پس از بررسی نوع را محدود می‌کند.

## 732. Type narrowing — Why is a type assertion risky?

چرا Type Assertion ممکن است خطرناک باشد؟

> فقط نظر کامپایلر را تغییر می‌دهد و دادهٔ ورودی را اعتبارسنجی نمی‌کند.

## 733. Type transformations — What does Readonly enforce?

**Scenario** از مدل سفارش، قرارداد فقط‌خواندنی و نسخهٔ ویرایش محدود ساخته می‌شود.

Readonly چه چیزی را در TypeScript تضمین می‌کند؟

> انتساب مجدد ویژگی‌های سطح اول را در زمان کامپایل منع می‌کند.

## 734. Type transformations — What does Required change?

Required چه چیزی را در Type تغییر می‌دهد؟

> اختیاری بودن ویژگی‌ها را حذف می‌کند. دادهٔ واقعی ناقص را کامل نمی‌کند.

## 735. Type transformations — When is Record a good choice?

چه زمانی Record انتخاب خوبی است؟

> اگر برای هر وضعیت سفارش باید یک پیام داشته باشم، با Record<OrderStatus, string> نبود یکی از وضعیت‌ها را همان موقع کامپایل می‌بینم.

## 736. Type transformations — How does a mapped type work?

Mapped Type در TypeScript چطور عمل می‌کند؟

> با پیمایش کلیدهای نوع، قرارداد تازه‌ای از ویژگی‌ها می‌سازد.

## 737. Type transformations — What does conditional infer extract?

infer در Conditional Type چه چیزی را استخراج می‌کند؟

> نوع بخشی از ساختار منطبق را داخل شاخهٔ شرط استخراج می‌کند.

## 738. Type transformations — How does Awaited help?

Awaited چه کمکی به نوع خروجی Promise می‌کند؟

> نوع حاصل پس از باز کردن Promiseهای تودرتو را مدل می‌کند.

## 739. Type safety — Why enable strictNullChecks?

**Scenario** خطای تولید از خواندن کلید ناموجود یک دیکشنری در کد ظاهراً تایپ‌شده آمده است.

چرا strictNullChecks را فعال کنیم؟

> null و undefined جدا بررسی می‌شوند و پیش از دسترسی باید وضعیتشان معلوم باشد.

## 740. Type safety — What does noUncheckedIndexedAccess add?

noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟

> برای دسترسی اندیسی نامطمئن امکان undefined را وارد نوع می‌کند.

## 741. Type safety — What does as const preserve?

as const چه اطلاعاتی را حفظ می‌کند؟

> نوع‌های لفظی و ویژگی‌های فقط‌خواندنی عبارت ثابت را حفظ می‌کند.

## 742. Type safety — How does satisfies differ from an annotation?

تفاوت satisfies با Type Annotation چیست؟

> سازگاری را بررسی می‌کند و معمولاً اطلاعات دقیق‌تر inferred عبارت را حفظ می‌کند.

## 743. Type safety — Can TypeScript validate incoming JSON alone?

آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟

> نه. نوع‌ها هنگام اجرا حذف می‌شوند و schema معتبرسنج لازم است.

## 744. Modules and builds — CommonJS or ESM?

**Scenario** پکیج مشترک Node در توسعه کار می‌کند ولی در نسخهٔ build با خطای import روبه‌روست.

تفاوت CommonJS و ESM چیست؟

> در CommonJS معمولاً ماژول را با require می‌گیریم و با module.exports خروجی می‌دهیم. ESM از import و export استفاده می‌کند و binding واردشده می‌تواند تغییر مقدار صادرشده را منعکس کند.

## 745. Modules and builds — What does import type remove?

import type چه چیزی را از خروجی حذف می‌کند؟

> وابستگی صرفاً نوعی از خروجی اجرا پاک می‌شود. برای کلاس موردنیاز DI کافی نیست.

## 746. Modules and builds — Why can path aliases fail at runtime?

چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

> تنظیم paths الزاماً نشانی خروجی را بازنویسی نمی‌کند. loader یا build باید همان نگاشت را بشناسد.

## 747. Modules and builds — Why avoid circular module imports?

چرا از Circular Import دوری کنیم؟

> خواندن مقدار پیش از مقداردهی یا export ناقص به ترتیب اجرا وابسته می‌شود.

## 748. Modules and builds — What is a declaration file?

فایل Declaration چیست؟

> فایل d.ts شکل نوعی API را برای کامپایلر بیان می‌کند و پیاده‌سازی اجرایی ندارد.

## 749. Functional utilities — Debounce or throttle?

**Scenario** کادر جست‌وجو با هر حرف درخواست می‌فرستد و اسکرول هم متریک ثبت می‌کند.

تفاوت Debounce و Throttle چیست؟

> برای کادر جست‌وجو با debounce صبر می‌کنم تا کاربر کمی از تایپ دست بکشد. برای اسکرول با throttle حتی اگر کاربر متوقف نشود، تعداد اجراها را در هر ثانیه محدود می‌کنم.

## 750. Functional utilities — When does memoization work?

Memoization چه زمانی مناسب است؟

> وقتی محاسبه پرهزینه است و برای ورودی یکسان نتیجه تفاوت نمی‌کند، ذخیرهٔ نتیجه می‌ارزد. اگر بیشتر ورودی‌ها فقط یک بار دیده شوند، memoization ممکن است صرفاً مصرف حافظه را زیاد کند.

## 751. Functional utilities — What is currying?

Currying چیست؟

> تبدیل تابع چندورودی به زنجیرهٔ توابع تک‌ورودی برای تخصصی‌سازی تدریجی.

## 752. Functional utilities — Why prefer a pure transformation?

چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟

> بدون تغییر ورودی یا اثر خارجی، نتیجه قابل پیش‌بینی و تست مستقل است.

## 753. Functional utilities — How do you avoid stale closure state?

چطور از وضعیت قدیمی داخل Closure جلوگیری کنیم؟

> مقدار به‌روز را در زمان اجرا دریافت می‌کنم یا callback را با وابستگی صحیح دوباره می‌سازم.

---

برای مطالعهٔ بیشتر · [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Meta_programming) · [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [Memory](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

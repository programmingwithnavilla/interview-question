# TypeScript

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

## 725. TypeScript generics — Why use two type parameters for map?

چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟

> با Generic مستقل T و U برای map، رابطه Type ورودی و خروجی رو به Compiler می‌گم. T از Array ورودی و U از نتیجه Mapper Infer می‌شه. لازم نیست هردو یک Type باشن و Type Safety حفظ می‌شه. نوع ورودی و نتیجه callback مستقل‌اند و inference جهت تبدیل را حفظ می‌کند. پارامتر خروجی باید از return callback تعیین شود.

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

> Required<T> با یک Mapped Type علامت Optional رو از Propertyها حذف می‌کنه. این کار تضمین می‌کنه در سطح Type همه Fieldهای موردنیاز حاضر باشن، ولی Runtime Default یا Validation ایجاد نمی‌کنه. Required<T> optional modifier همه propertyهای سطح اول را با mapped type حذف می‌کند. تغییر nested object به صورت بازگشتی انجام نمی‌شود.

**Example** Config خام ممکنه Partial باشه. بعد از اعمال Default و Validation، خروجی رو به Type کامل Config تبدیل می‌کنم و فقط اون رو به Service می‌دم.

**Follow-up** Partial، Required، exactOptionalPropertyTypes و Runtime Defaults.

## 735. Type transformations — When is Record a good choice?

چه زمانی Record انتخاب خوبی است؟

> Record<K,V> یک Object Type با مجموعه Keyهای مشخص و Value Type مشترک می‌سازه. اگر K یک Union محدود باشه، Compiler حضور همه Keyهای اون Union رو بررسی می‌کنه. اگر K برابر string باشه، وجود هر Key در Runtime تضمین نمی‌شه.

**Example** برای Stateهای Order، Record<OrderStatus,StatusHandler> تعریف می‌کنم تا هیچ وضعیت شناخته‌شده‌ای بدون Handler نمونه.

**Follow-up** Index Signature، keyof، noUncheckedIndexedAccess و Map.

## 736. Type transformations — How does a mapped type work?

Mapped Type در TypeScript چطور عمل می‌کند؟

> Mapped Type روی Union از Keyها با in پیمایش می‌کنه و برای هر Key یک Property Type جدید می‌سازه. می‌تونم Modifierهایی مثل readonly و optional رو اضافه یا حذف کنم و با as Key Remapping انجام بدم. Mapped type روی کلیدهای union یا keyof T پیمایش کرده و نوع یا modifier هر property را تبدیل می‌کند. remapping با as نیز امکان تغییر نام کلید را می‌دهد.

**Example** برای تبدیل Model به یک Patch Contract، با الگوی [K in keyof T]?: T[K] همه Fieldها رو Optional می‌کنم. در پروژه واقعی Fieldهای مجاز رو هم جدا انتخاب می‌کنم.

**Follow-up** keyof، Indexed Access، Partial، Key Remapping و Conditional Types.

## 737. Type transformations — What does conditional infer extract?

infer در Conditional Type چه چیزی را استخراج می‌کند؟

> infer داخل Conditional Type اجازه می‌ده بخشی از یک Type Pattern رو استخراج کنم. Compiler در صورت Match شدن Pattern، Type مربوطه رو Infer می‌کنه و در Branch مثبت در دسترسم می‌ذاره. infer در شاخه شرطی type مشخصی را از ساختار matching استخراج می‌کند. اگر match برقرار نشود شاخه fallback استفاده می‌شود.

**Example** برای استخراج نوع خروجی Function از T extends (...args:any[]) => infer R ? R : never استفاده می‌کنم. Utility Type استاندارد ReturnType همین نیاز رو پوشش می‌ده.

**Follow-up** Conditional Type، ReturnType، Parameters و Distributive Conditional Types.

## 738. Type transformations — How does Awaited help?

Awaited چه کمکی به نوع خروجی Promise می‌کند؟

> Awaited<T> نوع نهایی مقداری رو که از await به دست میاد مدل می‌کنه و Promiseهای Nested و Thenableهای سازگار رو هم باز می‌کنه. این Utility برای ترکیب Type نتیجه Async Functionها مفیده. Awaited<T> نوع حاصل از await را با بازکردن بازگشتی Promise و thenable مدل می‌کند. در utility typeها از تکرار unwrap دستی جلوگیری می‌کند.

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

## 745. Modules and builds — What does import type remove?

import type چه چیزی را از خروجی حذف می‌کند؟

> import type به Compiler اعلام می‌کنه Import فقط برای Type Checking استفاده می‌شه. این Import در JavaScript خروجی حذف می‌شه، پس از اون برای Runtime Dependency یا Constructor Token نمی‌تونم استفاده کنم.

**Example** Interface مربوط به PaymentGateway رو import type می‌کنم، ولی Symbol Token و Provider Class باید Value Import باشن تا NestJS در Runtime اون‌ها رو ببینه.

**Follow-up** Type Erasure، verbatimModuleSyntax، Value Import و Dependency Injection Metadata.

## 746. Modules and builds — Why can path aliases fail at runtime?

چرا Path Alias ممکن است موقع اجرا خطا بدهد؟

> paths در TypeScript کمک می‌کنه Compiler نام Import رو Resolve کنه، اما به‌صورت پیش‌فرض مسیر Import خروجی رو برای Node.js بازنویسی نمی‌کنه. باید Runtime، Bundler یا Loader همون Alias رو بشناسه. paths به TypeScript برای module resolution کمک می‌کند اما به طور معمول import specifier خروجی را بازنویسی نمی‌کند. runtime، bundler یا resolver باید mapping سازگار داشته باشد.

**Example** ممکنه import از '@/orders' در IDE درست باشه ولی اجرای dist با MODULE_NOT_FOUND شکست بخوره. از package imports یا تنظیم Runtime/Bundler هماهنگ استفاده می‌کنم.

**Follow-up** baseUrl، paths، moduleResolution، package.json imports و Build Output.

## 748. Modules and builds — What is a declaration file?

فایل Declaration چیست؟

> Declaration File با پسوند .d.ts قرارداد Type یک Module یا API رو برای TypeScript تعریف می‌کنه بدون اینکه Implementation اجرایی ارائه بده. Compiler از اون برای IntelliSense و Type Checking استفاده می‌کنه. درستی Declaration باید با رفتار واقعی Runtime هماهنگ باشه.

**Example** برای کتابخانه JavaScript داخلی شرکت، فایل Declaration منتشر می‌کنم تا تیم‌های TypeScript امضا و Type خروجی SDK رو داشته باشن.

**Follow-up** declaration config، DefinitelyTyped، Ambient Module و API Compatibility.

## 2070. How do any, unknown, never and void differ in a public TypeScript SDK?

تفاوت any، unknown، never و void در طراحی SDK عمومی TypeScript چیست؟

> any عملاً بررسی نوع را کنار می‌گذارد و خطا می‌تواند به Caller منتقل شود. unknown هر مقدار را می‌پذیرد اما قبل از استفاده باید Narrow یا Validate شود، پس برای داده خارجی مناسب است. never نشان‌دهنده حالتی است که هیچ مقدار مجازی ندارد، مانند Branch غیرممکن یا تابعی که همیشه Throw می‌کند. void برای نتیجه‌ای به کار می‌رود که مصرف‌کننده نباید به مقدار برگشتی آن تکیه کند؛ برخلاف never، تابع void می‌تواند عادی پایان یابد. برای API عمومی ورودی نامعتبر را به unknown محدود می‌کنم، Result یا Error نوع‌دار ارائه می‌دهم و never را برای Exhaustiveness استفاده می‌کنم. از any فقط در مرز اجتناب‌ناپذیر و محدود استفاده می‌کنم.

**Example** پاسخ JSON را unknown می‌گیرم و پس از Schema Validation به Order تبدیل می‌کنم؛ تابع ثبت لاگ void و تابع fail که همیشه Throw می‌کند never است.

**Follow-up** type safety، unknown، any، never، void، SDK.

**کلیدواژه‌ها** type safety، unknown، any، never، void، SDK

## 2071. How does structural typing differ from nominal typing and how do branded types help?

Structural Typing و Nominal Typing چه تفاوتی دارند و Branded Type چطور جلوی اشتباه شناسه‌ها را می‌گیرد؟

> TypeScript عمدتاً Structural Typing دارد؛ دو نوع با شکل سازگار می‌توانند به هم Assign شوند حتی اگر نام متفاوتی داشته باشند. در Nominal Typing هویت نوع برای سازگاری اهمیت دارد. اگر UserId و OrderId هر دو alias برای string باشند، Compiler جابه‌جایی آن‌ها را تشخیص نمی‌دهد. با Branded Type می‌توان یک Marker منحصر به فرد را به نوع اضافه کرد تا آن‌ها در Compile جدا شوند. مقدار Brand را در Factory یا Parser معتبر می‌سازم تا Type Assertion پراکنده نباشد. Brand در Runtime اعتبارسنجی انجام نمی‌دهد؛ ورودی خارجی همچنان باید بررسی شود.

**Example** تعریف conceptual UserId به شکل string & { readonly brand: 'UserId' } و تعریف OrderId با Brand دیگر اجازه نمی‌دهد getUser(orderId) کامپایل شود.

```ts
declare const brand: unique symbol;
type UserId = string & { readonly [brand]: "UserId" };
type OrderId = string & { readonly [brand]: "OrderId" };

function parseUserId(value: unknown): UserId {
  if (typeof value !== "string" || !/^user_[a-z0-9]+$/.test(value)) {
    throw new Error("Invalid user ID");
  }
  return value as UserId;
}

function getUser(id: UserId) { return id; }
declare const orderId: OrderId;
// getUser(orderId); // compile error
getUser(parseUserId("user_42"));
```

**Follow-up** structural typing، nominal typing، branded type، unique symbol، runtime validation.

**کلیدواژه‌ها** structural typing، nominal typing، branded type، unique symbol، runtime validation

## 2072. How do you preserve key and value inference in a generic collection mapper?

چطور یک تابع Generic برای تبدیل مجموعه Entityها به Map نوع‌امن طراحی می‌کنید؟

> برای حفظ رابطه نوع Key و Value از Generic Constraint استفاده می‌کنم. امضای mapBy<T, K extends keyof T>(items: readonly T[], key: K): Map<T[K], T> تضمین می‌کند فقط Property موجود روی Entity انتخاب شود و نوع Key از همان Property استنباط شود. اگر Callback برای تغییر Value هم داشته باشیم پارامتر نوع جدا برای خروجی R تعریف می‌کنم. نباید همه چیز به any یا Record<string, unknown> تبدیل شود چون رابطه ورودی و خروجی از دست می‌رود. در ورودی خالی یا Union بسیار گسترده، Inference ممکن است اطلاعات کافی نداشته باشد و مشخص کردن Type Parameter یا نوع ورودی لازم می‌شود. Duplicate Key Policy هم باید صریح باشد.

**Example** mapBy(users, 'id') یک Map با Key از نوع شناسه User و Value از نوع User می‌دهد. اگر id تکراری باشد می‌توان طبق قرارداد خطا داد یا آخرین رکورد را نگه داشت.

```ts
function mapBy<T, K extends keyof T>(
  items: readonly T[],
  key: K,
): Map<T[K], T> {
  const result = new Map<T[K], T>();
  for (const item of items) {
    if (result.has(item[key])) throw new Error("Duplicate key");
    result.set(item[key], item);
  }
  return result;
}

const users = [{ id: 1, name: "Sara" }];
const byId = mapBy(users, "id"); // Map<number, { id: number; name: string }>
// mapBy(users, "email"); // compile error
```

**Follow-up** generic map، keyof، indexed access، type inference، entity map.

**کلیدواژه‌ها** generic map، keyof، indexed access، type inference، entity map

## 2073. When should you use NoInfer or explicit generic type arguments?

چه زمانی باید Type Inference را با NoInfer یا Type Argument صریح محدود کنیم؟

> TypeScript نوع Generic را از تمام موقعیت‌های ورودی و گاهی Context خروجی Infer می‌کند. وقتی پارامتر دوم باید با انتخاب پارامتر اول سازگار باشد، مشارکت هر دو در استنباط ممکن است Type را ناخواسته به Union گسترش دهد. NoInfer<T> در نسخه‌های پشتیبان اجازه می‌دهد نوع از منبع اصلی تعیین شود و پارامتر دوم فقط بررسی سازگاری شود. گزینه دیگر Type Argument صریح، Curried API یا جدا کردن Type Parameterهاست. نباید محدودیت استنباط را با any یا as پنهان کرد؛ امضا باید رابطه واقعی ورودی‌ها را بیان کند و با Type Test سنجیده شود.

**Example** تابع choose<C extends string>(options: C[], fallback: NoInfer<C>) فقط fallback عضو options را می‌پذیرد، نه مقداری که Union را بزرگ‌تر کند.

```ts
function choose<C extends string>(
  options: readonly C[],
  fallback: NoInfer<C>,
): C {
  return options[0] ?? fallback;
}

choose(["a", "b"] as const, "a");
// choose(["a", "b"] as const, "c"); // compile error
```

**Follow-up** NoInfer، generic inference، type arguments، constraints، API design.

**کلیدواژه‌ها** NoInfer، generic inference، type arguments، constraints، API design

## 2074. How do interface merging, type aliases and extension differ?

تفاوت Interface و Type Alias از نظر Declaration Merging، Extension و API عمومی چیست؟

> interface برای قرارداد Object و extends مناسب است و Declaration Merging اجازه می‌دهد تعریف‌های هم‌نام سازگار با هم ترکیب شوند. type می‌تواند Union، Primitive Alias، Intersection، Tuple و Conditional Type را هم بیان کند و Declaration Merging ندارد. برای شکل Object ساده هر دو مناسب‌اند، ولی برای API قابل توسعه از طریق Augmentation ممکن است Interface ارزش داشته باشد. در Type Alias، ترکیب A & B اگر Property مشترک ناسازگار باشد ممکن است never تولید کند؛ extends در Interface تعارض را زودتر گزارش می‌کند. نوع عمومی را بر اساس نیاز توسعه، بسته بودن قرارداد و خوانایی انتخاب می‌کنم.

**Example** برای Express Request augmentation از interface مناسب استفاده می‌کنم، ولی PaymentResult موفق یا ناموفق را به صورت Union با type تعریف می‌کنم.

**Follow-up** interface، type alias، declaration merging، extends، intersection.

**کلیدواژه‌ها** interface، type alias، declaration merging، extends، intersection

## 2075. How do mapped types and conditional types complement each other?

Mapped Types و Conditional Types چه تفاوتی دارند و چطور باهم کار می‌کنند؟

> Mapped Type روی مجموعه‌ای از Property Keyها پیمایش نوعی انجام می‌دهد و ساختار جدیدی می‌سازد؛ مانند { [K in keyof T]?: T[K] }. Conditional Type با T extends U ? X : Y یکی از دو نوع را براساس Assignability انتخاب می‌کند. در ترکیب آن‌ها می‌توان Propertyهایی با ویژگی مشخص را تغییر داد یا حذف کرد. این محاسبات در زمان Compile انجام می‌شوند و هیچ تغییری در داده Runtime ایجاد نمی‌کنند. برای خوانایی می‌توان Typeهای میانی نام‌دار و Type Test تعریف کرد و از محاسبات بسیار پیچیده روی Union بزرگ پرهیز کرد.

**Example** برای DTO می‌توان فقط کلیدهایی که مقدارشان Function نیست در Mapped Type نگه داشت و سپس Propertyهای باقی‌مانده را Optional کرد.

```ts
type DataFields<T> = {
  [K in keyof T as T[K] extends (...args: never[]) => unknown
    ? never
    : K]: T[K];
};

type Fields = DataFields<{
  id: number;
  name: string;
  save(): Promise<void>;
}>; // { id: number; name: string }
```

**Follow-up** mapped type، conditional type، utility type، keyof، infer.

**کلیدواژه‌ها** mapped type، conditional type، utility type، keyof، infer

## 2076. How do distributive conditional types work and how can you stop distribution?

Distributive Conditional Type چیست و چطور توزیع روی Union را کنترل می‌کنید؟

> وقتی Conditional Type روی Type Parameter مستقیم T نوشته شود، TypeScript آن را برای هر عضو Union به‌صورت جداگانه اعمال می‌کند و نتیجه را Union می‌کند. برای مثال ToArray<T> = T extends unknown ? T[] : never، ورودی string یا number را به Union آرایه‌های جدا تبدیل می‌کند. اگر قصد بررسی همه Union به‌صورت یک واحد باشد، Type Parameter را داخل Tuple قرار می‌دهم، مثل [T] extends [U] ? X : Y. این تفاوت در طراحی Exclude، Extract، فیلترها و تشخیص never اهمیت دارد. Union بزرگ ممکن است حجم محاسبات نوع و Compile Time را افزایش دهد.

**Example** اگر T برابر string یا number باشد، حالت توزیعی Type آرایه string یا آرایه number می‌سازد و حالت غیرتوزیعی می‌تواند آرایه ترکیبی بسازد.

```ts
type ToArray<T> = T extends unknown ? T[] : never;
type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;

type Separate = ToArray<string | number>; // string[] | number[]
type Mixed = ToArrayTogether<string | number>; // (string | number)[]
```

**Follow-up** distributive conditional types، union، tuple wrapping، Exclude، Extract.

**کلیدواژه‌ها** distributive conditional types، union، tuple wrapping، Exclude، Extract

## 2077. How do template literal types validate string-based contracts?

Template Literal Type چگونه برای مسیر API و کلید Event قرارداد نوع‌امن ایجاد می‌کند؟

> Template Literal Type از نوع Literalهای رشته‌ای برای ساخت الگوی نوع رشته در Compile استفاده می‌کند. با ترکیب Unionها می‌توان مجموعه Routeها، نام Eventهای نسخه‌دار یا Keyهای ترجمه را محدود کرد. برای Parse کردن ساختار رشته در سطح Type از Conditional Type همراه infer می‌توان استفاده کرد. این الگو برای مقادیر محدود و قرارداد معنادار خوب است، ولی برای ترکیب Unionهای بسیار بزرگ باعث افزایش پیچیدگی و زمان Compiler می‌شود. رشته‌ای که از شبکه یا دیتابیس دریافت شود باید در Runtime نیز Validate شود.

**Example** برای Eventهای Order می‌توان نام قراردادها را به شکل order.created.v1 و order.paid.v1 محدود کرد تا Listener به نام نامعتبر ثبت نشود.

```ts
type Action = "created" | "paid" | "cancelled";
type Version = 1 | 2;
type OrderEventName = `order.${Action}.v${Version}`;

const eventName: OrderEventName = "order.paid.v1";
// const invalid: OrderEventName = "order.deleted.v1";
```

**Follow-up** template literal type، literal union، infer، event name، string contract.

**کلیدواژه‌ها** template literal type، literal union، infer، event name، string contract

## 2078. How does key remapping work in TypeScript mapped types?

Key Remapping در Mapped Types چطور برای ساخت DTO یا API جدید استفاده می‌شود؟

> در Mapped Type با as می‌توان نام هر Key را تغییر داد یا با never آن را حذف کرد. برای نمونه می‌توان کلیدهای یک مدل را به نام Getter تبدیل کرد یا Fieldهای داخلی را حذف کرد. برای رشته‌سازی نام Key باید نوع Key را به string محدود کرد چون keyof ممکن است number یا symbol هم باشد. این تبدیل فقط Type جدید می‌سازد؛ اگر Object واقعی نیاز به Rename دارد، Mapper Runtime جدا لازم است. در طراحی DTO عمومی، Field Allowlist و Validation را کنار Type Mapping نگه می‌دارم.

**Example** از مدل دارای secret و publicName، با Key Remapping فقط publicName را در Type خروجی نگه می‌دارم و در Serializer هم secret را واقعاً حذف می‌کنم.

**Follow-up** key remapping، mapped types، keyof، never، DTO.

**کلیدواژه‌ها** key remapping، mapped types، keyof، never، DTO

## 2079. How do you design a type-safe event bus using generic mapped contracts?

چگونه API نوع‌امن برای Event Handlerهای متفاوت با Generic و Mapped Type طراحی می‌کنید؟

> نگاشتی از نام Event به Payload تعریف می‌کنم. مثلاً Events شامل created با id و deleted با id و reason است. تابع on<K extends keyof Events>(name: K, handler: (data: Events[K]) => Promise<void>) رابطه نام Event و Payload را حفظ می‌کند و emit هم همان K را برای Payload استفاده می‌کند. برای Registry از Mapped Type آرایه Handlerهای هر Event را مدل می‌کنم. در مرز Broker، رشته و داده خام را قبل از dispatch با Schema و Version معتبر می‌کنم؛ Type Safety فرآیند داخلی یک سرویس، داده سرویس دیگر را در Runtime معتبر نمی‌کند. سیاست خطا، ordering و unsubscribe نیز باید روشن باشد.

**Example** ثبت Handler برای deleted که reason را می‌خواند معتبر است، ولی emit('created', { reason: 'x' }) بدون id در Compile رد می‌شود.

```ts
type Events = {
  created: { id: string };
  deleted: { id: string; reason: string };
};
type Handler<K extends keyof Events> =
  (data: Events[K]) => Promise<void>;

interface EventBus {
  on<K extends keyof Events>(name: K, handler: Handler<K>): void;
  emit<K extends keyof Events>(name: K, payload: Events[K]): Promise<void>;
}

declare const bus: EventBus;
bus.on("deleted", async data => {
  console.log(data.reason);
});
bus.emit("created", { id: "42" });
// bus.emit("deleted", { id: "42" }); // compile error
```

**Follow-up** type safe event bus، generic، mapped type، event handler، payload schema.

**کلیدواژه‌ها** type safe event bus، generic، mapped type، event handler، payload schema

## 2080. How do covariance and contravariance affect function types?

Covariance و Contravariance در TypeScript چه تأثیری روی قرارداد Function دارند؟

> Covariance یعنی اگر نوع فرزند به نوع والد قابل Assign باشد، نوع خروجی می‌تواند سازگارتر و خاص‌تر باشد. Contravariance درباره ورودی تابع اهمیت دارد: Handler که Animal را می‌پذیرد می‌تواند جای Handler موردنیاز Dog کار کند، ولی Handler مخصوص Dog نمی‌تواند برای همه Animalها جایگزین شود. در strictFunctionTypes پارامتر نوع Function معمولاً با این محدودیت بررسی می‌شود؛ Method Declarationها استثناهای سازگاری دارند. برای Callback عمومی، جهت وابستگی نوع ورودی و خروجی را بررسی و به Assertion اکتفا نمی‌کنم.

**Example** اگر onAnimal انتظار Handler همه Animalها را دارد، ارسال تابعی که متد bark مخصوص Dog را صدا می‌زند ناامن است.

**Follow-up** covariance، contravariance، strictFunctionTypes، function assignability.

**کلیدواژه‌ها** covariance، contravariance، strictFunctionTypes، function assignability

## 2081. How do overloads, unions and generics differ in public function signatures?

Function Overload، Union Type و Generic را برای طراحی امضای تابع چطور انتخاب می‌کنید؟

> اگر رفتار و نتیجه برای چند شکل مشخص ورودی فرق دارد، Overload می‌تواند قرارداد واقعی را واضح کند. Implementation باید بتواند تمام امضاهای اعلام‌شده را پوشش دهد. Union برای ورودی‌های مختلف با خروجی مشترک و Narrowing داخلی معمولاً ساده‌تر است. Generic در جایی ارزش دارد که رابطه نوع ورودی با خروجی یا چند پارامتر را حفظ کند. تعداد زیاد Overload برای حالت‌های قابل بیان با Generic هزینه نگهداری و Inference دارد. برای API عمومی امضاهای استفاده واقعی را تست می‌کنم تا Union ورودی ناخواسته توسط Overload رد نشود.

**Example** تابع parse با string و Buffer و خروجی یکسان می‌تواند Union بپذیرد؛ clone<T>(value: T): T رابطه نوع خروجی را با ورودی حفظ می‌کند.

**Follow-up** function overload، union، generic، type inference، API signature.

**کلیدواژه‌ها** function overload، union، generic، type inference، API signature

## 2082. Why can intersections of object types become impossible?

Intersection و Union چه تفاوتی دارند و چرا Intersection می‌تواند نوع غیرممکن بسازد؟

> Union یعنی مقدار یکی از چند قرارداد را دارد و برای استفاده از ویژگی مختص هر عضو باید Narrow شود. Intersection یعنی مقدار باید هم‌زمان تمام قراردادها را رعایت کند. اگر دو Object Type یک Property با Type ناسازگار داشته باشند، همان Property ممکن است never شود و ساخت مقدار معتبر ناممکن گردد. Intersection ادغام واقعی Object در Runtime نیست و تعارض Propertyها باید در طراحی بررسی شود. برای ترکیب شکل‌های مستقل از Intersection و برای Stateهای جایگزین از Discriminated Union استفاده می‌کنم.

**Example** ترکیب { id: string } با { id: number } مقدار id غیرممکن ایجاد می‌کند؛ اگر id می‌تواند هر دو شکل باشد باید Union تعریف و هنگام خواندن Narrow شود.

**Follow-up** intersection، union، never، assignability، narrowing.

**کلیدواژه‌ها** intersection، union، never، assignability، narrowing

## 2083. What does exactOptionalPropertyTypes change in API update contracts?

exactOptionalPropertyTypes چیست و در DTO مربوط به PATCH چه مشکلی حل می‌کند؟

> Property اختیاری می‌تواند معنای حذف شدن کل Field را داشته باشد، در حالی که حاضر بودن Field با مقدار undefined یا null قرارداد دیگری است. با exactOptionalPropertyTypes، TypeScript هنگام Assign کردن Property اختیاری undefined را فقط در صورتی می‌پذیرد که صریحاً بخشی از Type باشد. این رفتار برای Partial Update مهم است چون غیبت مقدار، پاک کردن Field و مقدار معتبر می‌توانند معانی متفاوتی داشته باشند. در Runtime از بررسی حضور Property و Schema Validation استفاده می‌کنم؛ JSON اصلاً undefined را مانند null منتقل نمی‌کند.

**Example** در PATCH پروفایل، نبودن displayName یعنی بدون تغییر، null در صورت مجاز بودن یعنی پاک کردن و string یعنی به‌روزرسانی.

```ts
// tsconfig: "exactOptionalPropertyTypes": true
type UpdateProfile = {
  displayName?: string | null;
};

const unchanged: UpdateProfile = {};
const cleared: UpdateProfile = { displayName: null };
const updated: UpdateProfile = { displayName: "Sara" };
// const invalid: UpdateProfile = { displayName: undefined };
```

**Follow-up** exactOptionalPropertyTypes، optional property، undefined، null، PATCH DTO.

**کلیدواژه‌ها** exactOptionalPropertyTypes، optional property، undefined، null، PATCH DTO

## 2084. How do readonly, deep immutability and runtime freezing differ?

Readonly سطح Type، DeepReadonly و Object.freeze چه تفاوتی دارند؟

> Readonly<T> Propertyهای سطح اول را در Compile فقط خواندنی می‌کند و Object واقعی را Freeze نمی‌کند. اگر Property شامل Object یا Array تغییرپذیر باشد، محتوای nested همچنان ممکن است تغییر کند. DeepReadonly تایپ بازگشتی می‌تواند چند سطح محافظت ایجاد کند ولی برای Map، Set، Date و Methodها نیاز به قرارداد دقیق دارد. Object.freeze رفتار Runtime و سطح اول Object را محدود می‌کند؛ Deep Freeze نیاز به پیمایش و مدیریت چرخه دارد. در Domain مهم بهتر است State قابل تغییر به روش کنترل‌شده و Copy-on-write تغییر کند، نه اینکه فقط Type ظاهر غیرقابل تغییر داشته باشد.

**Example** Readonly<{ items: Item[] }> مانع جایگزینی items است اما بدون readonly array یا مدل عمیق‌تر ممکن است push هنوز مجاز باشد.

**Follow-up** Readonly، DeepReadonly، Object.freeze، immutability، runtime.

**کلیدواژه‌ها** Readonly، DeepReadonly، Object.freeze، immutability، runtime

## 2085. How does the infer keyword extract types from generic and promise contracts?

چطور infer را برای استخراج Typeهای داخلی Generic یا Promise به کار می‌برید؟

> infer در بخش extends یک Conditional Type اجازه می‌دهد قسمتی از Shape را به عنوان Type Parameter محلی استنباط کنیم. مثلاً T extends Promise<infer R> ? R : T نوع نتیجه Promise را استخراج می‌کند؛ Awaited استاندارد حالات nested و Thenable را بهتر پوشش می‌دهد. برای Function می‌توان پارامترها و Return Type را استخراج کرد. در Overloaded Function معمولاً استنباط مبتنی بر آخرین signature گسترده‌تر است. infer روی داده Runtime کار نمی‌کند و برای حفظ رابطه نوع‌ها در API مفید است.

**Example** نوع Payload یک Handler را از Signature آن استخراج می‌کنم تا Type ثبت Event با Handler هماهنگ بماند، ولی داده Broker را جدا Validate می‌کنم.

**Follow-up** infer، conditional type، ReturnType، Parameters، Awaited.

**کلیدواژه‌ها** infer، conditional type، ReturnType، Parameters، Awaited

## 2086. How do generic constraints differ from type assertions?

Generic Constraint چه فرقی با Type Assertion دارد و چطور API امن ایجاد می‌کند؟

> Constraint مثل T extends { id: string } مشخص می‌کند فراخواننده فقط Typeهایی را بدهد که قابلیت لازم را واقعاً دارند. با حفظ Generic، نتیجه هنوز Type دقیق ورودی و Fieldهای اضافی را نگه می‌دارد. Type Assertion مانند as User صرفاً ادعای برنامه‌نویس است و Compiler را وادار به اعتماد می‌کند؛ هیچ بررسی Runtime اضافه نمی‌کند. برای داده خارجی ابتدا unknown و Validation، سپس Generic Constraint استفاده می‌کنم. Constraint بیش از حد گسترده Inference را خراب می‌کند و Constraint بیش از حد سخت استفاده مجدد را کم می‌کند.

**Example** تابع findById<T extends { id: string }>(items: T[], id: string): T یا undefined با Order و User کار می‌کند و اطلاعات نوع اصلی را حفظ می‌کند.

**Follow-up** generic constraint، extends، assertion، type safety، inference.

**کلیدواژه‌ها** generic constraint، extends، assertion، type safety، inference

## 2087. How do you keep runtime schemas and TypeScript types consistent across services?

چطور Type Safety را بین سرویس‌های مستقل بدون Coupling شدید و تکرار Type و Schema برقرار می‌کنید؟

> برای مرز سرویس یک Contract نسخه‌دار مثل JSON Schema، OpenAPI یا Protobuf تعریف می‌کنم و در صورت امکان Typeها را از همان منبع تولید می‌کنم. در دریافت HTTP یا Event، Validator Runtime همان Contract را اعمال می‌کند. Compile TypeScript فقط بخشی از زنجیره است و سرویس ممکن است نسخه متفاوت یا حتی زبان دیگری داشته باشد. Compatibility Test در CI برای نسخه قدیم و جدید، قواعد تغییر سازگار و Consumer-driven Contract مهم‌اند. Entity و نوع داخلی Domain را در Package مشترک قرار نمی‌دهم؛ تنها قرارداد مرزی منتشر می‌شود تا وابستگی تیم‌ها کنترل شود.

**Example** Producer سفارش Schema نسخه v1 و v2 را منتشر می‌کند؛ Consumer تایپ تولیدشده و Validator مربوط به نسخه پشتیبانی‌شده را استفاده می‌کند.

**Follow-up** schema first، TypeScript code generation، runtime validation، contract testing، schema evolution.

**کلیدواژه‌ها** schema first، TypeScript code generation، runtime validation، contract testing، schema evolution

## 2088. How do you preserve backwards compatibility for TypeScript packages?

چطور سازگاری TypeScript Package را با مصرف‌کننده‌های قدیمی حفظ می‌کنید؟

> نوع‌های عمومی را به عنوان بخشی از Contract نسخه‌دار نگه می‌دارم و جزئیات داخلی را Export نمی‌کنم. تغییر نوع پارامتر، Narrow کردن ورودی، Optional بودن Field، Return Type و تغییر Runtime ممکن است Breaking باشند حتی اگر Build داخلی موفق باشد. برای انتشار، Artifact واقعی بسته را با چند نسخه Compiler و پروژه Consumer اجرا و Type Test می‌کنم. SemVer، Deprecation، Migration Guide و Changelog برای تغییرات ناسازگار اهمیت دارند. فایل‌های d.ts باید با Implementation و exports Package هماهنگ باشند و بررسی API Diff می‌تواند تغییر ناخواسته را آشکار کند.

**Example** اگر SDK قبلی success(): User برمی‌گرداند، تغییر آن به User یا undefined ممکن است کد Consumer را بشکند؛ ابتدا API جدید سازگار یا نسخه Major ارائه می‌کنم.

**Follow-up** TypeScript package، API compatibility، semver، declaration files، SDK.

**کلیدواژه‌ها** TypeScript package، API compatibility، semver، declaration files، SDK

## 2089. How do you migrate a large monorepo from any to strict TypeScript?

چطور Monorepo بزرگ با any فراوان را به strict TypeScript مهاجرت می‌دهید؟

> ابتدا پروژه‌ها، Packageهای حساس و خطاها را Baseline می‌کنم. strict را مرحله‌ای روی Packageهای کوچک یا Type boundary فعال می‌کنم و از اضافه شدن any جدید بدون دلیل جلوگیری می‌کنم. ورودی‌های خارجی را به unknown و Schema Validation تبدیل و قراردادهای عمومی را دقیق می‌کنم. از Type Assertion پراکنده به عنوان راه‌حل موقت وسیع استفاده نمی‌کنم؛ Exceptionها مالک و مهلت دارند. Project Reference و CI افزایشی کمک می‌کنند تیم‌ها مستقل مهاجرت کنند. معیار موفقیت کاهش any، خطای Runtime و Contract Breaking همراه با زمان Build قابل قبول است.

**Example** ابتدا Package مشترک پرداخت را Strict می‌کنم و Handler داده Broker را از any به unknown و Parser تبدیل می‌کنم؛ سپس مصرف‌کننده‌ها مرحله‌ای مهاجرت می‌کنند.

**Follow-up** strict TypeScript، monorepo migration، any، unknown، noImplicitAny، project references.

**کلیدواژه‌ها** strict TypeScript، monorepo migration، any، unknown، noImplicitAny، project references

## 2090. How do you balance advanced TypeScript typing with readability?

چطور بین Typeهای پیچیده TypeScript و خوانایی کتابخانه مشترک تعادل برقرار می‌کنید؟

> Type پیشرفته زمانی ارزش دارد که ارتباط مهم ورودی و خروجی یا Business Invariant را تضمین کند و خطای واقعی را زودتر تشخیص دهد. برای API مشترک نام Typeها را واضح، Genericها را محدود و Error Message Compiler را قابل فهم می‌کنم. Recursive Conditional Type و Union بزرگ ممکن است Compile Time و هزینه آموزش را افزایش دهند. Type Test، نمونه استفاده واقعی، بازخورد تیم و اندازه‌گیری زمان Type Checking به تصمیم کمک می‌کنند. اگر تضمین اضافی ارزش کمی دارد از مدل ساده‌تر همراه Validation Runtime استفاده می‌کنم.

**Example** برای Typed Event Bus، Generic محدود به Event Map ارزش دارد؛ ولی ساخت Type بازگشتی برای تمام مسیرهای ممکن یک Object بزرگ اگر استفاده‌ای ندارد هزینه اضافی است.

**Follow-up** type complexity، readability، compiler performance، type tests، API design.

**کلیدواژه‌ها** type complexity، readability، compiler performance، type tests، API design

## 2091. How do TypeScript project references speed up large monorepo builds?

Project References و Incremental Build در TypeScript چه کمکی به Monorepo می‌کنند؟

> با Project References گراف وابستگی بین پروژه‌های TypeScript را صریح تعریف می‌کنم. پروژه وابسته می‌تواند Declaration خروجی پروژه مرجع را استفاده کند و tsc -b ترتیب Build و بازسازی پروژه‌های تغییرکرده را مدیریت می‌کند. composite و incremental اطلاعات لازم را برای Build افزایشی فراهم می‌کنند. تنظیم RootDir/OutDir، Declaration و مرزهای public API باید درست باشد تا Import مستقیم فایل داخلی باعث شکستن گراف نشود. Cache را بر اساس Compiler Version، Config، ورودی‌ها و Lockfile اعتبارسنجی می‌کنم و CI دوره‌ای Clean Build را نیز اجرا می‌کند.

**Example** با تغییر Package domain-order، فقط پروژه‌های وابسته Type Check و Build می‌شوند، در حالی که تغییر UI مستقل باعث Build مجدد Backend پرداخت نمی‌شود.

**Follow-up** project references، composite، incremental build، tsc build، monorepo.

**کلیدواژه‌ها** project references، composite، incremental build، tsc build، monorepo

## 2092. How do enums, literal unions and const objects differ at runtime?

Enum، Literal Union و as const object در TypeScript چه تفاوتی در Runtime دارند؟

> Literal Union مانند 'pending' یا 'paid' فقط Type است و در JavaScript خروجی Object تولید نمی‌کند. enum معمولاً کد Runtime ایجاد می‌کند؛ شکل خروجی به نوع enum و تنظیمات بستگی دارد و Numeric Enum می‌تواند Reverse Mapping داشته باشد. Object با as const در Runtime یک Object معمولی باقی می‌ماند ولی نوع Literal و Readonly در Compile حفظ می‌شود. برای قرارداد API، String Literal یا const object اغلب هماهنگی بهتر با JSON و گزینه‌های اعتبارسنجی دارد. انتخاب را با نیاز Runtime Lookup و سازگاری نسخه TypeScript انجام می‌دهم.

**Example** وضعیت سفارش را با const Status = { Pending: 'pending', Paid: 'paid' } as const تعریف می‌کنم و Type را از مقدارهای آن استخراج می‌کنم.

**Follow-up** enum، literal union، as const، const object، runtime emission.

**کلیدواژه‌ها** enum، literal union، as const، const object، runtime emission

## 2093. Why can custom type guards be unsound and how do you validate unknown data?

چرا Type Guard سفارشی می‌تواند ناامن باشد و چطور داده unknown را درست Validate می‌کنید؟

> تابع Type Predicate مثل isUser(value: unknown): value is User به Compiler می‌گوید نتیجه true یعنی value واقعاً User است؛ Compiler صحت منطق Validation را تضمین نمی‌کند. اگر Guard فقط وجود id را بررسی کند ولی Type یا سایر Fieldها را نسنجد، مقدار نامعتبر ممکن است به عنوان User Narrow شود. برای داده خارجی Object بودن، null، نوع Fieldها، مقادیر مجاز و محدودیت‌های دامنه را بررسی می‌کنم و داده نامعتبر را با خطای مشخص رد می‌کنم. Schema Validation و تست مثبت/منفی به قابل اعتماد بودن Guard کمک می‌کند.

**Example** برای OrderPaid، فقط وجود amount کافی نیست؛ باید Number متناهی یا مقدار پولی معتبر، واحد پول و نسخه و شناسه رخداد نیز بررسی شود.

```ts
type OrderPaid = { id: string; amount: number; currency: "IRR" | "USD" };

function isOrderPaid(value: unknown): value is OrderPaid {
  if (typeof value !== "object" || value === null) return false;
  if (!("id" in value) || !("amount" in value) || !("currency" in value)) {
    return false;
  }
  return typeof value.id === "string" &&
    typeof value.amount === "number" &&
    Number.isFinite(value.amount) &&
    value.amount >= 0 &&
    (value.currency === "IRR" || value.currency === "USD");
}
```

**Follow-up** type guard، type predicate، unknown، schema validation، runtime type safety.

**کلیدواژه‌ها** type guard، type predicate، unknown، schema validation، runtime type safety

## 2094. How do you test TypeScript API contracts at compile time?

چطور برای API عمومی TypeScript تست نوع در زمان کامپایل می‌نویسید؟

> Type Test بررسی می‌کند امضای عمومی هنگام استفاده واقعی رفتار مورد انتظار را دارد. با Assignment، satisfies و Generic helper می‌توان نوع خروجی صحیح را کنترل کرد. برای فراخوانی نامعتبر از @ts-expect-error استفاده می‌کنم تا اگر در آینده خطا به‌اشتباه حذف شد، خود تست شکست بخورد. ابزارهایی مانند tsd می‌توانند این تست‌ها را روی Declaration منتشرشده اجرا کنند. Type Test جای Runtime Test نیست؛ هر دو باید در CI روی Artifact و Compiler Version پشتیبانی‌شده اجرا شوند.

**Example** تست می‌کنم publish('deleted', payloadWithoutReason) خطای Type بدهد و Payload معتبر Compile شود؛ سپس تست Runtime اعتبار Schema را جدا بررسی می‌کند.

```ts
declare function getProperty<T, K extends keyof T>(
  data: T, key: K,
): T[K];

const order = { id: 42, status: "paid" as const };
const id: number = getProperty(order, "id");
// @ts-expect-error: unknown property
getProperty(order, "total");
// @ts-expect-error: status is not numeric
const status: number = getProperty(order, "status");
```

**Follow-up** type tests، ts-expect-error، tsd، satisfies، declaration testing.

**کلیدواژه‌ها** type tests، ts-expect-error، tsd، satisfies، declaration testing

## 2095. How do isolatedModules and verbatimModuleSyntax affect TypeScript compilation?

isolatedModules و verbatimModuleSyntax چه تأثیری بر Import و Build TypeScript دارند؟

> isolatedModules به تشخیص الگوهایی کمک می‌کند که Transpiler تک‌فایلی بدون اطلاعات کل پروژه نمی‌تواند درست تبدیل کند. verbatimModuleSyntax در نسخه‌های پشتیبان رفتار Import/Export را صریح‌تر می‌کند؛ Importهای type-only حذف می‌شوند و Importهای Value طبق قرارداد ماژول باقی می‌مانند. این تنظیم برای پروژه با Babel، SWC یا esbuild و tsc --noEmit مهم است. باید Package type، Target و moduleResolution هماهنگ باشند؛ این گزینه‌ها از Runtime Error ناشی از Import اشتباه جلوگیری کامل نمی‌کنند و اجرای Artifact لازم است.

**Example** یک Type DTO را با import type می‌آورم و Class دارای Decorator را به‌صورت Value Import نگه می‌دارم تا Metadata یا Runtime Reference موجود باشد.

**Follow-up** isolatedModules، verbatimModuleSyntax، import type، transpiler، ESM.

**کلیدواژه‌ها** isolatedModules، verbatimModuleSyntax، import type، transpiler، ESM

## 2096. How do you configure TypeScript modules for native Node.js ESM?

برای اجرای TypeScript با ES Modules در Node.js چطور module و moduleResolution را تنظیم می‌کنید؟

> ابتدا تعیین می‌کنم Artifact نهایی باید ESM یا CommonJS باشد. برای مدل ماژول Node جدید، تنظیم NodeNext برای module و moduleResolution به TypeScript کمک می‌کند قوانین package.json، exports و پسوند فایل را مطابق Runtime اعمال کند. در ESM، Import نسبی خروجی باید پسوند مورد انتظار Node را داشته باشد و path alias لزوماً در Runtime Resolve نمی‌شود. package type، تنظیم Build، Declaration و اجرای Node باید با هم هماهنگ باشند. نسخه Runtime و نحوه Transpile را مشخص و Artifact خروجی را در CI اجرا می‌کنم.

**Example** در Package با type: module، فایل TypeScript مسیر ./service.js را Import می‌کند تا پس از تولید service.js، Node مستقیماً آن را Resolve کند.

**Follow-up** NodeNext، moduleResolution، ESM، package exports، TypeScript compilation.

**کلیدواژه‌ها** NodeNext، moduleResolution، ESM، package exports، TypeScript compilation

## 2097. How do you model business success and failure without unsafe exceptions in TypeScript?

چطور نتیجه موفق و خطای دامنه را با TypeScript به‌صورت نوع‌امن مدل می‌کنید؟

> برای خطاهای قابل انتظار مثل کمبود موجودی می‌توان Result Type با Discriminant موفق/ناموفق ساخت. هر شاخه فقط Fieldهای معتبر همان وضعیت را دارد و Caller قبل از دسترسی به data باید نوع را Narrow کند. برای شکست زیرساختی غیرمنتظره Exception می‌تواند مناسب باشد، اما Policy تبدیل خطا در مرز API باید مشخص باشد. catch value می‌تواند هر نوعی باشد، پس آن را unknown در نظر می‌گیرم و قبل از خواندن message بررسی می‌کنم. Type Return باید Failure موردانتظار، Error Mapping و Retry Policy را شفاف کند.

**Example** reserveStock نتیجه ok با reservationId یا نوع failure با reason محدود برمی‌گرداند. Controller بر اساس Branch معتبر پاسخ 201 یا 409 می‌دهد.

```ts
type ReserveResult =
  | { ok: true; reservationId: string }
  | { ok: false; reason: "OUT_OF_STOCK" | "INVALID_QUANTITY" };

function toHttp(result: ReserveResult) {
  if (result.ok) return { status: 201, id: result.reservationId };
  return { status: result.reason === "OUT_OF_STOCK" ? 409 : 400 };
}
```

**Follow-up** Result type، discriminated union، domain error، unknown catch، error handling.

**کلیدواژه‌ها** Result type، discriminated union، domain error، unknown catch، error handling

## 2098. How do you make state-machine transitions exhaustive and type-safe?

چطور Transitionهای یک State Machine را با TypeScript نوع‌امن و Exhaustive تعریف می‌کنید؟

> وضعیت‌ها را به صورت Union دارای Discriminant مشخص می‌کنم و برای Actionهای مجاز هر وضعیت Contract تعریف می‌کنم. در Switch با assertNever می‌توان افزودن وضعیت جدید بدون Handler را به خطای Compile تبدیل کرد. می‌توان Event Map و Transition Table نوع‌دار تعریف کرد تا ورودی هر Transition با وضعیت فعلی سازگار باشد. با وجود این، State دریافت‌شده از DB ممکن است منقضی شده یا هم‌زمان تغییر کند؛ Business Invariant، Version Check و Transaction همچنان در Runtime ضروری‌اند. Type Test و تست Race هر دو اهمیت دارند.

**Example** OrderCancelled نمی‌تواند دوباره به Paid تغییر کند. در کنار Type، UPDATE شرطی براساس وضعیت و Version مانع پذیرش Transition نامعتبر تحت Concurrency می‌شود.

```ts
type OrderState =
  | { status: "pending" }
  | { status: "paid"; transactionId: string }
  | { status: "cancelled"; reason: string };

function assertNever(value: never): never {
  throw new Error("Unexpected state: " + String(value));
}

function describe(state: OrderState): string {
  switch (state.status) {
    case "pending": return "Waiting";
    case "paid": return state.transactionId;
    case "cancelled": return state.reason;
    default: return assertNever(state);
  }
}
```

**Follow-up** state machine، exhaustive checking، never، discriminated union، transition.

**کلیدواژه‌ها** state machine، exhaustive checking، never، discriminated union، transition

## 2099. How do you model a safe generic repository without leaking persistence-specific details?

چگونه یک Repository Generic نوع‌امن طراحی می‌کنید که جزئیات ORM را به Domain نشت ندهد؟

> Generic Repository می‌تواند عملیات واقعاً مشترک مانند findById را با نوع Entity و ID مشخص حفظ کند، اما نباید تمام قابلیت‌های Query Builder را به Domain تحمیل کند. قرارداد خاص هر Aggregate یا Use Case می‌تواند دقیق‌تر از Generic CRUD باشد. Type Constraint هویت Entity و نوع شناسه را تضمین می‌کند و Return Type نبود رکورد را صریح مدل می‌کند. Implementation ORM در Infrastructure ساخته می‌شود و در مرز Domain Mapping و Validation انجام می‌گیرد. برای رفتار تراکنشی و مجوز، Context و قیدها را با قرارداد روشن منتقل می‌کنم.

**Example** OrderRepository<OrderId, Order> شناسه کاربر را قبول نمی‌کند و Order فعال یا نبود نتیجه را برمی‌گرداند؛ TypeORM فقط در Adapter استفاده می‌شود.

**Follow-up** generic repository، branded ID، dependency inversion، aggregate، TypeORM.

**کلیدواژه‌ها** generic repository، branded ID، dependency inversion، aggregate، TypeORM

## 2100. [Expert] How do const type parameters preserve literal inference in framework APIs?

در طراحی API یک Framework، چطور با Const Type Parameter و satisfies نوع Literal دقیق را بدون as const پراکنده حفظ می‌کنید؟

> در Generic معمولی، Compiler ممکن است Literalهای Object و Array را به نوع عمومی مثل string یا string[] گسترش دهد. const Type Parameter که از TypeScript 5.0 در دسترس است، برای Literalهای نوشته‌شده در محل فراخوانی، Inference دقیق‌تر و معمولاً Readonly را درخواست می‌کند. Constraint باید با شکل Readonly سازگار باشد، وگرنه Compiler ممکن است به نوع عمومی برگردد. satisfies برای بررسی انطباق با Contract در عین حفظ نوع Inferred ارزش دارد. این قابلیت‌ها نوع داده‌ای که قبلاً Widen شده را به Literal اصلی برنمی‌گردانند و Runtime Immutability هم ایجاد نمی‌کنند. در API عمومی باید مشخص کنیم مصرف‌کننده به چه میزان انعطاف و چه رابطه دقیقی میان Route و Handler نیاز دارد.

**Example** یک Route Registry می‌سازم که نام و مسیر هر Route با نوع دقیق حفظ شود تا Router، Middleware و ابزار تولید Contract بتوانند از همان تعریف استفاده کنند.

```ts
type Route = { method: "GET" | "POST"; path: string };

function defineRoutes<const R extends readonly Route[]>(routes: R): R {
  return routes;
}

const routes = defineRoutes([
  { method: "GET", path: "/orders" },
  { method: "POST", path: "/orders" },
]);

type FirstMethod = typeof routes[0]["method"]; // "GET"
```

**Follow-up** const type parameters، literal widening، readonly constraints، satisfies، inference.

**کلیدواژه‌ها** TypeScript Expert const generics const type parameters literal inference satisfies widening

## 2101. [Expert] How do you preserve correlations inside unions when dispatching event handlers?

چطور مشکل Correlated Union را در Dispatcher رویدادها حل می‌کنید تا Payload و Handler همیشه از یک نوع Event باشند؟

> اگر چند Event مختلف را با Union مدل کنیم، Compiler هنگام دسترسی جداگانه به data و handler ممکن است ارتباط بین اعضا را از دست بدهد. از دید تابع، یک Union از Handlerها فقط ورودی‌ای را امن می‌پذیرد که با تمام Handlerهای ممکن سازگار باشد؛ نتیجه ممکن است never شود. برای حفظ Correlation از Event Map، Mapped Type و Indexed Access با Generic K استفاده می‌کنم تا نوع data و handler از همان Key استخراج شوند. این الگو امکان Dispatch نوع‌امن را فراهم می‌کند، بدون اینکه Payload را به any تبدیل کنیم یا با Assertion رابطه نامعتبر بسازیم. داده واقعی Broker هنوز باید پیش از Dispatch براساس Event Type و Schema اعتبارسنجی شود.

**Example** یک Work Item برای paid شامل amount است و Work Item مربوط به created فقط id دارد. Dispatcher اجازه نمی‌دهد Handler پرداخت Payload ایجاد سفارش را دریافت کند.

```ts
type Payloads = {
  created: { id: string };
  paid: { id: string; amount: number };
};

type Work<K extends keyof Payloads = keyof Payloads> = {
  [P in K]: {
    kind: P;
    data: Payloads[P];
    handle: (data: Payloads[P]) => void;
  }
}[K];

function dispatch<K extends keyof Payloads>(work: Work<K>) {
  work.handle(work.data);
}

dispatch({
  kind: "paid",
  data: { id: "42", amount: 100 },
  handle: data => console.log(data.amount),
});
```

**Follow-up** correlated unions، distributive object types، indexed access، variance، event bus.

**کلیدواژه‌ها** TypeScript Expert correlated union distributive object type event dispatcher indexed access

## 2102. [Expert] How do variadic tuples preserve the signature of higher-order functions?

Variadic Tuple Types چطور امضای تابع را هنگام ساخت Wrapper، Partial Application یا Middleware حفظ می‌کنند؟

> Variadic Tuple اجازه می‌دهد فهرست پارامترهای یک تابع را با Generic Tuple مدل و چند Tuple را در سطح Type ترکیب کنیم. برخلاف unknown[] که ارتباط نوع و موقعیت هر پارامتر را از دست می‌دهد، Tuple ترتیب، تعداد و نوع عناصر را نگه می‌دارد. برای Partial Application می‌توان پارامترهای تابع را به Head و Tail تقسیم کرد و نوع نتیجه را نیز با Return Type Generic حفظ کرد. Wrapper باید رفتار Runtime تابع اصلی از جمله this، خطا و Promise را هم مطابق قرارداد حفظ کند؛ Type صحیح به‌تنهایی این رفتار را تضمین نمی‌کند. اگر تابع Overload داشته باشد، استخراج Parameters و ReturnType ممکن است فقط آخرین امضا را منعکس کند، بنابراین Wrapper عمومی را با امضاهای واقعی و Type Test بررسی می‌کنم.

**Example** تابع گزارش‌گیری سه پارامتر tenantId، start و end دارد. با Partial Application فقط tenantId را ثابت می‌کنم و تابع جدید همچنان دو پارامتر باقی‌مانده را با Type صحیح می‌پذیرد.

```ts
function partial<Head extends unknown[], Tail extends unknown[], R>(
  fn: (...args: [...Head, ...Tail]) => R,
  ...head: Head
): (...tail: Tail) => R {
  return (...tail) => fn(...head, ...tail);
}

const report = (tenantId: string, from: Date, to: Date) => ({ tenantId, from, to });
const tenantReport = partial(report, "tenant-42");
tenantReport(new Date("2026-01-01"), new Date("2026-02-01"));
// tenantReport("today", "tomorrow"); // compile error
```

**Follow-up** variadic tuple، generic rest parameters، higher-order function، overload، this parameter.

**کلیدواژه‌ها** TypeScript Expert variadic tuple partial application higher order functions generic parameters

## 2103. [Expert] How do you control recursive conditional types and compiler performance?

چطور Recursive Conditional Typeهای پیچیده را بدون Type Instantiation بیش‌ازحد و کند شدن Compiler طراحی می‌کنید؟

> TypeScript اجازه می‌دهد Conditional Type برای بررسی ساختارهای بازگشتی دوباره خودش را فراخوانی کند، ولی برای جلوگیری از محاسبات نامتناهی محدودیت‌هایی روی Type Instantiation دارد. ترکیب Unionهای بزرگ، Template Literal و چند سطح Recursion می‌تواند هزینه Type Checking را شدیداً بالا ببرد. برای مسئله واقعی ابتدا یک Base Case روشن تعریف می‌کنم، در صورت امکان Recursion را به فرم Tail-recursive با Accumulator تبدیل می‌کنم و برای ساختارهای ورودی نامحدود بودجه عمق تعیین می‌کنم. همچنین توزیع ناخواسته روی Union را با Tuple Wrapping کنترل می‌کنم. از extendedDiagnostics و Trace Compiler برای تشخیص هزینه استفاده می‌کنم و Fixtureهایی با ورودی کوچک و بزرگ می‌سازم. هدف تضمین مفید نوع با زمان قابل قبول IDE و CI است.

**Example** برای Unwrap کردن Promiseها یا Arrayهای nested، عمق محاسبه نوع را محدود می‌کنم تا ورودی Recursive یا بسیار عمیق باعث کند شدن تمام Packageها نشود.

```ts
type FlattenBounded<T, Depth extends 0[] = []> =
  Depth["length"] extends 5
    ? T
    : T extends readonly (infer Item)[]
      ? FlattenBounded<Item, [...Depth, 0]>
      : T;

type Result = FlattenBounded<readonly (readonly number[])[]>; // number
```

**Follow-up** recursive conditional types، TS2589، tail recursion، extendedDiagnostics، union distribution.

**کلیدواژه‌ها** TypeScript Expert recursive conditional types instantiation depth compiler performance tail recursion TS2589

## 2104. [Expert] How do you enforce exact object shapes at an API boundary?

در TypeScript چطور با Excess Property Checks و Structural Typing، قرارداد دقیق DTO را enforce می‌کنید؟

> TypeScript اساساً Structural است، بنابراین وجود Property اضافه در یک Object معمولاً مانع سازگاری با Type کوچک‌تر نمی‌شود. Excess Property Check روی Object Literal تازه می‌تواند یک خطای مفید گزارش کند، اما همان مقدار اگر از یک Variable عبور کند ممکن است Assignable باشد. برای Contractهای Compile-time بسته می‌توان Generic را با Exclude از keyof شکل مجاز ترکیب و کلید اضافه را never کرد. این راه‌حل در Union، Index Signature و Genericهای پیچیده محدودیت دارد و نباید جای Runtime Schema Validation را بگیرد. برای HTTP یا Message Broker، Schema باید به‌صراحت تصمیم بگیرد Field ناشناخته حذف یا رد شود؛ Projection خروجی هم باید واقعاً داده حساس را حذف کند.

**Example** CreateUserInput فقط name و email را می‌پذیرد. کنترل Compile-time می‌تواند گرفتن Object دارای internalRole را اشتباه بداند و Validator سمت سرور ورود این Field را در JSON واقعی رد می‌کند.

```ts
type CreateUserInput = { name: string; email: string };

function createUser<T extends CreateUserInput>(
  input: T & Record<Exclude<keyof T, keyof CreateUserInput>, never>,
) {
  return { name: input.name, email: input.email };
}

const valid = { name: "Sara", email: "sara@example.com" };
createUser(valid);
const extra = { ...valid, internalRole: "admin" };
// createUser(extra); // compile error
```

**Follow-up** excess property check، structural typing، exact object type، runtime validation، mass assignment.

**کلیدواژه‌ها** TypeScript Expert exact object excess property checks structural typing DTO validation mass assignment

## 2105. [Expert] How can phantom types model resource lifecycles without runtime guarantees?

Phantom Type و Typestate چطور برای مدل کردن چرخه عمر Transaction یا Connection استفاده می‌شوند و چه محدودیتی دارند؟

> Phantom Type یک Type Parameter است که برای تفکیک قراردادها استفاده می‌شود، حتی اگر مقدار Runtime مستقلی برای آن وجود نداشته باشد. با قرار دادن Marker نوعی غیرقابل دسترس در Interface، Connection باز و بسته را به شکل قرارداد متفاوت مدل می‌کنم. عملیات Commit یا Close فقط Type وضعیت مجاز را می‌پذیرد و نوع جدیدی با وضعیت بعدی برمی‌گرداند. این الگو خطای ترتیب فراخوانی را در Compile کاهش می‌دهد، ولی TypeScript مالکیت خطی یا مصرف یک‌باره Reference را تضمین نمی‌کند؛ ممکن است Caller هنوز Reference وضعیت قدیمی را نگه دارد. بنابراین Resource واقعی باید وضعیت داخلی، Idempotency و Cleanup را در Runtime هم بررسی کند. از Typestate برای قید قابل فهم استفاده می‌کنم و Resource Handle را بی‌دلیل عمومی نمی‌کنم.

**Example** تابع commit فقط Transaction در وضعیت open را قبول می‌کند. اگر همان Handle قدیمی پس از Commit دوباره استفاده شود، Implementation با بررسی وضعیت داخلی جلوی Commit دوم را می‌گیرد.

```ts
declare const stateBrand: unique symbol;
type Tx<S extends "open" | "closed"> = {
  readonly [stateBrand]: S;
  readonly id: string;
};

declare function begin(): Promise<Tx<"open">>;
declare function commit(tx: Tx<"open">): Promise<Tx<"closed">>;

async function checkout() {
  const tx = await begin();
  const closed = await commit(tx);
  // await commit(closed); // compile error
  // A runtime guard must also reject a second commit(tx).
  return closed;
}
```

**Follow-up** phantom type، typestate، branded type، linear ownership، resource lifecycle.

**کلیدواژه‌ها** TypeScript Expert phantom types typestate resource ownership transaction lifecycle branded generic

## 2106. [Expert] Where can variance and mutable collections make TypeScript unsound?

چطور Variance، Bivariance و Collectionهای قابل تغییر می‌توانند در یک SDK معتبر از نظر Compiler باعث خطای Runtime شوند؟

> TypeScript رفتار کاملاً Sound را به نفع سازگاری با JavaScript در برخی ساختارها تضمین نمی‌کند. آرایه Mutable از نوع خاص‌تر می‌تواند به آرایه نوع عمومی‌تر Assign شود و نوشتن عضو عمومی‌تر باعث شکستن فرض Type اصلی شود. در قرارداد Callback، جهت ورودی معمولاً Contravariant است و strictFunctionTypes برای Function Property بسیاری از انتساب‌های ناامن را رد می‌کند. Methodها برای سازگاری برخی قواعد Bivariant دارند که باید در API حساس به آن توجه کرد. برای Collection فقط خواندنی از readonly و برای مصرف‌کننده Callback از Function Property استفاده می‌کنم و Type Test می‌نویسم. تغییر واقعی داده در Runtime مستقل از نوع باید کنترل شود.

**Example** Set کردن Animal عمومی داخل Dog[] از طریق Alias با نوع Animal[] می‌تواند باعث شود dog.bark در Runtime شکست بخورد. در API خواندنی، readonly Animal[] جلوی این نوشتن را در همان قرارداد می‌گیرد.

```ts
type Animal = { name: string };
type Dog = Animal & { bark(): void };

const dogs: Dog[] = [{ name: "Max", bark() {} }];
const animals: Animal[] = dogs;
animals.push({ name: "Other" }); // Allowed, but dogs now contains a non-Dog

const readable: readonly Animal[] = dogs;
// readable.push({ name: "Other" }); // compile error
```

**Follow-up** soundness، covariance، contravariance، method bivariance، readonly arrays.

**کلیدواژه‌ها** TypeScript Expert type soundness variance bivariance strictFunctionTypes mutable array covariance

## 2107. [Expert] How do legacy and standard TypeScript decorators affect NestJS dependency injection?

تفاوت Legacy Decorators و Standard Decorators در TypeScript چیست و مهاجرت NestJS مبتنی بر Metadata چه چالش‌هایی دارد؟

> TypeScript قدیمی با experimentalDecorators مدل Legacy را ارائه می‌کند و در صورت فعال بودن emitDecoratorMetadata می‌تواند Metadata نوع پارامتر Constructor را برای کتابخانه‌هایی مثل NestJS و reflect-metadata تولید کند. Standard Decorators از TypeScript 5.0 با Signature و Context متفاوت ارائه شده‌اند و سازگاری مستقیم با Parameter Decorator و emitDecoratorMetadata مدل Legacy ندارند. بنابراین فعال یا غیرفعال کردن Flagهای Compiler بدون بررسی نسخه NestJS، DI Container، کتابخانه Validation و Build Pipeline می‌تواند اطلاعات لازم برای Resolve کردن Providerها را از بین ببرد. Type-only Import، Interface حذف‌شده و Decorator Metadata هم باید تفکیک شوند. مسیر مهاجرت را با Adapter یا Token صریح در صورت نیاز، تست Bootstrap، تست Injection و بررسی Artifact واقعی انجام می‌دهم.

**Example** در سرویس NestJS وابسته به @Inject(TOKEN)، ابتدا تنظیمات Legacy و Metadata فعلی را حفظ می‌کنم و روی پروژه پایلوت بررسی می‌کنم آیا نسخه Framework و ابزار کامپایل از مدل جدید پشتیبانی موردنیاز را دارند یا خیر.

**Follow-up** experimentalDecorators، emitDecoratorMetadata، standard decorators، reflect-metadata، parameter decorator.

**کلیدواژه‌ها** TypeScript Expert legacy decorators standard decorators metadata NestJS DI experimentalDecorators

## 2108. [Expert] How do you publish a dual ESM/CommonJS package with correct declaration resolution?

چطور Package دوگانه ESM و CommonJS را منتشر می‌کنید تا Type Resolution، Runtime Resolution و Declarationها سازگار باشند؟

> Node و TypeScript هنگام Resolve کردن Package می‌توانند شرط‌های import و require در exports را انتخاب کنند. برای Package دوگانه، Runtime Entry هر شاخه باید با Declaration همان قالب هماهنگ باشد؛ مثلاً .d.mts برای ESM و .d.cts برای CommonJS. شرط types را داخل هر شاخه پیش از default قرار می‌دهم تا TypeScript مسیر Declaration درست را پیدا کند. تنظیم NodeNext یا Node16 و package type باید با Artifact واقعی هماهنگ باشد. انتشار یک فایل d.ts برای دو Entry با قالب متفاوت ممکن است تفسیر Module را اشتباه کند. همچنین خطر دو Instance مستقل از Singleton، Default/Named Export ناسازگار و تفاوت Cache ماژول‌ها را بررسی می‌کنم. Package نهایی را با مصرف‌کننده ESM و CommonJS در CI هم Compile و هم اجرا می‌کنم.

**Example** در Package سرویس مشترک Node، دو Entry و Declaration مستقل تولید می‌کنم و روی پروژه‌هایی با import و require تست می‌گذارم تا Type Checker و Node هر دو به مسیر درست برسند.

```json
{
  "type": "module",
  "exports": {
    ".": {
      "import": {
        "types": "./dist/index.d.mts",
        "default": "./dist/index.mjs"
      },
      "require": {
        "types": "./dist/index.d.cts",
        "default": "./dist/index.cjs"
      }
    }
  }
}
```

**Follow-up** conditional exports، declaration module kind، .d.mts، .d.cts، NodeNext، dual package hazard.

**کلیدواژه‌ها** TypeScript Expert conditional exports dual package declarations d.mts d.cts ESM CommonJS NodeNext

## 2109. [Expert] How do using and await using implement explicit resource management?

using و await using در TypeScript چطور Cleanup منابع را مدیریت می‌کنند و هنگام شکست عملیات چه رفتاری دارند؟

> Explicit Resource Management یک قرارداد برای آزادسازی Resource هنگام خروج از Scope است. Objectهای Disposable با Symbol.dispose و منبع Asynchronous با Symbol.asyncDispose روش آزادسازی را تعریف می‌کنند. با using یا await using، فرایند Cleanup در خروج عادی، Return یا Exception اجرا می‌شود و چند Resource در ترتیب معکوس ثبت آزاد می‌شوند. اگر عملیات و Cleanup هر دو خطا بدهند، SuppressedError می‌تواند اطلاعات هر دو را حفظ کند. این قابلیت در TypeScript 5.2 و Runtime یا Polyfill مناسب قابل استفاده است و تنظیم lib و Target باید سازگار باشد. Dispose کردن Connection با Commit یا Rollback یکسان نیست؛ سیاست تراکنش را همچنان صریح مشخص می‌کنم و برای پاسخ دارای Promise که باید پیش از Cleanup کامل شود، منتظر پایان آن می‌مانم.

**Example** Connection دیتابیس باید حتی در Exception آزاد شود. Adapter یک AsyncDisposable می‌دهد که Pool Client را Release می‌کند و خود Transaction سیاست Rollback مستقل دارد.

```ts
interface PoolClient {
  query(sql: string): Promise<unknown>;
  release(): void;
}

function leasedClient(client: PoolClient) {
  return {
    client,
    async [Symbol.asyncDispose]() {
      client.release();
    },
  };
}

async function loadOrder(client: PoolClient) {
  await using resource = leasedClient(client);
  return await resource.client.query("SELECT 1");
}
```

**Follow-up** explicit resource management، Symbol.dispose، Symbol.asyncDispose، SuppressedError، resource cleanup.

**کلیدواژه‌ها** TypeScript Expert using await using disposable AsyncDisposable suppressed error resource management
---
برای مطالعهٔ بیشتر · [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Meta_programming) · [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [Memory](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot) · [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) · [Worker Pool](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) · [Worker Threads](https://nodejs.org/api/worker_threads.html) · [Child Process](https://nodejs.org/api/child_process.html) · [WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) · [WeakRef](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) · [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) · [Modules](https://nodejs.org/api/esm.html) · [TypeScript conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) · [Variadic tuples](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html) · [Tail-recursion elimination](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-5.html) · [TypeScript 5.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html) · [Modules reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html) · [Resource management](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html)

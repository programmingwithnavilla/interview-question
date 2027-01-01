# Backend TypeScript — 30 Questions

۳۰ سؤال تکمیلی TypeScript با پاسخ تشریحی، مثال کاربردی و Follow-up. برای سایر سؤال‌های TypeScript، فصل [TypeScript](topics/17-typescript.md) و برای مرور این مجموعه گزینه TypeScript 30 در [HTML](index.html) را انتخاب کن.

### 2070. How do any, unknown, never and void differ in a public TypeScript SDK?

تفاوت any، unknown، never و void در طراحی SDK عمومی TypeScript چیست؟

any عملاً بررسی نوع را کنار می‌گذارد و خطا می‌تواند به Caller منتقل شود. unknown هر مقدار را می‌پذیرد اما قبل از استفاده باید Narrow یا Validate شود، پس برای داده خارجی مناسب است. never نشان‌دهنده حالتی است که هیچ مقدار مجازی ندارد، مانند Branch غیرممکن یا تابعی که همیشه Throw می‌کند. void برای نتیجه‌ای به کار می‌رود که مصرف‌کننده نباید به مقدار برگشتی آن تکیه کند؛ برخلاف never، تابع void می‌تواند عادی پایان یابد. برای API عمومی ورودی نامعتبر را به unknown محدود می‌کنم، Result یا Error نوع‌دار ارائه می‌دهم و never را برای Exhaustiveness استفاده می‌کنم. از any فقط در مرز اجتناب‌ناپذیر و محدود استفاده می‌کنم.

**Example** پاسخ JSON را unknown می‌گیرم و پس از Schema Validation به Order تبدیل می‌کنم؛ تابع ثبت لاگ void و تابع fail که همیشه Throw می‌کند never است.

**Follow-up** type safety، unknown، any، never، void، SDK.

### 2071. How does structural typing differ from nominal typing and how do branded types help?

Structural Typing و Nominal Typing چه تفاوتی دارند و Branded Type چطور جلوی اشتباه شناسه‌ها را می‌گیرد؟

TypeScript عمدتاً Structural Typing دارد؛ دو نوع با شکل سازگار می‌توانند به هم Assign شوند حتی اگر نام متفاوتی داشته باشند. در Nominal Typing هویت نوع برای سازگاری اهمیت دارد. اگر UserId و OrderId هر دو alias برای string باشند، Compiler جابه‌جایی آن‌ها را تشخیص نمی‌دهد. با Branded Type می‌توان یک Marker منحصر به فرد را به نوع اضافه کرد تا آن‌ها در Compile جدا شوند. مقدار Brand را در Factory یا Parser معتبر می‌سازم تا Type Assertion پراکنده نباشد. Brand در Runtime اعتبارسنجی انجام نمی‌دهد؛ ورودی خارجی همچنان باید بررسی شود.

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

### 2072. How do you preserve key and value inference in a generic collection mapper?

چطور یک تابع Generic برای تبدیل مجموعه Entityها به Map نوع‌امن طراحی می‌کنید؟

برای حفظ رابطه نوع Key و Value از Generic Constraint استفاده می‌کنم. امضای mapBy<T, K extends keyof T>(items: readonly T[], key: K): Map<T[K], T> تضمین می‌کند فقط Property موجود روی Entity انتخاب شود و نوع Key از همان Property استنباط شود. اگر Callback برای تغییر Value هم داشته باشیم پارامتر نوع جدا برای خروجی R تعریف می‌کنم. نباید همه چیز به any یا Record<string, unknown> تبدیل شود چون رابطه ورودی و خروجی از دست می‌رود. در ورودی خالی یا Union بسیار گسترده، Inference ممکن است اطلاعات کافی نداشته باشد و مشخص کردن Type Parameter یا نوع ورودی لازم می‌شود. Duplicate Key Policy هم باید صریح باشد.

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

### 2073. When should you use NoInfer or explicit generic type arguments?

چه زمانی باید Type Inference را با NoInfer یا Type Argument صریح محدود کنیم؟

TypeScript نوع Generic را از تمام موقعیت‌های ورودی و گاهی Context خروجی Infer می‌کند. وقتی پارامتر دوم باید با انتخاب پارامتر اول سازگار باشد، مشارکت هر دو در استنباط ممکن است Type را ناخواسته به Union گسترش دهد. NoInfer<T> در نسخه‌های پشتیبان اجازه می‌دهد نوع از منبع اصلی تعیین شود و پارامتر دوم فقط بررسی سازگاری شود. گزینه دیگر Type Argument صریح، Curried API یا جدا کردن Type Parameterهاست. نباید محدودیت استنباط را با any یا as پنهان کرد؛ امضا باید رابطه واقعی ورودی‌ها را بیان کند و با Type Test سنجیده شود.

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

### 2074. How do interface merging, type aliases and extension differ?

تفاوت Interface و Type Alias از نظر Declaration Merging، Extension و API عمومی چیست؟

interface برای قرارداد Object و extends مناسب است و Declaration Merging اجازه می‌دهد تعریف‌های هم‌نام سازگار با هم ترکیب شوند. type می‌تواند Union، Primitive Alias، Intersection، Tuple و Conditional Type را هم بیان کند و Declaration Merging ندارد. برای شکل Object ساده هر دو مناسب‌اند، ولی برای API قابل توسعه از طریق Augmentation ممکن است Interface ارزش داشته باشد. در Type Alias، ترکیب A & B اگر Property مشترک ناسازگار باشد ممکن است never تولید کند؛ extends در Interface تعارض را زودتر گزارش می‌کند. نوع عمومی را بر اساس نیاز توسعه، بسته بودن قرارداد و خوانایی انتخاب می‌کنم.

**Example** برای Express Request augmentation از interface مناسب استفاده می‌کنم، ولی PaymentResult موفق یا ناموفق را به صورت Union با type تعریف می‌کنم.

**Follow-up** interface، type alias، declaration merging، extends، intersection.

### 2075. How do mapped types and conditional types complement each other?

Mapped Types و Conditional Types چه تفاوتی دارند و چطور باهم کار می‌کنند؟

Mapped Type روی مجموعه‌ای از Property Keyها پیمایش نوعی انجام می‌دهد و ساختار جدیدی می‌سازد؛ مانند { [K in keyof T]?: T[K] }. Conditional Type با T extends U ? X : Y یکی از دو نوع را براساس Assignability انتخاب می‌کند. در ترکیب آن‌ها می‌توان Propertyهایی با ویژگی مشخص را تغییر داد یا حذف کرد. این محاسبات در زمان Compile انجام می‌شوند و هیچ تغییری در داده Runtime ایجاد نمی‌کنند. برای خوانایی می‌توان Typeهای میانی نام‌دار و Type Test تعریف کرد و از محاسبات بسیار پیچیده روی Union بزرگ پرهیز کرد.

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

### 2076. How do distributive conditional types work and how can you stop distribution?

Distributive Conditional Type چیست و چطور توزیع روی Union را کنترل می‌کنید؟

وقتی Conditional Type روی Type Parameter مستقیم T نوشته شود، TypeScript آن را برای هر عضو Union به‌صورت جداگانه اعمال می‌کند و نتیجه را Union می‌کند. برای مثال ToArray<T> = T extends unknown ? T[] : never، ورودی string یا number را به Union آرایه‌های جدا تبدیل می‌کند. اگر قصد بررسی همه Union به‌صورت یک واحد باشد، Type Parameter را داخل Tuple قرار می‌دهم، مثل [T] extends [U] ? X : Y. این تفاوت در طراحی Exclude، Extract، فیلترها و تشخیص never اهمیت دارد. Union بزرگ ممکن است حجم محاسبات نوع و Compile Time را افزایش دهد.

**Example** اگر T برابر string یا number باشد، حالت توزیعی Type آرایه string یا آرایه number می‌سازد و حالت غیرتوزیعی می‌تواند آرایه ترکیبی بسازد.

```ts
type ToArray<T> = T extends unknown ? T[] : never;
type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;

type Separate = ToArray<string | number>; // string[] | number[]
type Mixed = ToArrayTogether<string | number>; // (string | number)[]
```

**Follow-up** distributive conditional types، union، tuple wrapping، Exclude، Extract.

### 2077. How do template literal types validate string-based contracts?

Template Literal Type چگونه برای مسیر API و کلید Event قرارداد نوع‌امن ایجاد می‌کند؟

Template Literal Type از نوع Literalهای رشته‌ای برای ساخت الگوی نوع رشته در Compile استفاده می‌کند. با ترکیب Unionها می‌توان مجموعه Routeها، نام Eventهای نسخه‌دار یا Keyهای ترجمه را محدود کرد. برای Parse کردن ساختار رشته در سطح Type از Conditional Type همراه infer می‌توان استفاده کرد. این الگو برای مقادیر محدود و قرارداد معنادار خوب است، ولی برای ترکیب Unionهای بسیار بزرگ باعث افزایش پیچیدگی و زمان Compiler می‌شود. رشته‌ای که از شبکه یا دیتابیس دریافت شود باید در Runtime نیز Validate شود.

**Example** برای Eventهای Order می‌توان نام قراردادها را به شکل order.created.v1 و order.paid.v1 محدود کرد تا Listener به نام نامعتبر ثبت نشود.

```ts
type Action = "created" | "paid" | "cancelled";
type Version = 1 | 2;
type OrderEventName = `order.${Action}.v${Version}`;

const eventName: OrderEventName = "order.paid.v1";
// const invalid: OrderEventName = "order.deleted.v1";
```

**Follow-up** template literal type، literal union، infer، event name، string contract.

### 2078. How does key remapping work in TypeScript mapped types?

Key Remapping در Mapped Types چطور برای ساخت DTO یا API جدید استفاده می‌شود؟

در Mapped Type با as می‌توان نام هر Key را تغییر داد یا با never آن را حذف کرد. برای نمونه می‌توان کلیدهای یک مدل را به نام Getter تبدیل کرد یا Fieldهای داخلی را حذف کرد. برای رشته‌سازی نام Key باید نوع Key را به string محدود کرد چون keyof ممکن است number یا symbol هم باشد. این تبدیل فقط Type جدید می‌سازد؛ اگر Object واقعی نیاز به Rename دارد، Mapper Runtime جدا لازم است. در طراحی DTO عمومی، Field Allowlist و Validation را کنار Type Mapping نگه می‌دارم.

**Example** از مدل دارای secret و publicName، با Key Remapping فقط publicName را در Type خروجی نگه می‌دارم و در Serializer هم secret را واقعاً حذف می‌کنم.

**Follow-up** key remapping، mapped types، keyof، never، DTO.

### 2079. How do you design a type-safe event bus using generic mapped contracts?

چگونه API نوع‌امن برای Event Handlerهای متفاوت با Generic و Mapped Type طراحی می‌کنید؟

نگاشتی از نام Event به Payload تعریف می‌کنم. مثلاً Events شامل created با id و deleted با id و reason است. تابع on<K extends keyof Events>(name: K, handler: (data: Events[K]) => Promise<void>) رابطه نام Event و Payload را حفظ می‌کند و emit هم همان K را برای Payload استفاده می‌کند. برای Registry از Mapped Type آرایه Handlerهای هر Event را مدل می‌کنم. در مرز Broker، رشته و داده خام را قبل از dispatch با Schema و Version معتبر می‌کنم؛ Type Safety فرآیند داخلی یک سرویس، داده سرویس دیگر را در Runtime معتبر نمی‌کند. سیاست خطا، ordering و unsubscribe نیز باید روشن باشد.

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

### 2080. How do covariance and contravariance affect function types?

Covariance و Contravariance در TypeScript چه تأثیری روی قرارداد Function دارند؟

Covariance یعنی اگر نوع فرزند به نوع والد قابل Assign باشد، نوع خروجی می‌تواند سازگارتر و خاص‌تر باشد. Contravariance درباره ورودی تابع اهمیت دارد: Handler که Animal را می‌پذیرد می‌تواند جای Handler موردنیاز Dog کار کند، ولی Handler مخصوص Dog نمی‌تواند برای همه Animalها جایگزین شود. در strictFunctionTypes پارامتر نوع Function معمولاً با این محدودیت بررسی می‌شود؛ Method Declarationها استثناهای سازگاری دارند. برای Callback عمومی، جهت وابستگی نوع ورودی و خروجی را بررسی و به Assertion اکتفا نمی‌کنم.

**Example** اگر onAnimal انتظار Handler همه Animalها را دارد، ارسال تابعی که متد bark مخصوص Dog را صدا می‌زند ناامن است.

**Follow-up** covariance، contravariance، strictFunctionTypes، function assignability.

### 2081. How do overloads, unions and generics differ in public function signatures?

Function Overload، Union Type و Generic را برای طراحی امضای تابع چطور انتخاب می‌کنید؟

اگر رفتار و نتیجه برای چند شکل مشخص ورودی فرق دارد، Overload می‌تواند قرارداد واقعی را واضح کند. Implementation باید بتواند تمام امضاهای اعلام‌شده را پوشش دهد. Union برای ورودی‌های مختلف با خروجی مشترک و Narrowing داخلی معمولاً ساده‌تر است. Generic در جایی ارزش دارد که رابطه نوع ورودی با خروجی یا چند پارامتر را حفظ کند. تعداد زیاد Overload برای حالت‌های قابل بیان با Generic هزینه نگهداری و Inference دارد. برای API عمومی امضاهای استفاده واقعی را تست می‌کنم تا Union ورودی ناخواسته توسط Overload رد نشود.

**Example** تابع parse با string و Buffer و خروجی یکسان می‌تواند Union بپذیرد؛ clone<T>(value: T): T رابطه نوع خروجی را با ورودی حفظ می‌کند.

**Follow-up** function overload، union، generic، type inference، API signature.

### 2082. Why can intersections of object types become impossible?

Intersection و Union چه تفاوتی دارند و چرا Intersection می‌تواند نوع غیرممکن بسازد؟

Union یعنی مقدار یکی از چند قرارداد را دارد و برای استفاده از ویژگی مختص هر عضو باید Narrow شود. Intersection یعنی مقدار باید هم‌زمان تمام قراردادها را رعایت کند. اگر دو Object Type یک Property با Type ناسازگار داشته باشند، همان Property ممکن است never شود و ساخت مقدار معتبر ناممکن گردد. Intersection ادغام واقعی Object در Runtime نیست و تعارض Propertyها باید در طراحی بررسی شود. برای ترکیب شکل‌های مستقل از Intersection و برای Stateهای جایگزین از Discriminated Union استفاده می‌کنم.

**Example** ترکیب { id: string } با { id: number } مقدار id غیرممکن ایجاد می‌کند؛ اگر id می‌تواند هر دو شکل باشد باید Union تعریف و هنگام خواندن Narrow شود.

**Follow-up** intersection، union، never، assignability، narrowing.

### 2083. What does exactOptionalPropertyTypes change in API update contracts?

exactOptionalPropertyTypes چیست و در DTO مربوط به PATCH چه مشکلی حل می‌کند؟

Property اختیاری می‌تواند معنای حذف شدن کل Field را داشته باشد، در حالی که حاضر بودن Field با مقدار undefined یا null قرارداد دیگری است. با exactOptionalPropertyTypes، TypeScript هنگام Assign کردن Property اختیاری undefined را فقط در صورتی می‌پذیرد که صریحاً بخشی از Type باشد. این رفتار برای Partial Update مهم است چون غیبت مقدار، پاک کردن Field و مقدار معتبر می‌توانند معانی متفاوتی داشته باشند. در Runtime از بررسی حضور Property و Schema Validation استفاده می‌کنم؛ JSON اصلاً undefined را مانند null منتقل نمی‌کند.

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

### 2084. How do readonly, deep immutability and runtime freezing differ?

Readonly سطح Type، DeepReadonly و Object.freeze چه تفاوتی دارند؟

Readonly<T> Propertyهای سطح اول را در Compile فقط خواندنی می‌کند و Object واقعی را Freeze نمی‌کند. اگر Property شامل Object یا Array تغییرپذیر باشد، محتوای nested همچنان ممکن است تغییر کند. DeepReadonly تایپ بازگشتی می‌تواند چند سطح محافظت ایجاد کند ولی برای Map، Set، Date و Methodها نیاز به قرارداد دقیق دارد. Object.freeze رفتار Runtime و سطح اول Object را محدود می‌کند؛ Deep Freeze نیاز به پیمایش و مدیریت چرخه دارد. در Domain مهم بهتر است State قابل تغییر به روش کنترل‌شده و Copy-on-write تغییر کند، نه اینکه فقط Type ظاهر غیرقابل تغییر داشته باشد.

**Example** Readonly<{ items: Item[] }> مانع جایگزینی items است اما بدون readonly array یا مدل عمیق‌تر ممکن است push هنوز مجاز باشد.

**Follow-up** Readonly، DeepReadonly، Object.freeze، immutability، runtime.

### 2085. How does the infer keyword extract types from generic and promise contracts?

چطور infer را برای استخراج Typeهای داخلی Generic یا Promise به کار می‌برید؟

infer در بخش extends یک Conditional Type اجازه می‌دهد قسمتی از Shape را به عنوان Type Parameter محلی استنباط کنیم. مثلاً T extends Promise<infer R> ? R : T نوع نتیجه Promise را استخراج می‌کند؛ Awaited استاندارد حالات nested و Thenable را بهتر پوشش می‌دهد. برای Function می‌توان پارامترها و Return Type را استخراج کرد. در Overloaded Function معمولاً استنباط مبتنی بر آخرین signature گسترده‌تر است. infer روی داده Runtime کار نمی‌کند و برای حفظ رابطه نوع‌ها در API مفید است.

**Example** نوع Payload یک Handler را از Signature آن استخراج می‌کنم تا Type ثبت Event با Handler هماهنگ بماند، ولی داده Broker را جدا Validate می‌کنم.

**Follow-up** infer، conditional type، ReturnType، Parameters، Awaited.

### 2086. How do generic constraints differ from type assertions?

Generic Constraint چه فرقی با Type Assertion دارد و چطور API امن ایجاد می‌کند؟

Constraint مثل T extends { id: string } مشخص می‌کند فراخواننده فقط Typeهایی را بدهد که قابلیت لازم را واقعاً دارند. با حفظ Generic، نتیجه هنوز Type دقیق ورودی و Fieldهای اضافی را نگه می‌دارد. Type Assertion مانند as User صرفاً ادعای برنامه‌نویس است و Compiler را وادار به اعتماد می‌کند؛ هیچ بررسی Runtime اضافه نمی‌کند. برای داده خارجی ابتدا unknown و Validation، سپس Generic Constraint استفاده می‌کنم. Constraint بیش از حد گسترده Inference را خراب می‌کند و Constraint بیش از حد سخت استفاده مجدد را کم می‌کند.

**Example** تابع findById<T extends { id: string }>(items: T[], id: string): T یا undefined با Order و User کار می‌کند و اطلاعات نوع اصلی را حفظ می‌کند.

**Follow-up** generic constraint، extends، assertion، type safety، inference.

### 2087. How do you keep runtime schemas and TypeScript types consistent across services?

چطور Type Safety را بین سرویس‌های مستقل بدون Coupling شدید و تکرار Type و Schema برقرار می‌کنید؟

برای مرز سرویس یک Contract نسخه‌دار مثل JSON Schema، OpenAPI یا Protobuf تعریف می‌کنم و در صورت امکان Typeها را از همان منبع تولید می‌کنم. در دریافت HTTP یا Event، Validator Runtime همان Contract را اعمال می‌کند. Compile TypeScript فقط بخشی از زنجیره است و سرویس ممکن است نسخه متفاوت یا حتی زبان دیگری داشته باشد. Compatibility Test در CI برای نسخه قدیم و جدید، قواعد تغییر سازگار و Consumer-driven Contract مهم‌اند. Entity و نوع داخلی Domain را در Package مشترک قرار نمی‌دهم؛ تنها قرارداد مرزی منتشر می‌شود تا وابستگی تیم‌ها کنترل شود.

**Example** Producer سفارش Schema نسخه v1 و v2 را منتشر می‌کند؛ Consumer تایپ تولیدشده و Validator مربوط به نسخه پشتیبانی‌شده را استفاده می‌کند.

**Follow-up** schema first، TypeScript code generation، runtime validation، contract testing، schema evolution.

### 2088. How do you preserve backwards compatibility for TypeScript packages?

چطور سازگاری TypeScript Package را با مصرف‌کننده‌های قدیمی حفظ می‌کنید؟

نوع‌های عمومی را به عنوان بخشی از Contract نسخه‌دار نگه می‌دارم و جزئیات داخلی را Export نمی‌کنم. تغییر نوع پارامتر، Narrow کردن ورودی، Optional بودن Field، Return Type و تغییر Runtime ممکن است Breaking باشند حتی اگر Build داخلی موفق باشد. برای انتشار، Artifact واقعی بسته را با چند نسخه Compiler و پروژه Consumer اجرا و Type Test می‌کنم. SemVer، Deprecation، Migration Guide و Changelog برای تغییرات ناسازگار اهمیت دارند. فایل‌های d.ts باید با Implementation و exports Package هماهنگ باشند و بررسی API Diff می‌تواند تغییر ناخواسته را آشکار کند.

**Example** اگر SDK قبلی success(): User برمی‌گرداند، تغییر آن به User یا undefined ممکن است کد Consumer را بشکند؛ ابتدا API جدید سازگار یا نسخه Major ارائه می‌کنم.

**Follow-up** TypeScript package، API compatibility، semver، declaration files، SDK.

### 2089. How do you migrate a large monorepo from any to strict TypeScript?

چطور Monorepo بزرگ با any فراوان را به strict TypeScript مهاجرت می‌دهید؟

ابتدا پروژه‌ها، Packageهای حساس و خطاها را Baseline می‌کنم. strict را مرحله‌ای روی Packageهای کوچک یا Type boundary فعال می‌کنم و از اضافه شدن any جدید بدون دلیل جلوگیری می‌کنم. ورودی‌های خارجی را به unknown و Schema Validation تبدیل و قراردادهای عمومی را دقیق می‌کنم. از Type Assertion پراکنده به عنوان راه‌حل موقت وسیع استفاده نمی‌کنم؛ Exceptionها مالک و مهلت دارند. Project Reference و CI افزایشی کمک می‌کنند تیم‌ها مستقل مهاجرت کنند. معیار موفقیت کاهش any، خطای Runtime و Contract Breaking همراه با زمان Build قابل قبول است.

**Example** ابتدا Package مشترک پرداخت را Strict می‌کنم و Handler داده Broker را از any به unknown و Parser تبدیل می‌کنم؛ سپس مصرف‌کننده‌ها مرحله‌ای مهاجرت می‌کنند.

**Follow-up** strict TypeScript، monorepo migration، any، unknown، noImplicitAny، project references.

### 2090. How do you balance advanced TypeScript typing with readability?

چطور بین Typeهای پیچیده TypeScript و خوانایی کتابخانه مشترک تعادل برقرار می‌کنید؟

Type پیشرفته زمانی ارزش دارد که ارتباط مهم ورودی و خروجی یا Business Invariant را تضمین کند و خطای واقعی را زودتر تشخیص دهد. برای API مشترک نام Typeها را واضح، Genericها را محدود و Error Message Compiler را قابل فهم می‌کنم. Recursive Conditional Type و Union بزرگ ممکن است Compile Time و هزینه آموزش را افزایش دهند. Type Test، نمونه استفاده واقعی، بازخورد تیم و اندازه‌گیری زمان Type Checking به تصمیم کمک می‌کنند. اگر تضمین اضافی ارزش کمی دارد از مدل ساده‌تر همراه Validation Runtime استفاده می‌کنم.

**Example** برای Typed Event Bus، Generic محدود به Event Map ارزش دارد؛ ولی ساخت Type بازگشتی برای تمام مسیرهای ممکن یک Object بزرگ اگر استفاده‌ای ندارد هزینه اضافی است.

**Follow-up** type complexity، readability، compiler performance، type tests، API design.

### 2091. How do TypeScript project references speed up large monorepo builds?

Project References و Incremental Build در TypeScript چه کمکی به Monorepo می‌کنند؟

با Project References گراف وابستگی بین پروژه‌های TypeScript را صریح تعریف می‌کنم. پروژه وابسته می‌تواند Declaration خروجی پروژه مرجع را استفاده کند و tsc -b ترتیب Build و بازسازی پروژه‌های تغییرکرده را مدیریت می‌کند. composite و incremental اطلاعات لازم را برای Build افزایشی فراهم می‌کنند. تنظیم RootDir/OutDir، Declaration و مرزهای public API باید درست باشد تا Import مستقیم فایل داخلی باعث شکستن گراف نشود. Cache را بر اساس Compiler Version، Config، ورودی‌ها و Lockfile اعتبارسنجی می‌کنم و CI دوره‌ای Clean Build را نیز اجرا می‌کند.

**Example** با تغییر Package domain-order، فقط پروژه‌های وابسته Type Check و Build می‌شوند، در حالی که تغییر UI مستقل باعث Build مجدد Backend پرداخت نمی‌شود.

**Follow-up** project references، composite، incremental build، tsc build، monorepo.

### 2092. How do enums, literal unions and const objects differ at runtime?

Enum، Literal Union و as const object در TypeScript چه تفاوتی در Runtime دارند؟

Literal Union مانند 'pending' یا 'paid' فقط Type است و در JavaScript خروجی Object تولید نمی‌کند. enum معمولاً کد Runtime ایجاد می‌کند؛ شکل خروجی به نوع enum و تنظیمات بستگی دارد و Numeric Enum می‌تواند Reverse Mapping داشته باشد. Object با as const در Runtime یک Object معمولی باقی می‌ماند ولی نوع Literal و Readonly در Compile حفظ می‌شود. برای قرارداد API، String Literal یا const object اغلب هماهنگی بهتر با JSON و گزینه‌های اعتبارسنجی دارد. انتخاب را با نیاز Runtime Lookup و سازگاری نسخه TypeScript انجام می‌دهم.

**Example** وضعیت سفارش را با const Status = { Pending: 'pending', Paid: 'paid' } as const تعریف می‌کنم و Type را از مقدارهای آن استخراج می‌کنم.

**Follow-up** enum، literal union، as const، const object، runtime emission.

### 2093. Why can custom type guards be unsound and how do you validate unknown data?

چرا Type Guard سفارشی می‌تواند ناامن باشد و چطور داده unknown را درست Validate می‌کنید؟

تابع Type Predicate مثل isUser(value: unknown): value is User به Compiler می‌گوید نتیجه true یعنی value واقعاً User است؛ Compiler صحت منطق Validation را تضمین نمی‌کند. اگر Guard فقط وجود id را بررسی کند ولی Type یا سایر Fieldها را نسنجد، مقدار نامعتبر ممکن است به عنوان User Narrow شود. برای داده خارجی Object بودن، null، نوع Fieldها، مقادیر مجاز و محدودیت‌های دامنه را بررسی می‌کنم و داده نامعتبر را با خطای مشخص رد می‌کنم. Schema Validation و تست مثبت/منفی به قابل اعتماد بودن Guard کمک می‌کند.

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

### 2094. How do you test TypeScript API contracts at compile time?

چطور برای API عمومی TypeScript تست نوع در زمان کامپایل می‌نویسید؟

Type Test بررسی می‌کند امضای عمومی هنگام استفاده واقعی رفتار مورد انتظار را دارد. با Assignment، satisfies و Generic helper می‌توان نوع خروجی صحیح را کنترل کرد. برای فراخوانی نامعتبر از @ts-expect-error استفاده می‌کنم تا اگر در آینده خطا به‌اشتباه حذف شد، خود تست شکست بخورد. ابزارهایی مانند tsd می‌توانند این تست‌ها را روی Declaration منتشرشده اجرا کنند. Type Test جای Runtime Test نیست؛ هر دو باید در CI روی Artifact و Compiler Version پشتیبانی‌شده اجرا شوند.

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

### 2095. How do isolatedModules and verbatimModuleSyntax affect TypeScript compilation?

isolatedModules و verbatimModuleSyntax چه تأثیری بر Import و Build TypeScript دارند؟

isolatedModules به تشخیص الگوهایی کمک می‌کند که Transpiler تک‌فایلی بدون اطلاعات کل پروژه نمی‌تواند درست تبدیل کند. verbatimModuleSyntax در نسخه‌های پشتیبان رفتار Import/Export را صریح‌تر می‌کند؛ Importهای type-only حذف می‌شوند و Importهای Value طبق قرارداد ماژول باقی می‌مانند. این تنظیم برای پروژه با Babel، SWC یا esbuild و tsc --noEmit مهم است. باید Package type، Target و moduleResolution هماهنگ باشند؛ این گزینه‌ها از Runtime Error ناشی از Import اشتباه جلوگیری کامل نمی‌کنند و اجرای Artifact لازم است.

**Example** یک Type DTO را با import type می‌آورم و Class دارای Decorator را به‌صورت Value Import نگه می‌دارم تا Metadata یا Runtime Reference موجود باشد.

**Follow-up** isolatedModules، verbatimModuleSyntax، import type، transpiler، ESM.

### 2096. How do you configure TypeScript modules for native Node.js ESM?

برای اجرای TypeScript با ES Modules در Node.js چطور module و moduleResolution را تنظیم می‌کنید؟

ابتدا تعیین می‌کنم Artifact نهایی باید ESM یا CommonJS باشد. برای مدل ماژول Node جدید، تنظیم NodeNext برای module و moduleResolution به TypeScript کمک می‌کند قوانین package.json، exports و پسوند فایل را مطابق Runtime اعمال کند. در ESM، Import نسبی خروجی باید پسوند مورد انتظار Node را داشته باشد و path alias لزوماً در Runtime Resolve نمی‌شود. package type، تنظیم Build، Declaration و اجرای Node باید با هم هماهنگ باشند. نسخه Runtime و نحوه Transpile را مشخص و Artifact خروجی را در CI اجرا می‌کنم.

**Example** در Package با type: module، فایل TypeScript مسیر ./service.js را Import می‌کند تا پس از تولید service.js، Node مستقیماً آن را Resolve کند.

**Follow-up** NodeNext، moduleResolution، ESM، package exports، TypeScript compilation.

### 2097. How do you model business success and failure without unsafe exceptions in TypeScript?

چطور نتیجه موفق و خطای دامنه را با TypeScript به‌صورت نوع‌امن مدل می‌کنید؟

برای خطاهای قابل انتظار مثل کمبود موجودی می‌توان Result Type با Discriminant موفق/ناموفق ساخت. هر شاخه فقط Fieldهای معتبر همان وضعیت را دارد و Caller قبل از دسترسی به data باید نوع را Narrow کند. برای شکست زیرساختی غیرمنتظره Exception می‌تواند مناسب باشد، اما Policy تبدیل خطا در مرز API باید مشخص باشد. catch value می‌تواند هر نوعی باشد، پس آن را unknown در نظر می‌گیرم و قبل از خواندن message بررسی می‌کنم. Type Return باید Failure موردانتظار، Error Mapping و Retry Policy را شفاف کند.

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

### 2098. How do you make state-machine transitions exhaustive and type-safe?

چطور Transitionهای یک State Machine را با TypeScript نوع‌امن و Exhaustive تعریف می‌کنید؟

وضعیت‌ها را به صورت Union دارای Discriminant مشخص می‌کنم و برای Actionهای مجاز هر وضعیت Contract تعریف می‌کنم. در Switch با assertNever می‌توان افزودن وضعیت جدید بدون Handler را به خطای Compile تبدیل کرد. می‌توان Event Map و Transition Table نوع‌دار تعریف کرد تا ورودی هر Transition با وضعیت فعلی سازگار باشد. با وجود این، State دریافت‌شده از DB ممکن است منقضی شده یا هم‌زمان تغییر کند؛ Business Invariant، Version Check و Transaction همچنان در Runtime ضروری‌اند. Type Test و تست Race هر دو اهمیت دارند.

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

### 2099. How do you model a safe generic repository without leaking persistence-specific details?

چگونه یک Repository Generic نوع‌امن طراحی می‌کنید که جزئیات ORM را به Domain نشت ندهد؟

Generic Repository می‌تواند عملیات واقعاً مشترک مانند findById را با نوع Entity و ID مشخص حفظ کند، اما نباید تمام قابلیت‌های Query Builder را به Domain تحمیل کند. قرارداد خاص هر Aggregate یا Use Case می‌تواند دقیق‌تر از Generic CRUD باشد. Type Constraint هویت Entity و نوع شناسه را تضمین می‌کند و Return Type نبود رکورد را صریح مدل می‌کند. Implementation ORM در Infrastructure ساخته می‌شود و در مرز Domain Mapping و Validation انجام می‌گیرد. برای رفتار تراکنشی و مجوز، Context و قیدها را با قرارداد روشن منتقل می‌کنم.

**Example** OrderRepository<OrderId, Order> شناسه کاربر را قبول نمی‌کند و Order فعال یا نبود نتیجه را برمی‌گرداند؛ TypeORM فقط در Adapter استفاده می‌شود.

**Follow-up** generic repository، branded ID، dependency inversion، aggregate، TypeORM.

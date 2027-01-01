# Backend TypeScript — Expert 10

۱۰ سؤال سطح Expert درباره Type Inference، قراردادهای پیچیده، عملکرد Compiler، Decoratorها، Module Resolution و Resource Management. در [HTML](index.html) گزینه TypeScript Expert 10 را انتخاب کن.

### 2100. [Expert] How do const type parameters preserve literal inference in framework APIs?

در طراحی API یک Framework، چطور با Const Type Parameter و satisfies نوع Literal دقیق را بدون as const پراکنده حفظ می‌کنید؟

در Generic معمولی، Compiler ممکن است Literalهای Object و Array را به نوع عمومی مثل string یا string[] گسترش دهد. const Type Parameter که از TypeScript 5.0 در دسترس است، برای Literalهای نوشته‌شده در محل فراخوانی، Inference دقیق‌تر و معمولاً Readonly را درخواست می‌کند. Constraint باید با شکل Readonly سازگار باشد، وگرنه Compiler ممکن است به نوع عمومی برگردد. satisfies برای بررسی انطباق با Contract در عین حفظ نوع Inferred ارزش دارد. این قابلیت‌ها نوع داده‌ای که قبلاً Widen شده را به Literal اصلی برنمی‌گردانند و Runtime Immutability هم ایجاد نمی‌کنند. در API عمومی باید مشخص کنیم مصرف‌کننده به چه میزان انعطاف و چه رابطه دقیقی میان Route و Handler نیاز دارد.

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

### 2101. [Expert] How do you preserve correlations inside unions when dispatching event handlers?

چطور مشکل Correlated Union را در Dispatcher رویدادها حل می‌کنید تا Payload و Handler همیشه از یک نوع Event باشند؟

اگر چند Event مختلف را با Union مدل کنیم، Compiler هنگام دسترسی جداگانه به data و handler ممکن است ارتباط بین اعضا را از دست بدهد. از دید تابع، یک Union از Handlerها فقط ورودی‌ای را امن می‌پذیرد که با تمام Handlerهای ممکن سازگار باشد؛ نتیجه ممکن است never شود. برای حفظ Correlation از Event Map، Mapped Type و Indexed Access با Generic K استفاده می‌کنم تا نوع data و handler از همان Key استخراج شوند. این الگو امکان Dispatch نوع‌امن را فراهم می‌کند، بدون اینکه Payload را به any تبدیل کنیم یا با Assertion رابطه نامعتبر بسازیم. داده واقعی Broker هنوز باید پیش از Dispatch براساس Event Type و Schema اعتبارسنجی شود.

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

### 2102. [Expert] How do variadic tuples preserve the signature of higher-order functions?

Variadic Tuple Types چطور امضای تابع را هنگام ساخت Wrapper، Partial Application یا Middleware حفظ می‌کنند؟

Variadic Tuple اجازه می‌دهد فهرست پارامترهای یک تابع را با Generic Tuple مدل و چند Tuple را در سطح Type ترکیب کنیم. برخلاف unknown[] که ارتباط نوع و موقعیت هر پارامتر را از دست می‌دهد، Tuple ترتیب، تعداد و نوع عناصر را نگه می‌دارد. برای Partial Application می‌توان پارامترهای تابع را به Head و Tail تقسیم کرد و نوع نتیجه را نیز با Return Type Generic حفظ کرد. Wrapper باید رفتار Runtime تابع اصلی از جمله this، خطا و Promise را هم مطابق قرارداد حفظ کند؛ Type صحیح به‌تنهایی این رفتار را تضمین نمی‌کند. اگر تابع Overload داشته باشد، استخراج Parameters و ReturnType ممکن است فقط آخرین امضا را منعکس کند، بنابراین Wrapper عمومی را با امضاهای واقعی و Type Test بررسی می‌کنم.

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

### 2103. [Expert] How do you control recursive conditional types and compiler performance?

چطور Recursive Conditional Typeهای پیچیده را بدون Type Instantiation بیش‌ازحد و کند شدن Compiler طراحی می‌کنید؟

TypeScript اجازه می‌دهد Conditional Type برای بررسی ساختارهای بازگشتی دوباره خودش را فراخوانی کند، ولی برای جلوگیری از محاسبات نامتناهی محدودیت‌هایی روی Type Instantiation دارد. ترکیب Unionهای بزرگ، Template Literal و چند سطح Recursion می‌تواند هزینه Type Checking را شدیداً بالا ببرد. برای مسئله واقعی ابتدا یک Base Case روشن تعریف می‌کنم، در صورت امکان Recursion را به فرم Tail-recursive با Accumulator تبدیل می‌کنم و برای ساختارهای ورودی نامحدود بودجه عمق تعیین می‌کنم. همچنین توزیع ناخواسته روی Union را با Tuple Wrapping کنترل می‌کنم. از extendedDiagnostics و Trace Compiler برای تشخیص هزینه استفاده می‌کنم و Fixtureهایی با ورودی کوچک و بزرگ می‌سازم. هدف تضمین مفید نوع با زمان قابل قبول IDE و CI است.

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

### 2104. [Expert] How do you enforce exact object shapes at an API boundary?

در TypeScript چطور با Excess Property Checks و Structural Typing، قرارداد دقیق DTO را enforce می‌کنید؟

TypeScript اساساً Structural است، بنابراین وجود Property اضافه در یک Object معمولاً مانع سازگاری با Type کوچک‌تر نمی‌شود. Excess Property Check روی Object Literal تازه می‌تواند یک خطای مفید گزارش کند، اما همان مقدار اگر از یک Variable عبور کند ممکن است Assignable باشد. برای Contractهای Compile-time بسته می‌توان Generic را با Exclude از keyof شکل مجاز ترکیب و کلید اضافه را never کرد. این راه‌حل در Union، Index Signature و Genericهای پیچیده محدودیت دارد و نباید جای Runtime Schema Validation را بگیرد. برای HTTP یا Message Broker، Schema باید به‌صراحت تصمیم بگیرد Field ناشناخته حذف یا رد شود؛ Projection خروجی هم باید واقعاً داده حساس را حذف کند.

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

### 2105. [Expert] How can phantom types model resource lifecycles without runtime guarantees?

Phantom Type و Typestate چطور برای مدل کردن چرخه عمر Transaction یا Connection استفاده می‌شوند و چه محدودیتی دارند؟

Phantom Type یک Type Parameter است که برای تفکیک قراردادها استفاده می‌شود، حتی اگر مقدار Runtime مستقلی برای آن وجود نداشته باشد. با قرار دادن Marker نوعی غیرقابل دسترس در Interface، Connection باز و بسته را به شکل قرارداد متفاوت مدل می‌کنم. عملیات Commit یا Close فقط Type وضعیت مجاز را می‌پذیرد و نوع جدیدی با وضعیت بعدی برمی‌گرداند. این الگو خطای ترتیب فراخوانی را در Compile کاهش می‌دهد، ولی TypeScript مالکیت خطی یا مصرف یک‌باره Reference را تضمین نمی‌کند؛ ممکن است Caller هنوز Reference وضعیت قدیمی را نگه دارد. بنابراین Resource واقعی باید وضعیت داخلی، Idempotency و Cleanup را در Runtime هم بررسی کند. از Typestate برای قید قابل فهم استفاده می‌کنم و Resource Handle را بی‌دلیل عمومی نمی‌کنم.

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

### 2106. [Expert] Where can variance and mutable collections make TypeScript unsound?

چطور Variance، Bivariance و Collectionهای قابل تغییر می‌توانند در یک SDK معتبر از نظر Compiler باعث خطای Runtime شوند؟

TypeScript رفتار کاملاً Sound را به نفع سازگاری با JavaScript در برخی ساختارها تضمین نمی‌کند. آرایه Mutable از نوع خاص‌تر می‌تواند به آرایه نوع عمومی‌تر Assign شود و نوشتن عضو عمومی‌تر باعث شکستن فرض Type اصلی شود. در قرارداد Callback، جهت ورودی معمولاً Contravariant است و strictFunctionTypes برای Function Property بسیاری از انتساب‌های ناامن را رد می‌کند. Methodها برای سازگاری برخی قواعد Bivariant دارند که باید در API حساس به آن توجه کرد. برای Collection فقط خواندنی از readonly و برای مصرف‌کننده Callback از Function Property استفاده می‌کنم و Type Test می‌نویسم. تغییر واقعی داده در Runtime مستقل از نوع باید کنترل شود.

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

### 2107. [Expert] How do legacy and standard TypeScript decorators affect NestJS dependency injection?

تفاوت Legacy Decorators و Standard Decorators در TypeScript چیست و مهاجرت NestJS مبتنی بر Metadata چه چالش‌هایی دارد؟

TypeScript قدیمی با experimentalDecorators مدل Legacy را ارائه می‌کند و در صورت فعال بودن emitDecoratorMetadata می‌تواند Metadata نوع پارامتر Constructor را برای کتابخانه‌هایی مثل NestJS و reflect-metadata تولید کند. Standard Decorators از TypeScript 5.0 با Signature و Context متفاوت ارائه شده‌اند و سازگاری مستقیم با Parameter Decorator و emitDecoratorMetadata مدل Legacy ندارند. بنابراین فعال یا غیرفعال کردن Flagهای Compiler بدون بررسی نسخه NestJS، DI Container، کتابخانه Validation و Build Pipeline می‌تواند اطلاعات لازم برای Resolve کردن Providerها را از بین ببرد. Type-only Import، Interface حذف‌شده و Decorator Metadata هم باید تفکیک شوند. مسیر مهاجرت را با Adapter یا Token صریح در صورت نیاز، تست Bootstrap، تست Injection و بررسی Artifact واقعی انجام می‌دهم.

**Example** در سرویس NestJS وابسته به @Inject(TOKEN)، ابتدا تنظیمات Legacy و Metadata فعلی را حفظ می‌کنم و روی پروژه پایلوت بررسی می‌کنم آیا نسخه Framework و ابزار کامپایل از مدل جدید پشتیبانی موردنیاز را دارند یا خیر.

**Follow-up** experimentalDecorators، emitDecoratorMetadata، standard decorators، reflect-metadata، parameter decorator.

### 2108. [Expert] How do you publish a dual ESM/CommonJS package with correct declaration resolution?

چطور Package دوگانه ESM و CommonJS را منتشر می‌کنید تا Type Resolution، Runtime Resolution و Declarationها سازگار باشند؟

Node و TypeScript هنگام Resolve کردن Package می‌توانند شرط‌های import و require در exports را انتخاب کنند. برای Package دوگانه، Runtime Entry هر شاخه باید با Declaration همان قالب هماهنگ باشد؛ مثلاً .d.mts برای ESM و .d.cts برای CommonJS. شرط types را داخل هر شاخه پیش از default قرار می‌دهم تا TypeScript مسیر Declaration درست را پیدا کند. تنظیم NodeNext یا Node16 و package type باید با Artifact واقعی هماهنگ باشد. انتشار یک فایل d.ts برای دو Entry با قالب متفاوت ممکن است تفسیر Module را اشتباه کند. همچنین خطر دو Instance مستقل از Singleton، Default/Named Export ناسازگار و تفاوت Cache ماژول‌ها را بررسی می‌کنم. Package نهایی را با مصرف‌کننده ESM و CommonJS در CI هم Compile و هم اجرا می‌کنم.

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

### 2109. [Expert] How do using and await using implement explicit resource management?

using و await using در TypeScript چطور Cleanup منابع را مدیریت می‌کنند و هنگام شکست عملیات چه رفتاری دارند؟

Explicit Resource Management یک قرارداد برای آزادسازی Resource هنگام خروج از Scope است. Objectهای Disposable با Symbol.dispose و منبع Asynchronous با Symbol.asyncDispose روش آزادسازی را تعریف می‌کنند. با using یا await using، فرایند Cleanup در خروج عادی، Return یا Exception اجرا می‌شود و چند Resource در ترتیب معکوس ثبت آزاد می‌شوند. اگر عملیات و Cleanup هر دو خطا بدهند، SuppressedError می‌تواند اطلاعات هر دو را حفظ کند. این قابلیت در TypeScript 5.2 و Runtime یا Polyfill مناسب قابل استفاده است و تنظیم lib و Target باید سازگار باشد. Dispose کردن Connection با Commit یا Rollback یکسان نیست؛ سیاست تراکنش را همچنان صریح مشخص می‌کنم و برای پاسخ دارای Promise که باید پیش از Cleanup کامل شود، منتظر پایان آن می‌مانم.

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

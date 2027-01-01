# NestJS & Backend — Tech Lead 20

۲۰ سؤال فایل ارائه‌شده به ترتیب اصلی، شامل ۸ پاسخ تکمیل‌شده و ۱۲ سناریوی تازه. شماره‌ها با بانک اصلی یکسان‌اند. در [HTML](index.html) گزینه NestJS Tech Lead 20 را انتخاب کن.

## NestJS Core and Dependency Injection

### 079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?

ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟

در HTTP Request Lifecycle نست، Middleware اول Request رو آماده می‌کنه، بعد Guard تصمیم می‌گیره درخواست اجازه ادامه داره یا نه. Interceptor بخش Before رو اجرا می‌کنه و Pipeها ورودی Handler رو Validate/Transform می‌کنن، بعد Controller و Use Case اجرا می‌شن. Guard و مسیر ورود Interceptor از Global به Controller و Route هست و مسیر برگشت Interceptor معکوس اجرا می‌شه. Exception Filter برای Exception مدیریت‌نشده وارد عمل می‌شه و اولویت Filter از Route به Controller و Global هست؛ یک Exception به همه Filterها به شکل زنجیره‌ای تحویل داده نمی‌شه. Interceptor می‌تونه با Cache Response حتی Handler رو اجرا نکنه.

**Example** در ثبت سفارش Middleware یک Request ID می‌سازه، AuthGuard هویت رو چک می‌کنه، Interceptor زمان‌گیری رو شروع می‌کنه، ValidationPipe فیلدهای سفارش رو بررسی می‌کنه و بعد Controller متد CheckoutService رو صدا می‌زنه. چون Guard قبل از Pipe هست، تصمیم امنیتی Guard رو بر مبنای DTOیی که هنوز Transform نشده قرار نمی‌دم.

```text
Middleware → Guards → Interceptors (before) → Pipes → Handler
Handler → Interceptors (after, reverse) → Response
Uncaught exception → Matching exception filter
```

**Follow-up** ترتیب Global → Controller → Route، برگشت Interceptor به ترتیب معکوس، Guard قبل از Pipe و Filter نزدیک‌تر به Handler.

### 083. When do you use useValue, useClass, useFactory and useExisting?

فرق useValue و useClass و useFactory و useExisting چیست؟

Custom Provider مشخص می‌کنه یک Injection Token چطور Resolve بشه. useValue یک مقدار یا Instance آماده مثل Mock ارائه می‌ده، useClass برای انتخاب Implementation و ساخت Instance توسط Container هست. useFactory وقتی مناسب‌تره که ساخت Dependency به Config، Dependencyهای دیگه یا Initialize کردن SDK وابسته باشه؛ Factory می‌تونه async باشه و Nest قبل از Resolve مصرف‌کننده منتظر نتیجه اون می‌مونه. useExisting یک Alias برای Provider موجود می‌سازه و در Scope Singleton هر دو Token به همون Instance اشاره می‌کنن. Factory طبق Scope اجرا می‌شه و مسئول آماده‌سازی Dependency و Lifecycle اون هست.

**Example** برای تست PaymentGateway از useValue با Mock استفاده می‌کنم، برای بانک واقعی useClass و برای ساخت Client از ConfigService متد useFactory رو می‌ذارم. دو Token که باید به همون Logger اشاره کنن با useExisting تعریف می‌شن.

```ts
const storageProvider = {
  provide: STORAGE_CLIENT,
  inject: [ConfigService],
  useFactory: (config: ConfigService) =>
    new StorageClient({
      endpoint: config.getOrThrow<string>("STORAGE_ENDPOINT"),
      timeoutMs: config.getOrThrow<number>("STORAGE_TIMEOUT_MS"),
    }),
};
// Register provider and inject it with @Inject(STORAGE_CLIENT).
```

**Follow-up** Async Factory، آرایه inject، Symbol Token و فرق useExisting با ثبت دوباره useClass.

### 1758. How do DEFAULT, REQUEST and TRANSIENT provider scopes differ?

تفاوت DEFAULT، REQUEST و TRANSIENT Scope در NestJS و اثر Request Scope بر Performance چیست؟

DEFAULT معمولاً یک Instance به ازای Provider Registration در Container داره. REQUEST در Context هر Request Instance تازه می‌سازه و Scope می‌تونه به Service/Controllerهای وابسته سرایت کنه؛ TRANSIENT برای Consumerهای مختلف Instance اختصاصی فراهم می‌کنه. Request Scope هزینه Object Allocation، ساخت Dependency Graph و GC رو با Concurrency و طول عمر درخواست افزایش می‌ده و ممکنه p95/p99 بدتر بشه. این Scope ذاتاً Memory Leak نیست؛ Instance بدون Reference قابل جمع‌آوریه. Singleton نباید CurrentUser یا Tenant متغیر را در Field خودش نگه داره چون Requestهای همزمان بعد از await ممکنه داده هم رو overwrite کنن.

**Example** برای Request ID و Tenant Context از انتقال صریح پارامترها یا AsyncLocalStorage استفاده می‌کنم تا DB Pool، Redis و HTTP Client مشترک به ازای هر Request دوباره ساخته نشن. Request Scope رو وقتی به Lifecycle اختصاصی نیاز دارم انتخاب و با Load Test، Heap و Latency مقایسه می‌کنم.

**Follow-up** Scope bubbling، AsyncLocalStorage، Lifecycle، ContextId و Benchmark.

### 1653. What does forwardRef() do in NestJS?

متد forwardRef در NestJS چه کاری انجام می‌دهد؟

forwardRef یک Callback می‌گیره تا Nest ارجاع به Class یا Module رو با تأخیر Resolve کنه. اگر Circular Dependency بین Moduleها وجود داشته باشه، در imports هر دو سمت forwardRef لازم می‌شه. برای Circular Provider Dependency هم می‌تونم @Inject(forwardRef(() => OtherService)) رو در وابستگی هر دو سمت تعریف کنم. ترتیب ساخت Providerهای داخل Cycle قابل اتکا نیست، پس در Constructor نباید فرض کنم طرف مقابل کاملاً آماده‌ست. این راهکار مشکل DI Resolution رو مدیریت می‌کنه اما Coupling معماری باقی می‌مونه. ابتدا Boundaryها، Barrel Importها و استخراج Use Case یا Abstraction مشترک رو بررسی می‌کنم.

**Example** در Legacy اگر OrdersModule و PaymentsModule فعلاً همدیگه رو Import می‌کنن، forwardRef در هر دو imports استفاده می‌شه. در Refactor، CheckoutUseCase در Module مستقل هماهنگی Order و Payment رو بر عهده می‌گیره. اگر Event جایگزین می‌شه، Consistency و Failure Workflow رو هم بررسی می‌کنم.

```ts
@Module({
  imports: [forwardRef(() => PaymentsModule)],
  providers: [OrdersService],
  exports: [OrdersService],
})
class OrdersModule {}
@Module({
  imports: [forwardRef(() => OrdersModule)],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
class PaymentsModule {}
// Provider cycle: @Inject(forwardRef(() => PaymentsService)) and vice versa.
```

**Follow-up** ترتیب ساخت Providerها، forwardRef دوطرفه، Request Scope و Refactor وابستگی حلقوی.

### 1750. How do you design consistent exception handling in NestJS?

چطور Exception Handling استاندارد در همه سرویس‌های NestJS طراحی می‌کنید؟

Nest خطای مدیریت‌نشده رو به Exception Layer می‌سپاره. HttpException Status و Response تعریف‌شده داره و Error معمولی معمولاً به 500 عمومی تبدیل می‌شه. Exception Filter با @Catch(Type) خطاهای مشخص و با @Catch() همه Exceptionهای مربوط به Context رو مدیریت می‌کنه. Global Filter رو با APP_FILTER از طریق DI ثبت می‌کنم و Domain Errorها رو به Status، Code و Message امن همراه Request ID Map می‌کنم. برای Express و Fastify می‌تونم از HttpAdapterHost استفاده کنم. Stack، SQL و Secret در پاسخ Client نمیان و Log داخلی هم Redaction داره. Filter مربوط به HTTP جای Error Policy مستقل برای Queue Job یا unhandled rejection رو نمی‌گیره.

**Example** OrderNotFound به 404، OrderAlreadyPaid به 409 و خطای غیرمنتظره به 500 عمومی Map می‌شه. قرارداد Response مثلاً statusCode، code، message و requestId داره. RFC 9457 هم می‌تونه مبنای قرارداد استاندارد Error باشه.

```ts
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private adapterHost: HttpAdapterHost) {}
  catch(error: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const body = mapToSafeHttpError(error, ctx.getRequest().id);
    this.adapterHost.httpAdapter.reply(
      ctx.getResponse(),
      body,
      body.statusCode,
    );
  }
}
// providers: [{ provide: APP_FILTER, useClass: GlobalExceptionFilter }]
// mapToSafeHttpError maps known errors and safely logs unexpected errors.
```

**Follow-up** @Catch، APP_FILTER، HttpException، ArgumentsHost، Interceptor catchError و Error Contract.

### 1759. When should you use Middleware, Guard and Interceptor?

برای Authentication، Authorization، Logging و Transform Response در NestJS چه زمانی Middleware، Guard یا Interceptor انتخاب می‌کنید؟

Middleware اول Request اجرا می‌شه و برای Request ID، Logging اولیه و آماده‌سازی Context مناسبه و معمولاً Metadata Handler رو نداره. Guard با ExecutionContext و Metadata Route تصمیم می‌گیره Handler مجازه اجرا بشه؛ برای AuthGuard، Token رو Verify و Identity معتبر رو در Request ثبت می‌کنم. Guard صرفاً اگر false برگردونه معمولاً 403 می‌گیریم، برای Credential نامعتبر 401 رو با UnauthorizedException صریح می‌کنم. Authorization مربوط به مالکیت Resource در Application Policy هم بررسی می‌شه. Interceptor با Wrap کردن Handler برای Timing، Logging و Response Mapping مناسبه و Pipe بعد از Guard ورودی رو Validate/Transform می‌کنه.

**Example** AuthGuard سراسری با Fail-closed Policy هویت رو بررسی می‌کنه و فقط Endpointهای عمومی با @Public() صریح مستثنا می‌شن. RolesGuard Metadata @Roles رو می‌خونه و DocumentService مالکیت و Tenant رو Validate می‌کنه. LoggingInterceptor زمان و نتیجه Handler رو ثبت می‌کنه.

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('reports')
getReports() { return this.reportsService.findAll(); }
```

**Follow-up** Request Lifecycle، APP_GUARD، RxJS، Pipe و Exception Filter.

## Validation and Database

### 085. How does ValidationPipe work with DTOs?

ValidationPipe با DTO چه می‌کند؟

ValidationPipe ورودی خام رو قبل از Handler بر اساس DTO Class و Validation Decoratorها بررسی می‌کنه. whitelist:true فیلدهایی رو که Validation Decorator مجاز ندارن حذف می‌کنه؛ صرف تعریف Property در TypeScript کافی نیست و برای فیلد مجاز بدون Rule می‌تونم @Allow بذارم. forbidNonWhitelisted:true همراه whitelist به جای حذف، درخواست دارای فیلد غیرمجاز رو معمولاً با 400 رد می‌کنه. transform برای تبدیل ورودی به Instance DTO و Typeهای پشتیبانی‌شده کاربرد داره. برای ساختار Nested از @ValidateNested و @Type استفاده می‌کنم. این تنظیمات به جلوگیری از Mass Assignment کمک می‌کنن و Authorization روی Role و Tenant همچنان لازمه.

**Example** در CreateUserDto فقط email و name با Validator مجازن. اگر Client فیلد isAdmin=true رو بفرسته، با تنظیمات زیر درخواست 400 می‌گیره. Entity رو با DTO Mapping صریح می‌سازم و Role رو از Policy معتبر Server تعیین می‌کنم.

```ts
class CreateUserDto {
  @IsEmail() email!: string;
  @IsString() name!: string;
}
app.useGlobalPipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
);
```

**Follow-up** DTO باید Class زمان اجرا باشه، IsOptional و null، ValidateNested و Type، کنترل فیلدهای خروجی با Serialization.

### 1956. How do you use QueryRunner for manual transaction control in NestJS and TypeORM?

در NestJS و TypeORM برای کنترل دستی Commit، Rollback و Connection یک Transaction چگونه از QueryRunner استفاده می‌کنید؟

وقتی باید Lifecycle یک Transaction رو به‌صورت دستی کنترل کنم، از QueryRunner استفاده می‌کنم. QueryRunner از DataSource یک Connection مشخص می‌گیره و با startTransaction، commitTransaction و rollbackTransaction مرز عملیات رو کنترل می‌کنیم. تمام Queryها و Repositoryهای درگیر باید از runner.manager استفاده کنن تا روی همون Connection و Transaction اجرا بشن. در finally حتماً release انجام می‌دم تا Connection Leak ایجاد نشه. اگر کنترل دستی لازم نباشه، DataSource.transaction با Callback ساده‌تره و Commit/Rollback رو خودش مدیریت می‌کنه.

**Example** برای ثبت Order و OrderItemها اگر یک Insert شکست خورد، همه عملیات Rollback می‌شن. Transaction کوتاه می‌مونه و درخواست بانک یا Broker رو داخلش منتظر نمی‌ذارم. برای انتشار Event بعد از ثبت سفارش، Outbox در همون Commit ثبت می‌شه.

```ts
const runner = dataSource.createQueryRunner();
try {
  await runner.connect();
  await runner.startTransaction();
  await runner.manager.save(Order, order);
  await runner.manager.save(OrderItem, items);
  await runner.commitTransaction();
} catch (error) {
  if (runner.isTransactionActive) await runner.rollbackTransaction();
  throw error;
} finally {
  await runner.release();
}
```

**Follow-up** Transactional EntityManager، Isolation Level، Connection Pool، Deadlock/40001، Retry کامل Transaction و Outbox.

### 1957. How do you diagnose and eliminate N+1 queries in a NestJS API?

مشکل N+1 Query در NestJS و TypeORM چیست و چگونه آن را تشخیص می‌دهید و برطرف می‌کنید؟

N+1 وقتی رخ می‌ده که یک Query برای دریافت N رکورد اجرا کنم و بعد برای Relation هر رکورد یک Query جدا بزنم. مثلاً ۱۰۰ User و سفارش‌هاشون می‌تونه ۱۰۱ Query تولید کنه. Lazy Loading، Loop داخل Service و GraphQL Resolver از محل‌های رایج ایجادش هستن. Promise.all تعداد Queryها رو کم نمی‌کنه و حتی می‌تونه Connection Pool رو اشباع کنه. با Query Count در Trace/Log مشکل رو پیدا و بر اساس حجم داده از Join، Batch Query با IN، DataLoader وابسته به Request یا Projection استفاده می‌کنم. Join چند رابطه one-to-many ممکنه Row Multiplication و Hydration پرهزینه بسازه.

**Example** برای لیست ۲۰ User همراه Orders ابتدا Userهای همون Page رو می‌گیرم و بعد سفارش‌ها رو با یک Query بر اساس userIdهای همون صفحه می‌خونم. اگر فقط count سفارش رو لازم دارم، Aggregate Query می‌زنم و کل Relation رو Load نمی‌کنم.

```ts
const users = await userRepository.find({ take: 20, order: { id: "ASC" } });
const ids = users.map((user) => user.id);
const orders = ids.length
  ? await orderRepository.findBy({ userId: In(ids) })
  : [];
const byUser = new Map<number, Order[]>();
for (const order of orders) {
  const list = byUser.get(order.userId) ?? [];
  list.push(order);
  byUser.set(order.userId, list);
}
return users.map((user) => ({
  id: user.id,
  orders: byUser.get(user.id) ?? [],
}));
```

**Follow-up** leftJoinAndSelect، Lazy/Eager Loading، DataLoader، Row Multiplication، Pagination و EXPLAIN ANALYZE.

### 1958. How can Event Listener registration cause a memory leak in a long-lived NestJS service?

چطور ثبت مکرر Event Listener در یک سرویس طولانی‌عمر NestJS باعث Memory Leak می‌شود و چطور آن را رفع می‌کنید؟

وقتی Listener روی EventEmitter ثبت می‌شه، Emitter یک Reference به Function نگه می‌داره. اگر در هر Request یا Reconnect یک Callback جدید ثبت کنم و حذفش نکنم، Listenerهای قبلی زنده می‌مونن و Closure اون‌ها ممکنه به Request، User، Socket یا Buffer اشاره کنه. این هم Retention حافظه ایجاد می‌کنه و هم باعث می‌شه یک Event چند بار پردازش بشه. برای Listener دائمی Lifecycle ثبت و حذف رو مشخص می‌کنم و برای Listener موقت، همون Function Reference رو در finally با off آزاد می‌کنم. once هم اگر Event هیچ‌وقت نرسه نیازمند Deadline و Cleanup هست.

**Example** در Gateway WebSocket برای هر Socket یک Listener روی bus ثبت می‌کنم و هنگام Disconnect پاکش می‌کنم. تعداد listenerCount را بعد از تعداد ثابتی Connect/Disconnect و Heap Snapshotها رو بررسی می‌کنم. MaxListenersExceededWarning علامت احتمالی Retention هست و افزایش setMaxListeners مشکل اصلی رو رفع نمی‌کنه.

```ts
const listener = (data: Update) => processUpdate(data);
emitter.on("updated", listener);
try {
  await doWork();
} finally {
  emitter.off("updated", listener);
}
```

**Follow-up** Closure، Strong Reference، Retaining Path، onModuleDestroy، once، --trace-warnings و Timer Cleanup.

## Architecture and Distributed Systems

### 1959. How would you choose a modular monolith for a small NestJS product with coupled domains?

برای محصول NestJS با تیم کوچک و Domainهای وابسته، Modular Monolith یا Microservices را چطور انتخاب می‌کنید؟

در این شرایط معمولاً Modular Monolith نقطه شروع منطقیه چون تیم با یک Deployment و زیرساخت کمتر می‌تونه روی Domain و Product تمرکز کنه. Microservices امکان Scale و Release مستقل رو می‌دن، اما هزینه Network Failure، Observability، Distributed Consistency و عملیات سرویس‌ها رو به تیم تحمیل می‌کنن. Monolith رو با Moduleهای Cohesive، Public Contract کوچک، مالکیت داده و جهت وابستگی صریح طراحی می‌کنم. اگر Boundary هنوز مشخص نیست، جدا کردن زودهنگام سرویس می‌تونه Distributed Monolith بسازه. تصمیم استخراج سرویس رو براساس نیاز واقعی Scale، Deployment یا Isolation و توان تیم می‌گیرم.

**Example** OrdersModule، PaymentsModule و InventoryModule در یک NestJS App هستن. Orders فقط Contract رزرو موجودی و ثبت پرداخت رو مصرف می‌کنه و به Repository داخلی Inventory دست نمی‌زنه. CheckoutUseCase هماهنگی جریان رو انجام می‌ده. اگر گزارش‌گیری Workload مستقل سنگینی پیدا کرد، اون بخش رو با Contract و مالکیت مشخص جدا می‌کنم.

**Follow-up** DDD Bounded Context، Module imports/exports، Distributed Monolith، ADR، Strangler Pattern و Failure Isolation.

### 1960. How would you implement reliable asynchronous communication using NestJS and RabbitMQ?

برای ارتباط قابل‌اطمینان بین دو سرویس NestJS چرا از RabbitMQ استفاده می‌کنید و تفاوت آن با EventEmitter چیست؟

EventEmitter داخل همون Process برای اعلان Event به Listenerهای ثبت‌شده مناسبه و Delivery پایدار بعد از Restart فراهم نمی‌کنه. RabbitMQ پیام‌ها رو بین Processها و سرویس‌ها Route و Buffer می‌کنه و با تنظیمات مناسب می‌تونه Redelivery و Durability فراهم کنه. در Production از Durable Queue و Persistent Message، Publisher Confirm و کنترل پیام Unroutable استفاده می‌کنم. برای Consumer noAck:false، Prefetch متناسب، ACK بعد از Commit، Retry محدود و DLQ تعریف می‌کنم. Publisher Confirm یعنی Broker پیام رو طبق قرارداد پذیرفته، نه اینکه پردازش Business Logic Consumer تمام شده. Outbox و Idempotent Consumer مرز DB و Messaging رو هماهنگ می‌کنن.

**Example** OrderService پس از Commit رویداد OrderCreated رو از Outbox به RabbitMQ منتشر می‌کنه. InvoiceWorker حتی بعد از تمام شدن HTTP Request اون رو دریافت می‌کنه. اگر Worker قبل ACK از کار افتاد، پیام ممکنه دوباره تحویل داده بشه و اثر تجاری با messageId یکتا کنترل می‌شه.

```text
Order DB transaction → Outbox → Producer / Publisher Confirm
 → Exchange → Durable Queue → Consumer DB transaction → ACK
```

**Follow-up** @EventPattern، ClientProxy.emit، Quorum Queue، Publisher Confirm، noAck، prefetchCount، DLX/DLQ و Idempotency.

### 1961. How would you design JWT authentication and authorization in a NestJS API?

در NestJS امضای JWT چه چیزی را تضمین می‌کند، Payload رمزنگاری شده است و Refresh Token و Authorization چگونه مدیریت می‌شوند؟

JWT امضاشده معمولاً به شکل JWS شامل Header، Payload و Signature هست. اگر Algorithm و Key معتبر باشن، Signature به بررسی Integrity و Authenticity محتوای امضاشده کمک می‌کنه. Payload Base64URL فقط Encoding و قابل خوندنه؛ برای Confidentiality باید از راهکار جدا مثل JWE استفاده کرد و Secret غیرضروری داخل Token نمی‌ذارم. AuthGuard باید Allowlist الگوریتم، Signature، exp، nbf، iss، aud و نوع Token رو طبق قرارداد بررسی کنه. Authentication هویت رو مشخص می‌کنه و Authorization مجوز Action/Resource رو بررسی می‌کنه. Access Token معمولاً کوتاه‌عمره و Refresh Token می‌تونه opaque باشه؛ Rotation، Reuse Detection یا روش Sender-constrained و Revocation مناسب مهمن.

**Example** JwtAuthGuard هویت معتبر رو در request.user قرار می‌ده و Policy جدا بررسی می‌کنه آیا کاربر اجازه حذف سند Tenant خودش رو داره. Credential نامعتبر 401 و Identity فاقد مجوز معمولاً 403 می‌گیره. Refresh Endpoint توکن قبلی رو اتمیک Consume می‌کنه و Token جدید صادر می‌کنه.

```ts
@UseGuards(JwtAuthGuard, DocumentPolicyGuard)
@Delete(':id')
remove(@Param('id') id: string, @CurrentUser() user: Principal) {
  return this.documents.removeForPrincipal(id, user);
}
```

**Follow-up** JWS vs JWE، HS256/RS256، JWKS، Refresh Rotation، 401/403، Cookie/CSRF و Token Revocation.

## Performance and Production

### 1962. How would you investigate intermittent API timeouts with growing Pod memory and low CPU?

در Production یک NestJS API گاهی Timeout می‌دهد، CPU پایین است اما Memory Pod به‌مرور رشد می‌کند. چگونه Root Cause را پیدا می‌کنید؟

ابتدا Impact حادثه رو با p95/p99، Error Rate، RPS، Endpoint/Podهای متأثر و زمان Deploy مشخص می‌کنم و در صورت نیاز Mitigation کنترل‌شده مثل Rollback یا Load Shedding انجام می‌دم. بعد heapUsed بعد از GC، RSS، external و arrayBuffers را با Memory Container و OOMKilled مقایسه می‌کنم تا Retention JS رو از Buffer/Native Allocation و Fragmentation جدا کنم. CPU پایین می‌تونه به معنی انتظار I/O باشه، پس در Trace، DB Pool Wait، Lock، Slow Query، HTTP Timeout، In-flight Request، Retry، Queue Lag، Event Loop Delay و GC Pause رو بررسی می‌کنم. در Replica ایزوله با فضای کافی Heap Snapshot یا Allocation Profile می‌گیرم و Retaining Path رو دنبال می‌کنم. Fix رو با Soak Test و Workload یکسان و معیار پایداری Memory و Latency تأیید می‌کنم.

**Example** اگر heapUsed بعد GC ثابت بمونه ولی external و RSS همراه دانلودهای کند رشد کنن، مسیر Buffer/Stream و Backpressure رو بررسی می‌کنم. اگر Pool Wait بالا باشه، شاید Transaction باز یا Connection Leak باعث انباشته شدن Promiseهای در انتظار شده باشه. افزایش Memory Limit فقط موقتاً Impact رو کم می‌کنه؛ بعد Fix، Alert و Regression Test تعریف می‌کنم.

```js
const { rss, heapUsed, heapTotal, external, arrayBuffers } =
  process.memoryUsage();
console.log({ rss, heapUsed, heapTotal, external, arrayBuffers });
```

**Follow-up** Incident Triage، Retained Size، Heap Snapshot Overhead، Pool Exhaustion، Event Loop Utilization، Soak Test و Postmortem.

### 1963. How would you implement observability for NestJS microservices in production?

برای Observability سامانه Microservice با NestJS در Production چه Logging، Metrics و Distributed Tracing طراحی می‌کنید؟

سه Signal رو با Context مشترک طراحی می‌کنم. Logging ساختاریافته JSON مثل Pino با service، environment، requestId، traceId و errorCode برای جزئیات واقعه مناسبه؛ داده حساس رو Redact می‌کنم. Metrics با Prometheus و Grafana نرخ Request، Error و Duration بر اساس RED و همچنین CPU، RSS، Event Loop، Pool Wait و Queue Lag رو می‌سنجه. Distributed Trace با OpenTelemetry و Collector مثل Tempo/Jaeger مسیر HTTP، Query و Broker رو نشان می‌ده و Trace Context در Header یا Metadata پیام منتقل می‌شه. برای عملیات async بسته به رابطه واقعی از Parent/Child یا Span Link استفاده می‌کنم. SLI/SLO، Alert قابل اقدام، Sampling و Runbook هم بخشی از طراحی هستن.

**Example** وقتی Checkout کند شده، با p99 Endpoint مشکل رو پیدا می‌کنم و Trace نشون می‌ده Query فقط ۳۰ms بوده ولی Pool Wait ۷۰۰ms. traceId همون Request در Log برای دیدن Error Code استفاده می‌شه. userId و requestId رو Label Prometheus نمی‌کنم چون Cardinality رو بالا می‌برن.

```text
HTTP trace → Orders Service → DB pool wait → SQL span
                           → RabbitMQ publish → Consumer span / link
```

**Follow-up** RED/USE، W3C Trace Context، OpenTelemetry، Pino، Prometheus Histogram، High Cardinality، Error Budget و Sampling.

### 1660. How would you apply Dependency Inversion in a NestJS module?

چطور Dependency Inversion را در Module نست رعایت کنیم؟

در DIP منطق High-level باید به Abstraction وابسته باشه و Infrastructure یک Implementation برای اون قرارداد ارائه بده. DI Container ارتباط Token و Concrete Provider رو در Composition Root برقرار می‌کنه. در TypeScript، Interface در Runtime حذف می‌شه، پس Nest برای resolve کردن Dependency به Token قابل اشاره مثل Symbol یا Abstract Class نیاز داره. این ساختار تغییر Gateway، کاهش Coupling و Testability رو بهتر مدیریت می‌کنه. Abstraction رو برای مرز واقعی تغییر تعریف می‌کنم؛ ساخت Interface برای هر کلاس ساده ممکنه فقط پیچیدگی اضافه کنه. برای Adapterها Contract Test و Integration Test هم لازم دارم تا جایگزینی Implementation رفتار تجاری رو بی‌صدا عوض نکنه.

**Example** یک Interface به نام PaymentGateway و Token برابر PAYMENT_GATEWAY تعریف می‌کنم. CheckoutService از @Inject(PAYMENT_GATEWAY) استفاده می‌کنه و PaymentsModule Implementation بانک واقعی یا Fake تست رو ثبت می‌کنه.

```ts
export const PAYMENT_GATEWAY = Symbol("PAYMENT_GATEWAY");
export interface PaymentGateway {
  pay(amount: number): Promise<string>;
}
@Injectable()
class CheckoutService {
  constructor(
    @Inject(PAYMENT_GATEWAY)
    private gateway: PaymentGateway,
  ) {}
}
// Module: providers: [{ provide: PAYMENT_GATEWAY, useClass: MellatGateway }]
```

**Follow-up** فرق DI و DIP، Interface در Runtime، Provider Token و Hexagonal Architecture.

### 1964. How would you implement an idempotent RabbitMQ consumer after a database commit in NestJS?

در NestJS RabbitMQ اگر Consumer بعد از Commit و قبل از ACK متوقف شود، چگونه جلوی اجرای تکراری عملیات را می‌گیرید؟

در At-least-once Delivery ممکنه Business Transaction Commit شده باشه ولی Broker ACK نگرفته باشه و Message رو دوباره تحویل بده. Idempotent Consumer رو با الگوی Inbox یا Processed Messages پیاده می‌کنم. برای ترکیب consumer_name و message_id یک Unique Constraint دارم. در همان DB Transaction ابتدا تلاش می‌کنم با INSERT ON CONFLICT DO NOTHING RETURNING شناسه پیام رو ثبت کنم؛ اگر جدید بود Business Logic اجرا می‌شه و اگر تکراری بود عملیات اصلی تکرار نمی‌شه. بعد از Commit موفق ACK می‌دم. اگر Transaction Rollback شد طبق نوع Failure، Retry محدود یا DLQ طراحی می‌کنم. برای اثر خارجی مثل Charge، DB Transaction به‌تنهایی کافی نیست و Outbox یا Idempotency Provider و Reconciliation لازمن.

**Example** InvoiceConsumer پس از ثبت فاکتور Crash می‌کنه. تحویل مجدد پیام با همون messageId به رکورد Inbox برخورد می‌کنه، Transaction بدون ساخت فاکتور جدید Commit و پیام ACK می‌شه. Retention جدول Dedup باید با حداکثر Replay/Redelivery سازگار باشه.

```ts
// processed_messages: PRIMARY KEY (consumer_name, message_id)
await dataSource.transaction(async (manager) => {
  const inserted = await manager.query(
    `INSERT INTO processed_messages(consumer_name, message_id)
     VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING message_id`,
    ["invoice-consumer", event.id],
  );
  if (inserted.length) await createInvoice(manager, event);
});
context.getChannelRef().ack(context.getMessage());
```

**Follow-up** Manual ACK، Unique Constraint، At-least-once، Inbox/Outbox، Redelivery، Poison Message، Retry Budget و DLQ.

### 1965. How would you optimize a slow tenant document list endpoint in NestJS?

Endpoint لیست اسناد در NestJS با دیتابیس بزرگ کند شده. چطور Query، Index، Pagination و Serialization را بهینه می‌کنید؟

اول Latency رو به DB Pool Wait، Query Execution، Network، ORM Hydration و Serialization تفکیک می‌کنم. SQL واقعی و Parameterها رو با EXPLAIN ANALYZE/BUFFERS در محیط امن بررسی می‌کنم تا N+1، Scan غیرضروری، Sort یا برآورد اشتباه مشخص بشه. Index رو مطابق WHERE و ORDER BY می‌سازم. در لیست بزرگ Page Size سقف داره و برای صفحات عمیق از Keyset Pagination با ترتیب قطعی و DTO Projection استفاده می‌کنم. بعد Query Count، تعداد Row، p95/p99، Payload و DB Load رو دوباره می‌سنجم. Cache Tenant-aware یا Replica رو فقط بر اساس Freshness و Bottleneck واقعی بررسی می‌کنم.

**Example** لیست آخرین اسناد یک Tenant روی created_at و id نزولی مرتب می‌شه. Cursor شامل هر دو مقدار هست و tenantId از Context معتبر گرفته می‌شه. فیلدهای Blob/Text سنگین برای لیست Load نمی‌شن و شمارش دقیق همه رکوردها فقط در صورت نیاز انجام می‌شه.

```sql
CREATE INDEX idx_documents_tenant_date_id
ON documents (tenant_id, created_at DESC, id DESC);
SELECT id, title, created_at FROM documents
WHERE tenant_id = $1 AND (created_at, id) < ($2, $3)
ORDER BY created_at DESC, id DESC LIMIT $4;
```

**Follow-up** Composite Index، Cursor Validation، Keyset vs OFFSET، N+1، Read Replica Lag، Tenant-aware Cache و Query Projection؛ صفحه اول شرط Cursor نداره.

### 1966. How do you prevent cross-tenant data leakage in a NestJS multi-tenant application?

در یک سامانه Multi-tenant با NestJS چطور Tenant Isolation را در دیتابیس، Cache و Jobها تضمین می‌کنید؟

Tenant از Session یا Token معتبر و Membership فعلی تعیین می‌شه؛ header یا URL فقط می‌تونه انتخاب Tenant باشه و باید Authorization بشه. Context رو صریح یا با AsyncLocalStorage منتقل می‌کنم و تمام SELECT/UPDATE/DELETE/INSERTهای Tenant-owned و Policy سطح Resource باید اون رو رعایت کنن. برای Shared Schema در PostgreSQL، RLS با USING و WITH CHECK لایه دفاعی اضافه می‌ده؛ Role اجرایی نباید Owner، Superuser یا BYPASSRLS باشه و Tenant Context به شکل Transaction-local روی همون Connection تنظیم می‌شه. Unique/FKهای Tenant-aware، Cache Key، Queue Payload، Storage و Search هم باید Scope داشته باشن. نبود Context باید Fail-closed باشه.

**Example** سند با id و tenantId معتبر Query می‌شه و Policy دسترسی کاربر هم جدا بررسی می‌شه. Cache از کلید tenant:{tenantId}:document:{id} استفاده می‌کنه. با دو Tenant در E2E سناریوهای Read، Write، List، Export و Job رو بررسی می‌کنم تا کاربر Tenant A نتونه به سند B دسترسی پیدا کنه.

```sql
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_scope ON documents
USING (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid)
WITH CHECK (tenant_id = NULLIF(current_setting('app.tenant_id', true), '')::uuid);
-- In the same application transaction and connection:
-- SELECT set_config('app.tenant_id', $1, true);
```

**Follow-up** BOLA/IDOR، Row-Level Security، FORCE RLS، Membership، AsyncLocalStorage، Shared DB/Schema/DB-per-Tenant و Cross-tenant Test.

### 1967. How do you manage configuration and secrets in a production NestJS project?

در پروژه NestJS چگونه Database URL، JWT Secret، Timeout و تنظیمات Environment را مدیریت می‌کنید؟

Configuration رو از کد جدا و با ConfigModule/ConfigService به‌صورت مرکزی، Typed و Validateشده در اختیار Providerها می‌ذارم. مقادیر ضروری در Startup بررسی می‌شن تا برنامه با Config ناقص Ready نشه. با Joi یا Validator مناسب، Type، Range و قرارداد Environment رو کنترل می‌کنم؛ Custom Configuration Factory هم Validation خودش رو می‌خواد. برای Local از .env خارج Git و .env.example بدون Secret، و در Production از Secret Manager یا Kubernetes Secret همراه RBAC و Encryption at Rest مناسب استفاده می‌کنم. Secretها در Log/Health/Exception ظاهر نمی‌شن. Rotation، Reload/Rollout، Credentialهای مجزا هر Environment و Timeout Budget سراسری رو طراحی می‌کنم.

**Example** ConfigModule قبل از Bootstrap چک می‌کنه DATABASE_URL معتبر و HTTP_TIMEOUT_MS عدد مثبت در Range مجازه. TypeOrmModule.forRootAsync و useFactory از ConfigService استفاده می‌کنن. JWT متقارن نیاز به Key تصادفی متناسب با Algorithm داره و بررسی طول تنها sanity check هست؛ در مدل نامتقارن Private/Public Key یا JWKS جدا مدیریت می‌شه.

```ts
ConfigModule.forRoot({
  isGlobal: true,
  validationSchema: Joi.object({
    NODE_ENV: Joi.string()
      .valid("development", "test", "production")
      .required(),
    DATABASE_URL: Joi.string()
      .uri({ scheme: ["postgres", "postgresql"] })
      .required(),
    JWT_SECRET: Joi.string().min(32).required(),
    HTTP_TIMEOUT_MS: Joi.number().integer().positive().max(60000).default(5000),
  }),
});
```

**Follow-up** ConfigService.getOrThrow، forRootAsync، registerAs، Secret Rotation، Vault، ConfigMap، Fail-fast و Timeout Budget.

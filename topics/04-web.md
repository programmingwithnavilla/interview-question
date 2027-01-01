# Web Services and WebSockets

## 051. When should you use WebSocket, HTTP, SSE or long polling? ★

WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

> برای ثبت سفارش یک درخواست HTTP کافیه. اگر فقط درصد پیشرفت رو از سرور می‌خوام SSE ساده است. برای چت که هر دو طرف مرتب پیام می‌فرستند WebSocket می‌خوام. در Long Polling سرور درخواست رو تا رسیدن خبر یا اتمام مهلت باز نگه می‌دارد و کلاینت دوباره درخواست می‌زند.

برای چت و تایپ زنده WebSocket، برای درصد پیشرفت خروجی اکسل SSE و برای ثبت درخواست ساخت خروجی POST مناسبه. در SSE با شناسهٔ رخداد و نگهداری تاریخچه می‌شه بعد از قطع از Last-Event-ID ادامه داد.

**Follow-up questions** #468 Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟ · #057 تفاوت socket و WebSocket و Socket.IO چیست؟

**کلیدواژه‌ها** وب سوکت وبسوکت socket web service وب سرویس polling server sent events

## 052. How do you scale Socket.IO across multiple pods? ★

چطور Socket.IO را روی چند Pod اجرا کنیم؟

> در Socket.IO هر Pod فقط Connectionهای محلی خودش رو در اختیار داره. برای اینکه Broadcast یا Room Event به Clientهای متصل به سایر Podها هم برسه، از Adapter مشترک مثل Redis Adapter استفاده می‌کنم. اگر HTTP Long-polling فعاله، Sticky Session هم برای مسیریابی درخواست‌های یک Session به نمونه درست لازمه.

**Example** اگر کاربر A روی Pod اول و کاربر B روی Pod دوم متصل باشه، بدون Adapter پیام Room ممکنه فقط به A برسه. Redis Adapter انتشار بین نمونه‌ها رو هماهنگ می‌کنه. برای پیام‌های از دست‌رفته در زمان قطع اتصال، پیام رو در دیتابیس ذخیره می‌کنم.

**Follow-up** WebSocket-only transport، Redis Adapter، Sticky Session، Reconnect و Delivery Guarantee.

**کلیدواژه‌ها** سوکت چند پاد sticky session redis adapter scale websocket روم broadcast

## 053. How does an idempotency key prevent a duplicate charge after a timeout? ★

پرداخت انجام شده ولی پاسخ POST گم شده، چطور جلوی برداشت دوم را می‌گیرید؟

> Idempotency Key برای عملیات اثرگذار مثل پرداخت به ما اجازه می‌ده Retryهای مربوط به یک Intent رو با هم مرتبط کنیم. سرور ترکیب کاربر و کلید رو با Payload معتبر و نتیجه ماندگار نگه می‌داره. اگر Request قبلی موفق شده باشه، تلاش دوباره نتیجه همون عملیات رو می‌گیره. اگر نتیجه هنوز نامعلومه، اول با مرجع قبلی وضعیت رو تطبیق می‌دیم.

**Example** Client برای پرداخت سفارش ۴۲ یک Idempotency-Key تولید می‌کنه. اگه بعد از Commit پرداخت Response گم شد، دوباره با همون Key درخواست می‌فرسته و نباید برداشت دوم ایجاد بشه.

```http
POST /payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: invoice-82-attempt-1

{"invoiceId":82,"amount":45000,"currency":"IRR"}
```

**Follow-up** Unique Constraint، Race Condition، TTL رکورد Idempotency و Payload Conflict.

**کلیدواژه‌ها** idempotency key retry timeout Shopify Stripe پرداخت تکراری وب سرویس

## 054. REST, GraphQL, gRPC or SOAP for an order service? ★

برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟

> برای API عمومی سفارش معمولاً REST کافیه. اگر کلاینت‌ها ترکیب‌های متفاوتی از اطلاعات می‌خواهند GraphQL رو بررسی می‌کنم. بین دو سرویس داخلی با قرارداد مشخص و نیاز به streaming، gRPC مناسبه. برای اتصال به بانکی که WSDL داده، از SOAP استفاده می‌کنم.

برای صفحهٔ موبایل با سفارش و آدرس و اقلام، GraphQL تعداد رفت‌وبرگشت رو کم می‌کنه اما هزینهٔ resolver و N+1 رو باید محدود کرد. برای بانک دارای WSDL همان SOAP و برای ارتباط داخلی پرتعداد gRPC رو با تست تأخیر ارزیابی می‌کنم.

**Follow-up questions** #064 چرا REST را stateless می‌نامند؟ · #402 Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟

**کلیدواژه‌ها** restful rest api rpc پروتوباف protobuf soap graphql انواع وب سرویس

## 055. How would you design an API for a two-minute report job? ★

یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

> لازم نیست اتصال کاربر رو دو دقیقه باز نگه دارم. درخواست رو ثبت می‌کنم و با 202 و آدرس پیگیری برمی‌گردانم. یک worker گزارش رو می‌سازد. کاربر با GET همان آدرس می‌بیند گزارش در صف است، تمام شده یا خطا خورده.

اگر پس از ثبت کار صف قطع شود، Outbox یا اسکن کارهای pending لازم است. با همان کلید درخواست job تکراری نمی‌سازم. مالکیت گزارش در هر GET کنترل و لینک دانلود زمان‌دار می‌شه.

```http
HTTP/1.1 202 Accepted
Location: /jobs/42
Retry-After: 5
Content-Type: application/json

{"id":42,"status":"queued"}
```

**Follow-up questions** #063 چگونه API را بدون شکستن کلاینت قدیمی تغییر می‌دهید؟ · #483 چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

**کلیدواژه‌ها** async api 202 accepted job status location polling webhook غیر همزمان

## 056. How do you process payment webhooks reliably? ★

چطور Webhook درگاه را مطمئن دریافت می‌کنید؟

> ابتدا اصالت پیام رو طبق مستند درگاه بررسی می‌کنم. شناسهٔ رویداد رو یکتا ذخیره می‌کنم و بعد پاسخ موفق می‌دم. قبل از تغییر وضعیت سفارش، مبلغ، مرجع و نتیجه رو با بانک تطبیق می‌دم. رسیدن دوبارهٔ همان پیام نباید باعث دو بار ارسال کالا شود.

اگر paid دوبار و pending دیرتر رسید، سفارش نباید دوبار ارسال شود یا به عقب برگردد. با جدول گذار وضعیت و Unique Constraint اثر این رو کنترل می‌کنم. در صورت شکست ذخیره‌سازی، موفقیت کاذب نمی‌دم.

**Follow-up questions** #055 یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید. · #062 صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟

**کلیدواژه‌ها** وب هوک callback payment signature replay verify دوبار

## 057. What is the difference between a socket, WebSocket and Socket.IO?

تفاوت socket و WebSocket و Socket.IO چیست؟

> سوکت نقطهٔ ارتباط برنامه با شبکه است. WebSocket پروتکل تبادل دوطرفهٔ پیام روی یک اتصال ماندگار است. Socket.IO روی این ارتباط امکاناتی مثل room، رویداد و اتصال مجدد می‌ده و پروتکل خودش رو دارد. برای همین کلاینت خام WebSocket مستقیماً با آن کار نمی‌کنه.

کلاینت خام WebSocket مستقیماً با سرور Socket.IO سازگار نیست. در اتصال کلاسیک HTTP/1.1، WebSocket با درخواست Upgrade و پاسخ 101 شروع می‌شه.

**Follow-up questions** #052 چطور Socket.IO را روی چند Pod اجرا کنیم؟ · #051 WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

**کلیدواژه‌ها** tcp udp websocket handshake upgrade پروتکل سوکت

## 058. How do you recover missed chat messages after reconnecting?

چگونه بعد از قطع چت پیام جاافتاده را برگردانیم؟

> کلاینت آخرین شماره‌ای رو که تا آنجا همهٔ پیام‌ها رو دارد نگه می‌دارد. مثلاً اگر ۴۱ و بعد ۴۳ رو گرفت، هنوز ۴۱ رو اعلام می‌کنه. بعد از اتصال مجدد پیام‌های جاافتاده رو از تاریخچه می‌خوانیم و با شناسهٔ پیام تکراری‌ها رو کنار می‌گذاریم.

اگر ۴۱ و بعد ۴۳ رسید، cursor باید ۴۱ بماند تا ۴۲ بازیابی شود. پیام زنده و تاریخی رو با همان شناسه ادغام می‌کنم. ACK دریافت با خواندن توسط انسان فرق دارد.

**Follow-up questions** #474 چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟ · #057 تفاوت socket و WebSocket و Socket.IO چیست؟

**کلیدواژه‌ها** reconnect offline message delivery ack cursor chat socket چت

## 059. Which HTTP methods are idempotent?

GET و POST و PUT و PATCH و DELETE کدام idempotent هستند؟

> معیار idempotent بودن اثر نهایی چند درخواست یکسان است. GET و PUT و DELETE این ویژگی رو طبق معنای HTTP دارند. POST و PATCH الزاماً ندارند. مثلاً «تعداد رو ۳ کن» با تکرار تغییری نمی‌کنه ولی «۳ تا اضافه کن» هر بار نتیجه رو عوض می‌کنه.

تنظیم تعداد به ۳ می‌تونه PATCH تکرارپذیر باشه، افزودن ۳ نیست. اولین DELETE ممکنه 204 و دومی 404 بدهد اما وضعیت نهایی یکی است.

**Follow-up questions** #054 برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟ · #064 چرا REST را stateless می‌نامند؟

**کلیدواژه‌ها** safe method افعال متد http تفاوت پوت پچ

## 060. When should an API return 400, 401, 403, 409, 422 or 429?

چه زمانی 400 یا 401 یا 403 یا 409 یا 422 یا 429 برگردانیم؟

> اگر JSON خراب باشه 400، اگر هویت معتبر نباشه 401 و اگر کاربر شناخته‌شده مجوز نداشته باشه 403 می‌دم. تداخل با وضعیت فعلی مثل ایمیل تکراری 409 است. برای ورودی قابل خواندن با معنای نامعتبر 422 و برای عبور از سقف درخواست 429 مناسبه.

مثال ثبت کاربر با ایمیل تکراری 409 است. خرابی داخلی 500، پاسخ نامعتبر upstream در gateway کد 502، عدم آمادگی موقت 503 و timeout در gateway کد 504 می‌ده.

**Follow-up questions** #438 کدام خطاهای API قابل Retry هستند؟ · #439 هدر Retry-After چه محتوایی داشته باشد؟

**کلیدواژه‌ها** status code http کد خطا 404 500 502 503 504

## 061. How do ETags and If-Match prevent lost updates?

چطور از بازنویسی تغییر همکار در API جلوگیری می‌کنید؟

> نسخهٔ فعلی رو به شکل ETag به کاربر می‌دم. برای ذخیره باید همان نسخه رو در If-Match بفرستد. اگر نفر دیگری در این فاصله رکورد رو عوض کرده باشه، شرط به‌روزرسانی برقرار نمی‌شه و با 412 از بازنویسی تغییر او جلوگیری می‌کنم.

دو کاربر نسخهٔ ۵ رو دارند. نفر اول نسخهٔ ۶ می‌سازد، نفر دوم باید نسخهٔ جدید رو بخواند و ادغام کند. If-None-Match در GET برای معتبرسازی cache و پاسخ 304 کاربرد دارد.

**Follow-up questions** #413 If-None-Match چطور مصرف پهنای باند را کم می‌کند؟ · #408 تفاوت Accept و Content-Type چیست؟

**کلیدواژه‌ها** ETag If-Match precondition 412 optimistic concurrency conditional request

## 062. How do you paginate a changing list of orders?

صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟

> برای صفحهٔ بعد، زمان و شناسهٔ آخرین سفارش صفحهٔ قبل رو به عنوان cursor نگه می‌دارم و ادامه رو از روی همین دو مقدار می‌خوانم. شناسه برای وقتی است که چند سفارش زمان یکسان دارند. در صفحه‌های عمیق دیگر لازم نیست مثل OFFSET هزاران ردیف اول رو رد کنیم.

اگر سه سفارش زمان یکسان دارند، زمان تنها باعث حذف نتیجه می‌شه. cursor باید به فیلتر و tenant محدود باشه. برای snapshot دقیق با ویرایش هم‌زمان به نسخهٔ ثابت داده نیاز است.

```sql
SELECT id,created_at FROM orders
WHERE customer_id=$1 AND (created_at,id)<($2,$3)
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**Follow-up questions** #056 چطور Webhook درگاه را مطمئن دریافت می‌کنید؟ · #055 یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

**کلیدواژه‌ها** pagination cursor offset limit keyset صفحه بندی

## 063. How do you evolve an API without breaking older clients?

چگونه API را بدون شکستن کلاینت قدیمی تغییر می‌دهید؟

> اول فیلد تازه رو کنار فیلد قبلی می‌دم. وقتی با آمار مصرف مطمئن شدم کلاینت‌های قدیمی مهاجرت کرده‌اند، قبلی رو حذف می‌کنم. اگر این دو قرارداد هم‌زمان قابل پشتیبانی نباشن مسیر نسخه‌دار می‌دم. تغییر Compatibility را با Contract Test و پایش استفاده از Version قدیمی می‌سنجم؛ افزودن Field اختیاری معمولاً امن‌تر از تغییر معنی یا حذف است. Deprecation Deadline و Rollback را مشخص می‌کنم.

**Example** اگر price عددی به money شامل واحد پول تبدیل شود، ابتدا هر دو رو می‌دم. با متریک نسخه و مهاجرت کلاینت موبایل دربارهٔ حذف نسخهٔ قبلی تصمیم می‌گیرم.

**Follow-up questions** #055 یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید. · #483 چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

**کلیدواژه‌ها** api versioning openapi contract backward compatibility deprecation

## 064. What makes a REST API stateless?

چرا REST را stateless می‌نامند؟

> قرار نیست سرور یادش بماند کاربر در درخواست قبلی تا کجای فهرست رفته بود. درخواست بعدی باید اطلاعات لازم، مثلاً cursor، رو همراه داشته باشه تا هر نمونه‌ای بتواند پاسخ بدهد. خود سفارش‌ها همچنان در دیتابیس ذخیره می‌شن.

به‌جای فرمان «بعدی» روی موقعیت ذخیره‌شده در حافظهٔ یک Pod، GET رو با cursor مشخص می‌فرستم. این کار توزیع بار بین نمونه‌ها رو ساده می‌کنه.

**Follow-up questions** #054 برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟ · #402 Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟

**کلیدواژه‌ها** representational state transfer resource uniform interface restful بی حالت

## 402. REST resource design — How should a create endpoint respond?

**Scenario** در فروشگاه، کاربر سفارش می‌سازد، کالا اضافه می‌کنه و درخواست لغو می‌ده.

Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟

> وقتی درخواست POST با موفقیت منبع جدیدی ایجاد می‌کنه، معمولاً HTTP 201 Created برمی‌گردونم و URI منبع رو در هدر Location قرار می‌دم. می‌تونم نمایش منبع ایجادشده، شناسه و فیلدهای لازم رو هم در Response Body ارائه کنم تا Client مجبور به GET دوباره نباشه. اگر عملیات فقط پذیرفته شده و هنوز به‌صورت Async تکمیل نشده، 202 Accepted با آدرس پیگیری Job مناسبه. Validation Error رو با 400 یا 422 و تعارض واقعی مثل شناسه تکراری رو با 409 مطابق قرارداد API مشخص می‌کنم. برای عملیات ایجاد حساس به Retry، Idempotency Key و Unique Constraint رو بررسی می‌کنم تا قطع ارتباط بعد از ثبت موفق باعث ایجاد دو منبع نشه.

**Example** در POST /orders بعد از Commit موفق، 201 همراه Location: /orders/42 و اطلاعات سفارش 42 برمی‌گردونم. اگر سفارش هنوز در صف بررسیه، 202 همراه شناسه وضعیت پردازش می‌دم.

**Follow-up questions** #403 چه زمانی Client باید URI منبع را تعیین کند؟ · #404 لغو سفارش را چطور در API مدل کنیم؟

## 403. REST resource design — When should a client choose the URI?

چه زمانی Client باید URI منبع را تعیین کند؟

> اگر شناسه از قبل مشخص و جایگزینی کامل مجاز است PUT روی همان مسیر مناسبه. PUT به URI معین معمولاً ایجاد یا جایگزینی Representation کامل با معنای Idempotent است. برای ایجاد فقط در نبود منبع If-None-Match:* و برای Update مشروط If-Match استفاده می‌کنم.

**Example** PUT /documents/client-id-42 با شناسه ثابت، Retry همان URI را ممکن می‌کند.

**Follow-up questions** #402 Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟ · #404 لغو سفارش را چطور در API مدل کنیم؟

## 404. REST resource design — How do you represent cancellation?

لغو سفارش را چطور در API مدل کنیم؟

> برای لغو دارای دلیل و سابقه، منبع cancellation زیر سفارش می‌سازم. لغو یک Transition دامنه است و ممکن است محدودیت وضعیت، دلیل، مجوز و Idempotency داشته باشد. آن را همراه تاریخچه و پاسخ Conflict برای وضعیت غیرقابل لغو مدل می‌کنم.

**Example** POST /orders/42/cancellations دلیل لغو را ثبت و وضعیت سفارش را تغییر می‌دهد.

**Follow-up questions** #403 چه زمانی Client باید URI منبع را تعیین کند؟ · #405 کد HTTP 204 چه زمانی مناسب است؟

## 405. REST resource design — When is 204 useful?

کد HTTP 204 چه زمانی مناسب است؟

> وقتی عملیات کامل شده و بدنهٔ پاسخ لازم نیست. همراه آن JSON نمی‌فرستم. 204 No Content یعنی عملیات موفق است و Response Body و Trailer ندارد. Headerهای مجاز مثل ETag می‌توانند وضعیت تازه را اعلام کنند؛ برای نتیجه پردازش‌نشده 202 مناسب است.

**Example** پس از DELETE موفق رکورد، 204 بدون JSON برمی‌گردانم.

**Follow-up questions** #404 لغو سفارش را چطور در API مدل کنیم؟ · #406 آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟

## 406. REST resource design — Should GET update business state?

آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟

> GET از نظر HTTP یک Safe Method است، یعنی معنای درخواست فقط خواندن Representation منبع است و Client قصد تغییر وضعیت کسب‌وکار رو نداره. مرورگر، Cache، Crawler و Proxy ممکنه GET رو Prefetch یا چند بار اجرا کنن، پس خرید، حذف یا تأیید سفارش نباید با GET انجام بشه. عملیات جانبی فنی مثل Access Log قابل قبوله تا زمانی که رفتار مورد انتظار منبع رو تغییر نده. برای تغییر از POST، PUT، PATCH یا DELETE بر اساس نوع عملیات و قرارداد Idempotency استفاده می‌کنم. Authorization و Cache Policy برای GET هم لازم‌اند، به‌خصوص وقتی پاسخ شامل اطلاعات خصوصی کاربره.

**Example** GET /orders/42 فقط اطلاعات سفارش رو می‌ده. برای لغو سفارش از POST /orders/42/cancel همراه احراز مجوز و کنترل وضعیت سفارش استفاده می‌کنم.

**Follow-up questions** #405 کد HTTP 204 چه زمانی مناسب است؟ · #407 چه زمانی Nested URL به طراحی REST کمک می‌کند؟

## 407. REST resource design — When does a nested URL help?

چه زمانی Nested URL به طراحی REST کمک می‌کند؟

> وقتی هویت فرزند وابسته به والد است، مسیر orders/42/items/3 مالکیت منطقی رو روشن می‌کنه. مسیر Nested مالکیت منطقی فرزند را بیان می‌کند ولی Authorization باید بر اساس Parent/Child واقعی هم بررسی شود. از تودرتویی زیاد و مسیر مستقل غیرضروری پرهیز می‌کنم.

**Example** GET /orders/42/items/3 فقط در صورت تعلق Item 3 به Order 42 مجاز است.

**Follow-up questions** #406 آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟ · #405 کد HTTP 204 چه زمانی مناسب است؟

## 408. HTTP representation — Accept or Content-Type?

**Scenario** کلاینت JSON فارسی می‌خواد ولی سرور برای بعضی منابع فقط فایل PDF دارد.

تفاوت Accept و Content-Type چیست؟

> کلاینت با Accept می‌گوید چه قالبی رو می‌تونه تحویل بگیرد. Content-Type می‌گوید بدنه‌ای که همین الان فرستاده‌ایم واقعاً چه قالبی دارد. مثلاً می‌شه JSON فرستاد و PDF خواست. Content-Type ورودی به Parser و انتخاب Validator کمک می‌کند، Accept خروجی قابل ترجیح و Content Negotiation را هدایت می‌کند. عدم سازگاری ورودی 415 و خروجی در صورت الزام 406 می‌تواند بدهد.

**Example** POST با Content-Type: application/json و Accept: application/pdf ممکن است PDF تولید کند.

**Follow-up questions** #409 چه زمانی کد 406 بدهیم؟ · #410 چه زمانی کد 415 بدهیم؟

## 409. HTTP representation — When is 406 appropriate?

چه زمانی کد 406 بدهیم؟

> وقتی سرور قالب پذیرفتنی برای پاسخ ندارد و خواستهٔ کلاینت رو الزام می‌داند. 406 مربوط به Content Negotiation پاسخ است. اگر هیچ Representation مطابق Accept و سطح اولویت آن موجود نباشد و Server تصمیم به رعایت آن بگیرد، پاسخ قابل فهم می‌دهم.

**Example** Client فقط XML می‌پذیرد ولی سرویس فقط JSON ارائه می‌دهد؛ در قرارداد صریح 406 مناسب است.

**Follow-up questions** #410 چه زمانی کد 415 بدهیم؟ · #408 تفاوت Accept و Content-Type چیست؟

## 410. HTTP representation — When is 415 appropriate?

چه زمانی کد 415 بدهیم؟

> وقتی قالب یا رمزگذاری بدنهٔ ارسالی توسط endpoint پشتیبانی نمی‌شه. 415 Unsupported Media Type مربوط به بدنه دریافتی و Content-Type یا Content-Encoding پشتیبانی‌نشده است. قبل از Parse و اجرای Business Logic آن را بررسی می‌کنم.

**Example** Endpoint JSON با ارسال image/png بدون پشتیبانی، 415 می‌دهد.

**Follow-up questions** #409 چه زمانی کد 406 بدهیم؟ · #411 زبان پاسخ HTTP را چطور تعیین کنیم؟

## 411. HTTP representation — How is response language selected?

زبان پاسخ HTTP را چطور تعیین کنیم؟

> زبان‌های مطلوب Accept-Language رو با زبان‌های موجود تطبیق می‌دم و Content-Language می‌ذارم. Accept-Language شامل ترتیب ترجیح و q-value است؛ Locale را با زبان‌های پشتیبانی‌شده تطبیق و در صورت لزوم Fallback مشخص می‌کنم. برای Cache، Vary بر Header مؤثر لازم است.

**Example** Accept-Language: fa,en;q=0.8 در صورت پشتیبانی زبان فارسی، Content-Language: fa دارد.

**Follow-up questions** #410 چه زمانی کد 415 بدهیم؟ · #412 هدر Vary چه کاربردی دارد؟

## 412. HTTP representation — Why send Vary?

هدر Vary چه کاربردی دارد؟

> تا cache نمایش متفاوت بر اساس سرآیند مؤثر مثل زبان رو به کاربر اشتباه ندهد. Vary به Cache می‌گوید کلید پاسخ باید Headerهای درخواست اعلام‌شده را نیز لحاظ کند. اگر Representation به زبان، encoding یا Origin متفاوت است، حذف Vary می‌تواند پاسخ اشتباه ایجاد کند.

**Example** Vary: Accept-Language نسخه فارسی و انگلیسی را از هم جدا می‌کند.

**Follow-up questions** #411 زبان پاسخ HTTP را چطور تعیین کنیم؟ · #410 چه زمانی کد 415 بدهیم؟

## 413. Conditional requests — How does If-None-Match reduce bandwidth?

**Scenario** فهرست قیمت یک مگابایت است و هر دقیقه خوانده می‌شه ولی روزی دو بار تغییر دارد.

If-None-Match چطور مصرف پهنای باند را کم می‌کند؟

> وقتی Server یک Representation رو برمی‌گردونه، ETag یا شناسه نسخه آن رو در Response قرار می‌ده. Client در درخواست GET بعدی همان ETag رو با If-None-Match می‌فرسته. اگر نسخه فعلی با ETag منطبق باشه، Server پاسخ 304 Not Modified بدون Response Body می‌ده و Client از نسخه Cache شده استفاده می‌کنه. اگر محتوا تغییر کرده باشه، پاسخ 200 با بدنه و ETag جدید برمی‌گرده. به این ترتیب هزینه شبکه و Serialization برای پاسخ‌های تغییرنکرده کاهش پیدا می‌کنه. برای تعیین مدت استفاده از Cache هنوز Cache-Control و در صورت اختلاف Representation بر اساس Headerها هدر Vary اهمیت داره. ETag رو بر اساس نسخه معتبر داده تولید می‌کنم تا برای چند Instance جواب سازگار باشه.

**Example** فهرست قیمت با ETag: "v10" یک مگابایته. وقتی Client با If-None-Match: "v10" برمی‌گرده و نسخه تغییر نکرده، پاسخ 304 بدون ارسال فهرست دریافت می‌کنه.

**Follow-up questions** #414 تفاوت ETag قوی و ضعیف چیست؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 414. Conditional requests — Strong or weak ETag?

تفاوت ETag قوی و ضعیف چیست؟

> قوی برای تطابق بایت و پیش‌شرط ویرایش، ضعیف برای نمایش‌های معادل معنایی مناسبه. Strong ETag هویت دقیق Representation را بیان می‌کند و برای If-Match و Range مناسب است. weak ETag با W/ معادل بودن معنایی را نشان می‌دهد ولی در مقایسه Strong اعتبار ندارد.

**Example** برای جلوگیری از Lost Update روی PUT از If-Match با Strong ETag نسخه فعلی استفاده می‌کنم.

**Follow-up questions** #413 If-None-Match چطور مصرف پهنای باند را کم می‌کند؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 415. Conditional requests — When is Last-Modified insufficient?

چه زمانی Last-Modified کافی نیست؟

> چند ویرایش در یک ثانیه ممکنه زمان یکسان داشته باشن. نسخهٔ دقیق بهتر است. Last-Modified دقت زمانی محدود و وابستگی به Clock دارد؛ چند Update سریع ممکن است قابل تفکیک نباشند. ETag یا نسخه مستقل برای کنترل Concurrency و Validation مناسب‌تر است.

**Example** دو ویرایش محصول در یک ثانیه Last-Modified یکسان ولی ETag متفاوت دارند.

**Follow-up questions** #414 تفاوت ETag قوی و ضعیف چیست؟ · #416 آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟

## 416. Conditional requests — Can a client create only if absent?

آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟

> در مسیر معلوم با If-None-Match و ستاره ایجاد رو به نبود نمایش فعلی مشروط می‌کنم. If-None-Match:* به Server می‌گوید فقط اگر Representation موجود نیست عملیات را انجام دهد. Server باید شرط را اتمیک با ایجاد بررسی کند و در شکست Precondition پاسخ 412 دهد.

**Example** PUT /files/42 با If-None-Match:* مجاز به Overwrite فایل موجود نیست.

**Follow-up questions** #415 چه زمانی Last-Modified کافی نیست؟ · #417 متد HEAD چه کاربردی دارد؟

## 417. Conditional requests — Why use HEAD?

متد HEAD چه کاربردی دارد؟

> اگر بخواهم قبل از دانلود حجم فایل یا ETag آن رو ببینم، HEAD می‌فرستم تا فقط سرآیند پاسخ رو بگیرم. HEAD باید Metadata معنادار GET را بدون Response Body بدهد، اما Server ممکن است برای تولید بعضی Headerها هنوز کار انجام دهد. برای بررسی حجم، Cache Validator و قابلیت Range مناسب است.

**Example** قبل دانلود فایل، HEAD برای Content-Length و ETag می‌فرستم.

**Follow-up questions** #416 آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 418. Redirects — When is 303 useful?

**Scenario** مسیر آپلود جابه‌جا شده و ارسال فرم پرداخت هم باید بعد از موفقیت صفحهٔ رسید رو نشان دهد.

چه زمانی از Redirect با کد 303 استفاده کنیم؟

> بعد از POST کاربر با GET به رسید می‌رود و refresh ارسال فرم رو تکرار نمی‌کنه. 303 See Other به Client می‌گوید Representation نتیجه را معمولاً با GET از Location دریافت کند. الگوی Post/Redirect/Get احتمال تکرار فرم در Refresh را کم می‌کند.

**Example** پس از ایجاد پرداخت، 303 به /payments/42/receipt می‌دهد.

**Follow-up questions** #419 چرا Redirect با کد 307 را انتخاب کنیم؟ · #420 تفاوت 308 و 307 چیست؟

## 419. Redirects — Why choose 307?

چرا Redirect با کد 307 را انتخاب کنیم؟

> اگر آدرس آپلود موقتاً عوض شده و کلاینت باید همان POST رو با همان فایل دوباره به مقصد معتبر بفرستد، 307 مناسبه. 307 Temporary Redirect حفظ Method و Body در ارسال دوباره را الزام می‌کند. مقصد باید همان Contract و مجوز لازم را داشته باشد و Retry عملیات دارای Side Effect را کنترل کنم.

**Example** POST آپلود موقتاً به میزبان جدید با 307 هدایت و همان بدنه منتقل می‌شود.

**Follow-up questions** #420 تفاوت 308 و 307 چیست؟ · #418 چه زمانی از Redirect با کد 303 استفاده کنیم؟

## 420. Redirects — How does 308 differ from 307?

تفاوت 308 و 307 چیست؟

> انتقال دائم با حفظ متد است و اثر کش آن رو پیش از انتشار بررسی می‌کنم. 308 Permanent Redirect از نظر حفظ Method و Body مانند 307 ولی دائمی است. Client و Cache ممکن است مسیر تازه را برای آینده نگه دارند، بنابراین تغییر آن به Rollback سخت‌تر است.

**Example** مهاجرت نهایی Endpoint POST به URI جدید بعد از بررسی سازگاری با 308 اعلام می‌شود.

**Follow-up questions** #419 چرا Redirect با کد 307 را انتخاب کنیم؟ · #421 چرا برای POST به 301 تکیه نکنیم؟

## 421. Redirects — Why not rely on 301 for a POST?

چرا برای POST به 301 تکیه نکنیم؟

> بعضی کلاینت‌ها در دنبال کردن مسیر متد رو به GET تغییر می‌دن. رفتار تاریخی Clientها برای 301/302 ممکن است POST را به GET تبدیل کند. اگر حفظ Method و Body لازم است از 307 یا 308 مطابق موقت/دائم بودن استفاده می‌کنم.

**Example** انتقال endpoint POST ثبت سفارش با 301 ممکن است بدنه درخواست را از دست بدهد.

**Follow-up questions** #420 تفاوت 308 و 307 چیست؟ · #422 چطور جلوی حلقه Redirect را بگیریم؟

## 422. Redirects — How do you avoid redirect loops?

چطور جلوی حلقه Redirect را بگیریم؟

> مبدأ، scheme و host معتبر رو پشت پروکسی درست تفسیر و مسیر نهایی رو تست می‌کنم. در پشت Reverse Proxy، Headerهای Forwarded را فقط از Proxy مورد اعتماد قبول می‌کنم و URL نهایی و TLS Termination را هماهنگ می‌کنم. Redirect را با سقف Hop و تست مسیر واقعی کنترل می‌کنم.

**Example** Gateway HTTPS به Backend HTTP می‌رسد و اگر Backend Scheme بیرونی را نفهمد ممکن است دائماً به HTTPS Redirect کند.

**Follow-up questions** #421 چرا برای POST به 301 تکیه نکنیم؟ · #420 تفاوت 308 و 307 چیست؟

## 423. File transfer — How does a client resume a download?

**Scenario** دانلود ویدیوی ۲ گیگابایتی بعد از ۶۰۰ مگابایت قطع شده است.

کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟

> بازهٔ بایت باقی‌مانده رو با Range درخواست و وضعیت و Content-Range رو بررسی می‌کنه. Client موقعیت بایت دانلودشده را نگه می‌دارد و Range: bytes=N- به Server می‌فرستد. پاسخ 206 و Content-Range باید با نسخه فایل و offset سازگار باشد؛ If-Range از چسباندن نسخه‌های مختلف جلوگیری می‌کند.

**Example** پس از 1000 بایت، Range: bytes=1000- می‌فرستم و ابتدا Content-Range را تأیید می‌کنم.

**Follow-up questions** #424 وضعیت 206 در HTTP چیست؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 424. File transfer — What does 206 mean?

وضعیت 206 در HTTP چیست؟

> سرور فقط بازهٔ پذیرفته‌شدهٔ نمایش رو فرستاده است. 206 Partial Content یعنی Server Range معتبر را پاسخ داده و برای بازه منفرد Content-Range محدوده و کل طول را مشخص می‌کند. Client نباید آن را به عنوان فایل کامل بدون کنترل offset تفسیر کند.

**Example** Content-Range: bytes 1000-1999/5000 یعنی این پاسخ فقط 1000 بایت از فایل 5000 بایتی است.

**Follow-up questions** #423 کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 425. File transfer — How do you avoid joining different file versions?

چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

> با If-Range و اعتبارسنج قوی مطمئن می‌شوم در صورت تغییر، فایل کامل دریافت شود. If-Range با Strong ETag یا تاریخ معتبر به Server اجازه می‌دهد فقط در صورت تغییر نکردن Representation، Range را پاسخ دهد. در صورت تغییر معمولاً پاسخ کامل 200 می‌رسد و Client باید فایل قبلی را کنار بگذارد.

**Example** اگر ETag فایل از v1 به v2 تغییر کرده، ادامه دانلود v1 را با بایت‌های v2 ادغام نمی‌کنم.

**Follow-up questions** #424 وضعیت 206 در HTTP چیست؟ · #426 HTTP 416 چه معنی دارد؟

## 426. File transfer — What does 416 indicate?

HTTP 416 چه معنی دارد؟

> بازهٔ خواسته‌شده با طول فعلی فایل سازگار نیست. اندازه و نسخه رو دوباره می‌خوانم. 416 Range Not Satisfiable معمولاً زمانی است که هیچ بازه درخواستی قابل ارائه نیست. Server می‌تواند Content-Range: bytes */length بدهد تا Client اندازه فعلی را بفهمد.

**Example** Range از 10000 روی فایل 5000 بایتی نامعتبر است؛ نسخه و offset را دوباره بررسی می‌کنم.

**Follow-up questions** #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟ · #427 چرا پاسخ فایل را Stream کنیم؟

## 427. File transfer — Why stream the response?

چرا پاسخ فایل را Stream کنیم؟

> تا مصرف حافظه متناسب با بافر باشه و مقصد کند فشار برگشتی ایجاد کند. Stream داده را با Buffer محدود منتقل می‌کند و Backpressure جلوی خواندن سریع‌تر از توان Client را می‌گیرد. pipeline، مدیریت خطا و لغو کار هنگام قطع اتصال باید انجام شود.

**Example** برای فایل 2GB به جای readFile از Readable Stream و pipeline استفاده می‌کنم.

**Follow-up questions** #426 HTTP 416 چه معنی دارد؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 428. Upload API — How do signed upload URLs help?

**Scenario** برای فایل بزرگ، مرورگر قطعه‌ها رو مستقیم در فضای ذخیره‌سازی می‌نویسد.

Signed Upload URL چه کمکی می‌کند؟

> Signed Upload URL یک مجوز محدود و زمان‌دار برای انجام عملیات مشخص روی یک Object در Storage است. ابتدا API هویت کاربر، سهمیه و نوع فایل رو بررسی می‌کنه و برای یک Object Key مجاز لینک امضاشده صادر می‌کنه. بعد Client فایل رو مستقیماً به Object Storage می‌فرسته، در نتیجه حافظه، پهنای باند و Connectionهای API اصلی برای فایل بزرگ درگیر نمی‌شن و سرویس Stateless راحت‌تر Scale می‌شه. لینک رو کوتاه‌عمر و به کلید و Method مشخص محدود می‌کنم و بعد از Upload، وجود Object، اندازه، نوع یا Checksum لازم رو در سمت سرور اعتبارسنجی می‌کنم. فایل هنوز پس از آپلود می‌تونه وارد مرحله بررسی یا پردازش Async بشه.

**Example** برای آپلود ویدیوی ۲۰۰ مگابایتی، API یک Upload URL برای کلید اختصاصی کاربر در S3 صادر می‌کنه. Client مستقیم آپلود می‌کنه و API بعد از تأیید وجود فایل، Job پردازش ویدیو رو ثبت می‌کنه.

**Follow-up questions** #429 چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 429. Upload API — How do you resume multipart uploads?

چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟

> شناسهٔ upload و شماره و تأیید قطعه‌های موفق رو نگه می‌دارم و فقط باقی رو می‌فرستم. Multipart Upload هر Part شماره و شناسه تأیید دارد. پس از قطع ارتباط، وضعیت UploadId و Partهای موفق را بررسی و فقط Partهای ناقص ارسال می‌کنم. در پایان Complete و یکپارچگی فایل را بررسی می‌کنم.

**Example** اگر 7 از 10 Part موفق باشند، تنها 3 Part باقی‌مانده دوباره آپلود می‌شوند.

**Follow-up questions** #428 Signed Upload URL چه کمکی می‌کند؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 430. Upload API — How do you know an upload is complete?

چطور مطمئن شویم آپلود کامل شده است؟

> پس از نهایی‌سازی، اندازه و یکپارچگی و مالکیت رو سمت سرور کنترل می‌کنم. موفقیت ارسال آخرین Part به معنای وجود Object کامل نیست. پس از Complete باید Storage وجود Object، حجم، مالکیت و Checksum موردنیاز را تأیید کند؛ سپس وضعیت Upload در DB تغییر می‌کند.

**Example** فایل پس از تأیید HeadObject و checksum وارد صف پردازش می‌شود.

**Follow-up questions** #429 چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟ · #431 با قطعه‌های رهاشده آپلود چه کنیم؟

## 431. Upload API — What happens to abandoned parts?

با قطعه‌های رهاشده آپلود چه کنیم؟

> برای قطعه‌های ناقص سیاست پاک‌سازی بعد از مهلت می‌ذارم. Multipart ناقص ممکن است فضای ذخیره‌سازی و هزینه ایجاد کند. Lifecycle Rule برای Abort کردن Upload ناقص و Cleanup Metadata DB بعد از مهلت تعریف می‌کنم.

**Example** Upload نیمه‌تمام بیش از 24 ساعت توسط سیاست پاک‌سازی Abort می‌شود.

**Follow-up questions** #430 چطور مطمئن شویم آپلود کامل شده است؟ · #432 در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

## 432. Upload API — What should 413 trigger?

در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

> کلاینت اندازه رو کم یا مسیر آپلود مناسب رو انتخاب می‌کنه. تکرار همان بدنه بی‌فایده است. 413 Content Too Large نشان می‌دهد بدنه از محدودیت Server/Proxy بزرگ‌تر است. حد مجاز را به Client اعلام، قبل از خواندن کامل درخواست رد و برای فایل مجاز بزرگ از Direct Upload استفاده می‌کنم.

**Example** اگر API حداکثر 10MB می‌پذیرد، فایل 200MB را از مسیر Signed URL بارگذاری می‌کنم.

**Follow-up questions** #431 با قطعه‌های رهاشده آپلود چه کنیم؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 433. HTTP transport — What does keep-alive save?

**Scenario** بارگذاری صفحه به ۵۰ درخواست کوچک روی شبکهٔ موبایل وابسته است.

Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟

> استفادهٔ مجدد از اتصال هزینهٔ برقراری TCP و TLS رو کم می‌کنه. Keep-alive هزینه Handshake و ایجاد Socket جدید برای درخواست‌های متوالی را کاهش می‌دهد. با Connection Pool، سقف اتصال و Idle Timeout هماهنگ بین Client و Proxy از Socketهای بیکار یا بسته‌شده جلوگیری می‌کنم.

**Example** 50 درخواست به یک Origin با Connection Reuse به جای 50 Handshake از اتصال‌های محدود استفاده می‌کنند.

**Follow-up questions** #434 Multiplexing در HTTP/2 چگونه کار می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 434. HTTP transport — How does HTTP/2 multiplexing work?

Multiplexing در HTTP/2 چگونه کار می‌کند؟

> HTTP/2 پیام‌های HTTP رو به Frameهای باینری تقسیم می‌کنه و برای هر Request/Response یک Stream ID مستقل در نظر می‌گیره. فریم‌های Streamهای مختلف می‌تونن هم‌زمان روی یک اتصال TCP درهم ارسال شوند و Receiver با شناسه Stream آن‌ها رو جدا می‌کنه. این Multiplexing نیاز به تعداد زیادی اتصال و انتظار برای اتمام پاسخ قبلی روی یک اتصال HTTP/1.1 رو کمتر می‌کنه. Header Compression و Flow Control هم به استفاده بهتر از اتصال کمک می‌کنن. با وجود این، چون HTTP/2 روی TCP اجرا می‌شه، از دست رفتن Packet می‌تونه دریافت داده تمام Streamهای همان Connection رو تا Retransmission به تأخیر بندازه. HTTP/3 با QUIC این نوع وابستگی بین Streamها رو کاهش می‌ده.

**Example** مرورگر می‌تونه روی یک اتصال HTTP/2 چند Request برای تصویر، CSS و API بفرسته و پاسخ کوتاه API پیش از اتمام انتقال تصویر بزرگ دریافت بشه.

**Follow-up questions** #433 Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 435. HTTP transport — Why can HTTP/2 streams still stall together?

چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

> گم شدن یک بستهٔ TCP تحویل دادهٔ مرتب اتصال رو تا بازیابی عقب می‌اندازد. HTTP/2 روی TCP یک Byte Stream مرتب دارد؛ از دست رفتن Packet ممکن است تحویل داده‌های بعدی همه Streamهای همان Connection را متوقف کند. Multiplexing مشکل ترتیب درخواست‌های HTTP/1 را کاهش می‌دهد ولی TCP Head-of-line Blocking باقی می‌ماند.

**Example** از دست رفتن Packet یک تصویر می‌تواند پاسخ کوچک API روی همان TCP Connection را نیز موقتاً عقب بیندازد.

**Follow-up questions** #434 Multiplexing در HTTP/2 چگونه کار می‌کند؟ · #436 HTTP/3 چه تغییری ایجاد می‌کند؟

## 436. HTTP transport — What does HTTP/3 change?

HTTP/3 چه تغییری ایجاد می‌کند؟

> جریان‌های QUIC تحویل مستقل دارند. از دست رفتن دادهٔ یک جریان لزوماً بقیه رو منتظر نمی‌گذارد. QUIC روی UDP و مکانیسم انتقال و رمزنگاری خودش امکان Streamهای مستقل را فراهم می‌کند و Retransmission یک Stream لزوماً تحویل Stream دیگر را مسدود نمی‌کند. Congestion مشترک شبکه همچنان نرخ همه را تحت تأثیر قرار می‌دهد.

**Example** در HTTP/3، Packet گم‌شده مربوط به تصویر ممکن است بازیابی شود در حالی که داده Stream دیگر قابل تحویل باشد.

**Follow-up questions** #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟ · #437 چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟

## 437. HTTP transport — Why limit outbound connections?

چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟

> تا یک مقصد کند همهٔ سوکت‌ها و حافظهٔ سرویس رو اشغال نکند. Connectionهای باز، File Descriptor، Memory و ظرفیت Dependency محدودند. سقف Socket و In-flight per origin، Pool Queue محدود، Deadline و Circuit Breaker از انتشار Saturation به کل سرویس جلوگیری می‌کند.

**Example** برای Partner کند، maxSockets و Timeout مستقل می‌گذارم تا تمام Connectionهای API اشغال نشوند.

**Follow-up questions** #436 HTTP/3 چه تغییری ایجاد می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 438. API retries — Which failures are retry candidates?

**Scenario** موبایل هنگام ثبت سفارش با قطع موقت اینترنت مواجه شده است.

کدام خطاهای API قابل Retry هستند؟

> Retry رو فقط برای خطاهای احتمالا گذرا مثل قطع اتصال، Timeout، 502، 503، 504 و در شرایط مناسب 429 در نظر می‌گیرم. قبل از Retry باید عملیات Safe یا Idempotent باشه یا API سازوکاری مثل Idempotency Key برای جلوگیری از اثر تکراری داشته باشه، چون Timeout ثابت نمی‌کنه عملیات سمت Server انجام نشده. خطاهای اعتبارسنجی، مجوز و داده نامعتبر معمولاً با تکرار همان درخواست حل نمی‌شن. برای جلوگیری از Retry Storm تعداد تلاش‌ها، Deadline کلی و Retry Budget رو محدود می‌کنم، از Exponential Backoff با Jitter استفاده می‌کنم و Retry-After معتبر رو رعایت می‌کنم. Policy رو در یک لایه مسئول نگه می‌دارم تا تلاش‌ها در چند سرویس به‌صورت ضربی زیاد نشن.

**Example** اگر POST پرداخت بعد از Timeout نتیجه نامشخصی داشت، با همان Idempotency Key دوباره درخواست می‌دم تا Server نتیجه قبلی رو برگردونه یا عملیات را فقط یک بار اجرا کنه.

**Follow-up questions** #439 هدر Retry-After چه محتوایی داشته باشد؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 439. API retries — What should Retry-After contain?

هدر Retry-After چه محتوایی داشته باشد؟

> مدت انتظار بر حسب ثانیه یا تاریخ HTTP برای تلاش بعدی. Retry-After در HTTP می‌تواند delay-seconds یا HTTP-date باشد. Client باید آن را اعتبارسنجی و با Deadline، Retry Budget و Jitter هماهنگ کند؛ انتظار اعلام‌شده تضمین موفقیت تلاش بعدی نیست.

**Example** پاسخ 429 با Retry-After: 30 یعنی پیش از تلاش بعدی دست‌کم زمان پیشنهادی را درنظر بگیرم.

**Follow-up questions** #438 کدام خطاهای API قابل Retry هستند؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 440. API retries — Where should retries live?

Retry را در کدام لایه API قرار دهیم؟

> یک لایهٔ مسئول با اطلاع از معنای عملیات و مهلت کل تصمیم می‌گیره. Retry در لایه‌ای قرار می‌گیرد که Context Idempotency، نتیجه مبهم و Deadline کلی را می‌شناسد. Retry چندلایه تعداد تلاش‌ها را ضرب می‌کند و می‌تواند Retry Storm بسازد.

**Example** Gateway سه بار و SDK سه بار تلاش کنند، یک درخواست می‌تواند تا 9 تماس پایین‌دستی ایجاد کند.

**Follow-up questions** #439 هدر Retry-After چه محتوایی داشته باشد؟ · #441 چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟

## 441. API retries — How do you detect key reuse with new data?

چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟

> اثر انگشت دادهٔ معنادار رو کنار کلید ذخیره و در اختلاف درخواست رو رد می‌کنم. برای Idempotency Key، Scope هویت و Hash Canonical Payload معنادار را کنار نتیجه ذخیره می‌کنم. اگر همان Key با Payload متفاوت برسد، تعارض را صریح رد و عملیات جدید را اجرا نمی‌کنم.

**Example** payment key=abc اول مبلغ 100 و دفعه بعد 200 دارد؛ نتیجه 409 یا خطای Contract می‌گیرد.

**Follow-up questions** #440 Retry را در کدام لایه API قرار دهیم؟ · #442 چه زمانی رکورد Idempotency منقضی شود؟

## 442. API retries — When can an idempotency record expire?

چه زمانی رکورد Idempotency منقضی شود؟

> پس از پنجرهٔ تضمین‌شدهٔ تکرار، با محافظ مستقل دامنه برای عملیات حساس. TTL رکورد Idempotency باید افق Retry، Timeout و Reconciliation را پوشش دهد. پس از انقضا، کلید می‌تواند دوباره استفاده شود؛ اثر حساس با Unique Business ID و Ledger پایدار حفاظت می‌شود.

**Example** برای پرداخت با Retry تا 48 ساعت، رکورد Idempotency کمتر از این پنجره نگه داشته نمی‌شود.

**Follow-up questions** #441 چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 443. API errors — How do you structure machine-readable errors?

**Scenario** سفارش شامل دو قلم نامعتبر و یک شناسهٔ مشتری ناشناخته است.

چطور خطای قابل فهم برای ماشین طراحی کنیم؟

> با application/problem+json نوع پایدار، عنوان، وضعیت و جزئیات مجاز می‌فرستم. Problem Details بدنه ساختارمند برای خطا است که type، title، status و detail مجاز دارد و می‌تواند instance یا extensionهایی مثل requestId داشته باشد. نسخه قرارداد و عدم افشای اطلاعات داخلی اهمیت دارد.

**Example** خطای موجودی با status=409 و type ثابت insufficient-stock به Client برمی‌گردد.

**Follow-up questions** #444 چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 444. API errors — How do you identify invalid fields?

چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟

> برای هر خطا مسیر فیلد و کد ثابت مثل items[1].quantity می‌دم. برای خطای Validation یک لیست از field path، code و message مناسب تولید می‌کنم. مسیر باید به ساختار Nested یا Array اشاره کند و پیام وابسته به زبان مستقل از کد باشد.

**Example** items[1].quantity با code=MIN_VALUE نشان می‌دهد کدام قلم باید اصلاح شود.

**Follow-up questions** #443 چطور خطای قابل فهم برای ماشین طراحی کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 445. API errors — Why separate message from error code?

چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

> متن قابل ترجمه است ولی منطق کلاینت نباید با تغییر متن بشکند. کد خطا Contract ماشین‌خوان و پایدار است و Client با آن Branch یا UI مناسب انتخاب می‌کند. Message انسانی می‌تواند ترجمه یا اصلاح شود و نباید به‌عنوان API معنایی تحلیل شود.

**Example** code=ORDER_NOT_FOUND ثابت است ولی message فارسی و انگلیسی متفاوت می‌شود.

**Follow-up questions** #444 چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟ · #446 چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟

## 446. API errors — How do you correlate support reports?

چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟

> شناسهٔ درخواست در پاسخ و لاگ ساختاریافته ثبت می‌شه تا مسیر خطا پیدا شود. Request ID یا Trace ID را از مرز ورودی به Downstream منتقل و در Log، Trace و پاسخ خطا ثبت می‌کنم. مقدار خارجی را اعتبارسنجی یا شناسه داخلی تولید می‌کنم تا جعل و Collision کمتر شود.

**Example** Customer Support با requestId=abc خطای 500 را به Trace و Log مربوط وصل می‌کند.

**Follow-up questions** #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟ · #447 آیا Stack Trace در پاسخ API نمایش داده شود؟

## 447. API errors — Should API responses include stack traces?

آیا Stack Trace در پاسخ API نمایش داده شود؟

> خیر. جزئیات فنی در لاگ کنترل‌شده و پیام قابل اقدام در پاسخ می‌مونه. Stack Trace ممکن است مسیر فایل، SQL، Token یا جزئیات زیرساخت را افشا کند. Exception را Server-side با Redaction و Trace ID ثبت و به Client کد و توضیح قابل اقدام مناسب می‌دهم.

**Example** در خطای DB پاسخ عمومی INTERNAL_ERROR و requestId می‌دهم و Stack کامل فقط در لاگ مجاز است.

**Follow-up questions** #446 چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 448. GraphQL execution — What does a resolver do?

**Scenario** صفحهٔ سفارش شامل نام مشتری و چندین قلم است و یکی از سرویس‌های جانبی پاسخ نمی‌ده.

Resolver در GraphQL چه کاری انجام می‌دهد؟

> وقتی کلاینت فیلد customer رو برای یک سفارش می‌خواد، resolver آن فیلد شناسهٔ مشتری رو از سفارش می‌گیره و اطلاعات لازم رو برمی‌گرداند. Resolver می‌تواند از parent، args و context استفاده کند و مقدار Field یا Promise برگرداند. برای Relationهای پرتعداد از DataLoader scoped و Authorization منبع استفاده می‌کنم تا N+1 و نشت داده رخ ندهد.

**Example** Order.customer با order.customerId به Batch Load مشتری‌ها هدایت می‌شود.

**Follow-up questions** #451 چطور مشکل N+1 در Resolverها را حل کنیم؟ · #449 چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟

## 449. GraphQL execution — Why can HTTP 200 contain errors?

چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟

> اجرای بخشی از query ممکنه موفق باشه. کلاینت باید data و errors رو با هم بخواند. در GraphQL اجرای یک Field می‌تواند شکست بخورد و سایر Fieldها موفق بمانند؛ Response شامل data و errors با path لازم است. کد HTTP مربوط به Transport را هم جدا از خطای Execution بررسی می‌کنم.

**Example** data.product موجود ولی data.inventory=null همراه errors برای inventory است.

**Follow-up questions** #448 Resolver در GraphQL چه کاری انجام می‌دهد؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 450. GraphQL execution — How does null bubbling work?

Null Bubbling در GraphQL چطور کار می‌کند؟

> خطای فیلد non-null تا نزدیک‌ترین والد nullable بالا می‌رود و ممکنه کل data رو null کند. اگر Resolver فیلد Non-null مقدار null یا Error بدهد، GraphQL خطا را تا والد Nullable منتشر می‌کند. نوع‌دهی Non-null زیاد ممکن است شکست یک Field اختیاری را به کل پاسخ گسترش دهد.

**Example** اگر order.customer! شکست بخورد، order ممکن است null شود و سایر Orderهای Nullable باقی بمانند.

**Follow-up questions** #449 چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟ · #451 چطور مشکل N+1 در Resolverها را حل کنیم؟

## 451. GraphQL execution — How do you prevent resolver N+1?

چطور مشکل N+1 در Resolverها را حل کنیم؟

> N+1 وقتی رخ می‌ده که یک Resolver ابتدا N منبع رو بخونه و Resolver فرزند برای هرکدام Query جداگانه به Database بفرسته. برای جلوگیری از آن، اگر الگوی Query مشخص باشه از Join یا Batch Query استفاده می‌کنم. در GraphQL معمولاً DataLoader رو برای هر Request ایجاد می‌کنم تا شناسه‌های درخواست‌شده در یک Batch جمع شوند و یک Query با IN یا روش مناسب اجرا شود. سپس نتیجه رو براساس ترتیب کلیدهای ورودی برمی‌گردونم، حتی اگر رکوردی وجود نداشته باشد. Cache داخلی DataLoader باید در محدوده همان Request و مجوزهای کاربر بمونه تا داده منقضی یا اطلاعات Tenant دیگر نشت نکنه. تعداد Queryها و زمان پاسخ رو قبل و بعد با Trace یا Integration Test مقایسه می‌کنم.

**Example** برای ۱۰۰ سفارش که هر کدام Customer دارند، ابتدا سفارش‌ها و بعد همه Customerهای لازم رو در یک Query می‌گیرم و با شناسه به هر سفارش متصل می‌کنم. به این ترتیب در این الگو ۱۰۱ Query به ۲ Query کاهش پیدا می‌کنه.

**Follow-up questions** #448 Resolver در GraphQL چه کاری انجام می‌دهد؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 452. GraphQL execution — Why avoid global DataLoader instances?

چرا DataLoader را به شکل نمونه Global استفاده نکنیم؟

> کش مشترک بدون مرز هویت می‌تونه دادهٔ کاربر دیگر یا مقدار کهنه رو برگرداند. DataLoader معمولاً Request-scoped است تا Batch و Cache در محدوده همان هویت و مجوزها باشد. Cache جهانی ممکن است داده Tenant دیگر بدهد یا پس از Mutation داده قدیمی نگه دارد.

**Example** Loader مشتری را در GraphQL context هر Request می‌سازم و بعد از Mutation مرتبط clear می‌کنم.

**Follow-up questions** #451 چطور مشکل N+1 در Resolverها را حل کنیم؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 453. GraphQL schema — How do you retire a field?

**Scenario** اپ قدیمی از price استفاده می‌کنه و نسخهٔ جدید مبلغ همراه واحد ارز می‌خواد.

چطور فیلد GraphQL را به‌تدریج حذف کنیم؟

> جایگزین رو اضافه، قبلی رو deprecated و استفادهٔ واقعی رو پیش از حذف اندازه می‌گیرم. با @deprecated دلیل و جایگزین را مشخص می‌کنم و Query Usage را پایش می‌کنم. حذف Field ناسازگار را بعد از دوره مهاجرت و Contract Test انجام می‌دهم.

**Example** فیلد oldName تا زمانی که استفاده Clientهای قدیمی صفر یا مطابق سیاست شود باقی می‌ماند.

**Follow-up questions** #454 اجباری شدن یک Input چه هزینه‌ای دارد؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 454. GraphQL schema — What is the cost of a required input?

اجباری شدن یک Input چه هزینه‌ای دارد؟

> اجباری کردن ورودی بدون پیش‌فرض درخواست موجود فاقد آن رو می‌شکند. تغییر Optional Input به Non-null بدون Default می‌تواند Query یا Mutation موجود را در مرحله Validation رد کند. ابتدا ورودی جدید optional و Contract تازه را افزایشی عرضه می‌کنم.

**Example** افزودن currency: String! به mutation موجود، Client بدون currency را می‌شکند.

**Follow-up questions** #453 چطور فیلد GraphQL را به‌تدریج حذف کنیم؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 455. GraphQL schema — Are mutation fields automatically transactional?

آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

> خیر. ترتیب سری فیلدهای ریشهٔ mutation تضمین تراکنش دیتابیس نیست. GraphQL اجرای Fieldهای ریشه Mutation را سری می‌کند اما Atomicity چند Resolver را تضمین نمی‌کند. برای عملیات واحد از Service مالک Use Case و Transaction صریح استفاده می‌کنم.

**Example** اگر mutation شامل createOrder و charge باشد، شکست charge لزوماً insert Order را rollback نمی‌کند.

**Follow-up questions** #454 اجباری شدن یک Input چه هزینه‌ای دارد؟ · #456 چطور Queryهای پرهزینه GraphQL را محدود کنیم؟

## 456. GraphQL schema — How do you limit expensive queries?

چطور Queryهای پرهزینه GraphQL را محدود کنیم؟

> عمق، تعداد آیتم و هزینهٔ resolver رو با بودجهٔ درخواست محدود می‌کنم. Depth به‌تنهایی کافی نیست؛ فیلدهای List با Fan-out زیاد می‌توانند Query کم‌عمق اما گران بسازند. Complexity Cost، Page Limit، Deadline و Rate Limit را ترکیب و عملیات گران را پایش می‌کنم.

**Example** در Query مشتریان و سفارش‌های هر مشتری، تعداد items باید محدود و Cost جمع شاخه‌ها محاسبه شود.

**Follow-up questions** #457 Persisted Query چه کاربردی دارد؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 457. GraphQL schema — Why use persisted queries?

Persisted Query چه کاربردی دارد؟

> شناسهٔ query شناخته‌شده حجم درخواست رو کم و کنترل عملیات مجاز رو ساده می‌کنه. در Persisted Query، Query کامل به Hash شناخته‌شده مرتبط است و ارسال شناسه حجم شبکه را کم می‌کند. در حالت Allowlist اجباری می‌توان عملیات تأییدشده را محدود کرد؛ APQ پویا به‌تنهایی کنترل امنیتی کامل نیست.

**Example** Client hash ثبت‌شده query سفارش را می‌فرستد و Server فقط عملیات مجاز همان نسخه را اجرا می‌کند.

**Follow-up questions** #456 چطور Queryهای پرهزینه GraphQL را محدود کنیم؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 458. gRPC streaming — When is unary RPC enough?

**Scenario** یک عامل سنجش دما دادهٔ پیوسته می‌فرستد و تنظیمات هم از مرکز دریافت می‌کنه.

چه زمانی Unary RPC در gRPC کافی است؟

> برای خواندن آخرین دمای یک حسگر، یک درخواست و یک پاسخ کافیه. این همان unary RPC است. Unary RPC ساده‌ترین قرارداد gRPC برای یک Request و یک Response است و Deadline و Status مشخص دارد. اگر جریان داده بزرگ یا پیوسته نیست، Streaming پیچیدگی غیرضروری ایجاد می‌کند.

**Example** GetLatestTemperature(sensorId) یک مقدار آخرین دما را برمی‌گرداند.

**Follow-up questions** #459 Server Streaming در gRPC چیست؟ · #460 Client Streaming در gRPC چیست؟

## 459. gRPC streaming — What is server streaming?

Server Streaming در gRPC چیست؟

> یک درخواست می‌رسد و سرور چند پاسخ متوالی مثل تاریخچهٔ اندازه‌گیری می‌ده. Server Streaming یک Request و چند Message پاسخ فراهم می‌کند. Client می‌تواند پیام‌ها را تدریجی مصرف و در صورت قطع نیاز Cancellation ارسال کند. Flow Control برای مقصد کند مهم است.

**Example** DownloadHistory(id) رکوردهای تاریخچه را پیاپی می‌فرستد و از نگهداری کل خروجی در RAM جلوگیری می‌کند.

**Follow-up questions** #458 چه زمانی Unary RPC در gRPC کافی است؟ · #460 Client Streaming در gRPC چیست؟

## 460. gRPC streaming — What is client streaming?

Client Streaming در gRPC چیست؟

> کلاینت مجموعه‌ای از داده‌ها می‌فرستد و یک نتیجهٔ نهایی می‌گیره. Client Streaming چند Message ورودی و یک پاسخ نهایی دارد. Server می‌تواند داده را مرحله‌ای اعتبارسنجی و Aggregate کند و Deadline/Cancel را به ذخیره‌سازی منتقل کند.

**Example** Client قطعه‌های فایل را Stream می‌کند و Server در پایان checksum و نتیجه ذخیره را می‌دهد.

**Follow-up questions** #459 Server Streaming در gRPC چیست؟ · #461 چه زمانی Bidirectional Streaming مفید است؟

## 461. gRPC streaming — When is bidirectional streaming useful?

چه زمانی Bidirectional Streaming مفید است؟

> وقتی دو طرف مستقل و هم‌زمان پیام می‌فرستند و نیاز به نوبت‌بندی ندارند. Bidirectional Streaming امکان ارسال همزمان دو طرف در یک Call را می‌دهد. ترتیب در هر Stream و Flow Control برقرار است، ولی پروتکل Application باید State، Error و قطع اتصال را مشخص کند.

**Example** در ارتباط تله‌متری، Client داده حسگر می‌فرستد و Server همزمان فرمان تنظیم ارسال می‌کند.

**Follow-up questions** #460 Client Streaming در gRPC چیست؟ · #462 آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟

## 462. gRPC streaming — Is ordering global across streams?

آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟

> نه. ترتیب پیام در هر جهت همان فراخوانی حفظ می‌شه. میان جریان‌ها به شمارهٔ توالی نیاز دارم. Ordering در هر جهت یک RPC Stream برقرار است، نه بین چند Call مستقل. برای ترتیب تجاری در Streamهای متعدد از Sequence Number، Aggregate ID یا قرارداد هماهنگی استفاده می‌کنم.

**Example** دو Stream سفارش ممکن است رخدادهای یک کاربر را با ترتیب متفاوت دریافت کنند؛ نسخه دامنه را بررسی می‌کنم.

**Follow-up questions** #461 چه زمانی Bidirectional Streaming مفید است؟ · #460 Client Streaming در gRPC چیست؟

## 463. gRPC reliability — What deadline reaches the next hop?

**Scenario** سرویس سفارش ۵۰۰ میلی‌ثانیه بودجه دارد و ۳۲۰ میلی‌ثانیه برای احراز هویت مصرف کرده است.

چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟

> Deadline در gRPC حداکثر زمانی است که Caller حاضر به منتظر ماندن برای نتیجه RPC است. وقتی درخواست به سرویس بعدی منتقل می‌شه، Deadline کل زنجیره رو با بودجه زمانی باقی‌مانده Propagate می‌کنم تا هر Hop از ابتدا Timeout کامل جدیدی نگیره. مقداری از زمان باقی‌مانده رو برای پردازش و برگشت پاسخ رزرو می‌کنم و اگر بودجه کافی نیست، عملیات پایین‌دستی رو شروع نمی‌کنم. همچنین Cancellation رو به Query و کارهای داخلی منتقل می‌کنم تا پس از پایان Deadline منابع بی‌دلیل اشغال نشن. خطای DEADLINE_EXCEEDED ممکنه بعد از ثبت موفق عملیات ایجاد بشه، پس Retry نیاز به قرارداد Idempotency داره.

**Example** اگر از بودجه ۵۰۰ms برای سفارش، ۳۲۰ms صرف احراز هویت شده، فقط ۱۸۰ms باقی مونده. برای RPC بعدی مثلاً ۱۵۰ms تعیین می‌کنم تا ۳۰ms برای پردازش نهایی و پاسخ باقی بمونه.

**Follow-up questions** #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟ · #464 چرا Cancellation را صریح مدیریت کنیم؟

## 464. gRPC reliability — Why handle cancellation explicitly?

چرا Cancellation را صریح مدیریت کنیم؟

> قطع انتظار کلاینت لزوماً کار داخلی رو متوقف نمی‌کنه. signal رو به عملیات قابل لغو منتقل می‌کنم. Cancellation Signal باید به Query، Fetch، Worker و Stream داخلی که پشتیبانی می‌کنند Propagate شود و منابع در Cleanup آزاد شوند. Cancellation اثر قبلاً Commitشده را خودکار برگشت نمی‌دهد.

**Example** اگر Client gRPC لغو کند، Query قابل لغو را متوقف و Connection را Release می‌کنم.

**Follow-up questions** #463 چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟ · #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

## 465. gRPC reliability — Does DEADLINE_EXCEEDED prove no write occurred?

آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

> نه. ثبت ممکنه قبل از قطع پاسخ کامل شده باشه. با شناسهٔ عملیات استعلام می‌کنم. DEADLINE_EXCEEDED فقط پایان بودجه زمانی Caller را بیان می‌کند و نتیجه عملیات سمت Server ممکن است قبلاً ثبت شده باشد. Idempotency Key و Status Lookup وضعیت مبهم را روشن می‌کند.

**Example** Charge ممکن است موفق شده ولی پاسخ دیر برسد؛ ابتدا paymentId را استعلام می‌کنم.

**Follow-up questions** #463 چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟ · #464 چرا Cancellation را صریح مدیریت کنیم؟

## 466. gRPC reliability — When is UNAVAILABLE retryable?

چه زمانی UNAVAILABLE قابل Retry است؟

> اگر اتصال موقتاً مشکل داشته باشه و تکرار عملیات اثر مضاعف نسازد، در مهلت باقی‌مانده دوباره تلاش می‌کنم. برای پرداخت نامعلوم اول باید نتیجه رو پیگیری کرد. UNAVAILABLE می‌تواند Failure گذرای Transport یا سرویس باشد. Retry فقط برای عملیات Safe/Idempotent، با Backoff، Deadline و محدودیت Attempt انجام می‌شود؛ خطای مبهم Commit را باید تطبیق داد.

**Example** برای GetOrder پس از قطع Connection می‌توان Retry محدود زد؛ برای Charge از همان Idempotency Key استفاده می‌کنم.

**Follow-up questions** #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟ · #467 چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

## 467. gRPC reliability — Why reserve removed Protobuf field numbers?

چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

> تا دادهٔ قدیمی به اشتباه با معنای فیلد جدید تفسیر نشود. Protobuf فیلدها را با شماره Wire شناسایی می‌کند، نه فقط نام. پس از حذف Field، شماره و در صورت نیاز نام را reserved می‌کنم تا Binary قدیمی با معنای جدید تفسیر نشود.

**Example** اگر field 3 قبلاً amount بود، دوباره از شماره 3 برای currency استفاده نمی‌کنم.

**Follow-up questions** #466 چه زمانی UNAVAILABLE قابل Retry است؟ · #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

## 468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?

**Scenario** کاربر صفحهٔ چت رو در دو دستگاه باز کرده و ارتباط یکی از آن‌ها بی‌خبر قطع شده است.

Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟

> در HTTP/1.1، Client ابتدا یک GET با Headerهای Upgrade: websocket، Connection: Upgrade، Sec-WebSocket-Version: 13 و Sec-WebSocket-Key تصادفی می‌فرسته. Server در صورت پذیرش، پاسخ 101 Switching Protocols و Sec-WebSocket-Accept معتبر مشتق‌شده از Key رو برمی‌گردونه. پس از اعتبارسنجی این پاسخ، همان اتصال TCP برای تبادل Frameهای WebSocket به شکل Full-duplex استفاده می‌شه و دیگر لازم نیست برای هر پیام Request HTTP تازه بسازیم. پیش از پذیرش اتصال، Authentication، Origin و مجوز رو بررسی می‌کنم و بعد با Ping/Pong، Timeout و Reconnect چرخه عمر اتصال رو مدیریت می‌کنم. برای محیط واقعی از WSS و Proxy سازگار با Upgrade استفاده می‌کنم.

**Example** مرورگر برای اتصال چت درخواست Upgrade می‌فرسته و بعد از پاسخ 101 می‌تونه روی همان اتصال پیام دریافت و ارسال کنه، بدون اینکه برای هر پیام دوباره Handshake انجام بشه.

**Follow-up questions** #469 Ping و Pong چه چیزی را تشخیص می‌دهند؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 469. WebSocket lifecycle — What do ping and pong detect?

Ping و Pong چه چیزی را تشخیص می‌دهند؟

> ارتباط نیمه‌باز رو با کنترل پاسخ در مهلت تعیین‌شده پیدا می‌کنم. Ping/Pong وضعیت ارتباط و Connection نیمه‌باز را مشخص می‌کند، ولی سلامت کامل Business Handler یا موفقیت تحویل پیام را ثابت نمی‌کند. Heartbeat Interval و Timeout را با Proxy و شبکه Client تنظیم می‌کنم.

**Example** اگر در دو دوره Ping پاسخ Pong نیاید، Socket را stale درنظر می‌گیرم و Reconnect را ممکن می‌کنم.

**Follow-up questions** #468 Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 470. WebSocket lifecycle — How do you model multiple devices?

چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

> برای هر کاربر مجموعه‌ای از اتصال‌ها با عمر مستقل نگه می‌دارم. هر Device یا Tab اتصال مستقل با ConnectionId و TTL دارد. نگاشت User→Set<Connection> را در Storage مشترک یا Adapter هماهنگ می‌کنم و خروج یک Device نباید همه اتصال‌ها را حذف کند.

**Example** کاربر در موبایل و لپ‌تاپ آنلاین است؛ قطع موبایل وضعیت Presence لپ‌تاپ را از بین نمی‌برد.

**Follow-up questions** #469 Ping و Pong چه چیزی را تشخیص می‌دهند؟ · #471 چه زمانی کاربر را آفلاین در نظر بگیریم؟

## 471. WebSocket lifecycle — When is a user offline?

چه زمانی کاربر را آفلاین در نظر بگیریم؟

> پس از پایان همهٔ اتصال‌های معتبر و گذشت مهلت کوتاه برای reconnect. Presence آفلاین زمانی معتبر است که هیچ Connection فعال و Lease معتبر باقی نمانده باشد. Grace Period کوتاه جلوی تغییر مکرر وضعیت هنگام Reconnect را می‌گیرد.

**Example** پس از بسته شدن آخرین Tab، چند ثانیه برای اتصال دوباره فرصت می‌دهم و سپس offline منتشر می‌کنم.

**Follow-up questions** #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟ · #472 چطور Presence قدیمی را حذف کنیم؟

## 472. WebSocket lifecycle — How do you remove stale presence?

چطور Presence قدیمی را حذف کنیم؟

> با heartbeat و TTL تجدیدشونده، وضعیت بدون تمدید خودکار منقضی می‌شه. Heartbeat یا تمدید Lease، Connection فعال را مشخص می‌کند. در صورت Crash بدون Close، TTL قدیمی منقضی و Worker Cleanup وضعیت را اصلاح می‌کند. TTL باید با فاصله heartbeat و نوسان شبکه متناسب باشد.

**Example** presence:user42:socket7 با TTL 30 ثانیه هر 10 ثانیه تمدید می‌شود.

**Follow-up questions** #471 چه زمانی کاربر را آفلاین در نظر بگیریم؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 473. WebSocket delivery — How do you handle a slow client?

**Scenario** هزار تغییر قیمت در ثانیه می‌رسد ولی نمایشگر کاربر فقط ده بار در ثانیه به‌روز می‌شه.

چطور Client کند در WebSocket را مدیریت کنیم؟

> اندازهٔ صف خروجی رو محدود و در عبور از سقف اتصال رو با امکان همگام‌سازی دوباره می‌بندم. Client کند می‌تواند Memory صف خروجی Server را بی‌نهایت رشد دهد. Backpressure، سقف Buffer، اولویت پیام و قطع کنترل‌شده با امکان Replay/Cursor ضروری است.

**Example** اگر صف خروجی بیش از حد مجاز شد، Socket را می‌بندم و Client با آخرین messageId ادامه می‌دهد.

**Follow-up questions** #474 چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 474. WebSocket delivery — When can messages be coalesced?

چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟

> برای قیمت لحظه‌ای آخرین مقدار هر نماد کافیه. معاملات قطعی رو حذف نمی‌کنم. Coalescing برای State Update قابل جایگزینی مجاز است، چون آخرین مقدار معنای کافی دارد. Eventهای تراکنشی، پیام چت و رخدادهایی که هر کدام اثر مستقل دارند نباید ادغام و حذف شوند.

**Example** قیمت لحظه‌ای یک نماد را به آخرین مقدار محدود می‌کنم، ولی تک‌تک معاملات را پایدار نگه می‌دارم.

**Follow-up questions** #473 چطور Client کند در WebSocket را مدیریت کنیم؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 475. WebSocket delivery — What does an application ACK prove?

ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

> فقط مرحلهٔ تعریف‌شده در قرارداد مثل ذخیرهٔ پیام رو تأیید می‌کنه. Application ACK فقط چیزی را ثابت می‌کند که Contract تعریف کرده، مثل دریافت، Render یا Commit پایدار. برای اطمینان از ثبت پیام، ACK را پس از ذخیره موفق همراه شناسه می‌فرستم.

**Example** ACK messageId=42 پس از Commit ChatMessage، نه صرفاً رسیدن Frame به Socket.

**Follow-up questions** #474 چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟ · #476 چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟

## 476. WebSocket delivery — How do you avoid reconnect storms?

چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟

> وقفهٔ افزایشی با پراکندگی تصادفی و سقف تلاش می‌ذارم. Reconnect همزمان پس از قطعی می‌تواند Auth، Gateway و Broker را اشباع کند. Exponential Backoff همراه Jitter، سقف Attempt و Resumption از Cursor فشار را کنترل می‌کند.

**Example** هزار Client بعد از Deploy با فاصله تصادفی دوباره وصل می‌شوند، نه همه در ثانیه صفر.

**Follow-up questions** #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟ · #477 چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

## 477. WebSocket delivery — How do you drain live sockets before rollout?

چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

> اتصال تازه رو نمی‌پذیرم و به کلاینت‌ها فرصت اتصال مجدد و ادامه از cursor می‌دم. Pod را از Readiness خارج می‌کنم، اتصال جدید نمی‌پذیرم و فرصت Drain با Deadline می‌دهم. Client باید Reconnect و Replay از آخرین Cursor داشته باشد.

**Example** قبل از SIGTERM، Server پیام reconnect می‌فرستد و پس از Grace Period اتصال‌های باقی‌مانده را می‌بندد.

**Follow-up questions** #476 چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 478. Server-sent events — Which content type does SSE require?

**Scenario** صفحهٔ وضعیت پردازش باید بعد از قطع شبکه از مرحلهٔ ۲۳ ادامه پیدا کند.

SSE به چه Content-Typeی نیاز دارد؟

> پاسخ جریان با text/event-stream و متن UTF-8 فرستاده می‌شه. SSE یک جریان HTTP متنی Server-to-Client با Content-Type: text/event-stream و UTF-8 است. Cache و Proxy Buffering باید به‌صورت مناسب تنظیم و ارتباط در صورت نیاز Flush شود.

**Example** GET /events پاسخ 200 با text/event-stream و رویدادهای متوالی می‌دهد.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #482 چطور اتصال بیکار SSE را زنده نگه داریم؟

## 479. Server-sent events — How do you delimit an SSE event?

مرز هر رویداد SSE چطور مشخص می‌شود؟

> فیلدهای id و data رو با خط جدید و پایان رویداد رو با خط خالی جدا می‌کنم. هر Event از فیلدهایی مثل data، id، event و خط خالی پایانی تشکیل می‌شود. چند خط data با newline ترکیب می‌شوند و id برای ادامه بعدی مفید است.

**Example** id: 42 و data: {"status":"paid"} و سپس خط خالی یک رویداد کامل می‌سازد.

**Follow-up questions** #478 SSE به چه Content-Typeی نیاز دارد؟ · #480 هدر Last-Event-ID چه کاربردی دارد؟

## 480. Server-sent events — What does Last-Event-ID provide?

هدر Last-Event-ID چه کاربردی دارد؟

> نقطهٔ ادامه رو می‌ده. سرور برای بازپخش باید رویدادها رو نگه داشته باشه. Browser با Last-Event-ID می‌تواند پس از Reconnect شناسه آخرین رویداد را اعلام کند. Server باید Event History محدود و سیاست Gap داشته باشد؛ اگر تاریخچه از دست رفته است Snapshot تازه می‌دهد.

**Example** Client با id=42 وصل می‌شود و Server رویدادهای بعد از 42 را Replay می‌کند.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #481 چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟

## 481. Server-sent events — Why do events arrive in bursts?

چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟

> بافر پروکسی یا فشرده‌سازی ممکنه خروجی رو جمع کند. flush و تنظیم واسطه رو بررسی می‌کنم. در SSE ممکن است Proxy/CDN، Compression یا Buffer داخلی به جای ارسال فوری چند Event را یکجا Flush کند. تنظیم بافر، flush، Content-Type و مشاهده زمان تولید تا دریافت لازم است.

**Example** با مقایسه timestamp هر Event در Server و Browser علت دریافت دسته‌ای را پیدا می‌کنم.

**Follow-up questions** #480 هدر Last-Event-ID چه کاربردی دارد؟ · #482 چطور اتصال بیکار SSE را زنده نگه داریم؟

## 482. Server-sent events — How do you keep an idle SSE connection alive?

چطور اتصال بیکار SSE را زنده نگه داریم؟

> نظر دوره‌ای در جریان می‌فرستم و timeout پروکسی رو با فاصلهٔ آن هماهنگ می‌کنم. ارسال Comment خالی SSE مثل : heartbeat بدون ایجاد رویداد کاربردی، Connection را فعال نگه می‌دارد. فاصله heartbeat باید کمتر از Idle Timeout مسیر باشد و قطع ارتباط پایش شود.

**Example** هر 15 ثانیه Comment heartbeat می‌فرستم و Idle Timeout Gateway را متناسب تنظیم می‌کنم.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #478 SSE به چه Content-Typeی نیاز دارد؟

## 483. API gateway — What belongs in a gateway?

**Scenario** یک فروشگاه هم اپ موبایل دارد هم پنل مدیریتی و یک سرویس پرداخت SOAP قدیمی.

چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

> API Gateway نقطه ورود مشترک درخواست‌های Client به چند سرویس Backend است. وظایف مناسب آن شامل Routing، TLS Termination، Authentication اولیه، Rate Limiting، ثبت Request ID، Observability و در صورت نیاز تبدیل Protocol یا تجمیع سبک پاسخ‌هاست. Authorization وابسته به منبع و قواعد Business مثل محاسبه قیمت، موجودی و مجوز تغییر سفارش باید در سرویس مالک آن داده هم اعمال شوند. Gateway رو تا حد امکان Stateless و با چند Instance پشت Load Balancer طراحی می‌کنم، چون خود Gateway در صورت خرابی می‌تونه Single Point of Failure ایجاد کنه. همچنین Timeout، محدودیت اندازه درخواست و رفتار Retry رو به شکلی تعیین می‌کنم که فشار به سرویس‌های داخلی منتقل نشه.

**Example** Gateway درخواست‌های /orders رو به Order Service و /payments رو به Payment Service می‌فرسته و Token را اعتبارسنجی می‌کنه. خود Order Service بررسی می‌کنه کاربر مجاز به تغییر همان سفارش هست یا نه.

**Follow-up questions** #484 چرا Backend for Frontend معرفی می‌کنیم؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

## 484. API gateway — Why introduce a BFF?

چرا Backend for Frontend معرفی می‌کنیم؟

> پنل مدیریت شاید تمام جزئیات سفارش رو بخواهد ولی موبایل فقط مبلغ و وضعیت رو نشان بدهد. با BFF می‌شه برای هر کدام پاسخ مناسب خودش رو ساخت. BFF قرارداد مخصوص تجربه Client را از قراردادهای سرویس دامنه جدا می‌کند و می‌تواند Round Trip و Over-fetching را کم کند. Business Rule اصلی باید در سرویس مالک باقی بماند.

**Example** Mobile BFF خلاصه سفارش و Admin BFF جزئیات مالی مجاز را برمی‌گرداند.

**Follow-up questions** #483 چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

## 485. API gateway — What does a SOAP WSDL describe?

WSDL در SOAP چه چیزی را توصیف می‌کند؟

> عملیات، پیام‌ها، نوع داده، binding و نشانی سرویس رو به‌صورت قرارداد ماشین‌خوان توصیف می‌کنه. WSDL قرارداد ساختاری SOAP را برای Operation، Message و Binding مشخص می‌کند و تولید Client/Server را ممکن می‌سازد. تغییر ناسازگار باید با نسخه و Contract Test مدیریت شود.

**Example** Adapter پرداخت از WSDL برای ساخت Client تایپ‌شده سرویس قدیمی استفاده می‌کند.

**Follow-up questions** #486 خطای SOAP را چطور به REST نگاشت کنیم؟ · #484 چرا Backend for Frontend معرفی می‌کنیم؟

## 486. API gateway — How do SOAP faults map to REST?

خطای SOAP را چطور به REST نگاشت کنیم؟

> علت دامنه رو به وضعیت و کد پایدار نگاشت می‌کنم و جزئیات داخلی تأمین‌کننده رو پنهان نگه می‌دارم. SOAP Fault می‌تواند خطای دامنه یا زیرساخت باشد. علت را به HTTP status و Error Code پایدار API خود نگاشت و Trace داخلی را برای بررسی ثبت می‌کنم.

**Example** Fault موجودی ناکافی به 409، قطع سرویس SOAP به 502 یا 503 مطابق نوع شکست نگاشت می‌شود.

**Follow-up questions** #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟ · #487 چطور سازگاری Gateway را تست کنیم؟

## 487. API gateway — How do you test gateway compatibility?

چطور سازگاری Gateway را تست کنیم؟

> نمونه‌های واقعی قرارداد رو از هر دو سمت اجرا و وضعیت، بدنه، سرآیند و مهلت رو مقایسه می‌کنم. Contract Test از دید Client و Adapter، داده موفق، Failure، Fault، Timeout و Authentication را بررسی می‌کند. نسخه‌های قدیمی و جدید قرارداد را در CI و محیط Integration اعتبارسنجی می‌کنم.

**Example** Adapter SOAP-to-REST را با پاسخ واقعی نمونه و Fault ثبت‌شده تست می‌کنم تا تغییر WSDL باعث شکست Client نشود.

**Follow-up questions** #486 خطای SOAP را چطور به REST نگاشت کنیم؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

## 2000. How do you troubleshoot rising HTTP 502 and 504 errors under load?

هنگام ترافیک زیاد خطاهای 502 و 504 زیاد شده‌اند. چطور عیب‌یابی می‌کنی؟

> زمان اتصال، TLS، انتظار در Pool، پاسخ Upstream و Timeout هر Hop را با Trace و لاگ Proxy بررسی می‌کنم. 502 اغلب به پاسخ نامعتبر یا مشکل ارتباط با Upstream و 504 به پایان مهلت Upstream اشاره دارد. باید رفتار دقیق Proxy را بررسی کرد، سپس گلوگاه، Timeout، Retry و پذیرش بار را هماهنگ کرد.

**Example** از Trace می‌بینم Gateway هنگام دریافت Connection از Upstream منتظر می‌ماند؛ سقف اتصال و Deadline را با ظرفیت واقعی تنظیم می‌کنم.

**Follow-up** 502، 504، bad gateway، gateway timeout، upstream، saturation.

**کلیدواژه‌ها** 502، 504، bad gateway، gateway timeout، upstream، saturation

## 2027. How do you define end-to-end timeout, retry and rate-limit policies for large APIs?

برای سامانهٔ بزرگ API چگونه Timeout، Retry و Rate Limit را سراسری طراحی می‌کنی؟

> Deadline کاربر را نقطهٔ شروع قرار می‌دهم و بودجهٔ زمان را برای Gateway، سرویس‌ها و وابستگی‌ها تخصیص می‌دهم. Retry به مالک مشخص و عملیات ایمن یا Idempotent محدود می‌شود. Rate Limit براساس Tenant و مسیر و Admission Control براساس ظرفیت تعیین می‌شود. لغو کار رهاشده، خطای قابل فهم و پایش اشباع، درخواست تکراری و Latency از اصول مشترک‌اند.

**Example** از بودجه ۸۰۰ms کاربر ۶۰۰ms را به Downstream اختصاص می‌دهم، فقط یک لایه Retry محدود دارد و Rate Limit هر Tenant مستقل است.

**Follow-up** deadline propagation، retry budget، rate limit، admission control.

**کلیدواژه‌ها** deadline propagation، retry budget، rate limit، admission control

## 2028. How do you reduce connection latency in a multi-region network?

برای کاهش زمان اتصال در شبکهٔ چندمنطقه‌ای چه راهبردی انتخاب می‌کنی؟

> Latency را به DNS، اتصال، TLS، انتظار Proxy و اجرای سرویس تفکیک می‌کنم. نزدیکی جغرافیایی Endpoint، Connection Reuse، CDN برای دادهٔ مجاز و HTTP/2 یا HTTP/3 در صورت پشتیبانی را با بار واقعی آزمایش می‌کنم. ملاحظات مالکیت و سازگاری داده، امنیت ارتباط، Failover و اثر هزینه بر تصمیم مقدم‌اند.

**Example** DNS، TCP، TLS و زمان پاسخ را جدا اندازه می‌گیرم و با Endpoint نزدیک، Connection Reuse و CDN مناسب p95 را مقایسه می‌کنم.

**Follow-up** multi region، DNS، TLS، connection reuse، HTTP/3، CDN.

**کلیدواژه‌ها** multi region، DNS، TLS، connection reuse، HTTP/3، CDN

## 2063. What happens from entering a URL in a browser until receiving the HTTP response?

از لحظه وارد کردن URL در مرورگر تا دریافت Response چه اتفاقاتی رخ می‌دهد؟

> Browser ابتدا URL را Parse و Policy، Cache و احتمال نیاز به Redirect را بررسی می‌کند. در صورت نیاز DNS نام میزبان را Resolve می‌کند، سپس به Endpoint اتصال TCP یا QUIC برقرار و برای HTTPS دست‌دهی TLS و اعتبارسنجی مدرک را انجام می‌دهد. Request HTTP با Method، Path و Headerها ارسال می‌شود و ممکن است از CDN، Reverse Proxy، Load Balancer و Gateway عبور کند. Backend درخواست را Route، Authenticate، Validate و Process می‌کند و در صورت نیاز DB یا Cache را می‌خواند. Response با Status، Headers و Body برمی‌گردد؛ Browser بر اساس Cache Policy آن را ذخیره و در صورت HTML، منابع وابسته را بارگیری و صفحه را Render می‌کند. Connection Reuse و HTTP/2 یا HTTP/3 برخی مراحل را تغییر می‌دهند.

**Example** اگر TTFB بالا باشد، DNS، اتصال، TLS، زمان Gateway و زمان Backend را با Network Timing و Trace تفکیک می‌کنم.

**Follow-up** DNS، TCP، QUIC، TLS، HTTP request، CDN، TTFB، browser.

**کلیدواژه‌ها** DNS، TCP، QUIC، TLS، HTTP request، CDN، TTFB، browser

## 2068. How do reverse proxies, load balancers and API gateways differ?

تفاوت Reverse Proxy، Load Balancer و API Gateway چیست؟

> Reverse Proxy در سمت سرور درخواست Client را دریافت و به Backend منتقل می‌کند و می‌تواند TLS Termination، Cache یا Routing انجام دهد. Load Balancer هدف اصلی‌اش توزیع ترافیک بین Instanceهای سالم با الگوریتم و Health Check است. API Gateway نقش ورودی APIها را با Routing سطح مسیر، Authentication اولیه، Rate Limit، قراردادها و Observability گسترش می‌دهد. این نقش‌ها ممکن است در یک محصول هم‌پوشانی داشته باشند، اما مسئولیت منطقی متفاوت است. برای High Availability خود لایه ورود نیز چند Instance و مسیر Failover نیاز دارد و Business Authorization حساس در سرویس مالک اجرا می‌شود.

**Example** Edge، TLS را Terminate می‌کند؛ Gateway مسیر /orders را انتخاب می‌کند و Load Balancer ترافیک را بین Podهای سالم OrderService تقسیم می‌کند.

**Follow-up** reverse proxy، load balancer، API gateway، routing، TLS termination.

**کلیدواژه‌ها** reverse proxy، load balancer، API gateway، routing، TLS termination
---
برای مطالعهٔ بیشتر · [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [Socket.IO](https://socket.io/docs/v4/using-multiple-nodes/) · [Shopify Engineering](https://shopify.engineering/building-resilient-graphql-apis-using-idempotency) · [Stripe](https://stripe.com/blog/idempotency) · [gRPC deadlines](https://grpc.io/docs/guides/deadlines/)

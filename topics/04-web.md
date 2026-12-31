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

> اول فیلد تازه رو کنار فیلد قبلی می‌دم. وقتی با آمار مصرف مطمئن شدم کلاینت‌های قدیمی مهاجرت کرده‌اند، قبلی رو حذف می‌کنم. اگر این دو قرارداد هم‌زمان قابل پشتیبانی نباشن مسیر نسخه‌دار می‌دم.

اگر price عددی به money شامل واحد پول تبدیل شود، ابتدا هر دو رو می‌دم. با متریک نسخه و مهاجرت کلاینت موبایل دربارهٔ حذف نسخهٔ قبلی تصمیم می‌گیرم.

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

> پس از ثبت قطعی با 201 و Location منبع جدید پاسخ می‌دم.

**Follow-up questions** #403 چه زمانی Client باید URI منبع را تعیین کند؟ · #404 لغو سفارش را چطور در API مدل کنیم؟

## 403. REST resource design — When should a client choose the URI?

چه زمانی Client باید URI منبع را تعیین کند؟

> اگر شناسه از قبل مشخص و جایگزینی کامل مجاز است PUT روی همان مسیر مناسبه.

**Follow-up questions** #402 Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟ · #404 لغو سفارش را چطور در API مدل کنیم؟

## 404. REST resource design — How do you represent cancellation?

لغو سفارش را چطور در API مدل کنیم؟

> برای لغو دارای دلیل و سابقه، منبع cancellation زیر سفارش می‌سازم.

**Follow-up questions** #403 چه زمانی Client باید URI منبع را تعیین کند؟ · #405 کد HTTP 204 چه زمانی مناسب است؟

## 405. REST resource design — When is 204 useful?

کد HTTP 204 چه زمانی مناسب است؟

> وقتی عملیات کامل شده و بدنهٔ پاسخ لازم نیست. همراه آن JSON نمی‌فرستم.

**Follow-up questions** #404 لغو سفارش را چطور در API مدل کنیم؟ · #406 آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟

## 406. REST resource design — Should GET update business state?

آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟

> خیر. پیش‌خوانی یا اجرای دوبارهٔ GET نباید باعث خرید یا حذف شود.

**Follow-up questions** #405 کد HTTP 204 چه زمانی مناسب است؟ · #407 چه زمانی Nested URL به طراحی REST کمک می‌کند؟

## 407. REST resource design — When does a nested URL help?

چه زمانی Nested URL به طراحی REST کمک می‌کند؟

> وقتی هویت فرزند وابسته به والد است، مسیر orders/42/items/3 مالکیت منطقی رو روشن می‌کنه.

**Follow-up questions** #406 آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟ · #405 کد HTTP 204 چه زمانی مناسب است؟

## 408. HTTP representation — Accept or Content-Type?

**Scenario** کلاینت JSON فارسی می‌خواد ولی سرور برای بعضی منابع فقط فایل PDF دارد.

تفاوت Accept و Content-Type چیست؟

> کلاینت با Accept می‌گوید چه قالبی رو می‌تونه تحویل بگیرد. Content-Type می‌گوید بدنه‌ای که همین الان فرستاده‌ایم واقعاً چه قالبی دارد. مثلاً می‌شه JSON فرستاد و PDF خواست.

**Follow-up questions** #409 چه زمانی کد 406 بدهیم؟ · #410 چه زمانی کد 415 بدهیم؟

## 409. HTTP representation — When is 406 appropriate?

چه زمانی کد 406 بدهیم؟

> وقتی سرور قالب پذیرفتنی برای پاسخ ندارد و خواستهٔ کلاینت رو الزام می‌داند.

**Follow-up questions** #410 چه زمانی کد 415 بدهیم؟ · #408 تفاوت Accept و Content-Type چیست؟

## 410. HTTP representation — When is 415 appropriate?

چه زمانی کد 415 بدهیم؟

> وقتی قالب یا رمزگذاری بدنهٔ ارسالی توسط endpoint پشتیبانی نمی‌شه.

**Follow-up questions** #409 چه زمانی کد 406 بدهیم؟ · #411 زبان پاسخ HTTP را چطور تعیین کنیم؟

## 411. HTTP representation — How is response language selected?

زبان پاسخ HTTP را چطور تعیین کنیم؟

> زبان‌های مطلوب Accept-Language رو با زبان‌های موجود تطبیق می‌دم و Content-Language می‌ذارم.

**Follow-up questions** #410 چه زمانی کد 415 بدهیم؟ · #412 هدر Vary چه کاربردی دارد؟

## 412. HTTP representation — Why send Vary?

هدر Vary چه کاربردی دارد؟

> تا cache نمایش متفاوت بر اساس سرآیند مؤثر مثل زبان رو به کاربر اشتباه ندهد.

**Follow-up questions** #411 زبان پاسخ HTTP را چطور تعیین کنیم؟ · #410 چه زمانی کد 415 بدهیم؟

## 413. Conditional requests — How does If-None-Match reduce bandwidth?

**Scenario** فهرست قیمت یک مگابایت است و هر دقیقه خوانده می‌شه ولی روزی دو بار تغییر دارد.

If-None-Match چطور مصرف پهنای باند را کم می‌کند؟

> کلاینت ETag قبلی رو می‌فرستد و در نبود تغییر 304 بدون بدنه می‌گیره.

**Follow-up questions** #414 تفاوت ETag قوی و ضعیف چیست؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 414. Conditional requests — Strong or weak ETag?

تفاوت ETag قوی و ضعیف چیست؟

> قوی برای تطابق بایت و پیش‌شرط ویرایش، ضعیف برای نمایش‌های معادل معنایی مناسبه.

**Follow-up questions** #413 If-None-Match چطور مصرف پهنای باند را کم می‌کند؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 415. Conditional requests — When is Last-Modified insufficient?

چه زمانی Last-Modified کافی نیست؟

> چند ویرایش در یک ثانیه ممکنه زمان یکسان داشته باشن. نسخهٔ دقیق بهتر است.

**Follow-up questions** #414 تفاوت ETag قوی و ضعیف چیست؟ · #416 آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟

## 416. Conditional requests — Can a client create only if absent?

آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟

> در مسیر معلوم با If-None-Match و ستاره ایجاد رو به نبود نمایش فعلی مشروط می‌کنم.

**Follow-up questions** #415 چه زمانی Last-Modified کافی نیست؟ · #417 متد HEAD چه کاربردی دارد؟

## 417. Conditional requests — Why use HEAD?

متد HEAD چه کاربردی دارد؟

> اگر بخواهم قبل از دانلود حجم فایل یا ETag آن رو ببینم، HEAD می‌فرستم تا فقط سرآیند پاسخ رو بگیرم.

**Follow-up questions** #416 آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟ · #415 چه زمانی Last-Modified کافی نیست؟

## 418. Redirects — When is 303 useful?

**Scenario** مسیر آپلود جابه‌جا شده و ارسال فرم پرداخت هم باید بعد از موفقیت صفحهٔ رسید رو نشان دهد.

چه زمانی از Redirect با کد 303 استفاده کنیم؟

> بعد از POST کاربر با GET به رسید می‌رود و refresh ارسال فرم رو تکرار نمی‌کنه.

**Follow-up questions** #419 چرا Redirect با کد 307 را انتخاب کنیم؟ · #420 تفاوت 308 و 307 چیست؟

## 419. Redirects — Why choose 307?

چرا Redirect با کد 307 را انتخاب کنیم؟

> اگر آدرس آپلود موقتاً عوض شده و کلاینت باید همان POST رو با همان فایل دوباره به مقصد معتبر بفرستد، 307 مناسبه.

**Follow-up questions** #420 تفاوت 308 و 307 چیست؟ · #418 چه زمانی از Redirect با کد 303 استفاده کنیم؟

## 420. Redirects — How does 308 differ from 307?

تفاوت 308 و 307 چیست؟

> انتقال دائم با حفظ متد است و اثر کش آن رو پیش از انتشار بررسی می‌کنم.

**Follow-up questions** #419 چرا Redirect با کد 307 را انتخاب کنیم؟ · #421 چرا برای POST به 301 تکیه نکنیم؟

## 421. Redirects — Why not rely on 301 for a POST?

چرا برای POST به 301 تکیه نکنیم؟

> بعضی کلاینت‌ها در دنبال کردن مسیر متد رو به GET تغییر می‌دن.

**Follow-up questions** #420 تفاوت 308 و 307 چیست؟ · #422 چطور جلوی حلقه Redirect را بگیریم؟

## 422. Redirects — How do you avoid redirect loops?

چطور جلوی حلقه Redirect را بگیریم؟

> مبدأ، scheme و host معتبر رو پشت پروکسی درست تفسیر و مسیر نهایی رو تست می‌کنم.

**Follow-up questions** #421 چرا برای POST به 301 تکیه نکنیم؟ · #420 تفاوت 308 و 307 چیست؟

## 423. File transfer — How does a client resume a download?

**Scenario** دانلود ویدیوی ۲ گیگابایتی بعد از ۶۰۰ مگابایت قطع شده است.

کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟

> بازهٔ بایت باقی‌مانده رو با Range درخواست و وضعیت و Content-Range رو بررسی می‌کنه.

**Follow-up questions** #424 وضعیت 206 در HTTP چیست؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 424. File transfer — What does 206 mean?

وضعیت 206 در HTTP چیست؟

> سرور فقط بازهٔ پذیرفته‌شدهٔ نمایش رو فرستاده است.

**Follow-up questions** #423 کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 425. File transfer — How do you avoid joining different file versions?

چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

> با If-Range و اعتبارسنج قوی مطمئن می‌شوم در صورت تغییر، فایل کامل دریافت شود.

**Follow-up questions** #424 وضعیت 206 در HTTP چیست؟ · #426 HTTP 416 چه معنی دارد؟

## 426. File transfer — What does 416 indicate?

HTTP 416 چه معنی دارد؟

> بازهٔ خواسته‌شده با طول فعلی فایل سازگار نیست. اندازه و نسخه رو دوباره می‌خوانم.

**Follow-up questions** #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟ · #427 چرا پاسخ فایل را Stream کنیم؟

## 427. File transfer — Why stream the response?

چرا پاسخ فایل را Stream کنیم؟

> تا مصرف حافظه متناسب با بافر باشه و مقصد کند فشار برگشتی ایجاد کند.

**Follow-up questions** #426 HTTP 416 چه معنی دارد؟ · #425 چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

## 428. Upload API — How do signed upload URLs help?

**Scenario** برای فایل بزرگ، مرورگر قطعه‌ها رو مستقیم در فضای ذخیره‌سازی می‌نویسد.

Signed Upload URL چه کمکی می‌کند؟

> اجازهٔ محدود به مسیر، عملیات و زمان می‌دم تا بایت‌ها از API اصلی عبور نکنند.

**Follow-up questions** #429 چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 429. Upload API — How do you resume multipart uploads?

چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟

> شناسهٔ upload و شماره و تأیید قطعه‌های موفق رو نگه می‌دارم و فقط باقی رو می‌فرستم.

**Follow-up questions** #428 Signed Upload URL چه کمکی می‌کند؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 430. Upload API — How do you know an upload is complete?

چطور مطمئن شویم آپلود کامل شده است؟

> پس از نهایی‌سازی، اندازه و یکپارچگی و مالکیت رو سمت سرور کنترل می‌کنم.

**Follow-up questions** #429 چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟ · #431 با قطعه‌های رهاشده آپلود چه کنیم؟

## 431. Upload API — What happens to abandoned parts?

با قطعه‌های رهاشده آپلود چه کنیم؟

> برای قطعه‌های ناقص سیاست پاک‌سازی بعد از مهلت می‌ذارم.

**Follow-up questions** #430 چطور مطمئن شویم آپلود کامل شده است؟ · #432 در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

## 432. Upload API — What should 413 trigger?

در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

> کلاینت اندازه رو کم یا مسیر آپلود مناسب رو انتخاب می‌کنه. تکرار همان بدنه بی‌فایده است.

**Follow-up questions** #431 با قطعه‌های رهاشده آپلود چه کنیم؟ · #430 چطور مطمئن شویم آپلود کامل شده است؟

## 433. HTTP transport — What does keep-alive save?

**Scenario** بارگذاری صفحه به ۵۰ درخواست کوچک روی شبکهٔ موبایل وابسته است.

Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟

> استفادهٔ مجدد از اتصال هزینهٔ برقراری TCP و TLS رو کم می‌کنه.

**Follow-up questions** #434 Multiplexing در HTTP/2 چگونه کار می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 434. HTTP transport — How does HTTP/2 multiplexing work?

Multiplexing در HTTP/2 چگونه کار می‌کند؟

> فریم‌های چند جریان روی یک اتصال درهم ارسال و با شناسهٔ جریان جدا می‌شن.

**Follow-up questions** #433 Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 435. HTTP transport — Why can HTTP/2 streams still stall together?

چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

> گم شدن یک بستهٔ TCP تحویل دادهٔ مرتب اتصال رو تا بازیابی عقب می‌اندازد.

**Follow-up questions** #434 Multiplexing در HTTP/2 چگونه کار می‌کند؟ · #436 HTTP/3 چه تغییری ایجاد می‌کند؟

## 436. HTTP transport — What does HTTP/3 change?

HTTP/3 چه تغییری ایجاد می‌کند؟

> جریان‌های QUIC تحویل مستقل دارند. از دست رفتن دادهٔ یک جریان لزوماً بقیه رو منتظر نمی‌گذارد.

**Follow-up questions** #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟ · #437 چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟

## 437. HTTP transport — Why limit outbound connections?

چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟

> تا یک مقصد کند همهٔ سوکت‌ها و حافظهٔ سرویس رو اشغال نکند.

**Follow-up questions** #436 HTTP/3 چه تغییری ایجاد می‌کند؟ · #435 چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

## 438. API retries — Which failures are retry candidates?

**Scenario** موبایل هنگام ثبت سفارش با قطع موقت اینترنت مواجه شده است.

کدام خطاهای API قابل Retry هستند؟

> قطع گذرا، 503 و 429 رو فقط در عملیات امن برای تکرار و با مهلت محدود بررسی می‌کنم.

**Follow-up questions** #439 هدر Retry-After چه محتوایی داشته باشد؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 439. API retries — What should Retry-After contain?

هدر Retry-After چه محتوایی داشته باشد؟

> مدت انتظار بر حسب ثانیه یا تاریخ HTTP برای تلاش بعدی.

**Follow-up questions** #438 کدام خطاهای API قابل Retry هستند؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 440. API retries — Where should retries live?

Retry را در کدام لایه API قرار دهیم؟

> یک لایهٔ مسئول با اطلاع از معنای عملیات و مهلت کل تصمیم می‌گیره.

**Follow-up questions** #439 هدر Retry-After چه محتوایی داشته باشد؟ · #441 چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟

## 441. API retries — How do you detect key reuse with new data?

چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟

> اثر انگشت دادهٔ معنادار رو کنار کلید ذخیره و در اختلاف درخواست رو رد می‌کنم.

**Follow-up questions** #440 Retry را در کدام لایه API قرار دهیم؟ · #442 چه زمانی رکورد Idempotency منقضی شود؟

## 442. API retries — When can an idempotency record expire?

چه زمانی رکورد Idempotency منقضی شود؟

> پس از پنجرهٔ تضمین‌شدهٔ تکرار، با محافظ مستقل دامنه برای عملیات حساس.

**Follow-up questions** #441 چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟ · #440 Retry را در کدام لایه API قرار دهیم؟

## 443. API errors — How do you structure machine-readable errors?

**Scenario** سفارش شامل دو قلم نامعتبر و یک شناسهٔ مشتری ناشناخته است.

چطور خطای قابل فهم برای ماشین طراحی کنیم؟

> با application/problem+json نوع پایدار، عنوان، وضعیت و جزئیات مجاز می‌فرستم.

**Follow-up questions** #444 چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 444. API errors — How do you identify invalid fields?

چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟

> برای هر خطا مسیر فیلد و کد ثابت مثل items[1].quantity می‌دم.

**Follow-up questions** #443 چطور خطای قابل فهم برای ماشین طراحی کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 445. API errors — Why separate message from error code?

چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

> متن قابل ترجمه است ولی منطق کلاینت نباید با تغییر متن بشکند.

**Follow-up questions** #444 چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟ · #446 چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟

## 446. API errors — How do you correlate support reports?

چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟

> شناسهٔ درخواست در پاسخ و لاگ ساختاریافته ثبت می‌شه تا مسیر خطا پیدا شود.

**Follow-up questions** #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟ · #447 آیا Stack Trace در پاسخ API نمایش داده شود؟

## 447. API errors — Should API responses include stack traces?

آیا Stack Trace در پاسخ API نمایش داده شود؟

> خیر. جزئیات فنی در لاگ کنترل‌شده و پیام قابل اقدام در پاسخ می‌مونه.

**Follow-up questions** #446 چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟ · #445 چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

## 448. GraphQL execution — What does a resolver do?

**Scenario** صفحهٔ سفارش شامل نام مشتری و چندین قلم است و یکی از سرویس‌های جانبی پاسخ نمی‌ده.

Resolver در GraphQL چه کاری انجام می‌دهد؟

> وقتی کلاینت فیلد customer رو برای یک سفارش می‌خواد، resolver آن فیلد شناسهٔ مشتری رو از سفارش می‌گیره و اطلاعات لازم رو برمی‌گرداند.

**Follow-up questions** #451 چطور مشکل N+1 در Resolverها را حل کنیم؟ · #449 چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟

## 449. GraphQL execution — Why can HTTP 200 contain errors?

چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟

> اجرای بخشی از query ممکنه موفق باشه. کلاینت باید data و errors رو با هم بخواند.

**Follow-up questions** #448 Resolver در GraphQL چه کاری انجام می‌دهد؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 450. GraphQL execution — How does null bubbling work?

Null Bubbling در GraphQL چطور کار می‌کند؟

> خطای فیلد non-null تا نزدیک‌ترین والد nullable بالا می‌رود و ممکنه کل data رو null کند.

**Follow-up questions** #449 چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟ · #451 چطور مشکل N+1 در Resolverها را حل کنیم؟

## 451. GraphQL execution — How do you prevent resolver N+1?

چطور مشکل N+1 در Resolverها را حل کنیم؟

> شناسه‌ها رو در DataLoader مخصوص درخواست دسته‌بندی و نتیجه رو به ترتیب کلید برمی‌گردانم.

**Follow-up questions** #448 Resolver در GraphQL چه کاری انجام می‌دهد؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 452. GraphQL execution — Why avoid global DataLoader instances?

چرا DataLoader را به شکل نمونه Global استفاده نکنیم؟

> کش مشترک بدون مرز هویت می‌تونه دادهٔ کاربر دیگر یا مقدار کهنه رو برگرداند.

**Follow-up questions** #451 چطور مشکل N+1 در Resolverها را حل کنیم؟ · #450 Null Bubbling در GraphQL چطور کار می‌کند؟

## 453. GraphQL schema — How do you retire a field?

**Scenario** اپ قدیمی از price استفاده می‌کنه و نسخهٔ جدید مبلغ همراه واحد ارز می‌خواد.

چطور فیلد GraphQL را به‌تدریج حذف کنیم؟

> جایگزین رو اضافه، قبلی رو deprecated و استفادهٔ واقعی رو پیش از حذف اندازه می‌گیرم.

**Follow-up questions** #454 اجباری شدن یک Input چه هزینه‌ای دارد؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 454. GraphQL schema — What is the cost of a required input?

اجباری شدن یک Input چه هزینه‌ای دارد؟

> اجباری کردن ورودی بدون پیش‌فرض درخواست موجود فاقد آن رو می‌شکند.

**Follow-up questions** #453 چطور فیلد GraphQL را به‌تدریج حذف کنیم؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 455. GraphQL schema — Are mutation fields automatically transactional?

آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

> خیر. ترتیب سری فیلدهای ریشهٔ mutation تضمین تراکنش دیتابیس نیست.

**Follow-up questions** #454 اجباری شدن یک Input چه هزینه‌ای دارد؟ · #456 چطور Queryهای پرهزینه GraphQL را محدود کنیم؟

## 456. GraphQL schema — How do you limit expensive queries?

چطور Queryهای پرهزینه GraphQL را محدود کنیم؟

> عمق، تعداد آیتم و هزینهٔ resolver رو با بودجهٔ درخواست محدود می‌کنم.

**Follow-up questions** #457 Persisted Query چه کاربردی دارد؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 457. GraphQL schema — Why use persisted queries?

Persisted Query چه کاربردی دارد؟

> شناسهٔ query شناخته‌شده حجم درخواست رو کم و کنترل عملیات مجاز رو ساده می‌کنه.

**Follow-up questions** #456 چطور Queryهای پرهزینه GraphQL را محدود کنیم؟ · #455 آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

## 458. gRPC streaming — When is unary RPC enough?

**Scenario** یک عامل سنجش دما دادهٔ پیوسته می‌فرستد و تنظیمات هم از مرکز دریافت می‌کنه.

چه زمانی Unary RPC در gRPC کافی است؟

> برای خواندن آخرین دمای یک حسگر، یک درخواست و یک پاسخ کافیه. این همان unary RPC است.

**Follow-up questions** #459 Server Streaming در gRPC چیست؟ · #460 Client Streaming در gRPC چیست؟

## 459. gRPC streaming — What is server streaming?

Server Streaming در gRPC چیست؟

> یک درخواست می‌رسد و سرور چند پاسخ متوالی مثل تاریخچهٔ اندازه‌گیری می‌ده.

**Follow-up questions** #458 چه زمانی Unary RPC در gRPC کافی است؟ · #460 Client Streaming در gRPC چیست؟

## 460. gRPC streaming — What is client streaming?

Client Streaming در gRPC چیست؟

> کلاینت مجموعه‌ای از داده‌ها می‌فرستد و یک نتیجهٔ نهایی می‌گیره.

**Follow-up questions** #459 Server Streaming در gRPC چیست؟ · #461 چه زمانی Bidirectional Streaming مفید است؟

## 461. gRPC streaming — When is bidirectional streaming useful?

چه زمانی Bidirectional Streaming مفید است؟

> وقتی دو طرف مستقل و هم‌زمان پیام می‌فرستند و نیاز به نوبت‌بندی ندارند.

**Follow-up questions** #460 Client Streaming در gRPC چیست؟ · #462 آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟

## 462. gRPC streaming — Is ordering global across streams?

آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟

> نه. ترتیب پیام در هر جهت همان فراخوانی حفظ می‌شه. میان جریان‌ها به شمارهٔ توالی نیاز دارم.

**Follow-up questions** #461 چه زمانی Bidirectional Streaming مفید است؟ · #460 Client Streaming در gRPC چیست؟

## 463. gRPC reliability — What deadline reaches the next hop?

**Scenario** سرویس سفارش ۵۰۰ میلی‌ثانیه بودجه دارد و ۳۲۰ میلی‌ثانیه برای احراز هویت مصرف کرده است.

چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟

> حداکثر از زمان باقی‌ماندهٔ ۱۸۰ میلی‌ثانیه با کسر زمان برگشت استفاده می‌کنم.

**Follow-up questions** #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟ · #464 چرا Cancellation را صریح مدیریت کنیم؟

## 464. gRPC reliability — Why handle cancellation explicitly?

چرا Cancellation را صریح مدیریت کنیم؟

> قطع انتظار کلاینت لزوماً کار داخلی رو متوقف نمی‌کنه. signal رو به عملیات قابل لغو منتقل می‌کنم.

**Follow-up questions** #463 چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟ · #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

## 465. gRPC reliability — Does DEADLINE_EXCEEDED prove no write occurred?

آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

> نه. ثبت ممکنه قبل از قطع پاسخ کامل شده باشه. با شناسهٔ عملیات استعلام می‌کنم.

**Follow-up questions** #463 چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟ · #464 چرا Cancellation را صریح مدیریت کنیم؟

## 466. gRPC reliability — When is UNAVAILABLE retryable?

چه زمانی UNAVAILABLE قابل Retry است؟

> اگر اتصال موقتاً مشکل داشته باشه و تکرار عملیات اثر مضاعف نسازد، در مهلت باقی‌مانده دوباره تلاش می‌کنم. برای پرداخت نامعلوم اول باید نتیجه رو پیگیری کرد.

**Follow-up questions** #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟ · #467 چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

## 467. gRPC reliability — Why reserve removed Protobuf field numbers?

چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

> تا دادهٔ قدیمی به اشتباه با معنای فیلد جدید تفسیر نشود.

**Follow-up questions** #466 چه زمانی UNAVAILABLE قابل Retry است؟ · #465 آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

## 468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?

**Scenario** کاربر صفحهٔ چت رو در دو دستگاه باز کرده و ارتباط یکی از آن‌ها بی‌خبر قطع شده است.

Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟

> در مسیر کلاسیک درخواست Upgrade با پاسخ معتبر 101 اتصال رو به WebSocket تغییر می‌ده.

**Follow-up questions** #469 Ping و Pong چه چیزی را تشخیص می‌دهند؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 469. WebSocket lifecycle — What do ping and pong detect?

Ping و Pong چه چیزی را تشخیص می‌دهند؟

> ارتباط نیمه‌باز رو با کنترل پاسخ در مهلت تعیین‌شده پیدا می‌کنم.

**Follow-up questions** #468 Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 470. WebSocket lifecycle — How do you model multiple devices?

چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

> برای هر کاربر مجموعه‌ای از اتصال‌ها با عمر مستقل نگه می‌دارم.

**Follow-up questions** #469 Ping و Pong چه چیزی را تشخیص می‌دهند؟ · #471 چه زمانی کاربر را آفلاین در نظر بگیریم؟

## 471. WebSocket lifecycle — When is a user offline?

چه زمانی کاربر را آفلاین در نظر بگیریم؟

> پس از پایان همهٔ اتصال‌های معتبر و گذشت مهلت کوتاه برای reconnect.

**Follow-up questions** #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟ · #472 چطور Presence قدیمی را حذف کنیم؟

## 472. WebSocket lifecycle — How do you remove stale presence?

چطور Presence قدیمی را حذف کنیم؟

> با heartbeat و TTL تجدیدشونده، وضعیت بدون تمدید خودکار منقضی می‌شه.

**Follow-up questions** #471 چه زمانی کاربر را آفلاین در نظر بگیریم؟ · #470 چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

## 473. WebSocket delivery — How do you handle a slow client?

**Scenario** هزار تغییر قیمت در ثانیه می‌رسد ولی نمایشگر کاربر فقط ده بار در ثانیه به‌روز می‌شه.

چطور Client کند در WebSocket را مدیریت کنیم؟

> اندازهٔ صف خروجی رو محدود و در عبور از سقف اتصال رو با امکان همگام‌سازی دوباره می‌بندم.

**Follow-up questions** #474 چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 474. WebSocket delivery — When can messages be coalesced?

چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟

> برای قیمت لحظه‌ای آخرین مقدار هر نماد کافیه. معاملات قطعی رو حذف نمی‌کنم.

**Follow-up questions** #473 چطور Client کند در WebSocket را مدیریت کنیم؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 475. WebSocket delivery — What does an application ACK prove?

ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

> فقط مرحلهٔ تعریف‌شده در قرارداد مثل ذخیرهٔ پیام رو تأیید می‌کنه.

**Follow-up questions** #474 چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟ · #476 چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟

## 476. WebSocket delivery — How do you avoid reconnect storms?

چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟

> وقفهٔ افزایشی با پراکندگی تصادفی و سقف تلاش می‌ذارم.

**Follow-up questions** #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟ · #477 چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

## 477. WebSocket delivery — How do you drain live sockets before rollout?

چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

> اتصال تازه رو نمی‌پذیرم و به کلاینت‌ها فرصت اتصال مجدد و ادامه از cursor می‌دم.

**Follow-up questions** #476 چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟ · #475 ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

## 478. Server-sent events — Which content type does SSE require?

**Scenario** صفحهٔ وضعیت پردازش باید بعد از قطع شبکه از مرحلهٔ ۲۳ ادامه پیدا کند.

SSE به چه Content-Typeی نیاز دارد؟

> پاسخ جریان با text/event-stream و متن UTF-8 فرستاده می‌شه.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #482 چطور اتصال بیکار SSE را زنده نگه داریم؟

## 479. Server-sent events — How do you delimit an SSE event?

مرز هر رویداد SSE چطور مشخص می‌شود؟

> فیلدهای id و data رو با خط جدید و پایان رویداد رو با خط خالی جدا می‌کنم.

**Follow-up questions** #478 SSE به چه Content-Typeی نیاز دارد؟ · #480 هدر Last-Event-ID چه کاربردی دارد؟

## 480. Server-sent events — What does Last-Event-ID provide?

هدر Last-Event-ID چه کاربردی دارد؟

> نقطهٔ ادامه رو می‌ده. سرور برای بازپخش باید رویدادها رو نگه داشته باشه.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #481 چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟

## 481. Server-sent events — Why do events arrive in bursts?

چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟

> بافر پروکسی یا فشرده‌سازی ممکنه خروجی رو جمع کند. flush و تنظیم واسطه رو بررسی می‌کنم.

**Follow-up questions** #480 هدر Last-Event-ID چه کاربردی دارد؟ · #482 چطور اتصال بیکار SSE را زنده نگه داریم؟

## 482. Server-sent events — How do you keep an idle SSE connection alive?

چطور اتصال بیکار SSE را زنده نگه داریم؟

> نظر دوره‌ای در جریان می‌فرستم و timeout پروکسی رو با فاصلهٔ آن هماهنگ می‌کنم.

**Follow-up questions** #479 مرز هر رویداد SSE چطور مشخص می‌شود؟ · #478 SSE به چه Content-Typeی نیاز دارد؟

## 483. API gateway — What belongs in a gateway?

**Scenario** یک فروشگاه هم اپ موبایل دارد هم پنل مدیریتی و یک سرویس پرداخت SOAP قدیمی.

چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

> مسیریابی، احراز هویت اولیه، سهمیه و رهگیری مشترک. قواعد مالی نزد سرویس دامنه می‌مونه.

**Follow-up questions** #484 چرا Backend for Frontend معرفی می‌کنیم؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

## 484. API gateway — Why introduce a BFF?

چرا Backend for Frontend معرفی می‌کنیم؟

> پنل مدیریت شاید تمام جزئیات سفارش رو بخواهد ولی موبایل فقط مبلغ و وضعیت رو نشان بدهد. با BFF می‌شه برای هر کدام پاسخ مناسب خودش رو ساخت.

**Follow-up questions** #483 چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

## 485. API gateway — What does a SOAP WSDL describe?

WSDL در SOAP چه چیزی را توصیف می‌کند؟

> عملیات، پیام‌ها، نوع داده، binding و نشانی سرویس رو به‌صورت قرارداد ماشین‌خوان توصیف می‌کنه.

**Follow-up questions** #486 خطای SOAP را چطور به REST نگاشت کنیم؟ · #484 چرا Backend for Frontend معرفی می‌کنیم؟

## 486. API gateway — How do SOAP faults map to REST?

خطای SOAP را چطور به REST نگاشت کنیم؟

> علت دامنه رو به وضعیت و کد پایدار نگاشت می‌کنم و جزئیات داخلی تأمین‌کننده رو پنهان نگه می‌دارم.

**Follow-up questions** #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟ · #487 چطور سازگاری Gateway را تست کنیم؟

## 487. API gateway — How do you test gateway compatibility?

چطور سازگاری Gateway را تست کنیم؟

> نمونه‌های واقعی قرارداد رو از هر دو سمت اجرا و وضعیت، بدنه، سرآیند و مهلت رو مقایسه می‌کنم.

**Follow-up questions** #486 خطای SOAP را چطور به REST نگاشت کنیم؟ · #485 WSDL در SOAP چه چیزی را توصیف می‌کند؟

---

برای مطالعهٔ بیشتر · [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [Socket.IO](https://socket.io/docs/v4/using-multiple-nodes/) · [Shopify Engineering](https://shopify.engineering/building-resilient-graphql-apis-using-idempotency) · [Stripe](https://stripe.com/blog/idempotency) · [gRPC deadlines](https://grpc.io/docs/guides/deadlines/)

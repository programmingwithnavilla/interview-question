# Web Services and WebSockets

## 051. When should you use WebSocket, HTTP, SSE or long polling? ★

WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟

> برای ثبت سفارش یک درخواست HTTP کافی است. اگر فقط درصد پیشرفت را از سرور می‌خواهم SSE ساده است. برای چت که هر دو طرف مرتب پیام می‌فرستند WebSocket می‌خواهم. در Long Polling سرور درخواست را تا رسیدن خبر یا اتمام مهلت باز نگه می‌دارد و کلاینت دوباره درخواست می‌زند.

برای چت و تایپ زنده WebSocket، برای درصد پیشرفت خروجی اکسل SSE و برای ثبت درخواست ساخت خروجی POST مناسب است. در SSE با شناسهٔ رخداد و نگهداری تاریخچه می‌توان بعد از قطع از Last-Event-ID ادامه داد.

**کلیدواژه‌ها** وب سوکت وبسوکت socket web service وب سرویس polling server sent events

## 052. How do you scale Socket.IO across multiple pods? ★

چطور Socket.IO را روی چند Pod اجرا کنیم؟

> فرض کنیم من به پاد A وصلم و شما به B. اگر A پیام را فقط روی اتصال‌های خودش بفرستد، شما چیزی نمی‌گیرید. برای همین بین پادها یک adapter مشترک مثل Redis می‌گذارم. اگر polling هم فعال باشد، درخواست‌های یک نشست باید با sticky session به همان پاد برسند.

اگر سارا روی A و علی روی B باشند، emit محلی کافی نیست. در حالت فقط WebSocket اتصال ثابت است و برای همان اتصال sticky لازم نیست. تاریخچهٔ پیام را جدا ذخیره می‌کنم تا با قطع Redis یا reconnect قابل بازیابی باشد.

**کلیدواژه‌ها** سوکت چند پاد sticky session redis adapter scale websocket روم broadcast

## 053. How does an idempotency key prevent a duplicate charge after a timeout? ★

پرداخت انجام شده ولی پاسخ POST گم شده، چطور جلوی برداشت دوم را می‌گیرید؟

> نرسیدن پاسخ لزوماً به معنی ناموفق بودن پرداخت نیست. برای هر بار تصمیم به پرداخت یک Idempotency-Key می‌سازم و در تلاش مجدد همان را می‌فرستم. سرور برای همان کاربر، کلید و مبلغ، نتیجهٔ قبلی را برمی‌گرداند. اگر وضعیت بانک هنوز معلوم نیست، اول با مرجع قبلی استعلام می‌گیرم.

نمونهٔ مستند Shopify در سرویس پرداخت GraphQL کلید را ورودی اجباری کرده و برای درخواست هم‌زمان با همان کلید قفل می‌گیرد و 409 می‌دهد. در طراحی زیر برای REST، کلید با بدنهٔ متفاوت رد می‌شود و نتیجهٔ مبهم بانک با همان مرجع استعلام می‌شود.

```http
POST /payments HTTP/1.1
Content-Type: application/json
Idempotency-Key: invoice-82-attempt-1

{"invoiceId":82,"amount":45000,"currency":"IRR"}
```

**کلیدواژه‌ها** idempotency key retry timeout Shopify Stripe پرداخت تکراری وب سرویس

## 054. REST, GraphQL, gRPC or SOAP for an order service? ★

برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟

> برای API عمومی سفارش معمولاً REST کافی است. اگر کلاینت‌ها ترکیب‌های متفاوتی از اطلاعات می‌خواهند GraphQL را بررسی می‌کنم. بین دو سرویس داخلی با قرارداد مشخص و نیاز به streaming، gRPC مناسب است. برای اتصال به بانکی که WSDL داده، از SOAP استفاده می‌کنم.

برای صفحهٔ موبایل با سفارش و آدرس و اقلام، GraphQL تعداد رفت‌وبرگشت را کم می‌کند اما هزینهٔ resolver و N+1 را باید محدود کرد. برای بانک دارای WSDL همان SOAP و برای ارتباط داخلی پرتعداد gRPC را با تست تأخیر ارزیابی می‌کنم.

**کلیدواژه‌ها** restful rest api rpc پروتوباف protobuf soap graphql انواع وب سرویس

## 055. How would you design an API for a two-minute report job? ★

یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.

> لازم نیست اتصال کاربر را دو دقیقه باز نگه دارم. درخواست را ثبت می‌کنم و با 202 و آدرس پیگیری برمی‌گردانم. یک worker گزارش را می‌سازد. کاربر با GET همان آدرس می‌بیند گزارش در صف است، تمام شده یا خطا خورده.

اگر پس از ثبت کار صف قطع شود، Outbox یا اسکن کارهای pending لازم است. با همان کلید درخواست job تکراری نمی‌سازم. مالکیت گزارش در هر GET کنترل و لینک دانلود زمان‌دار می‌شود.

```http
HTTP/1.1 202 Accepted
Location: /jobs/42
Retry-After: 5
Content-Type: application/json

{"id":42,"status":"queued"}
```

**کلیدواژه‌ها** async api 202 accepted job status location polling webhook غیر همزمان

## 056. How do you process payment webhooks reliably? ★

چطور Webhook درگاه را مطمئن دریافت می‌کنید؟

> ابتدا اصالت پیام را طبق مستند درگاه بررسی می‌کنم. شناسهٔ رویداد را یکتا ذخیره می‌کنم و بعد پاسخ موفق می‌دهم. قبل از تغییر وضعیت سفارش، مبلغ، مرجع و نتیجه را با بانک تطبیق می‌دهم. رسیدن دوبارهٔ همان پیام نباید باعث دو بار ارسال کالا شود.

اگر paid دوبار و pending دیرتر رسید، سفارش نباید دوبار ارسال شود یا به عقب برگردد. با جدول گذار وضعیت و قید یکتای اثر این را کنترل می‌کنم. در صورت شکست ذخیره‌سازی، موفقیت کاذب نمی‌دهم.

**کلیدواژه‌ها** وب هوک callback payment signature replay verify دوبار

## 057. What is the difference between a socket, WebSocket and Socket.IO?

تفاوت socket و WebSocket و Socket.IO چیست؟

> سوکت نقطهٔ ارتباط برنامه با شبکه است. WebSocket پروتکل تبادل دوطرفهٔ پیام روی یک اتصال ماندگار است. Socket.IO روی این ارتباط امکاناتی مثل room، رویداد و اتصال مجدد می‌دهد و پروتکل خودش را دارد. برای همین کلاینت خام WebSocket مستقیماً با آن کار نمی‌کند.

کلاینت خام WebSocket مستقیماً با سرور Socket.IO سازگار نیست. در اتصال کلاسیک HTTP/1.1، WebSocket با درخواست Upgrade و پاسخ 101 شروع می‌شود.

**کلیدواژه‌ها** tcp udp websocket handshake upgrade پروتکل سوکت

## 058. How do you recover missed chat messages after reconnecting?

چگونه بعد از قطع چت پیام جاافتاده را برگردانیم؟

> کلاینت آخرین شماره‌ای را که تا آنجا همهٔ پیام‌ها را دارد نگه می‌دارد. مثلاً اگر ۴۱ و بعد ۴۳ را گرفت، هنوز ۴۱ را اعلام می‌کند. بعد از اتصال مجدد پیام‌های جاافتاده را از تاریخچه می‌خوانیم و با شناسهٔ پیام تکراری‌ها را کنار می‌گذاریم.

اگر ۴۱ و بعد ۴۳ رسید، cursor باید ۴۱ بماند تا ۴۲ بازیابی شود. پیام زنده و تاریخی را با همان شناسه ادغام می‌کنم. ACK دریافت با خواندن توسط انسان فرق دارد.

**کلیدواژه‌ها** reconnect offline message delivery ack cursor chat socket چت

## 059. Which HTTP methods are idempotent?

GET و POST و PUT و PATCH و DELETE کدام idempotent هستند؟

> معیار idempotent بودن اثر نهایی چند درخواست یکسان است. GET و PUT و DELETE این ویژگی را طبق معنای HTTP دارند. POST و PATCH الزاماً ندارند. مثلاً «تعداد را ۳ کن» با تکرار تغییری نمی‌کند ولی «۳ تا اضافه کن» هر بار نتیجه را عوض می‌کند.

تنظیم تعداد به ۳ می‌تواند PATCH تکرارپذیر باشد، افزودن ۳ نیست. اولین DELETE ممکن است 204 و دومی 404 بدهد اما وضعیت نهایی یکی است.

**کلیدواژه‌ها** safe method افعال متد http تفاوت پوت پچ

## 060. When should an API return 400, 401, 403, 409, 422 or 429?

چه زمانی 400 یا 401 یا 403 یا 409 یا 422 یا 429 برگردانیم؟

> اگر JSON خراب باشد 400، اگر هویت معتبر نباشد 401 و اگر کاربر شناخته‌شده مجوز نداشته باشد 403 می‌دهم. تداخل با وضعیت فعلی مثل ایمیل تکراری 409 است. برای ورودی قابل خواندن با معنای نامعتبر 422 و برای عبور از سقف درخواست 429 مناسب است.

مثال ثبت کاربر با ایمیل تکراری 409 است. خرابی داخلی 500، پاسخ نامعتبر upstream در gateway کد 502، عدم آمادگی موقت 503 و timeout در gateway کد 504 می‌دهد.

**کلیدواژه‌ها** status code http کد خطا 404 500 502 503 504

## 061. How do ETags and If-Match prevent lost updates?

چطور از بازنویسی تغییر همکار در API جلوگیری می‌کنید؟

> نسخهٔ فعلی را به شکل ETag به کاربر می‌دهم. برای ذخیره باید همان نسخه را در If-Match بفرستد. اگر نفر دیگری در این فاصله رکورد را عوض کرده باشد، شرط به‌روزرسانی برقرار نمی‌شود و با 412 از بازنویسی تغییر او جلوگیری می‌کنم.

دو کاربر نسخهٔ ۵ را دارند. نفر اول نسخهٔ ۶ می‌سازد، نفر دوم باید نسخهٔ جدید را بخواند و ادغام کند. If-None-Match در GET برای معتبرسازی cache و پاسخ 304 کاربرد دارد.

**کلیدواژه‌ها** ETag If-Match precondition 412 optimistic concurrency conditional request

## 062. How do you paginate a changing list of orders?

صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟

> برای صفحهٔ بعد، زمان و شناسهٔ آخرین سفارش صفحهٔ قبل را به عنوان cursor نگه می‌دارم و ادامه را از روی همین دو مقدار می‌خوانم. شناسه برای وقتی است که چند سفارش زمان یکسان دارند. در صفحه‌های عمیق دیگر لازم نیست مثل OFFSET هزاران ردیف اول را رد کنیم.

اگر سه سفارش زمان یکسان دارند، زمان تنها باعث حذف نتیجه می‌شود. cursor باید به فیلتر و tenant محدود باشد. برای snapshot دقیق با ویرایش هم‌زمان به نسخهٔ ثابت داده نیاز است.

```sql
SELECT id,created_at FROM orders
WHERE customer_id=$1 AND (created_at,id)<($2,$3)
ORDER BY created_at DESC,id DESC LIMIT 20;
```

**کلیدواژه‌ها** pagination cursor offset limit keyset صفحه بندی

## 063. How do you evolve an API without breaking older clients?

چگونه API را بدون شکستن کلاینت قدیمی تغییر می‌دهید؟

> اول فیلد تازه را کنار فیلد قبلی می‌دهم. وقتی با آمار مصرف مطمئن شدم کلاینت‌های قدیمی مهاجرت کرده‌اند، قبلی را حذف می‌کنم. اگر این دو قرارداد هم‌زمان قابل پشتیبانی نباشند مسیر نسخه‌دار می‌دهم.

اگر price عددی به money شامل واحد پول تبدیل شود، ابتدا هر دو را می‌دهم. با متریک نسخه و مهاجرت کلاینت موبایل دربارهٔ حذف نسخهٔ قبلی تصمیم می‌گیرم.

**کلیدواژه‌ها** api versioning openapi contract backward compatibility deprecation

## 064. What makes a REST API stateless?

چرا REST را stateless می‌نامند؟

> قرار نیست سرور یادش بماند کاربر در درخواست قبلی تا کجای فهرست رفته بود. درخواست بعدی باید اطلاعات لازم، مثلاً cursor، را همراه داشته باشد تا هر نمونه‌ای بتواند پاسخ بدهد. خود سفارش‌ها همچنان در دیتابیس ذخیره می‌شوند.

به‌جای فرمان «بعدی» روی موقعیت ذخیره‌شده در حافظهٔ یک Pod، GET را با cursor مشخص می‌فرستم. این کار توزیع بار بین نمونه‌ها را ساده می‌کند.

**کلیدواژه‌ها** representational state transfer resource uniform interface restful بی حالت

## 402. REST resource design — How should a create endpoint respond?

**Scenario** در فروشگاه، کاربر سفارش می‌سازد، کالا اضافه می‌کند و درخواست لغو می‌دهد.

Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟

> پس از ثبت قطعی با 201 و Location منبع جدید پاسخ می‌دهم.

## 403. REST resource design — When should a client choose the URI?

چه زمانی Client باید URI منبع را تعیین کند؟

> اگر شناسه از قبل مشخص و جایگزینی کامل مجاز است PUT روی همان مسیر مناسب است.

## 404. REST resource design — How do you represent cancellation?

لغو سفارش را چطور در API مدل کنیم؟

> برای لغو دارای دلیل و سابقه، منبع cancellation زیر سفارش می‌سازم.

## 405. REST resource design — When is 204 useful?

کد HTTP 204 چه زمانی مناسب است؟

> وقتی عملیات کامل شده و بدنهٔ پاسخ لازم نیست. همراه آن JSON نمی‌فرستم.

## 406. REST resource design — Should GET update business state?

آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟

> خیر. پیش‌خوانی یا اجرای دوبارهٔ GET نباید باعث خرید یا حذف شود.

## 407. REST resource design — When does a nested URL help?

چه زمانی Nested URL به طراحی REST کمک می‌کند؟

> وقتی هویت فرزند وابسته به والد است، مسیر orders/42/items/3 مالکیت منطقی را روشن می‌کند.

## 408. HTTP representation — Accept or Content-Type?

**Scenario** کلاینت JSON فارسی می‌خواهد ولی سرور برای بعضی منابع فقط فایل PDF دارد.

تفاوت Accept و Content-Type چیست؟

> کلاینت با Accept می‌گوید چه قالبی را می‌تواند تحویل بگیرد. Content-Type می‌گوید بدنه‌ای که همین الان فرستاده‌ایم واقعاً چه قالبی دارد. مثلاً می‌شود JSON فرستاد و PDF خواست.

## 409. HTTP representation — When is 406 appropriate?

چه زمانی کد 406 بدهیم؟

> وقتی سرور قالب پذیرفتنی برای پاسخ ندارد و خواستهٔ کلاینت را الزام می‌داند.

## 410. HTTP representation — When is 415 appropriate?

چه زمانی کد 415 بدهیم؟

> وقتی قالب یا رمزگذاری بدنهٔ ارسالی توسط endpoint پشتیبانی نمی‌شود.

## 411. HTTP representation — How is response language selected?

زبان پاسخ HTTP را چطور تعیین کنیم؟

> زبان‌های مطلوب Accept-Language را با زبان‌های موجود تطبیق می‌دهم و Content-Language می‌گذارم.

## 412. HTTP representation — Why send Vary?

هدر Vary چه کاربردی دارد؟

> تا cache نمایش متفاوت بر اساس سرآیند مؤثر مثل زبان را به کاربر اشتباه ندهد.

## 413. Conditional requests — How does If-None-Match reduce bandwidth?

**Scenario** فهرست قیمت یک مگابایت است و هر دقیقه خوانده می‌شود ولی روزی دو بار تغییر دارد.

If-None-Match چطور مصرف پهنای باند را کم می‌کند؟

> کلاینت ETag قبلی را می‌فرستد و در نبود تغییر 304 بدون بدنه می‌گیرد.

## 414. Conditional requests — Strong or weak ETag?

تفاوت ETag قوی و ضعیف چیست؟

> قوی برای تطابق بایت و پیش‌شرط ویرایش، ضعیف برای نمایش‌های معادل معنایی مناسب است.

## 415. Conditional requests — When is Last-Modified insufficient?

چه زمانی Last-Modified کافی نیست؟

> چند ویرایش در یک ثانیه ممکن است زمان یکسان داشته باشند. نسخهٔ دقیق بهتر است.

## 416. Conditional requests — Can a client create only if absent?

آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟

> در مسیر معلوم با If-None-Match و ستاره ایجاد را به نبود نمایش فعلی مشروط می‌کنم.

## 417. Conditional requests — Why use HEAD?

متد HEAD چه کاربردی دارد؟

> اگر بخواهم قبل از دانلود حجم فایل یا ETag آن را ببینم، HEAD می‌فرستم تا فقط سرآیند پاسخ را بگیرم.

## 418. Redirects — When is 303 useful?

**Scenario** مسیر آپلود جابه‌جا شده و ارسال فرم پرداخت هم باید بعد از موفقیت صفحهٔ رسید را نشان دهد.

چه زمانی از Redirect با کد 303 استفاده کنیم؟

> بعد از POST کاربر با GET به رسید می‌رود و refresh ارسال فرم را تکرار نمی‌کند.

## 419. Redirects — Why choose 307?

چرا Redirect با کد 307 را انتخاب کنیم؟

> اگر آدرس آپلود موقتاً عوض شده و کلاینت باید همان POST را با همان فایل دوباره به مقصد معتبر بفرستد، 307 مناسب است.

## 420. Redirects — How does 308 differ from 307?

تفاوت 308 و 307 چیست؟

> انتقال دائم با حفظ متد است و اثر کش آن را پیش از انتشار بررسی می‌کنم.

## 421. Redirects — Why not rely on 301 for a POST?

چرا برای POST به 301 تکیه نکنیم؟

> بعضی کلاینت‌ها در دنبال کردن مسیر متد را به GET تغییر می‌دهند.

## 422. Redirects — How do you avoid redirect loops?

چطور جلوی حلقه Redirect را بگیریم؟

> مبدأ، scheme و host معتبر را پشت پروکسی درست تفسیر و مسیر نهایی را تست می‌کنم.

## 423. File transfer — How does a client resume a download?

**Scenario** دانلود ویدیوی ۲ گیگابایتی بعد از ۶۰۰ مگابایت قطع شده است.

کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟

> بازهٔ بایت باقی‌مانده را با Range درخواست و وضعیت و Content-Range را بررسی می‌کند.

## 424. File transfer — What does 206 mean?

وضعیت 206 در HTTP چیست؟

> سرور فقط بازهٔ پذیرفته‌شدهٔ نمایش را فرستاده است.

## 425. File transfer — How do you avoid joining different file versions?

چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟

> با If-Range و اعتبارسنج قوی مطمئن می‌شوم در صورت تغییر، فایل کامل دریافت شود.

## 426. File transfer — What does 416 indicate?

HTTP 416 چه معنی دارد؟

> بازهٔ خواسته‌شده با طول فعلی فایل سازگار نیست. اندازه و نسخه را دوباره می‌خوانم.

## 427. File transfer — Why stream the response?

چرا پاسخ فایل را Stream کنیم؟

> تا مصرف حافظه متناسب با بافر باشد و مقصد کند فشار برگشتی ایجاد کند.

## 428. Upload API — How do signed upload URLs help?

**Scenario** برای فایل بزرگ، مرورگر قطعه‌ها را مستقیم در فضای ذخیره‌سازی می‌نویسد.

Signed Upload URL چه کمکی می‌کند؟

> اجازهٔ محدود به مسیر، عملیات و زمان می‌دهم تا بایت‌ها از API اصلی عبور نکنند.

## 429. Upload API — How do you resume multipart uploads?

چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟

> شناسهٔ upload و شماره و تأیید قطعه‌های موفق را نگه می‌دارم و فقط باقی را می‌فرستم.

## 430. Upload API — How do you know an upload is complete?

چطور مطمئن شویم آپلود کامل شده است؟

> پس از نهایی‌سازی، اندازه و یکپارچگی و مالکیت را سمت سرور کنترل می‌کنم.

## 431. Upload API — What happens to abandoned parts?

با قطعه‌های رهاشده آپلود چه کنیم؟

> برای قطعه‌های ناقص سیاست پاک‌سازی بعد از مهلت می‌گذارم.

## 432. Upload API — What should 413 trigger?

در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

> کلاینت اندازه را کم یا مسیر آپلود مناسب را انتخاب می‌کند. تکرار همان بدنه بی‌فایده است.

## 433. HTTP transport — What does keep-alive save?

**Scenario** بارگذاری صفحه به ۵۰ درخواست کوچک روی شبکهٔ موبایل وابسته است.

Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟

> استفادهٔ مجدد از اتصال هزینهٔ برقراری TCP و TLS را کم می‌کند.

## 434. HTTP transport — How does HTTP/2 multiplexing work?

Multiplexing در HTTP/2 چگونه کار می‌کند؟

> فریم‌های چند جریان روی یک اتصال درهم ارسال و با شناسهٔ جریان جدا می‌شوند.

## 435. HTTP transport — Why can HTTP/2 streams still stall together?

چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟

> گم شدن یک بستهٔ TCP تحویل دادهٔ مرتب اتصال را تا بازیابی عقب می‌اندازد.

## 436. HTTP transport — What does HTTP/3 change?

HTTP/3 چه تغییری ایجاد می‌کند؟

> جریان‌های QUIC تحویل مستقل دارند. از دست رفتن دادهٔ یک جریان لزوماً بقیه را منتظر نمی‌گذارد.

## 437. HTTP transport — Why limit outbound connections?

چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟

> تا یک مقصد کند همهٔ سوکت‌ها و حافظهٔ سرویس را اشغال نکند.

## 438. API retries — Which failures are retry candidates?

**Scenario** موبایل هنگام ثبت سفارش با قطع موقت اینترنت مواجه شده است.

کدام خطاهای API قابل Retry هستند؟

> قطع گذرا، 503 و 429 را فقط در عملیات امن برای تکرار و با مهلت محدود بررسی می‌کنم.

## 439. API retries — What should Retry-After contain?

هدر Retry-After چه محتوایی داشته باشد؟

> مدت انتظار بر حسب ثانیه یا تاریخ HTTP برای تلاش بعدی.

## 440. API retries — Where should retries live?

Retry را در کدام لایه API قرار دهیم؟

> یک لایهٔ مسئول با اطلاع از معنای عملیات و مهلت کل تصمیم می‌گیرد.

## 441. API retries — How do you detect key reuse with new data?

چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟

> اثر انگشت دادهٔ معنادار را کنار کلید ذخیره و در اختلاف درخواست را رد می‌کنم.

## 442. API retries — When can an idempotency record expire?

چه زمانی رکورد Idempotency منقضی شود؟

> پس از پنجرهٔ تضمین‌شدهٔ تکرار، با محافظ مستقل دامنه برای عملیات حساس.

## 443. API errors — How do you structure machine-readable errors?

**Scenario** سفارش شامل دو قلم نامعتبر و یک شناسهٔ مشتری ناشناخته است.

چطور خطای قابل فهم برای ماشین طراحی کنیم؟

> با application/problem+json نوع پایدار، عنوان، وضعیت و جزئیات مجاز می‌فرستم.

## 444. API errors — How do you identify invalid fields?

چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟

> برای هر خطا مسیر فیلد و کد ثابت مثل items[1].quantity می‌دهم.

## 445. API errors — Why separate message from error code?

چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟

> متن قابل ترجمه است ولی منطق کلاینت نباید با تغییر متن بشکند.

## 446. API errors — How do you correlate support reports?

چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟

> شناسهٔ درخواست در پاسخ و لاگ ساختاریافته ثبت می‌شود تا مسیر خطا پیدا شود.

## 447. API errors — Should API responses include stack traces?

آیا Stack Trace در پاسخ API نمایش داده شود؟

> خیر. جزئیات فنی در لاگ کنترل‌شده و پیام قابل اقدام در پاسخ می‌ماند.

## 448. GraphQL execution — What does a resolver do?

**Scenario** صفحهٔ سفارش شامل نام مشتری و چندین قلم است و یکی از سرویس‌های جانبی پاسخ نمی‌دهد.

Resolver در GraphQL چه کاری انجام می‌دهد؟

> وقتی کلاینت فیلد customer را برای یک سفارش می‌خواهد، resolver آن فیلد شناسهٔ مشتری را از سفارش می‌گیرد و اطلاعات لازم را برمی‌گرداند.

## 449. GraphQL execution — Why can HTTP 200 contain errors?

چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟

> اجرای بخشی از query ممکن است موفق باشد. کلاینت باید data و errors را با هم بخواند.

## 450. GraphQL execution — How does null bubbling work?

Null Bubbling در GraphQL چطور کار می‌کند؟

> خطای فیلد non-null تا نزدیک‌ترین والد nullable بالا می‌رود و ممکن است کل data را null کند.

## 451. GraphQL execution — How do you prevent resolver N+1?

چطور مشکل N+1 در Resolverها را حل کنیم؟

> شناسه‌ها را در DataLoader مخصوص درخواست دسته‌بندی و نتیجه را به ترتیب کلید برمی‌گردانم.

## 452. GraphQL execution — Why avoid global DataLoader instances?

چرا DataLoader را به شکل نمونه Global استفاده نکنیم؟

> کش مشترک بدون مرز هویت می‌تواند دادهٔ کاربر دیگر یا مقدار کهنه را برگرداند.

## 453. GraphQL schema — How do you retire a field?

**Scenario** اپ قدیمی از price استفاده می‌کند و نسخهٔ جدید مبلغ همراه واحد ارز می‌خواهد.

چطور فیلد GraphQL را به‌تدریج حذف کنیم؟

> جایگزین را اضافه، قبلی را deprecated و استفادهٔ واقعی را پیش از حذف اندازه می‌گیرم.

## 454. GraphQL schema — What is the cost of a required input?

اجباری شدن یک Input چه هزینه‌ای دارد؟

> اجباری کردن ورودی بدون پیش‌فرض درخواست موجود فاقد آن را می‌شکند.

## 455. GraphQL schema — Are mutation fields automatically transactional?

آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟

> خیر. ترتیب سری فیلدهای ریشهٔ mutation تضمین تراکنش دیتابیس نیست.

## 456. GraphQL schema — How do you limit expensive queries?

چطور Queryهای پرهزینه GraphQL را محدود کنیم؟

> عمق، تعداد آیتم و هزینهٔ resolver را با بودجهٔ درخواست محدود می‌کنم.

## 457. GraphQL schema — Why use persisted queries?

Persisted Query چه کاربردی دارد؟

> شناسهٔ query شناخته‌شده حجم درخواست را کم و کنترل عملیات مجاز را ساده می‌کند.

## 458. gRPC streaming — When is unary RPC enough?

**Scenario** یک عامل سنجش دما دادهٔ پیوسته می‌فرستد و تنظیمات هم از مرکز دریافت می‌کند.

چه زمانی Unary RPC در gRPC کافی است؟

> برای خواندن آخرین دمای یک حسگر، یک درخواست و یک پاسخ کافی است. این همان unary RPC است.

## 459. gRPC streaming — What is server streaming?

Server Streaming در gRPC چیست؟

> یک درخواست می‌رسد و سرور چند پاسخ متوالی مثل تاریخچهٔ اندازه‌گیری می‌دهد.

## 460. gRPC streaming — What is client streaming?

Client Streaming در gRPC چیست؟

> کلاینت مجموعه‌ای از داده‌ها می‌فرستد و یک نتیجهٔ نهایی می‌گیرد.

## 461. gRPC streaming — When is bidirectional streaming useful?

چه زمانی Bidirectional Streaming مفید است؟

> وقتی دو طرف مستقل و هم‌زمان پیام می‌فرستند و نیاز به نوبت‌بندی ندارند.

## 462. gRPC streaming — Is ordering global across streams?

آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟

> نه. ترتیب پیام در هر جهت همان فراخوانی حفظ می‌شود. میان جریان‌ها به شمارهٔ توالی نیاز دارم.

## 463. gRPC reliability — What deadline reaches the next hop?

**Scenario** سرویس سفارش ۵۰۰ میلی‌ثانیه بودجه دارد و ۳۲۰ میلی‌ثانیه برای احراز هویت مصرف کرده است.

چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟

> حداکثر از زمان باقی‌ماندهٔ ۱۸۰ میلی‌ثانیه با کسر زمان برگشت استفاده می‌کنم.

## 464. gRPC reliability — Why handle cancellation explicitly?

چرا Cancellation را صریح مدیریت کنیم؟

> قطع انتظار کلاینت لزوماً کار داخلی را متوقف نمی‌کند. signal را به عملیات قابل لغو منتقل می‌کنم.

## 465. gRPC reliability — Does DEADLINE_EXCEEDED prove no write occurred?

آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟

> نه. ثبت ممکن است قبل از قطع پاسخ کامل شده باشد. با شناسهٔ عملیات استعلام می‌کنم.

## 466. gRPC reliability — When is UNAVAILABLE retryable?

چه زمانی UNAVAILABLE قابل Retry است؟

> اگر اتصال موقتاً مشکل داشته باشد و تکرار عملیات اثر مضاعف نسازد، در مهلت باقی‌مانده دوباره تلاش می‌کنم. برای پرداخت نامعلوم اول باید نتیجه را پیگیری کرد.

## 467. gRPC reliability — Why reserve removed Protobuf field numbers?

چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

> تا دادهٔ قدیمی به اشتباه با معنای فیلد جدید تفسیر نشود.

## 468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?

**Scenario** کاربر صفحهٔ چت را در دو دستگاه باز کرده و ارتباط یکی از آن‌ها بی‌خبر قطع شده است.

Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟

> در مسیر کلاسیک درخواست Upgrade با پاسخ معتبر 101 اتصال را به WebSocket تغییر می‌دهد.

## 469. WebSocket lifecycle — What do ping and pong detect?

Ping و Pong چه چیزی را تشخیص می‌دهند؟

> ارتباط نیمه‌باز را با کنترل پاسخ در مهلت تعیین‌شده پیدا می‌کنم.

## 470. WebSocket lifecycle — How do you model multiple devices?

چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟

> برای هر کاربر مجموعه‌ای از اتصال‌ها با عمر مستقل نگه می‌دارم.

## 471. WebSocket lifecycle — When is a user offline?

چه زمانی کاربر را آفلاین در نظر بگیریم؟

> پس از پایان همهٔ اتصال‌های معتبر و گذشت مهلت کوتاه برای reconnect.

## 472. WebSocket lifecycle — How do you remove stale presence?

چطور Presence قدیمی را حذف کنیم؟

> با heartbeat و TTL تجدیدشونده، وضعیت بدون تمدید خودکار منقضی می‌شود.

## 473. WebSocket delivery — How do you handle a slow client?

**Scenario** هزار تغییر قیمت در ثانیه می‌رسد ولی نمایشگر کاربر فقط ده بار در ثانیه به‌روز می‌شود.

چطور Client کند در WebSocket را مدیریت کنیم؟

> اندازهٔ صف خروجی را محدود و در عبور از سقف اتصال را با امکان همگام‌سازی دوباره می‌بندم.

## 474. WebSocket delivery — When can messages be coalesced?

چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟

> برای قیمت لحظه‌ای آخرین مقدار هر نماد کافی است. معاملات قطعی را حذف نمی‌کنم.

## 475. WebSocket delivery — What does an application ACK prove?

ACK در سطح برنامه چه چیزی را ثابت می‌کند؟

> فقط مرحلهٔ تعریف‌شده در قرارداد مثل ذخیرهٔ پیام را تأیید می‌کند.

## 476. WebSocket delivery — How do you avoid reconnect storms?

چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟

> وقفهٔ افزایشی با پراکندگی تصادفی و سقف تلاش می‌گذارم.

## 477. WebSocket delivery — How do you drain live sockets before rollout?

چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

> اتصال تازه را نمی‌پذیرم و به کلاینت‌ها فرصت اتصال مجدد و ادامه از cursor می‌دهم.

## 478. Server-sent events — Which content type does SSE require?

**Scenario** صفحهٔ وضعیت پردازش باید بعد از قطع شبکه از مرحلهٔ ۲۳ ادامه پیدا کند.

SSE به چه Content-Typeی نیاز دارد؟

> پاسخ جریان با text/event-stream و متن UTF-8 فرستاده می‌شود.

## 479. Server-sent events — How do you delimit an SSE event?

مرز هر رویداد SSE چطور مشخص می‌شود؟

> فیلدهای id و data را با خط جدید و پایان رویداد را با خط خالی جدا می‌کنم.

## 480. Server-sent events — What does Last-Event-ID provide?

هدر Last-Event-ID چه کاربردی دارد؟

> نقطهٔ ادامه را می‌دهد. سرور برای بازپخش باید رویدادها را نگه داشته باشد.

## 481. Server-sent events — Why do events arrive in bursts?

چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟

> بافر پروکسی یا فشرده‌سازی ممکن است خروجی را جمع کند. flush و تنظیم واسطه را بررسی می‌کنم.

## 482. Server-sent events — How do you keep an idle SSE connection alive?

چطور اتصال بیکار SSE را زنده نگه داریم؟

> نظر دوره‌ای در جریان می‌فرستم و timeout پروکسی را با فاصلهٔ آن هماهنگ می‌کنم.

## 483. API gateway — What belongs in a gateway?

**Scenario** یک فروشگاه هم اپ موبایل دارد هم پنل مدیریتی و یک سرویس پرداخت SOAP قدیمی.

چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟

> مسیریابی، احراز هویت اولیه، سهمیه و رهگیری مشترک. قواعد مالی نزد سرویس دامنه می‌ماند.

## 484. API gateway — Why introduce a BFF?

چرا Backend for Frontend معرفی می‌کنیم؟

> پنل مدیریت شاید تمام جزئیات سفارش را بخواهد ولی موبایل فقط مبلغ و وضعیت را نشان بدهد. با BFF می‌شود برای هر کدام پاسخ مناسب خودش را ساخت.

## 485. API gateway — What does a SOAP WSDL describe?

WSDL در SOAP چه چیزی را توصیف می‌کند؟

> عملیات، پیام‌ها، نوع داده، binding و نشانی سرویس را به‌صورت قرارداد ماشین‌خوان توصیف می‌کند.

## 486. API gateway — How do SOAP faults map to REST?

خطای SOAP را چطور به REST نگاشت کنیم؟

> علت دامنه را به وضعیت و کد پایدار نگاشت می‌کنم و جزئیات داخلی تأمین‌کننده را پنهان نگه می‌دارم.

## 487. API gateway — How do you test gateway compatibility?

چطور سازگاری Gateway را تست کنیم؟

> نمونه‌های واقعی قرارداد را از هر دو سمت اجرا و وضعیت، بدنه، سرآیند و مهلت را مقایسه می‌کنم.

---

برای مطالعهٔ بیشتر · [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [Socket.IO](https://socket.io/docs/v4/using-multiple-nodes/) · [Shopify Engineering](https://shopify.engineering/building-resilient-graphql-apis-using-idempotency) · [Stripe](https://stripe.com/blog/idempotency) · [gRPC deadlines](https://grpc.io/docs/guides/deadlines/)

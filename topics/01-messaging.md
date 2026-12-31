# Messaging and Event-Driven Systems

## 001. When should you use event-driven architecture? ★

معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟

> وقتی سفارش پرداخت شد، سرویس پرداخت فقط خبر OrderPaid را منتشر می‌کند. انبار و حسابداری هر کدام کار خودشان را انجام می‌دهند. مزیتش این است که برای اضافه کردن سیستم امتیازدهی لازم نیست کد پرداخت را تغییر بدهیم. در عوض باید حواسمان به پیام تکراری و تأخیر مصرف‌کننده باشد.

برای ارسال رسید و امتیازدهی مناسب است. برای اعلام فوری مجاز بودن پرداخت، پاسخ هم‌زمان یا وضعیت صریح «در انتظار» لازم است.

**کلیدواژه‌ها** event driven architecture EDA ایونت درایون پیام رسانی غیرهمزمان

## 002. How do queues, Pub/Sub and event streams differ? ★

فرق Queue با Pub/Sub و Event Stream چیست؟

> اگر از سه کارگر فقط یکی باید رسید را بسازد، یک صف کافی است. اگر انبار و حسابداری هر دو باید از خرید باخبر شوند، برای هر کدام اشتراک جدا می‌گذارم. وقتی لازم است گزارش دیروز را دوباره بسازم، سراغ Stream می‌روم چون می‌توانم از offset قبلی بخوانم.

اگر قرار باشد هم انبار و هم حسابداری همهٔ سفارش‌ها را ببینند، وصل کردن هر دو به یک صف کاری اشتباه است. در آن حالت ممکن است سفارش ۴۲ را فقط انبار بگیرد و سفارش ۴۳ را فقط حسابداری. در RabbitMQ می‌شود دو صف جدا را به یک exchange وصل کرد.

**کلیدواژه‌ها** صف کیو پاب ساب publish subscribe fanout log تاپیک topic

## 003. Kafka or RabbitMQ for a new service? ★

چه زمانی Kafka و چه زمانی RabbitMQ؟

> سؤال اولم این است که بعد از مصرف، باز هم به پیام نیاز داریم؟ برای ساخت مجدد گزارش از تاریخچهٔ سفارش‌ها معمولاً Kafka را انتخاب می‌کنم. برای تقسیم کارهایی مثل ساخت PDF بین چند worker با مسیریابی و ACK جداگانه، RabbitMQ انتخاب ساده‌ای است.

مثلاً لاگ سفارش با نیاز بازسازی گزارش را روی Kafka و کار تولید PDF را در صف می‌گذارم. هزینهٔ عملیات، تأخیر و مهارت تیم را هم می‌سنجم. RabbitMQ هم قابلیت Streams دارد.

**کلیدواژه‌ها** کافکا ربیت ام کیو broker مقایسه مسیج بروکر

## 004. What do at-most-once, at-least-once and exactly-once guarantee? ★

سه تضمین تحویل پیام چه تفاوتی دارند؟

> در at-most-once ممکن است پیام از دست برود. در at-least-once پیام می‌تواند دوباره برسد، پس مصرف‌کننده باید تکرار را تحمل کند. وقتی می‌گوییم exactly-once باید محدوده‌اش را بگوییم. تضمین Kafka خودبه‌خود شامل برداشت از حساب بانکی نمی‌شود.

تراکنش Kafka می‌تواند offset و خروجی Kafka را با هم ثبت کند. فراخوانی API بانک خارج از آن است و به کلید یکتای پرداخت و تطبیق نتیجه نیاز دارد.

**کلیدواژه‌ها** at most once at least once exactly once delivery semantics تضمین تحویل یک بار

## 005. How do you prevent duplicate events from reducing stock twice? ★

اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟

> فرض کنیم موجودی کم شده ولی قبل از ACK برنامه قطع شده است. پیام دوباره می‌رسد. برای همین شناسهٔ پیام و نام مصرف‌کننده را با قید یکتا، در همان تراکنشی ثبت می‌کنم که موجودی کم می‌شود. اگر شناسه تکراری بود فقط ACK می‌دهم.

اگر درج تکراری بود، اثر را تکرار نمی‌کنم. اگر تغییر موجودی ناموفق بود کل تراکنش برمی‌گردد. برای اثر خارجی از idempotency key همان سرویس استفاده می‌کنم.

```sql
INSERT INTO inbox(consumer, event_id) VALUES ('stock', $1)
ON CONFLICT (consumer, event_id) DO NOTHING RETURNING event_id;
-- Apply the stock update only if a row was returned.
```

**کلیدواژه‌ها** idempotent consumer inbox deduplication duplicate تکراری ایدمپوتنت

## 006. How does the transactional outbox solve the dual-write problem? ★

چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟

> مشکل اینجاست که ممکن است سفارش در DB ثبت شود و درست قبل از ارسال پیام برنامه از کار بیفتد. راه‌حل Outbox است. سفارش و رویدادش با هم commit می‌شوند و یک پردازش جدا رویدادهای ارسال‌نشده را منتشر می‌کند. احتمال تکرار هنوز هست.

اگر relay بعد از publish و قبل از ثبت موفقیت قطع شود، رویداد دوباره می‌رسد. سن قدیمی‌ترین پیام منتشرنشده را پایش و برای پاک‌سازی رکوردهای ارسال‌شده برنامه تعیین می‌کنم.

**کلیدواژه‌ها** transactional outbox dual write CDC اوت باکس اتمیک گم شدن پیام

## 007. How do you preserve event order per order ID in Kafka? ★

ترتیب پیام‌های یک سفارش را با چند مصرف‌کننده چطور حفظ کنیم؟

> لازم نیست کل صف به ترتیب پردازش شود. برای من ترتیب رویدادهای هر سفارش مهم است. در Kafka کلید را orderId می‌گذارم، پردازش همان کلید را سری انجام می‌دهم و با شمارهٔ نسخه متوجه رویداد جاافتاده می‌شوم.

ترتیب لاگ درون پارتیشن است. اجرای موازی، retry جداگانه یا تغییر تعداد پارتیشن‌ها ممکن است ترتیب اثرها را بر هم بزند. شکاف نسخه را نگه می‌دارم و بازیابی می‌کنم.

**کلیدواژه‌ها** ordering partition key sequence ترتیب کافکا پارتیشن موازی

## 008. How should retries and dead-letter queues handle a failing message? ★

وقتی پردازش پیام مرتب خطا می‌دهد چه کنیم؟

> اول می‌بینم تکرار اصلاً فایده‌ای دارد یا نه. اگر درگاه موقتاً 503 بدهد، با فاصلهٔ افزایشی و کمی اختلاف تصادفی چند بار تلاش می‌کنم. برای پیام با ساختار غلط، retry فایده‌ای ندارد. پیام را با علت خطا به DLQ می‌فرستم.

ارسال مطمئن به مسیر خطا را قبل از حذف پیام اصلی تضمین می‌کنم. پس از رفع علت، بازپخش محدود و تکرارپذیر انجام می‌دهم. برای ترتیب سخت، عبور از پیام خراب تصمیم دامنه است.

**کلیدواژه‌ها** retry backoff jitter dead letter queue DLQ poison message ریتری خطای صف

## 009. What is the difference between a command, a query and an event?

تفاوت Event و Command و Query چیست؟

> PayOrder یعنی «این سفارش را پرداخت کن» و ممکن است رد شود. OrderPaid می‌گوید پرداخت انجام شده. GetOrderStatus فقط وضعیت را می‌خواند. این‌ها به‌ترتیب Command، Event و Query هستند.

PayOrder ممکن است رد شود، OrderPaid خبر موفقیت است و GetOrderStatus نباید وضعیت کسب‌وکار را تغییر دهد.

**کلیدواژه‌ها** CQRS دستور رخداد درخواست notification

## 010. How do RabbitMQ consumer acknowledgements and publisher confirms differ?

در RabbitMQ فرق ACK و NACK و Publisher Confirm چیست؟

> Publisher Confirm به فرستنده می‌گوید بروکر انتشار را پذیرفته است. ACK را مصرف‌کننده بعد از موفقیت کار می‌دهد. با NACK مصرف‌کننده می‌گوید کار انجام نشده و بسته به تنظیمات ممکن است پیام دوباره وارد صف شود.

Confirm به‌تنهایی اثبات رسیدن به صف مطلوب نیست. برای پیام بی‌مسیر از mandatory و رسیدگی به return استفاده کن. requeue فوری بی‌پایان، حلقهٔ خطا می‌سازد.

**کلیدواژه‌ها** acknowledgment acknowledgement reject requeue تایید تحویل

## 011. How do RabbitMQ exchanges route messages?

Exchange در RabbitMQ چه نقشی دارد؟

> Exchange تصمیم می‌گیرد پیام به کدام صف برود. در direct کلید باید دقیقاً بخواند، در topic الگو ملاک است، در fanout همهٔ صف‌های وصل پیام را می‌گیرند و در headers ویژگی‌های پیام تعیین‌کننده‌اند.

در topic ستاره یک بخش و علامت # صفر یا چند بخش را می‌پذیرد. برای نمونه order.* با order.paid منطبق است.

**کلیدواژه‌ها** binding routing key direct topic fanout headers اکسچنج

## 012. How do Kafka consumer groups and offsets work?

Consumer Group و Offset در Kafka چه هستند؟

> گروه را مثل یک مصرف‌کنندهٔ منطقی در نظر می‌گیرم که کار بین اعضایش تقسیم شده است. در گروه معمول Kafka هر پارتیشن هم‌زمان به حداکثر یک عضو می‌رسد. offset ثبت‌شده می‌گوید بعد از قطع ارتباط، خواندن را از کجا ادامه بدهیم.

با ۶ پارتیشن و ۹ عضو برای یک تاپیک حداکثر ۶ عضو فعال‌اند. در پردازش موازی تا پایان پیوستهٔ کارهای قبلی offset را جلو نمی‌برم.

**کلیدواژه‌ها** lag rebalance commit گروه مصرف کننده آفست

## 013. What if producers outpace consumers?

اگر نرخ ورود پیام بیشتر از مصرف باشد چه می‌کنید؟

> اول می‌بینم گلوگاه کجاست. اگر خود worker کم آورده باشد، تعدادش را بیشتر می‌کنم. اگر همه منتظر یک DB اشباع باشند، worker بیشتر اوضاع را بدتر می‌کند. آنجا باید هم‌زمانی و نرخ ورودی را محدود کرد و سن قدیمی‌ترین پیام را زیر نظر گرفت.

اگر ورودی ۱۲۰ و خروجی ۱۰۰ پیام در ثانیه باشد صف در یک دقیقه ۱۲۰۰ پیام بزرگ‌تر می‌شود. وقتی دیتابیس اشباع است افزایش worker فشار را بدتر می‌کند.

**کلیدواژه‌ها** backpressure lag prefetch flow control backlog فشار معکوس انباشت

## 014. How does a saga coordinate a distributed transaction?

Saga برای تراکنش چند سرویس چگونه کار می‌کند؟

> در Saga هر سرویس کار خودش را در یک تراکنش محلی انجام می‌دهد. مثلاً اول کالا رزرو و بعد پول کسر می‌شود. اگر پرداخت قطعاً رد شد باید رزرو را آزاد کرد. این کار جبرانی خودش ممکن است خطا بخورد، پس وضعیتش را هم ثبت می‌کنم.

رزرو کالا، برداشت و ارسال را در نظر بگیر. اگر ارسال ممکن نبود، بازپرداخت و آزادسازی رزرو خودشان عملیات قابل پیگیری و قابل تکرارند. جبران معادل rollback فوری نیست.

**کلیدواژه‌ها** distributed transaction orchestration choreography جبران ساگا

## 015. How do you evolve an event schema without breaking consumers?

چگونه قرارداد پیام را بدون شکستن مصرف‌کننده عوض کنیم؟

> تا جای ممکن فیلد تازه را اختیاری اضافه می‌کنم. قبل از انتشار دو حالت را تست می‌کنم، خواندن پیام قدیمی با مصرف‌کنندهٔ جدید و برعکس. اگر تغییر ناسازگار باشد، تا مهاجرت مصرف‌کننده‌ها هر دو نسخه را پشتیبانی می‌کنم.

تغییر واحد price از ریال به تومان حتی با نوع یکسان ناسازگار است. مصرف‌کنندهٔ جدید باید بتواند پیام قدیمی را در replay بخواند.

**کلیدواژه‌ها** schema evolution versioning backward compatibility contract آورو avro

## 016. How do you trace a missing or delayed message?

چگونه پیام گم‌شده یا کند را ردیابی می‌کنید؟

> با correlationId مسیر یک سفارش را دنبال می‌کنم. اول می‌بینم رویداد ساخته شده یا نه، بعد تأیید بروکر، مسیر صف و نتیجهٔ مصرف‌کننده را بررسی می‌کنم. eventId کمک می‌کند دو تلاش برای یک پیام را با دو پیام مستقل اشتباه نگیرم.

ابتدا وجود Outbox، سپس تأیید بروکر، مسیر صف و آخرین نتیجهٔ مصرف‌کننده را بررسی می‌کنم. محتوای حساس را وارد لاگ نمی‌کنم.

**کلیدواژه‌ها** correlation id trace id observability tracing مانیتورینگ صف

## 017. How does event sourcing differ from publishing events?

فرق Event Sourcing با انتشار رویداد چیست؟

> اگر فقط OrderPaid منتشر کنیم هنوز ممکن است جدول orders مرجع اصلی باشد. در Event Sourcing خود تاریخچه مرجع است. یعنی اگر وضعیت فعلی از دست برود، باید بتوانیم آن را از روی اتفاق‌های قبلی بازسازی کنیم.

برای دفترکل قابل حسابرسی مفید است. هزینهٔ تکامل schema، بازسازی projection و حذف دادهٔ حساس را باید پذیرفت. هنگام replay نباید ایمیل واقعی دوباره ارسال شود.

**کلیدواژه‌ها** event store projection snapshot replay ایونت سورسینگ

## 018. Can Redis Pub/Sub guarantee delivery after a disconnect?

Redis Pub/Sub برای تحویل مطمئن کافی است؟

> اگر مشترک Redis Pub/Sub موقع انتشار قطع باشد پیام را از دست می‌دهد. برای نمایش آنلاین بودن کاربر شاید قابل قبول باشد، ولی برای صدور فاکتور از صف ماندگار یا Streams با گروه مصرف و ACK استفاده می‌کنم.

در Streams بعد از موفقیت XACK می‌زنم و برای pendingهای رهاشده برنامهٔ بازیابی می‌گذارم. ماندگاری به persistence، replication و سیاست trimming هم بستگی دارد.

**کلیدواژه‌ها** streams XACK pending offline مشترک قطع اتصال

## 152. How do you handle duplicate and out-of-order Amazon S3 events?

پیام‌های S3 تکراری و خارج از ترتیب می‌رسند. کدام نسخه را پردازش کنیم؟

> برای هر کلید شیء آخرین sequencer پذیرفته‌شده را نگه می‌دارم. رویداد تازه را با شرط اتمیک روی همان کلید می‌پذیرم و تکراری یا قدیمی را کنار می‌گذارم. sequencer دو کلید مختلف قابل مقایسه نیست.

در نمونهٔ فنی AWS برای پردازش فایل از DynamoDB برای نگهداری وضعیت استفاده شده است. فرض کن نسخهٔ تازهٔ عکس پیش از نسخهٔ قدیمی تمام شود. خروجی را نسخه‌دار می‌نویسم و فقط اگر نسخه هنوز جاری بود اشاره‌گر عکس اصلی را عوض می‌کنم. برای خرابی بین پذیرش و پایان هم وضعیت در حال پردازش و مهلت بازیابی می‌گذارم.

**کلیدواژه‌ها** duplicate out of order S3 sequencer dynamodb ترتیب پیام تکراری

## 155. Kafka partitions — Why use an order ID as the key?

**Scenario** یک تاپیک ۱۲ پارتیشن دارد. اگر بار بین ۴ مصرف‌کننده یکسان تقسیم شود، به هر عضو ۳ پارتیشن می‌رسد.

چرا در Kafka شناسه سفارش را به‌عنوان Key پیام می‌گذاریم؟

> اگر دو سفارش مستقل باشند، معطل ماندن یکی نباید جلوی دیگری را بگیرد. با کلید orderId و پارتیشن‌بندی ثابت، تغییرات یک سفارش کنار هم می‌مانند و سفارش‌های مختلف می‌توانند موازی پردازش شوند.

## 156. Kafka partitions — Can one hot key slow the whole group?

آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟

> بله. پارتیشن داغ عقب می‌ماند. نرخ و lag را جداگانه برای هر پارتیشن می‌سنجم.

## 157. Kafka partitions — Will doubling partitions move existing records?

اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟

> رکورد قبلی جابه‌جا نمی‌شود ولی نگاشت کلید تازه ممکن است تغییر کند. برای ترتیب سخت مهاجرت کنترل‌شده لازم است.

## 158. Kafka partitions — How many consumers can work in parallel?

چند Consumer در یک گروه می‌توانند موازی کار کنند؟

> در گروه معمولی حداکثر به تعداد پارتیشن‌های تخصیص‌یافته عضو فعال داریم.

## 159. Kafka replication — What does the leader do?

**Scenario** با ضریب تکثیر ۳، حداقل ISR برابر ۲ و acks=all، خروج دو عضو از ISR نوشتن را متوقف می‌کند.

Leader پارتیشن Kafka چه کاری انجام می‌دهد؟

> نوشتن پارتیشن را می‌پذیرد و followerها لاگ را از آن کپی می‌کنند.

## 160. Kafka replication — What is the ISR?

ISR در Kafka چیست؟

> مجموعهٔ replicaهای همگام با رهبر است. عضویت با عقب‌ماندگی تغییر می‌کند.

## 161. Kafka replication — Does acks=all mean every configured replica?

آیا acks=all یعنی تمام Replicaهای تعریف‌شده باید تأیید کنند؟

> در acks=all همهٔ اعضای فعلی ISR باید تأیید کنند. اگر از سه کپی فقط دو عضو همگام مانده باشند و حداقل دو باشد، تأیید همین دو کافی است.

## 162. Kafka replication — Why disable unclean leader election?

چرا unclean leader election را غیرفعال می‌کنیم؟

> انتخاب کپی عقب‌مانده می‌تواند پیام تأییدشده را از بین ببرد. برای دفترکل توقف موقت امن‌تر است.

## 163. Offset management — When is auto commit risky?

**Scenario** پردازش رکوردهای ۴۰ و ۴۲ تمام شده ولی ۴۱ هنوز معوق است. offset امن برای ادامه ۴۱ است.

Auto commit کردن offset چه زمانی خطرناک است؟

> اگر دریافت جلوتر از اثر پایدار باشد، crash بعد از commit می‌تواند کار انجام‌نشده را رد کند.

## 164. Offset management — Which offset should a consumer commit?

Consumer باید کدام Offset را commit کند؟

> در Kafka عددی که commit می‌کنیم جای شروع خواندن بعدی است. اگر تا رکورد ۴۰ کامل شده ولی ۴۱ هنوز در حال اجراست، باید ۴۱ را ثبت کنیم، حتی اگر کار ۴۲ زودتر تمام شده باشد.

## 165. Offset management — What does earliest reset change?

تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟

> وقتی offset معتبر موجود نیست از قدیمی‌ترین رکورد موجود شروع می‌کند. گروه فعال را خودکار عقب نمی‌برد.

## 166. Offset management — How do you replay yesterday's events safely?

چطور رویدادهای دیروز را بدون ایجاد اثر تکراری دوباره پردازش کنیم؟

> با گروه مستقل از offset متناظر زمان شروع می‌خوانم و اثر خارجی مثل پیامک را غیرفعال می‌کنم.

## 167. Kafka transactions — What does producer idempotence cover?

**Scenario** پردازشگر از orders می‌خواند و هم خروجی sales و هم offset ورودی را در یک تراکنش Kafka ثبت می‌کند.

Idempotence در Producer کافکا چه چیزی را تضمین می‌کند؟

> ارسال دوبارهٔ داخلی همان رکورد را با شناسهٔ تولیدکننده و توالی کنترل می‌کند. دو فراخوانی مستقل برنامه هنوز دو رکوردند.

## 168. Kafka transactions — What does read_committed filter?

تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟

> با read_committed پیام‌های تراکنش لغوشده به برنامه تحویل داده نمی‌شوند. اگر یک تراکنش هنوز باز باشد، خواندن تا آخرین مرز پایدار جلو می‌رود. رکوردهای لاگ سر جای خودشان هستند.

## 169. Kafka transactions — Why use a stable transactional ID?

چرا transactional.id ثابت انتخاب می‌کنیم؟

> نسخهٔ جدید تولیدکننده می‌تواند نمونهٔ قدیمی همان هویت منطقی را از ادامهٔ نوشتن منع کند.

## 170. Kafka transactions — Can a Kafka transaction include an email?

آیا ارسال ایمیل می‌تواند جزو تراکنش Kafka باشد؟

> خیر. درخواست ارسال را ماندگار می‌کنم و اثر واقعی را با کلید یکتا و وضعیت ارائه‌دهنده تطبیق می‌دهم.

## 171. Kafka retention — How does log compaction work?

**Scenario** لاگ تغییر آدرس یک مشتری پنج نسخه دارد. برای بازسازی وضعیت فعلی آخرین مقدار کافی است، برای حسابرسی همهٔ نسخه‌ها لازم‌اند.

Log Compaction در Kafka چطور کار می‌کند؟

> نسخه‌های قدیمی هر کلید را در پس‌زمینه حذف می‌کند. حذف فوری و وجود فقط یک نسخه تضمین نیست.

## 172. Kafka retention — What is a tombstone?

پیام Tombstone در Kafka چیست؟

> رکورد کلیددار با مقدار null در لاگ فشرده علامت حذف کلید است.

## 173. Kafka retention — Can an offline consumer lose history?

آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟

> بله. انقضای segment منتظر خواندن همهٔ گروه‌ها نمی‌ماند. زمان نگهداری را با بدترین زمان بازیابی تطبیق می‌دهم.

## 174. Kafka retention — How much disk does a topic need?

چطور فضای دیسک موردنیاز یک Topic را حساب کنیم؟

> نرخ بایت ذخیره‌شده را در زمان نگهداری و ضریب تکثیر ضرب می‌کنم و برای جهش و بازتکثیر فضا می‌گذارم.

## 175. Consumer rebalancing — Why does max.poll.interval.ms matter?

**Scenario** پردازش فایل ۱۲ دقیقه طول می‌کشد و مصرف‌کننده در این مدت poll نمی‌زند. همان فایل روی عضو دیگری شروع می‌شود.

پراپرتی max.poll.interval.ms در Kafka چه کاربردی دارد؟

> فاصلهٔ زیاد بین pollها می‌تواند عضویت مؤثر را مختل و پارتیشن را به عضو دیگری منتقل کند.

## 176. Consumer rebalancing — How do you handle revoked partitions?

هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟

> قبل از واگذاری پارتیشن، گرفتن کار تازه را متوقف می‌کنم. تا جایی که فرصت هست کارهای قبلی را تمام می‌کنم و فقط تا اولین رکورد ناتمام جلو می‌روم.

## 177. Consumer rebalancing — How do you avoid a rebalance storm?

چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟

> مدت هر دسته را محدود، سلامت اعضا را پایش و از تغییر سریع تعداد اعضا جلوگیری می‌کنم.

## 178. Consumer rebalancing — Does a heartbeat prove processing progress?

آیا Heartbeat نشان می‌دهد پردازش پیام‌ها پیشرفت کرده است؟

> خیر. heartbeat نشانهٔ ارتباط است. برای پیشرفت واقعی سن آخرین موفقیت و lag را هم می‌سنجم.

## 179. RabbitMQ routing — How do star and hash bindings differ?

**Scenario** پیام order.eu.paid باید به حسابداری اروپا و بایگانی همهٔ سفارش‌ها برسد. دو صف با binding جدا می‌سازم.

تفاوت * و # در Binding یک Topic Exchange چیست؟

> در topic الگوی order.* فقط یک بخش بعدی و order.# هر تعداد بخش بعدی را می‌پذیرد.

## 180. RabbitMQ routing — Can two queues share a direct routing key?

آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟

> بله. هر صف منطبق نسخه‌ای می‌گیرد. رقابت مصرف‌کننده‌ها داخل هر صف است.

## 181. RabbitMQ routing — How do you detect an unroutable publish?

چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟

> mandatory و رسیدگی به پیام برگشتی را فعال می‌کنم. تأیید انتشار جای کنترل مسیر را نمی‌گیرد.

## 182. RabbitMQ routing — What is an alternate exchange?

Alternate Exchange در RabbitMQ چیست؟

> مقصد جایگزین پیام‌هایی است که exchange اصلی نتوانسته به هیچ صفی مسیریابی کند.

## 183. RabbitMQ durability — Are durable queues enough?

**Scenario** سفارش تأییدشده باید بعد از راه‌اندازی مجدد بروکر باقی بماند و خرابی یک ماشین را تحمل کند.

آیا Durable بودن صف برای حفظ پیام کافی است؟

> برای صف کلاسیک ماندگار، پیام را هم persistent منتشر و نتیجه را با confirm دنبال می‌کنم. ماندگاری به‌تنهایی افزونگی نیست.

## 184. RabbitMQ durability — Why choose a quorum queue?

چرا از Quorum Queue استفاده می‌کنیم؟

> اگر یکی از سه گره از دست برود، دو عضو باقی‌مانده هنوز اکثریت دارند. این همان مزیتی است که برای صف سفارش از quorum queue می‌خواهم.

## 185. RabbitMQ durability — How many failures can five voting members tolerate?

یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟

> اکثریت پنج عضو سه است، پس دو خرابی مستقل با حفظ ارتباط بقیه قابل تحمل است.

## 186. RabbitMQ durability — What if a publisher loses its confirm?

اگر Publisher تأیید انتشار را دریافت نکند چه کنیم؟

> نتیجه مبهم است. با همان شناسه دوباره منتشر و تکرار را در گیرنده خنثی می‌کنم.

## 187. RabbitMQ consumers — What does prefetch limit?

**Scenario** هر worker دو کار هم‌زمان جا دارد ولی صد پیام را پیشاپیش گرفته و بقیهٔ workerها بیکارند.

خاصیت Prefetch در RabbitMQ چه چیزی را محدود می‌کند؟

> تعداد تحویل‌های تأییدنشده را محدود می‌کند. از عدد نزدیک به ظرفیت پردازش شروع و با اندازه‌گیری تنظیم می‌کنم.

## 188. RabbitMQ consumers — Why is automatic acknowledgement unsafe for long work?

چرا ACK خودکار برای پردازش طولانی خطرناک است؟

> بروکر پیش از پایان کار مسئولیت را تمام‌شده می‌داند. مرگ پردازشگر می‌تواند کار را از بین ببرد.

## 189. RabbitMQ consumers — Can another channel acknowledge a delivery tag?

آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟

> خیر. شناسه در محدودهٔ همان channel معتبر است و ACK باید روی همان کانال ارسال شود.

## 190. RabbitMQ consumers — When is a multiple ACK dangerous?

ACK گروهی یا multiple چه زمانی خطرناک است؟

> اگر کارها خارج از ترتیب تمام شوند تأیید تجمعی می‌تواند پیام پایین‌تری را قبل از موفقیت حذف کند.

## 191. Dead lettering — How do you delay retries without blocking a worker?

**Scenario** برای خطای ۵۰۳ درگاه، تلاش‌ها پس از ۱۰، ۶۰ و ۳۰۰ ثانیه انجام می‌شوند. شمارهٔ کارت نامعتبر مستقیم بررسی می‌شود.

چطور Retry با تأخیر انجام دهیم که Worker مسدود نشود؟

> زمان تلاش بعدی را به زمان‌بند یا صف تأخیر با TTL و مسیر dead-letter می‌سپارم.

## 192. Dead lettering — Why avoid immediate requeue?

چرا Requeue فوری پیام خطادار مناسب نیست؟

> پیام خراب می‌تواند تمام ظرفیت مصرف را در چرخهٔ تحویل و رد مجدد بگیرد.

## 193. Dead lettering — What should a DLQ record contain?

در رکورد DLQ چه اطلاعاتی نگه داریم؟

> شناسه، نسخهٔ schema، دلیل، زمان، مسیر اولیه و تعداد تلاش را بدون اطلاعات محرمانه ثبت می‌کنم.

## 194. Dead lettering — How do you redrive a large DLQ?

چطور پیام‌های زیاد موجود در DLQ را دوباره پردازش کنیم؟

> ابتدا چند مورد نماینده، سپس دسته‌های کنترل‌شده با همان شناسه‌ها و پایش نرخ خطا را اجرا می‌کنم.

## 195. Outbox relay — How can relays divide pending rows?

**Scenario** دو ناشر هم‌زمان هزار ردیف منتشرنشده را می‌خوانند. یکی بعد از ارسال و پیش از ثبت موفقیت قطع می‌شود.

چطور چند Outbox Relay ردیف‌های ارسال‌نشده را بین هم تقسیم کنند؟

> هر ناشر در یک تراکنش کوتاه با FOR UPDATE SKIP LOCKED ردیف‌های آزاد را انتخاب و برای خودش رزرو می‌کند. بعد از commit سراغ بروکر می‌رود تا زمان انتظار شبکه قفل دیتابیس را نگه ندارد.

## 196. Outbox relay — Why avoid holding a database lock during publish?

چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟

> کندی شبکه قفل و اتصال را نگه می‌دارد. رزرو کوتاه و ارسال بیرون تراکنش فشار را کم می‌کند.

## 197. Outbox relay — How are abandoned claims recovered?

اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟

> پس از پایان مهلت، کار را با مالک و نسخهٔ جدید پس می‌گیرم تا نتیجهٔ کارگر قدیمی وضعیت را خراب نکند.

## 198. Outbox relay — Polling or change data capture?

برای انتشار Outbox چه زمانی Polling و چه زمانی CDC به‌کار ببریم؟

> برای بار کم polling ساده‌تر است. CDC تغییرات commit‌شده را از لاگ می‌خواند ولی نگهداری connector و offset لازم دارد.

## 199. Inbox deduplication — Why scope the unique key by consumer?

**Scenario** یک رویداد پرداخت باید هم در انبار و هم در امتیاز وفاداری اعمال شود ولی در هر کدام فقط یک بار.

چرا در Inbox کلید یکتا را به‌ازای هر Consumer تعریف می‌کنیم؟

> اگر فقط eventId یکتا باشد مصرف موفق انبار ممکن است کار قانونی سرویس وفاداری را مسدود کند.

## 200. Inbox deduplication — How long should deduplication keys survive?

شناسه‌های Deduplication را تا چه مدت نگه داریم؟

> حداقل تا پایان پنجرهٔ retry و replay معتبر. اثر مالی مهم را با قید دائمی دامنه هم محافظت می‌کنم.

## 201. Inbox deduplication — Why is a read before insert insufficient?

چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟

> دو پردازش هم‌زمان ممکن است هر دو نبود رکورد را ببینند. تصمیم را به درج اتمیک با قید یکتا می‌سپارم.

## 202. Inbox deduplication — What if the same ID has a different payload?

اگر دو پیام ID یکسان اما Payload متفاوت داشته باشند چه کنیم؟

> پیام را تعارض قرارداد حساب می‌کنم، نسخه و اثرانگشت داده را مقایسه و آن را برای بررسی جدا می‌کنم.

## 203. Saga recovery — Does a payment timeout mean failure?

**Scenario** سفارش رزرو شده و پاسخ برداشت بانکی قطع شده است. آزادسازی فوری ممکن است به پرداخت بدون کالا منجر شود.

آیا Timeout پرداخت به معنی شکست پرداخت است؟

> خیر. وضعیت را نامعلوم نگه می‌دارم و با مرجع اولیه استعلام می‌کنم تا نتیجه قطعی شود.

## 204. Saga recovery — What if compensation fails?

اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟

> جبران را به عنوان کار ماندگار با تلاش محدود و مسیر رسیدگی دستی ثبت می‌کنم.

## 205. Saga recovery — How do you prevent two sagas using the same stock?

چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟

> رزرو اتمیک و زمان‌دار در سرویس مالک موجودی می‌سازم. هماهنگی Saga جای قید محلی را نمی‌گیرد.

## 206. Saga recovery — When is orchestration easier to operate?

چه زمانی Orchestration مدیریت Saga را آسان‌تر می‌کند؟

> برای گردش طولانی با مهلت‌ها و جبران‌های وابسته، ثبت وضعیت مرکزی تشخیص مرحلهٔ متوقف را آسان می‌کند.

## 207. Event contracts — Can schema validation detect a unit change?

**Scenario** فیلد amount قبلاً ریال بوده و مصرف‌کنندهٔ جدید مبلغ را به تومان می‌خواهد. هر دو عدد صحیح‌اند.

آیا اعتبارسنجی Schema تغییر واحد مبلغ را تشخیص می‌دهد؟

> لزوماً خیر. واحد را صریح مدل و مثال تبدیل را در تست قرارداد ثابت می‌کنم.

## 208. Event contracts — What is backward compatibility?

Backward Compatibility در قرارداد پیام چیست؟

> خوانندهٔ جدید می‌تواند پیام قدیمی را بخواند. برای فیلد تازه مسیر پیش‌فرض تعریف می‌کنم.

## 209. Event contracts — What is forward compatibility?

Forward Compatibility در قرارداد رویداد چیست؟

> خوانندهٔ قدیمی همچنان پیام نویسندهٔ جدید را درک می‌کند. فیلد ناشناخته نباید باعث شکست آن شود.

## 210. Event contracts — When should an event carry state instead of an ID?

چه زمانی خود داده را داخل Event بگذاریم و چه زمانی فقط ID؟

> اگر مصرف‌کننده به وضعیت زمان رخداد نیاز دارد دادهٔ لازم را در پیام می‌گذارم تا تغییر بعدی منبع نتیجه را عوض نکند.

## 211. Event store — How does expected version prevent conflicts?

**Scenario** برای حسابی با ۵۰هزار تغییر، snapshot در نسخهٔ ۴۹هزار گرفته شده و دو برداشت هم‌زمان رسیده‌اند.

Expected Version در Event Store چطور از تعارض جلوگیری می‌کند؟

> append فقط با نسخهٔ مورد انتظار پذیرفته می‌شود. نویسندهٔ بازنده مانده را دوباره محاسبه می‌کند.

## 212. Event store — How do snapshots reduce recovery time?

Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟

> وضعیت ذخیره‌شده را بارگذاری و فقط هزار رویداد پس از آن را اعمال می‌کنم.

## 213. Event store — How do you correct an immutable event?

چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟

> رویداد اصلاحی با ارجاع به رخداد قبلی می‌نویسم تا سابقه و دلیل تغییر حفظ شود.

## 214. Event store — How do you rebuild a read model online?

چطور Read Model را بدون قطع سرویس بازسازی کنیم؟

> نسخهٔ تازه را از ابتدا می‌سازم، تا موقعیت زنده جلو می‌آورم و پس از تطبیق مسیر خواندن را جابه‌جا می‌کنم.

## 215. Redis Streams — What does XPENDING show?

**Scenario** worker بعد از XREADGROUP و قبل از XACK از بین می‌رود و فاکتور در فهرست معوق می‌ماند.

دستور XPENDING در Redis Streams چه چیزی نشان می‌دهد؟

> تعداد و وضعیت پیام‌های تحویل‌شده ولی تأییدنشدهٔ گروه را برای تشخیص کار رهاشده نشان می‌دهد.

## 216. Redis Streams — How do you reclaim idle entries?

چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟

> قبل از XAUTOCLAIM می‌بینم یک کار سالم معمولاً چقدر زمان می‌برد. اگر مهلت را خیلی کوتاه بگذارم، ممکن است کار فعال را به یک worker دیگر بدهم.

## 217. Redis Streams — Does XACK delete the stream entry?

آیا XACK پیام را از Stream حذف می‌کند؟

> نه. پیام را از فهرست معوق آن گروه خارج می‌کند. نگهداری خود stream سیاست جدا دارد.

## 218. Redis Streams — Can trimming hurt a slow reader?

آیا Trimming می‌تواند Consumer کند را دچار از دست رفتن پیام کند؟

> بله. اگر محتوا پیش از مصرف حذف شود داشتن شناسه برای بازیابی کافی نیست. نگهداری را با کندترین گروه تنظیم می‌کنم.

## 219. Queue capacity — How many workers prevent further growth?

**Scenario** ورودی ۸۰۰ پیام در ثانیه و ظرفیت هر worker برابر ۱۲۰ است. ۶۰هزار کار در صف مانده است.

چند Worker لازم است تا طول صف دیگر افزایش پیدا نکند؟

> حداقل ۷ worker با ظرفیت نظری ۸۴۰ لازم‌اند. برای نوسان و خرابی حاشیهٔ اضافه می‌گذارم.

## 220. Queue capacity — How fast can ten workers drain the queue?

ده Worker در چه مدت صف معوق را خالی می‌کنند؟

> ظرفیت اضافه ۴۰۰ در ثانیه است. با نرخ ثابت، ۶۰هزار پیام در ۱۵۰ ثانیه تخلیه می‌شود.

## 221. Queue capacity — Why track oldest message age alongside depth?

چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟

> تعداد ثابت می‌تواند پیام قدیمی گیرکرده را پنهان کند. سن مستقیماً تأخیر کسب‌وکار را نشان می‌دهد.

## 222. Queue capacity — When should admission control start?

چه زمانی باید پذیرش درخواست جدید را محدود کنیم؟

> وقتی زمان تخلیه از مهلت معتبر کار می‌گذرد، درخواست کم‌اولویت را عقب می‌اندازم یا رد می‌کنم.

## 223. Stream processing — Event time or processing time?

**Scenario** تراکنش ساعت ۱۰:۰۱ پس از بسته شدن گزارش پنج‌دقیقه‌ای در ۱۰:۰۸ می‌رسد.

تفاوت Event Time و Processing Time چیست؟

> برای فروش واقعی زمان وقوع و برای سنجش بار پردازش زمان دریافت را مبنا می‌گیرم.

## 224. Stream processing — What does a watermark represent?

Watermark در Stream Processing چه چیزی را نشان می‌دهد؟

> برآورد پیشرفت زمان رویداد است تا پردازشگر بداند چه زمانی پنجره را نهایی کند. دیررس بودن همچنان ممکن است.

## 225. Stream processing — How do you handle late arrivals?

پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟

> تا حد مجاز پنجره را اصلاح می‌کنم و بعد از آن رخداد را به مسیر تطبیق و نسخهٔ اصلاحی گزارش می‌فرستم.

## 226. Stream processing — Tumbling or sliding windows?

تفاوت پنجره‌های Tumbling و Sliding چیست؟

> جمع فروش هر پنج دقیقه پنجره‌های مجزا می‌خواهد. جمع پنج دقیقهٔ اخیر در هر دقیقه پنجرهٔ هم‌پوشان می‌خواهد.

## 227. Request and reply — How do you match a reply to a request?

**Scenario** سرویس قیمت‌گذاری روی بروکر پاسخ چند درخواست هم‌زمان را با ترتیب متفاوت برمی‌گرداند.

چطور پاسخ RPC را به درخواست پیام‌رسانی مربوط کنیم؟

> شناسهٔ correlation یکتا را در درخواست می‌گذارم و پاسخ با همان شناسه را به انتظار مربوط وصل می‌کنم.

## 228. Request and reply — Why use a reply-to address?

پراپرتی reply-to چه کاربردی دارد؟

> پاسخ‌دهنده بدون دانستن هویت ثابت کلاینت، نتیجه را به مقصد اعلام‌شدهٔ مجاز می‌فرستد.

## 229. Request and reply — What happens to late replies?

اگر پاسخ بعد از Timeout برسد چه می‌شود؟

> پس از مهلت، انتظار حافظه‌ای را حذف می‌کنم. برای عملیات اثرگذار نتیجهٔ دیررس را با وضعیت ماندگار تطبیق می‌دهم.

## 230. Request and reply — Why avoid chains of synchronous broker calls?

چرا از زنجیره درخواست‌های هم‌زمان روی Message Broker دوری می‌کنیم؟

> تأخیر و وابستگی زمانی جمع می‌شود و قطع یک سرویس منابع چند سرویس را نگه می‌دارد.

## 231. Event design review — How do you stop a feedback loop?

**Scenario** هر بار تغییر عکس پروفایل، پردازشگر خروجی را در همان مسیر ورودی ذخیره می‌کند و دوباره تحریک می‌شود.

چطور از حلقه بی‌پایان رویدادها جلوگیری کنیم؟

> مسیر ورودی و خروجی را جدا و trigger را به پیشوند ورودی محدود می‌کنم.

## 232. Event design review — How do you handle large binary payloads?

برای Payload باینری حجیم در پیام‌رسانی چه راهی مناسب است؟

> فایل را بیرون بروکر ذخیره و شناسهٔ نسخه، اندازه و ارجاع دارای کنترل دسترسی را ارسال می‌کنم.

## 233. Event design review — Why distinguish correlation ID from causation ID?

فرق correlationId و causationId چیست؟

> با correlation ID همهٔ رویدادهای یک خرید را کنار هم می‌بینم. با causation ID می‌فهمم مثلاً درخواست ارسال رسید دقیقاً در پاسخ به کدام پیام صادر شده است.

## 234. Event design review — How do you verify a routing fix?

چطور مطمئن شویم اصلاح Routing پیام درست کار می‌کند؟

> یک ورودی کنترل‌شده می‌فرستم و تعداد رویدادهای خروجی، مسیر و نبود انتشار بازگشتی را می‌سنجم.

## 235. Event design review — How do you deploy a new consumer without side effects?

چطور Consumer جدید را بدون ایجاد اثر واقعی آزمایش و منتشر کنیم؟

> در گروه جدا با خروجی آزمایشی پیام واقعی را می‌خوانم و قبل از فعال‌سازی، نتیجه را با مسیر فعلی می‌سنجم.

## 1601. What is event-driven architecture (EDA)?

معماری Event-driven یا EDA چیست؟

> در این معماری سرویس‌ها با انتشار و دریافت خبر یک اتفاق با هم کار می‌کنند. مثلا سرویس پرداخت بعد از ثبت موفق سفارش، OrderPaid را منتشر می‌کند و سرویس‌های انبار و پیامک مستقل به آن واکنش نشان می‌دهند. ناشر لازم نیست مصرف‌کننده‌ها را یکی‌یکی فراخوانی کند.

**Example** در فروشگاه اگر سرویس پیامک قطع باشد، پرداخت همچنان ثبت می‌شود و رویداد از مسیر ماندگار بعدا به پیامک می‌رسد. برای این رفتار به تحویل مطمئن، Retry و جلوگیری از اثر تکراری نیاز داریم.

**Follow-up** Event Producer، Event Consumer، Message Broker، نحوه مدیریت Eventual Consistency و Transactional Outbox.

**کلیدواژه‌ها** EDA event driven architecture معماری رویداد محور معماری ایونت درایون

## 1602. What is a message broker and why is it used?

Message Broker چیست و چرا از آن استفاده می‌کنیم؟

> بروکر واسطهٔ ارسال و دریافت پیام است. پیام را از Producer می‌گیرد، طبق قرارداد به مقصد می‌رساند و بسته به فناوری آن را نگه می‌دارد تا Consumer بتواند در زمان مناسب بخواند.

**Example** اگر صد درخواست تولید PDF یکجا برسد، صف RabbitMQ آنها را نگه می‌دارد تا چهار Worker با ظرفیت خودشان مصرف کنند. این کار فشار روی API را از ظرفیت پردازش جدا می‌کند.

**Follow-up** تفاوت Queue و Pub/Sub، ACK و Publisher Confirm.

**کلیدواژه‌ها** message broker middleware broker واسطه پیام مسیج بروکر RabbitMQ Kafka

## 1603. What is the difference between an event producer and an event consumer?

تفاوت Event Producer و Event Consumer چیست؟

> Producer واقعیت رخ‌داده را تولید و منتشر می‌کند. Consumer آن واقعیت را دریافت می‌کند و رفتار مرتبط خودش را انجام می‌دهد. یک Producer ممکن است چند Consumer مستقل داشته باشد.

**Example** سرویس سفارش OrderShipped می‌فرستد. Consumer اعلان پیام مشتری را آماده می‌کند و Consumer گزارش زمان ارسال را ثبت می‌کند. هر دو قرارداد مشترک رویداد را رعایت می‌کنند.

**Follow-up** Consumer Group و Fan-out، تفاوت Event و Command.

**کلیدواژه‌ها** producer consumer publisher subscriber event تولید کننده مصرف کننده ناشر مشترک

## 1604. How does synchronous communication differ from asynchronous messaging?

تفاوت ارتباط Synchronous و Asynchronous در پیام‌رسانی چیست؟

> در ارتباط هم‌زمان، فراخواننده برای تصمیم جاری منتظر نتیجه طرف مقابل است. در مدل غیرهم‌زمان، کار یا رویداد را ثبت می‌کند و نتیجه ممکن است بعدا برسد. پذیرش پیام توسط بروکر به معنی تمام شدن کار مقصد نیست.

**Example** برای استعلام موجودی قبل از تأیید خرید RPC با Deadline می‌خواهم. برای ساخت فایل رسید بعد از ثبت پرداخت، کار را به صف می‌دهم و وضعیت جدا نگه می‌دارم.

**Follow-up** Timeout، Idempotency و پاسخ دیررس.

**کلیدواژه‌ها** sync async asynchronous synchronous messaging همزمان غیرهمزمان RPC

## 1605. What is the difference between an event and a queued job?

تفاوت Event با Job در Message Queue چیست؟

> Event بیان می‌کند یک اتفاق قبلا رخ داده است، مثل InvoiceIssued. Job کاری است که باید انجام شود، مثل GenerateInvoicePdf، و ممکن است هنوز موفق نشده باشد. مصرف‌کننده رویداد می‌تواند چند اثر مستقل داشته باشد.

**Example** با انتشار OrderPaid حسابداری و ارسال هر دو باخبر می‌شوند. برای تولید فایل، Job مشخص را به Workerهای تولید PDF می‌دهم تا هر Job توسط یک Worker پردازش شود.

**Follow-up** Command، Event، Job Status و Retry.

**کلیدواژه‌ها** event job command task job queue رویداد تسک کار صف دستور

## 1606. What is fan-out in an event-driven system?

Fan-out در معماری Event-driven چیست؟

> یک پیام ورودی به چند مقصد مستقل تحویل داده می‌شود تا هر مصرف‌کننده پردازش خودش را انجام دهد. این با چند Worker روی یک صف کاری فرق دارد که کارها را بین خود تقسیم می‌کنند.

**Example** در RabbitMQ یک Exchange و سه صف مستقل برای مالی، انبار و ایمیل می‌سازم. اگر ایمیل کند شود، صف انبار همچنان جدا پیش می‌رود.

**Follow-up** Binding، Routing Key، Consumer Group و Backpressure.

**کلیدواژه‌ها** fanout fan-out pub sub پخش رویداد چند مصرف کننده exchange

## 1607. What is a Kafka topic and how does it relate to partitions?

Topic در Kafka چیست و چه ارتباطی با Partition دارد؟

> Topic یک جریان منطقی از رکوردهای مرتبط است که به یک یا چند Partition تقسیم می‌شود. هر Partition ترتیب خودش و شماره Offset جدا دارد. Consumer Group می‌تواند پارتیشن‌ها را بین اعضا تقسیم کند.

**Example** برای orders.events با شش Partition، شش Consumer در یک گروه معمولی می‌توانند هم‌زمان از پارتیشن‌های متفاوت بخوانند. ترتیب کل Topic یکپارچه تضمین نمی‌شود.

**Follow-up** Partition Key، Offset و Consumer Group Rebalance.

**کلیدواژه‌ها** Kafka topic partition تاپیک پارتیشن offset

## 1608. What are choreography and orchestration in event-driven architecture?

Choreography و Orchestration در معماری رویدادمحور چه تفاوتی دارند؟

> در Choreography سرویس‌ها با شنیدن رویدادهای یکدیگر گردش کار را جلو می‌برند. در Orchestration یک هماهنگ‌کننده وضعیت مراحل و فرمان بعدی را مشخص می‌کند. هر دو ممکن است با پیام‌رسانی پیاده شوند.

**Example** برای خریدی با رزرو، پرداخت، ارسال و جبران، Orchestrator می‌تواند Timeout پرداخت و آزادسازی رزرو را صریح کنترل کند. برای واکنش‌های مستقل به OrderPaid، Choreography ساده است.

**Follow-up** Saga، Compensation و Correlation ID.

**کلیدواژه‌ها** choreography orchestration هماهنگ کننده ساگا معماری رویداد

## 1609. What does eventual consistency mean in an event-driven workflow?

Eventual Consistency در سیستم Event-driven یعنی چه؟

> به‌روزرسانی در سرویس‌های مستقل لزوما در یک لحظه دیده نمی‌شود. اگر تغییر تازه‌ای ایجاد نشود و مسیر انتشار و پردازش سالم بماند، نسخه‌ها در نهایت به وضعیت سازگار می‌رسند.

**Example** ممکن است پرداخت ثبت شده ولی داشبورد تا چند ثانیه OrderPaid را نگرفته باشد. رابط وضعیت را «در حال به‌روزرسانی» نشان می‌دهد. برای مانده قطعی از مالک داده می‌خوانم.

**Follow-up** Read-your-writes، Replication Lag و Versioning.

**کلیدواژه‌ها** eventual consistency سازگاری نهایی lag delayed event

## 1610. What is a poison message and how do you identify it?

Poison Message چیست و چطور آن را تشخیص دهیم؟

> پیامی است که پردازش آن بارها شکست می‌خورد و تکرار معمولی مشکلش را حل نمی‌کند، مثلا Payload ناقص یا نسخه ناسازگار. باید علت و تعداد تلاش را ثبت کنیم و بعد از حد مشخص، پیام را از مسیر عادی جدا کنیم.

**Example** اگر quantity در یک پیام مقدار منفی و خلاف قرارداد باشد، Retry بی‌پایان صف را معطل می‌کند. با ثبت علت در DLQ بعد از بررسی داده یا کد می‌توانیم آن را دوباره پردازش کنیم.

**Follow-up** تشخیص Transient Error از Permanent Error، Dead Letter Queue.

**کلیدواژه‌ها** poison message bad message DLQ retry پیام خراب

## 1611. What does queue durable=true do in RabbitMQ?

پراپرتی durable: true در Queue ربیت‌ام‌کیو چه کاری انجام می‌دهد؟

> Durable یعنی خود تعریف صف برای Restart بروکر ماندگار است. برای نگهداری پیام‌های کاری، ماندگاری پیام و تضمین انتشار را هم باید مطابق نوع صف تنظیم کرد. durable به‌تنهایی تأیید پردازش را تضمین نمی‌کند.

**Example** در NestJS از queueOptions: { durable: true } برای صف orders استفاده می‌کنم و پیام‌های مهم را ماندگار منتشر می‌کنم. بعد از Restart در تست باید صف و پیام‌های تأییدشدهٔ معوق باقی بمانند.

**Follow-up** فرق Queue Durability با Persistent Message و Publisher Confirm.

```ts
// NestJS RMQ microservice options
{
  transport: Transport.RMQ,
  options: {
    urls: ['amqp://broker'],
    queue: 'orders.queue',
    queueOptions: { durable: true },
    noAck: false,
  },
}
```

**کلیدواژه‌ها** durable queueOptions RabbitMQ ماندگاری صف

## 1612. What does the exclusive queue property do?

پراپرتی exclusive در RabbitMQ چه کاری می‌کند؟

> صف Exclusive به اتصالی که آن را اعلام کرده محدود است و با پایان آن اتصال حذف می‌شود. برای صف‌های موقتی پاسخ یک Client کاربرد دارد و برای صف مشترک Workerهای چند Pod مناسب نیست.

**Example** برای یک Client RPC می‌توان صف پاسخ با نام تولیدشده و exclusive تعریف کرد. اگر Podهای دیگر بخواهند همان صف را مصرف کنند، محدودیت مالکیت اتصال مشکل ایجاد می‌کند.

**Follow-up** فرق Exclusive و Auto-delete و رفتار هنگام قطع Connection.

**کلیدواژه‌ها** exclusive exclusive queue RabbitMQ صف اختصاصی

## 1613. What does autoDelete mean on a RabbitMQ queue?

پراپرتی autoDelete یا auto-delete در RabbitMQ چه کاری انجام می‌دهد؟

> صف Auto-delete که دست‌کم یک Consumer داشته، پس از جدا شدن آخرین Consumer حذف می‌شود. تعریف صف و پیام‌های باقیمانده همراه آن از بین می‌روند. صفی که هرگز Consumer نداشته الزاماً با این ویژگی حذف نمی‌شود.

**Example** برای اشتراک زندهٔ موقت مناسب است. برای صف ثبت فاکتور که باید تا برگشت Worker پیام‌ها را نگه دارد autoDelete را فعال نمی‌کنم.

**Follow-up** فرق Auto-delete با x-expires و Exclusive.

**کلیدواژه‌ها** autoDelete auto-delete queue صف موقت حذف خودکار

## 1614. What do persistent and deliveryMode=2 mean in RabbitMQ?

پراپرتی persistent و deliveryMode=2 در پیام RabbitMQ چه معنی دارند؟

> در AMQP 0-9-1 حالت ۲ پیام را ماندگار علامت می‌زند و حالت ۱ موقت است. در صف کلاسیک Durable، برای پذیرش قابل اتکا از پیام ماندگار همراه Publisher Confirm استفاده می‌کنم. رفتار دقیق ذخیره و بازتکثیر به نوع صف وابسته است.

**Example** در amqplib انتشار با گزینه persistent: true انجام می‌شود. قطع شدن شبکه قبل از دریافت Confirm هنوز نتیجه را مبهم می‌کند، پس تکرار امن با messageId لازم است.

**Follow-up** Delivery Mode، نوع Queue و Publisher Confirms.

**کلیدواژه‌ها** persistent deliveryMode delivery_mode RabbitMQ ماندگاری پیام

## 1615. What is the difference between x-message-ttl and message expiration?

تفاوت x-message-ttl و پراپرتی expiration پیام در RabbitMQ چیست؟

> x-message-ttl محدودیت عمر پیام‌ها را در یک صف مشخص می‌کند. expiration عمر همان پیام را هنگام انتشار تعیین می‌کند. وقتی هر دو باشند، محدودیت کوتاه‌تر اعمال می‌شود. واحد زمان میلی‌ثانیه است و expiration در AMQP 0-9-1 به صورت رشته می‌آید.

**Example** صف اعلان می‌گوید TTL برابر ۶۰ هزار باشد ولی پیام کد یک‌بارمصرف expiration برابر ۱۰ هزار دارد. پس آن پیام بعد از حدود ده ثانیه دیگر برای تحویل معتبر نیست.

**Follow-up** تفاوت Message TTL با Queue TTL، نحوه Dead-letter شدن.

**کلیدواژه‌ها** x-message-ttl expiration TTL per message عمر پیام

## 1616. What does x-expires control in RabbitMQ?

پراپرتی x-expires در RabbitMQ چه چیزی را کنترل می‌کند؟

> عمر خود صفِ بدون استفاده را تعیین می‌کند. با منقضی شدن صف، تعریف و محتوای آن حذف می‌شود. x-expires برای عمر پیام‌های داخل صف استفاده نمی‌شود.

**Example** صف موقتی پاسخ را می‌توان با x-expires برابر ۳۰۰۰۰۰ ساخت تا اگر مدت مجاز بدون استفاده ماند پاک شود. صف اصلی سفارش باید طبق نیاز نگهداری شود.

**Follow-up** فرق x-expires و x-message-ttl، چرخه عمر Queue.

**کلیدواژه‌ها** x-expires expires queue TTL انقضای صف

## 1617. What does x-dead-letter-exchange do?

پراپرتی x-dead-letter-exchange در RabbitMQ چه کاری می‌کند؟

> Exchange مقصد برای پیام‌هایی است که از صف اولیه Dead-letter می‌شوند، مثلا پس از Reject بدون Requeue یا انقضای TTL پیام. این Exchange باید مسیر Binding به صف مقصد داشته باشد تا پیام قابل رسیدگی شود.

**Example** برای orders.queue، orders.dlx را مقصد خطا می‌گذارم و orders.failed را به آن متصل می‌کنم. پیام نامعتبر را NACK با requeue=false می‌کنم تا به مسیر خطا برود.

**Follow-up** Routing، NACK، TTL و DLQ Redrive.

**کلیدواژه‌ها** x-dead-letter-exchange DLX dead letter exchange صف خطا

## 1618. What does x-dead-letter-routing-key do?

پراپرتی x-dead-letter-routing-key در RabbitMQ چه کاری انجام می‌دهد؟

> هنگام Dead-letter کردن، Routing Key جدید را برای انتشار به DLX تعیین می‌کند. در نبود این تنظیم، کلید یا کلیدهای اصلی پیام طبق رفتار بروکر استفاده می‌شوند. Binding مقصد باید با کلید مورد انتظار هماهنگ باشد.

**Example** برای سفارش با Routing Key برابر order.created، کلید خطا را orders.failed می‌گذارم تا همه شکست‌ها به صف مخصوص خطا برسند.

**Follow-up** Binding و مسیریابی پیام برگشتی، x-death Header.

**کلیدواژه‌ها** x-dead-letter-routing-key routing key DLQ کلید مسیریابی

## 1619. What does mandatory=true do when publishing a RabbitMQ message?

گزینه mandatory: true هنگام Publish پیام در RabbitMQ چه کاربردی دارد؟

> اگر Exchange نتواند پیام را به هیچ صفی مسیریابی کند، پیام Mandatory به Publisher برگردانده می‌شود. برنامه باید رخداد Return را مدیریت کند. Confirm موفق به‌تنهایی تضمین نمی‌کند پیام به صف موردنظر رسیده باشد.

**Example** اگر Routing Key پیام اشتباه باشد، amqplib رویداد return را می‌گیرد. در نبود mandatory ممکن است پیام بی‌مسیر حذف شود و برنامه دیر متوجه خطا شود.

**Follow-up** basic.return، Publisher Confirm و Alternate Exchange.

**کلیدواژه‌ها** mandatory basic.return publisher confirm unroutable RabbitMQ

## 1620. What does x-max-length limit on a RabbitMQ queue?

پراپرتی x-max-length در RabbitMQ چه چیزی را محدود می‌کند؟

> حد تعداد پیام‌های آمادهٔ تحویل در یک صف را مشخص می‌کند. پیام‌های تحویل‌شده ولی تأییدنشده در این شمارش محدودیت طول صف وارد نمی‌شوند. با رسیدن به سقف، سیاست Overflow تعیین می‌کند چه اتفاقی بیفتد.

**Example** برای صف پیش‌نمایش تعداد پیام آماده را مثلا به ده‌هزار محدود می‌کنم. برای صف حساس مالی بدون تصمیم دربارهٔ Reject یا Dead-letter سقف کورکورانه نمی‌گذارم.

**Follow-up** فرق Ready و Unacked، Overflow Policy و Backpressure.

**کلیدواژه‌ها** x-max-length queue length max length overflow ظرفیت صف

## 1621. What does x-overflow=reject-publish change?

پراپرتی x-overflow با مقدار reject-publish چه تغییری ایجاد می‌کند؟

> وقتی صف به حد طول خود برسد، انتشار جدید را برای آن صف رد می‌کند. با Publisher Confirm ناشر می‌تواند رد انتشار را تشخیص دهد. در سیاست drop-head معمولا پیام آماده قدیمی‌تر کنار گذاشته می‌شود.

**Example** برای کار مهم، ترجیح می‌دهم Publisher از عدم پذیرش خبر داشته باشد و با فشار کنترل‌شده دوباره تلاش کند. برای داده گذرا حذف قدیمی‌ها ممکن است قابل قبول باشد.

**Follow-up** Publisher Confirm ناموفق، سیاست پذیرش و retry.

**کلیدواژه‌ها** x-overflow reject-publish drop-head RabbitMQ سیاست سرریز

## 1622. What does x-queue-type=quorum select?

پراپرتی x-queue-type با مقدار quorum در RabbitMQ چه کاری انجام می‌دهد؟

> نوع صف را مشخص می‌کند. Quorum Queue با عضویت و تکثیر مبتنی بر اجماع کار می‌کند و هدفش تحمل خرابی گره‌هاست. صف کلاسیک و Quorum رفتار و هزینه متفاوتی دارند. نوع صف باید با تنظیمات و نیاز ماندگاری سازگار باشد.

**Example** برای orders.queue مهم از x-queue-type: quorum روی چند گره استفاده می‌کنم و خرابی یک عضو را در محیط آزمایش با Publish Confirm و مصرف بررسی می‌کنم.

**Follow-up** Replication، Quorum و سیاست Failover.

**کلیدواژه‌ها** x-queue-type quorum classic queue type RabbitMQ

## 1623. What does the RabbitMQ redelivered flag tell a consumer?

پراپرتی redelivered در پیام RabbitMQ چه چیزی نشان می‌دهد؟

> اگر true باشد، بروکر نشان می‌دهد این پیام قبلا تحویل شده و دوباره تحویل شده است. این پرچم ثابت نمی‌کند اثر کسب‌وکار قبلی موفق بوده یا ناموفق. برای تصمیم درباره اثر تکراری از کلید یکتا استفاده می‌کنم.

**Example** Worker قبلی موجودی را کم کرده و قبل ACK قطع شده. redelivered=true می‌تواند دیده شود، اما فقط بررسی Inbox مشخص می‌کند آیا کاهش موجودی انجام شده است.

**Follow-up** Delivery Tag، ACK، Inbox و Idempotency.

**کلیدواژه‌ها** redelivered redelivery delivery flag تحویل مجدد

## 1624. What is a consumerTag in RabbitMQ?

پراپرتی consumerTag در RabbitMQ چه کاربردی دارد؟

> شناسه یک Subscription مصرف‌کننده روی Channel است. کلاینت یا بروکر آن را تعیین می‌کند و می‌توان از آن برای شناسایی و لغو همان مصرف‌کننده استفاده کرد. شناسه پیام یا Delivery Tag نیست.

**Example** وقتی نمونه سرویس سفارش در حال Shutdown است، با Tag مصرف‌کننده دریافت کار جدید را متوقف می‌کنم و برای تحویل‌های جاری تصمیم ACK یا بازتحویل می‌گیرم.

**Follow-up** Channel، Consumer Cancellation و Graceful Shutdown.

**کلیدواژه‌ها** consumerTag consumer tag basic.cancel shutdown RabbitMQ

## 1625. What does the headers property carry in a RabbitMQ message?

پراپرتی headers در پیام RabbitMQ چه چیزی را منتقل می‌کند؟

> Headers مجموعه Metadata دلخواه برنامه است. می‌توان نسخه قرارداد، شناسه رهگیری یا اطلاعات لازم برای Routing با Headers Exchange را در آن قرار داد. Headerها نباید تنها مرجع احراز هویت یا حقیقت مالی باشند.

**Example** هدرهای schemaVersion و traceId را کنار Payload می‌گذارم. مصرف‌کننده نسخه را بررسی و traceId را در لاگ ثبت می‌کند. داده حساس مشتری را داخل Header یا لاگ کپی نمی‌کنم.

**Follow-up** Headers Exchange، Trace ID و Schema Evolution.

**کلیدواژه‌ها** headers header exchange schemaVersion traceId metadata

## 1626. What does bootstrap.servers configure in Kafka?

پراپرتی bootstrap.servers در Kafka چه کاری انجام می‌دهد؟

> فهرست اولیه نشانی‌های بروکر برای کشف Metadata خوشه را تعیین می‌کند. Client بعد از اتصال، اطلاعات بروکرها و Leaderهای پارتیشن را از خوشه می‌گیرد. لازم نیست تمام اعضا در Bootstrap باشند ولی چند نشانی معتبر مقاومت شروع را بهتر می‌کند.

**Example** در KafkaJS گزینه client.brokers نقش مشابه دارد. برای مثال سه آدرس داخلی Broker می‌دهم تا خرابی یکی مانع کشف اولیه نشود.

**Follow-up** Advertised Listeners، Metadata و Broker Leader.

**کلیدواژه‌ها** bootstrap.servers brokers bootstrap Kafka KafkaJS

## 1627. How do group.id and client.id differ in Kafka?

تفاوت group.id و client.id در Kafka چیست؟

> group.id هویت گروه مصرف و محل مدیریت offsetهای ثبت‌شده آن را مشخص می‌کند. client.id برای شناسایی Client در درخواست‌ها، متریک و ردیابی سمت بروکر مفید است. تغییر client.id معمولا گروه مصرف را مستقل نمی‌کند.

**Example** Consumerهای مالی از group.id=billing و انبار از group.id=inventory استفاده می‌کنند. هر نمونه می‌تواند client.id متمایز داشته باشد تا پایش آن ساده شود.

**Follow-up** Offset Scope، Consumer Group و Client Metrics.

**کلیدواژه‌ها** group.id client.id groupId clientId Kafka consumer group

## 1628. What does the producer acks setting control in Kafka?

پراپرتی acks در Producer کافکا چه چیزی را کنترل می‌کند؟

> acks سطح تأیید مورد انتظار برای ارسال رکورد را تعیین می‌کند. ۰ منتظر پاسخ بروکر نمی‌ماند، ۱ منتظر ثبت Leader است و all یا -1 منتظر تأیید همه اعضای فعلی ISR با رعایت حداقل ISR می‌ماند. حالت all هزینه و دوام متفاوتی دارد.

**Example** برای رویداد مالی acks=all را با ضریب تکثیر سه و min.insync.replicas=2 بررسی می‌کنم. اگر ISR به یک عضو برسد، ترجیح می‌دهم نوشتن خطا بدهد تا تضمین موردنظر تضعیف نشود.

**Follow-up** ISR، min.insync.replicas و اثر خرابی Leader.

```properties
acks=all
enable.idempotence=true
# Topic config, with replication factor 3:
# min.insync.replicas=2
```

**کلیدواژه‌ها** acks acks=0 acks=1 acks=all min.insync.replicas producer Kafka

## 1629. What does enable.idempotence do for a Kafka producer?

پراپرتی enable.idempotence در Kafka Producer چه کاربردی دارد؟

> برای جلوگیری از بعضی ثبت‌های تکراری ناشی از تلاش دوباره یک Producer در بروکر است. شناسه و شماره توالی Producer به تشخیص ارسال مجدد کمک می‌کنند. این قابلیت شناسه رویداد کسب‌وکار یا Idempotency مصرف‌کننده را حذف نمی‌کند.

**Example** اگر تأیید یک Batch به Producer نرسد و Client همان ارسال را Retry کند، Idempotent Producer برای جلوگیری از ثبت دوباره آن مفید است. انتشار مجدد مستقل OrderPaid همچنان باید جدا کنترل شود.

**Follow-up** Producer Retry، max.in.flight و محدودیت Exactly-once.

**کلیدواژه‌ها** enable.idempotence idempotent producer Kafka KafkaJS idempotency

## 1630. What does max.in.flight.requests.per.connection limit?

پراپرتی max.in.flight.requests.per.connection در Kafka چه چیزی را محدود می‌کند؟

> تعداد درخواست‌های ارسال‌شده و هنوز بی‌پاسخ روی هر اتصال Producer را محدود می‌کند. بالا بودن آن می‌تواند توان ارسال را زیاد کند. بدون Idempotence و با Retry ممکن است ترتیب Batchها عوض شود. برای تنظیمات Idempotent Producer محدودیت‌های Client را رعایت می‌کنم.

**Example** اگر ارسال A خطا بخورد و B زودتر ثبت شود، Retry A بدون تضمین مناسب ممکن است ترتیب A و B را تغییر دهد. برای رویداد سفارش ترتیب ثبت مهم است.

**Follow-up** Idempotence، Retry و حفظ ترتیب در Partition.

**کلیدواژه‌ها** max.in.flight.requests.per.connection maxInFlightRequests order producer

## 1631. How do retries and delivery.timeout.ms interact in Kafka?

تفاوت retries و delivery.timeout.ms در Kafka Producer چیست؟

> retries سقف تعداد تلاش دوباره را تعیین می‌کند و delivery.timeout.ms بودجه زمانی تحویل و گزارش موفقیت یا شکست رکورد را محدود می‌کند. رسیدن به سقف زمان یا خطای غیرقابل بازیابی می‌تواند قبل از مصرف تمام تلاش‌ها ارسال را ناموفق کند.

**Example** اگر زمان مجاز تحویل سفارش ۳۰ ثانیه باشد، retries خیلی زیاد نباید باعث انتظار نامحدود درخواست شود. در KafkaJS نام و رفتار گزینه‌های Retry متفاوت است و مستند Client را می‌سنجم.

**Follow-up** request.timeout.ms، Backoff و مدیریت زمان کل درخواست.

**کلیدواژه‌ها** retries delivery.timeout.ms request.timeout.ms retry timeout Kafka

## 1632. What does linger.ms control in a Kafka producer?

پراپرتی linger.ms در Kafka Producer چه کاری انجام می‌دهد؟

> فرصت کوتاهی برای پر شدن Batch قبل از ارسال می‌دهد. وقتی Batch پر شود ممکن است زودتر فرستاده شود. مقدار بیشتر می‌تواند تعداد درخواست شبکه را کم کند اما برای پیام‌های پراکنده تأخیر اضافه دارد.

**Example** در ارسال لاگ پرحجم، چند میلی‌ثانیه انتظار برای دسته‌بندی ارزش دارد. برای اعلان فوری، Latency واقعی را با مقدار کم در بار نماینده بررسی می‌کنم.

**Follow-up** batch.size، Throughput، Latency و تنظیمات KafkaJS.

**کلیدواژه‌ها** linger.ms lingerMs batching latency Kafka

## 1633. What does batch.size control in Kafka?

پراپرتی batch.size در Producer کافکا چه چیزی را تعیین می‌کند؟

> اندازه هدف دستهٔ رکوردهایی را که Producer برای هر پارتیشن کنار هم می‌گذارد مشخص می‌کند. این تنظیم حد اندازه تمام پیام‌های یک Topic نیست. فرستادن یک Batch می‌تواند با پر شدن اندازه یا رسیدن مهلت Linger رخ دهد.

**Example** برای پیام‌های حدود یک کیلوبایت، Batch چند ده کیلوبایتی می‌تواند تعداد ارسال‌ها را کم کند. هم حافظه Producer و هم اندازه مجاز رکورد در بروکر را بررسی می‌کنم.

**Follow-up** linger.ms، max.request.size و ظرفیت حافظه Producer.

**کلیدواژه‌ها** batch.size batchSize Kafka producer batch

## 1634. What does compression.type change in Kafka?

پراپرتی compression.type در Kafka چه کاری انجام می‌دهد؟

> الگوریتم فشرده‌سازی داده تولیدشده را در Producer تعیین می‌کند. گزینه‌هایی مثل lz4 یا zstd بسته به Client پشتیبانی می‌شوند. فشرده‌سازی معمولا ترافیک و حجم ذخیره را کم می‌کند و هزینه پردازش اضافه دارد.

**Example** برای JSONهای تکرارشونده، مصرف CPU و اندازه Batch را با lz4 و zstd روی داده مشابه مقایسه می‌کنم. فشرده‌سازی فایل تصویری از قبل فشرده ممکن است سود کمی داشته باشد.

**Follow-up** نسبت Compression، مصرف CPU و Benchmark.

**کلیدواژه‌ها** compression.type compression Kafka lz4 zstd gzip

## 1635. What does auto.offset.reset=latest do in a new Kafka consumer group?

پراپرتی auto.offset.reset با مقدار latest در گروه مصرف جدید Kafka چه کاری می‌کند؟

> اگر گروه Offset معتبر برای آن پارتیشن نداشته باشد، latest خواندن را از انتهای فعلی لاگ شروع می‌کند. earliest از ابتدای داده باقی‌مانده می‌خواند. وقتی Offset معتبر موجود است، تنظیم reset آن را خودکار تغییر نمی‌دهد.

**Example** گروه جدید گزارش که باید سفارش‌های قدیمی را هم حساب کند با earliest شروع می‌کند. گروه اعلان لحظه‌ای که فقط اتفاق‌های بعد از شروع را می‌خواهد ممکن است latest را انتخاب کند.

**Follow-up** Offset موجود، Replay و تغییر تعداد Partition.

**کلیدواژه‌ها** auto.offset.reset latest earliest none fromBeginning KafkaJS

## 1636. What does enable.auto.commit=false change for a Kafka consumer?

پراپرتی enable.auto.commit: false در Kafka Consumer چه تغییری ایجاد می‌کند؟

> ثبت خودکار Offset را غیرفعال می‌کند تا برنامه بعد از رسیدن کار به نقطه اطمینان، ثبت Offset را مدیریت کند. خودکار نبودن Commit به معنی Exactly-once نیست و ممکن است پس از Crash پیام دوباره تحویل شود.

**Example** اگر ثبت فاکتور موفق باشد ولی برنامه قبل از commit Offset قطع شود، دوباره همان رکورد را می‌خواند. ثبت یکتای شناسه فاکتور مانع ایجاد فاکتور اضافه می‌شود.

**Follow-up** زمان Commit بعد از Commit DB، تفاوت Idempotency و Exactly-once.

**کلیدواژه‌ها** enable.auto.commit autoCommit commitOffsets Kafka Consumer

## 1637. What does max.poll.records limit in Kafka?

پراپرتی max.poll.records در Kafka Consumer چه چیزی را محدود می‌کند؟

> حداکثر تعداد رکوردهایی که یک فراخوانی poll به برنامه برمی‌گرداند را تعیین می‌کند. این تنظیم به‌تنهایی اندازه دریافت بایتی از بروکر را محدود نمی‌کند. اندازه پردازش را با مهلت Poll و حافظه برنامه هماهنگ می‌کنم.

**Example** اگر هر رکورد حدود نیم ثانیه کار بخواهد، Batch صدتاییِ سری ممکن است پنجاه ثانیه طول بکشد. تعداد رکورد و ظرفیت پردازش را طوری تنظیم می‌کنم که گروه بی‌دلیل Rebalance نشود.

**Follow-up** max.poll.interval.ms، Backpressure و Consumer Rebalance.

**کلیدواژه‌ها** max.poll.records max poll records batch Kafka

## 1638. How do session.timeout.ms and heartbeat.interval.ms differ in Kafka?

تفاوت session.timeout.ms و heartbeat.interval.ms در Kafka Consumer چیست؟

> در پروتکل کلاسیک گروه، Session Timeout مهلت تشخیص از دست رفتن عضو گروه است و Heartbeat Interval فاصله ارسال اعلان زنده بودن است. فاصله Heartbeat باید با مهلت Session هماهنگ باشد. در پروتکل‌های جدید گروه بعضی تنظیمات در سمت بروکر کنترل می‌شوند.

**Example** اگر Session Timeout خیلی کم باشد، وقفه موقت شبکه باعث خروج عضو و Rebalance می‌شود. Heartbeat سالم هم جای سنجش پیشرفت واقعی پردازش را نمی‌گیرد.

**Follow-up** max.poll.interval.ms، تفاوت Session و پیشرفت پردازش.

**کلیدواژه‌ها** session.timeout.ms heartbeat.interval.ms sessionTimeout heartbeatInterval KafkaJS

## 1639. What do retention.ms and cleanup.policy configure in a Kafka topic?

پراپرتی‌های retention.ms و cleanup.policy در Kafka Topic چه کاربردی دارند؟

> cleanup.policy نوع مدیریت تاریخچه لاگ مانند delete یا compact را مشخص می‌کند. در سیاست delete، retention.ms بازه نگهداری زمانی قبل از واجد شرایط شدن Segmentهای قدیمی برای حذف را تعیین می‌کند. حذف دقیقا به‌ازای هر پیام در همان میلی‌ثانیه انجام نمی‌شود.

**Example** برای رویدادهای گزارش ممکن است هفت روز تاریخچه بخواهم. برای وضعیت آخر مشتری Compact را بررسی می‌کنم. قبل از کوتاه کردن Retention باید نیاز Replay مصرف‌کننده‌ها را بدانم.

**Follow-up** Retention بر اساس حجم، Log Compaction و Segment.

**کلیدواژه‌ها** retention.ms cleanup.policy compact delete retention Kafka

## 1640. What does specversion mean in a CloudEvents event?

پراپرتی specversion در CloudEvents چه چیزی را مشخص می‌کند؟

> نسخه مشخصات Envelope خود CloudEvents را مشخص می‌کند تا مصرف‌کننده بداند Metadata استاندارد را چگونه تفسیر کند. نسخه Payload کسب‌وکار را باید جدا با type یا dataschema یا قرارداد تعیین کرد.

**Example** در Event سفارش specversion برابر 1.0 است و type می‌تواند orders.paid.v2 باشد. تغییر نسخه Payload به v2 لزوما specversion را عوض نمی‌کند.

**Follow-up** فرق Spec Version با Event Schema Version.

```json
{
  "specversion": "1.0",
  "type": "orders.paid.v2",
  "source": "/orders",
  "id": "evt-42",
  "subject": "orders/42",
  "datacontenttype": "application/json",
  "data": { "orderId": 42 }
}
```

**کلیدواژه‌ها** specversion CloudEvents event version envelope

## 1641. What does the type attribute identify in a CloudEvents message?

پراپرتی type در یک CloudEvent چه کاربردی دارد؟

> نوع رویداد کسب‌وکار را با نام مشخص می‌کند تا مصرف‌کننده بفهمد کدام اتفاق رخ داده و Handler مربوط را انتخاب کند. تعریف نام و نسخه رویداد باید در قرارداد توافق شده باشد.

**Example** type=orders.paid.v1 به Handler پرداخت‌شده می‌رسد ولی orders.cancelled.v1 رفتار لغو را فعال می‌کند. نوع ناشناخته را طبق سیاست خطا ثبت می‌کنم.

**Follow-up** Event Contract، Naming و Schema Evolution.

**کلیدواژه‌ها** type event type CloudEvents eventName MessagePattern

## 1642. What do source and id identify in CloudEvents?

پراپرتی‌های source و id در CloudEvents چه کاری انجام می‌دهند؟

> source زمینه‌ای را معرفی می‌کند که رخداد در آن اتفاق افتاده و id شناسه رخداد در همان زمینه است. ترکیب این دو برای تشخیص یک رخداد تکراری استفاده می‌شود. id با شناسه Entity مثل orderId یکی نیست.

**Example** source=/orders و id=evt-42 ممکن است پیام OrderPaid برای سفارش ۱۷ باشد. رویداد بعدی OrderShipped همان orderId را دارد ولی شناسه رویداد تازه می‌گیرد.

**Follow-up** Idempotent Consumer، Correlation ID و Aggregate ID.

**کلیدواژه‌ها** source id eventId CloudEvents deduplication شناسه رویداد

## 1643. What is the subject attribute for in CloudEvents?

پراپرتی subject در CloudEvents چه کاربردی دارد؟

> subject موضوع یا منبع مشخص‌تر رخداد در زمینه source را مشخص می‌کند و اختیاری است. می‌توان از آن برای فیلتر رویدادها بدون بررسی کل Payload استفاده کرد.

**Example** برای source=/orders، subject=orders/42 نشان می‌دهد رویداد مربوط به کدام سفارش است. Consumer گزارش می‌تواند رویدادهای سفارش ۴۲ را با آن دسته‌بندی کند.

**Follow-up** تفاوت Subject با source و شناسه Entity.

**کلیدواژه‌ها** subject CloudEvents subject routing event metadata

## 1644. What does the time attribute mean in a CloudEvents event?

پراپرتی time در CloudEvents چه زمانی را نشان می‌دهد؟

> در صورت وجود، زمان وقوع رخداد را با قالب زمانی مشخص می‌کند. این زمان با لحظه دریافت پیام در Consumer لزوما یکی نیست. برای رویداد دیررس می‌توان هر دو زمان را جدا نگه داشت.

**Example** اگر پرداخت ساعت ۱۰ انجام شده ولی به‌علت خرابی شبکه ساعت ۱۰:۰۵ مصرف شود، time برای رخداد پرداخت همان ساعت ۱۰ است. زمان دریافت برای اندازه‌گیری Lag ثبت می‌شود.

**Follow-up** Event Time، Processing Time و Watermark.

**کلیدواژه‌ها** time event time timestamp CloudEvents processing time

## 1645. How do data, datacontenttype and dataschema differ in CloudEvents?

تفاوت پراپرتی‌های data، datacontenttype و dataschema در CloudEvents چیست؟

> data محتوای کسب‌وکار رخداد است، datacontenttype در صورت وجود نوع رسانه آن محتوا را توصیف می‌کند و dataschema در صورت وجود مرجعی برای Schema همان داده است. قرارداد باید نوع و واحد فیلدهای مالی را به‌روشنی مشخص کند.

**Example** برای data={"orderId":42,"amount":50000}، نوع محتوا application/json است و dataschema می‌تواند به نسخه قرارداد OrderPaid اشاره کند. Consumer قبل از اثر مالی داده را اعتبارسنجی می‌کند.

**Follow-up** Schema Registry، Content-Type و سازگاری نسخه‌ها.

**کلیدواژه‌ها** data datacontenttype dataschema payload CloudEvents schema

## 1646. What does noAck=false configure in NestJS RabbitMQ transport?

پراپرتی noAck: false در NestJS RabbitMQ چه کاری انجام می‌دهد؟

> تأیید دستی پیام را فعال می‌کند. Handler باید پس از تکمیل موفق کار، پیام را روی Channel مربوط ACK کند. اگر Consumer بدون ACK قطع شود، پیام می‌تواند دوباره تحویل داده شود.

**Example** از RmqContext، پیام و Channel را می‌گیرم. بعد از commit فاکتور channel.ack(message) می‌زنم. در خطای دائمی طبق مسیر DLQ، NACK بدون Requeue می‌دهم.

**Follow-up** prefetchCount، ACK بعد از Commit و NACK بدون Requeue.

```ts
@EventPattern('orders.paid')
async handlePaid(@Payload() event: OrderPaid, @Ctx() ctx: RmqContext) {
  // Idempotent operation; failure uses the configured retry/DLQ path.
  await this.invoiceService.createIdempotently(event);
  ctx.getChannelRef().ack(ctx.getMessage());
}
```

**کلیدواژه‌ها** noAck false RmqContext manual ack NestJS RabbitMQ

## 1647. What does prefetchCount configure in NestJS RabbitMQ transport?

پراپرتی prefetchCount در NestJS RabbitMQ چه کاری می‌کند؟

> تعداد پیام‌های تحویل‌شده و هنوز ACK نشده‌ای را که مصرف‌کننده می‌تواند داشته باشد محدود می‌کند. این مقدار به کنترل فشار و توزیع کار بین Consumerها کمک می‌کند. با ACK خودکار نباید روی آن به عنوان سقف واقعی کار در حال اجرا حساب کنیم.

**Example** برای Worker با توان پردازش دو سفارش هم‌زمان، prefetchCount نزدیک دو را همراه noAck=false آزمایش می‌کنم. بعد از تکمیل هر سفارش و ACK، بروکر می‌تواند پیام تازه بدهد.

**Follow-up** Manual ACK، تعداد Workerها و Backpressure.

**کلیدواژه‌ها** prefetchCount noAck prefetch NestJS RabbitMQ concurrency

## 1648. What does producerOnlyMode configure in NestJS Kafka transport?

پراپرتی producerOnlyMode در NestJS Kafka چه کاربردی دارد؟

> وقتی Client فقط برای انتشار رویداد استفاده می‌شود، این گزینه ثبت Consumer Group را برای دریافت پاسخ غیرفعال می‌کند. برای مسیر Request-Response که نیاز به Consumer پاسخ دارد مناسب نیست.

**Example** سرویس سفارش صرفا OrderPaid را با emit می‌فرستد، پس Client مخصوص Producer می‌تواند از producerOnlyMode=true استفاده کند. برای send منتظر پاسخ قیمت‌گذاری، Client مناسب درخواست و پاسخ می‌سازم.

**Follow-up** تفاوت emit و send و Reply Topic.

**کلیدواژه‌ها** producerOnlyMode NestJS Kafka emit send consumer group

## 1649. What do attempts and backoff do when enqueueing a BullMQ job?

پراپرتی‌های attempts و backoff در BullMQ چه کاری انجام می‌دهند؟

> attempts حداکثر تعداد کل تلاش‌های اجرای Job را مشخص می‌کند و backoff فاصله تلاش‌های بعد از شکست را تعیین می‌کند. می‌توان از تأخیر ثابت یا نمایی استفاده کرد. خطای دائمی را نباید بی‌جهت چند بار اجرا کرد.

**Example** برای سرویس ایمیل با خرابی موقت، attempts: 4 و backoff: { type: 'exponential', delay: 1000 } در نظر می‌گیرم. تلاش اول هم جزو آن چهار مورد است.

**Follow-up** Retry Budget، Failed Jobs و خطای دائمی.

```ts
await queue.add('send-receipt', { orderId: 42 }, {
  attempts: 4,
  backoff: { type: 'exponential', delay: 1000 },
});
```

**کلیدواژه‌ها** BullMQ attempts backoff exponential retry job

## 1650. How do jobId and removeOnComplete affect deduplication in BullMQ?

پراپرتی jobId و removeOnComplete چه اثری روی جلوگیری از Job تکراری در BullMQ دارند؟

> jobId شناسه یکتای Job در همان Queue است. اگر Job با همان ID هنوز در Queue ثبت شده باشد افزودن دوباره نادیده گرفته می‌شود. وقتی removeOnComplete باعث حذف Job قبلی شد، همان ID می‌تواند دوباره اضافه شود.

**Example** برای فاکتور jobId برابر invoice-42 می‌گذارم. چون ممکن است Job تکمیل‌شده حذف شود، جلوگیری دائمی از صدور دوباره فاکتور باید با قید یکتای خود دیتابیس انجام شود.

**Follow-up** قید یکتای DB، removeOnFail و Idempotency.

**کلیدواژه‌ها** jobId removeOnComplete BullMQ deduplication idempotency job

---

مطالعهٔ تکمیلی · [Event-driven Architecture](https://aws.amazon.com/event-driven-architecture/) · [RabbitMQ Queues](https://www.rabbitmq.com/docs/queues) · [RabbitMQ Publishers](https://www.rabbitmq.com/docs/publishers) · [RabbitMQ ACK and Confirm](https://www.rabbitmq.com/docs/confirms) · [RabbitMQ TTL](https://www.rabbitmq.com/docs/ttl) · [RabbitMQ DLX](https://www.rabbitmq.com/docs/dlx) · [Kafka Producer Config](https://kafka.apache.org/44/configuration/producer-configs/) · [Kafka Consumer Config](https://kafka.apache.org/44/configuration/consumer-configs/) · [Kafka Topic Config](https://kafka.apache.org/44/configuration/topic-configs/) · [CloudEvents](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md) · [NestJS RabbitMQ](https://docs.nestjs.com/microservices/rabbitmq) · [NestJS Kafka](https://docs.nestjs.com/microservices/kafka) · [BullMQ Retry](https://docs.bullmq.io/guide/retrying-failing-jobs) · [BullMQ Job IDs](https://docs.bullmq.io/guide/jobs/job-ids)

مثال مستند · [AWS Storage Blog](https://aws.amazon.com/blogs/storage/manage-event-ordering-and-duplicate-events-with-amazon-s3-event-notifications/)

برای مطالعهٔ بیشتر · [RabbitMQ](https://www.rabbitmq.com/docs/reliability) · [Kafka](https://kafka.apache.org/documentation/) · [Outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [Redis Streams](https://redis.io/docs/latest/develop/data-types/streams/)

# Design Patterns and Modular Architecture

## 129. How do you apply SOLID to a payment service? ★

SOLID را در یک مثال پرداخت توضیح دهید.

> محاسبهٔ مبلغ رو از ارسال رسید جدا می‌کنم. برای اضافه کردن بانک جدید به checkout دست نمی‌زنم. هر بانک باید همان تضمین‌های قرارداد پرداخت رو رعایت کند. پرداخت و بازپرداخت رو دو قابلیت جدا می‌گیرم و Checkout رو به قرارداد وصل می‌کنم. این‌ها به ترتیب پنج اصل SOLID هستن.

به ترتیب مسئولیت واحد، باز بودن برای توسعه، جایگزینی، تفکیک رابط و Dependency Inversion‌اند. اگر یک درگاه refund ندارد آن رو مجبور به متدی که همیشه خطا می‌ده نمی‌کنم.

**Follow-up questions** #1125 چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟ · #1147 Service Locator چه تفاوتی با Constructor Injection دارد؟

**کلیدواژه‌ها** اصول سالید srp ocp lsp isp dip solid dependency inversion

## 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

> اگر هزینهٔ پیک و پست رو با دو روش حساب کنم، هر روش یک Strategy است. Factory بر اساس نوع ارسال پیاده‌سازی لازم رو می‌سازد یا انتخاب می‌کنه. اگر شرکت پست ورودی متفاوتی بخواهد Adapter قرارداد داخلی ما رو به قالب مورد انتظار آن تبدیل می‌کنه.

محاسبهٔ ارسال فوری و عادی دو Strategy هستن. Factory بر اساس مقصد انتخاب می‌کنه. Adapter قالب درخواست پست رو به API شرکت حمل تبدیل می‌کنه.

**Follow-up questions** #131 Decorator و Proxy و Facade چه فرقی دارند؟ · #1169 چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

**کلیدواژه‌ها** استراتژی فکتوری آداپتر design pattern طراحی

## 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

> اگر دور درگاه زمان‌سنج بگذارم Decorator است. اگر قبل از رساندن درخواست دسترسی رو چک کنم نقش Proxy دارد. اگر پشت یک متد checkout چند سرویس رو هماهنگ کنم و مصرف‌کننده درگیر جزئیات نشود، یک Facade ساخته‌ام.

زمان‌گیری دور Gateway یک Decorator، کنترل دسترسی به سند یک Proxy و متد checkout برای هماهنگی سفارش و پرداخت یک Facade است.

**Follow-up questions** #1178 تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟ · #130 فرق Strategy و Factory و Adapter چیست؟

**کلیدواژه‌ها** دکوراتور پراکسی نما wrapper

## 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

> فروش برای رزرو کالا باید از انبار درخواست بدهد. اگر مستقیماً موجودی جدول انبار رو تغییر دهد، هم قانون رزرو رو دور می‌زند هم به شکل جدول وابسته می‌شه. برای همین ورودی عمومی ماژول رو کوچک نگه می‌دارم و دسترسی به جزئیات داخلی رو محدود می‌کنم.

انبار از طریق reserve موجودی رو تغییر می‌ده. فروش مستقیماً UPDATE انبار نمی‌زند. قواعد import و تست معماری برای جلوگیری از چرخه مفیدند.

**Follow-up questions** #1214 چرا Public Entry Point برای ماژول تعریف کنیم؟ · #1215 Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

**کلیدواژه‌ها** coupling cohesion modular architecture انسجام وابستگی

## 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

> در Observer معمولاً شیء اصلی فهرستی از شنونده‌ها دارد و مستقیم به آن‌ها خبر می‌ده. در Pub/Sub ناشر پیام رو به یک موضوع می‌فرستد و لازم نیست بداند چه کسانی مشترک‌اند. ماندگاری پیام به پیاده‌سازی بستگی دارد.

رویداد درون process برای به‌روزرسانی متریک محلی کافیه. برای رسید پرداخت پس از crash به تحویل ماندگار و تکرار امن نیاز دارم.

**Follow-up questions** #1194 چه کسی مسئول Unsubscribe در Observer است؟ · #1195 چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

**کلیدواژه‌ها** event emitter observer pattern subject ناظر

## 1124. Single responsibility — What is a reason to change?

**Scenario** سرویس فاکتور هم مالیات محاسبه می‌کنه، هم PDF می‌سازد و هم ایمیل می‌فرستد.

در اصل SRP منظور از علت تغییر چیست؟

> قانون مالی، قالب سند و کانال تحویل از تصمیم‌های مستقل تغییر می‌کنن.

**Follow-up questions** #1125 چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟ · #1126 آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

## 1125. Single responsibility — How do you split the service?

چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟

> محاسبه، رندر و ارسال رو پشت قراردادهای کوچک می‌ذارم و ترتیب رو در use case نگه می‌دارم.

**Follow-up questions** #1124 در اصل SRP منظور از علت تغییر چیست؟ · #1126 آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

## 1126. Single responsibility — Does SRP mean one method per class?

آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

> نه. چند متد می‌تونن یک مسئولیت منسجم رو کامل کنند.

**Follow-up questions** #1125 چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟ · #1127 چطور Cohesion پایین یک کلاس را تشخیص دهیم؟

## 1127. Single responsibility — How do you spot low cohesion?

چطور Cohesion پایین یک کلاس را تشخیص دهیم؟

> اگر گروه متدها داده و وابستگی مشترک کمی دارند احتمال وجود چند مسئولیت بالاست.

**Follow-up questions** #1126 آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟ · #1128 چه زمانی خرد کردن کلاس ضرر دارد؟

## 1128. Single responsibility — When is splitting harmful?

چه زمانی خرد کردن کلاس ضرر دارد؟

> اگر تغییر یک قاعده مستلزم عبور از تعداد زیادی پوشش بی‌رفتار شود، جداسازی بیش از حد است.

**Follow-up questions** #1127 چطور Cohesion پایین یک کلاس را تشخیص دهیم؟ · #1126 آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

## 1129. Open closed principle — What should remain stable?

**Scenario** هر ماه روش تخفیف تازه‌ای به فروشگاه اضافه می‌شه.

در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟

> قرارداد محاسبه و مسیر checkout در برابر افزودن سیاست تازه ثابت می‌مونن.

**Follow-up questions** #1130 چطور سیاست جدید تخفیف را ثبت کنیم؟ · #1131 آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

## 1130. Open closed principle — How do new policies register?

چطور سیاست جدید تخفیف را ثبت کنیم؟

> در نقطه‌ای که برنامه رو می‌سازم نوع تخفیف رو به پیاده‌سازی مربوط وصل می‌کنم. اضافه کردن سیاست جدید نباید نیاز به دست بردن در فرمول‌های قبلی داشته باشه.

**Follow-up questions** #1129 در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟ · #1131 آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

## 1131. Open closed principle — Does OCP forbid code changes?

آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

> نه. هدف محدود کردن اثر تغییرات قابل پیش‌بینی به بخش مشخص است.

**Follow-up questions** #1130 چطور سیاست جدید تخفیف را ثبت کنیم؟ · #1132 چه زمانی switch از الگوی Strategy ساده‌تر است؟

## 1132. Open closed principle — When is a switch clearer?

چه زمانی switch از الگوی Strategy ساده‌تر است؟

> برای دو سه حالت ثابت که هر کدام یک خط رفتار دارند، یک switch خواناتر از چند کلاس و factory است.

**Follow-up questions** #1131 آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟ · #1133 چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟

## 1133. Open closed principle — How do you test extensions?

چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟

> مجموعهٔ تست مشترک رو برای همهٔ سیاست‌ها و تست اختصاصی رو برای قواعد هرکدام اجرا می‌کنم.

**Follow-up questions** #1132 چه زمانی switch از الگوی Strategy ساده‌تر است؟ · #1131 آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

## 1134. Liskov substitution — What is substitutability?

**Scenario** درگاه تازه برخلاف قرارداد برای مبلغ معتبر کوچک خطا می‌ده.

Substitutability در اصل Liskov چیست؟

> مصرف‌کننده باید بتواند هر پیاده‌سازی معتبر رو بدون تغییر انتظار رفتاری استفاده کند.

**Follow-up questions** #1135 چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟ · #1136 چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

## 1135. Liskov substitution — Why avoid stronger preconditions?

چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟

> پیاده‌سازی تازه نباید ورودی پذیرفته‌شدهٔ قرارداد رو بدون توافق رد کند.

**Follow-up questions** #1136 چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟ · #1134 Substitutability در اصل Liskov چیست؟

## 1136. Liskov substitution — Why avoid weaker postconditions?

چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

> اگر موفقیت قبلاً تضمین ثبت بود، صرف صف کردن نباید همان موفقیت اعلام شود.

**Follow-up questions** #1135 چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟ · #1137 Exception چطور ممکن است قرارداد کلاس پایه را نقض کند؟

## 1137. Liskov substitution — How can exceptions violate a contract?

Exception چطور ممکن است قرارداد کلاس پایه را نقض کند؟

> پرتاب خطای مستندنشدۀ متفاوت مسیر مدیریت خطای مصرف‌کننده رو می‌شکند.

**Follow-up questions** #1138 Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟ · #1136 چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

## 1138. Liskov substitution — How do contract tests help?

Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟

> ورودی مرزی، خطا و تضمین نتیجه رو برای همهٔ جایگزین‌ها یکسان می‌سنجند.

**Follow-up questions** #1137 Exception چطور ممکن است قرارداد کلاس پایه را نقض کند؟ · #1136 چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

## 1139. Interface segregation — Why avoid a large gateway interface?

**Scenario** برخی درگاه‌ها فقط برداشت دارند و برخی علاوه بر آن بازپرداخت دارند.

چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟

> اگر همهٔ بانک‌ها مجبور باشن refund رو پیاده کنند، بانکی که بازپرداخت ندارد یا متد بی‌اثر می‌نویسد یا همیشه خطا می‌ده. بهتر است مصرف‌کننده فقط قراردادی رو بگیرد که واقعاً نیاز دارد.

**Follow-up questions** #1142 چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟ · #1140 چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟

## 1140. Interface segregation — How would you define capabilities?

چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟

> قرارداد برداشت و بازپرداخت رو جدا و فقط قابلیت نیازمند رو تزریق می‌کنم.

**Follow-up questions** #1139 چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟ · #1141 آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

## 1141. Interface segregation — Can one class implement both?

آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

> بله. جداسازی نیاز مصرف‌کنندگان الزاماً تعداد کلاس‌های اجرایی رو زیاد نمی‌کنه.

**Follow-up questions** #1140 چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟ · #1142 چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟

## 1142. Interface segregation — Why avoid throwing unsupported by default?

چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟

> نبود قابلیت در زمان اجرا دیر کشف می‌شه. قرارداد دقیق‌تر آن رو پیش از اجرا آشکار می‌کنه.

**Follow-up questions** #1139 چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟ · #1141 آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

## 1143. Interface segregation — What changes in unit tests?

تفکیک Interface چه تأثیری روی Unit Test دارد؟

> بدل تست فقط رفتار موردنیاز همان مصرف‌کننده رو پیاده می‌کنه.

**Follow-up questions** #1142 چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟ · #1141 آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

## 1144. Dependency inversion — Which dependency should be inverted?

**Scenario** منطق سفارش مستقیماً client پیامک رو می‌سازد و در تست به شبکه می‌رود.

طبق DIP کدام وابستگی باید وارونه شود؟

> هسته باید قرارداد ارسال رو بشناسد و جزئیات پیامک آن رو پیاده کنند.

**Follow-up questions** #1145 آیا DI و DIP یک مفهوم هستند؟ · #1146 Composition Root چیست؟

## 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

> Dependency Inversion و Dependency Injection دو مفهوم متفاوت هستن. DI یک Mechanism برای مدیریت و تأمین Dependencyهاست، ولی DIP یک Design Principle از SOLID محسوب می‌شه. ممکنه Dependency از Constructor دریافت بشه اما کلاس همچنان مستقیماً به یک Concrete Implementation وابسته باشه. برای رعایت DIP، منطق High-level و جزئیات Low-level هر دو باید به یک Abstraction وابسته باشن.

**Example** CheckoutService به جای اینکه به MellatGateway وابسته باشه به قرارداد PaymentGateway وابسته می‌شه. MellatGateway اون قرارداد رو Implement می‌کنه و Nest Container با Token مربوط Gateway واقعی یا Mock رو به Checkout می‌ده.

**Follow-up** فرق DI و IoC، Interface در Runtime، Abstraction، Coupling و Composition Root.

## 1146. Dependency inversion — What is the composition root?

Composition Root چیست؟

> نقطه‌ای نزدیک شروع برنامه که Implementationهای واقعی رو به نیازها وصل می‌کنه.

**Follow-up questions** #1145 آیا DI و DIP یک مفهوم هستند؟ · #1147 Service Locator چه تفاوتی با Constructor Injection دارد؟

## 1147. Dependency inversion — How does a service locator differ?

Service Locator چه تفاوتی با Constructor Injection دارد؟

> کلاس خودش وابستگی رو جست‌وجو می‌کنه و نیازها از امضای سازنده پنهان می‌شن.

**Follow-up questions** #1145 آیا DI و DIP یک مفهوم هستند؟ · #1146 Composition Root چیست؟

## 1148. Dependency inversion — When is an abstraction unnecessary?

چه زمانی Abstraction اضافه لازم نیست؟

> برای محاسبهٔ محلی پایدار بدون مرز بیرونی، تابع ساده اغلب کافیه.

**Follow-up questions** #1145 آیا DI و DIP یک مفهوم هستند؟ · #1147 Service Locator چه تفاوتی با Constructor Injection دارد؟

## 1149. Strategy — What varies in Strategy?

**Scenario** هزینهٔ تحویل فوری، عادی و بین‌شهری قواعد متفاوت دارد.

در الگوی Strategy کدام قسمت تغییر می‌کند؟

> الگوریتم محاسبه تغییر می‌کنه و فراخوانی مصرف‌کننده ثابت می‌مونه.

**Follow-up questions** #1150 چه بخشی Strategy مناسب را انتخاب می‌کند؟ · #1151 آیا یک تابع می‌تواند Strategy باشد؟

## 1150. Strategy — Who selects the strategy?

چه بخشی Strategy مناسب را انتخاب می‌کند؟

> سیاست کاربرد یا factory بر اساس نوع ارسال و محدودیت سفارش انتخاب می‌کنه.

**Follow-up questions** #1149 در الگوی Strategy کدام قسمت تغییر می‌کند؟ · #1151 آیا یک تابع می‌تواند Strategy باشد؟

## 1151. Strategy — Can a function be a strategy?

آیا یک تابع می‌تواند Strategy باشد؟

> بله. در TypeScript امضای تابع برای رفتار بدون وضعیت کافیه.

**Follow-up questions** #1150 چه بخشی Strategy مناسب را انتخاب می‌کند؟ · #1152 با Strategy ناشناخته چه کنیم؟

## 1152. Strategy — How do you handle an unknown strategy?

با Strategy ناشناخته چه کنیم؟

> در مرز انتخاب خطای دامنه می‌دم تا روش مالی اشتباه به‌صورت خاموش اعمال نشود.

**Follow-up questions** #1151 آیا یک تابع می‌تواند Strategy باشد؟ · #1153 تفاوت Strategy و State چیست؟

## 1153. Strategy — Strategy or State?

تفاوت Strategy و State چیست؟

> در Strategy رفتار رو بر اساس انتخاب بیرونی عوض می‌کنم. State رفتار رو از وضعیت و گذار داخلی می‌گیره.

**Follow-up questions** #1152 با Strategy ناشناخته چه کنیم؟ · #1151 آیا یک تابع می‌تواند Strategy باشد؟

## 1154. State machine — How do you model allowed transitions?

**Scenario** سفارش از pending به paid و سپس shipped می‌رود. لغو بعد از ارسال ممنوع است.

چطور گذارهای مجاز State Machine را مدل کنیم؟

> برای هر وضعیت می‌نویسم چه رخدادی ما رو به کدام وضعیت می‌برد. مثلاً پرداخت از pending به paid مجاز است ولی لغو مستقیم از shipped مجاز نیست. این جدول هم مبنای کد است و هم تست.

**Example** اگر پرداخت و لغو هم‌زمان شروع شوند، فقط یکی باید وضعیت pending رو با موفقیت تغییر دهد. صفر سطر تغییر یعنی درخواست دوم باید وضعیت جدید رو بخواند.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

**Follow-up questions** #1156 چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟ · #1157 در صورت تکرار یک Transition چه اتفاقی بیفتد؟

## 1155. State machine — Why avoid many boolean flags?

چرا به‌جای چند Boolean از وضعیت صریح استفاده کنیم؟

> ترکیب ناسازگار مانند هم لغوشده و هم ارسال‌شده قابل ساخت می‌شه.

**Follow-up questions** #1154 چطور گذارهای مجاز State Machine را مدل کنیم؟ · #1156 چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

## 1156. State machine — How do you protect transitions under concurrency?

چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

> وضعیت قبلی یا شمارهٔ نسخه رو در شرط UPDATE می‌ذارم.

**Follow-up questions** #1154 چطور گذارهای مجاز State Machine را مدل کنیم؟ · #1157 در صورت تکرار یک Transition چه اتفاقی بیفتد؟

## 1157. State machine — What should happen on duplicate transitions?

در صورت تکرار یک Transition چه اتفاقی بیفتد؟

> تکرار همان رویداد رو بدون اثر دوباره پاسخ و گذار ناسازگار دیگر رو رد می‌کنم.

**Follow-up questions** #1154 چطور گذارهای مجاز State Machine را مدل کنیم؟ · #1156 چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

## 1158. State machine — When is a transition table enough?

چه زمانی جدول Transition کافی است؟

> وقتی قواعد ساده‌اند و هر حالت رفتار مستقل پیچیده ندارد.

**Follow-up questions** #1154 چطور گذارهای مجاز State Machine را مدل کنیم؟ · #1157 در صورت تکرار یک Transition چه اتفاقی بیفتد؟

## 1159. Factories — What does a simple factory centralize?

**Scenario** برای هر کشور باید درگاه، قالب رسید و روش تسویهٔ سازگار انتخاب شود.

Simple Factory چه تصمیمی را متمرکز می‌کند؟

> تصمیم ساخت شیء مناسب و تنظیم وابستگی‌های اولیه.

**Follow-up questions** #1160 Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟ · #1161 Abstract Factory چه چیزی می‌سازد؟

## 1160. Factories — How does Factory Method vary construction?

Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟

> در Factory Method ترتیب کلی کار در کلاس پایه می‌مونه ولی ساخت شیء رو به یک متد می‌سپاریم. هر زیرکلاس می‌تونه همان مرحله رو عوض کند، مثلاً به جای درگاه داخلی، درگاه بین‌المللی بسازد.

**Example** کلاس پایه ترتیب اعتبارسنجی و ارسال رو ثابت دارد ولی متد ساخت درگاه در کلاس‌های کشورها پیاده‌سازی متفاوت می‌ده. اگر فقط انتخاب تابع لازم است factory ساده کافیه.

**Follow-up questions** #1159 Simple Factory چه تصمیمی را متمرکز می‌کند؟ · #1161 Abstract Factory چه چیزی می‌سازد؟

## 1161. Factories — What does Abstract Factory create?

Abstract Factory چه چیزی می‌سازد؟

> خانواده‌ای از اشیای مرتبط که باید با هم سازگار باشن.

**Follow-up questions** #1160 Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟ · #1162 تفاوت Factory و Builder چیست؟

## 1162. Factories — Factory or Builder?

تفاوت Factory و Builder چیست؟

> با Factory تصمیم می‌گیرم چه شیئی ساخته شود. وقتی ساخت خود شیء چند مرحله و گزینهٔ زیاد دارد، Builder خواناتر است.

**Follow-up questions** #1160 Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟ · #1161 Abstract Factory چه چیزی می‌سازد؟

## 1163. Factories — Why avoid a factory per trivial class?

چرا برای هر کلاس ساده یک Factory جدا نسازیم؟

> اگر انتخاب یا ساخت پیچیده‌ای نیست فقط یک لایهٔ اضافی برای پیمایش می‌سازد.

**Follow-up questions** #1160 Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟ · #1162 تفاوت Factory و Builder چیست؟

## 1164. Builder — Why use a builder?

**Scenario** گزارش فیلتر تاریخ، ارز، نوع خروجی و تنظیمات اختیاری متعدد دارد.

چرا از Builder Pattern استفاده کنیم؟

> ساخت مرحله‌ای خوانا می‌شه و سازندهٔ دارای پارامترهای مبهم کم می‌شه.

**Follow-up questions** #1165 اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟ · #1166 چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

## 1165. Builder — Where should cross-field validation run?

اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟

> قبل از تحویل محصول نهایی در build و در قواعد ضروری خود مدل.

**Follow-up questions** #1164 چرا از Builder Pattern استفاده کنیم؟ · #1166 چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

## 1166. Builder — How do you prevent state leaking between builds?

چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

> برای هر ساخت نمونهٔ تازه یا مرحله‌های تغییرناپذیر استفاده می‌کنم.

**Follow-up questions** #1165 اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟ · #1167 Fluent Interface چیست؟

## 1167. Builder — What is a fluent interface?

Fluent Interface چیست؟

> متدها شیء قابل ادامه برمی‌گردانند تا زنجیرهٔ خوانا ساخته شود.

**Follow-up questions** #1166 چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟ · #1168 چه زمانی Options Object از Builder ساده‌تر است؟

## 1168. Builder — When is an options object simpler?

چه زمانی Options Object از Builder ساده‌تر است؟

> وقتی تمام فیلدها مستقل و ساخت یک‌مرحله‌ای است.

**Follow-up questions** #1167 Fluent Interface چیست؟ · #1166 چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

## 1169. Adapter — What belongs in an adapter?

**Scenario** درگاه قدیمی مبلغ ریالی و پاسخ XML دارد و قرارداد داخلی نوع Money برمی‌گرداند.

چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

> تبدیل نوع، واحد، قرارداد خطا و جزئیات فراخوانی اختصاصی مقصد.

**Follow-up questions** #1170 چه مسئولیت‌هایی باید بیرون Adapter بمانند؟ · #1171 چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

## 1170. Adapter — What must stay outside the adapter?

چه مسئولیت‌هایی باید بیرون Adapter بمانند؟

> سیاست تجاری انتخاب تخفیف یا مجاز بودن خرید متعلق به دامنه است.

**Follow-up questions** #1169 چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟ · #1171 چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

## 1171. Adapter — How do you avoid silent conversion errors?

چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

> واحد و گردکردن رو صریح و با ورودی مرزی روی قرارداد واقعی تست می‌کنم.

**Follow-up questions** #1170 چه مسئولیت‌هایی باید بیرون Adapter بمانند؟ · #1172 Object Adapter بهتر است یا ارث‌بری؟

## 1172. Adapter — Object adapter or inheritance?

Object Adapter بهتر است یا ارث‌بری؟

> ترکیب با نگهداری client داخلی، وابستگی به پیاده‌سازی والد رو کاهش می‌ده.

**Follow-up questions** #1171 چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟ · #1173 تفاوت Adapter و Facade چیست؟

## 1173. Adapter — Adapter or Facade?

تفاوت Adapter و Facade چیست؟

> Adapter ناسازگاری قرارداد رو ترجمه می‌کنه. Facade چند عملیات رو با ورودی ساده ارائه می‌ده.

**Follow-up questions** #1172 Object Adapter بهتر است یا ارث‌بری؟ · #1171 چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

## 1174. Decorator — Why keep the same interface?

**Scenario** دور client بانک زمان‌گیری، ثبت لاگ و retry قرار می‌گیره.

چرا Decorator باید Interface شیء اصلی را حفظ کند؟

> تا هر پوشش بتواند به جای جزء اصلی و در ترکیب با پوشش دیگر قرار بگیرد.

**Follow-up questions** #1175 آیا ترتیب Decoratorها مهم است؟ · #1176 Decorator چطور ممکن است خطای اصلی را مخفی کند؟

## 1175. Decorator — Does decorator order matter?

آیا ترتیب Decoratorها مهم است؟

> بله. زمان‌سنج بیرون retry کل عملیات و داخل آن هر تلاش رو جدا اندازه می‌گیره.

**Follow-up questions** #1174 چرا Decorator باید Interface شیء اصلی را حفظ کند؟ · #1176 Decorator چطور ممکن است خطای اصلی را مخفی کند؟

## 1176. Decorator — How can decorators hide failure?

Decorator چطور ممکن است خطای اصلی را مخفی کند؟

> پوشش ثبت لاگ ممکنه خطا رو ببلعد یا با خطای خودش علت اصلی رو بپوشاند.

**Follow-up questions** #1175 آیا ترتیب Decoratorها مهم است؟ · #1177 چرا از تعداد نامحدود Decorator پرهیز کنیم؟

## 1177. Decorator — Why avoid unlimited decoration?

چرا از تعداد نامحدود Decorator پرهیز کنیم؟

> زنجیرهٔ طولانی ترتیب اثر رو مبهم و تشخیص محل خطا رو دشوار می‌کنه.

**Follow-up questions** #1176 Decorator چطور ممکن است خطای اصلی را مخفی کند؟ · #1178 تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟

## 1178. Decorator — How does a TypeScript decorator differ?

تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟

> decorator زبان سازوکار اعمال رفتار یا metadata روی تعریف‌هاست و الزاماً الگوی پوشاندن شیء نیست.

**Follow-up questions** #1177 چرا از تعداد نامحدود Decorator پرهیز کنیم؟ · #1176 Decorator چطور ممکن است خطای اصلی را مخفی کند؟

## 1179. Proxy — What is a virtual proxy?

**Scenario** سند بزرگ فقط برای کاربر مجاز و در اولین درخواست از ذخیره‌ساز خوانده می‌شه.

Virtual Proxy چیست؟

> بارگذاری شیء پرهزینه رو تا زمان نیاز عقب می‌اندازد.

**Follow-up questions** #1180 Protection Proxy چیست؟ · #1181 Remote Proxy چیست؟

## 1180. Proxy — What is a protection proxy?

Protection Proxy چیست؟

> قبل از هدایت درخواست مجوز دسترسی به هدف رو بررسی می‌کنه.

**Follow-up questions** #1179 Virtual Proxy چیست؟ · #1181 Remote Proxy چیست؟

## 1181. Proxy — What is a remote proxy?

Remote Proxy چیست؟

> فراخوانی منبع دور رو پشت قرارداد محلی ارائه می‌کنه ولی شکست شبکه همچنان باید مدل شود.

**Follow-up questions** #1180 Protection Proxy چیست؟ · #1182 چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟

## 1182. Proxy — Why check access before cache lookup?

چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟

> تا نتیجهٔ ذخیره‌شده محدودیت مالکیت رو دور نزند.

**Follow-up questions** #1181 Remote Proxy چیست؟ · #1183 چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟

## 1183. Proxy — How can a proxy preserve transparency?

چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟

> قرارداد نتیجه و خطا رو حفظ و رفتار اضافی و هزینهٔ شبکه رو مستند می‌کنم.

**Follow-up questions** #1182 چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟ · #1181 Remote Proxy چیست؟

## 1184. Command — What does a command encapsulate?

**Scenario** عملیات تأیید سفارش از API و صف و ابزار پشتیبانی فراخوانی می‌شه.

Command Pattern چه چیزی را Encapsulate می‌کند؟

> قصد تغییر و پارامترهای لازم رو در پیام مشخصی با مسئول معلوم قرار می‌ده.

**Follow-up questions** #1185 چرا Command را از Handler جدا کنیم؟ · #1186 چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

## 1185. Command — Why separate command and handler?

چرا Command را از Handler جدا کنیم؟

> ارسال‌کننده لازم نیست اجرای مورد کاربرد و وابستگی‌های آن رو بشناسد.

**Follow-up questions** #1184 Command Pattern چه چیزی را Encapsulate می‌کند؟ · #1186 چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

## 1186. Command — What makes a queued command safe to retry?

چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

> شناسهٔ پایدار، کنترل یکتایی و بررسی وضعیت فعلی هنگام اجرا.

**Follow-up questions** #1185 چرا Command را از Handler جدا کنیم؟ · #1187 آیا هر Command از Undo پشتیبانی می‌کند؟

## 1187. Command — Can every command support undo?

آیا هر Command از Undo پشتیبانی می‌کند؟

> نه. اثر خارجی مثل ارسال ایمیل قابل بازگشت کامل نیست و ممکنه جبران لازم باشه.

**Follow-up questions** #1186 چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟ · #1188 تفاوت Command و Event چیست؟

## 1188. Command — Command or event?

تفاوت Command و Event چیست؟

> دستور درخواست قابل رد به یک مسئول است و رویداد وقوع تغییر رو به علاقه‌مندان اعلام می‌کنه.

**Follow-up questions** #1187 آیا هر Command از Undo پشتیبانی می‌کند؟ · #1186 چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

## 1189. Chain of Responsibility — How does a chain reduce coupling?

**Scenario** درخواست بازپرداخت از کنترل مبلغ، مالکیت و تأیید مدیر عبور می‌کنه.

Chain of Responsibility چطور Coupling را کم می‌کند؟

> هر مرحله فقط تصمیم محلی و نحوهٔ ادامه یا توقف رو می‌داند.

**Follow-up questions** #1190 ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟ · #1191 آیا همه Handlerهای Chain باید اجرا شوند؟

## 1190. Chain of Responsibility — How does ordering affect cost?

ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟

> بررسی ارزان و ضروری پیش از فراخوانی کند قرار می‌گیره.

**Follow-up questions** #1189 Chain of Responsibility چطور Coupling را کم می‌کند؟ · #1191 آیا همه Handlerهای Chain باید اجرا شوند؟

## 1191. Chain of Responsibility — Must every handler run?

آیا همه Handlerهای Chain باید اجرا شوند؟

> نه. برخی زنجیره‌ها با اولین پاسخ پایان می‌یابند و برخی تا نخستین شکست ادامه دارند.

**Follow-up questions** #1190 ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟ · #1192 اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟

## 1192. Chain of Responsibility — What is the default for unhandled authorization?

اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟

> اگر مجوز صریح به دست نیامد عملیات رو رد می‌کنم.

**Follow-up questions** #1191 آیا همه Handlerهای Chain باید اجرا شوند؟ · #1193 چطور Chain of Responsibility را اشکال‌زدایی کنیم؟

## 1193. Chain of Responsibility — How do you debug a chain?

چطور Chain of Responsibility را اشکال‌زدایی کنیم؟

> نام مرحله، مدت و نتیجهٔ ادامه یا توقف رو با شناسهٔ درخواست ثبت می‌کنم.

**Follow-up questions** #1192 اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟ · #1191 آیا همه Handlerهای Chain باید اجرا شوند؟

## 1194. Observer lifecycle — Who owns unsubscribe?

**Scenario** هر اتصال کاربر یک شنونده روی سرویس مشترک ثبت می‌کنه.

چه کسی مسئول Unsubscribe در Observer است؟

> همان بخشی که ثبت کرده هنگام پایان عمر اتصال یا scope آن رو حذف می‌کنه.

**Follow-up questions** #1195 چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟ · #1196 چطور خطای یک Observer را از بقیه جدا کنیم؟

## 1195. Observer lifecycle — Why can synchronous observers add latency?

چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

> ناشر تا بازگشت شنونده‌ها معطل می‌شه و کار سنگین مسیر اصلی رو کند می‌کنه.

**Follow-up questions** #1194 چه کسی مسئول Unsubscribe در Observer است؟ · #1196 چطور خطای یک Observer را از بقیه جدا کنیم؟

## 1196. Observer lifecycle — How do you isolate observer failures?

چطور خطای یک Observer را از بقیه جدا کنیم؟

> مرز خطا و سیاست ادامهٔ سایر شنونده‌ها رو متناسب با اهمیت اثر تعریف می‌کنم.

**Follow-up questions** #1195 چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟ · #1197 چرا به ترتیب پنهان Observerها وابسته نباشیم؟

## 1197. Observer lifecycle — Why avoid hidden ordering dependencies?

چرا به ترتیب پنهان Observerها وابسته نباشیم؟

> تغییر ترتیب ثبت ممکنه نتیجه رو عوض کند. وابستگی لازم رو در هماهنگ‌کننده صریح می‌کنم.

**Follow-up questions** #1196 چطور خطای یک Observer را از بقیه جدا کنیم؟ · #1198 One-shot Listener چیست؟

## 1198. Observer lifecycle — What is a one-shot listener?

One-shot Listener چیست؟

> پس از اولین رخداد حذف می‌شه ولی برای رخداد هرگز نرسیده همچنان مهلت پاک‌سازی لازم است.

**Follow-up questions** #1197 چرا به ترتیب پنهان Observerها وابسته نباشیم؟ · #1196 چطور خطای یک Observer را از بقیه جدا کنیم؟

## 1199. Repository — What should a domain repository expose?

**Scenario** دامنه می‌خواد سفارش پرداخت‌نشده رو پیدا و تغییراتش رو ذخیره کند.

Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟

> عملیات بر اساس نیاز دامنه و ریشهٔ Aggregate، بدون انتشار QueryBuilder در هسته.

**Follow-up questions** #1200 Unit of Work چیست؟ · #1201 چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

## 1200. Repository — What is Unit of Work?

Unit of Work چیست؟

> Unit of Work تغییرهای مرتبط رو کنار هم نگه می‌دارد و در پایان یکجا نهایی می‌کنه. مثلاً قرار نیست ذخیرهٔ سفارش موفق شود ولی تغییر موجودی به خاطر یک خطای دیگر نیمه‌کاره بماند.

**Example** اگر کم کردن موجودی موفق و درج سفارش ناموفق شود، هیچ‌یک نباید باقی بماند. همهٔ Repositoryها باید از همان transaction manager استفاده کنند.

**Follow-up questions** #1199 Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟ · #1201 چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

## 1201. Repository — Why avoid a generic CRUD wrapper everywhere?

چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

> ممکنه فقط API همان ORM رو تکرار کند و تصمیم‌های دامنه رو بی‌معنا نگه دارد.

**Follow-up questions** #1200 Unit of Work چیست؟ · #1202 آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

## 1202. Repository — Should reports load full aggregates?

آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

> برای گزارش بدون تغییر، مدل خواندن اختصاصی و ستون‌های لازم هزینهٔ کمتری دارند.

**Follow-up questions** #1200 Unit of Work چیست؟ · #1201 چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

## 1203. Repository — What is the Specification pattern?

Specification Pattern چیست؟

> شرط کسب‌وکار رو به قاعدهٔ مستقل و ترکیب‌پذیر مثل سفارش قابل لغو تبدیل می‌کنه.

**Follow-up questions** #1200 Unit of Work چیست؟ · #1202 آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

## 1204. Singleton — What does a process singleton guarantee?

**Scenario** تیم می‌خواد ارسال گزارش هفتگی فقط یک بار در همهٔ Podها اتفاق بیفتد.

Singleton در یک Process چه تضمینی می‌دهد؟

> singleton در یک پردازش فقط یک نمونه می‌ده. اگر برنامه چهار Pod داشته باشه هنوز ممکنه کار چهار بار اجرا شود. برای اجرای یک بار در کل سامانه به هماهنگی بیرون از حافظهٔ پردازش نیاز دارم.

**Example** با چهار Pod و یک singleton در هر Pod هنوز چهار تلاش اجرا داریم. روی شرکت و هفته Unique Constraint می‌ذارم و ارسال رو با یک کلید مشترک تکرارپذیر می‌کنم.

**Follow-up questions** #1205 چرا داده Request را در فیلد Singleton نگه نداریم؟ · #1206 چرا طول عمر Singleton را به DI Container بسپاریم؟

## 1205. Singleton — Why avoid request data in singleton fields?

چرا داده Request را در فیلد Singleton نگه نداریم؟

> درخواست هم‌زمان می‌تونه هویت یا وضعیت درخواست قبلی رو بازنویسی کند.

**Follow-up questions** #1204 Singleton در یک Process چه تضمینی می‌دهد؟ · #1206 چرا طول عمر Singleton را به DI Container بسپاریم؟

## 1206. Singleton — Why prefer container-managed lifetime?

چرا طول عمر Singleton را به DI Container بسپاریم؟

> ساخت، جایگزینی در تست و آزادسازی در محل معلوم مدیریت می‌شن.

**Follow-up questions** #1204 Singleton در یک Process چه تضمینی می‌دهد؟ · #1205 چرا داده Request را در فیلد Singleton نگه نداریم؟

## 1207. Singleton — How do you enforce cluster-wide uniqueness?

چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟

> نوبت اجرا رو با Unique Constraint و مالکیت ماندگار ثبت و اثر رو در برابر تکرار مقاوم می‌کنم.

**Follow-up questions** #1204 Singleton در یک Process چه تضمینی می‌دهد؟ · #1206 چرا طول عمر Singleton را به DI Container بسپاریم؟

## 1208. Singleton — When is sharing a client appropriate?

چه زمانی به اشتراک گذاشتن Client مناسب است؟

> برای اتصال‌های قابل استفادهٔ هم‌زمان مثل pool دیتابیس، یک نمونهٔ مشترک با ظرفیت مشخص معمولاً بهتر از ساختن یک pool برای هر درخواست است.

**Follow-up questions** #1204 Singleton در یک Process چه تضمینی می‌دهد؟ · #1207 چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟

## 1209. Template Method — What does the template fix?

**Scenario** واردات CSV و JSON هر دو خواندن، اعتبارسنجی، تبدیل و ثبت دارند.

در Template Method چه بخش‌هایی ثابت می‌مانند؟

> ترتیب کلی و مراحل ضروری مستقل از فرمت رو مشخص می‌کنه.

**Follow-up questions** #1210 کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟ · #1211 چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

## 1210. Template Method — Which operations should vary?

کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟

> جزئیات خواندن و نگاشت هر فرمت رو جدا می‌کنم.

**Follow-up questions** #1209 در Template Method چه بخش‌هایی ثابت می‌مانند؟ · #1211 چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

## 1211. Template Method — Why prefer composition over a deep hierarchy?

چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

> می‌شه مرحله‌ها رو مستقل تست و جایگزین کرد و به رفتار پنهان والد وابسته نشد.

**Follow-up questions** #1210 کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟ · #1212 چه زمانی Pipeline از Template Method خواناتر است؟

## 1212. Template Method — When is a pipeline clearer?

چه زمانی Pipeline از Template Method خواناتر است؟

> وقتی مراحل قابل ترکیب‌اند و ترتیب با نوع داده یا مشتری تغییر می‌کنه.

**Follow-up questions** #1211 چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟ · #1213 چطور خطاهای جزئی واردات فایل را گزارش کنیم؟

## 1213. Template Method — How do you report partial import failures?

چطور خطاهای جزئی واردات فایل را گزارش کنیم؟

> نتیجهٔ هر ردیف رو با شماره و علت می‌دم و سیاست اتمیک یا جزئی رو صریح انتخاب می‌کنم.

**Follow-up questions** #1212 چه زمانی Pipeline از Template Method خواناتر است؟ · #1211 چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

## 1214. Module API — Why define a public entry point?

**Scenario** تیم Checkout برای محاسبهٔ قیمت به فایل داخلی Promotions دسترسی مستقیم گرفته است.

چرا Public Entry Point برای ماژول تعریف کنیم؟

> تا مصرف‌کننده فقط به قرارداد پایدار وابسته و تغییر جزئیات محلی باقی بماند.

**Follow-up questions** #1215 Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟ · #1216 چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

## 1215. Module API — How do barrel files create cycles?

Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

> بازصادرات گسترده ممکنه ماژول رو هنگام بارگذاری دوباره به خودش متصل کند.

**Follow-up questions** #1214 چرا Public Entry Point برای ماژول تعریف کنیم؟ · #1216 چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

## 1216. Module API — What is dependency direction enforcement?

چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

> قاعدهٔ import یا تست خودکار مانع ورود وابستگی ممنوع از هسته به جزئیات می‌شه.

**Follow-up questions** #1215 Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟ · #1217 چه زمانی Shared Module را تقسیم کنیم؟

## 1217. Module API — When should a shared module be split?

چه زمانی Shared Module را تقسیم کنیم؟

> وقتی گروه‌های مصرف‌کنندهٔ نامرتبط برای قابلیت کوچک مجبور به وارد کردن سرویس‌های زیاد می‌شن.

**Follow-up questions** #1216 چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟ · #1218 چطور یک God Service را تشخیص دهیم؟

## 1218. Module API — How do you detect a god service?

چطور یک God Service را تشخیص دهیم؟

> وابستگی فراوان، علت‌های تغییر مستقل و آزمون‌هایی با setup نامرتبط نشانهٔ تمرکز بیش از حد مسئولیت‌اند.

**Follow-up questions** #1217 چه زمانی Shared Module را تقسیم کنیم؟ · #1216 چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

---

برای مطالعهٔ بیشتر · [Patterns](https://refactoring.guru/design-patterns/catalog) · [Modules](https://docs.nestjs.com/modules) · [Patterns](https://refactoring.guru/design-patterns)

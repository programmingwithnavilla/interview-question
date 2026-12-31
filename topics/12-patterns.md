# Design Patterns and Modular Architecture

## 129. How do you apply SOLID to a payment service? ★

SOLID را در یک مثال پرداخت توضیح دهید.

> محاسبهٔ مبلغ را از ارسال رسید جدا می‌کنم. برای اضافه کردن بانک جدید به checkout دست نمی‌زنم. هر بانک باید همان تضمین‌های قرارداد پرداخت را رعایت کند. پرداخت و بازپرداخت را دو قابلیت جدا می‌گیرم و Checkout را به قرارداد وصل می‌کنم. این‌ها به ترتیب پنج اصل SOLID هستند.

به ترتیب مسئولیت واحد، باز بودن برای توسعه، جایگزینی، تفکیک رابط و وارونگی وابستگی‌اند. اگر یک درگاه refund ندارد آن را مجبور به متدی که همیشه خطا می‌دهد نمی‌کنم.

**کلیدواژه‌ها** اصول سالید srp ocp lsp isp dip solid dependency inversion

## 130. How do Strategy, Factory and Adapter differ?

فرق Strategy و Factory و Adapter چیست؟

> اگر هزینهٔ پیک و پست را با دو روش حساب کنم، هر روش یک Strategy است. Factory بر اساس نوع ارسال پیاده‌سازی لازم را می‌سازد یا انتخاب می‌کند. اگر شرکت پست ورودی متفاوتی بخواهد Adapter قرارداد داخلی ما را به قالب مورد انتظار آن تبدیل می‌کند.

محاسبهٔ ارسال فوری و عادی دو Strategy هستند. Factory بر اساس مقصد انتخاب می‌کند. Adapter قالب درخواست پست را به API شرکت حمل تبدیل می‌کند.

**کلیدواژه‌ها** استراتژی فکتوری آداپتر design pattern طراحی

## 131. How do Decorator, Proxy and Facade differ?

Decorator و Proxy و Facade چه فرقی دارند؟

> اگر دور درگاه زمان‌سنج بگذارم Decorator است. اگر قبل از رساندن درخواست دسترسی را چک کنم نقش Proxy دارد. اگر پشت یک متد checkout چند سرویس را هماهنگ کنم و مصرف‌کننده درگیر جزئیات نشود، یک Facade ساخته‌ام.

زمان‌گیری دور Gateway یک Decorator، کنترل دسترسی به سند یک Proxy و متد checkout برای هماهنگی سفارش و پرداخت یک Facade است.

**کلیدواژه‌ها** دکوراتور پراکسی نما wrapper

## 132. How do you enforce module boundaries?

چگونه مرز ماژول را حفظ می‌کنید؟

> فروش برای رزرو کالا باید از انبار درخواست بدهد. اگر مستقیماً موجودی جدول انبار را تغییر دهد، هم قانون رزرو را دور می‌زند هم به شکل جدول وابسته می‌شود. برای همین ورودی عمومی ماژول را کوچک نگه می‌دارم و دسترسی به جزئیات داخلی را محدود می‌کنم.

انبار از طریق reserve موجودی را تغییر می‌دهد. فروش مستقیماً UPDATE انبار نمی‌زند. قواعد import و تست معماری برای جلوگیری از چرخه مفیدند.

**کلیدواژه‌ها** coupling cohesion modular architecture انسجام وابستگی

## 133. How does Observer differ from Pub/Sub?

Observer با Pub/Sub چه تفاوتی دارد؟

> در Observer معمولاً شیء اصلی فهرستی از شنونده‌ها دارد و مستقیم به آن‌ها خبر می‌دهد. در Pub/Sub ناشر پیام را به یک موضوع می‌فرستد و لازم نیست بداند چه کسانی مشترک‌اند. ماندگاری پیام به پیاده‌سازی بستگی دارد.

رویداد درون process برای به‌روزرسانی متریک محلی کافی است. برای رسید پرداخت پس از crash به تحویل ماندگار و تکرار امن نیاز دارم.

**کلیدواژه‌ها** event emitter observer pattern subject ناظر

## 1124. Single responsibility — What is a reason to change?

**Scenario** سرویس فاکتور هم مالیات محاسبه می‌کند، هم PDF می‌سازد و هم ایمیل می‌فرستد.

در اصل SRP منظور از علت تغییر چیست؟

> قانون مالی، قالب سند و کانال تحویل از تصمیم‌های مستقل تغییر می‌کنند.

## 1125. Single responsibility — How do you split the service?

چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟

> محاسبه، رندر و ارسال را پشت قراردادهای کوچک می‌گذارم و ترتیب را در use case نگه می‌دارم.

## 1126. Single responsibility — Does SRP mean one method per class?

آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟

> نه. چند متد می‌توانند یک مسئولیت منسجم را کامل کنند.

## 1127. Single responsibility — How do you spot low cohesion?

چطور Cohesion پایین یک کلاس را تشخیص دهیم؟

> اگر گروه متدها داده و وابستگی مشترک کمی دارند احتمال وجود چند مسئولیت بالاست.

## 1128. Single responsibility — When is splitting harmful?

چه زمانی خرد کردن کلاس ضرر دارد؟

> اگر تغییر یک قاعده مستلزم عبور از تعداد زیادی پوشش بی‌رفتار شود، جداسازی بیش از حد است.

## 1129. Open closed principle — What should remain stable?

**Scenario** هر ماه روش تخفیف تازه‌ای به فروشگاه اضافه می‌شود.

در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟

> قرارداد محاسبه و مسیر checkout در برابر افزودن سیاست تازه ثابت می‌مانند.

## 1130. Open closed principle — How do new policies register?

چطور سیاست جدید تخفیف را ثبت کنیم؟

> در نقطه‌ای که برنامه را می‌سازم نوع تخفیف را به پیاده‌سازی مربوط وصل می‌کنم. اضافه کردن سیاست جدید نباید نیاز به دست بردن در فرمول‌های قبلی داشته باشد.

## 1131. Open closed principle — Does OCP forbid code changes?

آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟

> نه. هدف محدود کردن اثر تغییرات قابل پیش‌بینی به بخش مشخص است.

## 1132. Open closed principle — When is a switch clearer?

چه زمانی switch از الگوی Strategy ساده‌تر است؟

> برای دو سه حالت ثابت که هر کدام یک خط رفتار دارند، یک switch خواناتر از چند کلاس و factory است.

## 1133. Open closed principle — How do you test extensions?

چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟

> مجموعهٔ تست مشترک را برای همهٔ سیاست‌ها و تست اختصاصی را برای قواعد هرکدام اجرا می‌کنم.

## 1134. Liskov substitution — What is substitutability?

**Scenario** درگاه تازه برخلاف قرارداد برای مبلغ معتبر کوچک خطا می‌دهد.

Substitutability در اصل Liskov چیست؟

> مصرف‌کننده باید بتواند هر پیاده‌سازی معتبر را بدون تغییر انتظار رفتاری استفاده کند.

## 1135. Liskov substitution — Why avoid stronger preconditions?

چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟

> پیاده‌سازی تازه نباید ورودی پذیرفته‌شدهٔ قرارداد را بدون توافق رد کند.

## 1136. Liskov substitution — Why avoid weaker postconditions?

چرا پیاده‌سازی فرزند نباید پس‌شرط ضعیف‌تری داشته باشد؟

> اگر موفقیت قبلاً تضمین ثبت بود، صرف صف کردن نباید همان موفقیت اعلام شود.

## 1137. Liskov substitution — How can exceptions violate a contract?

Exception چطور ممکن است قرارداد کلاس پایه را نقض کند؟

> پرتاب خطای مستندنشدۀ متفاوت مسیر مدیریت خطای مصرف‌کننده را می‌شکند.

## 1138. Liskov substitution — How do contract tests help?

Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟

> ورودی مرزی، خطا و تضمین نتیجه را برای همهٔ جایگزین‌ها یکسان می‌سنجند.

## 1139. Interface segregation — Why avoid a large gateway interface?

**Scenario** برخی درگاه‌ها فقط برداشت دارند و برخی علاوه بر آن بازپرداخت دارند.

چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟

> اگر همهٔ بانک‌ها مجبور باشند refund را پیاده کنند، بانکی که بازپرداخت ندارد یا متد بی‌اثر می‌نویسد یا همیشه خطا می‌دهد. بهتر است مصرف‌کننده فقط قراردادی را بگیرد که واقعاً نیاز دارد.

## 1140. Interface segregation — How would you define capabilities?

چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟

> قرارداد برداشت و بازپرداخت را جدا و فقط قابلیت نیازمند را تزریق می‌کنم.

## 1141. Interface segregation — Can one class implement both?

آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟

> بله. جداسازی نیاز مصرف‌کنندگان الزاماً تعداد کلاس‌های اجرایی را زیاد نمی‌کند.

## 1142. Interface segregation — Why avoid throwing unsupported by default?

چرا متدهای Unsupported را به‌طور پیش‌فرض با خطا رها نکنیم؟

> نبود قابلیت در زمان اجرا دیر کشف می‌شود. قرارداد دقیق‌تر آن را پیش از اجرا آشکار می‌کند.

## 1143. Interface segregation — What changes in unit tests?

تفکیک Interface چه تأثیری روی Unit Test دارد؟

> بدل تست فقط رفتار موردنیاز همان مصرف‌کننده را پیاده می‌کند.

## 1144. Dependency inversion — Which dependency should be inverted?

**Scenario** منطق سفارش مستقیماً client پیامک را می‌سازد و در تست به شبکه می‌رود.

طبق DIP کدام وابستگی باید وارونه شود؟

> هسته باید قرارداد ارسال را بشناسد و جزئیات پیامک آن را پیاده کنند.

## 1145. Dependency inversion — Is DI the same as DIP?

آیا DI و DIP یک مفهوم هستند؟

> ممکن است یک کلاس را از بیرون تزریق کنیم ولی هنوز به همان کلاس خاص وابسته باشیم. این DI است. برای رعایت DIP، هسته به قرارداد خودش وابسته است و جزئیات بیرونی آن قرارداد را پیاده می‌کنند.

**Example** تزریق مستقیم SmsVendorClient در سازنده DI است ولی وابستگی به فروشنده باقی می‌ماند. وقتی هسته فقط قرارداد NotificationPort را می‌شناسد جهت وابستگی هم اصلاح شده است.

## 1146. Dependency inversion — What is the composition root?

Composition Root چیست؟

> نقطه‌ای نزدیک شروع برنامه که پیاده‌سازی‌های واقعی را به نیازها وصل می‌کند.

## 1147. Dependency inversion — How does a service locator differ?

Service Locator چه تفاوتی با Constructor Injection دارد؟

> کلاس خودش وابستگی را جست‌وجو می‌کند و نیازها از امضای سازنده پنهان می‌شوند.

## 1148. Dependency inversion — When is an abstraction unnecessary?

چه زمانی Abstraction اضافه لازم نیست؟

> برای محاسبهٔ محلی پایدار بدون مرز بیرونی، تابع ساده اغلب کافی است.

## 1149. Strategy — What varies in Strategy?

**Scenario** هزینهٔ تحویل فوری، عادی و بین‌شهری قواعد متفاوت دارد.

در الگوی Strategy کدام قسمت تغییر می‌کند؟

> الگوریتم محاسبه تغییر می‌کند و فراخوانی مصرف‌کننده ثابت می‌ماند.

## 1150. Strategy — Who selects the strategy?

چه بخشی Strategy مناسب را انتخاب می‌کند؟

> سیاست کاربرد یا factory بر اساس نوع ارسال و محدودیت سفارش انتخاب می‌کند.

## 1151. Strategy — Can a function be a strategy?

آیا یک تابع می‌تواند Strategy باشد؟

> بله. در TypeScript امضای تابع برای رفتار بدون وضعیت کافی است.

## 1152. Strategy — How do you handle an unknown strategy?

با Strategy ناشناخته چه کنیم؟

> در مرز انتخاب خطای دامنه می‌دهم تا روش مالی اشتباه به‌صورت خاموش اعمال نشود.

## 1153. Strategy — Strategy or State?

تفاوت Strategy و State چیست؟

> در Strategy رفتار را بر اساس انتخاب بیرونی عوض می‌کنم. State رفتار را از وضعیت و گذار داخلی می‌گیرد.

## 1154. State machine — How do you model allowed transitions?

**Scenario** سفارش از pending به paid و سپس shipped می‌رود. لغو بعد از ارسال ممنوع است.

چطور گذارهای مجاز State Machine را مدل کنیم؟

> برای هر وضعیت می‌نویسم چه رخدادی ما را به کدام وضعیت می‌برد. مثلاً پرداخت از pending به paid مجاز است ولی لغو مستقیم از shipped مجاز نیست. این جدول هم مبنای کد است و هم تست.

**Example** اگر پرداخت و لغو هم‌زمان شروع شوند، فقط یکی باید وضعیت pending را با موفقیت تغییر دهد. صفر سطر تغییر یعنی درخواست دوم باید وضعیت جدید را بخواند.

```sql
UPDATE orders SET status='paid'
WHERE id=$1 AND status='pending' RETURNING id;
```

## 1155. State machine — Why avoid many boolean flags?

چرا به‌جای چند Boolean از وضعیت صریح استفاده کنیم؟

> ترکیب ناسازگار مانند هم لغوشده و هم ارسال‌شده قابل ساخت می‌شود.

## 1156. State machine — How do you protect transitions under concurrency?

چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟

> وضعیت قبلی یا شمارهٔ نسخه را در شرط UPDATE می‌گذارم.

## 1157. State machine — What should happen on duplicate transitions?

در صورت تکرار یک Transition چه اتفاقی بیفتد؟

> تکرار همان رویداد را بدون اثر دوباره پاسخ و گذار ناسازگار دیگر را رد می‌کنم.

## 1158. State machine — When is a transition table enough?

چه زمانی جدول Transition کافی است؟

> وقتی قواعد ساده‌اند و هر حالت رفتار مستقل پیچیده ندارد.

## 1159. Factories — What does a simple factory centralize?

**Scenario** برای هر کشور باید درگاه، قالب رسید و روش تسویهٔ سازگار انتخاب شود.

Simple Factory چه تصمیمی را متمرکز می‌کند؟

> تصمیم ساخت شیء مناسب و تنظیم وابستگی‌های اولیه.

## 1160. Factories — How does Factory Method vary construction?

Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟

> در Factory Method ترتیب کلی کار در کلاس پایه می‌ماند ولی ساخت شیء را به یک متد می‌سپاریم. هر زیرکلاس می‌تواند همان مرحله را عوض کند، مثلاً به جای درگاه داخلی، درگاه بین‌المللی بسازد.

**Example** کلاس پایه ترتیب اعتبارسنجی و ارسال را ثابت دارد ولی متد ساخت درگاه در کلاس‌های کشورها پیاده‌سازی متفاوت می‌دهد. اگر فقط انتخاب تابع لازم است factory ساده کافی است.

## 1161. Factories — What does Abstract Factory create?

Abstract Factory چه چیزی می‌سازد؟

> خانواده‌ای از اشیای مرتبط که باید با هم سازگار باشند.

## 1162. Factories — Factory or Builder?

تفاوت Factory و Builder چیست؟

> با Factory تصمیم می‌گیرم چه شیئی ساخته شود. وقتی ساخت خود شیء چند مرحله و گزینهٔ زیاد دارد، Builder خواناتر است.

## 1163. Factories — Why avoid a factory per trivial class?

چرا برای هر کلاس ساده یک Factory جدا نسازیم؟

> اگر انتخاب یا ساخت پیچیده‌ای نیست فقط یک لایهٔ اضافی برای پیمایش می‌سازد.

## 1164. Builder — Why use a builder?

**Scenario** گزارش فیلتر تاریخ، ارز، نوع خروجی و تنظیمات اختیاری متعدد دارد.

چرا از Builder Pattern استفاده کنیم؟

> ساخت مرحله‌ای خوانا می‌شود و سازندهٔ دارای پارامترهای مبهم کم می‌شود.

## 1165. Builder — Where should cross-field validation run?

اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟

> قبل از تحویل محصول نهایی در build و در قواعد ضروری خود مدل.

## 1166. Builder — How do you prevent state leaking between builds?

چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟

> برای هر ساخت نمونهٔ تازه یا مرحله‌های تغییرناپذیر استفاده می‌کنم.

## 1167. Builder — What is a fluent interface?

Fluent Interface چیست؟

> متدها شیء قابل ادامه برمی‌گردانند تا زنجیرهٔ خوانا ساخته شود.

## 1168. Builder — When is an options object simpler?

چه زمانی Options Object از Builder ساده‌تر است؟

> وقتی تمام فیلدها مستقل و ساخت یک‌مرحله‌ای است.

## 1169. Adapter — What belongs in an adapter?

**Scenario** درگاه قدیمی مبلغ ریالی و پاسخ XML دارد و قرارداد داخلی نوع Money برمی‌گرداند.

چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟

> تبدیل نوع، واحد، قرارداد خطا و جزئیات فراخوانی اختصاصی مقصد.

## 1170. Adapter — What must stay outside the adapter?

چه مسئولیت‌هایی باید بیرون Adapter بمانند؟

> سیاست تجاری انتخاب تخفیف یا مجاز بودن خرید متعلق به دامنه است.

## 1171. Adapter — How do you avoid silent conversion errors?

چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟

> واحد و گردکردن را صریح و با ورودی مرزی روی قرارداد واقعی تست می‌کنم.

## 1172. Adapter — Object adapter or inheritance?

Object Adapter بهتر است یا ارث‌بری؟

> ترکیب با نگهداری client داخلی، وابستگی به پیاده‌سازی والد را کاهش می‌دهد.

## 1173. Adapter — Adapter or Facade?

تفاوت Adapter و Facade چیست؟

> Adapter ناسازگاری قرارداد را ترجمه می‌کند. Facade چند عملیات را با ورودی ساده ارائه می‌دهد.

## 1174. Decorator — Why keep the same interface?

**Scenario** دور client بانک زمان‌گیری، ثبت لاگ و retry قرار می‌گیرد.

چرا Decorator باید Interface شیء اصلی را حفظ کند؟

> تا هر پوشش بتواند به جای جزء اصلی و در ترکیب با پوشش دیگر قرار بگیرد.

## 1175. Decorator — Does decorator order matter?

آیا ترتیب Decoratorها مهم است؟

> بله. زمان‌سنج بیرون retry کل عملیات و داخل آن هر تلاش را جدا اندازه می‌گیرد.

## 1176. Decorator — How can decorators hide failure?

Decorator چطور ممکن است خطای اصلی را مخفی کند؟

> پوشش ثبت لاگ ممکن است خطا را ببلعد یا با خطای خودش علت اصلی را بپوشاند.

## 1177. Decorator — Why avoid unlimited decoration?

چرا از تعداد نامحدود Decorator پرهیز کنیم؟

> زنجیرهٔ طولانی ترتیب اثر را مبهم و تشخیص محل خطا را دشوار می‌کند.

## 1178. Decorator — How does a TypeScript decorator differ?

تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟

> decorator زبان سازوکار اعمال رفتار یا metadata روی تعریف‌هاست و الزاماً الگوی پوشاندن شیء نیست.

## 1179. Proxy — What is a virtual proxy?

**Scenario** سند بزرگ فقط برای کاربر مجاز و در اولین درخواست از ذخیره‌ساز خوانده می‌شود.

Virtual Proxy چیست؟

> بارگذاری شیء پرهزینه را تا زمان نیاز عقب می‌اندازد.

## 1180. Proxy — What is a protection proxy?

Protection Proxy چیست؟

> قبل از هدایت درخواست مجوز دسترسی به هدف را بررسی می‌کند.

## 1181. Proxy — What is a remote proxy?

Remote Proxy چیست؟

> فراخوانی منبع دور را پشت قرارداد محلی ارائه می‌کند ولی شکست شبکه همچنان باید مدل شود.

## 1182. Proxy — Why check access before cache lookup?

چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟

> تا نتیجهٔ ذخیره‌شده محدودیت مالکیت را دور نزند.

## 1183. Proxy — How can a proxy preserve transparency?

چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟

> قرارداد نتیجه و خطا را حفظ و رفتار اضافی و هزینهٔ شبکه را مستند می‌کنم.

## 1184. Command — What does a command encapsulate?

**Scenario** عملیات تأیید سفارش از API و صف و ابزار پشتیبانی فراخوانی می‌شود.

Command Pattern چه چیزی را Encapsulate می‌کند؟

> قصد تغییر و پارامترهای لازم را در پیام مشخصی با مسئول معلوم قرار می‌دهد.

## 1185. Command — Why separate command and handler?

چرا Command را از Handler جدا کنیم؟

> ارسال‌کننده لازم نیست اجرای مورد کاربرد و وابستگی‌های آن را بشناسد.

## 1186. Command — What makes a queued command safe to retry?

چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟

> شناسهٔ پایدار، کنترل یکتایی و بررسی وضعیت فعلی هنگام اجرا.

## 1187. Command — Can every command support undo?

آیا هر Command از Undo پشتیبانی می‌کند؟

> نه. اثر خارجی مثل ارسال ایمیل قابل بازگشت کامل نیست و ممکن است جبران لازم باشد.

## 1188. Command — Command or event?

تفاوت Command و Event چیست؟

> دستور درخواست قابل رد به یک مسئول است و رویداد وقوع تغییر را به علاقه‌مندان اعلام می‌کند.

## 1189. Chain of Responsibility — How does a chain reduce coupling?

**Scenario** درخواست بازپرداخت از کنترل مبلغ، مالکیت و تأیید مدیر عبور می‌کند.

Chain of Responsibility چطور Coupling را کم می‌کند؟

> هر مرحله فقط تصمیم محلی و نحوهٔ ادامه یا توقف را می‌داند.

## 1190. Chain of Responsibility — How does ordering affect cost?

ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟

> بررسی ارزان و ضروری پیش از فراخوانی کند قرار می‌گیرد.

## 1191. Chain of Responsibility — Must every handler run?

آیا همه Handlerهای Chain باید اجرا شوند؟

> نه. برخی زنجیره‌ها با اولین پاسخ پایان می‌یابند و برخی تا نخستین شکست ادامه دارند.

## 1192. Chain of Responsibility — What is the default for unhandled authorization?

اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟

> اگر مجوز صریح به دست نیامد عملیات را رد می‌کنم.

## 1193. Chain of Responsibility — How do you debug a chain?

چطور Chain of Responsibility را اشکال‌زدایی کنیم؟

> نام مرحله، مدت و نتیجهٔ ادامه یا توقف را با شناسهٔ درخواست ثبت می‌کنم.

## 1194. Observer lifecycle — Who owns unsubscribe?

**Scenario** هر اتصال کاربر یک شنونده روی سرویس مشترک ثبت می‌کند.

چه کسی مسئول Unsubscribe در Observer است؟

> همان بخشی که ثبت کرده هنگام پایان عمر اتصال یا scope آن را حذف می‌کند.

## 1195. Observer lifecycle — Why can synchronous observers add latency?

چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟

> ناشر تا بازگشت شنونده‌ها معطل می‌شود و کار سنگین مسیر اصلی را کند می‌کند.

## 1196. Observer lifecycle — How do you isolate observer failures?

چطور خطای یک Observer را از بقیه جدا کنیم؟

> مرز خطا و سیاست ادامهٔ سایر شنونده‌ها را متناسب با اهمیت اثر تعریف می‌کنم.

## 1197. Observer lifecycle — Why avoid hidden ordering dependencies?

چرا به ترتیب پنهان Observerها وابسته نباشیم؟

> تغییر ترتیب ثبت ممکن است نتیجه را عوض کند. وابستگی لازم را در هماهنگ‌کننده صریح می‌کنم.

## 1198. Observer lifecycle — What is a one-shot listener?

One-shot Listener چیست؟

> پس از اولین رخداد حذف می‌شود ولی برای رخداد هرگز نرسیده همچنان مهلت پاک‌سازی لازم است.

## 1199. Repository — What should a domain repository expose?

**Scenario** دامنه می‌خواهد سفارش پرداخت‌نشده را پیدا و تغییراتش را ذخیره کند.

Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟

> عملیات بر اساس نیاز دامنه و ریشهٔ Aggregate، بدون انتشار QueryBuilder در هسته.

## 1200. Repository — What is Unit of Work?

Unit of Work چیست؟

> Unit of Work تغییرهای مرتبط را کنار هم نگه می‌دارد و در پایان یکجا نهایی می‌کند. مثلاً قرار نیست ذخیرهٔ سفارش موفق شود ولی تغییر موجودی به خاطر یک خطای دیگر نیمه‌کاره بماند.

**Example** اگر کم کردن موجودی موفق و درج سفارش ناموفق شود، هیچ‌یک نباید باقی بماند. همهٔ Repositoryها باید از همان transaction manager استفاده کنند.

## 1201. Repository — Why avoid a generic CRUD wrapper everywhere?

چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟

> ممکن است فقط API همان ORM را تکرار کند و تصمیم‌های دامنه را بی‌معنا نگه دارد.

## 1202. Repository — Should reports load full aggregates?

آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟

> برای گزارش بدون تغییر، مدل خواندن اختصاصی و ستون‌های لازم هزینهٔ کمتری دارند.

## 1203. Repository — What is the Specification pattern?

Specification Pattern چیست؟

> شرط کسب‌وکار را به قاعدهٔ مستقل و ترکیب‌پذیر مثل سفارش قابل لغو تبدیل می‌کند.

## 1204. Singleton — What does a process singleton guarantee?

**Scenario** تیم می‌خواهد ارسال گزارش هفتگی فقط یک بار در همهٔ پادها اتفاق بیفتد.

Singleton در یک Process چه تضمینی می‌دهد؟

> singleton در یک پردازش فقط یک نمونه می‌دهد. اگر برنامه چهار پاد داشته باشد هنوز ممکن است کار چهار بار اجرا شود. برای اجرای یک بار در کل سامانه به هماهنگی بیرون از حافظهٔ پردازش نیاز دارم.

**Example** با چهار پاد و یک singleton در هر پاد هنوز چهار تلاش اجرا داریم. روی شرکت و هفته قید یکتا می‌گذارم و ارسال را با یک کلید مشترک تکرارپذیر می‌کنم.

## 1205. Singleton — Why avoid request data in singleton fields?

چرا داده Request را در فیلد Singleton نگه نداریم؟

> درخواست هم‌زمان می‌تواند هویت یا وضعیت درخواست قبلی را بازنویسی کند.

## 1206. Singleton — Why prefer container-managed lifetime?

چرا طول عمر Singleton را به DI Container بسپاریم؟

> ساخت، جایگزینی در تست و آزادسازی در محل معلوم مدیریت می‌شوند.

## 1207. Singleton — How do you enforce cluster-wide uniqueness?

چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟

> نوبت اجرا را با قید یکتا و مالکیت ماندگار ثبت و اثر را در برابر تکرار مقاوم می‌کنم.

## 1208. Singleton — When is sharing a client appropriate?

چه زمانی به اشتراک گذاشتن Client مناسب است؟

> برای اتصال‌های قابل استفادهٔ هم‌زمان مثل pool دیتابیس، یک نمونهٔ مشترک با ظرفیت مشخص معمولاً بهتر از ساختن یک pool برای هر درخواست است.

## 1209. Template Method — What does the template fix?

**Scenario** واردات CSV و JSON هر دو خواندن، اعتبارسنجی، تبدیل و ثبت دارند.

در Template Method چه بخش‌هایی ثابت می‌مانند؟

> ترتیب کلی و مراحل ضروری مستقل از فرمت را مشخص می‌کند.

## 1210. Template Method — Which operations should vary?

کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟

> جزئیات خواندن و نگاشت هر فرمت را جدا می‌کنم.

## 1211. Template Method — Why prefer composition over a deep hierarchy?

چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟

> می‌توان مرحله‌ها را مستقل تست و جایگزین کرد و به رفتار پنهان والد وابسته نشد.

## 1212. Template Method — When is a pipeline clearer?

چه زمانی Pipeline از Template Method خواناتر است؟

> وقتی مراحل قابل ترکیب‌اند و ترتیب با نوع داده یا مشتری تغییر می‌کند.

## 1213. Template Method — How do you report partial import failures?

چطور خطاهای جزئی واردات فایل را گزارش کنیم؟

> نتیجهٔ هر ردیف را با شماره و علت می‌دهم و سیاست اتمیک یا جزئی را صریح انتخاب می‌کنم.

## 1214. Module API — Why define a public entry point?

**Scenario** تیم Checkout برای محاسبهٔ قیمت به فایل داخلی Promotions دسترسی مستقیم گرفته است.

چرا Public Entry Point برای ماژول تعریف کنیم؟

> تا مصرف‌کننده فقط به قرارداد پایدار وابسته و تغییر جزئیات محلی باقی بماند.

## 1215. Module API — How do barrel files create cycles?

Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟

> بازصادرات گسترده ممکن است ماژول را هنگام بارگذاری دوباره به خودش متصل کند.

## 1216. Module API — What is dependency direction enforcement?

چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟

> قاعدهٔ import یا تست خودکار مانع ورود وابستگی ممنوع از هسته به جزئیات می‌شود.

## 1217. Module API — When should a shared module be split?

چه زمانی Shared Module را تقسیم کنیم؟

> وقتی گروه‌های مصرف‌کنندهٔ نامرتبط برای قابلیت کوچک مجبور به وارد کردن سرویس‌های زیاد می‌شوند.

## 1218. Module API — How do you detect a god service?

چطور یک God Service را تشخیص دهیم؟

> وابستگی فراوان، علت‌های تغییر مستقل و آزمون‌هایی با setup نامرتبط نشانهٔ تمرکز بیش از حد مسئولیت‌اند.

---

برای مطالعهٔ بیشتر · [Patterns](https://refactoring.guru/design-patterns/catalog) · [Modules](https://docs.nestjs.com/modules) · [Patterns](https://refactoring.guru/design-patterns)

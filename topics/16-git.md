# Git and Version Control

## 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

> merge دو تاریخچه رو به هم می‌رساند و ممکنه یک commit ادغام بسازد. rebase تغییرات شاخه رو روی مبنای تازه دوباره اعمال می‌کنه، پس شناسهٔ commitها عوض می‌شه. برای شاخهٔ شخصی قبل از PR از rebase استفاده می‌کنم. بازنویسی شاخهٔ مشترک نیاز به هماهنگی دارد.

برای مرتب کردن شاخهٔ شخصی قبل از PR می‌تونم rebase کنم. بازنویسی شاخه‌ای که دیگران روی آن کار کرده‌اند نیاز به هماهنگی دارد.

**Follow-up questions** #1531 Fast-Forward Merge چیست؟ · #1532 Three-way Merge چگونه کار می‌کند؟

**کلیدواژه‌ها** گیت ادغام تاریخچه conflict حل تعارض

## 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

> اگر تغییر اشتباه روی main منتشر شده باشه معمولاً revert می‌کنم تا یک commit معکوس در تاریخچه بماند. reset می‌تونه نوک شاخه و بسته به حالت، index و فایل‌های کاری رو جابه‌جا کند. restore برای برگرداندن محتوای مسیرهای مشخص است.

برای خطای منتشرشده روی main معمولاً revert می‌کنم. soft تغییرها رو staged نگه می‌دارد، mixed آن‌ها رو از stage خارج می‌کنه و hard می‌تونه تغییرات محلی رو از بین ببرد.

**Follow-up questions** #1557 چطور اثر یک Merge Commit را با revert برگردانیم؟ · #1556 چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

**کلیدواژه‌ها** soft mixed hard undo rollback برگشت تغییرات

## 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

> اگر می‌دانم کدام commit باگ رو رفع کرده و فقط همان اصلاح رو روی شاخهٔ پشتیبانی می‌خوام، cherry-pick می‌کنم. اگر اصلاً نمی‌دانم کدام تغییر مشکل رو ساخته، با bisect بین نسخهٔ سالم و خراب Binary Search انجام می‌دم.

برای بردن یک اصلاح مستقل به نسخهٔ پشتیبانی‌شده cherry-pick مناسبه. برای یافتن افت کارایی بین ۱۰۲۴ تغییر با تست پایدار حدود ۱۰ تقسیم لازم است.

**Follow-up questions** #1581 چرا git bisect سریع است؟ · #1582 good و bad در Bisect چه معنی دارند؟

**کلیدواژه‌ها** hotfix regression پیدا کردن باگ کامیت

## 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

> برای چند انتشار در روز شاخه‌های کوتاه، PR کوچک و CI اجباری می‌ذارم تا main همیشه قابل انتشار بماند. قابلیت ناقص رو پشت feature flag نگه می‌دارم. اگر چند نسخهٔ منتشرشده باید جدا پشتیبانی شوند، شاخهٔ release هم لازم می‌شه.

برای محصولی با چند نسخهٔ پشتیبانی‌شده، شاخهٔ release جدا هم ارزش دارد. عمر flag، زمان بازبینی، نرخ شکست انتشار و زمان بازیابی رو می‌سنجم.

**Follow-up questions** #1526 چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟ · #1527 چطور یک Branch بسازیم و به آن برویم؟

**کلیدواژه‌ها** branching trunk based gitflow feature flag code review تیم لید

## 1505. Git data model — What is the working tree?

**Scenario** سه فایل تغییر کرده‌اند ولی فقط اصلاح کوچک یکی از آن‌ها باید وارد commit شود.

Working Tree در Git چیست؟

> فایل‌های قابل ویرایش نسخهٔ فعلی روی دیسک‌اند و ممکنه با آخرین commit فرق داشته باشن.

**Follow-up questions** #1506 Index یا Staging Area در Git چیست؟ · #1507 HEAD به چه چیزی اشاره می‌کند؟

## 1506. Git data model — What is the index?

Index یا Staging Area در Git چیست؟

> تصویر آمادهٔ commit بعدی است و می‌تونه فقط بخشی از تغییرات محلی رو نگه دارد.

**Follow-up questions** #1505 Working Tree در Git چیست؟ · #1507 HEAD به چه چیزی اشاره می‌کند؟

## 1507. Git data model — What does HEAD point to?

HEAD به چه چیزی اشاره می‌کند؟

> معمولاً به شاخهٔ جاری و از آن به commit فعلی، یا در حالت detached مستقیم به commit اشاره می‌کنه.

**Follow-up questions** #1506 Index یا Staging Area در Git چیست؟ · #1508 آیا یک Commit فقط Patch را ذخیره می‌کند؟

## 1508. Git data model — Does a commit store a patch?

آیا یک Commit فقط Patch را ذخیره می‌کند؟

> مدل منطقی commit تصویری از درخت فایل‌ها با والد و metadata است. diff از مقایسه به دست می‌آید.

**Follow-up questions** #1510 چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟ · #1507 HEAD به چه چیزی اشاره می‌کند؟

## 1509. Git data model — What is a branch internally?

Branch در داخل Git چیست؟

> مرجع قابل جابه‌جایی به یک commit است که با ثبت عادی روی همان شاخه جلو می‌رود.

**Follow-up questions** #1508 آیا یک Commit فقط Patch را ذخیره می‌کند؟ · #1510 چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟

## 1510. Git data model — Why does changing the parent change commit identity?

چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟

> والد جزو اطلاعات commit است. بازسازی روی پایهٔ تازه حتی با محتوای برابر شناسهٔ دیگری می‌ده.

**Follow-up questions** #1508 آیا یک Commit فقط Patch را ذخیره می‌کند؟ · #1509 Branch در داخل Git چیست؟

## 1511. Staging — How do you stage only part of a file?

**Scenario** یک فایل هم اصلاح باگ و هم تغییر قالب‌بندی نامرتبط دارد.

چطور فقط بخشی از تغییرات فایل را Stage کنیم؟

> با انتخاب قطعه‌های مرتبط در حالت تعاملی تغییرات یک هدف رو جدا می‌کنم.

```bash
git add -p -- src/orders.ts
```

**Follow-up questions** #1514 چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟ · #1512 دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟

## 1512. Staging — What does plain git diff show?

دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟

> تفاوت فایل کاری با index رو برای تغییرات هنوز آماده‌نشده نشان می‌ده.

```bash
git diff
```

**Follow-up questions** #1511 چطور فقط بخشی از تغییرات فایل را Stage کنیم؟ · #1513 چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

## 1513. Staging — How do you inspect the next commit?

چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

> محتوای staged رو با نسخهٔ فعلی HEAD مقایسه می‌کنم.

```bash
git diff --cached
```

**Follow-up questions** #1512 دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟ · #1514 چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟

## 1514. Staging — Why can a file be staged and unstaged simultaneously?

چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟

> پس از آماده‌سازی دوباره ویرایش شده و index نسخهٔ میانی رو دارد.

**Follow-up questions** #1511 چطور فقط بخشی از تغییرات فایل را Stage کنیم؟ · #1513 چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

## 1515. Staging — How do you unstage without losing edits?

چطور بدون از دست دادن ویرایش‌ها یک فایل را Unstage کنیم؟

> فقط index مسیر رو با HEAD هماهنگ می‌کنم. محتوای فایل کاری باقی می‌مونه.

```bash
git restore --staged -- src/orders.ts
```

**Follow-up questions** #1514 چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟ · #1513 چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

## 1516. Commit quality — What makes a commit atomic?

**Scenario** یک PR شامل تغییر schema، تغییر نام و رفع خطای پرداخت است.

چه چیزی باعث Atomic بودن یک Commit می‌شود؟

> یک هدف قابل فهم، قابل بررسی و تا حد امکان مستقل برای بازگردانی دارد.

**Follow-up questions** #1517 چرا Formatting را از تغییر منطق جدا Commit کنیم؟ · #1518 Commit Message چه اطلاعاتی داشته باشد؟

## 1517. Commit quality — Why separate formatting from logic?

چرا Formatting را از تغییر منطق جدا Commit کنیم؟

> تغییر ظاهری diff رفتاری رو پنهان و بازبینی و ریشه‌یابی رو دشوار می‌کنه.

**Follow-up questions** #1516 چه چیزی باعث Atomic بودن یک Commit می‌شود؟ · #1518 Commit Message چه اطلاعاتی داشته باشد؟

## 1518. Commit quality — What belongs in a commit message?

Commit Message چه اطلاعاتی داشته باشد؟

> خلاصهٔ هدف و در صورت لزوم دلیل، محدودیت و اثر تغییر رو می‌نویسم.

**Follow-up questions** #1517 چرا Formatting را از تغییر منطق جدا Commit کنیم؟ · #1519 چه زمانی amend کردن Commit مناسب است؟

## 1519. Commit quality — When is amend appropriate?

چه زمانی amend کردن Commit مناسب است؟

> برای اصلاح آخرین commit شخصی پیش از اشتراک تاریخچه. شناسه عوض می‌شه.

**Follow-up questions** #1518 Commit Message چه اطلاعاتی داشته باشد؟ · #1520 چرا فایل‌های تولید‌شده نامرتبط را Commit نکنیم؟

## 1520. Commit quality — Why avoid committing generated noise?

چرا فایل‌های تولید‌شده نامرتبط را Commit نکنیم؟

> تغییر غیرضروری تعارض و حجم بازبینی رو زیاد می‌کنه. artifact لازم طبق قرارداد پروژه نگه داشته می‌شه.

**Follow-up questions** #1519 چه زمانی amend کردن Commit مناسب است؟ · #1518 Commit Message چه اطلاعاتی داشته باشد؟

## 1521. Remote tracking — What does fetch update?

**Scenario** همکار روی main تغییر داده ولی در شاخهٔ محلی هنوز دیده نمی‌شه.

دستور git fetch چه چیزی را به‌روز می‌کند؟

> اشیا و مرجع‌های ردیابی remote رو دریافت می‌کنه و معمولاً شاخهٔ کاری رو ادغام نمی‌کنه.

```bash
git fetch origin
```

**Follow-up questions** #1522 git pull چه کاری انجام می‌دهد؟ · #1523 origin/main چیست؟

## 1522. Remote tracking — What does pull do?

git pull چه کاری انجام می‌دهد؟

> ابتدا دریافت و سپس بر اساس گزینه‌ها merge یا rebase یا فقط حرکت مستقیم انجام می‌ده.

**Example** برای شاخه‌ای که نباید خودکار merge شود از pull با سیاست ff-only استفاده می‌کنم. اگر شاخه‌ها واگرا باشن ابتدا commitهای دو سمت رو می‌بینم.

**Follow-up questions** #1521 دستور git fetch چه چیزی را به‌روز می‌کند؟ · #1523 origin/main چیست؟

## 1523. Remote tracking — What is origin/main?

origin/main چیست؟

> نمای محلی از وضعیت main در مبدأ طبق آخرین همگام‌سازی است، نه پرس‌وجوی لحظه‌ای سرور.

**Follow-up questions** #1522 git pull چه کاری انجام می‌دهد؟ · #1524 Upstream Branch یعنی چه؟

## 1524. Remote tracking — What is an upstream branch?

Upstream Branch یعنی چه؟

> مرجع پیش‌فرض مقایسه و دریافت شاخهٔ محلی است. وضعیت آن رو در branch می‌بینم.

```bash
git branch -vv
```

**Follow-up questions** #1522 git pull چه کاری انجام می‌دهد؟ · #1523 origin/main چیست؟

## 1525. Remote tracking — How do you see local-only commits?

چطور Commitهایی را که فقط روی شاخه محلی‌اند ببینیم؟

> commitهای قابل دسترسی از HEAD و غایب در مبنا رو فهرست می‌کنم.

```bash
git log --oneline origin/main..HEAD
```

**Follow-up questions** #1522 git pull چه کاری انجام می‌دهد؟ · #1524 Upstream Branch یعنی چه؟

## 1526. Branching — Why branch from the release point?

**Scenario** اصلاح اضطراری باید از نسخهٔ پایدار ساخته شود و توسعهٔ قابلیت هم ادامه یابد.

چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟

> تا تغییرات آزمایشی و منتشرنشدهٔ main وارد اصلاح نسخهٔ پایدار نشوند.

**Follow-up questions** #1527 چطور یک Branch بسازیم و به آن برویم؟ · #1528 Detached HEAD چیست؟

## 1527. Branching — How do you create and switch to a branch?

چطور یک Branch بسازیم و به آن برویم؟

> با switch و گزینهٔ ساخت، شاخهٔ تازه رو از نقطهٔ شروع مشخص می‌سازم.

```bash
git switch -c fix/order-timeout v2.1.0
```

**Follow-up questions** #1526 چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟ · #1528 Detached HEAD چیست؟

## 1528. Branching — What is detached HEAD?

Detached HEAD چیست؟

> تاریخچه رو بدون اشاره به شاخهٔ محلی فعال می‌بینم. برای حفظ کار تازه شاخه‌ای روی آن می‌سازم.

**Follow-up questions** #1527 چطور یک Branch بسازیم و به آن برویم؟ · #1529 چرا Switch کردن Branch ممکن است شکست بخورد؟

## 1529. Branching — Why can switching branches fail?

چرا Switch کردن Branch ممکن است شکست بخورد؟

> اگر تغییر محلی در خطر بازنویسی باشه Git مانع تعویض می‌شه. ابتدا کار رو حفظ می‌کنم.

**Follow-up questions** #1530 آیا ساخت Branch کل Repository را کپی می‌کند؟ · #1528 Detached HEAD چیست؟

## 1530. Branching — Do branches duplicate the whole repository?

آیا ساخت Branch کل Repository را کپی می‌کند؟

> نه. commitها و محتوای مشترک استفادهٔ مجدد می‌شن و شاخه فقط یک مرجع سبک است.

**Follow-up questions** #1529 چرا Switch کردن Branch ممکن است شکست بخورد؟ · #1528 Detached HEAD چیست؟

## 1531. Merge behavior — What is a fast-forward?

**Scenario** دو شاخه از commit مشترک جدا شده‌اند و هر دو بعداً تغییر کرده‌اند.

Fast-Forward Merge چیست؟

> اگر مقصد نیای مستقیم نوک شاخهٔ ورودی باشه تنها مرجع جلو می‌رود.

**Example** اگر main روی A و feature در امتداد آن روی C باشه حرکت مستقیم ممکنه. اگر main هم از A به D رفته باشه، ff-only متوقف می‌شه.

**Follow-up questions** #1532 Three-way Merge چگونه کار می‌کند؟ · #1533 گزینه no-ff چه کاربردی دارد؟

## 1532. Merge behavior — What is a three-way merge?

Three-way Merge چگونه کار می‌کند؟

> نسخهٔ پایهٔ مشترک و دو انتهای تاریخچه رو برای ترکیب تغییرات مقایسه می‌کنه.

**Follow-up questions** #1531 Fast-Forward Merge چیست؟ · #1533 گزینه no-ff چه کاربردی دارد؟

## 1533. Merge behavior — Why use no-ff?

گزینه no-ff چه کاربردی دارد؟

> با no-ff حتی وقتی حرکت مستقیم ممکنه، یک commit برای ادغام ایجاد می‌شه. بعداً از روی تاریخچه می‌تونم ببینم این قابلیت کجا وارد main شده است.

**Follow-up questions** #1531 Fast-Forward Merge چیست؟ · #1532 Three-way Merge چگونه کار می‌کند؟

## 1534. Merge behavior — What does ff-only protect?

گزینه ff-only از چه چیزی جلوگیری می‌کند؟

> در صورت واگرایی، به‌جای ادغام خودکار متوقف می‌شه.

**Follow-up questions** #1531 Fast-Forward Merge چیست؟ · #1533 گزینه no-ff چه کاربردی دارد؟

## 1535. Merge behavior — How do you find the common ancestor?

چطور جد مشترک دو Branch را پیدا کنیم؟

> با merge-base مبنای مشترک مناسب رو پیدا می‌کنم.

```bash
git merge-base main HEAD
```

**Follow-up questions** #1531 Fast-Forward Merge چیست؟ · #1534 گزینه ff-only از چه چیزی جلوگیری می‌کند؟

## 1536. Merge conflicts — How do you list unresolved paths?

**Scenario** دو توسعه‌دهنده شرط تخفیف یک تابع رو تغییر داده‌اند و Git ادامه نمی‌ده.

چطور فایل‌های دارای Merge Conflict حل‌نشده را پیدا کنیم؟

> وضعیت index رو برای مسیرهای دارای تعارض می‌خوانم.

```bash
git diff --name-only --diff-filter=U
```

**Follow-up questions** #1537 چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟ · #1538 بعد از حل Conflict چطور Merge را کامل کنیم؟

## 1537. Merge conflicts — Why avoid accepting one side blindly?

چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟

> تغییر معتبر سمت دیگر ممکنه حذف شود. قصد هر دو و رفتار نهایی رو با تست می‌سنجم.

**Follow-up questions** #1536 چطور فایل‌های دارای Merge Conflict حل‌نشده را پیدا کنیم؟ · #1538 بعد از حل Conflict چطور Merge را کامل کنیم؟

## 1538. Merge conflicts — How do you finish a merge after resolution?

بعد از حل Conflict چطور Merge را کامل کنیم؟

> فایل حل‌شده رو بازبینی و stage می‌کنم، تست‌ها رو اجرا و ادغام رو ادامه می‌دم.

**Follow-up questions** #1537 چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟ · #1539 آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟

## 1539. Merge conflicts — Can a clean merge be logically wrong?

آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟

> بله. تغییر قرارداد و مصرف‌کننده در دو فایل جدا می‌تونه بدون تعارض متنی ناسازگار شود.

**Follow-up questions** #1538 بعد از حل Conflict چطور Merge را کامل کنیم؟ · #1540 چطور Merge نیمه‌تمام را لغو کنیم؟

## 1540. Merge conflicts — How do you abandon an unfinished merge?

چطور Merge نیمه‌تمام را لغو کنیم؟

> پس از حفاظت از تغییرات محلی از سازوکار abort همان merge استفاده می‌کنم. شروع با درخت پاک امن‌تر است.

**Follow-up questions** #1539 آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟ · #1538 بعد از حل Conflict چطور Merge را کامل کنیم؟

## 1541. Interactive rebase — What does pick do?

**Scenario** پیش از PR سه commit شخصی شامل تغییر اصلی، رفع تایپ و بهبود نام‌گذاری دارید.

دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟

> commit رو با تغییر خودش در ترتیب مشخص دوباره اعمال می‌کنه.

**Follow-up questions** #1544 edit در Interactive Rebase چه اجازه‌ای می‌دهد؟ · #1542 reword چه چیزی را در Commit تغییر می‌دهد؟

## 1542. Interactive rebase — What does reword change?

reword چه چیزی را در Commit تغییر می‌دهد؟

> برای ویرایش متن commit توقف می‌کنه و محتوای تغییر رو نگه می‌دارد.

**Follow-up questions** #1544 edit در Interactive Rebase چه اجازه‌ای می‌دهد؟ · #1541 دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟

## 1543. Interactive rebase — Squash or fixup?

تفاوت squash و fixup چیست؟

> هر دو با commit قبلی ترکیب می‌کنن. squash پیام‌ها رو برای ویرایش می‌آورد و fixup عادی پیام اضافه رو کنار می‌گذارد.

**Follow-up questions** #1544 edit در Interactive Rebase چه اجازه‌ای می‌دهد؟ · #1542 reword چه چیزی را در Commit تغییر می‌دهد؟

## 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

> روی commit موردنظر توقف می‌ده تا محتوا یا تقسیم‌بندی رو اصلاح کنم.

**Example** اگر اصلاح باگ و تغییر نام در یک commit شخصی مخلوط‌اند، روی آن توقف می‌کنم، هر تغییر رو مستقل آماده و تست و سپس بازپخش رو ادامه می‌دم.

**Follow-up questions** #1543 تفاوت squash و fixup چیست؟ · #1545 چرا هنگام تغییر ترتیب Commitها دقت کنیم؟

## 1545. Interactive rebase — Why reorder carefully?

چرا هنگام تغییر ترتیب Commitها دقت کنیم؟

> تغییری که زودتر از پیش‌نیازش اعمال شود ممکنه تعارض یا commit غیرقابل ساخت بسازد.

**Follow-up questions** #1544 edit در Interactive Rebase چه اجازه‌ای می‌دهد؟ · #1543 تفاوت squash و fixup چیست؟

## 1546. Rebase conflicts — Why can the same file conflict repeatedly?

**Scenario** شاخهٔ شخصی روی main بازپخش می‌شه و commit دوم تعارض دارد.

چرا یک فایل ممکن است چندین بار در Rebase Conflict ایجاد کند؟

> هر commit جداگانه روی پایهٔ تازه اعمال می‌شه و ممکنه همان ناحیه دوباره تغییر کند.

**Follow-up questions** #1547 برای اجرای rebase continue چه کاری لازم است؟ · #1548 rebase skip چه معنی دارد؟

## 1547. Rebase conflicts — What does rebase continue need?

برای اجرای rebase continue چه کاری لازم است؟

> پس از حل، فایل‌های مربوط رو stage و سپس ادامهٔ بازپخش رو درخواست می‌کنم.

**Follow-up questions** #1546 چرا یک فایل ممکن است چندین بار در Rebase Conflict ایجاد کند؟ · #1548 rebase skip چه معنی دارد؟

## 1548. Rebase conflicts — What does rebase skip mean?

rebase skip چه معنی دارد؟

> تغییر commit جاری از بازپخش حذف می‌شه. فقط پس از اثبات غیرضروری بودن آن مناسبه.

**Follow-up questions** #1547 برای اجرای rebase continue چه کاری لازم است؟ · #1549 ours و theirs در زمان Rebase چه تفاوتی دارند؟

## 1549. Rebase conflicts — How do ours and theirs differ during rebase?

ours و theirs در زمان Rebase چه تفاوتی دارند؟

> در بازپخش معمول، ours تاریخچهٔ ساخته‌شده روی پایهٔ جدید و theirs تغییر commit در حال اعمال است.

**Follow-up questions** #1548 rebase skip چه معنی دارد؟ · #1550 چرا سری Commitهای نهایی Rebase را بررسی کنیم؟

## 1550. Rebase conflicts — Why check the final series?

چرا سری Commitهای نهایی Rebase را بررسی کنیم؟

> حل تعارض می‌تونه اثر یکی از تغییرات رو عوض کند. با range-diff و تست نتیجه رو می‌سنجم.

**Follow-up questions** #1549 ours و theirs در زمان Rebase چه تفاوتی دارند؟ · #1548 rebase skip چه معنی دارد؟

## 1551. Safe collaboration — What is a non-fast-forward rejection?

**Scenario** همکار هم در شاخهٔ feature تغییر ثبت کرده و push محلی با واگرایی رد شده است.

خطای Non-Fast-Forward هنگام Push چیست؟

> نوک remote در تاریخچهٔ جدید محلی وجود ندارد و حرکت مستقیم می‌تونه کار منتشرشده رو کنار بزند.

**Follow-up questions** #1554 چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟ · #1552 قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟

## 1552. Safe collaboration — What should you inspect before retrying?

قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟

> پس از fetch تفاوت هر دو سمت، مالک شاخه و سیاست تیم رو بررسی می‌کنم.

**Follow-up questions** #1554 چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟ · #1551 خطای Non-Fast-Forward هنگام Push چیست؟

## 1553. Safe collaboration — What does force-with-lease check?

force-with-lease چه چیزی را بررسی می‌کند؟

> تغییر اجباری رو به تطابق نوک remote با مقدار مورد انتظار مشروط می‌کنه.

**Follow-up questions** #1554 چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟ · #1552 قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟

## 1554. Safe collaboration — Why is an explicit expected revision stronger?

چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟

> fetch پس‌زمینه می‌تونه مرجع محلی رو جلو ببرد. نسخهٔ صریح به نقطهٔ بررسی‌شده متکی است.

**Example** اگر آخرین نوک بازبینی‌شده A بوده و همکار B رو افزوده، انتظار صریح A باید عملیات رو رد کند. پیش از هر تصمیم تازه B رو بررسی می‌کنم.

**Follow-up questions** #1553 force-with-lease چه چیزی را بررسی می‌کند؟ · #1555 چرا Branch اصلی main را محافظت می‌کنیم؟

## 1555. Safe collaboration — Why protect main?

چرا Branch اصلی main را محافظت می‌کنیم؟

> وقتی main مستقیم به انتشار وصل است، تغییرش باید از مسیر بازبینی و تست بگذرد. حفاظت شاخه همچنین جلوی بازنویسی ناخواستهٔ تاریخچهٔ تیم رو می‌گیره.

**Follow-up questions** #1554 چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟ · #1553 force-with-lease چه چیزی را بررسی می‌کند؟

## 1556. Release rollback — Why prefer revert on shared history?

**Scenario** پس از ادغام PR خطا در تولید دیده شده و commitهای دیگری هم روی main هستن.

چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

> یک تغییر معکوس قابل بازبینی اضافه می‌کنه و commitهای بعدی رو بازنویسی نمی‌کنه.

**Follow-up questions** #1557 چطور اثر یک Merge Commit را با revert برگردانیم؟ · #1558 چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

## 1557. Release rollback — How do you revert a merge conceptually?

چطور اثر یک Merge Commit را با revert برگردانیم؟

> والد مبنای درست رو از تاریخچه تشخیص و اثر ادغام نسبت به آن رو معکوس می‌کنم.

**Example** اگر والد اول همان main قبل از ادغام باشه، اثر merge رو نسبت به والد اول محاسبه می‌کنم. شمارهٔ والد رو از تاریخچه تأیید می‌کنم و نتیجه رو روی شاخهٔ بازبینی تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

**Follow-up questions** #1556 چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟ · #1558 چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

## 1558. Release rollback — Why can remerging a reverted branch surprise you?

چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

> commitهای اصلی هنوز در تاریخچهٔ ادغام‌شده‌اند. برای بازگرداندن اثر باید اصلاح تازه یا برگشت revert بررسی شود.

**Follow-up questions** #1557 چطور اثر یک Merge Commit را با revert برگردانیم؟ · #1559 آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟

## 1559. Release rollback — Can Git rollback undo a database migration?

آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟

> نه. rollback داده و schema به برنامهٔ سازگاری، اصلاح یا بازیابی مجزا نیاز دارد.

**Follow-up questions** #1557 چطور اثر یک Merge Commit را با revert برگردانیم؟ · #1558 چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

## 1560. Release rollback — Rollback or roll forward?

چه زمانی Rollback و چه زمانی Roll Forward کنیم؟

> با توجه به زمان بازیابی، سازگاری نسخهٔ قبلی با داده و ریسک اصلاح فوری تصمیم می‌گیرم.

**Follow-up questions** #1557 چطور اثر یک Merge Commit را با revert برگردانیم؟ · #1559 آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟

## 1561. Recovery — What is the reflog?

**Scenario** پس از rebase نوک پیشین شاخهٔ محلی دیگر در log عادی نیست.

Reflog چیست؟

> تاریخچهٔ محلی حرکت مرجع‌ها و HEAD رو ثبت می‌کنه و برای یافتن نوک قبلی مفید است.

**Example** ابتدا زمان حرکت مرجع رو در reflog پیدا می‌کنم و پس از بررسی commit، شاخه‌ای جدا برای حفظ آن می‌سازم تا به شاخهٔ فعلی دست نزنم.

```bash
git reflog --date=iso
```

**Follow-up questions** #1564 چرا Reflog جای Backup را نمی‌گیرد؟ · #1562 چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

## 1562. Recovery — How do you inspect a previous tip safely?

چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

> ابتدا تغییر و محتوای شناسهٔ موردنظر رو بدون حرکت شاخه بررسی می‌کنم.

```bash
git show --stat 'HEAD@{1}'
```

**Follow-up questions** #1561 Reflog چیست؟ · #1563 چطور Commit بازیابی‌شده را حفظ کنیم؟

## 1563. Recovery — How do you preserve a recovered commit?

چطور Commit بازیابی‌شده را حفظ کنیم؟

> پس از تأیید شناسه، شاخهٔ تازه‌ای روی آن می‌سازم تا دسترسی پایدار بماند.

**Follow-up questions** #1561 Reflog چیست؟ · #1562 چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

## 1564. Recovery — Why is reflog not a backup?

چرا Reflog جای Backup را نمی‌گیرد؟

> محلی و دارای سیاست انقضاست و تغییر هرگز ثبت‌نشده رو لزوماً ندارد.

**Follow-up questions** #1561 Reflog چیست؟ · #1563 چطور Commit بازیابی‌شده را حفظ کنیم؟

## 1565. Recovery — What does ORIG_HEAD help with?

ORIG_HEAD چه کمکی به بازیابی می‌کند؟

> برخی عملیات نوک قبلی رو در آن نگه می‌دارند. قبل از استفاده باید بررسی شود چون ممکنه تغییر کرده باشه.

**Follow-up questions** #1561 Reflog چیست؟ · #1564 چرا Reflog جای Backup را نمی‌گیرد؟

## 1566. Stash — What does stash save by default?

**Scenario** هنگام تغییر نیمه‌تمام، یک اصلاح اضطراری لازم شده است.

git stash به‌طور پیش‌فرض چه چیزی را ذخیره می‌کند؟

> تغییر فایل‌های ردیابی‌شده در index و درخت کاری رو نگه می‌دارد. فایل untracked به‌طور عادی شامل نیست.

**Follow-up questions** #1567 چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟ · #1568 تفاوت stash apply و stash pop چیست؟

## 1567. Stash — How do you include untracked work?

چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟

> پس از بررسی فایل‌ها گزینهٔ include-untracked رو انتخاب می‌کنم و دادهٔ حساس رو وارد تاریخچه نمی‌کنم.

**Follow-up questions** #1566 git stash به‌طور پیش‌فرض چه چیزی را ذخیره می‌کند؟ · #1568 تفاوت stash apply و stash pop چیست؟

## 1568. Stash — Stash apply or pop?

تفاوت stash apply و stash pop چیست؟

> apply ورودی ذخیره‌شده رو نگه می‌دارد و pop در صورت موفقیت آن رو حذف می‌کنه.

**Follow-up questions** #1567 چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟ · #1569 چطور محتوای Stash را قبل از اعمال بررسی کنیم؟

## 1569. Stash — How do you inspect a stash before use?

چطور محتوای Stash را قبل از اعمال بررسی کنیم؟

> فهرست و diff ورودی انتخابی رو پیش از اعمال می‌بینم.

```bash
git stash list
git stash show -p 'stash@{0}'
```

**Follow-up questions** #1568 تفاوت stash apply و stash pop چیست؟ · #1570 چرا اعمال Stash ممکن است Conflict ایجاد کند؟

## 1570. Stash — Why might stash application conflict?

چرا اعمال Stash ممکن است Conflict ایجاد کند؟

> زمینهٔ فایل مقصد از زمان ذخیره تغییر کرده است. تغییر ذخیره‌شده رو با پایهٔ فعلی دستی تطبیق می‌دم.

**Follow-up questions** #1569 چطور محتوای Stash را قبل از اعمال بررسی کنیم؟ · #1568 تفاوت stash apply و stash pop چیست؟

## 1571. Worktrees — What is a linked worktree?

**Scenario** باید هم‌زمان نسخهٔ قدیمی رو اشکال‌زدایی و توسعهٔ شاخهٔ فعلی رو حفظ کنید.

Linked Worktree در Git چیست؟

> درخت کاری مستقل با HEAD و index جدا که مخزن اشیا و بیشتر مرجع‌ها رو شریک است.

**Follow-up questions** #1572 چرا به‌جای Stash از Worktree استفاده کنیم؟ · #1573 آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

## 1572. Worktrees — Why use it instead of stash?

چرا به‌جای Stash از Worktree استفاده کنیم؟

> دو نسخه هم‌زمان قابل اجرا و مقایسه‌اند و تغییر جاری لازم نیست کنار گذاشته شود.

**Follow-up questions** #1571 Linked Worktree در Git چیست؟ · #1573 آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

## 1573. Worktrees — Can two worktrees use the same checked-out branch?

آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

> به‌طور معمول Git برای جلوگیری از تداخل اجازه نمی‌ده. شاخهٔ دیگر یا detached مناسبه.

**Follow-up questions** #1572 چرا به‌جای Stash از Worktree استفاده کنیم؟ · #1574 چطور Worktreeهای فعال را فهرست کنیم؟

## 1574. Worktrees — How do you inspect active worktrees?

چطور Worktreeهای فعال را فهرست کنیم؟

> مسیرها و شناسهٔ checkout هرکدام رو با فهرست رسمی می‌خوانم.

```bash
git worktree list
```

**Follow-up questions** #1573 آیا می‌توان یک Branch فعال را در دو Worktree داشت؟ · #1575 در اجرای دو Worktree چه منابع دیگری را باید جدا کنیم؟

## 1575. Worktrees — What else must be isolated?

در اجرای دو Worktree چه منابع دیگری را باید جدا کنیم؟

> پورت اجرا، فایل محیط، خروجی build و دادهٔ تست تا دو اجرا در هم دخالت نکنند.

**Follow-up questions** #1574 چطور Worktreeهای فعال را فهرست کنیم؟ · #1573 آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

## 1576. History investigation — When does blame help?

**Scenario** باید بدانیم چه تغییری شرط فعال بودن تخفیف رو عوض کرده است.

چه زمانی git blame مفید است؟

> آخرین commit مرتبط با هر خط رو می‌ده. برای فهم دلیل، diff و توضیح تغییر رو هم می‌خوانم.

**Follow-up questions** #1577 چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟ · #1578 چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

## 1577. History investigation — How do you follow file renames?

چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟

> برای سابقهٔ یک مسیر با تشخیص تغییر نام از log همراه follow استفاده می‌کنم.

```bash
git log --follow -- src/pricing.ts
```

**Follow-up questions** #1576 چه زمانی git blame مفید است؟ · #1578 چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

## 1578. History investigation — How do you find a changed string count?

چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

> جست‌وجوی pickaxe با گزینهٔ S تغییر تعداد رخداد رشته رو پیدا می‌کنه.

```bash
git log -S 'isEligible' -- src
```

**Follow-up questions** #1577 چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟ · #1579 گزینه G در git log چه چیزی را جست‌وجو می‌کند؟

## 1579. History investigation — What does log with G search?

گزینه G در git log چه چیزی را جست‌وجو می‌کند؟

> خطوط اضافه یا حذف‌شدهٔ diff منطبق با الگوی مشخص رو می‌یابد.

**Follow-up questions** #1578 چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟ · #1580 چطور تاریخچه First Parent را بررسی کنیم؟

## 1580. History investigation — How do you inspect first-parent history?

چطور تاریخچه First Parent را بررسی کنیم؟

> مسیر اصلی ادغام‌ها رو برای دیدن تحویل قابلیت‌ها مرور می‌کنم.

```bash
git log --first-parent --oneline
```

**Follow-up questions** #1579 گزینه G در git log چه چیزی را جست‌وجو می‌کند؟ · #1578 چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

## 1581. Bisect — What makes bisect efficient?

**Scenario** افت کارایی بین دو نسخهٔ مشخص ایجاد شده و تست اندازه‌گیری قابل اجراست.

چرا git bisect سریع است؟

> هر گام بخش بزرگی از commitهای نامزد رو با یک آزمایش کنار می‌گذارد.

**Follow-up questions** #1582 good و bad در Bisect چه معنی دارند؟ · #1583 اگر Commit میانی Build نشود چه کنیم؟

## 1582. Bisect — What do good and bad mean?

good و bad در Bisect چه معنی دارند؟

> نسخهٔ شاهد سالم و نسخه‌ای که خطا رو به شکل قابل تکرار نشان می‌ده.

**Follow-up questions** #1581 چرا git bisect سریع است؟ · #1583 اگر Commit میانی Build نشود چه کنیم؟

## 1583. Bisect — What if a midpoint cannot build?

اگر Commit میانی Build نشود چه کنیم؟

> آن commit رو با skip کنار می‌ذارم. نتیجه ممکنه به چند نامزد محدود شود.

**Follow-up questions** #1582 good و bad در Bisect چه معنی دارند؟ · #1584 چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟

## 1584. Bisect — Why can a flaky test mislead bisect?

چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟

> تشخیص اشتباه می‌تونه کل نیمهٔ حاوی علت واقعی رو کنار بگذارد.

**Follow-up questions** #1583 اگر Commit میانی Build نشود چه کنیم؟ · #1585 چطور تأیید کنیم Commit پیدا‌شده واقعاً علت باگ است؟

## 1585. Bisect — How do you confirm the culprit?

چطور تأیید کنیم Commit پیدا‌شده واقعاً علت باگ است؟

> آزمون رو روی commit مشکوک و والدش در محیط یکسان تکرار و تفاوت مربوط رو بررسی می‌کنم.

**Follow-up questions** #1584 چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟ · #1583 اگر Commit میانی Build نشود چه کنیم؟

## 1586. Tags and versions — Lightweight or annotated tag?

**Scenario** نسخهٔ ۲٫۴٫۱ باید بعداً دقیقاً با همان کد و artifact قابل شناسایی باشه.

تفاوت Lightweight Tag و Annotated Tag چیست؟

> تگ lightweight یک نام برای اشاره به نسخه است. تگ annotated پیام، هویت ثبت‌کننده و زمان خودش رو دارد و می‌شه آن رو امضا کرد. برای نسخهٔ رسمی معمولاً annotated رو ترجیح می‌دم.

**Follow-up questions** #1587 چرا Tag منتشرشده را جابه‌جا نکنیم؟ · #1588 Semantic Versioning چه چیزی را بیان می‌کند؟

## 1587. Tags and versions — Why avoid moving published tags?

چرا Tag منتشرشده را جابه‌جا نکنیم؟

> یک نام نسخه نباید برای دریافت‌کنندگان مختلف به محتوای متفاوت اشاره کند.

**Follow-up questions** #1586 تفاوت Lightweight Tag و Annotated Tag چیست؟ · #1588 Semantic Versioning چه چیزی را بیان می‌کند؟

## 1588. Tags and versions — What does semantic versioning communicate?

Semantic Versioning چه چیزی را بیان می‌کند؟

> در API پایدار، تغییر ناسازگار major، قابلیت سازگار minor و اصلاح سازگار patch است.

**Follow-up questions** #1587 چرا Tag منتشرشده را جابه‌جا نکنیم؟ · #1589 چطور Docker Image را به Release مشخص مرتبط کنیم؟

## 1589. Tags and versions — How do you trace an image to a release?

چطور Docker Image را به Release مشخص مرتبط کنیم؟

> شناسهٔ commit، tag و digest تصویر رو در metadata انتشار و گزارش استقرار مرتبط می‌کنم.

**Follow-up questions** #1588 Semantic Versioning چه چیزی را بیان می‌کند؟ · #1590 چرا Changelog نگه داریم؟

## 1590. Tags and versions — Why keep a changelog?

چرا Changelog نگه داریم؟

> تغییر قابل مشاهده، ناسازگاری و گام مهاجرت رو فراتر از فهرست commitها بیان می‌کنه.

**Follow-up questions** #1589 چطور Docker Image را به Release مشخص مرتبط کنیم؟ · #1588 Semantic Versioning چه چیزی را بیان می‌کند؟

## 1591. Repository hygiene — Why can an ignored file still appear in a diff?

**Scenario** فایل‌های محلی محیط و خروجی build نباید همراه کد منتشر شوند.

چرا فایلی که Ignore شده هنوز در Diff دیده می‌شود؟

> فایل از قبل ردیابی شده است. gitignore عموماً فقط روی مسیر ردیابی‌نشده اثر دارد.

**Follow-up questions** #1592 چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟ · #1593 gitattributes چه رفتاری را کنترل می‌کند؟

## 1592. Repository hygiene — How do you learn which rule ignored a path?

چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟

> منبع و الگوی منطبق رو با check-ignore بررسی می‌کنم.

```bash
git check-ignore -v -- .env
```

**Follow-up questions** #1591 چرا فایلی که Ignore شده هنوز در Diff دیده می‌شود؟ · #1593 gitattributes چه رفتاری را کنترل می‌کند؟

## 1593. Repository hygiene — What does gitattributes control?

gitattributes چه رفتاری را کنترل می‌کند؟

> رفتار مسیرها مثل عادی‌سازی پایان خط، تشخیص متن و تنظیمات diff.

**Follow-up questions** #1592 چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟ · #1594 Git LFS چه کاربردی دارد؟

## 1594. Repository hygiene — Why use Git LFS?

Git LFS چه کاربردی دارد؟

> برای فایل باینری بزرگ، اشاره‌گر در Git و محتوای حجیم در فضای جدا نگهداری می‌شه.

**Follow-up questions** #1593 gitattributes چه رفتاری را کنترل می‌کند؟ · #1595 اگر Credential داخل Git Commit شده باشد چه کنیم؟

## 1595. Repository hygiene — What if a credential was committed?

اگر Credential داخل Git Commit شده باشد چه کنیم؟

> ابتدا آن رو لغو یا جایگزین و دامنهٔ دسترسی رو بررسی می‌کنم. پاک کردن فایل به‌تنهایی افشا رو رفع نمی‌کنه.

**Follow-up questions** #1594 Git LFS چه کاربردی دارد؟ · #1593 gitattributes چه رفتاری را کنترل می‌کند؟

## 1596. Pull request workflow — Why keep PRs small?

**Scenario** تیم هشت‌نفره هر روز چند PR دارد و صف بازبینی کند شده است.

چرا PRها را کوچک نگه داریم؟

> هدف روشن‌تر، بازخورد سریع‌تر و دامنهٔ بازگشت محدودتر می‌شه.

**Follow-up questions** #1597 توضیحات Pull Request چه اطلاعاتی داشته باشد؟ · #1598 Merge Queue چه مشکلی را حل می‌کند؟

## 1597. Pull request workflow — What belongs in the PR description?

توضیحات Pull Request چه اطلاعاتی داشته باشد؟

> مسئله، تصمیم، شواهد تست، اثر انتشار و روش بازگشت در تغییر پرریسک.

**Follow-up questions** #1596 چرا PRها را کوچک نگه داریم؟ · #1598 Merge Queue چه مشکلی را حل می‌کند؟

## 1598. Pull request workflow — What does a merge queue solve?

Merge Queue چه مشکلی را حل می‌کند؟

> تغییرات رو با پایه و ورودی‌های جلوتر در صف تست می‌کنه تا نتیجهٔ ادغام هم سالم بماند.

**Follow-up questions** #1599 چه زمانی Squash Merge مناسب است؟ · #1597 توضیحات Pull Request چه اطلاعاتی داشته باشد؟

## 1599. Pull request workflow — When is squash merge suitable?

چه زمانی Squash Merge مناسب است؟

> وقتی کل PR یک تغییر منطقی است و commitهای میانی ارزش تاریخی مستقل ندارند.

**Follow-up questions** #1598 Merge Queue چه مشکلی را حل می‌کند؟ · #1600 چطور گلوگاه‌های Code Review را اندازه بگیریم؟

## 1600. Pull request workflow — How do you measure review bottlenecks?

چطور گلوگاه‌های Code Review را اندازه بگیریم؟

> زمان تا اولین بازخورد، مدت انتظار تصمیم، اندازهٔ تغییر و تعداد دورهای اصلاح رو با هم می‌سنجم.

**Follow-up questions** #1599 چه زمانی Squash Merge مناسب است؟ · #1598 Merge Queue چه مشکلی را حل می‌کند؟

## 1601. How does Git manage changes internally?

معماری داخلی Git چگونه کار می‌کند؟ تفاوت Working Directory، Staging Area
و Repository چیست؟

> Git سه فضای اصلی دارد: Working Directory محل تغییر فایل‌ها، Staging
> Area محل آماده‌سازی تغییرات برای Commit و Repository محل نگهداری
> Objectها و تاریخچه است. با `git add` محتوای فایل به‌صورت Blob ذخیره و
> Index به آن اشاره می‌کند. با `git commit` یک Commit Object ساخته می‌شود
> که به Tree و Commit والد اشاره دارد.

از دید مهندسی، Staging Area امکان ساخت Atomic Commit را فراهم می‌کند و
باعث می‌شود تغییرات مستقل، قابل بررسی و قابل بازگشت باشند.

**Follow-up questions** #1602 Git Objects چیست؟ · #1603 تفاوت HEAD و
Branch چیست؟

**کلیدواژه‌ها** Working Directory، Staging Area، Index، Repository،
Atomic Commit

---

## 1602. What are the four main Git objects?

چهار نوع اصلی Git Object یعنی Blob، Tree، Commit و Tag را توضیح دهید.

> Blob محتوای فایل را نگهداری می‌کند. Tree ساختار دایرکتوری و ارجاع به
> Blobها و Treeهای دیگر را نگهداری می‌کند. Commit به یک Tree، Commitهای
> والد و اطلاعاتی مانند Author و Message اشاره می‌کند. Tag برای نام‌گذاری
> یک نسخه یا Object مشخص استفاده می‌شود. Git مبتنی بر Snapshot است، نه
> ذخیره صرفاً Diff تغییرات؛ البته برای بهینه‌سازی از مکانیزم‌هایی مانند
> Delta Compression استفاده می‌کند.

از دید مهندسی، این ساختار امکان مدیریت نسخه‌ها، استفاده مجدد از داده‌های
یکسان و بازیابی وضعیت پروژه در هر Commit را فراهم می‌کند.

**Follow-up questions** #1603 Lightweight Tag و Annotated Tag چه تفاوتی
دارند؟ · #1604 Git Hash چگونه تولید می‌شود؟

**کلیدواژه‌ها** Blob، Tree، Commit، Tag، Snapshot، Object Database

---

## 1603. What are HEAD and Detached HEAD?

مفهوم HEAD چیست؟ تفاوت HEAD، Branch و Detached HEAD را توضیح دهید.

> HEAD یک Reference است که موقعیت فعلی Checkout را مشخص می‌کند. در حالت
> معمول به Branch فعلی اشاره دارد و Branch نیز به آخرین Commit خود اشاره
> می‌کند. در Detached HEAD مستقیماً روی یک Commit قرار می‌گیریم. اگر در این
> وضعیت Commit جدیدی ایجاد کنیم، Commit ساخته می‌شود اما Branch معمولی
> به‌صورت خودکار به آن اشاره نمی‌کند.

برای جلوگیری از گم شدن Reference هنگام ادامه توسعه، بهتر است یک Branch
جدید ایجاد کنیم:

```bash
git switch -c feature/recovered-work
```

**Follow-up questions** #1604 تفاوت SHA-1 و SHA-256 چیست؟ · #1605 چرا
Rebase شناسه Commitها را تغییر می‌دهد؟

**کلیدواژه‌ها** HEAD، Branch، Detached HEAD، Reference، Checkout

---

## 1604. How does Git identify objects using hashes?

Git چگونه از Hash برای شناسایی Objectها استفاده می‌کند؟ چرا تغییر یک
کاراکتر می‌تواند Hash یک Object را تغییر دهد؟

> Git از Content Addressable Storage استفاده می‌کند؛ یعنی هر Object
> براساس محتوای خود شناسه دریافت می‌کند. در محاسبه Hash، نوع Object،
> اندازه و محتوای آن دخیل هستند. با تغییر محتوا، Hash جدیدی تولید می‌شود.
> Git به‌صورت سنتی از SHA-1 استفاده می‌کند و SHA-256 نیز در Repositoryهای
> جدید پشتیبانی می‌شود.

از دید مهندسی، Hash امکان شناسایی Objectها، بررسی یکپارچگی داده‌ها و
جلوگیری از ذخیره‌سازی تکراری محتوا را فراهم می‌کند.

**Follow-up questions** #1605 Git Merge و Rebase چه تفاوتی دارند؟ ·
#1606 Three-way Merge چگونه کار می‌کند؟

**کلیدواژه‌ها** Hash، SHA-1، SHA-256، Content Addressable Storage،
Integrity

---

## 1605. How do merge and rebase differ?

فرق merge و rebase چیست؟

> Merge دو تاریخچه را به هم می‌رساند و ممکن است یک Commit ادغام بسازد.
> Rebase تغییرات شاخه را روی مبنای تازه دوباره اعمال می‌کند، پس شناسه
> Commitهای بازپخش‌شده عوض می‌شود. برای شاخه شخصی قبل از PR از Rebase
> استفاده می‌کنم. بازنویسی شاخه مشترک نیاز به هماهنگی دارد.

برای مرتب کردن شاخه شخصی قبل از PR می‌توانم Rebase کنم. بازنویسی شاخه‌ای
که دیگران روی آن کار کرده‌اند نیاز به هماهنگی دارد.

**Follow-up questions** #1606 Fast-Forward Merge چیست؟ · #1607 Three-way
Merge چگونه کار می‌کند؟

**کلیدواژه‌ها** Merge، Rebase، History، Fast-Forward، Merge Commit

---

## 1606. How do you resolve merge conflicts?

Git چگونه Merge Conflict را تشخیص می‌دهد و چطور باید آن را حل کرد؟

> Git معمولاً از Three-way Merge استفاده می‌کند و سه نسخه Base، Ours و
> Theirs را بررسی می‌کند. اگر تغییرات دو شاخه ناسازگار باشند و Git نتواند
> نتیجه نهایی را تشخیص دهد، Conflict ایجاد می‌شود. ابتدا فایل‌های دارای
> تعارض را شناسایی می‌کنم، منطق هر دو تغییر را بررسی می‌کنم، نتیجه مناسب
> را پیاده‌سازی می‌کنم و پس از اجرای تست‌ها تغییرات را Stage می‌کنم.

```bash
git diff --name-only --diff-filter=U
git add src/payment.service.ts
git commit
```

از دید Technical Lead، Conflictهای مکرر ممکن است نشانه وابستگی زیاد
ماژول‌ها یا ضعف در تقسیم مسئولیت تیم باشند.

**Follow-up questions** #1607 تفاوت Ours و Theirs چیست؟ · #1608 چگونه
Conflictهای مکرر را کاهش می‌دهیم؟

**کلیدواژه‌ها** Merge Conflict، Three-way Merge، Base، Ours، Theirs

---

## 1607. What are the differences between reset, revert and restore?

تفاوت Reset، Revert و Restore چیست و هرکدام چه کاربردی دارند؟

> Reset برای جابه‌جایی HEAD و تغییر وضعیت Index و Working Directory
> استفاده می‌شود. در Soft فقط HEAD جابه‌جا می‌شود، در Mixed علاوه بر HEAD،
> Index هم بازنشانی می‌شود و در Hard هر سه بخش تغییر می‌کنند. Revert یک
> Commit جدید برای معکوس کردن اثر Commit قبلی می‌سازد. Restore برای
> بازگرداندن محتوای فایل‌ها استفاده می‌شود.

برای اصلاح Commit منتشرشده روی Main معمولاً Revert را انتخاب می‌کنم، چون
تاریخچه مشترک را بازنویسی نمی‌کند.

```bash
git reset --soft HEAD~1
git revert <commit-hash>
git restore src/app.ts
```

**Follow-up questions** #1608 تفاوت Reset Soft و Mixed چیست؟ · #1609 چرا
Revert برای Main امن‌تر است؟

**کلیدواژه‌ها** Reset، Revert، Restore، HEAD، Index، Working Directory

---

## 1608. How can you recover lost commits using reflog?

Git Reflog چیست و چگونه می‌توان Commitهای ازدست‌رفته را بازیابی کرد؟

> Reflog تاریخچه جابه‌جایی Referenceهای محلی را نگهداری می‌کند. برخلاف Git
> Log که Commitهای قابل دسترس از Referenceهای فعلی را نمایش می‌دهد،
> Reflog حرکت‌های قبلی HEAD و Referenceها را نیز ثبت می‌کند. اگر اشتباهاً
> Reset انجام داده باشیم، می‌توانیم شناسه Commit قبلی را پیدا کنیم و یک
> Branch جدید برای بازیابی آن بسازیم.

```bash
git reflog
git branch recovery <commit-hash>
```

Reflog محلی است و جایگزین Backup نیست؛ چون اطلاعات آن ممکن است بعد از
انقضای دوره نگهداری و Garbage Collection از دسترس خارج شوند.

**Follow-up questions** #1609 تفاوت Git Log و Reflog چیست؟ · #1610
Garbage Collection در Git چیست؟

**کلیدواژه‌ها** Reflog، Recovery، Reset، Reference، Garbage Collection

---

## 1609. How do fetch and pull differ?

تفاوت Git Fetch و Pull چیست؟ Remote Tracking Branch چه کاربردی دارد؟

> Local Branch شاخه موجود در Repository محلی است. Remote Tracking Branch
> یک Reference محلی است که آخرین وضعیت شناخته‌شده Branch راه دور را
> نگهداری می‌کند. Fetch اطلاعات جدید را دریافت می‌کند و Remote Tracking
> Branchها را به‌روزرسانی می‌کند، اما Branch فعلی را ادغام نمی‌کند. Pull
> معمولاً ابتدا Fetch و سپس Merge یا Rebase انجام می‌دهد.

در تیم‌های چندنفره، ترجیح می‌دهم ابتدا Fetch انجام دهم و تغییرات Remote را
بررسی کنم تا قبل از ادغام از وضعیت تاریخچه مطلع باشم.

```bash
git fetch origin
git log --oneline --graph --all
```

**Follow-up questions** #1610 تفاوت Origin و Upstream چیست؟ · #1611
تفاوت Pull با Rebase و Pull با Merge چیست؟

**کلیدواژه‌ها** Fetch، Pull، Remote، Remote Tracking Branch، Origin

---

## 1610. What are the risks of force push?

تفاوت `git push --force` و `git push --force-with-lease` چیست و چرا
Force Push خطرناک است؟

> Force Push برای بازنویسی Reference راه دور استفاده می‌شود و ممکن است
> Commitهای جدیدی را که دیگران Push کرده‌اند از تاریخچه Branch حذف کند.
> Force With Lease قبل از بازنویسی بررسی می‌کند که Reference راه دور هنوز
> با مقدار مورد انتظار مطابقت داشته باشد. در تیم چندنفره برای جلوگیری از
> حذف تغییرات دیگران، Force With Lease را به Force Push ترجیح می‌دهم.

```bash
git push --force-with-lease
```

از دید Technical Lead، روی Main و Release Branch باید Branch Protection
فعال باشد، دسترسی مستقیم Push محدود شود و تغییرات از طریق PR انجام شوند.

**Follow-up questions** #1611 تفاوت Force With Lease و Force چیست؟ ·
#1612 Branch Protection چه مشکلاتی را حل می‌کند؟

**کلیدواژه‌ها** Force Push، Force With Lease، Branch Protection، Remote
History

---

برای مطالعهٔ بیشتر · [Git](https://git-scm.com/docs) · [Rebase](https://git-scm.com/docs/git-rebase)

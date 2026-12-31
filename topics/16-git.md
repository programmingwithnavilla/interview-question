# Git and Version Control

## 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

> merge دو تاریخچه را به هم می‌رساند و ممکن است یک commit ادغام بسازد. rebase تغییرات شاخه را روی مبنای تازه دوباره اعمال می‌کند، پس شناسهٔ commitها عوض می‌شود. برای شاخهٔ شخصی قبل از PR از rebase استفاده می‌کنم. بازنویسی شاخهٔ مشترک نیاز به هماهنگی دارد.

برای مرتب کردن شاخهٔ شخصی قبل از PR می‌توانم rebase کنم. بازنویسی شاخه‌ای که دیگران روی آن کار کرده‌اند نیاز به هماهنگی دارد.

**کلیدواژه‌ها** گیت ادغام تاریخچه conflict حل تعارض

## 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

> اگر تغییر اشتباه روی main منتشر شده باشد معمولاً revert می‌کنم تا یک commit معکوس در تاریخچه بماند. reset می‌تواند نوک شاخه و بسته به حالت، index و فایل‌های کاری را جابه‌جا کند. restore برای برگرداندن محتوای مسیرهای مشخص است.

برای خطای منتشرشده روی main معمولاً revert می‌کنم. soft تغییرها را staged نگه می‌دارد، mixed آن‌ها را از stage خارج می‌کند و hard می‌تواند تغییرات محلی را از بین ببرد.

**کلیدواژه‌ها** soft mixed hard undo rollback برگشت تغییرات

## 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

> اگر می‌دانم کدام commit باگ را رفع کرده و فقط همان اصلاح را روی شاخهٔ پشتیبانی می‌خواهم، cherry-pick می‌کنم. اگر اصلاً نمی‌دانم کدام تغییر مشکل را ساخته، با bisect بین نسخهٔ سالم و خراب جست‌وجوی دودویی انجام می‌دهم.

برای بردن یک اصلاح مستقل به نسخهٔ پشتیبانی‌شده cherry-pick مناسب است. برای یافتن افت کارایی بین ۱۰۲۴ تغییر با تست پایدار حدود ۱۰ تقسیم لازم است.

**کلیدواژه‌ها** hotfix regression پیدا کردن باگ کامیت

## 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

> برای چند انتشار در روز شاخه‌های کوتاه، PR کوچک و CI اجباری می‌گذارم تا main همیشه قابل انتشار بماند. قابلیت ناقص را پشت feature flag نگه می‌دارم. اگر چند نسخهٔ منتشرشده باید جدا پشتیبانی شوند، شاخهٔ release هم لازم می‌شود.

برای محصولی با چند نسخهٔ پشتیبانی‌شده، شاخهٔ release جدا هم ارزش دارد. عمر flag، زمان بازبینی، نرخ شکست انتشار و زمان بازیابی را می‌سنجم.

**کلیدواژه‌ها** branching trunk based gitflow feature flag code review تیم لید

## 1505. Git data model — What is the working tree?

**Scenario** سه فایل تغییر کرده‌اند ولی فقط اصلاح کوچک یکی از آن‌ها باید وارد commit شود.

Working Tree در Git چیست؟

> فایل‌های قابل ویرایش نسخهٔ فعلی روی دیسک‌اند و ممکن است با آخرین commit فرق داشته باشند.

## 1506. Git data model — What is the index?

Index یا Staging Area در Git چیست؟

> تصویر آمادهٔ commit بعدی است و می‌تواند فقط بخشی از تغییرات محلی را نگه دارد.

## 1507. Git data model — What does HEAD point to?

HEAD به چه چیزی اشاره می‌کند؟

> معمولاً به شاخهٔ جاری و از آن به commit فعلی، یا در حالت detached مستقیم به commit اشاره می‌کند.

## 1508. Git data model — Does a commit store a patch?

آیا یک Commit فقط Patch را ذخیره می‌کند؟

> مدل منطقی commit تصویری از درخت فایل‌ها با والد و metadata است. diff از مقایسه به دست می‌آید.

## 1509. Git data model — What is a branch internally?

Branch در داخل Git چیست؟

> مرجع قابل جابه‌جایی به یک commit است که با ثبت عادی روی همان شاخه جلو می‌رود.

## 1510. Git data model — Why does changing the parent change commit identity?

چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟

> والد جزو اطلاعات commit است. بازسازی روی پایهٔ تازه حتی با محتوای برابر شناسهٔ دیگری می‌دهد.

## 1511. Staging — How do you stage only part of a file?

**Scenario** یک فایل هم اصلاح باگ و هم تغییر قالب‌بندی نامرتبط دارد.

چطور فقط بخشی از تغییرات فایل را Stage کنیم؟

> با انتخاب قطعه‌های مرتبط در حالت تعاملی تغییرات یک هدف را جدا می‌کنم.

```bash
git add -p -- src/orders.ts
```

## 1512. Staging — What does plain git diff show?

دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟

> تفاوت فایل کاری با index را برای تغییرات هنوز آماده‌نشده نشان می‌دهد.

```bash
git diff
```

## 1513. Staging — How do you inspect the next commit?

چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

> محتوای staged را با نسخهٔ فعلی HEAD مقایسه می‌کنم.

```bash
git diff --cached
```

## 1514. Staging — Why can a file be staged and unstaged simultaneously?

چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟

> پس از آماده‌سازی دوباره ویرایش شده و index نسخهٔ میانی را دارد.

## 1515. Staging — How do you unstage without losing edits?

چطور بدون از دست دادن ویرایش‌ها یک فایل را Unstage کنیم؟

> فقط index مسیر را با HEAD هماهنگ می‌کنم. محتوای فایل کاری باقی می‌ماند.

```bash
git restore --staged -- src/orders.ts
```

## 1516. Commit quality — What makes a commit atomic?

**Scenario** یک PR شامل تغییر schema، تغییر نام و رفع خطای پرداخت است.

چه چیزی باعث Atomic بودن یک Commit می‌شود؟

> یک هدف قابل فهم، قابل بررسی و تا حد امکان مستقل برای بازگردانی دارد.

## 1517. Commit quality — Why separate formatting from logic?

چرا Formatting را از تغییر منطق جدا Commit کنیم؟

> تغییر ظاهری diff رفتاری را پنهان و بازبینی و ریشه‌یابی را دشوار می‌کند.

## 1518. Commit quality — What belongs in a commit message?

Commit Message چه اطلاعاتی داشته باشد؟

> خلاصهٔ هدف و در صورت لزوم دلیل، محدودیت و اثر تغییر را می‌نویسم.

## 1519. Commit quality — When is amend appropriate?

چه زمانی amend کردن Commit مناسب است؟

> برای اصلاح آخرین commit شخصی پیش از اشتراک تاریخچه. شناسه عوض می‌شود.

## 1520. Commit quality — Why avoid committing generated noise?

چرا فایل‌های تولید‌شده نامرتبط را Commit نکنیم؟

> تغییر غیرضروری تعارض و حجم بازبینی را زیاد می‌کند. artifact لازم طبق قرارداد پروژه نگه داشته می‌شود.

## 1521. Remote tracking — What does fetch update?

**Scenario** همکار روی main تغییر داده ولی در شاخهٔ محلی هنوز دیده نمی‌شود.

دستور git fetch چه چیزی را به‌روز می‌کند؟

> اشیا و مرجع‌های ردیابی remote را دریافت می‌کند و معمولاً شاخهٔ کاری را ادغام نمی‌کند.

```bash
git fetch origin
```

## 1522. Remote tracking — What does pull do?

git pull چه کاری انجام می‌دهد؟

> ابتدا دریافت و سپس بر اساس گزینه‌ها merge یا rebase یا فقط حرکت مستقیم انجام می‌دهد.

**Example** برای شاخه‌ای که نباید خودکار merge شود از pull با سیاست ff-only استفاده می‌کنم. اگر شاخه‌ها واگرا باشند ابتدا commitهای دو سمت را می‌بینم.

## 1523. Remote tracking — What is origin/main?

origin/main چیست؟

> نمای محلی از وضعیت main در مبدأ طبق آخرین همگام‌سازی است، نه پرس‌وجوی لحظه‌ای سرور.

## 1524. Remote tracking — What is an upstream branch?

Upstream Branch یعنی چه؟

> مرجع پیش‌فرض مقایسه و دریافت شاخهٔ محلی است. وضعیت آن را در branch می‌بینم.

```bash
git branch -vv
```

## 1525. Remote tracking — How do you see local-only commits?

چطور Commitهایی را که فقط روی شاخه محلی‌اند ببینیم؟

> commitهای قابل دسترسی از HEAD و غایب در مبنا را فهرست می‌کنم.

```bash
git log --oneline origin/main..HEAD
```

## 1526. Branching — Why branch from the release point?

**Scenario** اصلاح اضطراری باید از نسخهٔ پایدار ساخته شود و توسعهٔ قابلیت هم ادامه یابد.

چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟

> تا تغییرات آزمایشی و منتشرنشدهٔ main وارد اصلاح نسخهٔ پایدار نشوند.

## 1527. Branching — How do you create and switch to a branch?

چطور یک Branch بسازیم و به آن برویم؟

> با switch و گزینهٔ ساخت، شاخهٔ تازه را از نقطهٔ شروع مشخص می‌سازم.

```bash
git switch -c fix/order-timeout v2.1.0
```

## 1528. Branching — What is detached HEAD?

Detached HEAD چیست؟

> تاریخچه را بدون اشاره به شاخهٔ محلی فعال می‌بینم. برای حفظ کار تازه شاخه‌ای روی آن می‌سازم.

## 1529. Branching — Why can switching branches fail?

چرا Switch کردن Branch ممکن است شکست بخورد؟

> اگر تغییر محلی در خطر بازنویسی باشد Git مانع تعویض می‌شود. ابتدا کار را حفظ می‌کنم.

## 1530. Branching — Do branches duplicate the whole repository?

آیا ساخت Branch کل Repository را کپی می‌کند؟

> نه. commitها و محتوای مشترک استفادهٔ مجدد می‌شوند و شاخه فقط یک مرجع سبک است.

## 1531. Merge behavior — What is a fast-forward?

**Scenario** دو شاخه از commit مشترک جدا شده‌اند و هر دو بعداً تغییر کرده‌اند.

Fast-Forward Merge چیست؟

> اگر مقصد نیای مستقیم نوک شاخهٔ ورودی باشد تنها مرجع جلو می‌رود.

**Example** اگر main روی A و feature در امتداد آن روی C باشد حرکت مستقیم ممکن است. اگر main هم از A به D رفته باشد، ff-only متوقف می‌شود.

## 1532. Merge behavior — What is a three-way merge?

Three-way Merge چگونه کار می‌کند؟

> نسخهٔ پایهٔ مشترک و دو انتهای تاریخچه را برای ترکیب تغییرات مقایسه می‌کند.

## 1533. Merge behavior — Why use no-ff?

گزینه no-ff چه کاربردی دارد؟

> با no-ff حتی وقتی حرکت مستقیم ممکن است، یک commit برای ادغام ایجاد می‌شود. بعداً از روی تاریخچه می‌توانم ببینم این قابلیت کجا وارد main شده است.

## 1534. Merge behavior — What does ff-only protect?

گزینه ff-only از چه چیزی جلوگیری می‌کند؟

> در صورت واگرایی، به‌جای ادغام خودکار متوقف می‌شود.

## 1535. Merge behavior — How do you find the common ancestor?

چطور جد مشترک دو Branch را پیدا کنیم؟

> با merge-base مبنای مشترک مناسب را پیدا می‌کنم.

```bash
git merge-base main HEAD
```

## 1536. Merge conflicts — How do you list unresolved paths?

**Scenario** دو توسعه‌دهنده شرط تخفیف یک تابع را تغییر داده‌اند و Git ادامه نمی‌دهد.

چطور فایل‌های دارای Merge Conflict حل‌نشده را پیدا کنیم؟

> وضعیت index را برای مسیرهای دارای تعارض می‌خوانم.

```bash
git diff --name-only --diff-filter=U
```

## 1537. Merge conflicts — Why avoid accepting one side blindly?

چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟

> تغییر معتبر سمت دیگر ممکن است حذف شود. قصد هر دو و رفتار نهایی را با تست می‌سنجم.

## 1538. Merge conflicts — How do you finish a merge after resolution?

بعد از حل Conflict چطور Merge را کامل کنیم؟

> فایل حل‌شده را بازبینی و stage می‌کنم، تست‌ها را اجرا و ادغام را ادامه می‌دهم.

## 1539. Merge conflicts — Can a clean merge be logically wrong?

آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟

> بله. تغییر قرارداد و مصرف‌کننده در دو فایل جدا می‌تواند بدون تعارض متنی ناسازگار شود.

## 1540. Merge conflicts — How do you abandon an unfinished merge?

چطور Merge نیمه‌تمام را لغو کنیم؟

> پس از حفاظت از تغییرات محلی از سازوکار abort همان merge استفاده می‌کنم. شروع با درخت پاک امن‌تر است.

## 1541. Interactive rebase — What does pick do?

**Scenario** پیش از PR سه commit شخصی شامل تغییر اصلی، رفع تایپ و بهبود نام‌گذاری دارید.

دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟

> commit را با تغییر خودش در ترتیب مشخص دوباره اعمال می‌کند.

## 1542. Interactive rebase — What does reword change?

reword چه چیزی را در Commit تغییر می‌دهد؟

> برای ویرایش متن commit توقف می‌کند و محتوای تغییر را نگه می‌دارد.

## 1543. Interactive rebase — Squash or fixup?

تفاوت squash و fixup چیست؟

> هر دو با commit قبلی ترکیب می‌کنند. squash پیام‌ها را برای ویرایش می‌آورد و fixup عادی پیام اضافه را کنار می‌گذارد.

## 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

> روی commit موردنظر توقف می‌دهد تا محتوا یا تقسیم‌بندی را اصلاح کنم.

**Example** اگر اصلاح باگ و تغییر نام در یک commit شخصی مخلوط‌اند، روی آن توقف می‌کنم، هر تغییر را مستقل آماده و تست و سپس بازپخش را ادامه می‌دهم.

## 1545. Interactive rebase — Why reorder carefully?

چرا هنگام تغییر ترتیب Commitها دقت کنیم؟

> تغییری که زودتر از پیش‌نیازش اعمال شود ممکن است تعارض یا commit غیرقابل ساخت بسازد.

## 1546. Rebase conflicts — Why can the same file conflict repeatedly?

**Scenario** شاخهٔ شخصی روی main بازپخش می‌شود و commit دوم تعارض دارد.

چرا یک فایل ممکن است چندین بار در Rebase Conflict ایجاد کند؟

> هر commit جداگانه روی پایهٔ تازه اعمال می‌شود و ممکن است همان ناحیه دوباره تغییر کند.

## 1547. Rebase conflicts — What does rebase continue need?

برای اجرای rebase continue چه کاری لازم است؟

> پس از حل، فایل‌های مربوط را stage و سپس ادامهٔ بازپخش را درخواست می‌کنم.

## 1548. Rebase conflicts — What does rebase skip mean?

rebase skip چه معنی دارد؟

> تغییر commit جاری از بازپخش حذف می‌شود. فقط پس از اثبات غیرضروری بودن آن مناسب است.

## 1549. Rebase conflicts — How do ours and theirs differ during rebase?

ours و theirs در زمان Rebase چه تفاوتی دارند؟

> در بازپخش معمول، ours تاریخچهٔ ساخته‌شده روی پایهٔ جدید و theirs تغییر commit در حال اعمال است.

## 1550. Rebase conflicts — Why check the final series?

چرا سری Commitهای نهایی Rebase را بررسی کنیم؟

> حل تعارض می‌تواند اثر یکی از تغییرات را عوض کند. با range-diff و تست نتیجه را می‌سنجم.

## 1551. Safe collaboration — What is a non-fast-forward rejection?

**Scenario** همکار هم در شاخهٔ feature تغییر ثبت کرده و push محلی با واگرایی رد شده است.

خطای Non-Fast-Forward هنگام Push چیست؟

> نوک remote در تاریخچهٔ جدید محلی وجود ندارد و حرکت مستقیم می‌تواند کار منتشرشده را کنار بزند.

## 1552. Safe collaboration — What should you inspect before retrying?

قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟

> پس از fetch تفاوت هر دو سمت، مالک شاخه و سیاست تیم را بررسی می‌کنم.

## 1553. Safe collaboration — What does force-with-lease check?

force-with-lease چه چیزی را بررسی می‌کند؟

> تغییر اجباری را به تطابق نوک remote با مقدار مورد انتظار مشروط می‌کند.

## 1554. Safe collaboration — Why is an explicit expected revision stronger?

چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟

> fetch پس‌زمینه می‌تواند مرجع محلی را جلو ببرد. نسخهٔ صریح به نقطهٔ بررسی‌شده متکی است.

**Example** اگر آخرین نوک بازبینی‌شده A بوده و همکار B را افزوده، انتظار صریح A باید عملیات را رد کند. پیش از هر تصمیم تازه B را بررسی می‌کنم.

## 1555. Safe collaboration — Why protect main?

چرا Branch اصلی main را محافظت می‌کنیم؟

> وقتی main مستقیم به انتشار وصل است، تغییرش باید از مسیر بازبینی و تست بگذرد. حفاظت شاخه همچنین جلوی بازنویسی ناخواستهٔ تاریخچهٔ تیم را می‌گیرد.

## 1556. Release rollback — Why prefer revert on shared history?

**Scenario** پس از ادغام PR خطا در تولید دیده شده و commitهای دیگری هم روی main هستند.

چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

> یک تغییر معکوس قابل بازبینی اضافه می‌کند و commitهای بعدی را بازنویسی نمی‌کند.

## 1557. Release rollback — How do you revert a merge conceptually?

چطور اثر یک Merge Commit را با revert برگردانیم؟

> والد مبنای درست را از تاریخچه تشخیص و اثر ادغام نسبت به آن را معکوس می‌کنم.

**Example** اگر والد اول همان main قبل از ادغام باشد، اثر merge را نسبت به والد اول محاسبه می‌کنم. شمارهٔ والد را از تاریخچه تأیید می‌کنم و نتیجه را روی شاخهٔ بازبینی تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

## 1558. Release rollback — Why can remerging a reverted branch surprise you?

چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

> commitهای اصلی هنوز در تاریخچهٔ ادغام‌شده‌اند. برای بازگرداندن اثر باید اصلاح تازه یا برگشت revert بررسی شود.

## 1559. Release rollback — Can Git rollback undo a database migration?

آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟

> نه. rollback داده و schema به برنامهٔ سازگاری، اصلاح یا بازیابی مجزا نیاز دارد.

## 1560. Release rollback — Rollback or roll forward?

چه زمانی Rollback و چه زمانی Roll Forward کنیم؟

> با توجه به زمان بازیابی، سازگاری نسخهٔ قبلی با داده و ریسک اصلاح فوری تصمیم می‌گیرم.

## 1561. Recovery — What is the reflog?

**Scenario** پس از rebase نوک پیشین شاخهٔ محلی دیگر در log عادی نیست.

Reflog چیست؟

> تاریخچهٔ محلی حرکت مرجع‌ها و HEAD را ثبت می‌کند و برای یافتن نوک قبلی مفید است.

**Example** ابتدا زمان حرکت مرجع را در reflog پیدا می‌کنم و پس از بررسی commit، شاخه‌ای جدا برای حفظ آن می‌سازم تا به شاخهٔ فعلی دست نزنم.

```bash
git reflog --date=iso
```

## 1562. Recovery — How do you inspect a previous tip safely?

چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

> ابتدا تغییر و محتوای شناسهٔ موردنظر را بدون حرکت شاخه بررسی می‌کنم.

```bash
git show --stat 'HEAD@{1}'
```

## 1563. Recovery — How do you preserve a recovered commit?

چطور Commit بازیابی‌شده را حفظ کنیم؟

> پس از تأیید شناسه، شاخهٔ تازه‌ای روی آن می‌سازم تا دسترسی پایدار بماند.

## 1564. Recovery — Why is reflog not a backup?

چرا Reflog جای Backup را نمی‌گیرد؟

> محلی و دارای سیاست انقضاست و تغییر هرگز ثبت‌نشده را لزوماً ندارد.

## 1565. Recovery — What does ORIG_HEAD help with?

ORIG_HEAD چه کمکی به بازیابی می‌کند؟

> برخی عملیات نوک قبلی را در آن نگه می‌دارند. قبل از استفاده باید بررسی شود چون ممکن است تغییر کرده باشد.

## 1566. Stash — What does stash save by default?

**Scenario** هنگام تغییر نیمه‌تمام، یک اصلاح اضطراری لازم شده است.

git stash به‌طور پیش‌فرض چه چیزی را ذخیره می‌کند؟

> تغییر فایل‌های ردیابی‌شده در index و درخت کاری را نگه می‌دارد. فایل untracked به‌طور عادی شامل نیست.

## 1567. Stash — How do you include untracked work?

چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟

> پس از بررسی فایل‌ها گزینهٔ include-untracked را انتخاب می‌کنم و دادهٔ حساس را وارد تاریخچه نمی‌کنم.

## 1568. Stash — Stash apply or pop?

تفاوت stash apply و stash pop چیست؟

> apply ورودی ذخیره‌شده را نگه می‌دارد و pop در صورت موفقیت آن را حذف می‌کند.

## 1569. Stash — How do you inspect a stash before use?

چطور محتوای Stash را قبل از اعمال بررسی کنیم؟

> فهرست و diff ورودی انتخابی را پیش از اعمال می‌بینم.

```bash
git stash list
git stash show -p 'stash@{0}'
```

## 1570. Stash — Why might stash application conflict?

چرا اعمال Stash ممکن است Conflict ایجاد کند؟

> زمینهٔ فایل مقصد از زمان ذخیره تغییر کرده است. تغییر ذخیره‌شده را با پایهٔ فعلی دستی تطبیق می‌دهم.

## 1571. Worktrees — What is a linked worktree?

**Scenario** باید هم‌زمان نسخهٔ قدیمی را اشکال‌زدایی و توسعهٔ شاخهٔ فعلی را حفظ کنید.

Linked Worktree در Git چیست؟

> درخت کاری مستقل با HEAD و index جدا که مخزن اشیا و بیشتر مرجع‌ها را شریک است.

## 1572. Worktrees — Why use it instead of stash?

چرا به‌جای Stash از Worktree استفاده کنیم؟

> دو نسخه هم‌زمان قابل اجرا و مقایسه‌اند و تغییر جاری لازم نیست کنار گذاشته شود.

## 1573. Worktrees — Can two worktrees use the same checked-out branch?

آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

> به‌طور معمول Git برای جلوگیری از تداخل اجازه نمی‌دهد. شاخهٔ دیگر یا detached مناسب است.

## 1574. Worktrees — How do you inspect active worktrees?

چطور Worktreeهای فعال را فهرست کنیم؟

> مسیرها و شناسهٔ checkout هرکدام را با فهرست رسمی می‌خوانم.

```bash
git worktree list
```

## 1575. Worktrees — What else must be isolated?

در اجرای دو Worktree چه منابع دیگری را باید جدا کنیم؟

> پورت اجرا، فایل محیط، خروجی build و دادهٔ تست تا دو اجرا در هم دخالت نکنند.

## 1576. History investigation — When does blame help?

**Scenario** باید بدانیم چه تغییری شرط فعال بودن تخفیف را عوض کرده است.

چه زمانی git blame مفید است؟

> آخرین commit مرتبط با هر خط را می‌دهد. برای فهم دلیل، diff و توضیح تغییر را هم می‌خوانم.

## 1577. History investigation — How do you follow file renames?

چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟

> برای سابقهٔ یک مسیر با تشخیص تغییر نام از log همراه follow استفاده می‌کنم.

```bash
git log --follow -- src/pricing.ts
```

## 1578. History investigation — How do you find a changed string count?

چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

> جست‌وجوی pickaxe با گزینهٔ S تغییر تعداد رخداد رشته را پیدا می‌کند.

```bash
git log -S 'isEligible' -- src
```

## 1579. History investigation — What does log with G search?

گزینه G در git log چه چیزی را جست‌وجو می‌کند؟

> خطوط اضافه یا حذف‌شدهٔ diff منطبق با الگوی مشخص را می‌یابد.

## 1580. History investigation — How do you inspect first-parent history?

چطور تاریخچه First Parent را بررسی کنیم؟

> مسیر اصلی ادغام‌ها را برای دیدن تحویل قابلیت‌ها مرور می‌کنم.

```bash
git log --first-parent --oneline
```

## 1581. Bisect — What makes bisect efficient?

**Scenario** افت کارایی بین دو نسخهٔ مشخص ایجاد شده و تست اندازه‌گیری قابل اجراست.

چرا git bisect سریع است؟

> هر گام بخش بزرگی از commitهای نامزد را با یک آزمایش کنار می‌گذارد.

## 1582. Bisect — What do good and bad mean?

good و bad در Bisect چه معنی دارند؟

> نسخهٔ شاهد سالم و نسخه‌ای که خطا را به شکل قابل تکرار نشان می‌دهد.

## 1583. Bisect — What if a midpoint cannot build?

اگر Commit میانی Build نشود چه کنیم؟

> آن commit را با skip کنار می‌گذارم. نتیجه ممکن است به چند نامزد محدود شود.

## 1584. Bisect — Why can a flaky test mislead bisect?

چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟

> تشخیص اشتباه می‌تواند کل نیمهٔ حاوی علت واقعی را کنار بگذارد.

## 1585. Bisect — How do you confirm the culprit?

چطور تأیید کنیم Commit پیدا‌شده واقعاً علت باگ است؟

> آزمون را روی commit مشکوک و والدش در محیط یکسان تکرار و تفاوت مربوط را بررسی می‌کنم.

## 1586. Tags and versions — Lightweight or annotated tag?

**Scenario** نسخهٔ ۲٫۴٫۱ باید بعداً دقیقاً با همان کد و artifact قابل شناسایی باشد.

تفاوت Lightweight Tag و Annotated Tag چیست؟

> تگ lightweight یک نام برای اشاره به نسخه است. تگ annotated پیام، هویت ثبت‌کننده و زمان خودش را دارد و می‌توان آن را امضا کرد. برای نسخهٔ رسمی معمولاً annotated را ترجیح می‌دهم.

## 1587. Tags and versions — Why avoid moving published tags?

چرا Tag منتشرشده را جابه‌جا نکنیم؟

> یک نام نسخه نباید برای دریافت‌کنندگان مختلف به محتوای متفاوت اشاره کند.

## 1588. Tags and versions — What does semantic versioning communicate?

Semantic Versioning چه چیزی را بیان می‌کند؟

> در API پایدار، تغییر ناسازگار major، قابلیت سازگار minor و اصلاح سازگار patch است.

## 1589. Tags and versions — How do you trace an image to a release?

چطور Docker Image را به Release مشخص مرتبط کنیم؟

> شناسهٔ commit، tag و digest تصویر را در metadata انتشار و گزارش استقرار مرتبط می‌کنم.

## 1590. Tags and versions — Why keep a changelog?

چرا Changelog نگه داریم؟

> تغییر قابل مشاهده، ناسازگاری و گام مهاجرت را فراتر از فهرست commitها بیان می‌کند.

## 1591. Repository hygiene — Why can an ignored file still appear in a diff?

**Scenario** فایل‌های محلی محیط و خروجی build نباید همراه کد منتشر شوند.

چرا فایلی که Ignore شده هنوز در Diff دیده می‌شود؟

> فایل از قبل ردیابی شده است. gitignore عموماً فقط روی مسیر ردیابی‌نشده اثر دارد.

## 1592. Repository hygiene — How do you learn which rule ignored a path?

چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟

> منبع و الگوی منطبق را با check-ignore بررسی می‌کنم.

```bash
git check-ignore -v -- .env
```

## 1593. Repository hygiene — What does gitattributes control?

gitattributes چه رفتاری را کنترل می‌کند؟

> رفتار مسیرها مثل عادی‌سازی پایان خط، تشخیص متن و تنظیمات diff.

## 1594. Repository hygiene — Why use Git LFS?

Git LFS چه کاربردی دارد؟

> برای فایل باینری بزرگ، اشاره‌گر در Git و محتوای حجیم در فضای جدا نگهداری می‌شود.

## 1595. Repository hygiene — What if a credential was committed?

اگر Credential داخل Git Commit شده باشد چه کنیم؟

> ابتدا آن را لغو یا جایگزین و دامنهٔ دسترسی را بررسی می‌کنم. پاک کردن فایل به‌تنهایی افشا را رفع نمی‌کند.

## 1596. Pull request workflow — Why keep PRs small?

**Scenario** تیم هشت‌نفره هر روز چند PR دارد و صف بازبینی کند شده است.

چرا PRها را کوچک نگه داریم؟

> هدف روشن‌تر، بازخورد سریع‌تر و دامنهٔ بازگشت محدودتر می‌شود.

## 1597. Pull request workflow — What belongs in the PR description?

توضیحات Pull Request چه اطلاعاتی داشته باشد؟

> مسئله، تصمیم، شواهد تست، اثر انتشار و روش بازگشت در تغییر پرریسک.

## 1598. Pull request workflow — What does a merge queue solve?

Merge Queue چه مشکلی را حل می‌کند؟

> تغییرات را با پایه و ورودی‌های جلوتر در صف تست می‌کند تا نتیجهٔ ادغام هم سالم بماند.

## 1599. Pull request workflow — When is squash merge suitable?

چه زمانی Squash Merge مناسب است؟

> وقتی کل PR یک تغییر منطقی است و commitهای میانی ارزش تاریخی مستقل ندارند.

## 1600. Pull request workflow — How do you measure review bottlenecks?

چطور گلوگاه‌های Code Review را اندازه بگیریم؟

> زمان تا اولین بازخورد، مدت انتظار تصمیم، اندازهٔ تغییر و تعداد دورهای اصلاح را با هم می‌سنجم.

---

برای مطالعهٔ بیشتر · [Git](https://git-scm.com/docs) · [Rebase](https://git-scm.com/docs/git-rebase)

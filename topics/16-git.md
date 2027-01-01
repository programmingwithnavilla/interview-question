# Git and Version Control

## 148. How do merge and rebase differ?

فرق merge و rebase چیست؟

> Merge تاریخچه دو Branch رو با حفظ Commitهای موجود ترکیب می‌کنه و در صورت نیاز Merge Commit می‌سازه. Rebase Commitهای Branch رو مجدداً روی Base جدید اعمال می‌کنه و Hash اون‌ها می‌تونه تغییر کنه. برای Branch شخصی مرتب‌سازی با Rebase و برای History مشترک طبق سیاست تیم Merge رو انتخاب می‌کنم.

**Example** قبل PR شاخه feature رو روی origin/main Rebase می‌کنم تا Conflictها حل بشن. روی Branch مشترک بدون هماهنگی History Rewrite انجام نمی‌دم.

**Follow-up** Fast-forward، Merge Commit، Conflict و force-with-lease.

**کلیدواژه‌ها** گیت ادغام تاریخچه conflict حل تعارض

## 149. How do reset, revert and restore differ?

فرق reset و revert و restore چیست؟

> Reset موقعیت Branch/HEAD و بر اساس Mode، Index و Working Tree رو تغییر می‌ده. Revert اثر Commit قبلی رو با Commit جدید معکوس می‌کنه. Restore مسیر فایل یا Index رو به نسخه مشخص برمی‌گردونه. برای تغییر منتشرشده Revert و برای اصلاح Commit محلی Reset مناسب‌تره.

**Example** برای حذف اثر Release خراب از git revert <hash> استفاده می‌کنم. برای Unstage فایل بدون حذف Editها از git restore --staged <file> استفاده می‌کنم.

**Follow-up** Soft/Mixed/Hard، reflog، revert merge و path-specific reset.

**کلیدواژه‌ها** soft mixed hard undo rollback برگشت تغییرات

## 150. When should you use cherry-pick or bisect?

چه موقع cherry-pick و چه موقع bisect؟

> Cherry-pick تغییرات Commit انتخابی رو روی Branch فعلی اعمال می‌کنه و Commit جدید می‌سازه. Bisect با جستجوی دودویی بین Commit سالم و خراب منشأ Regression رو پیدا می‌کنه. هر دو با تست قابل تکرار و Context نسخه بهتر نتیجه می‌دن.

**Example** Fix امنیتی main رو روی release/2.x backport می‌کنم. اگر Latency API بعد یکی از ۳۰ Commit بالا رفته، Bisect رو با Benchmark پایدار اجرا می‌کنم.

**Follow-up** -x، git bisect run، good/bad، Conflict.

**کلیدواژه‌ها** hotfix regression پیدا کردن باگ کامیت

## 151. Which branching strategy supports multiple releases per day?

برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟

> برای چند Release در روز Trunk-based Development با Branchهای کوتاه مدت، PR کوچک، CI اجباری و Feature Flag انتخاب مناسبیه. Main باید قابل Release باشه و Deploy با Tag یا Image Digest قابل Trace بمونه. برای چند نسخه تحت پشتیبانی می‌تونیم Release Branch محدود داشته باشیم.

**Example** تیم Orders و Payment هر روز Merge می‌کنن و قابلیت ناقص پشت Flag هست. Hotfix نسخه قبلی با Backport و تست مستقل منتشر می‌شه.

**Follow-up** GitFlow، Protected Branch، Merge Queue، Release Strategy.

**کلیدواژه‌ها** branching trunk based gitflow feature flag code review تیم لید

## 1505. Git data model — What is the working tree?

Working Tree در Git چیست؟

> Working Tree همون فایل‌های Checkoutشده و تغییرات فعلی Developer هست. می‌تونه شامل تغییرات Tracked و فایل‌های جدید Untracked باشه. Git وضعیتش رو مقابل Index می‌سنجه. Working tree فایل‌های قابل مشاهده و ویرایش در دایرکتوری checkout است. تغییر این فایل‌ها تا زمان stage و commit در snapshot جدید ثبت نمی‌شود.

**Example** git status وضعیت Working Tree، Index و Branch فعلی رو نشون می‌ده. قبل از Commit فایل‌های لازم رو Stage می‌کنم.

**Follow-up** Index، HEAD، Untracked files و git status.

## 1506. Git data model — What is the index?

Index یا Staging Area در Git چیست؟

> Index یا Staging Area Snapshot پیشنهادی Commit بعدیه. با git add محتوای انتخاب‌شده ثبت می‌شه و Commit از Index ساخته می‌شه. Index یا staging area snapshot پیشنهادی برای commit بعدی را نگه می‌دارد. می‌تواند با HEAD و working tree متفاوت باشد.

**Example** اگر Service و Test تغییر کردن اما Config محلی هم دست خورده، فقط Service و Test رو Stage می‌کنم.

**Follow-up** git add، git diff --cached، Git Object Database.

## 1507. Git data model — What does HEAD point to?

HEAD به چه چیزی اشاره می‌کند؟

> HEAD در حالت معمول Symbolic Ref به Branch فعلیه و Branch به Commit Tip اشاره می‌کنه. در Detached HEAD مستقیماً Commit مشخص رو نگه می‌داره. HEAD معمولاً symbolic ref به branch فعلی است و آن branch به commit اشاره می‌کند. در detached HEAD مستقیماً به commit اشاره می‌شود.

**Example** git symbolic-ref HEAD در حالت معمول Ref Branch رو می‌ده و git rev-parse HEAD شناسه Commit رو.

**Follow-up** Detached HEAD، ref، Branch Tip و Reflog.

## 1508. Git data model — Does a commit store a patch?

آیا یک Commit فقط Patch را ذخیره می‌کند؟

> Commit به Tree مربوط به Snapshot کامل پروژه اشاره می‌کنه و Parentها و Metadata رو نگه می‌داره. Git می‌تونه در Storage داخلی Delta Compression داشته باشه ولی مدل Commit بر پایه Snapshot هست. Commit به tree snapshot و parentها و metadata اشاره دارد. Git در سطح ذخیره‌سازی می‌تواند objectها را delta-compress کند.

**Example** git show تغییرات محاسبه‌شده نسبت به Parent رو نمایش می‌ده، درحالی‌که git ls-tree HEAD Snapshot رو معرفی می‌کنه.

**Follow-up** Blob، Tree، Parent و Packfile.

## 1509. Git data model — What is a branch internally?

Branch در داخل Git چیست؟

> Branch یک Reference قابل جابه‌جایی به Commit هست. Commit جدید روی Branch فعلی باعث حرکت Ref می‌شه و ایجاد Branch به معنی کپی Repository نیست. Branch یک ref قابل حرکت به commit است. ایجاد branch معمولاً فقط یک ref ایجاد می‌کند و checkout ممکن است فایل‌ها را تغییر دهد.

**Example** git branch feature/payment فقط Ref جدید به Commit فعلی می‌سازه تا تاریخچه کار مستقل ادامه پیدا کنه.

**Follow-up** HEAD، refs/heads، Commit DAG.

## 1510. Git data model — Why does changing the parent change commit identity?

چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟

> Commit Hash از محتوای Commit Object شامل Tree، Parentها و Metadata ساخته می‌شه. تغییر Parent حتی با Tree یکسان Hash جدید می‌سازه. شناسه commit از محتوای object شامل tree، parent، author و message به دست می‌آید. تغییر parent باعث تغییر hash حتی در صورت tree برابر می‌شود.

**Example** وقتی Branch رو Rebase می‌کنم، Patchهای یکسان Parent جدید می‌گیرن و شناسه Commitهای بازپخش‌شده عوض می‌شه.

**Follow-up** Content addressing، Amend، Rebase، SHA.

## 1511. Staging — How do you stage only part of a file?

چطور فقط بخشی از تغییرات فایل را Stage کنیم؟

> git add -p تغییرات فایل رو به Hunk تقسیم می‌کنه تا فقط قسمت موردنظر وارد Index بشه. برای Commitهای Atomic وقتی چند اصلاح در یک فایل داریم مفیده. git add -p امکان انتخاب hunk و در صورت مناسب بودن split یا edit آن را می‌دهد. staged diff را بعد از انتخاب بررسی می‌کنم.

**Example** تغییر validation و formatting رو در دو Commit با git add -p تفکیک می‌کنم و git diff --cached رو قبل Commit می‌بینم.

```bash
git add -p -- src/orders.ts
```

**Follow-up** Hunk، Stage، split، edit و git diff.

## 1512. Staging — What does plain git diff show?

دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟

> git diff ساده تفاوت Working Tree با Index رو برای فایل‌های Tracked نشون می‌ده. تغییر Stageشده با git diff --cached و تمام تغییر نسبت به HEAD با git diff HEAD قابل بررسیه. git diff بدون گزینه working tree را نسبت به index مقایسه می‌کند. تغییرات staged با --cached و همه تغییرات نسبت به HEAD با git diff HEAD دیده می‌شوند.

**Example** اگر قبل Commit خطی رو تغییر دادم، git diff کمک می‌کنه اون Edit جدید رو از تغییر Stageشده جدا ببینم.

```bash
git diff
```

**Follow-up** Working Tree، Index، HEAD.

## 1513. Staging — How do you inspect the next commit?

چطور تغییرات آماده Commit بعدی را بررسی کنیم؟

> git diff --cached یا --staged تغییرات Index نسبت به HEAD رو نشون می‌ده. این بررسی نزدیک‌ترین Preview به محتوای تغییر Commit بعدیه. git diff --cached تغییر index نسبت به HEAD را نشان می‌دهد. status و تست مناسب تکمیل بررسی قبل از commit هستند.

**Example** قبل از ثبت Fix پرداخت، git diff --cached --stat و git diff --cached رو مرور می‌کنم تا Secret یا فایل اضافی وارد نشه.

```bash
git diff --cached
```

**Follow-up** Atomic commit، git status، staged changes.

## 1514. Staging — Why can a file be staged and unstaged simultaneously?

چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟

> چون Index و Working Tree دو وضعیت مستقلن. بعد از git add، محتوای فایل در Index ثابته و اگر دوباره Edit کنیم نسخه Working Tree متفاوت می‌شه. بعد از stage یک snapshot از فایل، ویرایش جدید فقط در working tree تغییر می‌کند. هر دو نسخه در status قابل مشاهده است.

**Example** فایل app.ts رو Stage می‌کنم و بعد یک Debug Log اضافه می‌کنم. Commit فقط نسخه Stageشده رو شامل می‌شه.

**Follow-up** git diff، git diff --cached، Partial Staging.

## 1515. Staging — How do you unstage without losing edits?

چطور بدون از دست دادن ویرایش‌ها یک فایل را Unstage کنیم؟

> git restore --staged <path> Index رو به نسخه HEAD برمی‌گردونه و Editهای فعلی Working Tree رو حفظ می‌کنه. برای Unstage کردن بدون از بین بردن محتوا کاربرد داره. git restore --staged مسیر را از index به وضعیت مبنا برمی‌گرداند و فایل working tree را دست نمی‌زند. staged diff را کنترل می‌کنم.

**Example** فایل .env نمونه رو اشتباهی Stage کردم. git restore --staged .env.example قبل از Commit اون رو خارج می‌کنه.

```bash
git restore --staged -- src/orders.ts
```

**Follow-up** git reset HEAD -- path، restore، Index.

## 1516. Commit quality — What makes a commit atomic?

چه چیزی باعث Atomic بودن یک Commit می‌شود؟

> Commit Atomic یک تغییر منطقی مستقل با پیام روشن و ترجیحاً تست مرتبط هست. Review، Revert و Bisect رو ساده‌تر می‌کنه و از وابستگی پنهان میان اصلاحات جلوگیری می‌کنه. Commit اتمیک یک هدف منطقی مستقل، buildable و قابل review دارد. در صورت برگشت باید بتوان اثر همان تغییر را جدا کرد.

**Example** اضافه کردن Endpoint سفارش و Fix نامرتبط Login رو دو Commit می‌کنم تا Rollback یکی دیگری رو خراب نکنه.

**Follow-up** Commit message، PR Scope، Bisect و Review.

## 1517. Commit quality — Why separate formatting from logic?

چرا Formatting را از تغییر منطق جدا Commit کنیم؟

> اگر Formatting و Behavior در یک Diff ترکیب بشن Review منطق سخت و Conflictهای بی‌جهت زیاد می‌شن. Commit جدا باعث می‌شه تغییر عملکردی راحت‌تر قابل ارزیابی باشه. تغییر mass formatting در diff حجیم منطق واقعی را پنهان می‌کند و conflict یا blame را سخت می‌کند.

**Example** سرویس Payment رو ابتدا Formatter می‌کنم و در Commit بعد Retry Policy رو تغییر می‌دم.

**Follow-up** Blame ignore revisions، Review، Merge conflict.

## 1518. Commit quality — What belongs in a commit message?

Commit Message چه اطلاعاتی داشته باشد؟

> Commit Message باید قصد تغییر رو واضح بیان کنه و در صورت نیاز چرایی و Trade-off یا Issue مرتبط رو توضیح بده. عنوان کوتاه و Body برای Context مهم مفیده. Message هدف و چرایی تغییر را واضح می‌کند و در صورت نیاز توضیح اثر یا constraint را در body قرار می‌دهد.

**Example** fix(payment): prevent duplicate charge و Body دلیل Retry با Idempotency Key رو ثبت می‌کنه.

**Follow-up** Conventional Commits، Changelog، Atomic commit.

## 1519. Commit quality — When is amend appropriate?

چه زمانی amend کردن Commit مناسب است؟

> git commit --amend آخرین Commit رو با Commit جدید جایگزین می‌کنه و Hash تغییر می‌کنه. برای اصلاح Message یا فایل جاافتاده در History شخصی مناسبه. Amend آخرین commit را با commit دارای hash جدید جایگزین می‌کند. برای اصلاح commit محلی یا طبق هماهنگی تاریخچه مشترک مناسب است.

**Example** بعد از Commit محلی متوجه می‌شم Test Stage نشده؛ git add test و amend انجام می‌دم. در Branch منتشرشده اول Policy تیم رو بررسی می‌کنم.

**Follow-up** History rewrite، force-with-lease، Reflog.

## 1520. Commit quality — Why avoid committing generated noise?

چرا فایل‌های تولید‌شده نامرتبط را Commit نکنیم؟

> Generated Noise مثل Build Outputهای قابل بازتولید Diff رو زیاد و Merge رو سخت می‌کنه. Artifactها رو طبق نیاز پروژه در CI/Registry یا Release نگه می‌دارم و فایل‌های قابل Rebuild رو ignore می‌کنم. فایل قابل بازتولید یا cache حجم تاریخچه و diff را زیاد می‌کند. artifactهایی که قرارداد release می‌خواهد می‌توانند آگاهانه tracked باشند.

**Example** dist و logs رو در Repository TypeScript نگه نمی‌دارم مگر اینکه قرارداد انتشار پکیج نیاز مشخص داشته باشه.

**Follow-up** .gitignore، Reproducible build، Artifact Registry.

## 1521. Remote tracking — What does fetch update?

دستور git fetch چه چیزی را به‌روز می‌کند؟

> git fetch Objectهای جدید و Remote Tracking Refها رو می‌گیره بدون اینکه Branch فعلی رو در Working Tree Merge کنه. برای بررسی وضعیت Remote قبل از ادغام مناسب هست. Fetch objectهای جدید و remote-tracking refs را طبق refspec دریافت و به‌روز می‌کند. branch فعلی و working tree عموماً تغییر نمی‌کنند.

**Example** git fetch origin و git log HEAD..origin/main نشان می‌ده چه Commitهایی در Remote جلوترن.

```bash
git fetch origin
```

**Follow-up** Remote tracking، refspec، prune، pull.

## 1522. Remote tracking — What does pull do?

git pull چه کاری انجام می‌دهد؟

> git pull معمولاً fetch و بعد Integration با Merge، Rebase یا Fast-forward طبق Argument/Config انجام می‌ده. ممکنه Conflict یا تغییر Working Tree ایجاد بشه. Pull ابتدا fetch می‌کند و بعد طبق گزینه یا config merge یا rebase یا fast-forward انجام می‌دهد. نتیجه می‌تواند conflict داشته باشد.

**Example** در Branch شخصی git pull --rebase و روی main با Policy linear history از git pull --ff-only استفاده می‌کنم.

**Follow-up** pull.rebase، ff-only، fetch، merge.

## 1523. Remote tracking — What is origin/main?

origin/main چیست؟

> origin/main یک Remote Tracking Reference محلی از آخرین وضعیت شناخته‌شده main در Remote origin هست. خود Branch روی Server جداست و با Fetch/Push مربوطه به‌روزرسانی می‌شه. origin/main یک remote-tracking ref محلی است که وضعیت دریافت‌شده branch main روی origin را نشان می‌دهد. لزوماً اطلاعات لحظه‌ای remote نیست.

**Example** بعد از git fetch origin، git log main..origin/main Commitهای Remote که محلی ندارم رو نشون می‌ده.

**Follow-up** Remote branch، upstream، refs/remotes.

## 1524. Remote tracking — What is an upstream branch?

Upstream Branch یعنی چه؟

> Upstream رابطه Branch محلی با Ref مقصد برای Pull، Status و در بسیاری تنظیمات Push هست. می‌تونه Remote Tracking Branch یا Branch محلی باشه. Upstream مرجع tracking تنظیم‌شده برای branch فعلی است و به status، pull و بعضی pushها جهت می‌دهد.

**Example** git push -u origin feature/orders، Branch رو منتشر و upstream تنظیم می‌کنه.

```bash
git branch -vv
```

**Follow-up** branch -vv، push.default، remote tracking.

## 1525. Remote tracking — How do you see local-only commits?

چطور Commitهایی را که فقط روی شاخه محلی‌اند ببینیم؟

> با مقایسه Rangeهای HEAD و Upstream می‌تونم Commitهای هر سمت رو ببینم. HEAD..@{upstream} فقط سمت Upstream و @{upstream}..HEAD فقط سمت محلی رو می‌ده. از git log @{u}..HEAD یا git log origin/main..HEAD برای commitهای محلی خارج از آن مرجع استفاده می‌کنم. ابتدا fetch وضعیت remote را تازه می‌کند.

**Example** قبل Push بعد از Fetch، git log --oneline @{upstream}..HEAD رو نگاه می‌کنم تا Commitهای ناخواسته وارد PR نشن.

```bash
git log --oneline origin/main..HEAD
```

**Follow-up** rev-list --left-right، ahead/behind، fetch.

## 1526. Branching — Why branch from the release point?

چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟

> Hotfix برای نسخه فعال باید از Tag یا Release Branch مربوط به همون نسخه شروع بشه تا Featureهای جدید ناخواسته وارد Patch نشن. برای hotfix باید base شامل وضعیت واقعاً release‌شده باشد تا commitهای release نشده وارد patch نشوند.

**Example** برای Fix v2.3.1 از v2.3.0 Branch می‌سازم، تست سازگاری و Backport به main رو انجام می‌دم.

**Follow-up** Release Branch، tag، cherry-pick و SemVer.

## 1527. Branching — How do you create and switch to a branch?

چطور یک Branch بسازیم و به آن برویم؟

> git switch -c <name> یک Branch جدید از Commit فعلی یا Start Point مشخص می‌سازه و Checkout می‌کنه. git switch برای تغییر Branch هست. git switch -c نام branch را از start point جاری یا مشخص ایجاد و checkout می‌کند. قبل از switch وضعیت تغییرات را بررسی می‌کنم.

**Example** git switch -c feature/orders origin/main یک Feature Branch از Base به‌روز می‌سازه.

```bash
git switch -c fix/order-timeout v2.1.0
```

**Follow-up** git branch، git checkout -b، start point.

## 1528. Branching — What is detached HEAD?

Detached HEAD چیست؟

> Detached HEAD یعنی HEAD مستقیماً به Commit اشاره می‌کنه و روی Branch نام‌دار نیستیم. Commit ساختن ممکنه ولی Ref دائمی Branch به‌طور خودکار جلو نمی‌ره. در detached HEAD commit جدید روی branch نام‌دار پیش نمی‌رود. برای نگه داشتن کار می‌توان از همان commit یک branch ایجاد کرد.

**Example** برای بررسی Bug روی Commit قدیمی git switch --detach <hash> می‌کنم. اگر Fix ساختم git switch -c fix/recovered اجرا می‌کنم.

**Follow-up** Reflog، branch، tag و Checkout.

## 1529. Branching — Why can switching branches fail?

چرا Switch کردن Branch ممکن است شکست بخورد؟

> Switch می‌تونه وقتی تغییرات محلی یا فایل Untracked با فایل‌های مقصد تداخل دارن متوقف بشه تا محتوا از بین نره. باید اول وضعیت رو مشخص و کار رو Commit، Stash یا منتقل کنم. اگر checkout نیاز به overwrite تغییر محلی یا فایل untracked متعارض داشته باشد Git از از دست رفتن آن جلوگیری می‌کند.

**Example** قبل Switch از feature به release، git status رو می‌بینم و تغییر نیمه‌کاره رو در Worktree جدا حفظ می‌کنم.

**Follow-up** stash، commit، worktree و conflict.

## 1530. Branching — Do branches duplicate the whole repository?

آیا ساخت Branch کل Repository را کپی می‌کند؟

> Branch فقط یک Ref به Commit و تاریخچه Reachable هست. Objectهای مشترک بین Branchها Reuse می‌شن، بنابراین ایجاد Branch هزینه ناچیزی داره. branch یک ref سبک است و object store مشترک است. فایل‌های مشترک tree و blob دوباره ذخیره نمی‌شوند.

**Example** ده Feature Branch روی یک Commit مشترک ده کپی از فایل‌های Repository ایجاد نمی‌کنه.

**Follow-up** Commit graph، Reference، Object Database.

## 1531. Merge behavior — What is a fast-forward?

Fast-Forward Merge چیست؟

> Fast-forward وقتی ممکنه که Tip Branch فعلی Ancestor مقصد باشه. Git Ref رو جلو می‌بره و Merge Commit جدید لازم نیست. وقتی branch مقصد ancestor مبدأ باشد کافی است ref مقصد جلو برود. merge commit جدید نیاز نیست.

**Example** وقتی main فقط عقب‌تر از feature هست و Commit مستقل جدید نداره، git merge --ff-only feature موفق می‌شه.

**Follow-up** Ancestor، merge --no-ff، Commit graph.

## 1532. Merge behavior — What is a three-way merge?

Three-way Merge چگونه کار می‌کند؟

> Three-way Merge از Merge Base و وضعیت دو Tip استفاده می‌کنه تا تغییرات هر سمت نسبت به Base رو ترکیب کنه. Conflict زمانی رخ می‌ده که ترکیب خودکار مناسب پیدا نشه. سه‌راهه از tip هر طرف و merge base استفاده می‌کند تا تغییرات نسبت به ancestor مشترک ترکیب شوند. conflict نیاز به حل معنایی دارد.

**Example** دو تیم Discount Logic یک فایل رو تغییر دادن؛ Base منطق اولیه، Ours و Theirs تغییرات Branchها رو نشون می‌دن.

**Follow-up** Merge Base، Ours/Theirs، Conflict resolution.

## 1533. Merge behavior — Why use no-ff?

گزینه no-ff چه کاربردی دارد؟

> git merge --no-ff حتی در صورت امکان Fast-forward یک Merge Commit می‌سازه. برای ثبت نقطه Integration یک Feature و حفظ Context Branch کاربرد داره. --no-ff حتی امکان fast-forward را با merge commit حفظ می‌کند. برای ثبت مرز integration یک feature مناسب است.

**Example** برای Merge یک Feature دارای چند Commit مرتبط، Merge Commit باعث می‌شه First-parent History خط زمانی ادغام‌ها رو نشون بده.

**Follow-up** Merge commit، first-parent، squash merge.

## 1534. Merge behavior — What does ff-only protect?

گزینه ff-only از چه چیزی جلوگیری می‌کند؟

> --ff-only Merge رو فقط وقتی انجام می‌ده که بدون Merge Commit بشه Ref رو جلو برد. اگر History Diverged باشه عملیات Fail می‌شه و باید آگاهانه روش ادغام رو انتخاب کرد. --ff-only عملیات merge را وقتی divergent باشد متوقف می‌کند. از ساخت merge commit ناخواسته در sync جلوگیری می‌کند.

**Example** روی Branch محلی main از git pull --ff-only استفاده می‌کنم تا Merge Commit ناخواسته ایجاد نشه.

**Follow-up** Divergence، pull.rebase، fast-forward.

## 1535. Merge behavior — How do you find the common ancestor?

چطور جد مشترک دو Branch را پیدا کنیم؟

> git merge-base A B یکی از مناسب‌ترین Ancestorهای مشترک دو Commit رو پیدا می‌کنه. Git هنگام Merge از Base برای محاسبه تغییرات دو سمت استفاده می‌کنه. git merge-base A B ancestor مشترک مناسب برای ادغام را محاسبه می‌کند. تاریخچه پیچیده ممکن است چند merge base داشته باشد.

**Example** git diff $(git merge-base main feature) feature تغییرهای Feature از نقطه مشترک رو نشون می‌ده.

```bash
git merge-base main HEAD
```

**Follow-up** Commit DAG، Three-way Merge، criss-cross merge.

## 1536. Merge conflicts — How do you list unresolved paths?

چطور فایل‌های دارای Merge Conflict حل‌نشده را پیدا کنیم؟

> در وضعیت Conflict با git status و git diff --name-only --diff-filter=U مسیرهای Unmerged رو پیدا می‌کنم. با بررسی Stageهای Index و Diff اختلاف رو تحلیل می‌کنم. git status یا git diff --name-only --diff-filter=U مسیرهای unmerged را نشان می‌دهند. stageهای index نیز با ls-files -u قابل بررسی هستند.

**Example** در app.service.ts conflict دارم؛ اول تغییر هر حریف رو می‌بینم و بعد خروجی درست رو Stage می‌کنم.

```bash
git diff --name-only --diff-filter=U
```

**Follow-up** git ls-files -u، Ours/Theirs، git add.

## 1537. Merge conflicts — Why avoid accepting one side blindly?

چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟

> انتخاب یک سمت Conflict بدون فهم Domain ممکنه تغییر معتبر سمت دیگه رو حذف کنه. باید Intent هر دو Commit و Invariant تجاری رو بررسی کنم. تغییر هر طرف ممکن است هدف معتبر داشته باشد و انتخاب کامل یک نسخه invariant طرف دیگر را حذف کند. ancestor و تست را بررسی می‌کنم.

**Example** اگر هر Branch بخشی از Validation پرداخت رو اضافه کرده، قبول کامل ours ممکنه کنترل طرف مقابل رو حذف کنه. تست هر دو قاعده می‌نویسم.

**Follow-up** Semantic conflict، Three-way Merge، Test suite.

## 1538. Merge conflicts — How do you finish a merge after resolution?

بعد از حل Conflict چطور Merge را کامل کنیم؟

> بعد از رفع Markerهای Conflict، فایل‌های حل‌شده رو Stage می‌کنم، تست و git status رو اجرا و با git merge --continue یا commit عملیات Merge رو کامل می‌کنم. فایل‌ها را حل و stage کرده، status و diff را بررسی و سپس merge را با commit یا git merge --continue تکمیل می‌کنم.

**Example** برای Conflict DTO، قرارداد صحیح رو با تیم دیگر هماهنگ و تست Integration رو قبل Commit اجرا می‌کنم.

**Follow-up** git add، MERGE_HEAD، merge --abort.

## 1539. Merge conflicts — Can a clean merge be logically wrong?

آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟

> Git بیشتر Conflict متنی/ساختاری رو تشخیص می‌ده. Merge بدون Conflict ممکنه از نظر رفتار اشتباه باشه؛ چون دو تغییر مستقل می‌تونن رفتار مشترک رو خراب کنن. Git conflict متنی را تشخیص می‌دهد و رفتار ترکیب کد را تضمین نمی‌کند. تست integration و بررسی تعامل تغییرات ضروری است.

**Example** یک PR نام Event رو تغییر و PR دیگر Consumer جدید رو روی نام قدیمی اضافه کرده. Merge متنی ممکنه سالم ولی Contract خراب باشه.

**Follow-up** Semantic conflict، CI، Contract Test، Merge Queue.

## 1540. Merge conflicts — How do you abandon an unfinished merge?

چطور Merge نیمه‌تمام را لغو کنیم؟

> git merge --abort تلاش می‌کنه وضعیت قبل از Merge شروع‌شده رو برگردونه. اگر قبل Merge تغییرات محلی داشتیم باید مراقب بازسازی وضعیت باشیم. git merge --abort تلاش می‌کند وضعیت قبل از merge را بازگرداند. وجود تغییرات محلی ثبت‌نشده قبل از merge بازیابی را دشوار می‌کند.

**Example** وقتی Conflict بزرگه و هنوز آماده حل نیستم، اول git status و تغییرات رو بررسی و بعد merge --abort می‌کنم.

**Follow-up** ORIG_HEAD، Working Tree، conflict recovery.

## 1541. Interactive rebase — What does pick do?

دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟

> pick در Interactive Rebase یعنی Commit در همون ترتیب یا ترتیب انتخابی دوباره روی Base اعمال بشه. Hash ممکنه به دلیل Parent جدید عوض بشه. pick patch commit انتخاب‌شده را در ترتیب جدید replay می‌کند. حتی با message ثابت ممکن است hash به دلیل parent جدید تغییر کند.

**Example** در git rebase -i HEAD~3 برای Commit Feature اصلی pick رو نگه می‌دارم.

**Follow-up** reword، edit، squash، fixup و drop.

## 1542. Interactive rebase — What does reword change?

reword چه چیزی را در Commit تغییر می‌دهد؟

> reword تغییرات Commit رو حفظ می‌کنه ولی Message رو برای ویرایش باز می‌کنه. تغییر Message Commit ID و در ادامه Parentهای Commitهای بعدی رو عوض می‌کنه. reword اجازه تغییر message commit را هنگام replay می‌دهد. تغییر message نیز hash را عوض می‌کند.

**Example** Message مبهم WIP رو قبل PR به fix(order): validate quantity تغییر می‌دم.

**Follow-up** Interactive rebase، amend، History Rewrite.

## 1543. Interactive rebase — Squash or fixup?

تفاوت squash و fixup چیست؟

> squash و fixup تغییرات Commit رو با قبلی ترکیب می‌کنن. squash Message ترکیبی برای ویرایش می‌ده، fixup در حالت معمول Message اصلاحی رو حذف می‌کنه. squash commit را با قبلی ادغام و امکان ویرایش message ترکیبی را می‌دهد. fixup معمولی message commit fixup را کنار می‌گذارد.

**Example** Feature اصلی و دو Commit اصلاح Typo رو با fixup ترکیب می‌کنم؛ اگر توضیح هر دو مهمه squash مناسب‌تره.

**Follow-up** autosquash، fixup -c، pick.

## 1544. Interactive rebase — What does edit allow?

edit در Interactive Rebase چه اجازه‌ای می‌دهد؟

> edit در Interactive Rebase بعد از اعمال Commit متوقف می‌شه تا فایل‌ها یا Message رو تغییر بدم یا Commit رو Split کنم. بعد amend و rebase --continue اجرا می‌شه. edit rebase را بعد از replay commit متوقف می‌کند تا تغییر یا split انجام شود. بعد از stage و amend با continue پیش می‌روم.

**Example** Commit بزرگ را برای جدا کردن Migration و Logic در Branch شخصی Split می‌کنم.

**Follow-up** reset، amend، rebase --continue و Reflog.

## 1545. Interactive rebase — Why reorder carefully?

چرا هنگام تغییر ترتیب Commitها دقت کنیم؟

> Reordering ترتیب Dependency بین Patchها رو عوض می‌کنه. Commit بعدی ممکنه فایل یا Contractی که قبلی ایجاد کرده نیاز داشته باشه و Conflict یا Regression بسازه. Commitهای متوالی ممکن است به API یا فایل ایجادشده در commit قبلی وابسته باشند. جابه‌جایی می‌تواند conflict یا commit غیرقابل build بسازد.

**Example** اگر Migration و تغییر Entity وابسته‌ن، ابتدا Schema سازگار رو می‌ذارم و بعد Logic رو Reorder می‌کنم و همه Commitها رو تست می‌کنم.

**Follow-up** Dependency between commits، rebase --exec، range-diff.

## 1546. Rebase conflicts — Why can the same file conflict repeatedly?

چرا یک فایل ممکن است چندین بار در Rebase Conflict ایجاد کند؟

> Rebase هر Commit رو جدا روی Base جدید اعمال می‌کنه، پس تغییر یک فایل در چند Commit ممکنه در هر مرحله Conflict مشابه بسازه. rerere می‌تونه Resolution قبلی مشابه رو Reuse کنه. Rebase هر commit را روی base جدید جدا replay می‌کند. چند commit مشابه ممکن است هر بار conflict جدید با تغییر upstream داشته باشند.

**Example** اگر چند Commit روی Config جدید main تغییر دارن، Conflict رو مرحله‌ای رفع و نتیجه نهایی رو تست می‌کنم.

**Follow-up** rerere، patch replay، rebase continue.

## 1547. Rebase conflicts — What does rebase continue need?

برای اجرای rebase continue چه کاری لازم است؟

> بعد از حل Conflict تمام مسیرهای لازم باید Stage بشن تا git rebase --continue Patch فعلی رو کامل کنه و به Commit بعدی بره. فایل conflict باید حل و به index اضافه شود. بعد از git status و بررسی diff با git rebase --continue، replay ادامه می‌یابد.

**Example** git status، اصلاح TypeScript، git add file و git rebase --continue رو اجرا می‌کنم.

**Follow-up** --abort، --skip و Resolution.

## 1548. Rebase conflicts — What does rebase skip mean?

rebase skip چه معنی دارد؟

> rebase --skip Patch فعلی رو کنار می‌ذاره و Rebase رو با Commit بعدی ادامه می‌ده. فقط وقتی منطقیه که اثر اون Commit قبلاً وجود داشته یا عمداً دیگه لازم نباشه. skip commit در حال replay را کنار می‌گذارد و بقیه commitها را ادامه می‌دهد. باید مطمئن شوم تغییر آن واقعاً تکراری یا غیرضروری است.

**Example** اگر Fix قبلاً از طریق main اعمال شده و Patch جدید چیزی اضافه نمی‌کنه، بعد از بررسی Diff می‌تونم Skip کنم.

**Follow-up** Empty commit، patch-id، range-diff.

## 1549. Rebase conflicts — How do ours and theirs differ during rebase?

ours و theirs در زمان Rebase چه تفاوتی دارند؟

> هنگام Rebase، ours معمولاً History جدید تا این نقطه و theirs Commit در حال Replay هست؛ این تفسیر با Merge معمولی که ours Branch فعلی هست متفاوت به نظر می‌رسه. در rebase معمولاً ours سری rebased شامل upstream و commits قبلاً اعمال‌شده است و theirs commit محلی در حال replay. زمینه عملیات را بررسی می‌کنم.

**Example** به‌جای پذیرفتن برچسب ours/theirs، Base و Patch فعلی رو بررسی و تست Domain رو اجرا می‌کنم.

**Follow-up** git checkout --ours/--theirs، rebase conflict، stages.

## 1550. Rebase conflicts — Why check the final series?

چرا سری Commitهای نهایی Rebase را بررسی کنیم؟

> بعد از Rebase باید اثر Patchها و History جدید رو با Series قبلی مقایسه کنیم. git range-diff اختلاف دو سری Commit رو بهتر از صرفاً Hash نمایش می‌ده. بعد از بازنویسی، log و diff با base و در صورت نیاز range-diff و تست را بررسی می‌کنم. حل conflict ممکن است patch را تغییر دهد.

**Example** قبل Push --force-with-lease، Diff نسبت به Base و Unit/Integration Test رو بررسی می‌کنم.

**Follow-up** range-diff، reflog، CI، force-with-lease.

## 1551. Safe collaboration — What is a non-fast-forward rejection?

خطای Non-Fast-Forward هنگام Push چیست؟

> Non-fast-forward rejection وقتی رخ می‌ده که Remote Ref دارای Commitهایی باشه که Push جدید نمی‌تونه با حفظ History اون‌ها جلو بره. Git معمولاً Push رو رد می‌کنه تا تغییر دیگران حذف نشه. اگر tip remote ancestor commit ارسالی نباشد، push عادی تاریخچه غیر fast-forward را رد می‌کند. ابتدا fetch و بررسی divergence لازم است.

**Example** بعد از Push همکار، Push Branch مشترک رد می‌شه. Fetch و بررسی History انجام می‌دم و ادغام مناسب رو انتخاب می‌کنم.

**Follow-up** fetch، merge/rebase، force-with-lease.

## 1552. Safe collaboration — What should you inspect before retrying?

قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟

> قبل از تکرار Push، Remote رو Fetch و اختلاف History رو بررسی می‌کنم. باید بدونم Commit Remote متعلق به خودمه یا همکار و آیا مجوز Rewrite داریم. git fetch و log گراف یا diff نشان می‌دهند چه commitهایی در هر طرف وجود دارند. سپس بر اساس policy merge یا rebase را انتخاب می‌کنم.

**Example** git log --left-right --graph HEAD...origin/feature نشان می‌ده هر سمت چه Commitهایی داره.

**Follow-up** Ahead/behind، divergence، branch protection.

## 1553. Safe collaboration — What does force-with-lease check?

force-with-lease چه چیزی را بررسی می‌کند؟

> force-with-lease فقط اگر Remote Ref هنوز به Expected Revision اشاره کنه اجازه Non-fast-forward Push می‌ده. از حذف تغییر غیرمنتظره جلوگیری می‌کنه ولی جای Review و هماهنگی History نیست. force-with-lease یک شرط درباره مقدار جاری remote ref اعمال می‌کند و در صورت ناسازگاری از overwrite جلوگیری می‌کند. expected revision مهم است.

**Example** در Branch شخصی Rebaseشده، Push با Lease رد می‌شه اگر همکار بعد از Expected Ref تغییر داده باشه.

**Follow-up** Explicit expected SHA، background fetch، branch protection.

## 1554. Safe collaboration — Why is an explicit expected revision stronger?

چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟

> Lease با Expected SHA صریح یک شرط Compare-and-swap روی Tip Remote ایجاد می‌کنه. Lease پیش‌فرض ممکنه تحت تأثیر Fetch پس‌زمینه به‌روز بشه، پس در Rewrite حساس مقدار مورد بررسی رو صریح نگه می‌دارم. Lease مبتنی بر expected SHA صریح به ref remote-tracking تغییرکرده توسط fetch پس‌زمینه وابسته نیست. SHA باید قبلاً بررسی شده باشد.

**Example** بعد از Fetch و Review، git push --force-with-lease=refs/heads/feature:<sha> origin feature استفاده می‌شه.

**Follow-up** Lease، Remote Ref، race condition، Force Push.

## 1555. Safe collaboration — Why protect main?

چرا Branch اصلی main را محافظت می‌کنیم؟

> main نماینده History قابل اعتماد و معمولاً مبنای Release هست. با Required Checks، Review، جلوگیری از Force Push و Merge Queue ریسک Deploy خراب و حذف History کاهش پیدا می‌کنه. Branch protection می‌تواند review، CI، merge queue و محدودیت force push را الزام کند. تنظیمات بر اساس فرآیند انتشار تیم است.

**Example** در Repository پرداخت Push مستقیم مجاز نیست؛ PR با دو Review و تست Migration باید Pass بشه.

**Follow-up** Branch Protection، required checks، merge queue.

## 1556. Release rollback — Why prefer revert on shared history?

چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟

> Revert یک Commit جدید برای معکوس‌کردن اثر Commit قبلی می‌سازه و History مشترک رو حفظ می‌کنه. بنابراین همکارها می‌تونن تغییر رو Fetch و Trace کنن. Revert یک commit معکوس ایجاد می‌کند و ancestry مشترک حفظ می‌شود. به همین دلیل برای تاریخچه منتشرشده قابل پیگیری است.

**Example** بعد از Deploy Feature خراب به main، git revert <hash> رو در PR و با تست سازگاری منتشر می‌کنم.

**Follow-up** Reset، revert merge، roll forward.

## 1557. Release rollback — How do you revert a merge conceptually?

چطور اثر یک Merge Commit را با revert برگردانیم؟

> برای Revert کردن Merge Commit باید Mainline Parent رو مشخص کنم چون Git باید بدونه اثر Merge نسبت به کدوم Parent معکوس بشه. git revert -m 1 <merge> در حالت متداول Parent اول رو Base می‌گیره. برای merge commit باید parent اصلی با گزینه -m مشخص شود تا Git تغییر نسبت به آن parent را معکوس کند. اثر بر mergeهای آینده مهم است.

**Example** اول git show --no-patch --pretty=%P <merge> رو بررسی می‌کنم و بعد با Parent صحیح Revert و تست می‌کنم.

```bash
git show --no-patch --pretty=raw MERGE_COMMIT
```

**Follow-up** Merge parents، mainline، revert of revert.

## 1558. Release rollback — Why can remerging a reverted branch surprise you?

چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟

> Revert Merge تغییرات رو معکوس می‌کنه ولی Commitهای ادغام‌شده هنوز در History هستن. Merge مجدد همون Branch ممکنه اون Patchها رو دوباره اعمال نکنه. برای بازگرداندن قابلیت باید Revert قبلی رو Revert یا Commitهای جدید مناسب بسازیم.

**Example** Feature Payment Rollback شده و بعد Fix آماده‌ست؛ اثر Rollback رو طبق Diff و Strategy خنثی می‌کنم.

**Follow-up** Ancestry، revert merge، cherry-pick، reintroducing changes.

## 1559. Release rollback — Can Git rollback undo a database migration?

آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟

> Git فقط Source و Config نسخه‌بندی‌شده رو برمی‌گردونه. Migration اعمال‌شده روی DB مستقل از Commit هست و باید Plan برگشت داده و Schema داشته باشه. Git فایل‌های tracked کد را تغییر می‌دهد اما داده deployment شده در DB جداست. migration معکوس یا نسخه سازگار و backup بسته به تغییر لازم است.

**Example** اگر Column حذف شده، Deploy Image قبلی لزوماً Column و داده رو بازنمی‌گردونه. Expand/Contract و Backup/Recovery لازم می‌شه.

**Follow-up** Migration rollback، PITR، backward compatibility، roll forward.

## 1560. Release rollback — Rollback or roll forward?

چه زمانی Rollback و چه زمانی Roll Forward کنیم؟

> Rollback به Version سالم قبلی سریع‌تره وقتی State و Schema سازگارن. Roll forward با Fix جدید در شرایطی که تغییرات داده برگشت‌پذیر نیستن مناسب‌تره. تصمیم با Impact، RTO و Risk گرفته می‌شه. Rollback به نسخه سالم قبلی و roll-forward به نسخه اصلاح‌شده پیش می‌رود. سازگاری schema، زمان و ریسک تعیین‌کننده‌اند.

**Example** اگر Feature Flag کافی باشه قابلیت خراب رو خاموش می‌کنم؛ در Migration ناسازگار Fix Forward با سازگاری قبلی بررسی می‌شه.

**Follow-up** Deployment strategy، Feature Flag، Database compatibility.

## 1561. Recovery — What is the reflog?

Reflog چیست؟

> Reflog تغییرهای قبلی Refهای محلی مثل HEAD و Branch Tip رو ثبت می‌کنه. برای یافتن Commit قبل از Reset یا Rebase مفیده، حتی وقتی Ref فعلی به اون Commit اشاره نداره. Reflog تغییر موقعیت refها مثل HEAD را به شکل محلی ثبت می‌کند. commitهای از دسترس branch خارج‌شده ممکن است موقتاً قابل یافتن باشند.

**Example** git reflog و git show HEAD@{2} رو بررسی و با git branch recovery <hash> Commit رو حفظ می‌کنم.

```bash
git reflog --date=iso
```

**Follow-up** Expiry، Garbage Collection، recovery و ORIG_HEAD.

## 1562. Recovery — How do you inspect a previous tip safely?

چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟

> قبل از Reset مجدد، با git reflog Tip قبلی رو پیدا می‌کنم و git show یا git log روی Hash می‌زنم. ایجاد Branch recovery اجازه بررسی بدون جابه‌جایی History فعلی رو می‌ده. ابتدا با git reflog و git show SHA محتوای commit را بدون تغییر branch بررسی می‌کنم. سپس recovery ref ایجاد می‌کنم.

**Example** بعد Rebase مشکوک، git branch recovery <old-sha> و git diff recovery..HEAD رو استفاده می‌کنم.

```bash
git show --stat 'HEAD@{1}'
```

**Follow-up** Detached HEAD، Reflog syntax، range-diff.

## 1563. Recovery — How do you preserve a recovered commit?

چطور Commit بازیابی‌شده را حفظ کنیم؟

> برای اینکه Commit بازیابی‌شده قبل از GC قابل دسترسی بمونه، یک Ref مثل Branch یا Tag ایجاد می‌کنم. بعد می‌تونم با Merge یا Cherry-pick بخش مورد نیاز رو برگردونم. ایجاد branch یا tag به commit مورد نظر آن را reachable نگه می‌دارد. پس از بررسی می‌توان آن را cherry-pick یا merge کرد.

**Example** git branch recovered-work <hash> یک Reference جدید به Commit گم‌شده می‌سازه.

**Follow-up** Reachability، object pruning، cherry-pick.

## 1564. Recovery — Why is reflog not a backup?

چرا Reflog جای Backup را نمی‌گیرد؟

> Reflog محلیه و Entryها طبق Policy Expire می‌شن. Clone جدید لزوماً reflog دستگاه قبلی رو نداره و Object غیرقابل دسترسی بعد GC ممکنه حذف بشه. Reflog محلی و مشمول expiration و garbage collection است. حذف repo یا دستگاه ممکن است آن را از بین ببرد.

**Example** برای Project حیاتی از Remote Repository، Backup و Artifact Registry استفاده می‌کنم و روی Reflog به عنوان Backup تکیه نمی‌کنم.

**Follow-up** GC، reflog expiry، remote backup.

## 1565. Recovery — What does ORIG_HEAD help with?

ORIG_HEAD چه کمکی به بازیابی می‌کند؟

> ORIG_HEAD در برخی عملیات‌هایی مثل Merge، Reset و Rebase موقعیت HEAD قبل از تغییر بزرگ رو نگه می‌داره. ممکنه عملیات بعدی اون رو بازنویسی کنه، پس قبل استفاده بررسی می‌کنم. ORIG_HEAD توسط بعضی عملیات مانند merge، reset یا rebase برای اشاره به tip پیشین ثبت می‌شود. عملیات بعدی ممکن است آن را تغییر دهند.

**Example** بعد از Merge ناموفق git show ORIG_HEAD می‌زنم و در صورت نیاز Branch recovery می‌سازم.

**Follow-up** Reflog، MERGE_HEAD، reset.

## 1566. Stash — What does stash save by default?

git stash به‌طور پیش‌فرض چه چیزی را ذخیره می‌کند؟

> git stash تغییرهای Tracked در Working Tree و Index رو به شکل Commitهای داخلی نگه می‌داره و معمولاً Working Tree رو به HEAD برمی‌گردونه. فایل‌های Untracked پیش‌فرض شامل نمی‌شن. stash معمولی تغییرات tracked در working tree و index را ذخیره می‌کند و untracked را پیش‌فرض شامل نمی‌شود.

**Example** قبل از بررسی Hotfix، git stash push -m 'orders work' برای تغییر نیمه‌کاره استفاده می‌کنم.

**Follow-up** --include-untracked، --all، stash apply.

## 1567. Stash — How do you include untracked work?

چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟

> git stash push -u فایل‌های Untracked رو هم ذخیره می‌کنه. --all فایل‌های Ignored رو هم شامل می‌شه که باید با دقت استفاده بشه. git stash push -u فایل‌های untracked را نیز ذخیره می‌کند. -a علاوه بر آن ignoredها را دربرمی‌گیرد و باید با دقت استفاده شود.

**Example** وقتی Test جدید هنوز git add نشده، stash -u می‌زنم تا تغییر همراه فایل جدید حفظ بشه.

**Follow-up** Untracked vs ignored، stash list، restore.

## 1568. Stash — Stash apply or pop?

تفاوت stash apply و stash pop چیست؟

> stash apply محتوا رو اعمال می‌کنه ولی Entry رو نگه می‌داره. stash pop پس از اعمال موفق Entry رو حذف می‌کنه؛ اگر Conflict رخ بده معمولاً Entry می‌مونه. apply تغییرات را برمی‌گرداند و stash را نگه می‌دارد. pop در صورت اعمال موفق entry را حذف می‌کند.

**Example** برای انتقال کار به Branch متفاوت اول apply می‌زنم و بعد از بررسی و تست در صورت نیاز stash drop می‌کنم.

**Follow-up** git stash show، --index، conflict.

## 1569. Stash — How do you inspect a stash before use?

چطور محتوای Stash را قبل از اعمال بررسی کنیم؟

> git stash list اسم و ترتیب Stashها رو نشون می‌ده و git stash show -p stash@{n} Diff رو نمایش می‌ده. قبل اعمال باید Base و Scope تغییر رو بررسی کنم. git stash list و git stash show -p stash@{0} تغییرات entry را نشان می‌دهند. برای untracked می‌توان گزینه مربوطه را افزود.

**Example** اگر چند Stash نیمه‌کاره دارم، اول Diff Stash پرداخت رو می‌بینم تا روی Branch اشتباه اعمال نشه.

```bash
git stash list
git stash show -p 'stash@{0}'
```

**Follow-up** stash refs، stash apply، stash branch.

## 1570. Stash — Why might stash application conflict?

چرا اعمال Stash ممکن است Conflict ایجاد کند؟

> Stash بر اساس وضعیت قبلی Index و Working Tree ساخته شده. اگر Branch مقصد تغییر کرده باشه، Patch می‌تونه Conflict داشته باشه. مثل Merge باید Intent رو حل و نتیجه رو تست کنیم. Stash snapshot تغییر نسبت به base زمان ذخیره است. اگر base فعلی تغییر کرده باشد patch می‌تواند overlap پیدا کند.

**Example** بعد از تغییر DTO در main، Stash قدیمی Validation ممکنه Conflict بده. git status و Diff رو بررسی می‌کنم.

**Follow-up** stash apply --index، Base commit، conflict resolution.

## 1571. Worktrees — What is a linked worktree?

Linked Worktree در Git چیست؟

> Linked Worktree اجازه می‌ده چند Working Directory با HEAD و Index جدا از یک Repository Object Database مشترک داشته باشیم. Linked worktree یک checkout جدا با working directory و index مستقل و object store مشترک است.

**Example** git worktree add ../orders-hotfix -b hotfix/order origin/main محیط جدا برای Hotfix می‌سازه.

**Follow-up** worktree list، common Git dir، branch locking.

## 1572. Worktrees — Why use it instead of stash?

چرا به‌جای Stash از Worktree استفاده کنیم؟

> Worktree برای چند کار همزمان مناسب هست، چون بدون Stash کردن یا جابه‌جایی Working Tree می‌تونم Branch جدا داشته باشم. Objectها مشترکن ولی فایل‌ها و Index جدا هستن. Worktree امکان کار موازی با build و فایل‌های working جدا را بدون جابه‌جایی WIP می‌دهد. refs و objectها همچنان مشترک‌اند.

**Example** Feature بزرگ رو در یک Directory نگه می‌دارم و در Worktree جدید Bug Production رو اصلاح می‌کنم.

**Follow-up** Stash، Worktree lifecycle، resource isolation.

## 1573. Worktrees — Can two worktrees use the same checked-out branch?

آیا می‌توان یک Branch فعال را در دو Worktree داشت؟

> Git در حالت معمول اجازه نمی‌ده یک Branch نام‌دار در دو Worktree همزمان Checkout بشه تا حرکت Ref باعث ناسازگاری کارها نشه. برای بررسی جدا از Detached HEAD یا Branch دیگر استفاده می‌کنم. Git معمولاً اجازه checkout هم‌زمان همان branch در دو worktree را نمی‌دهد تا تغییر ref با working tree دیگر ناسازگار نشود.

**Example** برای Benchmark نسخه قدیمی، Worktree با --detach روی Hash مشخص می‌سازم.

**Follow-up** Branch checkout locking، detached worktree.

## 1574. Worktrees — How do you inspect active worktrees?

چطور Worktreeهای فعال را فهرست کنیم؟

> git worktree list مسیر، HEAD و Branch هر Worktree رو نشون می‌ده. قبل حذف Branch یا Cleanup بررسی می‌کنم Worktree هنوز در حال استفاده هست یا نه. git worktree list مسیر، commit و branch هر checkout را نشان می‌دهد. --porcelain برای پردازش ماشینی مناسب است.

**Example** برای پیدا کردن Branch hotfix که Checkoutشده، worktree list رو نگاه می‌کنم.

```bash
git worktree list
```

**Follow-up** worktree remove، prune، lock.

## 1575. Worktrees — What else must be isolated?

در اجرای دو Worktree چه منابع دیگری را باید جدا کنیم؟

> Worktree فقط Source و Git State رو جدا می‌کنه. Runtime Resource مثل Port، node_modules، Database و Env ممکنه همچنان مشترک باشه. برای اجرای موازی اون‌ها رو جدا تنظیم می‌کنم. علاوه بر فایل کد، پورت، env، DB تست، dependency directory و build output باید در صورت برخورد مستقل شوند.

**Example** دو NestJS Worktree با Portهای 3001/3002 و Database تست جدا اجرا می‌شن.

**Follow-up** Environment isolation، docker compose project name، shared cache.

## 1576. History investigation — When does blame help?

چه زمانی git blame مفید است؟

> git blame آخرین Commit مرتبط با هر خط رو نشون می‌ده و برای پیدا کردن Context و دلیل تغییر مفیده. می‌تونم با git show Commit مربوطه رو بررسی کنم. git blame commit منتسب به آخرین تغییر هر خط را برای بررسی زمینه نشان می‌دهد. log و review برای چرایی و تغییر تاریخی لازم‌اند.

**Example** برای درک علت شرط Retry در Payment، blame خط و PR/Issue مرتبط رو می‌خونم.

**Follow-up** git log -L، blame -w، ignore-revs-file.

## 1577. History investigation — How do you follow file renames?

چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟

> git log --follow -- <file> تاریخچه یک فایل رو با تشخیص Rename دنبال می‌کنه. برای Mergeها یا Rename پیچیده محدودیت داره و بهتره Diff و Context هم بررسی بشه. git log --follow -- مسیر فایل تلاش می‌کند تاریخچه فایل را از renameها دنبال کند. تشخیص rename heuristic است.

**Example** وقتی user.service.ts به account.service.ts منتقل شده، --follow تغییرات قدیمی رو پیدا می‌کنه.

```bash
git log --follow -- src/pricing.ts
```

**Follow-up** Rename detection، --find-renames، log --name-status.

## 1578. History investigation — How do you find a changed string count?

چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟

> git log -S <string> Commitهایی رو پیدا می‌کنه که تعداد Occurrence رشته مشخص تغییر کرده. برای پیدا کردن اضافه/حذف شدن یک Constant یا API مفیده. git log -S'عبارت' commitهای تغییر‌دهنده تعداد occurrence عبارت در diff را پیدا می‌کند. برای معرفی یا حذف کد مشخص مفید است.

**Example** git log -S 'PAYMENT_TIMEOUT' -- src/ بررسی می‌کنه چه Commitی این رفتار رو وارد کرده.

```bash
git log -S 'isEligible' -- src
```

**Follow-up** Pickaxe، -G، regex، git show.

## 1579. History investigation — What does log with G search?

گزینه G در git log چه چیزی را جست‌وجو می‌کند؟

> git log -G <regex> Commitهایی رو جستجو می‌کنه که خطوط اضافه یا حذف‌شده Diff با Regex Match می‌شن. -S روی تغییر تعداد Occurrence تمرکز داره. git log -G'pattern' تغییرات دارای خطوط افزوده یا حذف‌شده مطابق regex را پیدا می‌کند. حتی اگر شمار occurrence ثابت بماند ممکن است match شود.

**Example** برای پیدا کردن تغییر در الگوی validateToken از git log -G 'validateToken' استفاده می‌کنم.

**Follow-up** Pickaxe -S، regex، pathspec.

## 1580. History investigation — How do you inspect first-parent history?

چطور تاریخچه First Parent را بررسی کنیم؟

> --first-parent در git log هنگام Merge فقط Parent اول رو در مسیر History دنبال می‌کنه. برای دیدن تغییرات ادغام‌شده در main و Release Timeline مفیده. --first-parent در merge commit مسیر parent اول را دنبال می‌کند و تاریخ integration روی branch را روشن می‌کند.

**Example** git log --first-parent --oneline main لیست نقاط Merge رو برای بررسی Release نشون می‌ده.

```bash
git log --first-parent --oneline
```

**Follow-up** Merge commit، ancestry، --graph.

## 1581. Bisect — What makes bisect efficient?

چرا git bisect سریع است؟

> Bisect فاصله Commit خوب و خراب رو با انتخاب Commit میانی نصف می‌کنه. اگر رفتار Test بین دو نقطه قابل تشخیص باشه، تعداد بررسی‌ها تقریباً Logarithmic می‌شه. Bisect با انتخاب commitهای میانی تعداد آزمون‌ها را در حالت مناسب تقریبا لگاریتمی می‌کند. وجود good و bad و predicate پایدار لازم است.

**Example** git bisect start، git bisect bad، git bisect good <known-good> و git bisect run npm test ... برای یافتن منشأ Regression.

**Follow-up** Binary search، skip، bisect reset، deterministic test.

## 1582. Bisect — What do good and bad mean?

good و bad در Bisect چه معنی دارند؟

> good یعنی در Commit تست موردنظر رفتار قابل قبول داره و bad یعنی Bug بازتولید می‌شه. این برچسب قضاوت درباره کیفیت کل Commit نیست. good commit معیار آزمون را پاس و bad همان regression را نشان می‌دهد. این‌ها نسبت به bug هدف تعریف می‌شوند.

**Example** در Bisect نشت حافظه، فقط Metric و Threshold ثابت بعد Workload تعیین می‌کنه good یا bad.

**Follow-up** Test reproducibility، bounds، bisect run.

## 1583. Bisect — What if a midpoint cannot build?

اگر Commit میانی Build نشود چه کنیم؟

> اگر Commit میانی Build یا Test قابل اجرا نباشه، با git bisect skip به Git اعلام می‌کنم نتیجه نامشخصه. ممکنه چند Commit کاندید باقی بمونه. git bisect skip commit غیرقابل آزمون را علامت می‌زند. چند skip نزدیک مرز می‌تواند شناسایی دقیق culprit را ناممکن کند.

**Example** Commit مربوط به Migration ناقص روی محیط تست Build نمی‌شه و فعلاً Skip می‌کنم تا Git نقطه بعدی رو انتخاب کنه.

**Follow-up** bisect skip، exit code 125، ambiguous result.

## 1584. Bisect — Why can a flaky test mislead bisect?

چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟

> Bisect به طبقه‌بندی قابل تکرار good/bad نیاز داره. Flaky Test می‌تونه midpoint اشتباه Label کنه و نیمه صحیح History رو حذف کنه. Bisect فرض می‌کند نتیجه good یا bad پایدار است. تست flaky می‌تواند جهت جست‌وجو را اشتباه تعیین کند.

**Example** قبل Bisect تست Race رو با Barrier و داده مستقل Deterministic می‌کنم یا چند بار با معیار روشن اجرا می‌کنم.

**Follow-up** Flaky tests، deterministic fixtures، bisect run.

## 1585. Bisect — How do you confirm the culprit?

چطور تأیید کنیم Commit پیدا‌شده واقعاً علت باگ است؟

> Commit پیشنهادی Bisect رو با Parentش مقایسه می‌کنم و Test بازتولید رو روی هر دو اجرا می‌کنم. سپس Diff و Context رفتار رو تحلیل می‌کنم تا Root Cause تأیید بشه. commit پیدا شده و parent مناسب را با شرایط مشابه مجدداً تست می‌کنم و diff را برای توضیح سبب regression بررسی می‌کنم.

**Example** اگر Commit تغییر Index علت Latency بود، Benchmark کنترل‌شده روی Parent و Commit انجام می‌دم.

**Follow-up** git show، revert experiment، regression test.

## 1586. Tags and versions — Lightweight or annotated tag?

تفاوت Lightweight Tag و Annotated Tag چیست؟

> Lightweight Tag فقط Ref به Object هست. Annotated Tag یک Git Object با Message، Tagger و در صورت نیاز Signature داره. برای Release رسمی Annotated یا Signed Tag مناسبه. Lightweight tag تنها ref است و annotated tag object شامل tagger، زمان، message و امکان امضا ایجاد می‌کند.

**Example** git tag -a v1.4.0 -m 'Release 1.4.0' و Publish Artifact مربوط به همون Commit.

**Follow-up** git tag -s، SemVer، tag object.

## 1587. Tags and versions — Why avoid moving published tags?

چرا Tag منتشرشده را جابه‌جا نکنیم؟

> جابجایی Tag منتشرشده باعث می‌شه کاربران یا CI نسخه یکسان رو با Commit متفاوت ببینن و Reproducibility از بین بره. برای اصلاح Release نسخه جدید می‌سازم. Tag منتشرشده مرجع version و artifact است. تغییر آن می‌تواند build و checkout مصرف‌کنندگان را ناسازگار کند.

**Example** به‌جای حرکت v2.1.0 به Fix، v2.1.1 رو منتشر می‌کنم و Tag قبلی حفظ می‌شه.

**Follow-up** Immutable release، Signed Tag، Artifact digest.

## 1588. Tags and versions — What does semantic versioning communicate?

Semantic Versioning چه چیزی را بیان می‌کند؟

> SemVer با MAJOR.MINOR.PATCH قرارداد سازگاری رو منتقل می‌کنه. MAJOR برای تغییر ناسازگار API عمومی، MINOR برای قابلیت سازگار و PATCH برای Fix سازگار استفاده می‌شه. SemVer با API عمومی تعریف‌شده، MAJOR برای ناسازگاری، MINOR برای قابلیت سازگار و PATCH برای fix سازگار است.

**Example** اگر شکل Response اجباری SDK عوض بشه Major، افزودن Method جدید Minor و Fix Validation Patch هست.

**Follow-up** Pre-release، public API، dependency ranges.

## 1589. Tags and versions — How do you trace an image to a release?

چطور Docker Image را به Release مشخص مرتبط کنیم؟

> در CI Source Commit SHA رو در Artifact Metadata و Image Label یا Tag ثبت و Digest تغییرناپذیر رو برای Deploy ذخیره می‌کنم. با Release Tag ارتباط نسخه و Commit قابل ردیابیه. شناسه git commit، version، digest image و build metadata را در pipeline و release record مرتبط می‌کنم.

**Example** در Incident از Pod Image Digest به Build، Commit و PR می‌رسم تا Diff نسخه خراب رو پیدا کنم.

**Follow-up** OCI labels، git SHA، immutable artifact، CI provenance.

## 1590. Tags and versions — Why keep a changelog?

چرا Changelog نگه داریم؟

> Changelog خلاصه تغییرات قابل مشاهده برای کاربران و عملیات رو ثبت می‌کنه. برای Release، Migration، Breaking Change و Fix امنیتی کمک می‌کنه تیم اثر Deploy رو بفهمه. Changelog تغییرات مهم برای مصرف‌کننده مانند قابلیت، اصلاح و breaking change را در release جمع می‌کند.

**Example** در v2.4 Migration جدید و تغییر Endpoint قدیمی رو همراه نسخه و اقدام لازم توضیح می‌دم.

**Follow-up** SemVer، Release Notes، Conventional Commits.

## 1591. Repository hygiene — Why can an ignored file still appear in a diff?

چرا فایلی که Ignore شده هنوز در Diff دیده می‌شود؟

> .gitignore روی فایل Untracked اثر می‌ذاره؛ اگر فایل از قبل Tracked باشه تغییرش همچنان دیده می‌شه. برای خارج کردن از Index باید تصمیم آگاهانه گرفت. gitignore معمولاً فایل untracked را تحت تأثیر قرار می‌دهد. فایل از قبل tracked همچنان در index است و تغییرش گزارش می‌شود.

**Example** اگر dist قبلاً Commit شده، اضافه کردن به .gitignore کافی نیست. git rm --cached با بررسی Scope و حفظ فایل محلی لازم می‌شه.

**Follow-up** Tracked files، git rm --cached، ignore rule.

## 1592. Repository hygiene — How do you learn which rule ignored a path?

چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟

> git check-ignore -v <path> نشون می‌ده چه Patternی و از کدوم فایل باعث Ignore شدن شده. برای فایل Tracked می‌شه با --no-index بررسی کرد. git check-ignore -v مسیر فایل rule و محل تعریف آن را نشان می‌دهد. قواعد negation و precedence دلیل رفتار را مشخص می‌کنند.

**Example** وقتی Migration جدید در git status دیده نمی‌شه، check-ignore -v مسیر رو بررسی می‌کنم.

```bash
git check-ignore -v -- .env
```

**Follow-up** .gitignore، global excludes، .git/info/exclude.

## 1593. Repository hygiene — What does gitattributes control?

gitattributes چه رفتاری را کنترل می‌کند؟

> .gitattributes ویژگی‌های Pathها مانند Text/Binary، Line Ending، Diff/Merge Driver و Filter رو تنظیم می‌کنه. باعث رفتار سازگارتر بین محیط‌ها می‌شه. gitattributes نحوه برخورد Git با مسیرها، مانند text normalization، merge و diff filter را مشخص می‌کند.

**Example** برای Shell Scriptها eol=lf و برای فایل Binary diff غیرفعال یا Git LFS Filter تنظیم می‌کنم.

**Follow-up** CRLF/LF، merge driver، Git LFS، text normalization.

## 1594. Repository hygiene — Why use Git LFS?

Git LFS چه کاربردی دارد؟

> Git LFS فایل حجیم رو با Pointer کوچک در Git و محتوای واقعی در LFS Storage مدیریت می‌کنه. Clone تاریخچه Git سبک‌تر می‌شه ولی برای Build به دسترسی LFS Object نیاز هست. LFS در repo pointer کوچک ذخیره و محتوای فایل بزرگ را خارج از object store معمولی نگه می‌دارد. fetch و quota و retention LFS اهمیت دارند.

**Example** برای Asset مدل بزرگ از LFS Track استفاده و CI رو با Fetch محتوا تنظیم می‌کنم.

**Follow-up** LFS pointer، Storage quota، migration، artifact registry.

## 1595. Repository hygiene — What if a credential was committed?

اگر Credential داخل Git Commit شده باشد چه کنیم؟

> اگر Credential وارد Commit شد، اول Key رو Rotate/Revoke می‌کنم چون History ممکنه Clone شده باشه. سپس Scope افشا، Log و History Rewrite هماهنگ در صورت نیاز رو مدیریت می‌کنم. حذف فایل در Commit جدید کافی نیست.

**Example** API Key افشاشده رو از Secret Manager ابطال و Secret Scan در CI و Repo فعال می‌کنم.

**Follow-up** git filter-repo، Incident Response، secret scanning و rotation.

## 1596. Pull request workflow — Why keep PRs small?

چرا PRها را کوچک نگه داریم؟

> PR کوچک بررسی Intent، Risk و Test رو سریع‌تر می‌کنه و احتمال Conflict و خطای Review رو کاهش می‌ده. باید یک تغییر قابل Merge مستقل داشته باشه. PR کوچک با هدف مشخص review، تست، یافتن regression و conflict resolution را آسان‌تر می‌کند. وابستگی‌ها در ترتیب مشخص ارائه می‌شوند.

**Example** Refactor بزرگ Payment رو به استخراج Interface، افزودن Implementation و Switch با Feature Flag تقسیم می‌کنم.

**Follow-up** Atomic changes، review latency، stacked PR.

## 1597. Pull request workflow — What belongs in the PR description?

توضیحات Pull Request چه اطلاعاتی داشته باشد؟

> PR Description باید مشکل، دلیل تغییر، Scope، تست انجام‌شده و ریسک Deploy/DB Migration رو توضیح بده. Reviewer باید بدون Chat Context بتونه تغییر رو ارزیابی کنه. توضیح PR باید هدف، تغییر رفتار، روش تست، اثر قابل توجه و در صورت نیاز migration یا rollout را مشخص کند.

**Example** برای افزودن Index توضیح می‌دم کدوم Query کند بوده، EXPLAIN چه تغییری کرده و Migration/Rollback Plan چیه.

**Follow-up** Issue link، Test evidence، rollout plan.

## 1598. Pull request workflow — What does a merge queue solve?

Merge Queue چه مشکلی را حل می‌کند؟

> Merge Queue PRهای آماده رو روی Base به‌روز با ترکیب موردنظر CI تست می‌کنه و به ترتیب ادغام می‌کنه. از سبز بودن PRهای مستقل ولی خراب شدن main بعد ترکیب جلوگیری می‌کنه. Merge queue نتیجه ترکیب PR با target branch جاری و PRهای قبل در صف را تست می‌کند. سپس تغییر مطابق policy وارد branch می‌شود.

**Example** دو PR مستقل روی API Contract پاس شدن؛ Merge Queue روی Base شامل PR قبلی تست می‌گیره تا Conflict معنایی معلوم بشه.

**Follow-up** Required checks، integration CI، branch protection.

## 1599. Pull request workflow — When is squash merge suitable?

چه زمانی Squash Merge مناسب است؟

> Squash Merge کل تغییرات PR رو در یک Commit روی مقصد ثبت می‌کنه. History مقصد ساده و Revert سطح Feature راحت می‌شه اما Commitهای جزئی PR در Branch مقصد باقی نمی‌مونن. Squash merge مجموعه commitهای PR را به یک commit روی target تبدیل می‌کند و برای حفظ تاریخچه feature در سطح کار مفید است.

**Example** برای Feature با WIP Commit زیاد، یک Squash Commit با Message دقیق و لینک PR می‌سازم.

**Follow-up** Merge commit، rebase merge، traceability.

## 1600. Pull request workflow — How do you measure review bottlenecks?

چطور گلوگاه‌های Code Review را اندازه بگیریم؟

> برای سنجش Bottleneck Review زمان از Open PR تا اولین Review، زمان Update تا Merge، اندازه Diff و تعداد رفت‌وبرگشت‌ها رو بررسی می‌کنم. Metric رو برای بهبود فرآیند می‌سنجم و کیفیت Review رو هم لحاظ می‌کنم.

**Example** اگر PRهای بزرگ سه روز منتظر Reviewer می‌مونن، Scope کوچک‌تر، Code Ownership و Review SLA تیمی تعریف می‌کنم.

**Follow-up** Lead time، cycle time، review queue، team metrics.

## 1696. How does Git manage changes internally?

معماری داخلی Git چگونه کار می‌کند؟ تفاوت Working Directory، Staging Area و Repository چیست؟

> Git سه فضای اصلی داره: Working Directory محل تغییر فایل‌ها، Staging Area محل آماده‌سازی تغییرات برای Commit و Repository محل نگهداری Objectها و تاریخچه هست. با `git add` محتوای فایل به‌صورت Blob ذخیره و Index به آن اشاره می‌کنه. با `git commit` یک Commit Object ساخته می‌شه که به Tree و Commit والد اشاره داره.

**Example** سه فایل تغییر کردن ولی فقط git add src/user.service.ts رو اجرا می‌کنم و دقیقاً همون تغییر رو با git commit ثبت می‌کنم.

**Follow-up** Git Objects چیست؟ · تفاوت HEAD و Branch چیست؟

**کلیدواژه‌ها** Working Directory، Staging Area، Index، Repository، Atomic Commit

## 1697. What are the four main Git objects?

چهار نوع اصلی Git Object یعنی Blob، Tree، Commit و Tag را توضیح دهید.

> Blob محتوای فایل رو نگهداری می‌کنه. Tree ساختار دایرکتوری و ارجاع به Blobها و Treeهای دیگر رو نگهداری می‌کنه. Commit به یک Tree، Commitهای والد و اطلاعاتی مانند Author و Message اشاره می‌کنه. Tag برای نام‌گذاری یک نسخه یا Object مشخص استفاده می‌شه. Git مبتنی بر Snapshot است، نه ذخیره صرفاً Diff تغییرات؛ البته برای بهینه‌سازی از مکانیزم‌هایی مانند Delta Compression استفاده می‌کنه.

**Example** git cat-file -p HEAD به Tree و Parent اشاره می‌کنه. git ls-tree HEAD محتوای Snapshot رو نشون می‌ده. Annotated Tag خودش یک Object هست.

**Follow-up** Lightweight Tag و Annotated Tag چه تفاوتی دارند؟ · Git Hash چگونه تولید می‌شود؟

**کلیدواژه‌ها** Blob، Tree، Commit، Tag، Snapshot، Object Database

## 1698. What are HEAD and Detached HEAD?

مفهوم HEAD چیست؟ تفاوت HEAD، Branch و Detached HEAD را توضیح دهید.

> HEAD یک Reference است که موقعیت فعلی Checkout رو مشخص می‌کنه. در حالت معمول به Branch فعلی اشاره داره و Branch نیز به آخرین Commit خود اشاره می‌کنه. در Detached HEAD مستقیماً روی یک Commit قرار می‌گیریم. اگر در این وضعیت Commit جدیدی ایجاد کنیم، Commit ساخته می‌شه اما Branch معمولی به‌صورت خودکار به آن اشاره نمی‌کنه.

**Example** اگر روی git switch --detach <hash> تغییر مفید ساختم، با git switch -c recovered قبل از ترک Detached HEAD یک Ref قابل دسترسی می‌سازم.

```bash
git switch -c feature/recovered-work
```

**Follow-up** تفاوت SHA-1 و SHA-256 چیست؟ · چرا Rebase شناسه Commitها را تغییر می‌دهد؟

**کلیدواژه‌ها** HEAD، Branch، Detached HEAD، Reference، Checkout

## 1699. How does Git identify objects using hashes?

Git چگونه از Hash برای شناسایی Objectها استفاده می‌کند؟ چرا تغییر یک کاراکتر می‌تواند Hash یک Object را تغییر دهد؟

> Git از Content Addressable Storage استفاده می‌کنه؛ یعنی هر Object براساس محتوای خود شناسه دریافت می‌کنه. در محاسبه Hash، نوع Object، اندازه و محتوای آن دخیل هستن. با تغییر محتوا، Hash جدیدی تولید می‌شه. Git به‌صورت سنتی از SHA-1 استفاده می‌کنه و SHA-256 نیز در Repositoryهای جدید پشتیبانی می‌شه.

**Example** git hash-object src/app.ts شناسه Blob رو می‌ده. در Commit تغییر Message یا Parent هم Hash جدید تولید می‌کنه.

**Follow-up** Git Merge و Rebase چه تفاوتی دارند؟ · Three-way Merge چگونه کار می‌کند؟

**کلیدواژه‌ها** Hash، SHA-1، SHA-256، Content Addressable Storage، Integrity

## 1700. How do merge and rebase differ in a team workflow?

فرق merge و rebase چیست؟

> Merge دو تاریخچه رو به هم می‌رساند و ممکن است یک Commit ادغام بسازد. Rebase تغییرات شاخه رو روی مبنای تازه دوباره اعمال می‌کنه، پس شناسه Commitهای بازپخش‌شده عوض می‌شه. برای شاخه شخصی قبل از PR از Rebase استفاده می‌کنم. بازنویسی شاخه مشترک نیاز به هماهنگی داره.

**Example** Feature Branch شخصی رو روی origin/main Rebase می‌کنم و برای Branch مشترک Merge یا Policy تیم رو دنبال می‌کنم.

**Follow-up** Fast-Forward Merge چیست؟ · Three-way Merge چگونه کار می‌کند؟

**کلیدواژه‌ها** Merge، Rebase، History، Fast-Forward، Merge Commit

## 1701. How do you resolve merge conflicts?

Git چگونه Merge Conflict را تشخیص می‌دهد و چطور باید آن را حل کرد؟

> Git معمولاً از Three-way Merge استفاده می‌کنه و سه نسخه Base، Ours و Theirs رو بررسی می‌کنه. اگر تغییرات دو شاخه ناسازگار باشند و Git نتواند نتیجه نهایی رو تشخیص دهد، Conflict ایجاد می‌شه. ابتدا فایل‌های دارای تعارض رو شناسایی می‌کنم، منطق هر دو تغییر رو بررسی می‌کنم، نتیجه مناسب رو پیاده‌سازی می‌کنم و پس از اجرای تست‌ها تغییرات رو Stage می‌کنم.

**Example** با git diff --name-only --diff-filter=U فایل‌ها رو پیدا می‌کنم. منطق هر دو تغییر رو با Test بررسی و فایل حل‌شده رو Stage می‌کنم.

```bash
git diff --name-only --diff-filter=U
git add src/payment.service.ts
git commit
```

**Follow-up** تفاوت Ours و Theirs چیست؟ · چگونه Conflictهای مکرر را کاهش می‌دهیم؟

**کلیدواژه‌ها** Merge Conflict، Three-way Merge، Base، Ours، Theirs

## 1702. What are the differences between reset, revert and restore?

تفاوت Reset، Revert و Restore چیست و هرکدام چه کاربردی دارند؟

> Reset برای جابه‌جایی HEAD و تغییر وضعیت Index و Working Directory استفاده می‌شه. در Soft فقط HEAD جابه‌جا می‌شه، در Mixed علاوه بر HEAD، Index هم بازنشانی می‌شه و در Hard هر سه بخش تغییر می‌کنن. Revert یک Commit جدید برای معکوس کردن اثر Commit قبلی می‌سازد. Restore برای بازگرداندن محتوای فایل‌ها استفاده می‌شه.

**Example** برای Commit اشتباه روی main از git revert <hash> و برای آماده‌سازی دوباره Commit محلی از git reset --soft HEAD~1 استفاده می‌کنم. Hard reset ممکنه تغییرات محلی رو حذف کنه.

```bash
git reset --soft HEAD~1
git revert <commit-hash>
git restore src/app.ts
```

**Follow-up** تفاوت Reset Soft و Mixed چیست؟ · چرا Revert برای Main امن‌تر است؟

**کلیدواژه‌ها** Reset، Revert، Restore، HEAD، Index، Working Directory

## 1703. How can you recover lost commits using reflog?

Git Reflog چیست و چگونه می‌توان Commitهای ازدست‌رفته را بازیابی کرد؟

> Reflog تاریخچه جابه‌جایی Referenceهای محلی رو نگهداری می‌کنه. برخلاف Git Log که Commitهای قابل دسترس از Referenceهای فعلی رو نمایش می‌دهد، Reflog حرکت‌های قبلی HEAD و Referenceها رو نیز ثبت می‌کنه. اگر اشتباهاً Reset انجام داده باشیم، می‌تونیم شناسه Commit قبلی رو پیدا کنیم و یک Branch جدید برای بازیابی آن بسازیم.

**Example** با git reflog شناسه Tip قبلی رو پیدا می‌کنم، با git show بررسی و با git branch recovery <hash> حفظ می‌کنم.

```bash
git reflog
git branch recovery <commit-hash>
```

**Follow-up** تفاوت Git Log و Reflog چیست؟ · Garbage Collection در Git چیست؟

**کلیدواژه‌ها** Reflog، Recovery، Reset، Reference، Garbage Collection

## 1704. How do fetch and pull differ?

تفاوت Git Fetch و Pull چیست؟ Remote Tracking Branch چه کاربردی دارد؟

> Local Branch شاخه موجود در Repository محلی هست. Remote Tracking Branch یک Reference محلی است که آخرین وضعیت شناخته‌شده Branch راه دور رو نگهداری می‌کنه. Fetch اطلاعات جدید رو دریافت می‌کنه و Remote Tracking Branchها رو به‌روزرسانی می‌کنه، اما Branch فعلی رو ادغام نمی‌کنه. Pull معمولاً ابتدا Fetch و سپس Merge یا Rebase انجام می‌دهد.

**Example** git fetch origin رو اجرا و git log HEAD..origin/main رو بررسی می‌کنم؛ سپس طبق Workflow با merge یا rebase ادغام می‌کنم.

```bash
git fetch origin
git log --oneline --graph --all
```

**Follow-up** تفاوت Origin و Upstream چیست؟ · تفاوت Pull با Rebase و Pull با Merge چیست؟

**کلیدواژه‌ها** Fetch، Pull، Remote، Remote Tracking Branch، Origin

## 1705. What are the risks of force push?

تفاوت `git push --force` و `git push --force-with-lease` چیست و چرا Force Push خطرناک است؟

> Force Push برای بازنویسی Reference راه دور استفاده می‌شه و ممکن است Commitهای جدیدی رو که دیگران Push کرده‌اند از تاریخچه Branch حذف کند. Force With Lease قبل از بازنویسی بررسی می‌کنه که Reference راه دور هنوز با مقدار مورد انتظار مطابقت داشته باشد. در تیم چندنفره برای جلوگیری از حذف تغییرات دیگران، Force With Lease رو به Force Push ترجیح می‌دم.

**Example** برای Branch شخصی بعد از Rebase از git push --force-with-lease با Expected Ref معتبر استفاده می‌کنم. main و release Protected هستن.

```bash
git push --force-with-lease
```

**Follow-up** تفاوت Force With Lease و Force چیست؟ · Branch Protection چه مشکلاتی را حل می‌کند؟

**کلیدواژه‌ها** Force Push، Force With Lease، Branch Protection، Remote History

## 1773. What is a Git Blob object?

Blob در Git چیست؟

> Blob محتوای یک فایل رو به شکل Object ذخیره می‌کنه و نام فایل یا Path رو نداره. شناسه Blob از نوع، اندازه و محتوا محاسبه می‌شه؛ فایل‌های دارای محتوای یکسان می‌تونن به همون Blob اشاره کنن. Blob محتوای فایل را بدون نام و مسیر ذخیره می‌کند و با object ID شناخته می‌شود. نام فایل در tree ثبت است.

**Example** با git hash-object src/app.ts شناسه Blob محتوای فایل رو بررسی می‌کنم. تغییر نام بدون تغییر محتوا لزوماً Blob جدید نمی‌سازه.

**Follow-up** Content-addressable storage، Tree و Git Hash.

**کلیدواژه‌ها** Git blob object

## 1774. What is a Git Tree object?

Tree در Git چیست؟

> Tree ساختار یک دایرکتوری رو ثبت می‌کنه. برای هر Entry نام، Mode و شناسه Blob یا Tree زیرشاخه رو نگه می‌داره. Commit به Tree ریشه Snapshot اشاره می‌کنه. Tree فهرست entryهای شامل نام، mode و object ID یک blob، tree یا gitlink را دارد. این ساختار snapshot دایرکتوری را می‌سازد.

**Example** git ls-tree HEAD رو برای دیدن Objectهای دایرکتوری ریشه Commit اجرا می‌کنم.

**Follow-up** Blob، Commit، File Mode و Snapshot.

**کلیدواژه‌ها** Git tree object

## 1775. What is a Git Commit object?

Commit Object در Git چیست؟

> Commit به Tree مربوط به Snapshot، Parentهای قبلی، Author، Committer و Message اشاره می‌کنه. چون شناسه از این محتوا ساخته می‌شه، تغییر Parent یا Message شناسه جدید ایجاد می‌کنه. Commit object به root tree و parentها همراه author، committer، timestamp و message اشاره دارد. merge commit می‌تواند چند parent داشته باشد.

**Example** git cat-file -p HEAD اطلاعات Commit و Tree رو نشون می‌ده. در Merge Commit معمولاً دو Parent داریم.

**Follow-up** Commit DAG، SHA، Rebase و Amend.

**کلیدواژه‌ها** Git commit object parent tree

## 1776. What is a Git Tag object?

Tag در Git چیست؟

> Tag برای علامت‌گذاری یک Object مشخص مثل نسخه منتشرشده استفاده می‌شه. Lightweight Tag فقط Ref هست ولی Annotated Tag یک Object جدا با Tagger، Message و Target داره و می‌تونه امضاشده باشه. Annotated tag object شامل هدف، نوع، نام tag، tagger و message و گاهی signature است. lightweight tag تنها ref است.

**Example** برای انتشار v2.3.0 از git tag -a v2.3.0 -m 'Release 2.3.0' استفاده می‌کنم و CI رو به همون Commit/Image وصل می‌کنم.

**Follow-up** Annotated vs Lightweight، signed tag، Release و immutability.

**کلیدواژه‌ها** Git tag object annotated lightweight

## 1777. What does git cherry-pick do?

Cherry-pick در Git چیست و چه زمانی استفاده می‌شود؟

> cherry-pick اثر تغییر Commit مشخص رو روی Branch فعلی اعمال می‌کنه و معمولاً Commit جدید با Parent و Hash جدید می‌سازه. برای Backport مناسب هست و ممکنه Conflict ایجاد کنه. Cherry-pick تغییر یک commit را روی HEAD فعلی اعمال و معمولاً commit تازه می‌سازد. ممکن است conflict یا تغییر hash رخ دهد.

**Example** برای اصلاح امنیتی روی release/2.x، Commit اصلاحی main رو با git cherry-pick -x <hash> منتقل می‌کنم و تست نسخه قدیمی رو اجرا می‌کنم.

**Follow-up** Conflict، --continue، --abort، -x و Duplicate changes.

**کلیدواژه‌ها** git cherry-pick backport

## 1778. What does squash do during interactive rebase?

دستور squash در Interactive Rebase چه کاری انجام می‌دهد؟

> squash تغییرات Commit فعلی رو با Commit قبلی ترکیب می‌کنه و امکان ویرایش Commit Message ترکیبی رو می‌ده. نتیجه Commit جدید با شناسه جدیده و برای مرتب‌سازی تاریخچه Branch شخصی قبل PR کاربرد داره. در interactive rebase، squash تغییر commit را با commit قبلی ترکیب می‌کند و message نهایی قابل ویرایش است. ترتیب مهم است.

**Example** در git rebase -i HEAD~3، Commit اول pick و دو Commit اصلاحی squash می‌شن تا یک تغییر منطقی باقی بمونه.

**Follow-up** fixup، pick، reword، History Rewrite.

**کلیدواژه‌ها** git rebase interactive squash

## 1779. What does fixup do during interactive rebase?

دستور fixup در Interactive Rebase چیست؟

> fixup مثل squash تغییرات Commit رو با قبلی ترکیب می‌کنه ولی در حالت معمول Message Commit اصلاحی رو کنار می‌ذاره. با git commit --fixup و rebase --autosquash می‌تونم اصلاح کوچک رو به Commit هدف وصل کنم.

**Example** بعد از Review روی Commit افزودن Validation، یک Fixup ایجاد و قبل از Merge تاریخچه شخصی رو Autosquash می‌کنم.

**Follow-up** squash، autosquash، fixup -c، Branch Protection.

**کلیدواژه‌ها** git fixup autosquash rebase

## 1780. What does drop do during interactive rebase?

دستور drop در Interactive Rebase چیست؟

> drop یک Commit رو از فهرست Rebase حذف می‌کنه تا اثر اون در Series جدید دوباره اعمال نشه. چون Commitهای بعدی ممکنه به تغییرش وابسته باشن، نتیجه نهایی رو با Diff و Test بررسی می‌کنم. drop commit انتخاب‌شده را از سری replay کنار می‌گذارد. commitهای بعدی که به تغییر آن وابسته‌اند ممکن است conflict ایجاد کنند.

**Example** یک Commit موقت Debug Log در Branch شخصی دارم و با drop حذفش می‌کنم. اگر تاریخچه منتشر شده باشه با تیم هماهنگ می‌کنم.

**Follow-up** History Rewrite، Reflog، Revert و rebase --abort.

**کلیدواژه‌ها** git drop interactive rebase

## 1781. How would you choose a Git workflow and commit strategy for a real backend project?

برای یک پروژه واقعی چندتیمی Backend چه Git Workflow و Commit Strategy انتخاب می‌کنید؟

> بر اساس تعداد Release و تیم، Trunk-based Development با Branch کوتاه‌عمر، PR کوچک، Protected Main و CI اجباری انتخاب خوبی برای Release مستمره. Commitها رو Atomic و Message رو معنادار می‌نویسم. برای نسخه‌های پشتیبانی‌شده Release Branch جدا و Hotfix با Backport کنترل‌شده دارم. Tag و Image Digest رو به Deploy وصل می‌کنم.

**Example** در SaaS با سه تیم، Feature Flag برای قابلیت ناتمام و Merge Queue برای جلوگیری از خرابی main می‌ذارم و هر PR شامل تست و Migration Plan هست.

**Follow-up** GitFlow، Trunk-based، Conventional Commits، Squash Merge، Release Branch.

**کلیدواژه‌ها** Git workflow commit strategy technical lead trunk based

## 1782. What are Git Hooks and where should they be enforced?

Git Hooks چیست و چگونه در تیم استفاده می‌شود؟

> Hook Script در نقطه مشخصی از عملیات Git اجرا می‌شه؛ مثلاً pre-commit، commit-msg یا pre-push. برای Feedback محلی سریع مفیده ولی Client-side Hook ممکنه نصب نشده یا Skip بشه. Policy قابل اتکا رو در CI و Branch Protection اجرا می‌کنم.

**Example** pre-commit فقط lint فایل‌های Stageشده رو می‌گیره و CI تست کامل و Secret Scan رو اجرا می‌کنه.

**Follow-up** Husky، core.hooksPath، pre-receive، --no-verify و CI.

**کلیدواژه‌ها** Git hooks pre-commit commit-msg pre-push

## 1783. What is Git Submodule?

Git Submodule چیست و چه کاربردی دارد؟

> Submodule یک Repository مستقل رو در Path مشخص داخل Repository والد نگه می‌داره. Parent فقط Gitlink به Commit مشخص Submodule و تنظیمات .gitmodules رو ثبت می‌کنه؛ تاریخچه داخلی مستقل باقی می‌مونه. Clone و Update باید Submodule رو هم دریافت کنن.

**Example** برای SDK داخلی با نسخه Pinشده از git submodule update --init --recursive استفاده می‌کنم و تغییر Pointer رو جدا Review می‌کنم.

**Follow-up** Gitlink، .gitmodules، detached HEAD، recursion و dependency version.

**کلیدواژه‌ها** git submodule gitlink .gitmodules

## 1784. What is Git Subtree and how does it differ from Submodule?

Git Subtree چیست و با Submodule چه تفاوتی دارد؟

> Git Subtree محتوای Repository دیگه رو در یک Subdirectory داخل تاریخچه والد ادغام می‌کنه. Clone معمولی محتوا رو داره و نیاز به Init جدا نیست. Synchronization upstream با subtree pull/push انجام می‌شه و ممکنه تاریخچه یا Conflict بیشتری داشته باشیم.

**Example** برای ابزار مشترک نسبتاً ثابت که تیم باید بدون Setup اضافی Clone کنه از subtree استفاده می‌کنم؛ اگر Pin مستقل و مالکیت جدا مهم باشه Submodule رو بررسی می‌کنم.

**Follow-up** git subtree add/pull/push، --squash، Submodule و Monorepo.

**کلیدواژه‌ها** git subtree submodule

## 1785. What is a Git hash and how do you inspect an object's content?

Git Hash چیست و چگونه محتوای Object را بررسی می‌کنید؟

> Git Object ID از Header نوع و اندازه و محتوای Object محاسبه می‌شه و در Repositoryهای معمول SHA-1 یا در قالب SHA-256 استفاده می‌شه. Commit با تغییر Parent یا Metadata شناسه جدید می‌گیره. Hash به Integrity و Content Addressing کمک می‌کنه.

**Example** git rev-parse HEAD شناسه Commit و git cat-file -t HEAD نوع Object رو نشون می‌ده. git cat-file -p HEAD محتوا رو نمایش می‌ده.

**Follow-up** SHA-1، SHA-256، Commit ID، Object Database و Signature.

**کلیدواژه‌ها** git hash sha object content addressable

## 1828. What is git reset and how do soft, mixed and hard differ?

Git Reset چیست و Modeهای Soft، Mixed و Hard چه تفاوتی دارند؟

> در Reset روی Commit مقصد، --soft موقعیت HEAD/Branch رو عوض می‌کنه و Index و Working Tree رو دست نمی‌زنه. --mixed (پیش‌فرض) علاوه بر HEAD، Index رو Reset می‌کنه ولی فایل‌های فعلی باقی می‌مونن. --hard هر سه رو با Commit مقصد مطابق می‌کنه و تغییرات Tracked محلی ممکنه از دست برن. برای History عمومی معمولاً Revert استفاده می‌کنم.

**Example** اگر Commit آخر محلی هنوز Push نشده و می‌خوام دوباره Commit Message یا محتوای Stage رو اصلاح کنم از git reset --soft HEAD~1 استفاده می‌کنم. قبل Hard Reset وضعیت Working Tree رو بررسی می‌کنم.

**Follow-up** git restore، reflog، ORIG_HEAD، Reset path-specific و Revert.

**کلیدواژه‌ها** git reset soft mixed hard HEAD index working directory

## 1829. What is git revert and when should a team use it?

Git Revert چیست و چه زمانی در تیم استفاده می‌شود؟

> Revert تغییرات Commit مشخص رو معکوس و یک Commit جدید ایجاد می‌کنه. History مشترک حذف یا بازنویسی نمی‌شه و اثر اصلاح قابل Audit هست. اگر Commitهای بعدی به تغییرات قبلی وابسته باشن ممکنه Conflict یا Regression رخ بده. برای Merge Commit باید Mainline Parent مشخص بشه.

**Example** بعد از ورود Bug به main، با git revert <commit-hash> یک PR Rollback می‌سازم و سازگاری Migration و وضعیت داده رو جدا بررسی می‌کنم.

**Follow-up** Reset، Revert Merge -m، Revert of Revert، Roll forward.

**کلیدواژه‌ها** git revert rollback revert commit history

## 1830. What is a Git Workflow?

Git Workflow چیست و چه نقشی در همکاری تیم دارد؟

> Git Workflow توافق تیم درباره ساخت Branch، Review، Merge، Release و Rollback هست. Trunk-based با Branchهای کوتاه‌عمر و Integration مداوم برای Release پرتکرار مناسبه. GitFlow با Branchهای feature، develop و release می‌تونه در مدل نشر زمان‌بندی‌شده کاربرد داشته باشه ولی هزینه هماهنگی بیشتری داره.

**Example** تیم Backend با PR کوچک به main، Required CI و Feature Flag کار می‌کنه و یک Release Branch فقط برای نسخه‌های تحت پشتیبانی نگه می‌داره.

**Follow-up** GitFlow، Trunk-based، Release Branch، Merge Queue و Branch Protection.

**کلیدواژه‌ها** git workflow gitflow trunk based branching strategy

## 1831. What is a Commit Strategy for a software team?

Commit Strategy چیست و چطور Commitهای قابل Review و Rollback می‌سازید؟

> Commit Strategy یعنی تغییرات رو به واحدهای منطقی، مستقل و قابل بررسی تقسیم کنیم، پیام روشن داشته باشیم و سیاست Merge/Squash متناسب با پروژه رو مشخص کنیم. این کار Revert، Bisect و پیگیری تغییر را آسان‌تر می‌کنه. Code Formatting، Migration و Business Logic رو اگر مستقل هستن جدا نگه می‌دارم.

**Example** در توسعه Payment Endpoint، ابتدا Migration سازگار، بعد Domain Logic و Test مرتبط، سپس Integration تغییر می‌دن. هر PR باید قابل ساخت و تست باشه و CI روی Commit/PR اجرا بشه.

**Follow-up** Atomic Commit، Conventional Commits، Squash Merge، PR Review.

**کلیدواژه‌ها** git commit strategy atomic commit conventional commits project

## 1985. How does Git differ from GitHub?

تفاوت Git با GitHub چیست؟

> Git ابزار کنترل نسخهٔ توزیع‌شده است و تاریخچهٔ تغییرات را مدیریت می‌کند. GitHub یک سرویس میزبانی مخزن Git است که امکاناتی مثل Pull Request، مدیریت Issue و همکاری تیمی هم دارد. می‌توان بدون GitHub از Git استفاده کرد.

**Example** روی سیستم بدون اینترنت با git commit تاریخچه محلی رو ثبت می‌کنم. بعداً همان مخزن رو روی GitHub می‌فرستم و PR می‌سازم.

**Follow-up** Distributed version control، remote، GitHub، pull request.

**کلیدواژه‌ها** Distributed version control، remote، GitHub، pull request

## 1996. How do you respond when credentials leak into Git history?

کلید یک سرویس در تاریخچهٔ Git و چند نسخهٔ کپی‌شده منتشر شده است. ترتیب اقدامات چیست؟

> اول کلید افشاشده را لغو یا جایگزین می‌کنم و با شواهد Audit محدودهٔ استفاده و دسترسی را بررسی می‌کنم. سپس با هماهنگی مالک مخزن، پاک‌سازی تاریخچه و به‌روزرسانی شاخه‌ها را انجام می‌دهم. حذف فایل یا بازنویسی تاریخچه تضمین حذف تمام کپی‌ها نیست. اسکن Secret و محدودکردن دسترسی باید از تکرار حادثه جلوگیری کند.

**Example** کلید منتشرشده را فوراً Revoke می‌کنم، Audit را بررسی می‌کنم و پس از هماهنگی، تاریخچه را پاک‌سازی و Secret Scanning را فعال می‌کنم.

**Follow-up** secret leak، Git history، credential rotation، secret scanning.

**کلیدواژه‌ها** secret leak، Git history، credential rotation، secret scanning

## 2001. How do you reduce merge conflicts from long-lived branches across teams?

چند تیم به دلیل شاخه‌های طولانی‌مدت هر هفته با Merge Conflict مواجه می‌شوند. راهبرد اصلاح چیست؟

> ابتدا مدت عمر شاخه‌ها، زمان تحویل و دلایل جداسازی Releaseها را اندازه می‌گیرم. به‌تدریج تغییرات کوچک و ادغام مکرر در شاخهٔ اصلی، Feature Flag، مالکیت کد و تست خودکار را جایگزین می‌کنم. برای نسخه‌های نیازمند پشتیبانی شاخهٔ کوتاه و سیاست Backport مشخص می‌گذارم. موفقیت را با زمان تحویل، نرخ تعارض و خطاهای انتشار می‌سنجم.

**Example** Feature سه‌هفته‌ای را به PRهای کوچک پشت Flag تقسیم می‌کنم و روزانه شاخه اصلی را ادغام می‌کنم تا Divergence کاهش پیدا کند.

**Follow-up** trunk based development، feature flag، merge conflict، branch strategy.

**کلیدواژه‌ها** trunk based development، feature flag، merge conflict، branch strategy

## 2002. How do you accelerate CI in a large monorepo without weakening merge checks?

در Monorepo با صدها Package چگونه سرعت CI را بالا می‌بری بدون اینکه صحت Merge کاهش یابد؟

> گراف وابستگی Packageها و ورودی‌های Build و Test را مدل می‌کنم. تست و Build بخش‌های واقعاً تحت‌تأثیر را در Merge اجرا می‌کنم و Artifact Cache با کلید مشتق‌شده از ورودی‌ها به‌کار می‌برم. تست‌های گستردهٔ لازم قبل از Release باقی می‌مانند. مالکیت مسیرها، بررسی تغییر قرارداد و سنجهٔ خطای فراریافته برای کنترل کیفیت تعریف می‌شود.

**Example** تغییر package shared-auth باعث اجرای تست مصرف‌کنندگان مستقیم و غیرمستقیم می‌شود، حتی اگر فایل سرویس آن‌ها تغییر نکرده باشد.

**Follow-up** monorepo، affected builds، dependency graph، CI cache، merge gate.

**کلیدواژه‌ها** monorepo، affected builds، dependency graph، CI cache، merge gate

## 2003. How do you govern Git releases and backports across supported versions?

برای انتشار Artifact و Hotfix چند نسخهٔ پشتیبانی‌شده چه استاندارد Git پیشنهاد می‌دهی؟

> Tagهای انتشار را تغییرناپذیر و به Commit و Artifact بررسی‌شده متصل می‌کنم. شاخه‌های پشتیبانی نسخه و سیاست Backport، تست سازگاری و تأیید مالک مشخص دارند. هر اصلاحیه در نسخهٔ اصلی و نسخه‌های متأثر بررسی می‌شود. انتشار نسخه باید بازتولیدپذیر، قابل Audit و دارای مسیر بازگشت باشد؛ صرف نام Tag اصالت Artifact را تضمین نمی‌کند.

**Example** برای نسخه v2.3.1 یک Tag امضاشده و Artifact با Digest ثابت دارم؛ Hotfix با PR و تست سازگاری به شاخه v1 هم Backport می‌شود.

**Follow-up** release branch، backport، signed tag، signed commit، artifact provenance.

**کلیدواژه‌ها** release branch، backport، signed tag، signed commit، artifact provenance

## 2041. How do you isolate a monorepo regression with git bisect and dependency-aware tests?

در یک monorepo، تغییر یک package باعث شکست build چند سرویس شده است. چگونه با git bisect، تست‌های هدفمند و بررسی dependency graph، commit ایجادکننده regression را پیدا می‌کنید؟

> ابتدا یک Commit سالم و Commit خراب مشخص می‌کنم و با git bisect محدوده را نصف می‌کنم. تست هدفمند package و همه مصرف‌کنندگان تحت‌تأثیر را به اسکریپت bisect می‌دهم تا نتیجه هر Commit قابل تکرار باشد. اگر Commit قابل Build نیست، آن را skip می‌کنم و در پایان Commit مظنون را با اجرای تست مستقل، Diff و Dependency Graph تأیید می‌کنم. تغییر Regression را در شاخه جدا اصلاح و تست بازگشتی اضافه می‌کنم.

**Example** تغییر package مشترک فقط در سرویس پرداخت شکست ایجاد می‌کند. اسکریپت تست پرداخت به انتخاب Commit معیوب کمک می‌کند بدون اجرای تمام تست‌ها در هر مرحله.

**Follow-up** git bisect، monorepo، dependency graph، regression test.

**کلیدواژه‌ها** git bisect، monorepo، dependency graph، regression test

## 2042. How do merge commits, squash merges and rebase merges affect multi-release collaboration?

تفاوت merge commit، squash merge و rebase merge را از نظر traceability، حفظ اطلاعات همکاری، release و backport مقایسه کنید. برای تیمی با چند release branch چه سیاستی پیشنهاد می‌دهید؟

> Merge Commit ساختار شاخه و نقطه ادغام را حفظ می‌کند و برای Audit و first-parent مناسب است. Squash Merge یک Commit منطقی برای PR ایجاد می‌کند و Revert یا Backport سطح Feature را ساده‌تر می‌کند، ولی Commits جزئی را روی مقصد حفظ نمی‌کند. Rebase Merge Commitها را با والدهای جدید روی مقصد قرار می‌دهد و History خطی با شناسه جدید می‌سازد. برای Release Branchها سیاستی یکسان برای Commitهای Atomic، PR Link و Backport انتخاب می‌کنم و Branch عمومی را بازنویسی نمی‌کنم.

**Example** اگر اصلاحیه پرداخت در چند نسخه لازم است، یک Commit مستقل و قابل Cherry-pick می‌سازم و Traceability آن را از PR و شماره Issue حفظ می‌کنم.

**Follow-up** merge commit، squash merge، rebase merge، backport، traceability.

**کلیدواژه‌ها** merge commit، squash merge، rebase merge، backport، traceability
---
برای مطالعهٔ بیشتر · [Git](https://git-scm.com/docs) · [Rebase](https://git-scm.com/docs/git-rebase) · [Git objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) · [Git Hooks](https://git-scm.com/docs/githooks) · [Submodule](https://git-scm.com/docs/git-submodule) · [Reset](https://git-scm.com/docs/git-reset)

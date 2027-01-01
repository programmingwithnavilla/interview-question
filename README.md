# Backend Interview Notes

فایل [index.html](index.html) را با مرورگر باز کن. [فهرست زیردسته‌ها و کلیدواژه‌ها](keyword-index.md) هر ۱۷ فصل و 173 زیردسته را همراه با پیوند سؤال‌ها نشان می‌دهد. جست‌وجو، جواب‌ها و مثال‌ها آفلاین‌اند. فقط پیوند منابع به اینترنت نیاز دارد. [مرور ۵۰ سؤال](quick-50.md) نسخهٔ کوتاه است. [سؤال‌های تکمیلی Messaging و NestJS](messaging-nest-drills.md) برای مرور تنظیمات، Event-driven Architecture و Circular Dependency است. [۳۰ سؤال Senior JavaScript](javascript-senior-30.md) و [۳۰ سؤال TypeScript](typescript-senior-30.md)، [۱۰ سؤال Expert TypeScript](typescript-expert-10.md) و [Must Review](must-review.md) و [Pattern Essentials](design-patterns-essentials.md)، [Database Essentials](database-essentials.md) و [Architecture Essentials](architecture-essentials.md) و [NestJS Tech Lead 20](nestjs-tech-lead-20.md) مجموعه‌های ویژه مرور آزمون‌اند. [ده سؤال منتخب از هر فصل](priority-160.md) برای مرور هر ۱۷ فصل است.

- با گزینهٔ Top 10 per topic، ده سؤال منتخب هر فصل را ببین. برای مرور فقط یک موضوع، همان فصل را از فهرست انتخاب کن. این انتخاب بر اساس موضوع‌های ارزیابی و کاربرد عملی است و احتمال آماری سؤال‌های آزمون را نشان نمی‌دهد.
- برای دیدن یک شمارهٔ مشخص، قبل از آن # بگذار، مثلاً #079. شماره‌های اصلی برای حفظ Bookmark ثابت مانده‌اند. سؤال‌های تازه‌ای که شماره تکراری داشتند در Git به 1696–1705، در Security به 1706–1725 و در System Design به 1726–1745 منتقل شدند.
- با / یا Ctrl+K کادر جست‌وجو را فعال کن. جواب اولین نتیجه همان لحظه در بخش Answer باز می‌شود. با ↑ و ↓ در کادر جست‌وجو یا فهرست نتیجه‌ها بین سؤال‌ها حرکت کن. با Enter روی جواب برو، با Ctrl+Enter آن را کپی کن و با Esc عبارت را پاک کن.
- Alt+↑ و Alt+↓ از هر بخش سؤال قبلی یا بعدی را نشان می‌دهند. در دسکتاپ Focus answer پنل جواب را بزرگ می‌کند. در موبایل از تب Results برای انتخاب سؤال و تب Answer برای خواندن استفاده کن.
- از فهرست سمت چپ فصل و از Subtopic زیردسته را انتخاب کن. Interview drills سؤال‌های تکمیلی، JavaScript 30 مجموعه اصلی ۳۰ سؤال، TypeScript 30 مجموعه ۳۰ سؤال، TypeScript Expert 10 مجموعه ۱۰ سؤال پیشرفته، Pattern Essentials مجموعه 81 سؤال مفهومی و سناریومحور، Database Essentials مجموعه 40 سؤال دیتابیس، Architecture Essentials مجموعه 19 سؤال معماری، NestJS Tech Lead 20 مجموعه مرور ۲۰ سؤال فایل ارائه‌شده و Must Review مباحث انتخاب‌شده از must.md را نمایش می‌دهد. All questions کل بانک را باز می‌کند. Clear filters فیلترها را حذف می‌کند و عبارت را در کادر جست‌وجو نگه می‌دارد.
- حالت Keywords همهٔ کلمه‌های مهم را در عنوان، کلیدواژه و دسته می‌گردد. برای نمونه، TypeORM N+1، «ترتیب گارد»، «پرداخت تکراری» یا «باینری سرچ» را امتحان کن.
- برای تطبیق یک عبارت، آن را داخل گیومه قرار بده یا Exact phrase را انتخاب کن. حالت Full text متن پاسخ، مثال و کد را هم جست‌وجو می‌کند. برای آغاز جست‌وجوی آفلاین نیازی به اتصال اینترنت نیست.
- پاسخ کوتاه را با یک مثال، محدودیت یا معیار سنجش تکمیل کن. در فصل‌های سناریومحور، صورت مسئله یک بار پیش از پاسخ‌های مرتبط نوشته شده است. زمان‌سنج اختیاری است. Bookmark سؤال را ذخیره می‌کند و Recent answers آخرین سؤال‌هایی را که انتخاب یا کپی کردی نشان می‌دهد. این دو فهرست در صورت اجازهٔ مرورگر روی همین دستگاه ذخیره می‌شوند.
- این بانک تألیفی بر اساس سرفصل‌ها و بازخورد ارزیابی است. هر سؤال صورت فارسی و انگلیسی دارد. ۱۶۰۰ سؤال پایه در مجموع و 509 سؤال تکمیلی در فصل‌های مختلف وجود دارند. ستاره یعنی انتخاب برای مرور، بدون پیش‌بینی سؤال واقعی. نمونه‌کدهای فریم‌ورک به مدل، تنظیمات و وابستگی‌های پروژه نیاز دارند.

## Five documented examples

- 152 · How do you handle duplicate and out-of-order Amazon S3 events? [AWS Storage Blog](https://aws.amazon.com/blogs/storage/manage-event-ordering-and-duplicate-events-with-amazon-s3-event-notifications/)
- 153 · How do you recover from a Prisma migration blocked by duplicate emails? [Prisma Migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/patching-and-hotfixing)
- 154 · Why can sorted search results skip or repeat items between pages? [Elastic Docs](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results)
- 053 · How does an idempotency key prevent a duplicate charge after a timeout? [Shopify Engineering](https://shopify.engineering/building-resilient-graphql-apis-using-idempotency)
- 071 · Why might an order disappear immediately after a successful write? [GitHub incident](https://github.blog/news-insights/company-news/github-availability-report-december-2020/)

## Topics (2109 questions)

- [Messaging and Event-Driven Systems](topics/01-messaging.md) (159)
- [ORM, TypeORM and Prisma](topics/02-orm.md) (106)
- [Algorithms and Data Structures](topics/03-algorithms.md) (108)
- [Web Services and WebSockets](topics/04-web.md) (105)
- [System Design](topics/05-system.md) (140)
- [NestJS](topics/06-nest.md) (148)
- [JavaScript and Node.js](topics/07-javascript.md) (125)
- [Application Architecture](topics/08-architecture.md) (119)
- [DevOps and Kubernetes](topics/09-devops.md) (106)
- [Databases](topics/10-database.md) (140)
- [Caching and Redis](topics/11-cache.md) (105)
- [Design Patterns and Modular Architecture](topics/12-patterns.md) (181)
- [Node.js Performance](topics/13-performance.md) (107)
- [Web Security](topics/14-security.md) (146)
- [Testing](topics/15-testing.md) (115)
- [Git and Version Control](topics/16-git.md) (134)
- [TypeScript](topics/17-typescript.md) (65)

## Editing

فایل‌های topics را با الگوی موجود و شمارهٔ یکتا ویرایش کن. با اجرای `node src/build.mjs` از ریشهٔ پروژه، HTML، فایل‌های مرور و فهرست بازسازی می‌شوند. برای استفاده از HTML نیازی به Node نیست.

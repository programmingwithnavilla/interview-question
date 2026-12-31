# DevOps and Kubernetes

## 108. How do you deploy a NestJS application across multiple Kubernetes pods? ★

چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟

> برای سه پاد از یک image و یک Deployment با سه replica استفاده می‌کنم. Service درخواست‌ها را بین پادهای آماده پخش می‌کند. اگر نشست کاربر در حافظهٔ پاد اول بماند، درخواست بعدی روی پاد دوم به مشکل می‌خورد. پس وضعیت مشترک را بیرون پاد و اجرای migration را در یک Job جدا نگه می‌دارم.

اگر سه Pod هر کدام cron ارسال صورتحساب داشته باشند سه بار اجرا می‌شود. زمان‌بندی را از API جدا و اثر را با کلید یکتا کنترل می‌کنم. برای تحمل خرابی، پادها را بین node و zone پخش می‌کنم. دستورات زیر برای Deployment موجود و بدون HPA هستند.

```bash
kubectl scale deployment/orders --replicas=3
kubectl rollout status deployment/orders
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

**کلیدواژه‌ها** kubernetes k8s deployment service ingress چند پاد چندین پاد کوبرنتیز replica replicas scaling

## 109. How do you manage zero-downtime deployment and rollback? ★

چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟

> در انتشار تدریجی اول باید پاد جدید واقعاً آماده شود و بعد پاد قبلی از مدار خارج شود. اگر منابع کافی داشته باشم maxUnavailable را صفر و maxSurge را یک می‌گذارم. نسخهٔ قبلی باید با schema جدید هم کار کند تا برگشت به آن ممکن باشد.

دو نسخه باید با schema مشترک کار کنند. اگر p95 یا خطای 5xx بدتر شد انتشار را متوقف و image را برمی‌گردانم. rollback برنامه migration دیتابیس را برنمی‌گرداند. در canary ابتدا سهم کوچکی از ترافیک را می‌سنجم.

**کلیدواژه‌ها** rolling update zero downtime canary blue green graceful shutdown drain readiness deployment

## 110. How do readiness, liveness and startup probes differ?

تفاوت readiness و liveness و startup probe چیست؟

> readiness می‌گوید الان می‌توان به این پاد درخواست داد یا نه. اگر liveness چند بار پشت سر هم شکست بخورد، container دوباره راه‌اندازی می‌شود. startup برای برنامه‌ای است که بالا آمدنش طول می‌کشد تا دو بررسی دیگر زودتر از موعد شروع نشوند.

اگر دیتابیس مشترک قطع شود و liveness همه به آن متصل باشد، همه بی‌جهت restart می‌شوند. زنده بودن پردازش را از امکان ارائهٔ سرویس جدا می‌کنم.

**کلیدواژه‌ها** health check healthcheck پروب سلامت آماده زنده

## 111. How does the Horizontal Pod Autoscaler choose a replica count?

HPA چگونه تعداد پاد را تغییر می‌دهد؟

> HPA وضعیت فعلی را با هدف مقایسه می‌کند. مثلاً اگر چهار پاد به‌طور متوسط ۹۰٪ CPU درخواستی‌شان را مصرف کنند و هدف ۶۰٪ باشد، برآورد اولیه شش پاد است. برای صفی که بیشتر منتظر شبکه است، سن پیام‌ها می‌تواند معیار بهتری از CPU باشد.

در تقریب ساده با ۴ Pod و مصرف ۹۰٪ در برابر هدف ۶۰٪، تعداد مطلوب سقف ۴ ضربدر ۹۰ تقسیم بر ۶۰ یعنی ۶ است. پنجرهٔ پایداری و حداقل و حداکثر روی نتیجه اثر دارند.

**کلیدواژه‌ها** autoscaling cpu requests limits horizontal pod autoscaler metric scale down

## 112. Why can adding pods exhaust database connections?

چرا با زیاد شدن Pod خطای اتصال دیتابیس می‌گیریم؟

> با اضافه شدن هر پاد معمولاً یک pool جدید هم ساخته می‌شود. اگر ده پاد هرکدام ۳۰ اتصال باز کنند، یک DB با سقف ۲۰۰ جواب نمی‌دهد. تعداد اتصال را برای بیشترین تعداد پاد، از جمله زمان rollout، حساب می‌کنم و سهم workerها را هم کنار می‌گذارم.

برای سقف ۲۰۰، رزرو ۴۰ برای سایر مصرف‌کنندگان و حداکثر ۱۰ پردازش API، سقف نظری هر pool برابر ۱۶ است. با زمان انتظار و توان واقعی DB معمولاً از عدد کوچک‌تر شروع می‌کنم.

**کلیدواژه‌ها** connection pool exhaustion too many connections budget postgres

## 113. How do images, containers, pods, Deployments and StatefulSets relate?

فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟

> image بستهٔ آمادهٔ اجراست و container نمونهٔ در حال اجرای آن. Kubernetes یک یا چند container را در Pod زمان‌بندی می‌کند. Deployment پادهای قابل جایگزینی را مدیریت می‌کند. وقتی هر نمونه هویت ثابت و دیسک خودش را بخواهد، StatefulSet را بررسی می‌کنم.

برای API بی‌حالت Deployment کافی است. StatefulSet برای عضو نیازمند هویت پایدار مفید است ولی خودش replication دیتابیس یا backup را حل نمی‌کند.

**کلیدواژه‌ها** داکر کانتینر کوبرنتیس replica set استیت فول

## 114. What should a Node.js CI/CD pipeline include?

یک CI/CD مناسب تیم Node چه مراحلی دارد؟

> وابستگی‌ها را از روی lockfile نصب می‌کنم، بررسی نوع و تست‌ها را اجرا می‌کنم و image را یک بار می‌سازم. همان image را در محیط تست و تولید به کار می‌برم. بعد از انتشار هم یک مسیر واقعی مثل ثبت سفارش را تست می‌کنم.

همان digest تست‌شده را به تولید می‌برم. اگر ثبت سفارش آزمایشی یا SLO خراب شد انتشار متوقف می‌شود. تغییر schema را از حذف نهایی ستون جدا می‌کنم.

**کلیدواژه‌ها** pipeline build deploy docker release integration delivery

## 115. How do you troubleshoot CrashLoopBackOff?

اگر Pod در CrashLoopBackOff باشد چه می‌کنید؟

> به جای اینکه مدام پاد را restart کنم، اول علت خروج آخرین container، لاگ اجرای قبلی و رخدادهای پاد را می‌خوانم. اگر OOMKilled بوده مصرف حافظه را بررسی می‌کنم. اگر probe برنامه را متوقف کرده، زمان شروع و مسیر سلامت را می‌بینم.

اگر OOMKilled و رشد حافظه بعد از هر batch دیده شود، اندازهٔ batch و نگهداری مرجع را بررسی می‌کنم. بالا بردن limit فقط ممکن است زمان بخرد.

```bash
kubectl describe pod orders-abc
kubectl logs orders-abc --previous
kubectl get events --sort-by=.metadata.creationTimestamp
```

**کلیدواژه‌ها** debug oomkilled logs describe pod restart خرابی پاد

## 845. Kubernetes deployment — What does the Deployment reconcile?

**Scenario** نسخهٔ اول API با سه پاد باید به نسخهٔ دوم برسد و حداقل سه نمونهٔ آماده بمانند.

Deployment در Kubernetes چه وضعیتی را Reconcile می‌کند؟

> با مدیریت ReplicaSet وضعیت واقعی پادها را به قالب و تعداد مطلوب نزدیک می‌کند.

## 846. Kubernetes deployment — What triggers a rollout?

چه تغییری Rollout یک Deployment را شروع می‌کند؟

> تغییر template پاد مثل image جدید. تغییر صرف تعداد replica انتشار نسخهٔ تازه نیست.

## 847. Kubernetes deployment — How does maxSurge work?

پراپرتی maxSurge چه کاری انجام می‌دهد؟

> ظرفیت اضافهٔ مجاز هنگام جایگزینی را تعیین می‌کند. یک نمونهٔ اضافه به منابع آزاد نیاز دارد.

## 848. Kubernetes deployment — What does maxUnavailable zero mean?

maxUnavailable برابر صفر چه معنی دارد؟

> در روند به‌روزرسانی برنامه‌ریزی‌شده نباید ظرفیت آماده از تعداد مطلوب کمتر شود.

## 849. Kubernetes deployment — Why can a rollout stall?

چرا Rollout ممکن است متوقف بماند؟

> ظرفیت ناکافی، تصویر نامعتبر یا شکست readiness مانع آماده شدن نمونهٔ تازه می‌شود.

## 850. Kubernetes deployment — How do you monitor the rollout?

چطور پیشرفت Rollout را پایش کنیم؟

> وضعیت انتشار، رخدادها و پاسخ مسیر اصلی را کنار هم می‌سنجم.

```bash
kubectl rollout status deployment/orders
kubectl describe deployment orders
```

## 851. Service discovery — How does a Service find pods?

**Scenario** یک سرویس تعریف شده ولی درخواست‌ها به هیچ پادی نمی‌رسند.

Service در Kubernetes چطور Podها را پیدا می‌کند؟

> سرویس از روی اسم Deployment پادها را پیدا نمی‌کند. selector آن باید با label پادها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice را بررسی می‌کنم.

**Example** اگر label پاد app=orders و selector سرویس app=order باشد، با وجود سه Pod سالم مقصدی پیدا نمی‌شود. پس از تطبیق باید سه نشانی آماده ببینیم.

```bash
kubectl get pods --show-labels
kubectl get svc orders -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=orders
```

## 852. Service discovery — port or targetPort?

فرق port و targetPort در Service چیست؟

> port درگاه Service و targetPort درگاه مقصد روی پاد است.

## 853. Service discovery — Why can a running pod receive no traffic?

چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

> Running به معنی Ready نیست. readiness و شرایط endpoint را بررسی می‌کنم.

## 854. Service discovery — What if Node binds only to localhost?

اگر Node فقط روی localhost گوش بدهد چه می‌شود؟

> درخواست ورودی به IP پاد به listener محلی نمی‌رسد. به رابط مناسب bind می‌کنم.

## 855. Service discovery — How do pods resolve another namespace?

Pod چطور نام Service در Namespace دیگر را Resolve کند؟

> از نام سرویس به همراه namespace مثل inventory.shop استفاده می‌کنم.

## 856. Service discovery — How do you inspect actual backends?

چطور Backend واقعی یک Service را بررسی کنیم؟

> labelها و آدرس endpoint آماده را با پاد واقعی مقایسه می‌کنم.

```bash
kubectl get svc orders -o yaml
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

## 857. Traffic entry — What is ClusterIP?

**Scenario** یک دامنه باید API و رابط مدیریت را به دو سرویس داخلی بفرستد.

ClusterIP در Kubernetes چیست؟

> نشانی پایدار مجازی برای دسترسی داخلی به Service.

## 858. Traffic entry — What does NodePort expose?

NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟

> درگاه تعیین‌شده روی گره‌های قابل دسترس را به سرویس متصل می‌کند.

## 859. Traffic entry — When is LoadBalancer useful?

چه زمانی Service از نوع LoadBalancer مناسب است؟

> وقتی محیط از تأمین توزیع‌کنندهٔ بار خارجی برای سرویس پشتیبانی می‌کند.

## 860. Traffic entry — Why does Ingress need a controller?

چرا Ingress به Controller نیاز دارد؟

> منبع Ingress فقط قواعد را بیان می‌کند و کنترلر آن‌ها را در مسیر ترافیک پیاده می‌کند.

## 861. Traffic entry — Where should TLS terminate?

TLS را کجا Terminate کنیم؟

> در مرز مورد اعتماد مثل gateway، با رمزگذاری مجدد داخلی هرجا مدل اعتماد لازم دارد.

## 862. Resource management — What does a resource request affect?

**Scenario** هر پاد ۲۵۶Mi درخواست حافظه و ۵۱۲Mi سقف دارد و در پیک به ۶۰۰Mi می‌رسد.

Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟

> زمان‌بند ظرفیت گره را بر اساس درخواست منابع تخصیص می‌دهد.

## 863. Resource management — What happens at the CPU limit?

وقتی Container به CPU Limit برسد چه می‌شود؟

> اجرای پردازش ممکن است سهمیه‌بندی و زمان پاسخ طولانی شود.

## 864. Resource management — What happens above the memory limit?

اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

> در فشار حافظه container ممکن است با OOMKilled متوقف و طبق سیاست بازآغاز شود.

## 865. Resource management — Why keep the V8 heap below the container limit?

چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

> برای buffer، کد بومی، پشته و سایر تخصیص‌های بیرون heap فضا لازم است.

## 866. Resource management — How do you size limits?

چطور مقدار Resource Limit را انتخاب کنیم؟

> توزیع مصرف در بار واقعی، اوج شروع، زمان GC و حاشیهٔ رشد را اندازه می‌گیرم.

## 867. Autoscaling — Why might CPU-based HPA miss demand?

**Scenario** طول صف زیاد شده اما CPU پردازشگرها چون منتظر API خارجی‌اند پایین است.

چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟

> کار محدود به I/O با CPU کم هم عقب می‌ماند. نرخ و سن صف را می‌سنجم.

## 868. Autoscaling — How do you choose maxReplicas?

چطور maxReplicas را تعیین کنیم؟

> از سقف اتصال دیتابیس و سهمیهٔ سرویس مقصد و ظرفیت گره‌ها حد عملی می‌سازم.

## 869. Autoscaling — What is a stabilization window?

Stabilization Window در HPA چیست؟

> در تصمیم مقیاس، توصیه‌های اخیر را لحاظ می‌کند تا افت کوتاه باعث کوچک‌سازی سریع نشود.

## 870. Autoscaling — HPA or VPA?

تفاوت HPA و VPA چیست؟

> اگر به جای سه پاد شش پاد بخواهم HPA به کار می‌آید. اگر مشکل این باشد که هر پاد به حافظهٔ بیشتری نیاز دارد، VPA می‌تواند منابع مناسب هر پاد را پیشنهاد بدهد یا بر اساس تنظیمات اعمال کند.

## 871. Autoscaling — What does a node autoscaler solve?

Node Autoscaler چه مشکلی را حل می‌کند؟

> وقتی پاد مناسب گرهٔ دارای جای کافی ندارد، در محیط پشتیبانی‌شده ظرفیت گره اضافه می‌کند.

## 872. Availability — How do topology spread constraints help?

**Scenario** هر شش پاد روی یک node افتاده‌اند و تیم زیرساخت می‌خواهد آن را تخلیه کند.

Topology Spread Constraints چه کمکی می‌کند؟

> پراکندگی نمونه‌ها را بر اساس کلید میزبان یا ناحیه تنظیم می‌کنند.

## 873. Availability — What does a PodDisruptionBudget protect?

PodDisruptionBudget از چه چیزی محافظت می‌کند؟

> اختلال هم‌زمان داوطلبانه از طریق eviction را محدود می‌کند، نه خرابی ناگهانی سخت‌افزار.

## 874. Availability — What does minAvailable four allow?

minAvailable برابر چهار چه معنی دارد؟

> با شش پاد سالم، دو اختلال داوطلبانه در محدودهٔ بودجه جا می‌گیرد.

## 875. Availability — Why can drain wait indefinitely?

چرا drain یک Node ممکن است طولانی شود؟

> اگر جایگزین آماده نشود، بودجه ممکن است eviction بعدی را اجازه ندهد.

## 876. Availability — Why reserve spare capacity?

چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

> بدون منابع آزاد پادهای جابه‌جا‌شده Pending می‌مانند و بازیابی طول می‌کشد.

## 877. Container shutdown — What should happen on SIGTERM?

**Scenario** پاد هنگام خروج یک درخواست ۱۵ ثانیه‌ای و یک پیام تأییدنشده دارد.

با رسیدن SIGTERM به Container چه کاری انجام دهیم؟

> وقتی SIGTERM می‌رسد، درخواست و پیام تازه قبول نمی‌کنم. به کارهای جاری تا یک مهلت مشخص فرصت می‌دهم و برای پیامی که هنوز ثبت نشده ACK نمی‌فرستم.

## 878. Container shutdown — What is preStop used for?

Hook مربوط به preStop چه کاربردی دارد؟

> از preStop می‌شود برای شروع تخلیهٔ اتصال‌ها استفاده کرد. زمان اجرای خودش هم از همان مهلتی کم می‌شود که Kubernetes برای خاتمهٔ پاد داده است.

## 879. Container shutdown — How do you size terminationGracePeriodSeconds?

مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

> زمان hook و انتشار وضعیت مقصد و پایان کارهای قابل انتظار را با حاشیه لحاظ می‌کنم.

## 880. Container shutdown — What if the grace period expires?

اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟

> پردازش می‌تواند اجباری متوقف شود. کار باقی‌مانده باید از وضعیت ماندگار قابل بازیابی باشد.

## 881. Container shutdown — Why should Node receive signals directly?

چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟

> اجرای مستقیم با فرم exec از گم شدن سیگنال پشت shell نامناسب جلوگیری می‌کند.

```dockerfile
CMD ["node", "dist/main.js"]
```

## 882. Configuration — ConfigMap or Secret?

**Scenario** نسخهٔ برنامه ثابت است ولی نشانی سرویس و اعتبار دسترسی بین محیط‌ها تفاوت دارد.

تفاوت ConfigMap و Secret چیست؟

> پیکربندی غیرحساس در ConfigMap و مقادیر حساس با کنترل دسترسی در Secret یا مدیر اسرار.

## 883. Configuration — Does base64 protect a Kubernetes Secret?

آیا Base64 از Kubernetes Secret محافظت می‌کند؟

> خیر. دسترسی حداقلی، حفاظت ذخیره‌سازی و محدودیت نمایش در log لازم است.

## 884. Configuration — Do environment variables refresh automatically?

آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

> مقدار محیط پردازش جاری خودکار تغییر نمی‌کند. نمونه را طبق برنامه جایگزین می‌کنم.

## 885. Configuration — How do mounted updates differ?

تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟

> فایل volume عادی ممکن است با تأخیر به‌روز شود. برنامه باید دوباره بخواند و subPath استثنا دارد.

## 886. Configuration — How do you rotate credentials safely?

چطور Credential را بدون اختلال Rotate کنیم؟

> مدت کوتاه هر دو اعتبار معتبر، سپس انتقال و تأیید مصرف نسخهٔ تازه و لغو قبلی.

## 887. Docker builds — Why use multi-stage builds?

**Scenario** تصویر تولید با ابزار کامپایل و تست به یک گیگابایت رسیده است.

چرا از Multi-stage Build در Docker استفاده می‌کنیم؟

> ساخت در مرحلهٔ ابزارها و انتقال فقط خروجی و وابستگی اجرای لازم به تصویر نهایی.

## 888. Docker builds — Why copy the lockfile before source?

چرا Lockfile را قبل از کد کپی می‌کنیم؟

> تغییر کد عادی لایهٔ نصب وابستگی ثابت را بی‌دلیل باطل نمی‌کند.

## 889. Docker builds — Why use npm ci in CI?

چرا در CI از npm ci استفاده کنیم؟

> وابستگی را طبق lockfile نصب می‌کند و ناسازگاری با package.json را اعلام می‌کند.

## 890. Docker builds — What belongs in dockerignore?

چه فایل‌هایی را در dockerignore قرار دهیم؟

> node_modules محلی، دادهٔ آزمایشی، فایل حساس و خروجی غیرلازم.

## 891. Docker builds — Why pin image digests?

چرا Image را با Digest ثابت می‌کنیم؟

> ممکن است فردا همان tag به تصویر دیگری اشاره کند. با digest می‌توانم نشان بدهم نسخه‌ای که در تولید اجرا شده دقیقاً همان خروجی تست‌شده است.

## 892. Container runtime — Why can native modules break?

**Scenario** برنامه روی لپ‌تاپ اجرا می‌شود اما در تصویر کم‌حجم Linux بالا نمی‌آید.

چرا ماژول Native نود ممکن است در Container خراب شود؟

> معماری پردازنده، ABI نسخهٔ Node یا کتابخانهٔ C محیط build و اجرا متفاوت است.

## 893. Container runtime — Why avoid copying host node_modules?

چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟

> بسته‌های بومی و مسیرها ممکن است مختص سیستم میزبان باشند.

## 894. Container runtime — What does EXPOSE do?

دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

> پورت مورد انتظار را مستند می‌کند و به‌تنهایی آن را روی میزبان منتشر نمی‌کند.

## 895. Container runtime — Why run as non-root?

چرا کانتینر را با کاربر non-root اجرا کنیم؟

> دامنهٔ دسترسی پردازش و اثر اشتباهات را محدود می‌کند. مسیرهای نوشتنی لازم را جدا مجاز می‌کنم.

## 896. Container runtime — Where should application logs go?

لاگ‌های برنامه داخل Container کجا ارسال شوند؟

> به stdout و stderr ساختاریافته تا جمع‌آورندهٔ محیط مدیریتشان کند.

## 897. Storage — What survives a container restart in emptyDir?

**Scenario** تصاویر روی دیسک محلی پاد نوشته شده‌اند و پس از تغییر نسخه ناپدید می‌شوند.

کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟

> تا وقتی همان Pod باقی است دادهٔ volume پابرجاست. حذف پاد آن را از بین می‌برد.

## 898. Storage — PV or PVC?

تفاوت PV و PVC چیست؟

> PV خود فضای ذخیره‌سازی است و PVC درخواست استفاده از آن. مثلاً برنامه برای ۲۰ گیگابایت فضا یک PVC تعریف می‌کند و Kubernetes آن را به یک PV سازگار وصل می‌کند.

## 899. Storage — What is a StorageClass?

StorageClass در Kubernetes چیست؟

> سیاست تأمین و ویژگی‌های ذخیره‌ساز را برای ساخت پویای volume مشخص می‌کند.

## 900. Storage — Why use object storage for uploads?

چرا برای آپلودها از Object Storage استفاده کنیم؟

> همهٔ replicaها با مجوز به یک نسخه دسترسی دارند و عمر فایل از Pod جداست.

## 901. Storage — Does persistent storage remove backup needs?

آیا Persistent Storage نیاز به Backup را حذف می‌کند؟

> نه. حذف منطقی و خرابی داده همچنان به نسخهٔ بازیابی مستقل نیاز دارند.

## 902. Batch workloads — Job or Deployment?

**Scenario** هر شب یک گزارش و پیش از انتشار یک migration انجام می‌شود.

چه زمانی Job و چه زمانی Deployment استفاده کنیم؟

> برای کار پایان‌پذیر Job و برای سرویس پیوسته Deployment مناسب است.

## 903. Batch workloads — CronJob or a timer inside every pod?

CronJob بهتر است یا Timer داخل هر Pod؟

> CronJob زمان‌بندی را از تعداد نسخه‌های API جدا می‌کند.

## 904. Batch workloads — What does concurrencyPolicy Forbid do?

concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

> با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشد، اجرای بعدی هم‌زمان شروع نمی‌شود. دو CronJob جدا با این گزینه همدیگر را متوقف نمی‌کنند.

**Example** اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شود. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

## 905. Batch workloads — Why should jobs be idempotent?

چرا Job باید Idempotent باشد؟

> شروع مجدد یا تلاش دوباره ممکن است پس از ثبت بخشی از نتیجه رخ دهد.

## 906. Batch workloads — How do you bound failed jobs?

چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟

> سقف تعداد تلاش را با backoffLimit و حداکثر مدت را با activeDeadlineSeconds تعیین می‌کنم. بعد از عبور از سقف، علت آخرین شکست باید برای تیم قابل پیگیری باشد.

## 907. CI quality gates — What should block a merge?

**Scenario** دو تیم روی شاخه‌های کوتاه کار می‌کنند و روزانه چند تغییر به main می‌رود.

چه چیزی باید جلوی Merge را در CI بگیرد؟

> شکست build، آزمون ضروری، بررسی قرارداد یا نقض قاعدهٔ مهم توافق‌شده.

## 908. CI quality gates — Why test the merged result?

چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟

> دو تغییر جداگانهٔ سالم ممکن است پس از ترکیب ناسازگار شوند.

## 909. CI quality gates — CI cache or artifact?

تفاوت CI Cache و Artifact چیست؟

> کش برای کاهش هزینهٔ بازسازی است. artifact خروجی مشخص و قابل انتقال یک اجراست.

## 910. CI quality gates — How do you prevent concurrent releases?

چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟

> انتشار هر محیط را سری و هویت نسخهٔ هدف را قبل از تغییر بررسی می‌کنم.

## 911. CI quality gates — Why avoid rebuilding for production?

چرا برای Production دوباره Build نکنیم؟

> خروجی دوباره‌ساخته‌شده ممکن است با نسخهٔ آزمایش‌شده فرق کند. همان digest را ارتقا می‌دهم.

## 912. Release strategies — What is a canary release?

**Scenario** سرویس پرداخت جدید باید ابتدا روی پنج درصد درخواست‌ها ارزیابی شود.

Canary Release چیست؟

> نسخهٔ تازه سهم کوچک کنترل‌شده می‌گیرد و فقط با سلامت شاخص‌ها گسترش می‌یابد.

## 913. Release strategies — Can pod proportions guarantee request percentages?

آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟

> نه. اتصال‌های پایدار و وزن ترافیک فرق دارند. مسیریابی وزنی لازم است.

## 914. Release strategies — When is blue-green attractive?

چه زمانی Blue-Green Deployment مناسب است؟

> وقتی دو محیط هم‌زمان ممکن و جابه‌جایی مسیر و بازگشت سریع ارزشمند است.

## 915. Release strategies — What is a release guardrail?

Release Guardrail چیست؟

> حد قابل سنجش مثل رشد خطای پرداخت یا تأخیر که عبور از آن انتشار را متوقف می‌کند.

## 916. Release strategies — Why separate deploy from release?

چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟

> با flag کد را زودتر مستقر و فعال شدن قابلیت را برای گروه کنترل‌شده تنظیم می‌کنم.

## 917. Incident triage — Where do you check recent changes?

**Scenario** پس از استقرار، بخشی از درخواست‌ها ۵۰۲ می‌گیرند و چند پاد آماده نیستند.

در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟

> زمان خطا را با تاریخچهٔ انتشار، پیکربندی و تغییر وابستگی تطبیق می‌دهم.

## 918. Incident triage — How do you diagnose Pending?

چطور علت وضعیت Pending پاد را پیدا کنیم؟

> رخدادهای scheduling، ظرفیت، محدودیت placement و اتصال volume را بررسی می‌کنم.

## 919. Incident triage — How do you diagnose ImagePullBackOff?

چطور ImagePullBackOff را عیب‌یابی کنیم؟

> نشانی و نسخهٔ تصویر، دسترسی registry و مجوز حساب اجرا را کنترل می‌کنم.

## 920. Incident triage — How do you inspect a prior container crash?

چطور خطای اجرای قبلی Container را ببینیم؟

> لاگ قبلی و وضعیت پایان آخرین container را کنار رخداد پاد می‌بینم.

## 921. Incident triage — When should you roll back first?

چه زمانی ابتدا Rollback کنیم؟

> با اثر شدید واقعی و نسخهٔ قبلی سازگار، ابتدا اثر را کم و شواهد را برای علت‌یابی حفظ می‌کنم.

## 922. Infrastructure as code — What is infrastructure drift?

**Scenario** دو محیط ظاهراً یکسان، قواعد شبکهٔ متفاوت دارند.

Infrastructure Drift چیست؟

> وضعیت واقعی با تعریف نسخه‌دار مورد انتظار متفاوت شده است.

## 923. Infrastructure as code — Why review a plan?

چرا Plan تغییر زیرساخت را بررسی کنیم؟

> تغییر، جایگزینی یا حذف ناخواستهٔ منابع پیش از اجرا دیده می‌شود.

## 924. Infrastructure as code — Why protect remote state?

چرا باید از Remote State محافظت کنیم؟

> ممکن است اطلاعات حساس و نگاشت منابع واقعی را نگه دارد.

## 925. Infrastructure as code — Why lock infrastructure state?

چرا State زیرساخت را قفل کنیم؟

> دو اعمال هم‌زمان می‌توانند از مبنای ناهماهنگ تصمیم بگیرند.

## 926. Infrastructure as code — What is GitOps reconciliation?

GitOps Reconciliation چیست؟

> کنترلر اختلاف وضعیت واقعی و تعریف مطلوب نسخه‌دار را شناسایی و طبق سیاست اصلاح می‌کند.

## 927. Network troubleshooting — How do you separate DNS from TCP failures?

**Scenario** API از داخل Pod به دیتابیس نمی‌رسد ولی از لپ‌تاپ توسعه‌دهنده اتصال برقرار است.

چطور خطای DNS را از خطای TCP تشخیص دهیم؟

> ابتدا حل نام در همان محیط و سپس رسیدن به مقصد و پورت مورد انتظار را می‌سنجم.

## 928. Network troubleshooting — What does connection refused suggest?

Connection Refused چه علتی را نشان می‌دهد؟

> مقصد یا واسطه اتصال را رد کرده است. listener، پورت و مسیر را بررسی می‌کنم.

## 929. Network troubleshooting — What does a connection timeout suggest?

Connection Timeout چه علتی می‌تواند داشته باشد؟

> مسیر، محدودیت شبکه یا اشباع می‌تواند پاسخ را عقب بیندازد. از وضعیت سرویس مقصد شاهد می‌گیرم.

## 930. Network troubleshooting — What does NetworkPolicy control?

NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟

> با پشتیبانی افزونهٔ شبکه، ارتباط ورودی یا خروجی پادهای انتخابی را محدود می‌کند.

## 931. Network troubleshooting — Why can localhost work inside a pod?

چرا localhost بین Containerهای یک Pod کار می‌کند؟

> containerهای یک Pod فضای شبکه مشترک دارند. برای دو Pod جدا نشانی سرویس لازم است.

## 932. Operational readiness — What belongs in a runbook?

**Scenario** تیم قرار است پشتیبانی شبانهٔ سرویس سفارش را تحویل بگیرد.

یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟

> نشانه، دامنهٔ اثر، گام تشخیص، اقدام قابل برگشت، معیار بهبود و مسیر ارجاع.

## 933. Operational readiness — What makes an alert actionable?

چه چیزی Alert را قابل اقدام می‌کند؟

> اثر مشخص بر کاربر و تصمیم فوری قابل انجام توسط مسئول حاضر.

## 934. Operational readiness — What is a synthetic check?

Synthetic Check چیست؟

> درخواست کنترل‌شدهٔ دوره‌ای که رفتار مسیر واقعی را از بیرون می‌سنجد.

## 935. Operational readiness — Why hold a blameless postmortem?

چرا Postmortem بدون مقصرسازی برگزار کنیم؟

> هدف این است که دفعهٔ بعد یک اشتباه مشابه به قطعی تبدیل نشود. مثلاً اگر تغییر ناسازگار schema منتشر شده، اضافه کردن تست نسخهٔ قبلی به CI با یک مسئول مشخص از توصیهٔ «بیشتر دقت کنیم» مفیدتر است.

## 936. Operational readiness — How do you verify recovery readiness?

چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟

> بازیابی آزمایشی را زمان می‌گیرم و علاوه بر سلامت پردازش، صحت گردش سفارش را می‌سنجم.

---

برای مطالعهٔ بیشتر · [Kubernetes](https://kubernetes.io/docs/concepts/workloads/management/) · [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · [Service](https://kubernetes.io/docs/concepts/services-networking/service/) · [Disruption budgets](https://kubernetes.io/docs/tasks/run-application/configure-pdb/)

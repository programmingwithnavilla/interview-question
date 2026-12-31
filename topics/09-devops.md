# DevOps and Kubernetes

## 108. How do you deploy a NestJS application across multiple Kubernetes pods? ★

چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟

> در Kubernetes از Deployment برای تعریف Image و تعداد Replicaهای API استفاده می‌کنم، از Service برای مسیریابی به Podهای Ready و در صورت نیاز از Ingress برای مسیر ورودی استفاده می‌کنم. خود API باید Stateless باشه و Session، فایل و Job قابل بازیابی خارج از حافظه یک Pod نگه داشته بشن. منابع مشترک مثل DB Connection Pool رو هم با بیشترین تعداد Replica تنظیم می‌کنم.

**Example** سه Pod از NestJS Deploy می‌کنم. Session رو در Redis و فایل رو در Object Storage نگه می‌دارم. Migration یک Job جداست تا هم‌زمان در هر سه Pod اجرا نشه. HPA طبق بار واقعی تعداد نمونه رو تنظیم می‌کنه.

```bash
kubectl scale deployment/orders --replicas=3
kubectl rollout status deployment/orders
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

**Follow-up** Deployment، Service، HPA، Readiness، Migration Job و Connection Pool.

**کلیدواژه‌ها** kubernetes k8s deployment service ingress چند پاد چندین پاد کوبرنتیز replica replicas scaling

## 109. How do you manage zero-downtime deployment and rollback? ★

چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟

> در انتشار تدریجی اول باید Pod جدید واقعاً آماده شود و بعد Pod قبلی از مدار خارج شود. اگر منابع کافی داشته باشم maxUnavailable رو صفر و maxSurge رو یک می‌ذارم. نسخهٔ قبلی باید با schema جدید هم کار کند تا برگشت به آن ممکن باشه.

دو نسخه باید با schema مشترک کار کنند. اگر p95 یا خطای 5xx بدتر شد انتشار رو متوقف و image رو برمی‌گردانم. rollback برنامه migration دیتابیس رو برنمی‌گرداند. در canary ابتدا سهم کوچکی از ترافیک رو می‌سنجم.

**Follow-up questions** #114 یک CI/CD مناسب تیم Node چه مراحلی دارد؟ · #907 چه چیزی باید جلوی Merge را در CI بگیرد؟

**کلیدواژه‌ها** rolling update zero downtime canary blue green graceful shutdown drain readiness deployment

## 110. How do readiness, liveness and startup probes differ?

تفاوت readiness و liveness و startup probe چیست؟

> readiness می‌گوید الان می‌شه به این Pod درخواست داد یا نه. اگر liveness چند بار پشت سر هم شکست بخورد، container دوباره راه‌اندازی می‌شه. startup برای برنامه‌ای است که بالا آمدنش طول می‌کشد تا دو بررسی دیگر زودتر از موعد شروع نشوند.

اگر دیتابیس مشترک قطع شود و liveness همه به آن متصل باشه، همه بی‌جهت restart می‌شن. زنده بودن پردازش رو از امکان ارائهٔ سرویس جدا می‌کنم.

**Follow-up questions** #108 چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟ · #113 فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟

**کلیدواژه‌ها** health check healthcheck پروب سلامت آماده زنده

## 111. How does the Horizontal Pod Autoscaler choose a replica count?

HPA چگونه تعداد پاد را تغییر می‌دهد؟

> HPA وضعیت فعلی رو با هدف مقایسه می‌کنه. مثلاً اگر چهار Pod به‌طور متوسط ۹۰٪ CPU درخواستی‌شان رو مصرف کنند و هدف ۶۰٪ باشه، برآورد اولیه شش Pod است. برای صفی که بیشتر منتظر شبکه است، سن پیام‌ها می‌تونه معیار بهتری از CPU باشه.

در تقریب ساده با ۴ Pod و مصرف ۹۰٪ در برابر هدف ۶۰٪، تعداد مطلوب سقف ۴ ضربدر ۹۰ تقسیم بر ۶۰ یعنی ۶ است. پنجرهٔ پایداری و حداقل و حداکثر روی نتیجه اثر دارند.

**Follow-up questions** #868 چطور maxReplicas را تعیین کنیم؟ · #871 Node Autoscaler چه مشکلی را حل می‌کند؟

**کلیدواژه‌ها** autoscaling cpu requests limits horizontal pod autoscaler metric scale down

## 112. Why can adding pods exhaust database connections?

چرا با زیاد شدن Pod خطای اتصال دیتابیس می‌گیریم؟

> با اضافه شدن هر Pod معمولاً یک pool جدید هم ساخته می‌شه. اگر ده Pod هرکدام ۳۰ اتصال باز کنند، یک DB با سقف ۲۰۰ جواب نمی‌ده. تعداد اتصال رو برای بیشترین تعداد Pod، از جمله زمان rollout، حساب می‌کنم و سهم workerها رو هم کنار می‌ذارم.

برای سقف ۲۰۰، رزرو ۴۰ برای سایر مصرف‌کنندگان و حداکثر ۱۰ پردازش API، سقف نظری هر pool برابر ۱۶ است. با زمان انتظار و توان واقعی DB معمولاً از عدد کوچک‌تر شروع می‌کنم.

**Follow-up questions** #111 HPA چگونه تعداد پاد را تغییر می‌دهد؟ · #862 Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟

**کلیدواژه‌ها** connection pool exhaustion too many connections budget postgres

## 113. How do images, containers, pods, Deployments and StatefulSets relate?

فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟

> image بستهٔ آمادهٔ اجراست و container نمونهٔ در حال اجرای آن. Kubernetes یک یا چند container رو در Pod زمان‌بندی می‌کنه. Deployment Podهای قابل جایگزینی رو مدیریت می‌کنه. وقتی هر نمونه هویت ثابت و دیسک خودش رو بخواهد، StatefulSet رو بررسی می‌کنم.

برای API بی‌حالت Deployment کافیه. StatefulSet برای عضو نیازمند هویت پایدار مفید است ولی خودش replication دیتابیس یا backup رو حل نمی‌کنه.

**Follow-up questions** #108 چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟ · #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟

**کلیدواژه‌ها** داکر کانتینر کوبرنتیس replica set استیت فول

## 114. What should a Node.js CI/CD pipeline include?

یک CI/CD مناسب تیم Node چه مراحلی دارد؟

> وابستگی‌ها رو از روی lockfile نصب می‌کنم، بررسی نوع و تست‌ها رو اجرا می‌کنم و image رو یک بار می‌سازم. همان image رو در محیط تست و تولید به کار می‌برم. بعد از انتشار هم یک مسیر واقعی مثل ثبت سفارش رو تست می‌کنم.

همان digest تست‌شده رو به تولید می‌برم. اگر ثبت سفارش آزمایشی یا SLO خراب شد انتشار متوقف می‌شه. تغییر schema رو از حذف نهایی ستون جدا می‌کنم.

**Follow-up questions** #109 چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟ · #907 چه چیزی باید جلوی Merge را در CI بگیرد؟

**کلیدواژه‌ها** pipeline build deploy docker release integration delivery

## 115. How do you troubleshoot CrashLoopBackOff?

اگر Pod در CrashLoopBackOff باشد چه می‌کنید؟

> به جای اینکه مدام Pod رو restart کنم، اول علت خروج آخرین container، لاگ اجرای قبلی و رخدادهای Pod رو می‌خوانم. اگر OOMKilled بوده مصرف حافظه رو بررسی می‌کنم. اگر probe برنامه رو متوقف کرده، زمان شروع و مسیر سلامت رو می‌بینم.

اگر OOMKilled و رشد حافظه بعد از هر batch دیده شود، اندازهٔ batch و نگهداری مرجع رو بررسی می‌کنم. بالا بردن limit فقط ممکنه زمان بخرد.

```bash
kubectl describe pod orders-abc
kubectl logs orders-abc --previous
kubectl get events --sort-by=.metadata.creationTimestamp
```

**Follow-up questions** #917 در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟ · #918 چطور علت وضعیت Pending پاد را پیدا کنیم؟

**کلیدواژه‌ها** debug oomkilled logs describe pod restart خرابی پاد

## 845. Kubernetes deployment — What does the Deployment reconcile?

**Scenario** نسخهٔ اول API با سه Pod باید به نسخهٔ دوم برسد و حداقل سه نمونهٔ آماده بمانند.

Deployment در Kubernetes چه وضعیتی را Reconcile می‌کند؟

> با مدیریت ReplicaSet وضعیت واقعی Podها رو به قالب و تعداد مطلوب نزدیک می‌کنه.

**Follow-up questions** #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟ · #847 پراپرتی maxSurge چه کاری انجام می‌دهد؟

## 846. Kubernetes deployment — What triggers a rollout?

چه تغییری Rollout یک Deployment را شروع می‌کند؟

> تغییر template Pod مثل image جدید. تغییر صرف تعداد replica انتشار نسخهٔ تازه نیست.

**Follow-up questions** #849 چرا Rollout ممکن است متوقف بماند؟ · #850 چطور پیشرفت Rollout را پایش کنیم؟

## 847. Kubernetes deployment — How does maxSurge work?

پراپرتی maxSurge چه کاری انجام می‌دهد؟

> ظرفیت اضافهٔ مجاز هنگام جایگزینی رو تعیین می‌کنه. یک نمونهٔ اضافه به منابع آزاد نیاز دارد.

**Follow-up questions** #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟ · #848 maxUnavailable برابر صفر چه معنی دارد؟

## 848. Kubernetes deployment — What does maxUnavailable zero mean?

maxUnavailable برابر صفر چه معنی دارد؟

> در روند به‌روزرسانی برنامه‌ریزی‌شده نباید ظرفیت آماده از تعداد مطلوب کمتر شود.

**Follow-up questions** #847 پراپرتی maxSurge چه کاری انجام می‌دهد؟ · #849 چرا Rollout ممکن است متوقف بماند؟

## 849. Kubernetes deployment — Why can a rollout stall?

چرا Rollout ممکن است متوقف بماند؟

> ظرفیت ناکافی، تصویر نامعتبر یا شکست readiness مانع آماده شدن نمونهٔ تازه می‌شه.

**Follow-up questions** #850 چطور پیشرفت Rollout را پایش کنیم؟ · #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟

## 850. Kubernetes deployment — How do you monitor the rollout?

چطور پیشرفت Rollout را پایش کنیم؟

> وضعیت انتشار، رخدادها و پاسخ مسیر اصلی رو کنار هم می‌سنجم.

```bash
kubectl rollout status deployment/orders
kubectl describe deployment orders
```

**Follow-up questions** #849 چرا Rollout ممکن است متوقف بماند؟ · #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟

## 851. Service discovery — How does a Service find pods?

**Scenario** یک سرویس تعریف شده ولی درخواست‌ها به هیچ Podی نمی‌رسند.

Service در Kubernetes چطور Podها را پیدا می‌کند؟

> سرویس از روی اسم Deployment Podها رو پیدا نمی‌کنه. selector آن باید با label Podها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice رو بررسی می‌کنم.

**Example** اگر label Pod app=orders و selector سرویس app=order باشه، با وجود سه Pod سالم مقصدی پیدا نمی‌شه. پس از تطبیق باید سه نشانی آماده ببینیم.

```bash
kubectl get pods --show-labels
kubectl get svc orders -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=orders
```

**Follow-up questions** #855 Pod چطور نام Service در Namespace دیگر را Resolve کند؟ · #852 فرق port و targetPort در Service چیست؟

## 852. Service discovery — port or targetPort?

فرق port و targetPort در Service چیست؟

> port درگاه Service و targetPort درگاه مقصد روی Pod است.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #853 چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

## 853. Service discovery — Why can a running pod receive no traffic?

چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

> Running به معنی Ready نیست. readiness و شرایط endpoint رو بررسی می‌کنم.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #852 فرق port و targetPort در Service چیست؟

## 854. Service discovery — What if Node binds only to localhost?

اگر Node فقط روی localhost گوش بدهد چه می‌شود؟

> درخواست ورودی به IP Pod به listener محلی نمی‌رسد. به رابط مناسب bind می‌کنم.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #853 چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

## 855. Service discovery — How do pods resolve another namespace?

Pod چطور نام Service در Namespace دیگر را Resolve کند؟

> از نام سرویس به همراه namespace مثل inventory.shop استفاده می‌کنم.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #854 اگر Node فقط روی localhost گوش بدهد چه می‌شود؟

## 856. Service discovery — How do you inspect actual backends?

چطور Backend واقعی یک Service را بررسی کنیم؟

> labelها و آدرس endpoint آماده رو با Pod واقعی مقایسه می‌کنم.

```bash
kubectl get svc orders -o yaml
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #855 Pod چطور نام Service در Namespace دیگر را Resolve کند؟

## 857. Traffic entry — What is ClusterIP?

**Scenario** یک دامنه باید API و رابط مدیریت رو به دو سرویس داخلی بفرستد.

ClusterIP در Kubernetes چیست؟

> نشانی پایدار مجازی برای دسترسی داخلی به Service.

**Follow-up questions** #858 NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 858. Traffic entry — What does NodePort expose?

NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟

> درگاه تعیین‌شده روی گره‌های قابل دسترس رو به سرویس متصل می‌کنه.

**Follow-up questions** #857 ClusterIP در Kubernetes چیست؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 859. Traffic entry — When is LoadBalancer useful?

چه زمانی Service از نوع LoadBalancer مناسب است؟

> وقتی محیط از تأمین توزیع‌کنندهٔ بار خارجی برای سرویس پشتیبانی می‌کنه.

**Follow-up questions** #858 NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟ · #860 چرا Ingress به Controller نیاز دارد؟

## 860. Traffic entry — Why does Ingress need a controller?

چرا Ingress به Controller نیاز دارد؟

> منبع Ingress فقط قواعد رو بیان می‌کنه و کنترلر آن‌ها رو در مسیر ترافیک پیاده می‌کنه.

**Follow-up questions** #859 چه زمانی Service از نوع LoadBalancer مناسب است؟ · #861 TLS را کجا Terminate کنیم؟

## 861. Traffic entry — Where should TLS terminate?

TLS را کجا Terminate کنیم؟

> در مرز مورد اعتماد مثل gateway، با رمزگذاری مجدد داخلی هرجا مدل اعتماد لازم دارد.

**Follow-up questions** #860 چرا Ingress به Controller نیاز دارد؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 862. Resource management — What does a resource request affect?

**Scenario** هر Pod ۲۵۶Mi درخواست حافظه و ۵۱۲Mi سقف دارد و در پیک به ۶۰۰Mi می‌رسد.

Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟

> زمان‌بند ظرفیت گره رو بر اساس درخواست منابع تخصیص می‌ده.

**Follow-up questions** #863 وقتی Container به CPU Limit برسد چه می‌شود؟ · #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

## 863. Resource management — What happens at the CPU limit?

وقتی Container به CPU Limit برسد چه می‌شود؟

> اجرای پردازش ممکنه سهمیه‌بندی و زمان پاسخ طولانی شود.

**Follow-up questions** #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟ · #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

## 864. Resource management — What happens above the memory limit?

اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

> در فشار حافظه container ممکنه با OOMKilled متوقف و طبق سیاست بازآغاز شود.

**Follow-up questions** #863 وقتی Container به CPU Limit برسد چه می‌شود؟ · #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

## 865. Resource management — Why keep the V8 heap below the container limit?

چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

> برای buffer، کد بومی، پشته و سایر تخصیص‌های بیرون heap فضا لازم است.

**Follow-up questions** #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟ · #863 وقتی Container به CPU Limit برسد چه می‌شود؟

## 866. Resource management — How do you size limits?

چطور مقدار Resource Limit را انتخاب کنیم؟

> توزیع مصرف در بار واقعی، اوج شروع، زمان GC و حاشیهٔ رشد رو اندازه می‌گیرم.

**Follow-up questions** #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟ · #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

## 867. Autoscaling — Why might CPU-based HPA miss demand?

**Scenario** طول صف زیاد شده اما CPU پردازشگرها چون منتظر API خارجی‌اند پایین است.

چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟

> کار محدود به I/O با CPU کم هم عقب می‌مونه. نرخ و سن صف رو می‌سنجم.

**Follow-up questions** #870 تفاوت HPA و VPA چیست؟ · #868 چطور maxReplicas را تعیین کنیم؟

## 868. Autoscaling — How do you choose maxReplicas?

چطور maxReplicas را تعیین کنیم؟

> از سقف اتصال دیتابیس و سهمیهٔ سرویس مقصد و ظرفیت گره‌ها حد عملی می‌سازم.

**Follow-up questions** #867 چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟ · #869 Stabilization Window در HPA چیست؟

## 869. Autoscaling — What is a stabilization window?

Stabilization Window در HPA چیست؟

> در تصمیم مقیاس، توصیه‌های اخیر رو لحاظ می‌کنه تا افت کوتاه باعث کوچک‌سازی سریع نشود.

**Follow-up questions** #868 چطور maxReplicas را تعیین کنیم؟ · #870 تفاوت HPA و VPA چیست؟

## 870. Autoscaling — HPA or VPA?

تفاوت HPA و VPA چیست؟

> اگر به جای سه Pod شش Pod بخواهم HPA به کار می‌آید. اگر مشکل این باشه که هر Pod به حافظهٔ بیشتری نیاز دارد، VPA می‌تونه منابع مناسب هر Pod رو پیشنهاد بدهد یا بر اساس تنظیمات اعمال کند.

**Follow-up questions** #867 چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟ · #869 Stabilization Window در HPA چیست؟

## 871. Autoscaling — What does a node autoscaler solve?

Node Autoscaler چه مشکلی را حل می‌کند؟

> وقتی Pod مناسب گرهٔ دارای جای کافی ندارد، در محیط پشتیبانی‌شده ظرفیت گره اضافه می‌کنه.

**Follow-up questions** #870 تفاوت HPA و VPA چیست؟ · #869 Stabilization Window در HPA چیست؟

## 872. Availability — How do topology spread constraints help?

**Scenario** هر شش Pod روی یک node افتاده‌اند و تیم زیرساخت می‌خواد آن رو تخلیه کند.

Topology Spread Constraints چه کمکی می‌کند؟

> پراکندگی نمونه‌ها رو بر اساس کلید میزبان یا ناحیه تنظیم می‌کنن.

**Follow-up questions** #873 PodDisruptionBudget از چه چیزی محافظت می‌کند؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 873. Availability — What does a PodDisruptionBudget protect?

PodDisruptionBudget از چه چیزی محافظت می‌کند؟

> اختلال هم‌زمان داوطلبانه از طریق eviction رو محدود می‌کنه، نه خرابی ناگهانی سخت‌افزار.

**Follow-up questions** #872 Topology Spread Constraints چه کمکی می‌کند؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 874. Availability — What does minAvailable four allow?

minAvailable برابر چهار چه معنی دارد؟

> با شش Pod سالم، دو اختلال داوطلبانه در محدودهٔ بودجه جا می‌گیره.

**Follow-up questions** #873 PodDisruptionBudget از چه چیزی محافظت می‌کند؟ · #875 چرا drain یک Node ممکن است طولانی شود؟

## 875. Availability — Why can drain wait indefinitely?

چرا drain یک Node ممکن است طولانی شود؟

> اگر جایگزین آماده نشود، بودجه ممکنه eviction بعدی رو اجازه ندهد.

**Follow-up questions** #874 minAvailable برابر چهار چه معنی دارد؟ · #876 چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

## 876. Availability — Why reserve spare capacity?

چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

> بدون منابع آزاد Podهای جابه‌جا‌شده Pending می‌مونن و بازیابی طول می‌کشد.

**Follow-up questions** #875 چرا drain یک Node ممکن است طولانی شود؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 877. Container shutdown — What should happen on SIGTERM?

**Scenario** Pod هنگام خروج یک درخواست ۱۵ ثانیه‌ای و یک پیام تأییدنشده دارد.

با رسیدن SIGTERM به Container چه کاری انجام دهیم؟

> وقتی SIGTERM می‌رسد، درخواست و پیام تازه قبول نمی‌کنم. به کارهای جاری تا یک مهلت مشخص فرصت می‌دم و برای پیامی که هنوز ثبت نشده ACK نمی‌فرستم.

**Follow-up questions** #878 Hook مربوط به preStop چه کاربردی دارد؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 878. Container shutdown — What is preStop used for?

Hook مربوط به preStop چه کاربردی دارد؟

> از preStop می‌شه برای شروع تخلیهٔ اتصال‌ها استفاده کرد. زمان اجرای خودش هم از همان مهلتی کم می‌شه که Kubernetes برای خاتمهٔ Pod داده است.

**Follow-up questions** #877 با رسیدن SIGTERM به Container چه کاری انجام دهیم؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 879. Container shutdown — How do you size terminationGracePeriodSeconds?

مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

> زمان hook و انتشار وضعیت مقصد و پایان کارهای قابل انتظار رو با حاشیه لحاظ می‌کنم.

**Follow-up questions** #878 Hook مربوط به preStop چه کاربردی دارد؟ · #880 اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟

## 880. Container shutdown — What if the grace period expires?

اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟

> پردازش می‌تونه اجباری متوقف شود. کار باقی‌مانده باید از وضعیت ماندگار قابل بازیابی باشه.

**Follow-up questions** #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟ · #881 چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟

## 881. Container shutdown — Why should Node receive signals directly?

چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟

> اجرای مستقیم با فرم exec از گم شدن سیگنال پشت shell نامناسب جلوگیری می‌کنه.

```dockerfile
CMD ["node", "dist/main.js"]
```

**Follow-up questions** #880 اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 882. Configuration — ConfigMap or Secret?

**Scenario** نسخهٔ برنامه ثابت است ولی نشانی سرویس و اعتبار دسترسی بین محیط‌ها تفاوت دارد.

تفاوت ConfigMap و Secret چیست؟

> پیکربندی غیرحساس در ConfigMap و مقادیر حساس با کنترل دسترسی در Secret یا مدیر اسرار.

**Follow-up questions** #883 آیا Base64 از Kubernetes Secret محافظت می‌کند؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 883. Configuration — Does base64 protect a Kubernetes Secret?

آیا Base64 از Kubernetes Secret محافظت می‌کند؟

> خیر. دسترسی حداقلی، حفاظت ذخیره‌سازی و محدودیت نمایش در log لازم است.

**Follow-up questions** #882 تفاوت ConfigMap و Secret چیست؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 884. Configuration — Do environment variables refresh automatically?

آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

> مقدار محیط پردازش جاری خودکار تغییر نمی‌کنه. نمونه رو طبق برنامه جایگزین می‌کنم.

**Follow-up questions** #883 آیا Base64 از Kubernetes Secret محافظت می‌کند؟ · #885 تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟

## 885. Configuration — How do mounted updates differ?

تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟

> فایل volume عادی ممکنه با تأخیر به‌روز شود. برنامه باید دوباره بخواند و subPath استثنا دارد.

**Follow-up questions** #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟ · #886 چطور Credential را بدون اختلال Rotate کنیم؟

## 886. Configuration — How do you rotate credentials safely?

چطور Credential را بدون اختلال Rotate کنیم؟

> مدت کوتاه هر دو اعتبار معتبر، سپس انتقال و تأیید مصرف نسخهٔ تازه و لغو قبلی.

**Follow-up questions** #885 تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 887. Docker builds — Why use multi-stage builds?

**Scenario** تصویر تولید با ابزار کامپایل و تست به یک گیگابایت رسیده است.

چرا از Multi-stage Build در Docker استفاده می‌کنیم؟

> ساخت در مرحلهٔ ابزارها و انتقال فقط خروجی و وابستگی اجرای لازم به تصویر نهایی.

**Follow-up questions** #888 چرا Lockfile را قبل از کد کپی می‌کنیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 888. Docker builds — Why copy the lockfile before source?

چرا Lockfile را قبل از کد کپی می‌کنیم؟

> تغییر کد عادی لایهٔ نصب وابستگی ثابت رو بی‌دلیل باطل نمی‌کنه.

**Follow-up questions** #887 چرا از Multi-stage Build در Docker استفاده می‌کنیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 889. Docker builds — Why use npm ci in CI?

چرا در CI از npm ci استفاده کنیم؟

> وابستگی رو طبق lockfile نصب می‌کنه و ناسازگاری با package.json رو اعلام می‌کنه.

**Follow-up questions** #888 چرا Lockfile را قبل از کد کپی می‌کنیم؟ · #890 چه فایل‌هایی را در dockerignore قرار دهیم؟

## 890. Docker builds — What belongs in dockerignore?

چه فایل‌هایی را در dockerignore قرار دهیم؟

> node_modules محلی، دادهٔ آزمایشی، فایل حساس و خروجی غیرلازم.

**Follow-up questions** #889 چرا در CI از npm ci استفاده کنیم؟ · #891 چرا Image را با Digest ثابت می‌کنیم؟

## 891. Docker builds — Why pin image digests?

چرا Image را با Digest ثابت می‌کنیم؟

> ممکنه فردا همان tag به تصویر دیگری اشاره کند. با digest می‌تونم نشان بدهم نسخه‌ای که در تولید اجرا شده دقیقاً همان خروجی تست‌شده است.

**Follow-up questions** #890 چه فایل‌هایی را در dockerignore قرار دهیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 892. Container runtime — Why can native modules break?

**Scenario** برنامه روی لپ‌تاپ اجرا می‌شه اما در تصویر کم‌حجم Linux بالا نمی‌آید.

چرا ماژول Native نود ممکن است در Container خراب شود؟

> معماری پردازنده، ABI نسخهٔ Node یا کتابخانهٔ C محیط build و اجرا متفاوت است.

**Follow-up questions** #893 چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 893. Container runtime — Why avoid copying host node_modules?

چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟

> بسته‌های بومی و مسیرها ممکنه مختص سیستم میزبان باشن.

**Follow-up questions** #892 چرا ماژول Native نود ممکن است در Container خراب شود؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 894. Container runtime — What does EXPOSE do?

دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

> پورت مورد انتظار رو مستند می‌کنه و به‌تنهایی آن رو روی میزبان منتشر نمی‌کنه.

**Follow-up questions** #893 چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟ · #895 چرا کانتینر را با کاربر non-root اجرا کنیم؟

## 895. Container runtime — Why run as non-root?

چرا کانتینر را با کاربر non-root اجرا کنیم؟

> دامنهٔ دسترسی پردازش و اثر اشتباهات رو محدود می‌کنه. مسیرهای نوشتنی لازم رو جدا مجاز می‌کنم.

**Follow-up questions** #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟ · #896 لاگ‌های برنامه داخل Container کجا ارسال شوند؟

## 896. Container runtime — Where should application logs go?

لاگ‌های برنامه داخل Container کجا ارسال شوند؟

> به stdout و stderr ساختاریافته تا جمع‌آورندهٔ محیط مدیریتشان کند.

**Follow-up questions** #895 چرا کانتینر را با کاربر non-root اجرا کنیم؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 897. Storage — What survives a container restart in emptyDir?

**Scenario** تصاویر روی دیسک محلی Pod نوشته شده‌اند و پس از تغییر نسخه ناپدید می‌شن.

کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟

> تا وقتی همان Pod باقی است دادهٔ volume پابرجاست. حذف Pod آن رو از بین می‌برد.

**Follow-up questions** #898 تفاوت PV و PVC چیست؟ · #899 StorageClass در Kubernetes چیست؟

## 898. Storage — PV or PVC?

تفاوت PV و PVC چیست؟

> PV خود فضای ذخیره‌سازی است و PVC درخواست استفاده از آن. مثلاً برنامه برای ۲۰ گیگابایت فضا یک PVC تعریف می‌کنه و Kubernetes آن رو به یک PV سازگار وصل می‌کنه.

**Follow-up questions** #897 کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟ · #899 StorageClass در Kubernetes چیست؟

## 899. Storage — What is a StorageClass?

StorageClass در Kubernetes چیست؟

> سیاست تأمین و ویژگی‌های ذخیره‌ساز رو برای ساخت پویای volume مشخص می‌کنه.

**Follow-up questions** #898 تفاوت PV و PVC چیست؟ · #900 چرا برای آپلودها از Object Storage استفاده کنیم؟

## 900. Storage — Why use object storage for uploads?

چرا برای آپلودها از Object Storage استفاده کنیم؟

> همهٔ replicaها با مجوز به یک نسخه دسترسی دارند و عمر فایل از Pod جداست.

**Follow-up questions** #899 StorageClass در Kubernetes چیست؟ · #901 آیا Persistent Storage نیاز به Backup را حذف می‌کند؟

## 901. Storage — Does persistent storage remove backup needs?

آیا Persistent Storage نیاز به Backup را حذف می‌کند؟

> نه. Soft Delete و خرابی داده همچنان به نسخهٔ بازیابی مستقل نیاز دارند.

**Follow-up questions** #900 چرا برای آپلودها از Object Storage استفاده کنیم؟ · #899 StorageClass در Kubernetes چیست؟

## 902. Batch workloads — Job or Deployment?

**Scenario** هر شب یک گزارش و پیش از انتشار یک migration انجام می‌شه.

چه زمانی Job و چه زمانی Deployment استفاده کنیم؟

> برای کار پایان‌پذیر Job و برای سرویس پیوسته Deployment مناسبه.

**Follow-up questions** #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟ · #903 CronJob بهتر است یا Timer داخل هر Pod؟

## 903. Batch workloads — CronJob or a timer inside every pod?

CronJob بهتر است یا Timer داخل هر Pod؟

> CronJob زمان‌بندی رو از تعداد نسخه‌های API جدا می‌کنه.

**Follow-up questions** #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟ · #902 چه زمانی Job و چه زمانی Deployment استفاده کنیم؟

## 904. Batch workloads — What does concurrencyPolicy Forbid do?

concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

> با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشه، اجرای بعدی هم‌زمان شروع نمی‌شه. دو CronJob جدا با این گزینه همدیگر رو متوقف نمی‌کنن.

**Example** اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شه. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

**Follow-up questions** #903 CronJob بهتر است یا Timer داخل هر Pod؟ · #905 چرا Job باید Idempotent باشد؟

## 905. Batch workloads — Why should jobs be idempotent?

چرا Job باید Idempotent باشد؟

> شروع مجدد یا تلاش دوباره ممکنه پس از ثبت بخشی از نتیجه رخ دهد.

**Follow-up questions** #906 چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟ · #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

## 906. Batch workloads — How do you bound failed jobs?

چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟

> سقف تعداد تلاش رو با backoffLimit و حداکثر مدت رو با activeDeadlineSeconds تعیین می‌کنم. بعد از عبور از سقف، علت آخرین شکست باید برای تیم قابل پیگیری باشه.

**Follow-up questions** #905 چرا Job باید Idempotent باشد؟ · #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

## 907. CI quality gates — What should block a merge?

**Scenario** دو تیم روی شاخه‌های کوتاه کار می‌کنن و روزانه چند تغییر به main می‌رود.

چه چیزی باید جلوی Merge را در CI بگیرد؟

> شکست build، آزمون ضروری، بررسی قرارداد یا نقض قاعدهٔ مهم توافق‌شده.

**Follow-up questions** #908 چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 908. CI quality gates — Why test the merged result?

چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟

> دو تغییر جداگانهٔ سالم ممکنه پس از ترکیب ناسازگار شوند.

**Follow-up questions** #907 چه چیزی باید جلوی Merge را در CI بگیرد؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 909. CI quality gates — CI cache or artifact?

تفاوت CI Cache و Artifact چیست؟

> کش برای کاهش هزینهٔ بازسازی است. artifact خروجی مشخص و قابل انتقال یک اجراست.

**Follow-up questions** #908 چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟ · #910 چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟

## 910. CI quality gates — How do you prevent concurrent releases?

چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟

> انتشار هر محیط رو سری و هویت نسخهٔ هدف رو قبل از تغییر بررسی می‌کنم.

**Follow-up questions** #909 تفاوت CI Cache و Artifact چیست؟ · #911 چرا برای Production دوباره Build نکنیم؟

## 911. CI quality gates — Why avoid rebuilding for production?

چرا برای Production دوباره Build نکنیم؟

> خروجی دوباره‌ساخته‌شده ممکنه با نسخهٔ آزمایش‌شده فرق کند. همان digest رو ارتقا می‌دم.

**Follow-up questions** #910 چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 912. Release strategies — What is a canary release?

**Scenario** سرویس پرداخت جدید باید ابتدا روی پنج درصد درخواست‌ها ارزیابی شود.

Canary Release چیست؟

> نسخهٔ تازه سهم کوچک کنترل‌شده می‌گیره و فقط با سلامت شاخص‌ها گسترش می‌یابد.

**Follow-up questions** #913 آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 913. Release strategies — Can pod proportions guarantee request percentages?

آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟

> نه. اتصال‌های پایدار و وزن ترافیک فرق دارند. مسیریابی وزنی لازم است.

**Follow-up questions** #912 Canary Release چیست؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 914. Release strategies — When is blue-green attractive?

چه زمانی Blue-Green Deployment مناسب است؟

> وقتی دو محیط هم‌زمان ممکن و جابه‌جایی مسیر و بازگشت سریع ارزشمند است.

**Follow-up questions** #913 آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟ · #915 Release Guardrail چیست؟

## 915. Release strategies — What is a release guardrail?

Release Guardrail چیست؟

> حد قابل سنجش مثل رشد خطای پرداخت یا تأخیر که عبور از آن انتشار رو متوقف می‌کنه.

**Follow-up questions** #914 چه زمانی Blue-Green Deployment مناسب است؟ · #916 چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟

## 916. Release strategies — Why separate deploy from release?

چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟

> با flag کد رو زودتر مستقر و فعال شدن قابلیت رو برای گروه کنترل‌شده تنظیم می‌کنم.

**Follow-up questions** #915 Release Guardrail چیست؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 917. Incident triage — Where do you check recent changes?

**Scenario** پس از استقرار، بخشی از درخواست‌ها ۵۰۲ می‌گیرن و چند Pod آماده نیستن.

در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟

> زمان خطا رو با تاریخچهٔ انتشار، پیکربندی و تغییر وابستگی تطبیق می‌دم.

**Follow-up questions** #918 چطور علت وضعیت Pending پاد را پیدا کنیم؟ · #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟

## 918. Incident triage — How do you diagnose Pending?

چطور علت وضعیت Pending پاد را پیدا کنیم؟

> رخدادهای scheduling، ظرفیت، محدودیت placement و اتصال volume رو بررسی می‌کنم.

**Follow-up questions** #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟ · #917 در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟

## 919. Incident triage — How do you diagnose ImagePullBackOff?

چطور ImagePullBackOff را عیب‌یابی کنیم؟

> نشانی و نسخهٔ تصویر، دسترسی registry و مجوز حساب اجرا رو کنترل می‌کنم.

**Follow-up questions** #918 چطور علت وضعیت Pending پاد را پیدا کنیم؟ · #920 چطور خطای اجرای قبلی Container را ببینیم؟

## 920. Incident triage — How do you inspect a prior container crash?

چطور خطای اجرای قبلی Container را ببینیم؟

> لاگ قبلی و وضعیت پایان آخرین container رو کنار رخداد Pod می‌بینم.

**Follow-up questions** #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟ · #921 چه زمانی ابتدا Rollback کنیم؟

## 921. Incident triage — When should you roll back first?

چه زمانی ابتدا Rollback کنیم؟

> با اثر شدید واقعی و نسخهٔ قبلی سازگار، ابتدا اثر رو کم و شواهد رو برای علت‌یابی حفظ می‌کنم.

**Follow-up questions** #920 چطور خطای اجرای قبلی Container را ببینیم؟ · #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟

## 922. Infrastructure as code — What is infrastructure drift?

**Scenario** دو محیط ظاهراً یکسان، قواعد شبکهٔ متفاوت دارند.

Infrastructure Drift چیست؟

> وضعیت واقعی با تعریف نسخه‌دار مورد انتظار متفاوت شده است.

**Follow-up questions** #923 چرا Plan تغییر زیرساخت را بررسی کنیم؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 923. Infrastructure as code — Why review a plan?

چرا Plan تغییر زیرساخت را بررسی کنیم؟

> تغییر، جایگزینی یا حذف ناخواستهٔ منابع پیش از اجرا دیده می‌شه.

**Follow-up questions** #922 Infrastructure Drift چیست؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 924. Infrastructure as code — Why protect remote state?

چرا باید از Remote State محافظت کنیم؟

> ممکنه اطلاعات حساس و نگاشت منابع واقعی رو نگه دارد.

**Follow-up questions** #925 چرا State زیرساخت را قفل کنیم؟ · #923 چرا Plan تغییر زیرساخت را بررسی کنیم؟

## 925. Infrastructure as code — Why lock infrastructure state?

چرا State زیرساخت را قفل کنیم؟

> دو اعمال هم‌زمان می‌تونن از مبنای ناهماهنگ تصمیم بگیرند.

**Follow-up questions** #924 چرا باید از Remote State محافظت کنیم؟ · #926 GitOps Reconciliation چیست؟

## 926. Infrastructure as code — What is GitOps reconciliation?

GitOps Reconciliation چیست؟

> کنترلر اختلاف وضعیت واقعی و تعریف مطلوب نسخه‌دار رو شناسایی و طبق سیاست اصلاح می‌کنه.

**Follow-up questions** #925 چرا State زیرساخت را قفل کنیم؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 927. Network troubleshooting — How do you separate DNS from TCP failures?

**Scenario** API از داخل Pod به دیتابیس نمی‌رسد ولی از لپ‌تاپ توسعه‌دهنده اتصال برقرار است.

چطور خطای DNS را از خطای TCP تشخیص دهیم؟

> ابتدا حل نام در همان محیط و سپس رسیدن به مقصد و پورت مورد انتظار رو می‌سنجم.

**Follow-up questions** #928 Connection Refused چه علتی را نشان می‌دهد؟ · #929 Connection Timeout چه علتی می‌تواند داشته باشد؟

## 928. Network troubleshooting — What does connection refused suggest?

Connection Refused چه علتی را نشان می‌دهد؟

> مقصد یا واسطه اتصال رو رد کرده است. listener، پورت و مسیر رو بررسی می‌کنم.

**Follow-up questions** #929 Connection Timeout چه علتی می‌تواند داشته باشد؟ · #927 چطور خطای DNS را از خطای TCP تشخیص دهیم؟

## 929. Network troubleshooting — What does a connection timeout suggest?

Connection Timeout چه علتی می‌تواند داشته باشد؟

> مسیر، محدودیت شبکه یا اشباع می‌تونه پاسخ رو عقب بیندازد. از وضعیت سرویس مقصد شاهد می‌گیرم.

**Follow-up questions** #928 Connection Refused چه علتی را نشان می‌دهد؟ · #930 NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟

## 930. Network troubleshooting — What does NetworkPolicy control?

NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟

> با پشتیبانی افزونهٔ شبکه، ارتباط ورودی یا خروجی Podهای انتخابی رو محدود می‌کنه.

**Follow-up questions** #929 Connection Timeout چه علتی می‌تواند داشته باشد؟ · #931 چرا localhost بین Containerهای یک Pod کار می‌کند؟

## 931. Network troubleshooting — Why can localhost work inside a pod?

چرا localhost بین Containerهای یک Pod کار می‌کند؟

> containerهای یک Pod فضای شبکه مشترک دارند. برای دو Pod جدا نشانی سرویس لازم است.

**Follow-up questions** #930 NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟ · #929 Connection Timeout چه علتی می‌تواند داشته باشد؟

## 932. Operational readiness — What belongs in a runbook?

**Scenario** تیم قرار است پشتیبانی شبانهٔ سرویس سفارش رو تحویل بگیرد.

یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟

> نشانه، دامنهٔ اثر، گام تشخیص، اقدام قابل برگشت، معیار بهبود و مسیر ارجاع.

**Follow-up questions** #933 چه چیزی Alert را قابل اقدام می‌کند؟ · #934 Synthetic Check چیست؟

## 933. Operational readiness — What makes an alert actionable?

چه چیزی Alert را قابل اقدام می‌کند؟

> اثر مشخص بر کاربر و تصمیم فوری قابل انجام توسط مسئول حاضر.

**Follow-up questions** #932 یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟ · #934 Synthetic Check چیست؟

## 934. Operational readiness — What is a synthetic check?

Synthetic Check چیست؟

> درخواست کنترل‌شدهٔ دوره‌ای که رفتار مسیر واقعی رو از بیرون می‌سنجد.

**Follow-up questions** #933 چه چیزی Alert را قابل اقدام می‌کند؟ · #935 چرا Postmortem بدون مقصرسازی برگزار کنیم؟

## 935. Operational readiness — Why hold a blameless postmortem?

چرا Postmortem بدون مقصرسازی برگزار کنیم؟

> هدف این است که دفعهٔ بعد یک اشتباه مشابه به قطعی تبدیل نشود. مثلاً اگر تغییر ناسازگار schema منتشر شده، اضافه کردن تست نسخهٔ قبلی به CI با یک مسئول مشخص از توصیهٔ «بیشتر دقت کنیم» مفیدتر است.

**Follow-up questions** #934 Synthetic Check چیست؟ · #936 چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟

## 936. Operational readiness — How do you verify recovery readiness?

چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟

> بازیابی آزمایشی رو زمان می‌گیرم و علاوه بر سلامت پردازش، صحت گردش سفارش رو می‌سنجم.

**Follow-up questions** #935 چرا Postmortem بدون مقصرسازی برگزار کنیم؟ · #934 Synthetic Check چیست؟

---

برای مطالعهٔ بیشتر · [Kubernetes](https://kubernetes.io/docs/concepts/workloads/management/) · [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · [Service](https://kubernetes.io/docs/concepts/services-networking/service/) · [Disruption budgets](https://kubernetes.io/docs/tasks/run-application/configure-pdb/)

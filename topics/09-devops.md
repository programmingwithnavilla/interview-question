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

> با مدیریت ReplicaSet وضعیت واقعی Podها رو به قالب و تعداد مطلوب نزدیک می‌کنه. Deployment وضعیت مطلوب replicaها و Pod template را به کمک ReplicaSet کنترل می‌کند و Podهای از دست رفته را جایگزین می‌کند.

**Example** اگر replica count روی سه باشد و یک Pod حذف شود، ReplicaSet یک Pod جایگزین می‌سازد.

**Follow-up questions** #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟ · #847 پراپرتی maxSurge چه کاری انجام می‌دهد؟

## 846. Kubernetes deployment — What triggers a rollout?

چه تغییری Rollout یک Deployment را شروع می‌کند؟

> تغییر template Pod مثل image جدید. تغییر صرف تعداد replica انتشار نسخهٔ تازه نیست. فقط تغییر در Pod template مانند image یا env یک ReplicaSet جدید می‌سازد. تغییر replicas به‌تنهایی rollout نسخه جدید نیست.

**Example** با تغییر image از app:v1 به app:v2 rollout رخ می‌دهد.

**Follow-up questions** #849 چرا Rollout ممکن است متوقف بماند؟ · #850 چطور پیشرفت Rollout را پایش کنیم؟

## 847. Kubernetes deployment — How does maxSurge work?

پراپرتی maxSurge چه کاری انجام می‌دهد؟

> ظرفیت اضافهٔ مجاز هنگام جایگزینی رو تعیین می‌کنه. یک نمونهٔ اضافه به منابع آزاد نیاز دارد. maxSurge تعداد Podهای اضافه نسبت به replicas مطلوب را در طول rollout محدود می‌کند. مقدار درصدی رو به بالا گرد می‌شود.

**Example** برای ۴ replica و maxSurge برابر ۱ تا ۵ Pod می‌توانند موقتاً فعال شوند.

**Follow-up questions** #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟ · #848 maxUnavailable برابر صفر چه معنی دارد؟

## 848. Kubernetes deployment — What does maxUnavailable zero mean?

maxUnavailable برابر صفر چه معنی دارد؟

> در روند به‌روزرسانی برنامه‌ریزی‌شده نباید ظرفیت آماده از تعداد مطلوب کمتر شود. در RollingUpdate باید تعداد Podهای Available تا حد تعداد replicaهای مطلوب حفظ شود. ظرفیت اضافه و readiness صحیح برای پیشرفت ضروری‌اند.

**Example** ۴ replica با maxUnavailable صفر و maxSurge یک، ابتدا Pod جدید را آماده می‌کنند.

**Follow-up questions** #847 پراپرتی maxSurge چه کاری انجام می‌دهد؟ · #849 چرا Rollout ممکن است متوقف بماند؟

## 849. Kubernetes deployment — Why can a rollout stall?

چرا Rollout ممکن است متوقف بماند؟

> ظرفیت ناکافی، تصویر نامعتبر یا شکست readiness مانع آماده شدن نمونهٔ تازه می‌شه. اگر image pull، scheduling، probe یا ظرفیت مشکل داشته باشد، ReplicaSet جدید به وضعیت Available نمی‌رسد. status و events علت را مشخص می‌کنند.

**Example** Pod جدید به دلیل کمبود memory Pending می‌ماند و rollout جلو نمی‌رود.

**Follow-up questions** #850 چطور پیشرفت Rollout را پایش کنیم؟ · #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟

## 850. Kubernetes deployment — How do you monitor the rollout?

چطور پیشرفت Rollout را پایش کنیم؟

> وضعیت انتشار، رخدادها و پاسخ مسیر اصلی رو کنار هم می‌سنجم. وضعیت rollout و تعداد updated و available replicas را همراه با events و metrics نسخه جدید بررسی می‌کنم.

**Example** با kubectl rollout status deployment/api منتظر تکمیل rollout می‌مانم و نرخ خطا را کنترل می‌کنم.

```bash
kubectl rollout status deployment/orders
kubectl describe deployment orders
```

**Follow-up questions** #849 چرا Rollout ممکن است متوقف بماند؟ · #846 چه تغییری Rollout یک Deployment را شروع می‌کند؟

## 851. Service discovery — How does a Service find pods?

**Scenario** یک سرویس تعریف شده ولی درخواست‌ها به هیچ Podی نمی‌رسند.

Service در Kubernetes چطور Podها را پیدا می‌کند؟

> سرویس از روی اسم Deployment Podها رو پیدا نمی‌کنه. selector آن باید با label Podها بخواند. برای همین وقتی ترافیک نمی‌رسد، اول labelها و بعد نشانی‌های EndpointSlice رو بررسی می‌کنم. Selector سرویس labels را match می‌کند و EndpointSlice مقصدهای آماده را منعکس می‌کند. IP ثابت سرویس، تغییر IP Podها را پنهان می‌کند.

**Example** اگر label Pod app=orders و selector سرویس app=order باشه، با وجود سه Pod سالم مقصدی پیدا نمی‌شه. پس از تطبیق باید سه نشانی آماده ببینیم.

```bash
kubectl get pods --show-labels
kubectl get svc orders -o yaml
kubectl get endpointslice -l kubernetes.io/service-name=orders
```

**Follow-up questions** #855 Pod چطور نام Service در Namespace دیگر را Resolve کند؟ · #852 فرق port و targetPort در Service چیست؟

## 852. Service discovery — port or targetPort?

فرق port و targetPort در Service چیست؟

> port درگاه Service و targetPort درگاه مقصد روی Pod است. port در سمت Service و targetPort در سمت Pod است. targetPort می‌تواند نام یک container port باشد.

**Example** در Service پورت ۸۰ ورودی به targetPort ۳۰۰۰ برنامه NestJS هدایت می‌شود.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #853 چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

## 853. Service discovery — Why can a running pod receive no traffic?

چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

> Running به معنی Ready نیست. readiness و شرایط endpoint رو بررسی می‌کنم. Running فقط وضعیت اجرای Pod است. readiness ناموفق، selector اشتباه یا port نادرست می‌تواند مانع دریافت ترافیک شود.

**Example** Pod در حال اجراست اما readiness به دلیل DB قطع‌شده false است.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #852 فرق port و targetPort در Service چیست؟

## 854. Service discovery — What if Node binds only to localhost?

اگر Node فقط روی localhost گوش بدهد چه می‌شود؟

> درخواست ورودی به IP Pod به listener محلی نمی‌رسد. به رابط مناسب bind می‌کنم. 127.0.0.1 در همان namespace شبکه معتبر است. برای دریافت ترافیک از Service باید برنامه روی آدرس قابل دسترس Pod گوش دهد.

**Example** سرور Node را روی 0.0.0.0:3000 listen می‌کنم.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #853 چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟

## 855. Service discovery — How do pods resolve another namespace?

Pod چطور نام Service در Namespace دیگر را Resolve کند؟

> از نام سرویس به همراه namespace مثل inventory.shop استفاده می‌کنم. DNS داخلی نام Service و namespace را resolve می‌کند. نام کامل برای جلوگیری از ابهام namespace مفید است.

**Example** api.billing.svc.cluster.local از namespace سفارش به سرویس مالی می‌رسد.

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #854 اگر Node فقط روی localhost گوش بدهد چه می‌شود؟

## 856. Service discovery — How do you inspect actual backends?

چطور Backend واقعی یک Service را بررسی کنیم؟

> labelها و آدرس endpoint آماده رو با Pod واقعی مقایسه می‌کنم. EndpointSliceها، شرایط ready و آدرس Podها را بررسی می‌کنم و با selector سرویس مقایسه می‌کنم.

**Example** kubectl get endpointslice -l kubernetes.io/service-name=api آدرس مقصدها را نشان می‌دهد.

```bash
kubectl get svc orders -o yaml
kubectl get endpointslices -l kubernetes.io/service-name=orders
```

**Follow-up questions** #851 Service در Kubernetes چطور Podها را پیدا می‌کند؟ · #855 Pod چطور نام Service در Namespace دیگر را Resolve کند؟

## 857. Traffic entry — What is ClusterIP?

**Scenario** یک دامنه باید API و رابط مدیریت رو به دو سرویس داخلی بفرستد.

ClusterIP در Kubernetes چیست؟

> نشانی پایدار مجازی برای دسترسی داخلی به Service. ClusterIP یک IP مجازی درون کلاستر همراه DNS پایدار فراهم می‌کند و معمولاً برای ترافیک داخلی مناسب است.

**Example** سرویس سفارش از طریق ClusterIP به inventory متصل می‌شود.

**Follow-up questions** #858 NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 858. Traffic entry — What does NodePort expose?

NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟

> درگاه تعیین‌شده روی گره‌های قابل دسترس رو به سرویس متصل می‌کنه. NodePort پورتی روی nodeها اختصاص می‌دهد که به Service می‌رسد. دسترسی بیرونی به شبکه و firewall وابسته است.

**Example** با NodePort 30080 از آدرس node روی همین پورت به API می‌رسیم.

**Follow-up questions** #857 ClusterIP در Kubernetes چیست؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 859. Traffic entry — When is LoadBalancer useful?

چه زمانی Service از نوع LoadBalancer مناسب است؟

> وقتی محیط از تأمین توزیع‌کنندهٔ بار خارجی برای سرویس پشتیبانی می‌کنه. LoadBalancer برای انتشار Service از طریق load balancer پیاده‌سازی‌شده توسط ارائه‌دهنده زیرساخت کاربرد دارد.

**Example** یک load balancer ابری ترافیک TCP ورودی را به Service کلاستر هدایت می‌کند.

**Follow-up questions** #858 NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟ · #860 چرا Ingress به Controller نیاز دارد؟

## 860. Traffic entry — Why does Ingress need a controller?

چرا Ingress به Controller نیاز دارد؟

> منبع Ingress فقط قواعد رو بیان می‌کنه و کنترلر آن‌ها رو در مسیر ترافیک پیاده می‌کنه. Ingress فقط قوانین مسیریابی HTTP را تعریف می‌کند. در عمل کنترلر سازگار باید آن‌ها را به تنظیمات ورودی تبدیل کند.

**Example** کنترلر NGINX درخواست /api را به سرویس backend هدایت می‌کند.

**Follow-up questions** #859 چه زمانی Service از نوع LoadBalancer مناسب است؟ · #861 TLS را کجا Terminate کنیم؟

## 861. Traffic entry — Where should TLS terminate?

TLS را کجا Terminate کنیم؟

> در مرز مورد اعتماد مثل gateway، با رمزگذاری مجدد داخلی هرجا مدل اعتماد لازم دارد. محل termination به مرز اعتماد و نیاز رمزنگاری داخلی بستگی دارد. در صورت نیاز ارتباط از proxy تا backend نیز TLS یا mTLS می‌خواهد.

**Example** TLS عمومی در Ingress خاتمه می‌یابد و ارتباط حساس داخلی دوباره رمزنگاری می‌شود.

**Follow-up questions** #860 چرا Ingress به Controller نیاز دارد؟ · #859 چه زمانی Service از نوع LoadBalancer مناسب است؟

## 862. Resource management — What does a resource request affect?

**Scenario** هر Pod ۲۵۶Mi درخواست حافظه و ۵۱۲Mi سقف دارد و در پیک به ۶۰۰Mi می‌رسد.

Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟

> زمان‌بند ظرفیت گره رو بر اساس درخواست منابع تخصیص می‌ده. Scheduler با request ظرفیت node را ارزیابی می‌کند و CPU request در سهم نسبی CPU و محاسبه HPA مبتنی بر utilization اهمیت دارد.

**Example** Pod با request حافظه ۵۱۲Mi فقط روی node با ظرفیت قابل تخصیص کافی قرار می‌گیرد.

**Follow-up questions** #863 وقتی Container به CPU Limit برسد چه می‌شود؟ · #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

## 863. Resource management — What happens at the CPU limit?

وقتی Container به CPU Limit برسد چه می‌شود؟

> اجرای پردازش ممکنه سهمیه‌بندی و زمان پاسخ طولانی شود. CPU limit مقدار زمان CPU قابل مصرف را محدود می‌کند. throttling می‌تواند latency را حتی با حافظه کافی افزایش دهد.

**Example** API دارای CPU limit نیم هسته در بار زیاد دچار throttling و رشد p99 می‌شود.

**Follow-up questions** #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟ · #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

## 864. Resource management — What happens above the memory limit?

اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

> در فشار حافظه container ممکنه با OOMKilled متوقف و طبق سیاست بازآغاز شود. عبور از memory limit ممکن است باعث OOM kill شود. وضعیت termination و الگوی حافظه باید برای تشخیص بررسی شوند.

**Example** پردازش فایل حجیم RSS را از ۵۱۲Mi عبور می‌دهد و Pod restart می‌شود.

**Follow-up questions** #863 وقتی Container به CPU Limit برسد چه می‌شود؟ · #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

## 865. Resource management — Why keep the V8 heap below the container limit?

چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟

> برای buffer، کد بومی، پشته و سایر تخصیص‌های بیرون heap فضا لازم است. RSS شامل heap، Bufferهای خارجی، stack و overhead runtime است. تنظیم heap برابر تمام limit حاشیه امن را حذف می‌کند.

**Example** برای کانتینر ۱Gi، heap را با توجه به مصرف Buffer و RSS مشاهده‌شده پایین‌تر تنظیم می‌کنم.

**Follow-up questions** #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟ · #863 وقتی Container به CPU Limit برسد چه می‌شود؟

## 866. Resource management — How do you size limits?

چطور مقدار Resource Limit را انتخاب کنیم؟

> توزیع مصرف در بار واقعی، اوج شروع، زمان GC و حاشیهٔ رشد رو اندازه می‌گیرم. request را با بار معمول و limit را با peak واقعی، SLO و حاشیه امن تنظیم می‌کنم. load test و OOM و throttling را می‌سنجم.

**Example** اگر RSS در peak برابر ۶۰۰Mi است، حد را پس از بررسی headroom و الگوی بار تعیین می‌کنم.

**Follow-up questions** #865 چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟ · #864 اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟

## 867. Autoscaling — Why might CPU-based HPA miss demand?

**Scenario** طول صف زیاد شده اما CPU پردازشگرها چون منتظر API خارجی‌اند پایین است.

چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟

> کار محدود به I/O با CPU کم هم عقب می‌مونه. نرخ و سن صف رو می‌سنجم. سرویس I/O-bound ممکن است با CPU کم صف و latency بالا داشته باشد. سنجه متناسب با bottleneck مناسب‌تر است.

**Example** Worker پیام با queue lag بالا و CPU فقط ۲۰ درصد به replica بیشتر نیاز دارد.

**Follow-up questions** #870 تفاوت HPA و VPA چیست؟ · #868 چطور maxReplicas را تعیین کنیم؟

## 868. Autoscaling — How do you choose maxReplicas?

چطور maxReplicas را تعیین کنیم؟

> از سقف اتصال دیتابیس و سهمیهٔ سرویس مقصد و ظرفیت گره‌ها حد عملی می‌سازم. حد بالای replica باید بر اساس ظرفیت downstream، budget و محدودیت connectionها تنظیم شود.

**Example** اگر DB فقط ۲۰۰ connection و هر Pod ده connection دارد، برای دیگر مصرف‌کننده‌ها نیز ظرفیت رزرو می‌کنم.

**Follow-up questions** #867 چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟ · #869 Stabilization Window در HPA چیست؟

## 869. Autoscaling — What is a stabilization window?

Stabilization Window در HPA چیست؟

> در تصمیم مقیاس، توصیه‌های اخیر رو لحاظ می‌کنه تا افت کوتاه باعث کوچک‌سازی سریع نشود. پنجره تثبیت تغییر replica را از نوسان موقت محافظت می‌کند. رفتار scale-up و scale-down قابل تنظیم است.

**Example** بعد از یک افت کوتاه در ترافیک، حذف replicaها به تأخیر می‌افتد.

**Follow-up questions** #868 چطور maxReplicas را تعیین کنیم؟ · #870 تفاوت HPA و VPA چیست؟

## 870. Autoscaling — HPA or VPA?

تفاوت HPA و VPA چیست؟

> اگر به جای سه Pod شش Pod بخواهم HPA به کار می‌آید. اگر مشکل این باشه که هر Pod به حافظهٔ بیشتری نیاز دارد، VPA می‌تونه منابع مناسب هر Pod رو پیشنهاد بدهد یا بر اساس تنظیمات اعمال کند. HPA تعداد replica را عوض می‌کند و VPA منابع هر Pod را پیشنهاد یا تنظیم می‌کند. تغییر هم‌زمان منابع و معیار CPU باید هماهنگ شود.

**Example** API stateless را افقی scale می‌کنم و برای sizing حافظه پیشنهاد VPA را بررسی می‌کنم.

**Follow-up questions** #867 چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟ · #869 Stabilization Window در HPA چیست؟

## 871. Autoscaling — What does a node autoscaler solve?

Node Autoscaler چه مشکلی را حل می‌کند؟

> وقتی Pod مناسب گرهٔ دارای جای کافی ندارد، در محیط پشتیبانی‌شده ظرفیت گره اضافه می‌کنه. وقتی Pod به دلیل منابع یا محدودیت placement قابل schedule نیست، node autoscaler ظرفیت زیرساخت را بررسی می‌کند.

**Example** HPA تعداد Workerها را افزایش می‌دهد و نبود node مناسب باعث درخواست ظرفیت جدید می‌شود.

**Follow-up questions** #870 تفاوت HPA و VPA چیست؟ · #869 Stabilization Window در HPA چیست؟

## 872. Availability — How do topology spread constraints help?

**Scenario** هر شش Pod روی یک node افتاده‌اند و تیم زیرساخت می‌خواد آن رو تخلیه کند.

Topology Spread Constraints چه کمکی می‌کند؟

> پراکندگی نمونه‌ها رو بر اساس کلید میزبان یا ناحیه تنظیم می‌کنن. Podها بر اساس topology key مانند zone توزیع می‌شوند. maxSkew و سیاست scheduling میزان انعطاف را تعیین می‌کنند.

**Example** شش replica بین سه zone پخش می‌شوند تا خرابی یک zone همه را متوقف نکند.

**Follow-up questions** #873 PodDisruptionBudget از چه چیزی محافظت می‌کند؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 873. Availability — What does a PodDisruptionBudget protect?

PodDisruptionBudget از چه چیزی محافظت می‌کند؟

> اختلال هم‌زمان داوطلبانه از طریق eviction رو محدود می‌کنه، نه خرابی ناگهانی سخت‌افزار. PDB بودجه disruption داوطلبانه مانند eviction هنگام drain را تعیین می‌کند. خرابی ناگهانی node را تضمین نمی‌کند.

**Example** هنگام به‌روزرسانی node اجازه می‌دهم حداکثر یک replica هم‌زمان evict شود.

**Follow-up questions** #872 Topology Spread Constraints چه کمکی می‌کند؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 874. Availability — What does minAvailable four allow?

minAvailable برابر چهار چه معنی دارد؟

> با شش Pod سالم، دو اختلال داوطلبانه در محدودهٔ بودجه جا می‌گیره. برای پنج replica سالم، minAvailable چهار معمولاً به یک eviction هم‌زمان اجازه می‌دهد. اگر فقط چهار سالم باشند بودجه صفر است.

**Example** قبل از drain سرور، وضعیت Podهای Ready را کنترل می‌کنم.

**Follow-up questions** #873 PodDisruptionBudget از چه چیزی محافظت می‌کند؟ · #875 چرا drain یک Node ممکن است طولانی شود؟

## 875. Availability — Why can drain wait indefinitely?

چرا drain یک Node ممکن است طولانی شود؟

> اگر جایگزین آماده نشود، بودجه ممکنه eviction بعدی رو اجازه ندهد. PDB، خرابی Podها یا نبود ظرفیت جایگزین می‌تواند eviction را متوقف کند. با بررسی events علت را حل می‌کنم.

**Example** سرویس با دو replica و PDB minAvailable=2 اجازه drain یک Pod را نمی‌دهد.

**Follow-up questions** #874 minAvailable برابر چهار چه معنی دارد؟ · #876 چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

## 876. Availability — Why reserve spare capacity?

چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

> بدون منابع آزاد Podهای جابه‌جا‌شده Pending می‌مونن و بازیابی طول می‌کشد. ظرفیت رزرو برای rollout و خرابی node یا zone حیاتی است. بررسی فقط بار عادی معیار کافی برای HA نیست.

**Example** اگر یک zone از سه zone حذف شود، دو zone باقی‌مانده باید ظرفیت peak را داشته باشند.

**Follow-up questions** #875 چرا drain یک Node ممکن است طولانی شود؟ · #874 minAvailable برابر چهار چه معنی دارد؟

## 877. Container shutdown — What should happen on SIGTERM?

**Scenario** Pod هنگام خروج یک درخواست ۱۵ ثانیه‌ای و یک پیام تأییدنشده دارد.

با رسیدن SIGTERM به Container چه کاری انجام دهیم؟

> وقتی SIGTERM می‌رسد، درخواست و پیام تازه قبول نمی‌کنم. به کارهای جاری تا یک مهلت مشخص فرصت می‌دم و برای پیامی که هنوز ثبت نشده ACK نمی‌فرستم. دریافت SIGTERM باید توقف پذیرش کار جدید، drain درخواست‌ها و بستن connectionها را آغاز کند. کل مسیر باید deadline داشته باشد.

**Example** Worker مصرف پیام را قطع می‌کند، کار جاری را finalize و سپس connection broker را می‌بندد.

**Follow-up questions** #878 Hook مربوط به preStop چه کاربردی دارد؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 878. Container shutdown — What is preStop used for?

Hook مربوط به preStop چه کاربردی دارد؟

> از preStop می‌شه برای شروع تخلیهٔ اتصال‌ها استفاده کرد. زمان اجرای خودش هم از همان مهلتی کم می‌شه که Kubernetes برای خاتمهٔ Pod داده است. preStop قبل از SIGTERM اجرا می‌شود و بخشی از grace period است. برای هماهنگی drain قابل استفاده است.

**Example** قبل از shutdown برنامه چند ثانیه برای propagation حذف endpoint در نظر می‌گیرد.

**Follow-up questions** #877 با رسیدن SIGTERM به Container چه کاری انجام دهیم؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 879. Container shutdown — How do you size terminationGracePeriodSeconds?

مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

> زمان hook و انتشار وضعیت مقصد و پایان کارهای قابل انتظار رو با حاشیه لحاظ می‌کنم. زمان grace را از حداکثر درخواست مجاز، drain، preStop و cleanup همراه با حاشیه تعیین می‌کنم.

**Example** اگر drain حدود ۱۵ ثانیه و cleanup حدود ۵ ثانیه است، grace مناسب را با آزمایش تعیین می‌کنم.

**Follow-up questions** #878 Hook مربوط به preStop چه کاربردی دارد؟ · #880 اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟

## 880. Container shutdown — What if the grace period expires?

اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟

> پردازش می‌تونه اجباری متوقف شود. کار باقی‌مانده باید از وضعیت ماندگار قابل بازیابی باشه. پس از grace period فرایند باقی‌مانده با SIGKILL پایان می‌یابد. cleanup تضمینی نیست و کار باید recoverable باشد.

**Example** Job ناتمام ACK نشده پس از کشته شدن Worker دوباره تحویل داده می‌شود.

**Follow-up questions** #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟ · #881 چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟

## 881. Container shutdown — Why should Node receive signals directly?

چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟

> اجرای مستقیم با فرم exec از گم شدن سیگنال پشت shell نامناسب جلوگیری می‌کنه. یک shell واسط ممکن است signal را forward نکند. exec-form CMD یا init مناسب دریافت SIGTERM و جمع‌کردن فرایند فرزند را تسهیل می‌کند.

**Example** CMD ["node","dist/main.js"] باعث می‌شود Node مستقیماً signal دریافت کند.

```dockerfile
CMD ["node", "dist/main.js"]
```

**Follow-up questions** #880 اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟ · #879 مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟

## 882. Configuration — ConfigMap or Secret?

**Scenario** نسخهٔ برنامه ثابت است ولی نشانی سرویس و اعتبار دسترسی بین محیط‌ها تفاوت دارد.

تفاوت ConfigMap و Secret چیست؟

> پیکربندی غیرحساس در ConfigMap و مقادیر حساس با کنترل دسترسی در Secret یا مدیر اسرار. ConfigMap برای پیکربندی عادی و Secret برای داده حساس است. RBAC و encryption at rest نیز لازم‌اند.

**Example** نام DB در ConfigMap و credential آن در Secret مدیریت می‌شود.

**Follow-up questions** #883 آیا Base64 از Kubernetes Secret محافظت می‌کند؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 883. Configuration — Does base64 protect a Kubernetes Secret?

آیا Base64 از Kubernetes Secret محافظت می‌کند؟

> خیر. دسترسی حداقلی، حفاظت ذخیره‌سازی و محدودیت نمایش در log لازم است. base64 یک encoding قابل برگشت است. جلوگیری از افشا به RBAC، encryption و کنترل logging وابسته است.

**Example** کاربری که Secret را می‌خواند می‌تواند مقدار base64 را decode کند.

**Follow-up questions** #882 تفاوت ConfigMap و Secret چیست؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 884. Configuration — Do environment variables refresh automatically?

آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

> مقدار محیط پردازش جاری خودکار تغییر نمی‌کنه. نمونه رو طبق برنامه جایگزین می‌کنم. env فرایند در زمان ایجاد container تعیین می‌شود. تغییر ConfigMap یا Secret معمولاً نیاز به ایجاد مجدد Pod برای env دارد.

**Example** بعد از تغییر API_URL، Deployment را با rollout برنامه‌ریزی‌شده به‌روز می‌کنم.

**Follow-up questions** #883 آیا Base64 از Kubernetes Secret محافظت می‌کند؟ · #885 تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟

## 885. Configuration — How do mounted updates differ?

تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟

> فایل volume عادی ممکنه با تأخیر به‌روز شود. برنامه باید دوباره بخواند و subPath استثنا دارد. volumeهای ConfigMap و Secret معمولاً با تأخیر به‌روز می‌شوند، ولی برنامه باید فایل را دوباره بخواند. subPath به‌روزرسانی خودکار ندارد.

**Example** سرویس TLS می‌تواند فایل گواهی جدید را reload کند.

**Follow-up questions** #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟ · #886 چطور Credential را بدون اختلال Rotate کنیم؟

## 886. Configuration — How do you rotate credentials safely?

چطور Credential را بدون اختلال Rotate کنیم؟

> مدت کوتاه هر دو اعتبار معتبر، سپس انتقال و تأیید مصرف نسخهٔ تازه و لغو قبلی. با credential جدید مسیر اتصال را فعال می‌کنم، نسخه‌ها را مرحله‌ای به‌روز کرده و بعد از اطمینان credential قدیمی را revoke می‌کنم.

**Example** رمز DB جدید در Secret ثبت و Podها نوبتی restart می‌شوند.

**Follow-up questions** #885 تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟ · #884 آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟

## 887. Docker builds — Why use multi-stage builds?

**Scenario** تصویر تولید با ابزار کامپایل و تست به یک گیگابایت رسیده است.

چرا از Multi-stage Build در Docker استفاده می‌کنیم؟

> ساخت در مرحلهٔ ابزارها و انتقال فقط خروجی و وابستگی اجرای لازم به تصویر نهایی. مرحله build ابزار و devDependencies را در اختیار دارد و مرحله نهایی فقط runtime artifact لازم را دریافت می‌کند.

**Example** TypeScript در image builder کامپایل می‌شود و dist به image runtime کپی می‌شود.

**Follow-up questions** #888 چرا Lockfile را قبل از کد کپی می‌کنیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 888. Docker builds — Why copy the lockfile before source?

چرا Lockfile را قبل از کد کپی می‌کنیم؟

> تغییر کد عادی لایهٔ نصب وابستگی ثابت رو بی‌دلیل باطل نمی‌کنه. Docker cache لایه install را تا زمانی که manifest و lockfile ثابت باشند قابل استفاده نگه می‌دارد.

**Example** تغییر یک فایل controller نباید هر بار npm ci را از ابتدا اجرا کند.

**Follow-up questions** #887 چرا از Multi-stage Build در Docker استفاده می‌کنیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 889. Docker builds — Why use npm ci in CI?

چرا در CI از npm ci استفاده کنیم؟

> وابستگی رو طبق lockfile نصب می‌کنه و ناسازگاری با package.json رو اعلام می‌کنه. npm ci بر اساس lockfile نصب تمیز انجام می‌دهد و اختلاف manifest و lock را خطا می‌داند. تکرارپذیری build بهتر می‌شود.

**Example** Pipeline روی commit دارای lockfile همگام npm ci و test را اجرا می‌کند.

**Follow-up questions** #888 چرا Lockfile را قبل از کد کپی می‌کنیم؟ · #890 چه فایل‌هایی را در dockerignore قرار دهیم؟

## 890. Docker builds — What belongs in dockerignore?

چه فایل‌هایی را در dockerignore قرار دهیم؟

> node_modules محلی، دادهٔ آزمایشی، فایل حساس و خروجی غیرلازم. فایل‌های غیرضروری و حساس مانند .git، node_modules، گزارش‌های محلی و .env را از context حذف می‌کنم.

**Example** با این کار فایل credential به‌صورت تصادفی در لایه image کپی نمی‌شود.

**Follow-up questions** #889 چرا در CI از npm ci استفاده کنیم؟ · #891 چرا Image را با Digest ثابت می‌کنیم؟

## 891. Docker builds — Why pin image digests?

چرا Image را با Digest ثابت می‌کنیم؟

> ممکنه فردا همان tag به تصویر دیگری اشاره کند. با digest می‌تونم نشان بدهم نسخه‌ای که در تولید اجرا شده دقیقاً همان خروجی تست‌شده است. tag می‌تواند به image دیگری اشاره کند اما digest محتوای manifest مشخصی را تعیین می‌کند.

**Example** نسخه تست‌شده با digest sha256 مشخص بین staging و production ترفیع پیدا می‌کند.

**Follow-up questions** #890 چه فایل‌هایی را در dockerignore قرار دهیم؟ · #889 چرا در CI از npm ci استفاده کنیم؟

## 892. Container runtime — Why can native modules break?

**Scenario** برنامه روی لپ‌تاپ اجرا می‌شه اما در تصویر کم‌حجم Linux بالا نمی‌آید.

چرا ماژول Native نود ممکن است در Container خراب شود؟

> معماری پردازنده، ABI نسخهٔ Node یا کتابخانهٔ C محیط build و اجرا متفاوت است. Native addon به ABI، معماری و libc وابسته است. build و runtime باید سازگاری لازم را داشته باشند.

**Example** ماژول ساخته‌شده روی glibc ممکن است در Alpine مبتنی بر musl load نشود.

**Follow-up questions** #893 چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 893. Container runtime — Why avoid copying host node_modules?

چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟

> بسته‌های بومی و مسیرها ممکنه مختص سیستم میزبان باشن. پکیج‌های میزبان می‌توانند دارای binary نامناسب، dev dependency یا symlinkهای محلی باشند.

**Example** node_modules روی Windows را کپی نمی‌کنم و داخل image لینوکسی نصب انجام می‌دهم.

**Follow-up questions** #892 چرا ماژول Native نود ممکن است در Container خراب شود؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 894. Container runtime — What does EXPOSE do?

دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

> پورت مورد انتظار رو مستند می‌کنه و به‌تنهایی آن رو روی میزبان منتشر نمی‌کنه. EXPOSE metadata درباره پورت مورد انتظار image است. انتشار پورت از طریق runtime یا Service جداگانه انجام می‌شود.

**Example** EXPOSE 3000 به‌تنهایی پورت ۳۰۰۰ میزبان را باز نمی‌کند.

**Follow-up questions** #893 چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟ · #895 چرا کانتینر را با کاربر non-root اجرا کنیم؟

## 895. Container runtime — Why run as non-root?

چرا کانتینر را با کاربر non-root اجرا کنیم؟

> دامنهٔ دسترسی پردازش و اثر اشتباهات رو محدود می‌کنه. مسیرهای نوشتنی لازم رو جدا مجاز می‌کنم. کاربر غیر root اثر آسیب‌پذیری برنامه را محدود می‌کند. مالکیت فایل‌ها و قابلیت‌های مورد نیاز هم باید تنظیم شوند.

**Example** image فقط اجازه نوشتن در مسیر cache برنامه را به UID اجرای Node می‌دهد.

**Follow-up questions** #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟ · #896 لاگ‌های برنامه داخل Container کجا ارسال شوند؟

## 896. Container runtime — Where should application logs go?

لاگ‌های برنامه داخل Container کجا ارسال شوند؟

> به stdout و stderr ساختاریافته تا جمع‌آورندهٔ محیط مدیریتشان کند. لاگ ساختاریافته به stdout و stderr اجازه جمع‌آوری متمرکز می‌دهد. retention در سامانه جمع‌آوری تنظیم می‌شود.

**Example** خطای درخواست به صورت JSON با requestId در stdout ثبت می‌شود.

**Follow-up questions** #895 چرا کانتینر را با کاربر non-root اجرا کنیم؟ · #894 دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟

## 897. Storage — What survives a container restart in emptyDir?

**Scenario** تصاویر روی دیسک محلی Pod نوشته شده‌اند و پس از تغییر نسخه ناپدید می‌شن.

کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟

> تا وقتی همان Pod باقی است دادهٔ volume پابرجاست. حذف Pod آن رو از بین می‌برد. emptyDir به عمر Pod وابسته است و restart یک container آن را حذف نمی‌کند. با حذف Pod محتوای volume از بین می‌رود.

**Example** فایل موقت بین دو container یک Pod به اشتراک گذاشته می‌شود.

**Follow-up questions** #898 تفاوت PV و PVC چیست؟ · #899 StorageClass در Kubernetes چیست؟

## 898. Storage — PV or PVC?

تفاوت PV و PVC چیست؟

> PV خود فضای ذخیره‌سازی است و PVC درخواست استفاده از آن. مثلاً برنامه برای ۲۰ گیگابایت فضا یک PVC تعریف می‌کنه و Kubernetes آن رو به یک PV سازگار وصل می‌کنه. PV منبع ذخیره‌سازی و PVC درخواست ظرفیت و access mode برای استفاده Pod است. binding آن‌ها را مرتبط می‌کند.

**Example** StatefulSet برای هر replica یک PVC ده GiB درخواست می‌کند.

**Follow-up questions** #897 کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟ · #899 StorageClass در Kubernetes چیست؟

## 899. Storage — What is a StorageClass?

StorageClass در Kubernetes چیست؟

> سیاست تأمین و ویژگی‌های ذخیره‌ساز رو برای ساخت پویای volume مشخص می‌کنه. StorageClass نحوه provisioning، گزینه‌های provider و ویژگی‌های volume را توصیف می‌کند.

**Example** DB با کلاس SSD و داده آرشیوی با کلاس ارزان‌تر volume می‌گیرند.

**Follow-up questions** #898 تفاوت PV و PVC چیست؟ · #900 چرا برای آپلودها از Object Storage استفاده کنیم؟

## 900. Storage — Why use object storage for uploads?

چرا برای آپلودها از Object Storage استفاده کنیم؟

> همهٔ replicaها با مجوز به یک نسخه دسترسی دارند و عمر فایل از Pod جداست. Object Storage مستقل از lifecycle replicaهاست و دسترسی مشترک، lifecycle و signed URL را ممکن می‌کند.

**Example** آپلود کاربر در S3 ذخیره و فقط object key در DB ثبت می‌شود.

**Follow-up questions** #899 StorageClass در Kubernetes چیست؟ · #901 آیا Persistent Storage نیاز به Backup را حذف می‌کند؟

## 901. Storage — Does persistent storage remove backup needs?

آیا Persistent Storage نیاز به Backup را حذف می‌کند؟

> نه. Soft Delete و خرابی داده همچنان به نسخهٔ بازیابی مستقل نیاز دارند. Volume پایدار از restart محافظت می‌کند ولی حذف اشتباه، corruption یا خرابی گسترده همچنان نیازمند restore است.

**Example** backup روزانه DB را روی مقصد مستقل نگه می‌دارم و restore آزمایشی انجام می‌دهم.

**Follow-up questions** #900 چرا برای آپلودها از Object Storage استفاده کنیم؟ · #899 StorageClass در Kubernetes چیست؟

## 902. Batch workloads — Job or Deployment?

**Scenario** هر شب یک گزارش و پیش از انتشار یک migration انجام می‌شه.

چه زمانی Job و چه زمانی Deployment استفاده کنیم؟

> برای کار پایان‌پذیر Job و برای سرویس پیوسته Deployment مناسبه. Job برای اجرای کار تا تکمیل و Deployment برای نگه داشتن replicaهای یک سرویس طولانی‌مدت مناسب است.

**Example** Migration کنترل‌شده با Job و HTTP API با Deployment اجرا می‌شود.

**Follow-up questions** #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟ · #903 CronJob بهتر است یا Timer داخل هر Pod؟

## 903. Batch workloads — CronJob or a timer inside every pod?

CronJob بهتر است یا Timer داخل هر Pod؟

> CronJob زمان‌بندی رو از تعداد نسخه‌های API جدا می‌کنه. CronJob schedule مرکزی تولید Job را فراهم می‌کند. همچنان احتمال missed یا duplicate execution باید مدیریت شود.

**Example** پاک‌سازی گزارش‌ها با CronJob هر شب اجرا می‌شود و idempotent است.

**Follow-up questions** #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟ · #902 چه زمانی Job و چه زمانی Deployment استفاده کنیم؟

## 904. Batch workloads — What does concurrencyPolicy Forbid do?

concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

> با Forbid اگر اجرای قبلی همان CronJob هنوز تمام نشده باشه، اجرای بعدی هم‌زمان شروع نمی‌شه. دو CronJob جدا با این گزینه همدیگر رو متوقف نمی‌کنن. Forbid مانع اجرای هم‌زمان دو Job متعلق به همان CronJob می‌شود. اجرای نوبت بعدی ممکن است skip شود.

**Example** اگر گزارش ساعتی ۷۵ دقیقه طول بکشد، در دقیقهٔ ۶۰ اجرای هم‌پوشان شروع نمی‌شه. برای نوبت جاافتاده باید سیاست جبران تعریف کرد.

**Follow-up questions** #903 CronJob بهتر است یا Timer داخل هر Pod؟ · #905 چرا Job باید Idempotent باشد؟

## 905. Batch workloads — Why should jobs be idempotent?

چرا Job باید Idempotent باشد؟

> شروع مجدد یا تلاش دوباره ممکنه پس از ثبت بخشی از نتیجه رخ دهد. Retry، restart و duplicate scheduling می‌توانند یک کار را چند بار اجرا کنند. اثر عملیات باید با کلید یکتا یا checkpoint کنترل شود.

**Example** گزارش روزانه با کلید تاریخ تولید می‌شود و اجرای دوباره رکورد اضافی ایجاد نمی‌کند.

**Follow-up questions** #906 چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟ · #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

## 906. Batch workloads — How do you bound failed jobs?

چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟

> سقف تعداد تلاش رو با backoffLimit و حداکثر مدت رو با activeDeadlineSeconds تعیین می‌کنم. بعد از عبور از سقف، علت آخرین شکست باید برای تیم قابل پیگیری باشه. backoffLimit تعداد retry و activeDeadlineSeconds زمان کل اجرای Job را محدود می‌کنند. وضعیت شکست باید مانیتور شود.

**Example** Export ناموفق پس از حد مشخص retry متوقف و alert می‌دهد.

**Follow-up questions** #905 چرا Job باید Idempotent باشد؟ · #904 concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟

## 907. CI quality gates — What should block a merge?

**Scenario** دو تیم روی شاخه‌های کوتاه کار می‌کنن و روزانه چند تغییر به main می‌رود.

چه چیزی باید جلوی Merge را در CI بگیرد؟

> شکست build، آزمون ضروری، بررسی قرارداد یا نقض قاعدهٔ مهم توافق‌شده. Build، تست‌های مرتبط، lint و کنترل امنیتی مورد توافق باید روی وضعیت قابل merge موفق باشند.

**Example** تغییر endpoint بدون تست authorization لازم اجازه merge نمی‌گیرد.

**Follow-up questions** #908 چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 908. CI quality gates — Why test the merged result?

چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟

> دو تغییر جداگانهٔ سالم ممکنه پس از ترکیب ناسازگار شوند. تغییرات هم‌زمان ممکن است جداگانه سالم و در ترکیب ناسازگار باشند. merge queue این وضعیت را قبل از merge می‌آزماید.

**Example** دو PR جداگانه schema و query را تغییر می‌دهند و ترکیب آن‌ها در CI تست می‌شود.

**Follow-up questions** #907 چه چیزی باید جلوی Merge را در CI بگیرد؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 909. CI quality gates — CI cache or artifact?

تفاوت CI Cache و Artifact چیست؟

> کش برای کاهش هزینهٔ بازسازی است. artifact خروجی مشخص و قابل انتقال یک اجراست. Cache برای سرعت و قابل بازتولید است. Artifact خروجی مشخص build یا test برای استفاده بعدی و traceability است.

**Example** npm cache را برای سرعت و فایل image metadata را برای deploy ذخیره می‌کنم.

**Follow-up questions** #908 چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟ · #910 چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟

## 910. CI quality gates — How do you prevent concurrent releases?

چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟

> انتشار هر محیط رو سری و هویت نسخهٔ هدف رو قبل از تغییر بررسی می‌کنم. Concurrency group یا قفل محیط از deploy هم‌زمان جلوگیری می‌کند. نسخه مطلوب و وضعیت deploy باید قابل ردیابی باشد.

**Example** Release جدید قبل از تکمیل rollout قبلی وارد production نمی‌شود.

**Follow-up questions** #909 تفاوت CI Cache و Artifact چیست؟ · #911 چرا برای Production دوباره Build نکنیم؟

## 911. CI quality gates — Why avoid rebuilding for production?

چرا برای Production دوباره Build نکنیم؟

> خروجی دوباره‌ساخته‌شده ممکنه با نسخهٔ آزمایش‌شده فرق کند. همان digest رو ارتقا می‌دم. Artifact ساخته و آزموده‌شده با همان digest به production ترفیع داده می‌شود. Config محیط هنگام اجرا تزریق می‌شود.

**Example** Image staging عیناً با digest مشخص در production اجرا می‌شود.

**Follow-up questions** #910 چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟ · #909 تفاوت CI Cache و Artifact چیست؟

## 912. Release strategies — What is a canary release?

**Scenario** سرویس پرداخت جدید باید ابتدا روی پنج درصد درخواست‌ها ارزیابی شود.

Canary Release چیست؟

> نسخهٔ تازه سهم کوچک کنترل‌شده می‌گیره و فقط با سلامت شاخص‌ها گسترش می‌یابد. نسخه جدید ابتدا سهم محدودی از ترافیک یا کاربران را می‌گیرد. از روی معیارهای مقایسه‌ای برای افزایش ترافیک یا rollback تصمیم می‌گیرم.

**Example** درصد کمی از درخواست‌ها وارد v2 می‌شود و latency و error rate با v1 مقایسه می‌شوند.

**Follow-up questions** #913 آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 913. Release strategies — Can pod proportions guarantee request percentages?

آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟

> نه. اتصال‌های پایدار و وزن ترافیک فرق دارند. مسیریابی وزنی لازم است. Connection reuse، session affinity و الگوی درخواست باعث تفاوت replica ratio و traffic ratio می‌شوند. routing وزن‌دار کنترل دقیق‌تری دارد.

**Example** یک Pod از ده Pod ممکن است بیش از ۱۰ درصد درخواست بگیرد.

**Follow-up questions** #912 Canary Release چیست؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 914. Release strategies — When is blue-green attractive?

چه زمانی Blue-Green Deployment مناسب است؟

> وقتی دو محیط هم‌زمان ممکن و جابه‌جایی مسیر و بازگشت سریع ارزشمند است. دو محیط کامل امکان تغییر سریع مسیر ترافیک را می‌دهند. هزینه ظرفیت و سازگاری schema در فاصله بین نسخه‌ها مهم است.

**Example** پس از warm-up محیط green، load balancer ترافیک را از blue منتقل می‌کند.

**Follow-up questions** #913 آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟ · #915 Release Guardrail چیست؟

## 915. Release strategies — What is a release guardrail?

Release Guardrail چیست؟

> حد قابل سنجش مثل رشد خطای پرداخت یا تأخیر که عبور از آن انتشار رو متوقف می‌کنه. Guardrail آستانه‌ای برای توقف یا rollback خودکار با توجه به error rate، latency یا شاخص کسب‌وکار است.

**Example** اگر p95 نسخه canary از آستانه توافق‌شده عبور کند rollout متوقف می‌شود.

**Follow-up questions** #914 چه زمانی Blue-Green Deployment مناسب است؟ · #916 چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟

## 916. Release strategies — Why separate deploy from release?

چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟

> با flag کد رو زودتر مستقر و فعال شدن قابلیت رو برای گروه کنترل‌شده تنظیم می‌کنم. Feature flag اجازه می‌دهد کد deploy شده ولی قابلیت برای گروه‌های کنترل‌شده فعال شود. flag عمر و مالک مشخص می‌خواهد.

**Example** پرداخت جدید در image تولیدی است و ابتدا فقط برای کاربران آزمایشی فعال می‌شود.

**Follow-up questions** #915 Release Guardrail چیست؟ · #914 چه زمانی Blue-Green Deployment مناسب است؟

## 917. Incident triage — Where do you check recent changes?

**Scenario** پس از استقرار، بخشی از درخواست‌ها ۵۰۲ می‌گیرن و چند Pod آماده نیستن.

در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟

> زمان خطا رو با تاریخچهٔ انتشار، پیکربندی و تغییر وابستگی تطبیق می‌دم. Timeline آخرین deploy، config، feature flag و تغییر زیرساخت را با شروع incident تطبیق می‌دهم.

**Example** افزایش 5xx دقیقاً بعد از rollout نسخه جدید بررسی را به همان تغییر هدایت می‌کند.

**Follow-up questions** #918 چطور علت وضعیت Pending پاد را پیدا کنیم؟ · #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟

## 918. Incident triage — How do you diagnose Pending?

چطور علت وضعیت Pending پاد را پیدا کنیم؟

> رخدادهای scheduling، ظرفیت، محدودیت placement و اتصال volume رو بررسی می‌کنم. describe Pod و eventها علت scheduling مانند کمبود resource، taint یا PVC را نشان می‌دهند.

**Example** Pod Pending با پیام Insufficient cpu به node یا request مناسب نیاز دارد.

**Follow-up questions** #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟ · #917 در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟

## 919. Incident triage — How do you diagnose ImagePullBackOff?

چطور ImagePullBackOff را عیب‌یابی کنیم؟

> نشانی و نسخهٔ تصویر، دسترسی registry و مجوز حساب اجرا رو کنترل می‌کنم. نام image، tag، credential registry، شبکه و پیام events را بررسی می‌کنم.

**Example** در describe خطای unauthorized نشان می‌دهد imagePullSecret اشتباه است.

**Follow-up questions** #918 چطور علت وضعیت Pending پاد را پیدا کنیم؟ · #920 چطور خطای اجرای قبلی Container را ببینیم؟

## 920. Incident triage — How do you inspect a prior container crash?

چطور خطای اجرای قبلی Container را ببینیم؟

> لاگ قبلی و وضعیت پایان آخرین container رو کنار رخداد Pod می‌بینم. logs --previous خروجی container قبلی در همان Pod را می‌دهد. describe علت termination و exit code را تکمیل می‌کند.

**Example** با kubectl logs api-pod --previous خطای startup قبل از restart را می‌بینم.

**Follow-up questions** #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟ · #921 چه زمانی ابتدا Rollback کنیم؟

## 921. Incident triage — When should you roll back first?

چه زمانی ابتدا Rollback کنیم؟

> با اثر شدید واقعی و نسخهٔ قبلی سازگار، ابتدا اثر رو کم و شواهد رو برای علت‌یابی حفظ می‌کنم. وقتی نسخه اخیر علت محتمل و rollback سازگار و کم‌خطر است، بازیابی SLO مقدم بر تحلیل عمیق است.

**Example** پس از خطای شدید v2 به image سالم برمی‌گردم و بعد cause را بررسی می‌کنم.

**Follow-up questions** #920 چطور خطای اجرای قبلی Container را ببینیم؟ · #919 چطور ImagePullBackOff را عیب‌یابی کنیم؟

## 922. Infrastructure as code — What is infrastructure drift?

**Scenario** دو محیط ظاهراً یکسان، قواعد شبکهٔ متفاوت دارند.

Infrastructure Drift چیست؟

> وضعیت واقعی با تعریف نسخه‌دار مورد انتظار متفاوت شده است. Drift تفاوت بین وضعیت تعریف‌شده در IaC و زیرساخت واقعی است. تغییر دستی ممکن است منشأ آن باشد.

**Example** تغییر دستی firewall در cloud console در plan بعدی آشکار می‌شود.

**Follow-up questions** #923 چرا Plan تغییر زیرساخت را بررسی کنیم؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 923. Infrastructure as code — Why review a plan?

چرا Plan تغییر زیرساخت را بررسی کنیم؟

> تغییر، جایگزینی یا حذف ناخواستهٔ منابع پیش از اجرا دیده می‌شه. Plan عملیات create، update و destroy را قبل از apply روشن می‌کند. تغییرهای جایگزین‌کننده منابع حساس باید دقیق بررسی شوند.

**Example** تغییر تنظیم DB که موجب replacement می‌شود، قبل از apply بازبینی می‌گردد.

**Follow-up questions** #922 Infrastructure Drift چیست؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 924. Infrastructure as code — Why protect remote state?

چرا باید از Remote State محافظت کنیم؟

> ممکنه اطلاعات حساس و نگاشت منابع واقعی رو نگه دارد. State mapping منابع واقعی و گاهی داده حساس را دربر می‌گیرد. دسترسی محدود، encryption و نسخه‌برداری ضروری است.

**Example** state در backend خصوصی و دارای versioning نگهداری می‌شود.

**Follow-up questions** #925 چرا State زیرساخت را قفل کنیم؟ · #923 چرا Plan تغییر زیرساخت را بررسی کنیم؟

## 925. Infrastructure as code — Why lock infrastructure state?

چرا State زیرساخت را قفل کنیم؟

> دو اعمال هم‌زمان می‌تونن از مبنای ناهماهنگ تصمیم بگیرند. Lock از apply هم‌زمان و نوشتن متعارض state جلوگیری می‌کند. lock را تنها پس از اثبات نبود عملیات فعال آزاد می‌کنم.

**Example** دو pipeline هم‌زمان روی یک محیط نمی‌توانند state را تغییر دهند.

**Follow-up questions** #924 چرا باید از Remote State محافظت کنیم؟ · #926 GitOps Reconciliation چیست؟

## 926. Infrastructure as code — What is GitOps reconciliation?

GitOps Reconciliation چیست؟

> کنترلر اختلاف وضعیت واقعی و تعریف مطلوب نسخه‌دار رو شناسایی و طبق سیاست اصلاح می‌کنه. Reconciler وضعیت مطلوب در Git را با وضعیت کلاستر مقایسه و اختلاف را اصلاح یا گزارش می‌کند.

**Example** تغییر دستی replicas در کلاستر مطابق سیاست sync به مقدار manifest برمی‌گردد.

**Follow-up questions** #925 چرا State زیرساخت را قفل کنیم؟ · #924 چرا باید از Remote State محافظت کنیم؟

## 927. Network troubleshooting — How do you separate DNS from TCP failures?

**Scenario** API از داخل Pod به دیتابیس نمی‌رسد ولی از لپ‌تاپ توسعه‌دهنده اتصال برقرار است.

چطور خطای DNS را از خطای TCP تشخیص دهیم؟

> ابتدا حل نام در همان محیط و سپس رسیدن به مقصد و پورت مورد انتظار رو می‌سنجم. ابتدا name resolution را می‌آزمایم، سپس اتصال به IP و port، بعد TLS و HTTP را جدا بررسی می‌کنم.

**Example** اگر nslookup موفق ولی اتصال TCP ناموفق باشد، بررسی به شبکه یا listener منتقل می‌شود.

**Follow-up questions** #928 Connection Refused چه علتی را نشان می‌دهد؟ · #929 Connection Timeout چه علتی می‌تواند داشته باشد؟

## 928. Network troubleshooting — What does connection refused suggest?

Connection Refused چه علتی را نشان می‌دهد؟

> مقصد یا واسطه اتصال رو رد کرده است. listener، پورت و مسیر رو بررسی می‌کنم. Connection refused معمولاً پاسخ سریع از مقصد یا مسیر است که نشان می‌دهد پورت listener ندارد یا فعالانه reject شده است.

**Example** روی IP صحیح، اتصال به پورت ۳۰۰۰ رد می‌شود چون برنامه روی پورت ۸۰ listen کرده است.

**Follow-up questions** #929 Connection Timeout چه علتی می‌تواند داشته باشد؟ · #927 چطور خطای DNS را از خطای TCP تشخیص دهیم؟

## 929. Network troubleshooting — What does a connection timeout suggest?

Connection Timeout چه علتی می‌تواند داشته باشد؟

> مسیر، محدودیت شبکه یا اشباع می‌تونه پاسخ رو عقب بیندازد. از وضعیت سرویس مقصد شاهد می‌گیرم. Timeout ممکن است ناشی از drop شبکه، firewall، route گم‌شده یا مقصد غیرپاسخگو باشد. زمان هر مرحله را اندازه می‌گیرم.

**Example** TCP handshake از namespace خاص timeout می‌شود و NetworkPolicy را بررسی می‌کنم.

**Follow-up questions** #928 Connection Refused چه علتی را نشان می‌دهد؟ · #930 NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟

## 930. Network troubleshooting — What does NetworkPolicy control?

NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟

> با پشتیبانی افزونهٔ شبکه، ارتباط ورودی یا خروجی Podهای انتخابی رو محدود می‌کنه. NetworkPolicy ترافیک ingress و egress Podهای منتخب را در سطح شبکه کنترل می‌کند و به CNI پشتیبان نیاز دارد.

**Example** فقط Podهای دارای label api مجاز به اتصال به DB می‌شوند.

**Follow-up questions** #929 Connection Timeout چه علتی می‌تواند داشته باشد؟ · #931 چرا localhost بین Containerهای یک Pod کار می‌کند؟

## 931. Network troubleshooting — Why can localhost work inside a pod?

چرا localhost بین Containerهای یک Pod کار می‌کند؟

> containerهای یک Pod فضای شبکه مشترک دارند. برای دو Pod جدا نشانی سرویس لازم است. localhost در namespace شبکه Pod است. containerهای همان Pod می‌توانند آن را share کنند ولی سایر Podها از IP و Service استفاده می‌کنند.

**Example** sidecar proxy و برنامه روی یک Pod از 127.0.0.1 برای ارتباط داخلی استفاده می‌کنند.

**Follow-up questions** #930 NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟ · #929 Connection Timeout چه علتی می‌تواند داشته باشد؟

## 932. Operational readiness — What belongs in a runbook?

**Scenario** تیم قرار است پشتیبانی شبانهٔ سرویس سفارش رو تحویل بگیرد.

یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟

> نشانه، دامنهٔ اثر، گام تشخیص، اقدام قابل برگشت، معیار بهبود و مسیر ارجاع. Runbook شامل علائم، معیار تشخیص، دستورهای امن، مسیر escalation و روش تأیید بازیابی است. مالک و تاریخ بازبینی دارد.

**Example** برای backlog صف مراحل بررسی rate تولید و مصرف و DLQ نوشته می‌شود.

**Follow-up questions** #933 چه چیزی Alert را قابل اقدام می‌کند؟ · #934 Synthetic Check چیست؟

## 933. Operational readiness — What makes an alert actionable?

چه چیزی Alert را قابل اقدام می‌کند؟

> اثر مشخص بر کاربر و تصمیم فوری قابل انجام توسط مسئول حاضر. Alert باید اثر قابل توجه، مالک، زمینه و اقدام مشخص داشته باشد. آستانه با SLO و duration انتخاب می‌شود.

**Example** هشدار burn rate بالا به on-call مسیر بررسی خطاهای endpoint را می‌دهد.

**Follow-up questions** #932 یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟ · #934 Synthetic Check چیست؟

## 934. Operational readiness — What is a synthetic check?

Synthetic Check چیست؟

> درخواست کنترل‌شدهٔ دوره‌ای که رفتار مسیر واقعی رو از بیرون می‌سنجد. Synthetic check از دید کاربر جریان کنترل‌شده را به صورت دوره‌ای اجرا می‌کند و زمان و موفقیت آن را می‌سنجد.

**Example** یک کاربر تستی ورود و دریافت سفارش نمونه را از بیرون سیستم انجام می‌دهد.

**Follow-up questions** #933 چه چیزی Alert را قابل اقدام می‌کند؟ · #935 چرا Postmortem بدون مقصرسازی برگزار کنیم؟

## 935. Operational readiness — Why hold a blameless postmortem?

چرا Postmortem بدون مقصرسازی برگزار کنیم؟

> هدف این است که دفعهٔ بعد یک اشتباه مشابه به قطعی تبدیل نشود. مثلاً اگر تغییر ناسازگار schema منتشر شده، اضافه کردن تست نسخهٔ قبلی به CI با یک مسئول مشخص از توصیهٔ «بیشتر دقت کنیم» مفیدتر است. هدف شناسایی شرایط سیستمی، شکاف کنترل و اقدام قابل پیگیری است. timeline و عوامل مؤثر مستند می‌شوند.

**Example** بعد از deploy ناموفق، تیم بررسی می‌کند چرا تست compatibility و guardrail جلوی حادثه را نگرفتند.

**Follow-up questions** #934 Synthetic Check چیست؟ · #936 چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟

## 936. Operational readiness — How do you verify recovery readiness?

چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟

> بازیابی آزمایشی رو زمان می‌گیرم و علاوه بر سلامت پردازش، صحت گردش سفارش رو می‌سنجم. Restore drill و failover exercise در محیط مناسب، زمان بازیابی و مقدار داده از دست‌رفته را نسبت به RTO و RPO می‌سنجند.

**Example** backup DB را بازیابی کرده و کامل بودن داده و زمان بازگشت API را ثبت می‌کنم.

**Follow-up questions** #935 چرا Postmortem بدون مقصرسازی برگزار کنیم؟ · #934 Synthetic Check چیست؟

## 1992. How do continuous integration, delivery and deployment differ?

CI و CD چه تفاوتی دارند؟

> CI به ادغام مکرر تغییرات همراه با ساخت و تست خودکار اشاره دارد. Continuous Delivery نرم‌افزار را به‌طور پیوسته آمادهٔ انتشار می‌کند و Continuous Deployment انتشار تغییرات تأییدشده را به‌صورت خودکار انجام می‌دهد.

**Example** هر PR با CI تست می‌شود؛ در Continuous Delivery نسخه تأییدشده آماده انتشار است و در Continuous Deployment پس از گذر از Gateها خودکار به Production می‌رود.

**Follow-up** CI، CD، continuous delivery، continuous deployment، quality gate.

**کلیدواژه‌ها** CI، CD، continuous delivery، continuous deployment، quality gate

## 1993. Why use Docker volumes for database data?

چرا برای دادهٔ پایگاه داده در Docker از Volume استفاده می‌کنیم؟

> لایهٔ نوشتنی Container به چرخهٔ عمر آن وابسته است و حذف Container می‌تواند داده را از بین ببرد. Volume امکان نگهداری مستقل داده را فراهم می‌کند. البته Volume به‌تنهایی جایگزین پشتیبان‌گیری و تست بازیابی نیست.

**Example** داده PostgreSQL را روی Named Volume متصل به مسیر داده ذخیره می‌کنم تا حذف کانتینر باعث از دست رفتن داده نشود. Backup مستقل همچنان لازم است.

**Follow-up** Docker volume، persistence، bind mount، container filesystem.

**کلیدواژه‌ها** Docker volume، persistence، bind mount، container filesystem

## 2025. How do you roll out a Node.js runtime upgrade across dozens of services?

چطور یک راهبرد ارتقای نسخهٔ Node.js در ده‌ها سرویس تعریف می‌کنی؟

> فهرست نسخه‌ها، وابستگی‌های Native، نسخهٔ TypeScript، قالب ماژول، نیاز امنیتی و تغییرات رفتار Runtime را مشخص می‌کنم. نسخهٔ مقصد را در CI و محیط مشابه Production با Contract، کارایی، حافظه و Shutdown آزمایش می‌کنم. تیم پایلوت و انتشار Canary، سازگاری Image و Artifact و مسیر بازگشت تعریف می‌شوند. زمان پایان نسخهٔ قبلی و استثناهای دارای مالک نیز تعیین می‌شود.

**Example** ابتدا سرویس پایلوت با Native Addon را در CI و Canary نسخه جدید می‌سنجم و Image قبلی را برای Rollback نگه می‌دارم.

**Follow-up** Node.js upgrade، runtime compatibility، native addon، canary، LTS.

**کلیدواژه‌ها** Node.js upgrade، runtime compatibility، native addon، canary، LTS

## 2038. How do you design shared CI/CD standards for thirty services?

برای ۳۰ سرویس استاندارد CI/CD طراحی کن که انتشار سریع و امن باشد.

> مسیر آماده شامل Build تغییرناپذیر، آزمون هدفمند، اسکن وابستگی، بررسی قرارداد و Promotion همان Artifact را فراهم می‌کنم. انتشار تدریجی، Flag، معیار Canary و Rollback تعریف می‌شوند و تیم مالک سرویس است. Lead Time، نرخ شکست تغییر، زمان بازیابی و SLO را می‌سنجم تا استاندارد براساس نتیجه بهبود یابد.

**Example** Artifact یک بار ساخته و با Digest به محیط بعدی Promote می‌شود. CI شامل تست قرارداد و اسکن است و Canary با Error Rate خودکار متوقف می‌شود.

**Follow-up** CI CD platform، immutable artifact، canary، deployment governance.

**کلیدواژه‌ها** CI CD platform، immutable artifact، canary، deployment governance

## 2040. How do you build a blameless incident-learning culture?

چطور برای Incidentهای بزرگ فرهنگ یادگیری بدون سرزنش ایجاد می‌کنی؟

> در حادثه نقش‌ها، اولویت مهار، ثبت Timeline و ارتباط با ذی‌نفعان را مشخص می‌کنم. پس از بازیابی، Postmortem بر شرایط سیستمی، کنترل‌های شکست‌خورده و تصمیم‌های مبتنی بر اطلاعات همان زمان تمرکز دارد. اقدامات پیشگیرانه دارای مالک، مهلت و معیار تأیید هستند. اثر آن‌ها با کاهش تکرار، زمان تشخیص و زمان بازیابی سنجیده می‌شود.

**Example** بعد از outage، Timeline و شرایط تصمیم‌گیری را ثبت می‌کنم و اصلاح تست Schema با مالک، مهلت و معیار کاهش تکرار تعریف می‌شود.

**Follow-up** blameless postmortem، incident management، root cause، action items.

**کلیدواژه‌ها** blameless postmortem، incident management، root cause، action items

## 2056. How do you diagnose deployment-induced errors and use SLOs to decide rollback?

یک deployment جدید باعث افزایش error rate شده است. از logs، metrics و distributed traces چگونه برای تشخیص علت استفاده می‌کنید؟ SLI، SLO و error budget را به یک تصمیم عملیاتی وصل کنید.

> زمان افزایش خطا را با Deployment و تغییر Config تطبیق می‌دهم. Metricهای Error Rate، p99، Saturation و تفکیک نسخه/Endpoint/Zone محدوده را مشخص می‌کنند. Trace مسیر Dependency و Structured Log با Request ID علت خطای نمونه را نشان می‌دهند. اگر نرخ مصرف Error Budget بالا باشد یا Canary از Guardrail عبور کند، ترافیک به نسخه سالم برمی‌گردد یا Rollback انجام می‌شود؛ تغییر Schema ناسازگار نیازمند مسیر بازیابی امن است. بعد از تثبیت، Regression Test و اقدام اصلاحی ثبت می‌کنم.

**Example** اگر فقط Podهای نسخه جدید خطای 500 دارند و Trace خطای اتصال به DB را نشان می‌دهد، Canary را متوقف و Config نسخه را با نسخه سالم مقایسه می‌کنم.

**Follow-up** deployment regression، logs، metrics، traces، SLI، SLO، error budget، rollback.

**کلیدواژه‌ها** deployment regression، logs، metrics، traces، SLI، SLO، error budget، rollback
---
برای مطالعهٔ بیشتر · [Kubernetes](https://kubernetes.io/docs/concepts/workloads/management/) · [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · [Service](https://kubernetes.io/docs/concepts/services-networking/service/) · [Disruption budgets](https://kubernetes.io/docs/tasks/run-application/configure-pdb/)

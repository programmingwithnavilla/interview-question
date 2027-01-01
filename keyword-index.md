# Keyword and Subtopic Index

فهرست زیر برای مرور و جست‌وجوی سریع است. شمارهٔ سؤال‌ها در تمام فایل‌ها یکسان است. با Ctrl+F کلیدواژهٔ فارسی یا انگلیسی را پیدا کن. برای فیلتر دقیق و ترکیب چند کلیدواژه از [نسخهٔ HTML](index.html) استفاده کن.

- [Messaging and Event-Driven Systems](#messaging-and-event-driven-systems)
- [ORM, TypeORM and Prisma](#orm-typeorm-and-prisma)
- [Algorithms and Data Structures](#algorithms-and-data-structures)
- [Web Services and WebSockets](#web-services-and-websockets)
- [System Design](#system-design)
- [NestJS](#nestjs)
- [JavaScript and Node.js](#javascript-and-nodejs)
- [Application Architecture](#application-architecture)
- [DevOps and Kubernetes](#devops-and-kubernetes)
- [Databases](#databases)
- [Caching and Redis](#caching-and-redis)
- [Design Patterns and Modular Architecture](#design-patterns-and-modular-architecture)
- [Node.js Performance](#nodejs-performance)
- [Web Security](#web-security)
- [Testing](#testing)
- [Git and Version Control](#git-and-version-control)
- [TypeScript](#typescript)

## Messaging and Event-Driven Systems

### Event-driven fundamentals (13)

**Keywords** event driven architecture · EDA · queue · pub sub · event stream · معماری رویداد محور · پیام رسانی · صف

- [001. When should you use event-driven architecture?](topics/01-messaging.md#001-when-should-you-use-event-driven-architecture-) ★
  معماری رویدادمحور چیست و چه زمانی انتخابش می‌کنیم؟
- [002. How do queues, Pub/Sub and event streams differ?](topics/01-messaging.md#002-how-do-queues-pubsub-and-event-streams-differ-) ★
  فرق Queue با Pub/Sub و Event Stream چیست؟
- [003. Kafka or RabbitMQ for a new service?](topics/01-messaging.md#003-kafka-or-rabbitmq-for-a-new-service-) ★
  چه زمانی Kafka و چه زمانی RabbitMQ؟
- [004. What do at-most-once, at-least-once and exactly-once guarantee?](topics/01-messaging.md#004-what-do-at-most-once-at-least-once-and-exactly-once-guarantee-) ★
  سه تضمین تحویل پیام چه تفاوتی دارند؟
- [009. What is the difference between a command, a query and an event?](topics/01-messaging.md#009-what-is-the-difference-between-a-command-a-query-and-an-event)
  تفاوت Event و Command و Query چیست؟
- [231. Event design review — How do you stop a feedback loop?](topics/01-messaging.md#231-event-design-review--how-do-you-stop-a-feedback-loop)
  چطور از حلقه بی‌پایان رویدادها جلوگیری کنیم؟
- [232. Event design review — How do you handle large binary payloads?](topics/01-messaging.md#232-event-design-review--how-do-you-handle-large-binary-payloads)
  برای Payload باینری حجیم در پیام‌رسانی چه راهی مناسب است؟
- [233. Event design review — Why distinguish correlation ID from causation ID?](topics/01-messaging.md#233-event-design-review--why-distinguish-correlation-id-from-causation-id)
  فرق correlationId و causationId چیست؟
- [234. Event design review — How do you verify a routing fix?](topics/01-messaging.md#234-event-design-review--how-do-you-verify-a-routing-fix)
  چطور مطمئن شویم اصلاح Routing پیام درست کار می‌کند؟
- [235. Event design review — How do you deploy a new consumer without side effects?](topics/01-messaging.md#235-event-design-review--how-do-you-deploy-a-new-consumer-without-side-effects)
  چطور Consumer جدید را بدون ایجاد اثر واقعی آزمایش و منتشر کنیم؟
- [1995. Why distinguish an event ID from a correlation ID?](topics/01-messaging.md#1995-why-distinguish-an-event-id-from-a-correlation-id)
  تفاوت Correlation ID و Event ID چیست؟
- [2037. How do you prevent event storms and feedback loops across service teams?](topics/01-messaging.md#2037-how-do-you-prevent-event-storms-and-feedback-loops-across-service-teams)
  چطور از ایجاد چرخهٔ رویداد و Event Storm بین چند سرویس جلوگیری می‌کنی؟
- [2065. How do RabbitMQ, Kafka and Redis Pub/Sub differ for messaging?](topics/01-messaging.md#2065-how-do-rabbitmq-kafka-and-redis-pubsub-differ-for-messaging)
  تفاوت RabbitMQ، Kafka و Redis Pub/Sub چیست و چه زمانی هرکدام را انتخاب می‌کنید؟

### Kafka partitions and groups (15)

**Keywords** Kafka · partition · consumer group · offset · rebalance · ordering · کافکا · پارتیشن · افست · ترتیب پیام

- [007. How do you preserve event order per order ID in Kafka?](topics/01-messaging.md#007-how-do-you-preserve-event-order-per-order-id-in-kafka-) ★
  ترتیب پیام‌های یک سفارش را با چند مصرف‌کننده چطور حفظ کنیم؟
- [012. How do Kafka consumer groups and offsets work?](topics/01-messaging.md#012-how-do-kafka-consumer-groups-and-offsets-work)
  Consumer Group و Offset در Kafka چه هستند؟
- [155. Kafka partitions — Why use an order ID as the key?](topics/01-messaging.md#155-kafka-partitions--why-use-an-order-id-as-the-key)
  چرا در Kafka شناسه سفارش را به‌عنوان Key پیام می‌گذاریم؟
- [156. Kafka partitions — Can one hot key slow the whole group?](topics/01-messaging.md#156-kafka-partitions--can-one-hot-key-slow-the-whole-group)
  آیا یک کلید پرترافیک می‌تواند کل گروه مصرف‌کننده را کند کند؟
- [157. Kafka partitions — Will doubling partitions move existing records?](topics/01-messaging.md#157-kafka-partitions--will-doubling-partitions-move-existing-records)
  اگر تعداد پارتیشن‌ها را دو برابر کنیم، پیام‌های قبلی جابه‌جا می‌شوند؟
- [158. Kafka partitions — How many consumers can work in parallel?](topics/01-messaging.md#158-kafka-partitions--how-many-consumers-can-work-in-parallel)
  چند Consumer در یک گروه می‌توانند موازی کار کنند؟
- [163. Offset management — When is auto commit risky?](topics/01-messaging.md#163-offset-management--when-is-auto-commit-risky)
  Auto commit کردن offset چه زمانی خطرناک است؟
- [164. Offset management — Which offset should a consumer commit?](topics/01-messaging.md#164-offset-management--which-offset-should-a-consumer-commit)
  Consumer باید کدام Offset را commit کند؟
- [165. Offset management — What does earliest reset change?](topics/01-messaging.md#165-offset-management--what-does-earliest-reset-change)
  تنظیم auto.offset.reset روی earliest چه کاری انجام می‌دهد؟
- [166. Offset management — How do you replay yesterday's events safely?](topics/01-messaging.md#166-offset-management--how-do-you-replay-yesterdays-events-safely)
  چطور رویدادهای دیروز را بدون ایجاد اثر تکراری دوباره پردازش کنیم؟
- [175. Consumer rebalancing — Why does max.poll.interval.ms matter?](topics/01-messaging.md#175-consumer-rebalancing--why-does-maxpollintervalms-matter)
  پراپرتی max.poll.interval.ms در Kafka چه کاربردی دارد؟
- [176. Consumer rebalancing — How do you handle revoked partitions?](topics/01-messaging.md#176-consumer-rebalancing--how-do-you-handle-revoked-partitions)
  هنگام پس گرفتن پارتیشن‌ها از Consumer چه کنیم؟
- [177. Consumer rebalancing — How do you avoid a rebalance storm?](topics/01-messaging.md#177-consumer-rebalancing--how-do-you-avoid-a-rebalance-storm)
  چطور از Rebalanceهای پشت‌سرهم جلوگیری کنیم؟
- [178. Consumer rebalancing — Does a heartbeat prove processing progress?](topics/01-messaging.md#178-consumer-rebalancing--does-a-heartbeat-prove-processing-progress)
  آیا Heartbeat نشان می‌دهد پردازش پیام‌ها پیشرفت کرده است؟
- [2034. How do you govern auditable and safe replay across event-processing teams?](topics/01-messaging.md#2034-how-do-you-govern-auditable-and-safe-replay-across-event-processing-teams)
  یک سیاست سازمانی برای Replay رویدادهای قدیمی پس از اصلاح یک باگ طراحی کن.

### Kafka durability and transactions (12)

**Keywords** Kafka · ISR · acks · exactly once · transaction · retention · compaction · ماندگاری · تضمین تحویل

- [159. Kafka replication — What does the leader do?](topics/01-messaging.md#159-kafka-replication--what-does-the-leader-do)
  Leader پارتیشن Kafka چه کاری انجام می‌دهد؟
- [160. Kafka replication — What is the ISR?](topics/01-messaging.md#160-kafka-replication--what-is-the-isr)
  ISR در Kafka چیست؟
- [161. Kafka replication — Does acks=all mean every configured replica?](topics/01-messaging.md#161-kafka-replication--does-acksall-mean-every-configured-replica)
  آیا acks=all یعنی تمام Replicaهای تعریف‌شده باید تأیید کنند؟
- [162. Kafka replication — Why disable unclean leader election?](topics/01-messaging.md#162-kafka-replication--why-disable-unclean-leader-election)
  چرا unclean leader election را غیرفعال می‌کنیم؟
- [167. Kafka transactions — What does producer idempotence cover?](topics/01-messaging.md#167-kafka-transactions--what-does-producer-idempotence-cover)
  Idempotence در Producer کافکا چه چیزی را تضمین می‌کند؟
- [168. Kafka transactions — What does read_committed filter?](topics/01-messaging.md#168-kafka-transactions--what-does-read_committed-filter)
  تنظیم read_committed کدام پیام‌ها را از دید مصرف‌کننده حذف می‌کند؟
- [169. Kafka transactions — Why use a stable transactional ID?](topics/01-messaging.md#169-kafka-transactions--why-use-a-stable-transactional-id)
  چرا transactional.id ثابت انتخاب می‌کنیم؟
- [170. Kafka transactions — Can a Kafka transaction include an email?](topics/01-messaging.md#170-kafka-transactions--can-a-kafka-transaction-include-an-email)
  آیا ارسال ایمیل می‌تواند جزو تراکنش Kafka باشد؟
- [171. Kafka retention — How does log compaction work?](topics/01-messaging.md#171-kafka-retention--how-does-log-compaction-work)
  Log Compaction در Kafka چطور کار می‌کند؟
- [172. Kafka retention — What is a tombstone?](topics/01-messaging.md#172-kafka-retention--what-is-a-tombstone)
  پیام Tombstone در Kafka چیست؟
- [173. Kafka retention — Can an offline consumer lose history?](topics/01-messaging.md#173-kafka-retention--can-an-offline-consumer-lose-history)
  آیا Consumer آفلاین ممکن است تاریخچه را از دست بدهد؟
- [174. Kafka retention — How much disk does a topic need?](topics/01-messaging.md#174-kafka-retention--how-much-disk-does-a-topic-need)
  چطور فضای دیسک موردنیاز یک Topic را حساب کنیم؟

### RabbitMQ exchanges and delivery (14)

**Keywords** RabbitMQ · exchange · routing key · binding · ACK · NACK · publisher confirm · prefetch · quorum queue · ربیت ام کیو · تایید پیام

- [010. How do RabbitMQ consumer acknowledgements and publisher confirms differ?](topics/01-messaging.md#010-how-do-rabbitmq-consumer-acknowledgements-and-publisher-confirms-differ)
  در RabbitMQ فرق ACK و NACK و Publisher Confirm چیست؟
- [011. How do RabbitMQ exchanges route messages?](topics/01-messaging.md#011-how-do-rabbitmq-exchanges-route-messages)
  Exchange در RabbitMQ چه نقشی دارد؟
- [179. RabbitMQ routing — How do star and hash bindings differ?](topics/01-messaging.md#179-rabbitmq-routing--how-do-star-and-hash-bindings-differ)
  تفاوت \* و # در Binding یک Topic Exchange چیست؟
- [180. RabbitMQ routing — Can two queues share a direct routing key?](topics/01-messaging.md#180-rabbitmq-routing--can-two-queues-share-a-direct-routing-key)
  آیا دو صف RabbitMQ می‌توانند Routing Key یکسانی داشته باشند؟
- [181. RabbitMQ routing — How do you detect an unroutable publish?](topics/01-messaging.md#181-rabbitmq-routing--how-do-you-detect-an-unroutable-publish)
  چطور بفهمیم پیام منتشرشده به هیچ صفی مسیریابی نشده؟
- [182. RabbitMQ routing — What is an alternate exchange?](topics/01-messaging.md#182-rabbitmq-routing--what-is-an-alternate-exchange)
  Alternate Exchange در RabbitMQ چیست؟
- [183. RabbitMQ durability — Are durable queues enough?](topics/01-messaging.md#183-rabbitmq-durability--are-durable-queues-enough)
  آیا Durable بودن صف برای حفظ پیام کافی است؟
- [184. RabbitMQ durability — Why choose a quorum queue?](topics/01-messaging.md#184-rabbitmq-durability--why-choose-a-quorum-queue)
  چرا از Quorum Queue استفاده می‌کنیم؟
- [185. RabbitMQ durability — How many failures can five voting members tolerate?](topics/01-messaging.md#185-rabbitmq-durability--how-many-failures-can-five-voting-members-tolerate)
  یک صف Quorum با پنج عضو رأی‌دهنده خرابی چند عضو را تحمل می‌کند؟
- [186. RabbitMQ durability — What if a publisher loses its confirm?](topics/01-messaging.md#186-rabbitmq-durability--what-if-a-publisher-loses-its-confirm)
  اگر Publisher تأیید انتشار را دریافت نکند چه کنیم؟
- [187. RabbitMQ consumers — What does prefetch limit?](topics/01-messaging.md#187-rabbitmq-consumers--what-does-prefetch-limit)
  خاصیت Prefetch در RabbitMQ چه چیزی را محدود می‌کند؟
- [188. RabbitMQ consumers — Why is automatic acknowledgement unsafe for long work?](topics/01-messaging.md#188-rabbitmq-consumers--why-is-automatic-acknowledgement-unsafe-for-long-work)
  چرا ACK خودکار برای پردازش طولانی خطرناک است؟
- [189. RabbitMQ consumers — Can another channel acknowledge a delivery tag?](topics/01-messaging.md#189-rabbitmq-consumers--can-another-channel-acknowledge-a-delivery-tag)
  آیا روی Channel دیگری می‌توان Delivery Tag پیام را ACK کرد؟
- [190. RabbitMQ consumers — When is a multiple ACK dangerous?](topics/01-messaging.md#190-rabbitmq-consumers--when-is-a-multiple-ack-dangerous)
  ACK گروهی یا multiple چه زمانی خطرناک است؟

### Retries and error handling (5)

**Keywords** retry · backoff · jitter · DLQ · dead letter queue · poison message · تلاش مجدد · صف خطا

- [008. How should retries and dead-letter queues handle a failing message?](topics/01-messaging.md#008-how-should-retries-and-dead-letter-queues-handle-a-failing-message-) ★
  وقتی پردازش پیام مرتب خطا می‌دهد چه کنیم؟
- [191. Dead lettering — How do you delay retries without blocking a worker?](topics/01-messaging.md#191-dead-lettering--how-do-you-delay-retries-without-blocking-a-worker)
  چطور Retry با تأخیر انجام دهیم که Worker مسدود نشود؟
- [192. Dead lettering — Why avoid immediate requeue?](topics/01-messaging.md#192-dead-lettering--why-avoid-immediate-requeue)
  چرا Requeue فوری پیام خطادار مناسب نیست؟
- [193. Dead lettering — What should a DLQ record contain?](topics/01-messaging.md#193-dead-lettering--what-should-a-dlq-record-contain)
  در رکورد DLQ چه اطلاعاتی نگه داریم؟
- [194. Dead lettering — How do you redrive a large DLQ?](topics/01-messaging.md#194-dead-lettering--how-do-you-redrive-a-large-dlq)
  چطور پیام‌های زیاد موجود در DLQ را دوباره پردازش کنیم؟

### Outbox and idempotency (11)

**Keywords** transactional outbox · inbox · idempotency · deduplication · CDC · پیام تکراری · اوت باکس · اید مپوتنسی

- [005. How do you prevent duplicate events from reducing stock twice?](topics/01-messaging.md#005-how-do-you-prevent-duplicate-events-from-reducing-stock-twice-) ★
  اگر پیام دوبار رسید، چگونه از دوبار کم شدن موجودی جلوگیری کنیم؟
- [006. How does the transactional outbox solve the dual-write problem?](topics/01-messaging.md#006-how-does-the-transactional-outbox-solve-the-dual-write-problem-) ★
  چطور ثبت سفارش و انتشار پیام را هماهنگ کنیم؟
- [152. How do you handle duplicate and out-of-order Amazon S3 events?](topics/01-messaging.md#152-how-do-you-handle-duplicate-and-out-of-order-amazon-s3-events)
  پیام‌های S3 تکراری و خارج از ترتیب می‌رسند. کدام نسخه را پردازش کنیم؟
- [195. Outbox relay — How can relays divide pending rows?](topics/01-messaging.md#195-outbox-relay--how-can-relays-divide-pending-rows)
  چطور چند Outbox Relay ردیف‌های ارسال‌نشده را بین هم تقسیم کنند؟
- [196. Outbox relay — Why avoid holding a database lock during publish?](topics/01-messaging.md#196-outbox-relay--why-avoid-holding-a-database-lock-during-publish)
  چرا موقع Publish کردن قفل دیتابیس را باز نگه نداریم؟
- [197. Outbox relay — How are abandoned claims recovered?](topics/01-messaging.md#197-outbox-relay--how-are-abandoned-claims-recovered)
  اگر Worker بعد از رزرو پیام Outbox از کار بیفتد، پیام را چطور بازیابی کنیم؟
- [198. Outbox relay — Polling or change data capture?](topics/01-messaging.md#198-outbox-relay--polling-or-change-data-capture)
  برای انتشار Outbox چه زمانی Polling و چه زمانی CDC به‌کار ببریم؟
- [199. Inbox deduplication — Why scope the unique key by consumer?](topics/01-messaging.md#199-inbox-deduplication--why-scope-the-unique-key-by-consumer)
  چرا در Inbox کلید یکتا را به‌ازای هر Consumer تعریف می‌کنیم؟
- [200. Inbox deduplication — How long should deduplication keys survive?](topics/01-messaging.md#200-inbox-deduplication--how-long-should-deduplication-keys-survive)
  شناسه‌های Deduplication را تا چه مدت نگه داریم؟
- [201. Inbox deduplication — Why is a read before insert insufficient?](topics/01-messaging.md#201-inbox-deduplication--why-is-a-read-before-insert-insufficient)
  چرا خواندن Inbox قبل از درج برای جلوگیری از تکرار کافی نیست؟
- [202. Inbox deduplication — What if the same ID has a different payload?](topics/01-messaging.md#202-inbox-deduplication--what-if-the-same-id-has-a-different-payload)
  اگر دو پیام ID یکسان اما Payload متفاوت داشته باشند چه کنیم؟

### Saga and event contracts (14)

**Keywords** Saga · compensation · orchestration · choreography · schema evolution · versioning · ساگا · جبران · قرارداد رویداد

- [014. How does a saga coordinate a distributed transaction?](topics/01-messaging.md#014-how-does-a-saga-coordinate-a-distributed-transaction) ★
  Saga برای تراکنش چند سرویس چگونه کار می‌کند؟
- [015. How do you evolve an event schema without breaking consumers?](topics/01-messaging.md#015-how-do-you-evolve-an-event-schema-without-breaking-consumers)
  چگونه قرارداد پیام را بدون شکستن مصرف‌کننده عوض کنیم؟
- [203. Saga recovery — Does a payment timeout mean failure?](topics/01-messaging.md#203-saga-recovery--does-a-payment-timeout-mean-failure)
  آیا Timeout پرداخت به معنی شکست پرداخت است؟
- [204. Saga recovery — What if compensation fails?](topics/01-messaging.md#204-saga-recovery--what-if-compensation-fails)
  اگر عملیات جبرانی Saga شکست بخورد چه کنیم؟
- [205. Saga recovery — How do you prevent two sagas using the same stock?](topics/01-messaging.md#205-saga-recovery--how-do-you-prevent-two-sagas-using-the-same-stock)
  چطور جلوی رزرو یک موجودی توسط دو Saga را بگیریم؟
- [206. Saga recovery — When is orchestration easier to operate?](topics/01-messaging.md#206-saga-recovery--when-is-orchestration-easier-to-operate)
  چه زمانی Orchestration مدیریت Saga را آسان‌تر می‌کند؟
- [207. Event contracts — Can schema validation detect a unit change?](topics/01-messaging.md#207-event-contracts--can-schema-validation-detect-a-unit-change)
  آیا اعتبارسنجی Schema تغییر واحد مبلغ را تشخیص می‌دهد؟
- [208. Event contracts — What is backward compatibility?](topics/01-messaging.md#208-event-contracts--what-is-backward-compatibility)
  Backward Compatibility در قرارداد پیام چیست؟
- [209. Event contracts — What is forward compatibility?](topics/01-messaging.md#209-event-contracts--what-is-forward-compatibility)
  Forward Compatibility در قرارداد رویداد چیست؟
- [210. Event contracts — When should an event carry state instead of an ID?](topics/01-messaging.md#210-event-contracts--when-should-an-event-carry-state-instead-of-an-id)
  چه زمانی خود داده را داخل Event بگذاریم و چه زمانی فقط ID؟
- [1999. How do Saga, transactional outbox and distributed transactions differ?](topics/01-messaging.md#1999-how-do-saga-transactional-outbox-and-distributed-transactions-differ)
  تفاوت Saga، Transactional Outbox و تراکنش توزیع‌شده چیست؟
- [2032. How do you govern a shared message broker used by many teams?](topics/01-messaging.md#2032-how-do-you-govern-a-shared-message-broker-used-by-many-teams)
  یک Broker مشترک برای ۲۵ تیم با Lag بالا و شکست مکرر قراردادها داری. چه مدل حکمرانی پیشنهاد می‌دهی؟
- [2035. How do you assign ownership to an event-driven workflow spanning many services?](topics/01-messaging.md#2035-how-do-you-assign-ownership-to-an-event-driven-workflow-spanning-many-services)
  پنج سرویس جریان ثبت سفارش را با ۱۵ رویداد مدیریت می‌کنند و هیچ مالک مشخصی وجود ندارد. چه تغییر معماری پیشنهاد می‌دهی؟
- [2066. How do commands, events and queries differ in event-driven systems?](topics/01-messaging.md#2066-how-do-commands-events-and-queries-differ-in-event-driven-systems)
  تفاوت Event، Command و Query در معماری رویدادمحور چیست؟

### Event sourcing and Redis Streams (10)

**Keywords** event sourcing · projection · replay · snapshot · Redis Streams · XACK · XPENDING · XAUTOCLAIM · بازپخش · ردیس استریم

- [017. How does event sourcing differ from publishing events?](topics/01-messaging.md#017-how-does-event-sourcing-differ-from-publishing-events)
  فرق Event Sourcing با انتشار رویداد چیست؟
- [018. Can Redis Pub/Sub guarantee delivery after a disconnect?](topics/01-messaging.md#018-can-redis-pubsub-guarantee-delivery-after-a-disconnect)
  Redis Pub/Sub برای تحویل مطمئن کافی است؟
- [211. Event store — How does expected version prevent conflicts?](topics/01-messaging.md#211-event-store--how-does-expected-version-prevent-conflicts)
  Expected Version در Event Store چطور از تعارض جلوگیری می‌کند؟
- [212. Event store — How do snapshots reduce recovery time?](topics/01-messaging.md#212-event-store--how-do-snapshots-reduce-recovery-time)
  Snapshot چطور زمان بازسازی وضعیت را کم می‌کند؟
- [213. Event store — How do you correct an immutable event?](topics/01-messaging.md#213-event-store--how-do-you-correct-an-immutable-event)
  چطور یک Event تغییرناپذیر اشتباه را اصلاح کنیم؟
- [214. Event store — How do you rebuild a read model online?](topics/01-messaging.md#214-event-store--how-do-you-rebuild-a-read-model-online)
  چطور Read Model را بدون قطع سرویس بازسازی کنیم؟
- [215. Redis Streams — What does XPENDING show?](topics/01-messaging.md#215-redis-streams--what-does-xpending-show)
  دستور XPENDING در Redis Streams چه چیزی نشان می‌دهد؟
- [216. Redis Streams — How do you reclaim idle entries?](topics/01-messaging.md#216-redis-streams--how-do-you-reclaim-idle-entries)
  چطور پیام‌های معوق Redis Streams را دوباره به Consumer بدهیم؟
- [217. Redis Streams — Does XACK delete the stream entry?](topics/01-messaging.md#217-redis-streams--does-xack-delete-the-stream-entry)
  آیا XACK پیام را از Stream حذف می‌کند؟
- [218. Redis Streams — Can trimming hurt a slow reader?](topics/01-messaging.md#218-redis-streams--can-trimming-hurt-a-slow-reader)
  آیا Trimming می‌تواند Consumer کند را دچار از دست رفتن پیام کند؟

### Backpressure and stream processing (15)

**Keywords** backpressure · consumer lag · queue capacity · watermark · request reply · correlation ID · فشار برگشتی · تاخیر صف · ظرفیت صف

- [013. What if producers outpace consumers?](topics/01-messaging.md#013-what-if-producers-outpace-consumers) ★
  اگر نرخ ورود پیام بیشتر از مصرف باشد چه می‌کنید؟
- [016. How do you trace a missing or delayed message?](topics/01-messaging.md#016-how-do-you-trace-a-missing-or-delayed-message)
  چگونه پیام گم‌شده یا کند را ردیابی می‌کنید؟
- [219. Queue capacity — How many workers prevent further growth?](topics/01-messaging.md#219-queue-capacity--how-many-workers-prevent-further-growth)
  چند Worker لازم است تا طول صف دیگر افزایش پیدا نکند؟
- [220. Queue capacity — How fast can ten workers drain the queue?](topics/01-messaging.md#220-queue-capacity--how-fast-can-ten-workers-drain-the-queue)
  ده Worker در چه مدت صف معوق را خالی می‌کنند؟
- [221. Queue capacity — Why track oldest message age alongside depth?](topics/01-messaging.md#221-queue-capacity--why-track-oldest-message-age-alongside-depth)
  چرا علاوه بر تعداد پیام‌های صف، سن قدیمی‌ترین پیام را اندازه می‌گیریم؟
- [222. Queue capacity — When should admission control start?](topics/01-messaging.md#222-queue-capacity--when-should-admission-control-start)
  چه زمانی باید پذیرش درخواست جدید را محدود کنیم؟
- [223. Stream processing — Event time or processing time?](topics/01-messaging.md#223-stream-processing--event-time-or-processing-time)
  تفاوت Event Time و Processing Time چیست؟
- [224. Stream processing — What does a watermark represent?](topics/01-messaging.md#224-stream-processing--what-does-a-watermark-represent)
  Watermark در Stream Processing چه چیزی را نشان می‌دهد؟
- [225. Stream processing — How do you handle late arrivals?](topics/01-messaging.md#225-stream-processing--how-do-you-handle-late-arrivals)
  پیام‌هایی که دیر می‌رسند را چطور پردازش کنیم؟
- [226. Stream processing — Tumbling or sliding windows?](topics/01-messaging.md#226-stream-processing--tumbling-or-sliding-windows)
  تفاوت پنجره‌های Tumbling و Sliding چیست؟
- [227. Request and reply — How do you match a reply to a request?](topics/01-messaging.md#227-request-and-reply--how-do-you-match-a-reply-to-a-request)
  چطور پاسخ RPC را به درخواست پیام‌رسانی مربوط کنیم؟
- [228. Request and reply — Why use a reply-to address?](topics/01-messaging.md#228-request-and-reply--why-use-a-reply-to-address)
  پراپرتی reply-to چه کاربردی دارد؟
- [229. Request and reply — What happens to late replies?](topics/01-messaging.md#229-request-and-reply--what-happens-to-late-replies)
  اگر پاسخ بعد از Timeout برسد چه می‌شود؟
- [230. Request and reply — Why avoid chains of synchronous broker calls?](topics/01-messaging.md#230-request-and-reply--why-avoid-chains-of-synchronous-broker-calls)
  چرا از زنجیره درخواست‌های هم‌زمان روی Message Broker دوری می‌کنیم؟
- [2033. How do you scale consumer groups without overwhelming downstream dependencies?](topics/01-messaging.md#2033-how-do-you-scale-consumer-groups-without-overwhelming-downstream-dependencies)
  چطور ظرفیت Consumer Groupها را بدون اشباع پایگاه داده یا سرویس خارجی افزایش می‌دهی؟

### Messaging architecture fundamentals (10)

**Keywords** EDA · event driven architecture · message broker · producer · consumer · fan-out · choreography · eventual consistency · poison message · معماری رویداد محور · صف پیام

- [1601. What is event-driven architecture (EDA)?](topics/01-messaging.md#1601-what-is-event-driven-architecture-eda)
  معماری Event-driven یا EDA چیست؟
- [1602. What is a message broker and why is it used?](topics/01-messaging.md#1602-what-is-a-message-broker-and-why-is-it-used)
  Message Broker چیست و چرا از آن استفاده می‌کنیم؟
- [1603. What is the difference between an event producer and an event consumer?](topics/01-messaging.md#1603-what-is-the-difference-between-an-event-producer-and-an-event-consumer)
  تفاوت Event Producer و Event Consumer چیست؟
- [1604. How does synchronous communication differ from asynchronous messaging?](topics/01-messaging.md#1604-how-does-synchronous-communication-differ-from-asynchronous-messaging)
  تفاوت ارتباط Synchronous و Asynchronous در پیام‌رسانی چیست؟
- [1605. What is the difference between an event and a queued job?](topics/01-messaging.md#1605-what-is-the-difference-between-an-event-and-a-queued-job)
  تفاوت Event با Job در Message Queue چیست؟
- [1606. What is fan-out in an event-driven system?](topics/01-messaging.md#1606-what-is-fan-out-in-an-event-driven-system)
  Fan-out در معماری Event-driven چیست؟
- [1607. What is a Kafka topic and how does it relate to partitions?](topics/01-messaging.md#1607-what-is-a-kafka-topic-and-how-does-it-relate-to-partitions)
  Topic در Kafka چیست و چه ارتباطی با Partition دارد؟
- [1608. What are choreography and orchestration in event-driven architecture?](topics/01-messaging.md#1608-what-are-choreography-and-orchestration-in-event-driven-architecture)
  Choreography و Orchestration در معماری رویدادمحور چه تفاوتی دارند؟
- [1609. What does eventual consistency mean in an event-driven workflow?](topics/01-messaging.md#1609-what-does-eventual-consistency-mean-in-an-event-driven-workflow)
  Eventual Consistency در سیستم Event-driven یعنی چه؟
- [1610. What is a poison message and how do you identify it?](topics/01-messaging.md#1610-what-is-a-poison-message-and-how-do-you-identify-it)
  Poison Message چیست و چطور آن را تشخیص دهیم؟

### RabbitMQ queue and message properties (15)

**Keywords** RabbitMQ · durable · exclusive · autoDelete · persistent · deliveryMode · x-message-ttl · x-expires · x-dead-letter-exchange · x-dead-letter-routing-key · mandatory · x-max-length · x-overflow · x-queue-type · redelivered · consumerTag · headers

- [1611. What does queue durable=true do in RabbitMQ?](topics/01-messaging.md#1611-what-does-queue-durabletrue-do-in-rabbitmq)
  پراپرتی durable: true در Queue ربیت‌ام‌کیو چه کاری انجام می‌دهد؟
- [1612. What does the exclusive queue property do?](topics/01-messaging.md#1612-what-does-the-exclusive-queue-property-do)
  پراپرتی exclusive در RabbitMQ چه کاری می‌کند؟
- [1613. What does autoDelete mean on a RabbitMQ queue?](topics/01-messaging.md#1613-what-does-autodelete-mean-on-a-rabbitmq-queue)
  پراپرتی autoDelete یا auto-delete در RabbitMQ چه کاری انجام می‌دهد؟
- [1614. What do persistent and deliveryMode=2 mean in RabbitMQ?](topics/01-messaging.md#1614-what-do-persistent-and-deliverymode2-mean-in-rabbitmq)
  پراپرتی persistent و deliveryMode=2 در پیام RabbitMQ چه معنی دارند؟
- [1615. What is the difference between x-message-ttl and message expiration?](topics/01-messaging.md#1615-what-is-the-difference-between-x-message-ttl-and-message-expiration)
  تفاوت x-message-ttl و پراپرتی expiration پیام در RabbitMQ چیست؟
- [1616. What does x-expires control in RabbitMQ?](topics/01-messaging.md#1616-what-does-x-expires-control-in-rabbitmq)
  پراپرتی x-expires در RabbitMQ چه چیزی را کنترل می‌کند؟
- [1617. What does x-dead-letter-exchange do?](topics/01-messaging.md#1617-what-does-x-dead-letter-exchange-do)
  پراپرتی x-dead-letter-exchange در RabbitMQ چه کاری می‌کند؟
- [1618. What does x-dead-letter-routing-key do?](topics/01-messaging.md#1618-what-does-x-dead-letter-routing-key-do)
  پراپرتی x-dead-letter-routing-key در RabbitMQ چه کاری انجام می‌دهد؟
- [1619. What does mandatory=true do when publishing a RabbitMQ message?](topics/01-messaging.md#1619-what-does-mandatorytrue-do-when-publishing-a-rabbitmq-message)
  گزینه mandatory: true هنگام Publish پیام در RabbitMQ چه کاربردی دارد؟
- [1620. What does x-max-length limit on a RabbitMQ queue?](topics/01-messaging.md#1620-what-does-x-max-length-limit-on-a-rabbitmq-queue)
  پراپرتی x-max-length در RabbitMQ چه چیزی را محدود می‌کند؟
- [1621. What does x-overflow=reject-publish change?](topics/01-messaging.md#1621-what-does-x-overflowreject-publish-change)
  پراپرتی x-overflow با مقدار reject-publish چه تغییری ایجاد می‌کند؟
- [1622. What does x-queue-type=quorum select?](topics/01-messaging.md#1622-what-does-x-queue-typequorum-select)
  پراپرتی x-queue-type با مقدار quorum در RabbitMQ چه کاری انجام می‌دهد؟
- [1623. What does the RabbitMQ redelivered flag tell a consumer?](topics/01-messaging.md#1623-what-does-the-rabbitmq-redelivered-flag-tell-a-consumer)
  پراپرتی redelivered در پیام RabbitMQ چه چیزی نشان می‌دهد؟
- [1624. What is a consumerTag in RabbitMQ?](topics/01-messaging.md#1624-what-is-a-consumertag-in-rabbitmq)
  پراپرتی consumerTag در RabbitMQ چه کاربردی دارد؟
- [1625. What does the headers property carry in a RabbitMQ message?](topics/01-messaging.md#1625-what-does-the-headers-property-carry-in-a-rabbitmq-message)
  پراپرتی headers در پیام RabbitMQ چه چیزی را منتقل می‌کند؟

### Kafka configuration properties (14)

**Keywords** bootstrap.servers · group.id · client.id · acks · enable.idempotence · max.in.flight.requests.per.connection · retries · delivery.timeout.ms · linger.ms · batch.size · compression.type · auto.offset.reset · enable.auto.commit · max.poll.records · session.timeout.ms · heartbeat.interval.ms · retention.ms · cleanup.policy

- [1626. What does bootstrap.servers configure in Kafka?](topics/01-messaging.md#1626-what-does-bootstrapservers-configure-in-kafka)
  پراپرتی bootstrap.servers در Kafka چه کاری انجام می‌دهد؟
- [1627. How do group.id and client.id differ in Kafka?](topics/01-messaging.md#1627-how-do-groupid-and-clientid-differ-in-kafka)
  تفاوت group.id و client.id در Kafka چیست؟
- [1628. What does the producer acks setting control in Kafka?](topics/01-messaging.md#1628-what-does-the-producer-acks-setting-control-in-kafka)
  پراپرتی acks در Producer کافکا چه چیزی را کنترل می‌کند؟
- [1629. What does enable.idempotence do for a Kafka producer?](topics/01-messaging.md#1629-what-does-enableidempotence-do-for-a-kafka-producer)
  پراپرتی enable.idempotence در Kafka Producer چه کاربردی دارد؟
- [1630. What does max.in.flight.requests.per.connection limit?](topics/01-messaging.md#1630-what-does-maxinflightrequestsperconnection-limit)
  پراپرتی max.in.flight.requests.per.connection در Kafka چه چیزی را محدود می‌کند؟
- [1631. How do retries and delivery.timeout.ms interact in Kafka?](topics/01-messaging.md#1631-how-do-retries-and-deliverytimeoutms-interact-in-kafka)
  تفاوت retries و delivery.timeout.ms در Kafka Producer چیست؟
- [1632. What does linger.ms control in a Kafka producer?](topics/01-messaging.md#1632-what-does-lingerms-control-in-a-kafka-producer)
  پراپرتی linger.ms در Kafka Producer چه کاری انجام می‌دهد؟
- [1633. What does batch.size control in Kafka?](topics/01-messaging.md#1633-what-does-batchsize-control-in-kafka)
  پراپرتی batch.size در Producer کافکا چه چیزی را تعیین می‌کند؟
- [1634. What does compression.type change in Kafka?](topics/01-messaging.md#1634-what-does-compressiontype-change-in-kafka)
  پراپرتی compression.type در Kafka چه کاری انجام می‌دهد؟
- [1635. What does auto.offset.reset=latest do in a new Kafka consumer group?](topics/01-messaging.md#1635-what-does-autooffsetresetlatest-do-in-a-new-kafka-consumer-group)
  پراپرتی auto.offset.reset با مقدار latest در گروه مصرف جدید Kafka چه کاری می‌کند؟
- [1636. What does enable.auto.commit=false change for a Kafka consumer?](topics/01-messaging.md#1636-what-does-enableautocommitfalse-change-for-a-kafka-consumer)
  پراپرتی enable.auto.commit: false در Kafka Consumer چه تغییری ایجاد می‌کند؟
- [1637. What does max.poll.records limit in Kafka?](topics/01-messaging.md#1637-what-does-maxpollrecords-limit-in-kafka)
  پراپرتی max.poll.records در Kafka Consumer چه چیزی را محدود می‌کند؟
- [1638. How do session.timeout.ms and heartbeat.interval.ms differ in Kafka?](topics/01-messaging.md#1638-how-do-sessiontimeoutms-and-heartbeatintervalms-differ-in-kafka)
  تفاوت session.timeout.ms و heartbeat.interval.ms در Kafka Consumer چیست؟
- [1639. What do retention.ms and cleanup.policy configure in a Kafka topic?](topics/01-messaging.md#1639-what-do-retentionms-and-cleanuppolicy-configure-in-a-kafka-topic)
  پراپرتی‌های retention.ms و cleanup.policy در Kafka Topic چه کاربردی دارند؟

### CloudEvents event attributes (6)

**Keywords** CloudEvents · specversion · type · source · id · subject · time · data · datacontenttype · dataschema · event metadata

- [1640. What does specversion mean in a CloudEvents event?](topics/01-messaging.md#1640-what-does-specversion-mean-in-a-cloudevents-event)
  پراپرتی specversion در CloudEvents چه چیزی را مشخص می‌کند؟
- [1641. What does the type attribute identify in a CloudEvents message?](topics/01-messaging.md#1641-what-does-the-type-attribute-identify-in-a-cloudevents-message)
  پراپرتی type در یک CloudEvent چه کاربردی دارد؟
- [1642. What do source and id identify in CloudEvents?](topics/01-messaging.md#1642-what-do-source-and-id-identify-in-cloudevents)
  پراپرتی‌های source و id در CloudEvents چه کاری انجام می‌دهند؟
- [1643. What is the subject attribute for in CloudEvents?](topics/01-messaging.md#1643-what-is-the-subject-attribute-for-in-cloudevents)
  پراپرتی subject در CloudEvents چه کاربردی دارد؟
- [1644. What does the time attribute mean in a CloudEvents event?](topics/01-messaging.md#1644-what-does-the-time-attribute-mean-in-a-cloudevents-event)
  پراپرتی time در CloudEvents چه زمانی را نشان می‌دهد؟
- [1645. How do data, datacontenttype and dataschema differ in CloudEvents?](topics/01-messaging.md#1645-how-do-data-datacontenttype-and-dataschema-differ-in-cloudevents)
  تفاوت پراپرتی‌های data، datacontenttype و dataschema در CloudEvents چیست؟

### NestJS transports and BullMQ properties (5)

**Keywords** noAck · prefetchCount · producerOnlyMode · attempts · backoff · jobId · removeOnComplete · NestJS · RabbitMQ · Kafka · BullMQ

- [1646. What does noAck=false configure in NestJS RabbitMQ transport?](topics/01-messaging.md#1646-what-does-noackfalse-configure-in-nestjs-rabbitmq-transport)
  پراپرتی noAck: false در NestJS RabbitMQ چه کاری انجام می‌دهد؟
- [1647. What does prefetchCount configure in NestJS RabbitMQ transport?](topics/01-messaging.md#1647-what-does-prefetchcount-configure-in-nestjs-rabbitmq-transport)
  پراپرتی prefetchCount در NestJS RabbitMQ چه کاری می‌کند؟
- [1648. What does producerOnlyMode configure in NestJS Kafka transport?](topics/01-messaging.md#1648-what-does-produceronlymode-configure-in-nestjs-kafka-transport)
  پراپرتی producerOnlyMode در NestJS Kafka چه کاربردی دارد؟
- [1649. What do attempts and backoff do when enqueueing a BullMQ job?](topics/01-messaging.md#1649-what-do-attempts-and-backoff-do-when-enqueueing-a-bullmq-job)
  پراپرتی‌های attempts و backoff در BullMQ چه کاری انجام می‌دهند؟
- [1650. How do jobId and removeOnComplete affect deduplication in BullMQ?](topics/01-messaging.md#1650-how-do-jobid-and-removeoncomplete-affect-deduplication-in-bullmq)
  پراپرتی jobId و removeOnComplete چه اثری روی جلوگیری از Job تکراری در BullMQ دارند؟

## ORM, TypeORM and Prisma

### TypeORM migrations (15)

**Keywords** TypeORM · migration · migration:create · migration:generate · migration:run · migration:revert · synchronize · backfill · مایگریشن · مهاجرت · تغییر اسکیما

- [019. How do you generate, run and revert a TypeORM migration?](topics/02-orm.md#019-how-do-you-generate-run-and-revert-a-typeorm-migration-) ★
  چطور در TypeORM یک Migration می‌سازید و اجرا می‌کنید؟
- [020. How do you add a required column to 20 million rows without downtime?](topics/02-orm.md#020-how-do-you-add-a-required-column-to-20-million-rows-without-downtime-) ★
  ستون اجباری را روی جدول ۲۰ میلیونی چطور بدون قطع سرویس اضافه کنیم؟
- [025. How do migration:create, migration:generate and rollback work?](topics/02-orm.md#025-how-do-migrationcreate-migrationgenerate-and-rollback-work) ★
  فرق migration:create و generate چیست و اگر تغییر اشتباه بود چه می‌کنید؟
- [026. Why is TypeORM synchronize risky in production?](topics/02-orm.md#026-why-is-typeorm-synchronize-risky-in-production)
  چرا synchronize در تولید خطر دارد؟
- [266. Schema migrations — Why inspect generated SQL?](topics/02-orm.md#266-schema-migrations--why-inspect-generated-sql)
  چرا SQL ایجادشده توسط Migration را بررسی می‌کنیم؟
- [267. Schema migrations — How do old and new writers coexist?](topics/02-orm.md#267-schema-migrations--how-do-old-and-new-writers-coexist)
  چطور نسخه قدیمی و جدید برنامه هم‌زمان با Schema کار کنند؟
- [268. Schema migrations — How do you resume a backfill?](topics/02-orm.md#268-schema-migrations--how-do-you-resume-a-backfill)
  چطور Backfill نیمه‌کاره را ادامه دهیم؟
- [269. Schema migrations — What makes a down migration unsafe?](topics/02-orm.md#269-schema-migrations--what-makes-a-down-migration-unsafe)
  چه زمانی Migration برگشتی یا down خطرناک است؟
- [270. Schema migrations — How do you test an upgrade path?](topics/02-orm.md#270-schema-migrations--how-do-you-test-an-upgrade-path)
  چطور مسیر ارتقای Schema را تست کنیم؟
- [271. Migration deployment — How do you serialize migration execution?](topics/02-orm.md#271-migration-deployment--how-do-you-serialize-migration-execution)
  چطور جلوی اجرای هم‌زمان Migration توسط چند پردازش را بگیریم؟
- [272. Migration deployment — Why can migration discovery fail after build?](topics/02-orm.md#272-migration-deployment--why-can-migration-discovery-fail-after-build)
  چرا بعد از Build ممکن است Migration پیدا نشود؟
- [273. Migration deployment — How do you list pending migrations?](topics/02-orm.md#273-migration-deployment--how-do-you-list-pending-migrations)
  چطور Migrationهای اجرا نشده را ببینیم؟
- [274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?](topics/02-orm.md#274-migration-deployment--why-can-create-index-concurrently-fail-inside-typeorm)
  چرا CREATE INDEX CONCURRENTLY ممکن است در Migration تِایپ‌اورم خطا بدهد؟
- [275. Migration deployment — What if concurrent index creation fails?](topics/02-orm.md#275-migration-deployment--what-if-concurrent-index-creation-fails)
  اگر ساخت ایندکس هم‌زمان شکست خورد چه کنیم؟
- [2031. How do you prevent unsafe ORM-generated production migrations?](topics/02-orm.md#2031-how-do-you-prevent-unsafe-orm-generated-production-migrations)
  چطور از Migrationهای پرخطر تولیدشده توسط ORM جلوگیری می‌کنی؟

### Prisma migrations and errors (7)

**Keywords** Prisma · migrate dev · migrate deploy · db push · migrate resolve · P2002 · P2003 · P2025 · P2034 · پریزما · خطای مایگریشن

- [023. When do you use migrate dev, migrate deploy or db push in Prisma?](topics/02-orm.md#023-when-do-you-use-migrate-dev-migrate-deploy-or-db-push-in-prisma-) ★
  در Prisma فرق migrate dev و deploy و db push چیست؟
- [153. How do you recover from a Prisma migration blocked by duplicate emails?](topics/02-orm.md#153-how-do-you-recover-from-a-prisma-migration-blocked-by-duplicate-emails) ★
  وقتی migrate deploy به علت ایمیل تکراری شکست خورد چه کنیم؟
- [306. Prisma failures — How do you handle P2002?](topics/02-orm.md#306-prisma-failures--how-do-you-handle-p2002)
  با خطای P2002 در Prisma چه کنیم؟
- [307. Prisma failures — What does P2003 indicate?](topics/02-orm.md#307-prisma-failures--what-does-p2003-indicate)
  خطای P2003 چه معنی دارد؟
- [308. Prisma failures — How do you handle P2025?](topics/02-orm.md#308-prisma-failures--how-do-you-handle-p2025)
  خطای P2025 را چطور مدیریت کنیم؟
- [309. Prisma failures — When should P2034 be retried?](topics/02-orm.md#309-prisma-failures--when-should-p2034-be-retried)
  چه زمانی باید تراکنش دارای خطای P2034 را دوباره اجرا کنیم؟
- [310. Prisma failures — What does a pool timeout suggest?](topics/02-orm.md#310-prisma-failures--what-does-a-pool-timeout-suggest)
  خطای Timeout در Connection Pool چه چیزی نشان می‌دهد؟

### Persistence and updates (16)

**Keywords** repository · save · insert · update · preload · soft delete · restore · partial update · حذف نرم · ذخیره · به روز رسانی

- [236. TypeORM persistence — Does create write to the database?](topics/02-orm.md#236-typeorm-persistence--does-create-write-to-the-database)
  آیا متد create در TypeORM چیزی در دیتابیس ثبت می‌کند؟
- [237. TypeORM persistence — When does save update a row?](topics/02-orm.md#237-typeorm-persistence--when-does-save-update-a-row)
  متد save چه زمانی ردیف موجود را Update می‌کند؟
- [238. TypeORM persistence — Why use insert for imports?](topics/02-orm.md#238-typeorm-persistence--why-use-insert-for-imports)
  چرا برای واردات داده از insert استفاده می‌کنیم؟
- [239. TypeORM persistence — What does update return?](topics/02-orm.md#239-typeorm-persistence--what-does-update-return)
  متد update در TypeORM چه چیزی برمی‌گرداند؟
- [240. TypeORM persistence — What does preload do?](topics/02-orm.md#240-typeorm-persistence--what-does-preload-do)
  متد preload چه کاری انجام می‌دهد؟
- [241. Partial updates — How does save handle undefined?](topics/02-orm.md#241-partial-updates--how-does-save-handle-undefined)
  وقتی فیلد undefined باشد save چه رفتاری دارد؟
- [242. Partial updates — How do you clear a nullable column?](topics/02-orm.md#242-partial-updates--how-do-you-clear-a-nullable-column)
  چطور مقدار ستون Nullable را خالی کنیم؟
- [243. Partial updates — Should DTOs be passed straight to save?](topics/02-orm.md#243-partial-updates--should-dtos-be-passed-straight-to-save)
  آیا DTO را مستقیماً به save بدهیم؟
- [244. Partial updates — How do you query SQL NULL?](topics/02-orm.md#244-partial-updates--how-do-you-query-sql-null)
  چطور در TypeORM شرط SQL NULL را بنویسیم؟
- [245. Partial updates — Why reject missing filter IDs?](topics/02-orm.md#245-partial-updates--why-reject-missing-filter-ids)
  چرا باید شناسه خالی در فیلتر را رد کنیم؟
- [261. Soft deletion — How does DeleteDateColumn work?](topics/02-orm.md#261-soft-deletion--how-does-deletedatecolumn-work)
  DeleteDateColumn چه کاری انجام می‌دهد؟
- [262. Soft deletion — How do admins include deleted rows?](topics/02-orm.md#262-soft-deletion--how-do-admins-include-deleted-rows)
  مدیر سیستم چطور ردیف‌های حذف منطقی‌شده را ببیند؟
- [263. Soft deletion — How do you restore a record?](topics/02-orm.md#263-soft-deletion--how-do-you-restore-a-record)
  چطور رکورد Soft Delete شده را برگردانیم؟
- [264. Soft deletion — Can a deleted email be reused?](topics/02-orm.md#264-soft-deletion--can-a-deleted-email-be-reused)
  آیا ایمیل کاربر حذف منطقی‌شده قابل استفاده دوباره است؟
- [265. Soft deletion — Does soft delete erase personal data?](topics/02-orm.md#265-soft-deletion--does-soft-delete-erase-personal-data)
  آیا Soft Delete داده شخصی را واقعاً پاک می‌کند؟
- [1991. What is an ORM and what trade-offs does it introduce?](topics/02-orm.md#1991-what-is-an-orm-and-what-trade-offs-does-it-introduce)
  ORM چیست و چه مزیتی دارد؟

### Transactions and locking (15)

**Keywords** transaction · EntityManager · QueryRunner · optimistic lock · pessimistic lock · upsert · SKIP LOCKED · تراکنش · قفل خوش بینانه · قفل بدبینانه

- [022. How do you reserve the last item safely in a TypeORM transaction?](topics/02-orm.md#022-how-do-you-reserve-the-last-item-safely-in-a-typeorm-transaction-) ★
  تراکنش TypeORM برای رزرو آخرین کالا را چطور می‌نویسید؟
- [024. When should you use optimistic or pessimistic locking?](topics/02-orm.md#024-when-should-you-use-optimistic-or-pessimistic-locking-) ★
  قفل خوش‌بینانه و بدبینانه را کجا به کار می‌برید؟
- [027. When do you need a TypeORM QueryRunner?](topics/02-orm.md#027-when-do-you-need-a-typeorm-queryrunner) ★
  چه وقت QueryRunner لازم است؟
- [032. How do you make dependent writes atomic in Prisma?](topics/02-orm.md#032-how-do-you-make-dependent-writes-atomic-in-prisma)
  چطور چند تغییر وابسته را در Prisma اتمیک می‌کنید؟
- [246. Repository boundaries — Repository or EntityManager?](topics/02-orm.md#246-repository-boundaries--repository-or-entitymanager)
  فرق Repository و EntityManager در TypeORM چیست؟
- [247. Repository boundaries — How do you obtain a transactional repository?](topics/02-orm.md#247-repository-boundaries--how-do-you-obtain-a-transactional-repository)
  چطور Repository مخصوص یک تراکنش را بگیریم؟
- [248. Repository boundaries — Can a global repository join implicitly?](topics/02-orm.md#248-repository-boundaries--can-a-global-repository-join-implicitly)
  آیا Repository سراسری خودکار وارد تراکنش جاری می‌شود؟
- [249. Repository boundaries — Can one local transaction span two DataSources?](topics/02-orm.md#249-repository-boundaries--can-one-local-transaction-span-two-datasources)
  آیا یک تراکنش محلی می‌تواند دو DataSource را پوشش دهد؟
- [250. Repository boundaries — Why share a DataSource per process?](topics/02-orm.md#250-repository-boundaries--why-share-a-datasource-per-process)
  چرا برای هر پردازش یک DataSource مشترک نگه می‌داریم؟
- [286. Concurrent writes — Why prefer an upsert to find then insert?](topics/02-orm.md#286-concurrent-writes--why-prefer-an-upsert-to-find-then-insert)
  چرا Upsert از Find و بعد Insert مناسب‌تر است؟
- [287. Concurrent writes — Does upsert prevent stale updates?](topics/02-orm.md#287-concurrent-writes--does-upsert-prevent-stale-updates)
  آیا Upsert از به‌روزرسانی با داده قدیمی جلوگیری می‌کند؟
- [288. Concurrent writes — How do you increment safely?](topics/02-orm.md#288-concurrent-writes--how-do-you-increment-safely)
  چطور یک مقدار را در شرایط هم‌زمانی با اطمینان افزایش دهیم؟
- [289. Concurrent writes — When should you use NOWAIT?](topics/02-orm.md#289-concurrent-writes--when-should-you-use-nowait)
  چه زمانی از NOWAIT برای قفل استفاده کنیم؟
- [290. Concurrent writes — When is SKIP LOCKED appropriate?](topics/02-orm.md#290-concurrent-writes--when-is-skip-locked-appropriate)
  چه زمانی SKIP LOCKED مناسب است؟
- [2030. How do you standardize ORM transaction ownership across teams?](topics/02-orm.md#2030-how-do-you-standardize-orm-transaction-ownership-across-teams)
  چطور استاندارد مدیریت تراکنش ORM را در چند تیم تعریف می‌کنی؟

### Relations and N+1 (14)

**Keywords** N+1 · eager loading · lazy loading · relation · join · ManyToOne · OneToMany · ManyToMany · cascade · رابطه · کلید خارجی

- [021. How do you detect and fix N+1 queries in TypeORM?](topics/02-orm.md#021-how-do-you-detect-and-fix-n1-queries-in-typeorm-) ★
  مشکل N+1 را با مثال در TypeORM حل کنید.
- [028. Which side of a one-to-many relation owns the foreign key?](topics/02-orm.md#028-which-side-of-a-one-to-many-relation-owns-the-foreign-key) ★
  رابطهٔ Order و Item در کدام طرف کلید خارجی دارد؟
- [029. How does an ORM cascade differ from ON DELETE CASCADE?](topics/02-orm.md#029-how-does-an-orm-cascade-differ-from-on-delete-cascade)
  تفاوت cascade در ORM و ON DELETE CASCADE چیست؟
- [251. Relation loading — What is lazy loading?](topics/02-orm.md#251-relation-loading--what-is-lazy-loading)
  Lazy Loading چیست؟
- [252. Relation loading — Does QueryBuilder load eager relations automatically?](topics/02-orm.md#252-relation-loading--does-querybuilder-load-eager-relations-automatically)
  آیا QueryBuilder رابطه‌های Eager را خودکار بارگذاری می‌کند؟
- [253. Relation loading — When is a query load strategy preferable?](topics/02-orm.md#253-relation-loading--when-is-a-query-load-strategy-preferable)
  چه زمانی بارگذاری رابطه با Query جدا بهتر است؟
- [254. Relation loading — leftJoin or leftJoinAndSelect?](topics/02-orm.md#254-relation-loading--leftjoin-or-leftjoinandselect)
  تفاوت leftJoin و leftJoinAndSelect چیست؟
- [255. Relation loading — How do you avoid loading whole customers?](topics/02-orm.md#255-relation-loading--how-do-you-avoid-loading-whole-customers)
  چطور فقط فیلدهای لازم Customer را بخوانیم؟
- [256. Relation ownership — Where does JoinTable belong?](topics/02-orm.md#256-relation-ownership--where-does-jointable-belong)
  JoinTable روی کدام سمت رابطه تعریف می‌شود؟
- [257. Relation ownership — When does a junction need an entity?](topics/02-orm.md#257-relation-ownership--when-does-a-junction-need-an-entity)
  چه زمانی جدول واسط رابطه به Entity مستقل نیاز دارد؟
- [258. Relation ownership — How do you block duplicate enrollments?](topics/02-orm.md#258-relation-ownership--how-do-you-block-duplicate-enrollments)
  چطور از ثبت‌نام تکراری در یک درس جلوگیری کنیم؟
- [259. Relation ownership — Which side owns a one-to-one relation?](topics/02-orm.md#259-relation-ownership--which-side-owns-a-one-to-one-relation)
  کدام سمت رابطه OneToOne مالک کلید خارجی است؟
- [260. Relation ownership — How do you link IDs without fetching a large collection?](topics/02-orm.md#260-relation-ownership--how-do-you-link-ids-without-fetching-a-large-collection)
  چطور فقط با ID رابطه را ثبت کنیم، بدون خواندن کل مجموعه؟
- [2064. How do one-to-one, one-to-many and many-to-many ORM relationships differ?](topics/02-orm.md#2064-how-do-one-to-one-one-to-many-and-many-to-many-orm-relationships-differ)
  تفاوت روابط One-to-One، One-to-Many و Many-to-Many در ORM چیست؟

### QueryBuilder and pagination (13)

**Keywords** QueryBuilder · raw SQL · group by · having · pagination · join · projection · کوئری · صفحه بندی

- [030. When should you use QueryBuilder or raw SQL?](topics/02-orm.md#030-when-should-you-use-querybuilder-or-raw-sql)
  چه وقت به‌جای متدهای ORM از SQL یا QueryBuilder استفاده می‌کنید؟
- [276. QueryBuilder — What happens when where is called twice?](topics/02-orm.md#276-querybuilder--what-happens-when-where-is-called-twice)
  اگر where را دو بار در QueryBuilder صدا بزنیم چه اتفاقی می‌افتد؟
- [277. QueryBuilder — Why group OR clauses with Brackets?](topics/02-orm.md#277-querybuilder--why-group-or-clauses-with-brackets)
  چرا شرط‌های OR را با Brackets گروه‌بندی می‌کنیم؟
- [278. QueryBuilder — Why use unique parameter names?](topics/02-orm.md#278-querybuilder--why-use-unique-parameter-names)
  چرا برای پارامترهای QueryBuilder نام یکتا انتخاب می‌کنیم؟
- [279. QueryBuilder — When should you use having?](topics/02-orm.md#279-querybuilder--when-should-you-use-having)
  چه زمانی از having استفاده می‌کنیم؟
- [280. QueryBuilder — How do you inspect generated SQL?](topics/02-orm.md#280-querybuilder--how-do-you-inspect-generated-sql)
  چطور SQL و پارامترهای ایجادشده توسط QueryBuilder را ببینیم؟
- [281. ORM pagination — Why can LIMIT on joined rows produce too few parents?](topics/02-orm.md#281-orm-pagination--why-can-limit-on-joined-rows-produce-too-few-parents)
  چرا LIMIT روی JOIN ممکن است تعداد والدهای کمتری برگرداند؟
- [282. ORM pagination — How do you paginate parents first?](topics/02-orm.md#282-orm-pagination--how-do-you-paginate-parents-first)
  چطور اول Entityهای والد را صفحه‌بندی کنیم؟
- [283. ORM pagination — Why can count disagree with results?](topics/02-orm.md#283-orm-pagination--why-can-count-disagree-with-results)
  چرا count ممکن است با تعداد نتایج متفاوت باشد؟
- [284. ORM pagination — How do you preserve order after an IN query?](topics/02-orm.md#284-orm-pagination--how-do-you-preserve-order-after-an-in-query)
  چطور ترتیب نتایج را بعد از Query با IN حفظ کنیم؟
- [285. ORM pagination — When can you skip total count?](topics/02-orm.md#285-orm-pagination--when-can-you-skip-total-count)
  چه زمانی می‌توان شمارش کل نتایج Pagination را حذف کرد؟
- [2029. How should engineering teams govern raw SQL for slow ORM reporting?](topics/02-orm.md#2029-how-should-engineering-teams-govern-raw-sql-for-slow-orm-reporting)
  تیم‌ها استفاده از Raw SQL را ممنوع کرده‌اند و گزارش‌گیری بسیار کند شده است. چه سیاستی می‌گذاری؟
- [2048. How do N+1 queries, over-fetching and under-fetching affect ORM pagination?](topics/02-orm.md#2048-how-do-n1-queries-over-fetching-and-under-fetching-affect-orm-pagination)
  در ORM، N+1 query، over-fetching و under-fetching چگونه ایجاد می‌شوند؟ برای pagination همراه relationها، DataLoader، join و batch loading چه trade-offهایی وجود دارد؟

### Prisma query and write APIs (16)

**Keywords** Prisma · select · include · findUnique · findFirst · some · every · none · connect · connectOrCreate · nested write · disconnect

- [031. How would you choose between TypeORM and Prisma for NestJS?](topics/02-orm.md#031-how-would-you-choose-between-typeorm-and-prisma-for-nestjs)
  TypeORM یا Prisma را برای پروژهٔ Nest چطور انتخاب می‌کنید؟
- [291. Prisma reads — What does select control?](topics/02-orm.md#291-prisma-reads--what-does-select-control)
  پراپرتی select در Prisma چه چیزی را تعیین می‌کند؟
- [292. Prisma reads — What does include add?](topics/02-orm.md#292-prisma-reads--what-does-include-add)
  include در Prisma چه فیلدهایی را اضافه می‌کند؟
- [293. Prisma reads — Can select and include share the same level?](topics/02-orm.md#293-prisma-reads--can-select-and-include-share-the-same-level)
  آیا select و include در یک سطح قابل ترکیب‌اند؟
- [294. Prisma reads — How do you return a relation count?](topics/02-orm.md#294-prisma-reads--how-do-you-return-a-relation-count)
  چطور تعداد رکوردهای مرتبط را در Prisma بگیریم؟
- [295. Prisma reads — findFirst or findUnique?](topics/02-orm.md#295-prisma-reads--findfirst-or-findunique)
  تفاوت findFirst و findUnique چیست؟
- [296. Prisma filters — What does some mean?](topics/02-orm.md#296-prisma-filters--what-does-some-mean)
  some در فیلتر Relation پریزما چه معنی دارد؟
- [297. Prisma filters — What does none mean?](topics/02-orm.md#297-prisma-filters--what-does-none-mean)
  none در فیلتر Relation چه کاری انجام می‌دهد؟
- [298. Prisma filters — Why can every match an empty relation?](topics/02-orm.md#298-prisma-filters--why-can-every-match-an-empty-relation)
  چرا every روی یک Relation خالی هم صادق است؟
- [299. Prisma filters — How do you filter a to-one relation?](topics/02-orm.md#299-prisma-filters--how-do-you-filter-a-to-one-relation)
  چطور رابطه تک‌عضوی را در Prisma فیلتر کنیم؟
- [300. Prisma filters — Does filtering included children filter parents?](topics/02-orm.md#300-prisma-filters--does-filtering-included-children-filter-parents)
  آیا فیلتر Relation در include روی والدها هم اثر دارد؟
- [301. Prisma writes — What does connect require?](topics/02-orm.md#301-prisma-writes--what-does-connect-require)
  connect در Prisma به چه چیزی نیاز دارد؟
- [302. Prisma writes — What is connectOrCreate?](topics/02-orm.md#302-prisma-writes--what-is-connectorcreate)
  connectOrCreate چیست؟
- [303. Prisma writes — How does disconnect differ from delete?](topics/02-orm.md#303-prisma-writes--how-does-disconnect-differ-from-delete)
  تفاوت disconnect و delete در Prisma چیست؟
- [304. Prisma writes — Why use nested writes for generated IDs?](topics/02-orm.md#304-prisma-writes--why-use-nested-writes-for-generated-ids)
  چرا برای ID تولیدشده از Nested Write استفاده می‌کنیم؟
- [305. Prisma writes — When is a transaction array sufficient?](topics/02-orm.md#305-prisma-writes--when-is-a-transaction-array-sufficient)
  چه زمانی آرایه عملیات در transaction پریزما کافی است؟

### ORM lifecycle and types (10)

**Keywords** subscriber · listener · hook · value transformer · decimal · bigint · timezone · چرخه عمر · نوع داده

- [311. ORM lifecycle — Entity listener or subscriber?](topics/02-orm.md#311-orm-lifecycle--entity-listener-or-subscriber)
  تفاوت Entity Listener و Subscriber چیست؟
- [312. ORM lifecycle — Do ORM hooks cover direct SQL?](topics/02-orm.md#312-orm-lifecycle--do-orm-hooks-cover-direct-sql)
  آیا Hookهای ORM روی SQL مستقیم هم اجرا می‌شوند؟
- [313. ORM lifecycle — Why avoid external calls in hooks?](topics/02-orm.md#313-orm-lifecycle--why-avoid-external-calls-in-hooks)
  چرا از تماس با سرویس خارجی داخل Hook پرهیز می‌کنیم؟
- [314. ORM lifecycle — How should a subscriber access the transaction?](topics/02-orm.md#314-orm-lifecycle--how-should-a-subscriber-access-the-transaction)
  Subscriber چطور از همان تراکنش استفاده کند؟
- [315. ORM lifecycle — Why can bulk updates lack entity fields?](topics/02-orm.md#315-orm-lifecycle--why-can-bulk-updates-lack-entity-fields)
  چرا Bulk Update ممکن است تمام فیلدهای Entity را در اختیار Hook نگذارد؟
- [316. Mapping and types — Why can decimal arrive as a string?](topics/02-orm.md#316-mapping-and-types--why-can-decimal-arrive-as-a-string)
  چرا نوع decimal ممکن است به شکل string برگردد؟
- [317. Mapping and types — How do you expose bigint IDs in JSON?](topics/02-orm.md#317-mapping-and-types--how-do-you-expose-bigint-ids-in-json)
  چطور ID از نوع bigint را در JSON ارسال کنیم؟
- [318. Mapping and types — How do you store an absolute timestamp?](topics/02-orm.md#318-mapping-and-types--how-do-you-store-an-absolute-timestamp)
  چطور یک لحظه زمانی مطلق را در DB ذخیره کنیم؟
- [319. Mapping and types — How do you model recurring local times?](topics/02-orm.md#319-mapping-and-types--how-do-you-model-recurring-local-times)
  چطور زمان محلی تکرارشونده را مدل کنیم؟
- [320. Mapping and types — Where should a value transformer live?](topics/02-orm.md#320-mapping-and-types--where-should-a-value-transformer-live)
  Value Transformer را کجای مدل تعریف کنیم؟

## Algorithms and Data Structures

### Binary search and rotated arrays (15)

**Keywords** binary search · lower bound · upper bound · rotated array · sorted matrix · جستجوی دودویی · باینری سرچ · جستجو

- [033. How do you implement binary search on a sorted array?](topics/03-algorithms.md#033-how-do-you-implement-binary-search-on-a-sorted-array-) ★
  جست‌وجوی دودویی را روی آرایهٔ مرتب پیاده کنید.
- [034. Should you sort an array before searching it?](topics/03-algorithms.md#034-should-you-sort-an-array-before-searching-it-) ★
  آرایه نامرتب است، برای سرچ اول مرتب کنیم؟
- [036. How do you find the first and last occurrence of a value?](topics/03-algorithms.md#036-how-do-you-find-the-first-and-last-occurrence-of-a-value-) ★
  اولین و آخرین وقوع عدد تکراری را چطور پیدا کنیم؟
- [039. How do you search a rotated sorted array in logarithmic time?](topics/03-algorithms.md#039-how-do-you-search-a-rotated-sorted-array-in-logarithmic-time-) ★
  در آرایهٔ مرتب چرخیده، عدد را با زمان لگاریتمی پیدا کنید.
- [321. How do you find the insertion position in a sorted array?](topics/03-algorithms.md#321-how-do-you-find-the-insertion-position-in-a-sorted-array)
  چطور محل درج عدد را در آرایه مرتب پیدا کنیم؟
- [322. How do you find the last value below a threshold?](topics/03-algorithms.md#322-how-do-you-find-the-last-value-below-a-threshold)
  چطور آخرین مقدار کوچک‌تر از یک آستانه را پیدا کنیم؟
- [323. How do you search a row-major sorted matrix?](topics/03-algorithms.md#323-how-do-you-search-a-row-major-sorted-matrix)
  چطور در ماتریسی که با خواندن سطرها یک آرایه مرتب می‌سازد جست‌وجو کنیم؟
- [324. How do you search a matrix with sorted rows and columns?](topics/03-algorithms.md#324-how-do-you-search-a-matrix-with-sorted-rows-and-columns)
  چطور در ماتریس با سطرها و ستون‌های مرتب جست‌وجو کنیم؟
- [325. How do you find the minimum in a rotated array?](topics/03-algorithms.md#325-how-do-you-find-the-minimum-in-a-rotated-array)
  چطور کوچک‌ترین عدد آرایه مرتب چرخیده را پیدا کنیم؟
- [326. How do you find a peak in logarithmic time?](topics/03-algorithms.md#326-how-do-you-find-a-peak-in-logarithmic-time)
  چطور یک قله آرایه را در زمان لگاریتمی پیدا کنیم؟
- [327. How do you compute integer square root?](topics/03-algorithms.md#327-how-do-you-compute-integer-square-root)
  چطور جذر صحیح یک عدد را حساب کنیم؟
- [328. How do you minimize shipping capacity for D days?](topics/03-algorithms.md#328-how-do-you-minimize-shipping-capacity-for-d-days)
  چطور حداقل ظرفیت حمل بار برای تحویل در D روز را پیدا کنیم؟
- [329. How do you find the median of two sorted arrays without merging?](topics/03-algorithms.md#329-how-do-you-find-the-median-of-two-sorted-arrays-without-merging)
  چطور میانه دو آرایه مرتب را بدون ادغام پیدا کنیم؟
- [330. Why can binary search loop forever?](topics/03-algorithms.md#330-why-can-binary-search-loop-forever)
  چرا Binary Search ممکن است وارد حلقه بی‌پایان شود؟
- [1986. How do O(n) and O(log n) time complexity differ?](topics/03-algorithms.md#1986-how-do-on-and-olog-n-time-complexity-differ)
  پیچیدگی زمانی O(n) و O(log n) چه تفاوتی دارد؟

### Sorting and selection (17)

**Keywords** sorting · sort · quicksort · merge sort · heapsort · counting sort · radix sort · quickselect · inversion · مرتب سازی · سورت

- [035. How do you sort numbers and use multiple sort keys in JavaScript?](topics/03-algorithms.md#035-how-do-you-sort-numbers-and-use-multiple-sort-keys-in-javascript-) ★
  مرتب‌سازی عددی و چندمعیاره در JavaScript چطور است؟
- [037. How do quicksort, merge sort and heapsort compare?](topics/03-algorithms.md#037-how-do-quicksort-merge-sort-and-heapsort-compare-) ★
  Quick Sort و Merge Sort و Heap Sort را مقایسه کنید.
- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) ★
  ادغام دو آرایهٔ مرتب و پیاده‌سازی Merge Sort چگونه است؟
- [042. How do you implement quicksort without Array.sort?](topics/03-algorithms.md#042-how-do-you-implement-quicksort-without-arraysort)
  Quick Sort را بدون sort پیاده کنید.
- [043. How do insertion, bubble and selection sort differ?](topics/03-algorithms.md#043-how-do-insertion-bubble-and-selection-sort-differ)
  فرق Insertion و Bubble و Selection چیست؟
- [154. Why can sorted search results skip or repeat items between pages?](topics/03-algorithms.md#154-why-can-sorted-search-results-skip-or-repeat-items-between-pages) ★
  در نتایج جست‌وجوی مرتب، چرا یک کالا تکرار و یکی حذف می‌شود؟
- [331. How do you sort a million integers between 0 and 100?](topics/03-algorithms.md#331-how-do-you-sort-a-million-integers-between-0-and-100)
  چطور یک میلیون عدد صحیح بین صفر و صد را مرتب کنیم؟
- [332. When is radix sort efficient?](topics/03-algorithms.md#332-when-is-radix-sort-efficient)
  Radix Sort چه زمانی به‌صرفه است؟
- [333. How do you sort a 100 GB file with 1 GB RAM?](topics/03-algorithms.md#333-how-do-you-sort-a-100-gb-file-with-1-gb-ram)
  با یک گیگابایت RAM چطور فایل صد گیگابایتی را مرتب کنیم؟
- [334. How do you merge k sorted linked lists?](topics/03-algorithms.md#334-how-do-you-merge-k-sorted-linked-lists)
  چطور k لیست پیوندی مرتب را با هم ادغام کنیم؟
- [335. How do you sort an array displaced by at most k positions?](topics/03-algorithms.md#335-how-do-you-sort-an-array-displaced-by-at-most-k-positions)
  چطور آرایه‌ای که عنصرهایش حداکثر k خانه جابه‌جا شده‌اند مرتب کنیم؟
- [336. How do you sort zeros, ones and twos in place?](topics/03-algorithms.md#336-how-do-you-sort-zeros-ones-and-twos-in-place)
  چطور آرایه صفر و یک و دو را درجا مرتب کنیم؟
- [337. Why is building a binary heap linear?](topics/03-algorithms.md#337-why-is-building-a-binary-heap-linear)
  چرا ساخت Heap دودویی زمان O(n) می‌خواهد؟
- [338. How do you select the kth largest without sorting all values?](topics/03-algorithms.md#338-how-do-you-select-the-kth-largest-without-sorting-all-values)
  چطور kامین عدد بزرگ را بدون مرتب‌سازی کامل پیدا کنیم؟
- [339. How do you count inversions efficiently?](topics/03-algorithms.md#339-how-do-you-count-inversions-efficiently)
  چطور تعداد Inversionهای آرایه را بهینه بشماریم؟
- [340. Why does a stable sort matter for reports?](topics/03-algorithms.md#340-why-does-a-stable-sort-matter-for-reports)
  چرا پایداری الگوریتم مرتب‌سازی در گزارش‌ها مهم است؟
- [2059. How do you detect duplicate records that do not fit in RAM?](topics/03-algorithms.md#2059-how-do-you-detect-duplicate-records-that-do-not-fit-in-ram)
  چطور رکوردهای تکراری را میان یک میلیارد رکورد که در RAM جا نمی‌شوند پیدا می‌کنید؟

### Heaps and top K (4)

**Keywords** heap · min heap · max heap · priority queue · top k · running median · هیپ · صف اولویت · میانه

- [040. How do you find the top 10 values in a stream?](topics/03-algorithms.md#040-how-do-you-find-the-top-10-values-in-a-stream-) ★
  ده مقدار بزرگ‌تر از جریان چند میلیون عدد را چگونه نگه داریم؟
- [401. How do you maintain the running median?](topics/03-algorithms.md#401-how-do-you-maintain-the-running-median)
  چطور میانه اعداد یک جریان پیوسته را نگه داریم؟
- [2011. How do you find the nearest K items at recommendation scale?](topics/03-algorithms.md#2011-how-do-you-find-the-nearest-k-items-at-recommendation-scale)
  سرویس پیشنهاددهنده فقط به نزدیک‌ترین K نتیجه از صدها میلیون گزینه نیاز دارد. چطور راهبرد الگوریتمی انتخاب می‌کنی؟
- [2045. How do you find the most frequent K keys in a massive or distributed stream?](topics/03-algorithms.md#2045-how-do-you-find-the-most-frequent-k-keys-in-a-massive-or-distributed-stream)
  برای یک stream شامل میلیاردها event، باید تعداد پرتکرارترین K شناسه را با محدودیت حافظه پیدا کنید. راه‌حل دقیق، تقریبی و مبتنی بر داده توزیع‌شده را مقایسه کنید و پیچیدگی هرکدام را بنویسید.

### Arrays and hash maps (17)

**Keywords** array · hash map · two sum · three sum · prefix sum · Kadane · segment tree · Fenwick tree · آرایه · هش مپ · جمع پیشوندی

- [044. How do you solve Two Sum with duplicate values?](topics/03-algorithms.md#044-how-do-you-solve-two-sum-with-duplicate-values)
  مسئلهٔ Two Sum با عدد تکراری را حل کنید.
- [050. How do you count subarrays with sum k when values can be negative?](topics/03-algorithms.md#050-how-do-you-count-subarrays-with-sum-k-when-values-can-be-negative)
  در آرایهٔ دارای اعداد منفی تعداد زیرآرایه‌های با جمع k چقدر است؟
- [341. How do you move all zeros to the end stably?](topics/03-algorithms.md#341-how-do-you-move-all-zeros-to-the-end-stably)
  چطور صفرهای آرایه را با حفظ ترتیب بقیه عناصر به انتها ببریم؟
- [342. How do you remove duplicates from a sorted array in place?](topics/03-algorithms.md#342-how-do-you-remove-duplicates-from-a-sorted-array-in-place)
  چطور عناصر تکراری آرایه مرتب را درجا حذف کنیم؟
- [343. How do you rotate an array right by k with constant space?](topics/03-algorithms.md#343-how-do-you-rotate-an-array-right-by-k-with-constant-space)
  چطور آرایه را k خانه به راست بچرخانیم و حافظه اضافی ثابت بماند؟
- [344. How do you solve Three Sum without duplicates?](topics/03-algorithms.md#344-how-do-you-solve-three-sum-without-duplicates)
  چطور Three Sum را بدون جواب تکراری حل کنیم؟
- [345. How do you compute product except self without division?](topics/03-algorithms.md#345-how-do-you-compute-product-except-self-without-division)
  چطور حاصل‌ضرب همه عناصر به‌جز خود عنصر را بدون تقسیم حساب کنیم؟
- [346. How do you find the maximum subarray sum?](topics/03-algorithms.md#346-how-do-you-find-the-maximum-subarray-sum)
  چطور بیشترین جمع زیرآرایه پیوسته را پیدا کنیم؟
- [347. How do you find the maximum product subarray?](topics/03-algorithms.md#347-how-do-you-find-the-maximum-product-subarray)
  چطور زیرآرایه با بیشترین حاصل‌ضرب را پیدا کنیم؟
- [348. How do you find the best single stock trade?](topics/03-algorithms.md#348-how-do-you-find-the-best-single-stock-trade)
  چطور بیشترین سود خرید و فروش سهم را با یک معامله حساب کنیم؟
- [349. How do you find a majority element using O(1) extra space?](topics/03-algorithms.md#349-how-do-you-find-a-majority-element-using-o1-extra-space)
  چطور عنصر اکثریت را با حافظه اضافی O(1) پیدا کنیم؟
- [350. How do you find the longest consecutive sequence in unsorted data?](topics/03-algorithms.md#350-how-do-you-find-the-longest-consecutive-sequence-in-unsorted-data)
  چطور بلندترین دنباله اعداد متوالی را در داده نامرتب بیابیم؟
- [351. How do you find the first missing positive in place?](topics/03-algorithms.md#351-how-do-you-find-the-first-missing-positive-in-place)
  چطور اولین عدد صحیح مثبت غایب را درجا پیدا کنیم؟
- [352. How do you answer many immutable range sum queries?](topics/03-algorithms.md#352-how-do-you-answer-many-immutable-range-sum-queries)
  چطور تعداد زیادی پرس‌وجوی جمع بازه روی آرایه ثابت را پاسخ دهیم؟
- [353. How do you apply many range increments efficiently?](topics/03-algorithms.md#353-how-do-you-apply-many-range-increments-efficiently)
  چطور افزایش مقدار روی تعداد زیادی بازه را بهینه اعمال کنیم؟
- [354. Fenwick tree or segment tree for online queries?](topics/03-algorithms.md#354-fenwick-tree-or-segment-tree-for-online-queries)
  تفاوت Fenwick Tree و Segment Tree برای پرس‌وجوهای آنلاین چیست؟
- [1988. How do you count element frequencies in linear time?](topics/03-algorithms.md#1988-how-do-you-count-element-frequencies-in-linear-time)
  چطور تعداد تکرار هر عنصر در آرایه را بدون حلقهٔ تو‌در‌تو محاسبه می‌کنی؟

### Sliding window and two pointers (6)

**Keywords** sliding window · two pointers · monotonic deque · substring · پنجره لغزان · دو اشاره گر

- [045. How do you find the longest substring without repeating characters?](topics/03-algorithms.md#045-how-do-you-find-the-longest-substring-without-repeating-characters)
  طول بلندترین زیررشتهٔ بدون تکرار را بیابید.
- [355. How do you find the smallest positive window reaching a target?](topics/03-algorithms.md#355-how-do-you-find-the-smallest-positive-window-reaching-a-target)
  چطور کوتاه‌ترین زیرآرایه اعداد مثبت با جمع حداقل مقدار هدف را پیدا کنیم؟
- [356. How do you compute sliding window maxima in O(n)?](topics/03-algorithms.md#356-how-do-you-compute-sliding-window-maxima-in-on)
  چطور بیشینه پنجره‌های لغزان را در O(n) حساب کنیم؟
- [357. How do you find the minimum covering substring?](topics/03-algorithms.md#357-how-do-you-find-the-minimum-covering-substring)
  چطور کوچک‌ترین زیررشته پوشش‌دهنده تمام حروف هدف را پیدا کنیم؟
- [358. How do you calculate trapped rainwater?](topics/03-algorithms.md#358-how-do-you-calculate-trapped-rainwater)
  چطور حجم آب جمع‌شده بین میله‌ها را حساب کنیم؟
- [359. How do you find the largest container area?](topics/03-algorithms.md#359-how-do-you-find-the-largest-container-area)
  چطور بیشترین مساحت بین دو دیواره را پیدا کنیم؟

### Intervals and scheduling (5)

**Keywords** merge intervals · meeting rooms · greedy · scheduling · ادغام بازه · زمان بندی · حریصانه

- [041. How do you merge overlapping intervals?](topics/03-algorithms.md#041-how-do-you-merge-overlapping-intervals-) ★
  بازه‌های زمانی هم‌پوشان را چطور یکی کنیم؟
- [360. How do you detect overlapping meetings?](topics/03-algorithms.md#360-how-do-you-detect-overlapping-meetings)
  چطور تداخل بازه‌های زمانی جلسه‌ها را تشخیص دهیم؟
- [361. How do you compute the minimum number of meeting rooms?](topics/03-algorithms.md#361-how-do-you-compute-the-minimum-number-of-meeting-rooms)
  چطور حداقل تعداد اتاق موردنیاز جلسه‌ها را محاسبه کنیم؟
- [362. How do you maximize the number of non-overlapping jobs?](topics/03-algorithms.md#362-how-do-you-maximize-the-number-of-non-overlapping-jobs)
  چطور بیشترین تعداد کار بدون تداخل را انتخاب کنیم؟
- [363. How do you schedule weighted intervals?](topics/03-algorithms.md#363-how-do-you-schedule-weighted-intervals)
  چطور بازه‌های زمانی وزن‌دار را زمان‌بندی کنیم؟

### Stacks and queues (6)

**Keywords** stack · queue · brackets · monotonic stack · histogram · پشته · صف · پرانتز متوازن

- [364. How do you validate nested brackets?](topics/03-algorithms.md#364-how-do-you-validate-nested-brackets)
  چطور معتبر بودن پرانتزها و براکت‌های تودرتو را بررسی کنیم؟
- [365. How do you implement a queue with two stacks?](topics/03-algorithms.md#365-how-do-you-implement-a-queue-with-two-stacks)
  چطور صف را با دو پشته پیاده‌سازی کنیم؟
- [366. How do you implement a minimum stack?](topics/03-algorithms.md#366-how-do-you-implement-a-minimum-stack)
  چطور پشته‌ای با دسترسی سریع به کمینه بسازیم؟
- [367. How do you find the next greater element?](topics/03-algorithms.md#367-how-do-you-find-the-next-greater-element)
  چطور برای هر عدد عنصر بزرگ‌تر بعدی را پیدا کنیم؟
- [368. How do you find the largest histogram rectangle?](topics/03-algorithms.md#368-how-do-you-find-the-largest-histogram-rectangle)
  چطور بزرگ‌ترین مستطیل در هیستوگرام را پیدا کنیم؟
- [1987. How do arrays, linked lists, stacks and queues differ?](topics/03-algorithms.md#1987-how-do-arrays-linked-lists-stacks-and-queues-differ)
  تفاوت Array، Linked List، Stack و Queue چیست و کجا استفاده می‌شوند؟

### Linked lists and LRU (7)

**Keywords** linked list · reverse list · Floyd · cycle · LRU · لیست پیوندی · چرخه

- [049. How do you implement an LRU cache with fast reads and writes?](topics/03-algorithms.md#049-how-do-you-implement-an-lru-cache-with-fast-reads-and-writes)
  کش LRU با get و put سریع چگونه ساخته می‌شود؟
- [369. How do you reverse a singly linked list iteratively?](topics/03-algorithms.md#369-how-do-you-reverse-a-singly-linked-list-iteratively)
  چطور لیست پیوندی یک‌طرفه را با حلقه معکوس کنیم؟
- [370. How do you find the middle of a linked list in one pass?](topics/03-algorithms.md#370-how-do-you-find-the-middle-of-a-linked-list-in-one-pass)
  چطور وسط لیست پیوندی را با یک بار پیمایش پیدا کنیم؟
- [371. How do you detect a cycle without extra memory?](topics/03-algorithms.md#371-how-do-you-detect-a-cycle-without-extra-memory)
  چطور بدون حافظه اضافه چرخه لیست پیوندی را تشخیص دهیم؟
- [372. How do you locate the start of a linked-list cycle?](topics/03-algorithms.md#372-how-do-you-locate-the-start-of-a-linked-list-cycle)
  چطور نقطه شروع چرخه در لیست پیوندی را پیدا کنیم؟
- [373. How do you find where two lists intersect?](topics/03-algorithms.md#373-how-do-you-find-where-two-lists-intersect)
  چطور نقطه تقاطع دو لیست پیوندی را پیدا کنیم؟
- [374. How do you remove the nth node from the end?](topics/03-algorithms.md#374-how-do-you-remove-the-nth-node-from-the-end)
  چطور nامین گره از انتهای لیست پیوندی را حذف کنیم؟

### Trees and tries (7)

**Keywords** binary tree · BST · inorder · trie · autocomplete · درخت دودویی · درخت باینری · درخت جستجو

- [375. How do you validate a binary search tree?](topics/03-algorithms.md#375-how-do-you-validate-a-binary-search-tree)
  چطور معتبر بودن درخت جست‌وجوی دودویی را بررسی کنیم؟
- [376. How do you find the kth smallest value in a BST?](topics/03-algorithms.md#376-how-do-you-find-the-kth-smallest-value-in-a-bst)
  چطور kامین مقدار کوچک را در BST پیدا کنیم؟
- [377. How do you check if a tree is height balanced?](topics/03-algorithms.md#377-how-do-you-check-if-a-tree-is-height-balanced)
  چطور بررسی کنیم ارتفاع یک درخت متعادل است؟
- [378. How do you compute a binary tree diameter?](topics/03-algorithms.md#378-how-do-you-compute-a-binary-tree-diameter)
  چطور قطر یک درخت دودویی را محاسبه کنیم؟
- [379. How do you find the lowest common ancestor in a binary tree?](topics/03-algorithms.md#379-how-do-you-find-the-lowest-common-ancestor-in-a-binary-tree)
  چطور نزدیک‌ترین نیای مشترک دو گره در درخت دودویی را پیدا کنیم؟
- [380. How do you serialize a binary tree unambiguously?](topics/03-algorithms.md#380-how-do-you-serialize-a-binary-tree-unambiguously)
  چطور درخت دودویی را بدون ابهام Serialize کنیم؟
- [390. How do you implement autocomplete with a trie?](topics/03-algorithms.md#390-how-do-you-implement-autocomplete-with-a-trie)
  چطور قابلیت Autocomplete را با Trie پیاده کنیم؟

### Graphs and paths (13)

**Keywords** BFS · DFS · Dijkstra · topological sort · union find · Kruskal · Bellman Ford · graph · گراف · کوتاه ترین مسیر · مرتب سازی توپولوژیک

- [046. When should you use BFS, DFS or Dijkstra’s algorithm?](topics/03-algorithms.md#046-when-should-you-use-bfs-dfs-or-dijkstras-algorithm)
  فرق BFS و DFS و Dijkstra در مسیر‌یابی چیست؟
- [047. How do you order dependent jobs and detect cycles?](topics/03-algorithms.md#047-how-do-you-order-dependent-jobs-and-detect-cycles)
  ترتیب اجرای کارها با وابستگی و تشخیص چرخه چطور است؟
- [381. How do you count islands in a grid?](topics/03-algorithms.md#381-how-do-you-count-islands-in-a-grid)
  چطور تعداد جزیره‌ها را در یک ماتریس بشماریم؟
- [382. How do you clone a graph with cycles?](topics/03-algorithms.md#382-how-do-you-clone-a-graph-with-cycles)
  چطور گراف دارای چرخه را کپی کنیم؟
- [383. How do you detect a cycle in a directed graph?](topics/03-algorithms.md#383-how-do-you-detect-a-cycle-in-a-directed-graph)
  چطور چرخه در گراف جهت‌دار را تشخیص دهیم؟
- [384. How do you detect a cycle in an undirected graph?](topics/03-algorithms.md#384-how-do-you-detect-a-cycle-in-an-undirected-graph)
  چطور چرخه گراف بدون جهت را پیدا کنیم؟
- [385. How do you test whether a graph is bipartite?](topics/03-algorithms.md#385-how-do-you-test-whether-a-graph-is-bipartite)
  چطور تشخیص دهیم یک گراف دوبخشی است؟
- [386. How does union by rank improve disjoint sets?](topics/03-algorithms.md#386-how-does-union-by-rank-improve-disjoint-sets)
  Union by Rank چه کمکی به Disjoint Set می‌کند؟
- [387. How does Kruskal build a minimum spanning tree?](topics/03-algorithms.md#387-how-does-kruskal-build-a-minimum-spanning-tree)
  Kruskal چطور درخت پوشای کمینه می‌سازد؟
- [388. How do you find shortest paths with negative edges?](topics/03-algorithms.md#388-how-do-you-find-shortest-paths-with-negative-edges)
  چطور کوتاه‌ترین مسیر را در گراف با یال منفی پیدا کنیم؟
- [389. How do you find distances from multiple sources?](topics/03-algorithms.md#389-how-do-you-find-distances-from-multiple-sources)
  چطور فاصله هر گره را از نزدیک‌ترین مبدأ محاسبه کنیم؟
- [2010. When should exact algorithms be replaced by heuristics or approximation?](topics/03-algorithms.md#2010-when-should-exact-algorithms-be-replaced-by-heuristics-or-approximation)
  یک مسئلهٔ مسیریابی پیچیده با محدودیت زمانی داری. چه زمانی حل دقیق را با Heuristic یا الگوریتم تقریبی عوض می‌کنی؟
- [2046. How do Dijkstra, Bellman-Ford and Floyd-Warshall compare for shortest paths?](topics/03-algorithms.md#2046-how-do-dijkstra-bellman-ford-and-floyd-warshall-compare-for-shortest-paths)
  یک مسئله shortest path با وزن‌های غیرمنفی و سپس با وزن منفی دارید. انتخاب الگوریتم، محدودیت‌ها و پیچیدگی Dijkstra، Bellman-Ford و Floyd-Warshall را مقایسه کنید.

### Strings and dynamic programming (11)

**Keywords** anagram · KMP · palindrome · DP · dynamic programming · LCS · LIS · knapsack · coin change · backtracking · برنامه نویسی پویا · رشته · کوله پشتی

- [048. Why can a greedy algorithm fail for coin change?](topics/03-algorithms.md#048-why-can-a-greedy-algorithm-fail-for-coin-change)
  چرا روش حریصانه همیشه کمترین تعداد سکه را نمی‌دهد؟
- [391. How do you check whether two strings are anagrams?](topics/03-algorithms.md#391-how-do-you-check-whether-two-strings-are-anagrams)
  چطور بررسی کنیم دو رشته Anagram هستند؟
- [392. How does KMP avoid rescanning text?](topics/03-algorithms.md#392-how-does-kmp-avoid-rescanning-text)
  الگوریتم KMP چطور از پیمایش دوباره متن جلوگیری می‌کند؟
- [393. How do you find the longest palindromic substring?](topics/03-algorithms.md#393-how-do-you-find-the-longest-palindromic-substring)
  چطور بلندترین زیررشته متقارن را پیدا کنیم؟
- [394. How do you find edit distance?](topics/03-algorithms.md#394-how-do-you-find-edit-distance)
  چطور Edit Distance دو رشته را حساب کنیم؟
- [395. How do you find a longest common subsequence?](topics/03-algorithms.md#395-how-do-you-find-a-longest-common-subsequence)
  چطور بلندترین زیردنباله مشترک دو رشته را پیدا کنیم؟
- [396. How do you find the longest increasing subsequence in O(n log n)?](topics/03-algorithms.md#396-how-do-you-find-the-longest-increasing-subsequence-in-on-log-n)
  چطور طول بلندترین زیردنباله صعودی را در O(n log n) پیدا کنیم؟
- [397. How do you solve zero-one knapsack with one array?](topics/03-algorithms.md#397-how-do-you-solve-zero-one-knapsack-with-one-array)
  چطور کوله‌پشتی صفر و یک را با یک آرایه حل کنیم؟
- [398. How do you solve the house robber problem?](topics/03-algorithms.md#398-how-do-you-solve-the-house-robber-problem)
  چطور مسئله House Robber را حل کنیم؟
- [399. How do you decide whether a string can be segmented into words?](topics/03-algorithms.md#399-how-do-you-decide-whether-a-string-can-be-segmented-into-words)
  چطور بررسی کنیم رشته را می‌توان با واژه‌های فرهنگ لغت بخش‌بندی کرد؟
- [400. How do you generate permutations without duplicate output?](topics/03-algorithms.md#400-how-do-you-generate-permutations-without-duplicate-output)
  چطور جایگشت‌ها را بدون تولید جواب تکراری بسازیم؟

## Web Services and WebSockets

### REST and HTTP methods (9)

**Keywords** REST · HTTP · GET · POST · PUT · PATCH · DELETE · status code · متد http · وب سرویس

- [054. REST, GraphQL, gRPC or SOAP for an order service?](topics/04-web.md#054-rest-graphql-grpc-or-soap-for-an-order-service-) ★
  برای سرویس سفارش REST یا GraphQL یا gRPC یا SOAP؟
- [059. Which HTTP methods are idempotent?](topics/04-web.md#059-which-http-methods-are-idempotent) ★
  GET و POST و PUT و PATCH و DELETE کدام idempotent هستند؟
- [064. What makes a REST API stateless?](topics/04-web.md#064-what-makes-a-rest-api-stateless)
  چرا REST را stateless می‌نامند؟
- [402. REST resource design — How should a create endpoint respond?](topics/04-web.md#402-rest-resource-design--how-should-a-create-endpoint-respond)
  Endpoint ایجاد منبع در REST چگونه پاسخ دهد؟
- [403. REST resource design — When should a client choose the URI?](topics/04-web.md#403-rest-resource-design--when-should-a-client-choose-the-uri)
  چه زمانی Client باید URI منبع را تعیین کند؟
- [404. REST resource design — How do you represent cancellation?](topics/04-web.md#404-rest-resource-design--how-do-you-represent-cancellation)
  لغو سفارش را چطور در API مدل کنیم؟
- [405. REST resource design — When is 204 useful?](topics/04-web.md#405-rest-resource-design--when-is-204-useful)
  کد HTTP 204 چه زمانی مناسب است؟
- [406. REST resource design — Should GET update business state?](topics/04-web.md#406-rest-resource-design--should-get-update-business-state)
  آیا GET باید وضعیت کسب‌وکار را تغییر دهد؟
- [407. REST resource design — When does a nested URL help?](topics/04-web.md#407-rest-resource-design--when-does-a-nested-url-help)
  چه زمانی Nested URL به طراحی REST کمک می‌کند؟

### HTTP headers and caching (16)

**Keywords** Accept · Content-Type · ETag · If-Match · If-None-Match · HEAD · 304 · redirect · Vary · هدر http · کش مرورگر

- [061. How do ETags and If-Match prevent lost updates?](topics/04-web.md#061-how-do-etags-and-if-match-prevent-lost-updates)
  چطور از بازنویسی تغییر همکار در API جلوگیری می‌کنید؟
- [408. HTTP representation — Accept or Content-Type?](topics/04-web.md#408-http-representation--accept-or-content-type)
  تفاوت Accept و Content-Type چیست؟
- [409. HTTP representation — When is 406 appropriate?](topics/04-web.md#409-http-representation--when-is-406-appropriate)
  چه زمانی کد 406 بدهیم؟
- [410. HTTP representation — When is 415 appropriate?](topics/04-web.md#410-http-representation--when-is-415-appropriate)
  چه زمانی کد 415 بدهیم؟
- [411. HTTP representation — How is response language selected?](topics/04-web.md#411-http-representation--how-is-response-language-selected)
  زبان پاسخ HTTP را چطور تعیین کنیم؟
- [412. HTTP representation — Why send Vary?](topics/04-web.md#412-http-representation--why-send-vary)
  هدر Vary چه کاربردی دارد؟
- [413. Conditional requests — How does If-None-Match reduce bandwidth?](topics/04-web.md#413-conditional-requests--how-does-if-none-match-reduce-bandwidth)
  If-None-Match چطور مصرف پهنای باند را کم می‌کند؟
- [414. Conditional requests — Strong or weak ETag?](topics/04-web.md#414-conditional-requests--strong-or-weak-etag)
  تفاوت ETag قوی و ضعیف چیست؟
- [415. Conditional requests — When is Last-Modified insufficient?](topics/04-web.md#415-conditional-requests--when-is-last-modified-insufficient)
  چه زمانی Last-Modified کافی نیست؟
- [416. Conditional requests — Can a client create only if absent?](topics/04-web.md#416-conditional-requests--can-a-client-create-only-if-absent)
  آیا Client می‌تواند فقط در صورت نبودن منبع آن را ایجاد کند؟
- [417. Conditional requests — Why use HEAD?](topics/04-web.md#417-conditional-requests--why-use-head)
  متد HEAD چه کاربردی دارد؟
- [418. Redirects — When is 303 useful?](topics/04-web.md#418-redirects--when-is-303-useful)
  چه زمانی از Redirect با کد 303 استفاده کنیم؟
- [419. Redirects — Why choose 307?](topics/04-web.md#419-redirects--why-choose-307)
  چرا Redirect با کد 307 را انتخاب کنیم؟
- [420. Redirects — How does 308 differ from 307?](topics/04-web.md#420-redirects--how-does-308-differ-from-307)
  تفاوت 308 و 307 چیست؟
- [421. Redirects — Why not rely on 301 for a POST?](topics/04-web.md#421-redirects--why-not-rely-on-301-for-a-post)
  چرا برای POST به 301 تکیه نکنیم؟
- [422. Redirects — How do you avoid redirect loops?](topics/04-web.md#422-redirects--how-do-you-avoid-redirect-loops)
  چطور جلوی حلقه Redirect را بگیریم؟

### File transfer and uploads (10)

**Keywords** Range · 206 · 416 · upload · multipart · signed URL · download · استریم فایل · آپلود · دانلود

- [423. File transfer — How does a client resume a download?](topics/04-web.md#423-file-transfer--how-does-a-client-resume-a-download)
  کلاینت چطور دانلود نیمه‌تمام را ادامه دهد؟
- [424. File transfer — What does 206 mean?](topics/04-web.md#424-file-transfer--what-does-206-mean)
  وضعیت 206 در HTTP چیست؟
- [425. File transfer — How do you avoid joining different file versions?](topics/04-web.md#425-file-transfer--how-do-you-avoid-joining-different-file-versions)
  چطور از ترکیب قطعه‌های نسخه‌های متفاوت فایل جلوگیری کنیم؟
- [426. File transfer — What does 416 indicate?](topics/04-web.md#426-file-transfer--what-does-416-indicate)
  HTTP 416 چه معنی دارد؟
- [427. File transfer — Why stream the response?](topics/04-web.md#427-file-transfer--why-stream-the-response)
  چرا پاسخ فایل را Stream کنیم؟
- [428. Upload API — How do signed upload URLs help?](topics/04-web.md#428-upload-api--how-do-signed-upload-urls-help)
  Signed Upload URL چه کمکی می‌کند؟
- [429. Upload API — How do you resume multipart uploads?](topics/04-web.md#429-upload-api--how-do-you-resume-multipart-uploads)
  چطور آپلود Multipart نیمه‌تمام را ادامه دهیم؟
- [430. Upload API — How do you know an upload is complete?](topics/04-web.md#430-upload-api--how-do-you-know-an-upload-is-complete)
  چطور مطمئن شویم آپلود کامل شده است؟
- [431. Upload API — What happens to abandoned parts?](topics/04-web.md#431-upload-api--what-happens-to-abandoned-parts)
  با قطعه‌های رهاشده آپلود چه کنیم؟
- [432. Upload API — What should 413 trigger?](topics/04-web.md#432-upload-api--what-should-413-trigger)
  در صورت دریافت 413 کلاینت چه کاری انجام دهد؟

### HTTP transport and API reliability (21)

**Keywords** HTTP2 · HTTP3 · keep alive · idempotency · timeout · retry · status codes · 429 · 503 · خطای http · پرداخت تکراری

- [053. How does an idempotency key prevent a duplicate charge after a timeout?](topics/04-web.md#053-how-does-an-idempotency-key-prevent-a-duplicate-charge-after-a-timeout-) ★
  پرداخت انجام شده ولی پاسخ POST گم شده، چطور جلوی برداشت دوم را می‌گیرید؟
- [060. When should an API return 400, 401, 403, 409, 422 or 429?](topics/04-web.md#060-when-should-an-api-return-400-401-403-409-422-or-429) ★
  چه زمانی 400 یا 401 یا 403 یا 409 یا 422 یا 429 برگردانیم؟
- [433. HTTP transport — What does keep-alive save?](topics/04-web.md#433-http-transport--what-does-keep-alive-save)
  Keep-Alive در HTTP در چه چیزی صرفه‌جویی می‌کند؟
- [434. HTTP transport — How does HTTP/2 multiplexing work?](topics/04-web.md#434-http-transport--how-does-http2-multiplexing-work)
  Multiplexing در HTTP/2 چگونه کار می‌کند؟
- [435. HTTP transport — Why can HTTP/2 streams still stall together?](topics/04-web.md#435-http-transport--why-can-http2-streams-still-stall-together)
  چرا Streamهای HTTP/2 هنوز ممکن است هم‌زمان متوقف شوند؟
- [436. HTTP transport — What does HTTP/3 change?](topics/04-web.md#436-http-transport--what-does-http3-change)
  HTTP/3 چه تغییری ایجاد می‌کند؟
- [437. HTTP transport — Why limit outbound connections?](topics/04-web.md#437-http-transport--why-limit-outbound-connections)
  چرا تعداد اتصال‌های خروجی سرویس را محدود کنیم؟
- [438. API retries — Which failures are retry candidates?](topics/04-web.md#438-api-retries--which-failures-are-retry-candidates)
  کدام خطاهای API قابل Retry هستند؟
- [439. API retries — What should Retry-After contain?](topics/04-web.md#439-api-retries--what-should-retry-after-contain)
  هدر Retry-After چه محتوایی داشته باشد؟
- [440. API retries — Where should retries live?](topics/04-web.md#440-api-retries--where-should-retries-live)
  Retry را در کدام لایه API قرار دهیم؟
- [441. API retries — How do you detect key reuse with new data?](topics/04-web.md#441-api-retries--how-do-you-detect-key-reuse-with-new-data)
  چطور استفاده دوباره از Idempotency Key با داده متفاوت را تشخیص دهیم؟
- [442. API retries — When can an idempotency record expire?](topics/04-web.md#442-api-retries--when-can-an-idempotency-record-expire)
  چه زمانی رکورد Idempotency منقضی شود؟
- [443. API errors — How do you structure machine-readable errors?](topics/04-web.md#443-api-errors--how-do-you-structure-machine-readable-errors)
  چطور خطای قابل فهم برای ماشین طراحی کنیم؟
- [444. API errors — How do you identify invalid fields?](topics/04-web.md#444-api-errors--how-do-you-identify-invalid-fields)
  چطور فیلدهای نامعتبر درخواست را مشخص کنیم؟
- [445. API errors — Why separate message from error code?](topics/04-web.md#445-api-errors--why-separate-message-from-error-code)
  چرا متن پیام خطا را از کد خطا جدا می‌کنیم؟
- [446. API errors — How do you correlate support reports?](topics/04-web.md#446-api-errors--how-do-you-correlate-support-reports)
  چطور گزارش پشتیبانی را با درخواست API مرتبط کنیم؟
- [447. API errors — Should API responses include stack traces?](topics/04-web.md#447-api-errors--should-api-responses-include-stack-traces)
  آیا Stack Trace در پاسخ API نمایش داده شود؟
- [2000. How do you troubleshoot rising HTTP 502 and 504 errors under load?](topics/04-web.md#2000-how-do-you-troubleshoot-rising-http-502-and-504-errors-under-load)
  هنگام ترافیک زیاد خطاهای 502 و 504 زیاد شده‌اند. چطور عیب‌یابی می‌کنی؟
- [2027. How do you define end-to-end timeout, retry and rate-limit policies for large APIs?](topics/04-web.md#2027-how-do-you-define-end-to-end-timeout-retry-and-rate-limit-policies-for-large-apis)
  برای سامانهٔ بزرگ API چگونه Timeout، Retry و Rate Limit را سراسری طراحی می‌کنی؟
- [2028. How do you reduce connection latency in a multi-region network?](topics/04-web.md#2028-how-do-you-reduce-connection-latency-in-a-multi-region-network)
  برای کاهش زمان اتصال در شبکهٔ چندمنطقه‌ای چه راهبردی انتخاب می‌کنی؟
- [2063. What happens from entering a URL in a browser until receiving the HTTP response?](topics/04-web.md#2063-what-happens-from-entering-a-url-in-a-browser-until-receiving-the-http-response)
  از لحظه وارد کردن URL در مرورگر تا دریافت Response چه اتفاقاتی رخ می‌دهد؟

### GraphQL (10)

**Keywords** GraphQL · resolver · DataLoader · mutation · N+1 · schema · گراف کیو ال

- [448. GraphQL execution — What does a resolver do?](topics/04-web.md#448-graphql-execution--what-does-a-resolver-do)
  Resolver در GraphQL چه کاری انجام می‌دهد؟
- [449. GraphQL execution — Why can HTTP 200 contain errors?](topics/04-web.md#449-graphql-execution--why-can-http-200-contain-errors)
  چرا پاسخ HTTP 200 در GraphQL ممکن است خطا داشته باشد؟
- [450. GraphQL execution — How does null bubbling work?](topics/04-web.md#450-graphql-execution--how-does-null-bubbling-work)
  Null Bubbling در GraphQL چطور کار می‌کند؟
- [451. GraphQL execution — How do you prevent resolver N+1?](topics/04-web.md#451-graphql-execution--how-do-you-prevent-resolver-n1)
  چطور مشکل N+1 در Resolverها را حل کنیم؟
- [452. GraphQL execution — Why avoid global DataLoader instances?](topics/04-web.md#452-graphql-execution--why-avoid-global-dataloader-instances)
  چرا DataLoader را به شکل نمونه Global استفاده نکنیم؟
- [453. GraphQL schema — How do you retire a field?](topics/04-web.md#453-graphql-schema--how-do-you-retire-a-field)
  چطور فیلد GraphQL را به‌تدریج حذف کنیم؟
- [454. GraphQL schema — What is the cost of a required input?](topics/04-web.md#454-graphql-schema--what-is-the-cost-of-a-required-input)
  اجباری شدن یک Input چه هزینه‌ای دارد؟
- [455. GraphQL schema — Are mutation fields automatically transactional?](topics/04-web.md#455-graphql-schema--are-mutation-fields-automatically-transactional)
  آیا چند فیلد Mutation خودکار داخل یک تراکنش هستند؟
- [456. GraphQL schema — How do you limit expensive queries?](topics/04-web.md#456-graphql-schema--how-do-you-limit-expensive-queries)
  چطور Queryهای پرهزینه GraphQL را محدود کنیم؟
- [457. GraphQL schema — Why use persisted queries?](topics/04-web.md#457-graphql-schema--why-use-persisted-queries)
  Persisted Query چه کاربردی دارد؟

### gRPC and Protobuf (10)

**Keywords** gRPC · protobuf · unary · streaming · deadline · UNAVAILABLE · RPC

- [458. gRPC streaming — When is unary RPC enough?](topics/04-web.md#458-grpc-streaming--when-is-unary-rpc-enough)
  چه زمانی Unary RPC در gRPC کافی است؟
- [459. gRPC streaming — What is server streaming?](topics/04-web.md#459-grpc-streaming--what-is-server-streaming)
  Server Streaming در gRPC چیست؟
- [460. gRPC streaming — What is client streaming?](topics/04-web.md#460-grpc-streaming--what-is-client-streaming)
  Client Streaming در gRPC چیست؟
- [461. gRPC streaming — When is bidirectional streaming useful?](topics/04-web.md#461-grpc-streaming--when-is-bidirectional-streaming-useful)
  چه زمانی Bidirectional Streaming مفید است؟
- [462. gRPC streaming — Is ordering global across streams?](topics/04-web.md#462-grpc-streaming--is-ordering-global-across-streams)
  آیا ترتیب پیام‌ها بین همه Streamها تضمین می‌شود؟
- [463. gRPC reliability — What deadline reaches the next hop?](topics/04-web.md#463-grpc-reliability--what-deadline-reaches-the-next-hop)
  چه Deadlineی را به سرویس بعدی در gRPC می‌دهیم؟
- [464. gRPC reliability — Why handle cancellation explicitly?](topics/04-web.md#464-grpc-reliability--why-handle-cancellation-explicitly)
  چرا Cancellation را صریح مدیریت کنیم؟
- [465. gRPC reliability — Does DEADLINE_EXCEEDED prove no write occurred?](topics/04-web.md#465-grpc-reliability--does-deadline_exceeded-prove-no-write-occurred)
  آیا DEADLINE_EXCEEDED ثابت می‌کند عملیات نوشتن انجام نشده؟
- [466. gRPC reliability — When is UNAVAILABLE retryable?](topics/04-web.md#466-grpc-reliability--when-is-unavailable-retryable)
  چه زمانی UNAVAILABLE قابل Retry است؟
- [467. gRPC reliability — Why reserve removed Protobuf field numbers?](topics/04-web.md#467-grpc-reliability--why-reserve-removed-protobuf-field-numbers)
  چرا شماره فیلدهای حذف‌شده Protobuf را Reserve می‌کنیم؟

### WebSocket and Socket.IO (14)

**Keywords** WebSocket · Socket.IO · Redis adapter · sticky session · heartbeat · ping · pong · reconnect · سوکت · وب سوکت · چت

- [051. When should you use WebSocket, HTTP, SSE or long polling?](topics/04-web.md#051-when-should-you-use-websocket-http-sse-or-long-polling-) ★
  WebSocket و HTTP و SSE و Long Polling چه فرقی دارند؟
- [052. How do you scale Socket.IO across multiple pods?](topics/04-web.md#052-how-do-you-scale-socketio-across-multiple-pods-) ★
  چطور Socket.IO را روی چند Pod اجرا کنیم؟
- [057. What is the difference between a socket, WebSocket and Socket.IO?](topics/04-web.md#057-what-is-the-difference-between-a-socket-websocket-and-socketio) ★
  تفاوت socket و WebSocket و Socket.IO چیست؟
- [058. How do you recover missed chat messages after reconnecting?](topics/04-web.md#058-how-do-you-recover-missed-chat-messages-after-reconnecting)
  چگونه بعد از قطع چت پیام جاافتاده را برگردانیم؟
- [468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?](topics/04-web.md#468-websocket-lifecycle--how-does-the-http11-handshake-complete)
  Handshake وب‌سوکت روی HTTP/1.1 چطور کامل می‌شود؟
- [469. WebSocket lifecycle — What do ping and pong detect?](topics/04-web.md#469-websocket-lifecycle--what-do-ping-and-pong-detect)
  Ping و Pong چه چیزی را تشخیص می‌دهند؟
- [470. WebSocket lifecycle — How do you model multiple devices?](topics/04-web.md#470-websocket-lifecycle--how-do-you-model-multiple-devices)
  چطور اتصال هم‌زمان چند دستگاه یک کاربر را مدل کنیم؟
- [471. WebSocket lifecycle — When is a user offline?](topics/04-web.md#471-websocket-lifecycle--when-is-a-user-offline)
  چه زمانی کاربر را آفلاین در نظر بگیریم؟
- [472. WebSocket lifecycle — How do you remove stale presence?](topics/04-web.md#472-websocket-lifecycle--how-do-you-remove-stale-presence)
  چطور Presence قدیمی را حذف کنیم؟
- [473. WebSocket delivery — How do you handle a slow client?](topics/04-web.md#473-websocket-delivery--how-do-you-handle-a-slow-client)
  چطور Client کند در WebSocket را مدیریت کنیم؟
- [474. WebSocket delivery — When can messages be coalesced?](topics/04-web.md#474-websocket-delivery--when-can-messages-be-coalesced)
  چه زمانی می‌توان چند پیام WebSocket را یکی کرد؟
- [475. WebSocket delivery — What does an application ACK prove?](topics/04-web.md#475-websocket-delivery--what-does-an-application-ack-prove)
  ACK در سطح برنامه چه چیزی را ثابت می‌کند؟
- [476. WebSocket delivery — How do you avoid reconnect storms?](topics/04-web.md#476-websocket-delivery--how-do-you-avoid-reconnect-storms)
  چطور از هجوم اتصال مجدد کاربران جلوگیری کنیم؟
- [477. WebSocket delivery — How do you drain live sockets before rollout?](topics/04-web.md#477-websocket-delivery--how-do-you-drain-live-sockets-before-rollout)
  چطور قبل از Rollout اتصال‌های فعال WebSocket را تخلیه کنیم؟

### SSE and gateway (15)

**Keywords** SSE · server sent events · long polling · API gateway · BFF · webhook · SOAP · WSDL · pagination · وبهوک · صفحه بندی

- [055. How would you design an API for a two-minute report job?](topics/04-web.md#055-how-would-you-design-an-api-for-a-two-minute-report-job-) ★
  یک API برای ساخت گزارش دو دقیقه‌ای طراحی کنید.
- [056. How do you process payment webhooks reliably?](topics/04-web.md#056-how-do-you-process-payment-webhooks-reliably-) ★
  چطور Webhook درگاه را مطمئن دریافت می‌کنید؟
- [062. How do you paginate a changing list of orders?](topics/04-web.md#062-how-do-you-paginate-a-changing-list-of-orders) ★
  صفحه‌بندی فهرست سفارش‌های در حال تغییر را چطور طراحی می‌کنید؟
- [063. How do you evolve an API without breaking older clients?](topics/04-web.md#063-how-do-you-evolve-an-api-without-breaking-older-clients)
  چگونه API را بدون شکستن کلاینت قدیمی تغییر می‌دهید؟
- [478. Server-sent events — Which content type does SSE require?](topics/04-web.md#478-server-sent-events--which-content-type-does-sse-require)
  SSE به چه Content-Typeی نیاز دارد؟
- [479. Server-sent events — How do you delimit an SSE event?](topics/04-web.md#479-server-sent-events--how-do-you-delimit-an-sse-event)
  مرز هر رویداد SSE چطور مشخص می‌شود؟
- [480. Server-sent events — What does Last-Event-ID provide?](topics/04-web.md#480-server-sent-events--what-does-last-event-id-provide)
  هدر Last-Event-ID چه کاربردی دارد؟
- [481. Server-sent events — Why do events arrive in bursts?](topics/04-web.md#481-server-sent-events--why-do-events-arrive-in-bursts)
  چرا رویدادهای SSE گاهی دسته‌دسته می‌رسند؟
- [482. Server-sent events — How do you keep an idle SSE connection alive?](topics/04-web.md#482-server-sent-events--how-do-you-keep-an-idle-sse-connection-alive)
  چطور اتصال بیکار SSE را زنده نگه داریم؟
- [483. API gateway — What belongs in a gateway?](topics/04-web.md#483-api-gateway--what-belongs-in-a-gateway)
  چه مسئولیت‌هایی در API Gateway قرار می‌گیرند؟
- [484. API gateway — Why introduce a BFF?](topics/04-web.md#484-api-gateway--why-introduce-a-bff)
  چرا Backend for Frontend معرفی می‌کنیم؟
- [485. API gateway — What does a SOAP WSDL describe?](topics/04-web.md#485-api-gateway--what-does-a-soap-wsdl-describe)
  WSDL در SOAP چه چیزی را توصیف می‌کند؟
- [486. API gateway — How do SOAP faults map to REST?](topics/04-web.md#486-api-gateway--how-do-soap-faults-map-to-rest)
  خطای SOAP را چطور به REST نگاشت کنیم؟
- [487. API gateway — How do you test gateway compatibility?](topics/04-web.md#487-api-gateway--how-do-you-test-gateway-compatibility)
  چطور سازگاری Gateway را تست کنیم؟
- [2068. How do reverse proxies, load balancers and API gateways differ?](topics/04-web.md#2068-how-do-reverse-proxies-load-balancers-and-api-gateways-differ)
  تفاوت Reverse Proxy، Load Balancer و API Gateway چیست؟

## System Design

### Capacity and scaling (10)

**Keywords** capacity estimation · RPS · throughput · Little law · horizontal scaling · vertical scaling · load balancer · ظرفیت · مقیاس پذیری · لود بالانسر

- [065. How do you start a system design interview and estimate capacity?](topics/05-system.md#065-how-do-you-start-a-system-design-interview-and-estimate-capacity-) ★
  در مصاحبه طراحی سیستم را از کجا شروع می‌کنید؟
- [067. How do vertical scaling, horizontal scaling, replication and sharding differ?](topics/05-system.md#067-how-do-vertical-scaling-horizontal-scaling-replication-and-sharding-differ-) ★
  فرق Scaling عمودی، افقی، Replica و Sharding چیست؟
- [077. How do L4 and L7 load balancing differ?](topics/05-system.md#077-how-do-l4-and-l7-load-balancing-differ)
  توزیع بار L4 و L7 و الگوریتم‌های آن چه فرقی دارند؟
- [488. Capacity estimation — What concurrency should you expect?](topics/05-system.md#488-capacity-estimation--what-concurrency-should-you-expect)
  چه تعداد درخواست هم‌زمان باید انتظار داشته باشیم؟
- [489. Capacity estimation — What is the read rate?](topics/05-system.md#489-capacity-estimation--what-is-the-read-rate)
  نرخ خواندن را چطور حساب کنیم؟
- [490. Capacity estimation — How much outbound bandwidth is needed?](topics/05-system.md#490-capacity-estimation--how-much-outbound-bandwidth-is-needed)
  چه میزان پهنای باند خروجی نیاز داریم؟
- [491. Capacity estimation — How many 500 RPS instances are necessary?](topics/05-system.md#491-capacity-estimation--how-many-500-rps-instances-are-necessary)
  چند نمونه با توان ۵۰۰ درخواست بر ثانیه لازم است؟
- [492. Capacity estimation — What if a cache absorbs 80 percent of reads?](topics/05-system.md#492-capacity-estimation--what-if-a-cache-absorbs-80-percent-of-reads)
  اگر کش هشتاد درصد خواندن‌ها را پوشش دهد، بار دیتابیس چقدر می‌شود؟
- [493. Capacity estimation — Can p99 replace the mean in Little's law?](topics/05-system.md#493-capacity-estimation--can-p99-replace-the-mean-in-littles-law)
  آیا در قانون لیتل می‌توان p99 را جایگزین میانگین کرد؟
- [494. Capacity estimation — How do you test a traffic burst?](topics/05-system.md#494-capacity-estimation--how-do-you-test-a-traffic-burst)
  چطور جهش ناگهانی ترافیک را تست کنیم؟

### High availability and failover (22)

**Keywords** high availability · HA · failover · quorum · multi region · RTO · RPO · disaster recovery · دسترس پذیری · قطعی · بازیابی

- [066. How would you design a highly available order service?](topics/05-system.md#066-how-would-you-design-a-highly-available-order-service-) ★
  چطور High Availability برای سرویس سفارش طراحی می‌کنید؟
- [073. How do RTO, RPO, SLO and SLA differ?](topics/05-system.md#073-how-do-rto-rpo-slo-and-sla-differ) ★
  فرق RTO و RPO و SLO و SLA چیست؟
- [495. Multi-zone reliability — Can the fleet survive one zone loss?](topics/05-system.md#495-multi-zone-reliability--can-the-fleet-survive-one-zone-loss)
  آیا مجموعه سرویس‌ها خرابی یک Zone را تحمل می‌کند؟
- [496. Multi-zone reliability — How many equal replicas per zone suffice?](topics/05-system.md#496-multi-zone-reliability--how-many-equal-replicas-per-zone-suffice)
  چند Replica یکسان در هر Zone کافی است؟
- [497. Multi-zone reliability — Why use anti-affinity?](topics/05-system.md#497-multi-zone-reliability--why-use-anti-affinity)
  Anti-Affinity چه کمکی به دسترس‌پذیری می‌کند؟
- [498. Multi-zone reliability — Why is multi-zone compute insufficient?](topics/05-system.md#498-multi-zone-reliability--why-is-multi-zone-compute-insufficient)
  چرا اجرای سرویس در چند Zone به‌تنهایی کافی نیست؟
- [499. Multi-zone reliability — How do you verify failover?](topics/05-system.md#499-multi-zone-reliability--how-do-you-verify-failover)
  چطور Failover را آزمایش کنیم؟
- [500. Primary failover — What is split brain?](topics/05-system.md#500-primary-failover--what-is-split-brain)
  Split Brain چیست؟
- [501. Primary failover — How does fencing help?](topics/05-system.md#501-primary-failover--how-does-fencing-help)
  Fencing چطور جلوی نوشتن رهبر قدیمی را می‌گیرد؟
- [502. Primary failover — Why require quorum?](topics/05-system.md#502-primary-failover--why-require-quorum)
  چرا برای انتخاب رهبر به Quorum نیاز داریم؟
- [503. Primary failover — Which replica should be promoted?](topics/05-system.md#503-primary-failover--which-replica-should-be-promoted)
  کدام Replica را به Primary ارتقا دهیم؟
- [504. Primary failover — When can failover lose acknowledged data?](topics/05-system.md#504-primary-failover--when-can-failover-lose-acknowledged-data)
  چه زمانی Failover ممکن است داده تأییدشده را از دست بدهد؟
- [555. Disaster recovery — Is a nightly backup sufficient?](topics/05-system.md#555-disaster-recovery--is-a-nightly-backup-sufficient)
  آیا پشتیبان‌گیری شبانه برای بازیابی بحران کافی است؟
- [556. Disaster recovery — Why is replication not a backup?](topics/05-system.md#556-disaster-recovery--why-is-replication-not-a-backup)
  چرا Replication جای Backup را نمی‌گیرد؟
- [557. Disaster recovery — How do you test point-in-time recovery?](topics/05-system.md#557-disaster-recovery--how-do-you-test-point-in-time-recovery)
  چطور بازیابی تا یک لحظه زمانی مشخص را آزمایش کنیم؟
- [558. Disaster recovery — Cold or warm standby?](topics/05-system.md#558-disaster-recovery--cold-or-warm-standby)
  تفاوت Cold Standby و Warm Standby چیست؟
- [559. Disaster recovery — What belongs in a failback plan?](topics/05-system.md#559-disaster-recovery--what-belongs-in-a-failback-plan)
  در برنامه Failback چه مراحلی لازم است؟
- [570. Multi-region design — Active-passive or active-active?](topics/05-system.md#570-multi-region-design--active-passive-or-active-active)
  تفاوت معماری Active-Passive و Active-Active چیست؟
- [571. Multi-region design — Where should writes go?](topics/05-system.md#571-multi-region-design--where-should-writes-go)
  عملیات نوشتن را به کدام Region بفرستیم؟
- [572. Multi-region design — How can regions sell during a partition?](topics/05-system.md#572-multi-region-design--how-can-regions-sell-during-a-partition)
  چطور هنگام قطع ارتباط Regionها فروش موجودی را ادامه دهیم؟
- [573. Multi-region design — Why can DNS failover be slow?](topics/05-system.md#573-multi-region-design--why-can-dns-failover-be-slow)
  چرا DNS Failover گاهی کند است؟
- [574. Multi-region design — How do you rehearse a regional outage?](topics/05-system.md#574-multi-region-design--how-do-you-rehearse-a-regional-outage)
  چطور خرابی کامل یک Region را تمرین کنیم؟

### Sharding and distributed IDs (10)

**Keywords** sharding · partitioning · shard key · Snowflake · UUID · شاردینگ · شناسه توزیع شده

- [505. Data partitioning — How do you choose a shard key?](topics/05-system.md#505-data-partitioning--how-do-you-choose-a-shard-key)
  چطور Shard Key انتخاب کنیم؟
- [506. Data partitioning — Hash or range partitioning?](topics/05-system.md#506-data-partitioning--hash-or-range-partitioning)
  تفاوت پارتیشن‌بندی Hash و Range چیست؟
- [507. Data partitioning — How do you split a heavy tenant?](topics/05-system.md#507-data-partitioning--how-do-you-split-a-heavy-tenant)
  چطور Tenant پرترافیک را بین Shardها تقسیم کنیم؟
- [508. Data partitioning — What is scatter-gather?](topics/05-system.md#508-data-partitioning--what-is-scatter-gather)
  Scatter-Gather چیست؟
- [509. Data partitioning — How do you reshard online?](topics/05-system.md#509-data-partitioning--how-do-you-reshard-online)
  چطور Resharding را بدون قطع سرویس انجام دهیم؟
- [510. Distributed IDs — UUID or sequence?](topics/05-system.md#510-distributed-ids--uuid-or-sequence)
  برای شناسه توزیع‌شده UUID بهتر است یا Sequence؟
- [511. Distributed IDs — How does a Snowflake-style ID work?](topics/05-system.md#511-distributed-ids--how-does-a-snowflake-style-id-work)
  شناسه Snowflake چطور ساخته می‌شود؟
- [512. Distributed IDs — What if the clock moves backward?](topics/05-system.md#512-distributed-ids--what-if-the-clock-moves-backward)
  اگر ساعت سیستم عقب برود چه کنیم؟
- [513. Distributed IDs — Can ID order prove causality?](topics/05-system.md#513-distributed-ids--can-id-order-prove-causality)
  آیا ترتیب ID رابطه علت و معلول را اثبات می‌کند؟
- [514. Distributed IDs — How do allocated ID ranges scale?](topics/05-system.md#514-distributed-ids--how-do-allocated-id-ranges-scale)
  چطور با اختصاص بازه شناسه مقیاس‌پذیری ایجاد کنیم؟

### CAP and consistency (8)

**Keywords** CAP · consistency · eventual consistency · replication lag · read your writes · سازگاری · ریپلیکا

- [071. Why might an order disappear immediately after a successful write?](topics/05-system.md#071-why-might-an-order-disappear-immediately-after-a-successful-write) ★
  کاربر بعد از ثبت سفارش آن را نمی‌بیند. علت چیست؟
- [072. How does CAP apply during a network partition?](topics/05-system.md#072-how-does-cap-apply-during-a-network-partition) ★
  CAP را با قطع ارتباط دو ناحیه توضیح دهید.
- [515. Consistency choices — What is read-your-writes?](topics/05-system.md#515-consistency-choices--what-is-read-your-writes)
  Read Your Writes چیست؟
- [516. Consistency choices — What are monotonic reads?](topics/05-system.md#516-consistency-choices--what-are-monotonic-reads)
  Monotonic Reads یعنی چه؟
- [517. Consistency choices — Where is causal consistency useful?](topics/05-system.md#517-consistency-choices--where-is-causal-consistency-useful)
  Causal Consistency کجا به کار می‌آید؟
- [518. Consistency choices — When is last-write-wins unsafe?](topics/05-system.md#518-consistency-choices--when-is-last-write-wins-unsafe)
  چه زمانی Last Write Wins خطرناک است؟
- [519. Consistency choices — Why snapshot order details?](topics/05-system.md#519-consistency-choices--why-snapshot-order-details)
  چرا جزئیات سفارش را در زمان خرید Snapshot می‌کنیم؟
- [2036. How do you define a good user experience under eventual consistency?](topics/05-system.md#2036-how-do-you-define-a-good-user-experience-under-eventual-consistency)
  چطور برای Eventual Consistency تجربهٔ کاربری قابل قبول تعریف می‌کنی؟

### Payments and ticket inventory (7)

**Keywords** payment ledger · ticket · inventory · booking · idempotency · فروش بلیت · موجودی · دفتر مالی

- [068. How would you sell 100 tickets under 10,000 concurrent requests?](topics/05-system.md#068-how-would-you-sell-100-tickets-under-10000-concurrent-requests-) ★
  فروش ۱۰۰ بلیت به ۱۰هزار درخواست هم‌زمان را طراحی کنید.
- [520. Payment ledger — What invariant protects the ledger?](topics/05-system.md#520-payment-ledger--what-invariant-protects-the-ledger)
  کدام قانون باید همیشه در دفتر مالی برقرار باشد؟
- [521. Payment ledger — How do you deduplicate a transfer?](topics/05-system.md#521-payment-ledger--how-do-you-deduplicate-a-transfer)
  چطور جلوی ثبت تکراری یک انتقال وجه را بگیریم؟
- [522. Payment ledger — How do you reverse a settled payment?](topics/05-system.md#522-payment-ledger--how-do-you-reverse-a-settled-payment)
  چطور یک پرداخت تسویه‌شده را برگردانیم؟
- [523. Payment ledger — How do you detect settlement discrepancies?](topics/05-system.md#523-payment-ledger--how-do-you-detect-settlement-discrepancies)
  چطور اختلاف تسویه را تشخیص دهیم؟
- [524. Payment ledger — Should balance be derived or stored?](topics/05-system.md#524-payment-ledger--should-balance-be-derived-or-stored)
  مانده حساب را محاسبه کنیم یا ذخیره؟
- [2019. How do you design a multi-service payment workflow that preserves financial correctness?](topics/05-system.md#2019-how-do-you-design-a-multi-service-payment-workflow-that-preserves-financial-correctness)
  چطور یک سیستم پردازش پرداخت با چند سرویس طراحی می‌کنی که خطاهای جزئی مانع صحت مالی نشوند؟

### URL shortener, feed and search (11)

**Keywords** URL shortener · feed · fanout · autocomplete · search · Base62 · کوتاه کننده لینک · فید · پیشنهاد جستجو

- [069. How would you design a URL shortener at scale?](topics/05-system.md#069-how-would-you-design-a-url-shortener-at-scale-) ★
  یک URL Shortener در مقیاس بالا طراحی کنید.
- [525. Feed design — What is fan-out on write?](topics/05-system.md#525-feed-design--what-is-fan-out-on-write)
  Fan-out on Write در Feed چیست؟
- [526. Feed design — What is fan-out on read?](topics/05-system.md#526-feed-design--what-is-fan-out-on-read)
  Fan-out on Read چیست؟
- [527. Feed design — How do you handle celebrities?](topics/05-system.md#527-feed-design--how-do-you-handle-celebrities)
  با حساب‌های دارای دنبال‌کننده میلیونی چه کنیم؟
- [528. Feed design — How do you avoid duplicate feed entries?](topics/05-system.md#528-feed-design--how-do-you-avoid-duplicate-feed-entries)
  چطور از پست تکراری در Feed جلوگیری کنیم؟
- [529. Feed design — How do privacy changes propagate?](topics/05-system.md#529-feed-design--how-do-privacy-changes-propagate)
  چطور تغییر حریم خصوصی در Feed اعمال شود؟
- [530. Autocomplete service — Where do you normalize input?](topics/05-system.md#530-autocomplete-service--where-do-you-normalize-input)
  ورودی Autocomplete را کجا نرمال کنیم؟
- [531. Autocomplete service — Trie or database prefix lookup?](topics/05-system.md#531-autocomplete-service--trie-or-database-prefix-lookup)
  برای جست‌وجوی پیشوندی Trie بهتر است یا ایندکس دیتابیس؟
- [532. Autocomplete service — How do you rank suggestions?](topics/05-system.md#532-autocomplete-service--how-do-you-rank-suggestions)
  چطور پیشنهادهای Autocomplete را رتبه‌بندی کنیم؟
- [533. Autocomplete service — How do you refresh the index safely?](topics/05-system.md#533-autocomplete-service--how-do-you-refresh-the-index-safely)
  چطور ایندکس Autocomplete را با اطمینان به‌روز کنیم؟
- [534. Autocomplete service — How do you prevent old responses overwriting new ones?](topics/05-system.md#534-autocomplete-service--how-do-you-prevent-old-responses-overwriting-new-ones)
  چطور جلوی جایگزینی پاسخ جدید با پاسخ قدیمی را بگیریم؟

### Chat, notifications and geolocation (7)

**Keywords** chat · notification · push · WebSocket · geolocation · چت · نوتیفیکیشن · اعلان · مکان یابی

- [074. How would you design an email, SMS and push notification service?](topics/05-system.md#074-how-would-you-design-an-email-sms-and-push-notification-service)
  یک سیستم اعلان ایمیل، پیامک و پوش طراحی کنید.
- [075. How would you design chat for 100,000 concurrent connections?](topics/05-system.md#075-how-would-you-design-chat-for-100000-concurrent-connections)
  یک چت با ۱۰۰هزار اتصال هم‌زمان طراحی کنید.
- [545. Geo search — How do you index nearby drivers?](topics/05-system.md#545-geo-search--how-do-you-index-nearby-drivers)
  چطور راننده‌های نزدیک را ایندکس کنیم؟
- [546. Geo search — Why search adjacent cells?](topics/05-system.md#546-geo-search--why-search-adjacent-cells)
  چرا سلول‌های جغرافیایی کناری را هم جست‌وجو کنیم؟
- [547. Geo search — How do you filter approximate results?](topics/05-system.md#547-geo-search--how-do-you-filter-approximate-results)
  چطور نتایج تقریبی جست‌وجوی مکانی را فیلتر کنیم؟
- [548. Geo search — What about stale positions?](topics/05-system.md#548-geo-search--what-about-stale-positions)
  با موقعیت مکانی قدیمی راننده چه کنیم؟
- [549. Geo search — How do you avoid assigning one driver twice?](topics/05-system.md#549-geo-search--how-do-you-avoid-assigning-one-driver-twice)
  چطور جلوی تخصیص یک راننده به دو درخواست را بگیریم؟

### Storage and job scheduling (10)

**Keywords** object storage · CDN · thumbnail · job scheduler · distributed jobs · ذخیره فایل · زمان بندی

- [535. Object storage — Where should metadata live?](topics/05-system.md#535-object-storage--where-should-metadata-live)
  Metadata فایل را کجا ذخیره کنیم؟
- [536. Object storage — How much raw storage per day?](topics/05-system.md#536-object-storage--how-much-raw-storage-per-day)
  حجم خام ذخیره‌سازی روزانه چقدر است؟
- [537. Object storage — How do you generate thumbnails?](topics/05-system.md#537-object-storage--how-do-you-generate-thumbnails)
  چطور Thumbnail تصویر بسازیم؟
- [538. Object storage — How do you remove orphaned uploads?](topics/05-system.md#538-object-storage--how-do-you-remove-orphaned-uploads)
  چطور فایل‌های آپلودی بدون مرجع را پاک کنیم؟
- [539. Object storage — How do you update a CDN asset?](topics/05-system.md#539-object-storage--how-do-you-update-a-cdn-asset)
  چطور محتوای موجود در CDN را به‌روز کنیم؟
- [540. Job scheduler — How do you store recurrence?](topics/05-system.md#540-job-scheduler--how-do-you-store-recurrence)
  قاعده تکرار Job Scheduler را چطور ذخیره کنیم؟
- [541. Job scheduler — How do workers claim jobs?](topics/05-system.md#541-job-scheduler--how-do-workers-claim-jobs)
  چطور Workerها یک Job را برای خود رزرو کنند؟
- [542. Job scheduler — How do you avoid duplicate scheduled reports?](topics/05-system.md#542-job-scheduler--how-do-you-avoid-duplicate-scheduled-reports)
  چطور از ایجاد گزارش زمان‌بندی‌شده تکراری جلوگیری کنیم؟
- [543. Job scheduler — How do you handle missed runs?](topics/05-system.md#543-job-scheduler--how-do-you-handle-missed-runs)
  با اجرای زمان‌بندی‌شده جامانده چه کنیم؟
- [544. Job scheduler — How do you ensure tenant fairness?](topics/05-system.md#544-job-scheduler--how-do-you-ensure-tenant-fairness)
  چطور عدالت بین Tenantها را در صف کار حفظ کنیم؟

### Rate limiting and resilience (12)

**Keywords** rate limiter · token bucket · consistent hashing · circuit breaker · bulkhead · backpressure · rate limit · محدودیت نرخ · کش توزیع شده

- [070. How would you build a distributed rate limiter?](topics/05-system.md#070-how-would-you-build-a-distributed-rate-limiter-) ★
  Rate Limiter توزیع‌شده برای چند Pod چگونه کار می‌کند؟
- [076. How do you prevent cascading failures from a slow dependency?](topics/05-system.md#076-how-do-you-prevent-cascading-failures-from-a-slow-dependency) ★
  اگر یک سرویس پایین‌دستی کند شود چطور جلوی خرابی زنجیره‌ای را می‌گیرید؟
- [550. Distributed cache topology — Why avoid modulo hashing on resize?](topics/05-system.md#550-distributed-cache-topology--why-avoid-modulo-hashing-on-resize)
  چرا هنگام تغییر تعداد گره‌های کش از Modulo Hashing استفاده نکنیم؟
- [551. Distributed cache topology — How does consistent hashing reduce movement?](topics/05-system.md#551-distributed-cache-topology--how-does-consistent-hashing-reduce-movement)
  Consistent Hashing چطور جابه‌جایی کلیدها را کم می‌کند؟
- [552. Distributed cache topology — What do virtual nodes improve?](topics/05-system.md#552-distributed-cache-topology--what-do-virtual-nodes-improve)
  Virtual Node چه چیزی را بهتر می‌کند؟
- [553. Distributed cache topology — Can consistent hashing solve a single hot key?](topics/05-system.md#553-distributed-cache-topology--can-consistent-hashing-solve-a-single-hot-key)
  آیا Consistent Hashing به‌تنهایی مشکل Hot Key را حل می‌کند؟
- [554. Distributed cache topology — How do you handle cold start?](topics/05-system.md#554-distributed-cache-topology--how-do-you-handle-cold-start)
  چطور Cold Start کش را مدیریت کنیم؟
- [560. Dependency budgets — How do serial dependencies affect availability?](topics/05-system.md#560-dependency-budgets--how-do-serial-dependencies-affect-availability)
  وابستگی‌های زنجیره‌ای چطور روی Availability اثر می‌گذارند؟
- [561. Dependency budgets — What if both share the same zone?](topics/05-system.md#561-dependency-budgets--what-if-both-share-the-same-zone)
  اگر دو وابستگی در یک Zone مشترک باشند چه؟
- [562. Dependency budgets — When can a dependency become optional?](topics/05-system.md#562-dependency-budgets--when-can-a-dependency-become-optional)
  چه زمانی می‌توان یک وابستگی را اختیاری کرد؟
- [563. Dependency budgets — How do you isolate a slow provider?](topics/05-system.md#563-dependency-budgets--how-do-you-isolate-a-slow-provider)
  چطور ارائه‌دهنده کند را از سایر مسیرها جدا کنیم؟
- [564. Dependency budgets — What is load shedding?](topics/05-system.md#564-dependency-budgets--what-is-load-shedding)
  Load Shedding چیست؟

### Observability (5)

**Keywords** observability · monitoring · trace · metrics · alert · logging · پایش · مانیتورینگ · ردیابی

- [565. Observability design — Which dimensions isolate the fault?](topics/05-system.md#565-observability-design--which-dimensions-isolate-the-fault)
  کدام ابعاد متریک برای پیدا کردن محل خرابی کمک می‌کنند؟
- [566. Observability design — Why avoid user IDs in metric labels?](topics/05-system.md#566-observability-design--why-avoid-user-ids-in-metric-labels)
  چرا از User ID به عنوان برچسب Metric دوری می‌کنیم؟
- [567. Observability design — What should a trace show?](topics/05-system.md#567-observability-design--what-should-a-trace-show)
  Trace یک درخواست چه چیزهایی را نشان دهد؟
- [568. Observability design — How do you capture rare slow requests?](topics/05-system.md#568-observability-design--how-do-you-capture-rare-slow-requests)
  چطور درخواست‌های نادر و کند را ثبت کنیم؟
- [569. Observability design — When should an alert page a human?](topics/05-system.md#569-observability-design--when-should-an-alert-page-a-human)
  چه زمانی Alert باید تیم پشتیبانی را بیدار کند؟

### Scaling, database and availability essentials (17)

**Keywords** scalability · high availability · fault tolerance · round robin · least connections · caching · replication · sharding · connection pooling · stateless · SLA · SLO · SLI

- [1726. What is Scalability? How do Vertical and Horizontal Scaling differ?](topics/05-system.md#1726-what-is-scalability-how-do-vertical-and-horizontal-scaling-differ)
  مقیاس‌پذیری چیست و تفاوت مقیاس‌پذیری عمودی و افقی چیست؟
- [1727. What is High Availability and how do you achieve it?](topics/05-system.md#1727-what-is-high-availability-and-how-do-you-achieve-it)
  دسترس‌پذیری بالا چیست و چطور آن را در یک سیستم پیاده‌سازی می‌کنید؟
- [1728. What is Fault Tolerance and how is it different from High Availability?](topics/05-system.md#1728-what-is-fault-tolerance-and-how-is-it-different-from-high-availability)
  تحمل خطا چیست و چه تفاوتی با دسترس‌پذیری بالا دارد؟
- [1729. How does Load Balancing work?](topics/05-system.md#1729-how-does-load-balancing-work)
  Load Balancing چگونه کار می‌کند و چه الگوریتم‌هایی برای توزیع بار وجود دارد؟
- [1730. What is Caching and which caching strategies do you know?](topics/05-system.md#1730-what-is-caching-and-which-caching-strategies-do-you-know)
  کش چیست و چه استراتژی‌هایی برای استفاده از آن وجود دارد؟
- [1731. What is Database Replication and what problems can it introduce?](topics/05-system.md#1731-what-is-database-replication-and-what-problems-can-it-introduce)
  Database Replication چیست و چه مشکلاتی ممکن است ایجاد کند؟
- [1732. What is Database Sharding and when should you use it?](topics/05-system.md#1732-what-is-database-sharding-and-when-should-you-use-it)
  Sharding چیست و چه زمانی باید از آن استفاده کرد؟
- [1733. What is Database Partitioning?](topics/05-system.md#1733-what-is-database-partitioning)
  Database Partitioning چیست و چه مزیتی نسبت به نگهداری یک جدول یکپارچه دارد؟
- [1786. How do Round Robin and Least Connections load balancing differ?](topics/05-system.md#1786-how-do-round-robin-and-least-connections-load-balancing-differ)
  Round Robin و Least Connections در Load Balancer چه تفاوتی دارند و Instance خراب چه می‌شود؟
- [1787. How would you scale PostgreSQL for rising reads and writes?](topics/05-system.md#1787-how-would-you-scale-postgresql-for-rising-reads-and-writes)
  وقتی بار read/write PostgreSQL زیاد می‌شود چگونه Database Scaling را انجام می‌دهید؟
- [1788. How do Cache Aside, Write Through and Write Behind differ?](topics/05-system.md#1788-how-do-cache-aside-write-through-and-write-behind-differ)
  Cache Aside، Write Through و Write Behind چه تفاوتی دارند و Cache Invalidation چگونه است؟
- [1797. What is Read Replication and how do you handle replica lag?](topics/05-system.md#1797-what-is-read-replication-and-how-do-you-handle-replica-lag)
  Read Replica چیست و Replication Lag را چگونه مدیریت می‌کنید؟
- [1798. What is Connection Pooling and how do you size it?](topics/05-system.md#1798-what-is-connection-pooling-and-how-do-you-size-it)
  Connection Pooling چیست و برای چند Pod چگونه اندازه‌گیری می‌شود؟
- [1800. What is Statelessness in horizontally scaled applications?](topics/05-system.md#1800-what-is-statelessness-in-horizontally-scaled-applications)
  Stateless Service چیست و چرا برای Horizontal Scaling مهم است؟
- [1801. What is the difference between SLA, SLO and SLI?](topics/05-system.md#1801-what-is-the-difference-between-sla-slo-and-sli)
  تفاوت SLA، SLO و SLI چیست؟
- [1802. What is a Single Point of Failure and how do you remove it?](topics/05-system.md#1802-what-is-a-single-point-of-failure-and-how-do-you-remove-it)
  Single Point of Failure چیست و چطور آن را حذف می‌کنید؟
- [2039. How do SLOs and error budgets guide product and reliability decisions?](topics/05-system.md#2039-how-do-slos-and-error-budgets-guide-product-and-reliability-decisions)
  چطور SLO و Error Budget را به تصمیم‌های توسعه و عملیات متصل می‌کنی؟

### Distributed systems and messaging essentials (17)

**Keywords** CAP · consistency · availability · partition tolerance · eventual consistency · message broker · orchestration · choreography · saga · idempotency · distributed lock · event emitter · DLQ

- [1734. What is the CAP Theorem?](topics/05-system.md#1734-what-is-the-cap-theorem)
  قضیه CAP چیست و در زمان Network Partition چه محدودیتی برای سیستم ایجاد می‌کند؟
- [1735. What is Eventual Consistency?](topics/05-system.md#1735-what-is-eventual-consistency)
  Eventual Consistency چیست و در چه سیستم‌هایی قابل‌قبول است؟
- [1736. What is a Message Broker and why is it used?](topics/05-system.md#1736-what-is-a-message-broker-and-why-is-it-used)
  Message Broker چیست و چه مشکلی را در ارتباط بین سرویس‌ها حل می‌کند؟
- [1737. What is Event-Driven Architecture?](topics/05-system.md#1737-what-is-event-driven-architecture)
  معماری Event-Driven چیست و چه تفاوتی با ارتباط مستقیم سرویس‌ها دارد؟
- [1738. What is the Saga Pattern?](topics/05-system.md#1738-what-is-the-saga-pattern)
  Saga Pattern چیست و چگونه تراکنش بین چند Microservice را مدیریت می‌کند؟
- [1739. What is Idempotency and how do you implement it?](topics/05-system.md#1739-what-is-idempotency-and-how-do-you-implement-it)
  Idempotency چیست و چطور از اجرای تکراری یک عملیات جلوگیری می‌کنید؟
- [1740. What is a Distributed Lock?](topics/05-system.md#1740-what-is-a-distributed-lock)
  Distributed Lock چیست و چه زمانی به آن نیاز داریم؟
- [1741. What is Rate Limiting and which algorithms can be used?](topics/05-system.md#1741-what-is-rate-limiting-and-which-algorithms-can-be-used)
  Rate Limiting چیست و چه الگوریتم‌هایی برای پیاده‌سازی آن وجود دارد؟
- [1789. What is Availability in the CAP theorem?](topics/05-system.md#1789-what-is-availability-in-the-cap-theorem)
  Availability در CAP چیست؟
- [1790. What is Consistency in the CAP theorem?](topics/05-system.md#1790-what-is-consistency-in-the-cap-theorem)
  Consistency در CAP چیست؟
- [1791. What is Partition Tolerance in a distributed system?](topics/05-system.md#1791-what-is-partition-tolerance-in-a-distributed-system)
  Partition Tolerance در CAP چیست؟
- [1792. How does a message broker handle order events and failed consumers?](topics/05-system.md#1792-how-does-a-message-broker-handle-order-events-and-failed-consumers)
  در سیستم سفارش چرا Message Broker مناسب است و با Down شدن Consumer و پیام تکراری چه می‌کنید؟
- [1793. What is orchestration in distributed workflows?](topics/05-system.md#1793-what-is-orchestration-in-distributed-workflows)
  Orchestration در Distributed System و Saga چیست؟
- [1794. What is choreography in Event-driven Architecture?](topics/05-system.md#1794-what-is-choreography-in-event-driven-architecture)
  Choreography در Event-driven Architecture چیست؟
- [1795. What is an Idempotency Key and which layer should enforce it?](topics/05-system.md#1795-what-is-an-idempotency-key-and-which-layer-should-enforce-it)
  Idempotency Key چیست و در کدام لایه باید از پرداخت تکراری جلوگیری کرد؟
- [1796. What is an Event Emitter and how does it differ from a Message Broker?](topics/05-system.md#1796-what-is-an-event-emitter-and-how-does-it-differ-from-a-message-broker)
  Event Emitter چیست و چه تفاوتی با Message Broker دارد؟
- [1799. What is a Dead Letter Queue in distributed messaging?](topics/05-system.md#1799-what-is-a-dead-letter-queue-in-distributed-messaging)
  Dead Letter Queue چیست و چه زمانی پیام به آن منتقل می‌شود؟

### Resilience and observability essentials (4)

**Keywords** rate limiting · circuit breaker · API gateway · observability · backpressure

- [1742. What is a Circuit Breaker?](topics/05-system.md#1742-what-is-a-circuit-breaker)
  Circuit Breaker چیست و چگونه از انتشار خطا بین سرویس‌ها جلوگیری می‌کند؟
- [1743. What is the role of an API Gateway?](topics/05-system.md#1743-what-is-the-role-of-an-api-gateway)
  API Gateway چیست و چه تفاوتی با BFF دارد؟
- [1744. What is Observability and what are its three pillars?](topics/05-system.md#1744-what-is-observability-and-what-are-its-three-pillars)
  Observability چیست و سه ستون اصلی آن چه اطلاعاتی در اختیار تیم می‌گذارند؟
- [1745. What is Backpressure and how do you handle overload?](topics/05-system.md#1745-what-is-backpressure-and-how-do-you-handle-overload)
  Backpressure چیست و وقتی نرخ ورودی از ظرفیت پردازش بیشتر است چطور آن را مدیریت می‌کنید؟

## NestJS

### Dependency injection, modules and scopes (31)

**Keywords** DI · dependency injection · provider · token · Injectable · useFactory · useValue · useClass · useExisting · ModuleRef · scope · تزریق وابستگی · ماژول

- [078. How does dependency injection work in NestJS?](topics/06-nest.md#078-how-does-dependency-injection-work-in-nestjs-) ★
  Dependency Injection در NestJS چیست و چه مشکلی را حل می‌کند؟
- [082. How do singleton, request and transient provider scopes differ?](topics/06-nest.md#082-how-do-singleton-request-and-transient-provider-scopes-differ) ★
  Scope پیش‌فرض، Request و Transient چه تفاوتی دارند؟
- [083. When do you use useValue, useClass, useFactory and useExisting?](topics/06-nest.md#083-when-do-you-use-usevalue-useclass-usefactory-and-useexisting) ★
  فرق useValue و useClass و useFactory و useExisting چیست؟
- [084. How do you debug a NestJS dependency resolution error?](topics/06-nest.md#084-how-do-you-debug-a-nestjs-dependency-resolution-error) ★
  خطای Nest can't resolve dependencies را چطور بررسی می‌کنید؟
- [575. Nest modules — What belongs in imports?](topics/06-nest.md#575-nest-modules--what-belongs-in-imports)
  در imports ماژول NestJS چه چیزی قرار می‌گیرد؟
- [576. Nest modules — What belongs in providers?](topics/06-nest.md#576-nest-modules--what-belongs-in-providers)
  پراپرتی providers در Module چه کاری انجام می‌دهد؟
- [577. Nest modules — What belongs in controllers?](topics/06-nest.md#577-nest-modules--what-belongs-in-controllers)
  در controllers ماژول چه کلاس‌هایی قرار می‌دهیم؟
- [578. Nest modules — What does exports expose?](topics/06-nest.md#578-nest-modules--what-does-exports-expose)
  exports در Module نست چه چیزی را در اختیار دیگران می‌گذارد؟
- [579. Nest modules — Why avoid duplicate service registration?](topics/06-nest.md#579-nest-modules--why-avoid-duplicate-service-registration)
  چرا یک Service را در چند ماژول دوباره ثبت نکنیم؟
- [580. Dependency injection tokens — What does Injectable declare?](topics/06-nest.md#580-dependency-injection-tokens--what-does-injectable-declare)
  دکوراتور @Injectable چه کاری انجام می‌دهد؟
- [581. Dependency injection tokens — Why does an interface fail as a token?](topics/06-nest.md#581-dependency-injection-tokens--why-does-an-interface-fail-as-a-token)
  چرا Interface در TypeScript نمی‌تواند مستقیماً Token تزریق وابستگی باشد؟
- [582. Dependency injection tokens — Can an abstract class be a token?](topics/06-nest.md#582-dependency-injection-tokens--can-an-abstract-class-be-a-token)
  آیا کلاس Abstract می‌تواند Token تزریق باشد؟
- [583. Dependency injection tokens — Why import one shared Symbol?](topics/06-nest.md#583-dependency-injection-tokens--why-import-one-shared-symbol)
  چرا یک Symbol مشترک را Import می‌کنیم؟
- [584. Dependency injection tokens — When should a dependency be Optional?](topics/06-nest.md#584-dependency-injection-tokens--when-should-a-dependency-be-optional)
  چه زمانی وابستگی را با Optional علامت بزنیم؟
- [585. Async providers — Can useFactory return a promise?](topics/06-nest.md#585-async-providers--can-usefactory-return-a-promise)
  آیا useFactory می‌تواند Promise برگرداند؟
- [586. Async providers — How does inject order matter?](topics/06-nest.md#586-async-providers--how-does-inject-order-matter)
  ترتیب inject در useFactory چه اهمیتی دارد؟
- [587. Async providers — Where should credentials come from?](topics/06-nest.md#587-async-providers--where-should-credentials-come-from)
  اطلاعات محرمانه اتصال یک Provider را از کجا بگیریم؟
- [588. Async providers — What if initialization fails?](topics/06-nest.md#588-async-providers--what-if-initialization-fails)
  اگر مقداردهی اولیه Provider شکست بخورد چه کنیم؟
- [589. Async providers — Who closes a shared client?](topics/06-nest.md#589-async-providers--who-closes-a-shared-client)
  چه بخشی اتصال Client مشترک را می‌بندد؟
- [590. Dynamic modules — What does a DynamicModule return?](topics/06-nest.md#590-dynamic-modules--what-does-a-dynamicmodule-return)
  DynamicModule در NestJS چه خروجی دارد؟
- [591. Dynamic modules — When is register useful?](topics/06-nest.md#591-dynamic-modules--when-is-register-useful)
  چه زمانی از register استفاده می‌کنیم؟
- [592. Dynamic modules — What is the forRoot convention?](topics/06-nest.md#592-dynamic-modules--what-is-the-forroot-convention)
  قرارداد forRoot در NestJS چیست؟
- [593. Dynamic modules — What is forFeature used for?](topics/06-nest.md#593-dynamic-modules--what-is-forfeature-used-for)
  forFeature چه کاربردی دارد؟
- [594. Dynamic modules — Why prefer registerAsync for external config?](topics/06-nest.md#594-dynamic-modules--why-prefer-registerasync-for-external-config)
  چرا هنگام دریافت تنظیمات خارجی از registerAsync استفاده می‌کنیم؟
- [595. ModuleRef — When is ModuleRef.get suitable?](topics/06-nest.md#595-moduleref--when-is-modulerefget-suitable)
  متد ModuleRef.get چه زمانی مناسب است؟
- [596. ModuleRef — How does resolve differ?](topics/06-nest.md#596-moduleref--how-does-resolve-differ)
  تفاوت ModuleRef.resolve با get چیست؟
- [597. ModuleRef — How do two resolutions share a request context?](topics/06-nest.md#597-moduleref--how-do-two-resolutions-share-a-request-context)
  چطور دو بار Resolve یک Context درخواست مشترک داشته باشند؟
- [598. ModuleRef — What does strict false change?](topics/06-nest.md#598-moduleref--what-does-strict-false-change)
  گزینه strict: false در ModuleRef چه کاری انجام می‌دهد؟
- [599. ModuleRef — Why prefer constructor injection by default?](topics/06-nest.md#599-moduleref--why-prefer-constructor-injection-by-default)
  چرا Constructor Injection را روش پیش‌فرض می‌دانیم؟
- [1990. What are the responsibilities of a module, controller and provider in NestJS?](topics/06-nest.md#1990-what-are-the-responsibilities-of-a-module-controller-and-provider-in-nestjs)
  Module، Controller و Provider در NestJS چه وظیفه‌ای دارند؟
- [2060. How do you build a reusable NestJS dynamic module with custom providers?](topics/06-nest.md#2060-how-do-you-build-a-reusable-nestjs-dynamic-module-with-custom-providers)
  چگونه یک Dynamic Module قابل استفاده مجدد با Custom Provider در NestJS طراحی می‌کنید؟

### Request lifecycle and middleware (9)

**Keywords** request lifecycle · execution order · middleware · guard · interceptor · pipe · filter · ترتیب اجرا · ترتیب گارد · میان افزار

- [079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?](topics/06-nest.md#079-what-is-the-nestjs-execution-order-for-middleware-guards-interceptors-pipes-and-filters-) ★
  ترتیب Middleware، Guard، Interceptor، Pipe و Filter چیست؟
- [080. How does NestJS order global, controller and route-level handlers?](topics/06-nest.md#080-how-does-nestjs-order-global-controller-and-route-level-handlers-) ★
  در کدام سطح Guard و Pipe و Interceptor و Filter اجرا می‌شوند؟
- [081. When should you use middleware, a guard, a pipe or an interceptor?](topics/06-nest.md#081-when-should-you-use-middleware-a-guard-a-pipe-or-an-interceptor) ★
  چه زمانی Middleware یا Guard یا Pipe یا Interceptor بنویسیم؟
- [600. Request lifecycle — Does the guard see transformed DTO values?](topics/06-nest.md#600-request-lifecycle--does-the-guard-see-transformed-dto-values) ★
  آیا Guard مقدارهای تبدیل‌شده DTO را می‌بیند؟
- [601. Request lifecycle — Will an interceptor see a rejected guard?](topics/06-nest.md#601-request-lifecycle--will-an-interceptor-see-a-rejected-guard)
  آیا Interceptor درخواست ردشده توسط Guard را می‌بیند؟
- [602. Request lifecycle — Can an interceptor catch a pipe error?](topics/06-nest.md#602-request-lifecycle--can-an-interceptor-catch-a-pipe-error)
  آیا Interceptor می‌تواند خطای Pipe را بگیرد؟
- [603. Request lifecycle — What happens if middleware never calls next?](topics/06-nest.md#603-request-lifecycle--what-happens-if-middleware-never-calls-next)
  اگر Middleware متد next را صدا نزند چه اتفاقی می‌افتد؟
- [604. Request lifecycle — What does a guard returning false cause?](topics/06-nest.md#604-request-lifecycle--what-does-a-guard-returning-false-cause)
  اگر canActivate در Guard مقدار false برگرداند چه می‌شود؟
- [2047. How do NestJS request lifecycle components contribute to performance overhead?](topics/06-nest.md#2047-how-do-nestjs-request-lifecycle-components-contribute-to-performance-overhead)
  در NestJS چه عواملی ممکن است overhead درخواست را افزایش دهند؟ نقش middleware، guard، interceptor، pipe، exception filter و serialization را در مسیر request تحلیل کنید.

### Guards and authorization (11)

**Keywords** guard · authorization · ExecutionContext · Reflector · APP_GUARD · Passport · roles · گارد · احراز هویت · نقش

- [605. Route metadata — How do you declare a custom roles decorator?](topics/06-nest.md#605-route-metadata--how-do-you-declare-a-custom-roles-decorator)
  چطور Decorator اختصاصی Roles تعریف کنیم؟
- [606. Route metadata — What does getHandler return?](topics/06-nest.md#606-route-metadata--what-does-gethandler-return)
  getHandler از ExecutionContext چه چیزی برمی‌گرداند؟
- [607. Route metadata — What does getClass return?](topics/06-nest.md#607-route-metadata--what-does-getclass-return)
  getClass از ExecutionContext چه چیزی می‌دهد؟
- [608. Route metadata — When should getAllAndOverride be used?](topics/06-nest.md#608-route-metadata--when-should-getallandoverride-be-used)
  getAllAndOverride چه زمانی کاربرد دارد؟
- [609. Route metadata — When does getAllAndMerge fit?](topics/06-nest.md#609-route-metadata--when-does-getallandmerge-fit)
  چه زمانی از getAllAndMerge استفاده می‌کنیم؟
- [610. Global authorization — How do you inject dependencies into a global guard?](topics/06-nest.md#610-global-authorization--how-do-you-inject-dependencies-into-a-global-guard)
  چطور وابستگی‌های Global Guard را تزریق کنیم؟
- [611. Global authorization — Why mark public endpoints explicitly?](topics/06-nest.md#611-global-authorization--why-mark-public-endpoints-explicitly)
  چرا مسیرهای عمومی را صریح علامت بزنیم؟
- [612. Global authorization — What is ExecutionContext?](topics/06-nest.md#612-global-authorization--what-is-executioncontext)
  ExecutionContext در NestJS چیست؟
- [613. Global authorization — Where does Passport put the validated principal?](topics/06-nest.md#613-global-authorization--where-does-passport-put-the-validated-principal)
  Passport هویت اعتبارسنجی‌شده را کجا قرار می‌دهد؟
- [614. Global authorization — Where do you check resource ownership?](topics/06-nest.md#614-global-authorization--where-do-you-check-resource-ownership)
  مالکیت یک Resource را در کدام بخش برنامه بررسی کنیم؟
- [2061. How do you implement a reusable dynamic ACL guard using NestJS metadata?](topics/06-nest.md#2061-how-do-you-implement-a-reusable-dynamic-acl-guard-using-nestjs-metadata)
  چگونه با Custom Decorator، Reflector و Guard، سیستم ACL پویا و قابل استفاده در چند سرویس NestJS طراحی می‌کنید؟

### Pipes and DTO validation (11)

**Keywords** pipe · ValidationPipe · DTO · PartialType · ParseIntPipe · whitelist · class validator · پایپ · اعتبارسنجی

- [085. How does ValidationPipe work with DTOs?](topics/06-nest.md#085-how-does-validationpipe-work-with-dtos) ★
  ValidationPipe با DTO چه می‌کند؟
- [615. Validation pipes — Why use DTO classes?](topics/06-nest.md#615-validation-pipes--why-use-dto-classes)
  چرا برای DTO از کلاس استفاده می‌کنیم؟
- [616. Validation pipes — How do you validate nested arrays?](topics/06-nest.md#616-validation-pipes--how-do-you-validate-nested-arrays)
  چطور آرایه اشیای تودرتو را اعتبارسنجی کنیم؟
- [617. Validation pipes — How do you parse integer path parameters?](topics/06-nest.md#617-validation-pipes--how-do-you-parse-integer-path-parameters)
  چطور پارامتر عددی URL را تبدیل و اعتبارسنجی کنیم؟
- [618. Validation pipes — How do you handle a missing pagination limit?](topics/06-nest.md#618-validation-pipes--how-do-you-handle-a-missing-pagination-limit)
  اگر Limit صفحه‌بندی ارسال نشود چطور مقدار پیش‌فرض بدهیم؟
- [619. Validation pipes — Does IsOptional reject null?](topics/06-nest.md#619-validation-pipes--does-isoptional-reject-null)
  آیا IsOptional مقدار null را رد می‌کند؟
- [620. DTO mapping — When is PartialType useful?](topics/06-nest.md#620-dto-mapping--when-is-partialtype-useful)
  PartialType چه زمانی مناسب است؟
- [621. DTO mapping — How does PickType reduce risk?](topics/06-nest.md#621-dto-mapping--how-does-picktype-reduce-risk)
  PickType چطور احتمال خطا را کم می‌کند؟
- [622. DTO mapping — What does OmitType remove?](topics/06-nest.md#622-dto-mapping--what-does-omittype-remove)
  OmitType چه چیزی را حذف می‌کند؟
- [623. DTO mapping — Why avoid returning database entities directly?](topics/06-nest.md#623-dto-mapping--why-avoid-returning-database-entities-directly)
  چرا Entity دیتابیس را مستقیم در پاسخ API برنگردانیم؟
- [624. DTO mapping — How does ClassSerializerInterceptor help?](topics/06-nest.md#624-dto-mapping--how-does-classserializerinterceptor-help)
  ClassSerializerInterceptor چه کمکی می‌کند؟

### Interceptors and exception filters (10)

**Keywords** interceptor · exception filter · catchError · Observable · RxJS · HttpException · اینترسپتور · فیلتر خطا

- [625. Interceptors — What does next.handle return?](topics/06-nest.md#625-interceptors--what-does-nexthandle-return)
  next.handle در Interceptor چه خروجی دارد؟
- [626. Interceptors — What if handle is never called?](topics/06-nest.md#626-interceptors--what-if-handle-is-never-called)
  اگر Interceptor متد handle را صدا نزند چه می‌شود؟
- [627. Interceptors — Why use map instead of tap?](topics/06-nest.md#627-interceptors--why-use-map-instead-of-tap)
  تفاوت map و tap در RxJS برای Interceptor چیست؟
- [628. Interceptors — Why use finalize for timing?](topics/06-nest.md#628-interceptors--why-use-finalize-for-timing)
  چرا برای زمان‌گیری از finalize استفاده می‌کنیم؟
- [629. Interceptors — Does a timeout operator cancel database work?](topics/06-nest.md#629-interceptors--does-a-timeout-operator-cancel-database-work)
  آیا اپراتور timeout عملیات دیتابیس را لغو می‌کند؟
- [630. Exception filters — What does Catch select?](topics/06-nest.md#630-exception-filters--what-does-catch-select)
  دکوراتور @Catch در Exception Filter چه چیزی را تعیین می‌کند؟
- [631. Exception filters — How does ArgumentsHost expose HTTP data?](topics/06-nest.md#631-exception-filters--how-does-argumentshost-expose-http-data)
  ArgumentsHost چطور اطلاعات درخواست HTTP را در اختیارمان می‌گذارد؟
- [632. Exception filters — How do you keep filters adapter independent?](topics/06-nest.md#632-exception-filters--how-do-you-keep-filters-adapter-independent)
  چطور Filter را مستقل از HTTP Adapter بنویسیم؟
- [633. Exception filters — What status does an unknown exception produce?](topics/06-nest.md#633-exception-filters--what-status-does-an-unknown-exception-produce)
  خطای ناشناخته در NestJS چه وضعیت HTTP ایجاد می‌کند؟
- [634. Exception filters — Should domain rules throw HttpException directly?](topics/06-nest.md#634-exception-filters--should-domain-rules-throw-httpexception-directly)
  آیا منطق دامنه باید مستقیماً HttpException پرتاب کند؟

### Controllers and lifecycle hooks (11)

**Keywords** controller · route · passthrough · StreamableFile · onModuleInit · onApplicationBootstrap · shutdown · hooks · کنترلر · چرخه عمر

- [087. How do you shut down a NestJS service gracefully?](topics/06-nest.md#087-how-do-you-shut-down-a-nestjs-service-gracefully)
  چطور هنگام توقف Nest اتصال‌ها را تمیز می‌بندید؟
- [635. Controllers — How do route prefixes combine?](topics/06-nest.md#635-controllers--how-do-route-prefixes-combine)
  پیشوندهای Route در NestJS چطور ترکیب می‌شوند؟
- [636. Controllers — What is the default POST success status?](topics/06-nest.md#636-controllers--what-is-the-default-post-success-status)
  کد موفقیت پیش‌فرض POST در NestJS چیست؟
- [637. Controllers — What changes with plain Res injection?](topics/06-nest.md#637-controllers--what-changes-with-plain-res-injection)
  تزریق Res بدون گزینه passthrough چه تغییری ایجاد می‌کند؟
- [638. Controllers — Why use passthrough on Res?](topics/06-nest.md#638-controllers--why-use-passthrough-on-res)
  گزینه passthrough در Res چه کاربردی دارد؟
- [639. Controllers — Why return StreamableFile?](topics/06-nest.md#639-controllers--why-return-streamablefile)
  چرا از StreamableFile استفاده کنیم؟
- [640. Bootstrap hooks — When does onModuleInit run?](topics/06-nest.md#640-bootstrap-hooks--when-does-onmoduleinit-run)
  onModuleInit چه زمانی اجرا می‌شود؟
- [641. Bootstrap hooks — When does onApplicationBootstrap run?](topics/06-nest.md#641-bootstrap-hooks--when-does-onapplicationbootstrap-run)
  onApplicationBootstrap چه زمانی اجرا می‌شود؟
- [642. Bootstrap hooks — Can async hooks delay startup?](topics/06-nest.md#642-bootstrap-hooks--can-async-hooks-delay-startup)
  آیا Hook ناهم‌زمان می‌تواند راه‌اندازی برنامه را به تأخیر بیندازد؟
- [643. Bootstrap hooks — Do request-scoped providers receive app lifecycle hooks?](topics/06-nest.md#643-bootstrap-hooks--do-request-scoped-providers-receive-app-lifecycle-hooks)
  آیا Provider با Request Scope در Hookهای چرخه عمر برنامه شرکت می‌کند؟
- [644. Bootstrap hooks — What is the shutdown hook order?](topics/06-nest.md#644-bootstrap-hooks--what-is-the-shutdown-hook-order)
  ترتیب اجرای Shutdown Hookها در NestJS چیست؟

### NestJS with TypeORM (5)

**Keywords** TypeORM · InjectRepository · forFeature · DataSource · repository · تایپ اورم

- [645. Nest and TypeORM — Where is an entity repository registered?](topics/06-nest.md#645-nest-and-typeorm--where-is-an-entity-repository-registered)
  Repository یک Entity را کجا ثبت می‌کنیم؟
- [646. Nest and TypeORM — How do you inject a named repository?](topics/06-nest.md#646-nest-and-typeorm--how-do-you-inject-a-named-repository)
  چطور Repository متعلق به DataSource نام‌گذاری‌شده را تزریق کنیم؟
- [647. Nest and TypeORM — How do you mock the repository?](topics/06-nest.md#647-nest-and-typeorm--how-do-you-mock-the-repository)
  چطور Repository را در تست Mock کنیم؟
- [648. Nest and TypeORM — What does autoLoadEntities include?](topics/06-nest.md#648-nest-and-typeorm--what-does-autoloadentities-include)
  گزینه autoLoadEntities چه Entityهایی را اضافه می‌کند؟
- [649. Nest and TypeORM — Why separate CLI and Nest bootstrap concerns?](topics/06-nest.md#649-nest-and-typeorm--why-separate-cli-and-nest-bootstrap-concerns)
  چرا کار CLI مربوط به Migration را از Bootstrap نست جدا می‌کنیم؟

### Microservices and WebSocket gateways (11)

**Keywords** microservices · MessagePattern · EventPattern · ClientProxy · SubscribeMessage · WebSocketGateway · سوکت · میکروسرویس

- [086. How do send and emit differ in NestJS microservices?](topics/06-nest.md#086-how-do-send-and-emit-differ-in-nestjs-microservices) ★
  تفاوت send و emit در میکروسرویس Nest چیست؟
- [650. Nest messaging — Where should MessagePattern live?](topics/06-nest.md#650-nest-messaging--where-should-messagepattern-live)
  @MessagePattern باید در کدام کلاس قرار بگیرد؟
- [651. Nest messaging — How do you return an RPC error?](topics/06-nest.md#651-nest-messaging--how-do-you-return-an-rpc-error)
  چطور خطای RPC را در Microservice نست برگردانیم؟
- [652. Nest messaging — How do you await one ClientProxy response?](topics/06-nest.md#652-nest-messaging--how-do-you-await-one-clientproxy-response)
  چطور منتظر یک پاسخ ClientProxy بمانیم؟
- [653. Nest messaging — Do hybrid services inherit global pipes automatically?](topics/06-nest.md#653-nest-messaging--do-hybrid-services-inherit-global-pipes-automatically)
  آیا Microservice ترکیبی Global Pipeهای برنامه HTTP را خودکار به ارث می‌برد؟
- [654. Nest messaging — What does a transport adapter abstract?](topics/06-nest.md#654-nest-messaging--what-does-a-transport-adapter-abstract)
  Transport Adapter در NestJS چه چیزی را انتزاع می‌کند؟
- [655. Nest WebSocket gateways — How is a gateway discovered?](topics/06-nest.md#655-nest-websocket-gateways--how-is-a-gateway-discovered)
  NestJS چطور WebSocket Gateway را پیدا می‌کند؟
- [656. Nest WebSocket gateways — How do you subscribe to an event?](topics/06-nest.md#656-nest-websocket-gateways--how-do-you-subscribe-to-an-event)
  چطور روی یک Event سوکت Subscribe کنیم؟
- [657. Nest WebSocket gateways — Where do you inspect the client?](topics/06-nest.md#657-nest-websocket-gateways--where-do-you-inspect-the-client)
  در Gateway چطور به Client وصل‌شده دسترسی بگیریم؟
- [658. Nest WebSocket gateways — Why authorize each room join?](topics/06-nest.md#658-nest-websocket-gateways--why-authorize-each-room-join)
  چرا مجوز هر درخواست عضویت در Room را جدا بررسی کنیم؟
- [659. Nest WebSocket gateways — What should handleDisconnect release?](topics/06-nest.md#659-nest-websocket-gateways--what-should-handledisconnect-release)
  در handleDisconnect چه منابعی را آزاد کنیم؟

### Queues and scheduled jobs (5)

**Keywords** queue · worker · Cron · background job · event emitter · صف · تسک زمان بندی

- [660. Nest background work — When is an in-process event sufficient?](topics/06-nest.md#660-nest-background-work--when-is-an-in-process-event-sufficient)
  چه زمانی رویداد داخل یک پردازش برای کار پس‌زمینه کافی است؟
- [661. Nest background work — Why use a durable job queue?](topics/06-nest.md#661-nest-background-work--why-use-a-durable-job-queue)
  چرا برای کار پس‌زمینه از صف ماندگار استفاده می‌کنیم؟
- [662. Nest background work — What should the job payload contain?](topics/06-nest.md#662-nest-background-work--what-should-the-job-payload-contain)
  Payload یک Job چه اطلاعاتی داشته باشد؟
- [663. Nest background work — Why can Cron run multiple times?](topics/06-nest.md#663-nest-background-work--why-can-cron-run-multiple-times)
  چرا Cron در NestJS ممکن است چند بار اجرا شود؟
- [664. Nest background work — How do you test a worker without Redis?](topics/06-nest.md#664-nest-background-work--how-do-you-test-a-worker-without-redis)
  چطور Worker را بدون Redis تست کنیم؟

### Circular dependencies and refactoring (9)

**Keywords** circular dependency · circular dependecy · forwardRef · ModuleRef · barrel file · refactoring · provider cycle · module cycle · وابستگی حلقوی · وابستگی دوری

- [1651. What is a Circular Dependency in NestJS?](topics/06-nest.md#1651-what-is-a-circular-dependency-in-nestjs)
  Circular Dependency در NestJS چیست؟
- [1652. How do circular provider dependencies differ from circular module imports?](topics/06-nest.md#1652-how-do-circular-provider-dependencies-differ-from-circular-module-imports)
  تفاوت Circular Dependency بین Providerها با Circular Import بین Moduleها چیست؟
- [1653. What does forwardRef() do in NestJS?](topics/06-nest.md#1653-what-does-forwardref-do-in-nestjs)
  متد forwardRef در NestJS چه کاری انجام می‌دهد؟
- [1654. How do you resolve a circular dependency between NestJS providers?](topics/06-nest.md#1654-how-do-you-resolve-a-circular-dependency-between-nestjs-providers)
  چطور Circular Dependency دو Provider را در NestJS مدیریت کنیم؟
- [1655. How do you resolve circular imports between NestJS modules?](topics/06-nest.md#1655-how-do-you-resolve-circular-imports-between-nestjs-modules)
  چطور Circular Import بین دو Module را در NestJS رفع کنیم؟
- [1656. How can ModuleRef help with circular dependencies?](topics/06-nest.md#1656-how-can-moduleref-help-with-circular-dependencies)
  ModuleRef چه کمکی به Circular Dependency در NestJS می‌کند؟
- [1657. Why can barrel files cause circular dependencies in NestJS?](topics/06-nest.md#1657-why-can-barrel-files-cause-circular-dependencies-in-nestjs)
  چرا Barrel File مثل index.ts می‌تواند Circular Dependency ایجاد کند؟
- [1658. How would you remove a circular dependency without forwardRef?](topics/06-nest.md#1658-how-would-you-remove-a-circular-dependency-without-forwardref)
  چطور Circular Dependency را بدون استفاده از forwardRef از معماری حذف کنیم؟
- [2022. How do you refactor boundaries in a large NestJS monorepo with an oversized CommonModule?](topics/06-nest.md#2022-how-do-you-refactor-boundaries-in-a-large-nestjs-monorepo-with-an-oversized-commonmodule)
  یک Monorepo دارای ۴۰ Module نست و CommonModule بسیار بزرگ است. مرزها را چطور اصلاح می‌کنی؟

### DI, scopes and execution context (8)

**Keywords** IoC · DIP · DI · Dependency Injection · Dependency Inversion · Inject · Injection Token · useExisting · useClass · metadata · ExecutionContext · ArgumentsHost · Scope.REQUEST

- [1659. How do IoC and Dependency Injection differ in NestJS?](topics/06-nest.md#1659-how-do-ioc-and-dependency-injection-differ-in-nestjs)
  تفاوت IoC و Dependency Injection در NestJS چیست؟
- [1660. How would you apply Dependency Inversion in a NestJS module?](topics/06-nest.md#1660-how-would-you-apply-dependency-inversion-in-a-nestjs-module)
  چطور Dependency Inversion را در Module نست رعایت کنیم؟
- [1661. What does @Inject() do and when do you need it in NestJS?](topics/06-nest.md#1661-what-does-inject-do-and-when-do-you-need-it-in-nestjs)
  دکوراتور @Inject در NestJS چه کاری انجام می‌دهد و چه زمانی لازم است؟
- [1662. What is the difference between useExisting and useClass in a singleton provider?](topics/06-nest.md#1662-what-is-the-difference-between-useexisting-and-useclass-in-a-singleton-provider)
  فرق useExisting و useClass در تعریف Singleton Provider چیست؟
- [1663. How does NestJS discover constructor dependencies at runtime?](topics/06-nest.md#1663-how-does-nestjs-discover-constructor-dependencies-at-runtime)
  NestJS چطور Dependencyهای Constructor را در Runtime تشخیص می‌دهد؟
- [1664. How do ExecutionContext and ArgumentsHost differ in NestJS?](topics/06-nest.md#1664-how-do-executioncontext-and-argumentshost-differ-in-nestjs)
  تفاوت Execution Context و ArgumentsHost در NestJS چیست؟
- [1665. What happens when a singleton provider depends on a request-scoped provider?](topics/06-nest.md#1665-what-happens-when-a-singleton-provider-depends-on-a-request-scoped-provider)
  اگر Singleton Provider به Request-Scoped Provider وابسته باشد چه می‌شود؟
- [2024. Should all NestJS teams use exactly the same Clean Architecture layers?](topics/06-nest.md#2024-should-all-nestjs-teams-use-exactly-the-same-clean-architecture-layers)
  آیا بهتر است تمام تیم‌ها به یک ساختار دقیق Clean Architecture در NestJS ملزم شوند؟

### NestJS interview scenarios and concepts (15)

**Keywords** performance · scalability · transactions · custom decorator · exception handling · module architecture · imports · providers · exports · EventEmitter · createParamDecorator · scope · middleware · guard · interceptor

- [1746. How would you diagnose rising latency and RAM in a high-traffic NestJS API?](topics/06-nest.md#1746-how-would-you-diagnose-rising-latency-and-ram-in-a-high-traffic-nestjs-api)
  در شرایط پرترافیک با افزایش Response Time و RAM در NestJS چطور عیب‌یابی و Scaling می‌کنید؟
- [1747. How do NestJS microservices communicate through RabbitMQ and Kafka?](topics/06-nest.md#1747-how-do-nestjs-microservices-communicate-through-rabbitmq-and-kafka)
  در NestJS ارتباط Microservice با RabbitMQ یا Kafka چطور انجام می‌شود و Request-Response با Event-based چه تفاوتی دارد؟
- [1748. How do you coordinate multiple repositories in one TypeORM transaction in NestJS?](topics/06-nest.md#1748-how-do-you-coordinate-multiple-repositories-in-one-typeorm-transaction-in-nestjs)
  در NestJS چگونه چند Repository را در یک TypeORM Transaction اجرا می‌کنید؟
- [1749. How do Custom Decorators work in NestJS?](topics/06-nest.md#1749-how-do-custom-decorators-work-in-nestjs)
  Custom Decorator در NestJS چیست و تفاوت Class، Method و Parameter Decorator چیست؟
- [1750. How do you design consistent exception handling in NestJS?](topics/06-nest.md#1750-how-do-you-design-consistent-exception-handling-in-nestjs)
  چطور Exception Handling استاندارد در همه سرویس‌های NestJS طراحی می‌کنید؟
- [1751. How do you design module boundaries for Users, Payments and Orders?](topics/06-nest.md#1751-how-do-you-design-module-boundaries-for-users-payments-and-orders)
  در پروژه بزرگ User، Payment و Order چگونه Module Architecture طراحی می‌کنید؟
- [1752. What does imports do in a NestJS module?](topics/06-nest.md#1752-what-does-imports-do-in-a-nestjs-module)
  پراپرتی imports در @Module چه کاری انجام می‌دهد؟
- [1753. What does providers do in a NestJS module?](topics/06-nest.md#1753-what-does-providers-do-in-a-nestjs-module)
  پراپرتی providers در @Module چیست؟
- [1754. What does exports do in a NestJS module?](topics/06-nest.md#1754-what-does-exports-do-in-a-nestjs-module)
  پراپرتی exports در @Module چه کاری انجام می‌دهد؟
- [1755. What is EventEmitter in NestJS and when should you use it?](topics/06-nest.md#1755-what-is-eventemitter-in-nestjs-and-when-should-you-use-it)
  EventEmitter در NestJS چیست و چه زمانی استفاده می‌شود؟
- [1756. What is createParamDecorator in NestJS?](topics/06-nest.md#1756-what-is-createparamdecorator-in-nestjs)
  createParamDecorator در NestJS چیست و چطور از آن استفاده می‌کنید؟
- [1757. What is a Provider and how does it differ from a Service and Module?](topics/06-nest.md#1757-what-is-a-provider-and-how-does-it-differ-from-a-service-and-module)
  تفاوت Provider، Service و Module در NestJS چیست؟
- [1758. How do DEFAULT, REQUEST and TRANSIENT provider scopes differ?](topics/06-nest.md#1758-how-do-default-request-and-transient-provider-scopes-differ)
  تفاوت DEFAULT، REQUEST و TRANSIENT Scope در NestJS و اثر Request Scope بر Performance چیست؟
- [1759. When should you use Middleware, Guard and Interceptor?](topics/06-nest.md#1759-when-should-you-use-middleware-guard-and-interceptor)
  برای Authentication، Authorization، Logging و Transform Response در NestJS چه زمانی Middleware، Guard یا Interceptor انتخاب می‌کنید؟
- [2023. How do you standardize NestJS bootstrap and observability across services?](topics/06-nest.md#2023-how-do-you-standardize-nestjs-bootstrap-and-observability-across-services)
  چطور استاندارد مشترک راه‌اندازی و پایش NestJS برای تمام سرویس‌ها تعریف می‌کنی؟

### Tech Lead database and data access (3)

**Keywords** QueryRunner · transaction · N+1 · DataLoader · EXPLAIN · composite index · cursor pagination · TypeORM

- [1956. How do you use QueryRunner for manual transaction control in NestJS and TypeORM?](topics/06-nest.md#1956-how-do-you-use-queryrunner-for-manual-transaction-control-in-nestjs-and-typeorm)
  در NestJS و TypeORM برای کنترل دستی Commit، Rollback و Connection یک Transaction چگونه از QueryRunner استفاده می‌کنید؟
- [1957. How do you diagnose and eliminate N+1 queries in a NestJS API?](topics/06-nest.md#1957-how-do-you-diagnose-and-eliminate-n1-queries-in-a-nestjs-api)
  مشکل N+1 Query در NestJS و TypeORM چیست و چگونه آن را تشخیص می‌دهید و برطرف می‌کنید؟
- [1965. How would you optimize a slow tenant document list endpoint in NestJS?](topics/06-nest.md#1965-how-would-you-optimize-a-slow-tenant-document-list-endpoint-in-nestjs)
  Endpoint لیست اسناد در NestJS با دیتابیس بزرگ کند شده. چطور Query، Index، Pagination و Serialization را بهینه می‌کنید؟

### Tech Lead modular architecture and messaging (3)

**Keywords** modular monolith · microservices · RabbitMQ · EventEmitter · publisher confirm · ACK · idempotent consumer · inbox · outbox

- [1959. How would you choose a modular monolith for a small NestJS product with coupled domains?](topics/06-nest.md#1959-how-would-you-choose-a-modular-monolith-for-a-small-nestjs-product-with-coupled-domains)
  برای محصول NestJS با تیم کوچک و Domainهای وابسته، Modular Monolith یا Microservices را چطور انتخاب می‌کنید؟
- [1960. How would you implement reliable asynchronous communication using NestJS and RabbitMQ?](topics/06-nest.md#1960-how-would-you-implement-reliable-asynchronous-communication-using-nestjs-and-rabbitmq)
  برای ارتباط قابل‌اطمینان بین دو سرویس NestJS چرا از RabbitMQ استفاده می‌کنید و تفاوت آن با EventEmitter چیست؟
- [1964. How would you implement an idempotent RabbitMQ consumer after a database commit in NestJS?](topics/06-nest.md#1964-how-would-you-implement-an-idempotent-rabbitmq-consumer-after-a-database-commit-in-nestjs)
  در NestJS RabbitMQ اگر Consumer بعد از Commit و قبل از ACK متوقف شود، چگونه جلوی اجرای تکراری عملیات را می‌گیرید؟

### Tech Lead diagnostics, security and configuration (6)

**Keywords** memory leak · event listener · JWT · authentication · authorization · timeout · Pod memory · observability · OpenTelemetry · tenant isolation · RLS · ConfigModule · ConfigService · secrets

- [1958. How can Event Listener registration cause a memory leak in a long-lived NestJS service?](topics/06-nest.md#1958-how-can-event-listener-registration-cause-a-memory-leak-in-a-long-lived-nestjs-service)
  چطور ثبت مکرر Event Listener در یک سرویس طولانی‌عمر NestJS باعث Memory Leak می‌شود و چطور آن را رفع می‌کنید؟
- [1961. How would you design JWT authentication and authorization in a NestJS API?](topics/06-nest.md#1961-how-would-you-design-jwt-authentication-and-authorization-in-a-nestjs-api)
  در NestJS امضای JWT چه چیزی را تضمین می‌کند، Payload رمزنگاری شده است و Refresh Token و Authorization چگونه مدیریت می‌شوند؟
- [1962. How would you investigate intermittent API timeouts with growing Pod memory and low CPU?](topics/06-nest.md#1962-how-would-you-investigate-intermittent-api-timeouts-with-growing-pod-memory-and-low-cpu)
  در Production یک NestJS API گاهی Timeout می‌دهد، CPU پایین است اما Memory Pod به‌مرور رشد می‌کند. چگونه Root Cause را پیدا می‌کنید؟
- [1963. How would you implement observability for NestJS microservices in production?](topics/06-nest.md#1963-how-would-you-implement-observability-for-nestjs-microservices-in-production)
  برای Observability سامانه Microservice با NestJS در Production چه Logging، Metrics و Distributed Tracing طراحی می‌کنید؟
- [1966. How do you prevent cross-tenant data leakage in a NestJS multi-tenant application?](topics/06-nest.md#1966-how-do-you-prevent-cross-tenant-data-leakage-in-a-nestjs-multi-tenant-application)
  در یک سامانه Multi-tenant با NestJS چطور Tenant Isolation را در دیتابیس، Cache و Jobها تضمین می‌کنید؟
- [1967. How do you manage configuration and secrets in a production NestJS project?](topics/06-nest.md#1967-how-do-you-manage-configuration-and-secrets-in-a-production-nestjs-project)
  در پروژه NestJS چگونه Database URL، JWT Secret، Timeout و تنظیمات Environment را مدیریت می‌کنید؟

## JavaScript and Node.js

### JavaScript scope and closures (12)

**Keywords** scope · closure · this · var · let · const · hoisting · TDZ · call · apply · bind · کلوژر · اسکوپ

- [093. How can a closure retain memory?](topics/07-javascript.md#093-how-can-a-closure-retain-memory) ★
  Closure چیست و چه ربطی به حافظه دارد؟
- [094. How does this differ in arrow functions and regular functions?](topics/07-javascript.md#094-how-does-this-differ-in-arrow-functions-and-regular-functions) ★
  تفاوت this در تابع معمولی و arrow چیست؟
- [665. JavaScript scope — Why does var often print the final counter?](topics/07-javascript.md#665-javascript-scope--why-does-var-often-print-the-final-counter)
  چرا var در حلقه و Callbackها معمولاً مقدار نهایی شمارنده را چاپ می‌کند؟
- [666. JavaScript scope — How does let change a loop capture?](topics/07-javascript.md#666-javascript-scope--how-does-let-change-a-loop-capture)
  let چطور مقدار هر دور حلقه را در Closure جدا نگه می‌دارد؟
- [667. JavaScript scope — What is the temporal dead zone?](topics/07-javascript.md#667-javascript-scope--what-is-the-temporal-dead-zone)
  Temporal Dead Zone چیست؟
- [668. JavaScript scope — Can const objects change?](topics/07-javascript.md#668-javascript-scope--can-const-objects-change)
  آیا ویژگی‌های شیء تعریف‌شده با const قابل تغییر هستند؟
- [669. JavaScript scope — What is lexical shadowing?](topics/07-javascript.md#669-javascript-scope--what-is-lexical-shadowing)
  Lexical Shadowing چیست؟
- [670. JavaScript scope — What is hoisted for var?](topics/07-javascript.md#670-javascript-scope--what-is-hoisted-for-var)
  در var چه چیزی Hoist می‌شود؟
- [1667. What is a Closure and how can it cause a memory leak?](topics/07-javascript.md#1667-what-is-a-closure-and-how-can-it-cause-a-memory-leak)
  Closure چیست و چطور می‌تواند باعث Memory Leak شود؟
- [1670. What are the differences between var, let and const, and what is TDZ?](topics/07-javascript.md#1670-what-are-the-differences-between-var-let-and-const-and-what-is-tdz)
  تفاوت var، let و const چیست و Temporal Dead Zone یا TDZ چه مفهومی دارد؟
- [1671. How is this determined in JavaScript and how do Arrow Functions differ?](topics/07-javascript.md#1671-how-is-this-determined-in-javascript-and-how-do-arrow-functions-differ)
  مقدار this در JavaScript چگونه تعیین می‌شود و Arrow Function چه تفاوتی دارد؟
- [1680. What are the differences between call, apply and bind?](topics/07-javascript.md#1680-what-are-the-differences-between-call-apply-and-bind)
  تفاوت call، apply و bind در JavaScript چیست؟

### Equality, objects and prototypes (24)

**Keywords** prototype · Object.is · strict equality · shallow copy · deep copy · structuredClone · descriptor · Symbol · Immutability · کپی · پروتوتایپ

- [095. How do shallow and deep copies differ?](topics/07-javascript.md#095-how-do-shallow-and-deep-copies-differ) ★
  فرق کپی سطحی و عمیق چیست؟
- [671. Equality and coercion — Why prefer strict equality?](topics/07-javascript.md#671-equality-and-coercion--why-prefer-strict-equality)
  چرا از عملگر مقایسه دقیق === استفاده کنیم؟
- [672. Equality and coercion — When does nullish coalescing beat logical OR?](topics/07-javascript.md#672-equality-and-coercion--when-does-nullish-coalescing-beat-logical-or)
  چه زمانی عملگر ?? بهتر از OR است؟
- [673. Equality and coercion — What does optional chaining guard?](topics/07-javascript.md#673-equality-and-coercion--what-does-optional-chaining-guard)
  Optional Chaining جلوی چه خطایی را می‌گیرد؟
- [674. Equality and coercion — Why use Number.isNaN?](topics/07-javascript.md#674-equality-and-coercion--why-use-numberisnan)
  چرا از Number.isNaN استفاده می‌کنیم؟
- [675. Equality and coercion — How does Object.is differ from strict equality?](topics/07-javascript.md#675-equality-and-coercion--how-does-objectis-differ-from-strict-equality)
  تفاوت Object.is و === چیست؟
- [676. Prototypes — How is a missing property resolved?](topics/07-javascript.md#676-prototypes--how-is-a-missing-property-resolved)
  وقتی پراپرتی در خود شیء نیست، چطور پیدا می‌شود؟
- [677. Prototypes — What does Object.hasOwn check?](topics/07-javascript.md#677-prototypes--what-does-objecthasown-check)
  Object.hasOwn چه چیزی را بررسی می‌کند؟
- [678. Prototypes — How does the in operator differ?](topics/07-javascript.md#678-prototypes--how-does-the-in-operator-differ)
  تفاوت عملگر in با Object.hasOwn چیست؟
- [679. Prototypes — Where do class instance methods live?](topics/07-javascript.md#679-prototypes--where-do-class-instance-methods-live)
  متدهای نمونه یک Class کجا قرار دارند؟
- [680. Prototypes — What does Object.create(null) provide?](topics/07-javascript.md#680-prototypes--what-does-objectcreatenull-provide)
  Object.create(null) چه چیزی ایجاد می‌کند؟
- [681. Property descriptors — What does enumerable control?](topics/07-javascript.md#681-property-descriptors--what-does-enumerable-control)
  پراپرتی enumerable چه چیزی را کنترل می‌کند؟
- [682. Property descriptors — What does writable control?](topics/07-javascript.md#682-property-descriptors--what-does-writable-control)
  پراپرتی writable چه کاری انجام می‌دهد؟
- [683. Property descriptors — What does configurable control?](topics/07-javascript.md#683-property-descriptors--what-does-configurable-control)
  پراپرتی configurable چه چیزی را کنترل می‌کند؟
- [684. Property descriptors — How does seal differ from freeze?](topics/07-javascript.md#684-property-descriptors--how-does-seal-differ-from-freeze)
  تفاوت Object.seal و Object.freeze چیست؟
- [685. Property descriptors — Is Object.freeze recursive?](topics/07-javascript.md#685-property-descriptors--is-objectfreeze-recursive)
  آیا Object.freeze تودرتو عمل می‌کند؟
- [1669. What is the difference between Shallow Copy and Deep Copy?](topics/07-javascript.md#1669-what-is-the-difference-between-shallow-copy-and-deep-copy)
  تفاوت Shallow Copy و Deep Copy چیست؟
- [1672. What is the Prototype Chain in JavaScript?](topics/07-javascript.md#1672-what-is-the-prototype-chain-in-javascript)
  Prototype Chain در JavaScript چیست؟
- [1676. What is the difference between == and === in JavaScript?](topics/07-javascript.md#1676-what-is-the-difference-between--and--in-javascript)
  تفاوت == و === در JavaScript چیست؟
- [1677. How do null, undefined and NaN differ?](topics/07-javascript.md#1677-how-do-null-undefined-and-nan-differ)
  تفاوت null، undefined و NaN چیست؟
- [1683. What is the difference between Object.freeze and Object.seal?](topics/07-javascript.md#1683-what-is-the-difference-between-objectfreeze-and-objectseal)
  تفاوت Object.freeze و Object.seal چیست؟
- [1684. What is a Symbol and how does it differ from a String property key?](topics/07-javascript.md#1684-what-is-a-symbol-and-how-does-it-differ-from-a-string-property-key)
  Symbol چیست و چه تفاوتی با String به‌عنوان Object Key دارد؟
- [1685. What is Immutability and why is it useful in backend applications?](topics/07-javascript.md#1685-what-is-immutability-and-why-is-it-useful-in-backend-applications)
  Immutability چیست و چرا در پروژه‌های Backend اهمیت دارد؟
- [1686. How does Object.create differ from the new operator?](topics/07-javascript.md#1686-how-does-objectcreate-differ-from-the-new-operator)
  تفاوت Object.create و استفاده از new چیست؟

### Proxy and collections (12)

**Keywords** Proxy · Reflect · trap · Map · Set · WeakMap · WeakSet · پروکسی · پراکسی · مپ

- [088. How do JavaScript Proxy and Reflect work?](topics/07-javascript.md#088-how-do-javascript-proxy-and-reflect-work-) ★
  Proxy در JavaScript چیست و Reflect چه کمکی می‌کند؟
- [686. Proxy traps — What does the get trap receive?](topics/07-javascript.md#686-proxy-traps--what-does-the-get-trap-receive)
  Trap مربوط به get در Proxy چه آرگومان‌هایی دارد؟
- [687. Proxy traps — Why forward receiver through Reflect.get?](topics/07-javascript.md#687-proxy-traps--why-forward-receiver-through-reflectget)
  چرا receiver را به Reflect.get می‌دهیم؟
- [688. Proxy traps — What does ownKeys intercept?](topics/07-javascript.md#688-proxy-traps--what-does-ownkeys-intercept)
  Trap مربوط به ownKeys چه عملیاتی را کنترل می‌کند؟
- [689. Proxy traps — How do you disable a temporary proxy?](topics/07-javascript.md#689-proxy-traps--how-do-you-disable-a-temporary-proxy)
  چطور یک Proxy موقت را غیرفعال کنیم؟
- [690. Collections — Map or plain object?](topics/07-javascript.md#690-collections--map-or-plain-object)
  چه زمانی از Map و چه زمانی از Object ساده استفاده کنیم؟
- [691. Collections — How does Set deduplicate objects?](topics/07-javascript.md#691-collections--how-does-set-deduplicate-objects)
  Set چطور اشیای تکراری را تشخیص می‌دهد؟
- [692. Collections — Why use WeakMap for metadata?](topics/07-javascript.md#692-collections--why-use-weakmap-for-metadata)
  چرا برای Metadata اشیا از WeakMap استفاده می‌کنیم؟
- [693. Collections — Why is WeakMap not enumerable?](topics/07-javascript.md#693-collections--why-is-weakmap-not-enumerable)
  چرا WeakMap قابل پیمایش نیست؟
- [694. Collections — Can WeakMap replace an LRU cache?](topics/07-javascript.md#694-collections--can-weakmap-replace-an-lru-cache)
  آیا WeakMap می‌تواند جای کش LRU را بگیرد؟
- [1678. What are the differences between Map and WeakMap?](topics/07-javascript.md#1678-what-are-the-differences-between-map-and-weakmap)
  تفاوت Map و WeakMap چیست؟
- [1679. What is the difference between Set and Array?](topics/07-javascript.md#1679-what-is-the-difference-between-set-and-array)
  تفاوت Set و Array چیست؟

### Array methods and functions (14)

**Keywords** array · map · filter · reduce · find · forEach · for...in · for...of · debounce · throttle · memoization · currying · آرایه · توابع

- [695. Array methods — map or forEach?](topics/07-javascript.md#695-array-methods--map-or-foreach)
  تفاوت map و forEach چیست؟
- [696. Array methods — find or filter?](topics/07-javascript.md#696-array-methods--find-or-filter)
  تفاوت find و filter چیست؟
- [697. Array methods — Why pass a reduce initial value?](topics/07-javascript.md#697-array-methods--why-pass-a-reduce-initial-value)
  چرا به reduce مقدار اولیه بدهیم؟
- [698. Array methods — slice or splice?](topics/07-javascript.md#698-array-methods--slice-or-splice)
  تفاوت slice و splice چیست؟
- [699. Array methods — Why can map with parseInt fail?](topics/07-javascript.md#699-array-methods--why-can-map-with-parseint-fail)
  چرا استفاده از parseInt به‌عنوان Callback متد map ممکن است جواب غلط بدهد؟
- [749. Functional utilities — Debounce or throttle?](topics/07-javascript.md#749-functional-utilities--debounce-or-throttle)
  تفاوت Debounce و Throttle چیست؟
- [750. Functional utilities — When does memoization work?](topics/07-javascript.md#750-functional-utilities--when-does-memoization-work)
  Memoization چه زمانی مناسب است؟
- [751. Functional utilities — What is currying?](topics/07-javascript.md#751-functional-utilities--what-is-currying)
  Currying چیست؟
- [752. Functional utilities — Why prefer a pure transformation?](topics/07-javascript.md#752-functional-utilities--why-prefer-a-pure-transformation)
  چرا برای تبدیل داده تابع Pure را ترجیح می‌دهیم؟
- [753. Functional utilities — How do you avoid stale closure state?](topics/07-javascript.md#753-functional-utilities--how-do-you-avoid-stale-closure-state)
  چطور از وضعیت قدیمی داخل Closure جلوگیری کنیم؟
- [1682. How do forEach, map and filter differ?](topics/07-javascript.md#1682-how-do-foreach-map-and-filter-differ)
  تفاوت forEach، map و filter چیست؟
- [1687. What is the difference between for...in and for...of?](topics/07-javascript.md#1687-what-is-the-difference-between-forin-and-forof)
  تفاوت for...in و for...of چیست؟
- [1688. What is the difference between Debounce and Throttle?](topics/07-javascript.md#1688-what-is-the-difference-between-debounce-and-throttle)
  تفاوت Debounce و Throttle چیست؟
- [1689. What is Currying in JavaScript?](topics/07-javascript.md#1689-what-is-currying-in-javascript)
  Currying چیست و چه کاربردی دارد؟

### Promises, async and event loop (33)

**Keywords** Promise · async · await · event loop · nextTick · setImmediate · microtask · concurrency · AbortSignal · async iterator · generator · پرامیس · ایونت لوپ · همزمانی

- [091. In what order do synchronous code, promises and timers run?](topics/07-javascript.md#091-in-what-order-do-synchronous-code-promises-and-timers-run) ★
  ترتیب Promise و setTimeout و کد هم‌زمان چیست؟
- [092. How do Promise.all, allSettled, race and any differ?](topics/07-javascript.md#092-how-do-promiseall-allsettled-race-and-any-differ) ★
  فرق Promise.all و allSettled و race و any چیست؟
- [098. Why does forEach fail to wait for async callbacks?](topics/07-javascript.md#098-why-does-foreach-fail-to-wait-for-async-callbacks) ★
  چرا await داخل forEach منتظر اتمام همه نمی‌ماند؟
- [700. Promise chaining — Why return a promise inside then?](topics/07-javascript.md#700-promise-chaining--why-return-a-promise-inside-then)
  چرا داخل then باید Promise را return کنیم؟
- [701. Promise chaining — What happens when catch returns a value?](topics/07-javascript.md#701-promise-chaining--what-happens-when-catch-returns-a-value)
  اگر catch یک مقدار برگرداند چه می‌شود؟
- [702. Promise chaining — Can finally change the outcome?](topics/07-javascript.md#702-promise-chaining--can-finally-change-the-outcome)
  آیا finally می‌تواند نتیجه Promise را عوض کند؟
- [703. Promise chaining — When does the Promise executor run?](topics/07-javascript.md#703-promise-chaining--when-does-the-promise-executor-run)
  Executor یک Promise چه زمانی اجرا می‌شود؟
- [704. Promise chaining — Does Promise.race cancel the loser?](topics/07-javascript.md#704-promise-chaining--does-promiserace-cancel-the-loser)
  آیا Promise.race عملیات بازنده را لغو می‌کند؟
- [705. Node event loop — Why can a zero-delay timer be late?](topics/07-javascript.md#705-node-event-loop--why-can-a-zero-delay-timer-be-late)
  چرا Timer با تأخیر صفر ممکن است دیر اجرا شود؟
- [706. Node event loop — When is setImmediate useful?](topics/07-javascript.md#706-node-event-loop--when-is-setimmediate-useful)
  چه زمانی setImmediate مفید است؟
- [707. Node event loop — How can nextTick starve I/O?](topics/07-javascript.md#707-node-event-loop--how-can-nexttick-starve-io)
  چطور process.nextTick می‌تواند I/O را عقب بیندازد؟
- [708. Node event loop — Does await pause the entire process?](topics/07-javascript.md#708-node-event-loop--does-await-pause-the-entire-process)
  آیا await تمام پردازش Node را متوقف می‌کند؟
- [709. Node event loop — Why split CPU work into chunks?](topics/07-javascript.md#709-node-event-loop--why-split-cpu-work-into-chunks)
  چرا محاسبات CPU را به قطعات کوچک تقسیم می‌کنیم؟
- [715. Async control — Why is Promise.all insufficient for throttling?](topics/07-javascript.md#715-async-control--why-is-promiseall-insufficient-for-throttling)
  چرا Promise.all برای Throttling کافی نیست؟
- [716. Async control — How do you implement bounded concurrency?](topics/07-javascript.md#716-async-control--how-do-you-implement-bounded-concurrency) ★
  چطور تعداد عملیات ناهم‌زمان را محدود کنیم؟
- [717. Async control — How do you preserve output order?](topics/07-javascript.md#717-async-control--how-do-you-preserve-output-order)
  چطور ترتیب نتیجه‌ها را در اجرای موازی حفظ کنیم؟
- [718. Async control — How does AbortSignal propagate cancellation?](topics/07-javascript.md#718-async-control--how-does-abortsignal-propagate-cancellation)
  AbortSignal چطور لغو عملیات را منتقل می‌کند؟
- [719. Async control — How do you avoid unhandled rejections?](topics/07-javascript.md#719-async-control--how-do-you-avoid-unhandled-rejections)
  چطور از Unhandled Rejection جلوگیری کنیم؟
- [720. Generators — What does yield do?](topics/07-javascript.md#720-generators--what-does-yield-do)
  yield در Generator چه کاری انجام می‌دهد؟
- [721. Generators — What is the iterator protocol?](topics/07-javascript.md#721-generators--what-is-the-iterator-protocol)
  Iterator Protocol چیست؟
- [722. Generators — What makes an object iterable?](topics/07-javascript.md#722-generators--what-makes-an-object-iterable)
  چه چیزی یک شیء را Iterable می‌کند؟
- [723. Generators — When is an async generator useful?](topics/07-javascript.md#723-generators--when-is-an-async-generator-useful)
  چه زمانی Async Generator مفید است؟
- [724. Generators — How do you consume an async iterable?](topics/07-javascript.md#724-generators--how-do-you-consume-an-async-iterable)
  چطور یک Async Iterable را پیمایش کنیم؟
- [1666. How does the Event Loop work in JavaScript?](topics/07-javascript.md#1666-how-does-the-event-loop-work-in-javascript)
  Event Loop در JavaScript چگونه کار می‌کند؟
- [1668. What are the differences between Promise.all, allSettled, race and any?](topics/07-javascript.md#1668-what-are-the-differences-between-promiseall-allsettled-race-and-any)
  تفاوت Promise.all، Promise.allSettled، Promise.race و Promise.any چیست؟
- [1673. How does async/await work with Promises?](topics/07-javascript.md#1673-how-does-asyncawait-work-with-promises)
  async/await چگونه کار می‌کند و چه تفاوتی با Promise دارد؟
- [1681. How do Synchronous and Asynchronous execution differ?](topics/07-javascript.md#1681-how-do-synchronous-and-asynchronous-execution-differ)
  تفاوت Synchronous و Asynchronous چیست؟
- [1691. What is a Generator Function and how does it work?](topics/07-javascript.md#1691-what-is-a-generator-function-and-how-does-it-work)
  Generator Function چیست و چگونه کار می‌کند؟
- [1693. Why is AbortController different from Promise.race when cancelling an operation?](topics/07-javascript.md#1693-why-is-abortcontroller-different-from-promiserace-when-cancelling-an-operation)
  چرا AbortController با Promise.race برای Cancel کردن یک عملیات تفاوت دارد؟
- [2021. How do you standardize asynchronous JavaScript across engineering teams?](topics/07-javascript.md#2021-how-do-you-standardize-asynchronous-javascript-across-engineering-teams)
  چطور استاندارد برنامه‌نویسی غیرهمگام در چند تیم JavaScript تعریف می‌کنی؟
- [2026. How should a Node.js platform handle unrecoverable process errors?](topics/07-javascript.md#2026-how-should-a-nodejs-platform-handle-unrecoverable-process-errors)
  در پلتفرم Node چه راهبردی برای مدیریت خطاهای غیرقابل بازیابی پیشنهاد می‌دهی؟
- [2043. What is the execution order of synchronous code, promises, queueMicrotask and timers?](topics/07-javascript.md#2043-what-is-the-execution-order-of-synchronous-code-promises-queuemicrotask-and-timers)
  کد زیر چه خروجی و چه ترتیب اجرایی دارد؟ تفاوت microtask و macrotask را با تحلیل دقیق توضیح دهید.
- [2044. How do you propagate cooperative cancellation through asynchronous child operations?](topics/07-javascript.md#2044-how-do-you-propagate-cooperative-cancellation-through-asynchronous-child-operations)
  چرا Promiseها cancellation بومی و عمومی ندارند؟ طراحی یک عملیات async قابل لغو با AbortController را توضیح دهید؛ اگر چند درخواست فرزند وجود داشته باشد، لغو و آزادسازی منابع را چگونه مدیریت می‌کنید؟

### Memory management (8)

**Keywords** memory leak · GC · garbage collection · heap snapshot · retaining path · RSS · WeakRef · نشت حافظه · مموری لیک · گاربج کالکشن

- [089. How do you detect and prevent memory leaks in Node.js?](topics/07-javascript.md#089-how-do-you-detect-and-prevent-memory-leaks-in-nodejs-) ★
  چطور Memory Leak در Node.js را تشخیص می‌دهید و جلو می‌گیرید؟
- [710. Memory management — What makes an object collectible?](topics/07-javascript.md#710-memory-management--what-makes-an-object-collectible) ★
  چه زمانی یک شیء برای Garbage Collection قابل جمع‌آوری است؟
- [711. Memory management — Do circular references always leak?](topics/07-javascript.md#711-memory-management--do-circular-references-always-leak)
  آیا ارجاع‌های حلقوی همیشه Memory Leak ایجاد می‌کنند؟
- [712. Memory management — Why does removing an anonymous listener fail?](topics/07-javascript.md#712-memory-management--why-does-removing-an-anonymous-listener-fail)
  چرا حذف Listener ناشناس ممکن است ناموفق باشد؟
- [713. Memory management — What is a retaining path?](topics/07-javascript.md#713-memory-management--what-is-a-retaining-path)
  Retaining Path در Heap Snapshot چیست؟
- [714. Memory management — How can buffers grow outside the heap?](topics/07-javascript.md#714-memory-management--how-can-buffers-grow-outside-the-heap)
  چطور Bufferها خارج از JS Heap رشد می‌کنند؟
- [1674. How does the Garbage Collector reclaim memory, and when does it retain objects?](topics/07-javascript.md#1674-how-does-the-garbage-collector-reclaim-memory-and-when-does-it-retain-objects)
  Garbage Collector چگونه حافظه را آزاد می‌کند و چه زمانی نمی‌تواند یک Object را حذف کند؟
- [1690. How does WeakRef differ from a normal Strong Reference?](topics/07-javascript.md#1690-how-does-weakref-differ-from-a-normal-strong-reference)
  تفاوت WeakRef و Reference معمولی چیست؟

### Modules and builds (4)

**Keywords** CommonJS · ESM · import · export · module · tsconfig · path alias · ماژول

- [744. Modules and builds — CommonJS or ESM?](topics/07-javascript.md#744-modules-and-builds--commonjs-or-esm)
  تفاوت CommonJS و ESM چیست؟
- [747. Modules and builds — Why avoid circular module imports?](topics/07-javascript.md#747-modules-and-builds--why-avoid-circular-module-imports)
  چرا از Circular Import دوری کنیم؟
- [1694. What are the differences between CommonJS and ES Modules in Node.js?](topics/07-javascript.md#1694-what-are-the-differences-between-commonjs-and-es-modules-in-nodejs)
  تفاوت CommonJS و ES Modules در Node.js چیست؟
- [2020. How do you publish a JavaScript library for both CommonJS and ESM consumers?](topics/07-javascript.md#2020-how-do-you-publish-a-javascript-library-for-both-commonjs-and-esm-consumers)
  چند تیم برای کتابخانهٔ عمومی JavaScript هم CommonJS و هم ESM می‌خواهند. راهبرد انتشار چیست؟

### Node.js runtime and event handling (4)

**Keywords** event delegation · event bubbling · EventEmitter · libuv · thread pool · worker threads · child process · non blocking I/O · IPC · همزمانی

- [1675. How can JavaScript handle concurrent I/O despite being single-threaded?](topics/07-javascript.md#1675-how-can-javascript-handle-concurrent-io-despite-being-single-threaded)
  با وجود Single-thread بودن JavaScript، چطور عملیات I/O هم‌زمان انجام می‌شوند؟
- [1692. What is Event Delegation and why is it useful?](topics/07-javascript.md#1692-what-is-event-delegation-and-why-is-it-useful)
  Event Delegation چیست و چه مزیتی دارد؟
- [1695. How do Worker Threads and Child Processes differ in Node.js?](topics/07-javascript.md#1695-how-do-worker-threads-and-child-processes-differ-in-nodejs)
  تفاوت Worker Threads و Child Processes در Node.js چیست؟
- [2062. How does Node.js differ from JavaScript running in a browser?](topics/07-javascript.md#2062-how-does-nodejs-differ-from-javascript-running-in-a-browser)
  Node.js چیست و چه تفاوتی با JavaScript مرورگر دارد؟

### JavaScript must-know runtime concepts (9)

**Keywords** call stack · heap · execution context · lexical environment · type coercion · performance · security · concurrency · EventEmitter

- [1760. What is the Call Stack in JavaScript?](topics/07-javascript.md#1760-what-is-the-call-stack-in-javascript)
  Call Stack در JavaScript چیست؟
- [1761. What is the Heap in JavaScript?](topics/07-javascript.md#1761-what-is-the-heap-in-javascript)
  Heap در JavaScript چیست و چه تفاوتی با Call Stack دارد؟
- [1762. What is an Execution Context in JavaScript?](topics/07-javascript.md#1762-what-is-an-execution-context-in-javascript)
  Execution Context در JavaScript چیست؟
- [1763. What is a Lexical Environment in JavaScript?](topics/07-javascript.md#1763-what-is-a-lexical-environment-in-javascript)
  Lexical Environment در JavaScript چیست؟
- [1764. What is Type Coercion in JavaScript?](topics/07-javascript.md#1764-what-is-type-coercion-in-javascript)
  Type Coercion در JavaScript چیست؟
- [1770. How do you analyze and improve JavaScript application performance?](topics/07-javascript.md#1770-how-do-you-analyze-and-improve-javascript-application-performance)
  چطور Performance یک اپلیکیشن JavaScript سمت Backend و Frontend را تحلیل می‌کنید؟
- [1771. How do you secure a JavaScript application against common risks?](topics/07-javascript.md#1771-how-do-you-secure-a-javascript-application-against-common-risks)
  ریسک‌های امنیتی رایج JavaScript و راهکارهای مقابله با XSS، CSRF، Prototype Pollution و Dependency Risk چیست؟
- [1772. How does Node.js concurrency work and how do you handle backpressure?](topics/07-javascript.md#1772-how-does-nodejs-concurrency-work-and-how-do-you-handle-backpressure)
  مدل Concurrency در Node.js و مدیریت Backpressure چگونه است؟
- [1833. What is Node.js EventEmitter and how do on, once, emit and off work?](topics/07-javascript.md#1833-what-is-nodejs-eventemitter-and-how-do-on-once-emit-and-off-work)
  EventEmitter در Node.js چیست و متدهای on، once، emit و off چه کاری انجام می‌دهند؟

### Promise methods and callback essentials (5)

**Keywords** Promise.all · Promise.allSettled · Promise.race · Promise.any · callback · async/await · cancellation

- [1765. What does Promise.all do and when does it fail?](topics/07-javascript.md#1765-what-does-promiseall-do-and-when-does-it-fail)
  Promise.all چیست و در چه شرایطی Reject می‌شود؟
- [1766. What does Promise.allSettled return?](topics/07-javascript.md#1766-what-does-promiseallsettled-return)
  Promise.allSettled چیست و چه خروجی می‌دهد؟
- [1767. What does Promise.race do?](topics/07-javascript.md#1767-what-does-promiserace-do)
  Promise.race چیست و آیا بازنده را Cancel می‌کند؟
- [1768. What does Promise.any do?](topics/07-javascript.md#1768-what-does-promiseany-do)
  Promise.any چیست و چه زمانی AggregateError می‌دهد؟
- [1769. How do callback, Promise and async/await compare?](topics/07-javascript.md#1769-how-do-callback-promise-and-asyncawait-compare)
  تفاوت Callback، Promise و async/await از نظر Error Handling، Loop و Cancellation چیست؟

## Application Architecture

### DDD strategic design (12)

**Keywords** DDD · domain driven design · bounded context · ubiquitous language · context map · anti corruption layer · دامنه محور · زبان مشترک

- [099. How would you apply domain-driven design to an online store?](topics/08-architecture.md#099-how-would-you-apply-domain-driven-design-to-an-online-store-) ★
  Domain-Driven Design را با مثال فروشگاه توضیح دهید.
- [754. Strategic DDD — What is a bounded context?](topics/08-architecture.md#754-strategic-ddd--what-is-a-bounded-context)
  Bounded Context در DDD چیست؟
- [755. Strategic DDD — Why avoid a universal customer model?](topics/08-architecture.md#755-strategic-ddd--why-avoid-a-universal-customer-model)
  چرا از یک مدل مشترک Customer برای تمام دامنه‌ها استفاده نمی‌کنیم؟
- [756. Strategic DDD — What is ubiquitous language?](topics/08-architecture.md#756-strategic-ddd--what-is-ubiquitous-language)
  Ubiquitous Language در DDD چیست؟
- [757. Strategic DDD — How do you identify a core domain?](topics/08-architecture.md#757-strategic-ddd--how-do-you-identify-a-core-domain)
  چطور Core Domain را تشخیص دهیم؟
- [758. Strategic DDD — When should a generic subdomain be bought?](topics/08-architecture.md#758-strategic-ddd--when-should-a-generic-subdomain-be-bought)
  چه زمانی Generic Subdomain را بهتر است بخریم؟
- [759. Strategic DDD — Does each context require a microservice?](topics/08-architecture.md#759-strategic-ddd--does-each-context-require-a-microservice)
  آیا هر Bounded Context باید یک Microservice باشد؟
- [760. Context mapping — What does a context map document?](topics/08-architecture.md#760-context-mapping--what-does-a-context-map-document)
  Context Map چه اطلاعاتی را ثبت می‌کند؟
- [761. Context mapping — What is an anti-corruption layer?](topics/08-architecture.md#761-context-mapping--what-is-an-anti-corruption-layer)
  Anti-Corruption Layer در DDD چیست؟
- [762. Context mapping — When does a conformist relationship fit?](topics/08-architecture.md#762-context-mapping--when-does-a-conformist-relationship-fit)
  چه زمانی رابطه Conformist بین Contextها مناسب است؟
- [763. Context mapping — Why limit a shared kernel?](topics/08-architecture.md#763-context-mapping--why-limit-a-shared-kernel)
  چرا Shared Kernel را محدود نگه می‌داریم؟
- [764. Context mapping — What is a published language?](topics/08-architecture.md#764-context-mapping--what-is-a-published-language)
  Published Language در DDD چیست؟

### Aggregates and domain behavior (16)

**Keywords** aggregate · entity · value object · domain service · domain event · invariant · اگریکیت · موجودیت · شی ارزش

- [103. How do entities, value objects and aggregate roots differ?](topics/08-architecture.md#103-how-do-entities-value-objects-and-aggregate-roots-differ) ★
  فرق Entity و Value Object و Aggregate Root چیست؟
- [765. Aggregate design — What defines an aggregate boundary?](topics/08-architecture.md#765-aggregate-design--what-defines-an-aggregate-boundary)
  چه چیزی مرز Aggregate را تعیین می‌کند؟
- [766. Aggregate design — Why modify children through the root?](topics/08-architecture.md#766-aggregate-design--why-modify-children-through-the-root)
  چرا فرزندان Aggregate را از طریق Root تغییر می‌دهیم؟
- [767. Aggregate design — Why reference other aggregates by ID?](topics/08-architecture.md#767-aggregate-design--why-reference-other-aggregates-by-id)
  چرا به سایر Aggregateها با ID ارجاع می‌دهیم؟
- [768. Aggregate design — What is the cost of oversized aggregates?](topics/08-architecture.md#768-aggregate-design--what-is-the-cost-of-oversized-aggregates)
  Aggregate بیش‌ازحد بزرگ چه هزینه‌ای دارد؟
- [769. Aggregate design — Can a single use case touch several aggregates?](topics/08-architecture.md#769-aggregate-design--can-a-single-use-case-touch-several-aggregates)
  آیا یک Use Case می‌تواند چند Aggregate را تغییر دهد؟
- [770. Domain behavior — Domain service or application service?](topics/08-architecture.md#770-domain-behavior--domain-service-or-application-service)
  تفاوت Domain Service و Application Service چیست؟
- [771. Domain behavior — What is an anemic model?](topics/08-architecture.md#771-domain-behavior--what-is-an-anemic-model)
  Anemic Domain Model چیست؟
- [772. Domain behavior — When is a transaction script sufficient?](topics/08-architecture.md#772-domain-behavior--when-is-a-transaction-script-sufficient)
  چه زمانی Transaction Script کافی است؟
- [773. Domain behavior — How do you model money safely?](topics/08-architecture.md#773-domain-behavior--how-do-you-model-money-safely)
  چطور Money را در دامنه درست مدل کنیم؟
- [774. Domain behavior — How do you test a time-dependent rule?](topics/08-architecture.md#774-domain-behavior--how-do-you-test-a-time-dependent-rule)
  چطور قانون دامنه وابسته به زمان را تست کنیم؟
- [775. Domain events — Domain event or integration event?](topics/08-architecture.md#775-domain-events--domain-event-or-integration-event)
  تفاوت Domain Event و Integration Event چیست؟
- [776. Domain events — Who raises a domain event?](topics/08-architecture.md#776-domain-events--who-raises-a-domain-event)
  چه بخشی Domain Event را ایجاد می‌کند؟
- [777. Domain events — When is an integration event published?](topics/08-architecture.md#777-domain-events--when-is-an-integration-event-published)
  Integration Event چه زمانی منتشر می‌شود؟
- [778. Domain events — Why avoid sharing entities in events?](topics/08-architecture.md#778-domain-events--why-avoid-sharing-entities-in-events)
  چرا Entity را مستقیماً داخل Event نفرستیم؟
- [779. Domain events — Can internal event handlers be synchronous?](topics/08-architecture.md#779-domain-events--can-internal-event-handlers-be-synchronous)
  آیا Handler رویداد داخلی می‌تواند هم‌زمان اجرا شود؟

### Layered, clean and hexagonal architecture (12)

**Keywords** layered architecture · layer architecture · clean architecture · hexagonal · ports and adapters · معماری لایه ای · معماری تمیز

- [102. How does a request flow through a layered architecture?](topics/08-architecture.md#102-how-does-a-request-flow-through-a-layered-architecture) ★
  معماری لایه‌ای را با یک درخواست توضیح دهید.
- [104. How do clean and hexagonal architectures isolate business logic?](topics/08-architecture.md#104-how-do-clean-and-hexagonal-architectures-isolate-business-logic) ★
  معماری Clean و Hexagonal چه کمکی می‌کنند؟
- [780. Layered architecture — Where does transport validation belong?](topics/08-architecture.md#780-layered-architecture--where-does-transport-validation-belong)
  اعتبارسنجی لایه انتقال کجا انجام می‌شود؟
- [781. Layered architecture — Where do you enforce cancellation eligibility?](topics/08-architecture.md#781-layered-architecture--where-do-you-enforce-cancellation-eligibility)
  قانون مجاز بودن لغو سفارش در کدام لایه اجرا می‌شود؟
- [782. Layered architecture — Which layer owns transaction coordination?](topics/08-architecture.md#782-layered-architecture--which-layer-owns-transaction-coordination)
  کدام لایه هماهنگی تراکنش را برعهده دارد؟
- [783. Layered architecture — Should a controller call a repository directly?](topics/08-architecture.md#783-layered-architecture--should-a-controller-call-a-repository-directly)
  آیا Controller باید مستقیم Repository را صدا بزند؟
- [784. Layered architecture — Layer or tier?](topics/08-architecture.md#784-layered-architecture--layer-or-tier)
  تفاوت Layer و Tier چیست؟
- [785. Hexagonal design — What is an inbound port?](topics/08-architecture.md#785-hexagonal-design--what-is-an-inbound-port)
  Inbound Port در Hexagonal Architecture چیست؟
- [786. Hexagonal design — What is an outbound port?](topics/08-architecture.md#786-hexagonal-design--what-is-an-outbound-port)
  Outbound Port چیست؟
- [787. Hexagonal design — Who owns the port interface?](topics/08-architecture.md#787-hexagonal-design--who-owns-the-port-interface)
  Interface یک Port متعلق به کدام لایه است؟
- [788. Hexagonal design — Where are provider errors translated?](topics/08-architecture.md#788-hexagonal-design--where-are-provider-errors-translated)
  خطاهای ارائه‌دهنده خارجی کجا ترجمه می‌شوند؟
- [789. Hexagonal design — What makes the core independently testable?](topics/08-architecture.md#789-hexagonal-design--what-makes-the-core-independently-testable)
  چه چیزی هسته برنامه را مستقل و قابل تست می‌کند؟

### Monolith and microservices (22)

**Keywords** modular monolith · microservice · distributed monolith · strangler · API composition · مونولیت · میکروسرویس

- [100. How do you choose between a modular monolith and microservices?](topics/08-architecture.md#100-how-do-you-choose-between-a-modular-monolith-and-microservices-) ★
  Monolith یا Microservice را به عنوان لید چگونه انتخاب می‌کنید؟
- [106. How do you migrate away from a monolith incrementally?](topics/08-architecture.md#106-how-do-you-migrate-away-from-a-monolith-incrementally) ★
  مهاجرت تدریجی از مونولیت چگونه انجام می‌شود؟
- [790. Modular monolith — How do you enforce data ownership?](topics/08-architecture.md#790-modular-monolith--how-do-you-enforce-data-ownership)
  چطور مالکیت داده را در Modular Monolith اعمال کنیم؟
- [791. Modular monolith — How do modules communicate?](topics/08-architecture.md#791-modular-monolith--how-do-modules-communicate)
  ماژول‌ها در مونولیت ماژولار چطور ارتباط برقرار می‌کنند؟
- [792. Modular monolith — What turns a monolith into a tangled codebase?](topics/08-architecture.md#792-modular-monolith--what-turns-a-monolith-into-a-tangled-codebase)
  چه چیزی مونولیت را به کد درهم تبدیل می‌کند؟
- [793. Modular monolith — How can a module be extracted later?](topics/08-architecture.md#793-modular-monolith--how-can-a-module-be-extracted-later)
  چطور بعداً یک ماژول را از مونولیت جدا کنیم؟
- [794. Modular monolith — How do you measure modularity?](topics/08-architecture.md#794-modular-monolith--how-do-you-measure-modularity)
  چطور میزان ماژولار بودن را اندازه بگیریم؟
- [795. Microservice boundaries — What is a distributed monolith?](topics/08-architecture.md#795-microservice-boundaries--what-is-a-distributed-monolith) ★
  Distributed Monolith چیست؟
- [796. Microservice boundaries — When should services merge?](topics/08-architecture.md#796-microservice-boundaries--when-should-services-merge)
  چه زمانی دو Microservice را با هم ادغام کنیم؟
- [797. Microservice boundaries — How small should a service be?](topics/08-architecture.md#797-microservice-boundaries--how-small-should-a-service-be)
  مرز اندازه مناسب یک Microservice را چطور تعیین کنیم؟
- [798. Microservice boundaries — Why avoid a shared writable database?](topics/08-architecture.md#798-microservice-boundaries--why-avoid-a-shared-writable-database)
  چرا از دیتابیس مشترک و قابل نوشتن پرهیز کنیم؟
- [799. Microservice boundaries — Can services share one database server?](topics/08-architecture.md#799-microservice-boundaries--can-services-share-one-database-server)
  آیا سرویس‌ها می‌توانند یک سرور دیتابیس مشترک داشته باشند؟
- [800. Service communication — When should a call stay synchronous?](topics/08-architecture.md#800-service-communication--when-should-a-call-stay-synchronous)
  چه زمانی ارتباط بین سرویس‌ها هم‌زمان باقی بماند؟
- [801. Service communication — How do you avoid chatty RPC?](topics/08-architecture.md#801-service-communication--how-do-you-avoid-chatty-rpc)
  چطور از RPCهای ریز و پرتعداد جلوگیری کنیم؟
- [802. Service communication — When does API composition work?](topics/08-architecture.md#802-service-communication--when-does-api-composition-work)
  API Composition چه زمانی مناسب است؟
- [803. Service communication — When is a materialized view better?](topics/08-architecture.md#803-service-communication--when-is-a-materialized-view-better)
  چه زمانی Materialized View بهتر است؟
- [804. Service communication — How do you prevent circular service calls?](topics/08-architecture.md#804-service-communication--how-do-you-prevent-circular-service-calls)
  چطور جلوی تماس حلقوی بین سرویس‌ها را بگیریم؟
- [820. Legacy modernization — How do characterization tests help?](topics/08-architecture.md#820-legacy-modernization--how-do-characterization-tests-help)
  Characterization Test در بازسازی Legacy چه کمکی می‌کند؟
- [821. Legacy modernization — What is branch by abstraction?](topics/08-architecture.md#821-legacy-modernization--what-is-branch-by-abstraction)
  Branch by Abstraction چیست؟
- [822. Legacy modernization — When is shadow traffic safe?](topics/08-architecture.md#822-legacy-modernization--when-is-shadow-traffic-safe)
  Shadow Traffic چه زمانی امن است؟
- [823. Legacy modernization — Why avoid naive dual writes?](topics/08-architecture.md#823-legacy-modernization--why-avoid-naive-dual-writes)
  چرا از Dual Write ساده در مهاجرت پرهیز کنیم؟
- [824. Legacy modernization — What enables rollback after cutover?](topics/08-architecture.md#824-legacy-modernization--what-enables-rollback-after-cutover)
  چه چیزی برگشت بعد از Cutover را ممکن می‌کند؟

### CQRS and projections (7)

**Keywords** CQRS · read model · write model · projection · materialized view · مدل خواندن · مدل نوشتن

- [105. When is CQRS worth the extra complexity?](topics/08-architecture.md#105-when-is-cqrs-worth-the-extra-complexity) ★
  CQRS چه زمانی ارزش دارد؟
- [805. CQRS read models — What is a projection?](topics/08-architecture.md#805-cqrs-read-models--what-is-a-projection)
  Projection در CQRS چیست؟
- [806. CQRS read models — How do you quantify staleness?](topics/08-architecture.md#806-cqrs-read-models--how-do-you-quantify-staleness)
  چطور زمان عقب‌ماندگی Read Model را حساب کنیم؟
- [807. CQRS read models — How do you avoid double counting?](topics/08-architecture.md#807-cqrs-read-models--how-do-you-avoid-double-counting)
  چطور از دو بار شمردن یک رویداد جلوگیری کنیم؟
- [808. CQRS read models — How does a client wait for its own write?](topics/08-architecture.md#808-cqrs-read-models--how-does-a-client-wait-for-its-own-write)
  Client چطور تا رسیدن نتیجه نوشتن خودش به Read Model منتظر بماند؟
- [809. CQRS read models — What is the migration path for a new read model?](topics/08-architecture.md#809-cqrs-read-models--what-is-the-migration-path-for-a-new-read-model)
  چطور به یک Read Model جدید مهاجرت کنیم؟
- [2067. How do event sourcing and CQRS differ and when should they be combined?](topics/08-architecture.md#2067-how-do-event-sourcing-and-cqrs-differ-and-when-should-they-be-combined)
  تفاوت Event Sourcing و CQRS چیست و چه زمانی از آن‌ها استفاده می‌کنید؟

### Node.js workload placement (6)

**Keywords** Node.js · worker · background job · queue · CPU bound · I/O bound · معماری نود · پردازش پس زمینه

- [101. What architecture suits a high-traffic Node.js and NestJS application?](topics/08-architecture.md#101-what-architecture-suits-a-high-traffic-nodejs-and-nestjs-application-) ★
  معماری مناسب Node.js و NestJS برای بار بالا چیست؟
- [810. Node workload placement — Which operations stay on the event loop?](topics/08-architecture.md#810-node-workload-placement--which-operations-stay-on-the-event-loop)
  کدام عملیات روی Event Loop نود باقی بمانند؟
- [811. Node workload placement — Which jobs belong in worker threads?](topics/08-architecture.md#811-node-workload-placement--which-jobs-belong-in-worker-threads)
  کدام Jobها باید در Worker Thread اجرا شوند؟
- [812. Node workload placement — When do you isolate a separate process?](topics/08-architecture.md#812-node-workload-placement--when-do-you-isolate-a-separate-process)
  چه زمانی پردازش جداگانه ایجاد کنیم؟
- [813. Node workload placement — When do you need a broker?](topics/08-architecture.md#813-node-workload-placement--when-do-you-need-a-broker)
  چه زمانی به Message Broker نیاز داریم؟
- [814. Node workload placement — How do you prevent background jobs starving requests?](topics/08-architecture.md#814-node-workload-placement--how-do-you-prevent-background-jobs-starving-requests)
  چطور از اشغال منابع API توسط Jobهای پس‌زمینه جلوگیری کنیم؟

### Multi-tenancy (6)

**Keywords** multi tenancy · tenant · isolation · noisy neighbor · چند مستاجری · جداسازی مشتری

- [815. Multi-tenancy — Shared tables or separate databases?](topics/08-architecture.md#815-multi-tenancy--shared-tables-or-separate-databases)
  در Multi-Tenancy جدول مشترک بهتر است یا دیتابیس جدا؟
- [816. Multi-tenancy — Where does tenant identity originate?](topics/08-architecture.md#816-multi-tenancy--where-does-tenant-identity-originate)
  هویت Tenant از کجا می‌آید؟
- [817. Multi-tenancy — How do you avoid cross-tenant references?](topics/08-architecture.md#817-multi-tenancy--how-do-you-avoid-cross-tenant-references)
  چطور از ارتباط اشتباه داده بین Tenantها جلوگیری کنیم؟
- [818. Multi-tenancy — What is a noisy neighbor?](topics/08-architecture.md#818-multi-tenancy--what-is-a-noisy-neighbor)
  Noisy Neighbor در چندمستأجری چیست؟
- [819. Multi-tenancy — How do you migrate one tenant?](topics/08-architecture.md#819-multi-tenancy--how-do-you-migrate-one-tenant)
  چطور یک Tenant را به منبع جدید منتقل کنیم؟
- [2054. How do shared schema, schema-per-tenant and database-per-tenant models compare?](topics/08-architecture.md#2054-how-do-shared-schema-schema-per-tenant-and-database-per-tenant-models-compare)
  برای multi-tenant SaaS، مدل shared database/shared schema، schema per tenant و database per tenant را از نظر isolation، هزینه، migration و عملیات مقایسه کنید.

### Architecture decisions and governance (23)

**Keywords** ADR · technical lead · tradeoff · service ownership · API evolution · circuit breaker · تیم لید · مدیر فنی · تصمیم معماری

- [107. How do you resolve an architecture disagreement as a technical lead?](topics/08-architecture.md#107-how-do-you-resolve-an-architecture-disagreement-as-a-technical-lead) ★
  چگونه اختلاف فنی تیم روی انتخاب معماری را حل می‌کنید؟
- [825. Architecture decisions — How do you compare build and buy?](topics/08-architecture.md#825-architecture-decisions--how-do-you-compare-build-and-buy)
  چطور ساخت داخلی و خرید نرم‌افزار را مقایسه کنیم؟
- [826. Architecture decisions — What should a proof of concept validate?](topics/08-architecture.md#826-architecture-decisions--what-should-a-proof-of-concept-validate)
  Proof of Concept باید چه چیزی را اعتبارسنجی کند؟
- [827. Architecture decisions — What is vendor lock-in?](topics/08-architecture.md#827-architecture-decisions--what-is-vendor-lock-in)
  Vendor Lock-in چیست؟
- [828. Architecture decisions — When should an ADR be revisited?](topics/08-architecture.md#828-architecture-decisions--when-should-an-adr-be-revisited)
  چه زمانی ADR معماری را دوباره بررسی کنیم؟
- [829. Architecture decisions — How do you prioritize technical debt?](topics/08-architecture.md#829-architecture-decisions--how-do-you-prioritize-technical-debt)
  چطور بدهی فنی را اولویت‌بندی کنیم؟
- [830. Team ownership — What does service ownership include?](topics/08-architecture.md#830-team-ownership--what-does-service-ownership-include)
  مالکیت یک سرویس شامل چه مسئولیت‌هایی است؟
- [831. Team ownership — Why align teams with business capabilities?](topics/08-architecture.md#831-team-ownership--why-align-teams-with-business-capabilities)
  چرا تیم‌ها را حول قابلیت‌های کسب‌وکار شکل دهیم؟
- [832. Team ownership — What should a platform team provide?](topics/08-architecture.md#832-team-ownership--what-should-a-platform-team-provide)
  تیم Platform چه چیزی در اختیار تیم‌ها بگذارد؟
- [833. Team ownership — How do you reduce single-person dependency?](topics/08-architecture.md#833-team-ownership--how-do-you-reduce-single-person-dependency)
  چطور وابستگی فنی به یک نفر را کاهش دهیم؟
- [834. Team ownership — How do you assess architecture after release?](topics/08-architecture.md#834-team-ownership--how-do-you-assess-architecture-after-release)
  چطور معماری را بعد از انتشار ارزیابی کنیم؟
- [835. API evolution — What counts as a semantic breaking change?](topics/08-architecture.md#835-api-evolution--what-counts-as-a-semantic-breaking-change)
  تغییر ناسازگار معنایی API چیست؟
- [836. API evolution — Why can adding an enum member break clients?](topics/08-architecture.md#836-api-evolution--why-can-adding-an-enum-member-break-clients)
  چرا افزودن مقدار تازه به Enum ممکن است Client را خراب کند؟
- [837. API evolution — How do consumer contracts help?](topics/08-architecture.md#837-api-evolution--how-do-consumer-contracts-help)
  تست قرارداد مصرف‌کننده چه کمکی می‌کند؟
- [838. API evolution — Why use a deprecation window?](topics/08-architecture.md#838-api-evolution--why-use-a-deprecation-window)
  چرا بازه Deprecation تعریف می‌کنیم؟
- [839. API evolution — Where should version translation happen?](topics/08-architecture.md#839-api-evolution--where-should-version-translation-happen)
  ترجمه بین نسخه‌های API کجا انجام شود؟
- [840. Reliability trade-offs — What is graceful degradation?](topics/08-architecture.md#840-reliability-trade-offs--what-is-graceful-degradation)
  Graceful Degradation چیست؟
- [841. Reliability trade-offs — What is a bulkhead?](topics/08-architecture.md#841-reliability-trade-offs--what-is-a-bulkhead)
  Bulkhead در معماری چیست؟
- [842. Reliability trade-offs — What is a circuit breaker's half-open state?](topics/08-architecture.md#842-reliability-trade-offs--what-is-a-circuit-breakers-half-open-state)
  حالت Half-Open در Circuit Breaker چیست؟
- [843. Reliability trade-offs — Why propagate deadlines?](topics/08-architecture.md#843-reliability-trade-offs--why-propagate-deadlines)
  چرا Deadline درخواست را بین سرویس‌ها منتقل کنیم؟
- [844. Reliability trade-offs — When is fallback incorrect?](topics/08-architecture.md#844-reliability-trade-offs--when-is-fallback-incorrect)
  چه زمانی Fallback پاسخ اشتباه تولید می‌کند؟
- [2018. What should an architecture decision record for a new microservice contain?](topics/08-architecture.md#2018-what-should-an-architecture-decision-record-for-a-new-microservice-contain)
  برای تصمیم دربارهٔ Microservice جدید یک ADR باید چه اطلاعاتی داشته باشد؟
- [2055. How do you migrate a legacy API contract without downtime using expand-contract?](topics/08-architecture.md#2055-how-do-you-migrate-a-legacy-api-contract-without-downtime-using-expand-contract)
  یک سیستم باید APIهای قدیمی را بدون downtime به قرارداد جدید منتقل کند. راهبرد expand-contract، backward compatibility، versioning، dual read/write و حذف امن فیلد قدیمی را طراحی کنید.

### DDD interview essentials (7)

**Keywords** DDD · domain driven · strategic DDD · tactical DDD · bounded context · ubiquitous language · aggregate · domain service

- [1941. What is Domain-Driven Design (DDD)?](topics/08-architecture.md#1941-what-is-domain-driven-design-ddd)
  Domain-Driven Design یا DDD چیست و در پروژه Backend چگونه اجرا می‌شود؟
- [1942. What is the difference between Strategic and Tactical DDD?](topics/08-architecture.md#1942-what-is-the-difference-between-strategic-and-tactical-ddd)
  Strategic DDD و Tactical DDD چه تفاوتی دارند؟
- [1943. What is the difference between a Domain, Subdomain and Bounded Context?](topics/08-architecture.md#1943-what-is-the-difference-between-a-domain-subdomain-and-bounded-context)
  تفاوت Domain، Subdomain و Bounded Context در DDD چیست؟
- [1944. What is Bounded Context and how would you identify it in a real DDD project?](topics/08-architecture.md#1944-what-is-bounded-context-and-how-would-you-identify-it-in-a-real-ddd-project)
  Bounded Context چیست و چگونه مرز آن را در یک پروژه واقعی تعیین می‌کنید؟
- [1945. What is Ubiquitous Language in Domain-Driven Design?](topics/08-architecture.md#1945-what-is-ubiquitous-language-in-domain-driven-design)
  Ubiquitous Language در DDD چیست و چرا در طراحی اهمیت دارد؟
- [1946. How do Entity, Value Object, Aggregate and Aggregate Root differ in DDD?](topics/08-architecture.md#1946-how-do-entity-value-object-aggregate-and-aggregate-root-differ-in-ddd)
  تفاوت Entity، Value Object، Aggregate و Aggregate Root در DDD چیست؟
- [1947. What are Domain Service, Application Service and Infrastructure Service in DDD?](topics/08-architecture.md#1947-what-are-domain-service-application-service-and-infrastructure-service-in-ddd)
  Domain Service، Application Service و Infrastructure Service در DDD چه تفاوتی دارند؟

### Data-driven design and decisions (4)

**Keywords** data driven · data model · access pattern · data driven decisions · configuration driven · CQRS · OLTP · OLAP

- [1948. What is Data-Driven Design or Data-Driven Architecture?](topics/08-architecture.md#1948-what-is-data-driven-design-or-data-driven-architecture)
  Data-driven Design یا Data-driven Architecture چیست و در طراحی Backend چه کاربردی دارد؟
- [1949. How does data-driven decision making influence software architecture?](topics/08-architecture.md#1949-how-does-data-driven-decision-making-influence-software-architecture)
  Data-driven Decision Making در تصمیم‌گیری معماری یک Technical Lead چگونه اجرا می‌شود؟
- [1950. What is data-driven or configuration-driven business logic?](topics/08-architecture.md#1950-what-is-data-driven-or-configuration-driven-business-logic)
  Data-driven Business Logic چیست و چه تفاوتی با Hard-coded Business Rules دارد؟
- [1951. How do Domain-Driven Design and Data-Driven Design differ?](topics/08-architecture.md#1951-how-do-domain-driven-design-and-data-driven-design-differ)
  تفاوت Domain-driven Design و Data-driven Design چیست و کجا از هر دو استفاده می‌کنیم؟

### Test-driven development and comparison (4)

**Keywords** TDD · test driven development · red green refactor · BDD · ATDD · unit test · DDD · data driven

- [1952. What is Test-Driven Development (TDD)?](topics/08-architecture.md#1952-what-is-test-driven-development-tdd)
  Test-Driven Development یا TDD چیست و چرخه Red، Green، Refactor چگونه است؟
- [1953. How would you apply TDD to a real backend feature?](topics/08-architecture.md#1953-how-would-you-apply-tdd-to-a-real-backend-feature)
  چطور یک قابلیت واقعی Backend را با TDD از Test تا Implementation توسعه می‌دهید؟
- [1954. What is the difference between TDD, BDD and ATDD?](topics/08-architecture.md#1954-what-is-the-difference-between-tdd-bdd-and-atdd)
  تفاوت TDD، BDD و ATDD چیست؟
- [1955. How can Domain-driven, Data-driven and Test-driven approaches be combined?](topics/08-architecture.md#1955-how-can-domain-driven-data-driven-and-test-driven-approaches-be-combined)
  چطور Domain-driven، Data-driven و Test-driven را در یک پروژه واقعی کنار هم استفاده می‌کنید؟

## DevOps and Kubernetes

### Kubernetes deployments and probes (15)

**Keywords** Kubernetes · k8s · Pod · Deployment · ReplicaSet · Service · readiness · liveness · startup probe · endpoint · کوبرنتیز · پاد · پروب

- [108. How do you deploy a NestJS application across multiple Kubernetes pods?](topics/09-devops.md#108-how-do-you-deploy-a-nestjs-application-across-multiple-kubernetes-pods-) ★
  چطور یک اپ NestJS را روی چند Pod اجرا می‌کنید؟
- [110. How do readiness, liveness and startup probes differ?](topics/09-devops.md#110-how-do-readiness-liveness-and-startup-probes-differ) ★
  تفاوت readiness و liveness و startup probe چیست؟
- [113. How do images, containers, pods, Deployments and StatefulSets relate?](topics/09-devops.md#113-how-do-images-containers-pods-deployments-and-statefulsets-relate) ★
  فرق Docker image و container و Pod و Deployment و StatefulSet چیست؟
- [845. Kubernetes deployment — What does the Deployment reconcile?](topics/09-devops.md#845-kubernetes-deployment--what-does-the-deployment-reconcile)
  Deployment در Kubernetes چه وضعیتی را Reconcile می‌کند؟
- [846. Kubernetes deployment — What triggers a rollout?](topics/09-devops.md#846-kubernetes-deployment--what-triggers-a-rollout)
  چه تغییری Rollout یک Deployment را شروع می‌کند؟
- [847. Kubernetes deployment — How does maxSurge work?](topics/09-devops.md#847-kubernetes-deployment--how-does-maxsurge-work)
  پراپرتی maxSurge چه کاری انجام می‌دهد؟
- [848. Kubernetes deployment — What does maxUnavailable zero mean?](topics/09-devops.md#848-kubernetes-deployment--what-does-maxunavailable-zero-mean)
  maxUnavailable برابر صفر چه معنی دارد؟
- [849. Kubernetes deployment — Why can a rollout stall?](topics/09-devops.md#849-kubernetes-deployment--why-can-a-rollout-stall)
  چرا Rollout ممکن است متوقف بماند؟
- [850. Kubernetes deployment — How do you monitor the rollout?](topics/09-devops.md#850-kubernetes-deployment--how-do-you-monitor-the-rollout)
  چطور پیشرفت Rollout را پایش کنیم؟
- [851. Service discovery — How does a Service find pods?](topics/09-devops.md#851-service-discovery--how-does-a-service-find-pods) ★
  Service در Kubernetes چطور Podها را پیدا می‌کند؟
- [852. Service discovery — port or targetPort?](topics/09-devops.md#852-service-discovery--port-or-targetport)
  فرق port و targetPort در Service چیست؟
- [853. Service discovery — Why can a running pod receive no traffic?](topics/09-devops.md#853-service-discovery--why-can-a-running-pod-receive-no-traffic)
  چرا یک Pod در وضعیت Running ممکن است ترافیک نگیرد؟
- [854. Service discovery — What if Node binds only to localhost?](topics/09-devops.md#854-service-discovery--what-if-node-binds-only-to-localhost)
  اگر Node فقط روی localhost گوش بدهد چه می‌شود؟
- [855. Service discovery — How do pods resolve another namespace?](topics/09-devops.md#855-service-discovery--how-do-pods-resolve-another-namespace)
  Pod چطور نام Service در Namespace دیگر را Resolve کند؟
- [856. Service discovery — How do you inspect actual backends?](topics/09-devops.md#856-service-discovery--how-do-you-inspect-actual-backends)
  چطور Backend واقعی یک Service را بررسی کنیم؟

### Networking and ingress (10)

**Keywords** Ingress · ClusterIP · NodePort · LoadBalancer · DNS · NetworkPolicy · شبکه · اینگرس

- [857. Traffic entry — What is ClusterIP?](topics/09-devops.md#857-traffic-entry--what-is-clusterip)
  ClusterIP در Kubernetes چیست؟
- [858. Traffic entry — What does NodePort expose?](topics/09-devops.md#858-traffic-entry--what-does-nodeport-expose)
  NodePort چه چیزی را در معرض دسترسی قرار می‌دهد؟
- [859. Traffic entry — When is LoadBalancer useful?](topics/09-devops.md#859-traffic-entry--when-is-loadbalancer-useful)
  چه زمانی Service از نوع LoadBalancer مناسب است؟
- [860. Traffic entry — Why does Ingress need a controller?](topics/09-devops.md#860-traffic-entry--why-does-ingress-need-a-controller)
  چرا Ingress به Controller نیاز دارد؟
- [861. Traffic entry — Where should TLS terminate?](topics/09-devops.md#861-traffic-entry--where-should-tls-terminate)
  TLS را کجا Terminate کنیم؟
- [927. Network troubleshooting — How do you separate DNS from TCP failures?](topics/09-devops.md#927-network-troubleshooting--how-do-you-separate-dns-from-tcp-failures)
  چطور خطای DNS را از خطای TCP تشخیص دهیم؟
- [928. Network troubleshooting — What does connection refused suggest?](topics/09-devops.md#928-network-troubleshooting--what-does-connection-refused-suggest)
  Connection Refused چه علتی را نشان می‌دهد؟
- [929. Network troubleshooting — What does a connection timeout suggest?](topics/09-devops.md#929-network-troubleshooting--what-does-a-connection-timeout-suggest)
  Connection Timeout چه علتی می‌تواند داشته باشد؟
- [930. Network troubleshooting — What does NetworkPolicy control?](topics/09-devops.md#930-network-troubleshooting--what-does-networkpolicy-control)
  NetworkPolicy در Kubernetes چه چیزی را کنترل می‌کند؟
- [931. Network troubleshooting — Why can localhost work inside a pod?](topics/09-devops.md#931-network-troubleshooting--why-can-localhost-work-inside-a-pod)
  چرا localhost بین Containerهای یک Pod کار می‌کند؟

### Resources and autoscaling (17)

**Keywords** HPA · VPA · CPU limit · memory request · OOMKilled · autoscaling · PDB · replicas · افزایش پاد · اسکیل

- [111. How does the Horizontal Pod Autoscaler choose a replica count?](topics/09-devops.md#111-how-does-the-horizontal-pod-autoscaler-choose-a-replica-count) ★
  HPA چگونه تعداد پاد را تغییر می‌دهد؟
- [112. Why can adding pods exhaust database connections?](topics/09-devops.md#112-why-can-adding-pods-exhaust-database-connections) ★
  چرا با زیاد شدن Pod خطای اتصال دیتابیس می‌گیریم؟
- [862. Resource management — What does a resource request affect?](topics/09-devops.md#862-resource-management--what-does-a-resource-request-affect)
  Resource Request در Kubernetes روی چه چیزی اثر می‌گذارد؟
- [863. Resource management — What happens at the CPU limit?](topics/09-devops.md#863-resource-management--what-happens-at-the-cpu-limit)
  وقتی Container به CPU Limit برسد چه می‌شود؟
- [864. Resource management — What happens above the memory limit?](topics/09-devops.md#864-resource-management--what-happens-above-the-memory-limit)
  اگر مصرف حافظه از Memory Limit عبور کند چه می‌شود؟
- [865. Resource management — Why keep the V8 heap below the container limit?](topics/09-devops.md#865-resource-management--why-keep-the-v8-heap-below-the-container-limit)
  چرا سقف Heap موتور V8 را کمتر از Limit کانتینر می‌گذاریم؟
- [866. Resource management — How do you size limits?](topics/09-devops.md#866-resource-management--how-do-you-size-limits)
  چطور مقدار Resource Limit را انتخاب کنیم؟
- [867. Autoscaling — Why might CPU-based HPA miss demand?](topics/09-devops.md#867-autoscaling--why-might-cpu-based-hpa-miss-demand)
  چرا HPA مبتنی بر CPU ممکن است تقاضای واقعی را تشخیص ندهد؟
- [868. Autoscaling — How do you choose maxReplicas?](topics/09-devops.md#868-autoscaling--how-do-you-choose-maxreplicas)
  چطور maxReplicas را تعیین کنیم؟
- [869. Autoscaling — What is a stabilization window?](topics/09-devops.md#869-autoscaling--what-is-a-stabilization-window)
  Stabilization Window در HPA چیست؟
- [870. Autoscaling — HPA or VPA?](topics/09-devops.md#870-autoscaling--hpa-or-vpa)
  تفاوت HPA و VPA چیست؟
- [871. Autoscaling — What does a node autoscaler solve?](topics/09-devops.md#871-autoscaling--what-does-a-node-autoscaler-solve)
  Node Autoscaler چه مشکلی را حل می‌کند؟
- [872. Availability — How do topology spread constraints help?](topics/09-devops.md#872-availability--how-do-topology-spread-constraints-help)
  Topology Spread Constraints چه کمکی می‌کند؟
- [873. Availability — What does a PodDisruptionBudget protect?](topics/09-devops.md#873-availability--what-does-a-poddisruptionbudget-protect)
  PodDisruptionBudget از چه چیزی محافظت می‌کند؟
- [874. Availability — What does minAvailable four allow?](topics/09-devops.md#874-availability--what-does-minavailable-four-allow)
  minAvailable برابر چهار چه معنی دارد؟
- [875. Availability — Why can drain wait indefinitely?](topics/09-devops.md#875-availability--why-can-drain-wait-indefinitely)
  چرا drain یک Node ممکن است طولانی شود؟
- [876. Availability — Why reserve spare capacity?](topics/09-devops.md#876-availability--why-reserve-spare-capacity)
  چرا ظرفیت اضافه در Cluster رزرو می‌کنیم؟

### Shutdown and configuration (10)

**Keywords** SIGTERM · preStop · terminationGracePeriod · ConfigMap · Secret · graceful shutdown · پیکربندی · توقف

- [877. Container shutdown — What should happen on SIGTERM?](topics/09-devops.md#877-container-shutdown--what-should-happen-on-sigterm)
  با رسیدن SIGTERM به Container چه کاری انجام دهیم؟
- [878. Container shutdown — What is preStop used for?](topics/09-devops.md#878-container-shutdown--what-is-prestop-used-for)
  Hook مربوط به preStop چه کاربردی دارد؟
- [879. Container shutdown — How do you size terminationGracePeriodSeconds?](topics/09-devops.md#879-container-shutdown--how-do-you-size-terminationgraceperiodseconds)
  مقدار terminationGracePeriodSeconds را چطور تعیین کنیم؟
- [880. Container shutdown — What if the grace period expires?](topics/09-devops.md#880-container-shutdown--what-if-the-grace-period-expires)
  اگر Grace Period خاتمه Pod تمام شود چه می‌شود؟
- [881. Container shutdown — Why should Node receive signals directly?](topics/09-devops.md#881-container-shutdown--why-should-node-receive-signals-directly)
  چرا پردازش Node باید سیگنال‌ها را مستقیم دریافت کند؟
- [882. Configuration — ConfigMap or Secret?](topics/09-devops.md#882-configuration--configmap-or-secret)
  تفاوت ConfigMap و Secret چیست؟
- [883. Configuration — Does base64 protect a Kubernetes Secret?](topics/09-devops.md#883-configuration--does-base64-protect-a-kubernetes-secret)
  آیا Base64 از Kubernetes Secret محافظت می‌کند؟
- [884. Configuration — Do environment variables refresh automatically?](topics/09-devops.md#884-configuration--do-environment-variables-refresh-automatically)
  آیا متغیرهای محیطی Pod خودکار به‌روز می‌شوند؟
- [885. Configuration — How do mounted updates differ?](topics/09-devops.md#885-configuration--how-do-mounted-updates-differ)
  تغییر ConfigMap به صورت Volume چه تفاوتی دارد؟
- [886. Configuration — How do you rotate credentials safely?](topics/09-devops.md#886-configuration--how-do-you-rotate-credentials-safely)
  چطور Credential را بدون اختلال Rotate کنیم؟

### Docker build and runtime (11)

**Keywords** Docker · image · container · multi stage · npm ci · Dockerfile · registry · داکر · کانتینر

- [887. Docker builds — Why use multi-stage builds?](topics/09-devops.md#887-docker-builds--why-use-multi-stage-builds)
  چرا از Multi-stage Build در Docker استفاده می‌کنیم؟
- [888. Docker builds — Why copy the lockfile before source?](topics/09-devops.md#888-docker-builds--why-copy-the-lockfile-before-source)
  چرا Lockfile را قبل از کد کپی می‌کنیم؟
- [889. Docker builds — Why use npm ci in CI?](topics/09-devops.md#889-docker-builds--why-use-npm-ci-in-ci)
  چرا در CI از npm ci استفاده کنیم؟
- [890. Docker builds — What belongs in dockerignore?](topics/09-devops.md#890-docker-builds--what-belongs-in-dockerignore)
  چه فایل‌هایی را در dockerignore قرار دهیم؟
- [891. Docker builds — Why pin image digests?](topics/09-devops.md#891-docker-builds--why-pin-image-digests)
  چرا Image را با Digest ثابت می‌کنیم؟
- [892. Container runtime — Why can native modules break?](topics/09-devops.md#892-container-runtime--why-can-native-modules-break)
  چرا ماژول Native نود ممکن است در Container خراب شود؟
- [893. Container runtime — Why avoid copying host node_modules?](topics/09-devops.md#893-container-runtime--why-avoid-copying-host-node_modules)
  چرا node_modules سیستم میزبان را داخل Image کپی نکنیم؟
- [894. Container runtime — What does EXPOSE do?](topics/09-devops.md#894-container-runtime--what-does-expose-do)
  دستور EXPOSE در Dockerfile چه کاری انجام می‌دهد؟
- [895. Container runtime — Why run as non-root?](topics/09-devops.md#895-container-runtime--why-run-as-non-root)
  چرا کانتینر را با کاربر non-root اجرا کنیم؟
- [896. Container runtime — Where should application logs go?](topics/09-devops.md#896-container-runtime--where-should-application-logs-go)
  لاگ‌های برنامه داخل Container کجا ارسال شوند؟
- [2025. How do you roll out a Node.js runtime upgrade across dozens of services?](topics/09-devops.md#2025-how-do-you-roll-out-a-nodejs-runtime-upgrade-across-dozens-of-services)
  چطور یک راهبرد ارتقای نسخهٔ Node.js در ده‌ها سرویس تعریف می‌کنی؟

### Storage and batch workloads (11)

**Keywords** PV · PVC · StatefulSet · Job · CronJob · storage · volume · مایگریشن جاب · فضای ذخیره

- [897. Storage — What survives a container restart in emptyDir?](topics/09-devops.md#897-storage--what-survives-a-container-restart-in-emptydir)
  کدام داده در emptyDir بعد از Restart یک Container باقی می‌ماند؟
- [898. Storage — PV or PVC?](topics/09-devops.md#898-storage--pv-or-pvc)
  تفاوت PV و PVC چیست؟
- [899. Storage — What is a StorageClass?](topics/09-devops.md#899-storage--what-is-a-storageclass)
  StorageClass در Kubernetes چیست؟
- [900. Storage — Why use object storage for uploads?](topics/09-devops.md#900-storage--why-use-object-storage-for-uploads)
  چرا برای آپلودها از Object Storage استفاده کنیم؟
- [901. Storage — Does persistent storage remove backup needs?](topics/09-devops.md#901-storage--does-persistent-storage-remove-backup-needs)
  آیا Persistent Storage نیاز به Backup را حذف می‌کند؟
- [902. Batch workloads — Job or Deployment?](topics/09-devops.md#902-batch-workloads--job-or-deployment)
  چه زمانی Job و چه زمانی Deployment استفاده کنیم؟
- [903. Batch workloads — CronJob or a timer inside every pod?](topics/09-devops.md#903-batch-workloads--cronjob-or-a-timer-inside-every-pod)
  CronJob بهتر است یا Timer داخل هر Pod؟
- [904. Batch workloads — What does concurrencyPolicy Forbid do?](topics/09-devops.md#904-batch-workloads--what-does-concurrencypolicy-forbid-do) ★
  concurrencyPolicy: Forbid در CronJob چه کاری انجام می‌دهد؟
- [905. Batch workloads — Why should jobs be idempotent?](topics/09-devops.md#905-batch-workloads--why-should-jobs-be-idempotent)
  چرا Job باید Idempotent باشد؟
- [906. Batch workloads — How do you bound failed jobs?](topics/09-devops.md#906-batch-workloads--how-do-you-bound-failed-jobs)
  چطور تلاش‌ها و زمان یک Job ناموفق را محدود کنیم؟
- [1993. Why use Docker volumes for database data?](topics/09-devops.md#1993-why-use-docker-volumes-for-database-data)
  چرا برای دادهٔ پایگاه داده در Docker از Volume استفاده می‌کنیم؟

### CI/CD and release strategies (14)

**Keywords** CI CD · pipeline · rolling update · canary · blue green · rollback · feature flag · انتشار · استقرار

- [109. How do you manage zero-downtime deployment and rollback?](topics/09-devops.md#109-how-do-you-manage-zero-downtime-deployment-and-rollback-) ★
  چطور انتشار بدون قطعی و rollback را مدیریت می‌کنید؟
- [114. What should a Node.js CI/CD pipeline include?](topics/09-devops.md#114-what-should-a-nodejs-cicd-pipeline-include) ★
  یک CI/CD مناسب تیم Node چه مراحلی دارد؟
- [907. CI quality gates — What should block a merge?](topics/09-devops.md#907-ci-quality-gates--what-should-block-a-merge)
  چه چیزی باید جلوی Merge را در CI بگیرد؟
- [908. CI quality gates — Why test the merged result?](topics/09-devops.md#908-ci-quality-gates--why-test-the-merged-result)
  چرا نتیجه ادغام‌شده شاخه‌ها را تست کنیم؟
- [909. CI quality gates — CI cache or artifact?](topics/09-devops.md#909-ci-quality-gates--ci-cache-or-artifact)
  تفاوت CI Cache و Artifact چیست؟
- [910. CI quality gates — How do you prevent concurrent releases?](topics/09-devops.md#910-ci-quality-gates--how-do-you-prevent-concurrent-releases)
  چطور جلوی انتشار هم‌زمان دو نسخه را بگیریم؟
- [911. CI quality gates — Why avoid rebuilding for production?](topics/09-devops.md#911-ci-quality-gates--why-avoid-rebuilding-for-production)
  چرا برای Production دوباره Build نکنیم؟
- [912. Release strategies — What is a canary release?](topics/09-devops.md#912-release-strategies--what-is-a-canary-release)
  Canary Release چیست؟
- [913. Release strategies — Can pod proportions guarantee request percentages?](topics/09-devops.md#913-release-strategies--can-pod-proportions-guarantee-request-percentages)
  آیا نسبت تعداد Podها درصد واقعی درخواست‌ها را تضمین می‌کند؟
- [914. Release strategies — When is blue-green attractive?](topics/09-devops.md#914-release-strategies--when-is-blue-green-attractive)
  چه زمانی Blue-Green Deployment مناسب است؟
- [915. Release strategies — What is a release guardrail?](topics/09-devops.md#915-release-strategies--what-is-a-release-guardrail)
  Release Guardrail چیست؟
- [916. Release strategies — Why separate deploy from release?](topics/09-devops.md#916-release-strategies--why-separate-deploy-from-release)
  چرا Deployment کد را از فعال‌سازی قابلیت جدا می‌کنیم؟
- [1992. How do continuous integration, delivery and deployment differ?](topics/09-devops.md#1992-how-do-continuous-integration-delivery-and-deployment-differ)
  CI و CD چه تفاوتی دارند؟
- [2038. How do you design shared CI/CD standards for thirty services?](topics/09-devops.md#2038-how-do-you-design-shared-cicd-standards-for-thirty-services)
  برای ۳۰ سرویس استاندارد CI/CD طراحی کن که انتشار سریع و امن باشد.

### Troubleshooting and operations (18)

**Keywords** CrashLoopBackOff · ImagePullBackOff · kubectl · logs · GitOps · IaC · runbook · incident · عیب یابی · عملیات

- [115. How do you troubleshoot CrashLoopBackOff?](topics/09-devops.md#115-how-do-you-troubleshoot-crashloopbackoff) ★
  اگر Pod در CrashLoopBackOff باشد چه می‌کنید؟
- [917. Incident triage — Where do you check recent changes?](topics/09-devops.md#917-incident-triage--where-do-you-check-recent-changes)
  در رخداد عملیاتی تغییرات اخیر را کجا بررسی کنیم؟
- [918. Incident triage — How do you diagnose Pending?](topics/09-devops.md#918-incident-triage--how-do-you-diagnose-pending)
  چطور علت وضعیت Pending پاد را پیدا کنیم؟
- [919. Incident triage — How do you diagnose ImagePullBackOff?](topics/09-devops.md#919-incident-triage--how-do-you-diagnose-imagepullbackoff)
  چطور ImagePullBackOff را عیب‌یابی کنیم؟
- [920. Incident triage — How do you inspect a prior container crash?](topics/09-devops.md#920-incident-triage--how-do-you-inspect-a-prior-container-crash)
  چطور خطای اجرای قبلی Container را ببینیم؟
- [921. Incident triage — When should you roll back first?](topics/09-devops.md#921-incident-triage--when-should-you-roll-back-first)
  چه زمانی ابتدا Rollback کنیم؟
- [922. Infrastructure as code — What is infrastructure drift?](topics/09-devops.md#922-infrastructure-as-code--what-is-infrastructure-drift)
  Infrastructure Drift چیست؟
- [923. Infrastructure as code — Why review a plan?](topics/09-devops.md#923-infrastructure-as-code--why-review-a-plan)
  چرا Plan تغییر زیرساخت را بررسی کنیم؟
- [924. Infrastructure as code — Why protect remote state?](topics/09-devops.md#924-infrastructure-as-code--why-protect-remote-state)
  چرا باید از Remote State محافظت کنیم؟
- [925. Infrastructure as code — Why lock infrastructure state?](topics/09-devops.md#925-infrastructure-as-code--why-lock-infrastructure-state)
  چرا State زیرساخت را قفل کنیم؟
- [926. Infrastructure as code — What is GitOps reconciliation?](topics/09-devops.md#926-infrastructure-as-code--what-is-gitops-reconciliation)
  GitOps Reconciliation چیست؟
- [932. Operational readiness — What belongs in a runbook?](topics/09-devops.md#932-operational-readiness--what-belongs-in-a-runbook)
  یک Runbook عملیاتی چه اطلاعاتی داشته باشد؟
- [933. Operational readiness — What makes an alert actionable?](topics/09-devops.md#933-operational-readiness--what-makes-an-alert-actionable)
  چه چیزی Alert را قابل اقدام می‌کند؟
- [934. Operational readiness — What is a synthetic check?](topics/09-devops.md#934-operational-readiness--what-is-a-synthetic-check)
  Synthetic Check چیست؟
- [935. Operational readiness — Why hold a blameless postmortem?](topics/09-devops.md#935-operational-readiness--why-hold-a-blameless-postmortem)
  چرا Postmortem بدون مقصرسازی برگزار کنیم؟
- [936. Operational readiness — How do you verify recovery readiness?](topics/09-devops.md#936-operational-readiness--how-do-you-verify-recovery-readiness)
  چطور آمادگی واقعی برای بازیابی را بررسی کنیم؟
- [2040. How do you build a blameless incident-learning culture?](topics/09-devops.md#2040-how-do-you-build-a-blameless-incident-learning-culture)
  چطور برای Incidentهای بزرگ فرهنگ یادگیری بدون سرزنش ایجاد می‌کنی؟
- [2056. How do you diagnose deployment-induced errors and use SLOs to decide rollback?](topics/09-devops.md#2056-how-do-you-diagnose-deployment-induced-errors-and-use-slos-to-decide-rollback)
  یک deployment جدید باعث افزایش error rate شده است. از logs، metrics و distributed traces چگونه برای تشخیص علت استفاده می‌کنید؟ SLI، SLO و error budget را به یک تصمیم عملیاتی وصل کنید.

## Databases

### Indexes and EXPLAIN (18)

**Keywords** index · B-tree · GIN · GiST · BRIN · EXPLAIN ANALYZE · composite index · partial index · ایندکس · پلن کوئری

- [116. How do you diagnose a slow query and choose an index?](topics/10-database.md#116-how-do-you-diagnose-a-slow-query-and-choose-an-index-) ★
  کوئری کند را چطور تحلیل و ایندکس مناسب انتخاب می‌کنید؟
- [937. Index design — How do you order composite index columns?](topics/10-database.md#937-index-design--how-do-you-order-composite-index-columns) ★
  ترتیب ستون‌ها در Composite Index را چطور انتخاب کنیم؟
- [938. Index design — What is a covering index?](topics/10-database.md#938-index-design--what-is-a-covering-index)
  Covering Index چیست؟
- [939. Index design — What does INCLUDE add in PostgreSQL?](topics/10-database.md#939-index-design--what-does-include-add-in-postgresql)
  پراپرتی INCLUDE در ایندکس PostgreSQL چه کاربردی دارد؟
- [940. Index design — When does a partial index help?](topics/10-database.md#940-index-design--when-does-a-partial-index-help)
  Partial Index چه زمانی مؤثر است؟
- [941. Index design — Why can a function prevent index use?](topics/10-database.md#941-index-design--why-can-a-function-prevent-index-use)
  چرا استفاده از تابع روی ستون می‌تواند مانع استفاده از ایندکس شود؟
- [942. Index design — Why not index every column?](topics/10-database.md#942-index-design--why-not-index-every-column)
  چرا همه ستون‌ها را ایندکس نکنیم؟
- [943. PostgreSQL index types — When is B-tree suitable?](topics/10-database.md#943-postgresql-index-types--when-is-b-tree-suitable)
  چه زمانی از ایندکس B-tree استفاده کنیم؟
- [944. PostgreSQL index types — When is GIN helpful?](topics/10-database.md#944-postgresql-index-types--when-is-gin-helpful)
  چه زمانی ایندکس GIN مفید است؟
- [945. PostgreSQL index types — Why use BRIN on large time-series tables?](topics/10-database.md#945-postgresql-index-types--why-use-brin-on-large-time-series-tables)
  چرا برای جدول بزرگ سری زمانی از BRIN استفاده می‌کنیم؟
- [946. PostgreSQL index types — What workloads suit GiST?](topics/10-database.md#946-postgresql-index-types--what-workloads-suit-gist)
  ایندکس GiST برای چه نوع داده و Query مناسب است؟
- [947. PostgreSQL index types — Can a unique index allow several NULLs?](topics/10-database.md#947-postgresql-index-types--can-a-unique-index-allow-several-nulls)
  آیا Unique Index می‌تواند چند NULL بپذیرد؟
- [948. PostgreSQL index types — Why is a low-cardinality index sometimes useful?](topics/10-database.md#948-postgresql-index-types--why-is-a-low-cardinality-index-sometimes-useful)
  چرا ایندکس ستون با تعداد مقادیر متمایز کم گاهی مفید است؟
- [949. Query plans — What does EXPLAIN show?](topics/10-database.md#949-query-plans--what-does-explain-show)
  EXPLAIN در PostgreSQL چه چیزی نشان می‌دهد؟
- [950. Query plans — What does ANALYZE add?](topics/10-database.md#950-query-plans--what-does-analyze-add)
  ANALYZE چه اطلاعاتی به EXPLAIN اضافه می‌کند؟
- [951. Query plans — Why refresh statistics?](topics/10-database.md#951-query-plans--why-refresh-statistics)
  چرا آمار جدول را به‌روز کنیم؟
- [952. Query plans — What do buffer hits mean?](topics/10-database.md#952-query-plans--what-do-buffer-hits-mean)
  Buffer Hit در Plan چه معنی دارد؟
- [953. Query plans — Why look at loops?](topics/10-database.md#953-query-plans--why-look-at-loops)
  چرا تعداد loops در EXPLAIN ANALYZE مهم است؟

### SQL joins and reporting (22)

**Keywords** INNER JOIN · LEFT JOIN · SQL · NULL · GROUP BY · HAVING · window function · ROW_NUMBER · COUNT · UNION · جوین · گزارش · کوئری

- [121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?](topics/10-database.md#121-how-do-inner-join-left-join-on-and-where-affect-results) ★
  تفاوت INNER JOIN و LEFT JOIN و شرط ON و WHERE چیست؟
- [122. How do you find the latest order per customer?](topics/10-database.md#122-how-do-you-find-the-latest-order-per-customer) ★
  چگونه آخرین سفارش هر مشتری را پیدا می‌کنید؟
- [954. Join algorithms — When is a nested loop efficient?](topics/10-database.md#954-join-algorithms--when-is-a-nested-loop-efficient)
  Nested Loop Join چه زمانی کارآمد است؟
- [955. Join algorithms — How does a hash join work?](topics/10-database.md#955-join-algorithms--how-does-a-hash-join-work)
  Hash Join چطور عمل می‌کند؟
- [956. Join algorithms — When is a merge join attractive?](topics/10-database.md#956-join-algorithms--when-is-a-merge-join-attractive)
  Merge Join چه زمانی مناسب است؟
- [957. Join algorithms — What is a join spill?](topics/10-database.md#957-join-algorithms--what-is-a-join-spill)
  Join Spill چیست؟
- [958. Join algorithms — Why can joining two child tables inflate sums?](topics/10-database.md#958-join-algorithms--why-can-joining-two-child-tables-inflate-sums)
  چرا JOIN دو جدول فرزند می‌تواند SUM را بیشتر از مقدار واقعی نشان دهد؟
- [959. SQL NULL semantics — COUNT(*) or COUNT(phone)?](topics/10-database.md#959-sql-null-semantics--count-or-countphone)
  تفاوت COUNT(*) و COUNT(phone) چیست؟
- [960. SQL NULL semantics — Why avoid equality with NULL?](topics/10-database.md#960-sql-null-semantics--why-avoid-equality-with-null)
  چرا با عملگر مساوی NULL را مقایسه نکنیم؟
- [961. SQL NULL semantics — Why can NOT IN return no rows?](topics/10-database.md#961-sql-null-semantics--why-can-not-in-return-no-rows)
  چرا NOT IN در حضور NULL ممکن است هیچ ردیفی ندهد؟
- [962. SQL NULL semantics — What does COALESCE return?](topics/10-database.md#962-sql-null-semantics--what-does-coalesce-return)
  COALESCE چه چیزی برمی‌گرداند؟
- [963. SQL NULL semantics — How do you compare nullable values safely?](topics/10-database.md#963-sql-null-semantics--how-do-you-compare-nullable-values-safely)
  چطور دو مقدار Nullable را به شکل درست مقایسه کنیم؟
- [964. SQL reporting — WHERE or HAVING?](topics/10-database.md#964-sql-reporting--where-or-having)
  تفاوت WHERE و HAVING چیست؟
- [965. SQL reporting — GROUP BY or window function?](topics/10-database.md#965-sql-reporting--group-by-or-window-function)
  فرق GROUP BY و Window Function چیست؟
- [966. SQL reporting — RANK or DENSE_RANK?](topics/10-database.md#966-sql-reporting--rank-or-dense_rank)
  تفاوت RANK و DENSE_RANK چیست؟
- [967. SQL reporting — How do you compare the previous month?](topics/10-database.md#967-sql-reporting--how-do-you-compare-the-previous-month)
  چطور داده گزارش ماه جاری را با ماه قبلی مقایسه کنیم؟
- [968. SQL reporting — How do you compute a running sum?](topics/10-database.md#968-sql-reporting--how-do-you-compute-a-running-sum)
  چطور جمع تجمعی ردیف‌ها را حساب کنیم؟
- [969. Common SQL tasks — How do you find duplicate emails?](topics/10-database.md#969-common-sql-tasks--how-do-you-find-duplicate-emails)
  چطور ایمیل‌های تکراری را با SQL پیدا کنیم؟
- [970. Common SQL tasks — How do you find customers without orders?](topics/10-database.md#970-common-sql-tasks--how-do-you-find-customers-without-orders)
  چطور مشتریان بدون سفارش را پیدا کنیم؟
- [971. Common SQL tasks — How do you find the second distinct salary?](topics/10-database.md#971-common-sql-tasks--how-do-you-find-the-second-distinct-salary)
  چطور دومین حقوق متمایز را پیدا کنیم؟
- [972. Common SQL tasks — How do you find top three products per category?](topics/10-database.md#972-common-sql-tasks--how-do-you-find-top-three-products-per-category)
  چطور سه محصول برتر هر دسته را پیدا کنیم؟
- [973. Common SQL tasks — UNION or UNION ALL?](topics/10-database.md#973-common-sql-tasks--union-or-union-all)
  تفاوت UNION و UNION ALL چیست؟

### ACID and transactions (6)

**Keywords** ACID · transaction · savepoint · rollback · commit · اتمیک · تراکنش

- [117. How does ACID apply to a bank transfer?](topics/10-database.md#117-how-does-acid-apply-to-a-bank-transfer) ★
  ACID را با انتقال پول توضیح دهید.
- [974. Transaction boundaries — What does BEGIN establish?](topics/10-database.md#974-transaction-boundaries--what-does-begin-establish)
  BEGIN در SQL چه مرزی ایجاد می‌کند؟
- [975. Transaction boundaries — What is a savepoint?](topics/10-database.md#975-transaction-boundaries--what-is-a-savepoint)
  Savepoint در تراکنش چیست؟
- [976. Transaction boundaries — What if an SQL statement fails in PostgreSQL?](topics/10-database.md#976-transaction-boundaries--what-if-an-sql-statement-fails-in-postgresql)
  اگر یک دستور SQL در تراکنش PostgreSQL شکست بخورد چه می‌شود؟
- [977. Transaction boundaries — Why avoid network calls inside transactions?](topics/10-database.md#977-transaction-boundaries--why-avoid-network-calls-inside-transactions)
  چرا تماس شبکه را داخل تراکنش باز انجام ندهیم؟
- [978. Transaction boundaries — Can a lost commit response be retried blindly?](topics/10-database.md#978-transaction-boundaries--can-a-lost-commit-response-be-retried-blindly)
  اگر پاسخ Commit گم شود، آیا می‌توان تراکنش را بدون بررسی تکرار کرد؟

### Isolation, locks and MVCC (17)

**Keywords** isolation · read committed · repeatable read · serializable · deadlock · lock · MVCC · VACUUM · بن بست · قفل · سطح ایزولیشن

- [118. How do PostgreSQL transaction isolation levels differ?](topics/10-database.md#118-how-do-postgresql-transaction-isolation-levels-differ) ★
  سطوح Isolation چه فرقی دارند؟
- [119. How do deadlocks arise and how can you prevent them?](topics/10-database.md#119-how-do-deadlocks-arise-and-how-can-you-prevent-them) ★
  Deadlock چگونه ایجاد و مهار می‌شود؟
- [979. Isolation anomalies — What is a dirty read?](topics/10-database.md#979-isolation-anomalies--what-is-a-dirty-read)
  Dirty Read چیست؟
- [980. Isolation anomalies — What is a non-repeatable read?](topics/10-database.md#980-isolation-anomalies--what-is-a-non-repeatable-read)
  Non-Repeatable Read چیست؟
- [981. Isolation anomalies — What is a phantom read?](topics/10-database.md#981-isolation-anomalies--what-is-a-phantom-read)
  Phantom Read چیست؟
- [982. Isolation anomalies — What is a lost update?](topics/10-database.md#982-isolation-anomalies--what-is-a-lost-update)
  Lost Update چیست؟
- [983. Isolation anomalies — What is write skew?](topics/10-database.md#983-isolation-anomalies--what-is-write-skew)
  Write Skew چیست؟
- [984. Locking — What does SELECT FOR UPDATE lock?](topics/10-database.md#984-locking--what-does-select-for-update-lock)
  SELECT FOR UPDATE چه چیزی را قفل می‌کند؟
- [985. Locking — Does FOR UPDATE block ordinary reads?](topics/10-database.md#985-locking--does-for-update-block-ordinary-reads)
  آیا FOR UPDATE خواندن معمولی را هم متوقف می‌کند؟
- [986. Locking — How does lock timeout differ from query timeout?](topics/10-database.md#986-locking--how-does-lock-timeout-differ-from-query-timeout)
  تفاوت lock_timeout و statement_timeout چیست؟
- [987. Locking — How do you find blockers?](topics/10-database.md#987-locking--how-do-you-find-blockers)
  چطور تراکنش مسدودکننده را پیدا کنیم؟
- [988. Locking — Does locking a missing row prevent insertion?](topics/10-database.md#988-locking--does-locking-a-missing-row-prevent-insertion)
  آیا قفل کردن ردیف ناموجود جلوی Insert را می‌گیرد؟
- [989. MVCC maintenance — What does MVCC provide?](topics/10-database.md#989-mvcc-maintenance--what-does-mvcc-provide) ★
  MVCC چه قابلیتی فراهم می‌کند؟
- [990. MVCC maintenance — Why do dead tuples accumulate?](topics/10-database.md#990-mvcc-maintenance--why-do-dead-tuples-accumulate)
  چرا Dead Tupleها جمع می‌شوند؟
- [991. MVCC maintenance — What does VACUUM reclaim?](topics/10-database.md#991-mvcc-maintenance--what-does-vacuum-reclaim)
  VACUUM چه فضایی را آزاد می‌کند؟
- [992. MVCC maintenance — Why can long transactions hurt cleanup?](topics/10-database.md#992-mvcc-maintenance--why-can-long-transactions-hurt-cleanup)
  چرا تراکنش طولانی پاک‌سازی نسخه‌های قبلی را عقب می‌اندازد؟
- [993. MVCC maintenance — Why avoid casual VACUUM FULL?](topics/10-database.md#993-mvcc-maintenance--why-avoid-casual-vacuum-full)
  چرا VACUUM FULL را بی‌مقدمه اجرا نکنیم؟

### Constraints and normalization (12)

**Keywords** primary key · foreign key · unique · CHECK · normalization · denormalization · 3NF · نرمال سازی · کلید خارجی

- [123. When should you denormalize data?](topics/10-database.md#123-when-should-you-denormalize-data)
  چه موقع داده را Denormalize می‌کنید؟
- [994. Constraints — Primary key or unique constraint?](topics/10-database.md#994-constraints--primary-key-or-unique-constraint)
  تفاوت Primary Key و Unique Constraint چیست؟
- [995. Constraints — How do you enforce per-tenant uniqueness?](topics/10-database.md#995-constraints--how-do-you-enforce-per-tenant-uniqueness)
  چطور یکتایی را در محدوده هر Tenant اعمال کنیم؟
- [996. Constraints — Why pair CHECK with NOT NULL?](topics/10-database.md#996-constraints--why-pair-check-with-not-null)
  چرا CHECK را با NOT NULL ترکیب کنیم؟
- [997. Constraints — When should deletion be restricted?](topics/10-database.md#997-constraints--when-should-deletion-be-restricted)
  چه زمانی حذف ردیف والد را محدود کنیم؟
- [998. Constraints — Does a foreign key create a child index automatically?](topics/10-database.md#998-constraints--does-a-foreign-key-create-a-child-index-automatically)
  آیا Foreign Key به‌طور خودکار روی ستون فرزند ایندکس می‌سازد؟
- [999. Normalization — What does first normal form address?](topics/10-database.md#999-normalization--what-does-first-normal-form-address)
  First Normal Form چه مشکلی را رفع می‌کند؟
- [1000. Normalization — What does second normal form remove?](topics/10-database.md#1000-normalization--what-does-second-normal-form-remove)
  Second Normal Form چه وابستگی‌ای را حذف می‌کند؟
- [1001. Normalization — What does third normal form target?](topics/10-database.md#1001-normalization--what-does-third-normal-form-target)
  Third Normal Form چه چیزی را هدف قرار می‌دهد؟
- [1002. Normalization — What is an update anomaly?](topics/10-database.md#1002-normalization--what-is-an-update-anomaly)
  Update Anomaly چیست؟
- [1003. Normalization — When is historical duplication correct?](topics/10-database.md#1003-normalization--when-is-historical-duplication-correct)
  چه زمانی تکرار اطلاعات تاریخی در جدول درست است؟
- [1989. How do primary keys and foreign keys differ?](topics/10-database.md#1989-how-do-primary-keys-and-foreign-keys-differ)
  تفاوت کلید اصلی (Primary Key) و کلید خارجی (Foreign Key) چیست؟

### Partitioning, replicas and recovery (11)

**Keywords** partition · replication · replica · primary · WAL · PITR · تقسیم داده · ریپلیکا · بازیابی

- [1004. Partitioning — How does partition pruning work?](topics/10-database.md#1004-partitioning--how-does-partition-pruning-work)
  Partition Pruning چطور عمل می‌کند؟
- [1005. Partitioning — Why partition by time?](topics/10-database.md#1005-partitioning--why-partition-by-time)
  چرا جدول را بر اساس زمان پارتیشن‌بندی کنیم؟
- [1006. Partitioning — What happens with too many partitions?](topics/10-database.md#1006-partitioning--what-happens-with-too-many-partitions)
  زیاد شدن تعداد پارتیشن‌ها چه هزینه‌ای دارد؟
- [1007. Partitioning — Does partitioning spread writes across servers?](topics/10-database.md#1007-partitioning--does-partitioning-spread-writes-across-servers)
  آیا Partitioning به‌تنهایی نوشتن را بین چند سرور پخش می‌کند؟
- [1008. Partitioning — How do you handle future timestamps?](topics/10-database.md#1008-partitioning--how-do-you-handle-future-timestamps)
  چطور داده با Timestamp خارج از بازه پارتیشن را مدیریت کنیم؟
- [1009. Replication — Logical or physical replication?](topics/10-database.md#1009-replication--logical-or-physical-replication) ★
  تفاوت Logical Replication و Physical Replication چیست؟
- [1010. Replication — Synchronous or asynchronous commit?](topics/10-database.md#1010-replication--synchronous-or-asynchronous-commit)
  فرق Synchronous Commit و Asynchronous Commit چیست؟
- [1011. Replication — How do you measure replica lag?](topics/10-database.md#1011-replication--how-do-you-measure-replica-lag)
  چطور Replica Lag را اندازه بگیریم؟
- [1012. Replication — Why can a replication slot fill disk?](topics/10-database.md#1012-replication--why-can-a-replication-slot-fill-disk)
  چرا Replication Slot می‌تواند دیسک را پر کند؟
- [1013. Replication — What is point-in-time recovery?](topics/10-database.md#1013-replication--what-is-point-in-time-recovery)
  Point-in-Time Recovery چیست؟
- [2017. How do you design retention, archival and deletion of sensitive data?](topics/10-database.md#2017-how-do-you-design-retention-archival-and-deletion-of-sensitive-data)
  چطور برای دادهٔ حساس سیاست نگهداری، آرشیو و حذف طراحی می‌کنی؟

### Connections and pooling (5)

**Keywords** connection pool · timeout · transaction pooling · PostgreSQL · کانکشن · استخر اتصال

- [1014. Connection pooling — What is the worst-case connection demand?](topics/10-database.md#1014-connection-pooling--what-is-the-worst-case-connection-demand)
  بدترین حالت تعداد Connectionهای دیتابیس را چطور حساب کنیم؟
- [1015. Connection pooling — What does pool wait time reveal?](topics/10-database.md#1015-connection-pooling--what-does-pool-wait-time-reveal)
  Pool Wait Time چه چیزی نشان می‌دهد؟
- [1016. Connection pooling — Why release connections in finally?](topics/10-database.md#1016-connection-pooling--why-release-connections-in-finally)
  چرا Connection را در finally آزاد کنیم؟
- [1017. Connection pooling — What is transaction pooling?](topics/10-database.md#1017-connection-pooling--what-is-transaction-pooling)
  Transaction Pooling چیست؟
- [1018. Connection pooling — Will increasing pool size always help?](topics/10-database.md#1018-connection-pooling--will-increasing-pool-size-always-help)
  آیا افزایش Pool Size همیشه مفید است؟

### SQL, NoSQL and data modeling (11)

**Keywords** SQL · NoSQL · MongoDB · document · OLTP · OLAP · materialized view · مدل داده · دیتابیس

- [120. How do you choose between SQL and NoSQL?](topics/10-database.md#120-how-do-you-choose-between-sql-and-nosql) ★
  SQL و NoSQL را چگونه انتخاب می‌کنید؟
- [1019. Document modeling — Embed or reference?](topics/10-database.md#1019-document-modeling--embed-or-reference)
  برای MongoDB رابطه را Embed کنیم یا Reference بدهیم؟
- [1020. Document modeling — Why avoid unbounded arrays?](topics/10-database.md#1020-document-modeling--why-avoid-unbounded-arrays)
  چرا از آرایه‌های بدون سقف داخل Document پرهیز کنیم؟
- [1021. Document modeling — How do you prevent duplicate document keys?](topics/10-database.md#1021-document-modeling--how-do-you-prevent-duplicate-document-keys)
  چطور از کلیدهای تکراری Document جلوگیری کنیم؟
- [1022. Document modeling — When is a single-document update enough?](topics/10-database.md#1022-document-modeling--when-is-a-single-document-update-enough)
  چه زمانی Update اتمیک یک Document کافی است؟
- [1023. Document modeling — Why validate flexible schemas?](topics/10-database.md#1023-document-modeling--why-validate-flexible-schemas)
  چرا Schema منعطف را هم اعتبارسنجی کنیم؟
- [1024. Data modeling choices — OLTP or OLAP?](topics/10-database.md#1024-data-modeling-choices--oltp-or-olap)
  تفاوت OLTP و OLAP چیست؟
- [1025. Data modeling choices — Row store or column store?](topics/10-database.md#1025-data-modeling-choices--row-store-or-column-store)
  تفاوت Row Store و Column Store چیست؟
- [1026. Data modeling choices — View or materialized view?](topics/10-database.md#1026-data-modeling-choices--view-or-materialized-view)
  تفاوت View و Materialized View چیست؟
- [1027. Data modeling choices — What is a star schema?](topics/10-database.md#1027-data-modeling-choices--what-is-a-star-schema)
  Star Schema چیست؟
- [1028. Data modeling choices — How do you check reporting correctness?](topics/10-database.md#1028-data-modeling-choices--how-do-you-check-reporting-correctness)
  چطور صحت گزارش‌های تجمیعی را بررسی کنیم؟

### Index and EXPLAIN essentials (9)

**Keywords** index · EXPLAIN · EXPLAIN ANALYZE · B-tree · composite index · Index Scan · Seq Scan · BUFFERS · پلن کوئری · ایندکس

- [1904. What is a database Index and how does it work?](topics/10-database.md#1904-what-is-a-database-index-and-how-does-it-work)
  Index در Database چیست و چگونه سرعت Query را بهبود می‌دهد؟
- [1905. What is EXPLAIN in PostgreSQL and how do you read the plan?](topics/10-database.md#1905-what-is-explain-in-postgresql-and-how-do-you-read-the-plan)
  EXPLAIN در PostgreSQL چیست و چطور Query Plan را تحلیل می‌کنید؟
- [1906. What is the difference between EXPLAIN and EXPLAIN ANALYZE?](topics/10-database.md#1906-what-is-the-difference-between-explain-and-explain-analyze)
  EXPLAIN با EXPLAIN ANALYZE چه تفاوتی دارد و BUFFERS چه اطلاعاتی می‌دهد؟
- [1916. What are clustered and non-clustered indexes?](topics/10-database.md#1916-what-are-clustered-and-non-clustered-indexes)
  تفاوت Clustered Index و Non-clustered Index چیست و PostgreSQL چگونه عمل می‌کند؟
- [1917. What is a Composite Index and how do you choose column order?](topics/10-database.md#1917-what-is-a-composite-index-and-how-do-you-choose-column-order)
  Composite Index چیست و ترتیب ستون‌های آن چه اهمیتی دارد؟
- [1918. How do B-tree, Hash, GIN, GiST and BRIN indexes differ in PostgreSQL?](topics/10-database.md#1918-how-do-b-tree-hash-gin-gist-and-brin-indexes-differ-in-postgresql)
  تفاوت Indexهای B-tree، Hash، GIN، GiST و BRIN در PostgreSQL چیست؟
- [1919. What is the difference between Seq Scan, Index Scan and Index Only Scan?](topics/10-database.md#1919-what-is-the-difference-between-seq-scan-index-scan-and-index-only-scan)
  تفاوت Seq Scan، Index Scan و Index Only Scan در Query Plan چیست؟
- [1920. How do you read actual rows, estimated rows, loops and cost in EXPLAIN ANALYZE?](topics/10-database.md#1920-how-do-you-read-actual-rows-estimated-rows-loops-and-cost-in-explain-analyze)
  در EXPLAIN ANALYZE، cost، rows، actual rows و loops چه مفهومی دارند؟
- [1937. How would you design indexes for a slow query in a real production project?](topics/10-database.md#1937-how-would-you-design-indexes-for-a-slow-query-in-a-real-production-project)
  در یک پروژه واقعی چگونه برای Query کند Index طراحی و نتیجه را بررسی می‌کنید؟

### Transaction and ACID essentials (8)

**Keywords** transaction · ACID · atomicity · consistency · isolation · durability · WAL · 2PC · bank transfer

- [1907. What is a Database Transaction?](topics/10-database.md#1907-what-is-a-database-transaction)
  Transaction در Database چیست و چه زمانی باید استفاده شود؟
- [1908. What is ACID in database transactions?](topics/10-database.md#1908-what-is-acid-in-database-transactions)
  ACID چیست و چهار خاصیت Atomicity، Consistency، Isolation و Durability چه مفهومی دارند؟
- [1921. What is Atomicity in ACID?](topics/10-database.md#1921-what-is-atomicity-in-acid)
  Atomicity در ACID چیست و چگونه از داده ناقص جلوگیری می‌کند؟
- [1922. What is Consistency in ACID?](topics/10-database.md#1922-what-is-consistency-in-acid)
  Consistency در ACID چیست و چه تفاوتی با Consistency در CAP دارد؟
- [1923. What is Isolation in ACID?](topics/10-database.md#1923-what-is-isolation-in-acid)
  Isolation در ACID چیست و چه ارتباطی با اجرای همزمان دارد؟
- [1924. What is Durability in ACID and what role does WAL play?](topics/10-database.md#1924-what-is-durability-in-acid-and-what-role-does-wal-play)
  Durability در ACID چیست و Write-Ahead Log چه نقشی دارد؟
- [1936. Can ACID transactions span multiple microservices or shards?](topics/10-database.md#1936-can-acid-transactions-span-multiple-microservices-or-shards)
  آیا Transaction دارای ACID می‌تواند بین چند Microservice یا Shard برقرار شود؟
- [1938. How would you implement a safe money transfer using a transaction?](topics/10-database.md#1938-how-would-you-implement-a-safe-money-transfer-using-a-transaction)
  چگونه انتقال وجه ایمن بین دو حساب را با Transaction، Lock و ACID پیاده‌سازی می‌کنید؟

### Isolation level essentials (5)

**Keywords** isolation level · read committed · repeatable read · serializable · write skew · 40001

- [1909. What is a Transaction Isolation Level?](topics/10-database.md#1909-what-is-a-transaction-isolation-level)
  Isolation Level چیست و چرا در Transactionهای همزمان اهمیت دارد؟
- [1925. How do the four normal transaction isolation levels compare in PostgreSQL?](topics/10-database.md#1925-how-do-the-four-normal-transaction-isolation-levels-compare-in-postgresql)
  چهار سطح Isolation Level در PostgreSQL از نظر Dirty Read، Non-repeatable Read و Phantom چه تفاوتی دارند؟
- [1926. What is the Read Committed isolation level?](topics/10-database.md#1926-what-is-the-read-committed-isolation-level)
  Read Committed چیست و چه Anomalyهایی در آن ممکن است رخ دهند؟
- [1927. What is the Repeatable Read isolation level in PostgreSQL?](topics/10-database.md#1927-what-is-the-repeatable-read-isolation-level-in-postgresql)
  Repeatable Read در PostgreSQL چیست و چه تفاوتی با Read Committed دارد؟
- [1928. What is the Serializable isolation level?](topics/10-database.md#1928-what-is-the-serializable-isolation-level)
  Serializable Isolation Level چیست و PostgreSQL چگونه آن را پیاده‌سازی می‌کند؟

### Locking and deadlock essentials (6)

**Keywords** lock · deadlock · optimistic · pessimistic · row lock · table lock · FOR UPDATE · NOWAIT · SKIP LOCKED · 40P01

- [1910. What is a database Lock and how does it work?](topics/10-database.md#1910-what-is-a-database-lock-and-how-does-it-work)
  Lock در Database چیست و چرا برای کنترل Concurrency استفاده می‌شود؟
- [1911. What is a database Deadlock and how do you prevent it?](topics/10-database.md#1911-what-is-a-database-deadlock-and-how-do-you-prevent-it)
  Deadlock در Database چیست و چه زمانی اتفاق می‌افتد؟
- [1929. What is the difference between Optimistic and Pessimistic Locking?](topics/10-database.md#1929-what-is-the-difference-between-optimistic-and-pessimistic-locking)
  تفاوت Optimistic Locking و Pessimistic Locking چیست و کدام را انتخاب می‌کنید؟
- [1930. How do Row-level, Table-level and Advisory locks differ in PostgreSQL?](topics/10-database.md#1930-how-do-row-level-table-level-and-advisory-locks-differ-in-postgresql)
  تفاوت Row-level Lock، Table-level Lock و Advisory Lock در PostgreSQL چیست؟
- [1931. What do SELECT FOR UPDATE, NOWAIT and SKIP LOCKED do?](topics/10-database.md#1931-what-do-select-for-update-nowait-and-skip-locked-do)
  SELECT FOR UPDATE، NOWAIT و SKIP LOCKED چه کاری انجام می‌دهند؟
- [1932. How do you investigate lock waits and deadlocks in PostgreSQL?](topics/10-database.md#1932-how-do-you-investigate-lock-waits-and-deadlocks-in-postgresql)
  چطور Lock Wait و Deadlock در PostgreSQL را عیب‌یابی می‌کنید؟

### MVCC and vacuum essentials (2)

**Keywords** MVCC · multi version concurrency control · snapshot · VACUUM · dead tuple

- [1912. What is MVCC (Multi-Version Concurrency Control)?](topics/10-database.md#1912-what-is-mvcc-multi-version-concurrency-control)
  MVCC چیست و چگونه Read و Write همزمان را مدیریت می‌کند؟
- [1933. How does VACUUM relate to MVCC in PostgreSQL?](topics/10-database.md#1933-how-does-vacuum-relate-to-mvcc-in-postgresql)
  VACUUM چیست و چرا MVCC به آن نیاز دارد؟

### Replication, sharding and partitioning essentials (8)

**Keywords** replication · read replica · sharding · partitioning · partition pruning · shard key · replication lag · RPO

- [1913. What is Database Replication?](topics/10-database.md#1913-what-is-database-replication)
  Replication در Database چیست و چه کاربردی دارد؟
- [1914. What is Database Sharding?](topics/10-database.md#1914-what-is-database-sharding)
  Sharding در Database چیست و چرا برای Scaling استفاده می‌شود؟
- [1915. What is Database Partitioning in PostgreSQL?](topics/10-database.md#1915-what-is-database-partitioning-in-postgresql)
  Partitioning در Database چیست و چگونه با Partition Pruning کار می‌کند؟
- [1934. What is the difference between synchronous and asynchronous replication?](topics/10-database.md#1934-what-is-the-difference-between-synchronous-and-asynchronous-replication)
  تفاوت Synchronous Replication و Asynchronous Replication چیست؟
- [1935. How do Replication, Sharding and Partitioning differ?](topics/10-database.md#1935-how-do-replication-sharding-and-partitioning-differ)
  Replication، Sharding و Partitioning چه تفاوتی دارند و کدام برای چه نوع Scaling مناسب است؟
- [1939. How do you handle Replication Lag and read-your-writes consistency?](topics/10-database.md#1939-how-do-you-handle-replication-lag-and-read-your-writes-consistency)
  Replication Lag چیست و چطور تضمین می‌کنید کاربر تغییرات خودش را بعد از Write ببیند؟
- [1940. How do you choose a partition key and partition strategy for a large table?](topics/10-database.md#1940-how-do-you-choose-a-partition-key-and-partition-strategy-for-a-large-table)
  برای یک جدول بزرگ چگونه Partition Key و نوع Partitioning مناسب را تعیین می‌کنید؟
- [2049. How do you partition a multi-billion-row table by time or tenant?](topics/10-database.md#2049-how-do-you-partition-a-multi-billion-row-table-by-time-or-tenant)
  برای یک جدول چندمیلیاردی، partitioning را بر اساس زمان یا tenant بررسی کنید. partition pruning، local/global index، hot partition، retention و هزینه migration را تحلیل کنید.

## Caching and Redis

### Caching strategies and economics (15)

**Keywords** cache aside · write through · write behind · L1 · L2 · hit ratio · کش · نرخ هیت

- [124. How does cache-aside work and how do you limit stale reads?](topics/11-cache.md#124-how-does-cache-aside-work-and-how-do-you-limit-stale-reads-) ★
  Cache Aside چگونه کار می‌کند و چطور دادهٔ کهنه را کم کنیم؟
- [126. How do write-through and write-behind caching differ?](topics/11-cache.md#126-how-do-write-through-and-write-behind-caching-differ) ★
  Write Through و Write Behind چه فرقی دارند؟
- [128. When should you use local caching or Redis?](topics/11-cache.md#128-when-should-you-use-local-caching-or-redis) ★
  چه زمانی cache محلی و چه زمانی Redis؟
- [1029. Cache economics — How do you compute hit ratio?](topics/11-cache.md#1029-cache-economics--how-do-you-compute-hit-ratio)
  Cache Hit Ratio را چطور حساب کنیم؟
- [1030. Cache economics — How many database reads remain?](topics/11-cache.md#1030-cache-economics--how-many-database-reads-remain)
  بعد از Cache چه تعداد خواندن به دیتابیس می‌رسد؟
- [1031. Cache economics — What if hit ratio drops to 70 percent?](topics/11-cache.md#1031-cache-economics--what-if-hit-ratio-drops-to-70-percent)
  اگر Hit Ratio به هفتاد درصد برسد، بار DB چه تغییری می‌کند؟
- [1032. Cache economics — Why is hit ratio alone insufficient?](topics/11-cache.md#1032-cache-economics--why-is-hit-ratio-alone-insufficient)
  چرا Hit Ratio به‌تنهایی برای ارزیابی کش کافی نیست؟
- [1033. Cache economics — When is caching a net loss?](topics/11-cache.md#1033-cache-economics--when-is-caching-a-net-loss)
  چه زمانی هزینه کش از منفعتش بیشتر است؟
- [1119. Two-level caching — Why add an L1 cache?](topics/11-cache.md#1119-two-level-caching--why-add-an-l1-cache)
  چرا یک کش L1 جلوی Redis اضافه کنیم؟
- [1120. Two-level caching — How do you invalidate all L1 copies?](topics/11-cache.md#1120-two-level-caching--how-do-you-invalidate-all-l1-copies)
  چطور تمام نسخه‌های L1 کش را نامعتبر کنیم؟
- [1121. Two-level caching — How should L1 TTL relate to L2?](topics/11-cache.md#1121-two-level-caching--how-should-l1-ttl-relate-to-l2)
  TTL لایه اول چه نسبتی با L2 داشته باشد؟
- [1122. Two-level caching — What happens if Redis goes down?](topics/11-cache.md#1122-two-level-caching--what-happens-if-redis-goes-down)
  اگر Redis قطع شود چه می‌کنیم؟
- [1123. Two-level caching — How do you prevent cache recovery overload?](topics/11-cache.md#1123-two-level-caching--how-do-you-prevent-cache-recovery-overload)
  چطور هنگام بازگشت کش از بار اضافی روی DB جلوگیری کنیم؟
- [2015. How do you migrate a multi-terabyte cache without a miss storm?](topics/11-cache.md#2015-how-do-you-migrate-a-multi-terabyte-cache-without-a-miss-storm)
  چطور مهاجرت یک کش چندترابایتی با ترافیک بالا را بدون Miss Storm انجام می‌دهی؟
- [2016. How do you maintain consistency across CDN, process-local and Redis caches?](topics/11-cache.md#2016-how-do-you-maintain-consistency-across-cdn-process-local-and-redis-caches)
  چطور برای چند لایه کش شامل CDN، حافظهٔ محلی و Redis سیاست سازگاری تعیین می‌کنی؟

### Cache keys, TTL and invalidation (16)

**Keywords** cache key · TTL · expiry · invalidation · jitter · stale data · انقضا · کلید کش · حذف کش

- [1034. Cache keys — What belongs in the key?](topics/11-cache.md#1034-cache-keys--what-belongs-in-the-key) ★
  چه اطلاعاتی در Cache Key قرار بگیرد؟
- [1035. Cache keys — Why normalize query parameters?](topics/11-cache.md#1035-cache-keys--why-normalize-query-parameters)
  چرا پارامترهای Query را برای ساخت کلید نرمال می‌کنیم؟
- [1036. Cache keys — How do you migrate key formats?](topics/11-cache.md#1036-cache-keys--how-do-you-migrate-key-formats)
  چطور قالب Cache Key را مهاجرت دهیم؟
- [1037. Cache keys — Why avoid raw personal data in keys?](topics/11-cache.md#1037-cache-keys--why-avoid-raw-personal-data-in-keys)
  چرا داده شخصی خام را در کلید کش قرار ندهیم؟
- [1038. Cache keys — What causes key explosion?](topics/11-cache.md#1038-cache-keys--what-causes-key-explosion)
  چه چیزی باعث افزایش بی‌رویه تعداد کلیدها می‌شود؟
- [1039. Expiration — How do you pick a TTL?](topics/11-cache.md#1039-expiration--how-do-you-pick-a-ttl)
  TTL کش را چطور انتخاب کنیم؟
- [1040. Expiration — Absolute or sliding expiry?](topics/11-cache.md#1040-expiration--absolute-or-sliding-expiry)
  تفاوت Absolute Expiry و Sliding Expiry چیست؟
- [1041. Expiration — Why cap sliding expiration?](topics/11-cache.md#1041-expiration--why-cap-sliding-expiration)
  چرا برای Sliding Expiration سقف تعیین می‌کنیم؟
- [1042. Expiration — How do you add jitter safely?](topics/11-cache.md#1042-expiration--how-do-you-add-jitter-safely)
  چطور به TTL مقدار Jitter اضافه کنیم؟
- [1043. Expiration — Does a short TTL prevent stale reads?](topics/11-cache.md#1043-expiration--does-a-short-ttl-prevent-stale-reads)
  آیا TTL کوتاه جلوی خواندن داده قدیمی را می‌گیرد؟
- [1044. Invalidation — Why invalidate after commit?](topics/11-cache.md#1044-invalidation--why-invalidate-after-commit)
  چرا Invalidation را بعد از Commit دیتابیس انجام می‌دهیم؟
- [1045. Invalidation — How do tags help?](topics/11-cache.md#1045-invalidation--how-do-tags-help)
  Tagهای کش چه کمکی به Invalidation می‌کنند؟
- [1046. Invalidation — When is namespace rotation cheaper?](topics/11-cache.md#1046-invalidation--when-is-namespace-rotation-cheaper)
  چه زمانی تغییر نسخه Namespace کش کم‌هزینه‌تر است؟
- [1047. Invalidation — What if invalidation delivery fails?](topics/11-cache.md#1047-invalidation--what-if-invalidation-delivery-fails) ★
  اگر پیام Invalidation نرسد چه کنیم؟
- [1048. Invalidation — How do you reject a late stale fill?](topics/11-cache.md#1048-invalidation--how-do-you-reject-a-late-stale-fill)
  چطور پر کردن دیرهنگام کش با داده قدیمی را رد کنیم؟
- [2051. How do you prevent cache poisoning and cross-tenant cache-key collisions?](topics/11-cache.md#2051-how-do-you-prevent-cache-poisoning-and-cross-tenant-cache-key-collisions)
  چگونه از cache poisoning، key collision منطقی، stampede و دسترسی tenant به داده cacheشده tenant دیگر جلوگیری می‌کنید؟ طراحی key و مرزهای امنیتی را شرح دهید.

### Stampede and negative caching (11)

**Keywords** stampede · penetration · avalanche · singleflight · Bloom filter · negative cache · استمپید · کش منفی

- [125. How do cache stampede, penetration and avalanche differ?](topics/11-cache.md#125-how-do-cache-stampede-penetration-and-avalanche-differ) ★
  Cache Stampede و Penetration و Avalanche چیست؟
- [1049. Stampede control — What does singleflight do?](topics/11-cache.md#1049-stampede-control--what-does-singleflight-do) ★
  Singleflight چه کاری انجام می‌دهد؟
- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods)
  آیا Lock محلی یک پردازش تمام Podها را محافظت می‌کند؟
- [1051. Stampede control — How does stale-while-revalidate work?](topics/11-cache.md#1051-stampede-control--how-does-stale-while-revalidate-work)
  Stale-While-Revalidate چطور عمل می‌کند؟
- [1052. Stampede control — What is early refresh?](topics/11-cache.md#1052-stampede-control--what-is-early-refresh)
  Early Refresh چیست؟
- [1053. Stampede control — What should waiters do on timeout?](topics/11-cache.md#1053-stampede-control--what-should-waiters-do-on-timeout)
  درخواست‌های منتظر بازسازی کش هنگام Timeout چه کار کنند؟
- [1054. Negative caching — What is a negative entry?](topics/11-cache.md#1054-negative-caching--what-is-a-negative-entry)
  Negative Cache Entry چیست؟
- [1055. Negative caching — Why distinguish missing from unavailable?](topics/11-cache.md#1055-negative-caching--why-distinguish-missing-from-unavailable)
  چرا نبودن داده را از در دسترس نبودن دیتابیس جدا کنیم؟
- [1056. Negative caching — What if the product is created later?](topics/11-cache.md#1056-negative-caching--what-if-the-product-is-created-later)
  اگر محصولی که قبلاً وجود نداشت بعداً ساخته شود چه کنیم؟
- [1057. Negative caching — How does a Bloom filter help?](topics/11-cache.md#1057-negative-caching--how-does-a-bloom-filter-help)
  Bloom Filter چطور به Negative Caching کمک می‌کند؟
- [1058. Negative caching — Why protect against random miss traffic?](topics/11-cache.md#1058-negative-caching--why-protect-against-random-miss-traffic)
  چرا در برابر درخواست شناسه‌های تصادفی و Miss زیاد محدودیت بگذاریم؟

### Redis data structures (15)

**Keywords** Redis · SET NX · INCR · MGET · hash · set · sorted set · leaderboard · ZRANGE · ردیس · رتبه بندی

- [1059. Redis strings — Why prefer INCR to GET plus SET?](topics/11-cache.md#1059-redis-strings--why-prefer-incr-to-get-plus-set)
  چرا INCR بهتر از GET و بعد SET است؟
- [1060. Redis strings — What does SET NX do?](topics/11-cache.md#1060-redis-strings--what-does-set-nx-do)
  گزینه NX در SET ردیس چه کاری انجام می‌دهد؟
- [1061. Redis strings — How do you create a key with a TTL atomically?](topics/11-cache.md#1061-redis-strings--how-do-you-create-a-key-with-a-ttl-atomically)
  چطور کلید دارای TTL را اتمیک بسازیم؟
- [1062. Redis strings — What happens to TTL on ordinary SET overwrite?](topics/11-cache.md#1062-redis-strings--what-happens-to-ttl-on-ordinary-set-overwrite)
  هنگام بازنویسی کلید با SET معمولی چه اتفاقی برای TTL می‌افتد؟
- [1063. Redis strings — When is MGET useful?](topics/11-cache.md#1063-redis-strings--when-is-mget-useful)
  چه زمانی MGET مفید است؟
- [1064. Redis collections — When should you use a hash?](topics/11-cache.md#1064-redis-collections--when-should-you-use-a-hash)
  چه زمانی از Hash در Redis استفاده کنیم؟
- [1065. Redis collections — Why use a set?](topics/11-cache.md#1065-redis-collections--why-use-a-set)
  Redis Set چه کاربردی دارد؟
- [1066. Redis collections — When does a sorted set fit?](topics/11-cache.md#1066-redis-collections--when-does-a-sorted-set-fit)
  Sorted Set برای چه نوع داده‌ای مناسب است؟
- [1067. Redis collections — Why cap a list?](topics/11-cache.md#1067-redis-collections--why-cap-a-list)
  چرا اندازه Redis List را محدود کنیم؟
- [1068. Redis collections — What is HyperLogLog good for?](topics/11-cache.md#1068-redis-collections--what-is-hyperloglog-good-for)
  HyperLogLog چه کاربردی دارد؟
- [1069. Leaderboard — How do you increment a score?](topics/11-cache.md#1069-leaderboard--how-do-you-increment-a-score)
  چطور امتیاز یک عضو Sorted Set را افزایش دهیم؟
- [1070. Leaderboard — How do you get the highest scores?](topics/11-cache.md#1070-leaderboard--how-do-you-get-the-highest-scores)
  چطور بالاترین امتیازها را در Leaderboard بگیریم؟
- [1071. Leaderboard — How do you return a player's rank?](topics/11-cache.md#1071-leaderboard--how-do-you-return-a-players-rank)
  چطور رتبه یک بازیکن را برگردانیم؟
- [1072. Leaderboard — How are equal scores handled?](topics/11-cache.md#1072-leaderboard--how-are-equal-scores-handled)
  در صورت برابری Scoreها ترتیب اعضا چطور تعیین می‌شود؟
- [1073. Leaderboard — How do you avoid scoring a replay twice?](topics/11-cache.md#1073-leaderboard--how-do-you-avoid-scoring-a-replay-twice)
  چطور از ثبت دوباره امتیاز یک بازی جلوگیری کنیم؟

### Redis pipelines and transactions (15)

**Keywords** pipeline · MULTI · EXEC · WATCH · Lua · distributed lock · lease · fencing · تراکنش ردیس · قفل توزیع شده

- [1074. Pipelining — What does pipelining reduce?](topics/11-cache.md#1074-pipelining--what-does-pipelining-reduce)
  Pipelining در Redis چه هزینه‌ای را کم می‌کند؟
- [1075. Pipelining — Does a pipeline provide atomicity?](topics/11-cache.md#1075-pipelining--does-a-pipeline-provide-atomicity)
  آیا Pipeline اتمیک است؟
- [1076. Pipelining — Why bound pipeline size?](topics/11-cache.md#1076-pipelining--why-bound-pipeline-size)
  چرا اندازه Pipeline را محدود کنیم؟
- [1077. Pipelining — Can pipelining solve dependent reads?](topics/11-cache.md#1077-pipelining--can-pipelining-solve-dependent-reads)
  آیا Pipeline مشکل Readهای وابسته به هم را حل می‌کند؟
- [1078. Pipelining — How do you handle partial failure?](topics/11-cache.md#1078-pipelining--how-do-you-handle-partial-failure)
  اگر بخشی از دستورات Pipeline شکست بخورد چه کنیم؟
- [1079. Redis transactions — What does MULTI do?](topics/11-cache.md#1079-redis-transactions--what-does-multi-do) ★
  دستور MULTI در Redis چه کاری انجام می‌دهد؟
- [1080. Redis transactions — What does WATCH provide?](topics/11-cache.md#1080-redis-transactions--what-does-watch-provide)
  WATCH در تراکنش Redis چه کاربردی دارد؟
- [1081. Redis transactions — How do you handle an aborted EXEC?](topics/11-cache.md#1081-redis-transactions--how-do-you-handle-an-aborted-exec)
  اگر EXEC لغو شد چه کنیم؟
- [1082. Redis transactions — Does Redis roll back runtime command errors?](topics/11-cache.md#1082-redis-transactions--does-redis-roll-back-runtime-command-errors)
  آیا Redis تغییرات تراکنش را در صورت خطای زمان اجرا Rollback می‌کند؟
- [1083. Redis transactions — When is a short Lua script appropriate?](topics/11-cache.md#1083-redis-transactions--when-is-a-short-lua-script-appropriate)
  چه زمانی اسکریپت کوتاه Lua مناسب است؟
- [1084. Lease safety — Why store an owner token?](topics/11-cache.md#1084-lease-safety--why-store-an-owner-token)
  چرا Owner Token را در قفل توزیع‌شده ذخیره کنیم؟
- [1085. Lease safety — Why is GET followed by DEL unsafe?](topics/11-cache.md#1085-lease-safety--why-is-get-followed-by-del-unsafe)
  چرا GET و بعد DEL برای آزادسازی قفل خطرناک است؟
- [1086. Lease safety — Why does a lease need expiration?](topics/11-cache.md#1086-lease-safety--why-does-a-lease-need-expiration)
  چرا Lease باید Expiration داشته باشد؟
- [1087. Lease safety — Can renewal alone guarantee correctness?](topics/11-cache.md#1087-lease-safety--can-renewal-alone-guarantee-correctness)
  آیا تمدید Lease به‌تنهایی صحت عملیات را تضمین می‌کند؟
- [1088. Lease safety — What protects a critical financial update?](topics/11-cache.md#1088-lease-safety--what-protects-a-critical-financial-update)
  چه چیزی از تغییر حساس مالی محافظت می‌کند؟

### Redis persistence and HA (16)

**Keywords** RDB · AOF · Sentinel · replica · Redis Cluster · CROSSSLOT · hash slot · MOVED · ASK · ماندگاری · کلاستر ردیس

- [1089. Redis persistence — What is RDB?](topics/11-cache.md#1089-redis-persistence--what-is-rdb)
  RDB در Redis چیست؟
- [1090. Redis persistence — What is AOF?](topics/11-cache.md#1090-redis-persistence--what-is-aof)
  AOF در Redis چیست؟
- [1091. Redis persistence — What does fsync policy trade off?](topics/11-cache.md#1091-redis-persistence--what-does-fsync-policy-trade-off)
  سیاست fsync چه توازنی ایجاد می‌کند؟
- [1092. Redis persistence — Why rewrite AOF?](topics/11-cache.md#1092-redis-persistence--why-rewrite-aof)
  چرا AOF را Rewrite می‌کنیم؟
- [1093. Redis persistence — When can persistence be disabled?](topics/11-cache.md#1093-redis-persistence--when-can-persistence-be-disabled)
  چه زمانی Persistence را غیرفعال کنیم؟
- [1094. Redis high availability — What does Sentinel manage?](topics/11-cache.md#1094-redis-high-availability--what-does-sentinel-manage)
  Redis Sentinel چه چیزی را مدیریت می‌کند؟
- [1095. Redis high availability — Does Sentinel shard keys?](topics/11-cache.md#1095-redis-high-availability--does-sentinel-shard-keys) ★
  آیا Sentinel کلیدها را Shard می‌کند؟
- [1096. Redis high availability — Can a replica return stale data?](topics/11-cache.md#1096-redis-high-availability--can-a-replica-return-stale-data)
  آیا Replica می‌تواند داده قدیمی برگرداند؟
- [1097. Redis high availability — How should clients handle a primary change?](topics/11-cache.md#1097-redis-high-availability--how-should-clients-handle-a-primary-change)
  Client هنگام تغییر Primary چه کاری انجام دهد؟
- [1098. Redis high availability — Why can an acknowledged key disappear?](topics/11-cache.md#1098-redis-high-availability--why-can-an-acknowledged-key-disappear)
  چرا ممکن است کلیدی که نوشتنش تأیید شده ناپدید شود؟
- [1099. Redis Cluster — What is a hash slot?](topics/11-cache.md#1099-redis-cluster--what-is-a-hash-slot)
  Hash Slot در Redis Cluster چیست؟
- [1100. Redis Cluster — What does CROSSSLOT mean?](topics/11-cache.md#1100-redis-cluster--what-does-crossslot-mean)
  خطای CROSSSLOT چه معنی دارد؟
- [1101. Redis Cluster — How do hash tags help?](topics/11-cache.md#1101-redis-cluster--how-do-hash-tags-help)
  Hash Tag در Redis Cluster چه کمکی می‌کند؟
- [1102. Redis Cluster — Why avoid one global hash tag?](topics/11-cache.md#1102-redis-cluster--why-avoid-one-global-hash-tag)
  چرا برای همه کلیدها یک Hash Tag مشترک استفاده نکنیم؟
- [1103. Redis Cluster — How do MOVED and ASK differ?](topics/11-cache.md#1103-redis-cluster--how-do-moved-and-ask-differ)
  تفاوت MOVED و ASK چیست؟
- [2014. How do you govern Redis usage for disposable caches and critical financial state?](topics/11-cache.md#2014-how-do-you-govern-redis-usage-for-disposable-caches-and-critical-financial-state)
  چند تیم از Redis هم برای کش موقت و هم برای وضعیت مالی استفاده می‌کنند. چه سیاست معماری می‌گذاری؟

### Eviction and diagnostics (12)

**Keywords** eviction · LRU · LFU · maxmemory · SLOWLOG · SCAN · hot key · حذف کلید · حافظه ردیس

- [127. How do TTL, eviction, LRU and LFU differ?](topics/11-cache.md#127-how-do-ttl-eviction-lru-and-lfu-differ) ★
  تفاوت TTL و Eviction و LRU و LFU چیست؟
- [1104. Eviction policy — How does allkeys-lru choose candidates?](topics/11-cache.md#1104-eviction-policy--how-does-allkeys-lru-choose-candidates)
  allkeys-lru چطور کلید حذف‌شدنی را انتخاب می‌کند؟
- [1105. Eviction policy — How does volatile-lru differ?](topics/11-cache.md#1105-eviction-policy--how-does-volatile-lru-differ)
  تفاوت volatile-lru و allkeys-lru چیست؟
- [1106. Eviction policy — What does noeviction do?](topics/11-cache.md#1106-eviction-policy--what-does-noeviction-do)
  سیاست noeviction چه کاری انجام می‌دهد؟
- [1107. Eviction policy — When does LFU beat LRU?](topics/11-cache.md#1107-eviction-policy--when-does-lfu-beat-lru)
  LFU چه زمانی از LRU بهتر است؟
- [1108. Eviction policy — Why monitor evicted and expired separately?](topics/11-cache.md#1108-eviction-policy--why-monitor-evicted-and-expired-separately)
  چرا evicted_keys و expired_keys را جدا پایش کنیم؟
- [1109. Cache diagnostics — What does SLOWLOG measure?](topics/11-cache.md#1109-cache-diagnostics--what-does-slowlog-measure)
  دستور SLOWLOG در Redis چه زمانی را اندازه می‌گیرد؟
- [1110. Cache diagnostics — Why can large values hurt latency?](topics/11-cache.md#1110-cache-diagnostics--why-can-large-values-hurt-latency)
  چرا Valueهای حجیم باعث Latency بالا می‌شوند؟
- [1111. Cache diagnostics — Why prefer SCAN over KEYS in a live service?](topics/11-cache.md#1111-cache-diagnostics--why-prefer-scan-over-keys-in-a-live-service)
  چرا در سرویس فعال به‌جای KEYS از SCAN استفاده کنیم؟
- [1112. Cache diagnostics — How do you isolate client-side delay?](topics/11-cache.md#1112-cache-diagnostics--how-do-you-isolate-client-side-delay)
  چطور کندی سمت Client را از کندی Redis جدا کنیم؟
- [1113. Cache diagnostics — How do you identify a hot key?](topics/11-cache.md#1113-cache-diagnostics--how-do-you-identify-a-hot-key)
  چطور Hot Key را تشخیص دهیم؟
- [2050. How do Redis volatile-lru, allkeys-lru, volatile-ttl and noeviction differ?](topics/11-cache.md#2050-how-do-redis-volatile-lru-allkeys-lru-volatile-ttl-and-noeviction-differ)
  Redis eviction policyهای volatile-lru، allkeys-lru، volatile-ttl و noeviction چه تفاوتی دارند؟ برای cache عمومی و داده‌ای که از دست رفتن آن مجاز نیست چه سیاستی مناسب است؟

### HTTP caching (5)

**Keywords** HTTP cache · Cache-Control · no-store · no-cache · max-age · s-maxage · CDN · کش http

- [1114. HTTP cache — What does private mean?](topics/11-cache.md#1114-http-cache--what-does-private-mean)
  دستور private در Cache-Control چه معنی دارد؟
- [1115. HTTP cache — no-store or no-cache?](topics/11-cache.md#1115-http-cache--no-store-or-no-cache)
  تفاوت no-store و no-cache چیست؟
- [1116. HTTP cache — max-age or s-maxage?](topics/11-cache.md#1116-http-cache--max-age-or-s-maxage)
  تفاوت max-age و s-maxage چیست؟
- [1117. HTTP cache — What does Age indicate?](topics/11-cache.md#1117-http-cache--what-does-age-indicate)
  هدر Age چه چیزی را نشان می‌دهد؟
- [1118. HTTP cache — What does stale-if-error allow?](topics/11-cache.md#1118-http-cache--what-does-stale-if-error-allow)
  stale-if-error چه کاری انجام می‌دهد؟

## Design Patterns and Modular Architecture

### SOLID principles (35)

**Keywords** SOLID · SRP · OCP · LSP · ISP · DIP · dependency inversion · composition root · service locator · سالید · اصول طراحی

- [129. How do you apply SOLID to a payment service?](topics/12-patterns.md#129-how-do-you-apply-solid-to-a-payment-service-) ★
  SOLID را در یک مثال پرداخت توضیح دهید.
- [1124. Single responsibility — What is a reason to change?](topics/12-patterns.md#1124-single-responsibility--what-is-a-reason-to-change)
  در اصل SRP منظور از علت تغییر چیست؟
- [1125. Single responsibility — How do you split the service?](topics/12-patterns.md#1125-single-responsibility--how-do-you-split-the-service)
  چطور یک سرویس دارای چند مسئولیت را تقسیم کنیم؟
- [1126. Single responsibility — Does SRP mean one method per class?](topics/12-patterns.md#1126-single-responsibility--does-srp-mean-one-method-per-class)
  آیا SRP یعنی هر کلاس فقط یک متد داشته باشد؟
- [1127. Single responsibility — How do you spot low cohesion?](topics/12-patterns.md#1127-single-responsibility--how-do-you-spot-low-cohesion)
  چطور Cohesion پایین یک کلاس را تشخیص دهیم؟
- [1128. Single responsibility — When is splitting harmful?](topics/12-patterns.md#1128-single-responsibility--when-is-splitting-harmful)
  چه زمانی خرد کردن کلاس ضرر دارد؟
- [1129. Open closed principle — What should remain stable?](topics/12-patterns.md#1129-open-closed-principle--what-should-remain-stable)
  در اصل Open/Closed چه بخشی از کد باید ثابت بماند؟
- [1130. Open closed principle — How do new policies register?](topics/12-patterns.md#1130-open-closed-principle--how-do-new-policies-register)
  چطور سیاست جدید تخفیف را ثبت کنیم؟
- [1131. Open closed principle — Does OCP forbid code changes?](topics/12-patterns.md#1131-open-closed-principle--does-ocp-forbid-code-changes)
  آیا OCP هر نوع تغییر کد را ممنوع می‌کند؟
- [1132. Open closed principle — When is a switch clearer?](topics/12-patterns.md#1132-open-closed-principle--when-is-a-switch-clearer)
  چه زمانی switch از الگوی Strategy ساده‌تر است؟
- [1133. Open closed principle — How do you test extensions?](topics/12-patterns.md#1133-open-closed-principle--how-do-you-test-extensions)
  چطور پیاده‌سازی‌های جدید یک قرارداد را تست کنیم؟
- [1134. Liskov substitution — What is substitutability?](topics/12-patterns.md#1134-liskov-substitution--what-is-substitutability)
  Substitutability در اصل Liskov چیست؟
- [1135. Liskov substitution — Why avoid stronger preconditions?](topics/12-patterns.md#1135-liskov-substitution--why-avoid-stronger-preconditions)
  چرا پیاده‌سازی فرزند نباید پیش‌شرط قوی‌تری داشته باشد؟
- [1136. Liskov substitution — Why avoid weaker postconditions?](topics/12-patterns.md#1136-liskov-substitution--why-avoid-weaker-postconditions)
  Postcondition در LSP چیست و چرا پیاده‌سازی جدید نباید تضمین نتیجه را ضعیف‌تر کند؟
- [1137. Liskov substitution — How can exceptions violate a contract?](topics/12-patterns.md#1137-liskov-substitution--how-can-exceptions-violate-a-contract)
  Exception چطور باعث نقض اصل LSP و قرارداد کلاس پایه می‌شود؟
- [1138. Liskov substitution — How do contract tests help?](topics/12-patterns.md#1138-liskov-substitution--how-do-contract-tests-help)
  Contract Test چطور در بررسی اصل Liskov کمک می‌کند؟
- [1139. Interface segregation — Why avoid a large gateway interface?](topics/12-patterns.md#1139-interface-segregation--why-avoid-a-large-gateway-interface)
  چرا از Interface بسیار بزرگ برای Gateway پرهیز کنیم؟
- [1140. Interface segregation — How would you define capabilities?](topics/12-patterns.md#1140-interface-segregation--how-would-you-define-capabilities)
  چطور قابلیت‌های مختلف را در Interfaceهای جدا تعریف کنیم؟
- [1141. Interface segregation — Can one class implement both?](topics/12-patterns.md#1141-interface-segregation--can-one-class-implement-both)
  آیا یک کلاس می‌تواند هر دو Interface را پیاده کند؟
- [1142. Interface segregation — Why avoid throwing unsupported by default?](topics/12-patterns.md#1142-interface-segregation--why-avoid-throwing-unsupported-by-default)
  چرا در ISP نباید Interface را با متدهایی پیاده کنیم که همیشه UnsupportedError می‌دهند؟
- [1143. Interface segregation — What changes in unit tests?](topics/12-patterns.md#1143-interface-segregation--what-changes-in-unit-tests)
  تفکیک Interface در ISP چگونه نوشتن Mock و Unit Test را آسان‌تر می‌کند؟
- [1144. Dependency inversion — Which dependency should be inverted?](topics/12-patterns.md#1144-dependency-inversion--which-dependency-should-be-inverted)
  در DIP دقیقاً جهت کدام وابستگی تغییر می‌کند؟
- [1145. Dependency inversion — Is DI the same as DIP?](topics/12-patterns.md#1145-dependency-inversion--is-di-the-same-as-dip) ★
  آیا DI و DIP یک مفهوم هستند؟
- [1146. Dependency inversion — What is the composition root?](topics/12-patterns.md#1146-dependency-inversion--what-is-the-composition-root)
  Composition Root چیست و در NestJS وابستگی‌ها کجا به هم متصل می‌شوند؟
- [1147. Dependency inversion — How does a service locator differ?](topics/12-patterns.md#1147-dependency-inversion--how-does-a-service-locator-differ)
  Service Locator چه تفاوتی با Constructor Injection دارد؟
- [1148. Dependency inversion — When is an abstraction unnecessary?](topics/12-patterns.md#1148-dependency-inversion--when-is-an-abstraction-unnecessary)
  چه زمانی Abstraction اضافه لازم نیست؟
- [1835. What is SOLID and what problem does it solve?](topics/12-patterns.md#1835-what-is-solid-and-what-problem-does-it-solve)
  SOLID چیست و پنج اصل آن چه مشکلی را حل می‌کنند؟
- [1836. What is the Single Responsibility Principle (SRP)?](topics/12-patterns.md#1836-what-is-the-single-responsibility-principle-srp)
  Single Responsibility Principle یا SRP چیست؟
- [1837. What is the Open/Closed Principle (OCP)?](topics/12-patterns.md#1837-what-is-the-openclosed-principle-ocp)
  Open/Closed Principle یا OCP چیست و چگونه در Backend رعایت می‌شود؟
- [1838. What is the Liskov Substitution Principle (LSP)?](topics/12-patterns.md#1838-what-is-the-liskov-substitution-principle-lsp)
  Liskov Substitution Principle یا LSP چیست و چه زمانی نقض می‌شود؟
- [1839. What is the Interface Segregation Principle (ISP)?](topics/12-patterns.md#1839-what-is-the-interface-segregation-principle-isp)
  Interface Segregation Principle یا ISP چیست و چه مزیتی دارد؟
- [1840. What is the Dependency Inversion Principle (DIP)?](topics/12-patterns.md#1840-what-is-the-dependency-inversion-principle-dip)
  Dependency Inversion Principle یا DIP چیست و Dependency چگونه معکوس می‌شود؟
- [1893. How would you fix an interface that violates LSP and ISP?](topics/12-patterns.md#1893-how-would-you-fix-an-interface-that-violates-lsp-and-isp)
  اگر بعضی Providerها متدهای یک Interface را پشتیبانی نکنند، چطور LSP و ISP را رعایت می‌کنید؟
- [1898. What is a Service Locator and why is constructor injection often preferable?](topics/12-patterns.md#1898-what-is-a-service-locator-and-why-is-constructor-injection-often-preferable)
  Service Locator چیست و چه تفاوتی با Constructor Injection دارد؟
- [1901. What is Dependency Injection as a design pattern?](topics/12-patterns.md#1901-what-is-dependency-injection-as-a-design-pattern)
  Dependency Injection به‌عنوان Design Pattern چیست و چه چیزی را از کلاس جدا می‌کند؟

### Strategy and State (14)

**Keywords** strategy · state · state machine · transition · استراتژی · وضعیت

- [1149. Strategy — What varies in Strategy?](topics/12-patterns.md#1149-strategy--what-varies-in-strategy)
  در الگوی Strategy کدام قسمت تغییر می‌کند؟
- [1150. Strategy — Who selects the strategy?](topics/12-patterns.md#1150-strategy--who-selects-the-strategy)
  چه بخشی Strategy مناسب را انتخاب می‌کند؟
- [1151. Strategy — Can a function be a strategy?](topics/12-patterns.md#1151-strategy--can-a-function-be-a-strategy)
  آیا یک تابع می‌تواند Strategy باشد؟
- [1152. Strategy — How do you handle an unknown strategy?](topics/12-patterns.md#1152-strategy--how-do-you-handle-an-unknown-strategy)
  با Strategy ناشناخته چه کنیم؟
- [1153. Strategy — Strategy or State?](topics/12-patterns.md#1153-strategy--strategy-or-state)
  تفاوت Strategy و State چیست؟
- [1154. State machine — How do you model allowed transitions?](topics/12-patterns.md#1154-state-machine--how-do-you-model-allowed-transitions) ★
  چطور گذارهای مجاز State Machine را مدل کنیم؟
- [1155. State machine — Why avoid many boolean flags?](topics/12-patterns.md#1155-state-machine--why-avoid-many-boolean-flags)
  چرا به‌جای چند Boolean از وضعیت صریح استفاده کنیم؟
- [1156. State machine — How do you protect transitions under concurrency?](topics/12-patterns.md#1156-state-machine--how-do-you-protect-transitions-under-concurrency)
  چطور State Transition را در برابر رقابت هم‌زمان محافظت کنیم؟
- [1157. State machine — What should happen on duplicate transitions?](topics/12-patterns.md#1157-state-machine--what-should-happen-on-duplicate-transitions)
  در صورت تکرار یک Transition چه اتفاقی بیفتد؟
- [1158. State machine — When is a transition table enough?](topics/12-patterns.md#1158-state-machine--when-is-a-transition-table-enough)
  چه زمانی جدول Transition کافی است؟
- [1860. What is the Strategy design pattern?](topics/12-patterns.md#1860-what-is-the-strategy-design-pattern)
  Strategy Design Pattern چیست و چه زمانی به‌جای if و switch مناسب است؟
- [1861. What is the State design pattern?](topics/12-patterns.md#1861-what-is-the-state-design-pattern)
  State Design Pattern چیست و با State Machine چه ارتباطی دارد؟
- [1888. How would you prevent concurrent invalid state transitions in a State Pattern?](topics/12-patterns.md#1888-how-would-you-prevent-concurrent-invalid-state-transitions-in-a-state-pattern)
  چطور در State Pattern از Transition ناسازگار تحت Concurrency زیاد جلوگیری می‌کنید؟
- [1890. How do you choose between Strategy, State and Command in a real workflow?](topics/12-patterns.md#1890-how-do-you-choose-between-strategy-state-and-command-in-a-real-workflow)
  در یک Workflow واقعی چگونه بین Strategy، State و Command تصمیم می‌گیرید؟

### Factories and Builder (15)

**Keywords** factory method · abstract factory · simple factory · builder · prototype · fluent interface · فکتوری · بیلدر

- [1159. Factories — What does a simple factory centralize?](topics/12-patterns.md#1159-factories--what-does-a-simple-factory-centralize)
  Simple Factory چه تصمیمی را متمرکز می‌کند؟
- [1160. Factories — How does Factory Method vary construction?](topics/12-patterns.md#1160-factories--how-does-factory-method-vary-construction) ★
  Factory Method چطور نوع شیء ساخته‌شده را تغییر می‌دهد؟
- [1161. Factories — What does Abstract Factory create?](topics/12-patterns.md#1161-factories--what-does-abstract-factory-create)
  Abstract Factory چه چیزی می‌سازد؟
- [1162. Factories — Factory or Builder?](topics/12-patterns.md#1162-factories--factory-or-builder)
  تفاوت Factory و Builder چیست؟
- [1163. Factories — Why avoid a factory per trivial class?](topics/12-patterns.md#1163-factories--why-avoid-a-factory-per-trivial-class)
  چرا برای هر کلاس ساده یک Factory جدا نسازیم؟
- [1164. Builder — Why use a builder?](topics/12-patterns.md#1164-builder--why-use-a-builder)
  چرا از Builder Pattern استفاده کنیم؟
- [1165. Builder — Where should cross-field validation run?](topics/12-patterns.md#1165-builder--where-should-cross-field-validation-run)
  اعتبارسنجی وابسته به چند فیلد Builder کجا انجام شود؟
- [1166. Builder — How do you prevent state leaking between builds?](topics/12-patterns.md#1166-builder--how-do-you-prevent-state-leaking-between-builds)
  چطور بین ساخت دو شیء از نشت وضعیت Builder جلوگیری کنیم؟
- [1167. Builder — What is a fluent interface?](topics/12-patterns.md#1167-builder--what-is-a-fluent-interface)
  Fluent Interface چیست؟
- [1168. Builder — When is an options object simpler?](topics/12-patterns.md#1168-builder--when-is-an-options-object-simpler)
  چه زمانی Options Object از Builder ساده‌تر است؟
- [1848. What is a Simple Factory pattern?](topics/12-patterns.md#1848-what-is-a-simple-factory-pattern)
  Simple Factory چیست و چه کاربردی دارد؟
- [1849. What is the Factory Method design pattern?](topics/12-patterns.md#1849-what-is-the-factory-method-design-pattern)
  Factory Method چیست و با Simple Factory چه تفاوتی دارد؟
- [1850. What is the Abstract Factory design pattern?](topics/12-patterns.md#1850-what-is-the-abstract-factory-design-pattern)
  Abstract Factory چیست و چه تفاوتی با Factory Method دارد؟
- [1851. What is the Builder design pattern?](topics/12-patterns.md#1851-what-is-the-builder-design-pattern)
  Builder Design Pattern چیست و چه زمانی استفاده از آن منطقی است؟
- [1852. What is the Prototype design pattern?](topics/12-patterns.md#1852-what-is-the-prototype-design-pattern)
  Prototype Design Pattern چیست و با Prototype در JavaScript چه فرقی دارد؟

### Structural design patterns (25)

**Keywords** adapter · decorator · proxy · facade · bridge · composite · flyweight · پروکسی · آداپتر · دکوراتور

- [130. How do Strategy, Factory and Adapter differ?](topics/12-patterns.md#130-how-do-strategy-factory-and-adapter-differ) ★
  فرق Strategy و Factory و Adapter چیست؟
- [131. How do Decorator, Proxy and Facade differ?](topics/12-patterns.md#131-how-do-decorator-proxy-and-facade-differ) ★
  Decorator و Proxy و Facade چه فرقی دارند؟
- [1169. Adapter — What belongs in an adapter?](topics/12-patterns.md#1169-adapter--what-belongs-in-an-adapter)
  چه مسئولیت‌هایی در Adapter قرار می‌گیرند؟
- [1170. Adapter — What must stay outside the adapter?](topics/12-patterns.md#1170-adapter--what-must-stay-outside-the-adapter)
  چه مسئولیت‌هایی باید بیرون Adapter بمانند؟
- [1171. Adapter — How do you avoid silent conversion errors?](topics/12-patterns.md#1171-adapter--how-do-you-avoid-silent-conversion-errors)
  چطور جلوی خطای خاموش تبدیل واحد و نوع داده را بگیریم؟
- [1172. Adapter — Object adapter or inheritance?](topics/12-patterns.md#1172-adapter--object-adapter-or-inheritance)
  Object Adapter بهتر است یا ارث‌بری؟
- [1173. Adapter — Adapter or Facade?](topics/12-patterns.md#1173-adapter--adapter-or-facade)
  تفاوت Adapter و Facade چیست؟
- [1174. Decorator — Why keep the same interface?](topics/12-patterns.md#1174-decorator--why-keep-the-same-interface)
  چرا Decorator باید Interface شیء اصلی را حفظ کند؟
- [1175. Decorator — Does decorator order matter?](topics/12-patterns.md#1175-decorator--does-decorator-order-matter)
  آیا ترتیب Decoratorها مهم است؟
- [1176. Decorator — How can decorators hide failure?](topics/12-patterns.md#1176-decorator--how-can-decorators-hide-failure)
  Decorator چطور ممکن است خطای اصلی را مخفی کند؟
- [1177. Decorator — Why avoid unlimited decoration?](topics/12-patterns.md#1177-decorator--why-avoid-unlimited-decoration)
  چرا از تعداد نامحدود Decorator پرهیز کنیم؟
- [1178. Decorator — How does a TypeScript decorator differ?](topics/12-patterns.md#1178-decorator--how-does-a-typescript-decorator-differ)
  تفاوت Decorator زبان TypeScript با الگوی طراحی Decorator چیست؟
- [1179. Proxy — What is a virtual proxy?](topics/12-patterns.md#1179-proxy--what-is-a-virtual-proxy)
  Virtual Proxy چیست؟
- [1180. Proxy — What is a protection proxy?](topics/12-patterns.md#1180-proxy--what-is-a-protection-proxy)
  Protection Proxy چیست؟
- [1181. Proxy — What is a remote proxy?](topics/12-patterns.md#1181-proxy--what-is-a-remote-proxy)
  Remote Proxy چیست؟
- [1182. Proxy — Why check access before cache lookup?](topics/12-patterns.md#1182-proxy--why-check-access-before-cache-lookup)
  چرا مجوز دسترسی را پیش از خواندن Cache بررسی کنیم؟
- [1183. Proxy — How can a proxy preserve transparency?](topics/12-patterns.md#1183-proxy--how-can-a-proxy-preserve-transparency)
  چطور Proxy رفتار قابل انتظار شیء اصلی را حفظ کند؟
- [1853. What is the Adapter design pattern?](topics/12-patterns.md#1853-what-is-the-adapter-design-pattern)
  Adapter Design Pattern چیست و چرا در ارتباط با سرویس‌های خارجی استفاده می‌شود؟
- [1854. What is the Facade design pattern?](topics/12-patterns.md#1854-what-is-the-facade-design-pattern)
  Facade Design Pattern چیست و چه مشکلی در معماری حل می‌کند؟
- [1855. What is the Decorator design pattern?](topics/12-patterns.md#1855-what-is-the-decorator-design-pattern)
  Decorator Design Pattern چیست و چطور با Composition رفتار اضافه می‌کند؟
- [1856. What is the Proxy design pattern?](topics/12-patterns.md#1856-what-is-the-proxy-design-pattern)
  Proxy Design Pattern چیست و چه انواعی دارد؟
- [1857. What is the Bridge design pattern?](topics/12-patterns.md#1857-what-is-the-bridge-design-pattern)
  Bridge Design Pattern چیست و چه زمانی از آن استفاده می‌شود؟
- [1858. What is the Composite design pattern?](topics/12-patterns.md#1858-what-is-the-composite-design-pattern)
  Composite Design Pattern چیست و برای ساختار درختی چه کاربردی دارد؟
- [1859. What is the Flyweight design pattern?](topics/12-patterns.md#1859-what-is-the-flyweight-design-pattern)
  Flyweight Design Pattern چیست و چطور مصرف حافظه را کاهش می‌دهد؟
- [1891. How do Adapter, Bridge and Facade differ in a multi-provider system?](topics/12-patterns.md#1891-how-do-adapter-bridge-and-facade-differ-in-a-multi-provider-system)
  در سیستم Multi-provider تفاوت Adapter، Bridge و Facade چیست؟

### Command, Chain and Observer (25)

**Keywords** command · chain of responsibility · observer · pub sub · mediator · iterator · memento · visitor · interpreter · handler · آبزرور · ناظر

- [133. How does Observer differ from Pub/Sub?](topics/12-patterns.md#133-how-does-observer-differ-from-pubsub) ★
  Observer با Pub/Sub چه تفاوتی دارد؟
- [1184. Command — What does a command encapsulate?](topics/12-patterns.md#1184-command--what-does-a-command-encapsulate)
  Command Pattern چه چیزی را Encapsulate می‌کند؟
- [1185. Command — Why separate command and handler?](topics/12-patterns.md#1185-command--why-separate-command-and-handler)
  چرا Command را از Handler جدا کنیم؟
- [1186. Command — What makes a queued command safe to retry?](topics/12-patterns.md#1186-command--what-makes-a-queued-command-safe-to-retry)
  چه چیزی Retry کردن یک Command داخل صف را امن می‌کند؟
- [1187. Command — Can every command support undo?](topics/12-patterns.md#1187-command--can-every-command-support-undo)
  آیا هر Command از Undo پشتیبانی می‌کند؟
- [1188. Command — Command or event?](topics/12-patterns.md#1188-command--command-or-event)
  تفاوت Command و Event چیست؟
- [1189. Chain of Responsibility — How does a chain reduce coupling?](topics/12-patterns.md#1189-chain-of-responsibility--how-does-a-chain-reduce-coupling)
  Chain of Responsibility چطور Coupling را کم می‌کند؟
- [1190. Chain of Responsibility — How does ordering affect cost?](topics/12-patterns.md#1190-chain-of-responsibility--how-does-ordering-affect-cost)
  ترتیب Handlerها چه اثری بر هزینه زنجیره دارد؟
- [1191. Chain of Responsibility — Must every handler run?](topics/12-patterns.md#1191-chain-of-responsibility--must-every-handler-run)
  آیا همه Handlerهای Chain باید اجرا شوند؟
- [1192. Chain of Responsibility — What is the default for unhandled authorization?](topics/12-patterns.md#1192-chain-of-responsibility--what-is-the-default-for-unhandled-authorization)
  اگر در زنجیره احراز مجوز هیچ Handlerی اجازه نداد چه کنیم؟
- [1193. Chain of Responsibility — How do you debug a chain?](topics/12-patterns.md#1193-chain-of-responsibility--how-do-you-debug-a-chain)
  چطور Chain of Responsibility را اشکال‌زدایی کنیم؟
- [1194. Observer lifecycle — Who owns unsubscribe?](topics/12-patterns.md#1194-observer-lifecycle--who-owns-unsubscribe)
  چه کسی مسئول Unsubscribe در Observer است؟
- [1195. Observer lifecycle — Why can synchronous observers add latency?](topics/12-patterns.md#1195-observer-lifecycle--why-can-synchronous-observers-add-latency)
  چرا Observerهای هم‌زمان Latency را زیاد می‌کنند؟
- [1196. Observer lifecycle — How do you isolate observer failures?](topics/12-patterns.md#1196-observer-lifecycle--how-do-you-isolate-observer-failures)
  چطور خطای یک Observer را از بقیه جدا کنیم؟
- [1197. Observer lifecycle — Why avoid hidden ordering dependencies?](topics/12-patterns.md#1197-observer-lifecycle--why-avoid-hidden-ordering-dependencies)
  چرا به ترتیب پنهان Observerها وابسته نباشیم؟
- [1198. Observer lifecycle — What is a one-shot listener?](topics/12-patterns.md#1198-observer-lifecycle--what-is-a-one-shot-listener)
  One-shot Listener چیست؟
- [1862. What is the Observer design pattern?](topics/12-patterns.md#1862-what-is-the-observer-design-pattern)
  Observer Design Pattern چیست و چگونه وابستگی بین اجزا را کاهش می‌دهد؟
- [1863. What is the Publish/Subscribe pattern?](topics/12-patterns.md#1863-what-is-the-publishsubscribe-pattern)
  Publish/Subscribe Pattern چیست و چه تفاوتی با Observer دارد؟
- [1864. What is the Command design pattern?](topics/12-patterns.md#1864-what-is-the-command-design-pattern)
  Command Design Pattern چیست و چگونه در NestJS Backend استفاده می‌شود؟
- [1865. What is the Chain of Responsibility design pattern?](topics/12-patterns.md#1865-what-is-the-chain-of-responsibility-design-pattern)
  Chain of Responsibility Design Pattern چیست و کجا استفاده می‌شود؟
- [1867. What is the Mediator design pattern?](topics/12-patterns.md#1867-what-is-the-mediator-design-pattern)
  Mediator Design Pattern چیست و چه زمانی مفید است؟
- [1868. What is the Iterator design pattern?](topics/12-patterns.md#1868-what-is-the-iterator-design-pattern)
  Iterator Design Pattern چیست و چه تفاوتی با Iterator Protocol در JavaScript دارد؟
- [1869. What is the Memento design pattern?](topics/12-patterns.md#1869-what-is-the-memento-design-pattern)
  Memento Design Pattern چیست و چه زمانی کاربرد دارد؟
- [1870. What is the Visitor design pattern?](topics/12-patterns.md#1870-what-is-the-visitor-design-pattern)
  Visitor Design Pattern چیست و چه زمانی انتخاب خوبی است؟
- [1871. What is the Interpreter design pattern?](topics/12-patterns.md#1871-what-is-the-interpreter-design-pattern)
  Interpreter Design Pattern چیست و چه زمانی برای Rule Engine مناسب است؟

### Repository, Unit of Work and Singleton (16)

**Keywords** repository · unit of work · specification · singleton · active record · data mapper · DAO · ریپازیتوری · سینگلتون

- [1199. Repository — What should a domain repository expose?](topics/12-patterns.md#1199-repository--what-should-a-domain-repository-expose)
  Repository دامنه چه متدهایی در اختیار برنامه قرار دهد؟
- [1200. Repository — What is Unit of Work?](topics/12-patterns.md#1200-repository--what-is-unit-of-work) ★
  Unit of Work چیست؟
- [1201. Repository — Why avoid a generic CRUD wrapper everywhere?](topics/12-patterns.md#1201-repository--why-avoid-a-generic-crud-wrapper-everywhere)
  چرا همه Repositoryها را یک Generic CRUD Wrapper نکنیم؟
- [1202. Repository — Should reports load full aggregates?](topics/12-patterns.md#1202-repository--should-reports-load-full-aggregates)
  آیا برای گزارش‌گیری باید کل Aggregate را بارگذاری کنیم؟
- [1203. Repository — What is the Specification pattern?](topics/12-patterns.md#1203-repository--what-is-the-specification-pattern)
  Specification Pattern چیست؟
- [1204. Singleton — What does a process singleton guarantee?](topics/12-patterns.md#1204-singleton--what-does-a-process-singleton-guarantee) ★
  Singleton در یک Process چه تضمینی می‌دهد؟
- [1205. Singleton — Why avoid request data in singleton fields?](topics/12-patterns.md#1205-singleton--why-avoid-request-data-in-singleton-fields)
  چرا داده Request را در فیلد Singleton نگه نداریم؟
- [1206. Singleton — Why prefer container-managed lifetime?](topics/12-patterns.md#1206-singleton--why-prefer-container-managed-lifetime)
  چرا طول عمر Singleton را به DI Container بسپاریم؟
- [1207. Singleton — How do you enforce cluster-wide uniqueness?](topics/12-patterns.md#1207-singleton--how-do-you-enforce-cluster-wide-uniqueness)
  چطور یکتایی یک عملیات را در کل Cluster تضمین کنیم؟
- [1208. Singleton — When is sharing a client appropriate?](topics/12-patterns.md#1208-singleton--when-is-sharing-a-client-appropriate)
  چه زمانی به اشتراک گذاشتن Client مناسب است؟
- [1847. What is the Singleton design pattern?](topics/12-patterns.md#1847-what-is-the-singleton-design-pattern)
  Singleton Design Pattern چیست و در Node.js چه محدودیتی دارد؟
- [1872. What is the Repository design pattern?](topics/12-patterns.md#1872-what-is-the-repository-design-pattern)
  Repository Design Pattern چیست و چرا در DDD استفاده می‌شود؟
- [1873. What is the Unit of Work design pattern?](topics/12-patterns.md#1873-what-is-the-unit-of-work-design-pattern)
  Unit of Work Design Pattern چیست و چگونه Transaction را مدیریت می‌کند؟
- [1874. What is the Specification design pattern?](topics/12-patterns.md#1874-what-is-the-specification-design-pattern)
  Specification Design Pattern چیست و چگونه قواعد تجاری را ترکیب می‌کند؟
- [1902. What are the differences between Active Record and Data Mapper?](topics/12-patterns.md#1902-what-are-the-differences-between-active-record-and-data-mapper)
  تفاوت Active Record و Data Mapper چیست و TypeORM از کدام پشتیبانی می‌کند؟
- [1903. How do DAO and Repository patterns differ?](topics/12-patterns.md#1903-how-do-dao-and-repository-patterns-differ)
  تفاوت DAO و Repository چیست و آیا هر Repository همان DAO است؟

### Template and modular design (15)

**Keywords** template method · modular architecture · module boundary · ports and adapters · anti corruption layer · coupling · cohesion · ماژول · وابستگی

- [132. How do you enforce module boundaries?](topics/12-patterns.md#132-how-do-you-enforce-module-boundaries) ★
  چگونه مرز ماژول را حفظ می‌کنید؟
- [1209. Template Method — What does the template fix?](topics/12-patterns.md#1209-template-method--what-does-the-template-fix)
  در Template Method چه بخش‌هایی ثابت می‌مانند؟
- [1210. Template Method — Which operations should vary?](topics/12-patterns.md#1210-template-method--which-operations-should-vary)
  کدام عملیات در زیرکلاس Template Method تغییر می‌کند؟
- [1211. Template Method — Why prefer composition over a deep hierarchy?](topics/12-patterns.md#1211-template-method--why-prefer-composition-over-a-deep-hierarchy)
  چرا Composition را به سلسله‌مراتب عمیق ارث‌بری ترجیح می‌دهیم؟
- [1212. Template Method — When is a pipeline clearer?](topics/12-patterns.md#1212-template-method--when-is-a-pipeline-clearer)
  چه زمانی Pipeline از Template Method خواناتر است؟
- [1213. Template Method — How do you report partial import failures?](topics/12-patterns.md#1213-template-method--how-do-you-report-partial-import-failures)
  چطور خطاهای جزئی واردات فایل را گزارش کنیم؟
- [1214. Module API — Why define a public entry point?](topics/12-patterns.md#1214-module-api--why-define-a-public-entry-point)
  چرا Public Entry Point برای ماژول تعریف کنیم؟
- [1215. Module API — How do barrel files create cycles?](topics/12-patterns.md#1215-module-api--how-do-barrel-files-create-cycles)
  Barrel Fileها چطور Circular Dependency ایجاد می‌کنند؟
- [1216. Module API — What is dependency direction enforcement?](topics/12-patterns.md#1216-module-api--what-is-dependency-direction-enforcement)
  چطور جهت مجاز وابستگی بین ماژول‌ها را اعمال کنیم؟
- [1217. Module API — When should a shared module be split?](topics/12-patterns.md#1217-module-api--when-should-a-shared-module-be-split)
  چه زمانی Shared Module را تقسیم کنیم؟
- [1218. Module API — How do you detect a god service?](topics/12-patterns.md#1218-module-api--how-do-you-detect-a-god-service)
  چطور یک God Service را تشخیص دهیم؟
- [1866. What is the Template Method design pattern?](topics/12-patterns.md#1866-what-is-the-template-method-design-pattern)
  Template Method Design Pattern چیست و با Strategy چه تفاوتی دارد؟
- [1878. What is the Ports and Adapters pattern?](topics/12-patterns.md#1878-what-is-the-ports-and-adapters-pattern)
  Ports and Adapters چیست و در Architecture چه کاربردی دارد؟
- [1886. How do you refactor a god service with SOLID and design patterns?](topics/12-patterns.md#1886-how-do-you-refactor-a-god-service-with-solid-and-design-patterns)
  یک God Service با مسئولیت‌های متعدد دارید؛ چطور با SOLID و Patternها آن را Refactor می‌کنید؟
- [1897. What is the Anti-Corruption Layer pattern?](topics/12-patterns.md#1897-what-is-the-anti-corruption-layer-pattern)
  Anti-Corruption Layer چیست و چه مشکلی هنگام Integration حل می‌کند؟

### Design principles and practical decisions (23)

**Keywords** design pattern · GoF · coupling · cohesion · abstraction · encapsulation · composition · inheritance · polymorphism · separation of concerns · DRY · KISS · YAGNI · tight coupling · loose coupling · temporal coupling · Law of Demeter · leaky abstraction · overengineering · tradeoff

- [1834. What is a Design Pattern and why do we use it?](topics/12-patterns.md#1834-what-is-a-design-pattern-and-why-do-we-use-it)
  Design Pattern چیست و چه زمانی در پروژه از آن استفاده می‌کنیم؟
- [1841. What is Coupling in software design?](topics/12-patterns.md#1841-what-is-coupling-in-software-design)
  Coupling چیست و Tight Coupling چه مشکلی ایجاد می‌کند؟
- [1842. What is Cohesion and how does it relate to Coupling?](topics/12-patterns.md#1842-what-is-cohesion-and-how-does-it-relate-to-coupling)
  Cohesion چیست و تفاوت Cohesion و Coupling چیست؟
- [1843. How do Abstraction and Encapsulation differ?](topics/12-patterns.md#1843-how-do-abstraction-and-encapsulation-differ)
  تفاوت Abstraction و Encapsulation در طراحی نرم‌افزار چیست؟
- [1844. Why do engineers favor Composition over Inheritance?](topics/12-patterns.md#1844-why-do-engineers-favor-composition-over-inheritance)
  Composition over Inheritance چیست و چه زمانی Composition انتخاب بهتری است؟
- [1845. What are DRY, KISS and YAGNI principles?](topics/12-patterns.md#1845-what-are-dry-kiss-and-yagni-principles)
  DRY، KISS و YAGNI چیستند و چه زمانی باید بین آن‌ها تعادل ایجاد کنیم؟
- [1846. How do Creational, Structural and Behavioral design patterns differ?](topics/12-patterns.md#1846-how-do-creational-structural-and-behavioral-design-patterns-differ)
  تفاوت Creational، Structural و Behavioral Design Patterns چیست؟
- [1883. How do you choose the right design pattern without overengineering?](topics/12-patterns.md#1883-how-do-you-choose-the-right-design-pattern-without-overengineering)
  در یک پروژه واقعی چطور Pattern مناسب را انتخاب می‌کنید و از Overengineering جلوگیری می‌کنید؟
- [1889. How do you test and verify that a design pattern improves a codebase?](topics/12-patterns.md#1889-how-do-you-test-and-verify-that-a-design-pattern-improves-a-codebase)
  چطور اطمینان می‌دهید استفاده از یک Design Pattern کیفیت کد را بهتر کرده است؟
- [1892. How do you decide whether duplicated code should be abstracted?](topics/12-patterns.md#1892-how-do-you-decide-whether-duplicated-code-should-be-abstracted)
  چه زمانی کد تکراری را به یک Abstraction تبدیل می‌کنید و چه زمانی جدا نگه می‌دارید؟
- [1899. What is Polymorphism and how does it support design patterns?](topics/12-patterns.md#1899-what-is-polymorphism-and-how-does-it-support-design-patterns)
  Polymorphism چیست و چه ارتباطی با Design Patternها دارد؟
- [1900. What is Separation of Concerns?](topics/12-patterns.md#1900-what-is-separation-of-concerns)
  Separation of Concerns چیست و چه ارتباطی با SRP دارد؟
- [1968. What is the DRY principle (Don't Repeat Yourself)?](topics/12-patterns.md#1968-what-is-the-dry-principle-dont-repeat-yourself)
  اصل DRY چیست و چه زمانی تکرار کد را باید حذف کنیم؟
- [1969. What is the KISS principle (Keep It Simple)?](topics/12-patterns.md#1969-what-is-the-kiss-principle-keep-it-simple)
  اصل KISS چیست و چطور در معماری Backend رعایت می‌شود؟
- [1970. What is the YAGNI principle (You Aren't Gonna Need It)?](topics/12-patterns.md#1970-what-is-the-yagni-principle-you-arent-gonna-need-it)
  اصل YAGNI چیست و چه تفاوتی با KISS دارد؟
- [1971. What is tight coupling and how can you recognize it?](topics/12-patterns.md#1971-what-is-tight-coupling-and-how-can-you-recognize-it)
  Tight Coupling چیست و چطور آن را در یک پروژه تشخیص می‌دهید؟
- [1972. What is loose coupling and how do you achieve it?](topics/12-patterns.md#1972-what-is-loose-coupling-and-how-do-you-achieve-it)
  Loose Coupling چیست و چگونه در معماری Backend به آن می‌رسیم؟
- [1973. What is temporal coupling in service design?](topics/12-patterns.md#1973-what-is-temporal-coupling-in-service-design)
  Temporal Coupling چیست و چه ربطی به ارتباط synchronous دارد؟
- [1974. What is the Law of Demeter?](topics/12-patterns.md#1974-what-is-the-law-of-demeter)
  Law of Demeter چیست و چه ارتباطی با Encapsulation دارد؟
- [1975. What is encapsulation and why does it matter in domain models?](topics/12-patterns.md#1975-what-is-encapsulation-and-why-does-it-matter-in-domain-models)
  Encapsulation چیست و چرا در Domain Model اهمیت دارد؟
- [1976. What is abstraction in software design?](topics/12-patterns.md#1976-what-is-abstraction-in-software-design)
  Abstraction چیست و کجا در Backend به آن نیاز داریم؟
- [1977. What is a leaky abstraction?](topics/12-patterns.md#1977-what-is-a-leaky-abstraction)
  Leaky Abstraction چیست و چطور می‌توان از آن جلوگیری کرد؟
- [1978. What is overengineering and how do you identify it during code review?](topics/12-patterns.md#1978-what-is-overengineering-and-how-do-you-identify-it-during-code-review)
  Overengineering چیست و یک Technical Lead چطور آن را تشخیص می‌دهد؟

### Supporting and enterprise patterns (3)

**Keywords** null object · object pool · DTO · data transfer object · resource management

- [1875. What is the Null Object design pattern?](topics/12-patterns.md#1875-what-is-the-null-object-design-pattern)
  Null Object Design Pattern چیست و چه زمانی مفید است؟
- [1876. What is the Object Pool pattern?](topics/12-patterns.md#1876-what-is-the-object-pool-pattern)
  Object Pool Pattern چیست و چه زمانی استفاده از آن ارزش دارد؟
- [1877. What is a Data Transfer Object (DTO)?](topics/12-patterns.md#1877-what-is-a-data-transfer-object-dto)
  DTO یا Data Transfer Object چیست و چرا Entity را مستقیماً برنمی‌گردانیم؟

### Distributed and resilience patterns (10)

**Keywords** circuit breaker · bulkhead · retry · transactional outbox · saga · CQRS · event sourcing · payment gateway · notification service

- [1879. What is the Circuit Breaker pattern?](topics/12-patterns.md#1879-what-is-the-circuit-breaker-pattern)
  Circuit Breaker Pattern چیست و حالت‌های Closed، Open و Half-Open چه معنایی دارند؟
- [1880. What is the Bulkhead pattern?](topics/12-patterns.md#1880-what-is-the-bulkhead-pattern)
  Bulkhead Pattern چیست و چگونه جلوی Cascading Failure را می‌گیرد؟
- [1881. What is the Retry pattern and when is retrying safe?](topics/12-patterns.md#1881-what-is-the-retry-pattern-and-when-is-retrying-safe)
  Retry Pattern چیست و چه زمانی Retry کردن عملیات امن است؟
- [1882. What is the Transactional Outbox pattern?](topics/12-patterns.md#1882-what-is-the-transactional-outbox-pattern)
  Transactional Outbox Pattern چیست و مشکل Dual Write را چگونه حل می‌کند؟
- [1884. How would you design a multi-gateway payment system with design patterns?](topics/12-patterns.md#1884-how-would-you-design-a-multi-gateway-payment-system-with-design-patterns)
  برای یک سیستم پرداخت با چند Gateway و امکان اضافه شدن بانک جدید چه Patternهایی انتخاب می‌کنید؟
- [1885. How would you design an extensible notification service?](topics/12-patterns.md#1885-how-would-you-design-an-extensible-notification-service)
  اگر سامانه ارسال SMS، Email و Push داشته باشید، چطور با Patternها طراحی می‌کنید؟
- [1887. How should Timeout, Retry and Circuit Breaker be composed?](topics/12-patterns.md#1887-how-should-timeout-retry-and-circuit-breaker-be-composed)
  Timeout، Retry و Circuit Breaker را با چه ترتیب و محدودیتی ترکیب می‌کنید؟
- [1894. What is the Saga design pattern in microservices?](topics/12-patterns.md#1894-what-is-the-saga-design-pattern-in-microservices)
  Saga Pattern چیست و چطور یک Business Transaction بین چند سرویس را مدیریت می‌کند؟
- [1895. What is the CQRS pattern?](topics/12-patterns.md#1895-what-is-the-cqrs-pattern)
  CQRS Pattern چیست و چه زمانی جدا کردن Read و Write ارزش دارد؟
- [1896. What is the Event Sourcing pattern?](topics/12-patterns.md#1896-what-is-the-event-sourcing-pattern)
  Event Sourcing چیست و چه تفاوتی با ذخیره State معمولی دارد؟

## Node.js Performance

### Latency and profiling (13)

**Keywords** p95 · p99 · latency · throughput · CPU profile · flame graph · تاخیر · پروفایل

- [134. Where do you start when a Node.js API slows down?](topics/13-performance.md#134-where-do-you-start-when-a-nodejs-api-slows-down-) ★
  وقتی API نود کند می‌شود از کجا شروع می‌کنید؟
- [138. How do p99 latency, throughput and average response time differ?](topics/13-performance.md#138-how-do-p99-latency-throughput-and-average-response-time-differ) ★
  p99 و throughput و میانگین چه تفاوتی دارند؟
- [1219. Latency analysis — Why measure percentiles by endpoint?](topics/13-performance.md#1219-latency-analysis--why-measure-percentiles-by-endpoint)
  چرا صدک‌های Latency را به تفکیک Endpoint اندازه بگیریم؟
- [1220. Latency analysis — Can you average p99 across pods?](topics/13-performance.md#1220-latency-analysis--can-you-average-p99-across-pods)
  آیا می‌توان p99 چند Pod را میانگین گرفت؟
- [1221. Latency analysis — How do you isolate queue time?](topics/13-performance.md#1221-latency-analysis--how-do-you-isolate-queue-time)
  چطور زمان انتظار در صف را از زمان پردازش جدا کنیم؟
- [1222. Latency analysis — Why measure client latency?](topics/13-performance.md#1222-latency-analysis--why-measure-client-latency)
  چرا Latency را از سمت Client هم اندازه بگیریم؟
- [1223. Latency analysis — Which errors belong in a latency report?](topics/13-performance.md#1223-latency-analysis--which-errors-belong-in-a-latency-report)
  کدام خطاها باید در گزارش Latency لحاظ شوند؟
- [1224. Node profiling — Why can one core limit a Node service?](topics/13-performance.md#1224-node-profiling--why-can-one-core-limit-a-node-service)
  چرا ممکن است یک هسته CPU عامل محدودیت سرویس Node.js باشد؟
- [1225. Node profiling — What does a CPU profile capture?](topics/13-performance.md#1225-node-profiling--what-does-a-cpu-profile-capture)
  CPU Profile چه اطلاعاتی ثبت می‌کند؟
- [1226. Node profiling — What does flame graph width represent?](topics/13-performance.md#1226-node-profiling--what-does-flame-graph-width-represent)
  عرض هر قسمت در Flame Graph نشان‌دهنده چیست؟
- [1227. Node profiling — Self time or total time?](topics/13-performance.md#1227-node-profiling--self-time-or-total-time)
  تفاوت Self Time و Total Time چیست؟
- [1228. Node profiling — How do you validate a CPU optimization?](topics/13-performance.md#1228-node-profiling--how-do-you-validate-a-cpu-optimization)
  چطور موفقیت یک بهینه‌سازی CPU را بررسی کنیم؟
- [1998. How do you benchmark a NestJS migration from Express to Fastify?](topics/13-performance.md#1998-how-do-you-benchmark-a-nestjs-migration-from-express-to-fastify)
  چطور ثابت می‌کنی مهاجرت NestJS از Express به Fastify واقعاً مفید است؟

### Event loop and worker pools (20)

**Keywords** event loop · ELU · libuv · worker thread · cluster · CPU bound · I/O bound · concurrency · parallelism · ایونت لوپ · ورکر

- [135. How do worker threads, cluster and libuv differ?](topics/13-performance.md#135-how-do-worker-threads-cluster-and-libuv-differ) ★
  فرق Worker Threads و Cluster و libuv چیست؟
- [137. Why does async code still block the event loop?](topics/13-performance.md#137-why-does-async-code-still-block-the-event-loop) ★
  چرا async کردن تابع سنگین مشکل را حل نمی‌کند؟
- [1229. Event loop metrics — What is event loop delay?](topics/13-performance.md#1229-event-loop-metrics--what-is-event-loop-delay) ★
  Event Loop Delay چیست؟
- [1230. Event loop metrics — What is event loop utilization?](topics/13-performance.md#1230-event-loop-metrics--what-is-event-loop-utilization)
  Event Loop Utilization چیست؟
- [1231. Event loop metrics — How do you measure loop lag?](topics/13-performance.md#1231-event-loop-metrics--how-do-you-measure-loop-lag)
  چطور مقدار Event Loop Lag را اندازه بگیریم؟
- [1232. Event loop metrics — Why can GC cause lag?](topics/13-performance.md#1232-event-loop-metrics--why-can-gc-cause-lag)
  چرا Garbage Collection ممکن است باعث Lag شود؟
- [1233. Event loop metrics — How do you reduce long callbacks?](topics/13-performance.md#1233-event-loop-metrics--how-do-you-reduce-long-callbacks)
  چطور مدت اجرای Callbackهای طولانی را کاهش دهیم؟
- [1234. libuv pool — Which tasks commonly use the pool?](topics/13-performance.md#1234-libuv-pool--which-tasks-commonly-use-the-pool) ★
  کدام عملیات معمولاً از Thread Pool مربوط به libuv استفاده می‌کنند؟
- [1235. libuv pool — Does every socket consume a thread?](topics/13-performance.md#1235-libuv-pool--does-every-socket-consume-a-thread)
  آیا هر Socket یک Thread اشغال می‌کند؟
- [1236. libuv pool — Why can unrelated APIs compete?](topics/13-performance.md#1236-libuv-pool--why-can-unrelated-apis-compete)
  چرا APIهای نامرتبط ممکن است برای Thread رقابت کنند؟
- [1237. libuv pool — When should pool size change?](topics/13-performance.md#1237-libuv-pool--when-should-pool-size-change)
  چه زمانی اندازه Thread Pool را تغییر دهیم؟
- [1238. libuv pool — How do you protect short tasks?](topics/13-performance.md#1238-libuv-pool--how-do-you-protect-short-tasks)
  چطور کارهای کوتاه را از تأخیر کارهای حجیم محافظت کنیم؟
- [1239. Worker threads — Why use a worker pool?](topics/13-performance.md#1239-worker-threads--why-use-a-worker-pool)
  چرا از Worker Pool استفاده کنیم؟
- [1240. Worker threads — How many workers should run?](topics/13-performance.md#1240-worker-threads--how-many-workers-should-run)
  تعداد مناسب Worker Threadها را چطور تعیین کنیم؟
- [1241. Worker threads — What does structured clone cost?](topics/13-performance.md#1241-worker-threads--what-does-structured-clone-cost)
  Structured Clone چه هزینه‌ای دارد؟
- [1242. Worker threads — When can a transfer list help?](topics/13-performance.md#1242-worker-threads--when-can-a-transfer-list-help)
  چه زمانی Transfer List کمک می‌کند؟
- [1243. Worker threads — What if a worker exits mid-job?](topics/13-performance.md#1243-worker-threads--what-if-a-worker-exits-mid-job)
  اگر Worker وسط Job متوقف شد چه کنیم؟
- [1979. What is the difference between concurrency and parallelism in Node.js?](topics/13-performance.md#1979-what-is-the-difference-between-concurrency-and-parallelism-in-nodejs)
  Concurrency و Parallelism در Node.js چه تفاوتی دارند؟
- [1980. How do CPU-bound and I/O-bound workloads differ?](topics/13-performance.md#1980-how-do-cpu-bound-and-io-bound-workloads-differ)
  CPU-bound و I/O-bound چه تفاوتی دارند و هرکدام در Node.js چطور مدیریت می‌شوند؟
- [2013. When is moving a CPU-bound Node.js workload to Go or Rust justified?](topics/13-performance.md#2013-when-is-moving-a-cpu-bound-nodejs-workload-to-go-or-rust-justified)
  چه زمانی انتقال یک قابلیت CPU-bound از Node به Go یا Rust منطقی است؟

### Heap, GC and memory (11)

**Keywords** heap · GC · RSS · heapUsed · heap snapshot · memory leak · memory pressure · memory bloat · buffer · نشت حافظه · مموری لیک

- [1244. Heap diagnostics — Why compare post-GC baselines?](topics/13-performance.md#1244-heap-diagnostics--why-compare-post-gc-baselines)
  چرا کف مصرف حافظه بعد از GC را مقایسه کنیم؟
- [1245. Heap diagnostics — RSS or heapUsed?](topics/13-performance.md#1245-heap-diagnostics--rss-or-heapused) ★
  تفاوت RSS و heapUsed چیست؟
- [1246. Heap diagnostics — What is retained size?](topics/13-performance.md#1246-heap-diagnostics--what-is-retained-size)
  Retained Size در تحلیل Heap چیست؟
- [1247. Heap diagnostics — How do you compare heap snapshots?](topics/13-performance.md#1247-heap-diagnostics--how-do-you-compare-heap-snapshots)
  چطور دو Heap Snapshot را مقایسه کنیم؟
- [1248. Heap diagnostics — Why isolate heap snapshots?](topics/13-performance.md#1248-heap-diagnostics--why-isolate-heap-snapshots)
  چرا Heap Snapshot را روی نمونه ایزوله بگیریم؟
- [1249. Allocation pressure — What is allocation rate?](topics/13-performance.md#1249-allocation-pressure--what-is-allocation-rate)
  Allocation Rate چیست؟
- [1250. Allocation pressure — Why can short-lived allocations hurt?](topics/13-performance.md#1250-allocation-pressure--why-can-short-lived-allocations-hurt)
  چرا حتی اشیای کوتاه‌عمر ممکن است به کارایی ضربه بزنند؟
- [1251. Allocation pressure — How do you reduce object churn?](topics/13-performance.md#1251-allocation-pressure--how-do-you-reduce-object-churn)
  چطور ساخت اشیای موقت را کاهش دهیم؟
- [1252. Allocation pressure — Why not increase heap size blindly?](topics/13-performance.md#1252-allocation-pressure--why-not-increase-heap-size-blindly)
  چرا بی‌دلیل Heap Size را بالا نبریم؟
- [1253. Allocation pressure — Can a small buffer retain a large allocation?](topics/13-performance.md#1253-allocation-pressure--can-a-small-buffer-retain-a-large-allocation)
  آیا یک Buffer کوچک می‌تواند تخصیص بزرگ‌تری را زنده نگه دارد؟
- [1982. How do memory leaks, high memory usage and memory pressure differ?](topics/13-performance.md#1982-how-do-memory-leaks-high-memory-usage-and-memory-pressure-differ)
  Memory Leak چه تفاوتی با مصرف بالای RAM و Memory Pressure دارد؟

### Streams and serialization (16)

**Keywords** stream · backpressure · highWaterMark · pipeline · JSON · NDJSON · compression · استریم · فشرده سازی

- [136. How do you stream multi-gigabyte files with bounded memory?](topics/13-performance.md#136-how-do-you-stream-multi-gigabyte-files-with-bounded-memory) ★
  چطور فایل چند گیگابایتی را با حافظهٔ محدود انتقال دهیم؟
- [1254. Stream internals — What does highWaterMark control?](topics/13-performance.md#1254-stream-internals--what-does-highwatermark-control)
  پراپرتی highWaterMark در Stream چه چیزی را کنترل می‌کند؟
- [1255. Stream internals — What changes in object mode?](topics/13-performance.md#1255-stream-internals--what-changes-in-object-mode)
  در Object Mode چه چیزی در Stream تغییر می‌کند؟
- [1256. Stream internals — What does write returning false mean?](topics/13-performance.md#1256-stream-internals--what-does-write-returning-false-mean)
  اگر stream.write مقدار false برگرداند یعنی چه؟
- [1257. Stream internals — Why use pipeline instead of manual piping?](topics/13-performance.md#1257-stream-internals--why-use-pipeline-instead-of-manual-piping)
  چرا از pipeline به‌جای اتصال دستی Streamها استفاده کنیم؟
- [1258. Stream internals — How do you stop work after disconnect?](topics/13-performance.md#1258-stream-internals--how-do-you-stop-work-after-disconnect)
  چطور بعد از قطع اتصال Client پردازش را متوقف کنیم؟
- [1259. Serialization — Why can JSON.stringify block requests?](topics/13-performance.md#1259-serialization--why-can-jsonstringify-block-requests)
  چرا JSON.stringify می‌تواند درخواست‌های دیگر را مسدود کند؟
- [1260. Serialization — How do you reduce serialization cost?](topics/13-performance.md#1260-serialization--how-do-you-reduce-serialization-cost)
  چطور هزینه Serialization داده را کاهش دهیم؟
- [1261. Serialization — Why stream large JSON as NDJSON?](topics/13-performance.md#1261-serialization--why-stream-large-json-as-ndjson)
  چرا برای JSON حجیم از NDJSON جریانی استفاده کنیم؟
- [1262. Serialization — How do you handle accidental circular data?](topics/13-performance.md#1262-serialization--how-do-you-handle-accidental-circular-data)
  با داده دارای Circular Reference ناخواسته چه کنیم؟
- [1263. Serialization — How do you measure payload improvement?](topics/13-performance.md#1263-serialization--how-do-you-measure-payload-improvement)
  چطور اثر کاهش Payload را اندازه بگیریم؟
- [1309. Compression — Which payloads benefit most?](topics/13-performance.md#1309-compression--which-payloads-benefit-most)
  کدام Payloadها بیشتر از Compression سود می‌برند؟
- [1310. Compression — Why set a minimum compression size?](topics/13-performance.md#1310-compression--why-set-a-minimum-compression-size)
  چرا برای شروع Compression حداقل اندازه تعیین کنیم؟
- [1311. Compression — Where can static assets be compressed?](topics/13-performance.md#1311-compression--where-can-static-assets-be-compressed)
  فایل‌های Static را کجا می‌توان فشرده کرد؟
- [1312. Compression — Why vary by Accept-Encoding?](topics/13-performance.md#1312-compression--why-vary-by-accept-encoding)
  چرا Vary را روی Accept-Encoding تنظیم می‌کنیم؟
- [1313. Compression — How do you choose compression level?](topics/13-performance.md#1313-compression--how-do-you-choose-compression-level)
  چطور Compression Level مناسب را انتخاب کنیم؟

### HTTP and database pools (10)

**Keywords** keep alive · connection pooling · pool timeout · SQL · N+1 · کانکشن

- [1264. HTTP connection reuse — Why reuse TCP connections?](topics/13-performance.md#1264-http-connection-reuse--why-reuse-tcp-connections)
  چرا از اتصال TCP دوباره استفاده می‌کنیم؟
- [1265. HTTP connection reuse — How do you bound sockets per origin?](topics/13-performance.md#1265-http-connection-reuse--how-do-you-bound-sockets-per-origin)
  چطور تعداد Socket خروجی برای هر Origin را محدود کنیم؟
- [1266. HTTP connection reuse — What causes a stale keep-alive socket?](topics/13-performance.md#1266-http-connection-reuse--what-causes-a-stale-keep-alive-socket)
  چرا یک Socket Keep-Alive ممکن است دیگر معتبر نباشد؟
- [1267. HTTP connection reuse — Why consume or cancel response bodies?](topics/13-performance.md#1267-http-connection-reuse--why-consume-or-cancel-response-bodies)
  چرا بدنه پاسخ HTTP را کامل بخوانیم یا لغو کنیم؟
- [1268. HTTP connection reuse — Connect timeout or total deadline?](topics/13-performance.md#1268-http-connection-reuse--connect-timeout-or-total-deadline)
  تفاوت Connection Timeout و Deadline کل درخواست چیست؟
- [1269. Database bottlenecks — What is the first pool metric to inspect?](topics/13-performance.md#1269-database-bottlenecks--what-is-the-first-pool-metric-to-inspect) ★
  در Connection Pool ابتدا کدام Metric را بررسی کنیم؟
- [1270. Database bottlenecks — How do you find a leaked client?](topics/13-performance.md#1270-database-bottlenecks--how-do-you-find-a-leaked-client)
  چطور Connection آزاد نشده را پیدا کنیم؟
- [1271. Database bottlenecks — Why can an idle transaction hurt throughput?](topics/13-performance.md#1271-database-bottlenecks--why-can-an-idle-transaction-hurt-throughput)
  چرا تراکنش بیکار می‌تواند Throughput را کم کند؟
- [1272. Database bottlenecks — Can fewer concurrent queries be faster?](topics/13-performance.md#1272-database-bottlenecks--can-fewer-concurrent-queries-be-faster)
  آیا کم کردن Queryهای هم‌زمان ممکن است سرعت را افزایش دهد؟
- [1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?](topics/13-performance.md#1273-database-bottlenecks--how-do-you-distinguish-n1-from-slow-sql)
  چطور مشکل N+1 را از SQL کند تشخیص دهیم؟

### Batch processing and parallel fan-out (11)

**Keywords** batch · CSV · parallel · fanout · critical path · bounded concurrency · concurrency limit · پردازش دسته ای · موازی

- [1274. Batch processing — Why not load the entire input?](topics/13-performance.md#1274-batch-processing--why-not-load-the-entire-input)
  چرا تمام فایل ورودی را یک‌جا در حافظه نخوانیم؟
- [1275. Batch processing — How do you choose batch size?](topics/13-performance.md#1275-batch-processing--how-do-you-choose-batch-size)
  چطور Batch Size را انتخاب کنیم؟
- [1276. Batch processing — Why avoid one transaction per record?](topics/13-performance.md#1276-batch-processing--why-avoid-one-transaction-per-record)
  چرا برای هر رکورد یک تراکنش جدا نگیریم؟
- [1277. Batch processing — How do you resume after failure?](topics/13-performance.md#1277-batch-processing--how-do-you-resume-after-failure)
  چطور پردازش دسته‌ای را بعد از شکست ادامه دهیم؟
- [1278. Batch processing — How do you isolate bad records?](topics/13-performance.md#1278-batch-processing--how-do-you-isolate-bad-records)
  چطور رکوردهای نامعتبر داخل یک Batch را جدا کنیم؟
- [1279. Parallel fan-out — What is the ideal serial latency?](topics/13-performance.md#1279-parallel-fan-out--what-is-the-ideal-serial-latency)
  Latency ایدئال اجرای سری چند عملیات چقدر است؟
- [1280. Parallel fan-out — What is the ideal parallel latency?](topics/13-performance.md#1280-parallel-fan-out--what-is-the-ideal-parallel-latency)
  Latency ایدئال اجرای موازی چند عملیات چقدر است؟
- [1281. Parallel fan-out — Why can fan-out increase tail latency?](topics/13-performance.md#1281-parallel-fan-out--why-can-fan-out-increase-tail-latency)
  چرا Fan-out ممکن است صدک‌های بالای Latency را افزایش دهد؟
- [1282. Parallel fan-out — What is the critical path?](topics/13-performance.md#1282-parallel-fan-out--what-is-the-critical-path)
  Critical Path چیست؟
- [1283. Parallel fan-out — When can redundant requests help?](topics/13-performance.md#1283-parallel-fan-out--when-can-redundant-requests-help)
  چه زمانی ارسال درخواست اضافه به Replica کمک می‌کند؟
- [1981. How do you limit asynchronous concurrency in Node.js?](topics/13-performance.md#1981-how-do-you-limit-asynchronous-concurrency-in-nodejs)
  چطور تعداد عملیات Async همزمان را در Node.js محدود کنیم؟

### Load testing and capacity (10)

**Keywords** load testing · stress · throughput · saturation · coordinated omission · تست بار · ظرفیت

- [1284. Load testing — What is an open workload model?](topics/13-performance.md#1284-load-testing--what-is-an-open-workload-model) ★
  Open Workload Model در تست بار چیست؟
- [1285. Load testing — What is coordinated omission?](topics/13-performance.md#1285-load-testing--what-is-coordinated-omission)
  Coordinated Omission چیست؟
- [1286. Load testing — Why include a warm-up phase?](topics/13-performance.md#1286-load-testing--why-include-a-warm-up-phase)
  چرا مرحله Warm-up را در تست عملکرد می‌گذاریم؟
- [1287. Load testing — Why model realistic data skew?](topics/13-performance.md#1287-load-testing--why-model-realistic-data-skew)
  چرا توزیع نامتوازن واقعی داده‌ها را در تست شبیه‌سازی کنیم؟
- [1288. Load testing — How do you detect a generator bottleneck?](topics/13-performance.md#1288-load-testing--how-do-you-detect-a-generator-bottleneck)
  چطور گلوگاه مولد بار را تشخیص دهیم؟
- [1289. Capacity limits — What is the CPU throughput ceiling?](topics/13-performance.md#1289-capacity-limits--what-is-the-cpu-throughput-ceiling)
  حداکثر Throughput ناشی از ظرفیت CPU را چطور حساب کنیم؟
- [1290. Capacity limits — Why leave headroom?](topics/13-performance.md#1290-capacity-limits--why-leave-headroom)
  چرا Headroom یا ظرفیت ذخیره داشته باشیم؟
- [1291. Capacity limits — What is the saturation knee?](topics/13-performance.md#1291-capacity-limits--what-is-the-saturation-knee)
  Saturation Knee در نمودار بار چیست؟
- [1292. Capacity limits — How does a bounded queue help?](topics/13-performance.md#1292-capacity-limits--how-does-a-bounded-queue-help)
  صف با ظرفیت محدود چه کمکی می‌کند؟
- [1293. Capacity limits — Why can retries worsen overload?](topics/13-performance.md#1293-capacity-limits--why-can-retries-worsen-overload)
  چرا Retry ممکن است Overload را بدتر کند؟

### Logging, regressions and complexity (16)

**Keywords** logging · performance regression · benchmark · algorithmic complexity · Map · پیچیدگی · لاگ

- [1294. Logging overhead — Why can logging slow a hot path?](topics/13-performance.md#1294-logging-overhead--why-can-logging-slow-a-hot-path)
  چرا Logging مسیر پرترافیک را کند می‌کند؟
- [1295. Logging overhead — What should high-rate logs contain?](topics/13-performance.md#1295-logging-overhead--what-should-high-rate-logs-contain)
  در لاگ‌های پرتعداد چه فیلدهایی ثبت کنیم؟
- [1296. Logging overhead — When is sampling appropriate?](topics/13-performance.md#1296-logging-overhead--when-is-sampling-appropriate)
  چه زمانی Sampling لاگ مناسب است؟
- [1297. Logging overhead — How do you bound logging buffers?](topics/13-performance.md#1297-logging-overhead--how-do-you-bound-logging-buffers)
  چطور اندازه بافر لاگ را محدود کنیم؟
- [1298. Logging overhead — How do you measure instrumentation overhead?](topics/13-performance.md#1298-logging-overhead--how-do-you-measure-instrumentation-overhead)
  چطور سربار ابزارهای مانیتورینگ را اندازه بگیریم؟
- [1299. Performance regressions — How do you isolate a release regression?](topics/13-performance.md#1299-performance-regressions--how-do-you-isolate-a-release-regression)
  چطور افت عملکرد ناشی از Release جدید را پیدا کنیم؟
- [1300. Performance regressions — Why compare query counts per request?](topics/13-performance.md#1300-performance-regressions--why-compare-query-counts-per-request)
  چرا تعداد کوئری‌ها را به‌ازای هر Request مقایسه کنیم؟
- [1301. Performance regressions — Why inspect dependency versions?](topics/13-performance.md#1301-performance-regressions--why-inspect-dependency-versions)
  چرا نسخه وابستگی‌ها را بررسی کنیم؟
- [1302. Performance regressions — When is a microbenchmark misleading?](topics/13-performance.md#1302-performance-regressions--when-is-a-microbenchmark-misleading)
  چه زمانی Microbenchmark گمراه‌کننده است؟
- [1303. Performance regressions — How do you prevent recurrence?](topics/13-performance.md#1303-performance-regressions--how-do-you-prevent-recurrence)
  چطور از تکرار Regression عملکرد جلوگیری کنیم؟
- [1304. Algorithmic bottlenecks — What is the naive complexity?](topics/13-performance.md#1304-algorithmic-bottlenecks--what-is-the-naive-complexity)
  پیچیدگی روش ساده Join سفارش‌ها و مشتری‌ها در حافظه چقدر است؟
- [1305. Algorithmic bottlenecks — How does a Map improve this?](topics/13-performance.md#1305-algorithmic-bottlenecks--how-does-a-map-improve-this)
  Map چطور پیچیدگی این Join را بهبود می‌دهد؟
- [1306. Algorithmic bottlenecks — What is the memory trade-off?](topics/13-performance.md#1306-algorithmic-bottlenecks--what-is-the-memory-trade-off)
  هزینه حافظه Map در برابر کاهش زمان چیست؟
- [1307. Algorithmic bottlenecks — When should the database perform the join?](topics/13-performance.md#1307-algorithmic-bottlenecks--when-should-the-database-perform-the-join)
  چه زمانی Join را به دیتابیس بسپاریم؟
- [1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?](topics/13-performance.md#1308-algorithmic-bottlenecks--how-do-you-preserve-duplicate-relationships)
  چطور روابط دارای کلید تکراری را در Map حفظ کنیم؟
- [2012. How do you balance theoretical complexity and real data-structure performance?](topics/13-performance.md#2012-how-do-you-balance-theoretical-complexity-and-real-data-structure-performance)
  در مقیاس بزرگ چگونه انتخاب ساختمان داده را میان پیچیدگی نظری و کارایی واقعی متعادل می‌کنی؟

## Web Security

### Authentication and account recovery (12)

**Keywords** authentication · MFA · passkey · account recovery · rate limit · احراز هویت · بازیابی حساب

- [139. How do authentication and authorization differ?](topics/14-security.md#139-how-do-authentication-and-authorization-differ) ★
  Authentication و Authorization چه فرقی دارند؟
- [1314. Authentication design — When should you require step-up authentication?](topics/14-security.md#1314-authentication-design--when-should-you-require-step-up-authentication)
  چه زمانی احراز هویت مجدد و قوی‌تر لازم است؟
- [1315. Authentication design — What makes factors independent?](topics/14-security.md#1315-authentication-design--what-makes-factors-independent)
  چه چیزی عامل‌های احراز هویت را مستقل می‌کند؟
- [1316. Authentication design — Why support phishing-resistant sign-in?](topics/14-security.md#1316-authentication-design--why-support-phishing-resistant-sign-in)
  چرا ورود مقاوم به Phishing را پشتیبانی کنیم؟
- [1317. Authentication design — Why protect account recovery equally?](topics/14-security.md#1317-authentication-design--why-protect-account-recovery-equally)
  چرا مسیر بازیابی حساب به‌اندازه ورود نیاز به محافظت دارد؟
- [1318. Authentication design — How do you measure login reliability?](topics/14-security.md#1318-authentication-design--how-do-you-measure-login-reliability)
  چطور قابل اعتماد بودن فرایند ورود را اندازه بگیریم؟
- [1324. Account recovery — Why use a generic reset response?](topics/14-security.md#1324-account-recovery--why-use-a-generic-reset-response)
  چرا پاسخ درخواست بازنشانی رمز را کلی و یکسان بدهیم؟
- [1325. Account recovery — What should a reset token be bound to?](topics/14-security.md#1325-account-recovery--what-should-a-reset-token-be-bound-to)
  Reset Token به چه اطلاعاتی وابسته باشد؟
- [1326. Account recovery — How do you enforce one-time use?](topics/14-security.md#1326-account-recovery--how-do-you-enforce-one-time-use)
  چطور استفاده یک‌باره از Reset Token را تضمین کنیم؟
- [1327. Account recovery — What happens to active sessions?](topics/14-security.md#1327-account-recovery--what-happens-to-active-sessions)
  بعد از تغییر رمز با نشست‌های فعال چه کنیم؟
- [1328. Account recovery — Why rate-limit reset delivery?](topics/14-security.md#1328-account-recovery--why-rate-limit-reset-delivery)
  چرا ارسال پیام بازیابی رمز را Rate Limit کنیم؟
- [2053. How do you protect a public API from credential stuffing and volumetric abuse?](topics/14-security.md#2053-how-do-you-protect-a-public-api-from-credential-stuffing-and-volumetric-abuse)
  یک API عمومی در معرض credential stuffing و حملات حجمی است. طراحی دفاعی شامل rate limit چندبعدی، account lockout امن، bot detection، WAF، audit و جلوگیری از denial of service ارائه کنید.

### Passwords and session cookies (12)

**Keywords** password · hash · salt · Argon2id · bcrypt · HttpOnly · SameSite · Secure · رمز عبور · کوکی

- [142. How should an application store passwords?](topics/14-security.md#142-how-should-an-application-store-passwords) ★
  رمز عبور کاربر را چگونه ذخیره کنیم؟
- [1319. Password handling — Why hash instead of reversible storage?](topics/14-security.md#1319-password-handling--why-hash-instead-of-reversible-storage)
  چرا Password را Hash کنیم و قابل رمزگشایی ذخیره نکنیم؟
- [1320. Password handling — What is a salt for?](topics/14-security.md#1320-password-handling--what-is-a-salt-for)
  Salt در هش گذرواژه چه کاربردی دارد؟
- [1321. Password handling — How do you upgrade password settings?](topics/14-security.md#1321-password-handling--how-do-you-upgrade-password-settings)
  چطور تنظیمات هش گذرواژه قدیمی را ارتقا دهیم؟
- [1322. Password handling — Why allow password managers?](topics/14-security.md#1322-password-handling--why-allow-password-managers)
  چرا استفاده از Password Manager را پشتیبانی کنیم؟
- [1323. Password handling — What should never enter telemetry?](topics/14-security.md#1323-password-handling--what-should-never-enter-telemetry)
  چه اطلاعاتی هرگز در Telemetry احراز هویت ثبت نشوند؟
- [1329. Session cookies — What does HttpOnly protect?](topics/14-security.md#1329-session-cookies--what-does-httponly-protect) ★
  پراپرتی HttpOnly کوکی از چه چیزی محافظت می‌کند؟
- [1330. Session cookies — What does Secure enforce?](topics/14-security.md#1330-session-cookies--what-does-secure-enforce)
  پراپرتی Secure کوکی چه چیزی را الزام می‌کند؟
- [1331. Session cookies — What does SameSite control?](topics/14-security.md#1331-session-cookies--what-does-samesite-control)
  SameSite چه رفتاری را کنترل می‌کند؟
- [1332. Session cookies — Why regenerate a session ID after login?](topics/14-security.md#1332-session-cookies--why-regenerate-a-session-id-after-login)
  چرا بعد از Login شناسه Session را عوض کنیم؟
- [1333. Session cookies — Absolute timeout or idle timeout?](topics/14-security.md#1333-session-cookies--absolute-timeout-or-idle-timeout)
  تفاوت Absolute Timeout و Idle Timeout در Session چیست؟
- [1994. How do cookies, server-side sessions and bearer tokens differ?](topics/14-security.md#1994-how-do-cookies-server-side-sessions-and-bearer-tokens-differ)
  تفاوت Cookie، Session و Bearer Token چیست؟

### JWT and OAuth (19)

**Keywords** JWT · access token · refresh token · OAuth · OIDC · PKCE · توکن · اکسس توکن

- [140. What should you validate in a JWT?](topics/14-security.md#140-what-should-you-validate-in-a-jwt) ★
  در اعتبارسنجی JWT چه چیزهایی مهم‌اند؟
- [1334. Token lifecycle — Why separate access and refresh tokens?](topics/14-security.md#1334-token-lifecycle--why-separate-access-and-refresh-tokens)
  چرا Access Token و Refresh Token را جدا کنیم؟
- [1335. Token lifecycle — What is refresh rotation?](topics/14-security.md#1335-token-lifecycle--what-is-refresh-rotation) ★
  Refresh Token Rotation چیست؟
- [1336. Token lifecycle — What if a rotated token reappears?](topics/14-security.md#1336-token-lifecycle--what-if-a-rotated-token-reappears)
  اگر Refresh Token قبلی دوباره استفاده شد چه کنیم؟
- [1337. Token lifecycle — How do concurrent refresh requests interact?](topics/14-security.md#1337-token-lifecycle--how-do-concurrent-refresh-requests-interact)
  چطور درخواست‌های هم‌زمان Refresh را مدیریت کنیم؟
- [1338. Token lifecycle — Where should mobile credentials live?](topics/14-security.md#1338-token-lifecycle--where-should-mobile-credentials-live)
  Credential اپ موبایل را کجا نگه داریم؟
- [1339. JWT validation — Why validate audience?](topics/14-security.md#1339-jwt-validation--why-validate-audience)
  چرا Claim مربوط به audience در JWT را بررسی کنیم؟
- [1340. JWT validation — What does issuer validation establish?](topics/14-security.md#1340-jwt-validation--what-does-issuer-validation-establish)
  بررسی issuer در JWT چه چیزی را مشخص می‌کند؟
- [1341. JWT validation — How do exp and nbf differ?](topics/14-security.md#1341-jwt-validation--how-do-exp-and-nbf-differ)
  فرق exp و nbf در JWT چیست؟
- [1342. JWT validation — Where should verification keys originate?](topics/14-security.md#1342-jwt-validation--where-should-verification-keys-originate)
  کلید اعتبارسنجی JWT را از کجا بگیریم؟
- [1343. JWT validation — Why minimize token claims?](topics/14-security.md#1343-jwt-validation--why-minimize-token-claims)
  چرا Claimهای اضافی را از Token حذف کنیم؟
- [1344. OAuth and OIDC — OAuth or OpenID Connect?](topics/14-security.md#1344-oauth-and-oidc--oauth-or-openid-connect) ★
  تفاوت OAuth و OpenID Connect چیست؟
- [1345. OAuth and OIDC — ID token or access token?](topics/14-security.md#1345-oauth-and-oidc--id-token-or-access-token)
  تفاوت ID Token و Access Token چیست؟
- [1346. OAuth and OIDC — Why use authorization code with PKCE?](topics/14-security.md#1346-oauth-and-oidc--why-use-authorization-code-with-pkce)
  چرا Authorization Code Flow همراه PKCE استفاده کنیم؟
- [1347. OAuth and OIDC — Why constrain redirect URIs?](topics/14-security.md#1347-oauth-and-oidc--why-constrain-redirect-uris)
  چرا Redirect URI را محدود کنیم؟
- [1348. OAuth and OIDC — What are state and nonce for?](topics/14-security.md#1348-oauth-and-oidc--what-are-state-and-nonce-for)
  پراپرتی‌های state و nonce چه کاربردی دارند؟
- [1997. How do you design refresh-token rotation with concurrent requests?](topics/14-security.md#1997-how-do-you-design-refresh-token-rotation-with-concurrent-requests)
  چطور برای سرویس مبتنی بر OAuth، Refresh Token Rotation را در حضور درخواست‌های همزمان طراحی می‌کنی؟
- [2057. How do you design centralized authentication for multiple microservices?](topics/14-security.md#2057-how-do-you-design-centralized-authentication-for-multiple-microservices)
  چگونه برای چندین Microservice سیستم احراز هویت امن و متمرکز طراحی می‌کنید؟
- [2058. How do you respond to stolen access and refresh tokens?](topics/14-security.md#2058-how-do-you-respond-to-stolen-access-and-refresh-tokens)
  اگر Access Token و Refresh Token کاربران به سرقت بروند، چگونه حادثه را مدیریت می‌کنید؟

### Authorization and tenancy (11)

**Keywords** authorization · RBAC · ABAC · least privilege · BOLA · IDOR · tenant isolation · مجوز · سطح دسترسی

- [1349. Authorization models — When does RBAC suffice?](topics/14-security.md#1349-authorization-models--when-does-rbac-suffice)
  چه زمانی RBAC برای کنترل دسترسی کافی است؟
- [1350. Authorization models — When does ABAC fit better?](topics/14-security.md#1350-authorization-models--when-does-abac-fit-better)
  چه زمانی ABAC انتخاب مناسب‌تری است؟
- [1351. Authorization models — What is least privilege?](topics/14-security.md#1351-authorization-models--what-is-least-privilege)
  اصل Least Privilege چیست؟
- [1352. Authorization models — What does deny by default mean?](topics/14-security.md#1352-authorization-models--what-does-deny-by-default-mean)
  Deny by Default در Authorization چیست؟
- [1353. Authorization models — Why separate approval and initiation?](topics/14-security.md#1353-authorization-models--why-separate-approval-and-initiation)
  چرا ایجاد و تأیید عملیات حساس مالی را جدا کنیم؟
- [1354. Object authorization — Why is an opaque ID insufficient?](topics/14-security.md#1354-object-authorization--why-is-an-opaque-id-insufficient)
  چرا شناسه غیرقابل‌حدس برای محافظت از Resource کافی نیست؟
- [1355. Object authorization — Where do you enforce tenant isolation?](topics/14-security.md#1355-object-authorization--where-do-you-enforce-tenant-isolation) ★
  Tenant Isolation را کجای سیستم بررسی کنیم؟
- [1356. Object authorization — How do you scope list endpoints?](topics/14-security.md#1356-object-authorization--how-do-you-scope-list-endpoints)
  چطور List Endpoint را به داده‌های مجاز کاربر محدود کنیم؟
- [1357. Object authorization — How do you prevent excessive property exposure?](topics/14-security.md#1357-object-authorization--how-do-you-prevent-excessive-property-exposure)
  چطور جلوی نمایش فیلدهای بیش از حد مجاز را بگیریم؟
- [1358. Object authorization — How do you test revoked access?](topics/14-security.md#1358-object-authorization--how-do-you-test-revoked-access)
  چطور قطع دسترسی کاربر را تست کنیم؟
- [2005. How do you design tenant isolation for data and shared resources?](topics/14-security.md#2005-how-do-you-design-tenant-isolation-for-data-and-shared-resources)
  برای یک پلتفرم چندمستاجری چه مدل جداسازی داده و منابع طراحی می‌کنی؟

### CORS, CSRF and XSS (16)

**Keywords** CORS · CSRF · XSS · origin · preflight · CSP · امنیت مرورگر

- [141. How do CORS, CSRF and XSS differ?](topics/14-security.md#141-how-do-cors-csrf-and-xss-differ) ★
  تفاوت CORS و CSRF و XSS چیست؟
- [1359. Browser boundaries — What is an origin?](topics/14-security.md#1359-browser-boundaries--what-is-an-origin)
  Origin در مرورگر چیست؟
- [1360. Browser boundaries — What is a preflight?](topics/14-security.md#1360-browser-boundaries--what-is-a-preflight)
  درخواست Preflight در CORS چیست؟
- [1361. Browser boundaries — Why specify explicit credentialed origins?](topics/14-security.md#1361-browser-boundaries--why-specify-explicit-credentialed-origins)
  چرا برای CORS همراه Credential باید Originهای دقیق تعیین کنیم؟
- [1362. Browser boundaries — Does CORS authenticate API clients?](topics/14-security.md#1362-browser-boundaries--does-cors-authenticate-api-clients)
  آیا CORS هویت Client API را احراز می‌کند؟
- [1363. Browser boundaries — When should Vary Origin be sent?](topics/14-security.md#1363-browser-boundaries--when-should-vary-origin-be-sent)
  چه زمانی Vary: Origin بفرستیم؟
- [1364. CSRF protection — When is CSRF relevant?](topics/14-security.md#1364-csrf-protection--when-is-csrf-relevant)
  CSRF چه زمانی یک خطر محسوب می‌شود؟
- [1365. CSRF protection — How does an anti-CSRF token help?](topics/14-security.md#1365-csrf-protection--how-does-an-anti-csrf-token-help)
  Anti-CSRF Token چطور محافظت می‌کند؟
- [1366. CSRF protection — Why keep GET free of state changes?](topics/14-security.md#1366-csrf-protection--why-keep-get-free-of-state-changes)
  چرا GET نباید باعث تغییر وضعیت شود؟
- [1367. CSRF protection — Is SameSite enough on its own?](topics/14-security.md#1367-csrf-protection--is-samesite-enough-on-its-own)
  آیا SameSite به‌تنهایی برای جلوگیری از CSRF کافی است؟
- [1368. CSRF protection — Where do you check request origin?](topics/14-security.md#1368-csrf-protection--where-do-you-check-request-origin)
  Origin درخواست را کجا بررسی کنیم؟
- [1369. Output safety — Why does escaping depend on context?](topics/14-security.md#1369-output-safety--why-does-escaping-depend-on-context)
  چرا Escape کردن داده به Context خروجی وابسته است؟
- [1370. Output safety — What is a safe default for plain text?](topics/14-security.md#1370-output-safety--what-is-a-safe-default-for-plain-text)
  روش امن نمایش متن ساده کاربر چیست؟
- [1371. Output safety — What if users need rich text?](topics/14-security.md#1371-output-safety--what-if-users-need-rich-text)
  اگر کاربر نیاز به Rich Text دارد چه کنیم؟
- [1372. Output safety — What does CSP add?](topics/14-security.md#1372-output-safety--what-does-csp-add)
  Content Security Policy چه لایه‌ای اضافه می‌کند؟
- [1373. Output safety — How do you handle user-provided links?](topics/14-security.md#1373-output-safety--how-do-you-handle-user-provided-links)
  چطور لینک واردشده توسط کاربر را بررسی کنیم؟

### Validation, SQL and file safety (16)

**Keywords** SQL injection · validation · upload · SSRF · input · allowlist · تزریق اس کیو ال · اعتبارسنجی · آپلود

- [143. How do you prevent SQL injection in QueryBuilder?](topics/14-security.md#143-how-do-you-prevent-sql-injection-in-querybuilder) ★
  چطور از SQL Injection در QueryBuilder پیشگیری می‌کنید؟
- [1374. Input validation — Validation or sanitization?](topics/14-security.md#1374-input-validation--validation-or-sanitization)
  تفاوت Validation و Sanitization چیست؟
- [1375. Input validation — Where should size limits apply?](topics/14-security.md#1375-input-validation--where-should-size-limits-apply)
  محدودیت حجم ورودی در کدام لایه اعمال شود؟
- [1376. Input validation — Why allowlist writable properties?](topics/14-security.md#1376-input-validation--why-allowlist-writable-properties) ★
  چرا فقط فیلدهای مجاز برای ویرایش را قبول کنیم؟
- [1377. Input validation — How should dynamic sort fields work?](topics/14-security.md#1377-input-validation--how-should-dynamic-sort-fields-work)
  چطور نام ستون Sort پویا را مدیریت کنیم؟
- [1378. Input validation — Why retain database constraints?](topics/14-security.md#1378-input-validation--why-retain-database-constraints)
  چرا با وجود اعتبارسنجی برنامه Constraint دیتابیس لازم است؟
- [1379. File safety — Why distrust a supplied MIME type?](topics/14-security.md#1379-file-safety--why-distrust-a-supplied-mime-type)
  چرا MIME Type ارسالی هنگام Upload را به‌تنهایی معتبر ندانیم؟
- [1380. File safety — How do you choose a storage filename?](topics/14-security.md#1380-file-safety--how-do-you-choose-a-storage-filename)
  نام فایل ذخیره‌شده را چطور تعیین کنیم؟
- [1381. File safety — Where should unreviewed files live?](topics/14-security.md#1381-file-safety--where-should-unreviewed-files-live)
  فایل‌های هنوز بررسی‌نشده را کجا نگه داریم؟
- [1382. File safety — How do you authorize download?](topics/14-security.md#1382-file-safety--how-do-you-authorize-download)
  چطور دسترسی به دانلود فایل را بررسی کنیم؟
- [1383. File safety — Why bound processing after upload?](topics/14-security.md#1383-file-safety--why-bound-processing-after-upload)
  چرا منابع پردازش بعد از آپلود را محدود کنیم؟
- [1384. Outbound requests — Why avoid arbitrary destination URLs?](topics/14-security.md#1384-outbound-requests--why-avoid-arbitrary-destination-urls)
  چرا مقصد URL دلخواه برای درخواست خروجی سرویس خطرناک است؟
- [1385. Outbound requests — Where does egress policy help?](topics/14-security.md#1385-outbound-requests--where-does-egress-policy-help)
  Egress Policy کجا کمک می‌کند؟
- [1386. Outbound requests — Why control redirects on server requests?](topics/14-security.md#1386-outbound-requests--why-control-redirects-on-server-requests)
  چرا Redirect درخواست سمت سرور را کنترل کنیم؟
- [1387. Outbound requests — What limits should a fetch have?](topics/14-security.md#1387-outbound-requests--what-limits-should-a-fetch-have)
  فراخوانی Fetch چه محدودیت‌هایی داشته باشد؟
- [1388. Outbound requests — How do you handle provider credentials?](topics/14-security.md#1388-outbound-requests--how-do-you-handle-provider-credentials)
  Credential سرویس خارجی را چطور مدیریت کنیم؟

### Secrets, auditing and threat modeling (22)

**Keywords** secret rotation · audit log · SBOM · supply chain · threat model · مدیریت اسرار · حسابرسی

- [1389. Secrets management — Why separate environment credentials?](topics/14-security.md#1389-secrets-management--why-separate-environment-credentials)
  چرا Credential محیط‌های توسعه و تولید جدا باشند؟
- [1390. Secrets management — Where should application secrets be delivered?](topics/14-security.md#1390-secrets-management--where-should-application-secrets-be-delivered)
  Secret برنامه از چه مسیری به سرویس برسد؟
- [1391. Secrets management — Why prefer short-lived credentials?](topics/14-security.md#1391-secrets-management--why-prefer-short-lived-credentials)
  چرا Credential با عمر کوتاه را ترجیح می‌دهیم؟
- [1392. Secrets management — What is the first response to a disclosed key?](topics/14-security.md#1392-secrets-management--what-is-the-first-response-to-a-disclosed-key)
  اولین اقدام هنگام لو رفتن یک کلید دسترسی چیست؟
- [1393. Secrets management — How do you verify rotation?](topics/14-security.md#1393-secrets-management--how-do-you-verify-rotation)
  چطور موفق بودن Rotation را تأیید کنیم؟
- [1394. Security logging — What belongs in an audit event?](topics/14-security.md#1394-security-logging--what-belongs-in-an-audit-event)
  در Audit Event چه اطلاعاتی ثبت کنیم؟
- [1395. Security logging — Why avoid complete request headers?](topics/14-security.md#1395-security-logging--why-avoid-complete-request-headers)
  چرا همه Headerهای درخواست را ذخیره نکنیم؟
- [1396. Security logging — How do you preserve log integrity?](topics/14-security.md#1396-security-logging--how-do-you-preserve-log-integrity)
  چطور یکپارچگی لاگ امنیتی را حفظ کنیم؟
- [1397. Security logging — What should trigger an alert?](topics/14-security.md#1397-security-logging--what-should-trigger-an-alert)
  چه رویدادی باید هشدار امنیتی ایجاد کند؟
- [1398. Security logging — Why synchronize clocks?](topics/14-security.md#1398-security-logging--why-synchronize-clocks)
  چرا ساعت سرویس‌ها را همگام کنیم؟
- [1399. Supply chain — What does a lockfile guarantee?](topics/14-security.md#1399-supply-chain--what-does-a-lockfile-guarantee)
  Lockfile چه چیزی را تضمین می‌کند؟
- [1400. Supply chain — What is an SBOM?](topics/14-security.md#1400-supply-chain--what-is-an-sbom)
  SBOM چیست؟
- [1401. Supply chain — How do you prioritize a dependency fix?](topics/14-security.md#1401-supply-chain--how-do-you-prioritize-a-dependency-fix)
  چطور اولویت رفع آسیب‌پذیری یک Dependency را تعیین کنیم؟
- [1402. Supply chain — Why isolate CI permissions?](topics/14-security.md#1402-supply-chain--why-isolate-ci-permissions)
  چرا سطح دسترسی CI را محدود کنیم؟
- [1403. Supply chain — How do you ship a patched image?](topics/14-security.md#1403-supply-chain--how-do-you-ship-a-patched-image)
  چطور Image اصلاح‌شده امنیتی را منتشر کنیم؟
- [1404. Threat modeling — What is a trust boundary?](topics/14-security.md#1404-threat-modeling--what-is-a-trust-boundary)
  Trust Boundary چیست؟
- [1405. Threat modeling — Which assets need explicit protection?](topics/14-security.md#1405-threat-modeling--which-assets-need-explicit-protection)
  در Threat Modeling از کدام Assetها به‌طور صریح محافظت کنیم؟
- [1406. Threat modeling — How do you prioritize controls?](topics/14-security.md#1406-threat-modeling--how-do-you-prioritize-controls)
  چطور کنترل‌های امنیتی را اولویت‌بندی کنیم؟
- [1407. Threat modeling — How do you verify a control in CI?](topics/14-security.md#1407-threat-modeling--how-do-you-verify-a-control-in-ci)
  چطور یک کنترل امنیتی را در CI اعتبارسنجی کنیم؟
- [1408. Threat modeling — What is residual risk?](topics/14-security.md#1408-threat-modeling--what-is-residual-risk)
  Residual Risk چیست؟
- [2004. How do you set shared security standards across many backend services?](topics/14-security.md#2004-how-do-you-set-shared-security-standards-across-many-backend-services)
  چطور برای ۲۰ سرویس استاندارد امنیتی مشترک تعریف می‌کنی بدون اینکه مانع سرعت تیم‌ها شوی؟
- [2006. How do you design an organization-wide remediation after a data breach?](topics/14-security.md#2006-how-do-you-design-an-organization-wide-remediation-after-a-data-breach)
  بعد از افشای داده در یک سرویس، چگونه برنامهٔ اصلاح سازمانی طراحی می‌کنی؟

### Identity and authorization essentials (10)

**Keywords** authentication · authorization · JWT · Session · Access Token · Refresh Token · RBAC · ABAC · ACL · least privilege · broken access control

- [1706. What is the difference between Authentication and Authorization?](topics/14-security.md#1706-what-is-the-difference-between-authentication-and-authorization)
  فرق Authentication و Authorization چیست؟
- [1711. How does JWT work and how does it differ from Session-based Authentication?](topics/14-security.md#1711-how-does-jwt-work-and-how-does-it-differ-from-session-based-authentication)
  JWT چگونه کار می‌کند و چه تفاوتی با Session دارد؟
- [1712. What is the difference between Access Token and Refresh Token?](topics/14-security.md#1712-what-is-the-difference-between-access-token-and-refresh-token)
  تفاوت Access Token و Refresh Token چیست؟
- [1713. What is the difference between RBAC, ABAC, and ACL?](topics/14-security.md#1713-what-is-the-difference-between-rbac-abac-and-acl)
  تفاوت RBAC و ABAC و ACL چیست؟
- [1714. What is the Principle of Least Privilege?](topics/14-security.md#1714-what-is-the-principle-of-least-privilege)
  اصل حداقل سطح دسترسی چیست؟
- [1716. What is Broken Access Control?](topics/14-security.md#1716-what-is-broken-access-control)
  آسیب‌پذیری Broken Access Control چیست؟
- [1807. What is Session-based Authentication?](topics/14-security.md#1807-what-is-session-based-authentication)
  Session-based Authentication چیست و چگونه کار می‌کند؟
- [1808. What is RBAC?](topics/14-security.md#1808-what-is-rbac)
  RBAC یا Role-Based Access Control چیست؟
- [1809. What is ABAC?](topics/14-security.md#1809-what-is-abac)
  ABAC یا Attribute-Based Access Control چیست؟
- [1810. What is an Access Control List (ACL)?](topics/14-security.md#1810-what-is-an-access-control-list-acl)
  ACL یا Access Control List چیست؟

### Cryptography and transport essentials (11)

**Keywords** encryption · hashing · encoding · Base64 · TLS · HTTPS · MITM · certificate

- [1707. What is the difference between Encryption, Hashing, and Encoding?](topics/14-security.md#1707-what-is-the-difference-between-encryption-hashing-and-encoding)
  فرق Encryption و Hashing و Encoding چیست؟
- [1715. Why is using SHA256 for password storage insecure?](topics/14-security.md#1715-why-is-using-sha256-for-password-storage-insecure)
  چرا استفاده از SHA256 برای ذخیره پسورد ناامن است؟
- [1720. How does TLS protect data in transit?](topics/14-security.md#1720-how-does-tls-protect-data-in-transit)
  TLS چگونه از اطلاعات در حال انتقال محافظت می‌کند؟
- [1721. What is a Man-in-the-Middle (MITM) attack?](topics/14-security.md#1721-what-is-a-man-in-the-middle-mitm-attack)
  حمله MITM چیست؟
- [1803. What is Encryption and when should you use it?](topics/14-security.md#1803-what-is-encryption-and-when-should-you-use-it)
  Encryption چیست و چه کاربردی دارد؟
- [1804. What is Hashing and what does it guarantee?](topics/14-security.md#1804-what-is-hashing-and-what-does-it-guarantee)
  Hashing چیست و چه کاربردی دارد؟
- [1805. What is Encoding and how does it differ from Encryption?](topics/14-security.md#1805-what-is-encoding-and-how-does-it-differ-from-encryption)
  Encoding چیست و با Encryption چه تفاوتی دارد؟
- [1806. What is Base64 and does it protect secrets?](topics/14-security.md#1806-what-is-base64-and-does-it-protect-secrets)
  Base64 چیست و آیا اطلاعات محرمانه را محافظت می‌کند؟
- [1817. What is TLS and how does it differ from HTTPS?](topics/14-security.md#1817-what-is-tls-and-how-does-it-differ-from-https)
  TLS چیست و TLS با HTTPS چه تفاوتی دارد؟
- [1832. How do Encryption, Hashing, Encoding and Base64 differ?](topics/14-security.md#1832-how-do-encryption-hashing-encoding-and-base64-differ)
  تفاوت Encryption، Hashing، Encoding و Base64 چیست و هرکدام کجا کاربرد دارند؟
- [2069. How do encryption, hashing, encoding and Base64 differ?](topics/14-security.md#2069-how-do-encryption-hashing-encoding-and-base64-differ)
  تفاوت Encryption، Hashing، Encoding و Base64 چیست؟

### Web attacks and security controls (17)

**Keywords** SQL injection · XSS · CSRF · CORS · SSRF · rate limiting · throttling · secrets management · zero trust · defense in depth

- [1708. What is SQL Injection and how can you prevent it?](topics/14-security.md#1708-what-is-sql-injection-and-how-can-you-prevent-it)
  حمله SQL Injection چیست و چگونه از آن جلوگیری می‌کنید؟
- [1709. What is Cross-Site Scripting (XSS)?](topics/14-security.md#1709-what-is-cross-site-scripting-xss)
  حمله XSS چیست و چه انواعی دارد؟
- [1710. What is Cross-Site Request Forgery (CSRF)?](topics/14-security.md#1710-what-is-cross-site-request-forgery-csrf)
  حمله CSRF چیست و چگونه از آن جلوگیری می‌کنید؟
- [1717. What is Rate Limiting and how does it differ from Throttling?](topics/14-security.md#1717-what-is-rate-limiting-and-how-does-it-differ-from-throttling)
  Rate Limiting چیست و چه تفاوتی با Throttling دارد؟
- [1718. What is CORS and does it protect against server-side attacks?](topics/14-security.md#1718-what-is-cors-and-does-it-protect-against-server-side-attacks)
  CORS چیست و آیا جلوی حملات سمت سرور را می‌گیرد؟
- [1719. What is Server-Side Request Forgery (SSRF)?](topics/14-security.md#1719-what-is-server-side-request-forgery-ssrf)
  حمله SSRF چیست؟
- [1722. What is Secrets Management?](topics/14-security.md#1722-what-is-secrets-management)
  مدیریت اطلاعات محرمانه چیست؟
- [1723. How do you prevent lateral movement after a Kubernetes service is compromised?](topics/14-security.md#1723-how-do-you-prevent-lateral-movement-after-a-kubernetes-service-is-compromised)
  اگر یکی از سرویس‌های Kubernetes مورد نفوذ قرار بگیرد، چگونه از گسترش حمله جلوگیری می‌کنید؟
- [1724. What is the difference between Vulnerability, Threat, and Risk?](topics/14-security.md#1724-what-is-the-difference-between-vulnerability-threat-and-risk)
  تفاوت Vulnerability و Threat و Risk چیست؟
- [1725. How would you prevent privilege escalation after an account compromise?](topics/14-security.md#1725-how-would-you-prevent-privilege-escalation-after-an-account-compromise)
  اگر یک حساب کاربری مورد نفوذ قرار بگیرد، چگونه از گسترش نفوذ جلوگیری می‌کنید؟
- [1811. What is Rate Limiting?](topics/14-security.md#1811-what-is-rate-limiting)
  Rate Limiting در API چیست؟
- [1812. What is Throttling and when should it be used?](topics/14-security.md#1812-what-is-throttling-and-when-should-it-be-used)
  Throttling چیست و چه تفاوتی با Rate Limiting دارد؟
- [1813. What are Stored, Reflected and DOM-based XSS?](topics/14-security.md#1813-what-are-stored-reflected-and-dom-based-xss)
  تفاوت Stored XSS، Reflected XSS و DOM-based XSS چیست؟
- [1814. What is Same-Origin Policy and how does CORS relate to it?](topics/14-security.md#1814-what-is-same-origin-policy-and-how-does-cors-relate-to-it)
  Same-Origin Policy چیست و چه ارتباطی با CORS دارد؟
- [1815. What is Defense in Depth?](topics/14-security.md#1815-what-is-defense-in-depth)
  Defense in Depth چیست؟
- [1816. What is Zero Trust in service-to-service security?](topics/14-security.md#1816-what-is-zero-trust-in-service-to-service-security)
  Zero Trust در معماری Distributed System چیست؟
- [2052. How do CSRF, XSS, SSRF and SQL injection differ and how do defenses complement each other?](topics/14-security.md#2052-how-do-csrf-xss-ssrf-and-sql-injection-differ-and-how-do-defenses-complement-each-other)
  تفاوت CSRF، XSS، SSRF و SQL Injection را توضیح دهید. برای هرکدام یک مسیر دفاعی چندلایه در یک backend مدرن ارائه کنید.

## Testing

### Test strategy and test design (12)

**Keywords** unit test · integration test · E2E · test pyramid · boundary value · تست واحد · تست یکپارچه

- [144. How do unit, integration and end-to-end tests differ?](topics/15-testing.md#144-how-do-unit-integration-and-end-to-end-tests-differ) ★
  Unit و Integration و E2E چه تفاوتی دارند؟
- [1409. Test strategy — How do you prioritize tests by risk?](topics/15-testing.md#1409-test-strategy--how-do-you-prioritize-tests-by-risk)
  چطور تست‌ها را بر اساس ریسک اولویت‌بندی کنیم؟
- [1410. Test strategy — What belongs in a fast pull request suite?](topics/15-testing.md#1410-test-strategy--what-belongs-in-a-fast-pull-request-suite)
  چه تست‌هایی باید در Suite سریع Pull Request قرار بگیرند؟
- [1411. Test strategy — Why avoid an E2E-only strategy?](topics/15-testing.md#1411-test-strategy--why-avoid-an-e2e-only-strategy)
  چرا فقط به تست E2E متکی نباشیم؟
- [1412. Test strategy — When is integration more valuable than a unit test?](topics/15-testing.md#1412-test-strategy--when-is-integration-more-valuable-than-a-unit-test)
  چه زمانی Integration Test از Unit Test مفیدتر است؟
- [1413. Test strategy — How do you choose critical journeys?](topics/15-testing.md#1413-test-strategy--how-do-you-choose-critical-journeys)
  چطور مسیرهای حیاتی کاربر را برای تست انتخاب کنیم؟
- [1414. Test strategy — What makes a test maintainable?](topics/15-testing.md#1414-test-strategy--what-makes-a-test-maintainable)
  چه چیزی یک تست را قابل نگهداری می‌کند؟
- [1415. Test case design — What is boundary value analysis?](topics/15-testing.md#1415-test-case-design--what-is-boundary-value-analysis) ★
  Boundary Value Analysis در تست چیست؟
- [1416. Test case design — How do equivalence classes reduce test count?](topics/15-testing.md#1416-test-case-design--how-do-equivalence-classes-reduce-test-count)
  Equivalence Class چطور تعداد تست‌ها را کم می‌کند؟
- [1417. Test case design — When is a decision table useful?](topics/15-testing.md#1417-test-case-design--when-is-a-decision-table-useful)
  چه زمانی Decision Table برای تست مفید است؟
- [1418. Test case design — How do you test rule precedence?](topics/15-testing.md#1418-test-case-design--how-do-you-test-rule-precedence)
  چطور اولویت اجرای چند قانون را تست کنیم؟
- [1419. Test case design — What does a negative test prove?](topics/15-testing.md#1419-test-case-design--what-does-a-negative-test-prove)
  تست منفی چه چیزی را ثابت می‌کند؟

### Unit tests and Jest mocks (17)

**Keywords** Jest · mock · stub · fake · spy · spyOn · mockClear · mockReset · mockRestore · fake timer · ماک · موک

- [146. How do mocks, stubs and fakes differ?](topics/15-testing.md#146-how-do-mocks-stubs-and-fakes-differ) ★
  Mock و Stub و Fake چه فرقی دارند؟
- [1420. Unit tests — What is Arrange Act Assert?](topics/15-testing.md#1420-unit-tests--what-is-arrange-act-assert)
  Arrange Act Assert چیست؟
- [1421. Unit tests — Why inject a clock?](topics/15-testing.md#1421-unit-tests--why-inject-a-clock)
  چرا زمان را به شکل Clock تزریق کنیم؟
- [1422. Unit tests — Should private methods be tested directly?](topics/15-testing.md#1422-unit-tests--should-private-methods-be-tested-directly)
  آیا متدهای Private را مستقیماً تست کنیم؟
- [1423. Unit tests — When is interaction verification useful?](topics/15-testing.md#1423-unit-tests--when-is-interaction-verification-useful)
  چه زمانی بررسی فراخوانی وابستگی مفید است؟
- [1424. Unit tests — Why avoid exact assertions on incidental calls?](topics/15-testing.md#1424-unit-tests--why-avoid-exact-assertions-on-incidental-calls)
  چرا روی فراخوانی‌های داخلی بی‌اهمیت Assertion سخت نگذاریم؟
- [1425. Jest mocks — How do you model successive outcomes?](topics/15-testing.md#1425-jest-mocks--how-do-you-model-successive-outcomes)
  چطور خروجی‌های پشت‌سرهم یک Mock را در Jest مدل کنیم؟
- [1426. Jest mocks — What does mockClear remove?](topics/15-testing.md#1426-jest-mocks--what-does-mockclear-remove)
  mockClear چه چیزی را پاک می‌کند؟
- [1427. Jest mocks — How does mockReset differ?](topics/15-testing.md#1427-jest-mocks--how-does-mockreset-differ)
  تفاوت mockReset و mockClear چیست؟
- [1428. Jest mocks — When is mockRestore appropriate?](topics/15-testing.md#1428-jest-mocks--when-is-mockrestore-appropriate)
  چه زمانی mockRestore کاربرد دارد؟
- [1429. Jest mocks — Does spyOn call the original implementation?](topics/15-testing.md#1429-jest-mocks--does-spyon-call-the-original-implementation)
  آیا spyOn به‌طور پیش‌فرض پیاده‌سازی واقعی را صدا می‌زند؟
- [1430. Async tests — Why await an async assertion?](topics/15-testing.md#1430-async-tests--why-await-an-async-assertion)
  چرا Assertion ناهم‌زمان را await کنیم؟
- [1431. Async tests — How do you test a rejected promise?](topics/15-testing.md#1431-async-tests--how-do-you-test-a-rejected-promise)
  چطور Promise ردشده را در Jest تست کنیم؟
- [1432. Async tests — Why avoid mixing done and returned promises?](topics/15-testing.md#1432-async-tests--why-avoid-mixing-done-and-returned-promises)
  چرا callback done و Promise برگشتی را با هم ترکیب نکنیم؟
- [1433. Async tests — How do fake timers help?](topics/15-testing.md#1433-async-tests--how-do-fake-timers-help)
  Fake Timer چه کمکی به تست می‌کند؟
- [1434. Async tests — Why can pending promises remain after advancing timers?](topics/15-testing.md#1434-async-tests--why-can-pending-promises-remain-after-advancing-timers)
  چرا بعد از جلو بردن Timer ممکن است Promiseها هنوز Pending باشند؟
- [1983. What is a Spy and how does it differ from a Stub and a Mock?](topics/15-testing.md#1983-what-is-a-spy-and-how-does-it-differ-from-a-stub-and-a-mock)
  Spy در تست چیست و با Stub و Mock چه تفاوتی دارد؟

### NestJS and HTTP integration tests (15)

**Keywords** TestingModule · overrideProvider · Supertest · Testcontainers · repository · NestJS · تست نست · تست API

- [1435. Nest testing module — What does compile do?](topics/15-testing.md#1435-nest-testing-module--what-does-compile-do)
  compile در TestingModule نست چه کاری انجام می‌دهد؟
- [1436. Nest testing module — How do you replace a payment provider?](topics/15-testing.md#1436-nest-testing-module--how-do-you-replace-a-payment-provider) ★
  چطور Payment Provider را در تست Nest جایگزین کنیم؟
- [1437. Nest testing module — How do you replace a TypeORM repository?](topics/15-testing.md#1437-nest-testing-module--how-do-you-replace-a-typeorm-repository)
  چطور Repository تایپ‌اورم را در تست Nest جایگزین کنیم؟
- [1438. Nest testing module — When is module.resolve needed?](topics/15-testing.md#1438-nest-testing-module--when-is-moduleresolve-needed)
  چه زمانی به module.resolve نیاز داریم؟
- [1439. Nest testing module — When can a test skip TestingModule?](topics/15-testing.md#1439-nest-testing-module--when-can-a-test-skip-testingmodule)
  چه زمانی تست Nest می‌تواند بدون TestingModule انجام شود؟
- [1440. Nest HTTP tests — How do you start a Nest test application?](topics/15-testing.md#1440-nest-http-tests--how-do-you-start-a-nest-test-application) ★
  چطور Nest Application را برای تست راه‌اندازی کنیم؟
- [1441. Nest HTTP tests — Why mirror global pipes from main?](topics/15-testing.md#1441-nest-http-tests--why-mirror-global-pipes-from-main)
  چرا Global Pipeهای main را در تست HTTP هم اعمال کنیم؟
- [1442. Nest HTTP tests — What does Supertest exercise?](topics/15-testing.md#1442-nest-http-tests--what-does-supertest-exercise)
  Supertest چه لایه‌هایی را تست می‌کند؟
- [1443. Nest HTTP tests — When should you override a guard?](topics/15-testing.md#1443-nest-http-tests--when-should-you-override-a-guard)
  چه زمانی Guard را در تست Override کنیم؟
- [1444. Nest HTTP tests — How do you prevent open handles?](topics/15-testing.md#1444-nest-http-tests--how-do-you-prevent-open-handles)
  چطور جلوی باقی‌ماندن Open Handleها در تست را بگیریم؟
- [1445. Database integration — Why use the production database engine?](topics/15-testing.md#1445-database-integration--why-use-the-production-database-engine)
  چرا تست Integration را با همان موتور دیتابیس تولید انجام دهیم؟
- [1446. Database integration — How do test containers help?](topics/15-testing.md#1446-database-integration--how-do-test-containers-help)
  Testcontainers چه کمکی می‌کند؟
- [1447. Database integration — How do you prepare the schema?](topics/15-testing.md#1447-database-integration--how-do-you-prepare-the-schema)
  چطور Schema دیتابیس تست را آماده کنیم؟
- [1448. Database integration — When does rollback-based cleanup fail?](topics/15-testing.md#1448-database-integration--when-does-rollback-based-cleanup-fail)
  چه زمانی پاک‌سازی تست با Rollback کافی نیست؟
- [1449. Database integration — How do parallel workers avoid collisions?](topics/15-testing.md#1449-database-integration--how-do-parallel-workers-avoid-collisions)
  چطور جلوی برخورد داده بین Workerهای تست موازی را بگیریم؟

### Race conditions and migrations (10)

**Keywords** race condition · concurrency · transaction · optimistic locking · migration · تداخل همزمانی · تست مایگریشن

- [1450. Race condition tests — How do you force a reproducible race?](topics/15-testing.md#1450-race-condition-tests--how-do-you-force-a-reproducible-race)
  چطور یک Race Condition قابل بازتولید ایجاد کنیم؟
- [1451. Race condition tests — What should the stock test assert?](topics/15-testing.md#1451-race-condition-tests--what-should-the-stock-test-assert) ★
  تست رقابت بر سر آخرین موجودی چه چیزهایی را بررسی کند؟
- [1452. Race condition tests — Why inspect persisted state after a conflict?](topics/15-testing.md#1452-race-condition-tests--why-inspect-persisted-state-after-a-conflict)
  چرا بعد از Conflict وضعیت ماندگار دیتابیس را هم بررسی کنیم؟
- [1453. Race condition tests — How do you test idempotency under concurrency?](topics/15-testing.md#1453-race-condition-tests--how-do-you-test-idempotency-under-concurrency)
  چطور Idempotency را تحت هم‌زمانی تست کنیم؟
- [1454. Race condition tests — How do you test optimistic locking?](topics/15-testing.md#1454-race-condition-tests--how-do-you-test-optimistic-locking)
  چطور Optimistic Locking را تست کنیم؟
- [1455. Migration tests — Why test from a populated schema?](topics/15-testing.md#1455-migration-tests--why-test-from-a-populated-schema)
  چرا Migration را روی Schema دارای داده تست کنیم؟
- [1456. Migration tests — How do you verify a backfill?](topics/15-testing.md#1456-migration-tests--how-do-you-verify-a-backfill)
  چطور صحت Backfill را بررسی کنیم؟
- [1457. Migration tests — How do you simulate interrupted migration?](topics/15-testing.md#1457-migration-tests--how-do-you-simulate-interrupted-migration)
  چطور قطع شدن Migration وسط کار را شبیه‌سازی کنیم؟
- [1458. Migration tests — How do you test backward compatibility?](topics/15-testing.md#1458-migration-tests--how-do-you-test-backward-compatibility)
  چطور Backward Compatibility تغییر Schema را تست کنیم؟
- [1459. Migration tests — How do you evaluate lock impact?](topics/15-testing.md#1459-migration-tests--how-do-you-evaluate-lock-impact)
  چطور تأثیر قفل DDL را بررسی کنیم؟

### API and event contract tests (12)

**Keywords** contract test · consumer driven · OpenAPI · broker · retry · outbox · تست قرارداد · تست پیام

- [145. How do you test a message consumer under failure?](topics/15-testing.md#145-how-do-you-test-a-message-consumer-under-failure) ★
  برای مصرف‌کنندهٔ پیام چه تستی می‌نویسید؟
- [1460. API contract tests — What is a consumer-driven contract?](topics/15-testing.md#1460-api-contract-tests--what-is-a-consumer-driven-contract) ★
  Consumer-Driven Contract Test چیست؟
- [1461. API contract tests — What does OpenAPI validation catch?](topics/15-testing.md#1461-api-contract-tests--what-does-openapi-validation-catch)
  اعتبارسنجی OpenAPI چه خطاهایی را پیدا می‌کند؟
- [1462. API contract tests — What can schema validation miss?](topics/15-testing.md#1462-api-contract-tests--what-can-schema-validation-miss)
  Schema Validation ممکن است چه ایرادهایی را تشخیص ندهد؟
- [1463. API contract tests — How do you test optional fields?](topics/15-testing.md#1463-api-contract-tests--how-do-you-test-optional-fields)
  چطور فیلدهای Optional قرارداد API را تست کنیم؟
- [1464. API contract tests — When should a provider change be blocked?](topics/15-testing.md#1464-api-contract-tests--when-should-a-provider-change-be-blocked)
  چه زمانی باید تغییر Provider در CI متوقف شود؟
- [1465. Message tests — How do you test backward event compatibility?](topics/15-testing.md#1465-message-tests--how-do-you-test-backward-event-compatibility)
  چطور سازگاری مصرف‌کننده جدید با Event قدیمی را تست کنیم؟
- [1466. Message tests — How do you test message reordering?](topics/15-testing.md#1466-message-tests--how-do-you-test-message-reordering)
  چطور به‌هم خوردن ترتیب پیام‌ها را تست کنیم؟
- [1467. Message tests — What should a poison-message test check?](topics/15-testing.md#1467-message-tests--what-should-a-poison-message-test-check)
  تست Poison Message چه چیزهایی را بررسی کند؟
- [1468. Message tests — How do you test an outbox relay?](topics/15-testing.md#1468-message-tests--how-do-you-test-an-outbox-relay)
  چطور Outbox Relay را تست کنیم؟
- [1469. Message tests — Why test with an actual broker?](topics/15-testing.md#1469-message-tests--why-test-with-an-actual-broker)
  چرا با Broker واقعی تست بگیریم؟
- [2008. How do you design a cross-team testing strategy for event-driven systems?](topics/15-testing.md#2008-how-do-you-design-a-cross-team-testing-strategy-for-event-driven-systems)
  برای یک پلتفرم رویدادمحور چندتیمی چه راهبرد تست سرتاسری پیشنهاد می‌دهی؟

### Property-based tests and coverage (10)

**Keywords** property based · coverage · mutation testing · branch coverage · پوشش تست · تست ویژگی

- [1470. Property-based testing — What is a property?](topics/15-testing.md#1470-property-based-testing--what-is-a-property)
  Property در Property-Based Testing چیست؟
- [1471. Property-based testing — Why test permutation preservation?](topics/15-testing.md#1471-property-based-testing--why-test-permutation-preservation)
  چرا حفظ تعداد تکرار عناصر در مرتب‌سازی را تست کنیم؟
- [1472. Property-based testing — What is shrinking?](topics/15-testing.md#1472-property-based-testing--what-is-shrinking)
  Shrinking در Property-Based Testing چیست؟
- [1473. Property-based testing — Why keep the random seed?](topics/15-testing.md#1473-property-based-testing--why-keep-the-random-seed)
  چرا Random Seed تست را نگه داریم؟
- [1474. Property-based testing — What is a metamorphic test?](topics/15-testing.md#1474-property-based-testing--what-is-a-metamorphic-test)
  Metamorphic Test چیست؟
- [1475. Coverage — Line or branch coverage?](topics/15-testing.md#1475-coverage--line-or-branch-coverage)
  تفاوت Line Coverage و Branch Coverage چیست؟
- [1476. Coverage — Why can high coverage mislead?](topics/15-testing.md#1476-coverage--why-can-high-coverage-mislead) ★
  چرا Coverage بالا ممکن است گمراه‌کننده باشد؟
- [1477. Coverage — What is mutation testing?](topics/15-testing.md#1477-coverage--what-is-mutation-testing)
  Mutation Testing چیست؟
- [1478. Coverage — What does a surviving mutant suggest?](topics/15-testing.md#1478-coverage--what-does-a-surviving-mutant-suggest)
  باقی ماندن یک Mutant چه چیزی را نشان می‌دهد؟
- [1479. Coverage — Which coverage gate matters most?](topics/15-testing.md#1479-coverage--which-coverage-gate-matters-most)
  کدام معیار Coverage اهمیت بیشتری دارد؟

### Load and resilience testing (11)

**Keywords** load test · stress test · spike test · soak test · chaos · تست فشار · تست بار

- [1480. Load tests — What does a smoke load test validate?](topics/15-testing.md#1480-load-tests--what-does-a-smoke-load-test-validate)
  Smoke Load Test چه چیزی را اعتبارسنجی می‌کند؟
- [1481. Load tests — What does a stress test find?](topics/15-testing.md#1481-load-tests--what-does-a-stress-test-find)
  Stress Test چه چیزی را مشخص می‌کند؟
- [1482. Load tests — Why run a spike test?](topics/15-testing.md#1482-load-tests--why-run-a-spike-test)
  چرا Spike Test انجام دهیم؟
- [1483. Load tests — What does a soak test reveal?](topics/15-testing.md#1483-load-tests--what-does-a-soak-test-reveal)
  Soak Test چه مشکلاتی را آشکار می‌کند؟
- [1484. Load tests — How do you define pass criteria?](topics/15-testing.md#1484-load-tests--how-do-you-define-pass-criteria)
  چطور معیار قبولی Load Test را تعریف کنیم؟
- [1485. Resilience tests — How do you validate timeout handling?](topics/15-testing.md#1485-resilience-tests--how-do-you-validate-timeout-handling)
  چطور مدیریت Timeout را تست کنیم؟
- [1486. Resilience tests — How do you test a circuit breaker?](topics/15-testing.md#1486-resilience-tests--how-do-you-test-a-circuit-breaker)
  چطور Circuit Breaker را تست کنیم؟
- [1487. Resilience tests — What does a retry budget test assert?](topics/15-testing.md#1487-resilience-tests--what-does-a-retry-budget-test-assert)
  تست Retry Budget چه چیزی را بررسی کند؟
- [1488. Resilience tests — How do you verify graceful degradation?](topics/15-testing.md#1488-resilience-tests--how-do-you-verify-graceful-degradation)
  چطور Graceful Degradation را بررسی کنیم؟
- [1489. Resilience tests — How do you limit experiment impact?](topics/15-testing.md#1489-resilience-tests--how-do-you-limit-experiment-impact)
  چطور تأثیر آزمایش خرابی را محدود کنیم؟
- [2009. How do you establish a responsible chaos engineering program?](topics/15-testing.md#2009-how-do-you-establish-a-responsible-chaos-engineering-program)
  چطور یک برنامهٔ Chaos Engineering مسئولانه راه‌اندازی می‌کنی؟

### Time, isolation and quality leadership (18)

**Keywords** flaky test · test isolation · timezone · test fixture · fixture · regression · تست ناپایدار · رگرسیون

- [147. How do you diagnose a flaky test?](topics/15-testing.md#147-how-do-you-diagnose-a-flaky-test) ★
  تست ناپایدار را چگونه درست می‌کنید؟
- [1490. Time and locale tests — Why fix the test timezone?](topics/15-testing.md#1490-time-and-locale-tests--why-fix-the-test-timezone)
  چرا Timezone تست را ثابت کنیم؟
- [1491. Time and locale tests — Which date boundaries matter?](topics/15-testing.md#1491-time-and-locale-tests--which-date-boundaries-matter)
  کدام مرزهای زمانی و تقویمی در تست مهم‌اند؟
- [1492. Time and locale tests — How do you test exact expiration?](topics/15-testing.md#1492-time-and-locale-tests--how-do-you-test-exact-expiration)
  چطور لحظه دقیق Expiration را تست کنیم؟
- [1493. Time and locale tests — Why test Unicode normalization?](topics/15-testing.md#1493-time-and-locale-tests--why-test-unicode-normalization)
  چرا Unicode Normalization را تست کنیم؟
- [1494. Time and locale tests — How do you test currency rounding?](topics/15-testing.md#1494-time-and-locale-tests--how-do-you-test-currency-rounding)
  چطور گرد کردن مبلغ را تست کنیم؟
- [1495. Test isolation — What is a shared fixture hazard?](topics/15-testing.md#1495-test-isolation--what-is-a-shared-fixture-hazard)
  خطر Fixture مشترک در تست چیست؟
- [1496. Test isolation — beforeEach or beforeAll?](topics/15-testing.md#1496-test-isolation--beforeeach-or-beforeall)
  تفاوت beforeEach و beforeAll چیست؟
- [1497. Test isolation — Why randomize test order occasionally?](topics/15-testing.md#1497-test-isolation--why-randomize-test-order-occasionally)
  چرا گاهی ترتیب تست‌ها را تصادفی کنیم؟
- [1498. Test isolation — How do you isolate environment variables?](topics/15-testing.md#1498-test-isolation--how-do-you-isolate-environment-variables)
  چطور Environment Variableها را در تست ایزوله کنیم؟
- [1499. Test isolation — Why avoid retry as the only fix?](topics/15-testing.md#1499-test-isolation--why-avoid-retry-as-the-only-fix)
  چرا اجرای مجدد تست را تنها راه‌حل ناپایداری ندانیم؟
- [1500. Quality leadership — What is the first regression test?](topics/15-testing.md#1500-quality-leadership--what-is-the-first-regression-test)
  بعد از یک باگ Production اولین Regression Test چه باشد؟
- [1501. Quality leadership — How do you validate the fix itself?](topics/15-testing.md#1501-quality-leadership--how-do-you-validate-the-fix-itself)
  چطور مطمئن شویم اصلاح باگ واقعاً کار کرده؟
- [1502. Quality leadership — How do you reduce a slow suite?](topics/15-testing.md#1502-quality-leadership--how-do-you-reduce-a-slow-suite)
  چطور Suite کند تست را سریع‌تر کنیم؟
- [1503. Quality leadership — When should a flaky test be quarantined?](topics/15-testing.md#1503-quality-leadership--when-should-a-flaky-test-be-quarantined)
  چه زمانی تست Flaky را موقتاً قرنطینه کنیم؟
- [1504. Quality leadership — What should a test review look for?](topics/15-testing.md#1504-quality-leadership--what-should-a-test-review-look-for)
  در بازبینی کد Test به چه چیزهایی توجه کنیم؟
- [1984. What is a test fixture and how should it be designed?](topics/15-testing.md#1984-what-is-a-test-fixture-and-how-should-it-be-designed)
  Test Fixture چیست و چطور داده‌های تست را مدیریت می‌کنیم؟
- [2007. How do you fix a CI suite so slow that teams bypass tests?](topics/15-testing.md#2007-how-do-you-fix-a-ci-suite-so-slow-that-teams-bypass-tests)
  مدت CI از ۵ به ۴۵ دقیقه رسیده و تیم‌ها به دور زدن تست‌ها روی آورده‌اند. چه تصمیمی می‌گیری؟

### Testing interview essentials (10)

**Keywords** testing strategy · unit test · integration test · E2E · contract testing · mocking · coverage · regression · test pyramid · authorization

- [1818. How would you design a testing strategy for a large JavaScript backend?](topics/15-testing.md#1818-how-would-you-design-a-testing-strategy-for-a-large-javascript-backend)
  برای پروژه بزرگ JavaScript و NestJS چه Testing Strategy طراحی می‌کنید؟
- [1819. What is a Unit Test?](topics/15-testing.md#1819-what-is-a-unit-test)
  Unit Test چیست و در Backend چه چیزی را پوشش می‌دهد؟
- [1820. What is an Integration Test?](topics/15-testing.md#1820-what-is-an-integration-test)
  Integration Test چیست و چه زمانی ضروری است؟
- [1821. What is an End-to-End Test?](topics/15-testing.md#1821-what-is-an-end-to-end-test)
  E2E Test چیست و چه محدودیت‌هایی دارد؟
- [1822. What is Contract Testing?](topics/15-testing.md#1822-what-is-contract-testing)
  Contract Testing چیست و با Integration چه تفاوتی دارد؟
- [1823. What is Mocking and how does it differ from Stubbing?](topics/15-testing.md#1823-what-is-mocking-and-how-does-it-differ-from-stubbing)
  Mocking چیست و با Stub یا Fake چه تفاوتی دارد؟
- [1824. What does code coverage measure and what does it miss?](topics/15-testing.md#1824-what-does-code-coverage-measure-and-what-does-it-miss)
  Code Coverage چیست و چرا درصد بالا کافی نیست؟
- [1825. What is a regression test and when do you add it?](topics/15-testing.md#1825-what-is-a-regression-test-and-when-do-you-add-it)
  Regression Test چیست و چه زمانی می‌نویسید؟
- [1826. What is a test pyramid and how do you choose test levels?](topics/15-testing.md#1826-what-is-a-test-pyramid-and-how-do-you-choose-test-levels)
  Test Pyramid چیست و چطور تعداد انواع Test را تعیین می‌کنید؟
- [1827. How do you test authentication and authorization in NestJS?](topics/15-testing.md#1827-how-do-you-test-authentication-and-authorization-in-nestjs)
  در NestJS چگونه Authentication و Authorization را تست می‌کنید؟

## Git and Version Control

### Git objects and staging (11)

**Keywords** HEAD · index · working tree · git add · git diff · staging · استیج · گیت

- [1505. Git data model — What is the working tree?](topics/16-git.md#1505-git-data-model--what-is-the-working-tree)
  Working Tree در Git چیست؟
- [1506. Git data model — What is the index?](topics/16-git.md#1506-git-data-model--what-is-the-index)
  Index یا Staging Area در Git چیست؟
- [1507. Git data model — What does HEAD point to?](topics/16-git.md#1507-git-data-model--what-does-head-point-to)
  HEAD به چه چیزی اشاره می‌کند؟
- [1508. Git data model — Does a commit store a patch?](topics/16-git.md#1508-git-data-model--does-a-commit-store-a-patch)
  آیا یک Commit فقط Patch را ذخیره می‌کند؟
- [1509. Git data model — What is a branch internally?](topics/16-git.md#1509-git-data-model--what-is-a-branch-internally)
  Branch در داخل Git چیست؟
- [1510. Git data model — Why does changing the parent change commit identity?](topics/16-git.md#1510-git-data-model--why-does-changing-the-parent-change-commit-identity)
  چرا تغییر Parent یک Commit شناسه آن را تغییر می‌دهد؟
- [1511. Staging — How do you stage only part of a file?](topics/16-git.md#1511-staging--how-do-you-stage-only-part-of-a-file)
  چطور فقط بخشی از تغییرات فایل را Stage کنیم؟
- [1512. Staging — What does plain git diff show?](topics/16-git.md#1512-staging--what-does-plain-git-diff-show)
  دستور git diff بدون گزینه چه چیزی نشان می‌دهد؟
- [1513. Staging — How do you inspect the next commit?](topics/16-git.md#1513-staging--how-do-you-inspect-the-next-commit)
  چطور تغییرات آماده Commit بعدی را بررسی کنیم؟
- [1514. Staging — Why can a file be staged and unstaged simultaneously?](topics/16-git.md#1514-staging--why-can-a-file-be-staged-and-unstaged-simultaneously)
  چطور ممکن است یک فایل هم Staged و هم Unstaged باشد؟
- [1515. Staging — How do you unstage without losing edits?](topics/16-git.md#1515-staging--how-do-you-unstage-without-losing-edits)
  چطور بدون از دست دادن ویرایش‌ها یک فایل را Unstage کنیم؟

### Commits, branches and remotes (18)

**Keywords** commit · branch · remote · fetch · pull · upstream · amend · کامیت · برنچ

- [151. Which branching strategy supports multiple releases per day?](topics/16-git.md#151-which-branching-strategy-supports-multiple-releases-per-day) ★
  برای تیمی با چند انتشار در روز چه راهبردی پیشنهاد می‌دهید؟
- [1516. Commit quality — What makes a commit atomic?](topics/16-git.md#1516-commit-quality--what-makes-a-commit-atomic)
  چه چیزی باعث Atomic بودن یک Commit می‌شود؟
- [1517. Commit quality — Why separate formatting from logic?](topics/16-git.md#1517-commit-quality--why-separate-formatting-from-logic)
  چرا Formatting را از تغییر منطق جدا Commit کنیم؟
- [1518. Commit quality — What belongs in a commit message?](topics/16-git.md#1518-commit-quality--what-belongs-in-a-commit-message)
  Commit Message چه اطلاعاتی داشته باشد؟
- [1519. Commit quality — When is amend appropriate?](topics/16-git.md#1519-commit-quality--when-is-amend-appropriate)
  چه زمانی amend کردن Commit مناسب است؟
- [1520. Commit quality — Why avoid committing generated noise?](topics/16-git.md#1520-commit-quality--why-avoid-committing-generated-noise)
  چرا فایل‌های تولید‌شده نامرتبط را Commit نکنیم؟
- [1521. Remote tracking — What does fetch update?](topics/16-git.md#1521-remote-tracking--what-does-fetch-update)
  دستور git fetch چه چیزی را به‌روز می‌کند؟
- [1522. Remote tracking — What does pull do?](topics/16-git.md#1522-remote-tracking--what-does-pull-do) ★
  git pull چه کاری انجام می‌دهد؟
- [1523. Remote tracking — What is origin/main?](topics/16-git.md#1523-remote-tracking--what-is-originmain)
  origin/main چیست؟
- [1524. Remote tracking — What is an upstream branch?](topics/16-git.md#1524-remote-tracking--what-is-an-upstream-branch)
  Upstream Branch یعنی چه؟
- [1525. Remote tracking — How do you see local-only commits?](topics/16-git.md#1525-remote-tracking--how-do-you-see-local-only-commits)
  چطور Commitهایی را که فقط روی شاخه محلی‌اند ببینیم؟
- [1526. Branching — Why branch from the release point?](topics/16-git.md#1526-branching--why-branch-from-the-release-point)
  چرا Hotfix را از آخرین نسخه منتشرشده Branch بزنیم؟
- [1527. Branching — How do you create and switch to a branch?](topics/16-git.md#1527-branching--how-do-you-create-and-switch-to-a-branch)
  چطور یک Branch بسازیم و به آن برویم؟
- [1528. Branching — What is detached HEAD?](topics/16-git.md#1528-branching--what-is-detached-head)
  Detached HEAD چیست؟
- [1529. Branching — Why can switching branches fail?](topics/16-git.md#1529-branching--why-can-switching-branches-fail)
  چرا Switch کردن Branch ممکن است شکست بخورد؟
- [1530. Branching — Do branches duplicate the whole repository?](topics/16-git.md#1530-branching--do-branches-duplicate-the-whole-repository)
  آیا ساخت Branch کل Repository را کپی می‌کند؟
- [1985. How does Git differ from GitHub?](topics/16-git.md#1985-how-does-git-differ-from-github)
  تفاوت Git با GitHub چیست؟
- [2001. How do you reduce merge conflicts from long-lived branches across teams?](topics/16-git.md#2001-how-do-you-reduce-merge-conflicts-from-long-lived-branches-across-teams)
  چند تیم به دلیل شاخه‌های طولانی‌مدت هر هفته با Merge Conflict مواجه می‌شوند. راهبرد اصلاح چیست؟

### Merge and conflicts (11)

**Keywords** merge · fast forward · merge conflict · merge-base · مرج · ادغام · تعارض

- [148. How do merge and rebase differ?](topics/16-git.md#148-how-do-merge-and-rebase-differ) ★
  فرق merge و rebase چیست؟
- [1531. Merge behavior — What is a fast-forward?](topics/16-git.md#1531-merge-behavior--what-is-a-fast-forward) ★
  Fast-Forward Merge چیست؟
- [1532. Merge behavior — What is a three-way merge?](topics/16-git.md#1532-merge-behavior--what-is-a-three-way-merge)
  Three-way Merge چگونه کار می‌کند؟
- [1533. Merge behavior — Why use no-ff?](topics/16-git.md#1533-merge-behavior--why-use-no-ff)
  گزینه no-ff چه کاربردی دارد؟
- [1534. Merge behavior — What does ff-only protect?](topics/16-git.md#1534-merge-behavior--what-does-ff-only-protect)
  گزینه ff-only از چه چیزی جلوگیری می‌کند؟
- [1535. Merge behavior — How do you find the common ancestor?](topics/16-git.md#1535-merge-behavior--how-do-you-find-the-common-ancestor)
  چطور جد مشترک دو Branch را پیدا کنیم؟
- [1536. Merge conflicts — How do you list unresolved paths?](topics/16-git.md#1536-merge-conflicts--how-do-you-list-unresolved-paths)
  چطور فایل‌های دارای Merge Conflict حل‌نشده را پیدا کنیم؟
- [1537. Merge conflicts — Why avoid accepting one side blindly?](topics/16-git.md#1537-merge-conflicts--why-avoid-accepting-one-side-blindly)
  چرا هنگام Conflict یک سمت را بدون بررسی قبول نکنیم؟
- [1538. Merge conflicts — How do you finish a merge after resolution?](topics/16-git.md#1538-merge-conflicts--how-do-you-finish-a-merge-after-resolution)
  بعد از حل Conflict چطور Merge را کامل کنیم؟
- [1539. Merge conflicts — Can a clean merge be logically wrong?](topics/16-git.md#1539-merge-conflicts--can-a-clean-merge-be-logically-wrong)
  آیا Merge بدون Conflict می‌تواند از نظر منطقی غلط باشد؟
- [1540. Merge conflicts — How do you abandon an unfinished merge?](topics/16-git.md#1540-merge-conflicts--how-do-you-abandon-an-unfinished-merge)
  چطور Merge نیمه‌تمام را لغو کنیم؟

### Interactive rebase and force push (15)

**Keywords** rebase · squash · fixup · force-with-lease · range-diff · ریبیس · فورس پوش

- [1541. Interactive rebase — What does pick do?](topics/16-git.md#1541-interactive-rebase--what-does-pick-do)
  دستور pick در Interactive Rebase چه کاری انجام می‌دهد؟
- [1542. Interactive rebase — What does reword change?](topics/16-git.md#1542-interactive-rebase--what-does-reword-change)
  reword چه چیزی را در Commit تغییر می‌دهد؟
- [1543. Interactive rebase — Squash or fixup?](topics/16-git.md#1543-interactive-rebase--squash-or-fixup)
  تفاوت squash و fixup چیست؟
- [1544. Interactive rebase — What does edit allow?](topics/16-git.md#1544-interactive-rebase--what-does-edit-allow) ★
  edit در Interactive Rebase چه اجازه‌ای می‌دهد؟
- [1545. Interactive rebase — Why reorder carefully?](topics/16-git.md#1545-interactive-rebase--why-reorder-carefully)
  چرا هنگام تغییر ترتیب Commitها دقت کنیم؟
- [1546. Rebase conflicts — Why can the same file conflict repeatedly?](topics/16-git.md#1546-rebase-conflicts--why-can-the-same-file-conflict-repeatedly)
  چرا یک فایل ممکن است چندین بار در Rebase Conflict ایجاد کند؟
- [1547. Rebase conflicts — What does rebase continue need?](topics/16-git.md#1547-rebase-conflicts--what-does-rebase-continue-need)
  برای اجرای rebase continue چه کاری لازم است؟
- [1548. Rebase conflicts — What does rebase skip mean?](topics/16-git.md#1548-rebase-conflicts--what-does-rebase-skip-mean)
  rebase skip چه معنی دارد؟
- [1549. Rebase conflicts — How do ours and theirs differ during rebase?](topics/16-git.md#1549-rebase-conflicts--how-do-ours-and-theirs-differ-during-rebase)
  ours و theirs در زمان Rebase چه تفاوتی دارند؟
- [1550. Rebase conflicts — Why check the final series?](topics/16-git.md#1550-rebase-conflicts--why-check-the-final-series)
  چرا سری Commitهای نهایی Rebase را بررسی کنیم؟
- [1551. Safe collaboration — What is a non-fast-forward rejection?](topics/16-git.md#1551-safe-collaboration--what-is-a-non-fast-forward-rejection)
  خطای Non-Fast-Forward هنگام Push چیست؟
- [1552. Safe collaboration — What should you inspect before retrying?](topics/16-git.md#1552-safe-collaboration--what-should-you-inspect-before-retrying)
  قبل از تلاش دوباره برای Push چه چیزی را بررسی کنیم؟
- [1553. Safe collaboration — What does force-with-lease check?](topics/16-git.md#1553-safe-collaboration--what-does-force-with-lease-check)
  force-with-lease چه چیزی را بررسی می‌کند؟
- [1554. Safe collaboration — Why is an explicit expected revision stronger?](topics/16-git.md#1554-safe-collaboration--why-is-an-explicit-expected-revision-stronger) ★
  چرا Expected Revision صریح در Force-with-Lease مطمئن‌تر است؟
- [1555. Safe collaboration — Why protect main?](topics/16-git.md#1555-safe-collaboration--why-protect-main)
  چرا Branch اصلی main را محافظت می‌کنیم؟

### Rollback, reset and recovery (11)

**Keywords** revert · reset · restore · reflog · ORIG_HEAD · ریورت · ریست · بازگردانی

- [149. How do reset, revert and restore differ?](topics/16-git.md#149-how-do-reset-revert-and-restore-differ) ★
  فرق reset و revert و restore چیست؟
- [1556. Release rollback — Why prefer revert on shared history?](topics/16-git.md#1556-release-rollback--why-prefer-revert-on-shared-history)
  چرا در تاریخچه مشترک از revert استفاده می‌کنیم؟
- [1557. Release rollback — How do you revert a merge conceptually?](topics/16-git.md#1557-release-rollback--how-do-you-revert-a-merge-conceptually) ★
  چطور اثر یک Merge Commit را با revert برگردانیم؟
- [1558. Release rollback — Why can remerging a reverted branch surprise you?](topics/16-git.md#1558-release-rollback--why-can-remerging-a-reverted-branch-surprise-you)
  چرا Merge دوباره شاخه‌ای که Revert شده می‌تواند نتیجه غیرمنتظره داشته باشد؟
- [1559. Release rollback — Can Git rollback undo a database migration?](topics/16-git.md#1559-release-rollback--can-git-rollback-undo-a-database-migration)
  آیا Rollback در Git تغییرات Migration دیتابیس را هم برمی‌گرداند؟
- [1560. Release rollback — Rollback or roll forward?](topics/16-git.md#1560-release-rollback--rollback-or-roll-forward)
  چه زمانی Rollback و چه زمانی Roll Forward کنیم؟
- [1561. Recovery — What is the reflog?](topics/16-git.md#1561-recovery--what-is-the-reflog) ★
  Reflog چیست؟
- [1562. Recovery — How do you inspect a previous tip safely?](topics/16-git.md#1562-recovery--how-do-you-inspect-a-previous-tip-safely)
  چطور وضعیت قبلی نوک Branch را بدون تغییر داده بررسی کنیم؟
- [1563. Recovery — How do you preserve a recovered commit?](topics/16-git.md#1563-recovery--how-do-you-preserve-a-recovered-commit)
  چطور Commit بازیابی‌شده را حفظ کنیم؟
- [1564. Recovery — Why is reflog not a backup?](topics/16-git.md#1564-recovery--why-is-reflog-not-a-backup)
  چرا Reflog جای Backup را نمی‌گیرد؟
- [1565. Recovery — What does ORIG_HEAD help with?](topics/16-git.md#1565-recovery--what-does-orig_head-help-with)
  ORIG_HEAD چه کمکی به بازیابی می‌کند؟

### Stash, worktrees and history (15)

**Keywords** stash · worktree · blame · git log · pickaxe · استش · ورک تری · تاریخچه

- [1566. Stash — What does stash save by default?](topics/16-git.md#1566-stash--what-does-stash-save-by-default)
  git stash به‌طور پیش‌فرض چه چیزی را ذخیره می‌کند؟
- [1567. Stash — How do you include untracked work?](topics/16-git.md#1567-stash--how-do-you-include-untracked-work)
  چطور فایل‌های Untracked را هم در Stash ذخیره کنیم؟
- [1568. Stash — Stash apply or pop?](topics/16-git.md#1568-stash--stash-apply-or-pop)
  تفاوت stash apply و stash pop چیست؟
- [1569. Stash — How do you inspect a stash before use?](topics/16-git.md#1569-stash--how-do-you-inspect-a-stash-before-use)
  چطور محتوای Stash را قبل از اعمال بررسی کنیم؟
- [1570. Stash — Why might stash application conflict?](topics/16-git.md#1570-stash--why-might-stash-application-conflict)
  چرا اعمال Stash ممکن است Conflict ایجاد کند؟
- [1571. Worktrees — What is a linked worktree?](topics/16-git.md#1571-worktrees--what-is-a-linked-worktree)
  Linked Worktree در Git چیست؟
- [1572. Worktrees — Why use it instead of stash?](topics/16-git.md#1572-worktrees--why-use-it-instead-of-stash)
  چرا به‌جای Stash از Worktree استفاده کنیم؟
- [1573. Worktrees — Can two worktrees use the same checked-out branch?](topics/16-git.md#1573-worktrees--can-two-worktrees-use-the-same-checked-out-branch)
  آیا می‌توان یک Branch فعال را در دو Worktree داشت؟
- [1574. Worktrees — How do you inspect active worktrees?](topics/16-git.md#1574-worktrees--how-do-you-inspect-active-worktrees)
  چطور Worktreeهای فعال را فهرست کنیم؟
- [1575. Worktrees — What else must be isolated?](topics/16-git.md#1575-worktrees--what-else-must-be-isolated)
  در اجرای دو Worktree چه منابع دیگری را باید جدا کنیم؟
- [1576. History investigation — When does blame help?](topics/16-git.md#1576-history-investigation--when-does-blame-help)
  چه زمانی git blame مفید است؟
- [1577. History investigation — How do you follow file renames?](topics/16-git.md#1577-history-investigation--how-do-you-follow-file-renames)
  چطور تاریخچه یک فایل را با وجود Rename دنبال کنیم؟
- [1578. History investigation — How do you find a changed string count?](topics/16-git.md#1578-history-investigation--how-do-you-find-a-changed-string-count)
  چطور Commitهایی را پیدا کنیم که تعداد یک رشته خاص را تغییر داده‌اند؟
- [1579. History investigation — What does log with G search?](topics/16-git.md#1579-history-investigation--what-does-log-with-g-search)
  گزینه G در git log چه چیزی را جست‌وجو می‌کند؟
- [1580. History investigation — How do you inspect first-parent history?](topics/16-git.md#1580-history-investigation--how-do-you-inspect-first-parent-history)
  چطور تاریخچه First Parent را بررسی کنیم؟

### Bisect, cherry-pick and versions (13)

**Keywords** bisect · cherry-pick · tag · SemVer · release · بای سکت · چری پیک · تگ

- [150. When should you use cherry-pick or bisect?](topics/16-git.md#150-when-should-you-use-cherry-pick-or-bisect) ★
  چه موقع cherry-pick و چه موقع bisect؟
- [1581. Bisect — What makes bisect efficient?](topics/16-git.md#1581-bisect--what-makes-bisect-efficient)
  چرا git bisect سریع است؟
- [1582. Bisect — What do good and bad mean?](topics/16-git.md#1582-bisect--what-do-good-and-bad-mean)
  good و bad در Bisect چه معنی دارند؟
- [1583. Bisect — What if a midpoint cannot build?](topics/16-git.md#1583-bisect--what-if-a-midpoint-cannot-build)
  اگر Commit میانی Build نشود چه کنیم؟
- [1584. Bisect — Why can a flaky test mislead bisect?](topics/16-git.md#1584-bisect--why-can-a-flaky-test-mislead-bisect)
  چرا تست Flaky می‌تواند نتیجه Bisect را اشتباه کند؟
- [1585. Bisect — How do you confirm the culprit?](topics/16-git.md#1585-bisect--how-do-you-confirm-the-culprit)
  چطور تأیید کنیم Commit پیدا‌شده واقعاً علت باگ است؟
- [1586. Tags and versions — Lightweight or annotated tag?](topics/16-git.md#1586-tags-and-versions--lightweight-or-annotated-tag)
  تفاوت Lightweight Tag و Annotated Tag چیست؟
- [1587. Tags and versions — Why avoid moving published tags?](topics/16-git.md#1587-tags-and-versions--why-avoid-moving-published-tags)
  چرا Tag منتشرشده را جابه‌جا نکنیم؟
- [1588. Tags and versions — What does semantic versioning communicate?](topics/16-git.md#1588-tags-and-versions--what-does-semantic-versioning-communicate)
  Semantic Versioning چه چیزی را بیان می‌کند؟
- [1589. Tags and versions — How do you trace an image to a release?](topics/16-git.md#1589-tags-and-versions--how-do-you-trace-an-image-to-a-release)
  چطور Docker Image را به Release مشخص مرتبط کنیم؟
- [1590. Tags and versions — Why keep a changelog?](topics/16-git.md#1590-tags-and-versions--why-keep-a-changelog)
  چرا Changelog نگه داریم؟
- [2003. How do you govern Git releases and backports across supported versions?](topics/16-git.md#2003-how-do-you-govern-git-releases-and-backports-across-supported-versions)
  برای انتشار Artifact و Hotfix چند نسخهٔ پشتیبانی‌شده چه استاندارد Git پیشنهاد می‌دهی؟
- [2041. How do you isolate a monorepo regression with git bisect and dependency-aware tests?](topics/16-git.md#2041-how-do-you-isolate-a-monorepo-regression-with-git-bisect-and-dependency-aware-tests)
  در یک monorepo، تغییر یک package باعث شکست build چند سرویس شده است. چگونه با git bisect، تست‌های هدفمند و بررسی dependency graph، commit ایجادکننده regression را پیدا می‌کنید؟

### Repository and pull request workflow (13)

**Keywords** gitignore · gitattributes · Git LFS · pull request · PR · merge queue · پول ریکوئست · بازبینی

- [1591. Repository hygiene — Why can an ignored file still appear in a diff?](topics/16-git.md#1591-repository-hygiene--why-can-an-ignored-file-still-appear-in-a-diff)
  چرا فایلی که Ignore شده هنوز در Diff دیده می‌شود؟
- [1592. Repository hygiene — How do you learn which rule ignored a path?](topics/16-git.md#1592-repository-hygiene--how-do-you-learn-which-rule-ignored-a-path)
  چطور بفهمیم کدام قانون gitignore یک فایل را Ignore کرده است؟
- [1593. Repository hygiene — What does gitattributes control?](topics/16-git.md#1593-repository-hygiene--what-does-gitattributes-control)
  gitattributes چه رفتاری را کنترل می‌کند؟
- [1594. Repository hygiene — Why use Git LFS?](topics/16-git.md#1594-repository-hygiene--why-use-git-lfs)
  Git LFS چه کاربردی دارد؟
- [1595. Repository hygiene — What if a credential was committed?](topics/16-git.md#1595-repository-hygiene--what-if-a-credential-was-committed)
  اگر Credential داخل Git Commit شده باشد چه کنیم؟
- [1596. Pull request workflow — Why keep PRs small?](topics/16-git.md#1596-pull-request-workflow--why-keep-prs-small)
  چرا PRها را کوچک نگه داریم؟
- [1597. Pull request workflow — What belongs in the PR description?](topics/16-git.md#1597-pull-request-workflow--what-belongs-in-the-pr-description)
  توضیحات Pull Request چه اطلاعاتی داشته باشد؟
- [1598. Pull request workflow — What does a merge queue solve?](topics/16-git.md#1598-pull-request-workflow--what-does-a-merge-queue-solve)
  Merge Queue چه مشکلی را حل می‌کند؟
- [1599. Pull request workflow — When is squash merge suitable?](topics/16-git.md#1599-pull-request-workflow--when-is-squash-merge-suitable)
  چه زمانی Squash Merge مناسب است؟
- [1600. Pull request workflow — How do you measure review bottlenecks?](topics/16-git.md#1600-pull-request-workflow--how-do-you-measure-review-bottlenecks)
  چطور گلوگاه‌های Code Review را اندازه بگیریم؟
- [1996. How do you respond when credentials leak into Git history?](topics/16-git.md#1996-how-do-you-respond-when-credentials-leak-into-git-history)
  کلید یک سرویس در تاریخچهٔ Git و چند نسخهٔ کپی‌شده منتشر شده است. ترتیب اقدامات چیست؟
- [2002. How do you accelerate CI in a large monorepo without weakening merge checks?](topics/16-git.md#2002-how-do-you-accelerate-ci-in-a-large-monorepo-without-weakening-merge-checks)
  در Monorepo با صدها Package چگونه سرعت CI را بالا می‌بری بدون اینکه صحت Merge کاهش یابد؟
- [2042. How do merge commits, squash merges and rebase merges affect multi-release collaboration?](topics/16-git.md#2042-how-do-merge-commits-squash-merges-and-rebase-merges-affect-multi-release-collaboration)
  تفاوت merge commit، squash merge و rebase merge را از نظر traceability، حفظ اطلاعات همکاری، release و backport مقایسه کنید. برای تیمی با چند release branch چه سیاستی پیشنهاد می‌دهید؟

### Git internals and recovery essentials (13)

**Keywords** working directory · staging area · blob · tree · commit · tag · HEAD · branch · git hash · reset · revert · reflog

- [1696. How does Git manage changes internally?](topics/16-git.md#1696-how-does-git-manage-changes-internally)
  معماری داخلی Git چگونه کار می‌کند؟ تفاوت Working Directory، Staging Area و Repository چیست؟
- [1697. What are the four main Git objects?](topics/16-git.md#1697-what-are-the-four-main-git-objects)
  چهار نوع اصلی Git Object یعنی Blob، Tree، Commit و Tag را توضیح دهید.
- [1698. What are HEAD and Detached HEAD?](topics/16-git.md#1698-what-are-head-and-detached-head)
  مفهوم HEAD چیست؟ تفاوت HEAD، Branch و Detached HEAD را توضیح دهید.
- [1699. How does Git identify objects using hashes?](topics/16-git.md#1699-how-does-git-identify-objects-using-hashes)
  Git چگونه از Hash برای شناسایی Objectها استفاده می‌کند؟ چرا تغییر یک کاراکتر می‌تواند Hash یک Object را تغییر دهد؟
- [1702. What are the differences between reset, revert and restore?](topics/16-git.md#1702-what-are-the-differences-between-reset-revert-and-restore)
  تفاوت Reset، Revert و Restore چیست و هرکدام چه کاربردی دارند؟
- [1703. How can you recover lost commits using reflog?](topics/16-git.md#1703-how-can-you-recover-lost-commits-using-reflog)
  Git Reflog چیست و چگونه می‌توان Commitهای ازدست‌رفته را بازیابی کرد؟
- [1773. What is a Git Blob object?](topics/16-git.md#1773-what-is-a-git-blob-object)
  Blob در Git چیست؟
- [1774. What is a Git Tree object?](topics/16-git.md#1774-what-is-a-git-tree-object)
  Tree در Git چیست؟
- [1775. What is a Git Commit object?](topics/16-git.md#1775-what-is-a-git-commit-object)
  Commit Object در Git چیست؟
- [1776. What is a Git Tag object?](topics/16-git.md#1776-what-is-a-git-tag-object)
  Tag در Git چیست؟
- [1785. What is a Git hash and how do you inspect an object's content?](topics/16-git.md#1785-what-is-a-git-hash-and-how-do-you-inspect-an-objects-content)
  Git Hash چیست و چگونه محتوای Object را بررسی می‌کنید؟
- [1828. What is git reset and how do soft, mixed and hard differ?](topics/16-git.md#1828-what-is-git-reset-and-how-do-soft-mixed-and-hard-differ)
  Git Reset چیست و Modeهای Soft، Mixed و Hard چه تفاوتی دارند؟
- [1829. What is git revert and when should a team use it?](topics/16-git.md#1829-what-is-git-revert-and-when-should-a-team-use-it)
  Git Revert چیست و چه زمانی در تیم استفاده می‌شود؟

### Git collaboration and workflow essentials (14)

**Keywords** merge · rebase · cherry-pick · squash · fixup · drop · force push · Git workflow · commit strategy · hooks · submodule · subtree

- [1700. How do merge and rebase differ in a team workflow?](topics/16-git.md#1700-how-do-merge-and-rebase-differ-in-a-team-workflow)
  فرق merge و rebase چیست؟
- [1701. How do you resolve merge conflicts?](topics/16-git.md#1701-how-do-you-resolve-merge-conflicts)
  Git چگونه Merge Conflict را تشخیص می‌دهد و چطور باید آن را حل کرد؟
- [1704. How do fetch and pull differ?](topics/16-git.md#1704-how-do-fetch-and-pull-differ)
  تفاوت Git Fetch و Pull چیست؟ Remote Tracking Branch چه کاربردی دارد؟
- [1705. What are the risks of force push?](topics/16-git.md#1705-what-are-the-risks-of-force-push)
  تفاوت `git push --force` و `git push --force-with-lease` چیست و چرا Force Push خطرناک است؟
- [1777. What does git cherry-pick do?](topics/16-git.md#1777-what-does-git-cherry-pick-do)
  Cherry-pick در Git چیست و چه زمانی استفاده می‌شود؟
- [1778. What does squash do during interactive rebase?](topics/16-git.md#1778-what-does-squash-do-during-interactive-rebase)
  دستور squash در Interactive Rebase چه کاری انجام می‌دهد؟
- [1779. What does fixup do during interactive rebase?](topics/16-git.md#1779-what-does-fixup-do-during-interactive-rebase)
  دستور fixup در Interactive Rebase چیست؟
- [1780. What does drop do during interactive rebase?](topics/16-git.md#1780-what-does-drop-do-during-interactive-rebase)
  دستور drop در Interactive Rebase چیست؟
- [1781. How would you choose a Git workflow and commit strategy for a real backend project?](topics/16-git.md#1781-how-would-you-choose-a-git-workflow-and-commit-strategy-for-a-real-backend-project)
  برای یک پروژه واقعی چندتیمی Backend چه Git Workflow و Commit Strategy انتخاب می‌کنید؟
- [1782. What are Git Hooks and where should they be enforced?](topics/16-git.md#1782-what-are-git-hooks-and-where-should-they-be-enforced)
  Git Hooks چیست و چگونه در تیم استفاده می‌شود؟
- [1783. What is Git Submodule?](topics/16-git.md#1783-what-is-git-submodule)
  Git Submodule چیست و چه کاربردی دارد؟
- [1784. What is Git Subtree and how does it differ from Submodule?](topics/16-git.md#1784-what-is-git-subtree-and-how-does-it-differ-from-submodule)
  Git Subtree چیست و با Submodule چه تفاوتی دارد؟
- [1830. What is a Git Workflow?](topics/16-git.md#1830-what-is-a-git-workflow)
  Git Workflow چیست و چه نقشی در همکاری تیم دارد؟
- [1831. What is a Commit Strategy for a software team?](topics/16-git.md#1831-what-is-a-commit-strategy-for-a-software-team)
  Commit Strategy چیست و چطور Commitهای قابل Review و Rollback می‌سازید؟

## TypeScript

### TypeScript foundations and type safety (20)

**Keywords** TypeScript · unknown · any · never · void · interface · type alias · strict · type narrowing · structural typing · تایپ اسکریپت

- [096. How do unknown, any and never differ in TypeScript?](topics/17-typescript.md#096-how-do-unknown-any-and-never-differ-in-typescript) ★
  فرق unknown و any و never چیست؟
- [097. When do you use interfaces, type aliases and utility types?](topics/17-typescript.md#097-when-do-you-use-interfaces-type-aliases-and-utility-types) ★
  فرق interface و type و Utility Type چیست؟
- [729. Type narrowing — What is a discriminated union?](topics/17-typescript.md#729-type-narrowing--what-is-a-discriminated-union) ★
  Discriminated Union چیست؟
- [730. Type narrowing — Why prefer unions over optional fields?](topics/17-typescript.md#730-type-narrowing--why-prefer-unions-over-optional-fields)
  چرا برای مدل‌سازی حالت‌های متفاوت Union بهتر از فیلدهای Optional است؟
- [731. Type narrowing — What is a type predicate?](topics/17-typescript.md#731-type-narrowing--what-is-a-type-predicate)
  Type Predicate در TypeScript چیست؟
- [732. Type narrowing — Why is a type assertion risky?](topics/17-typescript.md#732-type-narrowing--why-is-a-type-assertion-risky)
  چرا Type Assertion ممکن است خطرناک باشد؟
- [739. Type safety — Why enable strictNullChecks?](topics/17-typescript.md#739-type-safety--why-enable-strictnullchecks) ★
  چرا strictNullChecks را فعال کنیم؟
- [740. Type safety — What does noUncheckedIndexedAccess add?](topics/17-typescript.md#740-type-safety--what-does-nouncheckedindexedaccess-add)
  noUncheckedIndexedAccess چه تغییری در بررسی نوع ایجاد می‌کند؟
- [741. Type safety — What does as const preserve?](topics/17-typescript.md#741-type-safety--what-does-as-const-preserve)
  as const چه اطلاعاتی را حفظ می‌کند؟
- [742. Type safety — How does satisfies differ from an annotation?](topics/17-typescript.md#742-type-safety--how-does-satisfies-differ-from-an-annotation)
  تفاوت satisfies با Type Annotation چیست؟
- [743. Type safety — Can TypeScript validate incoming JSON alone?](topics/17-typescript.md#743-type-safety--can-typescript-validate-incoming-json-alone) ★
  آیا TypeScript به‌تنهایی JSON ورودی را اعتبارسنجی می‌کند؟
- [2070. How do any, unknown, never and void differ in a public TypeScript SDK?](topics/17-typescript.md#2070-how-do-any-unknown-never-and-void-differ-in-a-public-typescript-sdk)
  تفاوت any، unknown، never و void در طراحی SDK عمومی TypeScript چیست؟
- [2071. How does structural typing differ from nominal typing and how do branded types help?](topics/17-typescript.md#2071-how-does-structural-typing-differ-from-nominal-typing-and-how-do-branded-types-help)
  Structural Typing و Nominal Typing چه تفاوتی دارند و Branded Type چطور جلوی اشتباه شناسه‌ها را می‌گیرد؟
- [2074. How do interface merging, type aliases and extension differ?](topics/17-typescript.md#2074-how-do-interface-merging-type-aliases-and-extension-differ)
  تفاوت Interface و Type Alias از نظر Declaration Merging، Extension و API عمومی چیست؟
- [2080. How do covariance and contravariance affect function types?](topics/17-typescript.md#2080-how-do-covariance-and-contravariance-affect-function-types)
  Covariance و Contravariance در TypeScript چه تأثیری روی قرارداد Function دارند؟
- [2081. How do overloads, unions and generics differ in public function signatures?](topics/17-typescript.md#2081-how-do-overloads-unions-and-generics-differ-in-public-function-signatures)
  Function Overload، Union Type و Generic را برای طراحی امضای تابع چطور انتخاب می‌کنید؟
- [2082. Why can intersections of object types become impossible?](topics/17-typescript.md#2082-why-can-intersections-of-object-types-become-impossible)
  Intersection و Union چه تفاوتی دارند و چرا Intersection می‌تواند نوع غیرممکن بسازد؟
- [2083. What does exactOptionalPropertyTypes change in API update contracts?](topics/17-typescript.md#2083-what-does-exactoptionalpropertytypes-change-in-api-update-contracts)
  exactOptionalPropertyTypes چیست و در DTO مربوط به PATCH چه مشکلی حل می‌کند؟
- [2084. How do readonly, deep immutability and runtime freezing differ?](topics/17-typescript.md#2084-how-do-readonly-deep-immutability-and-runtime-freezing-differ)
  Readonly سطح Type، DeepReadonly و Object.freeze چه تفاوتی دارند؟
- [2092. How do enums, literal unions and const objects differ at runtime?](topics/17-typescript.md#2092-how-do-enums-literal-unions-and-const-objects-differ-at-runtime)
  Enum، Literal Union و as const object در TypeScript چه تفاوتی در Runtime دارند؟

### TypeScript generics and type-safe APIs (12)

**Keywords** generic · keyof · indexed access · inference · NoInfer · branded type · event bus · repository · جنریک

- [090. How do TypeScript generics preserve type information?](topics/17-typescript.md#090-how-do-typescript-generics-preserve-type-information-) ★
  Generic در TypeScript چیست و چه مزیتی نسبت به any دارد؟
- [725. TypeScript generics — Why use two type parameters for map?](topics/17-typescript.md#725-typescript-generics--why-use-two-type-parameters-for-map) ★
  چرا برای map عمومی در TypeScript دو پارامتر نوع تعریف کنیم؟
- [726. TypeScript generics — What does keyof produce?](topics/17-typescript.md#726-typescript-generics--what-does-keyof-produce)
  keyof در TypeScript چه نوعی تولید می‌کند؟
- [727. TypeScript generics — How does indexed access T[K] work?](topics/17-typescript.md#727-typescript-generics--how-does-indexed-access-tk-work)
  Indexed Access Type یعنی T[K] چطور عمل می‌کند؟
- [728. TypeScript generics — When is a default type useful?](topics/17-typescript.md#728-typescript-generics--when-is-a-default-type-useful)
  چه زمانی Default Type برای Generic مفید است؟
- [2072. How do you preserve key and value inference in a generic collection mapper?](topics/17-typescript.md#2072-how-do-you-preserve-key-and-value-inference-in-a-generic-collection-mapper)
  چطور یک تابع Generic برای تبدیل مجموعه Entityها به Map نوع‌امن طراحی می‌کنید؟
- [2073. When should you use NoInfer or explicit generic type arguments?](topics/17-typescript.md#2073-when-should-you-use-noinfer-or-explicit-generic-type-arguments)
  چه زمانی باید Type Inference را با NoInfer یا Type Argument صریح محدود کنیم؟
- [2079. How do you design a type-safe event bus using generic mapped contracts?](topics/17-typescript.md#2079-how-do-you-design-a-type-safe-event-bus-using-generic-mapped-contracts) ★
  چگونه API نوع‌امن برای Event Handlerهای متفاوت با Generic و Mapped Type طراحی می‌کنید؟
- [2085. How does the infer keyword extract types from generic and promise contracts?](topics/17-typescript.md#2085-how-does-the-infer-keyword-extract-types-from-generic-and-promise-contracts)
  چطور infer را برای استخراج Typeهای داخلی Generic یا Promise به کار می‌برید؟
- [2086. How do generic constraints differ from type assertions?](topics/17-typescript.md#2086-how-do-generic-constraints-differ-from-type-assertions)
  Generic Constraint چه فرقی با Type Assertion دارد و چطور API امن ایجاد می‌کند؟
- [2090. How do you balance advanced TypeScript typing with readability?](topics/17-typescript.md#2090-how-do-you-balance-advanced-typescript-typing-with-readability)
  چطور بین Typeهای پیچیده TypeScript و خوانایی کتابخانه مشترک تعادل برقرار می‌کنید؟
- [2099. How do you model a safe generic repository without leaking persistence-specific details?](topics/17-typescript.md#2099-how-do-you-model-a-safe-generic-repository-without-leaking-persistence-specific-details)
  چگونه یک Repository Generic نوع‌امن طراحی می‌کنید که جزئیات ORM را به Domain نشت ندهد؟

### TypeScript mapped and conditional types (10)

**Keywords** mapped types · conditional types · infer · Awaited · Record · Readonly · template literal · key remapping · utility types

- [733. Type transformations — What does Readonly enforce?](topics/17-typescript.md#733-type-transformations--what-does-readonly-enforce)
  Readonly چه چیزی را در TypeScript تضمین می‌کند؟
- [734. Type transformations — What does Required change?](topics/17-typescript.md#734-type-transformations--what-does-required-change)
  Required چه چیزی را در Type تغییر می‌دهد؟
- [735. Type transformations — When is Record a good choice?](topics/17-typescript.md#735-type-transformations--when-is-record-a-good-choice)
  چه زمانی Record انتخاب خوبی است؟
- [736. Type transformations — How does a mapped type work?](topics/17-typescript.md#736-type-transformations--how-does-a-mapped-type-work) ★
  Mapped Type در TypeScript چطور عمل می‌کند؟
- [737. Type transformations — What does conditional infer extract?](topics/17-typescript.md#737-type-transformations--what-does-conditional-infer-extract) ★
  infer در Conditional Type چه چیزی را استخراج می‌کند؟
- [738. Type transformations — How does Awaited help?](topics/17-typescript.md#738-type-transformations--how-does-awaited-help)
  Awaited چه کمکی به نوع خروجی Promise می‌کند؟
- [2075. How do mapped types and conditional types complement each other?](topics/17-typescript.md#2075-how-do-mapped-types-and-conditional-types-complement-each-other)
  Mapped Types و Conditional Types چه تفاوتی دارند و چطور باهم کار می‌کنند؟
- [2076. How do distributive conditional types work and how can you stop distribution?](topics/17-typescript.md#2076-how-do-distributive-conditional-types-work-and-how-can-you-stop-distribution)
  Distributive Conditional Type چیست و چطور توزیع روی Union را کنترل می‌کنید؟
- [2077. How do template literal types validate string-based contracts?](topics/17-typescript.md#2077-how-do-template-literal-types-validate-string-based-contracts)
  Template Literal Type چگونه برای مسیر API و کلید Event قرارداد نوع‌امن ایجاد می‌کند؟
- [2078. How does key remapping work in TypeScript mapped types?](topics/17-typescript.md#2078-how-does-key-remapping-work-in-typescript-mapped-types)
  Key Remapping در Mapped Types چطور برای ساخت DTO یا API جدید استفاده می‌شود؟

### TypeScript runtime contracts and domain modeling (4)

**Keywords** schema validation · unknown · type guard · result type · state machine · contract testing · API types

- [2087. How do you keep runtime schemas and TypeScript types consistent across services?](topics/17-typescript.md#2087-how-do-you-keep-runtime-schemas-and-typescript-types-consistent-across-services)
  چطور Type Safety را بین سرویس‌های مستقل بدون Coupling شدید و تکرار Type و Schema برقرار می‌کنید؟
- [2093. Why can custom type guards be unsound and how do you validate unknown data?](topics/17-typescript.md#2093-why-can-custom-type-guards-be-unsound-and-how-do-you-validate-unknown-data)
  چرا Type Guard سفارشی می‌تواند ناامن باشد و چطور داده unknown را درست Validate می‌کنید؟
- [2097. How do you model business success and failure without unsafe exceptions in TypeScript?](topics/17-typescript.md#2097-how-do-you-model-business-success-and-failure-without-unsafe-exceptions-in-typescript)
  چطور نتیجه موفق و خطای دامنه را با TypeScript به‌صورت نوع‌امن مدل می‌کنید؟
- [2098. How do you make state-machine transitions exhaustive and type-safe?](topics/17-typescript.md#2098-how-do-you-make-state-machine-transitions-exhaustive-and-type-safe)
  چطور Transitionهای یک State Machine را با TypeScript نوع‌امن و Exhaustive تعریف می‌کنید؟

### TypeScript compiler, modules and package design (9)

**Keywords** tsconfig · project references · TypeScript package · import type · module resolution · NodeNext · strict · compiler · API compatibility

- [745. Modules and builds — What does import type remove?](topics/17-typescript.md#745-modules-and-builds--what-does-import-type-remove)
  import type چه چیزی را از خروجی حذف می‌کند؟
- [746. Modules and builds — Why can path aliases fail at runtime?](topics/17-typescript.md#746-modules-and-builds--why-can-path-aliases-fail-at-runtime)
  چرا Path Alias ممکن است موقع اجرا خطا بدهد؟
- [748. Modules and builds — What is a declaration file?](topics/17-typescript.md#748-modules-and-builds--what-is-a-declaration-file)
  فایل Declaration چیست؟
- [2088. How do you preserve backwards compatibility for TypeScript packages?](topics/17-typescript.md#2088-how-do-you-preserve-backwards-compatibility-for-typescript-packages)
  چطور سازگاری TypeScript Package را با مصرف‌کننده‌های قدیمی حفظ می‌کنید؟
- [2089. How do you migrate a large monorepo from any to strict TypeScript?](topics/17-typescript.md#2089-how-do-you-migrate-a-large-monorepo-from-any-to-strict-typescript)
  چطور Monorepo بزرگ با any فراوان را به strict TypeScript مهاجرت می‌دهید؟
- [2091. How do TypeScript project references speed up large monorepo builds?](topics/17-typescript.md#2091-how-do-typescript-project-references-speed-up-large-monorepo-builds)
  Project References و Incremental Build در TypeScript چه کمکی به Monorepo می‌کنند؟
- [2094. How do you test TypeScript API contracts at compile time?](topics/17-typescript.md#2094-how-do-you-test-typescript-api-contracts-at-compile-time)
  چطور برای API عمومی TypeScript تست نوع در زمان کامپایل می‌نویسید؟
- [2095. How do isolatedModules and verbatimModuleSyntax affect TypeScript compilation?](topics/17-typescript.md#2095-how-do-isolatedmodules-and-verbatimmodulesyntax-affect-typescript-compilation)
  isolatedModules و verbatimModuleSyntax چه تأثیری بر Import و Build TypeScript دارند؟
- [2096. How do you configure TypeScript modules for native Node.js ESM?](topics/17-typescript.md#2096-how-do-you-configure-typescript-modules-for-native-nodejs-esm)
  برای اجرای TypeScript با ES Modules در Node.js چطور module و moduleResolution را تنظیم می‌کنید؟

### TypeScript expert interview scenarios (10)

**Keywords** TypeScript expert · const type parameters · correlated union · variadic tuple · recursive conditional type · phantom type · variance · decorators · conditional exports · resource management

- [2100. [Expert] How do const type parameters preserve literal inference in framework APIs?](topics/17-typescript.md#2100-expert-how-do-const-type-parameters-preserve-literal-inference-in-framework-apis)
  در طراحی API یک Framework، چطور با Const Type Parameter و satisfies نوع Literal دقیق را بدون as const پراکنده حفظ می‌کنید؟
- [2101. [Expert] How do you preserve correlations inside unions when dispatching event handlers?](topics/17-typescript.md#2101-expert-how-do-you-preserve-correlations-inside-unions-when-dispatching-event-handlers)
  چطور مشکل Correlated Union را در Dispatcher رویدادها حل می‌کنید تا Payload و Handler همیشه از یک نوع Event باشند؟
- [2102. [Expert] How do variadic tuples preserve the signature of higher-order functions?](topics/17-typescript.md#2102-expert-how-do-variadic-tuples-preserve-the-signature-of-higher-order-functions)
  Variadic Tuple Types چطور امضای تابع را هنگام ساخت Wrapper، Partial Application یا Middleware حفظ می‌کنند؟
- [2103. [Expert] How do you control recursive conditional types and compiler performance?](topics/17-typescript.md#2103-expert-how-do-you-control-recursive-conditional-types-and-compiler-performance)
  چطور Recursive Conditional Typeهای پیچیده را بدون Type Instantiation بیش‌ازحد و کند شدن Compiler طراحی می‌کنید؟
- [2104. [Expert] How do you enforce exact object shapes at an API boundary?](topics/17-typescript.md#2104-expert-how-do-you-enforce-exact-object-shapes-at-an-api-boundary)
  در TypeScript چطور با Excess Property Checks و Structural Typing، قرارداد دقیق DTO را enforce می‌کنید؟
- [2105. [Expert] How can phantom types model resource lifecycles without runtime guarantees?](topics/17-typescript.md#2105-expert-how-can-phantom-types-model-resource-lifecycles-without-runtime-guarantees)
  Phantom Type و Typestate چطور برای مدل کردن چرخه عمر Transaction یا Connection استفاده می‌شوند و چه محدودیتی دارند؟
- [2106. [Expert] Where can variance and mutable collections make TypeScript unsound?](topics/17-typescript.md#2106-expert-where-can-variance-and-mutable-collections-make-typescript-unsound)
  چطور Variance، Bivariance و Collectionهای قابل تغییر می‌توانند در یک SDK معتبر از نظر Compiler باعث خطای Runtime شوند؟
- [2107. [Expert] How do legacy and standard TypeScript decorators affect NestJS dependency injection?](topics/17-typescript.md#2107-expert-how-do-legacy-and-standard-typescript-decorators-affect-nestjs-dependency-injection)
  تفاوت Legacy Decorators و Standard Decorators در TypeScript چیست و مهاجرت NestJS مبتنی بر Metadata چه چالش‌هایی دارد؟
- [2108. [Expert] How do you publish a dual ESM/CommonJS package with correct declaration resolution?](topics/17-typescript.md#2108-expert-how-do-you-publish-a-dual-esmcommonjs-package-with-correct-declaration-resolution)
  چطور Package دوگانه ESM و CommonJS را منتشر می‌کنید تا Type Resolution، Runtime Resolution و Declarationها سازگار باشند؟
- [2109. [Expert] How do using and await using implement explicit resource management?](topics/17-typescript.md#2109-expert-how-do-using-and-await-using-implement-explicit-resource-management)
  using و await using در TypeScript چطور Cleanup منابع را مدیریت می‌کنند و هنگام شکست عملیات چه رفتاری دارند؟

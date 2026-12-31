# Keyword and Subtopic Index

فهرست زیر برای مرور و جست‌وجوی سریع است. شمارهٔ سؤال‌ها در تمام فایل‌ها یکسان است. با Ctrl+F کلیدواژهٔ فارسی یا انگلیسی را پیدا کن. برای فیلتر دقیق و ترکیب چند کلیدواژه از [نسخهٔ HTML](index.html) استفاده کن.

- [Messaging and Event-Driven Systems](#messaging-and-event-driven-systems)
- [ORM, TypeORM and Prisma](#orm-typeorm-and-prisma)
- [Algorithms and Data Structures](#algorithms-and-data-structures)
- [Web Services and WebSockets](#web-services-and-websockets)
- [System Design](#system-design)
- [NestJS](#nestjs)
- [JavaScript and TypeScript](#javascript-and-typescript)
- [Application Architecture](#application-architecture)
- [DevOps and Kubernetes](#devops-and-kubernetes)
- [Databases](#databases)
- [Caching and Redis](#caching-and-redis)
- [Design Patterns and Modular Architecture](#design-patterns-and-modular-architecture)
- [Node.js Performance](#nodejs-performance)
- [Web Security](#web-security)
- [Testing](#testing)
- [Git and Version Control](#git-and-version-control)

## Messaging and Event-Driven Systems

### Event-driven fundamentals (10)

**Keywords** event driven architecture · EDA · queue · pub sub · event stream · معماری رویداد محور · پیام رسانی · صف

- [001. When should you use event-driven architecture?](topics/01-messaging.md#001-when-should-you-use-event-driven-architecture-) ★
- [002. How do queues, Pub/Sub and event streams differ?](topics/01-messaging.md#002-how-do-queues-pubsub-and-event-streams-differ-) ★
- [003. Kafka or RabbitMQ for a new service?](topics/01-messaging.md#003-kafka-or-rabbitmq-for-a-new-service-) ★
- [004. What do at-most-once, at-least-once and exactly-once guarantee?](topics/01-messaging.md#004-what-do-at-most-once-at-least-once-and-exactly-once-guarantee-) ★
- [009. What is the difference between a command, a query and an event?](topics/01-messaging.md#009-what-is-the-difference-between-a-command-a-query-and-an-event)
- [231. Event design review — How do you stop a feedback loop?](topics/01-messaging.md#231-event-design-review--how-do-you-stop-a-feedback-loop)
- [232. Event design review — How do you handle large binary payloads?](topics/01-messaging.md#232-event-design-review--how-do-you-handle-large-binary-payloads)
- [233. Event design review — Why distinguish correlation ID from causation ID?](topics/01-messaging.md#233-event-design-review--why-distinguish-correlation-id-from-causation-id)
- [234. Event design review — How do you verify a routing fix?](topics/01-messaging.md#234-event-design-review--how-do-you-verify-a-routing-fix)
- [235. Event design review — How do you deploy a new consumer without side effects?](topics/01-messaging.md#235-event-design-review--how-do-you-deploy-a-new-consumer-without-side-effects)

### Kafka partitions and groups (14)

**Keywords** Kafka · partition · consumer group · offset · rebalance · ordering · کافکا · پارتیشن · افست · ترتیب پیام

- [007. How do you preserve event order per order ID in Kafka?](topics/01-messaging.md#007-how-do-you-preserve-event-order-per-order-id-in-kafka-) ★
- [012. How do Kafka consumer groups and offsets work?](topics/01-messaging.md#012-how-do-kafka-consumer-groups-and-offsets-work)
- [155. Kafka partitions — Why use an order ID as the key?](topics/01-messaging.md#155-kafka-partitions--why-use-an-order-id-as-the-key)
- [156. Kafka partitions — Can one hot key slow the whole group?](topics/01-messaging.md#156-kafka-partitions--can-one-hot-key-slow-the-whole-group)
- [157. Kafka partitions — Will doubling partitions move existing records?](topics/01-messaging.md#157-kafka-partitions--will-doubling-partitions-move-existing-records)
- [158. Kafka partitions — How many consumers can work in parallel?](topics/01-messaging.md#158-kafka-partitions--how-many-consumers-can-work-in-parallel)
- [163. Offset management — When is auto commit risky?](topics/01-messaging.md#163-offset-management--when-is-auto-commit-risky)
- [164. Offset management — Which offset should a consumer commit?](topics/01-messaging.md#164-offset-management--which-offset-should-a-consumer-commit)
- [165. Offset management — What does earliest reset change?](topics/01-messaging.md#165-offset-management--what-does-earliest-reset-change)
- [166. Offset management — How do you replay yesterday's events safely?](topics/01-messaging.md#166-offset-management--how-do-you-replay-yesterdays-events-safely)
- [175. Consumer rebalancing — Why does max.poll.interval.ms matter?](topics/01-messaging.md#175-consumer-rebalancing--why-does-maxpollintervalms-matter)
- [176. Consumer rebalancing — How do you handle revoked partitions?](topics/01-messaging.md#176-consumer-rebalancing--how-do-you-handle-revoked-partitions)
- [177. Consumer rebalancing — How do you avoid a rebalance storm?](topics/01-messaging.md#177-consumer-rebalancing--how-do-you-avoid-a-rebalance-storm)
- [178. Consumer rebalancing — Does a heartbeat prove processing progress?](topics/01-messaging.md#178-consumer-rebalancing--does-a-heartbeat-prove-processing-progress)

### Kafka durability and transactions (12)

**Keywords** Kafka · ISR · acks · exactly once · transaction · retention · compaction · ماندگاری · تضمین تحویل

- [159. Kafka replication — What does the leader do?](topics/01-messaging.md#159-kafka-replication--what-does-the-leader-do)
- [160. Kafka replication — What is the ISR?](topics/01-messaging.md#160-kafka-replication--what-is-the-isr)
- [161. Kafka replication — Does acks=all mean every configured replica?](topics/01-messaging.md#161-kafka-replication--does-acksall-mean-every-configured-replica)
- [162. Kafka replication — Why disable unclean leader election?](topics/01-messaging.md#162-kafka-replication--why-disable-unclean-leader-election)
- [167. Kafka transactions — What does producer idempotence cover?](topics/01-messaging.md#167-kafka-transactions--what-does-producer-idempotence-cover)
- [168. Kafka transactions — What does read_committed filter?](topics/01-messaging.md#168-kafka-transactions--what-does-read_committed-filter)
- [169. Kafka transactions — Why use a stable transactional ID?](topics/01-messaging.md#169-kafka-transactions--why-use-a-stable-transactional-id)
- [170. Kafka transactions — Can a Kafka transaction include an email?](topics/01-messaging.md#170-kafka-transactions--can-a-kafka-transaction-include-an-email)
- [171. Kafka retention — How does log compaction work?](topics/01-messaging.md#171-kafka-retention--how-does-log-compaction-work)
- [172. Kafka retention — What is a tombstone?](topics/01-messaging.md#172-kafka-retention--what-is-a-tombstone)
- [173. Kafka retention — Can an offline consumer lose history?](topics/01-messaging.md#173-kafka-retention--can-an-offline-consumer-lose-history)
- [174. Kafka retention — How much disk does a topic need?](topics/01-messaging.md#174-kafka-retention--how-much-disk-does-a-topic-need)

### RabbitMQ exchanges and delivery (14)

**Keywords** RabbitMQ · exchange · routing key · binding · ACK · NACK · publisher confirm · prefetch · quorum queue · ربیت ام کیو · تایید پیام

- [010. How do RabbitMQ consumer acknowledgements and publisher confirms differ?](topics/01-messaging.md#010-how-do-rabbitmq-consumer-acknowledgements-and-publisher-confirms-differ)
- [011. How do RabbitMQ exchanges route messages?](topics/01-messaging.md#011-how-do-rabbitmq-exchanges-route-messages)
- [179. RabbitMQ routing — How do star and hash bindings differ?](topics/01-messaging.md#179-rabbitmq-routing--how-do-star-and-hash-bindings-differ)
- [180. RabbitMQ routing — Can two queues share a direct routing key?](topics/01-messaging.md#180-rabbitmq-routing--can-two-queues-share-a-direct-routing-key)
- [181. RabbitMQ routing — How do you detect an unroutable publish?](topics/01-messaging.md#181-rabbitmq-routing--how-do-you-detect-an-unroutable-publish)
- [182. RabbitMQ routing — What is an alternate exchange?](topics/01-messaging.md#182-rabbitmq-routing--what-is-an-alternate-exchange)
- [183. RabbitMQ durability — Are durable queues enough?](topics/01-messaging.md#183-rabbitmq-durability--are-durable-queues-enough)
- [184. RabbitMQ durability — Why choose a quorum queue?](topics/01-messaging.md#184-rabbitmq-durability--why-choose-a-quorum-queue)
- [185. RabbitMQ durability — How many failures can five voting members tolerate?](topics/01-messaging.md#185-rabbitmq-durability--how-many-failures-can-five-voting-members-tolerate)
- [186. RabbitMQ durability — What if a publisher loses its confirm?](topics/01-messaging.md#186-rabbitmq-durability--what-if-a-publisher-loses-its-confirm)
- [187. RabbitMQ consumers — What does prefetch limit?](topics/01-messaging.md#187-rabbitmq-consumers--what-does-prefetch-limit)
- [188. RabbitMQ consumers — Why is automatic acknowledgement unsafe for long work?](topics/01-messaging.md#188-rabbitmq-consumers--why-is-automatic-acknowledgement-unsafe-for-long-work)
- [189. RabbitMQ consumers — Can another channel acknowledge a delivery tag?](topics/01-messaging.md#189-rabbitmq-consumers--can-another-channel-acknowledge-a-delivery-tag)
- [190. RabbitMQ consumers — When is a multiple ACK dangerous?](topics/01-messaging.md#190-rabbitmq-consumers--when-is-a-multiple-ack-dangerous)

### Retries and error handling (5)

**Keywords** retry · backoff · jitter · DLQ · dead letter queue · poison message · تلاش مجدد · صف خطا

- [008. How should retries and dead-letter queues handle a failing message?](topics/01-messaging.md#008-how-should-retries-and-dead-letter-queues-handle-a-failing-message-) ★
- [191. Dead lettering — How do you delay retries without blocking a worker?](topics/01-messaging.md#191-dead-lettering--how-do-you-delay-retries-without-blocking-a-worker)
- [192. Dead lettering — Why avoid immediate requeue?](topics/01-messaging.md#192-dead-lettering--why-avoid-immediate-requeue)
- [193. Dead lettering — What should a DLQ record contain?](topics/01-messaging.md#193-dead-lettering--what-should-a-dlq-record-contain)
- [194. Dead lettering — How do you redrive a large DLQ?](topics/01-messaging.md#194-dead-lettering--how-do-you-redrive-a-large-dlq)

### Outbox and idempotency (11)

**Keywords** transactional outbox · inbox · idempotency · deduplication · CDC · پیام تکراری · اوت باکس · اید مپوتنسی

- [005. How do you prevent duplicate events from reducing stock twice?](topics/01-messaging.md#005-how-do-you-prevent-duplicate-events-from-reducing-stock-twice-) ★
- [006. How does the transactional outbox solve the dual-write problem?](topics/01-messaging.md#006-how-does-the-transactional-outbox-solve-the-dual-write-problem-) ★
- [152. How do you handle duplicate and out-of-order Amazon S3 events?](topics/01-messaging.md#152-how-do-you-handle-duplicate-and-out-of-order-amazon-s3-events)
- [195. Outbox relay — How can relays divide pending rows?](topics/01-messaging.md#195-outbox-relay--how-can-relays-divide-pending-rows)
- [196. Outbox relay — Why avoid holding a database lock during publish?](topics/01-messaging.md#196-outbox-relay--why-avoid-holding-a-database-lock-during-publish)
- [197. Outbox relay — How are abandoned claims recovered?](topics/01-messaging.md#197-outbox-relay--how-are-abandoned-claims-recovered)
- [198. Outbox relay — Polling or change data capture?](topics/01-messaging.md#198-outbox-relay--polling-or-change-data-capture)
- [199. Inbox deduplication — Why scope the unique key by consumer?](topics/01-messaging.md#199-inbox-deduplication--why-scope-the-unique-key-by-consumer)
- [200. Inbox deduplication — How long should deduplication keys survive?](topics/01-messaging.md#200-inbox-deduplication--how-long-should-deduplication-keys-survive)
- [201. Inbox deduplication — Why is a read before insert insufficient?](topics/01-messaging.md#201-inbox-deduplication--why-is-a-read-before-insert-insufficient)
- [202. Inbox deduplication — What if the same ID has a different payload?](topics/01-messaging.md#202-inbox-deduplication--what-if-the-same-id-has-a-different-payload)

### Saga and event contracts (10)

**Keywords** Saga · compensation · orchestration · choreography · schema evolution · versioning · ساگا · جبران · قرارداد رویداد

- [014. How does a saga coordinate a distributed transaction?](topics/01-messaging.md#014-how-does-a-saga-coordinate-a-distributed-transaction) ★
- [015. How do you evolve an event schema without breaking consumers?](topics/01-messaging.md#015-how-do-you-evolve-an-event-schema-without-breaking-consumers)
- [203. Saga recovery — Does a payment timeout mean failure?](topics/01-messaging.md#203-saga-recovery--does-a-payment-timeout-mean-failure)
- [204. Saga recovery — What if compensation fails?](topics/01-messaging.md#204-saga-recovery--what-if-compensation-fails)
- [205. Saga recovery — How do you prevent two sagas using the same stock?](topics/01-messaging.md#205-saga-recovery--how-do-you-prevent-two-sagas-using-the-same-stock)
- [206. Saga recovery — When is orchestration easier to operate?](topics/01-messaging.md#206-saga-recovery--when-is-orchestration-easier-to-operate)
- [207. Event contracts — Can schema validation detect a unit change?](topics/01-messaging.md#207-event-contracts--can-schema-validation-detect-a-unit-change)
- [208. Event contracts — What is backward compatibility?](topics/01-messaging.md#208-event-contracts--what-is-backward-compatibility)
- [209. Event contracts — What is forward compatibility?](topics/01-messaging.md#209-event-contracts--what-is-forward-compatibility)
- [210. Event contracts — When should an event carry state instead of an ID?](topics/01-messaging.md#210-event-contracts--when-should-an-event-carry-state-instead-of-an-id)

### Event sourcing and Redis Streams (10)

**Keywords** event sourcing · projection · replay · snapshot · Redis Streams · XACK · XPENDING · XAUTOCLAIM · بازپخش · ردیس استریم

- [017. How does event sourcing differ from publishing events?](topics/01-messaging.md#017-how-does-event-sourcing-differ-from-publishing-events)
- [018. Can Redis Pub/Sub guarantee delivery after a disconnect?](topics/01-messaging.md#018-can-redis-pubsub-guarantee-delivery-after-a-disconnect)
- [211. Event store — How does expected version prevent conflicts?](topics/01-messaging.md#211-event-store--how-does-expected-version-prevent-conflicts)
- [212. Event store — How do snapshots reduce recovery time?](topics/01-messaging.md#212-event-store--how-do-snapshots-reduce-recovery-time)
- [213. Event store — How do you correct an immutable event?](topics/01-messaging.md#213-event-store--how-do-you-correct-an-immutable-event)
- [214. Event store — How do you rebuild a read model online?](topics/01-messaging.md#214-event-store--how-do-you-rebuild-a-read-model-online)
- [215. Redis Streams — What does XPENDING show?](topics/01-messaging.md#215-redis-streams--what-does-xpending-show)
- [216. Redis Streams — How do you reclaim idle entries?](topics/01-messaging.md#216-redis-streams--how-do-you-reclaim-idle-entries)
- [217. Redis Streams — Does XACK delete the stream entry?](topics/01-messaging.md#217-redis-streams--does-xack-delete-the-stream-entry)
- [218. Redis Streams — Can trimming hurt a slow reader?](topics/01-messaging.md#218-redis-streams--can-trimming-hurt-a-slow-reader)

### Backpressure and stream processing (14)

**Keywords** backpressure · consumer lag · queue capacity · watermark · request reply · correlation ID · فشار برگشتی · تاخیر صف · ظرفیت صف

- [013. What if producers outpace consumers?](topics/01-messaging.md#013-what-if-producers-outpace-consumers) ★
- [016. How do you trace a missing or delayed message?](topics/01-messaging.md#016-how-do-you-trace-a-missing-or-delayed-message)
- [219. Queue capacity — How many workers prevent further growth?](topics/01-messaging.md#219-queue-capacity--how-many-workers-prevent-further-growth)
- [220. Queue capacity — How fast can ten workers drain the queue?](topics/01-messaging.md#220-queue-capacity--how-fast-can-ten-workers-drain-the-queue)
- [221. Queue capacity — Why track oldest message age alongside depth?](topics/01-messaging.md#221-queue-capacity--why-track-oldest-message-age-alongside-depth)
- [222. Queue capacity — When should admission control start?](topics/01-messaging.md#222-queue-capacity--when-should-admission-control-start)
- [223. Stream processing — Event time or processing time?](topics/01-messaging.md#223-stream-processing--event-time-or-processing-time)
- [224. Stream processing — What does a watermark represent?](topics/01-messaging.md#224-stream-processing--what-does-a-watermark-represent)
- [225. Stream processing — How do you handle late arrivals?](topics/01-messaging.md#225-stream-processing--how-do-you-handle-late-arrivals)
- [226. Stream processing — Tumbling or sliding windows?](topics/01-messaging.md#226-stream-processing--tumbling-or-sliding-windows)
- [227. Request and reply — How do you match a reply to a request?](topics/01-messaging.md#227-request-and-reply--how-do-you-match-a-reply-to-a-request)
- [228. Request and reply — Why use a reply-to address?](topics/01-messaging.md#228-request-and-reply--why-use-a-reply-to-address)
- [229. Request and reply — What happens to late replies?](topics/01-messaging.md#229-request-and-reply--what-happens-to-late-replies)
- [230. Request and reply — Why avoid chains of synchronous broker calls?](topics/01-messaging.md#230-request-and-reply--why-avoid-chains-of-synchronous-broker-calls)

## ORM, TypeORM and Prisma

### TypeORM migrations (14)

**Keywords** TypeORM · migration · migration:create · migration:generate · migration:run · migration:revert · synchronize · backfill · مایگریشن · مهاجرت · تغییر اسکیما

- [019. How do you generate, run and revert a TypeORM migration?](topics/02-orm.md#019-how-do-you-generate-run-and-revert-a-typeorm-migration-) ★
- [020. How do you add a required column to 20 million rows without downtime?](topics/02-orm.md#020-how-do-you-add-a-required-column-to-20-million-rows-without-downtime-) ★
- [025. How do migration:create, migration:generate and rollback work?](topics/02-orm.md#025-how-do-migrationcreate-migrationgenerate-and-rollback-work) ★
- [026. Why is TypeORM synchronize risky in production?](topics/02-orm.md#026-why-is-typeorm-synchronize-risky-in-production)
- [266. Schema migrations — Why inspect generated SQL?](topics/02-orm.md#266-schema-migrations--why-inspect-generated-sql)
- [267. Schema migrations — How do old and new writers coexist?](topics/02-orm.md#267-schema-migrations--how-do-old-and-new-writers-coexist)
- [268. Schema migrations — How do you resume a backfill?](topics/02-orm.md#268-schema-migrations--how-do-you-resume-a-backfill)
- [269. Schema migrations — What makes a down migration unsafe?](topics/02-orm.md#269-schema-migrations--what-makes-a-down-migration-unsafe)
- [270. Schema migrations — How do you test an upgrade path?](topics/02-orm.md#270-schema-migrations--how-do-you-test-an-upgrade-path)
- [271. Migration deployment — How do you serialize migration execution?](topics/02-orm.md#271-migration-deployment--how-do-you-serialize-migration-execution)
- [272. Migration deployment — Why can migration discovery fail after build?](topics/02-orm.md#272-migration-deployment--why-can-migration-discovery-fail-after-build)
- [273. Migration deployment — How do you list pending migrations?](topics/02-orm.md#273-migration-deployment--how-do-you-list-pending-migrations)
- [274. Migration deployment — Why can CREATE INDEX CONCURRENTLY fail inside TypeORM?](topics/02-orm.md#274-migration-deployment--why-can-create-index-concurrently-fail-inside-typeorm)
- [275. Migration deployment — What if concurrent index creation fails?](topics/02-orm.md#275-migration-deployment--what-if-concurrent-index-creation-fails)

### Prisma migrations and errors (7)

**Keywords** Prisma · migrate dev · migrate deploy · db push · migrate resolve · P2002 · P2003 · P2025 · P2034 · پریزما · خطای مایگریشن

- [023. When do you use migrate dev, migrate deploy or db push in Prisma?](topics/02-orm.md#023-when-do-you-use-migrate-dev-migrate-deploy-or-db-push-in-prisma-) ★
- [153. How do you recover from a Prisma migration blocked by duplicate emails?](topics/02-orm.md#153-how-do-you-recover-from-a-prisma-migration-blocked-by-duplicate-emails) ★
- [306. Prisma failures — How do you handle P2002?](topics/02-orm.md#306-prisma-failures--how-do-you-handle-p2002)
- [307. Prisma failures — What does P2003 indicate?](topics/02-orm.md#307-prisma-failures--what-does-p2003-indicate)
- [308. Prisma failures — How do you handle P2025?](topics/02-orm.md#308-prisma-failures--how-do-you-handle-p2025)
- [309. Prisma failures — When should P2034 be retried?](topics/02-orm.md#309-prisma-failures--when-should-p2034-be-retried)
- [310. Prisma failures — What does a pool timeout suggest?](topics/02-orm.md#310-prisma-failures--what-does-a-pool-timeout-suggest)

### Persistence and updates (15)

**Keywords** repository · save · insert · update · preload · soft delete · restore · partial update · حذف نرم · ذخیره · به روز رسانی

- [236. TypeORM persistence — Does create write to the database?](topics/02-orm.md#236-typeorm-persistence--does-create-write-to-the-database)
- [237. TypeORM persistence — When does save update a row?](topics/02-orm.md#237-typeorm-persistence--when-does-save-update-a-row)
- [238. TypeORM persistence — Why use insert for imports?](topics/02-orm.md#238-typeorm-persistence--why-use-insert-for-imports)
- [239. TypeORM persistence — What does update return?](topics/02-orm.md#239-typeorm-persistence--what-does-update-return)
- [240. TypeORM persistence — What does preload do?](topics/02-orm.md#240-typeorm-persistence--what-does-preload-do)
- [241. Partial updates — How does save handle undefined?](topics/02-orm.md#241-partial-updates--how-does-save-handle-undefined)
- [242. Partial updates — How do you clear a nullable column?](topics/02-orm.md#242-partial-updates--how-do-you-clear-a-nullable-column)
- [243. Partial updates — Should DTOs be passed straight to save?](topics/02-orm.md#243-partial-updates--should-dtos-be-passed-straight-to-save)
- [244. Partial updates — How do you query SQL NULL?](topics/02-orm.md#244-partial-updates--how-do-you-query-sql-null)
- [245. Partial updates — Why reject missing filter IDs?](topics/02-orm.md#245-partial-updates--why-reject-missing-filter-ids)
- [261. Soft deletion — How does DeleteDateColumn work?](topics/02-orm.md#261-soft-deletion--how-does-deletedatecolumn-work)
- [262. Soft deletion — How do admins include deleted rows?](topics/02-orm.md#262-soft-deletion--how-do-admins-include-deleted-rows)
- [263. Soft deletion — How do you restore a record?](topics/02-orm.md#263-soft-deletion--how-do-you-restore-a-record)
- [264. Soft deletion — Can a deleted email be reused?](topics/02-orm.md#264-soft-deletion--can-a-deleted-email-be-reused)
- [265. Soft deletion — Does soft delete erase personal data?](topics/02-orm.md#265-soft-deletion--does-soft-delete-erase-personal-data)

### Transactions and locking (14)

**Keywords** transaction · EntityManager · QueryRunner · optimistic lock · pessimistic lock · upsert · SKIP LOCKED · تراکنش · قفل خوش بینانه · قفل بدبینانه

- [022. How do you reserve the last item safely in a TypeORM transaction?](topics/02-orm.md#022-how-do-you-reserve-the-last-item-safely-in-a-typeorm-transaction-) ★
- [024. When should you use optimistic or pessimistic locking?](topics/02-orm.md#024-when-should-you-use-optimistic-or-pessimistic-locking-) ★
- [027. When do you need a TypeORM QueryRunner?](topics/02-orm.md#027-when-do-you-need-a-typeorm-queryrunner) ★
- [032. How do you make dependent writes atomic in Prisma?](topics/02-orm.md#032-how-do-you-make-dependent-writes-atomic-in-prisma)
- [246. Repository boundaries — Repository or EntityManager?](topics/02-orm.md#246-repository-boundaries--repository-or-entitymanager)
- [247. Repository boundaries — How do you obtain a transactional repository?](topics/02-orm.md#247-repository-boundaries--how-do-you-obtain-a-transactional-repository)
- [248. Repository boundaries — Can a global repository join implicitly?](topics/02-orm.md#248-repository-boundaries--can-a-global-repository-join-implicitly)
- [249. Repository boundaries — Can one local transaction span two DataSources?](topics/02-orm.md#249-repository-boundaries--can-one-local-transaction-span-two-datasources)
- [250. Repository boundaries — Why share a DataSource per process?](topics/02-orm.md#250-repository-boundaries--why-share-a-datasource-per-process)
- [286. Concurrent writes — Why prefer an upsert to find then insert?](topics/02-orm.md#286-concurrent-writes--why-prefer-an-upsert-to-find-then-insert)
- [287. Concurrent writes — Does upsert prevent stale updates?](topics/02-orm.md#287-concurrent-writes--does-upsert-prevent-stale-updates)
- [288. Concurrent writes — How do you increment safely?](topics/02-orm.md#288-concurrent-writes--how-do-you-increment-safely)
- [289. Concurrent writes — When should you use NOWAIT?](topics/02-orm.md#289-concurrent-writes--when-should-you-use-nowait)
- [290. Concurrent writes — When is SKIP LOCKED appropriate?](topics/02-orm.md#290-concurrent-writes--when-is-skip-locked-appropriate)

### Relations and N+1 (13)

**Keywords** N+1 · eager loading · lazy loading · relation · join · ManyToOne · OneToMany · ManyToMany · cascade · رابطه · کلید خارجی

- [021. How do you detect and fix N+1 queries in TypeORM?](topics/02-orm.md#021-how-do-you-detect-and-fix-n1-queries-in-typeorm-) ★
- [028. Which side of a one-to-many relation owns the foreign key?](topics/02-orm.md#028-which-side-of-a-one-to-many-relation-owns-the-foreign-key) ★
- [029. How does an ORM cascade differ from ON DELETE CASCADE?](topics/02-orm.md#029-how-does-an-orm-cascade-differ-from-on-delete-cascade)
- [251. Relation loading — What is lazy loading?](topics/02-orm.md#251-relation-loading--what-is-lazy-loading)
- [252. Relation loading — Does QueryBuilder load eager relations automatically?](topics/02-orm.md#252-relation-loading--does-querybuilder-load-eager-relations-automatically)
- [253. Relation loading — When is a query load strategy preferable?](topics/02-orm.md#253-relation-loading--when-is-a-query-load-strategy-preferable)
- [254. Relation loading — leftJoin or leftJoinAndSelect?](topics/02-orm.md#254-relation-loading--leftjoin-or-leftjoinandselect)
- [255. Relation loading — How do you avoid loading whole customers?](topics/02-orm.md#255-relation-loading--how-do-you-avoid-loading-whole-customers)
- [256. Relation ownership — Where does JoinTable belong?](topics/02-orm.md#256-relation-ownership--where-does-jointable-belong)
- [257. Relation ownership — When does a junction need an entity?](topics/02-orm.md#257-relation-ownership--when-does-a-junction-need-an-entity)
- [258. Relation ownership — How do you block duplicate enrollments?](topics/02-orm.md#258-relation-ownership--how-do-you-block-duplicate-enrollments)
- [259. Relation ownership — Which side owns a one-to-one relation?](topics/02-orm.md#259-relation-ownership--which-side-owns-a-one-to-one-relation)
- [260. Relation ownership — How do you link IDs without fetching a large collection?](topics/02-orm.md#260-relation-ownership--how-do-you-link-ids-without-fetching-a-large-collection)

### QueryBuilder and pagination (11)

**Keywords** QueryBuilder · raw SQL · group by · having · pagination · join · projection · کوئری · صفحه بندی

- [030. When should you use QueryBuilder or raw SQL?](topics/02-orm.md#030-when-should-you-use-querybuilder-or-raw-sql)
- [276. QueryBuilder — What happens when where is called twice?](topics/02-orm.md#276-querybuilder--what-happens-when-where-is-called-twice)
- [277. QueryBuilder — Why group OR clauses with Brackets?](topics/02-orm.md#277-querybuilder--why-group-or-clauses-with-brackets)
- [278. QueryBuilder — Why use unique parameter names?](topics/02-orm.md#278-querybuilder--why-use-unique-parameter-names)
- [279. QueryBuilder — When should you use having?](topics/02-orm.md#279-querybuilder--when-should-you-use-having)
- [280. QueryBuilder — How do you inspect generated SQL?](topics/02-orm.md#280-querybuilder--how-do-you-inspect-generated-sql)
- [281. ORM pagination — Why can LIMIT on joined rows produce too few parents?](topics/02-orm.md#281-orm-pagination--why-can-limit-on-joined-rows-produce-too-few-parents)
- [282. ORM pagination — How do you paginate parents first?](topics/02-orm.md#282-orm-pagination--how-do-you-paginate-parents-first)
- [283. ORM pagination — Why can count disagree with results?](topics/02-orm.md#283-orm-pagination--why-can-count-disagree-with-results)
- [284. ORM pagination — How do you preserve order after an IN query?](topics/02-orm.md#284-orm-pagination--how-do-you-preserve-order-after-an-in-query)
- [285. ORM pagination — When can you skip total count?](topics/02-orm.md#285-orm-pagination--when-can-you-skip-total-count)

### Prisma query and write APIs (16)

**Keywords** Prisma · select · include · findUnique · findFirst · some · every · none · connect · connectOrCreate · nested write · disconnect

- [031. How would you choose between TypeORM and Prisma for NestJS?](topics/02-orm.md#031-how-would-you-choose-between-typeorm-and-prisma-for-nestjs)
- [291. Prisma reads — What does select control?](topics/02-orm.md#291-prisma-reads--what-does-select-control)
- [292. Prisma reads — What does include add?](topics/02-orm.md#292-prisma-reads--what-does-include-add)
- [293. Prisma reads — Can select and include share the same level?](topics/02-orm.md#293-prisma-reads--can-select-and-include-share-the-same-level)
- [294. Prisma reads — How do you return a relation count?](topics/02-orm.md#294-prisma-reads--how-do-you-return-a-relation-count)
- [295. Prisma reads — findFirst or findUnique?](topics/02-orm.md#295-prisma-reads--findfirst-or-findunique)
- [296. Prisma filters — What does some mean?](topics/02-orm.md#296-prisma-filters--what-does-some-mean)
- [297. Prisma filters — What does none mean?](topics/02-orm.md#297-prisma-filters--what-does-none-mean)
- [298. Prisma filters — Why can every match an empty relation?](topics/02-orm.md#298-prisma-filters--why-can-every-match-an-empty-relation)
- [299. Prisma filters — How do you filter a to-one relation?](topics/02-orm.md#299-prisma-filters--how-do-you-filter-a-to-one-relation)
- [300. Prisma filters — Does filtering included children filter parents?](topics/02-orm.md#300-prisma-filters--does-filtering-included-children-filter-parents)
- [301. Prisma writes — What does connect require?](topics/02-orm.md#301-prisma-writes--what-does-connect-require)
- [302. Prisma writes — What is connectOrCreate?](topics/02-orm.md#302-prisma-writes--what-is-connectorcreate)
- [303. Prisma writes — How does disconnect differ from delete?](topics/02-orm.md#303-prisma-writes--how-does-disconnect-differ-from-delete)
- [304. Prisma writes — Why use nested writes for generated IDs?](topics/02-orm.md#304-prisma-writes--why-use-nested-writes-for-generated-ids)
- [305. Prisma writes — When is a transaction array sufficient?](topics/02-orm.md#305-prisma-writes--when-is-a-transaction-array-sufficient)

### ORM lifecycle and types (10)

**Keywords** subscriber · listener · hook · value transformer · decimal · bigint · timezone · چرخه عمر · نوع داده

- [311. ORM lifecycle — Entity listener or subscriber?](topics/02-orm.md#311-orm-lifecycle--entity-listener-or-subscriber)
- [312. ORM lifecycle — Do ORM hooks cover direct SQL?](topics/02-orm.md#312-orm-lifecycle--do-orm-hooks-cover-direct-sql)
- [313. ORM lifecycle — Why avoid external calls in hooks?](topics/02-orm.md#313-orm-lifecycle--why-avoid-external-calls-in-hooks)
- [314. ORM lifecycle — How should a subscriber access the transaction?](topics/02-orm.md#314-orm-lifecycle--how-should-a-subscriber-access-the-transaction)
- [315. ORM lifecycle — Why can bulk updates lack entity fields?](topics/02-orm.md#315-orm-lifecycle--why-can-bulk-updates-lack-entity-fields)
- [316. Mapping and types — Why can decimal arrive as a string?](topics/02-orm.md#316-mapping-and-types--why-can-decimal-arrive-as-a-string)
- [317. Mapping and types — How do you expose bigint IDs in JSON?](topics/02-orm.md#317-mapping-and-types--how-do-you-expose-bigint-ids-in-json)
- [318. Mapping and types — How do you store an absolute timestamp?](topics/02-orm.md#318-mapping-and-types--how-do-you-store-an-absolute-timestamp)
- [319. Mapping and types — How do you model recurring local times?](topics/02-orm.md#319-mapping-and-types--how-do-you-model-recurring-local-times)
- [320. Mapping and types — Where should a value transformer live?](topics/02-orm.md#320-mapping-and-types--where-should-a-value-transformer-live)

## Algorithms and Data Structures

### Binary search and rotated arrays (14)

**Keywords** binary search · lower bound · upper bound · rotated array · sorted matrix · جستجوی دودویی · باینری سرچ · جستجو

- [033. How do you implement binary search on a sorted array?](topics/03-algorithms.md#033-how-do-you-implement-binary-search-on-a-sorted-array-) ★
- [034. Should you sort an array before searching it?](topics/03-algorithms.md#034-should-you-sort-an-array-before-searching-it-) ★
- [036. How do you find the first and last occurrence of a value?](topics/03-algorithms.md#036-how-do-you-find-the-first-and-last-occurrence-of-a-value-) ★
- [039. How do you search a rotated sorted array in logarithmic time?](topics/03-algorithms.md#039-how-do-you-search-a-rotated-sorted-array-in-logarithmic-time-) ★
- [321. How do you find the insertion position in a sorted array?](topics/03-algorithms.md#321-how-do-you-find-the-insertion-position-in-a-sorted-array)
- [322. How do you find the last value below a threshold?](topics/03-algorithms.md#322-how-do-you-find-the-last-value-below-a-threshold)
- [323. How do you search a row-major sorted matrix?](topics/03-algorithms.md#323-how-do-you-search-a-row-major-sorted-matrix)
- [324. How do you search a matrix with sorted rows and columns?](topics/03-algorithms.md#324-how-do-you-search-a-matrix-with-sorted-rows-and-columns)
- [325. How do you find the minimum in a rotated array?](topics/03-algorithms.md#325-how-do-you-find-the-minimum-in-a-rotated-array)
- [326. How do you find a peak in logarithmic time?](topics/03-algorithms.md#326-how-do-you-find-a-peak-in-logarithmic-time)
- [327. How do you compute integer square root?](topics/03-algorithms.md#327-how-do-you-compute-integer-square-root)
- [328. How do you minimize shipping capacity for D days?](topics/03-algorithms.md#328-how-do-you-minimize-shipping-capacity-for-d-days)
- [329. How do you find the median of two sorted arrays without merging?](topics/03-algorithms.md#329-how-do-you-find-the-median-of-two-sorted-arrays-without-merging)
- [330. Why can binary search loop forever?](topics/03-algorithms.md#330-why-can-binary-search-loop-forever)

### Sorting and selection (16)

**Keywords** sorting · sort · quicksort · merge sort · heapsort · counting sort · radix sort · quickselect · inversion · مرتب سازی · سورت

- [035. How do you sort numbers and use multiple sort keys in JavaScript?](topics/03-algorithms.md#035-how-do-you-sort-numbers-and-use-multiple-sort-keys-in-javascript-) ★
- [037. How do quicksort, merge sort and heapsort compare?](topics/03-algorithms.md#037-how-do-quicksort-merge-sort-and-heapsort-compare-) ★
- [038. How do you merge sorted arrays and implement merge sort?](topics/03-algorithms.md#038-how-do-you-merge-sorted-arrays-and-implement-merge-sort-) ★
- [042. How do you implement quicksort without Array.sort?](topics/03-algorithms.md#042-how-do-you-implement-quicksort-without-arraysort)
- [043. How do insertion, bubble and selection sort differ?](topics/03-algorithms.md#043-how-do-insertion-bubble-and-selection-sort-differ)
- [154. Why can sorted search results skip or repeat items between pages?](topics/03-algorithms.md#154-why-can-sorted-search-results-skip-or-repeat-items-between-pages) ★
- [331. How do you sort a million integers between 0 and 100?](topics/03-algorithms.md#331-how-do-you-sort-a-million-integers-between-0-and-100)
- [332. When is radix sort efficient?](topics/03-algorithms.md#332-when-is-radix-sort-efficient)
- [333. How do you sort a 100 GB file with 1 GB RAM?](topics/03-algorithms.md#333-how-do-you-sort-a-100-gb-file-with-1-gb-ram)
- [334. How do you merge k sorted linked lists?](topics/03-algorithms.md#334-how-do-you-merge-k-sorted-linked-lists)
- [335. How do you sort an array displaced by at most k positions?](topics/03-algorithms.md#335-how-do-you-sort-an-array-displaced-by-at-most-k-positions)
- [336. How do you sort zeros, ones and twos in place?](topics/03-algorithms.md#336-how-do-you-sort-zeros-ones-and-twos-in-place)
- [337. Why is building a binary heap linear?](topics/03-algorithms.md#337-why-is-building-a-binary-heap-linear)
- [338. How do you select the kth largest without sorting all values?](topics/03-algorithms.md#338-how-do-you-select-the-kth-largest-without-sorting-all-values)
- [339. How do you count inversions efficiently?](topics/03-algorithms.md#339-how-do-you-count-inversions-efficiently)
- [340. Why does a stable sort matter for reports?](topics/03-algorithms.md#340-why-does-a-stable-sort-matter-for-reports)

### Heaps and top K (2)

**Keywords** heap · min heap · max heap · priority queue · top k · running median · هیپ · صف اولویت · میانه

- [040. How do you find the top 10 values in a stream?](topics/03-algorithms.md#040-how-do-you-find-the-top-10-values-in-a-stream-) ★
- [401. How do you maintain the running median?](topics/03-algorithms.md#401-how-do-you-maintain-the-running-median)

### Arrays and hash maps (16)

**Keywords** array · hash map · two sum · three sum · prefix sum · Kadane · segment tree · Fenwick tree · آرایه · هش مپ · جمع پیشوندی

- [044. How do you solve Two Sum with duplicate values?](topics/03-algorithms.md#044-how-do-you-solve-two-sum-with-duplicate-values)
- [050. How do you count subarrays with sum k when values can be negative?](topics/03-algorithms.md#050-how-do-you-count-subarrays-with-sum-k-when-values-can-be-negative)
- [341. How do you move all zeros to the end stably?](topics/03-algorithms.md#341-how-do-you-move-all-zeros-to-the-end-stably)
- [342. How do you remove duplicates from a sorted array in place?](topics/03-algorithms.md#342-how-do-you-remove-duplicates-from-a-sorted-array-in-place)
- [343. How do you rotate an array right by k with constant space?](topics/03-algorithms.md#343-how-do-you-rotate-an-array-right-by-k-with-constant-space)
- [344. How do you solve Three Sum without duplicates?](topics/03-algorithms.md#344-how-do-you-solve-three-sum-without-duplicates)
- [345. How do you compute product except self without division?](topics/03-algorithms.md#345-how-do-you-compute-product-except-self-without-division)
- [346. How do you find the maximum subarray sum?](topics/03-algorithms.md#346-how-do-you-find-the-maximum-subarray-sum)
- [347. How do you find the maximum product subarray?](topics/03-algorithms.md#347-how-do-you-find-the-maximum-product-subarray)
- [348. How do you find the best single stock trade?](topics/03-algorithms.md#348-how-do-you-find-the-best-single-stock-trade)
- [349. How do you find a majority element using O(1) extra space?](topics/03-algorithms.md#349-how-do-you-find-a-majority-element-using-o1-extra-space)
- [350. How do you find the longest consecutive sequence in unsorted data?](topics/03-algorithms.md#350-how-do-you-find-the-longest-consecutive-sequence-in-unsorted-data)
- [351. How do you find the first missing positive in place?](topics/03-algorithms.md#351-how-do-you-find-the-first-missing-positive-in-place)
- [352. How do you answer many immutable range sum queries?](topics/03-algorithms.md#352-how-do-you-answer-many-immutable-range-sum-queries)
- [353. How do you apply many range increments efficiently?](topics/03-algorithms.md#353-how-do-you-apply-many-range-increments-efficiently)
- [354. Fenwick tree or segment tree for online queries?](topics/03-algorithms.md#354-fenwick-tree-or-segment-tree-for-online-queries)

### Sliding window and two pointers (6)

**Keywords** sliding window · two pointers · monotonic deque · substring · پنجره لغزان · دو اشاره گر

- [045. How do you find the longest substring without repeating characters?](topics/03-algorithms.md#045-how-do-you-find-the-longest-substring-without-repeating-characters)
- [355. How do you find the smallest positive window reaching a target?](topics/03-algorithms.md#355-how-do-you-find-the-smallest-positive-window-reaching-a-target)
- [356. How do you compute sliding window maxima in O(n)?](topics/03-algorithms.md#356-how-do-you-compute-sliding-window-maxima-in-on)
- [357. How do you find the minimum covering substring?](topics/03-algorithms.md#357-how-do-you-find-the-minimum-covering-substring)
- [358. How do you calculate trapped rainwater?](topics/03-algorithms.md#358-how-do-you-calculate-trapped-rainwater)
- [359. How do you find the largest container area?](topics/03-algorithms.md#359-how-do-you-find-the-largest-container-area)

### Intervals and scheduling (5)

**Keywords** merge intervals · meeting rooms · greedy · scheduling · ادغام بازه · زمان بندی · حریصانه

- [041. How do you merge overlapping intervals?](topics/03-algorithms.md#041-how-do-you-merge-overlapping-intervals-) ★
- [360. How do you detect overlapping meetings?](topics/03-algorithms.md#360-how-do-you-detect-overlapping-meetings)
- [361. How do you compute the minimum number of meeting rooms?](topics/03-algorithms.md#361-how-do-you-compute-the-minimum-number-of-meeting-rooms)
- [362. How do you maximize the number of non-overlapping jobs?](topics/03-algorithms.md#362-how-do-you-maximize-the-number-of-non-overlapping-jobs)
- [363. How do you schedule weighted intervals?](topics/03-algorithms.md#363-how-do-you-schedule-weighted-intervals)

### Stacks and queues (5)

**Keywords** stack · queue · brackets · monotonic stack · histogram · پشته · صف · پرانتز متوازن

- [364. How do you validate nested brackets?](topics/03-algorithms.md#364-how-do-you-validate-nested-brackets)
- [365. How do you implement a queue with two stacks?](topics/03-algorithms.md#365-how-do-you-implement-a-queue-with-two-stacks)
- [366. How do you implement a minimum stack?](topics/03-algorithms.md#366-how-do-you-implement-a-minimum-stack)
- [367. How do you find the next greater element?](topics/03-algorithms.md#367-how-do-you-find-the-next-greater-element)
- [368. How do you find the largest histogram rectangle?](topics/03-algorithms.md#368-how-do-you-find-the-largest-histogram-rectangle)

### Linked lists and LRU (7)

**Keywords** linked list · reverse list · Floyd · cycle · LRU · لیست پیوندی · چرخه

- [049. How do you implement an LRU cache with fast reads and writes?](topics/03-algorithms.md#049-how-do-you-implement-an-lru-cache-with-fast-reads-and-writes)
- [369. How do you reverse a singly linked list iteratively?](topics/03-algorithms.md#369-how-do-you-reverse-a-singly-linked-list-iteratively)
- [370. How do you find the middle of a linked list in one pass?](topics/03-algorithms.md#370-how-do-you-find-the-middle-of-a-linked-list-in-one-pass)
- [371. How do you detect a cycle without extra memory?](topics/03-algorithms.md#371-how-do-you-detect-a-cycle-without-extra-memory)
- [372. How do you locate the start of a linked-list cycle?](topics/03-algorithms.md#372-how-do-you-locate-the-start-of-a-linked-list-cycle)
- [373. How do you find where two lists intersect?](topics/03-algorithms.md#373-how-do-you-find-where-two-lists-intersect)
- [374. How do you remove the nth node from the end?](topics/03-algorithms.md#374-how-do-you-remove-the-nth-node-from-the-end)

### Trees and tries (7)

**Keywords** binary tree · BST · inorder · trie · autocomplete · درخت دودویی · درخت باینری · درخت جستجو

- [375. How do you validate a binary search tree?](topics/03-algorithms.md#375-how-do-you-validate-a-binary-search-tree)
- [376. How do you find the kth smallest value in a BST?](topics/03-algorithms.md#376-how-do-you-find-the-kth-smallest-value-in-a-bst)
- [377. How do you check if a tree is height balanced?](topics/03-algorithms.md#377-how-do-you-check-if-a-tree-is-height-balanced)
- [378. How do you compute a binary tree diameter?](topics/03-algorithms.md#378-how-do-you-compute-a-binary-tree-diameter)
- [379. How do you find the lowest common ancestor in a binary tree?](topics/03-algorithms.md#379-how-do-you-find-the-lowest-common-ancestor-in-a-binary-tree)
- [380. How do you serialize a binary tree unambiguously?](topics/03-algorithms.md#380-how-do-you-serialize-a-binary-tree-unambiguously)
- [390. How do you implement autocomplete with a trie?](topics/03-algorithms.md#390-how-do-you-implement-autocomplete-with-a-trie)

### Graphs and paths (11)

**Keywords** BFS · DFS · Dijkstra · topological sort · union find · Kruskal · Bellman Ford · graph · گراف · کوتاه ترین مسیر · مرتب سازی توپولوژیک

- [046. When should you use BFS, DFS or Dijkstra’s algorithm?](topics/03-algorithms.md#046-when-should-you-use-bfs-dfs-or-dijkstras-algorithm)
- [047. How do you order dependent jobs and detect cycles?](topics/03-algorithms.md#047-how-do-you-order-dependent-jobs-and-detect-cycles)
- [381. How do you count islands in a grid?](topics/03-algorithms.md#381-how-do-you-count-islands-in-a-grid)
- [382. How do you clone a graph with cycles?](topics/03-algorithms.md#382-how-do-you-clone-a-graph-with-cycles)
- [383. How do you detect a cycle in a directed graph?](topics/03-algorithms.md#383-how-do-you-detect-a-cycle-in-a-directed-graph)
- [384. How do you detect a cycle in an undirected graph?](topics/03-algorithms.md#384-how-do-you-detect-a-cycle-in-an-undirected-graph)
- [385. How do you test whether a graph is bipartite?](topics/03-algorithms.md#385-how-do-you-test-whether-a-graph-is-bipartite)
- [386. How does union by rank improve disjoint sets?](topics/03-algorithms.md#386-how-does-union-by-rank-improve-disjoint-sets)
- [387. How does Kruskal build a minimum spanning tree?](topics/03-algorithms.md#387-how-does-kruskal-build-a-minimum-spanning-tree)
- [388. How do you find shortest paths with negative edges?](topics/03-algorithms.md#388-how-do-you-find-shortest-paths-with-negative-edges)
- [389. How do you find distances from multiple sources?](topics/03-algorithms.md#389-how-do-you-find-distances-from-multiple-sources)

### Strings and dynamic programming (11)

**Keywords** anagram · KMP · palindrome · DP · dynamic programming · LCS · LIS · knapsack · coin change · backtracking · برنامه نویسی پویا · رشته · کوله پشتی

- [048. Why can a greedy algorithm fail for coin change?](topics/03-algorithms.md#048-why-can-a-greedy-algorithm-fail-for-coin-change)
- [391. How do you check whether two strings are anagrams?](topics/03-algorithms.md#391-how-do-you-check-whether-two-strings-are-anagrams)
- [392. How does KMP avoid rescanning text?](topics/03-algorithms.md#392-how-does-kmp-avoid-rescanning-text)
- [393. How do you find the longest palindromic substring?](topics/03-algorithms.md#393-how-do-you-find-the-longest-palindromic-substring)
- [394. How do you find edit distance?](topics/03-algorithms.md#394-how-do-you-find-edit-distance)
- [395. How do you find a longest common subsequence?](topics/03-algorithms.md#395-how-do-you-find-a-longest-common-subsequence)
- [396. How do you find the longest increasing subsequence in O(n log n)?](topics/03-algorithms.md#396-how-do-you-find-the-longest-increasing-subsequence-in-on-log-n)
- [397. How do you solve zero-one knapsack with one array?](topics/03-algorithms.md#397-how-do-you-solve-zero-one-knapsack-with-one-array)
- [398. How do you solve the house robber problem?](topics/03-algorithms.md#398-how-do-you-solve-the-house-robber-problem)
- [399. How do you decide whether a string can be segmented into words?](topics/03-algorithms.md#399-how-do-you-decide-whether-a-string-can-be-segmented-into-words)
- [400. How do you generate permutations without duplicate output?](topics/03-algorithms.md#400-how-do-you-generate-permutations-without-duplicate-output)

## Web Services and WebSockets

### REST and HTTP methods (9)

**Keywords** REST · HTTP · GET · POST · PUT · PATCH · DELETE · status code · متد http · وب سرویس

- [054. REST, GraphQL, gRPC or SOAP for an order service?](topics/04-web.md#054-rest-graphql-grpc-or-soap-for-an-order-service-) ★
- [059. Which HTTP methods are idempotent?](topics/04-web.md#059-which-http-methods-are-idempotent) ★
- [064. What makes a REST API stateless?](topics/04-web.md#064-what-makes-a-rest-api-stateless)
- [402. REST resource design — How should a create endpoint respond?](topics/04-web.md#402-rest-resource-design--how-should-a-create-endpoint-respond)
- [403. REST resource design — When should a client choose the URI?](topics/04-web.md#403-rest-resource-design--when-should-a-client-choose-the-uri)
- [404. REST resource design — How do you represent cancellation?](topics/04-web.md#404-rest-resource-design--how-do-you-represent-cancellation)
- [405. REST resource design — When is 204 useful?](topics/04-web.md#405-rest-resource-design--when-is-204-useful)
- [406. REST resource design — Should GET update business state?](topics/04-web.md#406-rest-resource-design--should-get-update-business-state)
- [407. REST resource design — When does a nested URL help?](topics/04-web.md#407-rest-resource-design--when-does-a-nested-url-help)

### HTTP headers and caching (16)

**Keywords** Accept · Content-Type · ETag · If-Match · If-None-Match · HEAD · 304 · redirect · Vary · هدر http · کش مرورگر

- [061. How do ETags and If-Match prevent lost updates?](topics/04-web.md#061-how-do-etags-and-if-match-prevent-lost-updates)
- [408. HTTP representation — Accept or Content-Type?](topics/04-web.md#408-http-representation--accept-or-content-type)
- [409. HTTP representation — When is 406 appropriate?](topics/04-web.md#409-http-representation--when-is-406-appropriate)
- [410. HTTP representation — When is 415 appropriate?](topics/04-web.md#410-http-representation--when-is-415-appropriate)
- [411. HTTP representation — How is response language selected?](topics/04-web.md#411-http-representation--how-is-response-language-selected)
- [412. HTTP representation — Why send Vary?](topics/04-web.md#412-http-representation--why-send-vary)
- [413. Conditional requests — How does If-None-Match reduce bandwidth?](topics/04-web.md#413-conditional-requests--how-does-if-none-match-reduce-bandwidth)
- [414. Conditional requests — Strong or weak ETag?](topics/04-web.md#414-conditional-requests--strong-or-weak-etag)
- [415. Conditional requests — When is Last-Modified insufficient?](topics/04-web.md#415-conditional-requests--when-is-last-modified-insufficient)
- [416. Conditional requests — Can a client create only if absent?](topics/04-web.md#416-conditional-requests--can-a-client-create-only-if-absent)
- [417. Conditional requests — Why use HEAD?](topics/04-web.md#417-conditional-requests--why-use-head)
- [418. Redirects — When is 303 useful?](topics/04-web.md#418-redirects--when-is-303-useful)
- [419. Redirects — Why choose 307?](topics/04-web.md#419-redirects--why-choose-307)
- [420. Redirects — How does 308 differ from 307?](topics/04-web.md#420-redirects--how-does-308-differ-from-307)
- [421. Redirects — Why not rely on 301 for a POST?](topics/04-web.md#421-redirects--why-not-rely-on-301-for-a-post)
- [422. Redirects — How do you avoid redirect loops?](topics/04-web.md#422-redirects--how-do-you-avoid-redirect-loops)

### File transfer and uploads (10)

**Keywords** Range · 206 · 416 · upload · multipart · signed URL · download · استریم فایل · آپلود · دانلود

- [423. File transfer — How does a client resume a download?](topics/04-web.md#423-file-transfer--how-does-a-client-resume-a-download)
- [424. File transfer — What does 206 mean?](topics/04-web.md#424-file-transfer--what-does-206-mean)
- [425. File transfer — How do you avoid joining different file versions?](topics/04-web.md#425-file-transfer--how-do-you-avoid-joining-different-file-versions)
- [426. File transfer — What does 416 indicate?](topics/04-web.md#426-file-transfer--what-does-416-indicate)
- [427. File transfer — Why stream the response?](topics/04-web.md#427-file-transfer--why-stream-the-response)
- [428. Upload API — How do signed upload URLs help?](topics/04-web.md#428-upload-api--how-do-signed-upload-urls-help)
- [429. Upload API — How do you resume multipart uploads?](topics/04-web.md#429-upload-api--how-do-you-resume-multipart-uploads)
- [430. Upload API — How do you know an upload is complete?](topics/04-web.md#430-upload-api--how-do-you-know-an-upload-is-complete)
- [431. Upload API — What happens to abandoned parts?](topics/04-web.md#431-upload-api--what-happens-to-abandoned-parts)
- [432. Upload API — What should 413 trigger?](topics/04-web.md#432-upload-api--what-should-413-trigger)

### HTTP transport and API reliability (17)

**Keywords** HTTP2 · HTTP3 · keep alive · idempotency · timeout · retry · status codes · 429 · 503 · خطای http · پرداخت تکراری

- [053. How does an idempotency key prevent a duplicate charge after a timeout?](topics/04-web.md#053-how-does-an-idempotency-key-prevent-a-duplicate-charge-after-a-timeout-) ★
- [060. When should an API return 400, 401, 403, 409, 422 or 429?](topics/04-web.md#060-when-should-an-api-return-400-401-403-409-422-or-429) ★
- [433. HTTP transport — What does keep-alive save?](topics/04-web.md#433-http-transport--what-does-keep-alive-save)
- [434. HTTP transport — How does HTTP/2 multiplexing work?](topics/04-web.md#434-http-transport--how-does-http2-multiplexing-work)
- [435. HTTP transport — Why can HTTP/2 streams still stall together?](topics/04-web.md#435-http-transport--why-can-http2-streams-still-stall-together)
- [436. HTTP transport — What does HTTP/3 change?](topics/04-web.md#436-http-transport--what-does-http3-change)
- [437. HTTP transport — Why limit outbound connections?](topics/04-web.md#437-http-transport--why-limit-outbound-connections)
- [438. API retries — Which failures are retry candidates?](topics/04-web.md#438-api-retries--which-failures-are-retry-candidates)
- [439. API retries — What should Retry-After contain?](topics/04-web.md#439-api-retries--what-should-retry-after-contain)
- [440. API retries — Where should retries live?](topics/04-web.md#440-api-retries--where-should-retries-live)
- [441. API retries — How do you detect key reuse with new data?](topics/04-web.md#441-api-retries--how-do-you-detect-key-reuse-with-new-data)
- [442. API retries — When can an idempotency record expire?](topics/04-web.md#442-api-retries--when-can-an-idempotency-record-expire)
- [443. API errors — How do you structure machine-readable errors?](topics/04-web.md#443-api-errors--how-do-you-structure-machine-readable-errors)
- [444. API errors — How do you identify invalid fields?](topics/04-web.md#444-api-errors--how-do-you-identify-invalid-fields)
- [445. API errors — Why separate message from error code?](topics/04-web.md#445-api-errors--why-separate-message-from-error-code)
- [446. API errors — How do you correlate support reports?](topics/04-web.md#446-api-errors--how-do-you-correlate-support-reports)
- [447. API errors — Should API responses include stack traces?](topics/04-web.md#447-api-errors--should-api-responses-include-stack-traces)

### GraphQL (10)

**Keywords** GraphQL · resolver · DataLoader · mutation · N+1 · schema · گراف کیو ال

- [448. GraphQL execution — What does a resolver do?](topics/04-web.md#448-graphql-execution--what-does-a-resolver-do)
- [449. GraphQL execution — Why can HTTP 200 contain errors?](topics/04-web.md#449-graphql-execution--why-can-http-200-contain-errors)
- [450. GraphQL execution — How does null bubbling work?](topics/04-web.md#450-graphql-execution--how-does-null-bubbling-work)
- [451. GraphQL execution — How do you prevent resolver N+1?](topics/04-web.md#451-graphql-execution--how-do-you-prevent-resolver-n1)
- [452. GraphQL execution — Why avoid global DataLoader instances?](topics/04-web.md#452-graphql-execution--why-avoid-global-dataloader-instances)
- [453. GraphQL schema — How do you retire a field?](topics/04-web.md#453-graphql-schema--how-do-you-retire-a-field)
- [454. GraphQL schema — What is the cost of a required input?](topics/04-web.md#454-graphql-schema--what-is-the-cost-of-a-required-input)
- [455. GraphQL schema — Are mutation fields automatically transactional?](topics/04-web.md#455-graphql-schema--are-mutation-fields-automatically-transactional)
- [456. GraphQL schema — How do you limit expensive queries?](topics/04-web.md#456-graphql-schema--how-do-you-limit-expensive-queries)
- [457. GraphQL schema — Why use persisted queries?](topics/04-web.md#457-graphql-schema--why-use-persisted-queries)

### gRPC and Protobuf (10)

**Keywords** gRPC · protobuf · unary · streaming · deadline · UNAVAILABLE · RPC

- [458. gRPC streaming — When is unary RPC enough?](topics/04-web.md#458-grpc-streaming--when-is-unary-rpc-enough)
- [459. gRPC streaming — What is server streaming?](topics/04-web.md#459-grpc-streaming--what-is-server-streaming)
- [460. gRPC streaming — What is client streaming?](topics/04-web.md#460-grpc-streaming--what-is-client-streaming)
- [461. gRPC streaming — When is bidirectional streaming useful?](topics/04-web.md#461-grpc-streaming--when-is-bidirectional-streaming-useful)
- [462. gRPC streaming — Is ordering global across streams?](topics/04-web.md#462-grpc-streaming--is-ordering-global-across-streams)
- [463. gRPC reliability — What deadline reaches the next hop?](topics/04-web.md#463-grpc-reliability--what-deadline-reaches-the-next-hop)
- [464. gRPC reliability — Why handle cancellation explicitly?](topics/04-web.md#464-grpc-reliability--why-handle-cancellation-explicitly)
- [465. gRPC reliability — Does DEADLINE_EXCEEDED prove no write occurred?](topics/04-web.md#465-grpc-reliability--does-deadline_exceeded-prove-no-write-occurred)
- [466. gRPC reliability — When is UNAVAILABLE retryable?](topics/04-web.md#466-grpc-reliability--when-is-unavailable-retryable)
- [467. gRPC reliability — Why reserve removed Protobuf field numbers?](topics/04-web.md#467-grpc-reliability--why-reserve-removed-protobuf-field-numbers)

### WebSocket and Socket.IO (14)

**Keywords** WebSocket · Socket.IO · Redis adapter · sticky session · heartbeat · ping · pong · reconnect · سوکت · وب سوکت · چت

- [051. When should you use WebSocket, HTTP, SSE or long polling?](topics/04-web.md#051-when-should-you-use-websocket-http-sse-or-long-polling-) ★
- [052. How do you scale Socket.IO across multiple pods?](topics/04-web.md#052-how-do-you-scale-socketio-across-multiple-pods-) ★
- [057. What is the difference between a socket, WebSocket and Socket.IO?](topics/04-web.md#057-what-is-the-difference-between-a-socket-websocket-and-socketio) ★
- [058. How do you recover missed chat messages after reconnecting?](topics/04-web.md#058-how-do-you-recover-missed-chat-messages-after-reconnecting)
- [468. WebSocket lifecycle — How does the HTTP/1.1 handshake complete?](topics/04-web.md#468-websocket-lifecycle--how-does-the-http11-handshake-complete)
- [469. WebSocket lifecycle — What do ping and pong detect?](topics/04-web.md#469-websocket-lifecycle--what-do-ping-and-pong-detect)
- [470. WebSocket lifecycle — How do you model multiple devices?](topics/04-web.md#470-websocket-lifecycle--how-do-you-model-multiple-devices)
- [471. WebSocket lifecycle — When is a user offline?](topics/04-web.md#471-websocket-lifecycle--when-is-a-user-offline)
- [472. WebSocket lifecycle — How do you remove stale presence?](topics/04-web.md#472-websocket-lifecycle--how-do-you-remove-stale-presence)
- [473. WebSocket delivery — How do you handle a slow client?](topics/04-web.md#473-websocket-delivery--how-do-you-handle-a-slow-client)
- [474. WebSocket delivery — When can messages be coalesced?](topics/04-web.md#474-websocket-delivery--when-can-messages-be-coalesced)
- [475. WebSocket delivery — What does an application ACK prove?](topics/04-web.md#475-websocket-delivery--what-does-an-application-ack-prove)
- [476. WebSocket delivery — How do you avoid reconnect storms?](topics/04-web.md#476-websocket-delivery--how-do-you-avoid-reconnect-storms)
- [477. WebSocket delivery — How do you drain live sockets before rollout?](topics/04-web.md#477-websocket-delivery--how-do-you-drain-live-sockets-before-rollout)

### SSE and gateway (14)

**Keywords** SSE · server sent events · long polling · API gateway · BFF · webhook · SOAP · WSDL · pagination · وبهوک · صفحه بندی

- [055. How would you design an API for a two-minute report job?](topics/04-web.md#055-how-would-you-design-an-api-for-a-two-minute-report-job-) ★
- [056. How do you process payment webhooks reliably?](topics/04-web.md#056-how-do-you-process-payment-webhooks-reliably-) ★
- [062. How do you paginate a changing list of orders?](topics/04-web.md#062-how-do-you-paginate-a-changing-list-of-orders) ★
- [063. How do you evolve an API without breaking older clients?](topics/04-web.md#063-how-do-you-evolve-an-api-without-breaking-older-clients)
- [478. Server-sent events — Which content type does SSE require?](topics/04-web.md#478-server-sent-events--which-content-type-does-sse-require)
- [479. Server-sent events — How do you delimit an SSE event?](topics/04-web.md#479-server-sent-events--how-do-you-delimit-an-sse-event)
- [480. Server-sent events — What does Last-Event-ID provide?](topics/04-web.md#480-server-sent-events--what-does-last-event-id-provide)
- [481. Server-sent events — Why do events arrive in bursts?](topics/04-web.md#481-server-sent-events--why-do-events-arrive-in-bursts)
- [482. Server-sent events — How do you keep an idle SSE connection alive?](topics/04-web.md#482-server-sent-events--how-do-you-keep-an-idle-sse-connection-alive)
- [483. API gateway — What belongs in a gateway?](topics/04-web.md#483-api-gateway--what-belongs-in-a-gateway)
- [484. API gateway — Why introduce a BFF?](topics/04-web.md#484-api-gateway--why-introduce-a-bff)
- [485. API gateway — What does a SOAP WSDL describe?](topics/04-web.md#485-api-gateway--what-does-a-soap-wsdl-describe)
- [486. API gateway — How do SOAP faults map to REST?](topics/04-web.md#486-api-gateway--how-do-soap-faults-map-to-rest)
- [487. API gateway — How do you test gateway compatibility?](topics/04-web.md#487-api-gateway--how-do-you-test-gateway-compatibility)

## System Design

### Capacity and scaling (10)

**Keywords** capacity estimation · RPS · throughput · Little law · horizontal scaling · vertical scaling · load balancer · ظرفیت · مقیاس پذیری · لود بالانسر

- [065. How do you start a system design interview and estimate capacity?](topics/05-system.md#065-how-do-you-start-a-system-design-interview-and-estimate-capacity-) ★
- [067. How do vertical scaling, horizontal scaling, replication and sharding differ?](topics/05-system.md#067-how-do-vertical-scaling-horizontal-scaling-replication-and-sharding-differ-) ★
- [077. How do L4 and L7 load balancing differ?](topics/05-system.md#077-how-do-l4-and-l7-load-balancing-differ)
- [488. Capacity estimation — What concurrency should you expect?](topics/05-system.md#488-capacity-estimation--what-concurrency-should-you-expect)
- [489. Capacity estimation — What is the read rate?](topics/05-system.md#489-capacity-estimation--what-is-the-read-rate)
- [490. Capacity estimation — How much outbound bandwidth is needed?](topics/05-system.md#490-capacity-estimation--how-much-outbound-bandwidth-is-needed)
- [491. Capacity estimation — How many 500 RPS instances are necessary?](topics/05-system.md#491-capacity-estimation--how-many-500-rps-instances-are-necessary)
- [492. Capacity estimation — What if a cache absorbs 80 percent of reads?](topics/05-system.md#492-capacity-estimation--what-if-a-cache-absorbs-80-percent-of-reads)
- [493. Capacity estimation — Can p99 replace the mean in Little's law?](topics/05-system.md#493-capacity-estimation--can-p99-replace-the-mean-in-littles-law)
- [494. Capacity estimation — How do you test a traffic burst?](topics/05-system.md#494-capacity-estimation--how-do-you-test-a-traffic-burst)

### High availability and failover (22)

**Keywords** high availability · HA · failover · quorum · multi region · RTO · RPO · disaster recovery · دسترس پذیری · قطعی · بازیابی

- [066. How would you design a highly available order service?](topics/05-system.md#066-how-would-you-design-a-highly-available-order-service-) ★
- [073. How do RTO, RPO, SLO and SLA differ?](topics/05-system.md#073-how-do-rto-rpo-slo-and-sla-differ) ★
- [495. Multi-zone reliability — Can the fleet survive one zone loss?](topics/05-system.md#495-multi-zone-reliability--can-the-fleet-survive-one-zone-loss)
- [496. Multi-zone reliability — How many equal replicas per zone suffice?](topics/05-system.md#496-multi-zone-reliability--how-many-equal-replicas-per-zone-suffice)
- [497. Multi-zone reliability — Why use anti-affinity?](topics/05-system.md#497-multi-zone-reliability--why-use-anti-affinity)
- [498. Multi-zone reliability — Why is multi-zone compute insufficient?](topics/05-system.md#498-multi-zone-reliability--why-is-multi-zone-compute-insufficient)
- [499. Multi-zone reliability — How do you verify failover?](topics/05-system.md#499-multi-zone-reliability--how-do-you-verify-failover)
- [500. Primary failover — What is split brain?](topics/05-system.md#500-primary-failover--what-is-split-brain)
- [501. Primary failover — How does fencing help?](topics/05-system.md#501-primary-failover--how-does-fencing-help)
- [502. Primary failover — Why require quorum?](topics/05-system.md#502-primary-failover--why-require-quorum)
- [503. Primary failover — Which replica should be promoted?](topics/05-system.md#503-primary-failover--which-replica-should-be-promoted)
- [504. Primary failover — When can failover lose acknowledged data?](topics/05-system.md#504-primary-failover--when-can-failover-lose-acknowledged-data)
- [555. Disaster recovery — Is a nightly backup sufficient?](topics/05-system.md#555-disaster-recovery--is-a-nightly-backup-sufficient)
- [556. Disaster recovery — Why is replication not a backup?](topics/05-system.md#556-disaster-recovery--why-is-replication-not-a-backup)
- [557. Disaster recovery — How do you test point-in-time recovery?](topics/05-system.md#557-disaster-recovery--how-do-you-test-point-in-time-recovery)
- [558. Disaster recovery — Cold or warm standby?](topics/05-system.md#558-disaster-recovery--cold-or-warm-standby)
- [559. Disaster recovery — What belongs in a failback plan?](topics/05-system.md#559-disaster-recovery--what-belongs-in-a-failback-plan)
- [570. Multi-region design — Active-passive or active-active?](topics/05-system.md#570-multi-region-design--active-passive-or-active-active)
- [571. Multi-region design — Where should writes go?](topics/05-system.md#571-multi-region-design--where-should-writes-go)
- [572. Multi-region design — How can regions sell during a partition?](topics/05-system.md#572-multi-region-design--how-can-regions-sell-during-a-partition)
- [573. Multi-region design — Why can DNS failover be slow?](topics/05-system.md#573-multi-region-design--why-can-dns-failover-be-slow)
- [574. Multi-region design — How do you rehearse a regional outage?](topics/05-system.md#574-multi-region-design--how-do-you-rehearse-a-regional-outage)

### Sharding and distributed IDs (10)

**Keywords** sharding · partitioning · shard key · Snowflake · UUID · شاردینگ · شناسه توزیع شده

- [505. Data partitioning — How do you choose a shard key?](topics/05-system.md#505-data-partitioning--how-do-you-choose-a-shard-key)
- [506. Data partitioning — Hash or range partitioning?](topics/05-system.md#506-data-partitioning--hash-or-range-partitioning)
- [507. Data partitioning — How do you split a heavy tenant?](topics/05-system.md#507-data-partitioning--how-do-you-split-a-heavy-tenant)
- [508. Data partitioning — What is scatter-gather?](topics/05-system.md#508-data-partitioning--what-is-scatter-gather)
- [509. Data partitioning — How do you reshard online?](topics/05-system.md#509-data-partitioning--how-do-you-reshard-online)
- [510. Distributed IDs — UUID or sequence?](topics/05-system.md#510-distributed-ids--uuid-or-sequence)
- [511. Distributed IDs — How does a Snowflake-style ID work?](topics/05-system.md#511-distributed-ids--how-does-a-snowflake-style-id-work)
- [512. Distributed IDs — What if the clock moves backward?](topics/05-system.md#512-distributed-ids--what-if-the-clock-moves-backward)
- [513. Distributed IDs — Can ID order prove causality?](topics/05-system.md#513-distributed-ids--can-id-order-prove-causality)
- [514. Distributed IDs — How do allocated ID ranges scale?](topics/05-system.md#514-distributed-ids--how-do-allocated-id-ranges-scale)

### CAP and consistency (7)

**Keywords** CAP · consistency · eventual consistency · replication lag · read your writes · سازگاری · ریپلیکا

- [071. Why might an order disappear immediately after a successful write?](topics/05-system.md#071-why-might-an-order-disappear-immediately-after-a-successful-write) ★
- [072. How does CAP apply during a network partition?](topics/05-system.md#072-how-does-cap-apply-during-a-network-partition) ★
- [515. Consistency choices — What is read-your-writes?](topics/05-system.md#515-consistency-choices--what-is-read-your-writes)
- [516. Consistency choices — What are monotonic reads?](topics/05-system.md#516-consistency-choices--what-are-monotonic-reads)
- [517. Consistency choices — Where is causal consistency useful?](topics/05-system.md#517-consistency-choices--where-is-causal-consistency-useful)
- [518. Consistency choices — When is last-write-wins unsafe?](topics/05-system.md#518-consistency-choices--when-is-last-write-wins-unsafe)
- [519. Consistency choices — Why snapshot order details?](topics/05-system.md#519-consistency-choices--why-snapshot-order-details)

### Payments and ticket inventory (6)

**Keywords** payment ledger · ticket · inventory · booking · idempotency · فروش بلیت · موجودی · دفتر مالی

- [068. How would you sell 100 tickets under 10,000 concurrent requests?](topics/05-system.md#068-how-would-you-sell-100-tickets-under-10000-concurrent-requests-) ★
- [520. Payment ledger — What invariant protects the ledger?](topics/05-system.md#520-payment-ledger--what-invariant-protects-the-ledger)
- [521. Payment ledger — How do you deduplicate a transfer?](topics/05-system.md#521-payment-ledger--how-do-you-deduplicate-a-transfer)
- [522. Payment ledger — How do you reverse a settled payment?](topics/05-system.md#522-payment-ledger--how-do-you-reverse-a-settled-payment)
- [523. Payment ledger — How do you detect settlement discrepancies?](topics/05-system.md#523-payment-ledger--how-do-you-detect-settlement-discrepancies)
- [524. Payment ledger — Should balance be derived or stored?](topics/05-system.md#524-payment-ledger--should-balance-be-derived-or-stored)

### URL shortener, feed and search (11)

**Keywords** URL shortener · feed · fanout · autocomplete · search · Base62 · کوتاه کننده لینک · فید · پیشنهاد جستجو

- [069. How would you design a URL shortener at scale?](topics/05-system.md#069-how-would-you-design-a-url-shortener-at-scale-) ★
- [525. Feed design — What is fan-out on write?](topics/05-system.md#525-feed-design--what-is-fan-out-on-write)
- [526. Feed design — What is fan-out on read?](topics/05-system.md#526-feed-design--what-is-fan-out-on-read)
- [527. Feed design — How do you handle celebrities?](topics/05-system.md#527-feed-design--how-do-you-handle-celebrities)
- [528. Feed design — How do you avoid duplicate feed entries?](topics/05-system.md#528-feed-design--how-do-you-avoid-duplicate-feed-entries)
- [529. Feed design — How do privacy changes propagate?](topics/05-system.md#529-feed-design--how-do-privacy-changes-propagate)
- [530. Autocomplete service — Where do you normalize input?](topics/05-system.md#530-autocomplete-service--where-do-you-normalize-input)
- [531. Autocomplete service — Trie or database prefix lookup?](topics/05-system.md#531-autocomplete-service--trie-or-database-prefix-lookup)
- [532. Autocomplete service — How do you rank suggestions?](topics/05-system.md#532-autocomplete-service--how-do-you-rank-suggestions)
- [533. Autocomplete service — How do you refresh the index safely?](topics/05-system.md#533-autocomplete-service--how-do-you-refresh-the-index-safely)
- [534. Autocomplete service — How do you prevent old responses overwriting new ones?](topics/05-system.md#534-autocomplete-service--how-do-you-prevent-old-responses-overwriting-new-ones)

### Chat, notifications and geolocation (7)

**Keywords** chat · notification · push · WebSocket · geolocation · چت · نوتیفیکیشن · اعلان · مکان یابی

- [074. How would you design an email, SMS and push notification service?](topics/05-system.md#074-how-would-you-design-an-email-sms-and-push-notification-service)
- [075. How would you design chat for 100,000 concurrent connections?](topics/05-system.md#075-how-would-you-design-chat-for-100000-concurrent-connections)
- [545. Geo search — How do you index nearby drivers?](topics/05-system.md#545-geo-search--how-do-you-index-nearby-drivers)
- [546. Geo search — Why search adjacent cells?](topics/05-system.md#546-geo-search--why-search-adjacent-cells)
- [547. Geo search — How do you filter approximate results?](topics/05-system.md#547-geo-search--how-do-you-filter-approximate-results)
- [548. Geo search — What about stale positions?](topics/05-system.md#548-geo-search--what-about-stale-positions)
- [549. Geo search — How do you avoid assigning one driver twice?](topics/05-system.md#549-geo-search--how-do-you-avoid-assigning-one-driver-twice)

### Storage and job scheduling (10)

**Keywords** object storage · CDN · thumbnail · job scheduler · distributed jobs · ذخیره فایل · زمان بندی

- [535. Object storage — Where should metadata live?](topics/05-system.md#535-object-storage--where-should-metadata-live)
- [536. Object storage — How much raw storage per day?](topics/05-system.md#536-object-storage--how-much-raw-storage-per-day)
- [537. Object storage — How do you generate thumbnails?](topics/05-system.md#537-object-storage--how-do-you-generate-thumbnails)
- [538. Object storage — How do you remove orphaned uploads?](topics/05-system.md#538-object-storage--how-do-you-remove-orphaned-uploads)
- [539. Object storage — How do you update a CDN asset?](topics/05-system.md#539-object-storage--how-do-you-update-a-cdn-asset)
- [540. Job scheduler — How do you store recurrence?](topics/05-system.md#540-job-scheduler--how-do-you-store-recurrence)
- [541. Job scheduler — How do workers claim jobs?](topics/05-system.md#541-job-scheduler--how-do-workers-claim-jobs)
- [542. Job scheduler — How do you avoid duplicate scheduled reports?](topics/05-system.md#542-job-scheduler--how-do-you-avoid-duplicate-scheduled-reports)
- [543. Job scheduler — How do you handle missed runs?](topics/05-system.md#543-job-scheduler--how-do-you-handle-missed-runs)
- [544. Job scheduler — How do you ensure tenant fairness?](topics/05-system.md#544-job-scheduler--how-do-you-ensure-tenant-fairness)

### Rate limiting and resilience (12)

**Keywords** rate limiter · token bucket · consistent hashing · circuit breaker · bulkhead · backpressure · rate limit · محدودیت نرخ · کش توزیع شده

- [070. How would you build a distributed rate limiter?](topics/05-system.md#070-how-would-you-build-a-distributed-rate-limiter-) ★
- [076. How do you prevent cascading failures from a slow dependency?](topics/05-system.md#076-how-do-you-prevent-cascading-failures-from-a-slow-dependency) ★
- [550. Distributed cache topology — Why avoid modulo hashing on resize?](topics/05-system.md#550-distributed-cache-topology--why-avoid-modulo-hashing-on-resize)
- [551. Distributed cache topology — How does consistent hashing reduce movement?](topics/05-system.md#551-distributed-cache-topology--how-does-consistent-hashing-reduce-movement)
- [552. Distributed cache topology — What do virtual nodes improve?](topics/05-system.md#552-distributed-cache-topology--what-do-virtual-nodes-improve)
- [553. Distributed cache topology — Can consistent hashing solve a single hot key?](topics/05-system.md#553-distributed-cache-topology--can-consistent-hashing-solve-a-single-hot-key)
- [554. Distributed cache topology — How do you handle cold start?](topics/05-system.md#554-distributed-cache-topology--how-do-you-handle-cold-start)
- [560. Dependency budgets — How do serial dependencies affect availability?](topics/05-system.md#560-dependency-budgets--how-do-serial-dependencies-affect-availability)
- [561. Dependency budgets — What if both share the same zone?](topics/05-system.md#561-dependency-budgets--what-if-both-share-the-same-zone)
- [562. Dependency budgets — When can a dependency become optional?](topics/05-system.md#562-dependency-budgets--when-can-a-dependency-become-optional)
- [563. Dependency budgets — How do you isolate a slow provider?](topics/05-system.md#563-dependency-budgets--how-do-you-isolate-a-slow-provider)
- [564. Dependency budgets — What is load shedding?](topics/05-system.md#564-dependency-budgets--what-is-load-shedding)

### Observability (5)

**Keywords** observability · monitoring · trace · metrics · alert · logging · پایش · مانیتورینگ · ردیابی

- [565. Observability design — Which dimensions isolate the fault?](topics/05-system.md#565-observability-design--which-dimensions-isolate-the-fault)
- [566. Observability design — Why avoid user IDs in metric labels?](topics/05-system.md#566-observability-design--why-avoid-user-ids-in-metric-labels)
- [567. Observability design — What should a trace show?](topics/05-system.md#567-observability-design--what-should-a-trace-show)
- [568. Observability design — How do you capture rare slow requests?](topics/05-system.md#568-observability-design--how-do-you-capture-rare-slow-requests)
- [569. Observability design — When should an alert page a human?](topics/05-system.md#569-observability-design--when-should-an-alert-page-a-human)

## NestJS

### Dependency injection, modules and scopes (29)

**Keywords** DI · dependency injection · provider · token · Injectable · useFactory · useValue · useClass · useExisting · ModuleRef · scope · تزریق وابستگی · ماژول

- [078. How does dependency injection work in NestJS?](topics/06-nest.md#078-how-does-dependency-injection-work-in-nestjs-) ★
- [082. How do singleton, request and transient provider scopes differ?](topics/06-nest.md#082-how-do-singleton-request-and-transient-provider-scopes-differ) ★
- [083. When do you use useValue, useClass, useFactory and useExisting?](topics/06-nest.md#083-when-do-you-use-usevalue-useclass-usefactory-and-useexisting) ★
- [084. How do you debug a NestJS dependency resolution error?](topics/06-nest.md#084-how-do-you-debug-a-nestjs-dependency-resolution-error) ★
- [575. Nest modules — What belongs in imports?](topics/06-nest.md#575-nest-modules--what-belongs-in-imports)
- [576. Nest modules — What belongs in providers?](topics/06-nest.md#576-nest-modules--what-belongs-in-providers)
- [577. Nest modules — What belongs in controllers?](topics/06-nest.md#577-nest-modules--what-belongs-in-controllers)
- [578. Nest modules — What does exports expose?](topics/06-nest.md#578-nest-modules--what-does-exports-expose)
- [579. Nest modules — Why avoid duplicate service registration?](topics/06-nest.md#579-nest-modules--why-avoid-duplicate-service-registration)
- [580. Dependency injection tokens — What does Injectable declare?](topics/06-nest.md#580-dependency-injection-tokens--what-does-injectable-declare)
- [581. Dependency injection tokens — Why does an interface fail as a token?](topics/06-nest.md#581-dependency-injection-tokens--why-does-an-interface-fail-as-a-token)
- [582. Dependency injection tokens — Can an abstract class be a token?](topics/06-nest.md#582-dependency-injection-tokens--can-an-abstract-class-be-a-token)
- [583. Dependency injection tokens — Why import one shared Symbol?](topics/06-nest.md#583-dependency-injection-tokens--why-import-one-shared-symbol)
- [584. Dependency injection tokens — When should a dependency be Optional?](topics/06-nest.md#584-dependency-injection-tokens--when-should-a-dependency-be-optional)
- [585. Async providers — Can useFactory return a promise?](topics/06-nest.md#585-async-providers--can-usefactory-return-a-promise)
- [586. Async providers — How does inject order matter?](topics/06-nest.md#586-async-providers--how-does-inject-order-matter)
- [587. Async providers — Where should credentials come from?](topics/06-nest.md#587-async-providers--where-should-credentials-come-from)
- [588. Async providers — What if initialization fails?](topics/06-nest.md#588-async-providers--what-if-initialization-fails)
- [589. Async providers — Who closes a shared client?](topics/06-nest.md#589-async-providers--who-closes-a-shared-client)
- [590. Dynamic modules — What does a DynamicModule return?](topics/06-nest.md#590-dynamic-modules--what-does-a-dynamicmodule-return)
- [591. Dynamic modules — When is register useful?](topics/06-nest.md#591-dynamic-modules--when-is-register-useful)
- [592. Dynamic modules — What is the forRoot convention?](topics/06-nest.md#592-dynamic-modules--what-is-the-forroot-convention)
- [593. Dynamic modules — What is forFeature used for?](topics/06-nest.md#593-dynamic-modules--what-is-forfeature-used-for)
- [594. Dynamic modules — Why prefer registerAsync for external config?](topics/06-nest.md#594-dynamic-modules--why-prefer-registerasync-for-external-config)
- [595. ModuleRef — When is ModuleRef.get suitable?](topics/06-nest.md#595-moduleref--when-is-modulerefget-suitable)
- [596. ModuleRef — How does resolve differ?](topics/06-nest.md#596-moduleref--how-does-resolve-differ)
- [597. ModuleRef — How do two resolutions share a request context?](topics/06-nest.md#597-moduleref--how-do-two-resolutions-share-a-request-context)
- [598. ModuleRef — What does strict false change?](topics/06-nest.md#598-moduleref--what-does-strict-false-change)
- [599. ModuleRef — Why prefer constructor injection by default?](topics/06-nest.md#599-moduleref--why-prefer-constructor-injection-by-default)

### Request lifecycle and middleware (8)

**Keywords** request lifecycle · execution order · middleware · guard · interceptor · pipe · filter · ترتیب اجرا · ترتیب گارد · میان افزار

- [079. What is the NestJS execution order for middleware, guards, interceptors, pipes and filters?](topics/06-nest.md#079-what-is-the-nestjs-execution-order-for-middleware-guards-interceptors-pipes-and-filters-) ★
- [080. How does NestJS order global, controller and route-level handlers?](topics/06-nest.md#080-how-does-nestjs-order-global-controller-and-route-level-handlers-) ★
- [081. When should you use middleware, a guard, a pipe or an interceptor?](topics/06-nest.md#081-when-should-you-use-middleware-a-guard-a-pipe-or-an-interceptor) ★
- [600. Request lifecycle — Does the guard see transformed DTO values?](topics/06-nest.md#600-request-lifecycle--does-the-guard-see-transformed-dto-values) ★
- [601. Request lifecycle — Will an interceptor see a rejected guard?](topics/06-nest.md#601-request-lifecycle--will-an-interceptor-see-a-rejected-guard)
- [602. Request lifecycle — Can an interceptor catch a pipe error?](topics/06-nest.md#602-request-lifecycle--can-an-interceptor-catch-a-pipe-error)
- [603. Request lifecycle — What happens if middleware never calls next?](topics/06-nest.md#603-request-lifecycle--what-happens-if-middleware-never-calls-next)
- [604. Request lifecycle — What does a guard returning false cause?](topics/06-nest.md#604-request-lifecycle--what-does-a-guard-returning-false-cause)

### Guards and authorization (10)

**Keywords** guard · authorization · ExecutionContext · Reflector · APP_GUARD · Passport · roles · گارد · احراز هویت · نقش

- [605. Route metadata — How do you declare a custom roles decorator?](topics/06-nest.md#605-route-metadata--how-do-you-declare-a-custom-roles-decorator)
- [606. Route metadata — What does getHandler return?](topics/06-nest.md#606-route-metadata--what-does-gethandler-return)
- [607. Route metadata — What does getClass return?](topics/06-nest.md#607-route-metadata--what-does-getclass-return)
- [608. Route metadata — When should getAllAndOverride be used?](topics/06-nest.md#608-route-metadata--when-should-getallandoverride-be-used)
- [609. Route metadata — When does getAllAndMerge fit?](topics/06-nest.md#609-route-metadata--when-does-getallandmerge-fit)
- [610. Global authorization — How do you inject dependencies into a global guard?](topics/06-nest.md#610-global-authorization--how-do-you-inject-dependencies-into-a-global-guard)
- [611. Global authorization — Why mark public endpoints explicitly?](topics/06-nest.md#611-global-authorization--why-mark-public-endpoints-explicitly)
- [612. Global authorization — What is ExecutionContext?](topics/06-nest.md#612-global-authorization--what-is-executioncontext)
- [613. Global authorization — Where does Passport put the validated principal?](topics/06-nest.md#613-global-authorization--where-does-passport-put-the-validated-principal)
- [614. Global authorization — Where do you check resource ownership?](topics/06-nest.md#614-global-authorization--where-do-you-check-resource-ownership)

### Pipes and DTO validation (11)

**Keywords** pipe · ValidationPipe · DTO · PartialType · ParseIntPipe · whitelist · class validator · پایپ · اعتبارسنجی

- [085. How does ValidationPipe work with DTOs?](topics/06-nest.md#085-how-does-validationpipe-work-with-dtos) ★
- [615. Validation pipes — Why use DTO classes?](topics/06-nest.md#615-validation-pipes--why-use-dto-classes)
- [616. Validation pipes — How do you validate nested arrays?](topics/06-nest.md#616-validation-pipes--how-do-you-validate-nested-arrays)
- [617. Validation pipes — How do you parse integer path parameters?](topics/06-nest.md#617-validation-pipes--how-do-you-parse-integer-path-parameters)
- [618. Validation pipes — How do you handle a missing pagination limit?](topics/06-nest.md#618-validation-pipes--how-do-you-handle-a-missing-pagination-limit)
- [619. Validation pipes — Does IsOptional reject null?](topics/06-nest.md#619-validation-pipes--does-isoptional-reject-null)
- [620. DTO mapping — When is PartialType useful?](topics/06-nest.md#620-dto-mapping--when-is-partialtype-useful)
- [621. DTO mapping — How does PickType reduce risk?](topics/06-nest.md#621-dto-mapping--how-does-picktype-reduce-risk)
- [622. DTO mapping — What does OmitType remove?](topics/06-nest.md#622-dto-mapping--what-does-omittype-remove)
- [623. DTO mapping — Why avoid returning database entities directly?](topics/06-nest.md#623-dto-mapping--why-avoid-returning-database-entities-directly)
- [624. DTO mapping — How does ClassSerializerInterceptor help?](topics/06-nest.md#624-dto-mapping--how-does-classserializerinterceptor-help)

### Interceptors and exception filters (10)

**Keywords** interceptor · exception filter · catchError · Observable · RxJS · HttpException · اینترسپتور · فیلتر خطا

- [625. Interceptors — What does next.handle return?](topics/06-nest.md#625-interceptors--what-does-nexthandle-return)
- [626. Interceptors — What if handle is never called?](topics/06-nest.md#626-interceptors--what-if-handle-is-never-called)
- [627. Interceptors — Why use map instead of tap?](topics/06-nest.md#627-interceptors--why-use-map-instead-of-tap)
- [628. Interceptors — Why use finalize for timing?](topics/06-nest.md#628-interceptors--why-use-finalize-for-timing)
- [629. Interceptors — Does a timeout operator cancel database work?](topics/06-nest.md#629-interceptors--does-a-timeout-operator-cancel-database-work)
- [630. Exception filters — What does Catch select?](topics/06-nest.md#630-exception-filters--what-does-catch-select)
- [631. Exception filters — How does ArgumentsHost expose HTTP data?](topics/06-nest.md#631-exception-filters--how-does-argumentshost-expose-http-data)
- [632. Exception filters — How do you keep filters adapter independent?](topics/06-nest.md#632-exception-filters--how-do-you-keep-filters-adapter-independent)
- [633. Exception filters — What status does an unknown exception produce?](topics/06-nest.md#633-exception-filters--what-status-does-an-unknown-exception-produce)
- [634. Exception filters — Should domain rules throw HttpException directly?](topics/06-nest.md#634-exception-filters--should-domain-rules-throw-httpexception-directly)

### Controllers and lifecycle hooks (11)

**Keywords** controller · route · passthrough · StreamableFile · onModuleInit · onApplicationBootstrap · shutdown · hooks · کنترلر · چرخه عمر

- [087. How do you shut down a NestJS service gracefully?](topics/06-nest.md#087-how-do-you-shut-down-a-nestjs-service-gracefully)
- [635. Controllers — How do route prefixes combine?](topics/06-nest.md#635-controllers--how-do-route-prefixes-combine)
- [636. Controllers — What is the default POST success status?](topics/06-nest.md#636-controllers--what-is-the-default-post-success-status)
- [637. Controllers — What changes with plain Res injection?](topics/06-nest.md#637-controllers--what-changes-with-plain-res-injection)
- [638. Controllers — Why use passthrough on Res?](topics/06-nest.md#638-controllers--why-use-passthrough-on-res)
- [639. Controllers — Why return StreamableFile?](topics/06-nest.md#639-controllers--why-return-streamablefile)
- [640. Bootstrap hooks — When does onModuleInit run?](topics/06-nest.md#640-bootstrap-hooks--when-does-onmoduleinit-run)
- [641. Bootstrap hooks — When does onApplicationBootstrap run?](topics/06-nest.md#641-bootstrap-hooks--when-does-onapplicationbootstrap-run)
- [642. Bootstrap hooks — Can async hooks delay startup?](topics/06-nest.md#642-bootstrap-hooks--can-async-hooks-delay-startup)
- [643. Bootstrap hooks — Do request-scoped providers receive app lifecycle hooks?](topics/06-nest.md#643-bootstrap-hooks--do-request-scoped-providers-receive-app-lifecycle-hooks)
- [644. Bootstrap hooks — What is the shutdown hook order?](topics/06-nest.md#644-bootstrap-hooks--what-is-the-shutdown-hook-order)

### NestJS with TypeORM (5)

**Keywords** TypeORM · InjectRepository · forFeature · DataSource · repository · تایپ اورم

- [645. Nest and TypeORM — Where is an entity repository registered?](topics/06-nest.md#645-nest-and-typeorm--where-is-an-entity-repository-registered)
- [646. Nest and TypeORM — How do you inject a named repository?](topics/06-nest.md#646-nest-and-typeorm--how-do-you-inject-a-named-repository)
- [647. Nest and TypeORM — How do you mock the repository?](topics/06-nest.md#647-nest-and-typeorm--how-do-you-mock-the-repository)
- [648. Nest and TypeORM — What does autoLoadEntities include?](topics/06-nest.md#648-nest-and-typeorm--what-does-autoloadentities-include)
- [649. Nest and TypeORM — Why separate CLI and Nest bootstrap concerns?](topics/06-nest.md#649-nest-and-typeorm--why-separate-cli-and-nest-bootstrap-concerns)

### Microservices and WebSocket gateways (11)

**Keywords** microservices · MessagePattern · EventPattern · ClientProxy · SubscribeMessage · WebSocketGateway · سوکت · میکروسرویس

- [086. How do send and emit differ in NestJS microservices?](topics/06-nest.md#086-how-do-send-and-emit-differ-in-nestjs-microservices) ★
- [650. Nest messaging — Where should MessagePattern live?](topics/06-nest.md#650-nest-messaging--where-should-messagepattern-live)
- [651. Nest messaging — How do you return an RPC error?](topics/06-nest.md#651-nest-messaging--how-do-you-return-an-rpc-error)
- [652. Nest messaging — How do you await one ClientProxy response?](topics/06-nest.md#652-nest-messaging--how-do-you-await-one-clientproxy-response)
- [653. Nest messaging — Do hybrid services inherit global pipes automatically?](topics/06-nest.md#653-nest-messaging--do-hybrid-services-inherit-global-pipes-automatically)
- [654. Nest messaging — What does a transport adapter abstract?](topics/06-nest.md#654-nest-messaging--what-does-a-transport-adapter-abstract)
- [655. Nest WebSocket gateways — How is a gateway discovered?](topics/06-nest.md#655-nest-websocket-gateways--how-is-a-gateway-discovered)
- [656. Nest WebSocket gateways — How do you subscribe to an event?](topics/06-nest.md#656-nest-websocket-gateways--how-do-you-subscribe-to-an-event)
- [657. Nest WebSocket gateways — Where do you inspect the client?](topics/06-nest.md#657-nest-websocket-gateways--where-do-you-inspect-the-client)
- [658. Nest WebSocket gateways — Why authorize each room join?](topics/06-nest.md#658-nest-websocket-gateways--why-authorize-each-room-join)
- [659. Nest WebSocket gateways — What should handleDisconnect release?](topics/06-nest.md#659-nest-websocket-gateways--what-should-handledisconnect-release)

### Queues and scheduled jobs (5)

**Keywords** queue · worker · Cron · background job · event emitter · صف · تسک زمان بندی

- [660. Nest background work — When is an in-process event sufficient?](topics/06-nest.md#660-nest-background-work--when-is-an-in-process-event-sufficient)
- [661. Nest background work — Why use a durable job queue?](topics/06-nest.md#661-nest-background-work--why-use-a-durable-job-queue)
- [662. Nest background work — What should the job payload contain?](topics/06-nest.md#662-nest-background-work--what-should-the-job-payload-contain)
- [663. Nest background work — Why can Cron run multiple times?](topics/06-nest.md#663-nest-background-work--why-can-cron-run-multiple-times)
- [664. Nest background work — How do you test a worker without Redis?](topics/06-nest.md#664-nest-background-work--how-do-you-test-a-worker-without-redis)

## JavaScript and TypeScript

### JavaScript scope and closures (8)

**Keywords** scope · closure · this · var · let · const · hoisting · TDZ · کلوژر · اسکوپ

- [093. How can a closure retain memory?](topics/07-javascript.md#093-how-can-a-closure-retain-memory) ★
- [094. How does this differ in arrow functions and regular functions?](topics/07-javascript.md#094-how-does-this-differ-in-arrow-functions-and-regular-functions)
- [665. JavaScript scope — Why does var often print the final counter?](topics/07-javascript.md#665-javascript-scope--why-does-var-often-print-the-final-counter)
- [666. JavaScript scope — How does let change a loop capture?](topics/07-javascript.md#666-javascript-scope--how-does-let-change-a-loop-capture)
- [667. JavaScript scope — What is the temporal dead zone?](topics/07-javascript.md#667-javascript-scope--what-is-the-temporal-dead-zone)
- [668. JavaScript scope — Can const objects change?](topics/07-javascript.md#668-javascript-scope--can-const-objects-change)
- [669. JavaScript scope — What is lexical shadowing?](topics/07-javascript.md#669-javascript-scope--what-is-lexical-shadowing)
- [670. JavaScript scope — What is hoisted for var?](topics/07-javascript.md#670-javascript-scope--what-is-hoisted-for-var)

### Equality, objects and prototypes (16)

**Keywords** prototype · Object.is · strict equality · shallow copy · deep copy · structuredClone · descriptor · کپی · پروتوتایپ

- [095. How do shallow and deep copies differ?](topics/07-javascript.md#095-how-do-shallow-and-deep-copies-differ)
- [671. Equality and coercion — Why prefer strict equality?](topics/07-javascript.md#671-equality-and-coercion--why-prefer-strict-equality)
- [672. Equality and coercion — When does nullish coalescing beat logical OR?](topics/07-javascript.md#672-equality-and-coercion--when-does-nullish-coalescing-beat-logical-or)
- [673. Equality and coercion — What does optional chaining guard?](topics/07-javascript.md#673-equality-and-coercion--what-does-optional-chaining-guard)
- [674. Equality and coercion — Why use Number.isNaN?](topics/07-javascript.md#674-equality-and-coercion--why-use-numberisnan)
- [675. Equality and coercion — How does Object.is differ from strict equality?](topics/07-javascript.md#675-equality-and-coercion--how-does-objectis-differ-from-strict-equality)
- [676. Prototypes — How is a missing property resolved?](topics/07-javascript.md#676-prototypes--how-is-a-missing-property-resolved)
- [677. Prototypes — What does Object.hasOwn check?](topics/07-javascript.md#677-prototypes--what-does-objecthasown-check)
- [678. Prototypes — How does the in operator differ?](topics/07-javascript.md#678-prototypes--how-does-the-in-operator-differ)
- [679. Prototypes — Where do class instance methods live?](topics/07-javascript.md#679-prototypes--where-do-class-instance-methods-live)
- [680. Prototypes — What does Object.create(null) provide?](topics/07-javascript.md#680-prototypes--what-does-objectcreatenull-provide)
- [681. Property descriptors — What does enumerable control?](topics/07-javascript.md#681-property-descriptors--what-does-enumerable-control)
- [682. Property descriptors — What does writable control?](topics/07-javascript.md#682-property-descriptors--what-does-writable-control)
- [683. Property descriptors — What does configurable control?](topics/07-javascript.md#683-property-descriptors--what-does-configurable-control)
- [684. Property descriptors — How does seal differ from freeze?](topics/07-javascript.md#684-property-descriptors--how-does-seal-differ-from-freeze)
- [685. Property descriptors — Is Object.freeze recursive?](topics/07-javascript.md#685-property-descriptors--is-objectfreeze-recursive)

### Proxy and collections (10)

**Keywords** Proxy · Reflect · trap · Map · Set · WeakMap · WeakSet · پروکسی · پراکسی · مپ

- [088. How do JavaScript Proxy and Reflect work?](topics/07-javascript.md#088-how-do-javascript-proxy-and-reflect-work-) ★
- [686. Proxy traps — What does the get trap receive?](topics/07-javascript.md#686-proxy-traps--what-does-the-get-trap-receive)
- [687. Proxy traps — Why forward receiver through Reflect.get?](topics/07-javascript.md#687-proxy-traps--why-forward-receiver-through-reflectget)
- [688. Proxy traps — What does ownKeys intercept?](topics/07-javascript.md#688-proxy-traps--what-does-ownkeys-intercept)
- [689. Proxy traps — How do you disable a temporary proxy?](topics/07-javascript.md#689-proxy-traps--how-do-you-disable-a-temporary-proxy)
- [690. Collections — Map or plain object?](topics/07-javascript.md#690-collections--map-or-plain-object)
- [691. Collections — How does Set deduplicate objects?](topics/07-javascript.md#691-collections--how-does-set-deduplicate-objects)
- [692. Collections — Why use WeakMap for metadata?](topics/07-javascript.md#692-collections--why-use-weakmap-for-metadata)
- [693. Collections — Why is WeakMap not enumerable?](topics/07-javascript.md#693-collections--why-is-weakmap-not-enumerable)
- [694. Collections — Can WeakMap replace an LRU cache?](topics/07-javascript.md#694-collections--can-weakmap-replace-an-lru-cache)

### Array methods and functions (10)

**Keywords** array · map · filter · reduce · find · debounce · throttle · memoization · currying · آرایه · توابع

- [695. Array methods — map or forEach?](topics/07-javascript.md#695-array-methods--map-or-foreach)
- [696. Array methods — find or filter?](topics/07-javascript.md#696-array-methods--find-or-filter)
- [697. Array methods — Why pass a reduce initial value?](topics/07-javascript.md#697-array-methods--why-pass-a-reduce-initial-value)
- [698. Array methods — slice or splice?](topics/07-javascript.md#698-array-methods--slice-or-splice)
- [699. Array methods — Why can map with parseInt fail?](topics/07-javascript.md#699-array-methods--why-can-map-with-parseint-fail)
- [749. Functional utilities — Debounce or throttle?](topics/07-javascript.md#749-functional-utilities--debounce-or-throttle)
- [750. Functional utilities — When does memoization work?](topics/07-javascript.md#750-functional-utilities--when-does-memoization-work)
- [751. Functional utilities — What is currying?](topics/07-javascript.md#751-functional-utilities--what-is-currying)
- [752. Functional utilities — Why prefer a pure transformation?](topics/07-javascript.md#752-functional-utilities--why-prefer-a-pure-transformation)
- [753. Functional utilities — How do you avoid stale closure state?](topics/07-javascript.md#753-functional-utilities--how-do-you-avoid-stale-closure-state)

### Promises, async and event loop (23)

**Keywords** Promise · async · await · event loop · nextTick · setImmediate · microtask · concurrency · AbortSignal · async iterator · پرامیس · ایونت لوپ · همزمانی

- [091. In what order do synchronous code, promises and timers run?](topics/07-javascript.md#091-in-what-order-do-synchronous-code-promises-and-timers-run) ★
- [092. How do Promise.all, allSettled, race and any differ?](topics/07-javascript.md#092-how-do-promiseall-allsettled-race-and-any-differ) ★
- [098. Why does forEach fail to wait for async callbacks?](topics/07-javascript.md#098-why-does-foreach-fail-to-wait-for-async-callbacks) ★
- [700. Promise chaining — Why return a promise inside then?](topics/07-javascript.md#700-promise-chaining--why-return-a-promise-inside-then)
- [701. Promise chaining — What happens when catch returns a value?](topics/07-javascript.md#701-promise-chaining--what-happens-when-catch-returns-a-value)
- [702. Promise chaining — Can finally change the outcome?](topics/07-javascript.md#702-promise-chaining--can-finally-change-the-outcome)
- [703. Promise chaining — When does the Promise executor run?](topics/07-javascript.md#703-promise-chaining--when-does-the-promise-executor-run)
- [704. Promise chaining — Does Promise.race cancel the loser?](topics/07-javascript.md#704-promise-chaining--does-promiserace-cancel-the-loser)
- [705. Node event loop — Why can a zero-delay timer be late?](topics/07-javascript.md#705-node-event-loop--why-can-a-zero-delay-timer-be-late)
- [706. Node event loop — When is setImmediate useful?](topics/07-javascript.md#706-node-event-loop--when-is-setimmediate-useful)
- [707. Node event loop — How can nextTick starve I/O?](topics/07-javascript.md#707-node-event-loop--how-can-nexttick-starve-io)
- [708. Node event loop — Does await pause the entire process?](topics/07-javascript.md#708-node-event-loop--does-await-pause-the-entire-process)
- [709. Node event loop — Why split CPU work into chunks?](topics/07-javascript.md#709-node-event-loop--why-split-cpu-work-into-chunks)
- [715. Async control — Why is Promise.all insufficient for throttling?](topics/07-javascript.md#715-async-control--why-is-promiseall-insufficient-for-throttling)
- [716. Async control — How do you implement bounded concurrency?](topics/07-javascript.md#716-async-control--how-do-you-implement-bounded-concurrency) ★
- [717. Async control — How do you preserve output order?](topics/07-javascript.md#717-async-control--how-do-you-preserve-output-order)
- [718. Async control — How does AbortSignal propagate cancellation?](topics/07-javascript.md#718-async-control--how-does-abortsignal-propagate-cancellation)
- [719. Async control — How do you avoid unhandled rejections?](topics/07-javascript.md#719-async-control--how-do-you-avoid-unhandled-rejections)
- [720. Generators — What does yield do?](topics/07-javascript.md#720-generators--what-does-yield-do)
- [721. Generators — What is the iterator protocol?](topics/07-javascript.md#721-generators--what-is-the-iterator-protocol)
- [722. Generators — What makes an object iterable?](topics/07-javascript.md#722-generators--what-makes-an-object-iterable)
- [723. Generators — When is an async generator useful?](topics/07-javascript.md#723-generators--when-is-an-async-generator-useful)
- [724. Generators — How do you consume an async iterable?](topics/07-javascript.md#724-generators--how-do-you-consume-an-async-iterable)

### Memory management (6)

**Keywords** memory leak · GC · garbage collection · heap snapshot · retaining path · RSS · نشت حافظه · مموری لیک · گاربج کالکشن

- [089. How do you detect and prevent memory leaks in Node.js?](topics/07-javascript.md#089-how-do-you-detect-and-prevent-memory-leaks-in-nodejs-) ★
- [710. Memory management — What makes an object collectible?](topics/07-javascript.md#710-memory-management--what-makes-an-object-collectible) ★
- [711. Memory management — Do circular references always leak?](topics/07-javascript.md#711-memory-management--do-circular-references-always-leak)
- [712. Memory management — Why does removing an anonymous listener fail?](topics/07-javascript.md#712-memory-management--why-does-removing-an-anonymous-listener-fail)
- [713. Memory management — What is a retaining path?](topics/07-javascript.md#713-memory-management--what-is-a-retaining-path)
- [714. Memory management — How can buffers grow outside the heap?](topics/07-javascript.md#714-memory-management--how-can-buffers-grow-outside-the-heap)

### TypeScript generics and type narrowing (10)

**Keywords** TypeScript · generic · keyof · type guard · unknown · any · never · discriminated union · جنریک · تایپ اسکریپت

- [090. How do TypeScript generics preserve type information?](topics/07-javascript.md#090-how-do-typescript-generics-preserve-type-information-) ★
- [096. How do unknown, any and never differ in TypeScript?](topics/07-javascript.md#096-how-do-unknown-any-and-never-differ-in-typescript) ★
- [725. TypeScript generics — Why use two type parameters for map?](topics/07-javascript.md#725-typescript-generics--why-use-two-type-parameters-for-map)
- [726. TypeScript generics — What does keyof produce?](topics/07-javascript.md#726-typescript-generics--what-does-keyof-produce)
- [727. TypeScript generics — How does indexed access T[K] work?](topics/07-javascript.md#727-typescript-generics--how-does-indexed-access-tk-work)
- [728. TypeScript generics — When is a default type useful?](topics/07-javascript.md#728-typescript-generics--when-is-a-default-type-useful)
- [729. Type narrowing — What is a discriminated union?](topics/07-javascript.md#729-type-narrowing--what-is-a-discriminated-union)
- [730. Type narrowing — Why prefer unions over optional fields?](topics/07-javascript.md#730-type-narrowing--why-prefer-unions-over-optional-fields)
- [731. Type narrowing — What is a type predicate?](topics/07-javascript.md#731-type-narrowing--what-is-a-type-predicate)
- [732. Type narrowing — Why is a type assertion risky?](topics/07-javascript.md#732-type-narrowing--why-is-a-type-assertion-risky)

### Utility types and type safety (12)

**Keywords** TypeScript · utility types · Partial · Record · Pick · Omit · Readonly · strictNullChecks · satisfies · interface · تایپ · اینترفیس

- [097. When do you use interfaces, type aliases and utility types?](topics/07-javascript.md#097-when-do-you-use-interfaces-type-aliases-and-utility-types)
- [733. Type transformations — What does Readonly enforce?](topics/07-javascript.md#733-type-transformations--what-does-readonly-enforce)
- [734. Type transformations — What does Required change?](topics/07-javascript.md#734-type-transformations--what-does-required-change)
- [735. Type transformations — When is Record a good choice?](topics/07-javascript.md#735-type-transformations--when-is-record-a-good-choice)
- [736. Type transformations — How does a mapped type work?](topics/07-javascript.md#736-type-transformations--how-does-a-mapped-type-work)
- [737. Type transformations — What does conditional infer extract?](topics/07-javascript.md#737-type-transformations--what-does-conditional-infer-extract)
- [738. Type transformations — How does Awaited help?](topics/07-javascript.md#738-type-transformations--how-does-awaited-help)
- [739. Type safety — Why enable strictNullChecks?](topics/07-javascript.md#739-type-safety--why-enable-strictnullchecks)
- [740. Type safety — What does noUncheckedIndexedAccess add?](topics/07-javascript.md#740-type-safety--what-does-nouncheckedindexedaccess-add)
- [741. Type safety — What does as const preserve?](topics/07-javascript.md#741-type-safety--what-does-as-const-preserve)
- [742. Type safety — How does satisfies differ from an annotation?](topics/07-javascript.md#742-type-safety--how-does-satisfies-differ-from-an-annotation)
- [743. Type safety — Can TypeScript validate incoming JSON alone?](topics/07-javascript.md#743-type-safety--can-typescript-validate-incoming-json-alone)

### Modules and builds (5)

**Keywords** CommonJS · ESM · import · export · module · tsconfig · path alias · ماژول

- [744. Modules and builds — CommonJS or ESM?](topics/07-javascript.md#744-modules-and-builds--commonjs-or-esm)
- [745. Modules and builds — What does import type remove?](topics/07-javascript.md#745-modules-and-builds--what-does-import-type-remove)
- [746. Modules and builds — Why can path aliases fail at runtime?](topics/07-javascript.md#746-modules-and-builds--why-can-path-aliases-fail-at-runtime)
- [747. Modules and builds — Why avoid circular module imports?](topics/07-javascript.md#747-modules-and-builds--why-avoid-circular-module-imports)
- [748. Modules and builds — What is a declaration file?](topics/07-javascript.md#748-modules-and-builds--what-is-a-declaration-file)

## Application Architecture

### DDD strategic design (12)

**Keywords** DDD · domain driven design · bounded context · ubiquitous language · context map · anti corruption layer · دامنه محور · زبان مشترک

- [099. How would you apply domain-driven design to an online store?](topics/08-architecture.md#099-how-would-you-apply-domain-driven-design-to-an-online-store-) ★
- [754. Strategic DDD — What is a bounded context?](topics/08-architecture.md#754-strategic-ddd--what-is-a-bounded-context)
- [755. Strategic DDD — Why avoid a universal customer model?](topics/08-architecture.md#755-strategic-ddd--why-avoid-a-universal-customer-model)
- [756. Strategic DDD — What is ubiquitous language?](topics/08-architecture.md#756-strategic-ddd--what-is-ubiquitous-language)
- [757. Strategic DDD — How do you identify a core domain?](topics/08-architecture.md#757-strategic-ddd--how-do-you-identify-a-core-domain)
- [758. Strategic DDD — When should a generic subdomain be bought?](topics/08-architecture.md#758-strategic-ddd--when-should-a-generic-subdomain-be-bought)
- [759. Strategic DDD — Does each context require a microservice?](topics/08-architecture.md#759-strategic-ddd--does-each-context-require-a-microservice)
- [760. Context mapping — What does a context map document?](topics/08-architecture.md#760-context-mapping--what-does-a-context-map-document)
- [761. Context mapping — What is an anti-corruption layer?](topics/08-architecture.md#761-context-mapping--what-is-an-anti-corruption-layer)
- [762. Context mapping — When does a conformist relationship fit?](topics/08-architecture.md#762-context-mapping--when-does-a-conformist-relationship-fit)
- [763. Context mapping — Why limit a shared kernel?](topics/08-architecture.md#763-context-mapping--why-limit-a-shared-kernel)
- [764. Context mapping — What is a published language?](topics/08-architecture.md#764-context-mapping--what-is-a-published-language)

### Aggregates and domain behavior (16)

**Keywords** aggregate · entity · value object · domain service · domain event · invariant · اگریکیت · موجودیت · شی ارزش

- [103. How do entities, value objects and aggregate roots differ?](topics/08-architecture.md#103-how-do-entities-value-objects-and-aggregate-roots-differ) ★
- [765. Aggregate design — What defines an aggregate boundary?](topics/08-architecture.md#765-aggregate-design--what-defines-an-aggregate-boundary)
- [766. Aggregate design — Why modify children through the root?](topics/08-architecture.md#766-aggregate-design--why-modify-children-through-the-root)
- [767. Aggregate design — Why reference other aggregates by ID?](topics/08-architecture.md#767-aggregate-design--why-reference-other-aggregates-by-id)
- [768. Aggregate design — What is the cost of oversized aggregates?](topics/08-architecture.md#768-aggregate-design--what-is-the-cost-of-oversized-aggregates)
- [769. Aggregate design — Can a single use case touch several aggregates?](topics/08-architecture.md#769-aggregate-design--can-a-single-use-case-touch-several-aggregates)
- [770. Domain behavior — Domain service or application service?](topics/08-architecture.md#770-domain-behavior--domain-service-or-application-service)
- [771. Domain behavior — What is an anemic model?](topics/08-architecture.md#771-domain-behavior--what-is-an-anemic-model)
- [772. Domain behavior — When is a transaction script sufficient?](topics/08-architecture.md#772-domain-behavior--when-is-a-transaction-script-sufficient)
- [773. Domain behavior — How do you model money safely?](topics/08-architecture.md#773-domain-behavior--how-do-you-model-money-safely)
- [774. Domain behavior — How do you test a time-dependent rule?](topics/08-architecture.md#774-domain-behavior--how-do-you-test-a-time-dependent-rule)
- [775. Domain events — Domain event or integration event?](topics/08-architecture.md#775-domain-events--domain-event-or-integration-event)
- [776. Domain events — Who raises a domain event?](topics/08-architecture.md#776-domain-events--who-raises-a-domain-event)
- [777. Domain events — When is an integration event published?](topics/08-architecture.md#777-domain-events--when-is-an-integration-event-published)
- [778. Domain events — Why avoid sharing entities in events?](topics/08-architecture.md#778-domain-events--why-avoid-sharing-entities-in-events)
- [779. Domain events — Can internal event handlers be synchronous?](topics/08-architecture.md#779-domain-events--can-internal-event-handlers-be-synchronous)

### Layered, clean and hexagonal architecture (12)

**Keywords** layered architecture · layer architecture · clean architecture · hexagonal · ports and adapters · معماری لایه ای · معماری تمیز

- [102. How does a request flow through a layered architecture?](topics/08-architecture.md#102-how-does-a-request-flow-through-a-layered-architecture) ★
- [104. How do clean and hexagonal architectures isolate business logic?](topics/08-architecture.md#104-how-do-clean-and-hexagonal-architectures-isolate-business-logic) ★
- [780. Layered architecture — Where does transport validation belong?](topics/08-architecture.md#780-layered-architecture--where-does-transport-validation-belong)
- [781. Layered architecture — Where do you enforce cancellation eligibility?](topics/08-architecture.md#781-layered-architecture--where-do-you-enforce-cancellation-eligibility)
- [782. Layered architecture — Which layer owns transaction coordination?](topics/08-architecture.md#782-layered-architecture--which-layer-owns-transaction-coordination)
- [783. Layered architecture — Should a controller call a repository directly?](topics/08-architecture.md#783-layered-architecture--should-a-controller-call-a-repository-directly)
- [784. Layered architecture — Layer or tier?](topics/08-architecture.md#784-layered-architecture--layer-or-tier)
- [785. Hexagonal design — What is an inbound port?](topics/08-architecture.md#785-hexagonal-design--what-is-an-inbound-port)
- [786. Hexagonal design — What is an outbound port?](topics/08-architecture.md#786-hexagonal-design--what-is-an-outbound-port)
- [787. Hexagonal design — Who owns the port interface?](topics/08-architecture.md#787-hexagonal-design--who-owns-the-port-interface)
- [788. Hexagonal design — Where are provider errors translated?](topics/08-architecture.md#788-hexagonal-design--where-are-provider-errors-translated)
- [789. Hexagonal design — What makes the core independently testable?](topics/08-architecture.md#789-hexagonal-design--what-makes-the-core-independently-testable)

### Monolith and microservices (22)

**Keywords** modular monolith · microservice · distributed monolith · strangler · API composition · مونولیت · میکروسرویس

- [100. How do you choose between a modular monolith and microservices?](topics/08-architecture.md#100-how-do-you-choose-between-a-modular-monolith-and-microservices-) ★
- [106. How do you migrate away from a monolith incrementally?](topics/08-architecture.md#106-how-do-you-migrate-away-from-a-monolith-incrementally) ★
- [790. Modular monolith — How do you enforce data ownership?](topics/08-architecture.md#790-modular-monolith--how-do-you-enforce-data-ownership)
- [791. Modular monolith — How do modules communicate?](topics/08-architecture.md#791-modular-monolith--how-do-modules-communicate)
- [792. Modular monolith — What turns a monolith into a tangled codebase?](topics/08-architecture.md#792-modular-monolith--what-turns-a-monolith-into-a-tangled-codebase)
- [793. Modular monolith — How can a module be extracted later?](topics/08-architecture.md#793-modular-monolith--how-can-a-module-be-extracted-later)
- [794. Modular monolith — How do you measure modularity?](topics/08-architecture.md#794-modular-monolith--how-do-you-measure-modularity)
- [795. Microservice boundaries — What is a distributed monolith?](topics/08-architecture.md#795-microservice-boundaries--what-is-a-distributed-monolith) ★
- [796. Microservice boundaries — When should services merge?](topics/08-architecture.md#796-microservice-boundaries--when-should-services-merge)
- [797. Microservice boundaries — How small should a service be?](topics/08-architecture.md#797-microservice-boundaries--how-small-should-a-service-be)
- [798. Microservice boundaries — Why avoid a shared writable database?](topics/08-architecture.md#798-microservice-boundaries--why-avoid-a-shared-writable-database)
- [799. Microservice boundaries — Can services share one database server?](topics/08-architecture.md#799-microservice-boundaries--can-services-share-one-database-server)
- [800. Service communication — When should a call stay synchronous?](topics/08-architecture.md#800-service-communication--when-should-a-call-stay-synchronous)
- [801. Service communication — How do you avoid chatty RPC?](topics/08-architecture.md#801-service-communication--how-do-you-avoid-chatty-rpc)
- [802. Service communication — When does API composition work?](topics/08-architecture.md#802-service-communication--when-does-api-composition-work)
- [803. Service communication — When is a materialized view better?](topics/08-architecture.md#803-service-communication--when-is-a-materialized-view-better)
- [804. Service communication — How do you prevent circular service calls?](topics/08-architecture.md#804-service-communication--how-do-you-prevent-circular-service-calls)
- [820. Legacy modernization — How do characterization tests help?](topics/08-architecture.md#820-legacy-modernization--how-do-characterization-tests-help)
- [821. Legacy modernization — What is branch by abstraction?](topics/08-architecture.md#821-legacy-modernization--what-is-branch-by-abstraction)
- [822. Legacy modernization — When is shadow traffic safe?](topics/08-architecture.md#822-legacy-modernization--when-is-shadow-traffic-safe)
- [823. Legacy modernization — Why avoid naive dual writes?](topics/08-architecture.md#823-legacy-modernization--why-avoid-naive-dual-writes)
- [824. Legacy modernization — What enables rollback after cutover?](topics/08-architecture.md#824-legacy-modernization--what-enables-rollback-after-cutover)

### CQRS and projections (6)

**Keywords** CQRS · read model · write model · projection · materialized view · مدل خواندن · مدل نوشتن

- [105. When is CQRS worth the extra complexity?](topics/08-architecture.md#105-when-is-cqrs-worth-the-extra-complexity) ★
- [805. CQRS read models — What is a projection?](topics/08-architecture.md#805-cqrs-read-models--what-is-a-projection)
- [806. CQRS read models — How do you quantify staleness?](topics/08-architecture.md#806-cqrs-read-models--how-do-you-quantify-staleness)
- [807. CQRS read models — How do you avoid double counting?](topics/08-architecture.md#807-cqrs-read-models--how-do-you-avoid-double-counting)
- [808. CQRS read models — How does a client wait for its own write?](topics/08-architecture.md#808-cqrs-read-models--how-does-a-client-wait-for-its-own-write)
- [809. CQRS read models — What is the migration path for a new read model?](topics/08-architecture.md#809-cqrs-read-models--what-is-the-migration-path-for-a-new-read-model)

### Node.js workload placement (6)

**Keywords** Node.js · worker · background job · queue · CPU bound · I/O bound · معماری نود · پردازش پس زمینه

- [101. What architecture suits a high-traffic Node.js and NestJS application?](topics/08-architecture.md#101-what-architecture-suits-a-high-traffic-nodejs-and-nestjs-application-) ★
- [810. Node workload placement — Which operations stay on the event loop?](topics/08-architecture.md#810-node-workload-placement--which-operations-stay-on-the-event-loop)
- [811. Node workload placement — Which jobs belong in worker threads?](topics/08-architecture.md#811-node-workload-placement--which-jobs-belong-in-worker-threads)
- [812. Node workload placement — When do you isolate a separate process?](topics/08-architecture.md#812-node-workload-placement--when-do-you-isolate-a-separate-process)
- [813. Node workload placement — When do you need a broker?](topics/08-architecture.md#813-node-workload-placement--when-do-you-need-a-broker)
- [814. Node workload placement — How do you prevent background jobs starving requests?](topics/08-architecture.md#814-node-workload-placement--how-do-you-prevent-background-jobs-starving-requests)

### Multi-tenancy (5)

**Keywords** multi tenancy · tenant · isolation · noisy neighbor · چند مستاجری · جداسازی مشتری

- [815. Multi-tenancy — Shared tables or separate databases?](topics/08-architecture.md#815-multi-tenancy--shared-tables-or-separate-databases)
- [816. Multi-tenancy — Where does tenant identity originate?](topics/08-architecture.md#816-multi-tenancy--where-does-tenant-identity-originate)
- [817. Multi-tenancy — How do you avoid cross-tenant references?](topics/08-architecture.md#817-multi-tenancy--how-do-you-avoid-cross-tenant-references)
- [818. Multi-tenancy — What is a noisy neighbor?](topics/08-architecture.md#818-multi-tenancy--what-is-a-noisy-neighbor)
- [819. Multi-tenancy — How do you migrate one tenant?](topics/08-architecture.md#819-multi-tenancy--how-do-you-migrate-one-tenant)

### Architecture decisions and governance (21)

**Keywords** ADR · technical lead · tradeoff · service ownership · API evolution · circuit breaker · تیم لید · مدیر فنی · تصمیم معماری

- [107. How do you resolve an architecture disagreement as a technical lead?](topics/08-architecture.md#107-how-do-you-resolve-an-architecture-disagreement-as-a-technical-lead) ★
- [825. Architecture decisions — How do you compare build and buy?](topics/08-architecture.md#825-architecture-decisions--how-do-you-compare-build-and-buy)
- [826. Architecture decisions — What should a proof of concept validate?](topics/08-architecture.md#826-architecture-decisions--what-should-a-proof-of-concept-validate)
- [827. Architecture decisions — What is vendor lock-in?](topics/08-architecture.md#827-architecture-decisions--what-is-vendor-lock-in)
- [828. Architecture decisions — When should an ADR be revisited?](topics/08-architecture.md#828-architecture-decisions--when-should-an-adr-be-revisited)
- [829. Architecture decisions — How do you prioritize technical debt?](topics/08-architecture.md#829-architecture-decisions--how-do-you-prioritize-technical-debt)
- [830. Team ownership — What does service ownership include?](topics/08-architecture.md#830-team-ownership--what-does-service-ownership-include)
- [831. Team ownership — Why align teams with business capabilities?](topics/08-architecture.md#831-team-ownership--why-align-teams-with-business-capabilities)
- [832. Team ownership — What should a platform team provide?](topics/08-architecture.md#832-team-ownership--what-should-a-platform-team-provide)
- [833. Team ownership — How do you reduce single-person dependency?](topics/08-architecture.md#833-team-ownership--how-do-you-reduce-single-person-dependency)
- [834. Team ownership — How do you assess architecture after release?](topics/08-architecture.md#834-team-ownership--how-do-you-assess-architecture-after-release)
- [835. API evolution — What counts as a semantic breaking change?](topics/08-architecture.md#835-api-evolution--what-counts-as-a-semantic-breaking-change)
- [836. API evolution — Why can adding an enum member break clients?](topics/08-architecture.md#836-api-evolution--why-can-adding-an-enum-member-break-clients)
- [837. API evolution — How do consumer contracts help?](topics/08-architecture.md#837-api-evolution--how-do-consumer-contracts-help)
- [838. API evolution — Why use a deprecation window?](topics/08-architecture.md#838-api-evolution--why-use-a-deprecation-window)
- [839. API evolution — Where should version translation happen?](topics/08-architecture.md#839-api-evolution--where-should-version-translation-happen)
- [840. Reliability trade-offs — What is graceful degradation?](topics/08-architecture.md#840-reliability-trade-offs--what-is-graceful-degradation)
- [841. Reliability trade-offs — What is a bulkhead?](topics/08-architecture.md#841-reliability-trade-offs--what-is-a-bulkhead)
- [842. Reliability trade-offs — What is a circuit breaker's half-open state?](topics/08-architecture.md#842-reliability-trade-offs--what-is-a-circuit-breakers-half-open-state)
- [843. Reliability trade-offs — Why propagate deadlines?](topics/08-architecture.md#843-reliability-trade-offs--why-propagate-deadlines)
- [844. Reliability trade-offs — When is fallback incorrect?](topics/08-architecture.md#844-reliability-trade-offs--when-is-fallback-incorrect)

## DevOps and Kubernetes

### Kubernetes deployments and probes (15)

**Keywords** Kubernetes · k8s · Pod · Deployment · ReplicaSet · Service · readiness · liveness · startup probe · endpoint · کوبرنتیز · پاد · پروب

- [108. How do you deploy a NestJS application across multiple Kubernetes pods?](topics/09-devops.md#108-how-do-you-deploy-a-nestjs-application-across-multiple-kubernetes-pods-) ★
- [110. How do readiness, liveness and startup probes differ?](topics/09-devops.md#110-how-do-readiness-liveness-and-startup-probes-differ) ★
- [113. How do images, containers, pods, Deployments and StatefulSets relate?](topics/09-devops.md#113-how-do-images-containers-pods-deployments-and-statefulsets-relate) ★
- [845. Kubernetes deployment — What does the Deployment reconcile?](topics/09-devops.md#845-kubernetes-deployment--what-does-the-deployment-reconcile)
- [846. Kubernetes deployment — What triggers a rollout?](topics/09-devops.md#846-kubernetes-deployment--what-triggers-a-rollout)
- [847. Kubernetes deployment — How does maxSurge work?](topics/09-devops.md#847-kubernetes-deployment--how-does-maxsurge-work)
- [848. Kubernetes deployment — What does maxUnavailable zero mean?](topics/09-devops.md#848-kubernetes-deployment--what-does-maxunavailable-zero-mean)
- [849. Kubernetes deployment — Why can a rollout stall?](topics/09-devops.md#849-kubernetes-deployment--why-can-a-rollout-stall)
- [850. Kubernetes deployment — How do you monitor the rollout?](topics/09-devops.md#850-kubernetes-deployment--how-do-you-monitor-the-rollout)
- [851. Service discovery — How does a Service find pods?](topics/09-devops.md#851-service-discovery--how-does-a-service-find-pods) ★
- [852. Service discovery — port or targetPort?](topics/09-devops.md#852-service-discovery--port-or-targetport)
- [853. Service discovery — Why can a running pod receive no traffic?](topics/09-devops.md#853-service-discovery--why-can-a-running-pod-receive-no-traffic)
- [854. Service discovery — What if Node binds only to localhost?](topics/09-devops.md#854-service-discovery--what-if-node-binds-only-to-localhost)
- [855. Service discovery — How do pods resolve another namespace?](topics/09-devops.md#855-service-discovery--how-do-pods-resolve-another-namespace)
- [856. Service discovery — How do you inspect actual backends?](topics/09-devops.md#856-service-discovery--how-do-you-inspect-actual-backends)

### Networking and ingress (10)

**Keywords** Ingress · ClusterIP · NodePort · LoadBalancer · DNS · NetworkPolicy · شبکه · اینگرس

- [857. Traffic entry — What is ClusterIP?](topics/09-devops.md#857-traffic-entry--what-is-clusterip)
- [858. Traffic entry — What does NodePort expose?](topics/09-devops.md#858-traffic-entry--what-does-nodeport-expose)
- [859. Traffic entry — When is LoadBalancer useful?](topics/09-devops.md#859-traffic-entry--when-is-loadbalancer-useful)
- [860. Traffic entry — Why does Ingress need a controller?](topics/09-devops.md#860-traffic-entry--why-does-ingress-need-a-controller)
- [861. Traffic entry — Where should TLS terminate?](topics/09-devops.md#861-traffic-entry--where-should-tls-terminate)
- [927. Network troubleshooting — How do you separate DNS from TCP failures?](topics/09-devops.md#927-network-troubleshooting--how-do-you-separate-dns-from-tcp-failures)
- [928. Network troubleshooting — What does connection refused suggest?](topics/09-devops.md#928-network-troubleshooting--what-does-connection-refused-suggest)
- [929. Network troubleshooting — What does a connection timeout suggest?](topics/09-devops.md#929-network-troubleshooting--what-does-a-connection-timeout-suggest)
- [930. Network troubleshooting — What does NetworkPolicy control?](topics/09-devops.md#930-network-troubleshooting--what-does-networkpolicy-control)
- [931. Network troubleshooting — Why can localhost work inside a pod?](topics/09-devops.md#931-network-troubleshooting--why-can-localhost-work-inside-a-pod)

### Resources and autoscaling (17)

**Keywords** HPA · VPA · CPU limit · memory request · OOMKilled · autoscaling · PDB · replicas · افزایش پاد · اسکیل

- [111. How does the Horizontal Pod Autoscaler choose a replica count?](topics/09-devops.md#111-how-does-the-horizontal-pod-autoscaler-choose-a-replica-count) ★
- [112. Why can adding pods exhaust database connections?](topics/09-devops.md#112-why-can-adding-pods-exhaust-database-connections) ★
- [862. Resource management — What does a resource request affect?](topics/09-devops.md#862-resource-management--what-does-a-resource-request-affect)
- [863. Resource management — What happens at the CPU limit?](topics/09-devops.md#863-resource-management--what-happens-at-the-cpu-limit)
- [864. Resource management — What happens above the memory limit?](topics/09-devops.md#864-resource-management--what-happens-above-the-memory-limit)
- [865. Resource management — Why keep the V8 heap below the container limit?](topics/09-devops.md#865-resource-management--why-keep-the-v8-heap-below-the-container-limit)
- [866. Resource management — How do you size limits?](topics/09-devops.md#866-resource-management--how-do-you-size-limits)
- [867. Autoscaling — Why might CPU-based HPA miss demand?](topics/09-devops.md#867-autoscaling--why-might-cpu-based-hpa-miss-demand)
- [868. Autoscaling — How do you choose maxReplicas?](topics/09-devops.md#868-autoscaling--how-do-you-choose-maxreplicas)
- [869. Autoscaling — What is a stabilization window?](topics/09-devops.md#869-autoscaling--what-is-a-stabilization-window)
- [870. Autoscaling — HPA or VPA?](topics/09-devops.md#870-autoscaling--hpa-or-vpa)
- [871. Autoscaling — What does a node autoscaler solve?](topics/09-devops.md#871-autoscaling--what-does-a-node-autoscaler-solve)
- [872. Availability — How do topology spread constraints help?](topics/09-devops.md#872-availability--how-do-topology-spread-constraints-help)
- [873. Availability — What does a PodDisruptionBudget protect?](topics/09-devops.md#873-availability--what-does-a-poddisruptionbudget-protect)
- [874. Availability — What does minAvailable four allow?](topics/09-devops.md#874-availability--what-does-minavailable-four-allow)
- [875. Availability — Why can drain wait indefinitely?](topics/09-devops.md#875-availability--why-can-drain-wait-indefinitely)
- [876. Availability — Why reserve spare capacity?](topics/09-devops.md#876-availability--why-reserve-spare-capacity)

### Shutdown and configuration (10)

**Keywords** SIGTERM · preStop · terminationGracePeriod · ConfigMap · Secret · graceful shutdown · پیکربندی · توقف

- [877. Container shutdown — What should happen on SIGTERM?](topics/09-devops.md#877-container-shutdown--what-should-happen-on-sigterm)
- [878. Container shutdown — What is preStop used for?](topics/09-devops.md#878-container-shutdown--what-is-prestop-used-for)
- [879. Container shutdown — How do you size terminationGracePeriodSeconds?](topics/09-devops.md#879-container-shutdown--how-do-you-size-terminationgraceperiodseconds)
- [880. Container shutdown — What if the grace period expires?](topics/09-devops.md#880-container-shutdown--what-if-the-grace-period-expires)
- [881. Container shutdown — Why should Node receive signals directly?](topics/09-devops.md#881-container-shutdown--why-should-node-receive-signals-directly)
- [882. Configuration — ConfigMap or Secret?](topics/09-devops.md#882-configuration--configmap-or-secret)
- [883. Configuration — Does base64 protect a Kubernetes Secret?](topics/09-devops.md#883-configuration--does-base64-protect-a-kubernetes-secret)
- [884. Configuration — Do environment variables refresh automatically?](topics/09-devops.md#884-configuration--do-environment-variables-refresh-automatically)
- [885. Configuration — How do mounted updates differ?](topics/09-devops.md#885-configuration--how-do-mounted-updates-differ)
- [886. Configuration — How do you rotate credentials safely?](topics/09-devops.md#886-configuration--how-do-you-rotate-credentials-safely)

### Docker build and runtime (10)

**Keywords** Docker · image · container · multi stage · npm ci · Dockerfile · registry · داکر · کانتینر

- [887. Docker builds — Why use multi-stage builds?](topics/09-devops.md#887-docker-builds--why-use-multi-stage-builds)
- [888. Docker builds — Why copy the lockfile before source?](topics/09-devops.md#888-docker-builds--why-copy-the-lockfile-before-source)
- [889. Docker builds — Why use npm ci in CI?](topics/09-devops.md#889-docker-builds--why-use-npm-ci-in-ci)
- [890. Docker builds — What belongs in dockerignore?](topics/09-devops.md#890-docker-builds--what-belongs-in-dockerignore)
- [891. Docker builds — Why pin image digests?](topics/09-devops.md#891-docker-builds--why-pin-image-digests)
- [892. Container runtime — Why can native modules break?](topics/09-devops.md#892-container-runtime--why-can-native-modules-break)
- [893. Container runtime — Why avoid copying host node_modules?](topics/09-devops.md#893-container-runtime--why-avoid-copying-host-node_modules)
- [894. Container runtime — What does EXPOSE do?](topics/09-devops.md#894-container-runtime--what-does-expose-do)
- [895. Container runtime — Why run as non-root?](topics/09-devops.md#895-container-runtime--why-run-as-non-root)
- [896. Container runtime — Where should application logs go?](topics/09-devops.md#896-container-runtime--where-should-application-logs-go)

### Storage and batch workloads (10)

**Keywords** PV · PVC · StatefulSet · Job · CronJob · storage · volume · مایگریشن جاب · فضای ذخیره

- [897. Storage — What survives a container restart in emptyDir?](topics/09-devops.md#897-storage--what-survives-a-container-restart-in-emptydir)
- [898. Storage — PV or PVC?](topics/09-devops.md#898-storage--pv-or-pvc)
- [899. Storage — What is a StorageClass?](topics/09-devops.md#899-storage--what-is-a-storageclass)
- [900. Storage — Why use object storage for uploads?](topics/09-devops.md#900-storage--why-use-object-storage-for-uploads)
- [901. Storage — Does persistent storage remove backup needs?](topics/09-devops.md#901-storage--does-persistent-storage-remove-backup-needs)
- [902. Batch workloads — Job or Deployment?](topics/09-devops.md#902-batch-workloads--job-or-deployment)
- [903. Batch workloads — CronJob or a timer inside every pod?](topics/09-devops.md#903-batch-workloads--cronjob-or-a-timer-inside-every-pod)
- [904. Batch workloads — What does concurrencyPolicy Forbid do?](topics/09-devops.md#904-batch-workloads--what-does-concurrencypolicy-forbid-do) ★
- [905. Batch workloads — Why should jobs be idempotent?](topics/09-devops.md#905-batch-workloads--why-should-jobs-be-idempotent)
- [906. Batch workloads — How do you bound failed jobs?](topics/09-devops.md#906-batch-workloads--how-do-you-bound-failed-jobs)

### CI/CD and release strategies (12)

**Keywords** CI CD · pipeline · rolling update · canary · blue green · rollback · feature flag · انتشار · استقرار

- [109. How do you manage zero-downtime deployment and rollback?](topics/09-devops.md#109-how-do-you-manage-zero-downtime-deployment-and-rollback-) ★
- [114. What should a Node.js CI/CD pipeline include?](topics/09-devops.md#114-what-should-a-nodejs-cicd-pipeline-include) ★
- [907. CI quality gates — What should block a merge?](topics/09-devops.md#907-ci-quality-gates--what-should-block-a-merge)
- [908. CI quality gates — Why test the merged result?](topics/09-devops.md#908-ci-quality-gates--why-test-the-merged-result)
- [909. CI quality gates — CI cache or artifact?](topics/09-devops.md#909-ci-quality-gates--ci-cache-or-artifact)
- [910. CI quality gates — How do you prevent concurrent releases?](topics/09-devops.md#910-ci-quality-gates--how-do-you-prevent-concurrent-releases)
- [911. CI quality gates — Why avoid rebuilding for production?](topics/09-devops.md#911-ci-quality-gates--why-avoid-rebuilding-for-production)
- [912. Release strategies — What is a canary release?](topics/09-devops.md#912-release-strategies--what-is-a-canary-release)
- [913. Release strategies — Can pod proportions guarantee request percentages?](topics/09-devops.md#913-release-strategies--can-pod-proportions-guarantee-request-percentages)
- [914. Release strategies — When is blue-green attractive?](topics/09-devops.md#914-release-strategies--when-is-blue-green-attractive)
- [915. Release strategies — What is a release guardrail?](topics/09-devops.md#915-release-strategies--what-is-a-release-guardrail)
- [916. Release strategies — Why separate deploy from release?](topics/09-devops.md#916-release-strategies--why-separate-deploy-from-release)

### Troubleshooting and operations (16)

**Keywords** CrashLoopBackOff · ImagePullBackOff · kubectl · logs · GitOps · IaC · runbook · incident · عیب یابی · عملیات

- [115. How do you troubleshoot CrashLoopBackOff?](topics/09-devops.md#115-how-do-you-troubleshoot-crashloopbackoff) ★
- [917. Incident triage — Where do you check recent changes?](topics/09-devops.md#917-incident-triage--where-do-you-check-recent-changes)
- [918. Incident triage — How do you diagnose Pending?](topics/09-devops.md#918-incident-triage--how-do-you-diagnose-pending)
- [919. Incident triage — How do you diagnose ImagePullBackOff?](topics/09-devops.md#919-incident-triage--how-do-you-diagnose-imagepullbackoff)
- [920. Incident triage — How do you inspect a prior container crash?](topics/09-devops.md#920-incident-triage--how-do-you-inspect-a-prior-container-crash)
- [921. Incident triage — When should you roll back first?](topics/09-devops.md#921-incident-triage--when-should-you-roll-back-first)
- [922. Infrastructure as code — What is infrastructure drift?](topics/09-devops.md#922-infrastructure-as-code--what-is-infrastructure-drift)
- [923. Infrastructure as code — Why review a plan?](topics/09-devops.md#923-infrastructure-as-code--why-review-a-plan)
- [924. Infrastructure as code — Why protect remote state?](topics/09-devops.md#924-infrastructure-as-code--why-protect-remote-state)
- [925. Infrastructure as code — Why lock infrastructure state?](topics/09-devops.md#925-infrastructure-as-code--why-lock-infrastructure-state)
- [926. Infrastructure as code — What is GitOps reconciliation?](topics/09-devops.md#926-infrastructure-as-code--what-is-gitops-reconciliation)
- [932. Operational readiness — What belongs in a runbook?](topics/09-devops.md#932-operational-readiness--what-belongs-in-a-runbook)
- [933. Operational readiness — What makes an alert actionable?](topics/09-devops.md#933-operational-readiness--what-makes-an-alert-actionable)
- [934. Operational readiness — What is a synthetic check?](topics/09-devops.md#934-operational-readiness--what-is-a-synthetic-check)
- [935. Operational readiness — Why hold a blameless postmortem?](topics/09-devops.md#935-operational-readiness--why-hold-a-blameless-postmortem)
- [936. Operational readiness — How do you verify recovery readiness?](topics/09-devops.md#936-operational-readiness--how-do-you-verify-recovery-readiness)

## Databases

### Indexes and EXPLAIN (18)

**Keywords** index · B-tree · GIN · GiST · BRIN · EXPLAIN ANALYZE · composite index · partial index · ایندکس · پلن کوئری

- [116. How do you diagnose a slow query and choose an index?](topics/10-database.md#116-how-do-you-diagnose-a-slow-query-and-choose-an-index-) ★
- [937. Index design — How do you order composite index columns?](topics/10-database.md#937-index-design--how-do-you-order-composite-index-columns) ★
- [938. Index design — What is a covering index?](topics/10-database.md#938-index-design--what-is-a-covering-index)
- [939. Index design — What does INCLUDE add in PostgreSQL?](topics/10-database.md#939-index-design--what-does-include-add-in-postgresql)
- [940. Index design — When does a partial index help?](topics/10-database.md#940-index-design--when-does-a-partial-index-help)
- [941. Index design — Why can a function prevent index use?](topics/10-database.md#941-index-design--why-can-a-function-prevent-index-use)
- [942. Index design — Why not index every column?](topics/10-database.md#942-index-design--why-not-index-every-column)
- [943. PostgreSQL index types — When is B-tree suitable?](topics/10-database.md#943-postgresql-index-types--when-is-b-tree-suitable)
- [944. PostgreSQL index types — When is GIN helpful?](topics/10-database.md#944-postgresql-index-types--when-is-gin-helpful)
- [945. PostgreSQL index types — Why use BRIN on large time-series tables?](topics/10-database.md#945-postgresql-index-types--why-use-brin-on-large-time-series-tables)
- [946. PostgreSQL index types — What workloads suit GiST?](topics/10-database.md#946-postgresql-index-types--what-workloads-suit-gist)
- [947. PostgreSQL index types — Can a unique index allow several NULLs?](topics/10-database.md#947-postgresql-index-types--can-a-unique-index-allow-several-nulls)
- [948. PostgreSQL index types — Why is a low-cardinality index sometimes useful?](topics/10-database.md#948-postgresql-index-types--why-is-a-low-cardinality-index-sometimes-useful)
- [949. Query plans — What does EXPLAIN show?](topics/10-database.md#949-query-plans--what-does-explain-show)
- [950. Query plans — What does ANALYZE add?](topics/10-database.md#950-query-plans--what-does-analyze-add)
- [951. Query plans — Why refresh statistics?](topics/10-database.md#951-query-plans--why-refresh-statistics)
- [952. Query plans — What do buffer hits mean?](topics/10-database.md#952-query-plans--what-do-buffer-hits-mean)
- [953. Query plans — Why look at loops?](topics/10-database.md#953-query-plans--why-look-at-loops)

### SQL joins and reporting (22)

**Keywords** INNER JOIN · LEFT JOIN · SQL · NULL · GROUP BY · HAVING · window function · ROW_NUMBER · COUNT · UNION · جوین · گزارش · کوئری

- [121. How do INNER JOIN, LEFT JOIN, ON and WHERE affect results?](topics/10-database.md#121-how-do-inner-join-left-join-on-and-where-affect-results) ★
- [122. How do you find the latest order per customer?](topics/10-database.md#122-how-do-you-find-the-latest-order-per-customer) ★
- [954. Join algorithms — When is a nested loop efficient?](topics/10-database.md#954-join-algorithms--when-is-a-nested-loop-efficient)
- [955. Join algorithms — How does a hash join work?](topics/10-database.md#955-join-algorithms--how-does-a-hash-join-work)
- [956. Join algorithms — When is a merge join attractive?](topics/10-database.md#956-join-algorithms--when-is-a-merge-join-attractive)
- [957. Join algorithms — What is a join spill?](topics/10-database.md#957-join-algorithms--what-is-a-join-spill)
- [958. Join algorithms — Why can joining two child tables inflate sums?](topics/10-database.md#958-join-algorithms--why-can-joining-two-child-tables-inflate-sums)
- [959. SQL NULL semantics — COUNT(*) or COUNT(phone)?](topics/10-database.md#959-sql-null-semantics--count-or-countphone)
- [960. SQL NULL semantics — Why avoid equality with NULL?](topics/10-database.md#960-sql-null-semantics--why-avoid-equality-with-null)
- [961. SQL NULL semantics — Why can NOT IN return no rows?](topics/10-database.md#961-sql-null-semantics--why-can-not-in-return-no-rows)
- [962. SQL NULL semantics — What does COALESCE return?](topics/10-database.md#962-sql-null-semantics--what-does-coalesce-return)
- [963. SQL NULL semantics — How do you compare nullable values safely?](topics/10-database.md#963-sql-null-semantics--how-do-you-compare-nullable-values-safely)
- [964. SQL reporting — WHERE or HAVING?](topics/10-database.md#964-sql-reporting--where-or-having)
- [965. SQL reporting — GROUP BY or window function?](topics/10-database.md#965-sql-reporting--group-by-or-window-function)
- [966. SQL reporting — RANK or DENSE_RANK?](topics/10-database.md#966-sql-reporting--rank-or-dense_rank)
- [967. SQL reporting — How do you compare the previous month?](topics/10-database.md#967-sql-reporting--how-do-you-compare-the-previous-month)
- [968. SQL reporting — How do you compute a running sum?](topics/10-database.md#968-sql-reporting--how-do-you-compute-a-running-sum)
- [969. Common SQL tasks — How do you find duplicate emails?](topics/10-database.md#969-common-sql-tasks--how-do-you-find-duplicate-emails)
- [970. Common SQL tasks — How do you find customers without orders?](topics/10-database.md#970-common-sql-tasks--how-do-you-find-customers-without-orders)
- [971. Common SQL tasks — How do you find the second distinct salary?](topics/10-database.md#971-common-sql-tasks--how-do-you-find-the-second-distinct-salary)
- [972. Common SQL tasks — How do you find top three products per category?](topics/10-database.md#972-common-sql-tasks--how-do-you-find-top-three-products-per-category)
- [973. Common SQL tasks — UNION or UNION ALL?](topics/10-database.md#973-common-sql-tasks--union-or-union-all)

### ACID and transactions (6)

**Keywords** ACID · transaction · savepoint · rollback · commit · اتمیک · تراکنش

- [117. How does ACID apply to a bank transfer?](topics/10-database.md#117-how-does-acid-apply-to-a-bank-transfer) ★
- [974. Transaction boundaries — What does BEGIN establish?](topics/10-database.md#974-transaction-boundaries--what-does-begin-establish)
- [975. Transaction boundaries — What is a savepoint?](topics/10-database.md#975-transaction-boundaries--what-is-a-savepoint)
- [976. Transaction boundaries — What if an SQL statement fails in PostgreSQL?](topics/10-database.md#976-transaction-boundaries--what-if-an-sql-statement-fails-in-postgresql)
- [977. Transaction boundaries — Why avoid network calls inside transactions?](topics/10-database.md#977-transaction-boundaries--why-avoid-network-calls-inside-transactions)
- [978. Transaction boundaries — Can a lost commit response be retried blindly?](topics/10-database.md#978-transaction-boundaries--can-a-lost-commit-response-be-retried-blindly)

### Isolation, locks and MVCC (17)

**Keywords** isolation · read committed · repeatable read · serializable · deadlock · lock · MVCC · VACUUM · بن بست · قفل · سطح ایزولیشن

- [118. How do PostgreSQL transaction isolation levels differ?](topics/10-database.md#118-how-do-postgresql-transaction-isolation-levels-differ) ★
- [119. How do deadlocks arise and how can you prevent them?](topics/10-database.md#119-how-do-deadlocks-arise-and-how-can-you-prevent-them) ★
- [979. Isolation anomalies — What is a dirty read?](topics/10-database.md#979-isolation-anomalies--what-is-a-dirty-read)
- [980. Isolation anomalies — What is a non-repeatable read?](topics/10-database.md#980-isolation-anomalies--what-is-a-non-repeatable-read)
- [981. Isolation anomalies — What is a phantom read?](topics/10-database.md#981-isolation-anomalies--what-is-a-phantom-read)
- [982. Isolation anomalies — What is a lost update?](topics/10-database.md#982-isolation-anomalies--what-is-a-lost-update)
- [983. Isolation anomalies — What is write skew?](topics/10-database.md#983-isolation-anomalies--what-is-write-skew)
- [984. Locking — What does SELECT FOR UPDATE lock?](topics/10-database.md#984-locking--what-does-select-for-update-lock)
- [985. Locking — Does FOR UPDATE block ordinary reads?](topics/10-database.md#985-locking--does-for-update-block-ordinary-reads)
- [986. Locking — How does lock timeout differ from query timeout?](topics/10-database.md#986-locking--how-does-lock-timeout-differ-from-query-timeout)
- [987. Locking — How do you find blockers?](topics/10-database.md#987-locking--how-do-you-find-blockers)
- [988. Locking — Does locking a missing row prevent insertion?](topics/10-database.md#988-locking--does-locking-a-missing-row-prevent-insertion)
- [989. MVCC maintenance — What does MVCC provide?](topics/10-database.md#989-mvcc-maintenance--what-does-mvcc-provide) ★
- [990. MVCC maintenance — Why do dead tuples accumulate?](topics/10-database.md#990-mvcc-maintenance--why-do-dead-tuples-accumulate)
- [991. MVCC maintenance — What does VACUUM reclaim?](topics/10-database.md#991-mvcc-maintenance--what-does-vacuum-reclaim)
- [992. MVCC maintenance — Why can long transactions hurt cleanup?](topics/10-database.md#992-mvcc-maintenance--why-can-long-transactions-hurt-cleanup)
- [993. MVCC maintenance — Why avoid casual VACUUM FULL?](topics/10-database.md#993-mvcc-maintenance--why-avoid-casual-vacuum-full)

### Constraints and normalization (11)

**Keywords** primary key · foreign key · unique · CHECK · normalization · denormalization · 3NF · نرمال سازی · کلید خارجی

- [123. When should you denormalize data?](topics/10-database.md#123-when-should-you-denormalize-data)
- [994. Constraints — Primary key or unique constraint?](topics/10-database.md#994-constraints--primary-key-or-unique-constraint)
- [995. Constraints — How do you enforce per-tenant uniqueness?](topics/10-database.md#995-constraints--how-do-you-enforce-per-tenant-uniqueness)
- [996. Constraints — Why pair CHECK with NOT NULL?](topics/10-database.md#996-constraints--why-pair-check-with-not-null)
- [997. Constraints — When should deletion be restricted?](topics/10-database.md#997-constraints--when-should-deletion-be-restricted)
- [998. Constraints — Does a foreign key create a child index automatically?](topics/10-database.md#998-constraints--does-a-foreign-key-create-a-child-index-automatically)
- [999. Normalization — What does first normal form address?](topics/10-database.md#999-normalization--what-does-first-normal-form-address)
- [1000. Normalization — What does second normal form remove?](topics/10-database.md#1000-normalization--what-does-second-normal-form-remove)
- [1001. Normalization — What does third normal form target?](topics/10-database.md#1001-normalization--what-does-third-normal-form-target)
- [1002. Normalization — What is an update anomaly?](topics/10-database.md#1002-normalization--what-is-an-update-anomaly)
- [1003. Normalization — When is historical duplication correct?](topics/10-database.md#1003-normalization--when-is-historical-duplication-correct)

### Partitioning, replicas and recovery (10)

**Keywords** partition · replication · replica · primary · WAL · PITR · تقسیم داده · ریپلیکا · بازیابی

- [1004. Partitioning — How does partition pruning work?](topics/10-database.md#1004-partitioning--how-does-partition-pruning-work)
- [1005. Partitioning — Why partition by time?](topics/10-database.md#1005-partitioning--why-partition-by-time)
- [1006. Partitioning — What happens with too many partitions?](topics/10-database.md#1006-partitioning--what-happens-with-too-many-partitions)
- [1007. Partitioning — Does partitioning spread writes across servers?](topics/10-database.md#1007-partitioning--does-partitioning-spread-writes-across-servers)
- [1008. Partitioning — How do you handle future timestamps?](topics/10-database.md#1008-partitioning--how-do-you-handle-future-timestamps)
- [1009. Replication — Logical or physical replication?](topics/10-database.md#1009-replication--logical-or-physical-replication) ★
- [1010. Replication — Synchronous or asynchronous commit?](topics/10-database.md#1010-replication--synchronous-or-asynchronous-commit)
- [1011. Replication — How do you measure replica lag?](topics/10-database.md#1011-replication--how-do-you-measure-replica-lag)
- [1012. Replication — Why can a replication slot fill disk?](topics/10-database.md#1012-replication--why-can-a-replication-slot-fill-disk)
- [1013. Replication — What is point-in-time recovery?](topics/10-database.md#1013-replication--what-is-point-in-time-recovery)

### Connections and pooling (5)

**Keywords** connection pool · timeout · transaction pooling · PostgreSQL · کانکشن · استخر اتصال

- [1014. Connection pooling — What is the worst-case connection demand?](topics/10-database.md#1014-connection-pooling--what-is-the-worst-case-connection-demand)
- [1015. Connection pooling — What does pool wait time reveal?](topics/10-database.md#1015-connection-pooling--what-does-pool-wait-time-reveal)
- [1016. Connection pooling — Why release connections in finally?](topics/10-database.md#1016-connection-pooling--why-release-connections-in-finally)
- [1017. Connection pooling — What is transaction pooling?](topics/10-database.md#1017-connection-pooling--what-is-transaction-pooling)
- [1018. Connection pooling — Will increasing pool size always help?](topics/10-database.md#1018-connection-pooling--will-increasing-pool-size-always-help)

### SQL, NoSQL and data modeling (11)

**Keywords** SQL · NoSQL · MongoDB · document · OLTP · OLAP · materialized view · مدل داده · دیتابیس

- [120. How do you choose between SQL and NoSQL?](topics/10-database.md#120-how-do-you-choose-between-sql-and-nosql) ★
- [1019. Document modeling — Embed or reference?](topics/10-database.md#1019-document-modeling--embed-or-reference)
- [1020. Document modeling — Why avoid unbounded arrays?](topics/10-database.md#1020-document-modeling--why-avoid-unbounded-arrays)
- [1021. Document modeling — How do you prevent duplicate document keys?](topics/10-database.md#1021-document-modeling--how-do-you-prevent-duplicate-document-keys)
- [1022. Document modeling — When is a single-document update enough?](topics/10-database.md#1022-document-modeling--when-is-a-single-document-update-enough)
- [1023. Document modeling — Why validate flexible schemas?](topics/10-database.md#1023-document-modeling--why-validate-flexible-schemas)
- [1024. Data modeling choices — OLTP or OLAP?](topics/10-database.md#1024-data-modeling-choices--oltp-or-olap)
- [1025. Data modeling choices — Row store or column store?](topics/10-database.md#1025-data-modeling-choices--row-store-or-column-store)
- [1026. Data modeling choices — View or materialized view?](topics/10-database.md#1026-data-modeling-choices--view-or-materialized-view)
- [1027. Data modeling choices — What is a star schema?](topics/10-database.md#1027-data-modeling-choices--what-is-a-star-schema)
- [1028. Data modeling choices — How do you check reporting correctness?](topics/10-database.md#1028-data-modeling-choices--how-do-you-check-reporting-correctness)

## Caching and Redis

### Caching strategies and economics (13)

**Keywords** cache aside · write through · write behind · L1 · L2 · hit ratio · کش · نرخ هیت

- [124. How does cache-aside work and how do you limit stale reads?](topics/11-cache.md#124-how-does-cache-aside-work-and-how-do-you-limit-stale-reads-) ★
- [126. How do write-through and write-behind caching differ?](topics/11-cache.md#126-how-do-write-through-and-write-behind-caching-differ) ★
- [128. When should you use local caching or Redis?](topics/11-cache.md#128-when-should-you-use-local-caching-or-redis) ★
- [1029. Cache economics — How do you compute hit ratio?](topics/11-cache.md#1029-cache-economics--how-do-you-compute-hit-ratio)
- [1030. Cache economics — How many database reads remain?](topics/11-cache.md#1030-cache-economics--how-many-database-reads-remain)
- [1031. Cache economics — What if hit ratio drops to 70 percent?](topics/11-cache.md#1031-cache-economics--what-if-hit-ratio-drops-to-70-percent)
- [1032. Cache economics — Why is hit ratio alone insufficient?](topics/11-cache.md#1032-cache-economics--why-is-hit-ratio-alone-insufficient)
- [1033. Cache economics — When is caching a net loss?](topics/11-cache.md#1033-cache-economics--when-is-caching-a-net-loss)
- [1119. Two-level caching — Why add an L1 cache?](topics/11-cache.md#1119-two-level-caching--why-add-an-l1-cache)
- [1120. Two-level caching — How do you invalidate all L1 copies?](topics/11-cache.md#1120-two-level-caching--how-do-you-invalidate-all-l1-copies)
- [1121. Two-level caching — How should L1 TTL relate to L2?](topics/11-cache.md#1121-two-level-caching--how-should-l1-ttl-relate-to-l2)
- [1122. Two-level caching — What happens if Redis goes down?](topics/11-cache.md#1122-two-level-caching--what-happens-if-redis-goes-down)
- [1123. Two-level caching — How do you prevent cache recovery overload?](topics/11-cache.md#1123-two-level-caching--how-do-you-prevent-cache-recovery-overload)

### Cache keys, TTL and invalidation (15)

**Keywords** cache key · TTL · expiry · invalidation · jitter · stale data · انقضا · کلید کش · حذف کش

- [1034. Cache keys — What belongs in the key?](topics/11-cache.md#1034-cache-keys--what-belongs-in-the-key) ★
- [1035. Cache keys — Why normalize query parameters?](topics/11-cache.md#1035-cache-keys--why-normalize-query-parameters)
- [1036. Cache keys — How do you migrate key formats?](topics/11-cache.md#1036-cache-keys--how-do-you-migrate-key-formats)
- [1037. Cache keys — Why avoid raw personal data in keys?](topics/11-cache.md#1037-cache-keys--why-avoid-raw-personal-data-in-keys)
- [1038. Cache keys — What causes key explosion?](topics/11-cache.md#1038-cache-keys--what-causes-key-explosion)
- [1039. Expiration — How do you pick a TTL?](topics/11-cache.md#1039-expiration--how-do-you-pick-a-ttl)
- [1040. Expiration — Absolute or sliding expiry?](topics/11-cache.md#1040-expiration--absolute-or-sliding-expiry)
- [1041. Expiration — Why cap sliding expiration?](topics/11-cache.md#1041-expiration--why-cap-sliding-expiration)
- [1042. Expiration — How do you add jitter safely?](topics/11-cache.md#1042-expiration--how-do-you-add-jitter-safely)
- [1043. Expiration — Does a short TTL prevent stale reads?](topics/11-cache.md#1043-expiration--does-a-short-ttl-prevent-stale-reads)
- [1044. Invalidation — Why invalidate after commit?](topics/11-cache.md#1044-invalidation--why-invalidate-after-commit)
- [1045. Invalidation — How do tags help?](topics/11-cache.md#1045-invalidation--how-do-tags-help)
- [1046. Invalidation — When is namespace rotation cheaper?](topics/11-cache.md#1046-invalidation--when-is-namespace-rotation-cheaper)
- [1047. Invalidation — What if invalidation delivery fails?](topics/11-cache.md#1047-invalidation--what-if-invalidation-delivery-fails) ★
- [1048. Invalidation — How do you reject a late stale fill?](topics/11-cache.md#1048-invalidation--how-do-you-reject-a-late-stale-fill)

### Stampede and negative caching (11)

**Keywords** stampede · penetration · avalanche · singleflight · Bloom filter · negative cache · استمپید · کش منفی

- [125. How do cache stampede, penetration and avalanche differ?](topics/11-cache.md#125-how-do-cache-stampede-penetration-and-avalanche-differ) ★
- [1049. Stampede control — What does singleflight do?](topics/11-cache.md#1049-stampede-control--what-does-singleflight-do) ★
- [1050. Stampede control — Does a process-local lock protect all pods?](topics/11-cache.md#1050-stampede-control--does-a-process-local-lock-protect-all-pods)
- [1051. Stampede control — How does stale-while-revalidate work?](topics/11-cache.md#1051-stampede-control--how-does-stale-while-revalidate-work)
- [1052. Stampede control — What is early refresh?](topics/11-cache.md#1052-stampede-control--what-is-early-refresh)
- [1053. Stampede control — What should waiters do on timeout?](topics/11-cache.md#1053-stampede-control--what-should-waiters-do-on-timeout)
- [1054. Negative caching — What is a negative entry?](topics/11-cache.md#1054-negative-caching--what-is-a-negative-entry)
- [1055. Negative caching — Why distinguish missing from unavailable?](topics/11-cache.md#1055-negative-caching--why-distinguish-missing-from-unavailable)
- [1056. Negative caching — What if the product is created later?](topics/11-cache.md#1056-negative-caching--what-if-the-product-is-created-later)
- [1057. Negative caching — How does a Bloom filter help?](topics/11-cache.md#1057-negative-caching--how-does-a-bloom-filter-help)
- [1058. Negative caching — Why protect against random miss traffic?](topics/11-cache.md#1058-negative-caching--why-protect-against-random-miss-traffic)

### Redis data structures (15)

**Keywords** Redis · SET NX · INCR · MGET · hash · set · sorted set · leaderboard · ZRANGE · ردیس · رتبه بندی

- [1059. Redis strings — Why prefer INCR to GET plus SET?](topics/11-cache.md#1059-redis-strings--why-prefer-incr-to-get-plus-set)
- [1060. Redis strings — What does SET NX do?](topics/11-cache.md#1060-redis-strings--what-does-set-nx-do)
- [1061. Redis strings — How do you create a key with a TTL atomically?](topics/11-cache.md#1061-redis-strings--how-do-you-create-a-key-with-a-ttl-atomically)
- [1062. Redis strings — What happens to TTL on ordinary SET overwrite?](topics/11-cache.md#1062-redis-strings--what-happens-to-ttl-on-ordinary-set-overwrite)
- [1063. Redis strings — When is MGET useful?](topics/11-cache.md#1063-redis-strings--when-is-mget-useful)
- [1064. Redis collections — When should you use a hash?](topics/11-cache.md#1064-redis-collections--when-should-you-use-a-hash)
- [1065. Redis collections — Why use a set?](topics/11-cache.md#1065-redis-collections--why-use-a-set)
- [1066. Redis collections — When does a sorted set fit?](topics/11-cache.md#1066-redis-collections--when-does-a-sorted-set-fit)
- [1067. Redis collections — Why cap a list?](topics/11-cache.md#1067-redis-collections--why-cap-a-list)
- [1068. Redis collections — What is HyperLogLog good for?](topics/11-cache.md#1068-redis-collections--what-is-hyperloglog-good-for)
- [1069. Leaderboard — How do you increment a score?](topics/11-cache.md#1069-leaderboard--how-do-you-increment-a-score)
- [1070. Leaderboard — How do you get the highest scores?](topics/11-cache.md#1070-leaderboard--how-do-you-get-the-highest-scores)
- [1071. Leaderboard — How do you return a player's rank?](topics/11-cache.md#1071-leaderboard--how-do-you-return-a-players-rank)
- [1072. Leaderboard — How are equal scores handled?](topics/11-cache.md#1072-leaderboard--how-are-equal-scores-handled)
- [1073. Leaderboard — How do you avoid scoring a replay twice?](topics/11-cache.md#1073-leaderboard--how-do-you-avoid-scoring-a-replay-twice)

### Redis pipelines and transactions (15)

**Keywords** pipeline · MULTI · EXEC · WATCH · Lua · distributed lock · lease · fencing · تراکنش ردیس · قفل توزیع شده

- [1074. Pipelining — What does pipelining reduce?](topics/11-cache.md#1074-pipelining--what-does-pipelining-reduce)
- [1075. Pipelining — Does a pipeline provide atomicity?](topics/11-cache.md#1075-pipelining--does-a-pipeline-provide-atomicity)
- [1076. Pipelining — Why bound pipeline size?](topics/11-cache.md#1076-pipelining--why-bound-pipeline-size)
- [1077. Pipelining — Can pipelining solve dependent reads?](topics/11-cache.md#1077-pipelining--can-pipelining-solve-dependent-reads)
- [1078. Pipelining — How do you handle partial failure?](topics/11-cache.md#1078-pipelining--how-do-you-handle-partial-failure)
- [1079. Redis transactions — What does MULTI do?](topics/11-cache.md#1079-redis-transactions--what-does-multi-do) ★
- [1080. Redis transactions — What does WATCH provide?](topics/11-cache.md#1080-redis-transactions--what-does-watch-provide)
- [1081. Redis transactions — How do you handle an aborted EXEC?](topics/11-cache.md#1081-redis-transactions--how-do-you-handle-an-aborted-exec)
- [1082. Redis transactions — Does Redis roll back runtime command errors?](topics/11-cache.md#1082-redis-transactions--does-redis-roll-back-runtime-command-errors)
- [1083. Redis transactions — When is a short Lua script appropriate?](topics/11-cache.md#1083-redis-transactions--when-is-a-short-lua-script-appropriate)
- [1084. Lease safety — Why store an owner token?](topics/11-cache.md#1084-lease-safety--why-store-an-owner-token)
- [1085. Lease safety — Why is GET followed by DEL unsafe?](topics/11-cache.md#1085-lease-safety--why-is-get-followed-by-del-unsafe)
- [1086. Lease safety — Why does a lease need expiration?](topics/11-cache.md#1086-lease-safety--why-does-a-lease-need-expiration)
- [1087. Lease safety — Can renewal alone guarantee correctness?](topics/11-cache.md#1087-lease-safety--can-renewal-alone-guarantee-correctness)
- [1088. Lease safety — What protects a critical financial update?](topics/11-cache.md#1088-lease-safety--what-protects-a-critical-financial-update)

### Redis persistence and HA (15)

**Keywords** RDB · AOF · Sentinel · replica · Redis Cluster · CROSSSLOT · hash slot · MOVED · ASK · ماندگاری · کلاستر ردیس

- [1089. Redis persistence — What is RDB?](topics/11-cache.md#1089-redis-persistence--what-is-rdb)
- [1090. Redis persistence — What is AOF?](topics/11-cache.md#1090-redis-persistence--what-is-aof)
- [1091. Redis persistence — What does fsync policy trade off?](topics/11-cache.md#1091-redis-persistence--what-does-fsync-policy-trade-off)
- [1092. Redis persistence — Why rewrite AOF?](topics/11-cache.md#1092-redis-persistence--why-rewrite-aof)
- [1093. Redis persistence — When can persistence be disabled?](topics/11-cache.md#1093-redis-persistence--when-can-persistence-be-disabled)
- [1094. Redis high availability — What does Sentinel manage?](topics/11-cache.md#1094-redis-high-availability--what-does-sentinel-manage)
- [1095. Redis high availability — Does Sentinel shard keys?](topics/11-cache.md#1095-redis-high-availability--does-sentinel-shard-keys) ★
- [1096. Redis high availability — Can a replica return stale data?](topics/11-cache.md#1096-redis-high-availability--can-a-replica-return-stale-data)
- [1097. Redis high availability — How should clients handle a primary change?](topics/11-cache.md#1097-redis-high-availability--how-should-clients-handle-a-primary-change)
- [1098. Redis high availability — Why can an acknowledged key disappear?](topics/11-cache.md#1098-redis-high-availability--why-can-an-acknowledged-key-disappear)
- [1099. Redis Cluster — What is a hash slot?](topics/11-cache.md#1099-redis-cluster--what-is-a-hash-slot)
- [1100. Redis Cluster — What does CROSSSLOT mean?](topics/11-cache.md#1100-redis-cluster--what-does-crossslot-mean)
- [1101. Redis Cluster — How do hash tags help?](topics/11-cache.md#1101-redis-cluster--how-do-hash-tags-help)
- [1102. Redis Cluster — Why avoid one global hash tag?](topics/11-cache.md#1102-redis-cluster--why-avoid-one-global-hash-tag)
- [1103. Redis Cluster — How do MOVED and ASK differ?](topics/11-cache.md#1103-redis-cluster--how-do-moved-and-ask-differ)

### Eviction and diagnostics (11)

**Keywords** eviction · LRU · LFU · maxmemory · SLOWLOG · SCAN · hot key · حذف کلید · حافظه ردیس

- [127. How do TTL, eviction, LRU and LFU differ?](topics/11-cache.md#127-how-do-ttl-eviction-lru-and-lfu-differ) ★
- [1104. Eviction policy — How does allkeys-lru choose candidates?](topics/11-cache.md#1104-eviction-policy--how-does-allkeys-lru-choose-candidates)
- [1105. Eviction policy — How does volatile-lru differ?](topics/11-cache.md#1105-eviction-policy--how-does-volatile-lru-differ)
- [1106. Eviction policy — What does noeviction do?](topics/11-cache.md#1106-eviction-policy--what-does-noeviction-do)
- [1107. Eviction policy — When does LFU beat LRU?](topics/11-cache.md#1107-eviction-policy--when-does-lfu-beat-lru)
- [1108. Eviction policy — Why monitor evicted and expired separately?](topics/11-cache.md#1108-eviction-policy--why-monitor-evicted-and-expired-separately)
- [1109. Cache diagnostics — What does SLOWLOG measure?](topics/11-cache.md#1109-cache-diagnostics--what-does-slowlog-measure)
- [1110. Cache diagnostics — Why can large values hurt latency?](topics/11-cache.md#1110-cache-diagnostics--why-can-large-values-hurt-latency)
- [1111. Cache diagnostics — Why prefer SCAN over KEYS in a live service?](topics/11-cache.md#1111-cache-diagnostics--why-prefer-scan-over-keys-in-a-live-service)
- [1112. Cache diagnostics — How do you isolate client-side delay?](topics/11-cache.md#1112-cache-diagnostics--how-do-you-isolate-client-side-delay)
- [1113. Cache diagnostics — How do you identify a hot key?](topics/11-cache.md#1113-cache-diagnostics--how-do-you-identify-a-hot-key)

### HTTP caching (5)

**Keywords** HTTP cache · Cache-Control · no-store · no-cache · max-age · s-maxage · CDN · کش http

- [1114. HTTP cache — What does private mean?](topics/11-cache.md#1114-http-cache--what-does-private-mean)
- [1115. HTTP cache — no-store or no-cache?](topics/11-cache.md#1115-http-cache--no-store-or-no-cache)
- [1116. HTTP cache — max-age or s-maxage?](topics/11-cache.md#1116-http-cache--max-age-or-s-maxage)
- [1117. HTTP cache — What does Age indicate?](topics/11-cache.md#1117-http-cache--what-does-age-indicate)
- [1118. HTTP cache — What does stale-if-error allow?](topics/11-cache.md#1118-http-cache--what-does-stale-if-error-allow)

## Design Patterns and Modular Architecture

### SOLID principles (26)

**Keywords** SOLID · SRP · OCP · LSP · ISP · DIP · dependency inversion · composition root · سالید · اصول طراحی

- [129. How do you apply SOLID to a payment service?](topics/12-patterns.md#129-how-do-you-apply-solid-to-a-payment-service-) ★
- [1124. Single responsibility — What is a reason to change?](topics/12-patterns.md#1124-single-responsibility--what-is-a-reason-to-change)
- [1125. Single responsibility — How do you split the service?](topics/12-patterns.md#1125-single-responsibility--how-do-you-split-the-service)
- [1126. Single responsibility — Does SRP mean one method per class?](topics/12-patterns.md#1126-single-responsibility--does-srp-mean-one-method-per-class)
- [1127. Single responsibility — How do you spot low cohesion?](topics/12-patterns.md#1127-single-responsibility--how-do-you-spot-low-cohesion)
- [1128. Single responsibility — When is splitting harmful?](topics/12-patterns.md#1128-single-responsibility--when-is-splitting-harmful)
- [1129. Open closed principle — What should remain stable?](topics/12-patterns.md#1129-open-closed-principle--what-should-remain-stable)
- [1130. Open closed principle — How do new policies register?](topics/12-patterns.md#1130-open-closed-principle--how-do-new-policies-register)
- [1131. Open closed principle — Does OCP forbid code changes?](topics/12-patterns.md#1131-open-closed-principle--does-ocp-forbid-code-changes)
- [1132. Open closed principle — When is a switch clearer?](topics/12-patterns.md#1132-open-closed-principle--when-is-a-switch-clearer)
- [1133. Open closed principle — How do you test extensions?](topics/12-patterns.md#1133-open-closed-principle--how-do-you-test-extensions)
- [1134. Liskov substitution — What is substitutability?](topics/12-patterns.md#1134-liskov-substitution--what-is-substitutability)
- [1135. Liskov substitution — Why avoid stronger preconditions?](topics/12-patterns.md#1135-liskov-substitution--why-avoid-stronger-preconditions)
- [1136. Liskov substitution — Why avoid weaker postconditions?](topics/12-patterns.md#1136-liskov-substitution--why-avoid-weaker-postconditions)
- [1137. Liskov substitution — How can exceptions violate a contract?](topics/12-patterns.md#1137-liskov-substitution--how-can-exceptions-violate-a-contract)
- [1138. Liskov substitution — How do contract tests help?](topics/12-patterns.md#1138-liskov-substitution--how-do-contract-tests-help)
- [1139. Interface segregation — Why avoid a large gateway interface?](topics/12-patterns.md#1139-interface-segregation--why-avoid-a-large-gateway-interface)
- [1140. Interface segregation — How would you define capabilities?](topics/12-patterns.md#1140-interface-segregation--how-would-you-define-capabilities)
- [1141. Interface segregation — Can one class implement both?](topics/12-patterns.md#1141-interface-segregation--can-one-class-implement-both)
- [1142. Interface segregation — Why avoid throwing unsupported by default?](topics/12-patterns.md#1142-interface-segregation--why-avoid-throwing-unsupported-by-default)
- [1143. Interface segregation — What changes in unit tests?](topics/12-patterns.md#1143-interface-segregation--what-changes-in-unit-tests)
- [1144. Dependency inversion — Which dependency should be inverted?](topics/12-patterns.md#1144-dependency-inversion--which-dependency-should-be-inverted)
- [1145. Dependency inversion — Is DI the same as DIP?](topics/12-patterns.md#1145-dependency-inversion--is-di-the-same-as-dip) ★
- [1146. Dependency inversion — What is the composition root?](topics/12-patterns.md#1146-dependency-inversion--what-is-the-composition-root)
- [1147. Dependency inversion — How does a service locator differ?](topics/12-patterns.md#1147-dependency-inversion--how-does-a-service-locator-differ)
- [1148. Dependency inversion — When is an abstraction unnecessary?](topics/12-patterns.md#1148-dependency-inversion--when-is-an-abstraction-unnecessary)

### Strategy and State (10)

**Keywords** strategy · state · state machine · transition · استراتژی · وضعیت

- [1149. Strategy — What varies in Strategy?](topics/12-patterns.md#1149-strategy--what-varies-in-strategy)
- [1150. Strategy — Who selects the strategy?](topics/12-patterns.md#1150-strategy--who-selects-the-strategy)
- [1151. Strategy — Can a function be a strategy?](topics/12-patterns.md#1151-strategy--can-a-function-be-a-strategy)
- [1152. Strategy — How do you handle an unknown strategy?](topics/12-patterns.md#1152-strategy--how-do-you-handle-an-unknown-strategy)
- [1153. Strategy — Strategy or State?](topics/12-patterns.md#1153-strategy--strategy-or-state)
- [1154. State machine — How do you model allowed transitions?](topics/12-patterns.md#1154-state-machine--how-do-you-model-allowed-transitions) ★
- [1155. State machine — Why avoid many boolean flags?](topics/12-patterns.md#1155-state-machine--why-avoid-many-boolean-flags)
- [1156. State machine — How do you protect transitions under concurrency?](topics/12-patterns.md#1156-state-machine--how-do-you-protect-transitions-under-concurrency)
- [1157. State machine — What should happen on duplicate transitions?](topics/12-patterns.md#1157-state-machine--what-should-happen-on-duplicate-transitions)
- [1158. State machine — When is a transition table enough?](topics/12-patterns.md#1158-state-machine--when-is-a-transition-table-enough)

### Factories and Builder (10)

**Keywords** factory method · abstract factory · builder · fluent interface · فکتوری · بیلدر

- [1159. Factories — What does a simple factory centralize?](topics/12-patterns.md#1159-factories--what-does-a-simple-factory-centralize)
- [1160. Factories — How does Factory Method vary construction?](topics/12-patterns.md#1160-factories--how-does-factory-method-vary-construction) ★
- [1161. Factories — What does Abstract Factory create?](topics/12-patterns.md#1161-factories--what-does-abstract-factory-create)
- [1162. Factories — Factory or Builder?](topics/12-patterns.md#1162-factories--factory-or-builder)
- [1163. Factories — Why avoid a factory per trivial class?](topics/12-patterns.md#1163-factories--why-avoid-a-factory-per-trivial-class)
- [1164. Builder — Why use a builder?](topics/12-patterns.md#1164-builder--why-use-a-builder)
- [1165. Builder — Where should cross-field validation run?](topics/12-patterns.md#1165-builder--where-should-cross-field-validation-run)
- [1166. Builder — How do you prevent state leaking between builds?](topics/12-patterns.md#1166-builder--how-do-you-prevent-state-leaking-between-builds)
- [1167. Builder — What is a fluent interface?](topics/12-patterns.md#1167-builder--what-is-a-fluent-interface)
- [1168. Builder — When is an options object simpler?](topics/12-patterns.md#1168-builder--when-is-an-options-object-simpler)

### Adapter, Decorator and Proxy (17)

**Keywords** adapter · decorator · proxy · facade · پروکسی · آداپتر · دکوراتور

- [130. How do Strategy, Factory and Adapter differ?](topics/12-patterns.md#130-how-do-strategy-factory-and-adapter-differ) ★
- [131. How do Decorator, Proxy and Facade differ?](topics/12-patterns.md#131-how-do-decorator-proxy-and-facade-differ) ★
- [1169. Adapter — What belongs in an adapter?](topics/12-patterns.md#1169-adapter--what-belongs-in-an-adapter)
- [1170. Adapter — What must stay outside the adapter?](topics/12-patterns.md#1170-adapter--what-must-stay-outside-the-adapter)
- [1171. Adapter — How do you avoid silent conversion errors?](topics/12-patterns.md#1171-adapter--how-do-you-avoid-silent-conversion-errors)
- [1172. Adapter — Object adapter or inheritance?](topics/12-patterns.md#1172-adapter--object-adapter-or-inheritance)
- [1173. Adapter — Adapter or Facade?](topics/12-patterns.md#1173-adapter--adapter-or-facade)
- [1174. Decorator — Why keep the same interface?](topics/12-patterns.md#1174-decorator--why-keep-the-same-interface)
- [1175. Decorator — Does decorator order matter?](topics/12-patterns.md#1175-decorator--does-decorator-order-matter)
- [1176. Decorator — How can decorators hide failure?](topics/12-patterns.md#1176-decorator--how-can-decorators-hide-failure)
- [1177. Decorator — Why avoid unlimited decoration?](topics/12-patterns.md#1177-decorator--why-avoid-unlimited-decoration)
- [1178. Decorator — How does a TypeScript decorator differ?](topics/12-patterns.md#1178-decorator--how-does-a-typescript-decorator-differ)
- [1179. Proxy — What is a virtual proxy?](topics/12-patterns.md#1179-proxy--what-is-a-virtual-proxy)
- [1180. Proxy — What is a protection proxy?](topics/12-patterns.md#1180-proxy--what-is-a-protection-proxy)
- [1181. Proxy — What is a remote proxy?](topics/12-patterns.md#1181-proxy--what-is-a-remote-proxy)
- [1182. Proxy — Why check access before cache lookup?](topics/12-patterns.md#1182-proxy--why-check-access-before-cache-lookup)
- [1183. Proxy — How can a proxy preserve transparency?](topics/12-patterns.md#1183-proxy--how-can-a-proxy-preserve-transparency)

### Command, Chain and Observer (16)

**Keywords** command · chain of responsibility · observer · pub sub · handler · آبزرور · ناظر

- [133. How does Observer differ from Pub/Sub?](topics/12-patterns.md#133-how-does-observer-differ-from-pubsub) ★
- [1184. Command — What does a command encapsulate?](topics/12-patterns.md#1184-command--what-does-a-command-encapsulate)
- [1185. Command — Why separate command and handler?](topics/12-patterns.md#1185-command--why-separate-command-and-handler)
- [1186. Command — What makes a queued command safe to retry?](topics/12-patterns.md#1186-command--what-makes-a-queued-command-safe-to-retry)
- [1187. Command — Can every command support undo?](topics/12-patterns.md#1187-command--can-every-command-support-undo)
- [1188. Command — Command or event?](topics/12-patterns.md#1188-command--command-or-event)
- [1189. Chain of Responsibility — How does a chain reduce coupling?](topics/12-patterns.md#1189-chain-of-responsibility--how-does-a-chain-reduce-coupling)
- [1190. Chain of Responsibility — How does ordering affect cost?](topics/12-patterns.md#1190-chain-of-responsibility--how-does-ordering-affect-cost)
- [1191. Chain of Responsibility — Must every handler run?](topics/12-patterns.md#1191-chain-of-responsibility--must-every-handler-run)
- [1192. Chain of Responsibility — What is the default for unhandled authorization?](topics/12-patterns.md#1192-chain-of-responsibility--what-is-the-default-for-unhandled-authorization)
- [1193. Chain of Responsibility — How do you debug a chain?](topics/12-patterns.md#1193-chain-of-responsibility--how-do-you-debug-a-chain)
- [1194. Observer lifecycle — Who owns unsubscribe?](topics/12-patterns.md#1194-observer-lifecycle--who-owns-unsubscribe)
- [1195. Observer lifecycle — Why can synchronous observers add latency?](topics/12-patterns.md#1195-observer-lifecycle--why-can-synchronous-observers-add-latency)
- [1196. Observer lifecycle — How do you isolate observer failures?](topics/12-patterns.md#1196-observer-lifecycle--how-do-you-isolate-observer-failures)
- [1197. Observer lifecycle — Why avoid hidden ordering dependencies?](topics/12-patterns.md#1197-observer-lifecycle--why-avoid-hidden-ordering-dependencies)
- [1198. Observer lifecycle — What is a one-shot listener?](topics/12-patterns.md#1198-observer-lifecycle--what-is-a-one-shot-listener)

### Repository, Unit of Work and Singleton (10)

**Keywords** repository · unit of work · specification · singleton · ریپازیتوری · سینگلتون

- [1199. Repository — What should a domain repository expose?](topics/12-patterns.md#1199-repository--what-should-a-domain-repository-expose)
- [1200. Repository — What is Unit of Work?](topics/12-patterns.md#1200-repository--what-is-unit-of-work) ★
- [1201. Repository — Why avoid a generic CRUD wrapper everywhere?](topics/12-patterns.md#1201-repository--why-avoid-a-generic-crud-wrapper-everywhere)
- [1202. Repository — Should reports load full aggregates?](topics/12-patterns.md#1202-repository--should-reports-load-full-aggregates)
- [1203. Repository — What is the Specification pattern?](topics/12-patterns.md#1203-repository--what-is-the-specification-pattern)
- [1204. Singleton — What does a process singleton guarantee?](topics/12-patterns.md#1204-singleton--what-does-a-process-singleton-guarantee) ★
- [1205. Singleton — Why avoid request data in singleton fields?](topics/12-patterns.md#1205-singleton--why-avoid-request-data-in-singleton-fields)
- [1206. Singleton — Why prefer container-managed lifetime?](topics/12-patterns.md#1206-singleton--why-prefer-container-managed-lifetime)
- [1207. Singleton — How do you enforce cluster-wide uniqueness?](topics/12-patterns.md#1207-singleton--how-do-you-enforce-cluster-wide-uniqueness)
- [1208. Singleton — When is sharing a client appropriate?](topics/12-patterns.md#1208-singleton--when-is-sharing-a-client-appropriate)

### Template and modular design (11)

**Keywords** template method · modular architecture · module boundary · coupling · cohesion · ماژول · وابستگی

- [132. How do you enforce module boundaries?](topics/12-patterns.md#132-how-do-you-enforce-module-boundaries) ★
- [1209. Template Method — What does the template fix?](topics/12-patterns.md#1209-template-method--what-does-the-template-fix)
- [1210. Template Method — Which operations should vary?](topics/12-patterns.md#1210-template-method--which-operations-should-vary)
- [1211. Template Method — Why prefer composition over a deep hierarchy?](topics/12-patterns.md#1211-template-method--why-prefer-composition-over-a-deep-hierarchy)
- [1212. Template Method — When is a pipeline clearer?](topics/12-patterns.md#1212-template-method--when-is-a-pipeline-clearer)
- [1213. Template Method — How do you report partial import failures?](topics/12-patterns.md#1213-template-method--how-do-you-report-partial-import-failures)
- [1214. Module API — Why define a public entry point?](topics/12-patterns.md#1214-module-api--why-define-a-public-entry-point)
- [1215. Module API — How do barrel files create cycles?](topics/12-patterns.md#1215-module-api--how-do-barrel-files-create-cycles)
- [1216. Module API — What is dependency direction enforcement?](topics/12-patterns.md#1216-module-api--what-is-dependency-direction-enforcement)
- [1217. Module API — When should a shared module be split?](topics/12-patterns.md#1217-module-api--when-should-a-shared-module-be-split)
- [1218. Module API — How do you detect a god service?](topics/12-patterns.md#1218-module-api--how-do-you-detect-a-god-service)

## Node.js Performance

### Latency and profiling (12)

**Keywords** p95 · p99 · latency · throughput · CPU profile · flame graph · تاخیر · پروفایل

- [134. Where do you start when a Node.js API slows down?](topics/13-performance.md#134-where-do-you-start-when-a-nodejs-api-slows-down-) ★
- [138. How do p99 latency, throughput and average response time differ?](topics/13-performance.md#138-how-do-p99-latency-throughput-and-average-response-time-differ) ★
- [1219. Latency analysis — Why measure percentiles by endpoint?](topics/13-performance.md#1219-latency-analysis--why-measure-percentiles-by-endpoint)
- [1220. Latency analysis — Can you average p99 across pods?](topics/13-performance.md#1220-latency-analysis--can-you-average-p99-across-pods)
- [1221. Latency analysis — How do you isolate queue time?](topics/13-performance.md#1221-latency-analysis--how-do-you-isolate-queue-time)
- [1222. Latency analysis — Why measure client latency?](topics/13-performance.md#1222-latency-analysis--why-measure-client-latency)
- [1223. Latency analysis — Which errors belong in a latency report?](topics/13-performance.md#1223-latency-analysis--which-errors-belong-in-a-latency-report)
- [1224. Node profiling — Why can one core limit a Node service?](topics/13-performance.md#1224-node-profiling--why-can-one-core-limit-a-node-service)
- [1225. Node profiling — What does a CPU profile capture?](topics/13-performance.md#1225-node-profiling--what-does-a-cpu-profile-capture)
- [1226. Node profiling — What does flame graph width represent?](topics/13-performance.md#1226-node-profiling--what-does-flame-graph-width-represent)
- [1227. Node profiling — Self time or total time?](topics/13-performance.md#1227-node-profiling--self-time-or-total-time)
- [1228. Node profiling — How do you validate a CPU optimization?](topics/13-performance.md#1228-node-profiling--how-do-you-validate-a-cpu-optimization)

### Event loop and worker pools (17)

**Keywords** event loop · ELU · libuv · worker thread · cluster · CPU bound · ایونت لوپ · ورکر

- [135. How do worker threads, cluster and libuv differ?](topics/13-performance.md#135-how-do-worker-threads-cluster-and-libuv-differ) ★
- [137. Why does async code still block the event loop?](topics/13-performance.md#137-why-does-async-code-still-block-the-event-loop) ★
- [1229. Event loop metrics — What is event loop delay?](topics/13-performance.md#1229-event-loop-metrics--what-is-event-loop-delay) ★
- [1230. Event loop metrics — What is event loop utilization?](topics/13-performance.md#1230-event-loop-metrics--what-is-event-loop-utilization)
- [1231. Event loop metrics — How do you measure loop lag?](topics/13-performance.md#1231-event-loop-metrics--how-do-you-measure-loop-lag)
- [1232. Event loop metrics — Why can GC cause lag?](topics/13-performance.md#1232-event-loop-metrics--why-can-gc-cause-lag)
- [1233. Event loop metrics — How do you reduce long callbacks?](topics/13-performance.md#1233-event-loop-metrics--how-do-you-reduce-long-callbacks)
- [1234. libuv pool — Which tasks commonly use the pool?](topics/13-performance.md#1234-libuv-pool--which-tasks-commonly-use-the-pool) ★
- [1235. libuv pool — Does every socket consume a thread?](topics/13-performance.md#1235-libuv-pool--does-every-socket-consume-a-thread)
- [1236. libuv pool — Why can unrelated APIs compete?](topics/13-performance.md#1236-libuv-pool--why-can-unrelated-apis-compete)
- [1237. libuv pool — When should pool size change?](topics/13-performance.md#1237-libuv-pool--when-should-pool-size-change)
- [1238. libuv pool — How do you protect short tasks?](topics/13-performance.md#1238-libuv-pool--how-do-you-protect-short-tasks)
- [1239. Worker threads — Why use a worker pool?](topics/13-performance.md#1239-worker-threads--why-use-a-worker-pool)
- [1240. Worker threads — How many workers should run?](topics/13-performance.md#1240-worker-threads--how-many-workers-should-run)
- [1241. Worker threads — What does structured clone cost?](topics/13-performance.md#1241-worker-threads--what-does-structured-clone-cost)
- [1242. Worker threads — When can a transfer list help?](topics/13-performance.md#1242-worker-threads--when-can-a-transfer-list-help)
- [1243. Worker threads — What if a worker exits mid-job?](topics/13-performance.md#1243-worker-threads--what-if-a-worker-exits-mid-job)

### Heap, GC and memory (10)

**Keywords** heap · GC · RSS · heapUsed · heap snapshot · memory leak · buffer · نشت حافظه · مموری لیک

- [1244. Heap diagnostics — Why compare post-GC baselines?](topics/13-performance.md#1244-heap-diagnostics--why-compare-post-gc-baselines)
- [1245. Heap diagnostics — RSS or heapUsed?](topics/13-performance.md#1245-heap-diagnostics--rss-or-heapused) ★
- [1246. Heap diagnostics — What is retained size?](topics/13-performance.md#1246-heap-diagnostics--what-is-retained-size)
- [1247. Heap diagnostics — How do you compare heap snapshots?](topics/13-performance.md#1247-heap-diagnostics--how-do-you-compare-heap-snapshots)
- [1248. Heap diagnostics — Why isolate heap snapshots?](topics/13-performance.md#1248-heap-diagnostics--why-isolate-heap-snapshots)
- [1249. Allocation pressure — What is allocation rate?](topics/13-performance.md#1249-allocation-pressure--what-is-allocation-rate)
- [1250. Allocation pressure — Why can short-lived allocations hurt?](topics/13-performance.md#1250-allocation-pressure--why-can-short-lived-allocations-hurt)
- [1251. Allocation pressure — How do you reduce object churn?](topics/13-performance.md#1251-allocation-pressure--how-do-you-reduce-object-churn)
- [1252. Allocation pressure — Why not increase heap size blindly?](topics/13-performance.md#1252-allocation-pressure--why-not-increase-heap-size-blindly)
- [1253. Allocation pressure — Can a small buffer retain a large allocation?](topics/13-performance.md#1253-allocation-pressure--can-a-small-buffer-retain-a-large-allocation)

### Streams and serialization (16)

**Keywords** stream · backpressure · highWaterMark · pipeline · JSON · NDJSON · compression · استریم · فشرده سازی

- [136. How do you stream multi-gigabyte files with bounded memory?](topics/13-performance.md#136-how-do-you-stream-multi-gigabyte-files-with-bounded-memory) ★
- [1254. Stream internals — What does highWaterMark control?](topics/13-performance.md#1254-stream-internals--what-does-highwatermark-control)
- [1255. Stream internals — What changes in object mode?](topics/13-performance.md#1255-stream-internals--what-changes-in-object-mode)
- [1256. Stream internals — What does write returning false mean?](topics/13-performance.md#1256-stream-internals--what-does-write-returning-false-mean)
- [1257. Stream internals — Why use pipeline instead of manual piping?](topics/13-performance.md#1257-stream-internals--why-use-pipeline-instead-of-manual-piping)
- [1258. Stream internals — How do you stop work after disconnect?](topics/13-performance.md#1258-stream-internals--how-do-you-stop-work-after-disconnect)
- [1259. Serialization — Why can JSON.stringify block requests?](topics/13-performance.md#1259-serialization--why-can-jsonstringify-block-requests)
- [1260. Serialization — How do you reduce serialization cost?](topics/13-performance.md#1260-serialization--how-do-you-reduce-serialization-cost)
- [1261. Serialization — Why stream large JSON as NDJSON?](topics/13-performance.md#1261-serialization--why-stream-large-json-as-ndjson)
- [1262. Serialization — How do you handle accidental circular data?](topics/13-performance.md#1262-serialization--how-do-you-handle-accidental-circular-data)
- [1263. Serialization — How do you measure payload improvement?](topics/13-performance.md#1263-serialization--how-do-you-measure-payload-improvement)
- [1309. Compression — Which payloads benefit most?](topics/13-performance.md#1309-compression--which-payloads-benefit-most)
- [1310. Compression — Why set a minimum compression size?](topics/13-performance.md#1310-compression--why-set-a-minimum-compression-size)
- [1311. Compression — Where can static assets be compressed?](topics/13-performance.md#1311-compression--where-can-static-assets-be-compressed)
- [1312. Compression — Why vary by Accept-Encoding?](topics/13-performance.md#1312-compression--why-vary-by-accept-encoding)
- [1313. Compression — How do you choose compression level?](topics/13-performance.md#1313-compression--how-do-you-choose-compression-level)

### HTTP and database pools (10)

**Keywords** keep alive · connection pooling · pool timeout · SQL · N+1 · کانکشن

- [1264. HTTP connection reuse — Why reuse TCP connections?](topics/13-performance.md#1264-http-connection-reuse--why-reuse-tcp-connections)
- [1265. HTTP connection reuse — How do you bound sockets per origin?](topics/13-performance.md#1265-http-connection-reuse--how-do-you-bound-sockets-per-origin)
- [1266. HTTP connection reuse — What causes a stale keep-alive socket?](topics/13-performance.md#1266-http-connection-reuse--what-causes-a-stale-keep-alive-socket)
- [1267. HTTP connection reuse — Why consume or cancel response bodies?](topics/13-performance.md#1267-http-connection-reuse--why-consume-or-cancel-response-bodies)
- [1268. HTTP connection reuse — Connect timeout or total deadline?](topics/13-performance.md#1268-http-connection-reuse--connect-timeout-or-total-deadline)
- [1269. Database bottlenecks — What is the first pool metric to inspect?](topics/13-performance.md#1269-database-bottlenecks--what-is-the-first-pool-metric-to-inspect) ★
- [1270. Database bottlenecks — How do you find a leaked client?](topics/13-performance.md#1270-database-bottlenecks--how-do-you-find-a-leaked-client)
- [1271. Database bottlenecks — Why can an idle transaction hurt throughput?](topics/13-performance.md#1271-database-bottlenecks--why-can-an-idle-transaction-hurt-throughput)
- [1272. Database bottlenecks — Can fewer concurrent queries be faster?](topics/13-performance.md#1272-database-bottlenecks--can-fewer-concurrent-queries-be-faster)
- [1273. Database bottlenecks — How do you distinguish N+1 from slow SQL?](topics/13-performance.md#1273-database-bottlenecks--how-do-you-distinguish-n1-from-slow-sql)

### Batch processing and parallel fan-out (10)

**Keywords** batch · CSV · parallel · fanout · critical path · پردازش دسته ای · موازی

- [1274. Batch processing — Why not load the entire input?](topics/13-performance.md#1274-batch-processing--why-not-load-the-entire-input)
- [1275. Batch processing — How do you choose batch size?](topics/13-performance.md#1275-batch-processing--how-do-you-choose-batch-size)
- [1276. Batch processing — Why avoid one transaction per record?](topics/13-performance.md#1276-batch-processing--why-avoid-one-transaction-per-record)
- [1277. Batch processing — How do you resume after failure?](topics/13-performance.md#1277-batch-processing--how-do-you-resume-after-failure)
- [1278. Batch processing — How do you isolate bad records?](topics/13-performance.md#1278-batch-processing--how-do-you-isolate-bad-records)
- [1279. Parallel fan-out — What is the ideal serial latency?](topics/13-performance.md#1279-parallel-fan-out--what-is-the-ideal-serial-latency)
- [1280. Parallel fan-out — What is the ideal parallel latency?](topics/13-performance.md#1280-parallel-fan-out--what-is-the-ideal-parallel-latency)
- [1281. Parallel fan-out — Why can fan-out increase tail latency?](topics/13-performance.md#1281-parallel-fan-out--why-can-fan-out-increase-tail-latency)
- [1282. Parallel fan-out — What is the critical path?](topics/13-performance.md#1282-parallel-fan-out--what-is-the-critical-path)
- [1283. Parallel fan-out — When can redundant requests help?](topics/13-performance.md#1283-parallel-fan-out--when-can-redundant-requests-help)

### Load testing and capacity (10)

**Keywords** load testing · stress · throughput · saturation · coordinated omission · تست بار · ظرفیت

- [1284. Load testing — What is an open workload model?](topics/13-performance.md#1284-load-testing--what-is-an-open-workload-model) ★
- [1285. Load testing — What is coordinated omission?](topics/13-performance.md#1285-load-testing--what-is-coordinated-omission)
- [1286. Load testing — Why include a warm-up phase?](topics/13-performance.md#1286-load-testing--why-include-a-warm-up-phase)
- [1287. Load testing — Why model realistic data skew?](topics/13-performance.md#1287-load-testing--why-model-realistic-data-skew)
- [1288. Load testing — How do you detect a generator bottleneck?](topics/13-performance.md#1288-load-testing--how-do-you-detect-a-generator-bottleneck)
- [1289. Capacity limits — What is the CPU throughput ceiling?](topics/13-performance.md#1289-capacity-limits--what-is-the-cpu-throughput-ceiling)
- [1290. Capacity limits — Why leave headroom?](topics/13-performance.md#1290-capacity-limits--why-leave-headroom)
- [1291. Capacity limits — What is the saturation knee?](topics/13-performance.md#1291-capacity-limits--what-is-the-saturation-knee)
- [1292. Capacity limits — How does a bounded queue help?](topics/13-performance.md#1292-capacity-limits--how-does-a-bounded-queue-help)
- [1293. Capacity limits — Why can retries worsen overload?](topics/13-performance.md#1293-capacity-limits--why-can-retries-worsen-overload)

### Logging, regressions and complexity (15)

**Keywords** logging · performance regression · benchmark · algorithmic complexity · Map · پیچیدگی · لاگ

- [1294. Logging overhead — Why can logging slow a hot path?](topics/13-performance.md#1294-logging-overhead--why-can-logging-slow-a-hot-path)
- [1295. Logging overhead — What should high-rate logs contain?](topics/13-performance.md#1295-logging-overhead--what-should-high-rate-logs-contain)
- [1296. Logging overhead — When is sampling appropriate?](topics/13-performance.md#1296-logging-overhead--when-is-sampling-appropriate)
- [1297. Logging overhead — How do you bound logging buffers?](topics/13-performance.md#1297-logging-overhead--how-do-you-bound-logging-buffers)
- [1298. Logging overhead — How do you measure instrumentation overhead?](topics/13-performance.md#1298-logging-overhead--how-do-you-measure-instrumentation-overhead)
- [1299. Performance regressions — How do you isolate a release regression?](topics/13-performance.md#1299-performance-regressions--how-do-you-isolate-a-release-regression)
- [1300. Performance regressions — Why compare query counts per request?](topics/13-performance.md#1300-performance-regressions--why-compare-query-counts-per-request)
- [1301. Performance regressions — Why inspect dependency versions?](topics/13-performance.md#1301-performance-regressions--why-inspect-dependency-versions)
- [1302. Performance regressions — When is a microbenchmark misleading?](topics/13-performance.md#1302-performance-regressions--when-is-a-microbenchmark-misleading)
- [1303. Performance regressions — How do you prevent recurrence?](topics/13-performance.md#1303-performance-regressions--how-do-you-prevent-recurrence)
- [1304. Algorithmic bottlenecks — What is the naive complexity?](topics/13-performance.md#1304-algorithmic-bottlenecks--what-is-the-naive-complexity)
- [1305. Algorithmic bottlenecks — How does a Map improve this?](topics/13-performance.md#1305-algorithmic-bottlenecks--how-does-a-map-improve-this)
- [1306. Algorithmic bottlenecks — What is the memory trade-off?](topics/13-performance.md#1306-algorithmic-bottlenecks--what-is-the-memory-trade-off)
- [1307. Algorithmic bottlenecks — When should the database perform the join?](topics/13-performance.md#1307-algorithmic-bottlenecks--when-should-the-database-perform-the-join)
- [1308. Algorithmic bottlenecks — How do you preserve duplicate relationships?](topics/13-performance.md#1308-algorithmic-bottlenecks--how-do-you-preserve-duplicate-relationships)

## Web Security

### Authentication and account recovery (11)

**Keywords** authentication · MFA · passkey · account recovery · rate limit · احراز هویت · بازیابی حساب

- [139. How do authentication and authorization differ?](topics/14-security.md#139-how-do-authentication-and-authorization-differ) ★
- [1314. Authentication design — When should you require step-up authentication?](topics/14-security.md#1314-authentication-design--when-should-you-require-step-up-authentication)
- [1315. Authentication design — What makes factors independent?](topics/14-security.md#1315-authentication-design--what-makes-factors-independent)
- [1316. Authentication design — Why support phishing-resistant sign-in?](topics/14-security.md#1316-authentication-design--why-support-phishing-resistant-sign-in)
- [1317. Authentication design — Why protect account recovery equally?](topics/14-security.md#1317-authentication-design--why-protect-account-recovery-equally)
- [1318. Authentication design — How do you measure login reliability?](topics/14-security.md#1318-authentication-design--how-do-you-measure-login-reliability)
- [1324. Account recovery — Why use a generic reset response?](topics/14-security.md#1324-account-recovery--why-use-a-generic-reset-response)
- [1325. Account recovery — What should a reset token be bound to?](topics/14-security.md#1325-account-recovery--what-should-a-reset-token-be-bound-to)
- [1326. Account recovery — How do you enforce one-time use?](topics/14-security.md#1326-account-recovery--how-do-you-enforce-one-time-use)
- [1327. Account recovery — What happens to active sessions?](topics/14-security.md#1327-account-recovery--what-happens-to-active-sessions)
- [1328. Account recovery — Why rate-limit reset delivery?](topics/14-security.md#1328-account-recovery--why-rate-limit-reset-delivery)

### Passwords and session cookies (11)

**Keywords** password · hash · salt · Argon2id · bcrypt · HttpOnly · SameSite · Secure · رمز عبور · کوکی

- [142. How should an application store passwords?](topics/14-security.md#142-how-should-an-application-store-passwords) ★
- [1319. Password handling — Why hash instead of reversible storage?](topics/14-security.md#1319-password-handling--why-hash-instead-of-reversible-storage)
- [1320. Password handling — What is a salt for?](topics/14-security.md#1320-password-handling--what-is-a-salt-for)
- [1321. Password handling — How do you upgrade password settings?](topics/14-security.md#1321-password-handling--how-do-you-upgrade-password-settings)
- [1322. Password handling — Why allow password managers?](topics/14-security.md#1322-password-handling--why-allow-password-managers)
- [1323. Password handling — What should never enter telemetry?](topics/14-security.md#1323-password-handling--what-should-never-enter-telemetry)
- [1329. Session cookies — What does HttpOnly protect?](topics/14-security.md#1329-session-cookies--what-does-httponly-protect) ★
- [1330. Session cookies — What does Secure enforce?](topics/14-security.md#1330-session-cookies--what-does-secure-enforce)
- [1331. Session cookies — What does SameSite control?](topics/14-security.md#1331-session-cookies--what-does-samesite-control)
- [1332. Session cookies — Why regenerate a session ID after login?](topics/14-security.md#1332-session-cookies--why-regenerate-a-session-id-after-login)
- [1333. Session cookies — Absolute timeout or idle timeout?](topics/14-security.md#1333-session-cookies--absolute-timeout-or-idle-timeout)

### JWT and OAuth (16)

**Keywords** JWT · access token · refresh token · OAuth · OIDC · PKCE · توکن · اکسس توکن

- [140. What should you validate in a JWT?](topics/14-security.md#140-what-should-you-validate-in-a-jwt) ★
- [1334. Token lifecycle — Why separate access and refresh tokens?](topics/14-security.md#1334-token-lifecycle--why-separate-access-and-refresh-tokens)
- [1335. Token lifecycle — What is refresh rotation?](topics/14-security.md#1335-token-lifecycle--what-is-refresh-rotation) ★
- [1336. Token lifecycle — What if a rotated token reappears?](topics/14-security.md#1336-token-lifecycle--what-if-a-rotated-token-reappears)
- [1337. Token lifecycle — How do concurrent refresh requests interact?](topics/14-security.md#1337-token-lifecycle--how-do-concurrent-refresh-requests-interact)
- [1338. Token lifecycle — Where should mobile credentials live?](topics/14-security.md#1338-token-lifecycle--where-should-mobile-credentials-live)
- [1339. JWT validation — Why validate audience?](topics/14-security.md#1339-jwt-validation--why-validate-audience)
- [1340. JWT validation — What does issuer validation establish?](topics/14-security.md#1340-jwt-validation--what-does-issuer-validation-establish)
- [1341. JWT validation — How do exp and nbf differ?](topics/14-security.md#1341-jwt-validation--how-do-exp-and-nbf-differ)
- [1342. JWT validation — Where should verification keys originate?](topics/14-security.md#1342-jwt-validation--where-should-verification-keys-originate)
- [1343. JWT validation — Why minimize token claims?](topics/14-security.md#1343-jwt-validation--why-minimize-token-claims)
- [1344. OAuth and OIDC — OAuth or OpenID Connect?](topics/14-security.md#1344-oauth-and-oidc--oauth-or-openid-connect) ★
- [1345. OAuth and OIDC — ID token or access token?](topics/14-security.md#1345-oauth-and-oidc--id-token-or-access-token)
- [1346. OAuth and OIDC — Why use authorization code with PKCE?](topics/14-security.md#1346-oauth-and-oidc--why-use-authorization-code-with-pkce)
- [1347. OAuth and OIDC — Why constrain redirect URIs?](topics/14-security.md#1347-oauth-and-oidc--why-constrain-redirect-uris)
- [1348. OAuth and OIDC — What are state and nonce for?](topics/14-security.md#1348-oauth-and-oidc--what-are-state-and-nonce-for)

### Authorization and tenancy (10)

**Keywords** authorization · RBAC · ABAC · least privilege · BOLA · IDOR · tenant isolation · مجوز · سطح دسترسی

- [1349. Authorization models — When does RBAC suffice?](topics/14-security.md#1349-authorization-models--when-does-rbac-suffice)
- [1350. Authorization models — When does ABAC fit better?](topics/14-security.md#1350-authorization-models--when-does-abac-fit-better)
- [1351. Authorization models — What is least privilege?](topics/14-security.md#1351-authorization-models--what-is-least-privilege)
- [1352. Authorization models — What does deny by default mean?](topics/14-security.md#1352-authorization-models--what-does-deny-by-default-mean)
- [1353. Authorization models — Why separate approval and initiation?](topics/14-security.md#1353-authorization-models--why-separate-approval-and-initiation)
- [1354. Object authorization — Why is an opaque ID insufficient?](topics/14-security.md#1354-object-authorization--why-is-an-opaque-id-insufficient)
- [1355. Object authorization — Where do you enforce tenant isolation?](topics/14-security.md#1355-object-authorization--where-do-you-enforce-tenant-isolation) ★
- [1356. Object authorization — How do you scope list endpoints?](topics/14-security.md#1356-object-authorization--how-do-you-scope-list-endpoints)
- [1357. Object authorization — How do you prevent excessive property exposure?](topics/14-security.md#1357-object-authorization--how-do-you-prevent-excessive-property-exposure)
- [1358. Object authorization — How do you test revoked access?](topics/14-security.md#1358-object-authorization--how-do-you-test-revoked-access)

### CORS, CSRF and XSS (16)

**Keywords** CORS · CSRF · XSS · origin · preflight · CSP · امنیت مرورگر

- [141. How do CORS, CSRF and XSS differ?](topics/14-security.md#141-how-do-cors-csrf-and-xss-differ) ★
- [1359. Browser boundaries — What is an origin?](topics/14-security.md#1359-browser-boundaries--what-is-an-origin)
- [1360. Browser boundaries — What is a preflight?](topics/14-security.md#1360-browser-boundaries--what-is-a-preflight)
- [1361. Browser boundaries — Why specify explicit credentialed origins?](topics/14-security.md#1361-browser-boundaries--why-specify-explicit-credentialed-origins)
- [1362. Browser boundaries — Does CORS authenticate API clients?](topics/14-security.md#1362-browser-boundaries--does-cors-authenticate-api-clients)
- [1363. Browser boundaries — When should Vary Origin be sent?](topics/14-security.md#1363-browser-boundaries--when-should-vary-origin-be-sent)
- [1364. CSRF protection — When is CSRF relevant?](topics/14-security.md#1364-csrf-protection--when-is-csrf-relevant)
- [1365. CSRF protection — How does an anti-CSRF token help?](topics/14-security.md#1365-csrf-protection--how-does-an-anti-csrf-token-help)
- [1366. CSRF protection — Why keep GET free of state changes?](topics/14-security.md#1366-csrf-protection--why-keep-get-free-of-state-changes)
- [1367. CSRF protection — Is SameSite enough on its own?](topics/14-security.md#1367-csrf-protection--is-samesite-enough-on-its-own)
- [1368. CSRF protection — Where do you check request origin?](topics/14-security.md#1368-csrf-protection--where-do-you-check-request-origin)
- [1369. Output safety — Why does escaping depend on context?](topics/14-security.md#1369-output-safety--why-does-escaping-depend-on-context)
- [1370. Output safety — What is a safe default for plain text?](topics/14-security.md#1370-output-safety--what-is-a-safe-default-for-plain-text)
- [1371. Output safety — What if users need rich text?](topics/14-security.md#1371-output-safety--what-if-users-need-rich-text)
- [1372. Output safety — What does CSP add?](topics/14-security.md#1372-output-safety--what-does-csp-add)
- [1373. Output safety — How do you handle user-provided links?](topics/14-security.md#1373-output-safety--how-do-you-handle-user-provided-links)

### Validation, SQL and file safety (16)

**Keywords** SQL injection · validation · upload · SSRF · input · allowlist · تزریق اس کیو ال · اعتبارسنجی · آپلود

- [143. How do you prevent SQL injection in QueryBuilder?](topics/14-security.md#143-how-do-you-prevent-sql-injection-in-querybuilder) ★
- [1374. Input validation — Validation or sanitization?](topics/14-security.md#1374-input-validation--validation-or-sanitization)
- [1375. Input validation — Where should size limits apply?](topics/14-security.md#1375-input-validation--where-should-size-limits-apply)
- [1376. Input validation — Why allowlist writable properties?](topics/14-security.md#1376-input-validation--why-allowlist-writable-properties) ★
- [1377. Input validation — How should dynamic sort fields work?](topics/14-security.md#1377-input-validation--how-should-dynamic-sort-fields-work)
- [1378. Input validation — Why retain database constraints?](topics/14-security.md#1378-input-validation--why-retain-database-constraints)
- [1379. File safety — Why distrust a supplied MIME type?](topics/14-security.md#1379-file-safety--why-distrust-a-supplied-mime-type)
- [1380. File safety — How do you choose a storage filename?](topics/14-security.md#1380-file-safety--how-do-you-choose-a-storage-filename)
- [1381. File safety — Where should unreviewed files live?](topics/14-security.md#1381-file-safety--where-should-unreviewed-files-live)
- [1382. File safety — How do you authorize download?](topics/14-security.md#1382-file-safety--how-do-you-authorize-download)
- [1383. File safety — Why bound processing after upload?](topics/14-security.md#1383-file-safety--why-bound-processing-after-upload)
- [1384. Outbound requests — Why avoid arbitrary destination URLs?](topics/14-security.md#1384-outbound-requests--why-avoid-arbitrary-destination-urls)
- [1385. Outbound requests — Where does egress policy help?](topics/14-security.md#1385-outbound-requests--where-does-egress-policy-help)
- [1386. Outbound requests — Why control redirects on server requests?](topics/14-security.md#1386-outbound-requests--why-control-redirects-on-server-requests)
- [1387. Outbound requests — What limits should a fetch have?](topics/14-security.md#1387-outbound-requests--what-limits-should-a-fetch-have)
- [1388. Outbound requests — How do you handle provider credentials?](topics/14-security.md#1388-outbound-requests--how-do-you-handle-provider-credentials)

### Secrets, auditing and threat modeling (20)

**Keywords** secret rotation · audit log · SBOM · supply chain · threat model · مدیریت اسرار · حسابرسی

- [1389. Secrets management — Why separate environment credentials?](topics/14-security.md#1389-secrets-management--why-separate-environment-credentials)
- [1390. Secrets management — Where should application secrets be delivered?](topics/14-security.md#1390-secrets-management--where-should-application-secrets-be-delivered)
- [1391. Secrets management — Why prefer short-lived credentials?](topics/14-security.md#1391-secrets-management--why-prefer-short-lived-credentials)
- [1392. Secrets management — What is the first response to a disclosed key?](topics/14-security.md#1392-secrets-management--what-is-the-first-response-to-a-disclosed-key)
- [1393. Secrets management — How do you verify rotation?](topics/14-security.md#1393-secrets-management--how-do-you-verify-rotation)
- [1394. Security logging — What belongs in an audit event?](topics/14-security.md#1394-security-logging--what-belongs-in-an-audit-event)
- [1395. Security logging — Why avoid complete request headers?](topics/14-security.md#1395-security-logging--why-avoid-complete-request-headers)
- [1396. Security logging — How do you preserve log integrity?](topics/14-security.md#1396-security-logging--how-do-you-preserve-log-integrity)
- [1397. Security logging — What should trigger an alert?](topics/14-security.md#1397-security-logging--what-should-trigger-an-alert)
- [1398. Security logging — Why synchronize clocks?](topics/14-security.md#1398-security-logging--why-synchronize-clocks)
- [1399. Supply chain — What does a lockfile guarantee?](topics/14-security.md#1399-supply-chain--what-does-a-lockfile-guarantee)
- [1400. Supply chain — What is an SBOM?](topics/14-security.md#1400-supply-chain--what-is-an-sbom)
- [1401. Supply chain — How do you prioritize a dependency fix?](topics/14-security.md#1401-supply-chain--how-do-you-prioritize-a-dependency-fix)
- [1402. Supply chain — Why isolate CI permissions?](topics/14-security.md#1402-supply-chain--why-isolate-ci-permissions)
- [1403. Supply chain — How do you ship a patched image?](topics/14-security.md#1403-supply-chain--how-do-you-ship-a-patched-image)
- [1404. Threat modeling — What is a trust boundary?](topics/14-security.md#1404-threat-modeling--what-is-a-trust-boundary)
- [1405. Threat modeling — Which assets need explicit protection?](topics/14-security.md#1405-threat-modeling--which-assets-need-explicit-protection)
- [1406. Threat modeling — How do you prioritize controls?](topics/14-security.md#1406-threat-modeling--how-do-you-prioritize-controls)
- [1407. Threat modeling — How do you verify a control in CI?](topics/14-security.md#1407-threat-modeling--how-do-you-verify-a-control-in-ci)
- [1408. Threat modeling — What is residual risk?](topics/14-security.md#1408-threat-modeling--what-is-residual-risk)

## Testing

### Test strategy and test design (12)

**Keywords** unit test · integration test · E2E · test pyramid · boundary value · تست واحد · تست یکپارچه

- [144. How do unit, integration and end-to-end tests differ?](topics/15-testing.md#144-how-do-unit-integration-and-end-to-end-tests-differ) ★
- [1409. Test strategy — How do you prioritize tests by risk?](topics/15-testing.md#1409-test-strategy--how-do-you-prioritize-tests-by-risk)
- [1410. Test strategy — What belongs in a fast pull request suite?](topics/15-testing.md#1410-test-strategy--what-belongs-in-a-fast-pull-request-suite)
- [1411. Test strategy — Why avoid an E2E-only strategy?](topics/15-testing.md#1411-test-strategy--why-avoid-an-e2e-only-strategy)
- [1412. Test strategy — When is integration more valuable than a unit test?](topics/15-testing.md#1412-test-strategy--when-is-integration-more-valuable-than-a-unit-test)
- [1413. Test strategy — How do you choose critical journeys?](topics/15-testing.md#1413-test-strategy--how-do-you-choose-critical-journeys)
- [1414. Test strategy — What makes a test maintainable?](topics/15-testing.md#1414-test-strategy--what-makes-a-test-maintainable)
- [1415. Test case design — What is boundary value analysis?](topics/15-testing.md#1415-test-case-design--what-is-boundary-value-analysis) ★
- [1416. Test case design — How do equivalence classes reduce test count?](topics/15-testing.md#1416-test-case-design--how-do-equivalence-classes-reduce-test-count)
- [1417. Test case design — When is a decision table useful?](topics/15-testing.md#1417-test-case-design--when-is-a-decision-table-useful)
- [1418. Test case design — How do you test rule precedence?](topics/15-testing.md#1418-test-case-design--how-do-you-test-rule-precedence)
- [1419. Test case design — What does a negative test prove?](topics/15-testing.md#1419-test-case-design--what-does-a-negative-test-prove)

### Unit tests and Jest mocks (16)

**Keywords** Jest · mock · stub · fake · spyOn · mockClear · mockReset · mockRestore · fake timer · ماک · موک

- [146. How do mocks, stubs and fakes differ?](topics/15-testing.md#146-how-do-mocks-stubs-and-fakes-differ) ★
- [1420. Unit tests — What is Arrange Act Assert?](topics/15-testing.md#1420-unit-tests--what-is-arrange-act-assert)
- [1421. Unit tests — Why inject a clock?](topics/15-testing.md#1421-unit-tests--why-inject-a-clock)
- [1422. Unit tests — Should private methods be tested directly?](topics/15-testing.md#1422-unit-tests--should-private-methods-be-tested-directly)
- [1423. Unit tests — When is interaction verification useful?](topics/15-testing.md#1423-unit-tests--when-is-interaction-verification-useful)
- [1424. Unit tests — Why avoid exact assertions on incidental calls?](topics/15-testing.md#1424-unit-tests--why-avoid-exact-assertions-on-incidental-calls)
- [1425. Jest mocks — How do you model successive outcomes?](topics/15-testing.md#1425-jest-mocks--how-do-you-model-successive-outcomes)
- [1426. Jest mocks — What does mockClear remove?](topics/15-testing.md#1426-jest-mocks--what-does-mockclear-remove)
- [1427. Jest mocks — How does mockReset differ?](topics/15-testing.md#1427-jest-mocks--how-does-mockreset-differ)
- [1428. Jest mocks — When is mockRestore appropriate?](topics/15-testing.md#1428-jest-mocks--when-is-mockrestore-appropriate)
- [1429. Jest mocks — Does spyOn call the original implementation?](topics/15-testing.md#1429-jest-mocks--does-spyon-call-the-original-implementation)
- [1430. Async tests — Why await an async assertion?](topics/15-testing.md#1430-async-tests--why-await-an-async-assertion)
- [1431. Async tests — How do you test a rejected promise?](topics/15-testing.md#1431-async-tests--how-do-you-test-a-rejected-promise)
- [1432. Async tests — Why avoid mixing done and returned promises?](topics/15-testing.md#1432-async-tests--why-avoid-mixing-done-and-returned-promises)
- [1433. Async tests — How do fake timers help?](topics/15-testing.md#1433-async-tests--how-do-fake-timers-help)
- [1434. Async tests — Why can pending promises remain after advancing timers?](topics/15-testing.md#1434-async-tests--why-can-pending-promises-remain-after-advancing-timers)

### NestJS and HTTP integration tests (15)

**Keywords** TestingModule · overrideProvider · Supertest · Testcontainers · repository · NestJS · تست نست · تست API

- [1435. Nest testing module — What does compile do?](topics/15-testing.md#1435-nest-testing-module--what-does-compile-do)
- [1436. Nest testing module — How do you replace a payment provider?](topics/15-testing.md#1436-nest-testing-module--how-do-you-replace-a-payment-provider) ★
- [1437. Nest testing module — How do you replace a TypeORM repository?](topics/15-testing.md#1437-nest-testing-module--how-do-you-replace-a-typeorm-repository)
- [1438. Nest testing module — When is module.resolve needed?](topics/15-testing.md#1438-nest-testing-module--when-is-moduleresolve-needed)
- [1439. Nest testing module — When can a test skip TestingModule?](topics/15-testing.md#1439-nest-testing-module--when-can-a-test-skip-testingmodule)
- [1440. Nest HTTP tests — How do you start a Nest test application?](topics/15-testing.md#1440-nest-http-tests--how-do-you-start-a-nest-test-application) ★
- [1441. Nest HTTP tests — Why mirror global pipes from main?](topics/15-testing.md#1441-nest-http-tests--why-mirror-global-pipes-from-main)
- [1442. Nest HTTP tests — What does Supertest exercise?](topics/15-testing.md#1442-nest-http-tests--what-does-supertest-exercise)
- [1443. Nest HTTP tests — When should you override a guard?](topics/15-testing.md#1443-nest-http-tests--when-should-you-override-a-guard)
- [1444. Nest HTTP tests — How do you prevent open handles?](topics/15-testing.md#1444-nest-http-tests--how-do-you-prevent-open-handles)
- [1445. Database integration — Why use the production database engine?](topics/15-testing.md#1445-database-integration--why-use-the-production-database-engine)
- [1446. Database integration — How do test containers help?](topics/15-testing.md#1446-database-integration--how-do-test-containers-help)
- [1447. Database integration — How do you prepare the schema?](topics/15-testing.md#1447-database-integration--how-do-you-prepare-the-schema)
- [1448. Database integration — When does rollback-based cleanup fail?](topics/15-testing.md#1448-database-integration--when-does-rollback-based-cleanup-fail)
- [1449. Database integration — How do parallel workers avoid collisions?](topics/15-testing.md#1449-database-integration--how-do-parallel-workers-avoid-collisions)

### Race conditions and migrations (10)

**Keywords** race condition · concurrency · transaction · optimistic locking · migration · تداخل همزمانی · تست مایگریشن

- [1450. Race condition tests — How do you force a reproducible race?](topics/15-testing.md#1450-race-condition-tests--how-do-you-force-a-reproducible-race)
- [1451. Race condition tests — What should the stock test assert?](topics/15-testing.md#1451-race-condition-tests--what-should-the-stock-test-assert) ★
- [1452. Race condition tests — Why inspect persisted state after a conflict?](topics/15-testing.md#1452-race-condition-tests--why-inspect-persisted-state-after-a-conflict)
- [1453. Race condition tests — How do you test idempotency under concurrency?](topics/15-testing.md#1453-race-condition-tests--how-do-you-test-idempotency-under-concurrency)
- [1454. Race condition tests — How do you test optimistic locking?](topics/15-testing.md#1454-race-condition-tests--how-do-you-test-optimistic-locking)
- [1455. Migration tests — Why test from a populated schema?](topics/15-testing.md#1455-migration-tests--why-test-from-a-populated-schema)
- [1456. Migration tests — How do you verify a backfill?](topics/15-testing.md#1456-migration-tests--how-do-you-verify-a-backfill)
- [1457. Migration tests — How do you simulate interrupted migration?](topics/15-testing.md#1457-migration-tests--how-do-you-simulate-interrupted-migration)
- [1458. Migration tests — How do you test backward compatibility?](topics/15-testing.md#1458-migration-tests--how-do-you-test-backward-compatibility)
- [1459. Migration tests — How do you evaluate lock impact?](topics/15-testing.md#1459-migration-tests--how-do-you-evaluate-lock-impact)

### API and event contract tests (11)

**Keywords** contract test · consumer driven · OpenAPI · broker · retry · outbox · تست قرارداد · تست پیام

- [145. How do you test a message consumer under failure?](topics/15-testing.md#145-how-do-you-test-a-message-consumer-under-failure) ★
- [1460. API contract tests — What is a consumer-driven contract?](topics/15-testing.md#1460-api-contract-tests--what-is-a-consumer-driven-contract) ★
- [1461. API contract tests — What does OpenAPI validation catch?](topics/15-testing.md#1461-api-contract-tests--what-does-openapi-validation-catch)
- [1462. API contract tests — What can schema validation miss?](topics/15-testing.md#1462-api-contract-tests--what-can-schema-validation-miss)
- [1463. API contract tests — How do you test optional fields?](topics/15-testing.md#1463-api-contract-tests--how-do-you-test-optional-fields)
- [1464. API contract tests — When should a provider change be blocked?](topics/15-testing.md#1464-api-contract-tests--when-should-a-provider-change-be-blocked)
- [1465. Message tests — How do you test backward event compatibility?](topics/15-testing.md#1465-message-tests--how-do-you-test-backward-event-compatibility)
- [1466. Message tests — How do you test message reordering?](topics/15-testing.md#1466-message-tests--how-do-you-test-message-reordering)
- [1467. Message tests — What should a poison-message test check?](topics/15-testing.md#1467-message-tests--what-should-a-poison-message-test-check)
- [1468. Message tests — How do you test an outbox relay?](topics/15-testing.md#1468-message-tests--how-do-you-test-an-outbox-relay)
- [1469. Message tests — Why test with an actual broker?](topics/15-testing.md#1469-message-tests--why-test-with-an-actual-broker)

### Property-based tests and coverage (10)

**Keywords** property based · coverage · mutation testing · branch coverage · پوشش تست · تست ویژگی

- [1470. Property-based testing — What is a property?](topics/15-testing.md#1470-property-based-testing--what-is-a-property)
- [1471. Property-based testing — Why test permutation preservation?](topics/15-testing.md#1471-property-based-testing--why-test-permutation-preservation)
- [1472. Property-based testing — What is shrinking?](topics/15-testing.md#1472-property-based-testing--what-is-shrinking)
- [1473. Property-based testing — Why keep the random seed?](topics/15-testing.md#1473-property-based-testing--why-keep-the-random-seed)
- [1474. Property-based testing — What is a metamorphic test?](topics/15-testing.md#1474-property-based-testing--what-is-a-metamorphic-test)
- [1475. Coverage — Line or branch coverage?](topics/15-testing.md#1475-coverage--line-or-branch-coverage)
- [1476. Coverage — Why can high coverage mislead?](topics/15-testing.md#1476-coverage--why-can-high-coverage-mislead) ★
- [1477. Coverage — What is mutation testing?](topics/15-testing.md#1477-coverage--what-is-mutation-testing)
- [1478. Coverage — What does a surviving mutant suggest?](topics/15-testing.md#1478-coverage--what-does-a-surviving-mutant-suggest)
- [1479. Coverage — Which coverage gate matters most?](topics/15-testing.md#1479-coverage--which-coverage-gate-matters-most)

### Load and resilience testing (10)

**Keywords** load test · stress test · spike test · soak test · chaos · تست فشار · تست بار

- [1480. Load tests — What does a smoke load test validate?](topics/15-testing.md#1480-load-tests--what-does-a-smoke-load-test-validate)
- [1481. Load tests — What does a stress test find?](topics/15-testing.md#1481-load-tests--what-does-a-stress-test-find)
- [1482. Load tests — Why run a spike test?](topics/15-testing.md#1482-load-tests--why-run-a-spike-test)
- [1483. Load tests — What does a soak test reveal?](topics/15-testing.md#1483-load-tests--what-does-a-soak-test-reveal)
- [1484. Load tests — How do you define pass criteria?](topics/15-testing.md#1484-load-tests--how-do-you-define-pass-criteria)
- [1485. Resilience tests — How do you validate timeout handling?](topics/15-testing.md#1485-resilience-tests--how-do-you-validate-timeout-handling)
- [1486. Resilience tests — How do you test a circuit breaker?](topics/15-testing.md#1486-resilience-tests--how-do-you-test-a-circuit-breaker)
- [1487. Resilience tests — What does a retry budget test assert?](topics/15-testing.md#1487-resilience-tests--what-does-a-retry-budget-test-assert)
- [1488. Resilience tests — How do you verify graceful degradation?](topics/15-testing.md#1488-resilience-tests--how-do-you-verify-graceful-degradation)
- [1489. Resilience tests — How do you limit experiment impact?](topics/15-testing.md#1489-resilience-tests--how-do-you-limit-experiment-impact)

### Time, isolation and quality leadership (16)

**Keywords** flaky test · test isolation · timezone · fixture · regression · تست ناپایدار · رگرسیون

- [147. How do you diagnose a flaky test?](topics/15-testing.md#147-how-do-you-diagnose-a-flaky-test) ★
- [1490. Time and locale tests — Why fix the test timezone?](topics/15-testing.md#1490-time-and-locale-tests--why-fix-the-test-timezone)
- [1491. Time and locale tests — Which date boundaries matter?](topics/15-testing.md#1491-time-and-locale-tests--which-date-boundaries-matter)
- [1492. Time and locale tests — How do you test exact expiration?](topics/15-testing.md#1492-time-and-locale-tests--how-do-you-test-exact-expiration)
- [1493. Time and locale tests — Why test Unicode normalization?](topics/15-testing.md#1493-time-and-locale-tests--why-test-unicode-normalization)
- [1494. Time and locale tests — How do you test currency rounding?](topics/15-testing.md#1494-time-and-locale-tests--how-do-you-test-currency-rounding)
- [1495. Test isolation — What is a shared fixture hazard?](topics/15-testing.md#1495-test-isolation--what-is-a-shared-fixture-hazard)
- [1496. Test isolation — beforeEach or beforeAll?](topics/15-testing.md#1496-test-isolation--beforeeach-or-beforeall)
- [1497. Test isolation — Why randomize test order occasionally?](topics/15-testing.md#1497-test-isolation--why-randomize-test-order-occasionally)
- [1498. Test isolation — How do you isolate environment variables?](topics/15-testing.md#1498-test-isolation--how-do-you-isolate-environment-variables)
- [1499. Test isolation — Why avoid retry as the only fix?](topics/15-testing.md#1499-test-isolation--why-avoid-retry-as-the-only-fix)
- [1500. Quality leadership — What is the first regression test?](topics/15-testing.md#1500-quality-leadership--what-is-the-first-regression-test)
- [1501. Quality leadership — How do you validate the fix itself?](topics/15-testing.md#1501-quality-leadership--how-do-you-validate-the-fix-itself)
- [1502. Quality leadership — How do you reduce a slow suite?](topics/15-testing.md#1502-quality-leadership--how-do-you-reduce-a-slow-suite)
- [1503. Quality leadership — When should a flaky test be quarantined?](topics/15-testing.md#1503-quality-leadership--when-should-a-flaky-test-be-quarantined)
- [1504. Quality leadership — What should a test review look for?](topics/15-testing.md#1504-quality-leadership--what-should-a-test-review-look-for)

## Git and Version Control

### Git objects and staging (11)

**Keywords** HEAD · index · working tree · git add · git diff · staging · استیج · گیت

- [1505. Git data model — What is the working tree?](topics/16-git.md#1505-git-data-model--what-is-the-working-tree)
- [1506. Git data model — What is the index?](topics/16-git.md#1506-git-data-model--what-is-the-index)
- [1507. Git data model — What does HEAD point to?](topics/16-git.md#1507-git-data-model--what-does-head-point-to)
- [1508. Git data model — Does a commit store a patch?](topics/16-git.md#1508-git-data-model--does-a-commit-store-a-patch)
- [1509. Git data model — What is a branch internally?](topics/16-git.md#1509-git-data-model--what-is-a-branch-internally)
- [1510. Git data model — Why does changing the parent change commit identity?](topics/16-git.md#1510-git-data-model--why-does-changing-the-parent-change-commit-identity)
- [1511. Staging — How do you stage only part of a file?](topics/16-git.md#1511-staging--how-do-you-stage-only-part-of-a-file)
- [1512. Staging — What does plain git diff show?](topics/16-git.md#1512-staging--what-does-plain-git-diff-show)
- [1513. Staging — How do you inspect the next commit?](topics/16-git.md#1513-staging--how-do-you-inspect-the-next-commit)
- [1514. Staging — Why can a file be staged and unstaged simultaneously?](topics/16-git.md#1514-staging--why-can-a-file-be-staged-and-unstaged-simultaneously)
- [1515. Staging — How do you unstage without losing edits?](topics/16-git.md#1515-staging--how-do-you-unstage-without-losing-edits)

### Commits, branches and remotes (16)

**Keywords** commit · branch · remote · fetch · pull · upstream · amend · کامیت · برنچ

- [151. Which branching strategy supports multiple releases per day?](topics/16-git.md#151-which-branching-strategy-supports-multiple-releases-per-day) ★
- [1516. Commit quality — What makes a commit atomic?](topics/16-git.md#1516-commit-quality--what-makes-a-commit-atomic)
- [1517. Commit quality — Why separate formatting from logic?](topics/16-git.md#1517-commit-quality--why-separate-formatting-from-logic)
- [1518. Commit quality — What belongs in a commit message?](topics/16-git.md#1518-commit-quality--what-belongs-in-a-commit-message)
- [1519. Commit quality — When is amend appropriate?](topics/16-git.md#1519-commit-quality--when-is-amend-appropriate)
- [1520. Commit quality — Why avoid committing generated noise?](topics/16-git.md#1520-commit-quality--why-avoid-committing-generated-noise)
- [1521. Remote tracking — What does fetch update?](topics/16-git.md#1521-remote-tracking--what-does-fetch-update)
- [1522. Remote tracking — What does pull do?](topics/16-git.md#1522-remote-tracking--what-does-pull-do) ★
- [1523. Remote tracking — What is origin/main?](topics/16-git.md#1523-remote-tracking--what-is-originmain)
- [1524. Remote tracking — What is an upstream branch?](topics/16-git.md#1524-remote-tracking--what-is-an-upstream-branch)
- [1525. Remote tracking — How do you see local-only commits?](topics/16-git.md#1525-remote-tracking--how-do-you-see-local-only-commits)
- [1526. Branching — Why branch from the release point?](topics/16-git.md#1526-branching--why-branch-from-the-release-point)
- [1527. Branching — How do you create and switch to a branch?](topics/16-git.md#1527-branching--how-do-you-create-and-switch-to-a-branch)
- [1528. Branching — What is detached HEAD?](topics/16-git.md#1528-branching--what-is-detached-head)
- [1529. Branching — Why can switching branches fail?](topics/16-git.md#1529-branching--why-can-switching-branches-fail)
- [1530. Branching — Do branches duplicate the whole repository?](topics/16-git.md#1530-branching--do-branches-duplicate-the-whole-repository)

### Merge and conflicts (11)

**Keywords** merge · fast forward · merge conflict · merge-base · مرج · ادغام · تعارض

- [148. How do merge and rebase differ?](topics/16-git.md#148-how-do-merge-and-rebase-differ) ★
- [1531. Merge behavior — What is a fast-forward?](topics/16-git.md#1531-merge-behavior--what-is-a-fast-forward) ★
- [1532. Merge behavior — What is a three-way merge?](topics/16-git.md#1532-merge-behavior--what-is-a-three-way-merge)
- [1533. Merge behavior — Why use no-ff?](topics/16-git.md#1533-merge-behavior--why-use-no-ff)
- [1534. Merge behavior — What does ff-only protect?](topics/16-git.md#1534-merge-behavior--what-does-ff-only-protect)
- [1535. Merge behavior — How do you find the common ancestor?](topics/16-git.md#1535-merge-behavior--how-do-you-find-the-common-ancestor)
- [1536. Merge conflicts — How do you list unresolved paths?](topics/16-git.md#1536-merge-conflicts--how-do-you-list-unresolved-paths)
- [1537. Merge conflicts — Why avoid accepting one side blindly?](topics/16-git.md#1537-merge-conflicts--why-avoid-accepting-one-side-blindly)
- [1538. Merge conflicts — How do you finish a merge after resolution?](topics/16-git.md#1538-merge-conflicts--how-do-you-finish-a-merge-after-resolution)
- [1539. Merge conflicts — Can a clean merge be logically wrong?](topics/16-git.md#1539-merge-conflicts--can-a-clean-merge-be-logically-wrong)
- [1540. Merge conflicts — How do you abandon an unfinished merge?](topics/16-git.md#1540-merge-conflicts--how-do-you-abandon-an-unfinished-merge)

### Interactive rebase and force push (15)

**Keywords** rebase · squash · fixup · force-with-lease · range-diff · ریبیس · فورس پوش

- [1541. Interactive rebase — What does pick do?](topics/16-git.md#1541-interactive-rebase--what-does-pick-do)
- [1542. Interactive rebase — What does reword change?](topics/16-git.md#1542-interactive-rebase--what-does-reword-change)
- [1543. Interactive rebase — Squash or fixup?](topics/16-git.md#1543-interactive-rebase--squash-or-fixup)
- [1544. Interactive rebase — What does edit allow?](topics/16-git.md#1544-interactive-rebase--what-does-edit-allow) ★
- [1545. Interactive rebase — Why reorder carefully?](topics/16-git.md#1545-interactive-rebase--why-reorder-carefully)
- [1546. Rebase conflicts — Why can the same file conflict repeatedly?](topics/16-git.md#1546-rebase-conflicts--why-can-the-same-file-conflict-repeatedly)
- [1547. Rebase conflicts — What does rebase continue need?](topics/16-git.md#1547-rebase-conflicts--what-does-rebase-continue-need)
- [1548. Rebase conflicts — What does rebase skip mean?](topics/16-git.md#1548-rebase-conflicts--what-does-rebase-skip-mean)
- [1549. Rebase conflicts — How do ours and theirs differ during rebase?](topics/16-git.md#1549-rebase-conflicts--how-do-ours-and-theirs-differ-during-rebase)
- [1550. Rebase conflicts — Why check the final series?](topics/16-git.md#1550-rebase-conflicts--why-check-the-final-series)
- [1551. Safe collaboration — What is a non-fast-forward rejection?](topics/16-git.md#1551-safe-collaboration--what-is-a-non-fast-forward-rejection)
- [1552. Safe collaboration — What should you inspect before retrying?](topics/16-git.md#1552-safe-collaboration--what-should-you-inspect-before-retrying)
- [1553. Safe collaboration — What does force-with-lease check?](topics/16-git.md#1553-safe-collaboration--what-does-force-with-lease-check)
- [1554. Safe collaboration — Why is an explicit expected revision stronger?](topics/16-git.md#1554-safe-collaboration--why-is-an-explicit-expected-revision-stronger) ★
- [1555. Safe collaboration — Why protect main?](topics/16-git.md#1555-safe-collaboration--why-protect-main)

### Rollback, reset and recovery (11)

**Keywords** revert · reset · restore · reflog · ORIG_HEAD · ریورت · ریست · بازگردانی

- [149. How do reset, revert and restore differ?](topics/16-git.md#149-how-do-reset-revert-and-restore-differ) ★
- [1556. Release rollback — Why prefer revert on shared history?](topics/16-git.md#1556-release-rollback--why-prefer-revert-on-shared-history)
- [1557. Release rollback — How do you revert a merge conceptually?](topics/16-git.md#1557-release-rollback--how-do-you-revert-a-merge-conceptually) ★
- [1558. Release rollback — Why can remerging a reverted branch surprise you?](topics/16-git.md#1558-release-rollback--why-can-remerging-a-reverted-branch-surprise-you)
- [1559. Release rollback — Can Git rollback undo a database migration?](topics/16-git.md#1559-release-rollback--can-git-rollback-undo-a-database-migration)
- [1560. Release rollback — Rollback or roll forward?](topics/16-git.md#1560-release-rollback--rollback-or-roll-forward)
- [1561. Recovery — What is the reflog?](topics/16-git.md#1561-recovery--what-is-the-reflog) ★
- [1562. Recovery — How do you inspect a previous tip safely?](topics/16-git.md#1562-recovery--how-do-you-inspect-a-previous-tip-safely)
- [1563. Recovery — How do you preserve a recovered commit?](topics/16-git.md#1563-recovery--how-do-you-preserve-a-recovered-commit)
- [1564. Recovery — Why is reflog not a backup?](topics/16-git.md#1564-recovery--why-is-reflog-not-a-backup)
- [1565. Recovery — What does ORIG_HEAD help with?](topics/16-git.md#1565-recovery--what-does-orig_head-help-with)

### Stash, worktrees and history (15)

**Keywords** stash · worktree · blame · git log · pickaxe · استش · ورک تری · تاریخچه

- [1566. Stash — What does stash save by default?](topics/16-git.md#1566-stash--what-does-stash-save-by-default)
- [1567. Stash — How do you include untracked work?](topics/16-git.md#1567-stash--how-do-you-include-untracked-work)
- [1568. Stash — Stash apply or pop?](topics/16-git.md#1568-stash--stash-apply-or-pop)
- [1569. Stash — How do you inspect a stash before use?](topics/16-git.md#1569-stash--how-do-you-inspect-a-stash-before-use)
- [1570. Stash — Why might stash application conflict?](topics/16-git.md#1570-stash--why-might-stash-application-conflict)
- [1571. Worktrees — What is a linked worktree?](topics/16-git.md#1571-worktrees--what-is-a-linked-worktree)
- [1572. Worktrees — Why use it instead of stash?](topics/16-git.md#1572-worktrees--why-use-it-instead-of-stash)
- [1573. Worktrees — Can two worktrees use the same checked-out branch?](topics/16-git.md#1573-worktrees--can-two-worktrees-use-the-same-checked-out-branch)
- [1574. Worktrees — How do you inspect active worktrees?](topics/16-git.md#1574-worktrees--how-do-you-inspect-active-worktrees)
- [1575. Worktrees — What else must be isolated?](topics/16-git.md#1575-worktrees--what-else-must-be-isolated)
- [1576. History investigation — When does blame help?](topics/16-git.md#1576-history-investigation--when-does-blame-help)
- [1577. History investigation — How do you follow file renames?](topics/16-git.md#1577-history-investigation--how-do-you-follow-file-renames)
- [1578. History investigation — How do you find a changed string count?](topics/16-git.md#1578-history-investigation--how-do-you-find-a-changed-string-count)
- [1579. History investigation — What does log with G search?](topics/16-git.md#1579-history-investigation--what-does-log-with-g-search)
- [1580. History investigation — How do you inspect first-parent history?](topics/16-git.md#1580-history-investigation--how-do-you-inspect-first-parent-history)

### Bisect, cherry-pick and versions (11)

**Keywords** bisect · cherry-pick · tag · SemVer · release · بای سکت · چری پیک · تگ

- [150. When should you use cherry-pick or bisect?](topics/16-git.md#150-when-should-you-use-cherry-pick-or-bisect) ★
- [1581. Bisect — What makes bisect efficient?](topics/16-git.md#1581-bisect--what-makes-bisect-efficient)
- [1582. Bisect — What do good and bad mean?](topics/16-git.md#1582-bisect--what-do-good-and-bad-mean)
- [1583. Bisect — What if a midpoint cannot build?](topics/16-git.md#1583-bisect--what-if-a-midpoint-cannot-build)
- [1584. Bisect — Why can a flaky test mislead bisect?](topics/16-git.md#1584-bisect--why-can-a-flaky-test-mislead-bisect)
- [1585. Bisect — How do you confirm the culprit?](topics/16-git.md#1585-bisect--how-do-you-confirm-the-culprit)
- [1586. Tags and versions — Lightweight or annotated tag?](topics/16-git.md#1586-tags-and-versions--lightweight-or-annotated-tag)
- [1587. Tags and versions — Why avoid moving published tags?](topics/16-git.md#1587-tags-and-versions--why-avoid-moving-published-tags)
- [1588. Tags and versions — What does semantic versioning communicate?](topics/16-git.md#1588-tags-and-versions--what-does-semantic-versioning-communicate)
- [1589. Tags and versions — How do you trace an image to a release?](topics/16-git.md#1589-tags-and-versions--how-do-you-trace-an-image-to-a-release)
- [1590. Tags and versions — Why keep a changelog?](topics/16-git.md#1590-tags-and-versions--why-keep-a-changelog)

### Repository and pull request workflow (10)

**Keywords** gitignore · gitattributes · Git LFS · pull request · PR · merge queue · پول ریکوئست · بازبینی

- [1591. Repository hygiene — Why can an ignored file still appear in a diff?](topics/16-git.md#1591-repository-hygiene--why-can-an-ignored-file-still-appear-in-a-diff)
- [1592. Repository hygiene — How do you learn which rule ignored a path?](topics/16-git.md#1592-repository-hygiene--how-do-you-learn-which-rule-ignored-a-path)
- [1593. Repository hygiene — What does gitattributes control?](topics/16-git.md#1593-repository-hygiene--what-does-gitattributes-control)
- [1594. Repository hygiene — Why use Git LFS?](topics/16-git.md#1594-repository-hygiene--why-use-git-lfs)
- [1595. Repository hygiene — What if a credential was committed?](topics/16-git.md#1595-repository-hygiene--what-if-a-credential-was-committed)
- [1596. Pull request workflow — Why keep PRs small?](topics/16-git.md#1596-pull-request-workflow--why-keep-prs-small)
- [1597. Pull request workflow — What belongs in the PR description?](topics/16-git.md#1597-pull-request-workflow--what-belongs-in-the-pr-description)
- [1598. Pull request workflow — What does a merge queue solve?](topics/16-git.md#1598-pull-request-workflow--what-does-a-merge-queue-solve)
- [1599. Pull request workflow — When is squash merge suitable?](topics/16-git.md#1599-pull-request-workflow--when-is-squash-merge-suitable)
- [1600. Pull request workflow — How do you measure review bottlenecks?](topics/16-git.md#1600-pull-request-workflow--how-do-you-measure-review-bottlenecks)

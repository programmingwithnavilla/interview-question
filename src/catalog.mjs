// Subtopics use the stable question IDs, including the original 154 questions.
// Each row has an English heading, question IDs (and inclusive ranges), and searchable terms.
const definitions = [
`Event-driven fundamentals|1-4,9,231-235,1995,2037,2065|event driven architecture,EDA,queue,pub sub,event stream,معماری رویداد محور,پیام رسانی,صف
Kafka partitions and groups|7,12,155-158,163-166,175-178,2034|Kafka,partition,consumer group,offset,rebalance,ordering,کافکا,پارتیشن,افست,ترتیب پیام
Kafka durability and transactions|159-162,167-174|Kafka,ISR,acks,exactly once,transaction,retention,compaction,ماندگاری,تضمین تحویل
RabbitMQ exchanges and delivery|10-11,179-190|RabbitMQ,exchange,routing key,binding,ACK,NACK,publisher confirm,prefetch,quorum queue,ربیت ام کیو,تایید پیام
Retries and error handling|8,191-194|retry,backoff,jitter,DLQ,dead letter queue,poison message,تلاش مجدد,صف خطا
Outbox and idempotency|5-6,152,195-202|transactional outbox,inbox,idempotency,deduplication,CDC,پیام تکراری,اوت باکس,اید مپوتنسی
Saga and event contracts|14-15,203-210,1999,2032,2035,2066|Saga,compensation,orchestration,choreography,schema evolution,versioning,ساگا,جبران,قرارداد رویداد
Event sourcing and Redis Streams|17-18,211-218|event sourcing,projection,replay,snapshot,Redis Streams,XACK,XPENDING,XAUTOCLAIM,بازپخش,ردیس استریم
Backpressure and stream processing|13,16,219-230,2033|backpressure,consumer lag,queue capacity,watermark,request reply,correlation ID,فشار برگشتی,تاخیر صف,ظرفیت صف
Messaging architecture fundamentals|1601-1610|EDA,event driven architecture,message broker,producer,consumer,fan-out,choreography,eventual consistency,poison message,معماری رویداد محور,صف پیام
RabbitMQ queue and message properties|1611-1625|RabbitMQ,durable,exclusive,autoDelete,persistent,deliveryMode,x-message-ttl,x-expires,x-dead-letter-exchange,x-dead-letter-routing-key,mandatory,x-max-length,x-overflow,x-queue-type,redelivered,consumerTag,headers
Kafka configuration properties|1626-1639|bootstrap.servers,group.id,client.id,acks,enable.idempotence,max.in.flight.requests.per.connection,retries,delivery.timeout.ms,linger.ms,batch.size,compression.type,auto.offset.reset,enable.auto.commit,max.poll.records,session.timeout.ms,heartbeat.interval.ms,retention.ms,cleanup.policy
CloudEvents event attributes|1640-1645|CloudEvents,specversion,type,source,id,subject,time,data,datacontenttype,dataschema,event metadata
NestJS transports and BullMQ properties|1646-1650|noAck,prefetchCount,producerOnlyMode,attempts,backoff,jobId,removeOnComplete,NestJS,RabbitMQ,Kafka,BullMQ`,
`TypeORM migrations|19-20,25-26,266-275,2031|TypeORM,migration,migration:create,migration:generate,migration:run,migration:revert,synchronize,backfill,مایگریشن,مهاجرت,تغییر اسکیما
Prisma migrations and errors|23,153,306-310|Prisma,migrate dev,migrate deploy,db push,migrate resolve,P2002,P2003,P2025,P2034,پریزما,خطای مایگریشن
Persistence and updates|236-245,261-265,1991|repository,save,insert,update,preload,soft delete,restore,partial update,حذف نرم,ذخیره,به روز رسانی
Transactions and locking|22,24,27,32,246-250,286-290,2030|transaction,EntityManager,QueryRunner,optimistic lock,pessimistic lock,upsert,SKIP LOCKED,تراکنش,قفل خوش بینانه,قفل بدبینانه
Relations and N+1|21,28-29,251-260,2064|N+1,eager loading,lazy loading,relation,join,ManyToOne,OneToMany,ManyToMany,cascade,رابطه,کلید خارجی
QueryBuilder and pagination|30,276-285,2029,2048|QueryBuilder,raw SQL,group by,having,pagination,join,projection,کوئری,صفحه بندی
Prisma query and write APIs|31,291-305|Prisma,select,include,findUnique,findFirst,some,every,none,connect,connectOrCreate,nested write,disconnect
ORM lifecycle and types|311-320|subscriber,listener,hook,value transformer,decimal,bigint,timezone,چرخه عمر,نوع داده`,
`Binary search and rotated arrays|33-34,36,39,321-330,1986|binary search,lower bound,upper bound,rotated array,sorted matrix,جستجوی دودویی,باینری سرچ,جستجو
Sorting and selection|35,37-38,42-43,154,331-340,2059|sorting,sort,quicksort,merge sort,heapsort,counting sort,radix sort,quickselect,inversion,مرتب سازی,سورت
Heaps and top K|40,401,2011,2045|heap,min heap,max heap,priority queue,top k,running median,هیپ,صف اولویت,میانه
Arrays and hash maps|44,50,341-354,1988|array,hash map,two sum,three sum,prefix sum,Kadane,segment tree,Fenwick tree,آرایه,هش مپ,جمع پیشوندی
Sliding window and two pointers|45,355-359|sliding window,two pointers,monotonic deque,substring,پنجره لغزان,دو اشاره گر
Intervals and scheduling|41,360-363|merge intervals,meeting rooms,greedy,scheduling,ادغام بازه,زمان بندی,حریصانه
Stacks and queues|364-368,1987|stack,queue,brackets,monotonic stack,histogram,پشته,صف,پرانتز متوازن
Linked lists and LRU|49,369-374|linked list,reverse list,Floyd,cycle,LRU,لیست پیوندی,چرخه
Trees and tries|375-380,390|binary tree,BST,inorder,trie,autocomplete,درخت دودویی,درخت باینری,درخت جستجو
Graphs and paths|46-47,381-389,2010,2046|BFS,DFS,Dijkstra,topological sort,union find,Kruskal,Bellman Ford,graph,گراف,کوتاه ترین مسیر,مرتب سازی توپولوژیک
Strings and dynamic programming|48,391-400|anagram,KMP,palindrome,DP,dynamic programming,LCS,LIS,knapsack,coin change,backtracking,برنامه نویسی پویا,رشته,کوله پشتی`,
`REST and HTTP methods|54,59,64,402-407|REST,HTTP,GET,POST,PUT,PATCH,DELETE,status code,متد http,وب سرویس
HTTP headers and caching|61,408-422|Accept,Content-Type,ETag,If-Match,If-None-Match,HEAD,304,redirect,Vary,هدر http,کش مرورگر
File transfer and uploads|423-432|Range,206,416,upload,multipart,signed URL,download,استریم فایل,آپلود,دانلود
HTTP transport and API reliability|53,60,433-447,2000,2027,2028,2063|HTTP2,HTTP3,keep alive,idempotency,timeout,retry,status codes,429,503,خطای http,پرداخت تکراری
GraphQL|448-457|GraphQL,resolver,DataLoader,mutation,N+1,schema,گراف کیو ال
gRPC and Protobuf|458-467|gRPC,protobuf,unary,streaming,deadline,UNAVAILABLE,RPC
WebSocket and Socket.IO|51-52,57-58,468-477|WebSocket,Socket.IO,Redis adapter,sticky session,heartbeat,ping,pong,reconnect,سوکت,وب سوکت,چت
SSE and gateway|55-56,62-63,478-487,2068|SSE,server sent events,long polling,API gateway,BFF,webhook,SOAP,WSDL,pagination,وبهوک,صفحه بندی`,
`Capacity and scaling|65,67,77,488-494|capacity estimation,RPS,throughput,Little law,horizontal scaling,vertical scaling,load balancer,ظرفیت,مقیاس پذیری,لود بالانسر
High availability and failover|66,73,495-504,555-559,570-574|high availability,HA,failover,quorum,multi region,RTO,RPO,disaster recovery,دسترس پذیری,قطعی,بازیابی
Sharding and distributed IDs|505-514|sharding,partitioning,shard key,Snowflake,UUID,شاردینگ,شناسه توزیع شده
CAP and consistency|71-72,515-519,2036|CAP,consistency,eventual consistency,replication lag,read your writes,سازگاری,ریپلیکا
Payments and ticket inventory|68,520-524,2019|payment ledger,ticket,inventory,booking,idempotency,فروش بلیت,موجودی,دفتر مالی
URL shortener, feed and search|69,525-534|URL shortener,feed,fanout,autocomplete,search,Base62,کوتاه کننده لینک,فید,پیشنهاد جستجو
Chat, notifications and geolocation|74-75,545-549|chat,notification,push,WebSocket,geolocation,چت,نوتیفیکیشن,اعلان,مکان یابی
Storage and job scheduling|535-544|object storage,CDN,thumbnail,job scheduler,distributed jobs,ذخیره فایل,زمان بندی
Rate limiting and resilience|70,76,550-554,560-564|rate limiter,token bucket,consistent hashing,circuit breaker,bulkhead,backpressure,rate limit,محدودیت نرخ,کش توزیع شده
Observability|565-569|observability,monitoring,trace,metrics,alert,logging,پایش,مانیتورینگ,ردیابی
Scaling, database and availability essentials|1726-1733,1786-1788,1797-1798,1800-1802,2039|scalability,high availability,fault tolerance,round robin,least connections,caching,replication,sharding,connection pooling,stateless,SLA,SLO,SLI
Distributed systems and messaging essentials|1734-1741,1789-1796,1799|CAP,consistency,availability,partition tolerance,eventual consistency,message broker,orchestration,choreography,saga,idempotency,distributed lock,event emitter,DLQ
Resilience and observability essentials|1742-1745|rate limiting,circuit breaker,API gateway,observability,backpressure`,
`Dependency injection, modules and scopes|78,82-84,575-599,1990,2060|DI,dependency injection,provider,token,Injectable,useFactory,useValue,useClass,useExisting,ModuleRef,scope,تزریق وابستگی,ماژول
Request lifecycle and middleware|79-81,600-604,2047|request lifecycle,execution order,middleware,guard,interceptor,pipe,filter,ترتیب اجرا,ترتیب گارد,میان افزار
Guards and authorization|605-614,2061|guard,authorization,ExecutionContext,Reflector,APP_GUARD,Passport,roles,گارد,احراز هویت,نقش
Pipes and DTO validation|85,615-624|pipe,ValidationPipe,DTO,PartialType,ParseIntPipe,whitelist,class validator,پایپ,اعتبارسنجی
Interceptors and exception filters|625-634|interceptor,exception filter,catchError,Observable,RxJS,HttpException,اینترسپتور,فیلتر خطا
Controllers and lifecycle hooks|87,635-644|controller,route,passthrough,StreamableFile,onModuleInit,onApplicationBootstrap,shutdown,hooks,کنترلر,چرخه عمر
NestJS with TypeORM|645-649|TypeORM,InjectRepository,forFeature,DataSource,repository,تایپ اورم
Microservices and WebSocket gateways|86,650-659|microservices,MessagePattern,EventPattern,ClientProxy,SubscribeMessage,WebSocketGateway,سوکت,میکروسرویس
Queues and scheduled jobs|660-664|queue,worker,Cron,background job,event emitter,صف,تسک زمان بندی
Circular dependencies and refactoring|1651-1658,2022|circular dependency,circular dependecy,forwardRef,ModuleRef,barrel file,refactoring,provider cycle,module cycle,وابستگی حلقوی,وابستگی دوری
DI, scopes and execution context|1659-1665,2024|IoC,DIP,DI,Dependency Injection,Dependency Inversion,Inject,Injection Token,useExisting,useClass,metadata,ExecutionContext,ArgumentsHost,Scope.REQUEST
NestJS interview scenarios and concepts|1746-1759,2023|performance,scalability,transactions,custom decorator,exception handling,module architecture,imports,providers,exports,EventEmitter,createParamDecorator,scope,middleware,guard,interceptor
Tech Lead database and data access|1956-1957,1965|QueryRunner,transaction,N+1,DataLoader,EXPLAIN,composite index,cursor pagination,TypeORM
Tech Lead modular architecture and messaging|1959-1960,1964|modular monolith,microservices,RabbitMQ,EventEmitter,publisher confirm,ACK,idempotent consumer,inbox,outbox
Tech Lead diagnostics, security and configuration|1958,1961-1963,1966-1967|memory leak,event listener,JWT,authentication,authorization,timeout,Pod memory,observability,OpenTelemetry,tenant isolation,RLS,ConfigModule,ConfigService,secrets`,
`JavaScript scope and closures|93-94,665-670,1667,1670-1671,1680|scope,closure,this,var,let,const,hoisting,TDZ,call,apply,bind,کلوژر,اسکوپ
Equality, objects and prototypes|95,671-685,1669,1672,1676-1677,1683-1686|prototype,Object.is,strict equality,shallow copy,deep copy,structuredClone,descriptor,Symbol,Immutability,کپی,پروتوتایپ
Proxy and collections|88,686-694,1678-1679|Proxy,Reflect,trap,Map,Set,WeakMap,WeakSet,پروکسی,پراکسی,مپ
Array methods and functions|695-699,749-753,1682,1687-1689|array,map,filter,reduce,find,forEach,for...in,for...of,debounce,throttle,memoization,currying,آرایه,توابع
Promises, async and event loop|91-92,98,700-709,715-724,1666,1668,1673,1681,1691,1693,2021,2026,2043,2044|Promise,async,await,event loop,nextTick,setImmediate,microtask,concurrency,AbortSignal,async iterator,generator,پرامیس,ایونت لوپ,همزمانی
Memory management|89,710-714,1674,1690|memory leak,GC,garbage collection,heap snapshot,retaining path,RSS,WeakRef,نشت حافظه,مموری لیک,گاربج کالکشن
Modules and builds|744,747,1694,2020|CommonJS,ESM,import,export,module,tsconfig,path alias,ماژول
Node.js runtime and event handling|1675,1692,1695,2062|event delegation,event bubbling,EventEmitter,libuv,thread pool,worker threads,child process,non blocking I/O,IPC,همزمانی
JavaScript must-know runtime concepts|1760-1764,1770-1772,1833|call stack,heap,execution context,lexical environment,type coercion,performance,security,concurrency,EventEmitter
Promise methods and callback essentials|1765-1769|Promise.all,Promise.allSettled,Promise.race,Promise.any,callback,async/await,cancellation`,
`DDD strategic design|99,754-764|DDD,domain driven design,bounded context,ubiquitous language,context map,anti corruption layer,دامنه محور,زبان مشترک
Aggregates and domain behavior|103,765-779|aggregate,entity,value object,domain service,domain event,invariant,اگریکیت,موجودیت,شی ارزش
Layered, clean and hexagonal architecture|102,104,780-789|layered architecture,layer architecture,clean architecture,hexagonal,ports and adapters,معماری لایه ای,معماری تمیز
Monolith and microservices|100,106,790-804,820-824|modular monolith,microservice,distributed monolith,strangler,API composition,مونولیت,میکروسرویس
CQRS and projections|105,805-809,2067|CQRS,read model,write model,projection,materialized view,مدل خواندن,مدل نوشتن
Node.js workload placement|101,810-814|Node.js,worker,background job,queue,CPU bound,I/O bound,معماری نود,پردازش پس زمینه
Multi-tenancy|815-819,2054|multi tenancy,tenant,isolation,noisy neighbor,چند مستاجری,جداسازی مشتری
Architecture decisions and governance|107,825-844,2018,2055|ADR,technical lead,tradeoff,service ownership,API evolution,circuit breaker,تیم لید,مدیر فنی,تصمیم معماری
DDD interview essentials|1941-1947|DDD,domain driven,strategic DDD,tactical DDD,bounded context,ubiquitous language,aggregate,domain service
Data-driven design and decisions|1948-1951|data driven,data model,access pattern,data driven decisions,configuration driven,CQRS,OLTP,OLAP
Test-driven development and comparison|1952-1955|TDD,test driven development,red green refactor,BDD,ATDD,unit test,DDD,data driven`,
`Kubernetes deployments and probes|108,110,113,845-856|Kubernetes,k8s,Pod,Deployment,ReplicaSet,Service,readiness,liveness,startup probe,endpoint,کوبرنتیز,پاد,پروب
Networking and ingress|857-861,927-931|Ingress,ClusterIP,NodePort,LoadBalancer,DNS,NetworkPolicy,شبکه,اینگرس
Resources and autoscaling|111-112,862-876|HPA,VPA,CPU limit,memory request,OOMKilled,autoscaling,PDB,replicas,افزایش پاد,اسکیل
Shutdown and configuration|877-886|SIGTERM,preStop,terminationGracePeriod,ConfigMap,Secret,graceful shutdown,پیکربندی,توقف
Docker build and runtime|887-896,2025|Docker,image,container,multi stage,npm ci,Dockerfile,registry,داکر,کانتینر
Storage and batch workloads|897-906,1993|PV,PVC,StatefulSet,Job,CronJob,storage,volume,مایگریشن جاب,فضای ذخیره
CI/CD and release strategies|109,114,907-916,1992,2038|CI CD,pipeline,rolling update,canary,blue green,rollback,feature flag,انتشار,استقرار
Troubleshooting and operations|115,917-926,932-936,2040,2056|CrashLoopBackOff,ImagePullBackOff,kubectl,logs,GitOps,IaC,runbook,incident,عیب یابی,عملیات`,
`Indexes and EXPLAIN|116,937-953|index,B-tree,GIN,GiST,BRIN,EXPLAIN ANALYZE,composite index,partial index,ایندکس,پلن کوئری
SQL joins and reporting|121-122,954-973|INNER JOIN,LEFT JOIN,SQL,NULL,GROUP BY,HAVING,window function,ROW_NUMBER,COUNT,UNION,جوین,گزارش,کوئری
ACID and transactions|117,974-978|ACID,transaction,savepoint,rollback,commit,اتمیک,تراکنش
Isolation, locks and MVCC|118-119,979-993|isolation,read committed,repeatable read,serializable,deadlock,lock,MVCC,VACUUM,بن بست,قفل,سطح ایزولیشن
Constraints and normalization|123,994-1003,1989|primary key,foreign key,unique,CHECK,normalization,denormalization,3NF,نرمال سازی,کلید خارجی
Partitioning, replicas and recovery|1004-1013,2017|partition,replication,replica,primary,WAL,PITR,تقسیم داده,ریپلیکا,بازیابی
Connections and pooling|1014-1018|connection pool,timeout,transaction pooling,PostgreSQL,کانکشن,استخر اتصال
SQL, NoSQL and data modeling|120,1019-1028|SQL,NoSQL,MongoDB,document,OLTP,OLAP,materialized view,مدل داده,دیتابیس
Index and EXPLAIN essentials|1904-1906,1916-1920,1937|index,EXPLAIN,EXPLAIN ANALYZE,B-tree,composite index,Index Scan,Seq Scan,BUFFERS,پلن کوئری,ایندکس
Transaction and ACID essentials|1907-1908,1921-1924,1936,1938|transaction,ACID,atomicity,consistency,isolation,durability,WAL,2PC,bank transfer
Isolation level essentials|1909,1925-1928|isolation level,read committed,repeatable read,serializable,write skew,40001
Locking and deadlock essentials|1910-1911,1929-1932|lock,deadlock,optimistic,pessimistic,row lock,table lock,FOR UPDATE,NOWAIT,SKIP LOCKED,40P01
MVCC and vacuum essentials|1912,1933|MVCC,multi version concurrency control,snapshot,VACUUM,dead tuple
Replication, sharding and partitioning essentials|1913-1915,1934-1935,1939-1940,2049|replication,read replica,sharding,partitioning,partition pruning,shard key,replication lag,RPO`,
`Caching strategies and economics|124,126,128,1029-1033,1119-1123,2015,2016|cache aside,write through,write behind,L1,L2,hit ratio,کش,نرخ هیت
Cache keys, TTL and invalidation|1034-1048,2051|cache key,TTL,expiry,invalidation,jitter,stale data,انقضا,کلید کش,حذف کش
Stampede and negative caching|125,1049-1058|stampede,penetration,avalanche,singleflight,Bloom filter,negative cache,استمپید,کش منفی
Redis data structures|1059-1073|Redis,SET NX,INCR,MGET,hash,set,sorted set,leaderboard,ZRANGE,ردیس,رتبه بندی
Redis pipelines and transactions|1074-1088|pipeline,MULTI,EXEC,WATCH,Lua,distributed lock,lease,fencing,تراکنش ردیس,قفل توزیع شده
Redis persistence and HA|1089-1103,2014|RDB,AOF,Sentinel,replica,Redis Cluster,CROSSSLOT,hash slot,MOVED,ASK,ماندگاری,کلاستر ردیس
Eviction and diagnostics|127,1104-1113,2050|eviction,LRU,LFU,maxmemory,SLOWLOG,SCAN,hot key,حذف کلید,حافظه ردیس
HTTP caching|1114-1118|HTTP cache,Cache-Control,no-store,no-cache,max-age,s-maxage,CDN,کش http`,
`SOLID principles|129,1124-1148,1835-1840,1893,1898,1901|SOLID,SRP,OCP,LSP,ISP,DIP,dependency inversion,composition root,service locator,سالید,اصول طراحی
Strategy and State|1149-1158,1860-1861,1888,1890|strategy,state,state machine,transition,استراتژی,وضعیت
Factories and Builder|1159-1168,1848-1852|factory method,abstract factory,simple factory,builder,prototype,fluent interface,فکتوری,بیلدر
Structural design patterns|130-131,1169-1183,1853-1859,1891|adapter,decorator,proxy,facade,bridge,composite,flyweight,پروکسی,آداپتر,دکوراتور
Command, Chain and Observer|133,1184-1198,1862-1865,1867-1871|command,chain of responsibility,observer,pub sub,mediator,iterator,memento,visitor,interpreter,handler,آبزرور,ناظر
Repository, Unit of Work and Singleton|1199-1208,1847,1872-1874,1902-1903|repository,unit of work,specification,singleton,active record,data mapper,DAO,ریپازیتوری,سینگلتون
Template and modular design|132,1209-1218,1866,1878,1886,1897|template method,modular architecture,module boundary,ports and adapters,anti corruption layer,coupling,cohesion,ماژول,وابستگی
Design principles and practical decisions|1834,1841-1846,1883,1889,1892,1899-1900,1968-1978|design pattern,GoF,coupling,cohesion,abstraction,encapsulation,composition,inheritance,polymorphism,separation of concerns,DRY,KISS,YAGNI,tight coupling,loose coupling,temporal coupling,Law of Demeter,leaky abstraction,overengineering,tradeoff
Supporting and enterprise patterns|1875-1877|null object,object pool,DTO,data transfer object,resource management
Distributed and resilience patterns|1879-1882,1884-1885,1887,1894-1896|circuit breaker,bulkhead,retry,transactional outbox,saga,CQRS,event sourcing,payment gateway,notification service`,
`Latency and profiling|134,138,1219-1228,1998|p95,p99,latency,throughput,CPU profile,flame graph,تاخیر,پروفایل
Event loop and worker pools|135,137,1229-1243,1979-1980,2013|event loop,ELU,libuv,worker thread,cluster,CPU bound,I/O bound,concurrency,parallelism,ایونت لوپ,ورکر
Heap, GC and memory|1244-1253,1982|heap,GC,RSS,heapUsed,heap snapshot,memory leak,memory pressure,memory bloat,buffer,نشت حافظه,مموری لیک
Streams and serialization|136,1254-1263,1309-1313|stream,backpressure,highWaterMark,pipeline,JSON,NDJSON,compression,استریم,فشرده سازی
HTTP and database pools|1264-1273|keep alive,connection pooling,pool timeout,SQL,N+1,کانکشن
Batch processing and parallel fan-out|1274-1283,1981|batch,CSV,parallel,fanout,critical path,bounded concurrency,concurrency limit,پردازش دسته ای,موازی
Load testing and capacity|1284-1293|load testing,stress,throughput,saturation,coordinated omission,تست بار,ظرفیت
Logging, regressions and complexity|1294-1308,2012|logging,performance regression,benchmark,algorithmic complexity,Map,پیچیدگی,لاگ`,
`Authentication and account recovery|139,1314-1318,1324-1328,2053|authentication,MFA,passkey,account recovery,rate limit,احراز هویت,بازیابی حساب
Passwords and session cookies|142,1319-1323,1329-1333,1994|password,hash,salt,Argon2id,bcrypt,HttpOnly,SameSite,Secure,رمز عبور,کوکی
JWT and OAuth|140,1334-1348,1997,2057,2058|JWT,access token,refresh token,OAuth,OIDC,PKCE,توکن,اکسس توکن
Authorization and tenancy|1349-1358,2005|authorization,RBAC,ABAC,least privilege,BOLA,IDOR,tenant isolation,مجوز,سطح دسترسی
CORS, CSRF and XSS|141,1359-1373|CORS,CSRF,XSS,origin,preflight,CSP,امنیت مرورگر
Validation, SQL and file safety|143,1374-1388|SQL injection,validation,upload,SSRF,input,allowlist,تزریق اس کیو ال,اعتبارسنجی,آپلود
Secrets, auditing and threat modeling|1389-1408,2004,2006|secret rotation,audit log,SBOM,supply chain,threat model,مدیریت اسرار,حسابرسی
Identity and authorization essentials|1706,1711-1714,1716,1807-1810|authentication,authorization,JWT,Session,Access Token,Refresh Token,RBAC,ABAC,ACL,least privilege,broken access control
Cryptography and transport essentials|1707,1715,1720-1721,1803-1806,1817,1832,2069|encryption,hashing,encoding,Base64,TLS,HTTPS,MITM,certificate
Web attacks and security controls|1708-1710,1717-1719,1722-1725,1811-1816,2052|SQL injection,XSS,CSRF,CORS,SSRF,rate limiting,throttling,secrets management,zero trust,defense in depth`,
`Test strategy and test design|144,1409-1419|unit test,integration test,E2E,test pyramid,boundary value,تست واحد,تست یکپارچه
Unit tests and Jest mocks|146,1420-1434,1983|Jest,mock,stub,fake,spy,spyOn,mockClear,mockReset,mockRestore,fake timer,ماک,موک
NestJS and HTTP integration tests|1435-1449|TestingModule,overrideProvider,Supertest,Testcontainers,repository,NestJS,تست نست,تست API
Race conditions and migrations|1450-1459|race condition,concurrency,transaction,optimistic locking,migration,تداخل همزمانی,تست مایگریشن
API and event contract tests|145,1460-1469,2008|contract test,consumer driven,OpenAPI,broker,retry,outbox,تست قرارداد,تست پیام
Property-based tests and coverage|1470-1479|property based,coverage,mutation testing,branch coverage,پوشش تست,تست ویژگی
Load and resilience testing|1480-1489,2009|load test,stress test,spike test,soak test,chaos,تست فشار,تست بار
Time, isolation and quality leadership|147,1490-1504,1984,2007|flaky test,test isolation,timezone,test fixture,fixture,regression,تست ناپایدار,رگرسیون
Testing interview essentials|1818-1827|testing strategy,unit test,integration test,E2E,contract testing,mocking,coverage,regression,test pyramid,authorization`,
`Git objects and staging|1505-1515|HEAD,index,working tree,git add,git diff,staging,استیج,گیت
Commits, branches and remotes|151,1516-1530,1985,2001|commit,branch,remote,fetch,pull,upstream,amend,کامیت,برنچ
Merge and conflicts|148,1531-1540|merge,fast forward,merge conflict,merge-base,مرج,ادغام,تعارض
Interactive rebase and force push|1541-1555|rebase,squash,fixup,force-with-lease,range-diff,ریبیس,فورس پوش
Rollback, reset and recovery|149,1556-1565|revert,reset,restore,reflog,ORIG_HEAD,ریورت,ریست,بازگردانی
Stash, worktrees and history|1566-1580|stash,worktree,blame,git log,pickaxe,استش,ورک تری,تاریخچه
Bisect, cherry-pick and versions|150,1581-1590,2003,2041|bisect,cherry-pick,tag,SemVer,release,بای سکت,چری پیک,تگ
Repository and pull request workflow|1591-1600,1996,2002,2042|gitignore,gitattributes,Git LFS,pull request,PR,merge queue,پول ریکوئست,بازبینی
Git internals and recovery essentials|1696-1699,1702-1703,1773-1776,1785,1828-1829|working directory,staging area,blob,tree,commit,tag,HEAD,branch,git hash,reset,revert,reflog
Git collaboration and workflow essentials|1700-1701,1704-1705,1777-1784,1830-1831|merge,rebase,cherry-pick,squash,fixup,drop,force push,Git workflow,commit strategy,hooks,submodule,subtree`,
`TypeScript foundations and type safety|96,97,729,730,731,732,739,740,741,742,743,2070,2071,2074,2080,2081,2082,2083,2084,2092|TypeScript,unknown,any,never,void,interface,type alias,strict,type narrowing,structural typing,تایپ اسکریپت
TypeScript generics and type-safe APIs|90,725,726,727,728,2072,2073,2079,2085,2086,2090,2099|generic,keyof,indexed access,inference,NoInfer,branded type,event bus,repository,جنریک
TypeScript mapped and conditional types|733,734,735,736,737,738,2075,2076,2077,2078|mapped types,conditional types,infer,Awaited,Record,Readonly,template literal,key remapping,utility types
TypeScript runtime contracts and domain modeling|2087,2093,2097,2098|schema validation,unknown,type guard,result type,state machine,contract testing,API types
TypeScript compiler, modules and package design|745,746,748,2088,2089,2091,2094,2095,2096|tsconfig,project references,TypeScript package,import type,module resolution,NodeNext,strict,compiler,API compatibility
TypeScript expert interview scenarios|2100-2109|TypeScript expert,const type parameters,correlated union,variadic tuple,recursive conditional type,phantom type,variance,decorators,conditional exports,resource management`
]

export function createCatalog(topics, bank) {
  if (definitions.length !== topics.length) throw Error('Missing topic definitions')
  return definitions.flatMap((definition, topic) => {
    const seen = new Set()
    const groups = definition.split('\n').map((line, index) => {
      const [name, ranges, keywords] = line.split('|')
      const ids = ranges.split(',').flatMap(range => {
        const [start, end = start] = range.split('-').map(Number)
        return Array.from({length: end - start + 1}, (_, offset) => start + offset)
      })
      const group = { id: topic + '-' + index, topic, name, keywords: keywords.split(',').map(x => x.trim()), count: ids.length }
      for (const id of ids) {
        const question = bank.find(r => r.id === id && r.topic === topic)
        if (!question || seen.has(id)) throw Error('Invalid or duplicate subtopic assignment: ' + id)
        seen.add(id)
        question.subtopic = group.id
      }
      return group
    })
    if (seen.size !== topics[topic].count) {
      throw Error('Unassigned questions: ' + bank.filter(r => r.topic === topic && !seen.has(r.id)).map(r => r.id).join(', '))
    }
    return groups
  })
}

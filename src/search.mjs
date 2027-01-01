// Exact token search. Persian spellings and common technical aliases share a canonical form.
export function normalize(value = '') {
  return String(value).normalize('NFKC').toLowerCase()
    .replace(/===/g, ' strict equality ').replace(/==/g, ' loose equality ')
    .replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
    .replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))
    .replace(/[أإآ]/g, 'ا').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[ۀة]/g, 'ه')
    .replace(/[\u064b-\u065fـ]/g, '')
    .replace(/[^a-z0-9\u0621-\u063a\u0641-\u064a\u066e-\u06d3+]+/g, ' ')
    .trim().replace(/\s+/g, ' ')
}

// Each line begins with the canonical keyword, followed by equivalent spellings.
const aliasLines = `
dependency injection|di|تزریق وابستگی|دپندنسی اینجکشن|دیپندنسی اینجکشن|depency injecttion|dependency injecttion
dependency|depency|dependancy
injection|injecttion
circular dependency|circular dependencies|circular dependecy|circular dependancy|وابستگی حلقوی|وابستگی دوری|سیرکولار دیپندنسی
nestjs|nest|nest js|nest.js|نست|نست جی اس
guard|guards|quard|گارد|گاردها|گارد ها
middleware|middlewares|میان افزار|میانافزار|میدل ور|میدلویر|میدلور
pipe|pipes|pip|پایپ|پایپ ها
interceptor|interceptors|اینترسپتور|اینتِرسپتور
filter|filters|فیلتر
request lifecycle|چرخه درخواست|چرخه ی درخواست|لایف سایکل
order|ترتیب
provider|providers|پروایدر
typeorm|type orm|تایپ اورم|تایپ اور ام|تایپ او ار ام
prisma|پریسما|پریزما
migration|migrations|مایگریشن|میگریشن|میگریت|مایگریت|مهاجرت
transaction|transactions|تراکنش|تراکنش ها
optimistic|قفل خوش بینانه|قفل خوشبینانه
pessimistic|قفل بدبینانه|قفل بد بینانه
repository|repositories|ریپازیتوری
querybuilder|query builder|کوئری بیلدر
relation|relations|رابطه
binary search|باینری سرچ|باینری سرج|جستجو دودویی|جستجوی دودویی|جست و جوی دودویی|جست و جو دودویی
search|جستجو|جستجوی|جست و جو|سرچ
sort|sorting|مرتب سازی|سورت
algorithm|algorithms|الگوریتم|الگوریتم ها
quicksort|quick sort|کوییک سورت|مرتب سازی سریع
merge sort|mergesort|مرج سورت|مرتب سازی ادغامی
heapsort|heap sort|هیپ سورت
array|arrays|آرایه|ارایه|آرایه ها
linked list|لیست پیوندی
stack|stacks|پشته
heap|heaps|هیپ
graph|graphs|گراف
dynamic programming|dp|برنامه نویسی پویا
sliding window|پنجره لغزان
hash map|hashmap|هش مپ
tree|trees|درخت
generic|generics|جنریک|ژنریک|گنریک
javascript|java script|js|جاوا اسکریپت|جاواسکریپت
shallow copy|کپی سطحی
deep copy|کپی عمیق
temporal dead zone|tdz
weak reference|weak ref|weakref
child process|child processes|چایلد پراسس
forin|for in
forof|for of
typescript|type script|ts|تایپ اسکریپت|تایپاسکریپت
nodejs|node js|node.js|نود جی اس
proxy|proxies|پروکسی|پراکسی
closure|closures|کلوژر|کلوزر|بستار
memory leak|memory leaks|مموری لیک|میموری لیک|نشت حافظه
garbage collection|gc|گاربج کالکشن|جمع اوری زباله|garbage collector
event loop|ایونت لوپ|حلقه رویداد|حلقه رخداد
event emitter|eventemitter|event emiter|eventemiter
lexical environment|lexcical environment
least privilege|least privileg|principle of least privilege
promise|promises|پرامیس|پرومیس
concurrency|همزمانی|هم زمانی
parallel|پردازش موازی|موازی
ddd|domain driven design|domain driven|دامین درایون|دامنه محور
cqrs|command query responsibility segregation
aggregate|aggregates|اگریکیت|تجمیع
monolith|monolithic|monolityth|مونولیت|مونو لیت|مونولیتیک
microservice|microservices|microservcie|میکروسرویس|میکرو سرویس|میکروسرویس ها
layered architecture|layer architecture|معماری لایه ای
clean architecture|معماری تمیز
technical lead|tech lead|تیم لید|مدیر فنی
kubernetes|k8s|کوبرنتیز|کوبِرنتیز
pod|pods|پاد|پادها|پاد ها
multiple pod|multi pod|multiple pods|چند پاد|چندین پاد
scaling|scale|scalability|مقیاس پذیری|اسکیل|اسکیلینگ
replica|replicas|ریپلیکا|رپلیکا
replication|رپلیکیشن|همانند سازی
high availability|ha|high avalibilty|های اویلیبیلیتی|دسترس پذیری بالا
load balancer|load balancing|لود بالانسر|توزیع بار
sharding|شاردینگ|شارد بندی
deployment|deployments|استقرار
docker|داکر
ci cd|cicd|سی ای سی دی
database|databases|دیتابیس|پایگاه داده
index|indexes|indices|ایندکس|شاخص
composite index|ایندکس مرکب|ایندکس ترکیبی
deadlock|deadlocks|بن بست|ددلاک
lock|locks|locking|قفل
pagination|صفحه بندی
connection pool|pooling|استخر اتصال|کانکشن پول
cache|caching|کش
redis|ردیس
stampede|کش استمپید|استمپید
eviction|حذف کلید
ttl|انقضا
messaging|پیام رسانی|مسیجینگ
event driven architecture|event driven|eda|ایونت درایون|معماری رویداد محور
event|events|رویداد|رویدادها|رخداد|رخدادها
message|messages|پیام|پیام ها
queue|queues|صف|کیو
kafka|کافکا
rabbitmq|rabbit mq|ربیت|ربیت ام کیو|رابیت ام کیو
consumer group|consumer groups|گروه مصرف کننده
offset|offsets|آفست|افست
partition|partitions|پارتیشن
outbox|اوت باکس|اوتباکس
idempotency|idempotent|اید مپوتنسی|اید مپوتنت|ایدیمپوتنسی|تکرارپذیری
deduplication|duplicate|duplicates|تکراری
retry|retries|تلاش مجدد|ریتری
dlq|dead letter queue|صف خطا
saga|ساگا
backpressure|فشار برگشتی
web service|web services|webservice|وب سرویس|وبسرویس|سرویس وب
service|services|سرویس|سرویس ها
websocket|web socket|websockets|وب سوکت|وبسوکت
socket io|socket.io|socketio|سوکت ای او
socket|sockets|سوکت|ساکت
webhook|webhooks|وبهوک|وب هوک
graphql|گراف کیو ال
grpc|g rpc
rate limit|rate limiter|rate limiting|محدودیت نرخ|ریت لیمیت
auth|authentication|احراز هویت
authorization|سطح دسترسی|مجوز دسترسی
jwt|json web token|جی دبلیو تی
oauth|او اث
password|passwords|رمز عبور|پسورد
unit test|unit tests|تست واحد|یونیت تست
integration test|integration tests|تست یکپارچه
e2e|end to end|تست سرتاسری
jest|جست
mock|mocks|موک|ماک
test|tests|testing|تست
git|گیت
commit|commits|کامیت
branch|branches|برنچ
merge|مرج|ادغام
rebase|ریبیس|ری بیس
revert|ریورت
reset|ریست
conflict|conflicts|کانفلیکت|تعارض
stash|استش
pull request|pr|پول ریکوئست
solid|سالید
oop|object oriented|شی گرایی|شیء گرایی
design pattern|design patterns|الگوی طراحی|الگوهای طراحی
singleton|سینگلتون
factory|فکتوری
decorator|دکوراتور
strategy|استراتژی
performance|کارایی|پرفورمنس
latency|تاخیر
profiling|پروفایل
worker thread|worker threads|ورکر ترد
system design|طراحی سیستم
`.trim()

const aliases = new Map()
for (const line of aliasLines.split('\n')) {
  const [canonical, ...variants] = line.split('|').map(normalize)
  for (const variant of variants) if (variant && variant !== canonical) aliases.set(variant, canonical)
}
const aliasPattern = [...aliases.keys()].sort((a,b) => b.length-a.length)
  .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
const aliasRegex = new RegExp('(^| )(' + aliasPattern + ')(?= |$)', 'g')
export function canonicalize(value) {
  return normalize(value).replace(aliasRegex, (_, space, word) => space + aliases.get(word))
}

// Extra terms for frequently asked questions and concepts whose title uses a different expression.
const questionKeywords = {
  1:'EDA | event driven architecture', 4:'delivery semantics | delivery guarantee',
  5:'idempotent consumer | duplicate event | پیام تکراری',
  6:'dual write | transactional outbox', 7:'message ordering | partition key',
  19:'migration:generate | migration:run | migration:revert | ساخت مایگریشن',
  20:'expand contract | zero downtime | backfill | nullable',
  21:'N+1 | n plus one | query performance',
  22:'transaction | race condition | stock reservation | موجودی',
  23:'prisma migrate | migrate dev | migrate deploy | db push',
  33:'binary search | logarithmic | O(log n)',
  34:'sort before search | جستجو آرایه', 35:'Array.sort | comparator | numeric sort',
  37:'sorting algorithms | الگوریتم مرتب سازی', 39:'rotated array',
  51:'WebSocket | SSE | polling | socket', 52:'sticky session | horizontal scaling | Redis adapter',
  53:'duplicate charge | idempotency key | پرداخت تکراری',
  60:'HTTP status | status code', 66:'HA | high availability | load balancer',
  67:'replica | horizontal scaling | vertical scaling | sharding',
  70:'rate limiter | token bucket', 78:'DI | dependency injection | IoC | تزریق وابستگی',
  79:'NestJS execution order | request lifecycle | middleware | guard | interceptor | pipe | exception filter | ترتیب اجرای گارد',
  80:'NestJS lifecycle | global controller route | interceptor order', 82:'provider scope | singleton | request | transient',
  83:'useValue | useClass | useFactory | useExisting | custom provider',
  85:'DTO | validation pipe', 88:'JavaScript Proxy | Reflect | traps',
  89:'memory leak | heap snapshot | garbage collection | memory management',
  90:'TypeScript generic | keyof | type constraints',
  99:'DDD | domain driven design | bounded context | domain driven',
  100:'monolith | modular monolith | microservices',
  101:'Node.js architecture | CPU bound | I/O bound',
  102:'layer architecture | layered architecture | n tier',
  107:'technical lead | architectural decision | ADR',
  108:'Kubernetes | multiple pods | pod deployment | multi pod | deployment چند پاد | service multiple pods',
  109:'rolling update | zero downtime | rollback',
  110:'readiness probe | liveness probe | startup probe',
  111:'HPA | Kubernetes autoscaling | افزایش پاد',
  114:'CI/CD | delivery pipeline', 116:'EXPLAIN ANALYZE | slow query | database index',
  118:'isolation level | read committed | repeatable read | serializable',
  119:'deadlock | lock ordering', 124:'cache aside | stale cache | TTL',
  129:'SOLID | SRP OCP LSP ISP DIP | OOP', 135:'worker threads | cluster | libuv',
  139:'authn | authz | authentication | authorization', 140:'JWT | exp | iss | aud',
  144:'unit test | integration test | E2E', 145:'message consumer | duplicate | retry',
  148:'git merge | git rebase', 149:'git reset | git revert | git restore',
  153:'failed migration | prisma migrate resolve', 154:'keyset pagination | search_after | tie breaker',
  336:'dutch national flag | مرتب سازی صفر یک دو', 346:'Kadane | maximum subarray | بیشترین مجموع زیرآرایه',
  356:'sliding window maximum | بیشترین پنجره لغزان', 364:'valid parentheses | balanced brackets | پرانتز متوازن',
  369:'reverse linked list | معکوس لیست پیوندی', 375:'BST | binary search tree | درخت جستجوی دودویی',
  381:'number of islands | جزیره ماتریس', 386:'union find | DSU | disjoint set',
  396:'LIS | longest increasing subsequence | طولانی ترین زیردنباله صعودی',
  398:'house robber | dynamic programming', 1009:'replica database | physical replication | logical replication'
}

const stopWords = new Set(`a an the is are was were be been to in on of for from by do does did you your what which how when why can could should would and or vs with
چگونه چطور چیست چی چیه هست بود است کنید کنیم میکنیم کن را در چه طور با به برای یک و رو از بده توضیح توی نشیم چیکار کنم تفاوت فرق بین ها باید میشه میزنی میزنین میزنیم می زنیم مثال بزنید هایی یه داریم کدام چجوری جوری سؤال سوال عمل کار کنید شدن شود هم روی استفاده`.split(/\s+/))

function field(text, weight, kind) {
  const raw = normalize(text)
  const canonical = canonicalize(raw)
  return { raw: ' ' + raw + ' ', canonical: ' ' + canonical + ' ', tokens: new Set(canonical.split(' ')), weight, kind }
}
const hasPhrase = (f, phrase) => f.raw.includes(' ' + phrase + ' ')

function queryParts(query, mode) {
  if (mode === 'phrase') {
    const phrase = normalize(query)
    return phrase ? [{ value: phrase, exact: true }] : []
  }
  const parts = []
  for (const match of query.matchAll(/"([^"]*)"|«([^»]*)»|([^"«»]+)/g)) {
    const quoted = match[1] ?? match[2]
    if (quoted !== undefined) {
      const phrase = normalize(quoted)
      if (phrase) parts.push({value: phrase, exact:true})
      continue
    }
    const words = canonicalize(match[3]).split(' ').filter(Boolean)
    for (const word of words) if (!stopWords.has(word)) parts.push({value:word, exact:false})
  }
  // A search consisting solely of function words still searches those words.
  if (!parts.length && normalize(query)) return canonicalize(query).split(' ').map(value => ({value,exact:false}))
  return parts.filter((p,i) => parts.findIndex(other=>other.value===p.value && other.exact===p.exact) === i)
}

export function createSearch(bank, topics, subtopics) {
  const groups = new Map(subtopics.map(g => [g.id, g]))
  const indexed = bank.map(question => {
    const group = groups.get(question.subtopic)
    const subject = field(question.q + ' ' + question.question, 48, 'Title')
    const explicit = [question.k, questionKeywords[question.id]].filter(Boolean).join(' | ')
    // Attach a category term to an individual question only when its title or answer actually mentions it.
    const body = field(question.a, 12, 'Answer')
    const technical = group.keywords.filter(keyword => {
      const phrase = canonicalize(keyword)
      return subject.canonical.includes(' ' + phrase + ' ') || body.canonical.includes(' ' + phrase + ' ')
    })
    const keywords = field([explicit, ...technical].join(' | '), 38, 'Keywords')
    const category = field(group.name, 15, 'Subtopic')
    const topic = field(topics[question.topic].en, 7, 'Topic')
    const example = field(question.d, 5, 'Example')
    const code = field(question.code || '', 10, 'Code')
    const followup = field(question.followup || '', 8, 'Follow-up')
    return { question, fields:[subject,keywords,category,topic,body,example,code,followup], group }
  })
  const byId = new Map(indexed.map(entry => [entry.question.id, entry]))
  const top = new Map(Object.entries({
    'dependency injection':78, 'ddd':99, 'guard':79, 'order guard':79, 'proxy':88,
    'typescript':90, 'generic':90, 'memory leak':89, 'unit test':144, 'high availability':66,
    'binary search':33, 'multiple pod':108, 'kubernetes multiple pod':108,
    'migration':19, 'jwt':140, 'n+1':21, 'sort algorithm':37, 'algorithm sort':37,
    'layered architecture':102, 'messaging':1, 'event driven architecture':1601,
    'message broker':1602, 'circular dependency':1651, 'forwardref':1653,
    'prefetchcount':1647, 'noack':1646, 'produceronlymode':1648,
    'acks':1628, 'durable':1611, 'x message ttl':1615,
    'event loop':1666, 'closure':1667, 'promise all':1765, 'promise allsettled':1766,
    'promise race':1767, 'promise any':1768, 'shallow copy':1669, 'deep copy':1669,
    'temporal dead zone':1670, 'prototype chain':1672, 'async await':1673,
    'garbage collection':1674, 'loose equality strict equality':1676, 'weakmap':1678, 'call apply bind':1680,
    'object freeze object seal':1683, 'symbol':1684, 'immutability':1685,
    'forin forof':1687, 'debounce throttle':1688, 'currying':1689,
    'weak reference':1690, 'generator function':1691, 'event delegation':1692,
    'abortcontroller promise race':1693, 'commonjs esm':1694, 'worker thread child process':1695,
    'call stack':1760, 'execution context javascript':1762, 'lexical environment':1763,
    'type coercion':1764, 'event emitter':1833, 'nestjs event emitter':1755,
    'custom decorator':1749, 'createparamdecorator':1756, 'exception handling':1750,
    'imports':1752, 'provider':1753, 'exports':1754,
    'nestjs imports':1752, 'nestjs provider':1753, 'nestjs exports':1754,
    'git blob':1773, 'git tree':1774, 'git commit object':1775, 'git tag object':1776,
    'git hash':1785, 'git reset':1828, 'git revert':1829, 'git workflow':1830,
    'commit strategy':1831, 'git hooks':1782, 'git submodule':1783, 'git subtree':1784,
    'git cherry pick':1777, 'round robin least connections':1786, 'database scaling':1787,
    'partition tolerance':1791, 'orchestration':1793, 'choreography':1794,
    'idempotency key':1795, 'encryption':1803, 'hashing':1804, 'encoding':1805,
    'base64':1806, 'rbac':1808, 'abac':1809, 'acl':1810, 'throttling':1812,
    'defense in depth':1815, 'zero trust':1816, 'testing strategy':1818, 'test strategy':1818,
    'contract testing':1822, 'test pyramid':1826,
    'solid':129, 'srp':1124, 'ocp':1129, 'lsp':1134, 'isp':1139, 'dip':1144,
    'single responsibility principle':1124, 'open closed principle':1129,
    'liskov substitution principle':1134, 'interface segregation principle':1139,
    'dependency inversion principle':1144, 'dependency inversion':1144,
    'strategy pattern':1149, 'state machine':1154, 'factory method':1160,
    'abstract factory':1161, 'builder pattern':1164, 'adapter pattern':1169,
    'decorator pattern':1174, 'command pattern':1184, 'chain of responsibility':1189,
    'repository pattern':1199, 'unit of work':1200, 'specification pattern':1203,
    'singleton pattern':1204, 'template method':1209,
    'event loop delay':1229, 'event loop utilization':1230, 'elu':1230,
    'monitoreventloopdelay':1231, 'cpu profile':1225, 'uv threadpool size':1237,
    'highwatermark':1254, 'coordinated omission':1285, 'saturation knee':1291
  }))

  function search(query, options={}) {
    const {mode='keywords', topic=null, subtopic='', priority=false, review=false, bookmarks=null, documented=false, supplemental=false, seniorJavaScript=false, must=false, withCode=false}=options
    const include = r => (topic===null || r.topic===topic) && (!subtopic || r.subtopic===subtopic)
      && (!priority || r.priority) && (!review || r.starred) && (!bookmarks || bookmarks.has(r.id))
      && (!documented || r.ref) && (!supplemental || r.supplemental) && (!seniorJavaScript || (r.id>=1666&&r.id<=1695)) && (!must||r.must) && (!withCode || r.code)

    const raw = normalize(query)
    const id = raw && /^\d+$/.test(raw) ? Number(raw) : null
    if (/^\s*#[0-9۰-۹٠-٩]+\s*$/.test(query) || (id!==null && /^0\d+$/.test(raw))) {
      const record=byId.get(id)
      return record && include(record.question) ? [{question:record.question, matched:['ID']}] : []
    }
    const parts = queryParts(query, mode)
    if (!parts.length) return indexed.filter(entry=>include(entry.question)).map(({question})=>({question,matched:[]}))
    const whole = canonicalize(query)
    const ranked = []
    const categoryOnly = []
    for (const entry of indexed) {
      const {question, fields} = entry
      if (!include(question)) continue
      // Bare status codes such as 401 should also produce genuine HTTP-code results.
      const idMatch = mode!=='phrase' && /^\s*[0-9۰-۹٠-٩]+\s*$/.test(query) && id===question.id
      // Keywords mode uses title, keywords and categories. Full text and phrase modes add the answer and example.
      const searchable = mode==='keywords' ? fields.slice(0,4) : fields
      const matches = parts.map(part => {
        return searchable.filter(f => part.exact ? hasPhrase(f,part.value) : f.tokens.has(part.value))
          .sort((a,b)=>b.weight-a.weight)[0]
      })
      if (matches.some(f=>!f) && !idMatch) continue
      let score = matches.reduce((sum,f)=>sum+(f?.weight||0),0)
      const matched = [...new Set(matches.filter(Boolean).map(f=>f.kind))]
      if (idMatch) {
        score += (id>=100 && id<=599) ? 10 : 1000
        matched.push('ID')
      }
      // A complete phrase in the title or keyword list beats words spread across several fields.
      if (parts.length>1) {
        const consecutive = parts.map(part=>part.value).join(' ')
        if (fields[0].canonical.includes(' '+consecutive+' ')) score += 65
        else if (fields[1].canonical.includes(' '+consecutive+' ')) score += 42
        else if (entry.group.name && fields[2].canonical.includes(' '+consecutive+' ')) score += 12
      }
      if (top.get(whole)===question.id || top.get(parts.map(p=>p.value).join(' '))===question.id) score+=110
      if (question.priority) score+=5
      if (question.starred) score+=2
      const result = {question,score,matched}
      const directHit = idMatch || matched.some(kind => kind !== 'Topic' && kind !== 'Subtopic')
      // Category terms narrow a search, but do not swamp a specific keyword with sibling questions.
      if (directHit) ranked.push(result)
      else categoryOnly.push(result)
    }
    const results = ranked.length ? ranked : categoryOnly
    return results.sort((a,b)=>b.score-a.score || a.question.id-b.question.id)
  }
  return {search}
}


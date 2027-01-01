import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createSearch, normalize } from './search.mjs'

const html = readFileSync('index.html', 'utf8')
const { bank, topics, subtopics } = JSON.parse(html.split('const {bank,topics,subtopics}=')[1].split(';\n')[0])
const engine = createSearch(bank, topics, subtopics)
const ids = (query, options) => engine.search(query,options).map(result => result.question.id)
const first = (query, expected, options) => assert.equal(ids(query,options)[0],expected,query)

assert.equal(bank.length,1984)
assert.equal(new Set(bank.map(r=>r.id)).size,1984)
assert.equal(subtopics.reduce((n,s)=>n+s.count,0),1984)
assert.equal(bank.filter(r=>/[\u0600-\u06ff]/.test(r.question)).length,1984)
assert.equal(bank.filter(r=>r.topic===5&&r.followup).length,141)
assert(bank.every(r=>r.followup||r.related.length))
assert(bank.every(r=>r.related.every(id=>id!==r.id&&bank.find(other=>other.id===id)?.subtopic===r.subtopic)))
const messagingSource=readFileSync('topics/01-messaging.md','utf8').replaceAll('\r','')
const largePayloadQuestion=messagingSource.split(/^## 232\. /m)[1].split(/^## /m)[0]
const largePayloadExample=largePayloadQuestion.split('\n\n').find(field=>field.startsWith('**Example** ')).slice('**Example** '.length)
assert.equal(bank.find(r=>r.id===232).d,largePayloadExample)
assert.equal(bank.filter(r=>r.topic===6&&r.followup).length,144)
assert.equal(ids('',{supplemental:true}).length,384)
assert.equal(ids('',{must:true}).length,bank.filter(r=>r.must).length)
assert.equal(ids('',{must:true}).length,232)
assert(bank.filter(r=>r.id>=1696&&r.id<=1833).every(r=>r.must&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1834&&r.id<=1903).every(r=>r.topic===11&&r.supplemental&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1904&&r.id<=1940).every(r=>r.topic===9&&r.supplemental&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1941&&r.id<=1955).every(r=>r.topic===7&&r.supplemental&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1956&&r.id<=1967).every(r=>r.topic===5&&r.supplemental&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1968&&r.id<=1978).every(r=>r.topic===11&&r.supplemental&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1979&&r.id<=1982).every(r=>r.topic===12&&r.supplemental&&r.must&&r.followup&&r.d))
assert(bank.filter(r=>r.id>=1983).every(r=>r.topic===14&&r.supplemental&&r.followup&&r.d))
assert.equal(ids('',{nestLead:true}).length,20)
assert.deepEqual(bank.filter(r=>r.nestLeadOrder).sort((a,b)=>a.nestLeadOrder-b.nestLeadOrder).map(r=>r.id),[79,83,1758,1653,1750,1759,85,1956,1957,1958,1959,1960,1961,1962,1963,1660,1964,1965,1966,1967])
assert.deepEqual(ids('',{databaseEssentials:true}),Array.from({length:37},(_,i)=>1904+i))
assert.deepEqual(ids('',{architectureEssentials:true}),Array.from({length:15},(_,i)=>1941+i))
assert.equal(ids('',{databaseEssentials:true,topic:7}).length,0)
assert.equal(ids('',{architectureEssentials:true,topic:9}).length,0)
assert.deepEqual(ids('',{patternEssentials:true}),[...Array.from({length:70},(_,i)=>1834+i),...Array.from({length:11},(_,i)=>1968+i)])
assert.equal(ids('',{patternEssentials:true,topic:12}).length,0)
for(const topic of [11,12,13,14,15]) assert(bank.filter(r=>r.topic===topic).every(r=>r.followup&&r.d))
assert.deepEqual(ids('',{seniorJavaScript:true}),Array.from({length:30},(_,i)=>1666+i))
assert.equal(ids('',{seniorJavaScript:true,topic:5}).length,0)
assert.equal(normalize('تَايپ‌اسكريپت ۱۲٣'),'تایپ اسکریپت 123')
const chapterCounts=[150,100,100,100,137,141,144,115,100,137,100,181,104,136,112,127]
for (let i=0;i<topics.length;i++) {
  assert.equal(ids('',{topic:i}).length,chapterCounts[i])
  assert.equal(ids('',{topic:i,priority:true}).length,10)
}
for(const g of subtopics) {
  assert.equal(ids('',{subtopic:g.id}).length,g.count)
  assert(ids('',{subtopic:g.id}).every(id=>bank.find(r=>r.id===id).topic===g.topic))
}
assert.equal(ids('',{review:true}).length,50)
assert.equal(ids('',{withCode:true}).length,267)
assert.equal(ids('',{bookmarks:new Set([79])}).length,1)
assert.deepEqual(ids('#۰۷۹'),[79])
assert.deepEqual(ids('#1600'),[1600])
assert.deepEqual(ids('079'),[79])
assert.deepEqual(ids('#079',{topic:0}),[])
assert.deepEqual(ids('guard migration pterodactyl'),[])
assert.deepEqual(ids('"guard migration"'),[])
assert.deepEqual(ids('unrelatednonsense'),[])
for(const [query,id] of [
  ['DI',78],['ترتیب گارد',79],['middleware quard pip',79],['DDD',1941],
  ['memory leak',89],['نشت حافظه',89],['binary search',33],['باینری سرچ',33],
  ['چند پاد',108],['generic',90],['N+1',21],['migration',19],['HA',66],
  ['JWT',140],['proxy',88],['migration:run',19],['کافکا',3],
  ['تفاوت optimistic و pessimistic',24],['unit test',144],['layer architecture',102]
]) first(query,id)
assert(ids('"read committed"',{topic:9}).includes(118))
assert(ids('query runner',{mode:'full',topic:1}).includes(27) || ids('QueryRunner',{topic:1}).includes(27))
assert(ids('consumer group kafka',{topic:0}).includes(12))
assert(ids('401',{mode:'phrase',topic:3}).includes(60))
assert(!ids('401',{mode:'phrase'}).includes(401))
assert.deepEqual(ids('TypeORM N+1').sort((a,b)=>a-b),[21,1957])
assert.equal(ids('WebSocket').length<30,true)
assert.deepEqual(ids('unrelatednonsense',{mode:'full'}),[])
first('nest order guards',79)
first('سرویس چند پاد',108)
first('ایندکس ترکیبی',1917)
first('event driven architecture',1601)
first('circular dependecy',1651)
first('forwardRef',1653)
first('noAck',1646)
first('prefetchCount',1647)
first('x-message-ttl',1615)
first('پراپرتی durable',1611)
first('event loop',1666)
first('کلوژر',1667)
first('Promise.all',1765)
first('Promise.all',1668,{seniorJavaScript:true})
first('کپی عمیق',1669)
first('TDZ',1670)
first('Prototype Chain',1672)
first('async await',1673)
first('garbage collector',1674)
first('== ===',1676)
first('WeakMap',1678)
first('call apply bind',1680)
first('Symbol',1684)
first('for...in for...of',1687)
first('Debounce Throttle',1688)
first('WeakRef',1690)
first('Event Delegation',1692)
first('AbortController Promise.race',1693)
first('Worker Threads Child Processes',1695)
first('Event Emiter',1833)
first('EventEmitter',1755,{topic:5})
first('call stack',1760)
first('lexcical environment',1763)
first('git blob',1773)
first('git reset',1828)
first('git subtree',1784)
first('commit strategy',1831)
first('Base64',1806)
first('ABAC',1809)
first('testing strategy',1818)
first('partition tolerance',1791)
first('orchestration',1793)
first('idempotency key',1795)
for(const [query,id] of [
  ['SRP',1836],['OCP',1837],['LSP',1838],['ISP',1839],['DIP',1840],
  ['strategy pattern',1860],['state machine',1154],['factory method',1849],
  ['abstract factory',1850],['builder pattern',1851],['adapter pattern',1853],
  ['decorator pattern',1855],['command pattern',1864],['chain of responsibility',1865],
  ['repository pattern',1872],['unit of work',1873],['singleton pattern',1847],['template method',1866],
  ['bridge pattern',1857],['composite pattern',1858],['flyweight pattern',1859],
  ['mediator pattern',1867],['visitor pattern',1870],['interpreter pattern',1871],
  ['null object pattern',1875],['bulkhead pattern',1880],['transactional outbox pattern',1882],
  ['anti corruption layer',1897]
]) first(query,id,{topic:11})
first('strategy pattern',1860,{patternEssentials:true})
first('unit of work',1873,{patternEssentials:true})
first('proxy',1856,{patternEssentials:true})
first('polymorphism',1899,{patternEssentials:true})
first('active record',1902,{patternEssentials:true})
first('DAO',1903,{patternEssentials:true})
for(const [query,id] of [
  ['postcondition',1136],['exception contract',1137],['unsupported operation',1142],
  ['ISP unit tests',1143],['dependency direction',1144],['DI vs DIP',1145],['composition root',1146]
]) {
  first(query,id,{topic:11})
  assert.deepEqual(ids('#'+id),[id])
  assert(bank.find(r=>r.id===id)?.code)
}
for(const [query,id] of [
  ['DRY',1968],['KISS',1969],['YAGNI',1970],['tight coupling',1971],['loose coupling',1972],
  ['temporal coupling',1973],['Law of Demeter',1974],['encapsulation',1975],['abstraction',1976],
  ['leaky abstraction',1977],['overengineering',1978]
]) first(query,id,{patternEssentials:true})
first('concurrency parallelism',1979,{topic:12})
first('CPU-bound I/O-bound',1980,{topic:12})
first('bounded concurrency NodeJS',1981,{topic:12})
first('memory pressure',1982,{topic:12})
first('test spy',1983,{topic:14})
first('test fixture',1984,{topic:14})
assert(ids('testing strategy',{must:true}).includes(1818))
assert(ids('memory pressure',{must:true}).includes(1982))
for(const [query,id] of [
  ['Index',1904],['EXPLAIN',1905],['EXPLAIN ANALYZE',1906],['Transaction',1907],
  ['ACID',1908],['Isolation Level',1909],['Lock',1910],['Deadlock',1911],
  ['MVCC',1912],['Replication',1913],['Sharding',1914],['Partitioning',1915],
  ['atomicity',1921],['consistency',1922],['isolation',1909],['ACID isolation',1923],['durability',1924],
  ['read committed',1926],['repeatable read',1927],['serializable',1928],
  ['optimistic pessimistic',1929],['skip locked',1931],['replication lag',1939]
]) first(query,id,{databaseEssentials:true})
for(const [query,id] of [
  ['domain driven',1941],['strategic DDD',1942],['bounded context',1944],
  ['data driven',1948],['TDD',1952],['test driven',1952],['red green refactor',1952],
  ['DDD data driven TDD',1955]
]) first(query,id,{architectureEssentials:true})
for(const [query,id] of [
  ['CPU profile',1225],['Event Loop Delay',1229],['ELU',1230],['monitorEventLoopDelay',1231],
  ['UV_THREADPOOL_SIZE',1237],['heap snapshot',1247],['highWaterMark',1254],
  ['maxSockets',1265],['coordinated omission',1285],['saturation knee',1291]
]) first(query,id,{topic:12})
assert.equal(ids('memory leak',{seniorJavaScript:true})[0],1667)
assert(ids('middleware',{topic:5}).includes(79))
assert(ids('middleware',{topic:2}).length===0)
for(const [query,id] of [
  ['request lifecycle',79],['useFactory',83],['request scope',1758],['forwardRef',1653],
  ['ValidationPipe',85],['QueryRunner',1956],['N+1',1957],['memory leak',1958],
  ['modular monolith',1959],['JWT',1961],['observability',1963],['idempotent consumer',1964],
  ['tenant isolation',1966],['ConfigModule',1967]
]) first(query,id,{nestLead:true})
console.log('Search checks passed for',subtopics.length,'subtopics')


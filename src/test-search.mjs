import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createSearch, normalize } from './search.mjs'

const html = readFileSync('index.html', 'utf8')
const { bank, topics, subtopics } = JSON.parse(html.split('const {bank,topics,subtopics}=')[1].split(';\n')[0])
const engine = createSearch(bank, topics, subtopics)
const ids = (query, options) => engine.search(query,options).map(result => result.question.id)
const first = (query, expected, options) => assert.equal(ids(query,options)[0],expected,query)

assert.equal(bank.length,1600)
assert.equal(new Set(bank.map(r=>r.id)).size,1600)
assert.equal(subtopics.reduce((n,s)=>n+s.count,0),1600)
assert.equal(normalize('تَايپ‌اسكريپت ۱۲٣'),'تایپ اسکریپت 123')
for (let i=0;i<topics.length;i++) {
  assert.equal(ids('',{topic:i}).length,100)
  assert.equal(ids('',{topic:i,priority:true}).length,10)
}
for(const g of subtopics) {
  assert.equal(ids('',{subtopic:g.id}).length,g.count)
  assert(ids('',{subtopic:g.id}).every(id=>bank.find(r=>r.id===id).topic===g.topic))
}
assert.equal(ids('',{review:true}).length,50)
assert.equal(ids('',{withCode:true}).length,92)
assert.equal(ids('',{bookmarks:new Set([79])}).length,1)
assert.deepEqual(ids('#۰۷۹'),[79])
assert.deepEqual(ids('#1600'),[1600])
assert.deepEqual(ids('079'),[79])
assert.deepEqual(ids('#079',{topic:0}),[])
assert.deepEqual(ids('guard migration pterodactyl'),[])
assert.deepEqual(ids('"guard migration"'),[])
assert.deepEqual(ids('unrelatednonsense'),[])
for(const [query,id] of [
  ['DI',78],['ترتیب گارد',79],['middleware quard pip',79],['DDD',99],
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
assert.deepEqual(ids('TypeORM N+1'),[21])
assert.equal(ids('WebSocket').length<30,true)
assert.deepEqual(ids('unrelatednonsense',{mode:'full'}),[])
first('nest order guards',79)
first('سرویس چند پاد',108)
first('ایندکس ترکیبی',937)
assert(ids('middleware',{topic:5}).includes(79))
assert(ids('middleware',{topic:2}).length===0)
console.log('Search checks passed for',subtopics.length,'subtopics')


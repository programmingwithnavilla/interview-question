// Run with Node 20+ from the project root. Markdown is the source of truth.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createCatalog } from './catalog.mjs'
const read = path => readFileSync(path, 'utf8').replaceAll('\r','').trim()
const write = (path, text) => writeFileSync(path,text+'\n')
const topics=[], bank=[]
// Ten editorial picks per subject, including every starred quick-review question.
const focus = [
  [1,2,3,4,5,6,7,8,13,14],
  [19,20,21,22,23,24,25,27,28,153],
  [33,34,35,36,37,38,39,40,41,154],
  [51,52,53,54,55,56,57,59,60,62],
  [65,66,67,68,69,70,71,72,73,76],
  [78,79,80,81,82,83,84,85,86,600],
  [88,89,91,92,93,94,95,98,710,716],
  [99,100,101,102,103,104,105,106,107,795],
  [108,109,110,111,112,113,114,115,851,904],
  [116,117,118,119,120,121,122,937,989,1009],
  [124,125,126,127,128,1034,1047,1049,1079,1095],
  [129,130,131,132,133,1145,1154,1160,1200,1204],
  [134,135,136,137,138,1229,1234,1245,1269,1284],
  [139,140,141,142,143,1329,1335,1344,1355,1376],
  [144,145,146,147,1415,1436,1440,1451,1460,1476],
  [148,149,150,151,1522,1531,1544,1554,1557,1561],
  [90,96,97,725,729,736,737,739,743,2079]
]
const studies = {152:'AWS Storage Blog',153:'Prisma Migrate',154:'Elastic Docs',53:'Shopify Engineering',71:'GitHub incident'}
for(const file of readdirSync('topics').filter(f=>f.endsWith('.md')).sort()){
  const [body, links]=read('topics/'+file).split('\n---\n')
  const [heading,...items] = body.split(/^## /m)
  const en=heading.slice(2).trim()
  const refs=[...links.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)].map(m=>[m[1],m[2]])
  const topic=topics.length
  topics.push({en,file,count:items.length,refs})
  const scenarios=new Map()
  for(const item of items){
    const [main,keys='']=item.trim().split('\n\n**کلیدواژه‌ها** ')
    const [title,...fields]=main.split('\n\n')
    const [,num,name]=title.match(/^(\d{3,4})\. (.+)$/)
    const id=Number(num), starred=name.endsWith(' ★')
    const q=name.replace(/ ★$/,'')
    const group=q.includes(' — ')?q.split(' — ')[0]:''
    const ownScenario=fields[0]?.startsWith('**Scenario** ')?fields.shift().slice('**Scenario** '.length):''
    if(ownScenario)scenarios.set(group,ownScenario)
    const context=scenarios.get(group)||''
    const question=fields[0]?.startsWith('> ')?'':fields.shift()
    if(fields[0]?.trim()===q)fields.shift()
    const answer=fields.shift()
    if(!answer?.startsWith('> '))throw Error(file+' / '+title+' — expected an answer starting with > ')
    const followIndex=fields.findIndex(field=>field.startsWith('**Follow-up** '))
    const followup=followIndex<0?'':fields.splice(followIndex,1)[0].slice('**Follow-up** '.length)
    const relatedIndex=fields.findIndex(field=>field.startsWith('**Follow-up questions** '))
    const related=relatedIndex<0?[]:[...fields.splice(relatedIndex,1)[0].matchAll(/#(\d{3,4})\b/g)].map(match=>Number(match[1]))
    const example=fields[0]?.startsWith('```')?'':fields.shift()||''
    const detail=example.startsWith('**Example** ')
      ?example.slice('**Example** '.length)
      :[context,example].filter(Boolean).join(' ')
    const block=fields.join('\n\n')
    const a=answer.slice(2)
    const match=block?.match(/^```(\w+)\n([\s\S]+)\n```$/)
    const ref=refs.find(([label])=>label===studies[id])
    if(!a || !detail || !/[\u0600-\u06ff]/.test(question) || (block && !match) || (studies[id]&&!ref) || bank.some(r=>r.id===id||r.q===q)) throw Error(file+' / '+title)
    bank.push({topic,id,num,q,question,a,d:detail,k:keys,followup,related,starred,priority:focus[topic].includes(id),supplemental:id>1600,scenario:!!context&&!example,lang:match?.[1],code:match?.[2],ref})
  }
}
const quick=bank.filter(r=>r.starred)
const baseCounts=[100,100,100,100,100,100,75,100,100,100,100,100,100,100,100,100,25]
if(topics.length!==baseCounts.length || topics.some((t,i)=>bank.filter(r=>r.topic===i&&!r.supplemental).length!==baseCounts[i] || bank.filter(r=>r.topic===i&&r.priority).length!==10))throw Error('Check chapter sizes and priority IDs')
const seniorJavaScript = r => r.id>=1666&&r.id<=1695
const seniorTypeScript = r => r.id>=2070&&r.id<=2099
const expertTypeScript = r => r.id>=2100&&r.id<=2109
const patternEssentials = r => r.topic===11&&r.supplemental
const databaseEssentials = r => r.topic===9&&r.supplemental
const architectureEssentials = r => r.topic===7&&r.supplemental
const nestLeadIds = [79,83,1758,1653,1750,1759,85,1956,1957,1958,1959,1960,1961,1962,1963,1660,1964,1965,1966,1967]
for(const [index,id] of nestLeadIds.entries()) {
  const question=bank.find(r=>r.id===id&&r.topic===5)
  if(!question||!question.followup)throw Error('Missing NestJS Tech Lead question '+id)
  question.nestLeadOrder=index+1
}
const mustIds = new Set([78,79,82,87,88,89,91,92,93,94,95,98,1651,1653,1655,1664,1665,139,140,141,142,143,144,145,146,147,148,149,150,151,1505,1507,1509,1516,1541,1542,1543,1544,1553,1556,1561,1581,1586,65,66,67,68,70,72,73,77,118,125,130,1,5,6,14,15,1601,1602,1614,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1680,1690,1693,1694,1695])
const mustPerformanceIds = new Set([134,135,136,137,138,1229,1230,1234,1247,1254,1269,1292,1979,1980,1981,1982])
mustIds.add(2069)
for(const question of bank) question.must=mustIds.has(question.id)||mustPerformanceIds.has(question.id)||(question.id>=1696&&question.id<=1833)
if(bank.filter(r=>r.id>=1601&&r.id<=1650&&r.topic===0).length!==50 || bank.filter(r=>r.id>=1651&&r.id<=1665&&r.topic===5).length!==15 || bank.filter(seniorJavaScript).length!==30)throw Error('Check supplemental questions')
if(bank.filter(seniorTypeScript).length!==30 || bank.filter(seniorTypeScript).some(r=>r.topic!==16))throw Error('Check TypeScript 30 questions')
if(bank.filter(expertTypeScript).length!==10 || bank.filter(expertTypeScript).some(r=>r.topic!==16))throw Error('Check TypeScript Expert 10 questions')
if(quick.some(r=>!r.priority)||new Set(bank.map(r=>r.a)).size!==bank.length)throw Error('Check priority or duplicate answers')
if(quick.length!==50)throw Error('Review must have 50 questions')
const subtopics=createCatalog(topics,bank)
const bankById=new Map(bank.map(r=>[r.id,r]))
if(bank.some(r=>!r.followup&&!r.related.length||r.related.some(id=>id===r.id||bankById.get(id)?.subtopic!==r.subtopic)))throw Error('Check follow-up coverage')
const searchSource=read('src/search.mjs').replace(/^export /gm,'')
const html=read('src/page.html')
  .replace('/*BANK*/',()=>JSON.stringify({topics,bank,subtopics}).replaceAll('<','\\u003c'))
  .replace('/*SEARCH*/',()=>searchSource)
  .replace('/*STYLES*/',()=>read('src/notes.css'))
  .replace('/*UI*/',()=>read('src/ui.js'))
write('index.html',html)
const link=t=>'['+t.en+'](topics/'+t.file+')'
// Match Markdown heading links used by GitHub and common local Markdown previews.
const slug = heading => heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/ /g,'-')
const questionLink = r => {
  const heading = r.num+'. '+r.q+(r.starred?' ★':'')
  return '['+r.num+'. '+r.q+'](topics/'+topics[r.topic].file+'#'+slug(heading)+')'
}
write('keyword-index.md','# Keyword and Subtopic Index\n\nفهرست زیر برای مرور و جست‌وجوی سریع است. شمارهٔ سؤال‌ها در تمام فایل‌ها یکسان است. با Ctrl+F کلیدواژهٔ فارسی یا انگلیسی را پیدا کن. برای فیلتر دقیق و ترکیب چند کلیدواژه از [نسخهٔ HTML](index.html) استفاده کن.\n\n'+topics.map(t=>'- ['+t.en+'](#'+slug(t.en)+')').join('\n')+'\n\n'+topics.map((t,i)=>
  '## '+t.en+'\n\n'+subtopics.filter(g=>g.topic===i).map(g=>
    '### '+g.name+' ('+g.count+')\n\n**Keywords** '+g.keywords.join(' · ')+'\n\n'+
    bank.filter(r=>r.subtopic===g.id).map(r=>'- '+questionLink(r)+(r.priority?' ★':'')+'\n  '+r.question).join('\n')
  ).join('\n\n')
).join('\n\n'))
function markdownQuestion(r) {
  return '### '+r.num+'. '+r.q+'\n\n'+r.question+'\n\n'+r.a+
    '\n\n**Example** '+r.d+
    (r.code?'\n\n```'+r.lang+'\n'+r.code+'\n```':'')+
    (r.followup?'\n\n**Follow-up** '+r.followup:'')+
    (r.related.length?'\n\n**Follow-up questions**\n\n'+r.related.map(id=>'- '+questionLink(bankById.get(id))+' · '+bankById.get(id).question).join('\n'):'')
}
function topicSelection(predicate) {
  return topics.map((t,i)=>{
    const chosen=bank.filter(r=>r.topic===i&&predicate(r))
    return chosen.length?'## '+link(t)+'\n\n'+chosen.map(markdownQuestion).join('\n\n'):''
  }).filter(Boolean).join('\n\n')
}
write('priority-160.md','# Backend Interview Notes — 10 per Topic\n\nاز هر فصل ده سؤال برای مرور اولیه انتخاب شده است. اولویت‌ها بر اساس مثال‌های آزمون، بازخورد ارزیابی و کاربرد در تصمیم‌های فنی‌اند. شماره‌ها در همهٔ فایل‌ها یکسان‌اند.\n\n'+topicSelection(r=>r.priority))
write('quick-50.md','# Backend Interview Notes — 50 Questions\n\nبا ۶۰ دقیقه زمان برای ۵۰ سؤال، سهم متوسط هر پاسخ ۷۲ ثانیه است. برای داشتن ۱۰ دقیقه وقت بازبینی، هر سؤال را در یک دقیقه جمع کن. برای نمونهٔ کامل روی پیوند مبحث بزن و شماره را جست‌وجو کن.\n\n'+topicSelection(r=>r.starred))
write('messaging-nest-drills.md','# Interview Drills — Messaging & NestJS\n\nسؤال‌های تکمیلی در Messaging شامل معماری Event-driven و تنظیمات Kafka، RabbitMQ، CloudEvents و BullMQ و سؤال‌های تکمیلی در NestJS درباره DI، Circular Dependency و Execution Context.\n\n'+topicSelection(r=>r.supplemental&&(r.topic===0||r.topic===5)))
write('must-review.md','# Must Review — Technical Interview\n\nسؤال‌های تعیین‌شده در must.md و مفاهیم مرتبط، با پاسخ و مثال مهندسی. در [HTML](index.html) از مجموعه Must Review استفاده کن.\n\n'+topicSelection(r=>r.must))
function subtopicSelection(predicate) {
  return subtopics.map(group=>{
  const questions=bank.filter(r=>predicate(r)&&r.subtopic===group.id)
  return questions.length?'## '+group.name+'\n\n'+questions.map(markdownQuestion).join('\n\n'):''
  }).filter(Boolean).join('\n\n')
}
write('design-patterns-essentials.md','# Design Patterns — Interview Essentials\n\n'+bank.filter(patternEssentials).length+' سؤال مفهومی و سناریومحور برای مصاحبه Senior Backend و Technical Lead، شامل هر پنج اصل SOLID و سؤالات مستقل درباره DRY، KISS، YAGNI و Coupling. در [HTML](index.html) از Pattern Essentials استفاده کن.\n\n'+subtopicSelection(patternEssentials))
write('database-essentials.md','# Database — Interview Essentials\n\n'+bank.filter(databaseEssentials).length+' سؤال مفهومی و سناریومحور در Index، EXPLAIN، Transaction، ACID، Isolation، Lock، Deadlock، MVCC، Replication، Sharding و Partitioning با مثال PostgreSQL. در [HTML](index.html) از Database Essentials استفاده کن.\n\n'+subtopicSelection(databaseEssentials))
write('architecture-essentials.md','# Architecture — DDD, Data-driven & TDD\n\n'+bank.filter(architectureEssentials).length+' سؤال برای مرور Domain-driven Design، Data-driven Design/Decision Making، Test-driven Development و تصمیم‌های معماری در سیستم‌های بزرگ. در [HTML](index.html) از Architecture Essentials استفاده کن.\n\n'+subtopicSelection(architectureEssentials))
const nestLeadSections=[['NestJS Core and Dependency Injection',0,6],['Validation and Database',6,10],['Architecture and Distributed Systems',10,13],['Performance and Production',13,20]]
write('nestjs-tech-lead-20.md','# NestJS & Backend — Tech Lead 20\n\n۲۰ سؤال فایل ارائه‌شده به ترتیب اصلی، شامل ۸ پاسخ تکمیل‌شده و ۱۲ سناریوی تازه. شماره‌ها با بانک اصلی یکسان‌اند. در [HTML](index.html) گزینه NestJS Tech Lead 20 را انتخاب کن.\n\n'+nestLeadSections.map(([title,start,end])=>'## '+title+'\n\n'+nestLeadIds.slice(start,end).map(id=>markdownQuestion(bankById.get(id))).join('\n\n')).join('\n\n'))
const javascriptQuestions=bank.filter(seniorJavaScript).sort((a,b)=>a.id-b.id)
const typescriptQuestions=bank.filter(seniorTypeScript).sort((a,b)=>a.id-b.id)
write('typescript-senior-30.md','# Backend TypeScript — 30 Questions\n\n۳۰ سؤال تکمیلی TypeScript با پاسخ تشریحی، مثال کاربردی و Follow-up. برای سایر سؤال‌های TypeScript، فصل [TypeScript](topics/17-typescript.md) و برای مرور این مجموعه گزینه TypeScript 30 در [HTML](index.html) را انتخاب کن.\n\n'+typescriptQuestions.map(markdownQuestion).join('\n\n'))
write('typescript-expert-10.md','# Backend TypeScript — Expert 10\n\n۱۰ سؤال سطح Expert درباره Type Inference، قراردادهای پیچیده، عملکرد Compiler، Decoratorها، Module Resolution و Resource Management. در [HTML](index.html) گزینه TypeScript Expert 10 را انتخاب کن.\n\n'+bank.filter(expertTypeScript).sort((a,b)=>a.id-b.id).map(markdownQuestion).join('\n\n'))
write('javascript-senior-30.md','# Senior Backend JavaScript — 30 Questions\n\n۱۰ سؤال اصلی و ۲۰ سؤال تکمیلی مطابق فایل ارائه‌شده، با پاسخ مصاحبه، مثال عملی و Follow-up. شماره‌ها با بانک اصلی یکسان‌اند. در [نسخه HTML](index.html) گزینه JavaScript 30 را انتخاب کن.\n\n## Main 10\n\n'+javascriptQuestions.slice(0,10).map(markdownQuestion).join('\n\n')+'\n\n## Additional 20\n\n'+javascriptQuestions.slice(10).map(markdownQuestion).join('\n\n'))
write('README.md','# Backend Interview Notes\n\nفایل [index.html](index.html) را با مرورگر باز کن. [فهرست زیردسته‌ها و کلیدواژه‌ها](keyword-index.md) هر ۱۷ فصل و '+subtopics.length+' زیردسته را همراه با پیوند سؤال‌ها نشان می‌دهد. جست‌وجو، جواب‌ها و مثال‌ها آفلاین‌اند. فقط پیوند منابع به اینترنت نیاز دارد. [مرور ۵۰ سؤال](quick-50.md) نسخهٔ کوتاه است. [سؤال‌های تکمیلی Messaging و NestJS](messaging-nest-drills.md) برای مرور تنظیمات، Event-driven Architecture و Circular Dependency است. [۳۰ سؤال Senior JavaScript](javascript-senior-30.md) و [۳۰ سؤال TypeScript](typescript-senior-30.md)، [۱۰ سؤال Expert TypeScript](typescript-expert-10.md) و [Must Review](must-review.md) و [Pattern Essentials](design-patterns-essentials.md)، [Database Essentials](database-essentials.md) و [Architecture Essentials](architecture-essentials.md) و [NestJS Tech Lead 20](nestjs-tech-lead-20.md) مجموعه‌های ویژه مرور آزمون‌اند. [ده سؤال منتخب از هر فصل](priority-160.md) برای مرور هر ۱۷ فصل است.\n\n- با گزینهٔ Top 10 per topic، ده سؤال منتخب هر فصل را ببین. برای مرور فقط یک موضوع، همان فصل را از فهرست انتخاب کن. این انتخاب بر اساس موضوع‌های ارزیابی و کاربرد عملی است و احتمال آماری سؤال‌های آزمون را نشان نمی‌دهد.\n- برای دیدن یک شمارهٔ مشخص، قبل از آن # بگذار، مثلاً #079. شماره‌های اصلی برای حفظ Bookmark ثابت مانده‌اند. سؤال‌های تازه‌ای که شماره تکراری داشتند در Git به 1696–1705، در Security به 1706–1725 و در System Design به 1726–1745 منتقل شدند.\n- با / یا Ctrl+K کادر جست‌وجو را فعال کن. جواب اولین نتیجه همان لحظه در بخش Answer باز می‌شود. با ↑ و ↓ در کادر جست‌وجو یا فهرست نتیجه‌ها بین سؤال‌ها حرکت کن. با Enter روی جواب برو، با Ctrl+Enter آن را کپی کن و با Esc عبارت را پاک کن.\n- Alt+↑ و Alt+↓ از هر بخش سؤال قبلی یا بعدی را نشان می‌دهند. در دسکتاپ Focus answer پنل جواب را بزرگ می‌کند. در موبایل از تب Results برای انتخاب سؤال و تب Answer برای خواندن استفاده کن.\n- از فهرست سمت چپ فصل و از Subtopic زیردسته را انتخاب کن. Interview drills سؤال‌های تکمیلی، JavaScript 30 مجموعه اصلی ۳۰ سؤال، TypeScript 30 مجموعه ۳۰ سؤال، TypeScript Expert 10 مجموعه ۱۰ سؤال پیشرفته، Pattern Essentials مجموعه '+bank.filter(patternEssentials).length+' سؤال مفهومی و سناریومحور، Database Essentials مجموعه '+bank.filter(databaseEssentials).length+' سؤال دیتابیس، Architecture Essentials مجموعه '+bank.filter(architectureEssentials).length+' سؤال معماری، NestJS Tech Lead 20 مجموعه مرور ۲۰ سؤال فایل ارائه‌شده و Must Review مباحث انتخاب‌شده از must.md را نمایش می‌دهد. All questions کل بانک را باز می‌کند. Clear filters فیلترها را حذف می‌کند و عبارت را در کادر جست‌وجو نگه می‌دارد.\n- حالت Keywords همهٔ کلمه‌های مهم را در عنوان، کلیدواژه و دسته می‌گردد. برای نمونه، TypeORM N+1، «ترتیب گارد»، «پرداخت تکراری» یا «باینری سرچ» را امتحان کن.\n- برای تطبیق یک عبارت، آن را داخل گیومه قرار بده یا Exact phrase را انتخاب کن. حالت Full text متن پاسخ، مثال و کد را هم جست‌وجو می‌کند. برای آغاز جست‌وجوی آفلاین نیازی به اتصال اینترنت نیست.\n- پاسخ کوتاه را با یک مثال، محدودیت یا معیار سنجش تکمیل کن. در فصل‌های سناریومحور، صورت مسئله یک بار پیش از پاسخ‌های مرتبط نوشته شده است. زمان‌سنج اختیاری است. Bookmark سؤال را ذخیره می‌کند و Recent answers آخرین سؤال‌هایی را که انتخاب یا کپی کردی نشان می‌دهد. این دو فهرست در صورت اجازهٔ مرورگر روی همین دستگاه ذخیره می‌شوند.\n- این بانک تألیفی بر اساس سرفصل‌ها و بازخورد ارزیابی است. هر سؤال صورت فارسی و انگلیسی دارد. ۱۶۰۰ سؤال پایه در مجموع و '+bank.filter(r=>r.supplemental).length+' سؤال تکمیلی در فصل‌های مختلف وجود دارند. ستاره یعنی انتخاب برای مرور، بدون پیش‌بینی سؤال واقعی. نمونه‌کدهای فریم‌ورک به مدل، تنظیمات و وابستگی‌های پروژه نیاز دارند.\n\n## Five documented examples\n\n'+bank.filter(r=>r.ref).map(r=>'- '+r.num+' · '+r.q+' ['+r.ref[0]+']('+r.ref[1]+')').join('\n')+'\n\n## Topics ('+bank.length+' questions)\n\n'+topics.map(t=>'- '+link(t)+' ('+t.count+')').join('\n')+'\n\n## Editing\n\nفایل‌های topics را با الگوی موجود و شمارهٔ یکتا ویرایش کن. با اجرای `node src/build.mjs` از ریشهٔ پروژه، HTML، فایل‌های مرور و فهرست بازسازی می‌شوند. برای استفاده از HTML نیازی به Node نیست.')
console.log(bank.length, 'questions,',quick.length,'selected,',bank.filter(r=>r.code).length,'snippets')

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
  [88,89,90,91,92,93,96,98,710,716],
  [99,100,101,102,103,104,105,106,107,795],
  [108,109,110,111,112,113,114,115,851,904],
  [116,117,118,119,120,121,122,937,989,1009],
  [124,125,126,127,128,1034,1047,1049,1079,1095],
  [129,130,131,132,133,1145,1154,1160,1200,1204],
  [134,135,136,137,138,1229,1234,1245,1269,1284],
  [139,140,141,142,143,1329,1335,1344,1355,1376],
  [144,145,146,147,1415,1436,1440,1451,1460,1476],
  [148,149,150,151,1522,1531,1544,1554,1557,1561]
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
    if(fields[0]?.startsWith('**Scenario** '))scenarios.set(group,fields.shift().slice(13))
    const context=scenarios.get(group)||''
    const question=fields[0]?.startsWith('> ')?'':fields.shift()
    const answer=fields.shift()
    const example=fields[0]?.startsWith('```')?'':fields.shift()||''
    const detail=[context,example.replace(/^\*\*Example\*\* /,'')].filter(Boolean).join(' ')
    const block=fields.join('\n\n')
    const a=answer.slice(2)
    const match=block?.match(/^```(\w+)\n([\s\S]+)\n```$/)
    const ref=refs.find(([label])=>label===studies[id])
    if(!a || !detail || !answer.startsWith('> ') || (block && !match) || (studies[id]&&!ref) || bank.some(r=>r.id===id||r.q===q)) throw Error(title)
    bank.push({topic,id,num,q,question,a,d:detail,k:keys,starred,priority:focus[topic].includes(id),scenario:!!context&&!example,lang:match?.[1],code:match?.[2],ref})
  }
}
const quick=bank.filter(r=>r.starred)
if(topics.length!==16 || topics.some((t,i)=>t.count!==100 || bank.filter(r=>r.topic===i&&r.priority).length!==10))throw Error('Check chapter sizes and priority IDs')
if(quick.some(r=>!r.priority)||new Set(bank.map(r=>r.a)).size!==bank.length)throw Error('Check priority or duplicate answers')
if(quick.length!==50)throw Error('Review must have 50 questions')
const subtopics=createCatalog(topics,bank)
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
    bank.filter(r=>r.subtopic===g.id).map(r=>'- '+questionLink(r)+(r.priority?' ★':'')).join('\n')
  ).join('\n\n')
).join('\n\n'))
write('priority-160.md','# Backend Interview Notes — 10 per Topic\n\nاز هر فصل ده سؤال برای مرور اولیه انتخاب شده است. اولویت‌ها بر اساس مثال‌های آزمون، بازخورد ارزیابی و کاربرد در تصمیم‌های فنی‌اند. شماره‌ها در همهٔ فایل‌ها یکسان‌اند.\n\n'+topics.map((t,i)=>
  '## '+link(t)+'\n\n'+bank.filter(r=>r.priority&&r.topic===i).map(r=>'### '+r.num+'. '+r.q+'\n\n'+r.a+'\n\n**Example** '+r.d+(r.code?'\n\n```'+r.lang+'\n'+r.code+'\n```':'')).join('\n\n')
).join('\n\n'))
write('quick-50.md','# Backend Interview Notes — 50 Questions\n\nبا ۶۰ دقیقه زمان برای ۵۰ سؤال، سهم متوسط هر پاسخ ۷۲ ثانیه است. برای داشتن ۱۰ دقیقه وقت بازبینی، هر سؤال را در یک دقیقه جمع کن. برای نمونهٔ کامل روی پیوند مبحث بزن و شماره را جست‌وجو کن.\n\n'+topics.map((t,i)=>{
  const group=quick.filter(r=>r.topic===i)
  return group.length?'## '+link(t)+'\n\n'+group.map(r=>'### '+r.num+'. '+r.q+'\n\n'+r.question+'\n\n'+r.a+'\n\n**Example** '+r.d+(r.code?'\n\n```'+r.lang+'\n'+r.code+'\n```':'')).join('\n\n'):''
}).filter(Boolean).join('\n\n'))
write('README.md','# Backend Interview Notes\n\nفایل [index.html](index.html) را با مرورگر باز کن. [فهرست زیردسته‌ها و کلیدواژه‌ها](keyword-index.md) هر ۱۶ فصل و '+subtopics.length+' زیردسته را همراه با پیوند سؤال‌ها نشان می‌دهد. جست‌وجو، جواب‌ها و مثال‌ها آفلاین‌اند. فقط پیوند منابع به اینترنت نیاز دارد. [مرور ۵۰ سؤال](quick-50.md) نسخهٔ کوتاه است. [ده سؤال منتخب از هر فصل](priority-160.md) برای مرور هر ۱۶ فصل است.\n\n- با گزینهٔ Top 10 per topic، ده سؤال منتخب هر فصل را ببین. برای مرور فقط یک موضوع، همان فصل را از فهرست انتخاب کن. این انتخاب بر اساس موضوع‌های ارزیابی و کاربرد عملی است و احتمال آماری سؤال‌های آزمون را نشان نمی‌دهد.\n- برای دیدن یک شمارهٔ مشخص، قبل از آن # بگذار، مثلاً #079. شماره‌های قبلی برای حفظ نشان‌ها ثابت مانده‌اند.\n- با / یا Ctrl+K کادر جست‌وجو را فعال کن. جواب اولین نتیجه همان لحظه در بخش Answer باز می‌شود. با ↑ و ↓ در کادر جست‌وجو یا فهرست نتیجه‌ها بین سؤال‌ها حرکت کن. با Enter روی جواب برو، با Ctrl+Enter آن را کپی کن و با Esc عبارت را پاک کن.\n- Alt+↑ و Alt+↓ از هر بخش سؤال قبلی یا بعدی را نشان می‌دهند. در دسکتاپ Focus answer پنل جواب را بزرگ می‌کند. در موبایل از تب Results برای انتخاب سؤال و تب Answer برای خواندن استفاده کن.\n- از فهرست سمت چپ فصل و از Subtopic زیردسته را انتخاب کن. All questions کل بانک را باز می‌کند. Clear filters فیلترها را حذف می‌کند و عبارت را در کادر جست‌وجو نگه می‌دارد.\n- حالت Keywords همهٔ کلمه‌های مهم را در عنوان، کلیدواژه و دسته می‌گردد. برای نمونه، TypeORM N+1، «ترتیب گارد»، «پرداخت تکراری» یا «باینری سرچ» را امتحان کن.\n- برای تطبیق یک عبارت، آن را داخل گیومه قرار بده یا Exact phrase را انتخاب کن. حالت Full text متن پاسخ، مثال و کد را هم جست‌وجو می‌کند. برای آغاز جست‌وجوی آفلاین نیازی به اتصال اینترنت نیست.\n- پاسخ کوتاه را با یک مثال، محدودیت یا معیار سنجش تکمیل کن. در فصل‌های سناریومحور، صورت مسئله یک بار پیش از پاسخ‌های مرتبط نوشته شده است. زمان‌سنج اختیاری است. Bookmark سؤال را ذخیره می‌کند و Recent answers آخرین سؤال‌هایی را که انتخاب یا کپی کردی نشان می‌دهد. این دو فهرست در صورت اجازهٔ مرورگر روی همین دستگاه ذخیره می‌شوند.\n- این بانک تألیفی بر اساس سرفصل‌ها و بازخورد ارزیابی است. ستاره یعنی انتخاب برای مرور، بدون پیش‌بینی سؤال واقعی. نمونه‌کدهای فریم‌ورک به مدل، تنظیمات و وابستگی‌های پروژه نیاز دارند.\n\n## Five documented examples\n\n'+bank.filter(r=>r.ref).map(r=>'- '+r.num+' · '+r.q+' ['+r.ref[0]+']('+r.ref[1]+')').join('\n')+'\n\n## Topics ('+bank.length+' questions)\n\n'+topics.map(t=>'- '+link(t)+' ('+t.count+')').join('\n')+'\n\n## Editing\n\nفایل‌های topics را با الگوی موجود و شمارهٔ یکتا ویرایش کن. با اجرای `node src/build.mjs` از ریشهٔ پروژه، HTML، دو فایل مرور و این فهرست بازسازی می‌شوند. برای استفاده از HTML نیازی به Node نیست.')
console.log(bank.length, 'questions,',quick.length,'selected,',bank.filter(r=>r.code).length,'snippets')

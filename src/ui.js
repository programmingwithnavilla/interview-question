const $ = selector => document.querySelector(selector)
const escapeHtml = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const formatNumber = value => value.toLocaleString('en-US')
function mixedText(value) {
  const pattern=/(?:[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?[ \u00a0]?(?:ms|s|KB|MB|GB|TB|RPS|TPS|vCPU|%)(?![A-Za-z])|@?[A-Za-z][A-Za-z0-9.:_+/#-]*(?:\([a-zA-Z0-9 +²*]*\))?(?: [A-Za-z0-9][A-Za-z0-9.:_+/#-]*)*)/g
  let output='', offset=0
  for(const match of value.matchAll(pattern)){
    output+=escapeHtml(value.slice(offset,match.index))+'<bdi dir="ltr">'+escapeHtml(match[0])+'</bdi>'
    offset=match.index+match[0].length
  }
  return output+escapeHtml(value.slice(offset))
}
function readStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback }
  catch { return fallback }
}
function storeValue(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true }
  catch { return false }
}

const input = $('#term')
const list = $('#list')
const reader = $('#reader')
const workspace = $('#workspace')
const subtopicSelect = $('#subtopic')
const searchMode = $('#searchMode')
const groupsById = new Map(subtopics.map(group => [group.id, group]))
const groupOrder = new Map(subtopics.map((group, index) => [group.id,index]))
const questionsById = new Map(bank.map(question => [question.id,question]))
const searchEngine = createSearch(bank, topics, subtopics)
const shortTopics = [
  'Messaging & Events','ORM & Migrations','Algorithms','Web Services','System Design',
  'NestJS','JavaScript','Architecture','DevOps & Kubernetes','Databases',
  'Caching & Redis','Design Patterns','Node.js Performance','Security','Testing','Git & Version Control','TypeScript'
]
const collectionLabels = {
  all: 'All questions',
  priority: 'Top 10 per topic',
  review: 'Quick review',
  must: 'Must Review',
  javascript: 'JavaScript 30',
  typescript: 'TypeScript 30',
  typescriptExpert: 'TypeScript Expert 10',
  nestlead: 'NestJS Tech Lead 20',
  patterns: 'Pattern Essentials',
  database: 'Database Essentials',
  architecture: 'Architecture Essentials',
  drills: 'Interview drills',
  saved: 'Bookmarks',
  recent: 'Recent answers',
  cases: 'Documented examples'
}
const collectionIcons = { all:'≡', priority:'★', review:'◷', must:'✓', javascript:'◆', typescript:'◆', typescriptExpert:'◆', nestlead:'◆', patterns:'◆', database:'◆', architecture:'◆', drills:'◆', saved:'☆', recent:'↶', cases:'▤' }
const popularKeywords = ['dependency injection','circular dependency','forwardRef','event driven','noAck','prefetchCount','Kafka','RabbitMQ','migration','N+1','binary search','memory leak','high availability','WebSocket','DDD','Kubernetes']
const bookmarkKey = 'tech-lead-stars'
const recentKey = 'tech-lead-recent-v1'
const validIds = stored => Array.isArray(stored) ? [...new Set(stored.filter(id=>questionsById.has(id)))] : []
const saved = new Set(validIds(readStored(bookmarkKey, [])))
let recent = validIds(readStored(recentKey, [])).slice(0,30)

const state = {
  collection: 'all',
  topic: null,
  subtopic: '',
  withCode: false,
  results: [],
  selectedIndex: -1
}
let toastTimeout
const selectedQuestion = () => state.results[state.selectedIndex]?.question

function collectionIncludes(question, collection=state.collection) {
  switch(collection) {
    case 'priority': return question.priority
    case 'review': return question.starred
    case 'must': return question.must
    case 'javascript': return question.id>=1666&&question.id<=1695
    case 'typescript': return question.id>=2070&&question.id<=2099
    case 'typescriptExpert': return question.id>=2100&&question.id<=2109
    case 'nestlead': return Boolean(question.nestLeadOrder)
    case 'patterns': return question.topic===11&&question.supplemental
    case 'database': return question.topic===9&&question.supplemental
    case 'architecture': return question.topic===7&&question.supplemental
    case 'drills': return question.supplemental
    case 'saved': return saved.has(question.id)
    case 'recent': return recent.includes(question.id)
    case 'cases': return Boolean(question.ref)
    default: return true
  }
}
function filterOptions() {
  return {
    mode: searchMode.value,
    topic: state.topic,
    subtopic: state.subtopic,
    priority: state.collection==='priority',
    review: state.collection==='review',
    supplemental: state.collection==='drills',
    seniorJavaScript: state.collection==='javascript',
    seniorTypeScript: state.collection==='typescript',
    expertTypeScript: state.collection==='typescriptExpert',
    nestLead: state.collection==='nestlead',
    patternEssentials: state.collection==='patterns',
    databaseEssentials: state.collection==='database',
    architectureEssentials: state.collection==='architecture',
    must: state.collection==='must',
    bookmarks: state.collection==='saved' ? saved : state.collection==='recent' ? new Set(recent) : null,
    documented: state.collection==='cases',
    withCode: state.withCode
  }
}
function isScoped() {
  return state.collection!=='all' || state.topic!==null || Boolean(state.subtopic) || state.withCode
}
function navButton(name, count, active, attribute, value, glyph='') {
  return '<button type="button" class="nav-button" '+attribute+'="'+escapeHtml(value)+'" aria-current="'+active+'">'+
    (glyph?'<span class="nav-glyph" aria-hidden="true">'+escapeHtml(glyph)+'</span>':'')+
    '<span class="nav-name">'+escapeHtml(name)+'</span><span class="nav-count">'+formatNumber(count)+'</span></button>'
}
function renderNavigation() {
  const counts=Object.fromEntries(Object.keys(collectionLabels).map(key=>[key,bank.filter(question=>collectionIncludes(question,key)).length]))
  $('#collections').innerHTML=Object.entries(collectionLabels).map(([key,name])=>
    navButton(name,counts[key],state.collection===key,'data-collection',key,collectionIcons[key])
  ).join('')
  $('#collectionMobile').innerHTML=Object.entries(collectionLabels).map(([key,name])=>
    '<option value="'+key+'">'+name+' ('+formatNumber(counts[key])+')</option>'
  ).join('')
  $('#collectionMobile').value=state.collection
  const topicCounts=topics.map((_,i)=>bank.filter(question=>question.topic===i && collectionIncludes(question) && (!state.withCode||question.code)).length)
  $('#topicNav').innerHTML=topics.map((topic,i)=>
    (i===0?'<div class="nav-caption">Priority topics</div>':i===5?'<div class="nav-caption">Other topics</div>':'')+
    navButton(shortTopics[i],topicCounts[i],state.topic===i,'data-topic',i)
  ).join('')
  $('#menu').innerHTML='<option value="">All topics</option>'+topics.map((topic,i)=>
    '<option value="'+i+'">'+escapeHtml(shortTopics[i])+' ('+topicCounts[i]+')</option>'
  ).join('')
  $('#menu').value=state.topic===null?'':String(state.topic)
}
function renderSubtopics() {
  const collectionTopics={patterns:11,database:9,architecture:7,nestlead:5,typescript:16,typescriptExpert:16}
  const scopedTopic=state.topic??collectionTopics[state.collection]??null
  const topicGroups=scopedTopic===null?subtopics:subtopics.filter(group=>group.topic===scopedTopic)
  const scopeBank=bank.filter(question=>collectionIncludes(question)&&(!state.withCode||question.code))
  const counts=new Map()
  for(const question of scopeBank) counts.set(question.subtopic,(counts.get(question.subtopic)||0)+1)
  const available=collectionTopics[state.collection]!==undefined?topicGroups.filter(group=>counts.has(group.id)):topicGroups
  const option=group=>'<option value="'+group.id+'">'+escapeHtml(group.name)+' ('+(counts.get(group.id)||0)+')</option>'
  subtopicSelect.innerHTML='<option value="">All subtopics</option>'+
    (scopedTopic===null?topics.map((topic,i)=>'<optgroup label="'+escapeHtml(topic.en)+'">'+available.filter(group=>group.topic===i).map(option).join('')+'</optgroup>').join(''):available.map(option).join(''))
  if(!available.some(group=>group.id===state.subtopic))state.subtopic=''
  subtopicSelect.value=state.subtopic
}
function renderKeywords() {
  const group=groupsById.get(state.subtopic)
  let keywords=popularKeywords
  if(group) keywords=group.keywords
  else if(state.topic!==null)keywords=subtopics.filter(g=>g.topic===state.topic).flatMap(g=>g.keywords.slice(0,2))
  else if(state.collection==='patterns')keywords=['SOLID','SRP','OCP','LSP','ISP','DIP','Coupling','Cohesion','DRY','KISS','YAGNI','strategy pattern','factory method']
  else if(state.collection==='typescript')keywords=['generics','branded type','mapped types','conditional types','interface','unknown','type guard','schema validation','strict TypeScript','module resolution','event bus']
  else if(state.collection==='typescriptExpert')keywords=['const type parameters','correlated union','variadic tuple','recursive conditional types','phantom type','variance','decorators','conditional exports','resource management']
  else if(state.collection==='nestlead')keywords=['request lifecycle','useFactory','request scope','forwardRef','ValidationPipe','QueryRunner','N+1','RabbitMQ','JWT','memory leak','observability','tenant isolation','ConfigModule']
  else if(state.collection==='database')keywords=['Index','EXPLAIN','EXPLAIN ANALYZE','Transaction','ACID','Isolation Level','Lock','Deadlock','MVCC','Replication','Sharding','Partitioning']
  else if(state.collection==='architecture')keywords=['DDD','Data-driven','TDD','Strategic DDD','Tactical DDD','Bounded Context','Ubiquitous Language','Aggregate','Domain Service','Red Green Refactor','BDD']
  const scope={...filterOptions(),mode:'keywords'}
  const suggestions=[...new Set(keywords)].filter(keyword=>searchEngine.search(keyword,scope).length>0).slice(0,13)
  $('#suggestions').replaceChildren(...suggestions.map(keyword=>{
    const button=document.createElement('button')
    button.type='button'
    button.textContent=keyword
    button.addEventListener('click',()=>{
      input.value=keyword
      searchMode.value='keywords'
      renderSearch()
      showMobile('answer')
      input.focus({preventScroll:true})
    })
    return button
  }))
}

function makeHighlighter(query) {
  const canonical=canonicalize(query)
  const terms=[...new Set([...normalize(query).split(' '),...canonical.split(' '),...[...aliases.entries()]
    .filter(([alias,meaning])=>!alias.includes(' ')&&(' '+canonical+' ').includes(' '+meaning+' '))
    .map(([alias])=>alias)])]
    .filter(term=>term.length>=2&&!stopWords.has(term)).sort((a,b)=>b.length-a.length)
  if(!terms.length)return escapeHtml
  const joined=terms.map(term=>term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')
  const pattern=new RegExp('(?<![\\p{L}\\p{N}])('+joined+')(?![\\p{L}\\p{N}])','giu')
  return title=>{
    let position=0, output=''
    for(const match of title.matchAll(pattern)) {
      output+=escapeHtml(title.slice(position,match.index))+'<mark>'+escapeHtml(match[0])+'</mark>'
      position=match.index+match[0].length
    }
    return output+escapeHtml(title.slice(position))
  }
}
function orderResults(results) {
  if(input.value.trim())return results
  if(state.collection==='javascript')return [...results].sort((a,b)=>a.question.id-b.question.id)
  if(state.collection==='nestlead')return [...results].sort((a,b)=>a.question.nestLeadOrder-b.question.nestLeadOrder)
  if(state.collection==='recent') {
    const order=new Map(recent.map((id,index)=>[id,index]))
    return [...results].sort((a,b)=>order.get(a.question.id)-order.get(b.question.id))
  }
  return [...results].sort((a,b)=>groupOrder.get(a.question.subtopic)-groupOrder.get(b.question.subtopic))
}
function resultRow(result,index,query,highlight) {
  const question=result.question
  const group=groupsById.get(question.subtopic)
  const selected=index===state.selectedIndex
  const context=query?shortTopics[question.topic]+' · '+group.name:shortTopics[question.topic]
  return '<button class="result-row" type="button" tabindex="'+(selected?'0':'-1')+'" data-result="'+index+'" data-id="'+question.id+'" aria-current="'+selected+'">'+
    '<span class="result-meta"><span class="result-id">#'+question.num+'</span><span class="result-context" title="'+escapeHtml(context)+'">'+escapeHtml(context)+'</span>'+
    (question.priority?'<span class="result-star" title="Priority question" aria-label="Priority question">★</span>':'')+
    (question.code?'<span class="result-code" title="Includes code">&lt;/&gt;</span>':'')+
    (saved.has(question.id)?'<span class="result-star" title="Bookmarked" aria-label="Bookmarked">◆</span>':'')+
    '</span><span class="result-translation" lang="fa" dir="rtl">'+highlight(question.question)+'</span>'+
    '<span class="result-title">'+highlight(question.q)+'</span></button>'
}
function renderResults(resetScroll) {
  const query=input.value.trim()
  let lastGroup=''
  const grouped=!query&&state.collection!=='recent'
  const highlight=makeHighlighter(query)
  list.innerHTML=state.results.length?state.results.map((result,index)=>{
    const question=result.question
    const group=groupsById.get(question.subtopic)
    let heading=''
    const reviewGroup=state.collection==='javascript'?(question.id<=1675?'Main 10':'Additional 20'):state.collection==='nestlead'?(question.nestLeadOrder<=6?'NestJS Core and DI':question.nestLeadOrder<=10?'Validation and Database':question.nestLeadOrder<=13?'Architecture and Distributed Systems':'Performance and Production'):''
    const groupKey=reviewGroup||group.id
    if(grouped&&lastGroup!==groupKey)heading='<div class="result-group">'+escapeHtml(reviewGroup||group.name)+'</div>'
    lastGroup=groupKey
    return heading+resultRow(result,index,query,highlight)
  }).join(''):'<div class="empty-list">No matching questions</div>'
  if(resetScroll) list.scrollTop=0
  else list.querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest'})
}
function syncStatus() {
  const count=state.results.length
  $('#status').textContent=formatNumber(count)+(input.value.trim()?(count===1?' match':' matches'):' questions')
  $('#searchSummary').textContent=searchMode.value==='full'?'Full text and code':searchMode.value==='phrase'?'Exact phrase':'Keywords and titles'
  $('#resultsHeading').textContent=input.value.trim()?'Search results':state.topic!==null?shortTopics[state.topic]:collectionLabels[state.collection]
  $('#mobileCount').textContent=formatNumber(count)
  $('#position').textContent=count?(state.selectedIndex+1)+' / '+formatNumber(count):'0 / 0'
  $('#mobilePosition').textContent=count?(state.selectedIndex+1)+' of '+formatNumber(count):'0 results'
  $('#resultPosition').textContent=count?(state.selectedIndex+1)+' / '+formatNumber(count):''
  $('#prev').disabled=state.selectedIndex<=0
  $('#next').disabled=state.selectedIndex<0||state.selectedIndex>=count-1
  $('#clearAll').hidden=!isScoped()&&searchMode.value==='keywords'
  $('#clearQuery').hidden=!input.value
  $('#codeOnly').checked=state.withCode
  const question=selectedQuestion()
  const bookmark=$('#bookmark')
  bookmark.disabled=!question
  bookmark.setAttribute('aria-pressed',Boolean(question&&saved.has(question.id)))
  bookmark.setAttribute('aria-label',question&&saved.has(question.id)?'Remove bookmark':'Bookmark answer')
  bookmark.textContent=question&&saved.has(question.id)?'★ Bookmarked':'☆ Bookmark'
  $('#copyShort').disabled=!question
  $('#copyBoth').disabled=!question
}

function codeBlock(question) {
  if(!question.code)return ''
  return '<div class="code-panel"><div class="code-heading"><span>'+escapeHtml(question.lang?.toUpperCase()||'CODE')+'</span><button type="button" data-action="copy-code">Copy code</button></div><pre><code>'+escapeHtml(question.code)+'</code></pre></div>'
}
function followupContent(question) {
  const notes=question.followup?'<p class="fa-text" lang="fa">'+mixedText(question.followup)+'</p>':''
  const links=question.related.map(id=>{
    const next=questionsById.get(id)
    return '<button type="button" class="related-question" data-action="related" data-related="'+id+'"><span>#'+next.num+'</span><strong lang="fa" dir="rtl">'+mixedText(next.question)+'</strong><small>'+escapeHtml(next.q)+'</small></button>'
  }).join('')
  return notes||links?'<section class="followup-block"><div class="block-heading"><h3>'+(notes?'Follow-up topics':'Follow-up questions')+'</h3></div>'+notes+links+'</section>':''
}
function readerContent(question) {
  const group=groupsById.get(question.subtopic)
  const references=topics[question.topic].refs
  const relatedLinks=references.map(([name,url])=>'<a href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(name)+'</a>').join(' ')
  return '<article class="note" data-id="'+question.id+'">'+
    '<div class="breadcrumb"><button type="button" data-action="browse-topic">'+escapeHtml(topics[question.topic].en)+'</button><span>›</span><button type="button" data-action="browse-subtopic">'+escapeHtml(group.name)+'</button><span class="question-number">#'+question.num+'</span>'+(question.priority?'<span class="priority-sign">★ Priority</span>':'')+'</div>'+
    '<h2 class="question-title" id="answerTitle" tabindex="-1">'+escapeHtml(question.q)+'</h2>'+
    (question.question?'<p class="question-translation" lang="fa" dir="rtl">'+mixedText(question.question)+'</p>':'')+
    '<section class="answer-card" aria-labelledby="shortAnswerHeading"><div class="block-heading"><h3 id="shortAnswerHeading">Interview answer</h3></div>'+
    '<p class="fa-text" lang="fa">'+mixedText(question.a)+'</p></section>'+
    '<section class="example-block"><div class="block-heading"><h3>'+(question.scenario?'Scenario':'Example & explanation')+'</h3><button type="button" class="text-button" data-action="toggle-example" aria-expanded="true">Hide</button></div>'+
    '<div id="exampleContent"><p class="fa-text" lang="fa">'+mixedText(question.d)+'</p>'+codeBlock(question)+
    (question.ref?'<div class="references"><a href="'+escapeHtml(question.ref[1])+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(question.ref[0])+'</a></div>':'')+'</div></section>'+
    followupContent(question)+
    '<div class="note-actions"><button type="button" class="secondary" data-action="copy-both">Copy answer + example</button>'+
    (question.code?'<button type="button" class="secondary" data-action="copy-code">Copy code</button>':'')+'</div>'+
    (references.length?'<details class="references"><summary>Technical references</summary><div>'+relatedLinks+'</div></details>':'')+
    '</article>'
}
function renderReader() {
  const question=selectedQuestion()
  if(question)reader.innerHTML=readerContent(question)
  else {
    const bookmarkedEmpty=state.collection==='saved'&&!saved.size
    const recentEmpty=state.collection==='recent'&&!recent.length
    let message='نتیجه‌ای برای این جست‌وجو پیدا نشد. یک کلیدواژهٔ کوتاه‌تر یا جست‌وجو در متن کامل را امتحان کن.'
    if(bookmarkedEmpty)message='سؤال‌هایی که Bookmark می‌کنی در این قسمت جمع می‌شوند.'
    if(recentEmpty)message='سؤال‌هایی که باز یا کپی می‌کنی در این بخش قرار می‌گیرند.'
    reader.innerHTML='<div class="empty-reader"><h2>'+(bookmarkedEmpty?'No bookmarks yet':recentEmpty?'No recent answers':'No matching answers')+'</h2>'+
      '<p class="fa-text" lang="fa">'+message+'</p><div class="empty-actions">'+
      (input.value.trim()&&searchMode.value==='keywords'?'<button type="button" class="primary" data-action="try-full">Search full text</button>':'')+
      (isScoped()?'<button type="button" class="secondary" data-action="all-scope">Search all questions</button>':'')+
      (input.value.trim()?'<button type="button" class="secondary" data-action="clear-query">Clear search</button>':'')+
      '</div></div>'
  }
  reader.scrollTop=0
}
function renderSearch({preserve=false}={}) {
  const previousId=preserve?selectedQuestion()?.id:null
  state.results=orderResults(searchEngine.search(input.value,filterOptions()))
  const existing=previousId?state.results.findIndex(result=>result.question.id===previousId):-1
  state.selectedIndex=state.results.length?Math.max(0,existing):-1
  renderResults(!preserve)
  renderReader()
  syncStatus()
}
function showMobile(view) {
  workspace.dataset.mobile=view
  $('#showResults').setAttribute('aria-pressed',view==='results')
  $('#showAnswer').setAttribute('aria-pressed',view==='answer')
}
function recordRecent(question) {
  if(!question || recent[0]===question.id)return
  recent=[question.id,...recent.filter(id=>id!==question.id)].slice(0,30)
  storeValue(recentKey,recent)
  renderNavigation()
}
function selectResult(index,{focusResult=false,openMobile=false,remember=true}={}) {
  if(index<0||index>=state.results.length)return false
  const previous=list.querySelector('[aria-current="true"]')
  if(previous){previous.setAttribute('aria-current','false');previous.tabIndex=-1}
  state.selectedIndex=index
  const element=list.querySelector('[data-result="'+index+'"]')
  element?.setAttribute('aria-current','true')
  if(element)element.tabIndex=0
  element?.scrollIntoView({block:'nearest'})
  if(focusResult) element?.focus({preventScroll:true})
  renderReader()
  syncStatus()
  if(openMobile)showMobile('answer')
  if(remember)recordRecent(selectedQuestion())
  return true
}
function moveSelection(delta,focusResult=false) {
  const nextIndex=state.selectedIndex+delta
  if(state.results.length)selectResult(Math.max(0,Math.min(nextIndex,state.results.length-1)),{focusResult})
}

function refreshFilters({preferResults=false}={}) {
  renderNavigation()
  renderSubtopics()
  renderKeywords()
  renderSearch()
  showMobile(preferResults&&!input.value.trim()?'results':'answer')
}
function setCollection(collection) {
  state.collection=collection
  state.topic=null
  state.subtopic=''
  refreshFilters({preferResults:true})
}
function setTopic(topic) {
  state.topic=topic
  state.subtopic=''
  refreshFilters({preferResults:true})
}
function clearScope() {
  state.collection='all'
  state.topic=null
  state.subtopic=''
  state.withCode=false
}
function resetFilters() {
  clearScope()
  searchMode.value='keywords'
  refreshFilters()
  input.focus({preventScroll:true})
}
function clearQuery() {
  input.value=''
  renderSearch()
  showMobile('answer')
  input.focus({preventScroll:true})
}
function browse(question,withSubtopic) {
  clearScope()
  state.topic=question.topic
  state.subtopic=withSubtopic?question.subtopic:''
  input.value=''
  refreshFilters({preferResults:true})
}

$('#collections').addEventListener('click',event=>{
  const button=event.target.closest('[data-collection]')
  if(button)setCollection(button.dataset.collection)
})
$('#collectionMobile').addEventListener('change',event=>setCollection(event.target.value))
$('#topicNav').addEventListener('click',event=>{
  const button=event.target.closest('[data-topic]')
  if(button)setTopic(Number(button.dataset.topic))
})
$('#menu').addEventListener('change',event=>setTopic(event.target.value===''?null:Number(event.target.value)))
$('#allTopics').addEventListener('click',()=>setTopic(null))
subtopicSelect.addEventListener('change',()=>{
  state.subtopic=subtopicSelect.value
  renderKeywords()
  renderSearch()
  showMobile(input.value.trim()?'answer':'results')
})
searchMode.addEventListener('change',()=>{renderSearch();showMobile('answer')})
$('#codeOnly').addEventListener('change',event=>{
  state.withCode=event.target.checked
  refreshFilters({preferResults:true})
})
$('#clearAll').addEventListener('click',resetFilters)
$('#clearQuery').addEventListener('click',clearQuery)
input.addEventListener('input',()=>{renderSearch();showMobile('answer')})
list.addEventListener('click',event=>{
  const row=event.target.closest('[data-result]')
  if(row)selectResult(Number(row.dataset.result),{openMobile:true})
})
$('#prev').addEventListener('click',()=>moveSelection(-1))
$('#next').addEventListener('click',()=>moveSelection(1))
$('#showResults').addEventListener('click',()=>showMobile('results'))
$('#showAnswer').addEventListener('click',()=>showMobile('answer'))
$('#focusMode').addEventListener('click',()=>{
  const enabled=$('#app').dataset.focus!=='true'
  $('#app').dataset.focus=String(enabled)
  $('#focusMode').setAttribute('aria-pressed',enabled)
  $('#focusMode').textContent=enabled?'Show panels':'Focus answer'
  if(!enabled)list.querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest'})
})

function toast(message) {
  clearTimeout(toastTimeout)
  $('#toast').textContent=message
  $('#toast').hidden=false
  toastTimeout=setTimeout(()=>$('#toast').hidden=true,1800)
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value)
    toast('کپی شد')
  } catch {
    const area=document.createElement('textarea')
    const focus=document.activeElement
    area.value=value
    area.style.cssText='position:fixed;left:-9999px;top:0'
    document.body.append(area)
    area.select()
    try {
      if(!document.execCommand('copy'))throw Error('Copy unavailable')
      toast('کپی شد')
    } catch { prompt('متن را کپی کنید',value) }
    area.remove()
    focus?.focus({preventScroll:true})
  }
}
function copyAnswer(includeExample=false) {
  const question=selectedQuestion()
  if(!question)return
  recordRecent(question)
  copy(question.a+(includeExample?'\n\n'+question.d:''))
}
function toggleBookmark() {
  const question=selectedQuestion()
  if(!question)return
  if(saved.has(question.id))saved.delete(question.id)
  else saved.add(question.id)
  if(!storeValue(bookmarkKey,[...saved]))toast('نشان‌ها تا بستن صفحه می‌مانند')
  else toast(saved.has(question.id)?'نشان شد':'نشان حذف شد')
  renderNavigation()
  if(state.collection==='saved'){
    renderSubtopics()
    renderKeywords()
    renderSearch({preserve:true})
  } else {
    renderResults(false)
    syncStatus()
  }
}
$('#bookmark').addEventListener('click',toggleBookmark)
$('#copyShort').addEventListener('click',()=>copyAnswer())
$('#copyBoth').addEventListener('click',()=>copyAnswer(true))
reader.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]')
  if(!button)return
  const question=selectedQuestion()
  switch(button.dataset.action) {
    case 'copy-both': copyAnswer(true); break
    case 'copy-code':
      if(question?.code){recordRecent(question);copy(question.code)}
      break
    case 'toggle-example': {
      const content=$('#exampleContent')
      content.hidden=!content.hidden
      button.textContent=content.hidden?'Show':'Hide'
      button.setAttribute('aria-expanded',!content.hidden)
      break
    }
    case 'browse-topic': if(question)browse(question,false); break
    case 'browse-subtopic': if(question)browse(question,true); break
    case 'related': {
      const next=questionsById.get(Number(button.dataset.related))
      if(next){
        clearScope()
        searchMode.value='keywords'
        input.value='#'+next.num
        refreshFilters()
        recordRecent(next)
      }
      break
    }
    case 'try-full': searchMode.value='full';renderSearch();break
    case 'all-scope': clearScope();refreshFilters();break
    case 'clear-query': clearQuery();break
  }
})

const dialog=$('#shortcuts')
$('#help').addEventListener('click',()=>dialog.showModal())
$('#closeHelp').addEventListener('click',()=>dialog.close())
document.addEventListener('keydown',event=>{
  if(event.isComposing||dialog.open)return
  const target=event.target
  const command=event.ctrlKey||event.metaKey
  const editing=target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement
  if((command&&event.code==='KeyK')||(event.key==='/'&&!editing)){
    event.preventDefault()
    input.focus()
    input.select()
  }else if(event.key==='?'&&!editing){
    event.preventDefault()
    dialog.showModal()
  }else if(event.key==='Escape'&&input.value){
    event.preventDefault()
    clearQuery()
  }else if(command&&event.key==='Enter'&&selectedQuestion()){
    event.preventDefault()
    copyAnswer()
  }else if((event.key==='ArrowDown'||event.key==='ArrowUp')&&(target===input||list.contains(target)||event.altKey)){
    event.preventDefault()
    moveSelection(event.key==='ArrowDown'?1:-1,list.contains(target))
  }else if(event.key==='Enter'&&target===input&&selectedQuestion()){
    event.preventDefault()
    recordRecent(selectedQuestion())
    showMobile('answer')
    $('#answerTitle')?.focus({preventScroll:true})
  }
})

let remaining=3600000, deadline=0, timerInterval
function tick() {
  if(deadline)remaining=Math.max(0,deadline-Date.now())
  if(!remaining&&deadline){deadline=0;clearInterval(timerInterval);toast('زمان به پایان رسید')}
  const seconds=Math.ceil(remaining/1000)
  $('#timeValue').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')
  $('#timeAction').textContent=deadline?'Pause':remaining===3600000||!remaining?'Start':'Resume'
  $('#time').setAttribute('aria-label',$('#timeAction').textContent+' timer')
  $('#time').classList.toggle('low',seconds<=300)
  $('#reset').hidden=!deadline&&remaining===3600000
}
$('#time').addEventListener('click',()=>{
  if(deadline){tick();deadline=0;clearInterval(timerInterval)}
  else{
    deadline=Date.now()+(remaining||3600000)
    timerInterval=setInterval(tick,250)
  }
  tick()
})
$('#reset').addEventListener('click',()=>{clearInterval(timerInterval);deadline=0;remaining=3600000;tick()})
window.addEventListener('beforeprint',()=>{
  $('#print-notes').innerHTML=state.results.map(({question})=>'<article><h2>'+question.num+'. '+escapeHtml(question.q)+'</h2><p class="fa-text" lang="fa">'+mixedText(question.question)+'</p><p class="fa-text" lang="fa">'+mixedText(question.a)+'</p><p class="fa-text" lang="fa">'+mixedText(question.d)+'</p>'+(question.code?'<pre>'+escapeHtml(question.code)+'</pre>':'')+(question.followup?'<p class="fa-text" lang="fa">'+mixedText(question.followup)+'</p>':'')+'</article>').join('')
})
window.addEventListener('afterprint',()=>$('#print-notes').replaceChildren())

$('#bankSize').textContent=formatNumber(bank.length)+' questions · '+subtopics.length+' subtopics'
refreshFilters()
tick()
if(matchMedia('(min-width: 1001px)').matches)input.focus({preventScroll:true})

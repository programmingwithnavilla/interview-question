const fs = require('node:fs');
const filename = 'topics/07-javascript.md';
const records = new Map();
for (const line of fs.readFileSync('javascript-coach-input.tmp', 'utf8').trim().split(/\r?\n/)) {
  const [id, answer, example, followup, ...extra] = line.split('|');
  if (!answer || !example || !followup || extra.length || records.has(Number(id))) throw Error('Invalid record '+id);
  records.set(Number(id), {answer, example, followup});
}
const chapter = fs.readFileSync(filename, 'utf8').replaceAll('\r','');
const [body, refs] = chapter.split('\n---\n');
const [heading,...items] = body.split(/^## /m);
const updated = new Set();
const output = items.map(item => {
  const fields = item.trim().split('\n\n');
  const title = fields.shift();
  const id = Number(title.match(/^\d+/)[0]);
  const record = records.get(id);
  if (!record) return item.trim();
  if (fields[0].startsWith('**Scenario** ')) fields.shift();
  const question = fields.shift();
  const oldAnswer = fields.shift();
  if (!oldAnswer.startsWith('> ') || !/[\u0600-\u06ff]/.test(question)) throw Error('Malformed source '+id);
  const code = item.match(/\n```\w+\n[\s\S]+?\n```/)?.[0].trim();
  const keywords = fields.find(field=>field.startsWith('**کلیدواژه‌ها** '));
  updated.add(id);
  return [title,question,'> '+record.answer,'**Example** '+record.example,code,'**Follow-up** '+record.followup,keywords].filter(Boolean).join('\n\n');
});
if (records.size !== 97 || updated.size !== records.size) throw Error('Missing rewrite: '+[...records.keys()].filter(id=>!updated.has(id)).join(', '));
fs.writeFileSync(filename,heading+'## '+output.join('\n\n## ')+'\n\n---\n'+refs);
const buildPath = 'src/build.mjs';
let build = fs.readFileSync(buildPath,'utf8');
build = build.replace('است. [ده سؤال منتخب از هر فصل]', 'است. [۳۰ سؤال Senior JavaScript](javascript-senior-30.md) شامل سؤال‌های فایل ارائه‌شده است. [ده سؤال منتخب از هر فصل]');
build = build.replace('Interview drills سؤال‌های تکمیلی را نمایش می‌دهد.', 'Interview drills سؤال‌های تکمیلی و JavaScript 30 مجموعه ۳۰ سؤال با ترتیب فایل اصلی را نمایش می‌دهد.');
build = build.replace('۶۵ سؤال تکمیلی در Messaging و NestJS', '۹۵ سؤال تکمیلی در Messaging، NestJS و JavaScript');
if (!build.includes('[۳۰ سؤال Senior JavaScript]') || !build.includes('۹۵ سؤال تکمیلی')) throw Error('README update failed');
fs.writeFileSync(buildPath, build);
console.log('Rewritten existing questions:', updated.size);

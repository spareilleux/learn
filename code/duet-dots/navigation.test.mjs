import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const root='src/content/docs';
const locales=['','fr','es'];
const pages=['01-roles.md','02-outcomes.md','03-handoffs.md','04-evidence.md','05-factory.md','06-learning.md','index.md','journal.md'];
const txt=p=>readFileSync(p,'utf8');
for(const locale of locales){
 test(`course entry/sequence/exercises/journal (${locale||'en'})`,()=>{
  const folder=join(root,locale,'duet-dots');
  assert.deepEqual(readdirSync(folder).sort(),pages);
  const home=txt(join(root,locale,'index.mdx'));
  assert.equal((home.match(/href="duet-dots\//g)||[]).length,1);
  for(const f of pages){
   const content=txt(join(folder,f)),front=content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
   assert(front, f);assert(front[1].includes('title:'));assert(front[1].includes('description:'));
   const order=f==='index.md'?0:f==='journal.md'?99:Number(f.slice(0,2));
   assert.match(front[1],new RegExp(`order: ${order}(?:\\r?\\n|$)`));
   if(/^\d/.test(f)){assert(content.includes('<details>'));assert(content.includes('</details>'));assert(txt(join(folder,'index.md')).includes(f.replace('.md','/')));}
   for(const match of content.matchAll(/\]\(\.\.\/((?:\d\d-[a-z-]+|journal))\/\)/g)){
    assert(pages.includes(match[1]+'.md'),match[0]);
   }
   assert(!/\]\(\/[^/]/.test(content),'root-absolute link');
  }
  const journal=txt(join(folder,'journal.md'));
  assert.match(journal,/## 2026-12-27 - /);
  assert.match(journal,/18/);
 });
}
test('sidebar is nested in existing AI-assisted group, autogenerate only once',()=>{
 const config=txt('astro.config.mjs');
 assert.equal((config.match(/directory: 'duet-dots'/g)||[]).length,1);
 const group=config.indexOf("label: 'AI-assisted development'");
 const existing=config.indexOf("directory: 'agentic-coding'",group);
 const added=config.indexOf("directory: 'duet-dots'",existing);
 const next=config.indexOf("directory: 'slashforge'",added);
 assert(group>=0&&existing>group&&added>existing&&next>added);
 assert(config.slice(existing,next).includes('collapsed: true'));
});
test('push and pull request CI filters cover actual navigation entry files',()=>{
 const workflow=txt('.github/workflows/duet-dots-examples.yml');
 const filters=workflow.split(/\r?\n/).filter(line=>/^\s+paths:/.test(line));
 assert.equal(filters.length,2);
 for(const filter of filters) {
  for(const file of ['astro.config.mjs',...locales.map(locale=>join(root,locale,'index.mdx').replaceAll('\\','/'))]) {
   assert(filter.includes("'"+file+"'"),file);
  }
 }
});

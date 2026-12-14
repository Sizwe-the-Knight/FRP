import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { articleSchema } from '../src/lib/editorial-schema.ts';
import { searchArticles } from '../src/lib/discovery.ts';
import { compareRequirements, emptyDevice, verdict } from '../src/lib/compatibility.ts';
import { markExternalLinks } from '../src/lib/links.ts';
import { markTapWords } from '../src/lib/glossary.ts';
import { hasPublicBody, isDiscoverable } from '../src/lib/publication.ts';
const articles = readdirSync('src/content/articles').filter(f=>f.endsWith('.md')).map(file=>{
  const raw=JSON.parse(readFileSync('src/content/articles/'+file,'utf8').split(/^---\s*$/m)[1]);
  const data=articleSchema.parse(raw);return {...data,id:data.slug,href:'/articles/'+data.slug+'/'};
});
const shotcut=articles.find(a=>a.slug.startsWith('shotcut'));
test('all source entries validate; public software is evidenced',()=>{
  assert.ok(articles.length > 0);
  for(const article of articles.filter(a=>a.kind==='software')){assert.ok(article.requirements);assert.equal(Object.keys(article.reality).length,5);assert.ok(article.requirements.evidence.every(id=>article.sources.some(s=>s.id===id)));}
  assert.equal(articleSchema.safeParse({...shotcut,requirements:undefined}).success,false);
  assert.equal(articleSchema.safeParse({...shotcut,sources:[]}).success,false);
});
test('all five human prompts find useful articles; aliases, replacement, URL and empty states',()=>{
  for(const [query,slug] of [['I want to make videos with AI.','hyperframes'],['I saw a free video editor.','shotcut'],['I want AI voices for my videos.','coqui'],['Can I run AI on my computer?','ollama'],['I saw a cool project on GitHub.','github']])assert.ok(searchArticles(articles,query)[0]?.article.slug.startsWith(slug),query);
  for(const query of ['Shotcut','CapCut alternative','https://github.com/mltframework/shotcut','https://github.com/MLTFRAMEWORK/SHOTCUT.git?tab=readme-ov-file','https://github.com/mltframework/shotcut/releases'])assert.equal(searchArticles(articles,query,'name')[0]?.article.id,shotcut.id);
  for(const query of ['','  ','quantum toaster','https://github.com/unknown/unreviewed','https://github.com.evil.test/mltframework/shotcut'])assert.deepEqual(searchArticles(articles,query),[]);
});
test('drafts, withdrawn and archives cannot leak into discovery',()=>{
  for(const status of ['draft','withdrawn','archived']) {const entry={...shotcut,status};assert.equal(isDiscoverable(entry),false);assert.deepEqual(searchArticles([entry],'Shotcut'),[]);assert.equal(hasPublicBody(entry),status==='archived');}
});
test('unknown and incomplete device information cannot pass compatibility',()=>{
  const r=shotcut.requirements;
  assert.ok(compareRequirements(r,emptyDevice).every(f=>f.status==='unknown'));
  assert.equal(compareRequirements(r,{...emptyDevice,ram:'2'}).find(f=>f.label==='RAM').status,'mismatch');
  assert.equal(compareRequirements(r,{...emptyDevice,ram:'4'}).find(f=>f.label==='RAM').status,'checked');
  for(const ram of ['','NaN','-1','Infinity'])assert.equal(compareRequirements(r,{...emptyDevice,ram}).find(f=>f.label==='RAM').status,'unknown');
  assert.equal(compareRequirements(r,{...emptyDevice,os:'Windows',architecture:'x86'}).find(f=>f.label==='Architecture').status,'mismatch');
  assert.equal(compareRequirements(r,{...emptyDevice,os:'Other'}).find(f=>f.label==='Operating system').status,'unknown');
  const wan=articles.find(a=>a.slug.startsWith('wan21')).requirements;
  assert.equal(compareRequirements(wan,{...emptyDevice,vram:'8'}).find(f=>f.label==='Dedicated GPU memory').status,'mismatch');
  assert.equal(compareRequirements(wan,{...emptyDevice,vram:'12'}).find(f=>f.label==='Dedicated GPU memory').status,'checked');
  assert.ok(compareRequirements(r,{...emptyDevice,ram:'64',os:'Windows',architecture:'x64'}).some(f=>f.status==='unknown'));
});
test('everyday searches find the right article; tools FRP has not covered find nothing',()=>{
  for(const [query,slug] of [['video editor with no watermark','shotcut'],['Adobe Premiere alternative','shotcut'],['cap cut','shotcut'],['chatgpt alternative','ollama'],['AI on my laptop','ollama'],['clone my voice','coqui'],['Eleven Labs','coqui'],['voice over for youtube','coqui'],['AI video generator','wan21']])assert.ok(searchArticles(articles,query)[0]?.article.slug.startsWith(slug),query);
  for(const query of ['free alternative to Photoshop','free music maker','Pro Tools','adobe illustrator','github copilot alternative','best alternative'])assert.deepEqual(searchArticles(articles,query).map(r=>r.article.slug),[],query);
  assert.match(searchArticles(articles,'CapCut')[0].reason,/alternative to CapCut, not an identical/);
});
test('verdict says yes only when the documented basics are met',()=>{
  const r=shotcut.requirements; const level=(requirements,device)=>verdict(requirements,{...emptyDevice,...device}).level;
  const pc={os:'Windows',architecture:'x64',ram:'8'};
  assert.equal(level(r,pc),'good');
  assert.equal(level(r,{...pc,ram:'2'}),'no');
  assert.equal(level(r,{...pc,architecture:'x86'}),'no');
  assert.equal(level(r,{...pc,ram:''}),'partial');
  assert.deepEqual(verdict(r,{...emptyDevice,...pc,ram:''}).supply,['RAM']);
  assert.equal(level(r,{}),'unknown');
  assert.equal(level(r,{...pc,os:'Other'}),'unknown');
  const requirementsOf=slug=>articles.find(a=>a.slug.startsWith(slug)).requirements;
  const monster={os:'Linux',architecture:'x64',ram:'128',storage:'4000',vram:'24'};
  for(const slug of ['wan21','coqui'])assert.equal(level(requirementsOf(slug),monster),'partial',slug);
  assert.equal(level(requirementsOf('wan21'),{...monster,vram:'8'}),'no');
  assert.equal(level(requirementsOf('ollama'),{...monster,os:'Windows'}),'partial');
  assert.equal(level(requirementsOf('ollama'),monster),'unknown');
});
test('links in article text open a new tab only when they leave FRP',()=>{
  const html=markExternalLinks('<p><a href="https://www.shotcut.org/FAQ/">FAQ <em>here</em></a> <a href="/FRP/setup/">Setup</a> <a href="#top">Top</a></p>');
  assert.match(html,/<a href="https:\/\/www\.shotcut\.org\/FAQ\/"[^>]*target="_blank" rel="noopener">FAQ <em>here<\/em>.*opens in a new tab/);
  assert.ok(html.includes('<a href="/FRP/setup/">Setup</a> <a href="#top">Top</a>'));
});
test('tap-to-explain words show their meaning, and a misspelled one stops the build',()=>{
  const html=markTapWords('<p>An <a href="../../setup/#word-llm">LLM</a>. <a href="../../setup/">Setup</a></p>','/FRP/setup/');
  assert.match(html,/<button type="button" class="tap-word" popovertarget="tap-llm-1">LLM<\/button>/);
  assert.match(html,/id="tap-llm-1" popover>.*large language model.*href="\/FRP\/setup\/#word-llm"/);
  assert.ok(html.includes('<a href="../../setup/">Setup</a>'));
  assert.throws(()=>markTapWords('<a href="../../setup/#word-lmm">LLM</a>','/setup/'),/No "lmm"/);
});

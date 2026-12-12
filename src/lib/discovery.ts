import type { ArticleCard } from './editorial-schema';
import { isDiscoverable } from './publication.ts';
const stop = new Set('i a an the to with for my on in of is it that this can want saw something cool project make run do how what and or me over from as at be so am get want wants need needs looking find help helps'.split(' '));
const synonyms: Record<string,string> = { videos:'video', voices:'voice', editing:'edit', editor:'edit', editors:'edit', locally:'local', computer:'local', computers:'local', generation:'generate', generator:'generate', alternative:'replace', alternatives:'replace', replacing:'replace', repositories:'repository', projects:'project',
  speak:'voice', speaking:'voice', narrate:'voice', narrator:'voice', narration:'voice', voiceover:'voice', voiceovers:'voice',
  cloning:'clone', cloned:'clone', writes:'write', writing:'write', writer:'write', chatbots:'chatbot', laptop:'local', laptops:'local', pc:'local' };
// Words that describe almost anything. They can nudge ranking but never decide a match,
// so "free alternative to Photoshop" finds nothing instead of every free tool.
const weak = new Set('ai free app apps tool tools software program programs website online best good easy simple no without like similar replace pro adobe maker creator windows mac macos linux tiktok youtube instagram reels reddit watermark watermarks subscription'.split(' '));
const squash = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g,'');
/** True when the query contains this exact product name, however it is spaced: "cap cut", "Eleven Labs". */
function names(query: string, name: string) {
  const words=query.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' '); const target=squash(name);
  return words.some((_,start)=>[1,2,3].some(size=>start+size<=words.length && words.slice(start,start+size).join('')===target));
}
export function tokens(value: string) { return [...new Set(value.toLowerCase().replace(/[^a-z0-9]+/g,' ').split(' ').filter(t=>t && !stop.has(t)).map(t=>synonyms[t]??t))]; }
export function repositoryKey(value: string) {
  try { const url=new URL(value.startsWith('github.com/') ? 'https://'+value : value); if(url.protocol!=='https:' || !['github.com','www.github.com'].includes(url.hostname)) return null; const parts=url.pathname.split('/').filter(Boolean);return parts.length>=2 ? parts.slice(0,2).join('/').replace(/\.git$/,'').toLowerCase() : null; } catch { return null; }
}
export function searchArticles(articles: ArticleCard[], query: string, mode: 'name'|'description'='description') {
  const visible=articles.filter(isDiscoverable); const trimmed=query.trim();
  // A URL only matches a reviewed repository entry. Never fall back to broad keywords.
  if (/^(https?:\/\/|(?:www\.)?github\.com\/)/i.test(trimmed)) {
    const key=repositoryKey(trimmed); return key ? visible.filter(a=>a.repositoryUrl && repositoryKey(a.repositoryUrl)===key).map(article=>({article,score:100,reason:'Repository URL already in FRP'})) : [];
  }
  const all=tokens(trimmed); const strong=all.filter(t=>!weak.has(t));
  const deciding=strong.length ? strong : all.filter(t=>t!=='replace');
  return visible.map(article=>{
    const fields:[string,number][]=[[article.title,7],[article.description,3],[article.categories.join(' '),5],[article.keywords.join(' '),6],[article.aliases.join(' '),mode==='name'?12:8],[article.replaces.join(' '),mode==='name'?12:8],[article.repositoryUrl??'',2]];
    const weighted=fields.map(([value,weight])=>({words:tokens(value),weight}));
    const best=(term: string)=>Math.max(0,...weighted.filter(field=>field.words.includes(term)).map(field=>field.weight));
    const ratio=deciding.length ? deciding.filter(best).length/deciding.length : 0;
    const replaced=article.replaces.find(name=>names(trimmed,name)); const named=article.aliases.some(name=>names(trimmed,name));
    const score=(ratio>=.6 ? all.reduce((sum,term)=>sum+best(term),0)*ratio : 0) + (replaced || named ? 50 : 0);
    const reason=named ? 'Matches the name you typed' : replaced ? `A possible alternative to ${replaced}, not an identical replacement` : 'Matches what this article covers';
    return {article,score,reason};
  }).filter(result=>result.score>0).sort((a,b)=>b.score-a.score || a.article.order-b.article.order || a.article.id.localeCompare(b.article.id)).slice(0,8);
}

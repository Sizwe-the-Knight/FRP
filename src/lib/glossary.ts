/**
 * Every tech word FRP explains, written once. Know My Setup shows them as cards, and articles can make any of them
 * tappable by linking to its card in Markdown: [LLM](../../setup/#word-llm)
 */
export interface Word { id: string; term: string; aka?: string; short: string; }
export interface WordGroup { title: string; note: string; color: 'pink' | 'lime' | 'orange' | 'purple'; words: Word[]; }

export const wordGroups: WordGroup[] = [
  { title: 'AI words', note: 'For when someone says "just run it locally, bro".', color: 'pink', words: [
    { id: 'llm', term: 'LLM', aka: 'large language model', short: "The kind of AI behind ChatGPT. It learned from a huge amount of writing, so it can write back." },
    { id: 'model', term: 'AI model', short: 'The AI itself. The app is just how you talk to it, the way a console is how you play a game.' },
    { id: 'local', term: 'Running locally', short: "The AI runs on your own computer instead of a company's. More private, but your computer does the heavy lifting." },
    { id: 'cloud', term: 'The cloud', short: "Someone else's computers, reached over the internet. ChatGPT lives there." },
    { id: 'prompt', term: 'Prompt', short: 'Whatever you type to an AI. The clearer you ask, the better the answer.' },
    { id: 'parameters', term: '4B, 12B, 70B', aka: 'parameters', short: 'How big an AI is, in billions. Bigger is usually smarter, but needs a stronger computer.' },
    { id: 'token', term: 'Token', short: 'A small chunk of a word. AI reads and writes in tokens, and prices are often counted in them.' },
    { id: 'agent', term: 'AI agent', short: 'An AI that does the job instead of only talking about it. It can open files, make things and fix them.' },
    { id: 'credits', term: 'Credits', short: "Points you spend each time an app's AI does something. When they run out, you wait or pay." },
  ] },
  { title: 'GitHub words', note: 'For when the link opens a wall of files.', color: 'lime', words: [
    { id: 'github', term: 'GitHub', short: 'A website where people share and build software together. You can look around without an account.' },
    { id: 'repo', term: 'Repo', aka: 'repository', short: "One project's home on GitHub: all its files, plus the history of every change." },
    { id: 'readme', term: 'README', short: 'The "start here" page of a project. Scroll past the list of files and you\'ll find it.' },
    { id: 'release', term: 'Release', short: "A version that's ready to share. If a project has a normal download, it's often in here." },
    { id: 'open-source', term: 'Open source', short: 'Anyone can read the code, change it and share it. Often free, but not a promise that it\'s safe or easy.' },
    { id: 'licence', term: 'Licence', short: "The rules for using something, like whether you can make money with it. MIT and GPL are two you'll see a lot." },
    { id: 'stars', term: 'Stars', short: "GitHub's version of a like. Lots of stars means lots of attention, not that it's right for you." },
  ] },
  { title: 'App words', note: 'For when the download button is not the hard part.', color: 'orange', words: [
    { id: 'installer', term: 'Installer', short: 'The file that sets up an app for you. On Windows it often ends in .exe, on a Mac in .dmg.' },
    { id: 'terminal', term: 'Terminal', aka: 'command line', short: 'A window where you type commands instead of clicking. Only paste in commands from a source you trust.' },
    { id: 'api', term: 'API', short: 'How apps talk to each other. If you only want to use an app, you can usually ignore it.' },
    { id: 'free-tier', term: 'Free tier', short: 'The free part of a paid product. Check what it leaves out before you build a habit.' },
  ] },
];
/** Already explained by the "Meet the bits" cards on Know My Setup, so they only need the tap-sized version. */
export const bits: Word[] = [
  { id: 'os', term: 'Operating system', short: 'The software running your computer: Windows, macOS or Linux.' },
  { id: 'cpu', term: 'CPU', aka: 'processor', short: 'The chip that does most of the general work in your computer.' },
  { id: 'ram', term: 'RAM', aka: 'memory', short: "Your computer's working space while apps are open. It's different from storage, where your files live." },
  { id: 'gpu', term: 'GPU', aka: 'graphics', short: 'The chip for graphics. AI likes it too, because it can speed things up a lot.' },
  { id: 'storage', term: 'Storage', short: 'Where your apps, files and downloads live. Check the free space, not the total.' },
];

const words = new Map([...wordGroups.flatMap(group => group.words), ...bits].map(word => [word.id, word]));
const escape = (text: string) => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Turns links to a word's card into a word you can tap for a one-sentence meaning. A typo stops the build. */
export function markTapWords(html: string, setupUrl: string) {
  let count = 0;
  return html.replace(/<a href="[^"]*setup\/#word-([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, id: string, label: string) => {
    const word = words.get(id);
    if (!word) throw new Error(`No "${id}" in src/lib/glossary.ts. Add it there or fix the link.`);
    const target = `tap-${id}-${++count}`;
    return `<button type="button" class="tap-word" popovertarget="${target}">${label}</button><span class="tap-card" id="${target}" popover><b>${escape(word.term)}${word.aka ? ` <small>${escape(word.aka)}</small>` : ''}</b><span>${escape(word.short)}</span><span class="tap-actions"><a href="${setupUrl}#word-${id}">More in Know My Setup →</a><button type="button" popovertarget="${target}" popovertargetaction="hide">Got it</button></span></span>`;
  });
}

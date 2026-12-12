import type { Requirements } from './editorial-schema';
export type Device = { os: string; architecture: string; ram: string; storage: string; vram: string; version: string; cpu: string; gpu: string };
export const emptyDevice: Device = { os:'', architecture:'', ram:'', storage:'', vram:'', version:'', cpu:'', gpu:'' };
type Finding = { label: string; status: 'unknown'|'mismatch'|'checked'; detail: string };
export function compareRequirements(r: Requirements, device: Device): Finding[] {
  const system=r.systems?.find(s=>s.os===device.os);
  const findings: Finding[]=[{label:'Operating system',status:device.os && system?'checked':'unknown',detail:!device.os?'No operating system supplied.':!system?'This OS is not assessed in this article. That does not establish incompatibility.':`${device.os} is listed. Check that your version${device.version ? ` (${device.version})` : ''} fits: ${system.versions}.`}];
  findings.push({label:'Architecture',status:!device.architecture || !system?.architectures?'unknown':system.architectures.includes(device.architecture as 'x64'|'arm64')?'checked':'mismatch',detail:!device.architecture || !system?.architectures?'Architecture cannot be compared with the available information.':system.architectures.includes(device.architecture as 'x64'|'arm64')?'Architecture appears in the documented list.':'Your architecture is outside the documented list for this OS; verify the project’s downloads.'});
  const numeric=(label:string,input:string,minimum:number|null)=>{
    const value=input.trim()===''?NaN:Number(input);
    findings.push({label,status:minimum===null||!Number.isFinite(value)||value<0?'unknown':value<minimum?'mismatch':'checked',detail:minimum===null?'No verified numeric requirement in this article.':!Number.isFinite(value)||value<0?'No valid amount supplied.':value<minimum?`${value} GB is below the documented ${minimum} GB for this scope.`:`${value} GB meets the documented ${minimum} GB figure only; this is not a performance guarantee.`});
  };
  numeric('RAM',device.ram,r.ramGb);numeric('Free storage',device.storage,r.storageGb);numeric('Dedicated GPU memory',device.vram,r.gpu?.minVramGb??null);
  findings.push({label:'Processor / graphics / software stack',status:'unknown',detail:'CPU capability, GPU model, shared memory, drivers, OS versions and installation dependencies need manual verification. Names typed here are notes, not automatic hardware identification.'});
  return findings;
}
export type Verdict = { level: 'good'|'partial'|'no'|'unknown'; headline: string; summary: string; supply: string[]; undocumented: string[] };
/** Turns the findings into one plain answer. "good" needs a listed OS and architecture plus a documented RAM figure,
    with every documented number met. Anything thinner stays "partial", so a lone VRAM figure can never earn a yes. */
export function verdict(r: Requirements, device: Device): Verdict {
  const findings=compareRequirements(r,device);
  const status=(label: string)=>findings.find(f=>f.label===label)!.status;
  const system=r.systems?.find(s=>s.os===device.os);
  const documented: [string, boolean][]=[
    ['Operating system',!!r.systems],['Architecture',device.os ? !!system?.architectures : !!r.systems?.some(s=>s.architectures)],
    ['RAM',r.ramGb!==null],['Free storage',r.storageGb!==null],['Dedicated GPU memory',(r.gpu?.minVramGb??null)!==null]];
  const given: Record<string,string>={'Operating system':device.os,'Architecture':device.architecture,'RAM':device.ram,'Free storage':device.storage,'Dedicated GPU memory':device.vram};
  const supply=documented.filter(([label,known])=>known && !given[label].trim()).map(([label])=>label);
  const undocumented=documented.filter(([,known])=>!known).map(([label])=>label);
  const failed=findings.filter(f=>f.status==='mismatch').map(f=>f.label);
  const uncovered=!!device.os && !!r.systems && !system;
  if(failed.length)return {level:'no',headline:'Probably not, as it stands.',summary:`Falls short of the documented requirements on: ${failed.join(', ')}.`,supply,undocumented};
  if(uncovered)return {level:'unknown',headline:"Can't call it yet.",summary:`We haven't checked this one on ${device.os==='Other' ? 'your operating system' : device.os}. That doesn't mean it won't work; the project's own instructions will say.`,supply:[],undocumented};
  const passed=findings.filter(f=>f.status==='checked').length;
  if(!passed)return {level:'unknown',headline:"Can't call it yet.",summary:supply.length ? 'Fill in a little more and compare again.' : 'There are no documented figures here to compare with yours.',supply,undocumented};
  if(['Operating system','Architecture','RAM'].every(label=>status(label)==='checked') && !supply.length)return {level:'good',headline:'Looks good. Your potato should cope.',summary:'You meet every documented figure we can compare for this scope.',supply,undocumented};
  return {level:'partial',headline:'So far, so good.',summary:'Everything we could compare matches, but that is not the whole picture.',supply,undocumented};
}

import { useState } from 'react';

const checks = [
  ['What does it actually do?', 'A plain-language explanation of the job it helps you finish.'],
  ['Is it genuinely free?', 'Free, open-source, free tier, or trial: we spell out the difference.'],
  ['Will it work on my device?', 'Operating systems, browsers, hardware needs, and offline support.'],
  ['How difficult is it?', 'The first-step learning curve, without the technical gatekeeping.'],
  ['What’s the catch?', 'Export limits, privacy trade-offs, hidden costs, and other deal-breakers.'],
];
export function RealityGuide() {
  const [open, setOpen] = useState(0);
  return <section className="frp-reality" id="reality" aria-labelledby="reality-guide"><div className="reality-intro"><span className="frp-eyebrow">THE FRP SIGNATURE / NO MYSTERY FINE PRINT</span><h2 id="reality-guide">Reality<br /><em>Check.</em><span aria-hidden="true">✓</span></h2><p>A cool tool still has to work for you.<br />Five questions. Straight answers.</p><span className="reality-stamp">CURIOUS, NOT GULLIBLE.</span></div>
    <div className="frp-checks">{checks.map(([question, answer], i) => <div className={open === i ? 'check open' : 'check'} key={question}><button aria-expanded={open === i} aria-controls={'check-' + i} onClick={() => setOpen(open === i ? -1 : i)}><span>0{i + 1}</span><b>{question}</b><span aria-hidden="true">{open === i ? '−' : '+'}</span></button><div id={'check-' + i} hidden={open !== i}><p>{answer}</p></div></div>)}</div></section>;
}

const ports = {
  'USB-C': ['usb-port', 'One shape. A few different jobs.', 'Some USB-C ports carry video; others do not. Check your device specifications before choosing a display adapter.'],
  HDMI: ['hdmi-port', 'Picture and sound, in one cable.', 'Match the HDMI output on your computer to a supported input on your screen. Resolution and refresh-rate limits vary.'],
  'Not sure': ['unknown-port', 'Start with the model name.', 'Look for your device model in system settings, then check the manufacturer’s port guide. No guesswork needed.'],
} as const;
export function PortGuide() {
  const [port, setPort] = useState<keyof typeof ports>('USB-C');
  return <section className="frp-setup port-guide" id="ports" aria-labelledby="port-guide"><div className="setup-preview"><span className="frp-eyebrow">LITTLE PORT. BIG POSSIBILITIES.</span><h2 id="port-guide">Nice port.<br /><em>What does it do?</em></h2><p>Same shape doesn't mean the same thing.<br />Let's decode the side of your laptop.</p></div>
    <div className="port-picker"><div className="port-tabs" role="group" aria-label="Select a connection">{(Object.keys(ports) as (keyof typeof ports)[]).map(name => <button onClick={() => setPort(name)} aria-pressed={port === name} key={name}><span className={ports[name][0]}>{name === 'Not sure' ? '?' : ''}</span>{name}</button>)}</div><div className="port-answer" aria-live="polite"><b>{ports[port][1]}</b><p>{ports[port][2]}</p></div></div></section>;
}

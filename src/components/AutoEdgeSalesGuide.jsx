import {useState,useRef,useEffect} from 'react';
import {topics,getTopic,voiceRecording} from './autoEdgeSalesGuide.mjs';
export default function AutoEdgeSalesGuide({onOpenDemo,initialTopic='audit'}){
 const [selected,setSelected]=useState(initialTopic);
 const [audioStatus,setAudioStatus]=useState('idle');
 const audio=useRef(null);
 const topic=getTopic(selected);
 useEffect(()=>{const a=audio.current;return()=>a?.pause();},[]);
 async function play(){
  const a=audio.current;if(!a)return;
  if(!a.paused){a.pause();return;}
  setAudioStatus('loading');
  try{await a.play();}catch{setAudioStatus('unavailable');}
 }
 return <section className="my-6 rounded-2xl border border-purple-400/25 bg-white/[0.03] p-4 sm:p-6" aria-label="Auto Edge guided sales experience">
  <p className="text-xs uppercase tracking-widest text-purple-300">Self-guided product specialist</p>
  <h2 className="mt-2 text-2xl font-bold">Explore Auto Edge with Misfit</h2>
  <p className="mt-2 text-sm text-slate-300">Choose what your dealership needs. This guided demonstration uses prepared answers, not a live AI conversation.</p>
  <div className="mt-4 rounded-xl border border-white/10 p-4">
   <audio ref={audio} src={voiceRecording} preload="none" onPlaying={()=>setAudioStatus('playing')} onPause={()=>setAudioStatus('idle')} onEnded={()=>setAudioStatus('idle')} onError={()=>setAudioStatus('unavailable')}/>
   <div className="flex flex-wrap items-center gap-3">
    <button type="button" onClick={play} className="rounded-xl bg-purple-300 px-4 py-3 font-semibold text-black">{audioStatus==='playing'?'Pause narration':audioStatus==='loading'?'Try narration again':'Play Misfit Voice introduction'}</button>
    <a href={voiceRecording} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-200 underline">Open recording provider</a>
   </div>
   <p className="mt-2 text-xs text-slate-400">Requested canonical Female · Fancy recording. Provider playback has not yet been verified. No autoplay or substitute voice.</p>
   {audioStatus==='unavailable'&&<p role="status" className="mt-2 text-sm text-amber-200">Recording unavailable. Continue with the written guide below.</p>}
   <details className="mt-3 text-sm text-slate-300"><summary className="cursor-pointer">Read introduction</summary><p className="mt-2 leading-relaxed">Welcome to Misfit Auto Edge, a dealership revenue system from Misfit Mediahouse. Explore how service history could reveal vehicle upgrade opportunities, compare estimated ownership costs, match inventory and manage voluntary customer follow-up. Explore independent software sales partnerships. The demo uses fictional records and does not make real financing decisions, calls, texts, payments or commissions. Request a conversation through the inquiry form.</p></details>
  </div>
  <div className="mt-4 grid gap-3 md:grid-cols-2">
   <div className="grid gap-2" aria-label="Choose a topic">{topics.map(t=><button key={t.id} type="button" aria-pressed={topic.id===t.id} onClick={()=>setSelected(t.id)} className={'rounded-xl border px-3 py-3 text-left text-sm '+(topic.id===t.id?'border-purple-300 bg-purple-400/15 text-white':'border-white/10 text-slate-300 hover:border-purple-400/50')}>{t.label}</button>)}</div>
   <article className="min-w-0 rounded-xl border border-purple-400/25 p-4" aria-live="polite"><h3 className="text-lg font-bold">{topic.label}</h3><p className="mt-3 text-sm leading-relaxed text-slate-300">{topic.answer}</p><div className="mt-4 flex flex-wrap gap-3">{topic.tab&&<button type="button" onClick={()=>onOpenDemo(topic.tab)} className="rounded-lg bg-purple-300 px-4 py-3 text-sm font-semibold text-black">Try this feature</button>}<a href="#auto-edge-inquiry" className="rounded-lg border border-purple-300/40 px-4 py-3 text-sm text-purple-200">Request a conversation</a></div></article>
  </div>
 </section>;
}

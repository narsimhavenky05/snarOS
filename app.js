(()=>{'use strict';
const data=window.SNAROS_DATA;const $=s=>document.querySelector(s);const $$=s=>Array.from(document.querySelectorAll(s));
// All dynamic text uses text nodes. Only reviewed source URLs can become links.
const SOURCE_ORIGIN='https://github.com';
const SOURCE_PATH='/narsimhavenky05/snarOS_operating_system';
function safeSourceUrl(raw){try{const u=new URL(raw);if(u.origin===SOURCE_ORIGIN&&!u.username&&!u.password&&(u.pathname===SOURCE_PATH||u.pathname.startsWith(SOURCE_PATH+'/')))return u.href}catch{}return null}
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e}
function group(tag,cls,...children){const e=node(tag,cls);e.append(...children);return e}
function link(url,label){const href=safeSourceUrl(url);if(!href)return node('span','inline-link',label+' (unavailable)');const a=node('a','inline-link',label+' ↗');a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a}
const phaseId=p=>Number.isSafeInteger(p)&&p>0?p:null;
const classStatus=s=>s==='complete'?'complete':'historical';
const statusLabel=s=>s==='complete'?'✓ IMPLEMENTED':'◷ HISTORICAL';
const trackLabel=p=>data.tracks.find(t=>t.id===p.track)?.label||p.track;
const complete=data.phases.filter(p=>p.status==='complete').length;let statusFilter='all';let bootIndex=0;
$('#metricPhases').textContent=data.phases.length;$('#metricComplete').textContent=complete;$('#metricActive').textContent=data.projectMeta.latestPhase;$('#progressPct').textContent=data.phases.length;$('#progressFill').style.width=(100*complete/data.phases.length)+'%';$('#year').textContent=new Date().getFullYear();
function capability(x,verified){return group('article','capability'+(verified?' verified':''),node('div','capability-mark',verified?'✓ IMPLEMENTED · '+x.icon:'○ PLANNED'),node('h3','',x.title),node('p','',x.text))}
$('#capabilities').replaceChildren(...data.verified.map(x=>capability(x,true)));
$('#nextMilestones').replaceChildren(...data.nextTracks.map(x=>capability(x,false)));
const select=$('#trackSelect');data.tracks.forEach(t=>{const o=node('option','',t.label);o.value=t.id;select.append(o)});
const examples = new Map(data.phases.map(({id}) => [
  id, document.querySelector('#implementation-phase-' + id + ' .phase-example')?.textContent || ''
]));
const stages = [
  ['Why the writer pauses', 'The first 256-byte block fills pipe 1. The writer waits until the reader frees enough room for another block. The same space gets reused for all 32 blocks.',94],
  ['Moving data between two pipes', 'The first copy process reads from pipe 1 and writes to pipe 2. If pipe 2 fills up, the process waits. This can also slow the producer down.',93],
  ['Passing on the last byte', 'The second copy process drains pipe 2. Once its input closes and the queue empties, it finishes and closes its output. The counter can now detect the end of the stream.',96],
  ['Counting bytes across partial reads', 'The last process asks for at most 113 bytes at a time. It adds the bytes actually returned until it reaches end of file. The total is 8,192. Exit code 0 belongs to the last stage.',100]
];
const stageButtons = $$('.pipe-stages button');
function showStage(index) {
  const [title,detail,id] = stages[index];
  stageButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  const chapter=node('a','inline-link','See Phase '+id+' ↗');
  chapter.href='#implementation-phase-'+id;
  $('#pipe-note').replaceChildren(node('h3','',title),node('p','',detail),chapter);
}
stageButtons.forEach((button,i)=>button.addEventListener('click',()=>showStage(i)));
showStage(0);
$('#copyPipe').addEventListener('click',async()=>{
  const command=$('.pipe-line code');
  try {
    await navigator.clipboard.writeText(command.textContent);
    toast('Command copied for the snarOS guest');
  } catch {
    const selection=window.getSelection();
    selection.selectAllChildren(command);
    toast('Command selected. Use Copy to save it.');
  }
});

const pageSize=10;
let page=0;
function renderRoadmap(keepPage=false){
if(keepPage!==true) page=0;
const q=$('#searchInput').value.trim().slice(0,200).toLowerCase();const track=select.value;const exact=q.match(/^(?:phase\s*)?(\d+)$/);const matches=data.phases.filter(p=>phaseId(p.id)!==null&&(statusFilter==='all'||p.status===statusFilter)&&(track==='all'||p.track===track)&&(!q||(exact?p.id===Number(exact[1]):['phase '+p.id,'phase '+String(p.id).padStart(2,'0'),p.title,p.summary,examples.get(p.id),p.stage,p.limitation,trackLabel(p),...p.items].join(' ').toLowerCase().includes(q))));
if($('#roadOrder').value==='new') matches.reverse();
const start=page*pageSize;
const end=Math.min(start+pageSize,matches.length);
$('#backPage').disabled=page===0;
$('#nextPage').disabled=end>=matches.length;
$('#matchCount').textContent=matches.length?(start+1)+'–'+end+' of '+matches.length+' phases':'No matches';
const rows=matches.slice(start,end).map(p=>{const b=group('button','phase-row',group('span','phase-title-wrap',node('span','phase-number',String(p.id).padStart(2,'0')),group('span','phase-text',node('b','',p.title),node('small','',p.summary),node('small','phase-mini-label',p.items.length+' implementation details · source linked'))),node('span','phase-track',trackLabel(p)),node('span','phase-status '+classStatus(p.status),statusLabel(p.status)),node('span','phase-arrow','↗'));b.type='button';b.dataset.phase=String(p.id);b.setAttribute('aria-label','Open phase '+p.id+': '+p.title);b.addEventListener('click',()=>openPhase(p.id));return b});$('#roadmapList').replaceChildren(...rows);$('#emptyRoadmap').hidden=matches.length!==0}
$('#roadOrder').addEventListener('change',renderRoadmap);
function changePage(delta){
  page+=delta;
  renderRoadmap(true);
  $('#roadmapList').focus({preventScroll:true});
  $('#roadmapList').scrollIntoView({block:'start',behavior:'instant'});
}
$('#backPage').addEventListener('click',()=>changePage(-1));
$('#nextPage').addEventListener('click',()=>changePage(1));
$('#searchInput').addEventListener('input',renderRoadmap);select.addEventListener('change',renderRoadmap);$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{if(!['all','complete','historical'].includes(b.dataset.filter))return;statusFilter=b.dataset.filter;$$('[data-filter]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});renderRoadmap()}));$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='all')));renderRoadmap();
const dialog=$('#phaseDialog');
function openPhase(id){if(phaseId(id)===null)return;const p=data.phases.find(x=>x.id===id);if(!p)return;$('#dialogNumber').textContent='PHASE '+String(p.id).padStart(2,'0')+' / '+p.stage.toUpperCase();
const title=node('h2','',p.title);title.id='dialogTitle';
const handbook=node('a','inline-link','Read detailed handbook chapter ↗');handbook.href='#implementation-phase-'+id;
const proof=group('div','audit-proof',link(p.commit,'Implementation commit'),group('p','',handbook));
if(p.documentation)proof.append(group('p','',link(p.documentation,'Technical phase documentation')));
if(id===18)proof.append(group('p','',link(data.projectMeta.repository+'/commit/6297cd2c835fbedfba58a4d99abd44e31525462b','x86-64 architecture cutover')));
const content=[title,node('p','',examples.get(id)||p.summary),group('div','dialog-meta',node('span','',trackLabel(p)),node('span','phase-status '+classStatus(p.status),statusLabel(p.status)),node('span','',p.items.length+' IMPLEMENTATION DETAILS')),node('div','dialog-heading','01 / IMPLEMENTED WORK'),group('ul','audit-notes',...p.items.map(t=>node('li','',t))),node('div','dialog-heading','02 / SOURCE & DOCUMENTATION'),proof,node('div','dialog-heading','03 / VERIFICATION SCOPE'),node('p','',p.verification)];
if(p.ci)content.push(group('p','',link(p.ci,'Successful CI at current source checkpoint')),group('div','exit-box',node('strong','','REPRODUCIBLE REGRESSION COMMAND'),node('code','','make ARCH=x86_64 regression')));
content.push(node('div','dialog-heading','04 / LIMITATIONS & REMAINING WORK'),node('p','',p.limitation),node('p','dialog-note',(id<16?'Early phase numbering is reconstructed from implementation commit history, rather than individual phase tags. ':p.status==='historical'?'Historical i686 implementation retained for continuity. ':'The CI result covers the integrated current regression suite, not independent certification of every deliverable. ')+'This is not a production-readiness assessment.'));
$('#phaseDialogContent').replaceChildren(...content);if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('#closeDialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('#architectureRows').replaceChildren(...data.architecture.filter(a=>phaseId(a.phase)!==null).map((a,i)=>{const b=group('button','stack-layer',node('span','','STACK / '+String(i+1).padStart(2,'0')),node('strong','',a.name+' ↗'),node('small','',a.detail));b.type='button';b.dataset.phase=String(a.phase);b.addEventListener('click',()=>openPhase(a.phase));return b}));
$('#timeline').replaceChildren(...data.devlog.filter(l=>phaseId(l.phase)!==null).map(l=>{const a=node('a','','EXPLORE RELEVANT PHASE ↗');a.href='#roadmap';a.dataset.logPhase=String(l.phase);a.addEventListener('click',e=>{e.preventDefault();openPhase(l.phase)});return group('article','timeline-event',node('span','event-date',l.date),node('span','event-type',l.kind),node('h3','',l.title),node('p','',l.description),a,group('p','',link(l.commit,'Source commit')))}));
const steps=data.bootSteps;
function renderStep(){$('#bootSteps').replaceChildren(node('span','boot-step-count','STEP '+String(bootIndex+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0')),node('h4','',steps[bootIndex].title),node('p','',steps[bootIndex].description));$('#prevBoot').disabled=bootIndex===0;$('#nextBoot').disabled=bootIndex===steps.length-1}$('#prevBoot').addEventListener('click',()=>{bootIndex=Math.max(0,bootIndex-1);renderStep()});$('#nextBoot').addEventListener('click',()=>{bootIndex=Math.min(steps.length-1,bootIndex+1);renderStep()});renderStep();
const addresses={'0x00000000':'Legacy real-mode interrupt vector table starts at 0x00000. The BIOS Data Area is nearby, traditionally starting at 0x00400.','0x00007C00':'BIOS conventionally loads a boot sector at physical 0x7C00; the bootloader should not assume arbitrary RAM is unoccupied.','0x000B8000':'Color VGA text mode normally maps display cells to physical 0xB8000. Each character cell typically uses one character byte and one attribute byte.','0x00100000':'0x100000 marks the 1 MiB boundary, often relevant to high-memory kernel placement; real usable regions must be discovered from firmware.'};$$('.memory-segment').forEach(b=>b.addEventListener('click',()=>{$('#memoryExplanation').textContent=addresses[b.dataset.address]}));
const glossary=[
['IPC','Interprocess communication lets separate processes exchange information. A pipe is one example.'],
['Pipe','A bounded queue connecting a writer and a reader. In snarOS each pipe holds up to 256 bytes at a time.'],
['Backpressure','When a reader falls behind, the pipe fills. The kernel pauses the writer until there is enough free space.'],
['File descriptor','A small number a process uses to refer to an open resource. Standard input, output and error use 0, 1 and 2.'],
['EOF','End of file. A pipe reader reaches it after the last writer closes and all queued bytes have been read.'],
['Kernel','The part of the OS that manages memory, shares CPU time and controls devices.'],
['Shell','The command interpreter. For example, typing pwd asks it to print your current directory.'],
['QEMU','The virtual computer used to boot and test snarOS without installing it on your PC.'],
['OVMF','UEFI firmware for the virtual machine. It starts the EFI loader before the kernel is running.'],
['ELF64','A file format for 64-bit programs. It tells the loader which bytes to place in memory and where execution begins.'],
['System call','A controlled way for a user program to request kernel services, such as reading an open file.'],
['ABI','Application binary interface. It specifies how compiled code passes arguments and receives results.'],
['FAT32','The disk format used for the test volume. A file allocation table links the clusters holding a file.'],
['CI','Continuous integration. Automated checks build the kernel and run tests for a specific revision.'],
['GDT','Global Descriptor Table. Defines segmentation descriptors; needed for entering protected mode.'],['IDT','Interrupt Descriptor Table. Tells the CPU where exception and interrupt handlers live.'],['UEFI','Modern firmware interface used to load the 64-bit kernel.'],['APIC','Advanced Programmable Interrupt Controller, used for modern interrupt delivery.'],['HPET','High Precision Event Timer, used to calibrate the local APIC timer.'],['GOP','UEFI Graphics Output Protocol, which supplies framebuffer information.'],['VirtIO','Virtual device interface used for the emulated block disk.'],['Paging','Memory-management mechanism that maps virtual addresses to physical memory frames.'],['TSS','Task State Segment. In modern x86 software task switching, often used for privilege-stack information.'],['VFS','Virtual File System. A uniform interface for multiple file-system implementations.'],['Ring 3','Unprivileged x86 execution mode used for user applications.']];$('#glossary').replaceChildren(...glossary.map(([term,definition])=>group('details','',node('summary','',term),node('p','',definition))));
// A small transcript player. Only matching examples can produce a result.
const samples = [
  ['Read a file','cat /readme.txt','snarOS storage online.',63],
  ['Find a file','find / chain','/DOCS/CHAIN.TXT',70],
  ['Filter text','echo stream | upper','STREAM',81],
  ['Run a pipe','run emit | run upper','HELLO FROM PIPE\nPipeline exit: 0',99],
  ['Count bytes','run burst | run copy | run copy | run count','8192\nPipeline exit: 0',100]
];
const output=$('#bootOutput'), command=$('#termLine'), learn=$('#termLearn');
let historyIndex=0;
const recent=[];
function showTranscript(raw) {
  const value=raw.trim();
  if(!value) return;
  const match=samples.find(s=>s[1]===value);
  if(value==='clear') {
    output.replaceChildren();
  } else {
    const help=samples.map(s=>s[1]).concat(['clear','reset']).join('\n');
    const result=value==='help'?help:match?match[2]:'Demo command unavailable. Type help for the list.';
    output.append(group('div','transcript',node('div','typed','snarOS> '+value),node('div','success',result)));
    while(output.childElementCount>25) output.firstElementChild.remove();
    output.scrollTop=output.scrollHeight;
  }
  if(match){
    learn.href='#implementation-phase-'+match[3];
    learn.textContent='Read Phase '+match[3]+' ↗';
  }
}
function resetTerminal(){
  output.replaceChildren(...data.bootLines.slice(0,5).map(([cls,line])=>node('div',cls,line)));
  recent.length=historyIndex=0;
  command.value='';
  showTranscript(samples[3][1]);
  output.scrollTop=0;
}
function runSample(value){
  value=value.trim();
  if(!value)return;
  if(value==='reset'){resetTerminal();return}
  recent.push(value);
  if(recent.length>16)recent.shift();
  historyIndex=recent.length;
  showTranscript(value);
  command.value='';
}
samples.forEach(([label,line])=>{
  const b=node('button','',label);
  b.type='button';
  b.title=line;
  b.addEventListener('click',()=>runSample(line));
  $('#termSamples').append(b);
});
command.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Enter')runSample(command.value);
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault();
    historyIndex=Math.max(0,Math.min(recent.length,historyIndex+(e.key==='ArrowUp'?-1:1)));
    command.value=recent[historyIndex]||'';
  }
});
$('#termGo').onclick=()=>runSample(command.value);
$('#termReset').onclick=resetTerminal;
resetTerminal();

// Keep navigation independent of the roadmap filters.
const finder=$('#discover'), query=$('#siteQuery'), results=$('#siteResults');
const destinations=[
  ['Latest pipeline walkthrough','#pipeline'],['Build and run in QEMU','#current-build'],
  ['Desktop simulator','future-desktop.html'],['Engineering handbook','#handbook'],
  ['Verified progress','#progress'],['Roadmap','#roadmap'],['Architecture','#architecture'],
  ['Kernel lab and glossary','#lab'],['Development journal','#devlog'],['Regression checks','#current-verification'],
  ['About snarOS','#about'],['Donate','donate.html']
].map(([title,url])=>({title,url,tag:'Page',body:title.toLowerCase()}));
const chapters=data.phases.slice().reverse().map(p=>({
  title:p.title,url:'#implementation-phase-'+p.id,tag:'Phase '+p.id,
  body:[p.title,p.summary,trackLabel(p),examples.get(p.id),...p.items].join(' ').toLowerCase()
}));
function searchSite(){
  const q=query.value.trim().toLowerCase();
  const exact=q.match(/^(?:phase\s*)?0*(\d+)$/);
  const all=destinations.concat(chapters);
  const list=exact?chapters.filter(x=>x.tag==='Phase '+Number(exact[1])):
    q?all.filter(x=>q.split(/\s+/).every(w=>x.body.includes(w)))
      .sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q))):
    destinations.slice(0,4).concat(chapters.slice(0,3));
  $('#resultCount').textContent=!q?'Quick links':list.length?list.length+' result'+(list.length===1?'':'s'):'No matches. Try a phase number from 1 to 100.';
  results.replaceChildren(...list.map(x=>{
    const a=group('a','',node('small','',x.tag),node('span','',x.title),node('span','','↗'));
    a.href=x.url;
    a.onclick=()=>{
      finder.close();
      if(a.hash && a.hash===location.hash)document.getElementById(a.hash.slice(1))?.scrollIntoView();
    if(a.hash.startsWith('#implementation-phase-') && $('#find').value){
      $('#find').value='';
      $('#find').dispatchEvent(new Event('input'));
    }
    };
    return a;
  }));
  results.scrollTop=0;
}
function openFinder(){
  if(document.querySelector('dialog[open]'))return;
  if($('#menuBtn').getAttribute('aria-expanded')==='true')$('#menuBtn').click();
  if($('#menu').getAttribute('aria-expanded')==='true')$('#menu').click();
  query.value='';
  searchSite();
  finder.showModal();
  query.focus();
}
$('#openSearch').onclick=openFinder;
$('#dismissSearch').onclick=()=>finder.close();
query.oninput=searchSite;
finder.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Enter' && e.target===query){e.preventDefault();results.firstElementChild?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    const down=e.key==='ArrowDown';
    if(e.target===query)(down?results.firstElementChild:results.lastElementChild)?.focus();
    else if(results.contains(e.target)) ((down?e.target.nextElementSibling:e.target.previousElementSibling)||query).focus();
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,textarea,[contenteditable]')){
    e.preventDefault();
    openFinder();
  }
});
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(window._toastTimeout);window._toastTimeout=setTimeout(()=>t.classList.remove('show'),2700)}
$('#exportBtn').addEventListener('click',()=>{const payload={exportedAt:new Date().toISOString(),project:'snarOS',sourceCheckpoint:data.projectMeta,phases:data.phases,futureTracks:data.nextTracks};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='snaros-roadmap-progress.json';a.click();URL.revokeObjectURL(url);toast('Roadmap snapshot exported')});
$('#copySiteBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('link[rel="canonical"]').href);toast('Website URL copied')}catch{toast('Copy unavailable in this browser')}});
const repo=data.projectMeta.repository;if(safeSourceUrl(repo))$('#repoStatus').replaceChildren(link(repo,'View repository'));
const root=document.documentElement;function setTheme(theme){root.classList.toggle('light',theme==='light');$('#themeBtn').textContent=theme==='light'?'☀':'☾';try{localStorage.setItem('snaros-theme',theme)}catch{}}try{setTheme(localStorage.getItem('snaros-theme')||'dark')}catch{setTheme('dark')}$('#themeBtn').addEventListener('click',()=>setTheme(root.classList.contains('light')?'dark':'light'));
const mobileNav=$('#mobileNav');$('#menuBtn').addEventListener('click',()=>{mobileNav.hidden=!mobileNav.hidden;$('#menuBtn').setAttribute('aria-expanded',String(!mobileNav.hidden))});$$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;$('#menuBtn').setAttribute('aria-expanded','false')}));
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting&&!$('#portal').hidden).forEach(e=>{$$('[data-nav]').forEach(n=>n.classList.toggle('active',n.dataset.nav===e.target.id))})},{rootMargin:'-25% 0px -60% 0px'});$$('#portal main section[id]').forEach(s=>obs.observe(s));}
})();

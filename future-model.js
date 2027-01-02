/* Pure, deterministic concept data and commands. No browser or OS access. */
(function(root){
'use strict';
const apps=[
{id:'files',name:'Atlas',description:'Browse simulated files',icon:'▱',tone:'sage'},
{id:'terminal',name:'Shell',description:'Explore safe demo commands',icon:'>_',tone:'violet'},
{id:'monitor',name:'Pulse',description:'Simulated resource monitor',icon:'∿',tone:'blue'},
{id:'settings',name:'Settings',description:'Appearance, clock and system controls',icon:'⚙',tone:'amber'},
{id:'security',name:'Vault',description:'Privacy & isolation controls',icon:'◇',tone:'rose'},
{id:'notes',name:'Journal',description:'Read the design vision',icon:'≡',tone:'sage'},
{id:'editor',name:'Draft',description:'Edit and save text files',icon:'✎',tone:'violet',category:'Productivity'},
{id:'packages',name:'Depot',description:'Manage optional software',icon:'⬡',tone:'sage',category:'System'},
{id:'processes',name:'Flow',description:'Manage running applications',icon:'▦',tone:'blue',category:'System'},
{id:'disk',name:'Volumes',description:'Storage, snapshots and recovery',icon:'▤',tone:'amber',category:'System'},
{id:'network',name:'Link',description:'Connections and packet simulation',icon:'⌁',tone:'blue',category:'System'},
{id:'updates',name:'Relay',description:'Stage and roll back concept updates',icon:'↻',tone:'sage',category:'System'},
{id:'logs',name:'Trace',description:'Search system activity',icon:'≋',tone:'violet',category:'Developer'},
{id:'devices',name:'Devices',description:'Inspect simulated hardware',icon:'▣',tone:'amber',category:'System'},
{id:'info',name:'System',description:'Platform & system information',icon:'ⓘ',tone:'blue',category:'System'},
{id:'browser',name:'Orbit',description:'Explore offline reference pages',icon:'◎',tone:'blue',category:'Productivity',optional:true},
{id:'calculator',name:'Calculate',description:'Arithmetic and scientific operations',icon:'±',tone:'amber',category:'Productivity',optional:true},
{id:'calendar',name:'Calendar',description:'Plan events across months',icon:'▦',tone:'rose',category:'Productivity',optional:true},
{id:'tasks',name:'Focus',description:'Manage tasks and priorities',icon:'✓',tone:'sage',category:'Productivity',optional:true},
{id:'studio',name:'Studio',description:'Draw and save pixel sketches',icon:'◩',tone:'violet',category:'Creative',optional:true},
{id:'code',name:'Workbench',description:'Edit local source and inspect JSON',icon:'{}',tone:'blue',category:'Developer',optional:true},
{id:'archive',name:'Archive',description:'Build and restore virtual file bundles',icon:'▧',tone:'amber',category:'Utilities',optional:true},
{id:'mail',name:'Post',description:'Local inbox and message drafts',icon:'✉',tone:'blue',category:'Productivity',optional:true},
{id:'contacts',name:'People',description:'Manage fictional contacts',icon:'♧',tone:'sage',category:'Productivity',optional:true},
{id:'sheets',name:'Grid',description:'Spreadsheet with totals and CSV export',icon:'▦',tone:'sage',category:'Productivity',optional:true},
{id:'reader',name:'Reader',description:'Open and read virtual documents',icon:'▥',tone:'violet',category:'Productivity',optional:true},
{id:'clock',name:'Tempo',description:'Timer and stopwatch',icon:'◷',tone:'amber',category:'Utilities',optional:true},
{id:'media',name:'Frames',description:'Play and scrub original visual sequences',icon:'▷',tone:'rose',category:'Creative',optional:true}
];
const fs={
'/':['Home/','System/','Projects/'],
'/Home':['Welcome.txt','Design/','Documents/'],
'/Home/Design':['Desktop.txt','Architecture.txt'],
'/Home/Documents':['Readme.txt'],
'/System':['Kernel.txt','Devices.txt','Permissions.txt'],
'/Projects':['snarOS.txt','Roadmap.txt']
};
const documents={
'/Home/Welcome.txt':'Welcome to snarOS Future Desktop Experience. Explore a simulated desktop, not a real operating system.',
'/Home/Design/Desktop.txt':'Design principle: calm, purposeful surfaces with clear focus and independent workspaces.',
'/Home/Design/Architecture.txt':'Long-term vision: applications communicate through controlled services and kernel interfaces.',
'/Home/Documents/Readme.txt':'Files are simulated and editable in the concept. No host device files are accessed.',
'/System/Kernel.txt':'Future kernel: privilege boundaries, scheduling, virtual memory, device communication.',
'/System/Devices.txt':'Concept devices: eight CPU cores, 16 GiB RAM, 512 GB storage, network adapter.',
'/System/Permissions.txt':'Concept policies: deny by default, scoped capabilities, explicit access grants.',
'/Projects/snarOS.txt':'Independent operating system project. Current verified milestones are in the engineering journal.',
'/Projects/Roadmap.txt':'Future work includes graphics, desktop, device support, testing, recovery and stable APIs.'
};
const workspaces=['Focus','Build','Explore'];
const components={
kernel:['Kernel core','Coordinates privileged execution, system calls, interrupts and core resources.',['Validate user requests','Coordinate exceptions and drivers','Maintain clear privilege boundaries'],'Exercise syscall validation, fault recovery and concurrent execution.',['Application','System call','Kernel dispatch','Return']],
scheduler:['Multicore scheduler','Distributes runnable threads across cores and accounts for time, affinity and fairness.',['Per-core run queues','Preemption and load balancing','Priority and latency targets'],'Verify fairness, CPU affinity, migration and race-free execution under stress.',['Ready queue','Core 0','Core 1','Core 2','Core 3']],
memory:['Physical & virtual memory','Translates process addresses and manages physical frames with independent address spaces.',['Page tables and translation','Frame allocation and reclamation','Protection and page faults'],'Test isolation, allocation exhaustion, invalid access and TLB consistency.',['Virtual pages','Page tables','Physical frames','RAM']],
processes:['Processes & threads','Models isolated address spaces with independent execution contexts and shared resources.',['Process lifecycle','Thread scheduling and synchronization','IPC and handle ownership'],'Verify cleanup, blocking, IPC permissions and fault containment.',['New','Ready','Running','Waiting','Exit']],
filesystem:['File system architecture','Maps names and handles to persistent data while preserving consistency and access checks.',['Path resolution and permissions','Metadata, caching and block mapping','Recovery and integrity checking'],'Test crash consistency, corruption handling and bounded directory traversal.',['Path lookup','VFS layer','File system','Block device']],
hardware:['Hardware & device communication','Routes interrupts and mediated I/O between kernel drivers and hardware.',['Device discovery','Driver lifecycle and interrupt handling','DMA and I/O boundaries'],'Validate device compatibility, timeout recovery and interrupt routing.',['Device','IRQ / DMA','Driver','Kernel event']],
network:['Networking infrastructure','Moves packets through a layered stack and provides controlled network endpoints.',['Network device queues','IP routing and transport','Socket policy and packet filtering'],'Test malformed traffic, congestion, timeouts and policy enforcement.',['Application','Socket','Transport / IP','NIC']],
security:['Security & isolation','Envisions least privilege, scoped capabilities and explicit application boundaries.',['Application sandboxing','Permission mediation and audit','Verified updates and recovery'],'Attempt cross-boundary access in tests and verify denial and recovery.',['App request','Policy gate','Capability check','Allow / deny']],
graphics:['Graphics rendering pipeline','Converts application surfaces into composited frames with input and display coordination.',['Surface and buffer management','Composition and clipping','Input routing and frame pacing'],'Test resize, occlusion, input focus, frame pacing and software fallback.',['App surface','Compositor','Frame buffer','Display']],
resources:['System resource management','Accounts for and allocates finite CPU, memory, storage and network resources.',['Per-process resource accounting','Quotas and pressure feedback','Power and lifecycle policy'],'Verify resource exhaustion handling, fairness and reproducible performance.',['Usage counters','Policy','Allocator','Feedback']]
};
function join(path,name){return (path==='/'?'':path)+'/'+name}
function resolve(path,input){const parts=(input.startsWith('/')?input:join(path,input)).split('/');const out=[];for(const p of parts){if(!p||p==='.')continue;if(p==='..')out.pop();else out.push(p)}return '/'+out.join('/')}
const initialFS=JSON.stringify(fs),initialDocs=JSON.stringify(documents);
function editable(path){return /^\/(Home|Projects)(?:\/|$)/.test(path)}
function validName(name){return typeof name==='string'&&/^[A-Za-z0-9][A-Za-z0-9 ._-]{0,59}$/.test(name)&&!['.','..'].includes(name)}
function fileCount(){return Object.keys(documents).length+Object.keys(fs).length}
function create(path,name,folder=false,text=''){if(!editable(path)||!fs[path]||!validName(name))return 'Invalid or protected path';const dest=join(path,name);if(fs[dest]||Object.hasOwn(documents,dest))return 'Name already exists';if(fileCount()>=250)return 'Virtual disk entry limit reached';if(folder)fs[dest]=[];else documents[dest]=String(text).slice(0,24000);fs[path].push(name+(folder?'/':''));return null}
function write(path,text){if(!editable(path)||!Object.hasOwn(documents,path))return 'File is not writable';documents[path]=String(text).slice(0,24000);return null}
function remove(path){if(!editable(path)||['/Home','/Projects'].includes(path))return 'Protected path';if(fs[path]?.length)return 'Folder is not empty';if(!fs[path]&&!Object.hasOwn(documents,path))return 'Not found';const parent=path.slice(0,path.lastIndexOf('/'))||'/';fs[parent]=fs[parent].filter(n=>n.replace(/\/$/,'')!==path.split('/').pop());delete documents[path];delete fs[path];return null}
function snapshot(){return {fs:JSON.parse(JSON.stringify(fs)),documents:JSON.parse(JSON.stringify(documents))}}
function restore(data){if(!data||typeof data.fs!=='object'||typeof data.documents!=='object'||!data.fs||!data.documents)return false;const dirs=Object.keys(data.fs),files=Object.keys(data.documents);if(dirs.length+files.length>250||!['/','/Home','/Projects','/System'].every(p=>dirs.includes(p)))return false;const validPath=p=>p==='/'||p.startsWith('/')&&p.split('/').slice(1).every(validName);if(!dirs.every(p=>validPath(p)&&Array.isArray(data.fs[p])&&new Set(data.fs[p]).size===data.fs[p].length&&data.fs[p].every(n=>typeof n==='string'&&validName(n.replace(/\/$/,''))&&(n.endsWith('/')?dirs.includes(join(p,n.slice(0,-1))):files.includes(join(p,n))))))return false;if(!files.every(p=>validPath(p)&&!dirs.includes(p)&&typeof data.documents[p]==='string'&&data.documents[p].length<=24000))return false;if([...dirs,...files].some(p=>p!=='/'&&!data.fs[p.slice(0,p.lastIndexOf('/'))||'/']?.includes(p.split('/').pop()+(dirs.includes(p)?'/':''))))return false;const bootFS=JSON.parse(initialFS),bootDocs=JSON.parse(initialDocs);if(JSON.stringify(data.fs['/'])!==JSON.stringify(bootFS['/'])||JSON.stringify(data.fs['/System'])!==JSON.stringify(bootFS['/System'])||Object.keys(bootDocs).filter(p=>p.startsWith('/System/')).some(p=>data.documents[p]!==bootDocs[p]))return false;for(const k of Object.keys(fs))delete fs[k];for(const k of Object.keys(documents))delete documents[k];Object.assign(fs,data.fs);Object.assign(documents,data.documents);return true}
function resetFiles(){return restore({fs:JSON.parse(initialFS),documents:JSON.parse(initialDocs)})}
function command(line,path){
const [cmd,...args]=line.trim().split(/\s+/);const arg=args.join(' ');const target=resolve(path,arg||'.');
if(!cmd)return {text:'',path};
switch(cmd){
case 'help':return {text:'help · ls · cd · pwd · cat · mkdir · touch · write <file> <text> · rm · uname · uptime · ps · free · clear · echo',path};
case 'ls':return {text:fs[target]?.join('  ')??'Directory not found',path};
case 'cd':return fs[arg?target:'/Home']?{text:'',path:arg?target:'/Home'}:{text:'Directory not found',path};
case 'mkdir':case 'touch':{const error=create(path,arg,cmd==='mkdir');return {text:error||'Created '+arg,path,changed:!error}}
case 'write':{const file=args.shift()||'',dest=resolve(path,file);const error=write(dest,args.join(' '));return {text:error||'Saved '+file,path,changed:!error}}
case 'rm':{const error=remove(target);return {text:error||'Removed '+arg,path,changed:!error}}
case 'pwd':return {text:path,path};
case 'cat':return {text:documents[target]??'File not found',path};
case 'uname':return {text:'snarOS Future Desktop Concept — browser simulation, x86-64 design target',path};
case 'uptime':return {text:'Concept session active (not host uptime)',path};
case 'ps':return {text:'PID  NAME       STATE\n001  concept    running\n002  shell      ready\n003  compositor simulated',path};
case 'free':return {text:'Illustrative memory: 16 GiB total / 5.2 GiB used',path};
case 'echo':return {text:arg,path};
case 'clear':return {text:'',path,clear:true};
default:return {text:'Unknown demo command. Type help.',path};
}}
function clamp(value,min,max){return Math.min(Math.max(value,min),Math.max(min,max))}
function geometry(rect,bounds){const w=clamp(rect.w,Math.min(280,bounds.w),bounds.w),h=clamp(rect.h,Math.min(210,bounds.h),bounds.h);return {w,h,x:clamp(rect.x,0,bounds.w-w),y:clamp(rect.y,0,bounds.h-h)}}
function search(q){q=q.trim().toLowerCase();return [...apps.map(a=>({type:'app',title:a.name,detail:a.description,id:a.id})),...Object.keys(documents).map(path=>({type:'file',title:path.split('/').pop(),detail:path,id:path}))].filter(r=>!q||[r.title,r.detail,r.id].join(' ').toLowerCase().includes(q)).slice(0,12)}
root.SnarConcept={apps,fs,documents,workspaces,components,command,join,resolve,geometry,search,create,write,remove,snapshot,restore,resetFiles,editable,validName};
})(typeof module==='object'&&module.exports?module.exports:window);

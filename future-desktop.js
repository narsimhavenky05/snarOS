/* Browser-only concept. All user text is rendered through textContent. */
(()=>{
'use strict';
const M=window.SnarConcept, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const desktop=$('#desktop'), area=$('#window-area'), windows=$('#windows'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const el=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function button(text,fn,cls='',label){const b=el('button',cls,text);b.type='button';if(label)b.setAttribute('aria-label',label);b.addEventListener('click',fn);return b}
function group(cls,...children){const x=el('div',cls);x.append(...children);return x}
function icon(app){const i=el('span','app-icon '+app.tone,app.icon);i.setAttribute('aria-hidden','true');return i}
const state={space:0,z:0,theme:'dark',wallpaper:'fold',network:true,focus:false,permissions:{Camera:false,Microphone:false,Location:false,'Network access':true},notices:['Concept environment ready.'],windows:new Map(),panel:null,previousFocus:null,tour:null,boot:null};
const storageKey='snarOS.future.v2';
let saved={};try{const raw=localStorage.getItem(storageKey);if(raw&&raw.length<6000000)saved=JSON.parse(raw)||{}}catch{}
const data={version:['0.1','0.2'].includes(saved.version)?saved.version:'0.1',staged:saved.staged===true,logs:Array.isArray(saved.logs)?saved.logs.filter(x=>typeof x==='string').slice(0,100):[],tasks:Array.isArray(saved.tasks)?saved.tasks.filter(x=>x&&typeof x.name==='string'&&typeof x.priority==='string').slice(0,100):[],events:Array.isArray(saved.events)?saved.events.filter(x=>x&&typeof x.name==='string'&&typeof x.date==='string').slice(0,100):[],devices:saved.devices&&typeof saved.devices==='object'&&!Array.isArray(saved.devices)?saved.devices:{},snapshot:saved.snapshot||null,contacts:Array.isArray(saved.contacts)?saved.contacts.filter(x=>x&&typeof x.name==='string'&&typeof x.email==='string').slice(0,100):[],mail:Array.isArray(saved.mail)?saved.mail.filter(x=>x&&typeof x.to==='string'&&typeof x.subject==='string'&&typeof x.body==='string').slice(0,100):[],sheet:Array.isArray(saved.sheet)?saved.sheet.slice(0,30).map(r=>Array.isArray(r)?r.slice(0,6).map(x=>String(x).slice(0,100)):[]):null};
if(saved.disk)M.restore(saved.disk);
state.installed=new Set(M.apps.filter(a=>!a.optional||Array.isArray(saved.installed)&&saved.installed.includes(a.id)).map(a=>a.id));
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({...data,disk:M.snapshot(),installed:[...state.installed]}));return true}catch{message('Browser storage unavailable or full. Changes remain in memory.');return false}}
function widgets(){$('#widget-space').textContent=M.workspaces[state.space];$('#widget-processes').textContent=String(state.windows.size);$('#widget-files').textContent=Object.keys(M.documents).length+' files'}
function refreshFiles(){for(const w of state.windows.values())if(w.app==='files'){if(!M.fs[w.filePath])w.filePath='/Home';if(!Object.hasOwn(M.documents,w.selectedFile))w.selectedFile=null;renderFiles(w)}widgets()}
function showArchitecture(){const go=()=>$('#system-architecture').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});if(document.fullscreenElement)document.exitFullscreen().then(go).catch(go);else{document.body.classList.remove('immersive-fallback');syncFullscreen();go()}}
const fullscreenButton=$('#fullscreen-toggle'),frame=$('.experience-frame');
function syncFullscreen(){const active=document.fullscreenElement===frame||document.body.classList.contains('immersive-fallback');fullscreenButton.textContent=active?'⛶ Exit fullscreen':'⛶ Fullscreen';fullscreenButton.setAttribute('aria-pressed',String(active))}
async function fullscreen(){if(document.fullscreenElement===frame){await document.exitFullscreen();return}if(document.body.classList.contains('immersive-fallback')){document.body.classList.remove('immersive-fallback');syncFullscreen();return}try{if(!frame.requestFullscreen)throw Error();await frame.requestFullscreen()}catch{document.body.classList.add('immersive-fallback');syncFullscreen()}}
fullscreenButton.addEventListener('click',()=>fullscreen().catch(()=>message('Fullscreen unavailable')));document.addEventListener('fullscreenchange',syncFullscreen);$('#architecture-toggle').addEventListener('click',showArchitecture);
const clock=()=>$('#desk-clock').textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',hour12:!clock24}).format(new Date());
setInterval(clock,30000);
function message(s){$('#desktop-message').textContent=s}
function notify(s){data.logs.unshift(new Date().toLocaleTimeString()+' · '+s);data.logs=data.logs.slice(0,100);persist();state.notices.unshift(s);state.notices=state.notices.slice(0,8);$('#notice-dot').hidden=false;if(state.panel==='notifications')renderNotifications()}
const key=(app,space=state.space)=>space+':'+app;
function bounds(){return {w:Math.max(1,area.clientWidth-12),h:Math.max(1,area.clientHeight-12)}}
function place(w){w.rect=M.geometry(w.rect,bounds());Object.assign(w.node.style,{left:w.rect.x+'px',top:w.rect.y+'px',width:w.rect.w+'px',height:w.rect.h+'px'})}
function raise(w){if(!state.windows.has(key(w.app,w.space)))return;w.node.style.zIndex=String(++state.z);for(const o of state.windows.values())o.node.classList.toggle('active-window',o===w)}
function visibility(){widgets();for(const w of state.windows.values())w.node.hidden=w.space!==state.space||w.minimized;renderDock()}
function setSpace(i){state.space=i;$$('[data-space]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.space===i)));$('#workspace-name').textContent=M.workspaces[i].toUpperCase()+' SPACE';visibility();message('Workspace '+(i+1)+' · '+M.workspaces[i]);dismiss(false)}
function close(w){w.cleanup?.();state.windows.delete(key(w.app,w.space));if(reduced.matches)w.node.remove();else{w.node.inert=true;w.node.classList.add('closing-window');setTimeout(()=>w.node.remove(),160)}renderDock();widgets();message(w.title+' closed');$('.dock-launch').focus()}
function minimize(w){w.minimized=true;renderDock();if(reduced.matches)visibility();else{w.node.classList.add('closing-window');setTimeout(()=>{w.node.classList.remove('closing-window');visibility()},160)}message(w.title+' minimized');$('.dock-launch').focus()}
function maximize(w){if(w.restore){w.rect=w.restore;w.restore=null}else{w.restore={...w.rect};w.rect={x:0,y:0,...bounds()}}place(w);w.maxButton.textContent=w.restore?'❐':'□';w.maxButton.setAttribute('aria-label',w.restore?'Restore window':'Maximize window')}
function snap(w,side){const b=bounds();if(b.w<560){if(!w.restore)maximize(w);return}w.restore=null;w.maxButton.textContent='□';w.maxButton.setAttribute('aria-label','Maximize window');const half=Math.floor(b.w/2);w.rect={x:side==='left'?0:half,y:0,w:side==='left'?half:b.w-half,h:b.h};place(w);message(w.title+' snapped '+side)}
function drag(w,handle,resize=false){
handle.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button')&&e.target!==handle)return;e.preventDefault();raise(w);if(w.restore&&!resize)return;const start={...w.rect},x=e.clientX,y=e.clientY;handle.setPointerCapture(e.pointerId);w.node.classList.add('moving');const move=ev=>{if(ev.pointerId!==e.pointerId)return;const dx=ev.clientX-x,dy=ev.clientY-y;w.rect=resize?{...start,w:start.w+dx,h:start.h+dy}:{...start,x:start.x+dx,y:start.y+dy};if(resize){const b=bounds();w.rect.w=Math.min(w.rect.w,b.w-start.x);w.rect.h=Math.min(w.rect.h,b.h-start.y)}place(w)};
const finish=ev=>{if(ev.pointerId!==e.pointerId)return;handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',finish);handle.removeEventListener('pointercancel',finish);handle.removeEventListener('lostpointercapture',finish);w.node.classList.remove('moving')};
handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',finish);handle.addEventListener('pointercancel',finish);handle.addEventListener('lostpointercapture',finish)});
handle.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(w.restore)return;const dx=e.key==='ArrowLeft'?-16:e.key==='ArrowRight'?16:0,dy=e.key==='ArrowUp'?-16:e.key==='ArrowDown'?16:0;if(resize){w.rect.w+=dx;w.rect.h+=dy}else{w.rect.x+=dx;w.rect.y+=dy}place(w)});
}
function open(appId,focus=true){const app=M.apps.find(a=>a.id===appId);if(!app)return;if(!state.installed.has(appId)){state.installed.add(appId);persist();refreshLauncher();notify(app.name+' installed in the concept')}dismiss(false);let w=state.windows.get(key(appId));if(w){w.minimized=false;w.node.classList.remove('closing-window');visibility();raise(w);if(focus)w.node.focus();if(w.app==='monitor')updateMetrics();return w}
const count=[...state.windows.values()].filter(x=>x.space===state.space).length,b=bounds(),compact=b.w<540;
const node=el('section','sim-window');node.tabIndex=-1;node.setAttribute('aria-label',app.name+' application');node.dataset.app=app.id;
const title=group('window-title',icon(app),el('span','',app.name));title.tabIndex=0;title.setAttribute('aria-label','Move '+app.name+' window with arrow keys');
const controls=group('window-controls');const head=group('window-header',title,controls),body=el('div','window-body'),grip=button('⌟',()=>{},'resize-grip','Resize '+app.name+' window with arrow keys');
w={app:appId,title:app.name,space:state.space,node,body,minimized:false,restore:null,rect:{x:compact?0:32+count%4*36,y:compact?0:25+count%4*32,w:compact?b.w:Math.min(appId==='files'?620:720,b.w*.75),h:compact?b.h:Math.min(appId==='files'?410:510,b.h*.82)}};
w.maxButton=button('□',()=>maximize(w),'','Maximize window');title.addEventListener('dblclick',()=>maximize(w));
controls.append(button('◧',()=>snap(w,'left'),'snap-control','Snap window left'),button('◨',()=>snap(w,'right'),'snap-control','Snap window right'),button('−',()=>minimize(w),'','Minimize window'),w.maxButton,button('×',()=>close(w),'close-window','Close window'));
node.append(head,body,grip);windows.append(node);state.windows.set(key(appId),w);node.addEventListener('pointerdown',()=>raise(w));node.addEventListener('focusin',()=>raise(w));drag(w,title);drag(w,grip,true);place(w);renderApp(w);raise(w);visibility();if(focus)node.focus();message(app.name+' opened');return w}
function renderDock(){const dock=$('#dock-apps');dock.replaceChildren(...M.apps.filter((a,i)=>i<8||state.windows.has(key(a.id))).map(a=>{const w=state.windows.get(key(a.id));const b=button('',()=>open(a.id),'dock-app',a.name+(w?(w.minimized?' (minimized)':' (open)'):''));b.append(icon(a),el('small','',a.name));if(w)b.dataset.open=w.minimized?'minimized':'true';return b}))}
function dismiss(restore=true){if(!state.panel)return;$('#'+state.panel+'-panel').hidden=true;$$('[data-panel]').forEach(b=>b.setAttribute('aria-expanded','false'));state.panel=null;if(restore&&state.previousFocus?.isConnected)state.previousFocus.focus()}
function showPanel(name,trigger){if(state.panel===name){dismiss();return}dismiss(false);state.panel=name;state.previousFocus=trigger;const p=$('#'+name+'-panel');p.hidden=false;$$('[data-panel]').filter(b=>b.dataset.panel===name).forEach(b=>b.setAttribute('aria-expanded','true'));if(name==='launcher'){ $('#launcher-filter').value='';launcherCategory='All';refreshLauncher();}if(name==='control')renderControl();if(name==='notifications')renderNotifications();if(name==='search'){const input=$('#system-search');input.value='';renderSearch();input.focus()}else p.querySelector('button')?.focus()}
$$('[data-panel]').forEach(b=>b.addEventListener('click',()=>showPanel(b.dataset.panel,b)));$$('[data-dismiss]').forEach(b=>b.addEventListener('click',()=>dismiss()));
let launcherCategory='All';
const categories=['All','Installed','Optional','System','Productivity','Developer','Creative','Utilities'];
function refreshLauncher(){const q=$('#launcher-filter').value.trim().toLowerCase();$('#launcher-categories').replaceChildren(...categories.map(t=>{const b=button(t,()=>{launcherCategory=t;refreshLauncher()},'category-chip');b.setAttribute('aria-pressed',String(t===launcherCategory));return b}));
const items=M.apps.filter(a=>{const c=a.category||'System',installed=state.installed.has(a.id);return (launcherCategory==='All'||launcherCategory==='Installed'&&installed||launcherCategory==='Optional'&&!installed||launcherCategory===c)&&[a.name,a.description,c].join(' ').toLowerCase().includes(q)});
$('#launcher-apps').replaceChildren(...items.map(a=>{const b=button('',()=>open(a.id),'launcher-item',a.name+(state.installed.has(a.id)?'':' — install and open'));b.append(icon(a),el('strong','',a.name),el('small','',state.installed.has(a.id)?a.description:'Install & open · '+a.description));return b}));if(!items.length)$('#launcher-apps').append(el('p','muted','No matching apps'));}
$('#launcher-filter').addEventListener('input',refreshLauncher);
$('#desktop-shortcuts').replaceChildren(...['files','editor','packages','processes','info'].map(id=>{const a=M.apps.find(x=>x.id===id);const b=button('',()=>open(id),'desktop-shortcut',a.name+' shortcut');b.append(icon(a),el('span','',a.name));return b}));
refreshLauncher();
function renderSearch(){const results=M.search($('#system-search').value);$('#search-results').replaceChildren(...(results.length?results.map(r=>{const b=button('',()=>{if(r.type==='app')open(r.id);else{const w=open('files');w.filePath=r.id.slice(0,r.id.lastIndexOf('/'))||'/';w.selectedFile=r.id;renderFiles(w)}},'result-item');b.append(el('strong','',r.title),el('small','',r.detail));return b}):[el('p','muted','No matching concept apps or files.')]))}
$('#system-search').addEventListener('input',renderSearch);$('#system-search').addEventListener('keydown',e=>{if(e.key==='Enter')$('#search-results button')?.click()});
function renderFiles(w){w.filePath=w.filePath||'/Home';const path=w.filePath;const side=group('file-sidebar',...['/','/Home','/System','/Projects'].map(p=>{const b=button(p==='/'?'Overview':p.slice(1),()=>{w.filePath=p;w.selectedFile=null;renderFiles(w)});b.setAttribute('aria-pressed',String(p===path));return b}));const list=group('file-list',group('file-path',button('↑',()=>{w.filePath=M.resolve(path,'..');w.selectedFile=null;renderFiles(w)},'','Parent folder'),el('code','',path)));
for(const item of M.fs[path]||[]){const folder=item.endsWith('/'),dest=M.join(path,item.replace(/\/$/,''));const b=button('',()=>{if(folder){w.filePath=dest;w.selectedFile=null}else w.selectedFile=dest;renderFiles(w)},'file-row');b.append(el('span','file-glyph',folder?'▱':'▤'),el('span','',item),el('small','',folder?'Folder':'Text'));list.append(b)}
if(w.selectedFile&&Object.hasOwn(M.documents,w.selectedFile)){const current=w.selectedFile;list.append(group('file-preview',el('strong','',current.split('/').pop()),el('p','',M.documents[current]),group('app-row',button('Open in Draft',()=>{const ed=open('editor');ed.editPath=current;renderApp(ed)},'app-action'),...(M.editable(current)?[button('Delete virtual file',()=>{const err=M.remove(current);if(err){message(err);return}w.selectedFile=null;persist();refreshFiles();notify('Removed '+current)},'app-action')]:[]))));}
if(M.editable(path)){const name=el('input');name.setAttribute('aria-label','New file or folder name');name.placeholder='New file or folder name';name.maxLength=60;function add(folder){const err=M.create(path,name.value.trim(),folder);if(err){message(err);return}persist();refreshFiles();notify('Created '+name.value)}list.append(group('file-actions',name,button('+ File',()=>add(false),'app-action'),button('+ Folder',()=>add(true),'app-action')))}
w.body.replaceChildren(group('file-layout',side,list));}
function renderTerminal(w){let path='/Home',history=[],index=0;const output=el('pre','shell-output','snarOS concept shell\nWritable virtual file system. Type help.\n');const form=el('form','shell-form'),prompt=el('label','shell-prompt',path+' ›'),input=el('input');input.id='shell-'+w.space;prompt.htmlFor=input.id;input.setAttribute('aria-label','Terminal command');input.autocomplete='off';input.spellcheck=false;input.maxLength=200;form.append(prompt,input,button('Run',()=>run(),'shell-run'));function run(){const line=input.value, result=M.command(line,path);history.push(line);if(history.length>40)history.shift();index=history.length;output.textContent=result.clear?'':(output.textContent+'\n'+path+' › '+line+'\n'+result.text+'\n').slice(-12000);if(result.changed){persist();refreshFiles();notify('Shell modified virtual files')}path=result.path;prompt.textContent=path+' ›';input.value='';output.scrollTop=output.scrollHeight;input.focus()}
form.addEventListener('submit',e=>{e.preventDefault();run()});input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();index=M.clamp(index+(e.key==='ArrowUp'?-1:1),0,history.length);input.value=history[index]||''}});w.body.replaceChildren(group('shell',output,form));}
function toggle(text,on,fn){const b=button('',()=>fn(!on),'toggle');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',text);b.append(el('span','',text),el('span','switch',on?'On':'Off'));return b}
const preferencesKey='snarOS.future.appearance.v1';
let clock24=false;
function restoreAppearance(){
  let prefs={};
  try { prefs=JSON.parse(localStorage.getItem(preferencesKey))||{} } catch {}
  state.theme=prefs.theme==='light'?'light':'dark';
  state.wallpaper=['fold','horizon','stone','aurora','sunset','ocean'].includes(prefs.wallpaper)?prefs.wallpaper:'fold';
  clock24=prefs.clock24===true;
  desktop.dataset.theme=state.theme;
  desktop.dataset.wallpaper=state.wallpaper;
  clock();
}
function saveAppearance(){
  try {
    localStorage.setItem(preferencesKey,JSON.stringify({theme:state.theme,wallpaper:state.wallpaper,clock24}));
  } catch {message('Appearance is saved for this session only.')}
  refreshSettings();
}
function appearance(theme){state.theme=theme;desktop.dataset.theme=theme;saveAppearance()}
function wallpaper(value){state.wallpaper=value;desktop.dataset.wallpaper=value;saveAppearance()}
function prefs(w){
  const wrap=group('settings-view',el('h4','','Appearance'));
  const themes=group('choice-row',...['dark','light'].map(t=>{
    const b=button(t==='dark'?'Dark':'Light',()=>appearance(t));
    b.setAttribute('aria-pressed',String(state.theme===t));
    return b;
  }));
  const papers=group('wallpaper-options',...['fold','horizon','stone','aurora','sunset','ocean'].map(p=>{
    const b=button('',()=>wallpaper(p),'paper-choice');
    b.dataset.paper=p;
    b.setAttribute('aria-pressed',String(state.wallpaper===p));
    b.append(el('i'),el('span','',p));
    return b;
  }));
  const shortcuts=[['Privacy','security'],['Network','network'],['Storage','disk'],['Updates','updates'],['Task manager','processes'],['System info','info']];
  wrap.append(themes,el('h4','','Wallpaper'),papers,
    toggle('24-hour clock',clock24,v=>{clock24=v;clock();saveAppearance()}),
    el('h4','','System'),group('settings-shortcuts',...shortcuts.map(([title,id])=>button(title+' ↗',()=>open(id)))),
    el('p','muted','These settings apply to the simulated desktop. Appearance is saved locally when browser storage is available.'));
  w.body.replaceChildren(wrap);
}
function security(w){const content=group('settings-view',group('security-banner',el('strong','','◇  Concept isolation'),el('p','','Illustrative permission model. These toggles do not request real browser or device access.')),el('h4','','Application permissions'));for(const [name,on] of Object.entries(state.permissions))content.append(toggle(name,on,v=>{state.permissions[name]=v;notify(name+' concept permission '+(v?'enabled':'disabled'));refreshSettings()}));w.body.replaceChildren(content)}
function refreshSettings(){const active=document.activeElement;const container=active?.closest('.window-body,#control-content');const name=active?.getAttribute('aria-label')||active?.textContent;for(const w of state.windows.values()){if(w.app==='settings')prefs(w);if(w.app==='security')security(w)}if(state.panel==='control')renderControl();if(container&&name){const target=[...container.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||b.textContent)===name);target?.focus()}}
function renderControl(){const c=$('#control-content');c.replaceChildren(group('control-grid',toggle('Simulated network',state.network,v=>{state.network=v;notify('Concept network '+(v?'online':'offline'));renderControl();updateMetrics()}),toggle('Focus mode',state.focus,v=>{state.focus=v;renderControl();message('Focus mode '+(v?'on':'off'))}),toggle('Light appearance',state.theme==='light',v=>appearance(v?'light':'dark'))),button('Open privacy settings ↗',()=>open('security'),'panel-action'),el('p','muted','Controls affect the simulation only.'))}
function renderNotifications(){const c=$('#notifications-content');$('#notice-dot').hidden=true;c.replaceChildren(...state.notices.map(n=>group('notice',el('strong','','snarOS concept'),el('p','',n))),button('Clear activity',()=>{state.notices=[];renderNotifications()},'panel-action'))}
function monitor(w){const metrics=[['CPU','%'],['Memory','GiB'],['Storage','GB'],['Network','MB/s']];const cards=metrics.map(([name,unit])=>{const p=el('progress');p.max=name==='Memory'?16:name==='Storage'?512:name==='Network'?20:100;p.value=0;p.setAttribute('aria-label',name+' simulated usage');return group('resource-card',el('small','',name),el('strong','metric-reading','— '+unit),p)});const core=group('core-grid',...Array.from({length:8},(_,i)=>{const p=el('progress');p.max=100;p.setAttribute('aria-label','Simulated core '+i);return group('core',el('small','','C'+i),p)}));w.body.replaceChildren(group('monitor-view',el('p','muted','Synthetic telemetry · 8 cores / 16 GiB / 512 GB'),group('resource-grid',...cards),el('h4','','Multicore activity'),core));updateMetrics()}
let tick=0;
function updateMetrics(){tick++;for(const w of state.windows.values()){if(w.app!=='monitor'||w.node.hidden)continue;const vals=[Math.round(19+8*Math.sin(tick*.61)+state.windows.size*4),+(5.1+state.windows.size*.19+.25*Math.sin(tick*.48)).toFixed(1),146,state.network?+(4+3*Math.sin(tick*.77)).toFixed(1):0];const units=['%',' GiB',' GB',' MB/s'];w.body.querySelectorAll('.resource-card').forEach((c,i)=>{c.querySelector('strong').textContent=vals[i]+units[i];c.querySelector('progress').value=vals[i]});w.body.querySelectorAll('.core progress').forEach((p,i)=>p.value=15+Math.round(22*(1+Math.sin(tick*.7+i*.9))))}}
function renderApp(w){switch(w.app){case 'files':renderFiles(w);break;case 'terminal':renderTerminal(w);break;case 'monitor':monitor(w);break;case 'settings':prefs(w);break;case 'security':security(w);break;case 'notes':w.body.replaceChildren(group('journal-view',el('h3','','An independent computing future'),el('p','','A calm desktop, explicit permissions, reliable services and transparent engineering. The concept explores design directions without claiming these capabilities exist in the current kernel.'),el('h4','','Explore the architecture'),button('Go to system architecture ↓',showArchitecture,'panel-action')));break;default:window.SnarApps.render(w,{el,group,button,toggle,open,close,state,data,persist,notify,refreshFiles,refreshLauncher,setSpace,showArchitecture});break;}}
$$('[data-space]').forEach(b=>b.addEventListener('click',()=>setSpace(+b.dataset.space)));
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){dismiss();if(document.body.classList.contains('immersive-fallback')){document.body.classList.remove('immersive-fallback');syncFullscreen()}return}if(power!=='running')return;if(e.altKey&&e.shiftKey&&['ArrowLeft','ArrowRight'].includes(e.key)){const w=[...state.windows.values()].find(x=>x.space===state.space&&x.node.classList.contains('active-window'));if(w){e.preventDefault();snap(w,e.key==='ArrowLeft'?'left':'right')}return}if(e.altKey&&e.key.toLowerCase()==='w'){e.preventDefault();const active=[...state.windows.values()].filter(w=>w.space===state.space);if(active.length){const top=active.findIndex(w=>w.node.classList.contains('active-window'));open(active[(top+1)%active.length].app)}}if(e.altKey&&['1','2','3'].includes(e.key)){e.preventDefault();setSpace(+e.key-1)}if(e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();showPanel('search',$('[data-panel="search"]'))}});
new ResizeObserver(()=>{for(const w of state.windows.values()){if(w.restore)w.rect={x:0,y:0,...bounds()};place(w)}}).observe(area);
let visible=true;new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;desktop.classList.toggle('offscreen',!visible)},{threshold:.05}).observe(desktop);
setInterval(()=>{if(power==='running'&&visible&&!document.hidden)updateMetrics()},1100);
function stopTour(){clearInterval(state.tour);state.tour=null;$('#tour-toggle').setAttribute('aria-pressed','false');$('#tour-toggle').textContent='▶ Guided demo'}
const screen=$('#power-screen'), powerButton=$('#power-on'), confirmPower=$('#power-confirm');
let power='off', pending='', startSession=false;
function setPower(mode){
  power=mode;
  desktop.dataset.power=mode;
  const running=mode==='running';
  for(const element of desktop.children){
    if(element!==screen && element.id!=='boot-overlay') element.inert=!running;
  }
  $('.session-actions').hidden=!running;
  for(const id of ['tour-toggle','boot-toggle','reset-desktop']) $('#'+id).hidden=!running;
  $('#boot-overlay').hidden=mode!=='booting';
  screen.hidden=running||mode==='booting';
  const asleep=mode==='sleep';
  $('#power-title').textContent=asleep?'Desktop asleep':'snarOS';
  $('#power-note').textContent=asleep?'Your windows are still open.':'Start the virtual desktop in this browser.';
  powerButton.querySelector('span').textContent=asleep?'Wake Up':'Power On';
  if(!running) message(asleep?'Sleeping · session retained':mode==='booting'?'Starting simulator…':'Simulator powered off');
}
function closeSession(){
  stopTour();
  dismiss(false);
  for(const w of state.windows.values())w.cleanup?.();
  windows.replaceChildren();
  state.windows.clear();
  state.z=0;
  state.network=true;
  state.focus=false;
  for(const name in state.permissions)state.permissions[name]=name==='Network access';
  state.notices=['Concept environment ready.'];
  setSpace(0);
  $('#notice-dot').hidden=false;
}
function boot(fresh=false){
  stopTour();
  dismiss(false);
  startSession=fresh;
  clearInterval(state.boot);
  setPower('booting');
  const stages=['Discover platform','Initialize memory','Start scheduler','Mount virtual files','Start system services','Prepare desktop'];
  let i=0;
  $('#boot-progress').value=0;
  $('#boot-stage').textContent=stages[0];
  $('#skip-boot').focus({preventScroll:true});
  if(reduced.matches){
    $('#boot-progress').value=6;
    $('#boot-stage').textContent='Desktop ready';
    state.boot=setTimeout(finishBoot,1200);
    return;
  }
  state.boot=setInterval(()=>{
    i++;
    $('#boot-progress').value=i;
    $('#boot-stage').textContent=stages[Math.min(i,5)];
    if(i===6)finishBoot();
  },480);
}
function finishBoot(){
  if(power!=='booting')return;
  clearInterval(state.boot);
  state.boot=null;
  setPower('running');
  if(startSession){
    setSpace(0);
    open('files',false);
  }
  message('Desktop ready · '+M.workspaces[state.space]);
  notify('Simulated boot completed');
  $('#open-settings').focus({preventScroll:true});
}
function askPower(action){
  if(power!=='running'||confirmPower.open)return;
  stopTour();
  dismiss(false);
  pending=action;
  const names={reboot:'Reboot',shutdown:'Shut Down',reset:'Reset'};
  $('#confirm-title').textContent=names[action]+' the simulator?';
  $('#power-accept').textContent=names[action];
  $('#confirm-note').textContent='All open windows will close and unsaved edits will be lost. Saved virtual files and installed apps stay available. '+(action==='reset'?'Theme, wallpaper and clock will return to defaults.':'Your appearance settings will be kept.');
  confirmPower.showModal();
}
$('#power-cancel').onclick=()=>confirmPower.close();
$('#power-accept').onclick=()=>{
  confirmPower.close();
  closeSession();
  if(pending==='shutdown'){
    setPower('off');
    powerButton.focus({preventScroll:true});
  }else if(pending==='reboot'){
    boot(true);
  }else{
    state.theme=desktop.dataset.theme='dark';
    state.wallpaper=desktop.dataset.wallpaper='fold';
    clock24=false;
    clock();
    saveAppearance();
    open('files',false);
    message('Desktop reset · saved virtual files retained');
  }
};
powerButton.onclick=()=>{
  if(power==='sleep'){
    setPower('running');
    message('Welcome back · '+M.workspaces[state.space]);
    $('#sleep-desktop').focus({preventScroll:true});
  }else if(power==='off')boot(true);
};
$('#sleep-desktop').onclick=()=>{
  stopTour();
  dismiss(false);
  setPower('sleep');
  powerButton.focus({preventScroll:true});
};
$('#open-settings').onclick=()=>{stopTour();open('settings')};
for (const action of ['reboot','shutdown','reset']) $('#'+action+'-desktop').onclick=()=>askPower(action);
$('#boot-toggle').onclick=()=>boot(false);
$('#skip-boot').onclick=finishBoot;
$('#tour-toggle').addEventListener('click',()=>{if(state.tour){stopTour();return}if(reduced.matches){setSpace(1);open('monitor',false);message('Reduced motion: demo opened Pulse in Build workspace');return}let step=0;const actions=[()=>{setSpace(0);open('files',false)},()=>open('editor',false),()=>{setSpace(1);open('monitor',false);open('processes',false)},()=>{setSpace(2);open('packages',false)},()=>{setSpace(0);const w=open('files',false);w.rect={...w.rect,x:20,y:15};place(w)}];$('#tour-toggle').setAttribute('aria-pressed','true');$('#tour-toggle').textContent='Ⅱ Stop demo';actions[step++]();state.tour=setInterval(()=>{if(visible&&!document.hidden)actions[step++%actions.length]()},2700)});
reduced.addEventListener('change',e=>{if(e.matches){stopTour();if(state.boot)finishBoot();setFlow(false)}});
function component(id){const c=M.components[id];if(!c)return;$$('[data-component]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.component===id)));$('#component-title').textContent=c[0];$('#component-description').textContent=c[1];$('#component-responsibilities').replaceChildren(...c[2].map(v=>el('li','',v)));$('#component-validation').textContent=c[3];const g=$('#component-graphic');g.dataset.component=id;g.replaceChildren(...c[4].map((v,i)=>group('mini-node',el('span','mini-dot',String(i+1).padStart(2,'0')),el('span','',v))))}
$$('[data-component]').forEach(b=>b.addEventListener('click',()=>component(b.dataset.component)));
function setFlow(on){$('.arch-shell').classList.toggle('flow-paused',!on);const b=$('#flow-toggle');b.setAttribute('aria-pressed',String(on));b.textContent=on?'Ⅱ Pause flow':'▶ Play flow'}
$('#flow-toggle').addEventListener('click',()=>setFlow($('#flow-toggle').getAttribute('aria-pressed')!=='true'));new IntersectionObserver(entries=>$('.arch-shell').classList.toggle('flow-offscreen',!entries[0].isIntersecting)).observe($('.arch-shell'));
setFlow(!reduced.matches);component('kernel');restoreAppearance();setPower('off');
})();

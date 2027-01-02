(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const panel = get('siteMenu');
  const trigger = get('menuBtn');
  const filter = get('menuFilter');
  const list = get('menuGroups');
  const home = !!get('portal');
  const repo = 'https://github.com/narsimhavenky05/snarOS_operating_system';
  const groups = [
    ['Explore snarOS', [
      ['Overview', '#home'], ['Current progress', '#progress'],
      ['Roadmap', '#roadmap'], ['Kernel architecture', '#architecture'],
      ['Development journal', '#devlog'], ['About snarOS', '#about']
    ]],
    ['Interactive demos', [
      ['Desktop simulator', 'future-desktop.html'], ['Shell examples', '#shell-demo'],
      ['Pipeline walkthrough', '#pipeline'], ['Kernel lab', '#lab'],
      ['Memory explorer', '#memory-lab'], ['Glossary', '#terms'],
      ['Future architecture', 'future-desktop.html#system-architecture']
    ]],
    ['Engineering handbook', [
      ['All chapters', '#handbook'], ['Start learning', '#current-overview'],
      ['Build and boot in QEMU', '#current-build'], ['Regression tests', '#current-verification'],
      ['Latest milestone', '#implementation-phase-100'], ['Future work', '#current-next'],
      ['Learning archive', '#legacy-overview']
    ]],
    ['Jump to a phase', [
      ['01 · BIOS boot sector', '#implementation-phase-1'],
      ['18 · x86-64 and UEFI', '#implementation-phase-18'],
      ['31 · User programs', '#implementation-phase-31'],
      ['45 · Persistent storage', '#implementation-phase-45'],
      ['62 · File streams', '#implementation-phase-62'],
      ['71 · Shell scripting', '#implementation-phase-71'],
      ['81 · Text pipelines', '#implementation-phase-81'],
      ['91 · Process communication', '#implementation-phase-91']
    ]],
    ['Code and community', [
      ['Kernel source', repo], ['Website source', 'https://github.com/narsimhavenky05/snarOS'],
      ['Build history', repo+'/actions'], ['Kernel issues', repo+'/issues'],
      ['Pull requests', repo+'/pulls'], ['Website feedback', 'https://github.com/narsimhavenky05/snarOS/issues'],
      ['Support snarOS', 'donate.html'], ['Donation FAQ', 'donate.html#faq-title']
    ]]
  ];
  const make = (tag, label) => {
    const el = document.createElement(tag);
    el.textContent = label;
    return el;
  };
  for (const [title, entries] of groups) {
    const group = document.createElement('div');
    group.append(make('h3', title));
    for (const [label,target] of entries) {
      const a = make('a',label);
      a.href = target.startsWith('#') && !home ? 'index.html'+target : target;
      if (target.startsWith('https://')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      group.append(a);
    }
    list.append(group);
  }
  function update(){
    const words = filter.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const group of list.children) {
      let visible = 0;
      for (const link of group.querySelectorAll('a')) {
        const title = (group.firstChild.textContent+' '+link.textContent+' '+link.hash).toLowerCase();
        link.hidden = !words.every(word=>title.includes(word));
        if (!link.hidden) visible++;
      }
      group.hidden = !visible;
      count += visible;
    }
    get('menuCount').textContent = count ? count+(count===1?' link':' links') : 'No links found. Try “kernel” or “build”.';
    list.scrollTop = 0;
  }
  trigger.addEventListener('click',()=>{
    filter.value = '';
    update();
    trigger.setAttribute('aria-expanded','true');
    panel.showModal();
    if (matchMedia('(pointer:fine)').matches) filter.focus();
  });
  filter.addEventListener('input',update);
  filter.addEventListener('keydown',event=>{
    if(event.isComposing) return;
    const first=list.querySelector('a:not([hidden])');
    if(event.key==='Enter') first?.click();
    if(event.key==='ArrowDown'){event.preventDefault();first?.focus()}
  });
  panel.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
  get('menuClose').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{
    if(e.target===panel){
      const r=panel.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)panel.close();
    }
    const link=e.target.closest('a');
    if(!link)return;
    panel.close();
    if(home && link.hash.startsWith('#implementation-phase-') && get('find').value){
      get('find').value='';
      get('find').dispatchEvent(new Event('input'));
    }
    if(link.href===location.href) {
      if(link.hash)get(link.hash.slice(1))?.scrollIntoView({block:'start'});
      else window.scrollTo(0,0);
    }
  });
  window.addEventListener('hashchange',()=>{if(panel.open)panel.close()});
})();

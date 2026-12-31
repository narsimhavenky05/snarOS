(()=>{
const $=id=>document.getElementById(id),nav=document.querySelector('#handbook nav'),links=[...nav.querySelectorAll('a')],sections=[...document.querySelectorAll('#handbook section')];
function menu(on){if(on){$('mobileNav').hidden=true;$('menuBtn').setAttribute('aria-expanded','false')}nav.classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on);if(on)$('find').focus()}
$('menu').onclick=()=>menu(!nav.classList.contains('open'));links.forEach(a=>a.onclick=()=>menu(false));
document.onkeydown=e=>{if(e.key==='Escape'){menu(false);$('mobileNav').hidden=true;$('menuBtn').setAttribute('aria-expanded','false')}};
const archive=$('legacyNav');const sectionFor=a=>$(a.hash.slice(1));const corpus=links.map(a=>((sectionFor(a)?.textContent||'')+' '+a.textContent+' '+a.hash.replaceAll('-',' ')).toLowerCase());
function search(){const q=$('find').value.trim().slice(0,200).toLowerCase();let n=0;links.forEach((a,i)=>{a.hidden=!corpus[i].includes(q);if(!a.hidden)n++});if(q&&[...archive.querySelectorAll('a')].some(a=>!a.hidden))archive.open=true;$('count').textContent=n+' of '+links.length+' chapters'}
$('find').oninput=search;search();
function track(){if($("handbook").hidden)return;let j=0;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<125)j=i});const chosen=sections[j];links.forEach(a=>a.classList.toggle('active',sectionFor(a)===chosen));$('line').style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'}
addEventListener('scroll',track,{passive:true});track()
const hex=n=>'0x'+n.toString(16).toUpperCase()
function labs(){
let n=$('bytes').valueAsNumber,s=Math.ceil(n/512);
$('size').textContent=Number.isInteger(n)&&$('bytes').validity.valid?s+' payload sectors · '+(s+1)*512+' image bytes · '+(512*s-n)+' padding bytes'+(s>54?' · Overlaps loader at 0x7C00':''):'Enter 1 to 100,000,000 whole bytes.'
let r=$('row').valueAsNumber,c=$('col').valueAsNumber,g=$('glyph').value.charCodeAt(0),i=r*80+c;
$('address').textContent=Number.isInteger(r)&&Number.isInteger(c)&&$('row').validity.valid&&$('col').validity.valid&&$('glyph').value.length===1&&g>=32&&g<=126?'Cell '+i+' · '+hex(0xb8000+i*2)+' · word 0x0F'+g.toString(16).toUpperCase():'Use row 0–24, column 0–79 and one printable ASCII character.'
$('letter').textContent='Scan code 0x1E → '+($('shift').checked!==$('caps').checked?'A (0x41)':'a (0x61)')}
$('handbook').addEventListener('input',labs);labs()

$('menuBtn').addEventListener('click',()=>menu(false));
const title=document.title;
document.querySelector('.skip-link').addEventListener('click',e=>{const target=$(e.currentTarget.hash.slice(1));if(target&&!target.closest('[hidden]')){e.preventDefault();target.focus();target.scrollIntoView({block:'start'});}});
function route(){
 const key=location.hash.slice(1),book=$('handbook'),target=$(key);
 const article=$('handbook-content');
 const reading=!!target && (target===book||target===article||sections.includes(target));
 document.querySelector('.skip-link').href=reading?'#handbook-content':'#main';
 if($('phaseDialog').open)$('phaseDialog').close();
 menu(false);
 $('portal').hidden=reading;
 book.hidden=!reading;
 $('bookStyle').media=reading?'all':'not all';
 $('mobileNav').hidden=true;
 $('menuBtn').setAttribute('aria-expanded','false');
 document.querySelectorAll('.desktop-nav a, #mobileNav a').forEach(a=>a.classList.toggle('active',a.hash===(reading?'#handbook':location.hash||'#home')));
 document.title=reading?'snarOS · Engineering handbook — Phase '+window.SNAROS_DATA.projectMeta.latestPhase:title;
 const light=document.documentElement.classList.contains('light');

 $('themeBtn').textContent=light?'☀':'☾';
 const dest=reading?target:target&&$('portal').contains(target)?target:$('home');
 requestAnimationFrame(()=>{
 if(dest===book||dest===$('home'))window.scrollTo({top:0,behavior:'instant'});
 else dest.scrollIntoView({block:'start',behavior:'instant'});
 if(reading){
 track();
 const a=links.find(link=>sectionFor(link)===target);
 if(a&&archive.contains(a))archive.open=true;
 if(a&&!a.hidden)nav.scrollTop=Math.max(0,a.offsetTop-160);
 else nav.scrollTop=0;
 }
 });
}
window.addEventListener('hashchange',route);
route();
})();

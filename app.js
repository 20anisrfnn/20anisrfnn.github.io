/* Isi website ada di content.js. Susunan foto di halaman detail ada di layout.js. */
{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, how=calm?'instant':'smooth';
const arrow='<svg viewBox="0 0 28 12" aria-hidden="true"><path d="M0 6h26M21 1l5 5-5 5"/></svg>';
const ext='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4v16h16v-6M14 3h7v7M21 3 11 13"/></svg>';
const ICON={'ArcGIS':'arcgis','QGIS':'qgis','Google Earth Engine':'gee','Python':'python','Matlab':'matlab','Global Mapper':'globalmapper','MIKE21':'mike','COMCOT':'','Google Colab':'colab','VS Code':'vscode','Ocean Data View':'odv','WRPlot View':'wrplot','SWAN':'swan','Ms Excel':'excel','Canva':'canva','Ms Word':'word','ArcGIS Online':'agol','SEADAS':'seadas'};
const TECH=['ArcGIS','QGIS','Google Earth Engine','Python','Matlab','Global Mapper','MIKE21','COMCOT','Google Colab','VS Code','Ocean Data View','WRPlot View','SWAN','Ms Excel','Canva'];

/* ============ bagian-bagian halaman ============ */
const M={
 page:()=>`<header class="nav"><div class="wrap">
<a class="logo" href="#home" aria-label="Home"><img src="${SVG.logo}" alt=""></a>
<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button>
<nav id="links"><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Project</a><a href="#community">Community</a><a href="#contact">Contact</a></nav>
</div></header>
<main>
<div id="main-view">
<section class="hero" id="home"><div class="wrap">
<h1>Ocean, closer than ever</h1>
<p class="sub">Explore Anis’ journey to dive deeper into the ocean.</p>
<a class="btn" href="#about">Begin the exploration &gt;</a>
<div class="story"><div><h2>Background story</h2><span aria-hidden="true"><i></i><i></i><i></i></span></div><p id="story" class="just"></p></div>
</div><a class="arr down" href="#about" aria-label="Scroll to About"><svg viewBox="0 0 24 24"><path d="M12 3v17M5 13l7 7 7-7"/></svg></a></section>
<section id="about" class="wrap panel"><span class="pill">ABOUT ME</span>
<h2>Building Solutions That Make an Impact</h2>
<div class="me"><div class="ph face"><img src="img/anis.jpg" alt="Anis Salsabila Arifin"></div>
<div><h3 class="n">ANIS SALSABILA ARIFIN</h3>
<p class="just">A passionate marine-environmental analyst who enjoys learning new things, specializing in coastal modeling, spatial analysis, met-ocean data processing, mangrove ecosystem and environmental impact assessment. She’s eager to combine cross-disciplinary expertise with her oceanography background to create impactful solutions. She aspires to build a career in the marine-environmental research and policy sector.</p>
<div class="cvs"><a class="btn" id="cv" href="#about">DOWNLOAD MY ATS CV <svg viewBox="0 0 24 24"><path d="M12 3v12M6 10l6 6 6-6M3 16v5h18v-5"/></svg></a><a class="btn" id="cv2" href="${CV_EUROPASS}" download>DOWNLOAD MY EUROPASS CV <svg viewBox="0 0 24 24"><path d="M12 3v12M6 10l6 6 6-6M3 16v5h18v-5"/></svg></a></div><p id="cv-note" role="status" hidden></p></div>
<div class="side"><div class="interest gl"><h3><img src="${SVG.globe}" alt=""><span>Research Interest</span></h3><p class="just">Combining nature-based approach and numerical modeling to strengthen coastal resilience under extreme events and climate change.</p></div>
<div class="lang"><h3 class="bar">LANGUAGE</h3><ul><li class="gl">Indonesian (Native)</li><li class="gl"><button data-src="img/w-ielts.jpg" data-cap="IELTS certificate">English (IELTS Band 7.5/ CEFR C1) <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4v16h16v-6M14 3h7v7M21 3 11 13"/></svg></button></li></ul></div></div></div>
</section>
<section id="experience" class="wrap panel"><span class="pill">EXPERIENCE</span><h2>A journey of continuous growth</h2><ul id="jobs"></ul></section>
<section class="wrap two"><div class="panel"><h2><span>My <em>Expertise</em></span></h2><ul class="skills"><li class="gl">Numerical Modeling</li><li class="gl">Spatial Analysis</li><li class="gl">Met-Ocean Analysis</li><li class="gl">Marine Survey</li><li class="gl">Research Reporting</li><li class="gl">Project Management</li></ul></div>
<div class="panel"><h2><span><em>Technologies</em> I Used</span></h2><ul id="tech"></ul></div></section>
<section class="wrap ach"><h2>Achievements</h2><div class="panel gl"><ul>
<li>OceanX Young Explorer - OceanX (2025)</li>
<li>Jalapcare Scholarship Awardee - Oceanography Alumni Association (2023 - 2025)</li>
<li>The Dean’s List for 5<sup>th</sup>, 6<sup>th</sup>, and 7<sup>th</sup> semesters - Bandung Institute of Technology (2023 - 2024)</li>
<li>Funding Awardee of Student Creativity Program for Futuristic Ideas - Ministry of Education of Indonesia (2024)</li>
<li>Funding Awardee of Student Creativity Program of Scientific Research - Ministry of Education of Indonesia (2024)</li>
<li>3<sup>rd</sup> Place, Best Paper, and Favorite Exhibition Booth in National Student Scientific Festival – Sebelas Maret University (2024)</li>
<li>2<sup>nd</sup> Place in the Innovative Poster Design Competition – KMDTHV SV Gadjah Mada University (2023)</li></ul></div></section>
<section id="projects" class="wrap panel"><div class="top"><div><span class="pill">PROJECTS</span><h2>Recent Work</h2></div><a class="more" href="#all-projects">VIEW ALL PROJECTS <svg viewBox="0 0 28 12"><path d="M0 6h26M21 1l5 5-5 5"/></svg></a></div>
<div class="slider" role="region" aria-label="Recent projects"><button class="arr" id="prev" aria-label="Previous project"><svg viewBox="0 0 24 24"><path d="M22 12H3M9 5l-7 7 7 7"/></svg></button><div class="track" id="track" tabindex="0"></div><button class="arr" id="next" aria-label="Next project"><svg viewBox="0 0 24 24"><path d="M2 12h19M15 5l7 7-7 7"/></svg></button></div></section>
<section id="community" class="wrap panel"><span class="pill">COMMUNITY</span><h2>Beyond the Desk</h2><div id="acts"></div></section>
</div>
<div id="page-view" class="wrap page" hidden></div>
</main>
<footer id="contact" class="wrap"><div class="panel">
<div><div class="brand"><img src="${SVG.logo}" alt="">Anis.</div><blockquote>“Passion and exploration<br>make me feel alive”</blockquote></div>
<div><h2>Navigation</h2><ul><li><a class="go" href="#home">Home</a></li><li><a class="go" href="#about">About</a></li><li><a class="go" href="#projects">Project</a></li><li><a class="go" href="#community">Community</a></li><li><a class="go" href="#contact">Contact</a></li></ul></div>
<div><h2>Contact</h2><ul><li><span><img src="${SVG.pin}" alt="">Jakarta, Indonesia</span></li>
<li><a class="mail" href="#contact"><img src="${SVG.mail}" alt=""><b style="font-weight:400" id="addr"></b></a></li>
<li><a href="https://www.linkedin.com/in/anisrfnn/" target="_blank" rel="noopener"><img src="${SVG.in}" alt="LinkedIn">Anis Salsabila Arifin</a></li></ul></div>
<div><h2>Let’s make waves together!</h2><p class="txt2">Have a project in mind?<br>I’m always open to discussing new projects and opportunities. Let’s create something amazing together!</p>
<a class="btn mail" id="touch" href="#contact">Get in touch <svg viewBox="0 0 28 12"><path d="M0 6h26M21 1l5 5-5 5"/></svg></a></div>
</div></footer>`,
 tool:n=>{const f=ICON[n];return `<li class="gl"><span class="ic${/^(mike|wrplot|swan|)$/.test(f)?' w':''}">${f?`<img src="${TOOL[f]}" alt="">`:'<small>COMCOT: Cornell Multi-grid Coupled Tsunami</small>'}</span>${esc(n)}</li>`},
 card:(p,clone)=>`<article class="card gl${''}"${clone?' aria-hidden="true"':''}><div class="pic ph"><img src="img/${p.cover}" alt="" draggable="false"></div><div class="t"><h3>${esc(p.title)}</h3><p class="just">${esc(p.desc)}</p><a class="btn view" draggable="false" href="#project-${p.id}"${clone?' tabindex="-1"':''} aria-label="View project: ${esc(p.title)}">VIEW PROJECT ${arrow}</a></div></article>`,
 photo:(f,c,cls,st='',g='')=>`<button class="${cls} ph${f.endsWith('.mp4')?' vid':''}" style="${st}" data-src="img/${f}" data-cap="${esc(c)}" data-g="${g}" aria-label="Enlarge: ${esc(c)}">${f.endsWith('.mp4')?`<video src="img/${f}" poster="img/${f.replace('mp4','jpg')}" preload="none" loop muted playsinline></video>`:`<img src="img/${f}" alt="" loading="lazy">`}</button>`,
 act:(a,i)=>`<li class="act${i%2?' r':''}${a.title==='EDUGATE'?' tall edu':a.title==='POSEIDON'?' tall pos':''}"><div class="row"><div class="ph"><img src="img/${a.cover}" alt=""></div><div><h3><button aria-expanded="false" aria-controls="fold${i}"><i><u>${i+1}</u></i><span>${esc(a.title)}</span></button></h3><p class="just">${esc(a.desc)}</p></div></div>
 <div class="fold" id="fold${i}"><div><div class="sheet"><ul class="p just">${a.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul><h4>Highlight</h4><ul class="hl">${a.highlight.map(h=>`<li>${esc(h)}</li>`).join('')}</ul><h4 class="d">Documentation</h4><div class="docs">${a.docs.map(d=>M.photo(d,a.title,'doc','','act'+i)).join('')}</div></div></div></div></li>`,
 back:h=>`<a class="arr back" href="${h}" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M22 12H3M9 5l-7 7 7 7"/></svg></a>`,
 all:()=>`<section class="panel all" style="margin:0">${M.back('#projects')}<h1 tabindex="-1">ALL PROJECTS</h1><div class="grid">${PROJECTS.map(p=>M.card(p)).join('')}</div></section>`,
 /* galeri: tiap baris sama lebar, tinggi foto dalam satu baris sama */
 gallery(o){const l=LAYOUT[o.id],cap=f=>(o.media.find(m=>m[0]===f)||[f,o.title])[1],pic=(f,w,doc,pos)=>M.photo(f,cap(f),'tile'+(doc?' doc2':''),`--g:${w.toFixed(3)};--pos:${pos||'50% 50%'}`,'m');
  if(l==='poster'){const m=o.media.map(x=>x[0]),t=o.texts[0];return `<div class="gal pos">${pic(m[0],.375,1)}<div class="gcol"><div class="grow">${pic(m[1],1,0,'50% 45%')}${pic(m[2],1,0)}</div>${pic(m[3],1.525,1)}<a class="ext" href="${esc(t[2])}" target="_blank" rel="noopener">${esc(t[0])} ${ext}</a></div></div>`}
  return `<div class="gal">${l.map(r=>{if(typeof r==='string')return `<p class="gcap">${esc(r)}</p>`;const it=r.slice(1),sum=it.reduce((s,x)=>s+x[1],0),R=r[0]||sum,free=it.filter(x=>!x[1]).length;
   return `<div class="grow" style="--r:${R.toFixed(3)}">${it.map(x=>pic(x[0],x[1]||(R-sum)/free,x[1],x[2])).join('')}</div>`}).join('')}</div>`},
 /* halaman Project: posisi & potongan foto sama dengan Canva */
 board(o){const l=LAYOUT[o.id],R=l.media.map(m=>[m[0][0],m[0][1],m[0][0]+m[0][2],m[0][1]+m[0][3]]),X=(o.texts||[]).map(t=>t[1]),all=[...R,...X],x0=Math.min(...all.map(r=>r[0])),y0=Math.min(...all.map(r=>r[1])),W=Math.max(...all.map(r=>r[2]))-x0,H=Math.max(...all.map(r=>r[3]))-y0;
  const at=(r,g)=>`left:${(r[0]-x0+g)/W*100}%;top:${(r[1]-y0+g)/H*100}%;width:${(r[2]-r[0]-2*g)/W*100}%;height:${(r[3]-r[1]-2*g)/H*100}%`;
  const items=[...o.media.map(([f,c],i)=>{const r=R[i],m=l.media[i][1];return [r,M.photo(f,c,`shot fit${(r[2]-r[0])/W>.6||(r[2]-r[0])/(r[3]-r[1])>1.75?' wide':''}`,at(r,1)+`;--cl:${m[0]}%;--ct:${m[1]}%;--cw:${m[2]}%;--ch:${m[3]}%`,'m').replace('<img ','<img class="crop" ').replace('<video ','<video class="crop" ')]}),
   ...(o.texts||[]).map(([t,r,u])=>[r,u?`<a class="txt ext" style="${at(r,0)}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ${ext}</a>`:`<p class="txt" style="${at(r,0)}">${esc(t)}</p>`])];
  return {W,html:`<div class="media" style="aspect-ratio:${W}/${H}">${(o.texts?items.sort((a,b)=>Math.abs(a[0][0]-b[0][0])>60?a[0][0]-b[0][0]:a[0][1]-b[0][1]):items).map(i=>i[1]).join('')}</div>`}},
 detail(o,list,proj){const b=proj&&M.board(o),head=`<div class="head"><h1 tabindex="-1">${proj?'PROJECT '+(list.indexOf(o)+1):esc(o.title)}</h1><hr><p>${esc(o.org)}</p></div>`,icons=ICON[o.tools[0]]!==undefined;
  return `<article class="panel${proj?' cnv':''}">${M.back(proj?'#all-projects':'#experience')}${proj?'':`<div class="top-head">${head}</div>`}<div class="detail"${proj?` style="--cols:minmax(0,${1330-b.W}fr) minmax(0,${b.W}fr)"`:''}><div>${proj?head:''}
  ${o.duration?`<p class="dur">&gt; Duration: ${esc(o.duration)}</p>`:''}${o.lead?`<p class="lead-t just">${esc(o.lead)}</p>`:''}
  <ul class="pts gl${o.outline?' dash':''}">${o.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
  ${o.courses?`<div class="sec side"><h2>Courses</h2><ul class="courses">${o.courses.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:''}
  <div class="sec"><h2>Skills I Gained</h2><ul class="chips${proj&&!o.outline&&o.skills.length>3?' four':' one'}${o.outline?' out':''}${o.skills.length>4?' sm':''}">${o.skills.map(s=>`<li class="gl">${esc(s)}</li>`).join('')}</ul></div>
  ${icons?`<div class="sec"><h2>Tools I Used</h2><ul class="tools${o.tools.length>6?' many':''}">${o.tools.map(M.tool).join('')}</ul></div>`:`<div class="sec side"><h2>Tools I Used</h2><ul class="dots${o.tools.length<4?' c1':''}">${o.tools.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`}
  </div><div>${o.award?`<p class="award"><img src="${SVG.medal}" alt="">${esc(o.award)}</p>`:''}${proj?b.html:M.gallery(o)}</div></div></article>`}
};

/* ============ rangkai halaman ============ */
let V=null,dl=null;
const play=v=>{v.muted=true;v.onplaying=()=>v.parentNode.classList.add('on');v.onpause=()=>v.parentNode.classList.remove('on');v.play().catch(()=>addEventListener('pointerdown',()=>v.isConnected&&v.play().catch(()=>{}),{once:true}))};
const box=$('box'),bi=box.querySelector('img'),bv=box.querySelector('video'),bc=box.querySelector('p');let set=[],at=0;
let slider=null;
const build=()=>{V=M;slider?.();$('app').innerHTML=V.page();
 if(V===M){$('story').textContent=STORY;$('tech').innerHTML=TECH.map(M.tool).join('');$('addr').textContent=EMAIL;
  $('jobs').innerHTML=EXPERIENCE.map(e=>`<li>${esc(e.years)}<a class="job gl" href="#experience-${e.id}"><b>${esc(e.title)}</b><em>${esc(e.org)}</em></a></li>`).join('');
  $('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'))}
 const acts=ACTIVITIES.map(V.act);$('acts').innerHTML=`<ul>${acts.slice(0,3).join('')}</ul><ul>${acts.slice(3).join('')}</ul>`;
 $('acts').addEventListener('click',e=>{const r=e.target.closest('.row');if(!r||String(getSelection()))return;const li=r.parentNode,o=li.classList.toggle('open');r.querySelector('h3 button').setAttribute('aria-expanded',o);});
 document.querySelectorAll('.mail').forEach(a=>a.href='mailto:'+EMAIL+(a.id==='touch'?'?subject='+encodeURIComponent('Project inquiry'):''));
 $('cv').href=CV_URL;$('cv').download=CV_URL.split('/').pop();
 // Europass: diunduh kalau filenya ada, kalau belum ada muncul keterangan (bukan halaman 404)
 $('cv2').onclick=async e=>{e.preventDefault();const n=$('cv-note');n.hidden=true;let ok=false;try{ok=(await fetch(CV_EUROPASS,{method:'HEAD',cache:'no-store'})).ok}catch{}
  if(ok){const a=document.createElement('a');a.href=CV_EUROPASS;a.download=CV_EUROPASS.split('/').pop();document.body.append(a);a.click();a.remove()}else{n.textContent='Europass CV will be available soon.';n.hidden=false}};
 $('cv').onclick=async e=>{if(!window.claude?.use)return;e.preventDefault();const note=t=>{$('cv-note').hidden=false;$('cv-note').textContent=t};
  if(!dl){note('Downloads are not available in this preview.');return}
  try{const r=await fetch(CV_URL);if(!r.ok)throw 0;await dl.save({filename:$('cv').download,data:await r.blob()})}catch{note('The CV was not downloaded. Please try again.')}};
 slider=slide();go(true)};
window.claude?.use?.('downloads').then(d=>dl=d).catch(()=>{});
document.addEventListener('load',e=>{const i=e.target,b=i.closest?.('.doc');if(b)b.style.setProperty('--r',Math.min(1.45,i.naturalWidth/i.naturalHeight))},true);

/* slider berputar tanpa ujung: isi yang sama dirender tiga kali */
let moved=0;
const slide=()=>{const tr=$('track'),N=PROJECTS.length,ab=new AbortController(),sg={signal:ab.signal};tr.innerHTML=[1,0,1].map(c=>PROJECTS.map(p=>V.card(p,c)).join('')).join('');
 const step=()=>tr.children[1].getBoundingClientRect().left-tr.children[0].getBoundingClientRect().left||1;
 const jump=x=>{tr.classList.add('free');tr.scrollTo({left:x,behavior:'instant'});void tr.offsetWidth;tr.classList.remove('free')};
 const center=()=>{const s=step()*N;if(s<=N||tr.classList.contains('drag'))return;const x=tr.scrollLeft;if(x<s-4)jump(x+s);else if(x>=2*s-4)jump(x-s)};
 const move=n=>{center();tr.scrollTo({left:(Math.round(tr.scrollLeft/step())+n)*step(),behavior:how})};
 $('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
 let tm;tr.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(center,160)},{passive:true});
 let w=0;const ro=new ResizeObserver(()=>{if(tr.clientWidth&&tr.clientWidth!==w){w=tr.clientWidth;jump(step()*N)}});ro.observe(tr);
 tr.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();move(d)}});
 let x0=null,s0=0;
 addEventListener('pointerdown',()=>{moved=0},{capture:true,...sg});
 tr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){center();x0=e.clientX;s0=tr.scrollLeft}});
 addEventListener('pointermove',e=>{if(x0===null)return;moved=e.clientX-x0;if(Math.abs(moved)>5){tr.classList.add('drag','free');tr.scrollLeft=s0-moved}},sg);
 const drop=()=>{if(x0===null)return;x0=null;if(!tr.classList.contains('drag'))return;
  const k=(s0-moved)/step(),n=moved<0?Math.ceil(k-.15):Math.floor(k+.15);tr.scrollTo({left:n*step(),behavior:how});setTimeout(()=>{tr.classList.remove('drag','free');center()},calm?0:480)};
 addEventListener('pointerup',drop,sg);addEventListener('pointercancel',drop,sg);
 return ()=>{ab.abort();ro.disconnect();clearTimeout(tm)}};
addEventListener('click',e=>{const c=e.target.closest('.card');if(c&&!e.target.closest('a')&&Math.abs(moved)<6&&!String(getSelection()))location.hash=c.querySelector('a').hash});

/* pindah halaman */
const go=first=>{const h=location.hash.slice(1),m=h.match(/^(project|experience)-(.+)$/);let html='',t='';
 if(h==='all-projects'){html=V.all();t='All Projects'}
 else if(m){const list=m[1]==='project'?PROJECTS:EXPERIENCE,o=list.find(p=>p.id===m[2]);if(o){html=V.detail(o,list,m[1]==='project');t=o.title}}
 if(V===M){$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}if(box.open)box.close();
 if(h==='contact'&&!first&&$('main-view').hidden&&V===M){$('contact').scrollIntoView();return}
 const was=$('main-view').hidden;$('main-view').hidden=!!html;$('page-view').hidden=!html;$('page-view').innerHTML=html;document.querySelectorAll('#page-view video').forEach(play);
 document.title=(t?t+' | ':'')+'Anis Salsabila Arifin';
 if(html){scrollTo({top:0,behavior:'instant'});const v=$('page-view');v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');if(!first)v.querySelector('h1').focus({preventScroll:true})}
 else if(was||first){const s=h&&$(h);if(s)s.scrollIntoView({behavior:'instant'});else if(was)scrollTo({top:0,behavior:'instant'})}};
addEventListener('hashchange',()=>go(false));

/* foto bergerak mengikuti kursor */
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const f=e.target.closest?.('.ph');if(!f)return;const b=f.getBoundingClientRect(),k=9;f.style.setProperty('--mx',(.5-(e.clientX-b.left)/b.width)*k+'%');f.style.setProperty('--my',(.5-(e.clientY-b.top)/b.height)*k+'%')},{passive:true});

/* klik foto: diperbesar, keterangan di bawah, panah kiri/kanan */
const show=n=>{at=(n+set.length)%set.length;const b=set[at],v=b.dataset.src.endsWith('.mp4');bi.hidden=v;bv.hidden=!v;bv.pause();
 if(v){b.querySelector('video')?.pause();bv.src=b.dataset.src;bv.muted=!b.dataset.src.includes('w-ox');bv.play().catch(()=>{bv.muted=true;bv.play().catch(()=>{})})}else{bi.style.width='';bi.onload=()=>{const c=getComputedStyle(box),w=box.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),h=innerHeight-140;bi.style.width=bi.naturalWidth*Math.min(1.25,w/bi.naturalWidth,h/bi.naturalHeight)+'px'};bi.src=b.dataset.src;bi.alt=b.dataset.cap}
 bc.innerHTML=esc(b.dataset.cap)+(set.length>1?`<span>${at+1} / ${set.length}</span>`:'');$('bp').hidden=$('bn').hidden=set.length<2};
document.addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(!b)return;set=b.dataset.g?[...document.querySelectorAll(`[data-g="${b.dataset.g}"]`)]:[b];show(set.indexOf(b));box.showModal()});
$('bp').onclick=()=>show(at-1);$('bn').onclick=()=>show(at+1);$('bx').onclick=()=>box.close();
box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{bv.pause();const v=set[at]?.querySelector('video');if(v&&!v.closest('.doc'))play(v)});
box.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&set.length>1){e.preventDefault();show(at+d)}});

build();
}

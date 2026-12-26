const translations={
de:{projects:'Projekte',about:'Über mich',contact:'Kontakt',status:'In Ausbildung · 1. Lehrjahr',role:'Informatiker EFZ · Applikationsentwicklung',lead:'Ich entwickle gerne digitale Oberflächen und lerne neue Technologien kennen. Besonders interessieren mich Web, Mobile und Games.',explore:'Projekte entdecken',education:'Ausbildung',company:'Lehrbetrieb',focus:'Interessen',selected:'Öffentliche Repositories',projectIntro:'Meine öffentlichen GitHub-Repositories werden hier angezeigt.',retry:'Erneut laden',bio:'Ich bin in der Türkei geboren, habe eine kurze Zeit in Thailand gelebt und bin danach in die Schweiz gekommen. Hier habe ich meine Ausbildung zum Informatiker mit Schwerpunkt Applikationsentwicklung bei der Netstal Maschinen AG begonnen. Momentan bin ich im ersten Lehrjahr.',skills:'Kenntnisse',basics:'Grundkenntnisse in diesen Technologien. Ich baue meine Fähigkeiten Schritt für Schritt aus.',tools:'Werkzeuge',learning:'Aktuell lerne ich Java.',contactText:'Für Fragen oder einen Austausch kannst du mich hier erreichen.',top:'Nach oben ↑',loading:'GitHub-Projekte werden geladen …',empty:'Es wurden keine öffentlichen eigenen Repositories gefunden.',error:'GitHub konnte gerade nicht geladen werden. Du kannst die Projekte direkt auf meinem GitHub-Profil ansehen.',view:'Repository ansehen ↗',noDesc:'Öffentliches GitHub-Repository.'},
en:{projects:'Projects',about:'About me',contact:'Contact',status:'Apprentice · First year',role:'IT Apprentice · Application Development',lead:'I enjoy building digital interfaces and exploring new technologies. Web, mobile and game development particularly interest me.',explore:'Explore projects',education:'Education',company:'Employer',focus:'Interests',selected:'Public repositories',projectIntro:'My public GitHub repositories appear here.',retry:'Try again',bio:'I was born in Turkey, lived in Thailand for a short time and then moved to Switzerland. Here I started my apprenticeship in application development at Netstal Maschinen AG. I am currently in my first year.',skills:'Skills',basics:'Foundational knowledge of these technologies. I am developing my skills step by step.',tools:'Tools',learning:'Currently learning Java.',contactText:'You can reach me here for questions or a conversation.',top:'Back to top ↑',loading:'Loading GitHub projects …',empty:'No public original repositories were found.',error:'GitHub could not be loaded right now. You can view the projects directly on my GitHub profile.',view:'View repository ↗',noDesc:'Public GitHub repository.'},
tr:{projects:'Projeler',about:'Hakkımda',contact:'İletişim',status:'Çıraklık · 1. yıl',role:'Bilişim uzmanı · Uygulama geliştirme eğitimi',lead:'Dijital arayüzler geliştirmeyi ve yeni teknolojiler öğrenmeyi seviyorum. Web, mobil ve oyun geliştirme özellikle ilgimi çekiyor.',explore:'Projeleri keşfet',education:'Eğitim',company:'İş yeri',focus:'İlgi alanları',selected:'Herkese açık depolar',projectIntro:'Herkese açık GitHub depolarım burada gösterilir.',retry:'Tekrar yükle',bio:'Türkiye’de doğdum, kısa bir süre Tayland’da yaşadım ve ardından İsviçre’ye geldim. Burada Netstal Maschinen AG bünyesinde uygulama geliştirme eğitimime başladım. Şu anda ilk yılımdayım.',skills:'Beceriler',basics:'Bu teknolojilerde temel bilgilerim var. Becerilerimi adım adım geliştiriyorum.',tools:'Araçlar',learning:'Şu anda Java öğreniyorum.',contactText:'Soruların veya görüşmek istediğin bir konu varsa bana ulaşabilirsin.',top:'Başa dön ↑',loading:'GitHub projeleri yükleniyor …',empty:'Herkese açık, bana ait özgün depo bulunamadı.',error:'GitHub şu anda yüklenemedi. Projeleri doğrudan GitHub profilimde görebilirsin.',view:'Depoyu görüntüle ↗',noDesc:'Herkese açık GitHub deposu.'}
};
let lang='de',state='loading',repos=[];
try{const saved=localStorage.getItem('portfolio-language');if(translations[saved])lang=saved}catch{}
const grid=document.querySelector('#projectGrid'),retry=document.querySelector('#retry');
const canTilt=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
grid.addEventListener('pointermove',e=>{
  if(!canTilt.matches)return;
  const card=e.target.closest('.project');if(!card)return;
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.setProperty('--rx',(-y*12).toFixed(2)+'deg');
  card.style.setProperty('--ry',(x*12).toFixed(2)+'deg');
  card.classList.add('tilting');
});
grid.addEventListener('pointerout',e=>{
  const card=e.target.closest('.project');
  if(card&&!card.contains(e.relatedTarget)){card.classList.remove('tilting');card.style.removeProperty('--rx');card.style.removeProperty('--ry')}
});
function translate(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=translations[lang][el.dataset.i]);
  document.querySelectorAll('[data-lang]').forEach(el=>{const active=el.dataset.lang===lang;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
  renderProjects();
}
document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>{lang=el.dataset.lang;try{localStorage.setItem('portfolio-language',lang)}catch{}translate()});
function renderProjects(){
  const t=translations[lang];grid.replaceChildren();retry.hidden=state!=='error';
  if(state!=='ready'||!repos.length){const box=document.createElement('div');box.className='empty';box.textContent=t[state==='loading'?'loading':state==='error'?'error':'empty'];grid.append(box);return}
  repos.forEach(r=>{
    const card=document.createElement('article');card.className='project';
    const art=document.createElement('div');art.className='project-art';art.setAttribute('aria-hidden','true');
    const body=document.createElement('div');body.className='project-body';
    const title=document.createElement('h3');title.textContent=r.name;
    const desc=document.createElement('p');desc.textContent=r.description||t.noDesc;
    const meta=document.createElement('div');meta.className='project-meta';
    const type=document.createElement('i');type.textContent=r.language||'GitHub';
    const link=document.createElement('a');link.href='https://github.com/samesa20/'+encodeURIComponent(r.name);link.target='_blank';link.rel='noopener noreferrer';link.textContent=t.view;
    meta.append(type,link);body.append(title,desc,meta);card.append(art,body);grid.append(card);
  });
}
async function loadProjects(){
  state='loading';renderProjects();
  try{
    const response=await fetch('https://api.github.com/users/samesa20/repos?sort=updated&per_page=100',{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error('GitHub unavailable');
    const data=await response.json();
    if(!Array.isArray(data))throw Error('Invalid response');
    repos=data.filter(r=>!r.fork&&!r.archived&&r.name!=='samesa20').slice(0,9);state='ready';
  }catch{state='error'}
  renderProjects();
}
retry.onclick=loadProjects;
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
document.querySelector('#year').textContent=new Date().getFullYear();
window.addEventListener('scroll',()=>{const d=document.documentElement;document.querySelector('#progress').style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%'},{passive:true});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
const canvas=document.querySelector('#sphere'),ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let size=0,angle=0,mouseX=0,mouseY=0;
function resize(){const rect=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);size=rect.width;canvas.width=size*d;canvas.height=rect.height*d;ctx.setTransform(d,0,0,d,0,0);draw()}
canvas.parentElement.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width-.5;mouseY=(e.clientY-r.top)/r.height-.5;if(reduced.matches)draw()});
canvas.parentElement.addEventListener('pointerleave',()=>{mouseX=mouseY=0});
function draw(){
  if(!size||!ctx)return;
  const c=size/2,R=size*.31;
  ctx.clearRect(0,0,size,size);ctx.save();ctx.translate(c,c);
  const glow=ctx.createRadialGradient(0,0,R*.15,0,0,R*1.5);glow.addColorStop(0,'#1d64be55');glow.addColorStop(.65,'#267aff22');glow.addColorStop(1,'#267aff00');ctx.fillStyle=glow;ctx.fillRect(-c,-c,size,size);
  ctx.strokeStyle='#4b9cff28';ctx.lineWidth=1;
  for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(0,0,R*(1.12+i*.13),0,Math.PI*2);ctx.stroke()}
  const rot=angle*.3+mouseX*.8,tilt=.42+mouseY*.6;
  function project(x,y,z){const a=x*Math.cos(rot)-z*Math.sin(rot),b=x*Math.sin(rot)+z*Math.cos(rot);const v=y*Math.cos(tilt)-b*Math.sin(tilt),depth=y*Math.sin(tilt)+b*Math.cos(tilt),s=3*R/(3*R-depth*.28);return [a*s,v*s]}
  const sphereLight=ctx.createRadialGradient(-R*.45,-R*.55,R*.03,0,0,R*1.15);
  sphereLight.addColorStop(0,'#75c9ff44');sphereLight.addColorStop(.42,'#247cdd22');sphereLight.addColorStop(.8,'#143c851c');sphereLight.addColorStop(1,'#080e1b00');
  ctx.fillStyle=sphereLight;ctx.beginPath();ctx.arc(0,0,R*1.1,0,Math.PI*2);ctx.fill();
  const gradient=ctx.createLinearGradient(-R,-R,R,R);gradient.addColorStop(0,'#b5eaff');gradient.addColorStop(.35,'#58b7ff');gradient.addColorStop(.7,'#347eff');gradient.addColorStop(1,'#768fff');ctx.strokeStyle=gradient;
  for(let j=0;j<42;j++){const v=(j/41-.5)*Math.PI;ctx.beginPath();for(let k=0;k<=140;k++){const u=k/140*2*Math.PI,w=1+.055*Math.sin(5*u+3*v+angle)*Math.cos(v);const [x,y]=project(R*Math.cos(v)*Math.cos(u)*w,R*Math.sin(v)*w,R*Math.cos(v)*Math.sin(u)*w);if(!k)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.globalAlpha=.48+j/95;ctx.lineWidth=.85;ctx.stroke()}
  ctx.globalAlpha=1;ctx.save();ctx.rotate(-.4);
  for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(0,0,R*(1.42+i*.06),R*(.42+i*.035),0,0,Math.PI*2);ctx.strokeStyle=i?'#62b9ff55':'#91d9ffab';ctx.stroke()}
  ctx.restore();
  // Dönen enlem ve boylam çizgileri kürenin hacmini belirginleştirir.
  ctx.strokeStyle='#8cd5ff55';ctx.lineWidth=.75;
  for(let j=0;j<24;j++){
    const u=j*Math.PI*2/24;ctx.beginPath();
    for(let k=0;k<=80;k++){
      const v=(k/80-.5)*Math.PI,w=1+.055*Math.sin(5*u+3*v+angle)*Math.cos(v);
      const [x,y]=project(R*Math.cos(v)*Math.cos(u)*w,R*Math.sin(v)*w,R*Math.cos(v)*Math.sin(u)*w);
      if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }ctx.stroke();
  }
  for(let i=0;i<28;i++){const a=i*2.399+angle*.09,rad=R*(1.17+(i%5)*.06);ctx.fillStyle=i%3?'#69baff99':'#c2ecff';ctx.beginPath();ctx.arc(Math.cos(a)*rad,Math.sin(a)*rad,i%4===0?1.7:1,0,7);ctx.fill()}
  // Yörüngedeki küçük 3D küpler perspektifle döner.
  function cube(cx,cy,s,phase){
    const vertices=[];
    for(const z of [-1,1])for(const y of [-1,1])for(const x of [-1,1]){
      const a=x*Math.cos(phase)-z*Math.sin(phase),b=x*Math.sin(phase)+z*Math.cos(phase);
      const v=y*Math.cos(.55)-b*Math.sin(.55),d=y*Math.sin(.55)+b*Math.cos(.55);
      vertices.push([cx+a*s*(1+d*.1),cy+v*s*(1+d*.1),d]);
    }
    const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
    faces.sort((a,b)=>a.reduce((n,i)=>n+vertices[i][2],0)-b.reduce((n,i)=>n+vertices[i][2],0));
    faces.forEach((face,j)=>{
      ctx.beginPath();face.forEach((i,k)=>{const [x,y]=vertices[i];if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();
      ctx.fillStyle=['#10294c','#153962','#1d4d85','#2868ab','#4095db','#83d3ff'][j];ctx.fill();
      ctx.strokeStyle='#a6e2ffb0';ctx.lineWidth=.8;ctx.stroke();
    });
  }
  for(let i=0;i<3;i++){
    const a=angle*.55+i*Math.PI*2/3,depth=Math.sin(a);
    const x=Math.cos(a)*R*1.52,y=Math.sin(a)*R*.76;
    const s=R*(.035+.013*(depth+1));
    ctx.save();ctx.shadowColor='#3e9fff';ctx.shadowBlur=12;cube(x,y,s,angle*1.2+i);ctx.restore();
  }
  ctx.restore();
}
function frame(){if(!reduced.matches&&!document.hidden){angle+=.008;draw()}requestAnimationFrame(frame)}
if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas.parentElement);
window.addEventListener('resize',resize);resize();requestAnimationFrame(frame);
translate();loadProjects();

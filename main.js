const U='AliKDadi', GH='https://github.com/'+U+'/';
const FEATURED=[
 {t:'Climate Change Forecasting',m:'Final-year project · Machine learning',d:'A machine learning model that forecasts climate trends from historical data, using preprocessing, feature engineering and predictive modelling.',p:['dataset <b>→</b> cleaned','features <b>→</b> engineered','model <b>→</b> forecast'],r:'Machine-Learning'},
 {t:'Kwale Helpdesk System',m:'Python · Updated this month',d:'A helpdesk system in Python for logging and tracking support requests.',p:['ticket <b>#001</b> opened','status <b>→</b> in progress','status <b>→</b> resolved'],r:'kwale_helpdesk_system'},
 {t:'GameQuest',m:'HTML · Web game',d:'A browser game built with front-end web technologies.',p:['level <b>1</b> of 5','score <b>→</b> 0','press start'],r:'gamequest'},
 {t:'Mobile App',m:'Kotlin · Android',d:'An Android mobile app project written in Kotlin.',p:['screen <b>→</b> home','build <b>→</b> kotlin','target <b>→</b> android'],r:'Mobile_app'}];
const FALLBACK=[['kwale_helpdesk_system','Python'],['gamequest','HTML'],['Finale-Project','Python'],['Mobile_app','Kotlin'],['Machine-Learning','Jupyter Notebook'],['Waste-Management','HTML'],['Python-programs','Python'],['Cybersecurity',''],['Animation','Fast-food animation advert'],['Assignment-2','Samsung S25 Ultra advertisement'],['OOP-CAT-2','Java'],['Online-Library-Management-','Library management in C++']];
document.getElementById('featured').innerHTML=FEATURED.map(f=>`<article class="card"><p class="label">${f.m}</p><h3>${f.t}</h3><div class="panel">${f.p.map(x=>`<div>${x}</div>`).join('')}</div><p>${f.d}</p><a class="more" href="${GH+f.r}" target="_blank" rel="noopener">View on GitHub →</a></article>`).join('');
const list=document.getElementById('repos');
function drawRepos(a){list.innerHTML=a.map(([n,x])=>`<li><h3>${n.replace(/[-_]+/g,' ').trim()}</h3><p>${x||'Repository'}</p><a class="v" href="${GH+n}" target="_blank" rel="noopener">View code ↗</a></li>`).join('')}
fetch('https://api.github.com/users/'+U+'/repos?per_page=100&sort=pushed').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{drawRepos(d.filter(r=>!r.fork).map(r=>[r.name,r.description||r.language||'']));document.getElementById('repoNote').textContent='· live from github.com'}).catch(()=>drawRepos(FALLBACK));
// contribution heatmap
fetch('https://github-contributions-api.jogruber.de/v4/'+U+'?y=last').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
 const days=d.contributions||[];const tot=(d.total&&Object.values(d.total)[0])||days.reduce((s,x)=>s+x.count,0);
 document.getElementById('actLead').textContent=tot+' contributions on GitHub in the past 12 months.';
 const first=new Date(days[0].date).getDay();let h='<i style="visibility:hidden"></i>'.repeat(first);
 h+=days.map(x=>`<i class="l${x.level}" title="${x.count} on ${x.date}"></i>`).join('');document.getElementById('heat').innerHTML=h;
}).catch(()=>{document.getElementById('actLead').innerHTML='See my latest commits on <a class="more" style="color:var(--amber)" href="'+GH.slice(0,-1)+'" target="_blank" rel="noopener">GitHub →</a>';document.getElementById('heat').remove()});
// nav
const nav=document.getElementById('nav');document.getElementById('burger').onclick=()=>nav.classList.toggle('open');nav.onclick=()=>nav.classList.remove('open');
// form
const f=document.getElementById('form'),s=document.getElementById('status'),b=document.getElementById('send');
f.addEventListener('submit',async e=>{e.preventDefault();b.disabled=true;b.textContent='Sending…';s.textContent='';
 try{const r=await fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0;s.textContent='Message sent. Thank you!';s.style.color='var(--amber)';f.reset()}
 catch{s.textContent='Something went wrong. Please email alikdadi03@gmail.com.';s.style.color='#ff6b6b'}
 b.disabled=false;b.textContent='Send message'});

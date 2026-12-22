const $=s=>document.querySelector(s),page=document.body.dataset.page,q=new URLSearchParams(location.search);
const projects=[
 ['marine','Marine identity','Visual identity','The bell, in outline.','A small aquarium needed a mark that could appear on the glass of its entrance and on a ticket the size of a palm.','We traced the ribs of a jellyfish and reduced them to a single arch. The outline carries the identity at small sizes. At exhibition scale the translucent violet canopy returns, with enough negative space for lettering.','Signage / tickets / identity guidelines'],
 ['ocean','Ocean motion','Motion direction','One breath, on a loop.','A gallery entrance called for a moving image visitors could enter midway through, without missing the beginning.','A gentle contraction lifts the bell. A slower release lets the body settle and the tentacles catch up. The same breathing rhythm guides the title cards and fades on the exhibition screens.','Entrance loop / title sequence / motion guidelines'],
 ['tidal','Tidal type','Typography','Letters with a current.','An ocean programme needed a display voice for posters, schedules and large projections.','Three lines move out of phase, like the tide reaching different points along a shore. We brought the stems back to vertical for the small-print timetable and reserved the widest curves for headlines.','Display lettering / poster system / digital titles']
];
const link=i=>'project.html?id='+projects[i][0];
function visual(i){
 if(i===2)return '<div class="letters" aria-label="Tidal type specimen"><span>Tidal</span><span>flow</span><span>OoSs</span></div>';
 return '<img class="cover '+(i===1?'drift':'')+'" src="assets/'+(i?'hero':'poster')+'.jpg" alt="'+(i?'A violet jellyfish with long trailing tentacles':'The ribbed bell of a translucent violet jellyfish')+'">'
}
function grid(){
 return '<div class="grid">'+projects.map(([id,name,service],i)=>'<a class="card" href="'+link(i)+'"><figure>'+visual(i)+'</figure><h3>'+name+' ↗</h3><small>0'+(i+1)+' / '+service+'</small></a>').join('')+'</div>'
}
document.body.innerHTML='<header><a href="index.html">Ephyra Studio</a><nav><a href="projects.html">Work</a><a href="studio.html">Studio</a><a class="pill fill" href="brief.html">Start a brief ↗</a></nav></header><main></main><footer><a href="index.html">Ephyra Studio</a><a href="projects.html">All projects</a><a href="brief.html">Start a brief ↗</a></footer><div class="bwk-credit" style="display:block;text-align:center;padding:14px 8px;background:#171717;color:#ddd;font:12px/1.5 Arial,sans-serif;letter-spacing:.06em">Build with Keshav</div>';
const main=$('main');
if(page==='index'){
 main.innerHTML='<section class="hero"><div class="creature"><img src="assets/hero.jpg" alt="A lavender jellyfish rising through the water"></div><h1>ephyra <i>studio</i></h1><button class="pill" id="pause" aria-pressed="false">Pause motion</button><div class="line"><small>01 / Ocean series</small><a class="pill fill" href="projects.html">Explore the work ↓</a></div></section><section class="deep"><h2>Below the <i>surface.</i></h2><p>Three ways of translating marine life into a visual language. Start with the shape of a bell, trace its movement, then follow that rhythm into type.</p>'+grid()+'</section><section class="info"><h2>From sea to <i>screen.</i></h2><div><p>We make identities, title sequences and lettering for cultural spaces and exhibitions.</p><a class="pill" href="studio.html">Meet the studio ↗</a></div></section>';
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let busy=false;
 function journey(){
  busy=false;
  if(media.matches||document.body.classList.contains('paused'))return;
  const t=Math.min(1,scrollY/innerHeight);
  $('.creature').style.setProperty('--rise',(-t*24)+'%');
  $('.creature').style.setProperty('--depth',1+t*.48);
 }
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(journey)}},{passive:true});
}
if(page==='projects')main.innerHTML='<section><small>Selected work / 01—03</small><h1>The ocean <i>series.</i></h1><p>Field observations, translated into identity, motion and type.</p>'+grid()+'</section>';
const ix=Math.max(0,projects.findIndex(p=>p[0]===q.get('id')));
if(page==='project'){
 const [id,name,service,headline,problem,answer,outputs]=projects[ix];
 document.title=name+' / Ephyra Studio';
 main.innerHTML='<section class="study split"><figure>'+visual(ix)+'</figure><div><small>0'+(ix+1)+' / '+service+'</small><h1>'+name+'</h1><p>'+problem+'</p><small>'+outputs+'</small></div></section><section class="info deep"><h2>'+headline+'</h2><div><p>'+answer+'</p><a class="pill" href="brief.html?id='+id+'">Start a similar project ↗</a></div></section><section class="line"><small>Next in the series</small><a href="'+link((ix+1)%3)+'"><h2>'+projects[(ix+1)%3][1]+' →</h2></a></section>'
}
if(page==='studio')main.innerHTML='<section class="split"><div><small>Independent design practice</small><h1>Ephyra <i>Studio</i></h1><p>We work with galleries, aquariums and cultural teams to turn research into design. We look for a gesture in the subject itself: the opening of a bell, the bend of a fin, the slow pull of a current.</p><a class="pill fill" href="brief.html">Plan a collaboration ↗</a></div>'+visual(1)+'</section><section class="deep"><h2>Working together.</h2><div class="grid"><div><h3>01 / Observe</h3><p>We gather your field notes and references, then map the audience and every place the work will appear.</p></div><div><h3>02 / Make</h3><p>We test a mark at ticket scale, set a poster and time a short loop before choosing a direction.</p></div><div><h3>03 / Deliver</h3><p>Your team receives artwork, motion files and a guide to applying the system across formats.</p></div></div></section>';
if(page==='brief'){
 main.innerHTML='<section class="split"><div><h1>Shape a <i>brief.</i></h1><p>Make a project outline to share with your team.</p><form class="form"><label>Reference<select name="reference">'+projects.map(([id,name,service])=>'<option>'+name+' — '+service+'</option>').join('')+'</select></label><label>Project name<input name="name" required maxlength="100"></label><label>Audience & objectives<textarea name="goals" rows="5" maxlength="4000" required placeholder="Where will it live and what should people take away?"></textarea></label><label>Target launch<input type="date" name="launch"></label><button class="pill fill">Download brief ↓</button></form></div><div><small>Project summary / Live preview</small><pre></pre><p role="status">A text file will be saved to your device. Nothing is submitted online.</p></div></section>';
 const form=$('form');
 $('select').selectedIndex=ix;
 function validateRequiredText(){
  for(const field of form.querySelectorAll('input[required],textarea[required]')){
    field.setCustomValidity(field.value&&!field.value.trim()?'Please enter text, not just spaces.':'')
  }
 }
 function preview(){
  validateRequiredText()
  const d=new FormData(form);
  $('pre').textContent=['EPHYRA STUDIO / PROJECT BRIEF',d.get('name').trim()||'Untitled project','Reference: '+d.get('reference'),'Objectives:\n'+(d.get('goals').trim()||'To be defined'),'Launch: '+(d.get('launch')||'Open')].join('\n\n');
 }
 form.oninput=preview;preview();
 form.onsubmit=e=>{
  e.preventDefault();preview();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([$('pre').textContent],{type:'text/plain;charset=utf-8'}));a.download='ephyra-brief.txt';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  $('[role=status]').textContent='Download requested. No information was sent.';
 }
}
if(!$('#pause')&&$('.drift,.letters'))$('footer').insertAdjacentHTML('beforeend','<button class="pill" id="pause" style="position:static" aria-pressed="false">Pause motion</button>');
if($('#pause'))$('#pause').onclick=e=>{const paused=document.body.classList.toggle('paused');e.currentTarget.textContent=paused?'Resume motion':'Pause motion';e.currentTarget.setAttribute('aria-pressed',paused)};


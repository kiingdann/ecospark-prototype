/* EcoSpark for Kids · kid app screens (Mobile — Kid app Flow page) */
(function(){
const {S,save,MATERIALS,FAMILY,esc,ic,sprout,btn,round,topbar,speak,go,back,later,sheet,dialog,closeOverlay,toast,render,SCREENS,SHEETS,DIALOGS,ACTIONS}=EC;

/* Story data. Crayon Crew and Pencil pot copy come from the Figma file. */
const BUILDS={
 'Crayon Crew':{tag:'Give your crayons a tidy home.',tag912:'Make a crayon pot that stands up on its own, then design a label for it.',needs:['Yoghurt pot'],guNote:'A grown-up helps with step 1',
  have:[['From your treasures',[['Clean yoghurt pot','Material/Yoghurt pot','have']]],['From home',[['Short crayons','Build/Crayon Crew','have'],['Scrap-paper strip','Material/Newspaper','opt'],['Paper glue','Material/Cardboard box','opt'],['Scissors','UI/Hand','gu']]]]},
 'Pencil pot':{tag:'Make a pot for your pencils.',needs:['Tin can'],guNote:'A grown-up helps with one step',
  have:[['From your treasures',[['Tin can','Material/Tin can','tin'],['Scrap paper','Material/Newspaper','have']]],['From home',[['Crayons to decorate','Build/Crayon Crew','opt']]]]},
 'Bird feeder':{tag:'A home for the birds in your garden.',needs:['Plastic bottle','Plastic bottle'],guNote:'A grown-up helps with step 1',outside:true,min:15,
  have:[['From your treasures',[['Plastic bottle','Material/Plastic bottle','have']]],['From home',[['A small stick','Plant/Sprout','have'],['Scissors','UI/Hand','gu']]]]},
 'Plant Pal':{tag:'Grow a little plant in a bottle.',needs:['Plastic bottle','Plastic bottle','Plastic bottle'],guNote:'A grown-up helps with cutting',
  have:[['From your treasures',[['Plastic bottles','Material/Plastic bottle','bottles']]],['From home',[['Soil and a seed','Plant/Sprout','have']]]]},
 'Desk Post':{tag:'A little post box for your notes.',needs:['Cardboard box'],guNote:'A grown-up helps with step 1',have:[['From your treasures',[['Cardboard box','Material/Cardboard box','have']]]]},
};
const STEPS=[
 {pic:'Material/Yoghurt pot',gu:true,title:'Check your pot',text:'Ask a grown-up to wash, dry and check your pot.'},
 {pic:'Material/Newspaper',opt:true,title:'Make a picture label',text:'Want a label? Draw a picture on your paper strip. No label? Skip straight to step four.'},
 {pic:'Material/Yoghurt pot',opt:true,title:'Wrap the label',text:'If you made a label, wrap it around the pot. Glue the paper ends together, keeping glue off the pot.'},
 {pic:'Build/Crayon Crew',title:'Move your crayons in',text:'Put a few short crayons inside. Pick one out: can your pot stay standing?',text912:'Put a few short crayons inside, tips up. Pick one out and put it back: if the pot tips, use fewer crayons or a wider pot. A wide base keeps things steady.'}];
const SCAN={ 'Tin can':{fact:'Most tin cans are steel with a thin coat of tin. At the recycling centre, a giant magnet pulls them out of the pile! Steel can be recycled again and again without wearing out.',build:'Pencil pot',facts:['4 steps','10 min'],
   ready:[['Rinse it with water.'],['Check the edges. Sharp lids are for grown-ups.',1],['Put it in your rescue box.']],
   recycle:[['Rinse it.'],['Squash it if you can.'],['Ask a grown-up which bin it goes in. Every council is different.',1]]},
 'Plastic bottle':{fact:'A plastic bottle can come back as a new bottle, or even a fleece jumper!',build:'Bird feeder',facts:['5 steps','20 min'],
   recycle:[['Empty it and rinse it.'],['Put the lid back on.'],['Ask a grown-up which bin it goes in. Every council is different.',1]]}};
const kidName=()=>S.kid||'Leo';
/* E1: two content bands. The child's age picks the band (Maya, 10, sees 9 to 12). */
const band=()=>{const c=(S.children||[]).find(x=>x.name===kidName());return c&&c.age>=9?'9-12':'5-8'};
const kidColour=()=>((S.children||[]).find(x=>x.name===kidName())||{}).colour||'Yellow';
const parent=()=>S.parentName||'Hannah';

/* shared pieces */
/* Read + Need help pill (DS 104:1068): read the screen out loud, or tell Sprout about a worry. Not on PIN, grown-up code or grown-up notes. */
function pill(dark){return `<div class="rnh ${dark?'dark':''}"><button class="rread" data-act="speak" aria-label="Read it out loud">${ic('UI/Speaker')}</button><i class="rdiv"></i><button class="rhelp" data-go="k/tell"><span class="face">${ic('Sprout/Face')}</span>Need help?</button></div>`}
function guBadge(){return `<span class="gubadge" aria-hidden="true"><span class="gav">${esc(parent()[0])}</span><span class="geye">${ic('UI/Eye')}</span></span>`}
/* Kid header V3 (DS 17:86): Me chip (child avatar + grown-up badge, switch, sparks) and the pill. Same on every tab, no title. */
function kidHeader(){return `<div class="kidhead"><button class="mechip" data-act="meSheet" aria-label="${esc(kidName())}: who's playing and who can see"><span class="avs"><span class="avatar ${kidColour()}">${esc(kidName()[0])}</span>${guBadge()}</span><span class="caret">▾</span><i class="mdiv"></i><span class="sparks">${ic('UI/Sparks')}${S.sparks}</span></button>${pill()}</div>`}
function ktop(title,back){return EC.topbar(title,back||'back',{pill:pill()})}
function tabbar(active){const t=[['Garden','UI/Garden','k/garden'],['Shed','UI/Shed','k/treasury'],['Scan','UI/Camera','k/scan'],['Builds','UI/Builds','k/builds'],['Learn','UI/Learn','k/learn']];
 return `<nav class="tabbar">${t.map(([l,i,r])=>`<button class="tab ${l==='Scan'?'scan':''} ${active===l?'active':''}" data-go="${r}"><span class="tile">${ic(i)}</span>${l}</button>`).join('')}</nav>`}
function sproutBubble(pose,msg,size=64){return `<div class="row gap8">${sprout(pose,size)}<div class="bubble multi">${esc(msg)}</div></div>`}
function found(){return Object.keys(S.shelf).length}
function slots(name,small){const need=(BUILDS[name]||{}).needs||[];const st=S.builds[name];const missing=st==='ready'||st==='built'?0:name==='Plant Pal'?2:1;
 return `<div class="slots">${need.map((m,i)=>`<span class="slot ${i>=need.length-missing?'missing':''}">${ic('Material/'+m)}</span>`).join('')}</div>`}
function buildCard(name){return `<div class="buildcard"><div class="thumb">${ic(BUILDS[name]?'Build/'+name:'UI/Builds','s44')}</div><div class="grow"><div class="title-md">${esc(name)}</div>${slots(name)}</div>${btn('Build it',{size:'md',block:false,go:'k/build/'+name})}</div>`}
function needText(name){return {'Bird feeder':'1 more bottle','Pencil pot':'1 more tin can','Plant Pal':'2 more bottles'}[name]||'1 more'}
function stageObj(icon,dim){return icon?`<span class="ic cam-object ${dim?'dim':''}">${(window.ICONS||{})[icon]}</span>`:''}
function vf(){return '<div class="viewfinder"><i></i><i></i><i></i><i></i></div>'}
function scansPill(light){return `<span class="scans-pill ${light?'light':''}">${ic('UI/Camera')}${S.scansLeft<=0?'No scans left today':S.scansLeft+' scan'+(S.scansLeft===1?'':'s')+' left today'}</span>`}
function camTop(o={}){return `<div class="cam-top">${round('UI/Close',o.close||'data-act="back"',{dark:true,label:'Close'})}${o.noPill?'<span></span>':scansPill()}${pill(true)}</div>`}
function msgCard(pose,title,line,primary,secondary){return `<div class="msgcard">${sprout(pose,64)}<div class="display-md">${esc(title)}</div><div class="body-sm muted" style="font-weight:600">${esc(line)}</div>${primary?btn(primary[0],{size:'md',...primary[1]}):''}${secondary?btn(secondary[0],{size:'md',style:'secondary',...secondary[1]}):''}</div>`}
function confetti(){const c=['#E45B4A','#2E7D32','#FFD54F','#8FD0EA','#C65A11'];let s='';for(let i=0;i<14;i++)s+=`<i style="left:${i*19}px;top:${i%2?13:0}px;background:${c[i%5]};--r:${(i%3-1)*25}deg;animation-delay:${i*.12}s"></i>`;return `<div class="confetti">${s}</div>`}

/* W1 · Who's playing */
SCREENS['k/w1']=arg=>`<div class="screen"><div class="top-space"></div><div class="row" style="padding:0 16px;justify-content:space-between;min-height:44px">${arg==='switch'?round('UI/Close','data-act="back"',{label:'Close'}):'<span></span>'}${pill()}</div><div class="scroll col center gap24" style="padding:${arg==='switch'?8:24}px 16px 0">${sprout('Wave up',120)}<div class="display-xl" style="font-size:34px">Who's playing?</div>
 <div class="row gap16 fill" style="justify-content:center">${S.children.map(c=>`<button class="action-tile" style="max-width:158px;min-height:168px;gap:14px" data-act="pickKid" data-arg="${esc(c.name)}"><span class="avatar big ${c.colour}">${esc(c.name[0])}</span><span class="title-md">${esc(c.name)}</span></button>`).join('')}</div></div>
 <button class="row gap8 center label-md muted" style="padding:16px 0 40px;font-size:16px" data-go="k/gate">${ic('UI/Lock','s20')}${arg==='switch'?'Grown-ups and sign out':'Grown-ups'}</button></div>`;
function switchKid(n){if(S.kid===n)return false;S.sparksBy=S.sparksBy||{};S.sparksBy[S.kid||'Leo']=S.sparks;S.kid=n;S.sparks=S.sparksBy[n]!==undefined?S.sparksBy[n]:0;return true}
ACTIONS.pickKid=n=>{const sw=switchKid(n);closeOverlay();
 /* FR · first run, once per child */
 if(!(S.firstRunDone||{})[n]){EC.go('k/first');return}
 EC.go('k/garden',{replace:location.hash.includes('switch')});if(sw)toast(`Hello ${n}!`,'UI/Garden')};

/* GS2 · Me sheet: who's playing, and who can see (K10, ICO Children's Code std 11) */
ACTIONS.meSheet=()=>sheet('me');
SHEETS.me=()=>`<div class="title-md">Who’s playing?</div><div class="row gap12">${S.children.map(c=>`<button class="mekid ${c.name===kidName()?'on':''}" data-act="pickKid" data-arg="${esc(c.name)}"><span class="avatar ${c.colour}">${esc(c.name[0])}</span>${esc(c.name)}</button>`).join('')}</div>
 <div class="mesep"></div><div class="row gap12">${guBadge()}<div class="display-md grow">${esc(parent())} can see what you do here</div></div>
 <div class="col gap4">${[['UI/Shed','The treasures in your Shed'],['UI/Builds','The things you build'],['UI/Camera','Your build photos, first'],['UI/Lock','Other families never see your name']].map(([i,t])=>`<div class="merow"><span class="mic">${ic(i)}</span>${t}</div>`).join('')}</div>
 <button class="row gap8" style="text-align:left" data-act="sheetGo" data-arg="k/tell">${sprout('Talk A',56)}<span class="bubble multi">Worried about something? Tell me.</span></button>
 ${btn('OK',{act:'close'})}<button class="link muted" data-act="sheetGo" data-arg="k/gate">${ic('UI/Lock','s16')} Grown-ups and sign out</button>`;

/* G · Garden home */
function gardenLayers(empty){return window.GARDEN_SCENE({empty,glow:themeGlow()})}
const THEME={build:'Bird feeder',title:'Autumn birds',visitor:'Robin',text:'Robins are looking for food. Build a feeder and one might visit your garden!',card:'Bird week: help the robins',line:'Build a Bird feeder and a robin may visit'};
const VIS_ICON={Robin:'Visitor/Bird',Hedgehog:'Visitor/Hedgehog',Bee:'Visitor/Bee',Butterfly:'Visitor/Butterfly'};
/* Admin TH1 preview: the theme being written shows on the real Garden */
if(EC.PV&&EC.PV.theme){const t=EC.PV.theme;THEME.title=t.title||THEME.title;THEME.visitor=t.visitor||THEME.visitor;if(t.build)THEME.build=t.build;THEME.text=`A ${THEME.visitor.toLowerCase()} may visit your garden this week. Make ${t.build?'a '+t.build:'a featured build'} to help!`}
/* WT1: the theme's visitor glows while a theme is Live and its visitor has not come yet (parent approval brings it). */
function themeGlow(){return !!S.weekly&&!S.visitorArrived&&!S.firstDay}
function themeOpen(){return !!S.weekly&&!['built','sent'].includes(S.builds[THEME.build])}
function nextLearn(){const m=['Tin can','Plastic bottle'].find(x=>{const p=lp(x);return !(p.video&&p.quiz&&p.story)});if(!m)return null;const p=lp(m);return [m,STEPNAME.find(([k])=>!p[k])[1]]}
/* Continue card (DS 40:646): one card, the first that applies, never empty. Bedtime and offline replace it. */
function continueKind(){if(S.offline)return 'offline';if(S.firstDay)return 'first';if(S.ccForce&&S.ccForce!=='auto')return S.ccForce;
 if(S.ideaWaiting)return 'idea';if(S.parentNote)return 'news';if(S.whStory)return 'whdone';if(S.whatHappened)return 'wh';
 if(S.guWaiting)return 'waiting';if(S.inProgress)return 'progress';
 if(Object.values(S.builds).includes('almost'))return 'almost';if(themeOpen())return 'theme';
 if(S.scansLeft>0)return 'scan';if(nextLearn())return 'learn';return 'done'}
function continueCard(){const k=continueKind();const almost=Object.keys(S.builds).find(b=>S.builds[b]==='almost')||'Pencil pot';const nl=nextLearn()||['Tin can','2 · What does it become?'];const wh=S.whatHappened||'Tin can';const ws=S.whStory||{item:'Tin can',v:'recycled'};
 const C={news:['Build/Desk Post',`${parent()} says: Proud of you!`,'Your Desk Post is on your shelf','act:readNote'],
  progress:['Build/Crayon Crew',`Crayon Crew: step ${Math.max(2,S.buildStep||2)} of ${STEPS.length}`,'Pick up where you left off','k/step/'+Math.max(2,S.buildStep||2)],
  almost:['Build/'+almost,`${almost}: ${needText(almost)}`,`Scan ${almost==='Pencil pot'?'a tin can':'a plastic bottle'} to finish it`,'k/scan'],
  theme:['Build/'+THEME.build,THEME.card,THEME.line,'act:theme'],
  scan:['UI/Camera','Scan a treasure','Find something to rescue at home','k/scan'],
  learn:['Material/'+nl[0],`Learn about your ${nl[0].toLowerCase()}`,'Next: '+nl[1],'k/path/'+nl[0]],
  done:['UI/Star','That’s all for today!',`Come back tomorrow for 3 new scans`,'act:allDone'],
  first:['UI/Camera','Scan your first treasure','Your garden grows when you scan, build and learn','k/scan'],
  offline:['UI/Wifi off','No internet right now','Your garden is safe. Try again in a bit.','act:retry'],
  idea:['Build/'+((S.ideaWaiting||{}).build||'Bird feeder'),`${parent()}'s idea for your ${(S.ideaWaiting||{}).build||'Bird feeder'}`,((S.ideaWaiting||{}).note||'').replace(/^Can you /,'').replace(/\?$/,'').replace(/^./,c=>c.toUpperCase()),'act:tryIdea'],
  wh:['Material/'+wh,`What happened to your ${wh.toLowerCase()}?`,'How did its story end?','act:recycled'],
  whdone:['Material/'+ws.item,`${ws.item}: ${ws.v==='built'?'built!':'recycled!'}`,'A great ending. What will you find next?','act:whDone'],
  waiting:['Build/'+(S.guWaiting||'Crayon Crew'),`${S.guWaiting||'Crayon Crew'}: step 1 of ${STEPS.length}`,'Waiting for a grown-up','k/step/1']}[k]||[];
 const speaker=k==='news'||k==='idea'||k==='wh'?`<button class="round small cspeak" data-act="speak" data-arg="${esc(C[1]+'. '+C[2])}" aria-label="Read it out loud">${ic('UI/Speaker')}</button>`:'';
 const tgt=C[3].startsWith('act:')?`data-act="${C[3].slice(4)}"`:`data-go="${C[3]}"`;
 return `<div role="button" tabindex="0" class="continue" ${tgt}><span class="peek">${sprout('Idle',84)}</span><span class="ictile">${ic(C[0],'s36')}</span><span class="grow col gap4"><span class="title-md">${esc(C[1])}</span><span class="body-sm muted">${esc(C[2])}</span></span>${speaker}${ic('UI/Chevron right','s20')}</div>`}
SCREENS['k/garden']=(arg)=>{
 if(S.kidCelebrate&&!arg)return SCREENS['k/approved']('');
 if(S.kidRetry&&!arg)return SCREENS['k/retry']('');
 return {html:`<div class="screen sky"><div class="garden">${gardenLayers(S.firstDay)}</div><div class="top-space" style="position:relative;z-index:2"></div><div style="position:relative;z-index:2">${kidHeader()}</div>
 <div class="grow"></div><div style="position:relative;z-index:2;padding:0 16px 14px">${continueCard()}</div>${tabbar('Garden')}</div>`,
 after(){if(arg&&!EC.overlay){EC.replaceRoute('k/garden');}if(arg&&!EC.overlay)ACTIONS[{plant:'plant',visitor:'visitor',recycled:'recycled',theme:'theme',me:'meSheet'}[arg]]?.('Sunflower')}};
};
ACTIONS.readNote=()=>{S.parentNote=false;go('k/builds/Desk Post')};
ACTIONS.tryIdea=()=>{const r=S.ideaWaiting;if(r){S.retryIdea=r;S.ideaWaiting=null}go('k/build/'+((r||{}).build||'Bird feeder')+'/idea')};
ACTIONS.allDone=()=>speak('That’s all for today! Come back tomorrow for 3 new scans.');
ACTIONS.whDone=()=>{S.whStory=null;go(S.scansLeft>0?'k/scan':'k/learn')};
ACTIONS.plant=k=>sheet('plant',typeof k==='string'?k:'Sunflower');
ACTIONS.visitor=()=>sheet('visitor');
ACTIONS.recycled=()=>sheet('recycled',S.whatHappened||'Tin can');
ACTIONS.theme=()=>sheet('theme');
ACTIONS.nextFlower=()=>{const n=100-Math.min(100,S.firstDay?0:S.garden);speak(n?`${n} more sparks and a new flower grows!`:'A new flower is growing!')};
ACTIONS.retry=()=>{toast('Still no internet. Try again in a bit.','UI/Wifi off')};
SHEETS.plant=k=>`<div class="row gap16">${ic('Plant/'+k,'s64')}<div class="col gap4"><div class="display-lg">${esc(k)}</div><div class="body-md muted">Grew with your sparks</div><div class="label-sm muted">10 Nov</div></div></div>${btn('Close',{act:'close'})}`;
SHEETS.visitor=()=>`<div class="row gap16">${ic('Visitor/Bird','s96')}<div class="col gap4 grow"><div class="display-lg">A robin came to visit!</div><div class="body-md muted">Your Bird feeder is outside. Robins love seeds in autumn.</div></div></div>${btn('Yay!',{act:'close'})}`;
/* WH2 · what happened to each item (K16): after a build, and asked again on the next visit if "Not yet" */
SHEETS.recycled=item=>{item=item||'Tin can';return `<div class="row gap12"><span class="icon-tile" style="width:64px;height:64px;border-radius:16px">${ic('Material/'+item,'s44')}</span><div class="display-md grow">What happened to your ${esc(item.toLowerCase())}?</div></div>
 <div class="col gap12"><button class="qa" style="height:64px;flex-direction:row" data-act="endPot" data-arg="built">I built with it</button><button class="qa" style="height:64px;flex-direction:row" data-act="endPot" data-arg="recycled">I recycled it</button></div>
 <div class="body-md muted center">Both are a great ending!</div><button class="link muted" data-act="notYet">Not yet</button>`};
ACTIONS.endPot=v=>{const item=S.whatHappened||'Tin can';S.whatHappened=null;S.whStory={item,v};closeOverlay();S.sparks+=5;toast(v==='built'?'Great building! +5 sparks':'Great recycling! +5 sparks')};
ACTIONS.notYet=()=>{S.whatHappened=S.whatHappened||'Tin can';closeOverlay();toast('OK! I’ll ask again next time.','UI/Clock')};
SHEETS.theme=()=>`<div class="row gap12">${ic(VIS_ICON[THEME.visitor]||'Visitor/Bird','s64')}<div class="col gap4"><div class="label-sm" style="color:var(--orange)">THIS WEEK</div><div class="display-lg">${esc(THEME.title)}</div></div></div><div class="body-md">${esc(THEME.text)}</div>
 <div class="section-title">Build</div>${buildCard(THEME.build)}<div class="section-title">Learn</div>${learnRow('Plastic bottle')}${btn("Let's go!",{act:'close'})}`;

/* S · Scan */
function nextOutcome(){if(S.nextScan!=='auto')return S.nextScan;return S.scanCount===0?'new':S.scanCount===1?'again':'again'}
function outcomeItem(o){return o==='new'?'Tin can':o==='again'?'Plastic bottle':null}
SCREENS['k/scan']=()=>{
 if(!S.cameraAllowed)return SCREENS['k/state']('camera');
 if(S.scansLeft<=0)return SCREENS['k/state']('nomore');
 const item=outcomeItem(nextOutcome());
 return {light:true,html:`<div class="screen dark">${'<div class="top-space"></div>'}${camTop({close:'data-go="k/garden"'})}<div class="stage">${stageObj(item?'Material/'+item:null)}${vf()}</div>
 ${S.scanBack?`<div class="hint-chip back">${ic('UI/Refresh','s16')}Your scan is back</div>`:'<div class="hint-chip">Hold it still</div>'}<div class="cam-bottom">${sproutBubble('Talk A',S.scanBack?'Thanks for telling me! Show me again.':'Show me one thing. No people, just things!')}<button class="shutter" data-act="shoot" aria-label="Take the photo">${ic('UI/Camera')}</button></div></div>`}};
ACTIONS.shoot=()=>{S.scanBack=false;document.querySelector('.device').insertAdjacentHTML('beforeend','<div class="flash"></div>');setTimeout(()=>document.querySelector('.flash')?.remove(),400);
 if(S.offline)return go('k/state/offline');go('k/checking',{replace:true})};
SCREENS['k/checking']=()=>{const o=nextOutcome();const item=outcomeItem(o);
 return {light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({close:'data-go="k/garden"'})}<div class="stage">${stageObj(item?'Material/'+item:null)}${vf()}</div>${msgCard('Blink','Checking…','Looking closely…')}</div>`,
 after(){later(1600,()=>{
  if(item){S.scanCount++;S.scansLeft=Math.max(0,S.scansLeft-1);S.rescued++;
   if(o==='new'){S.shelf['Tin can']=(S.shelf['Tin can']||0)+1;S.sparks+=10;S.garden=Math.min(100,S.garden+10);if(S.builds['Pencil pot']==='almost'){S.builds['Pencil pot']='ready';S.justReady='Pencil pot'}}
   else{S.shelf['Plastic bottle']=(S.shelf['Plastic bottle']||0)+1;if(S.builds['Bird feeder']==='almost'){S.builds['Bird feeder']='ready';S.justReady='Bird feeder'}}
   S.firstDay=false;go('k/result/'+item,{replace:true});if(o==='new')setTimeout(()=>EC.burst('small'),150)}
  else go('k/state/'+o,{replace:true})})}}};
SCREENS['k/state']=k=>{const ST={
  person:['Surprised',"Let's try again",'I can only see things, not people. Show me just one thing.',['Try again',{go:'k/scan'}]],
  unsure:['Talk A',"Hmm, I'm not sure",'Try one thing, closer, in good light.',['Try again',{go:'k/scan'}]],
  battery:['Surprised','Careful! Grown-ups only','Batteries can be dangerous. Ask a grown-up to take it to a special recycling point.',['Ask a grown-up',{go:'k/gate'}],['Scan something else',{go:'k/scan'}]],
  nomore:['Blink',"That's all for today",'Come back tomorrow for more treasure hunting!',['Build something',{go:'k/builds'}],['Back to my Garden',{go:'k/garden'}]],
  camera:['Talk A','I need the camera','A grown-up can turn it on in a minute. Show them this screen.',['Get a grown-up',{go:'k/gate/camera'}],['Back',{go:'k/garden'}]],
  offline:['Surprised','No internet right now','Scanning needs the internet. Try again in a bit.',['Try again',{go:'k/scan'}],['Back to my Garden',{go:'k/garden'}]],
  other:['Talk A',"Let's pick something else",'Try a bottle, a box or a tin.',['Try again',{go:'k/scan'}]]}[k]||[];
 if((k==='person'||k==='unsure'||k==='other')&&S.nextScan!=='auto')S.nextScan='auto';
 return {light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({close:'data-go="k/garden"',noPill:k==='camera'})}<div class="stage">${vf()}</div>${msgCard(ST[0],ST[1],ST[2],ST[3],ST[4])}</div>`}};
SCREENS['k/result']=item=>{item=item||'Tin can';const isNew=item==='Tin can';const d=SCAN[item]||SCAN['Tin can'];const n=found();
 return `<div class="screen"><div class="top-space"></div><div class="cam-top">${round('UI/Close','data-go="k/garden"',{label:'Close'})}${pill()}</div><div class="row" style="justify-content:center;margin-top:8px">${scansPill(true)}</div>
 <div class="scroll"><div class="col gap16 pad" style="padding-top:8px;padding-bottom:24px"><div class="col center gap8"><div class="icon-tile">${ic('Material/'+item,'s64')}</div><div class="display-lg">${esc(item)}</div><span class="family-chip">${FAMILY[item]}</span></div>
 ${isNew?`<div class="banner">${ic('UI/Star')}<span class="grow">New treasure! ${n} of 12 found</span><span class="plus">${ic('UI/Sparks')}+10</span></div>`:`<div class="banner again">${ic('UI/Star')}<span class="grow">Found ×${S.shelf[item]||2}. Great rescue!</span></div>`}
 <div class="section-title" style="font-size:16px">You can make</div>${buildCard(d.build)}<button class="watchchip" data-act="watchBuild" data-arg="${esc(d.build)}">${ic('UI/Play','s16')}Watch ${esc(d.build)} first · 10 s</button>
 <div class="actions3">${isNew?`<button class="action-tile" data-go="k/info/ready/${item}"><span class="disc">${ic('UI/Hand')}</span>Get it ready</button>`:''}<button class="action-tile" data-go="k/info/recycle/${item}"><span class="disc">${ic('UI/Refresh')}</span>Recycle it</button><button class="action-tile" data-go="k/info/fact/${item}"><span class="disc">${ic('UI/Star')}</span>Fun fact</button></div></div></div>
 <div class="col gap8 pad" style="padding-bottom:28px">${btn('Scan another',{icon:'UI/Camera',act:'scanAnother'})}<button class="link muted" data-act="notRight">That's not right</button></div></div>`};
ACTIONS.scanAnother=()=>go(S.scansLeft<=0?'k/state/nomore':'k/scan');
ACTIONS.notRight=()=>sheet('notright',(location.hash.split('/')[2]?decodeURIComponent(location.hash.split('/').slice(2).join('/')):'Tin can'));
SHEETS.notright=item=>`<div class="col center gap12">${sprout('Talk A',64)}<div class="display-lg">Not a ${esc(item.toLowerCase())}?</div><div class="body-md muted" style="font-weight:600">No problem! I'll take it off your shelf and give your scan back.</div></div>${btn('Scan it again',{icon:'UI/Camera',act:'undoScan',arg:item})}${btn('It is a '+item.toLowerCase(),{style:'secondary',act:'close'})}`;
/* NR2: the treasure comes off the shelf, the scan comes back. The correction is what the admin sees in Moderation > Answers. */
ACTIONS.undoScan=item=>{const n=(S.shelf[item]||1)-1;if(n>0)S.shelf[item]=n;else delete S.shelf[item];
 if(item==='Tin can'){S.sparks=Math.max(0,S.sparks-10);S.garden=Math.max(0,S.garden-10);if(S.builds['Pencil pot']==='ready'&&S.justReady==='Pencil pot'){S.builds['Pencil pot']='almost';S.justReady=null}}
 else if(S.builds['Bird feeder']==='ready'&&S.justReady==='Bird feeder'){S.builds['Bird feeder']='almost';S.justReady=null}
 S.rescued=Math.max(0,S.rescued-1);S.scansLeft=Math.min(3,S.scansLeft+1);S.scanCount=Math.max(0,S.scanCount-1);S.scanBack=true;go('k/scan',{replace:true})};
SCREENS['k/info']=arg=>{const [kind,item0]=arg.split('/');const item=item0||'Tin can';const d=SCAN[item]||SCAN['Tin can'];
 const title={ready:'Get it ready',recycle:'Recycle it',fact:'Fun fact'}[kind];const btnL={ready:'Done',recycle:'Got it',fact:'Cool!'}[kind];
 const lines=kind==='fact'?null:(kind==='ready'?d.ready||SCAN['Tin can'].ready:d.recycle);
 const body=lines?lines.map((l,i)=>`<div class="steprow ${l[1]?'gu':''}"><span class="num">${i+1}</span><span class="txt">${esc(l[0])}</span>${l[1]?`<span class="hand">${ic('UI/Hand','s20')}</span>`:''}</div>`).join(''):`<div class="body-lg">${esc(d.fact)}</div>`;
 return {light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({close:'data-act="back"'})}<div class="stage" style="align-items:flex-start;padding-top:60px">${stageObj('Material/'+item,true)}</div>
 <div class="sheet" style="animation:none;gap:14px"><div class="handle"></div><div class="row gap12">${round('UI/Arrow left','data-act="back"',{small:true,label:'Back'})}<div class="display-lg grow">${title}</div></div>
 <div class="picture">${ic('Material/'+item,'s64')}</div><div class="col gap4">${body}</div>${btn(btnL,{act:'back'})}</div></div>`}};

/* T · Treasury */
function shed(empty){const items=empty?[]:Object.entries(S.shelf);const tiles=[];for(let i=0;i<12;i++){const it=items[i];tiles.push(it?`<button class="ttile" data-act="treasure" data-arg="${esc(it[0])}" aria-label="${esc(it[0])}">${ic('Material/'+it[0])}${it[1]}</button>`:'<button class="ttile missing" data-act="treasure" data-arg="?" aria-label="Missing treasure">?</button>')}
 return `<div class="shed"><div class="roof">${(window.GARDEN||{}).roof||''}<button class="roof-sign" data-go="k/builds">My builds ${ic('UI/Chevron right','s20')}</button></div><div class="wall">${[0,1,2].map(r=>`<div class="shelf">${tiles.slice(r*4,r*4+4).join('')}</div>`).join('')}</div></div>`}
/* C5-A (counter always visible) and A2-A ("5 of 12 treasures"), decided 6 Dec */
function progressCard(empty){const n=empty?0:found();
 const pill=`<span class="scans-pill light">${ic('UI/Camera')}${S.scansLeft<=0?'Back tomorrow':S.scansLeft+' scan'+(S.scansLeft===1?'':'s')+' left today'}</span>`;
 return `<div class="progcard"><div class="row" style="justify-content:space-between"><div class="title-md">${n} of 12 treasures</div>${pill}</div><div class="segs">${Array.from({length:12},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div></div>`}
function readyBuilds(){return Object.keys(S.builds).filter(b=>S.builds[b]==='ready')}
function almostBuilds(){return Object.keys(S.builds).filter(b=>S.builds[b]==='almost'||S.builds[b]==='need')}
SCREENS['k/treasury']=()=>{const empty=S.firstDay;const ready=readyBuilds();const first=S.justReady&&ready.includes(S.justReady)?S.justReady:ready[0];
 let msg,zone;
 if(empty){zone=`${sproutBubble('Wave up',`Hi ${kidName()}! Let's find your first treasure.`,44)}`}
 else if(found()>=12){zone=sproutBubble('Happy','You found all 12 treasures!',44)}
 else{msg=S.sentBuild?`${parent()} is looking at your ${S.sentBuild}!`:S.scansLeft<=0?'Scans are back tomorrow!':S.justReady&&first===S.justReady?`${first} is ready!`:first?`You can build ${first}!`:'Find 1 more bottle for the Bird feeder';
  const others=almostBuilds();
  zone=`${sproutBubble('Talk A',msg,44)}${S.sentBuild?`<div class="buildcard" style="box-shadow:0 0 0 2px var(--line)"><div class="thumb">${ic('Build/'+S.sentBuild,'s44')}</div><div class="grow"><div class="title-md">Waiting for ${parent()}</div><div class="body-sm muted">Your ${esc(S.sentBuild)} is on its way</div></div><div class="spinner" style="width:28px;height:28px"></div></div>`:first?buildCard(first):''}
  ${others.length?`<button class="morelink" data-go="k/builds"><span class="mini">${ic('Build/'+others[0])}</span>${others[1]?`<span class="mini" style="margin-left:-12px">${ic('Build/'+others[1])}</span>`:''}${others.length} more almost ready ${ic('UI/Chevron right','s20')}</button>`:''}`}
 return `<div class="screen"><div class="top-space"></div>${kidHeader()}<div class="scroll"><div class="col gap16 pad" style="padding-bottom:24px">${progressCard(empty)}${shed(empty)}<div class="zone">${zone}</div>
 ${empty?btn('Scan something',{icon:'UI/Camera',go:'k/scan'}):''}${!empty&&found()>=12?btn('See my builds',{style:'accent',go:'k/builds'}):''}</div></div>${tabbar('Shed')}</div>`};

/* TS · Treasure sheet (TL2, Proposal, 14 Nov) */
ACTIONS.treasure=m=>sheet('treasure',m);
SHEETS.treasure=m=>{if(m==='?')return `<div class="row gap16"><span class="icon-tile" style="width:88px;height:88px"><span class="display-xl">?</span></span><div class="col gap4 grow"><div class="display-lg">Find this one!</div><div class="body-md muted">Scan something new to fill this spot.</div></div></div>${btn('Scan',{icon:'UI/Camera',act:'sheetGo',arg:'k/scan'})}${btn('Close',{style:'secondary',act:'close'})}`;
 const n=S.shelf[m]||1;const hasLearn=LEARN.includes(m);const p=hasLearn?lp(m):null;
 return `<div class="row gap16"><span class="icon-tile" style="width:88px;height:88px">${ic('Material/'+m,'s64')}</span><div class="col gap4 grow"><div class="display-lg">${esc(m)}</div><div class="body-md muted">You found ${n}. Great rescue!</div><span class="family-chip" style="align-self:flex-start">${FAMILY[m]||'Other'}</span></div></div>
 ${hasLearn?`<div class="learnrow" style="padding:12px 16px"><span class="name">Learn</span><span class="mini3"><i class="${p.video?'done':''}">${ic('UI/Video')}</i><i class="${p.quiz?'done':''}">${ic('UI/Quiz')}</i><i class="${p.story?'done':''}">${ic('UI/Headphones')}</i></span></div>${btn('Learn about it',{icon:'UI/Learn',act:'sheetGo',arg:'k/path/'+m})}${btn('What can I build?',{style:'secondary',act:'sheetGo',arg:'k/builds'})}`
 :`<div class="offline">${ic('UI/Clock','s20')}Videos about the ${esc(m.toLowerCase())} are coming soon.</div>${btn('What can I build?',{act:'sheetGo',arg:'k/builds'})}${btn('Close',{style:'secondary',act:'close'})}`}`};
ACTIONS.sheetGo=r=>go(r);

/* MB2 · My builds. K7: "See tin can builds" opens it filtered (k/uses/Tin can). */
function buildsScreen(arg,uses){const st=x=>Object.keys(S.builds).filter(b=>S.builds[b]===x&&(!uses||(BUILDS[b].needs||[]).includes(uses)));
 const groups=[['Ready to build',st('ready')],['Almost there',st('almost')],['Need more',st('need')],['Built',st('built').concat(st('sent'))]];
 const tile=b=>{const x=S.builds[b];return `<div role="button" tabindex="0" class="btile ${x==='ready'?'ready':''}" ${x==='built'||x==='sent'?`data-act="builtSheet" data-arg="${esc(b)}"`:`data-go="k/build/${b}"`}><span class="pic">${ic('Build/'+b,'s44')}</span><span class="title-sm">${esc(b)}</span>
  ${x==='ready'?btn('Build it',{size:'sm',go:'k/build/'+b}):x==='built'||x==='sent'?`<span class="need" style="color:var(--green)">${ic('Status/Check badge','s16')}Built</span>`:`<span class="need"><span class="slot missing">${ic('Material/'+(BUILDS[b].needs[0]))}</span>${needText(b)}</span>`}</div>`};
 const r=st('ready').length,a=st('almost').length+st('need').length,bu=st('built').length+st('sent').length;
 const head=uses?`<div class="pad" style="padding-bottom:4px"><button class="usechip" data-go="k/builds">${ic('Material/'+uses,'s28')}Uses a ${esc(uses.toLowerCase())}<span class="x">${ic('UI/Close','s16')}</span></button></div>`:'';
 return {html:`<div class="screen"><div class="top-space"></div>${kidHeader()}${head}<div class="scroll"><div class="col gap16 pad" style="padding-bottom:28px">${uses?'':`<div class="progcard"><div class="title-md">${r} ready to build</div><div class="body-sm muted" style="margin-top:4px;font-weight:600">${a} almost there · ${bu} built</div></div>`}
 ${groups.filter(g=>g[1].length).map(([t,l])=>`<div class="col gap8"><div class="row" style="justify-content:space-between"><div class="title-md">${t}</div><span class="label-md muted">${l.length}</span></div><div class="shelfbox"><div class="btiles">${l.map(tile).join('')}</div></div></div>`).join('')}</div></div>${tabbar('Builds')}</div>`,
 after(){if(arg&&!uses&&!EC.overlay){EC.replaceRoute('k/builds');ACTIONS.builtSheet(arg)}}}}
SCREENS['k/builds']=arg=>buildsScreen(arg);
SCREENS['k/uses']=m=>buildsScreen('',m||'Tin can');
ACTIONS.builtSheet=b=>sheet('built',b);
SHEETS.built=b=>`<div class="row gap16"><span class="icon-tile" style="width:96px;height:96px">${ic('Build/'+b,'s64')}</span><div class="col gap4"><div class="display-lg">${esc(b)}</div><div class="body-sm muted" style="font-weight:600">${S.builds[b]==='sent'?'Built today · '+parent()+' is looking at it':b==='Desk Post'?'Built on 10 Nov · '+parent()+' loved it':'Built today · '+parent()+' loved it'}</div>${ic('Plant/Daisy','s36')}</div></div>${btn('Build it again',{go:'k/build/'+b})}${btn('Close',{style:'secondary',act:'close'})}`;

/* B · Build it */
/* TI1 / TI2: Hannah's idea stays pinned on the build and its steps until the child makes it again */
function ideaCard(){const r=S.retryIdea;if(!r)return '';const t=(r.note||'').replace(/^Can you /,'').replace(/\?$/,'').replace(/^./,c=>c.toUpperCase());
 return `<div class="ideacard"><span class="ictile">${ic('Build/'+r.build,'s28')}</span><span class="grow col"><span class="title-sm">${esc(parent())}’s idea</span><span class="body-sm muted">${esc(t)}</span></span><button class="round small" data-act="speak" data-arg="${esc(parent()+"'s idea. "+t)}" aria-label="Read it out loud">${ic('UI/Speaker')}</button>${ic('UI/Chevron right','s20')}</div>`}
let preview=null;
SCREENS['k/build']=arg=>{const [name0,mode]=(arg||'').split('/');const name=name0||'Crayon Crew';const d=BUILDS[name]||BUILDS['Crayon Crew'];const st=S.builds[name];const ready=st==='ready'||st==='built'||st==='sent';
 if(mode==='idea'&&!S.retryIdea)S.retryIdea={build:name,note:'Can you add a stick for the birds to stand on?'};
 const pinned=S.retryIdea&&S.retryIdea.build===name;
 const row=([n,icn,x],home)=>{const miss=!ready&&(x==='tin'||x==='bottle'||x==='bottles');const state=miss?`<span class="state" style="color:var(--orange)">${needText(name).replace(/^(\d+) more.*/,'$1 more')}</span>`:x==='opt'?'<span class="state muted">Optional</span>':x==='gu'?'<span class="state" style="color:var(--orange-ink)">Grown-up only</span>':home?'<span class="state muted">Find it at home</span>':`<span class="state green">${ic('Status/Check badge')}In your shed</span>`;
  return `<div class="ingr ${miss?'missing':''}"><span class="pic">${ic(icn)}</span><span class="name">${esc(n)}</span>${state}</div>`};
 /* Proposal 1 (GB1): a 10 s preview where Sprout shows the build, Crayon Crew first */
 /* Proposal 1 / Batch 42: Watch it first. The build's GIF plays with Sprout's voice (playing, then watch again). Every build has one; the prototype animates Crayon Crew. */
 const hero=previewHero(name,'page');
 const tag=band()==='9-12'&&d.tag912?d.tag912:d.tag;
 return `<div class="screen"><div class="top-space"></div>${ktop(name)}<div class="scroll"><div class="col gap12 pad" style="padding-bottom:20px">${pinned?ideaCard():''}${hero}
 <div class="body-md">${esc(tag)}</div><div class="row gap8" style="flex-wrap:wrap"><span class="info-chip">${ic('UI/Steps')}4 steps</span><span class="info-chip">${ic('UI/Clock')}About ${d.min||10} min</span><span class="info-chip">${ic('UI/Star')}Ages 5 to 12</span></div>
 <div class="gu-note">${esc(d.guNote)}<span class="hand">${ic('UI/Hand')}</span></div>
 ${!ready?`<div class="gu-note" style="background:var(--yellow);color:var(--cocoa)">Find ${needText(name)} to build this</div>`:''}
 <div class="display-md" style="margin-top:6px">What you need</div>${d.have.map(([g,rows])=>`<div class="label-md muted">${g}</div>${rows.map(r=>row(r,g==='From home')).join('')}`).join('')}</div></div>
 <div class="col gap8 pad" style="padding-bottom:22px;padding-top:8px">${ready||pinned?btn('Start building',{act:'startBuild',arg:name}):btn('Scan '+(name==='Pencil pot'?'a tin can':'a plastic bottle'),{go:'k/scan'})}${ready||pinned?'':btn('Back',{style:'secondary',act:'back'})}</div></div>`};
let pvTimer=null,pvDone=false;
const PV_LINES={'Crayon Crew':['First, a grown-up checks your pot.','Draw a label if you like.','Then move your crayons in!'],'Pencil pot':['You found the tin can.','A grown-up checks the edges.','Let’s build it!']};
function pvLine(name){const l=PV_LINES[name]||['Watch how it’s made.','Then build it!'];return l[Math.min(l.length-1,Math.floor((preview||0)/(100/l.length)))]}
function previewHero(name,where){const on=!!preview,done=pvDone&&!on;
 return `<div class="hero preview ${on?'on':''} ${done?'done':''}">${on?`<span class="pvart">${name==='Crayon Crew'?ic(STEPS[Math.min(STEPS.length-1,Math.floor(preview/(100/STEPS.length)))].pic,'s96'):ic('Build/'+name,'s96')}</span>`:ic('Build/'+name,'s96')}
  <button class="pplay ${on?'corner':''}" data-act="preview" data-arg="${esc(name)}" aria-label="${on?'Pause':done?'Watch again':'Watch it first'}">${ic(on?'UI/Pause':done?'UI/Refresh':'UI/Play')}</button>${on||done?`<div class="pbar"><i style="width:${done?100:preview}%"></i></div>`:''}</div>
 <span class="watchchip">${ic(on?'UI/Speaker':'UI/Play','s16')}${on?'Sprout: '+esc(pvLine(name)):done?'Watch again · 10 s':(where==='sheet'?'Sprout tells you how':'Watch it first · 10 s · Sprout tells you how')}</span>`}
ACTIONS.preview=name=>{name=name||S.currentBuild||'Crayon Crew';if(pvTimer){clearInterval(pvTimer);pvTimer=null;preview=null;pvDone=false;rerenderPv();return}preview=1;pvDone=false;speak(`Watch Sprout make a ${name}. `+(PV_LINES[name]||['Then build it!']).join(' '));rerenderPv();
 pvTimer=setInterval(()=>{preview+=5;if(!document.querySelector('.hero.preview')||preview>=100){clearInterval(pvTimer);pvTimer=null;preview=null;pvDone=!!document.querySelector('.hero.preview');rerenderPv();return}const i=document.querySelector('.pbar i');if(i)i.style.width=preview+'%';const c=document.querySelector('.watchchip');if(c&&c.lastChild)c.lastChild.textContent='Sprout: '+pvLine(name)},500)};
/* S3p: after a scan, watch what you can make (sheet over the scan result) */
function rerenderPv(){if(EC.overlay&&document.querySelector('.sheet .hero.preview'))sheet('buildPreview',pvSheetFor);else render()}
let pvSheetFor='Pencil pot';
ACTIONS.watchBuild=b=>{pvSheetFor=b;preview=null;pvDone=false;sheet('buildPreview',b);setTimeout(()=>ACTIONS.preview(b),250)};
SHEETS.buildPreview=b=>`<div class="display-lg center">${esc(b)}</div>${previewHero(b,'sheet')}<div class="col gap8">${btn(S.builds[b]==='ready'?'Build it':'See '+b,{act:'sheetGo',arg:'k/build/'+b})}${btn('Back to my scan',{style:'secondary',act:'pvClose'})}</div>`;
ACTIONS.pvClose=()=>{if(pvTimer){clearInterval(pvTimer);pvTimer=null}preview=null;pvDone=false;closeOverlay()};
ACTIONS.forGrownups=()=>sheet('grownups');
SHEETS.grownups=()=>`<div class="gu-note" style="font:700 18px/22px var(--f-display)"><span class="hand" style="margin:0">${ic('UI/Hand')}</span>For grown-ups</div>
 <div class="col gap8"><div class="body-md-bold">Check the item</div><div class="body-md muted" style="font-size:15px">Use an empty, clean, dry yoghurt pot with a broad base and smooth, unbroken rim. Remove the foil lid completely. Choose short crayons that stick out above the rim.</div>
 <div class="body-md-bold">Get ready</div><div class="body-md muted" style="font-size:15px">Wash, dry and inspect the pot. The label is optional. Keep scissors with you. Use child-suitable paper glue only on the paper overlap.</div></div>
 <div class="offline" style="background:var(--orange-tint);color:var(--orange-ink)">${ic('UI/Lock','s20')}The code only unlocks this step. Please stay close while ${esc(kidName())} builds.</div>${btn('Type the grown-up code',{act:'sheetGo',arg:'k/gucode'})}`;
ACTIONS.startBuild=name=>{if(S.retryIdea&&S.retryIdea.build===name){S.currentBuild=name;go('k/step/idea');return}
 if(name!=='Crayon Crew'){closeOverlay();toast(`Only Crayon Crew has steps in this prototype`,'UI/Steps');return}S.currentBuild=name;S.buildStep=1;S.stepUnlocked=false;go('k/step/1')};
if(EC.PV&&EC.PV.steps)STEPS.splice(0,STEPS.length,...EC.PV.steps);
/* Step and quiz top: close + pill, progress on its own row */
function stepTop(label,segs,on,close){return `<div class="steptop"><div class="trow">${round('UI/Close',close||'data-act="quitBuild"',{label:'Close'})}${pill()}</div><div class="stepprog">${label}<div class="segs">${Array.from({length:segs},(_,i)=>`<i class="${i<on?'on':''}"></i>`).join('')}</div></div></div>`}
const PERCH={title:'Add the perch',text:'Push the stick through the bottle, just under the hole.',pic:'Build/Bird feeder'};
SCREENS['k/step']=n=>{if(n==='idea'){const s=(S.currentBuild==='Bird feeder'||!S.currentBuild)?PERCH:{title:STEPS[STEPS.length-1].title,text:STEPS[STEPS.length-1].text,pic:STEPS[STEPS.length-1].pic};return `<div class="screen"><div class="top-space"></div>${stepTop(`Step ${STEPS.length} of ${STEPS.length}`,STEPS.length,STEPS.length)}<div class="scroll"><div class="col gap12 pad" style="padding-top:12px;padding-bottom:16px">${ideaCard()}<div class="stepcard"><div class="gif">${ic(s.pic,'s120')}</div><div class="display-lg">${s.title}</div><div class="body-md" style="font-weight:600">${s.text}</div></div>
 <div class="stepnav">${btn('Back',{style:'secondary',act:'back'})}${btn('I made it!',{act:'madeIt'})}</div></div></div></div>`}
 /* Batch 41: any number of steps. The bar follows STEPS.length (DS Step progress, Steps 2 to 8). */
 const T=STEPS.length;n=Math.min(T,Math.max(1,+n||1));const s=STEPS[n-1];S.buildStep=n;if(n>1)S.inProgress=true;
 const locked=s.gu&&!S.stepUnlocked&&!EC.EMBED;const unlocked=s.gu&&S.stepUnlocked&&!locked;
 const text=locked?'This step needs a grown-up. Go and get one, then show them this screen.':(band()==='9-12'||(EC.PV&&EC.PV.ages==='9-12'))&&s.text912?s.text912:s.text;
 const main=n===T?'I made it!':s.opt&&n===2?'Done, next':unlocked?'All done, next':'Next';
 return `<div class="screen"><div class="top-space"></div>${stepTop(`Step ${n} of ${T}`,T,n)}
 <div class="scroll"><div class="col gap12 pad" style="padding-top:12px;padding-bottom:16px">${unlocked?`<span class="unlocked-chip">${ic('UI/Hand','s16')}Unlocked by a grown-up</span>`:''}<div class="stepcard"><div class="gif">${s.img?`<img src="${esc(s.img)}" alt="" style="width:100%;height:100%;object-fit:contain">`:ic(s.pic,'s120')}</div>
 ${s.gu?`<span class="gu-chip"><span class="hand">${ic('UI/Hand')}</span>${unlocked?'Do this together':'With a grown-up'}</span>`:''}${s.opt?`<span class="opt-chip"><span class="star">${ic('UI/Star')}</span>You can skip this one</span>`:''}
 <div class="display-lg">${esc(s.title)}</div><div class="body-md" style="font-weight:600">${esc(text)}</div></div>
 ${locked?`${btn('My grown-up is here',{act:'guHere'})}${btn('Back',{style:'secondary',act:'back'})}<button class="link" data-act="guLater">No grown-up right now? Save it for later</button>`:`<div class="stepnav">${btn('Back',{style:'secondary',act:n===1?'back':'stepGo',arg:n-1})}${btn(main,{act:n===T?'madeIt':'stepGo',arg:n+1})}</div>`}
 ${s.opt?`<button class="link" data-act="stepGo" data-arg="${(STEPS.findIndex((x,i)=>i>=n&&!x.opt)+1)||T}">Skip this step</button>`:''}</div></div></div>`};
ACTIONS.stepGo=n=>go('k/step/'+n,{replace:true});
/* GB2 > GB3 > GB3b: a step-only grown-up code (set by the parent in setup, changed in Account). Never the parent PIN. */
ACTIONS.guHere=()=>{S.guWaiting=null;go('k/build/'+(S.currentBuild||'Crayon Crew'));setTimeout(()=>sheet('grownups'),60)};
ACTIONS.guLater=()=>{S.guWaiting=S.currentBuild||'Crayon Crew';toast('Saved. It waits on your Garden.','UI/Garden');go('k/garden')};
let guBuf='',guErr=false;
/* GB3c wrong code, GB3d too many tries: 5 wrong locks it for 5 minutes and the parent gets one push (PZ2b). Numbers to confirm (Q7). AI2 uses the same code to approve in person. */
SCREENS['k/gucode']=mode=>{const approve=mode==='approve';const locked=Date.now()<(S.guLockUntil||0);
 const msg=locked?'Too many tries. Wait 5 minutes, or save it for later.':guErr?"That's not the code. Try again.":approve?`Grown-up: type your code to see ${kidName()}’s ${S.currentBuild||'Crayon Crew'}.`:'Type the code to unlock step 1. It only works for this step.';
 return {html:`<div class="screen"><div class="top-space"></div><div style="padding:0 16px">${round('UI/Arrow left','data-act="guBack"',{label:'Back'})}</div><div class="scroll col gap16 center" style="padding-top:8px"><div class="lockdisc">${ic('UI/Lock','s32')}</div><div class="display-lg">Grown-up code</div>
 <div class="body-md ${guErr||locked?'':'muted'} pad" style="max-width:330px;${guErr||locked?'color:var(--danger)':''}">${msg}</div>
 <div class="pin-dots ${guErr?'shake':''}">${[0,1,2,3].map(i=>`<i class="${guErr?'err':i<guBuf.length?'on':''}"></i>`).join('')}</div>
 <div class="pinpad" style="margin-top:8px;${locked?'opacity:.45;pointer-events:none':''}">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" data-act="gu" data-arg="${n}">${n}</button>`).join('')}<span class="key blank"></span><button class="key" data-act="gu" data-arg="0">0</button><button class="key" data-act="gu" data-arg="del" aria-label="Delete">⌫</button></div>
 ${locked?`<div class="pad fill" style="margin-top:8px">${btn('Save it for later',{style:'secondary',act:approve?'aiNo':'guLater'})}</div>`:''}</div></div>`,
 after(){if(locked)later(Math.min(2147000000,S.guLockUntil-Date.now()+50),()=>{S.guTries=0;render()})}}};
ACTIONS.guBack=()=>{guBuf='';guErr=false;back(location.hash.includes('approve')?'k/ask-grownup':'k/step/1')};
ACTIONS.gu=k=>{if(Date.now()<(S.guLockUntil||0))return;guErr=false;if(k==='del')guBuf=guBuf.slice(0,-1);else if(guBuf.length<4)guBuf+=k;render();
 if(guBuf.length===4)setTimeout(()=>{const approve=location.hash.includes('approve');
  if(guBuf===S.guCode){guBuf='';S.guTries=0;if(approve){go('k/ai-react',{replace:true});return}S.stepUnlocked=true;S.guWaiting=null;toast('Step 1 unlocked','UI/Lock');go('k/step/1',{replace:true})}
  else{guBuf='';S.guTries=(S.guTries||0)+1;if(S.guTries>=5){S.guLockUntil=Date.now()+5*60000;S.codeLockedPush=true;guErr=false}else guErr=true;render()}},250)};
ACTIONS.quitBuild=()=>{S.inProgress=true;toast('Saved. Pick up where you left off.','UI/Garden');go('k/garden')};
ACTIONS.madeIt=()=>{S.buildStep=0;S.stepUnlocked=false;S.inProgress=false;S.sparks+=10;S.garden=Math.min(100,S.garden+10);
 if(S.retryIdea&&S.retryIdea.build===S.currentBuild){go('k/made');return}go(S.a1&&(BUILDS[S.currentBuild]||{}).outside?'k/where':'k/made')};
let where=null;
SCREENS['k/where']=()=>`<div class="screen"><div class="top-space"></div><div class="row" style="padding:0 16px;justify-content:flex-end">${pill()}</div><div class="scroll col gap20 pad center" style="padding-top:24px">${sprout('Talk A',96)}<div class="display-lg">Where will your ${esc(S.currentBuild)} live?</div>
 <div class="row gap12 fill"><button class="action-tile ${where==='out'?'selected':''}" data-act="where" data-arg="out"><span class="disc">${ic('Plant/Sprout')}</span>Outside</button><button class="action-tile ${where==='in'?'selected':''}" data-act="where" data-arg="in"><span class="disc">${ic('UI/Home')}</span>Inside</button></div>
 <div class="body-md muted">Outside builds can bring a visitor to your garden!</div></div><div class="pad" style="padding-bottom:28px">${btn('Next',{go:'k/made',disabled:!where})}</div></div>`;
ACTIONS.where=v=>{where=v;render()};
/* Full-screen moments: top row pinned, content centred, buttons at the bottom */
function moment(inner,bottom,o={}){return `<div class="screen"><div class="top-space"></div><div class="row" style="padding:0 16px;justify-content:flex-end;min-height:44px;flex:none">${o.noPill?'':pill()}</div><div class="scroll col center gap16 pad momentc">${inner}</div><div class="col gap12 pad" style="padding-bottom:34px;padding-top:8px">${bottom}</div></div>`}
SCREENS['k/made']=()=>{const b=S.currentBuild||'Crayon Crew';const idea=S.retryIdea&&S.retryIdea.build===b;
 return {after(){EC.burst()},html:moment(`${confetti()}${sprout('Happy',120)}<div class="display-xl">You made it!</div>
 <div class="photo-frame"><div class="ph">${ic('Build/'+b,'s64')}</div></div><span class="sparks sm">${ic('UI/Sparks')}+10</span><div class="body-md" style="font-weight:600">${idea?`You earned 10 sparks! Show ${parent()} your ${esc(b)} ${b==='Bird feeder'?'with its new perch':'with your change'}.`:`You earned 10 sparks! Show ${parent()} your ${esc(b)} for 10 more.`}</div>`,
 `${btn('Take a photo',{icon:'UI/Camera',go:idea?'k/photo':'k/ask-grownup'})}${btn('Later',{style:'secondary',act:'madeLater'})}`)}};
ACTIONS.madeLater=()=>{S.builds[S.currentBuild]='built';if(S.retryIdea&&S.retryIdea.build===S.currentBuild)S.retryIdea=null;go('k/garden')};

/* AI · Approve in person (Proposal 3, K15): a grown-up who is there sees it now, with the step-only code */
SCREENS['k/ask-grownup']=()=>{const b=S.currentBuild||'Crayon Crew';return moment(`${sprout('Talk A',120)}<div class="display-xl" style="font-size:34px">Is a grown-up with you?</div><div class="photo-frame"><div class="ph">${ic('Build/'+b,'s64')}</div></div><div class="body-md" style="font-weight:600">They can see your ${esc(b)} now and say well done.</div>`,
 `${btn('Yes, they’re here',{act:'aiYes'})}${btn('No, I’ll take a photo',{style:'secondary',act:'aiNo'})}`)};
ACTIONS.aiYes=()=>{guBuf='';guErr=false;go('k/gucode/approve')};
ACTIONS.aiNo=()=>go('k/photo');
let aiReact='Proud of you!';
SCREENS['k/ai-react']=()=>{const b=S.currentBuild||'Crayon Crew';return `<div class="screen"><div class="top-space"></div>${EC.topbar(`${kidName()}’s ${b}`,'k/ask-grownup')}<div class="scroll"><div class="col gap12 pad"><div class="hero" style="height:220px">${ic('Build/'+b,'s120')}</div><div class="body-md">${esc(kidName())} made it with you here. Send a well done.</div>
 <div class="title-md" style="margin-top:6px">Send a reaction</div><div class="row gap8" style="flex-wrap:wrap">${['Proud of you!','Amazing!','So creative!','Well done!'].map(r=>`<button class="chip ${aiReact===r?'sel':''}" data-act="aiPick" data-arg="${r}">${r}</button>`).join('')}</div></div></div>
 <div class="col gap8 pad" style="padding-bottom:28px;padding-top:8px">${btn('Say well done',{act:'aiApprove'})}${btn('Not this time',{style:'secondary',go:'k/ai-idea'})}</div></div>`};
ACTIONS.aiPick=r=>{aiReact=r;render()};
ACTIONS.aiApprove=()=>{const b=S.currentBuild||'Crayon Crew';S.builds[b]='built';S.sparks+=10;S.garden=Math.min(100,S.garden+10);S.done.unshift({kid:kidName(),build:b,when:'Today · Approved in person'});go('k/ai-done',{replace:true})};
SCREENS['k/ai-done']=()=>{const b=S.currentBuild||'Crayon Crew';return {after(){EC.burst()},html:moment(`${confetti()}${sprout('Happy',104)}<div class="display-xl" style="font-size:34px">Well done, ${esc(kidName())}!</div><span class="reaction">${ic('UI/Star')}${esc(aiReact)}</span>
 <div class="body-lg">${esc(parent())} saw your ${esc(b)} with you. It’s on your shelf now.</div><span class="sparks sm">${ic('UI/Sparks')}+10 more</span>`,btn('See my Garden',{go:'k/garden'}))}};
/* AI3 "Not this time": the same idea picker as the parent zone (AP3); the child then sees R6 */
let aiIdeas=[false,false,false];
SCREENS['k/ai-idea']=()=>{const b=S.currentBuild||'Crayon Crew';const opts=window.PARENT_IDEAS?PARENT_IDEAS(b):[['Try the last step again','Can you try the last step again?']];const any=aiIdeas.some(Boolean);
 return `<div class="screen"><div class="top-space"></div>${EC.topbar('Not this time')}<div class="scroll"><div class="col gap16 pad"><div class="display-lg">Help ${esc(kidName())} try again</div><div class="body-md muted">Pick one or more ideas. ${esc(kidName())} will see them now.</div>
 ${opts.map(([t],j)=>`<button class="check ${aiIdeas[j]?'on':''}" data-act="aiIdea" data-arg="${j}"><span class="box">${aiIdeas[j]?ic('UI/Check'):''}</span><span>${esc(t)}</span></button>`).join('')}${any?'':`<div class="body-sm muted">Pick an idea to send it.</div>`}</div></div>
 <div class="col gap8 pad" style="padding-bottom:28px;padding-top:8px">${btn(`Send to ${kidName()}`,{act:'aiSendIdea',disabled:!any})}</div></div>`};
ACTIONS.aiIdea=j=>{aiIdeas=aiIdeas.map((v,k)=>k===+j?!v:v);render()};
ACTIONS.aiSendIdea=()=>{const b=S.currentBuild||'Crayon Crew';const opts=PARENT_IDEAS(b).map(x=>x[1]);const note=opts.filter((_,k)=>aiIdeas[k]).join(' ')||opts[0];aiIdeas=[false,false,false];S.kidRetry={build:b,note};go('k/retry',{replace:true})};

/* R · Share it */
SCREENS['k/photo']=()=>{const b=S.currentBuild||'Bird feeder';return {light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({noPill:true,close:'data-act="back"'})}<div class="stage">${stageObj('Build/'+b)}${vf()}</div>
 <div class="hint-chip">Just the build, no people</div><div class="cam-bottom"><div class="row gap8">${sprout('Talk A',64)}<div class="bubble multi row gap8">${guBadge()}${esc(parent())} sees this photo first.</div></div><button class="shutter" data-act="shootBuild" aria-label="Take the photo">${ic('UI/Camera')}</button></div></div>`}};
ACTIONS.shootBuild=()=>{document.querySelector('.device').insertAdjacentHTML('beforeend','<div class="flash"></div>');setTimeout(()=>document.querySelector('.flash')?.remove(),400);go('k/photo-check',{replace:true})};
SCREENS['k/photo-check']=()=>{const b=S.currentBuild;return {light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({noPill:true,close:'data-act="back"'})}<div class="stage">${stageObj('Build/'+b)}${vf()}</div>${msgCard('Blink','Checking your build…','Looking closely…')}</div>`,
 after(){later(1600,()=>{if(S.nextPhoto==='person'){S.nextPhoto='ok';go('k/photo-blocked',{replace:true});return}
  if(S.retryIdea&&S.retryIdea.build===b)S.retryIdea=null;
  S.sentBuild=b;S.builds[b]='sent';S.approvals=S.approvals.filter(a=>!(a.kid===kidName()&&a.build===b));S.approvals.unshift({kid:kidName(),build:b,when:'Today, just now',ago:'Just now',outside:where==='out'||!!(BUILDS[b]||{}).outside});
  S.whatHappened=S.whatHappened||'Tin can';go('k/sent',{replace:true})})}}};
SCREENS['k/photo-blocked']=()=>({light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({noPill:true,close:'data-go="k/garden"'})}<div class="stage">${stageObj('Build/'+S.currentBuild)}${vf()}</div>${msgCard('Surprised',"Let's take it again",'I can only see things, not people. Take a photo of just your build.',['Take it again',{go:'k/photo'}])}</div>`});
/* R3 > WH2: after sending, Sprout asks what happened to the treasure */
SCREENS['k/sent']=()=>{const b=S.sentBuild||S.currentBuild||'Bird feeder';return moment(`${sprout('Happy',120)}<div class="display-xl" style="font-size:34px">Sent to ${parent()}!</div>
 <div class="photo-frame"><div class="ph">${ic('Build/'+b,'s64')}</div></div><div class="body-lg">${parent()} will look at your ${esc(b)} soon.</div>`,btn('Back to my Garden',{go:S.whatHappened?'k/garden/recycled':'k/garden'}))};
SCREENS['k/approved']=()=>{const c=S.kidCelebrate||{build:'Bird feeder',reaction:'Proud of you!',outside:true};
 return {after(){EC.burst()},html:moment(`${confetti()}${sprout('Happy',104)}<div class="display-xl" style="font-size:34px">${parent()} loved it!</div>
 <div class="photo-frame"><div class="ph">${ic('Build/'+c.build,'s64')}</div></div><span class="reaction">${ic('UI/Star')}${esc(c.reaction)}</span>
 <div class="body-lg">${c.outside?`Your ${esc(c.build)} is outside. Watch your Garden for a visitor!`:`Your ${esc(c.build)} is on your shelf.`}</div><span class="sparks sm">${ic('UI/Sparks')}+10 more</span>`,btn('See my Garden',{act:'seeGarden'}))}};
ACTIONS.seeGarden=()=>{const c=S.kidCelebrate;S.kidCelebrate=null;if(c&&c.outside){S.visitorArrived=true;go('k/garden/visitor')}else go('k/garden')};
SCREENS['k/retry']=()=>{const r=S.kidRetry||S.ideaWaiting||{build:'Bird feeder',note:'Can you add a stick for the birds to stand on?'};
 return moment(`${sprout('Talk A',104)}<div class="display-xl" style="font-size:32px">Let's try once more</div>
 <div class="photo-frame"><div class="ph">${ic('Build/'+r.build,'s64')}</div></div><div class="body-lg">${parent()} has an idea for your ${esc(r.build)}.</div><div class="body-lg" style="color:var(--orange-ink)">"${esc(r.note)}"</div>`,
 `${btn('Try it now',{act:'retryBuild'})}${btn('Later',{style:'secondary',act:'retryLater'})}`)};
/* K6 Try it now: the build opens with the idea pinned (TI1), then the step (TI2), You made it (TI3), photo for Hannah */
ACTIONS.retryBuild=()=>{const r=S.kidRetry||S.ideaWaiting||{build:'Bird feeder',note:'Can you add a stick for the birds to stand on?'};S.kidRetry=null;S.ideaWaiting=null;S.retryIdea=r;S.currentBuild=r.build;go('k/build/'+r.build+'/idea')};
ACTIONS.retryLater=()=>{const r=S.kidRetry||S.ideaWaiting;S.kidRetry=null;if(r)S.ideaWaiting=r;toast(`${parent()}'s idea waits on your Garden`,'UI/Garden');go('k/garden/x')};

/* L · Learn */
const LEARN=['Tin can','Plastic bottle','Bottle top','Cardboard box'];
function lp(m){return S.learn[m]||(S.learn[m]={video:false,quiz:false,story:false})}
function learnRow(m){const p=lp(m);return `<button class="learnrow" data-go="k/path/${m}"><span class="pic">${ic('Material/'+m)}</span><span class="name">${esc(m)}</span><span class="mini3"><i class="${p.video?'done':''}">${ic('UI/Video')}</i><i class="${p.quiz?'done':''}">${ic('UI/Quiz')}</i><i class="${p.story?'done':''}">${ic('UI/Headphones')}</i></span></button>`}
/* L1 · Learn home = LH2 big cards (Dahaba, 15 Nov) */
const TINT={'Tin can':'#CDE9F7','Plastic bottle':'#E3F2DA','Bottle top':'#FCE6D4','Cardboard box':'#F6EBD8','Egg box':'#DDEFC8','Newspaper':'#F6EBD8'};
const STEPNAME=[['video','1 · What is it?'],['quiz','2 · What does it become?'],['story','3 · How it helps wildlife']];
function learnCard(m){const p=lp(m);const n=[p.video,p.quiz,p.story].filter(Boolean).length;const nx=STEPNAME.find(([k])=>!p[k]);
 const line=n===3?'Expert! All 3 done':(n?'Next: ':'Start: ')+nx[1];
 return `<button class="lcard" data-go="k/path/${m}"><span class="lpic" style="background:${TINT[m]||'#F6EBD8'}">${ic('Material/'+m,'s64')}</span><span class="grow col gap8"><span class="display-md">${esc(m)}</span><span class="lbar">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</span><span class="body-sm muted">${line}</span></span><span class="lplay ${S.offline?'off':''}">${ic(n===3?'UI/Star':'UI/Play')}</span></button>`}
function soonCard(m){return `<button class="lcard soon" data-go="k/path/${m}"><span class="lpic" style="background:${TINT[m]||'#F6EBD8'}">${ic('Material/'+m,'s64')}</span><span class="grow col gap8"><span class="display-md">${esc(m)}</span><span class="body-sm muted">Videos are coming soon</span></span></button>`}
function lockedCard(){return `<button class="lcard locked" data-go="k/scan"><span class="lpic">${ic('UI/Lock','s32')}</span><span class="grow col gap8"><span class="display-md muted">Something new</span><span class="body-sm muted">Scan a new treasure to unlock it</span></span><span class="lplay">${ic('UI/Camera')}</span></button>`}
SCREENS['k/learn']=()=>{
 if(S.firstDay)return `<div class="screen"><div class="top-space"></div>${kidHeader()}<div class="grow col center gap24 pad">${sproutBubble('Wave up','Scan a treasure to unlock its videos!',96)}${btn('Scan something',{icon:'UI/Camera',go:'k/scan'})}</div>${tabbar('Learn')}</div>`;
 const started=LEARN.find(m=>{const p=lp(m);const n=[p.video,p.quiz,p.story].filter(Boolean).length;return n>0&&n<3})||'Tin can';const p=lp(started);const nx=STEPNAME.find(([k])=>!p[k]);
 const found=Object.keys(S.shelf);const withPath=LEARN.filter(m=>found.includes(m)||m==='Tin can');const soon=found.filter(m=>!LEARN.includes(m));
 return `<div class="screen"><div class="top-space"></div>${kidHeader()}<div class="scroll"><div class="col gap12 pad" style="padding-bottom:20px">
 ${S.offline?`<div class="offline">${ic('UI/Wifi off')}No internet. Videos and stories need it. Your progress is saved.</div>`:nx?`<button class="keepgoing" data-go="k/${nx[0]}/${started}"><span class="thumb">${ic('Material/'+started,'s36')}</span><span class="grow col"><span class="label-md">Keep going · ${esc(started)}</span><span class="title-md">${nx[1]}</span></span><span class="lplay">${ic('UI/Play')}</span></button>`:''}
 ${withPath.map(learnCard).join('')}${soon.map(soonCard).join('')}${found.length<12?lockedCard():''}${S.offline?btn('Try again',{style:'secondary',act:'retry'}):''}</div></div>${tabbar('Learn')}</div>`};
/* L2 · Learn path = LP2 trail (Dahaba, 15 Nov) */
/* K5: a step with no content yet shows "Coming soon" (Plastic bottle step 3) */
const SOON_STEP={'Plastic bottle':'story'};
SCREENS['k/path']=m=>{m=m||'Tin can';const soonPath=!LEARN.includes(m);const p=soonPath?{video:false,quiz:false,story:false}:lp(m);const soonK=SOON_STEP[m];const nextKey=['video','quiz','story'].find(k=>!p[k]&&k!==soonK);const all=!['video','quiz','story'].find(k=>!p[k]);
 const STOPS=[['video','1 · Watch','What is it?','UI/Video'],['quiz','2 · Play','What does it become?','UI/Quiz'],['story','3 · Listen',`How it helps wildlife`,'UI/Headphones']];
 const rows=STOPS.map(([k,lab,title,icn],i)=>{const soonStop=k===soonK;if(soonStop)lab='3 · Coming soon';const st=p[k]?'done':soonStop?'todo soonstop':k===nextKey?'next':'todo';const right=i%2===1;
  const stop=`<button class="tstop ${st}" data-act="${soonPath||soonStop?'soonStop':'openStop'}" data-arg="${k}/${m}" aria-label="${esc(lab+': '+title)}"><span class="tdisc">${ic(st==='done'?'UI/Check':icn)}</span><span class="tlabel"><span class="label-sm muted">${lab}</span><span class="title-sm">${esc(title)}</span></span></button>`;
  const buddy=st==='next'&&!soonPath?`<div class="tbuddy">${sprout('Talk A',48)}<div class="bubble">Tap to play!</div></div>`:'';
  return `<div class="trow ${right?'right':''}">${right?buddy+stop:stop+buddy}</div>`}).join('');
 return {html:`<div class="screen"><div class="top-space"></div>${ktop(m)}<div class="scroll"><div class="pad" style="padding-bottom:20px">${soonPath?`<div class="soonnote" style="margin:0 0 14px">${sprout('Talk A',56)}<div class="col gap4"><div class="title-md">Coming soon!</div><div class="body-sm" style="font-weight:600">Videos about ${esc(m.toLowerCase()+(/x$/.test(m)?'es':'s'))} are on their way. Scan something else to learn now.</div></div></div>`:''}<div class="trail ${soonPath?'soon':''}"><svg class="tpath" aria-hidden="true"><path/></svg>${rows}
 <button class="texpert ${all?'won':''}" ${all?`data-go="k/expert/${m}"`:''}><span class="tdisc sm">${ic('UI/Star')}</span><span class="grow col"><span class="title-md">${esc(m)} expert</span><span class="body-sm muted">${all?'You did it! +10 sparks':soonK?'Step 3 is on its way':'Finish all 3 to win +10 sparks'}</span></span>${all?'':ic('UI/Lock','s20')}</button></div></div></div>${tabbar('Learn')}</div>`,
 after(app){const tr=app.querySelector('.trail');if(!tr)return;const draw=()=>{const b=tr.getBoundingClientRect();const pts=[...tr.querySelectorAll('.tdisc:not(.sm)')].map(d=>{const r=d.getBoundingClientRect();return [r.left-b.left+r.width/2,r.top-b.top+r.height/2]});
  let dp=`M ${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];const my=(y0+y1)/2;dp+=` C ${x0} ${my} ${x1} ${my} ${x1} ${y1}`}
  const svg=tr.querySelector('.tpath');svg.setAttribute('width',b.width);svg.setAttribute('height',b.height);svg.querySelector('path').setAttribute('d',dp)};requestAnimationFrame(draw)}}};
ACTIONS.soonStop=()=>toast('Coming soon! Scan something else to learn now.','UI/Clock');
ACTIONS.openStop=a=>{if(S.offline&&a.split('/')[0]!=='quiz'){toast('Videos and stories need the internet','UI/Wifi off');return}go('k/'+a)};
function media(kind,m){return `<div class="media"><div class="track"><i id="trk" style="width:${lp(m)[kind]?100:0}%"></i></div><button class="play" data-act="play" data-arg="${kind}/${m}" aria-label="Play">${ic('UI/Play')}</button></div>`}
let playing=null;
ACTIONS.play=(a,el)=>{const [kind,m]=a.split('/');if(playing){clearInterval(playing);playing=null;el.innerHTML=ic('UI/Play');return}el.innerHTML=ic('UI/Pause');let w=parseFloat(document.getElementById('trk').style.width)||0;if(w>=100)w=0;
 playing=setInterval(()=>{w+=4;const t=document.getElementById('trk');if(!t){clearInterval(playing);playing=null;return}t.style.width=w+'%';if(w>=100){clearInterval(playing);playing=null;finish(kind,m)}},200)};
function finish(kind,m){const p=lp(m);const was=p[kind];p[kind]=true;if(!was){S.sparks+=5;S.garden=Math.min(100,S.garden+5)}
 if(p.video&&p.quiz&&p.story&&!was){go('k/expert/'+m,{replace:true});return}toast(was?'Well done!':'+5 sparks. Well done!');back('k/path/'+m)}
SCREENS['k/video']=m=>{m=m||'Tin can';return `<div class="screen"><div class="top-space"></div>${ktop('1 · What is it?')}<div class="pad"><div class="video">${ic('Material/'+m,'s120')}</div>${media('video',m)}<div class="label-md muted center" style="margin-top:14px">Captions on · +5 sparks when you finish</div></div></div>`};
SCREENS['k/story']=m=>{m=m||'Tin can';return `<div class="screen"><div class="top-space"></div>${ktop('3 · How it helps wildlife')}<div class="pad col gap16"><div class="video" style="background:#cde9f7;height:260px">${ic('Material/'+m,'s120')}</div><div class="display-md center">A story about ${esc(m.toLowerCase())}s</div>${media('story',m)}<div class="label-md muted center">+5 sparks when you finish</div></div></div>`};
const QUIZ=[['What can an old tin can become?',[['A new can','Material/Tin can',1],['A tree','Build/Plant Pal',0]],'Yes! Tins come back again and again.'],
 ['What do you do first?',[['Rinse it','UI/Refresh',1],['Throw it away','UI/Trash',0]],'Yes! A clean tin is easier to recycle.'],
 ['Who checks sharp edges?',[['A grown-up','UI/Hand',1],['Nobody','UI/Close',0]],'Yes! Sharp lids are for grown-ups.']];
if(EC.PV&&EC.PV.quiz)QUIZ.splice(0,QUIZ.length,...EC.PV.quiz);
let quiz={q:Math.min(QUIZ.length-1,(EC.PV&&EC.PV.q)||0),pick:null};
SCREENS['k/quiz']=m=>{m=m||'Tin can';const [qq,ans,ok]=QUIZ[quiz.q];const picked=quiz.pick!==null;const right=picked&&ans[quiz.pick][2];
 return `<div class="screen"><div class="top-space"></div><div class="steptop"><div class="trow">${round('UI/Close','data-act="quitQuiz"',{label:'Close'})}${pill()}</div><div class="title-md center">2 · What does it become?</div><div class="stepprog">Question ${quiz.q+1} of ${QUIZ.length}<div class="segs" style="width:120px">${QUIZ.map((_,i)=>i).map(i=>`<i class="${i<=quiz.q?'on':''}"></i>`).join('')}</div></div></div>
 <div class="scroll"><div class="col gap20 pad" style="padding-top:20px"><div class="display-lg center">${esc(qq)}</div><div class="quiz">${ans.map((a,i)=>`<button class="qa ${picked?(a[2]?'correct':i===quiz.pick?'wrong':''):''}" data-act="answer" data-arg="${i}">${ic(a[1])}${esc(a[0])}${picked&&a[2]?`<span class="badge">${ic('Status/Check badge','s28')}</span>`:''}</button>`).join('')}</div>
 ${picked?sproutBubble(right?'Happy':'Talk A',right?ok:'Not quite. Try the other one!',64):''}${picked&&right?btn('Next',{act:'nextQ',arg:m}):''}</div></div></div>`};
ACTIONS.answer=i=>{if(quiz.pick!==null&&QUIZ[quiz.q][1][quiz.pick][2])return;quiz.pick=+i;render()};
ACTIONS.nextQ=m=>{if(quiz.q<QUIZ.length-1){quiz={q:quiz.q+1,pick:null};render()}else{quiz={q:0,pick:null};finish('quiz',m)}};
ACTIONS.quitQuiz=()=>{quiz={q:0,pick:null};back('k/learn')};
SCREENS['k/expert']=m=>{m=m||'Tin can';return {after(){EC.burst()},html:moment(`${confetti()}${sprout('Happy',112)}<div class="display-xl" style="font-size:34px">${esc(m)} expert!</div><div class="row gap12">${ic('UI/Star','s44')}${ic('UI/Star','s44')}${ic('UI/Star','s44')}</div>
 <div class="body-md" style="font-weight:600">You finished all 3 steps. You know all about ${esc(m.toLowerCase())}s!</div><span class="sparks sm">${ic('UI/Sparks')}+10</span>`,
 `${btn(`See ${m.toLowerCase()} builds`,{act:'expertDone',arg:'k/uses/'+m})}${btn('Back to Learn',{style:'secondary',act:'expertDone',arg:'k/learn'})}`)}};
ACTIONS.expertDone=r=>{S.sparks+=10;go(r)};

/* P · Grown-ups gate, RC · Report a concern */
let pinBuf='',pinErr=false;
let gateNext='p/home';
SCREENS['k/gate']=arg=>{gateNext=arg==='camera'?'p/camera-off':'p/home';const locked=Date.now()<S.lockUntil;const msg=locked?`Too many tries. Wait ${Math.max(1,Math.ceil((S.lockUntil-Date.now())/60000))} minute.`:pinErr?"That's not right. Try again.":'Ask a grown-up to type the PIN.';
 return {html:`<div class="screen"><div class="top-space"></div><div style="padding:0 16px">${round('UI/Arrow left','data-act="gateBack"',{label:'Back'})}</div><div class="scroll col gap16 center" style="padding-top:8px"><div class="lockdisc">${ic('UI/Lock','s32')}</div><div class="display-lg">Grown-ups only</div><div class="body-md muted" ${pinErr||locked?'style="color:var(--danger)"':''}>${msg}</div>
 <div class="pin-dots ${pinErr?'shake':''}">${[0,1,2,3].map(i=>`<i class="${pinErr?'err':i<pinBuf.length?'on':''}"></i>`).join('')}</div>
 <div class="pinpad" style="margin-top:8px">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" data-act="pin" data-arg="${n}" ${locked?'disabled style="opacity:.5"':''}>${n}</button>`).join('')}<span class="key blank"></span><button class="key" data-act="pin" data-arg="0">0</button><button class="key" data-act="pin" data-arg="del" aria-label="Delete">⌫</button></div>
 <button class="link" data-act="forgotPin">Forgot PIN?</button></div></div>`,
 after(){if(locked)later(S.lockUntil-Date.now()+50,()=>{S.pinTries=0;pinErr=false;render()})}}};
ACTIONS.forgotPin=()=>{pinBuf='';pinErr=false;go('p/forgot-pin')};
ACTIONS.gateBack=()=>{pinBuf='';pinErr=false;back('k/garden')};
ACTIONS.pin=k=>{if(Date.now()<S.lockUntil)return;pinErr=false;if(k==='del')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=k;render();
 if(pinBuf.length===4)setTimeout(()=>{if(pinBuf===S.pin){pinBuf='';S.pinTries=0;go(gateNext)}else{pinBuf='';pinErr=true;S.pinTries++;if(S.pinTries>=3){S.lockUntil=Date.now()+60000;pinErr=false}render()}},250)};
let worry=null;
SCREENS['k/tell']=()=>`<div class="screen"><div class="top-space"></div><div class="cam-top" style="padding:0 16px">${round('UI/Close','data-act="back"',{label:'Close'})}${pill()}</div>
 <div class="scroll"><div class="col gap16 pad" style="padding-top:12px">${sproutBubble('Talk A',"You're not in trouble.",64)}<div class="display-lg">What worried you?</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['Something I saw','UI/Video'],['Something I heard','UI/Speaker'],['I feel sad or scared','UI/Hand'],['Something else','UI/Quiz']].map(([l,i])=>`<button class="action-tile ${worry===l?'selected':''}" data-act="worry" data-arg="${esc(l)}"><span class="disc">${ic(i)}</span>${l}</button>`).join('')}</div></div></div>
 <div class="pad" style="padding-bottom:28px">${btn('Send',{act:'sendWorry',disabled:!worry})}</div></div>`;
ACTIONS.worry=v=>{worry=v;render()};
/* A10 safe default: "I feel sad or scared" goes to the safety team (urgent, same day), not to the parent. Route to confirm with Kapitol. */
ACTIONS.sendWorry=()=>{const sad=worry==='I feel sad or scared';const route=wbRoute();
 if(!sad||route!=='team')S.reports.unshift({kid:kidName(),what:worry,where:sad?'Need help? on the Garden':'Need help?',when:'Today, just now',handled:false,kind:sad?'wellbeing':undefined});
 worry=null;go(sad?'k/thanks/'+(route==='team'?'safety':route==='parent'?'parent':'both'):'k/thanks',{replace:true})};
SCREENS['k/thanks']=a=>moment(`${sprout('Happy',120)}<div class="display-xl" style="font-size:34px">Thank you for telling us</div><div class="body-lg">${a==='safety'?'A grown-up from our safety team will look after this today. You can also talk to a grown-up you trust.':a==='both'?`A grown-up from our safety team will look after this today. ${parent()} will know too.`:a==='parent'?`${parent()} will know right away. You can also talk to a grown-up you trust.`:`${parent()} will know right away. You can also talk to a grown-up now.`}</div>`,btn('Back to my Garden',{go:'k/garden'}));

/* FR · Child first run (Proposal 4, K14 + K10): once per child. Meet Sprout, a guided first scan, the first flower. */
SCREENS['k/first']=()=>moment(`${sprout('Wave up',120)}<div class="display-xl" style="font-size:32px">Hi ${esc(kidName())}! I'm Sprout</div><div class="body-md" style="font-weight:600">I help old things become new things. Let’s find your first treasure together.</div>
 <div class="seecard">${guBadge()}<span>When you see this, ${esc(parent())} can see what you scan and make. It helps keep you safe.</span></div>`,btn('Let’s go',{go:'k/first-scan'}));
SCREENS['k/first-scan']=()=>({light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({close:'data-act="back"'})}<div class="stage">${stageObj('Material/Tin can')}${vf()}</div>
 <div class="hint-chip">Your first scan</div><div class="cam-bottom">${sproutBubble('Talk A','Find a tin or a box. Put it in the square!')}<button class="shutter" data-act="firstShoot" aria-label="Take the photo">${ic('UI/Camera')}</button></div></div>`});
ACTIONS.firstShoot=()=>{document.querySelector('.device').insertAdjacentHTML('beforeend','<div class="flash"></div>');setTimeout(()=>document.querySelector('.flash')?.remove(),400);go('k/first-check',{replace:true})};
SCREENS['k/first-check']=()=>({light:true,html:`<div class="screen dark"><div class="top-space"></div>${camTop({close:'data-act="back"'})}<div class="stage">${stageObj('Material/Tin can')}${vf()}</div>${msgCard('Blink','Checking…','Looking closely…')}</div>`,
 after(){later(1400,()=>go('k/first-flower',{replace:true}))}});
SCREENS['k/first-flower']=()=>({after(){EC.burst()},html:moment(`${confetti()}${sprout('Happy',112)}<div class="display-xl" style="font-size:34px">Your first flower!</div><div class="photo-frame"><div class="ph">${ic('Plant/Sprout','s64')}</div></div><span class="sparks sm">${ic('UI/Sparks')}+10</span>
 <div class="body-md" style="font-weight:600">Your tin can is in your Shed. Every treasure you find helps your garden grow.</div>`,btn('See my garden',{act:'firstDone'}))});
ACTIONS.firstDone=()=>{const n=kidName();S.firstRunDone=S.firstRunDone||{};if(!S.firstRunDone[n]){S.sparks+=10;S.shelf['Tin can']=(S.shelf['Tin can']||0)+1;S.scansLeft=Math.max(0,S.scansLeft-1)}S.firstRunDone[n]=true;S.firstDay=false;go('k/garden')};

/* BT2 · Time to rest (screen time or bedtime reached) */
SCREENS['k/bedtime']=()=>({after(){speak(`Time to rest, ${kidName()}! Your garden will be here tomorrow.`)},html:`<div class="screen sky"><div class="garden">${gardenLayers(false)}</div><div class="top-space" style="position:relative;z-index:2"></div><div style="position:relative;z-index:2">${kidHeader()}</div><div class="grow"></div>
 <div style="position:relative;z-index:3;padding:0 16px 28px"><div class="card col center gap12" style="padding:22px 20px;border-radius:28px">${sprout('Wave up',96)}<div class="display-lg">Time to rest, ${esc(kidName())}!</div><div class="body-md muted" style="font-weight:600">Your garden will be here tomorrow. Nothing is lost.</div>${btn('Bye, Sprout!',{go:'k/w1'})}</div></div></div>`});
window.KID={BUILDS,learnRow};
})();

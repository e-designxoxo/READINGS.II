/* Bibliothecae — reading room, catalogue, debate and notebook.
 * Uses the existing READING_DATA and legacy reading completion key.
 * All personal data remain local; no external runtime dependencies.
 */
"use strict";
(() => {
  const root=document.querySelector(".bibliothecae");
  if(!root || typeof READING_DATA==="undefined")return;
  const {books=[],sources=[],controversies=[]}=READING_DATA;
  const bookById=new Map(books.map(b=>[b.id,b]));
  const sourcesByBook=new Map();
  for(const source of sources)for(const id of String(source.related||"").match(/E\d+/g)||[]){if(!sourcesByBook.has(id))sourcesByBook.set(id,[]);sourcesByBook.get(id).push(source)}
  const domainDefs=[
    {id:"thought",title:"Economic Thought",ids:"E01 E02 E03 E04 E05 E07 E09 E12 E40 E41 E42 E36 E39"},
    {id:"trade",title:"International Trade",ids:"E06 E08 E26 E29 E34 E38"},
    {id:"policy",title:"Economic Policy",ids:"E13 E17 E19 E21 E35"},
    {id:"finance",title:"Finance & Crises",ids:"E11 E20 E22 E27"},
    {id:"institutions",title:"Institutions & Development",ids:"E23 E24 E25 E28"},
    {id:"political",title:"Political Economy",ids:"E14 E15 E16 E18"},
    {id:"ideologies",title:"Political Theory & Ideologies",ids:"E43 E44 E45 E46 E47 E98 E99"},
    {id:"capital",title:"Capital & Taxation",ids:"E10 E30 E31 E32 E33"},
    {id:"law",title:"Law & Economics",ids:"E37"},
    {"id":"public-law","title":"Public International Law","ids":"E48 E49 E50 E51 E52 E53 E54 E55 E56 E57 E88 E90 E91 E97"},
    {"id":"human-rights","title":"Human Rights & International Justice","ids":"E58 E59 E60 E61 E62 E63 E64"},
    {"id":"wto-law","title":"WTO & Trade Law","ids":"E65 E66 E67 E68 E69 E70 E71 E72 E85 E86 E96 E95"},
    {"id":"trade-contracts","title":"International Commercial Contracts","ids":"E73 E74 E75 E76 E87 E92"},
    {"id":"arbitration","title":"International Arbitration & Investment","ids":"E77 E78 E79 E89 E94"},
    {"id":"conflicts","title":"Conflict of Laws & Jurisdiction","ids":"E80 E81 E82 E83 E84 E93"}
  ].map(d=>({...d,ids:d.ids.split(" ").filter(id=>bookById.has(id))}));
  const known=new Set(domainDefs.flatMap(d=>d.ids));
  if(books.some(b=>!known.has(b.id)))domainDefs.push({id:"other",title:"Other Readings",ids:books.filter(b=>!known.has(b.id)).map(b=>b.id)});
  const domainById=new Map(domainDefs.map(d=>[d.id,d]));
  const bookDomain=new Map(domainDefs.flatMap(d=>d.ids.map(id=>[id,d])));
  const legalDomains=new Set(["public-law","human-rights","wto-law","trade-contracts","arbitration","conflicts"]);
  const extraDomains={E85:["trade"],E86:["trade"],E87:["arbitration","conflicts","finance"],E88:["human-rights"],E90:["human-rights"],E91:["human-rights"],E92:["arbitration","conflicts"],E94:["conflicts"],E95:["trade"],E96:["trade"],E97:["human-rights","wto-law","arbitration","conflicts"]};
  const domainMatches=(b,id)=>id==="international-law"?legalDomains.has(bookDomain.get(b.id)?.id):id==="legal-doctrine"?b.kind==="Doctrine":id==="legal-reference"?["Base documentaire","Guide documentaire"].includes(b.kind):bookDomain.get(b.id)?.id===id||(extraDomains[b.id]||[]).includes(id);
  const validProfileDomain=id=>domainById.has(id)||["legal-doctrine","legal-reference"].includes(id);
  const materialOf=b=>["Base documentaire","Guide documentaire"].includes(b.kind)?"references":!b.kind||b.kind==="Doctrine"?"books":"texts";
  const materialLabels={all:"All materials",books:"Books",texts:"Legal texts",references:"References"};
  const priorityLabels={1:"Fundamental",2:"In-depth",3:"Reference"};
  const topicsById=new Map(books.map(b=>[b.id,Object.keys(ATLAS_TOPICS).filter(k=>ATLAS_TOPICS[k].ids.includes(b.id))]));
  const atlasFamilies=[
    {id:"economics",name:"Economics",short:"ECONOMICS",color:"#4b7f9b",desc:"Markets, economic mechanisms, public policy and the distribution of wealth.",domains:["thought","policy","finance","capital"]},
    {id:"politics",name:"Politics & Institutions",short:"POLITICS",color:"#ad805b",desc:"Ideologies, political economy, governance, development and institutions.",domains:["political","ideologies","institutions"]},
    {id:"commerce",name:"Trade & Business",short:"COMMERCE",color:"#4a917d",desc:"International exchange, commercial rules, market access and contracts.",domains:["trade","law","wto-law","trade-contracts"]},
    {id:"justice",name:"Law & Justice",short:"LAW & JUSTICE",color:"#816a9e",desc:"Public international law, rights, arbitration and conflict of laws.",domains:["public-law","human-rights","arbitration","conflicts"]}
  ];
  let atlasFamily=atlasFamilies[3],atlasSubject="public-law",activeMaterial="books",activeKeyword="";
  const subjectDescriptions={thought:"The major schools of economic thought and the foundations of market analysis.",policy:"Fiscal and monetary policy, public economics and macroeconomic analysis.",finance:"Banking, financial markets, corporate finance and crises.",capital:"Wealth, capital, property, tax and inequality.",political:"The relationships between political power and economic systems.",ideologies:"Political traditions, authority, legitimacy and the critical study of power.",institutions:"Institutions, development, growth and collective governance.",trade:"Trade theories, globalisation and economic policy.",law:"Economic analysis of legal rules and institutions.","wto-law":"Multilateral trade rules, market access and dispute settlement.","trade-contracts":"International sales, contractual principles and documentary instruments.","public-law":"Sources, treaties, State responsibility, sovereignty and international institutions.","human-rights":"Human rights, humanitarian law and international criminal justice.",arbitration:"International commercial arbitration, investment disputes and enforcement.",conflicts:"Applicable law, international jurisdiction and recognition of judgments."};
  const subjectBooks=id=>books.filter(b=>domainMatches(b,id));
  const materialCount=(list,m)=>m==="all"?list.length:list.filter(b=>materialOf(b)===m).length;
  function browseSubject(id,material="all",keyword=""){clearTimeout(searchDebounce);activeMaterial=material;activeKeyword=keyword;$("library-domain").value=id||"";$("library-status").value="";$("library-priority").value="";$("library-query").value="";libraryVisible=LIBRARY_BATCH;showView("library",true)}
  function topicButton(k,action){return makeButton(k,action,"atlas-tag")}
  function renderAtlas(){
    const stage=root.querySelector(".atlas-stage");stage.style.setProperty("--atlas-accent",atlasFamily.color);stage.dataset.family=atlasFamily.id;
    $("atlas-family-short").textContent=atlasFamily.short;$("atlas-orb-number").textContent=atlasFamily.domains.length;
    const target=$("atlas-family-buttons");target.replaceChildren();atlasFamilies.forEach(f=>{const b=makeButton("",()=>{atlasFamily=f;atlasSubject=f.domains[0];renderAtlas();target.querySelector('[data-family="'+f.id+'"]')?.focus({preventScroll:true})},"atlas-family-node");b.dataset.family=f.id;b.style.setProperty("--node-color",f.color);b.setAttribute("aria-pressed",String(f===atlasFamily));b.append(el("span","atlas-node-light"),el("span","atlas-node-name",f.name));target.append(b)});
    $("atlas-family-title").textContent=atlasFamily.name;$("atlas-family-description").textContent=atlasFamily.desc;
    const familyItems=books.filter(b=>atlasFamily.domains.some(d=>domainMatches(b,d)));$("atlas-family-count").textContent=familyItems.length+" connected readings";
    const list=$("atlas-discipline-list");list.replaceChildren();for(const id of atlasFamily.domains){const d=domainById.get(id),items=subjectBooks(id),btn=makeButton("",()=>{atlasSubject=id;renderAtlas();list.querySelector('[data-subject="'+id+'"]')?.focus({preventScroll:true})},"atlas-discipline");btn.dataset.subject=id;btn.setAttribute("aria-pressed",String(atlasSubject===id));btn.append(el("span","atlas-disc-name",d.title),el("span","atlas-disc-count",items.length+" ↗"));list.append(btn)}
    const items=subjectBooks(atlasSubject);$("atlas-subject-title").textContent=domainById.get(atlasSubject).title;$("atlas-subject-description").textContent=subjectDescriptions[atlasSubject]||"";
    $("atlas-subject-stats").replaceChildren(...["books","texts","references"].map(m=>el("span","",materialCount(items,m)+" "+materialLabels[m].toLowerCase())));
    for(const [id,m] of [["atlas-open","all"],["atlas-open-books","books"],["atlas-open-texts","texts"],["atlas-open-refs","references"]]){$(id).disabled=materialCount(items,m)===0;$(id).onclick=()=>browseSubject(atlasSubject,m)}
    const counts=new Map();for(const b of items)for(const k of topicsById.get(b.id)||[])counts.set(k,(counts.get(k)||0)+1);const keys=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,7).map(a=>a[0]);$("atlas-concept-list").replaceChildren(...keys.map(k=>topicButton(k,()=>browseSubject("","all",k))));
  }
  const modes={
    reading:{description:"Read one argument carefully, then articulate it in your own words.",intro:"Make space for one carefully examined argument.",domains:["thought","capital","trade","ideologies"]},
    research:{description:"Follow a citation, compare sources, and record what the evidence establishes.",intro:"Connect a question with the evidence it requires.",domains:["law","institutions","trade","ideologies"]},
    debate:{description:"Seek the strongest objection before you defend a position.",intro:"Challenge a familiar idea from a different angle.",domains:["political","trade","capital","ideologies"]},
    revision:{description:"Recall a concept without notes, then confirm what you missed.",intro:"Test what you understand, not just what you recognise.",domains:["policy","finance","thought","ideologies"]}
  };
  const BOOK_KEY="lect-dec26",STATE_KEY="bibliothecae.dashboard.v1",SESSION_KEY="bibliothecae.visit.v1";
  const $=id=>document.getElementById(id);
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  const empty=(container,text)=>{container.replaceChildren(el("p","empty-state",text))};
  const normal=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const validBook=id=>typeof id==="string"&&bookById.has(id);
  const validNoteKey=k=>validBook(k)||(/^D\d+$/.test(k)&&Number(k.slice(1))<controversies.length);
  const validObj=x=>x&&typeof x==="object"&&!Array.isArray(x);
  let storageAvailable=true;
  function read(key,fallback){
    try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}
    catch{storageAvailable=false;return fallback}
  }
  function write(key,value){
    try{localStorage.setItem(key,JSON.stringify(value));return true}
    catch{storageAvailable=false;return false}
  }
  const rawDone=read(BOOK_KEY,{});
  let legacy=validObj(rawDone)?rawDone:{};
  const completed=new Set(books.filter(b=>legacy[b.id]===true).map(b=>b.id));
  const raw=read(STATE_KEY,{});
  const safe=validObj(raw)?raw:{};
  const verifyTimer=t=>validObj(t)&&Number.isInteger(t.duration)&&t.duration>=5&&t.duration<=120&&t.duration%5===0&&Number.isFinite(t.remaining)&&t.remaining>=0&&t.remaining<=t.duration*60&& (t.runningSince===null||Number.isFinite(t.runningSince))&&typeof t.mode==="string"&&Object.hasOwn(modes,t.mode);
  const state={
    currentId:validBook(safe.currentId)?safe.currentId:null,
    presentation:safe.presentation==="list"?"list":"grid",
    mode:Object.hasOwn(modes,safe.mode)?safe.mode:"reading",
    saved:Array.isArray(safe.saved)?[...new Set(safe.saved.filter(validBook))]:[],
    notes:Object.fromEntries(Object.entries(validObj(safe.notes)?safe.notes:{}).filter(([k,v])=>validNoteKey(k)&&typeof v==="string").map(([k,v])=>[k,v.slice(0,20000)])),
    sessions:Array.isArray(safe.sessions)?safe.sessions.filter(s=>validObj(s)&&typeof s.id==="string"&&Number.isFinite(s.seconds)&&s.seconds>0&&s.seconds<=7200&&typeof s.mode==="string"&&Object.hasOwn(modes,s.mode)&&typeof s.date==="string").slice(0,100):[],
    visits:Number.isSafeInteger(safe.visits)&&safe.visits>=0?safe.visits:0,
    timer:verifyTimer(safe.timer)?safe.timer:null,
    profile:{
      name:typeof safe.profile?.name==="string"?safe.profile.name.slice(0,35):"",
      domain:validProfileDomain(safe.profile?.domain)?safe.profile.domain:"",
      goal:typeof safe.profile?.goal==="string"?safe.profile.goal.slice(0,100):""
    }
  };
  let freshVisit=false;
  try{if(!sessionStorage.getItem(SESSION_KEY)){sessionStorage.setItem(SESSION_KEY,"1");freshVisit=true}}catch{/* Do not count unobservable sessions. */}
  if(freshVisit)state.visits++;
  function saveState(){write(STATE_KEY,state);storageStatus()}
  function storageStatus(){const n=$("storage-status");if(n)n.textContent=storageAvailable?"Saved on this device":"Local saving unavailable — export a backup"}
  function saveDone(){
    // Preserve stored keys outside the current catalogue, and keep the V3/V4 contract.
    const latest=read(BOOK_KEY,legacy);legacy=validObj(latest)?latest:{};
    for(const b of books)if(completed.has(b.id))legacy[b.id]=true;else delete legacy[b.id];
    write(BOOK_KEY,legacy);storageStatus()
  }
  function makeButton(text,fn,cls){const b=el("button",cls,text);b.type="button";b.addEventListener("click",fn);return b}
  let activeView="room",activeDetail=null,encounterOffset=0;
  const LIBRARY_BATCH=24;let libraryVisible=LIBRARY_BATCH,filteredBooks=[],searchDebounce=0;
  let previousActive=document.activeElement;
  const localDateKey=()=>{const d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate()};
  function recommended(){
    if(state.mode==="reading"&&state.currentId&&!completed.has(state.currentId)&&(!state.profile.domain||domainMatches(bookById.get(state.currentId),state.profile.domain)))return bookById.get(state.currentId);
    const order=modes[state.mode].domains;
    let list=books.filter(b=>!completed.has(b.id)&&(state.profile.domain?domainMatches(b,state.profile.domain):order.includes(bookDomain.get(b.id)?.id)));
    if(!list.length)list=books.filter(b=>!completed.has(b.id));
    if(!list.length)return null;
    const foundational=list.filter(b=>b.priority===1);if(foundational.length)list=foundational;
    return list[localDateKey()%list.length]
  }
  function progress(){
    const count=completed.size,total=books.length,pct=total?Math.round(count/total*100):0;
    $("progress-count").textContent=count+" / "+total;
    $("progress-fill").style.width=pct+"%";
    $("progress-track").setAttribute("aria-valuenow",String(pct));
    $("progress-note").textContent=count===0?"Mark a work complete when you finish it.":pct+"% of the collection marked complete"
  }
  function renderActivity(){
    const chart=$("activity-chart");chart.replaceChildren();
    const localKey=d=>d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();
    const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return {d,seconds:0}});
    for(const session of state.sessions){const d=new Date(session.date);const day=days.find(x=>localKey(x.d)===localKey(d));if(day)day.seconds+=session.seconds}
    const max=Math.max(60,...days.map(d=>d.seconds)),total=days.reduce((a,b)=>a+b.seconds,0);
    for(const day of days){const mins=Math.round(day.seconds/60),bar=el("span","activity-bar"),item=el("div","activity-day");bar.style.setProperty("--bar-height",(day.seconds?Math.max(7,day.seconds/max*100):5)+"%");item.setAttribute("aria-label",day.d.toLocaleDateString("en-GB",{weekday:"long"})+": "+mins+" minutes");item.title=day.d.toLocaleDateString("en-GB")+": "+mins+" minutes";item.append(bar,el("span","",day.d.toLocaleDateString("en-GB",{weekday:"short"}).slice(0,1)));chart.append(item)}
    $("activity-total").textContent=Math.round(total/60)+" min";
    $("activity-caption").textContent=total?"Time recorded in finished focus sessions.":"Start a focus session to build your activity history.";
  }
  function renderPersonal(){
    const p=state.profile,noteCount=Object.values(state.notes).filter(n=>n.trim()).length;
    $("profile-open").textContent=p.name.trim()?p.name.trim().split(/\s+/).slice(0,2).map(x=>x[0].toUpperCase()).join(""):"B";
    const priority=p.domain?domainById.get(p.domain)?.title:"";
    const parts=[priority,p.goal].filter(Boolean);
    $("day-message").textContent=parts.length?parts.join(" · "):state.visits<=1?"Set your priorities to shape this room around your work.":state.currentId?"Pick up your intellectual thread, or set a new priority.":"A new session is a chance to examine an idea more closely.";
    $("desk-title").textContent=noteCount?noteCount+" research note"+(noteCount===1?"":"s")+", ready to revisit.":state.saved.length?"Your reading shortlist.":"Make your thinking visible.";
    $("desk-copy").textContent=noteCount?"Return to an argument, test its assumptions, and sharpen your conclusions.":state.saved.length?state.saved.length+" saved reading"+(state.saved.length===1?"":"s")+". Reopen a work or continue an analysis.":"Capture a thesis, counterexample or question while reading.";
  }
  function renderRoom(){
    const now=new Date(),hour=now.getHours();
    $("room-date").textContent=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now);
    const salute=hour<5||hour>=18?"Good evening":hour<12?"Good morning":"Good afternoon";
    $("fields-title").textContent=salute+(state.profile.name?", "+state.profile.name:"")+".";
    renderPersonal();renderActivity();
    $("room-intro").textContent=modes[state.mode].intro;
    $("focus-description").textContent="Change the scenery. Keep your library.";
    root.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===state.mode)));
    progress();
    const book=recommended();
    const card=$("continue-title");
    if(card.textContent!==book?.title&&typeof card.animate==="function"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      for(const node of [card,$("continue-author"),$("continue-plan"),$("cover-title")])node.animate([{opacity:.3,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:380,easing:"ease-out"});
    }
    $("continue-kicker").textContent=book&&state.currentId===book.id?"Continue your reading":"Suggested reading";
    $("continue-author").textContent=book?book.author:"";
    $("continue-title").textContent=book?book.title:"Explore your personal library";
    $("cover-author").textContent=book?book.author:"";$("cover-title").textContent=book?book.title:"Bibliothecae";
    const feature=$("feature-custom-cover");feature.replaceChildren();feature.hidden=!book||(!coverMap.has(book.id)&&!localJacket(book));
    if(!feature.hidden)feature.append(bookCover(book));
    $("continue-plan").textContent=book?book.reading:"All current readings are marked completed. Revisit your notes or explore the debates.";
    $("continue-domain").textContent=book?bookDomain.get(book.id)?.title||"Library":"Library";
    $("continue-state").textContent=book?(state.currentId===book.id?"Last opened":"Not yet completed"):"";
    $("continue-open").onclick=()=>book?openBook(book.id):showView("library",true);
    renderDomains();renderEncounter();
    $("visit-status").textContent=state.visits?state.visits+" visit"+(state.visits===1?"":"s")+" on this browser":"";
  }
  function renderDomains(){
    const target=$("domain-list");target.replaceChildren();
    for(const d of domainDefs){
      const title=el("span","domain-title",d.title);
      const authors=[...new Set(d.ids.map(id=>bookById.get(id).author))].slice(0,4).join(" · ");
      const meta=el("span","domain-meta",authors||"Collection to develop");
      const right=el("span","domain-right");right.append(el("span","",subjectBooks(d.id).filter(b=>completed.has(b.id)).length+"/"+subjectBooks(d.id).length+" read"),el("span","domain-arrow","↗"));
      const button=makeButton("",()=>{browseSubject(d.id,"all")},"domain-link");
      button.setAttribute("data-domain",d.id);
      button.setAttribute("data-symbol",({thought:"¶",trade:"⇄",policy:"ƒ",finance:"%",institutions:"§",political:"π",ideologies:"Φ",capital:"£",law:"§",other:"◇"})[d.id]||"◇");
      button.append(title,meta,right);target.append(button)
    }
  }
  function encounterIndex(){
    if(!controversies.length)return 0;
    const affinities={thought:[1,3,7],trade:[0,9,8],policy:[1,2,6],finance:[4,7],institutions:[3,8,10],political:[3,5,9],ideologies:[9,10,3],capital:[5,6,7],law:[8,11]};
    const relevant=(affinities[state.profile.domain]||[]).filter(i=>i<controversies.length);
    let order=Array.from({length:controversies.length},(_,i)=>i);
    if(relevant.length){const start=localDateKey()%relevant.length;order=[...relevant.slice(start),...relevant.slice(0,start),...order.filter(i=>!relevant.includes(i))];return order[encounterOffset%order.length]}
    return order[(localDateKey()+Object.keys(modes).indexOf(state.mode)*3+encounterOffset)%order.length]
  }
  function renderEncounter(){
    const i=encounterIndex(),c=controversies[i];
    $("encounter-heading").textContent=c?c.title:"Formulate your own question.";
    $("encounter-authors").textContent=c?c.authors:"";
    $("encounter-exercise").textContent=c?c.exercise:"";
    $("encounter-open").disabled=!c;
    $("encounter-open").onclick=()=>openDebate(i);
  }
  function showView(name,scroll=false){
    if(!["room","library","disciplines","debates","notebook"].includes(name))return;
    activeView=name;
    root.querySelectorAll("[data-panel]").forEach(p=>p.hidden=p.dataset.panel!==name);
    root.querySelectorAll(".biblio-nav [data-view]").forEach(b=>{if(b.dataset.view===name)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
    if(name==="room")renderRoom();
    if(name==="library")renderLibrary();
    if(name==="disciplines")renderAtlas();
    if(name==="debates")renderDebates();
    if(name==="notebook")renderNotebook();
    if(scroll)root.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function readingRow(book){
    const row=makeButton("",()=>openBook(book.id),"reading-row"),left=el("span","");
    left.append(el("span","book-author",book.author+" · "+(bookDomain.get(book.id)?.title||"Library")),el("span","book-title",book.title),el("span","book-scope",book.reading));
    const status=el("span","book-state");
    if(state.saved.includes(book.id))status.append(el("span","","Saved · "));
    status.append(el("span",completed.has(book.id)?"done":"",completed.has(book.id)?"Completed ✓":"Open ↗"));
    row.append(left,status);return row
  }
  // Custom covers are independently persisted by book ID. Image bytes stay on
  // this device, not GitHub or any external image service.
  const COVER_KEY="bibliothecae.covers.v1";
  const themes=["auto","navy","sage","ivory","wine","cobalt","plum","rouge"];
  const maxCoverLength=1200000;
  let coverDB=null,coverMap=new Map(),coverDraft=null,coverBook=null,coverBusy=false,coverEpoch=0;
  const bound=(v,min,max,fallback)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):fallback;
  const localJacket=b=>typeof b?.cover==="string"&&/^assets\/covers\/[a-zA-Z0-9._-]+\.(webp|png|jpe?g)$/i.test(b.cover);
  const baseCover=b=>({id:b.id,source:localJacket(b)?"edition":"original",theme:"auto",composition:"auto",image:"",fit:"cover",zoom:100,x:50,y:50});
  function sanitiseCover(id,value){
    if(!validBook(id)||!validObj(value))return null;
    const b=bookById.get(id),v={...baseCover(b)};
    v.source=["original","image","edition"].includes(value.source)?value.source:v.source;
    v.theme=themes.includes(value.theme)?value.theme:"auto";
    v.composition=["auto","0","1","2","3","4","5"].includes(value.composition)?value.composition:"auto";
    v.image=typeof value.image==="string"&&value.image.length<=maxCoverLength&&/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(value.image)?value.image:"";
    v.fit=value.fit==="contain"?"contain":"cover";v.zoom=bound(value.zoom,100,220,100);v.x=bound(value.x,0,100,50);v.y=bound(value.y,0,100,50);
    if(v.source==="image"&&!v.image)v.source="original";
    if(v.source==="edition"&&!localJacket(b))v.source="original";
    return v;
  }
  function dbRequest(mode,operation){
    return new Promise((resolve,reject)=>{
      try{const tx=coverDB.transaction("covers",mode),req=operation(tx.objectStore("covers"));
        tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error||Error("Cover storage failed"));tx.onabort=()=>reject(tx.error||Error("Cover storage aborted"));
      }catch(e){reject(e)}
    });
  }
  async function initialiseCovers(){
    if(typeof indexedDB!=="undefined"){
      try{
        coverDB=await new Promise((resolve,reject)=>{const req=indexedDB.open("bibliothecae-cover-library",1);req.onupgradeneeded=()=>req.result.createObjectStore("covers",{keyPath:"id"});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error("Image database blocked"))});
        for(const v of await dbRequest("readonly",s=>s.getAll())){const good=sanitiseCover(v.id,v);if(good)coverMap.set(good.id,good)}
      }catch{coverDB=null}
    }
    // Local file previews and privacy-restricted browsers may not offer IDB.
    if(!coverDB){try{const all=JSON.parse(localStorage.getItem(COVER_KEY)||"{}");for(const[id,v]of Object.entries(all)){const good=sanitiseCover(id,v);if(good)coverMap.set(id,good)}}catch{}}
    refreshCoverViews();
  }
  async function storeCover(id,v){
    if(coverDB){await dbRequest("readwrite",s=>v?s.put(v):s.delete(id))}
    else{
      const next=new Map(coverMap);if(v)next.set(id,v);else next.delete(id);
      // Do not change the live map until persistence has actually succeeded.
      localStorage.setItem(COVER_KEY,JSON.stringify(Object.fromEntries(next)));
    }
    if(v)coverMap.set(id,v);else coverMap.delete(id);
  }
  function refreshCoverViews(){
    if(activeView==="room")renderRoom();if(activeView==="library")renderLibrary();
    if(validBook(activeDetail)&&$("reading-dialog").open){
      $("detail-cover").replaceChildren(bookCover(bookById.get(activeDetail)));
    }
  }
  async function imageData(file){
    if(!file||!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)||file.size>20*1024*1024)throw Error("Choose a supported image under 20 MB.");
    let img,objectUrl="";
    try{
      if(typeof createImageBitmap==="function"){try{img=await createImageBitmap(file)}catch{}}
      if(!img){objectUrl=URL.createObjectURL(file);img=new Image();img.src=objectUrl;await img.decode()}
      const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
      if(!w||!h||w*h>48000000)throw Error("The image is too large to decode safely.");
      const ratio=Math.min(1,1400/Math.max(w,h)),canvas=document.createElement("canvas");
      canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));
      const ctx=canvas.getContext("2d");if(!ctx)throw Error("Image editing is unavailable.");
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      let result=canvas.toDataURL("image/webp",.84);
      if(!result.startsWith("data:image/webp")||result.length>maxCoverLength)result=canvas.toDataURL("image/jpeg",.76);
      if(result.length>maxCoverLength)result=canvas.toDataURL("image/jpeg",.5);
      if(result.length>maxCoverLength||!result.startsWith("data:image/"))throw Error("Please choose a smaller image.");
      return result;
    }finally{if(objectUrl)URL.revokeObjectURL(objectUrl);img?.close?.()}
  }
  function hideCoverEditor(){
    coverEpoch++;coverBook=null;coverDraft=null;coverBusy=false;$("cover-editor").hidden=true;$("cover-file").value="";$("cover-edit-preview").replaceChildren();
  }
  function paintEditor(){
    if(!coverDraft||!coverBook)return;
    const d=coverDraft;
    $("cover-source").value=d.source;$("cover-theme").value=d.theme;$("cover-composition").value=d.composition;
    $("cover-original-controls").hidden=d.source!=="original";$("cover-image-controls").hidden=d.source!=="image";
    for(const k of ["fit","zoom","x","y"]){$("cover-"+k).value=String(d[k]);if(k!=="fit")$("cover-"+k+"-value").textContent=d[k]+"%"}
    $("cover-edit-preview").replaceChildren(bookCover(bookById.get(coverBook),d));
    $("cover-save").disabled=coverBusy||(d.source==="image"&&!d.image);$("cover-reset").disabled=coverBusy;
  }
  async function openCoverEditor(){
    if(!validBook(activeDetail))return;
    const id=activeDetail;await coverReady;
    if(activeDetail!==id||!$("reading-dialog").open)return;
    coverBook=id;coverDraft={...(coverMap.get(id)||baseCover(bookById.get(id)))};
    $("cover-edition-option").hidden=!localJacket(bookById.get(id));$("cover-editor").hidden=false;
    $("cover-edit-status").textContent="Preview your changes before saving.";
    paintEditor();$("cover-editor").scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    $("cover-source").focus({preventScroll:true});
  }
  function bindCoverEditor(){
    $("cover-edit-open").addEventListener("click",openCoverEditor);
    $("cover-edit-cancel").addEventListener("click",()=>{hideCoverEditor();$("cover-edit-open").focus({preventScroll:true})});
    for(const k of ["source","theme","composition","fit","zoom","x","y"])$("cover-"+k).addEventListener(["zoom","x","y"].includes(k)?"input":"change",()=>{
      if(!coverDraft||coverBusy)return;
      const v=$("cover-"+k).value;coverDraft[k]=["zoom","x","y"].includes(k)?Number(v):v;paintEditor()
    });
    $("cover-file").addEventListener("change",async e=>{
      if(!coverDraft||coverBusy)return;
      const file=e.target.files?.[0];e.target.value="";if(!file)return;
      const token=++coverEpoch;coverBusy=true;paintEditor();$("cover-edit-status").textContent="Preparing image…";
      try{const image=await imageData(file);if(token!==coverEpoch||!coverDraft)return;coverDraft.image=image;coverDraft.source="image";coverDraft.zoom=100;coverDraft.x=50;coverDraft.y=50;$("cover-edit-status").textContent="Image ready. Adjust the crop and save."}
      catch(e){if(token===coverEpoch)$("cover-edit-status").textContent=e.message}
      finally{if(token===coverEpoch){coverBusy=false;paintEditor()}}
    });
    $("cover-save").addEventListener("click",async()=>{
      if(!coverDraft||!coverBook||coverBusy)return;
      const id=coverBook,token=coverEpoch,v=sanitiseCover(id,coverDraft);
      if(!v||coverDraft.source==="image"&&!v.image)return;
      coverBusy=true;paintEditor();$("cover-edit-status").textContent="Saving…";
      try{await storeCover(id,v);refreshCoverViews();if(token===coverEpoch)$("cover-edit-status").textContent="Cover saved on this device."}
      catch{$("cover-edit-status").textContent="Could not save this cover. Your previous cover is unchanged."}
      finally{if(token===coverEpoch){coverBusy=false;paintEditor()}}
    });
    $("cover-reset").addEventListener("click",async()=>{
      if(!coverBook||coverBusy)return;
      const id=coverBook,token=coverEpoch;coverBusy=true;paintEditor();
      try{await storeCover(id,null);refreshCoverViews();if(token===coverEpoch){coverDraft=baseCover(bookById.get(id));$("cover-edit-status").textContent="Default catalogue cover restored."}}
      catch{if(token===coverEpoch)$("cover-edit-status").textContent="Could not restore the cover. Please try again."}
      finally{if(token===coverEpoch){coverBusy=false;paintEditor()}}
    });
  }

  // Original catalogue artwork. A verified jacket can later be supplied as
  // book.cover = "assets/covers/E01.webp"; the existing illustration is its fallback.
  function bookCover(book,override=undefined){
    const domain=bookDomain.get(book.id)?.id||"other",num=Number(book.id.replace(/\D/g,""))||0;
    const cover=el("span","shelf-cover"),custom=override===undefined?coverMap.get(book.id):override;
    const chosen=custom||baseCover(book);
    cover.setAttribute("data-cover-domain",domain);
    cover.setAttribute("data-cover-variant",chosen.composition!=="auto"?chosen.composition:String(num%6));
    if(chosen.theme!=="auto")cover.setAttribute("data-cover-theme",chosen.theme);
    cover.setAttribute("aria-hidden","true");
    const art=el("span","shelf-cover-art"),ornament=el("span","shelf-cover-ornament");
    const typography=el("span","shelf-cover-text"),author=el("span","shelf-cover-author",book.author);
    const title=el("strong","shelf-cover-title",book.title);
    if(book.title.length>48)title.setAttribute("data-long","true");
    typography.append(author,title,el("span","shelf-cover-imprint","BIBLIOTHECAE"));
    cover.append(art,ornament,typography);
    // Only use user-supplied local cover assets. An unavailable file leaves our
    // original cover visible, and never creates a broken-image placeholder.
    if(chosen.source==="edition"&&localJacket(book)){
      const img=el("img","publisher-cover");img.alt="";img.loading="lazy";img.decoding="async";
      img.addEventListener("load",()=>cover.setAttribute("data-jacket","true"));
      img.addEventListener("error",()=>{cover.removeAttribute("data-jacket");img.hidden=true});
      img.src=book.cover;cover.append(img);
    }
    if(chosen.source==="image"&&chosen.image){
      const img=el("img","publisher-cover personal-cover-image");img.alt="";img.loading="lazy";img.decoding="async";
      img.style.objectFit=chosen.fit;img.style.objectPosition=chosen.x+"% "+chosen.y+"%";img.style.transformOrigin=chosen.x+"% "+chosen.y+"%";img.style.transform="scale("+chosen.zoom/100+")";
      img.addEventListener("load",()=>cover.setAttribute("data-jacket","true"));
      img.addEventListener("error",()=>{cover.removeAttribute("data-jacket");img.hidden=true});
      img.src=chosen.image;cover.append(img);
    }
    return cover;
  }
  function shelfCard(book){
    const card=makeButton("",()=>openBook(book.id),"shelf-card");
    card.setAttribute("data-book-id",book.id);
    card.setAttribute("aria-label",book.title+", "+book.author+(completed.has(book.id)?", completed":state.saved.includes(book.id)?", saved":"")+", open book details");
    const material=materialOf(book);card.dataset.material=material;
    const stage=el("span","shelf-stage");
    if(material==="books")stage.append(bookCover(book));else{const paper=el("span",material==="texts"?"atlas-document":"atlas-reference");paper.append(el("span","atlas-document-kind",book.kind||"Reference"),el("span","atlas-document-mark",material==="texts"?"§":"↗"),el("strong","atlas-document-title",book.title),el("span","atlas-document-date",book.date||book.author));stage.append(paper)}
    const details=el("span","shelf-details");
    details.append(el("span","shelf-author",book.author),el("strong","shelf-title",book.title));
    if(book.kind)details.append(el("span","shelf-kind",[book.kind,book.date].filter(Boolean).join(" · ")));
    const tags=el("span","shelf-concepts");for(const k of (topicsById.get(book.id)||[]).slice(0,2))tags.append(el("span","",k));if(tags.children.length)details.append(tags);
    const footer=el("span","shelf-card-footer");
    footer.append(el("span","shelf-discipline",bookDomain.get(book.id)?.title||"Library"));
    const status=el("span","shelf-status",completed.has(book.id)?"✓ Read":state.saved.includes(book.id)?"Saved":"↗");
    if(completed.has(book.id))status.setAttribute("data-completed","true");
    footer.append(status);details.append(footer);card.append(stage,details);return card;
  }
  function updateLibraryCount(){
    const shown=Math.min(libraryVisible,filteredBooks.length),more=$("library-more");$("library-count").textContent=filteredBooks.length?"Showing "+shown+" of "+filteredBooks.length+" readings":"0 readings found";more.hidden=shown>=filteredBooks.length;more.textContent="Show "+Math.min(LIBRARY_BATCH,filteredBooks.length-shown)+" more readings ↓";
  }
  function priorityBadge(book){const b=el("span","reading-priority",priorityLabels[book.priority]||"Unclassified");b.dataset.priority=String(book.priority||"");return b}
  function makeCatalogueRow(book){
    const tr=el("tr","catalogue-row");tr.dataset.completed=String(completed.has(book.id));
    const checkCell=el("td","catalogue-check-cell"),check=el("input","catalogue-check");check.type="checkbox";check.checked=completed.has(book.id);check.dataset.completeId=book.id;check.setAttribute("aria-label","Mark "+book.title+" completed");
    check.addEventListener("change",()=>{if(check.checked)completed.add(book.id);else completed.delete(book.id);saveDone();afterBookUpdate();$("library-list").querySelector('[data-complete-id="'+book.id+'"]')?.focus({preventScroll:true})});checkCell.append(check);
    const titleCell=el("td","catalogue-title-cell"),title=makeButton(book.title,()=>openBook(book.id),"catalogue-title");title.dataset.bookId=book.id;titleCell.append(title,el("span","catalogue-meta",[book.author,book.id,book.kind,book.date,state.saved.includes(book.id)?"Saved":""].filter(Boolean).join(" · ")));
    const priorityCell=el("td","catalogue-priority-cell");priorityCell.append(priorityBadge(book));
    const planCell=el("td","catalogue-plan-cell");planCell.append(el("span","catalogue-plan-label","Targeted passages"),el("span","catalogue-plan",book.reading));
    tr.append(checkCell,titleCell,priorityCell,planCell);return tr;
  }
  function listGroup(target,material,domain){
    const groupKey=(material||"all")+"-"+(domain||"all");let group=target.querySelector('[data-group="'+groupKey+'"]');if(group)return group.querySelector("tbody");
    group=el("section","catalogue-group");group.dataset.group=groupKey;const name=domainById.get(domain)?.title||"Related readings";
    const heading=el("h3","catalogue-group-heading");heading.append(el("span","catalogue-dot"),el("span","",name));group.append(heading);if(domain)heading.dataset.domain=domain;
    const table=el("table","catalogue-table");table.setAttribute("aria-label",name+" — "+materialLabels[material]);const head=el("thead"),tr=el("tr");for(const title of ["Read","Title","Priority","Targeted passages"]){const th=el("th","",title);th.scope="col";tr.append(th)}head.append(tr);const body=el("tbody");table.append(head,body);group.append(table);target.append(group);return body;
  }
  function materialGroup(target,m){let section=target.querySelector('[data-material-group="'+m+'"]');if(!section){section=el("section","material-group");section.dataset.materialGroup=m;section.append(el("h3","material-group-title",materialLabels[m]));const grid=el("div",state.presentation==="list"?"catalogue-groups":"reading-list bookshelf");section.append(grid);target.append(section)}return section.lastElementChild}
  function appendCards(from,to){const target=$("library-list"),chosenDomain=$("library-domain").value;for(const b of filteredBooks.slice(from,to)){const m=materialOf(b),container=activeMaterial==="all"?materialGroup(target,m):target;if(state.presentation==="list")listGroup(container,m,domainById.has(chosenDomain)?chosenDomain:bookDomain.get(b.id)?.id).append(makeCatalogueRow(b));else container.append(shelfCard(b))}}
  function renderLibrary(reset=false){
    if(reset===true)libraryVisible=LIBRARY_BATCH;
    const query=normal($("library-query").value.trim()),domain=$("library-domain").value,status=$("library-status").value,priority=$("library-priority").value;
    const scope=books.filter(b=>(!domain||domainMatches(b,domain))&&(!status||(status==="completed"?completed.has(b.id):status==="saved"?state.saved.includes(b.id):!completed.has(b.id)))&&(!priority||String(b.priority)===priority)&&(!activeKeyword||(topicsById.get(b.id)||[]).includes(activeKeyword))&&(!query||normal([b.id,b.author,b.title,b.reading,b.kind,b.date,bookDomain.get(b.id)?.title,...(topicsById.get(b.id)||[]).flatMap(k=>[k,ATLAS_TOPICS[k].aliases])].join(" ")).includes(query)));
    const tabs=$("material-tabs");tabs.replaceChildren();for(const m of Object.keys(materialLabels)){const b=makeButton("",()=>{activeMaterial=m;renderLibrary(true);tabs.querySelector('[data-material="'+m+'"]')?.focus({preventScroll:true})},"material-tab");b.dataset.material=m;b.setAttribute("aria-pressed",String(activeMaterial===m));b.append(el("span","",materialLabels[m]),el("span","material-count",String(materialCount(scope,m))));tabs.append(b)}
    $("keyword-filter").hidden=!activeKeyword;$("keyword-label").textContent=activeKeyword?"Concept: "+activeKeyword:"";
    const materialOrder=["books","texts","references"],domainOrder=domainDefs.map(d=>d.id);
    filteredBooks=scope.filter(b=>activeMaterial==="all"||materialOf(b)===activeMaterial).sort((a,b)=>materialOrder.indexOf(materialOf(a))-materialOrder.indexOf(materialOf(b))||domainOrder.indexOf(bookDomain.get(a.id)?.id)-domainOrder.indexOf(bookDomain.get(b.id)?.id));
    const target=$("library-list");target.classList.toggle("material-grouped",activeMaterial==="all");target.classList.toggle("catalogue-list-view",state.presentation==="list");
    $("display-grid").setAttribute("aria-pressed",String(state.presentation==="grid"));$("display-list").setAttribute("aria-pressed",String(state.presentation==="list"));
    target.replaceChildren();updateLibraryCount();if(!filteredBooks.length){empty(target,"No matching readings. Try another material, concept or filter.");return}appendCards(0,libraryVisible);
  }
  function loadMoreReadings(){const from=Math.min(libraryVisible,filteredBooks.length);libraryVisible+=LIBRARY_BATCH;appendCards(from,libraryVisible);updateLibraryCount();$("library-list").querySelector('[data-book-id="'+filteredBooks[from]?.id+'"]')?.focus({preventScroll:true})}
  function renderDebates(){
    const target=$("debate-list");target.replaceChildren();
    controversies.forEach((c,i)=>{const b=makeButton("",()=>openDebate(i),"debate-item");b.append(el("small","",c.authors),el("strong","",c.title),el("small","",c.exercise),el("small","","Open question ↗"));target.append(b)});
    if(!controversies.length)empty(target,"No debate questions have been added.")
  }
  function noteEntry(k){
    if(validBook(k))return {title:bookById.get(k).title,open:()=>openBook(k)};
    const i=Number(k.slice(1));return {title:controversies[i]?.title||"Debate",open:()=>openDebate(i)}
  }
  function renderNotebook(){
    const saved=$("saved-list"),notes=$("note-list"),sessions=$("session-list");
    saved.replaceChildren();notes.replaceChildren();sessions.replaceChildren();
    for(const id of state.saved){const b=bookById.get(id);if(b)saved.append(readingRow(b))}
    if(!state.saved.length)empty(saved,"Save a reading to return to it later.");
    const entries=Object.entries(state.notes).filter(([k,v])=>validNoteKey(k)&&v.trim());
    for(const[k,v]of entries){const item=noteEntry(k);const b=makeButton("",item.open,"notebook-item");b.append(el("strong","",item.title),el("small","",v.length>150?v.slice(0,150)+"…":v));notes.append(b)}
    if(!entries.length)empty(notes,"Your written analyses will appear here.");
    for(const s of state.sessions.slice(0,15)){const label=el("div","notebook-item"),d=new Date(s.date);label.append(el("strong","",(s.focusMode||s.mode[0].toUpperCase()+s.mode.slice(1))+" · "+Math.floor(s.seconds/60)+"m "+s.seconds%60+"s timed"),el("small","",[s.subject,s.environment,Number.isNaN(d.getTime())?"":d.toLocaleDateString("en-GB")].filter(Boolean).join(" · ")));if(typeof s.summary==="string"&&s.summary.trim()){const summary=el("details","");summary.append(el("summary","","Previous session notes"),el("p","",s.summary));summary.lastChild.style.whiteSpace="pre-wrap";label.append(summary)}sessions.append(label)}
    if(!state.sessions.length)empty(sessions,"Start a focus timer to record a session.")
  }

  /* Local PDF attachments: no upload, no personal file in the release or JSON backup. */
  let localPDFDB=null,pdfGeneration=0,localPDFKey=null;
  const editionSelections=new Map();
  const localPDFURLs=new Map();
  function openPDFStore(){
    if(!("indexedDB" in window))return Promise.reject(new Error("Local PDF storage unavailable"));
    if(!localPDFDB)localPDFDB=new Promise((resolve,reject)=>{
      const req=window.indexedDB.open("bibliothecae.documents.v1",1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("pdfs"))req.result.createObjectStore("pdfs")};
      req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();localPDFDB=null};resolve(req.result)};
      req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error("PDF storage is blocked"));
    }).catch(err=>{localPDFDB=null;throw err});
    return localPDFDB
  }
  async function pdfOperation(mode,operation){
    const db=await openPDFStore();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("pdfs",mode),req=operation(tx.objectStore("pdfs"));
      tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error||req.error);tx.onabort=()=>reject(tx.error||new Error("PDF operation cancelled"));
    })
  }
  function forgetPDFURL(id){
    const prior=localPDFURLs.get(id);if(prior){localPDFURLs.delete(id);setTimeout(()=>URL.revokeObjectURL(prior),60000)}
  }
  function readingEditions(id){return typeof READING_EDITIONS!=="undefined"?(READING_EDITIONS[id]||[]):[]}
  const smithPreferenceKey="bibliothecae.smith-edition.v2";
  const smithRecoveryKey="bibliothecae.smith-complete-recovered.v1";
  function storedSmithEdition(){try{return localStorage.getItem(smithPreferenceKey)}catch{return null}}
  function selectedEdition(id){
    const choices=readingEditions(id),stored=id==="E04"?storedSmithEdition():null;
    return editionSelections.get(id)||(stored&&[...choices.map(x=>x.id),"personal"].includes(stored)?stored:null)||(id==="E04"&&choices.some(x=>x.id==="elecbook")?"elecbook":choices[0]?.id)||"personal";
  }
  function chooseEdition(id,edition){
    editionSelections.set(id,edition);
    if(id==="E04")try{localStorage.setItem(smithPreferenceKey,edition)}catch{}
  }
  function markSmithRecovery(){try{localStorage.setItem(smithRecoveryKey,"1")}catch{}}
  function smithRecoveryAttempted(){try{return localStorage.getItem(smithRecoveryKey)==="1"}catch{return false}}
  // Only recover a previously misfiled copy if it is byte-for-byte identical
  // to the supplied complete ElecBook PDF. Never guess its edition from a filename.
  async function exactSmithCopy(cached){
    if(!(cached?.blob instanceof Blob)||cached.blob.size!==4262287||!globalThis.crypto?.subtle)return false;
    try{const hash=await crypto.subtle.digest("SHA-256",await cached.blob.arrayBuffer());return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,"0")).join("")==="06be92057d38c88fdb2f7d98c68fbdbc8264e6a983f16453ffe98bcba6d31c29"}catch{return false}
  }
  async function recoverSmithCopy(){
    if(smithRecoveryAttempted())return null;
    const dest="E04::elecbook";
    for(const key of ["E04::cannan-v1","E04::cannan-v2","E04"]){
      const cached=await pdfOperation("readonly",store=>store.get(key));
      if(!await exactSmithCopy(cached))continue;
      try{await pdfOperation("readwrite",store=>store.add(cached,dest));markSmithRecovery();return cached}
      catch{return await pdfOperation("readonly",store=>store.get(dest))}
    }
    return null;
  }
  function updateEditionAccess(id,attachedURL=null){
    if(!readingEditions(id).length)return;
    const entry=readingEditions(id).find(e=>e.id===selectedEdition(id));
    const url=attachedURL||entry?.url||null;
    const note=$("edition-source-note");
    for(const link of [$("edition-source"),$("af-first-source")]){
      link.hidden=!url;link.removeAttribute("href");
      if(url){
        link.href=url;
        link.textContent=entry?.id==="elecbook"?"Open complete PDF ↗":attachedURL?"Open attached PDF ↗":(entry?.action||"Open PDF")+" ↗";
      }
    }
    note.textContent=attachedURL?(entry?.id==="elecbook"?"Complete edition · Opens directly from your private PDF.":"Opens your attached PDF on this device."):entry?.notice||"Existing PDF attachments are preserved here.";
  }
  function attachmentKey(id){const edition=selectedEdition(id);return edition==="personal"?id:id+"::"+edition}
  function renderEditionPicker(id){
    const choices=readingEditions(id),panel=$("edition-picker");panel.hidden=!choices.length;
    $("edition-options").replaceChildren();
    if(!choices.length)return;
    const picked=selectedEdition(id);
    for(const entry of [...choices,{id:"personal",title:"Personal / previous copy",badge:"Private attachment",detail:"Your previous PDF, or a different edition."}]){
      const button=makeButton("",()=>{chooseEdition(id,entry.id);renderEditionPicker(id);refreshLocalPDF(id);$("edition-options").querySelector('[data-edition="'+entry.id+'"]')?.focus({preventScroll:true})},"edition-choice");
      button.dataset.edition=entry.id;button.setAttribute("aria-pressed",String(entry.id===picked));button.append(el("span","edition-badge",entry.badge),el("strong","",entry.title),el("small","",entry.detail));$("edition-options").append(button);
    }
    const current=choices.find(e=>e.id===picked);updateEditionAccess(id);
    $("edition-attach-heading").textContent=current?"Private reading copy · "+current.title:"Private reading copy";
  }
  async function refreshLocalPDF(id,message=""){
    const generation=++pdfGeneration,key=id?attachmentKey(id):null;localPDFKey=key;
    const section=$("detail-local-pdf"),link=$("local-pdf-open"),remove=$("local-pdf-remove"),status=$("local-pdf-status"),pick=$("local-pdf-file");
    section.hidden=!id;link.hidden=true;link.removeAttribute("href");remove.hidden=true;pick.value="";pick.disabled=!id;status.textContent="";
    if(!id)return;
    if(readingEditions(id).length)updateEditionAccess(id);
    try{
      let cached=await pdfOperation("readonly",store=>store.get(key)),recovered=false;
      if(generation!==pdfGeneration||activeDetail!==id)return;
      if(key==="E04::elecbook"&&!cached){cached=await recoverSmithCopy();recovered=!!cached}
      // A verified complete PDF previously filed under a Cannan volume must
      // not be presented as that scholarly volume. The original blob remains.
      const misfiled=id==="E04"&&key.startsWith("E04::cannan-")&&await exactSmithCopy(cached);
      if(generation!==pdfGeneration||activeDetail!==id)return;
      if(cached?.blob instanceof Blob){
        if(!localPDFURLs.has(key))localPDFURLs.set(key,URL.createObjectURL(cached.blob));
        link.href=localPDFURLs.get(key);link.hidden=false;remove.hidden=false;
        status.textContent=message||(recovered?"Complete PDF recovered from another edition. Your original attachment was kept.":("Attached: "+cached.name+" · "+(cached.blob.size/1048576).toFixed(1)+" MB"));
        if(misfiled){link.hidden=true;link.removeAttribute("href");status.textContent="This attachment matches the complete ElecBook edition, not the Cannan volume. Select Complete to read it. The Cannan source remains available.";}
        if(readingEditions(id).length)updateEditionAccess(id,misfiled?null:localPDFURLs.get(key));
      }else status.textContent=message||(key==="E04::elecbook"?"Attach your complete ElecBook PDF once to read it directly.":"No PDF attached.");
    }catch{if(generation===pdfGeneration){status.textContent="Local storage unavailable here. Open an authorised source or use the deployed site.";pick.disabled=true}}
  }
  $("local-pdf-file").addEventListener("change",async()=>{
    const id=activeDetail,key=localPDFKey,file=$("local-pdf-file").files?.[0],generation=pdfGeneration;
    if(!validBook(id)||!key||materialOf(bookById.get(id))!=="books"||!file)return;
    const status=$("local-pdf-status"),pick=$("local-pdf-file");pick.disabled=true;
    try{
      if(file.size>50*1024*1024||file.size<5||await file.slice(0,5).text()!=="%PDF-")throw new Error("Choose a valid PDF up to 50 MB.");
      await pdfOperation("readwrite",store=>store.put({name:file.name,blob:new Blob([file],{type:"application/pdf"})},key));
      forgetPDFURL(key);
      if(generation!==pdfGeneration||activeDetail!==id)return;
      await refreshLocalPDF(id,"PDF attached on this device.");
    }catch(err){if(generation===pdfGeneration){status.textContent=err.message==="Choose a valid PDF up to 50 MB."?err.message:"Could not save this PDF. Check storage permissions or available space.";pick.disabled=false;pick.value=""}}
  });
  $("local-pdf-remove").addEventListener("click",async()=>{
    const id=activeDetail,key=localPDFKey,generation=pdfGeneration;if(!validBook(id)||!key)return;
    try{await pdfOperation("readwrite",store=>store.delete(key));if(key==="E04::elecbook")markSmithRecovery();forgetPDFURL(key);if(generation===pdfGeneration&&activeDetail===id)await refreshLocalPDF(id,"Local attachment removed.");}
    catch{if(generation===pdfGeneration)$("local-pdf-status").textContent="Could not remove the attachment."}
  });

  function showDialog(key,title,author,domain,plan,isBook){
    const dialog=$("reading-dialog");
    if(!dialog.open)previousActive=document.activeElement;
    activeDetail=key;$("detail-domain").textContent=domain;$("detail-author").textContent=author;$("detail-title").textContent=title;$("detail-plan").textContent=plan;
    $("detail-note").value=state.notes[key]||"";$("note-status").textContent="";
    $("detail-book-controls").hidden=!isBook;
    hideCoverEditor();const hasCover=isBook&&bookById.has(key)&&materialOf(bookById.get(key))==="books";$("fiche-cover-column").hidden=!hasCover;
    $("detail-cover").hidden=!hasCover;$("detail-cover").replaceChildren();
    $("detail-scope-label").hidden=!isBook;
    if(hasCover)$("detail-cover").append(bookCover(bookById.get(key)));
    dialog.dataset.material=isBook?materialOf(bookById.get(key)):"debate";$("detail-connections").hidden=true;renderEditionPicker(hasCover?key:null);refreshLocalPDF(hasCover?key:null);
    dialog.setAttribute("data-book",String(isBook));
    $("detail-sources").hidden=true;$("detail-source-list").replaceChildren();$("af-first-source").hidden=true;$("af-first-source").removeAttribute("href");
    if(!dialog.open){if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","")}
    $("close-reading").focus()
  }
  function refreshBookControls(id){
    $("detail-complete").textContent=completed.has(id)?"Completed ✓ · Undo":"Mark completed";
    $("detail-save").textContent=state.saved.includes(id)?"Saved ✓ · Remove":"Save reading";
    $("detail-complete").setAttribute("aria-pressed",String(completed.has(id)));
    $("detail-save").setAttribute("aria-pressed",String(state.saved.includes(id)))
  }
  function openBook(id){
    const b=bookById.get(id);if(!b)return;
    if($("reading-dialog").open&&activeDetail!==id)persistNote(false);
    state.currentId=id;if(state.timer&&atmosphere?.active())state.timer.bookId=id;saveState();if(activeView==="room")renderRoom();atmosphere?.syncTimer();
    showDialog(id,b.title,b.author,[bookDomain.get(id)?.title||"Library",b.kind,b.date].filter(Boolean).join(" · "),b.reading,true);
    refreshBookControls(id);
    const target=$("detail-source-list");
    const linked=[...(sourcesByBook.get(id)||[])],access=typeof BOOK_ACCESS!=="undefined"?BOOK_ACCESS[id]:null;
    // The existing book-specific access map takes precedence over related reading.
    if(access){const [label,url,provider]=access;linked.unshift({title:provider,access:label,url,caution:""})}
    let first=null;const seenURLs=new Set();
    for(const source of linked){
      if(source.localOnly)continue;
      let url;try{url=new URL(source.url)}catch{continue}
      if(!["http:","https:"].includes(url.protocol)||seenURLs.has(url.href))continue;seenURLs.add(url.href);if(!first)first=source;
      const a=el("a","source-link",source.title+" ↗");a.href=url.href;a.target="_blank";a.rel="noopener noreferrer";a.append(el("small","",[source.access,source.caution].filter(Boolean).join(" · ")));target.append(a)
    }
    $("detail-sources").hidden=!target.children.length;
    if(target.firstElementChild){const primary=$("af-first-source");primary.href=target.firstElementChild.href;primary.hidden=false;primary.textContent=(b.notice||/notice|édition|catalogue|abonnement/i.test(first?.access||"")?"Open reference":"Open source")+" ↗"}
    if(readingEditions(id).length)updateEditionAccess(id);
    const keys=topicsById.get(id)||[];$("detail-connections").hidden=!keys.length;$("detail-keywords").replaceChildren(...keys.map(k=>topicButton(k,()=>{closeDetail();browseSubject("","all",k)})));
    const candidates=books.filter(x=>x.id!==id).map(x=>({b:x,common:(topicsById.get(x.id)||[]).filter(k=>keys.includes(k))})).filter(x=>x.common.length).sort((a,b)=>((id==="E98"&&b.b.id==="E99")||(id==="E99"&&b.b.id==="E98")?1:0)-((id==="E98"&&a.b.id==="E99")||(id==="E99"&&a.b.id==="E98")?1:0)||b.common.length-a.common.length);const selected=[];
    for(const m of ["books","texts","references"]){const match=candidates.filter(x=>materialOf(x.b)===m).slice(0,2);selected.push(...match)}
    $("detail-related").replaceChildren(...selected.map(x=>{const btn=makeButton("",()=>openBook(x.b.id),"atlas-related");btn.append(el("span","atlas-related-kind",materialLabels[materialOf(x.b)]),el("strong","",x.b.title),el("small","",x.b.author+" · "+x.common[0]));return btn}));
  }
  function openDebate(index){
    const c=controversies[index];if(!c)return;
    showDialog("D"+index,c.title,c.authors,"Critical debate",c.exercise,false)
  }
  function closeDetail(){hideCoverEditor();persistNote(false);const dialog=$("reading-dialog");if(typeof dialog.close==="function")dialog.close();else{dialog.removeAttribute("open");returnFocus()}}
  function returnFocus(){
    if(previousActive?.isConnected){previousActive.focus({preventScroll:true});return}
    const card=validBook(activeDetail)&&activeView==="library"?root.querySelector('[data-book-id="'+activeDetail+'"]'):null;
    (card||root.querySelector(".biblio-nav [aria-current=page]"))?.focus({preventScroll:true})
  }
  function afterBookUpdate(){if(activeDetail&&validBook(activeDetail))refreshBookControls(activeDetail);if(activeView==="room")renderRoom();if(activeView==="library")renderLibrary();if(activeView==="notebook")renderNotebook()}
  function setMode(mode){if(!Object.hasOwn(modes,mode))return;state.mode=mode;encounterOffset=0;saveState();renderRoom()}
  const duration=$("focus-duration");
  if(state.timer)duration.value=String(state.timer.duration);
  function timeRemaining(t=state.timer){
    if(!t)return Number(duration.value)*60;
    return Math.max(0,Math.ceil(t.remaining-(t.runningSince===null?0:Math.max(0,Date.now()-t.runningSince)/1000)))
  }
  function finishTimer(){
    const t=state.timer;if(!t)return;
    const seconds=Math.max(0,Math.min(t.duration*60,t.duration*60-timeRemaining(t)));
    if(seconds>0)state.sessions.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,7),date:new Date().toISOString(),mode:t.mode,seconds,bookId:t.bookId,...(t.environment?{environment:t.environment}:{})});
    state.sessions=state.sessions.slice(0,100);state.timer=null;saveState();renderTimer();renderActivity();if(activeView==="notebook")renderNotebook()
  }
  function renderTimer(){
    const t=state.timer,seconds=timeRemaining(t);
    $("focus-ring").style.setProperty("--timer-p",((t?1-seconds/(t.duration*60):0)*100)+"%");
    if(t&&seconds===0){finishTimer();$("focus-foot").textContent="Timer completed. Record what you learned in your notebook.";return}
    $("timer-display").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");
    $("focus-time-label").textContent=(t?t.duration:Number(duration.value))+" min";
    $("timer-start").textContent=atmosphere?"Enter focus":!t?"Begin focus":t.runningSince===null?"Resume":"Pause";
    $("timer-end").hidden=!t;duration.disabled=!!t;
    $("focus-foot").textContent=t?"Timed session · "+t.mode:"Optional countdown. Your books stay with you."
    atmosphere?.syncTimer()
  }
  function toggleTimer(){
    const t=state.timer;
    if(!t)state.timer={duration:Number(duration.value),remaining:Number(duration.value)*60,runningSince:Date.now(),mode:state.mode,bookId:state.currentId};
    else if(t.runningSince!==null){t.remaining=timeRemaining(t);t.runningSince=null}
    else t.runningSince=Date.now();
    saveState();renderTimer()
  }
  async function exportBackup(){
    await coverReady;
    const payload={type:"bibliothecae",v:1,done:[...completed],saved:state.saved,notes:state.notes,sessions:state.sessions,profile:state.profile,covers:Object.fromEntries(coverMap)};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
    const a=el("a");a.href=url;a.download="bibliothecae-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }
  async function importBackup(file){
    if(!file)return;
    try{
      if(file.size>64*1024*1024)throw Error("Backup exceeds 64 MB.");
      const x=JSON.parse(await file.text());
      if(!validObj(x)||x.v!==undefined&&x.v!==1||!Array.isArray(x.done)||!x.done.every(i=>typeof i==="string"))throw Error("Unrecognised backup format.");
      for(const id of x.done)if(validBook(id))completed.add(id);
      if(Array.isArray(x.saved))state.saved=[...new Set([...state.saved,...x.saved.filter(validBook)])];
      if(validObj(x.notes))for(const[k,v]of Object.entries(x.notes))if(validNoteKey(k)&&typeof v==="string"&&!state.notes[k])state.notes[k]=v.slice(0,20000);
      if(Array.isArray(x.sessions)){const existing=new Set(state.sessions.map(s=>s.id));for(const s of x.sessions)if(validObj(s)&&typeof s.id==="string"&&!existing.has(s.id)&&Number.isFinite(s.seconds)&&s.seconds>0&&s.seconds<=7200&&typeof s.mode==="string"&&Object.hasOwn(modes,s.mode)&&typeof s.date==="string"){existing.add(s.id);state.sessions.push(s)}state.sessions=state.sessions.sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,100)}
      if(validObj(x.profile)){const p=x.profile;if(!state.profile.name&&typeof p.name==="string")state.profile.name=p.name.slice(0,35);if(!state.profile.goal&&typeof p.goal==="string")state.profile.goal=p.goal.slice(0,100);if(!state.profile.domain&&validProfileDomain(p.domain))state.profile.domain=p.domain}
      await coverReady;
      let failedCovers=0;
      if(validObj(x.covers))for(const[id,value]of Object.entries(x.covers)){const v=sanitiseCover(id,value);if(v&&!coverMap.has(id)){try{await storeCover(id,v)}catch{failedCovers++}}}
      saveDone();saveState();refreshCoverViews();renderNotebook();$("storage-status").textContent=failedCovers?"Backup merged; some covers could not be restored.":"Backup merged; existing notes and covers preserved."
    }catch(error){$("storage-status").textContent="Import unsuccessful: "+error.message}
  }
  root.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view,true)));
  root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
  $("encounter-next").addEventListener("click",()=>{encounterOffset++;renderEncounter()});
  const lawAll=el("option","","International law — all");lawAll.value="international-law";$("library-domain").append(lawAll);
  const legacyGroup=el("optgroup"),lawGroup=el("optgroup");legacyGroup.label="Economics & political thought";lawGroup.label="International law";$("library-domain").append(legacyGroup,lawGroup);
  for(const d of domainDefs){const option=el("option","",d.title);option.value=d.id;(legalDomains.has(d.id)?lawGroup:legacyGroup).append(option);const personal=el("option","",d.title);personal.value=d.id;$("profile-domain").append(personal)}
  $("library-query").addEventListener("input",()=>{clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>renderLibrary(true),150)});
  for(const id of ["library-domain","library-status","library-priority"])$(id).addEventListener("change",()=>{clearTimeout(searchDebounce);renderLibrary(true)});
  $("library-more").addEventListener("click",loadMoreReadings);
  $("clear-keyword").addEventListener("click",()=>{activeKeyword="";renderLibrary(true)});
  $("library-reset").addEventListener("click",()=>{clearTimeout(searchDebounce);activeKeyword="";for(const id of ["library-query","library-domain","library-status","library-priority"])$(id).value="";renderLibrary(true)});
  for(const mode of ["grid","list"])$("display-"+mode).addEventListener("click",()=>{if(state.presentation===mode)return;state.presentation=mode;saveState();renderLibrary()});
  for(const [id,label] of [["legal-doctrine","Legal doctrine (previous category)"],["legal-reference","Legal repositories (previous category)"]]){const opt=el("option","",label);opt.value=id;$("profile-domain").append(opt)}
  $("biblio-search-form").addEventListener("submit",e=>{e.preventDefault();activeMaterial="all";activeKeyword="";$("library-query").value=$("biblio-search").value;$("library-domain").value="";$("library-status").value="";$("library-priority").value="";libraryVisible=LIBRARY_BATCH;clearTimeout(searchDebounce);showView("library",true)});
  $("close-reading").addEventListener("click",closeDetail);$("reading-dialog").addEventListener("close",()=>{hideCoverEditor();returnFocus()});
  $("detail-complete").addEventListener("click",()=>{if(!validBook(activeDetail))return;if(completed.has(activeDetail))completed.delete(activeDetail);else completed.add(activeDetail);saveDone();afterBookUpdate()});
  $("detail-save").addEventListener("click",()=>{if(!validBook(activeDetail))return;if(state.saved.includes(activeDetail))state.saved=state.saved.filter(id=>id!==activeDetail);else state.saved.push(activeDetail);saveState();afterBookUpdate()});
  function persistNote(announce=true){if(!activeDetail||!validNoteKey(activeDetail))return;const note=$("detail-note").value.slice(0,20000);if(note.trim())state.notes[activeDetail]=note;else delete state.notes[activeDetail];saveState();if(announce)$("note-status").textContent=storageAvailable?"Note saved":"In memory only — export a backup";if(activeView==="notebook")renderNotebook()}
  $("detail-note-save").addEventListener("click",()=>persistNote());$("reading-dialog").addEventListener("cancel",()=>persistNote(false));
  const atmosphere=window.BiblioAtmosphere?.init({
    root,
    showLibrary:()=>showView("library",false),
    openLast:()=>{if(validBook(state.currentId))openBook(state.currentId)},
    hasLast:()=>validBook(state.currentId),
    timer:()=>state.timer?{duration:state.timer.duration,remaining:timeRemaining(state.timer),running:state.timer.runningSince!==null}:null,
    startTimer:(minutes,environment)=>{
      if(state.timer)return;
      if(!Number.isInteger(minutes)||minutes<5||minutes>120||minutes%5!==0)return;
      duration.value=String(minutes);state.timer={duration:minutes,remaining:minutes*60,runningSince:Date.now(),mode:state.mode,bookId:state.currentId,environment};
      saveState();renderTimer();
    },
    toggleTimer,finishTimer,
  });
  duration.addEventListener("change",renderTimer);
  $("timer-start").addEventListener("click",()=>{if(atmosphere)atmosphere.choose();else toggleTimer()});
  $("focus-open").addEventListener("click",()=>atmosphere?.choose());
  $("replay-entrance").addEventListener("click",()=>atmosphere?.exit());
  $("timer-end").addEventListener("click",finishTimer);
  $("export-data").addEventListener("click",exportBackup);$("import-data").addEventListener("change",e=>{importBackup(e.target.files?.[0]);e.target.value=""});
  window.addEventListener("storage",e=>{if(e.key===BOOK_KEY){const value=read(BOOK_KEY,{});if(validObj(value)){legacy=value;completed.clear();for(const b of books)if(value[b.id]===true)completed.add(b.id);afterBookUpdate()}}});
  window.addEventListener("keydown",e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"&&!$("reading-dialog").open&&!$("profile-dialog").open&&!document.getElementById("af-chooser")?.open){e.preventDefault();root.scrollIntoView({block:"start",behavior:"instant"});$("biblio-search").focus()}
  });
  const profileDialog=$("profile-dialog");
  function openProfile(){
    $("profile-name").value=state.profile.name;$("profile-goal").value=state.profile.goal;$("profile-domain").value=state.profile.domain;
    profileDialog.showModal();$("profile-name").focus()
  }
  $("profile-open").addEventListener("click",openProfile);$("customise-open").addEventListener("click",openProfile);
  $("profile-close").addEventListener("click",()=>profileDialog.close());
  $("profile-form").addEventListener("submit",e=>{e.preventDefault();state.profile={name:$("profile-name").value.trim().slice(0,35),goal:$("profile-goal").value.trim().slice(0,100),domain:validProfileDomain($("profile-domain").value)?$("profile-domain").value:""};encounterOffset=0;saveState();renderRoom();profileDialog.close()});
  bindCoverEditor();const coverReady=initialiseCovers();
  saveState();renderRoom();renderTimer();
  if(location.hash==="#international-law"){activeMaterial="all";$("library-domain").value="international-law";showView("library",false); }
  // Reveal the disciplines on entry without ever making content unavailable.
  if(typeof IntersectionObserver!=="undefined"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.animate([{opacity:.55,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:500,easing:"cubic-bezier(.22,1,.36,1)",fill:"none"});observer.unobserve(entry.target)}}},{threshold:.1});
    for(const node of root.querySelectorAll(".room-primary,.daily-row,.domain-section"))observer.observe(node);
  }
  setInterval(()=>{if(state.timer?.runningSince!==null&&state.timer)renderTimer()},500);
})();

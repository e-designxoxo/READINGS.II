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
  const domainDefs=[
    {id:"thought",title:"Economic Thought",ids:"E01 E02 E03 E04 E05 E07 E09 E12 E40 E41 E42 E36 E39"},
    {id:"trade",title:"International Trade",ids:"E06 E08 E26 E29 E34 E38"},
    {id:"policy",title:"Economic Policy",ids:"E13 E17 E19 E21 E35"},
    {id:"finance",title:"Finance & Crises",ids:"E11 E20 E22 E27"},
    {id:"institutions",title:"Institutions & Development",ids:"E23 E24 E25 E28"},
    {id:"political",title:"Political Economy",ids:"E14 E15 E16 E18"},
    {id:"ideologies",title:"Political Theory & Ideologies",ids:"E43 E44 E45 E46 E47"},
    {id:"capital",title:"Capital & Taxation",ids:"E10 E30 E31 E32 E33"},
    {id:"law",title:"Law & Economics",ids:"E37"}
  ].map(d=>({...d,ids:d.ids.split(" ").filter(id=>bookById.has(id))}));
  const known=new Set(domainDefs.flatMap(d=>d.ids));
  if(books.some(b=>!known.has(b.id)))domainDefs.push({id:"other",title:"Other Readings",ids:books.filter(b=>!known.has(b.id)).map(b=>b.id)});
  const domainById=new Map(domainDefs.map(d=>[d.id,d]));
  const bookDomain=new Map(domainDefs.flatMap(d=>d.ids.map(id=>[id,d])));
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
  const verifyTimer=t=>validObj(t)&&[15,25,45].includes(t.duration)&&Number.isFinite(t.remaining)&&t.remaining>=0&&t.remaining<=t.duration*60&& (t.runningSince===null||Number.isFinite(t.runningSince))&&typeof t.mode==="string"&&Object.hasOwn(modes,t.mode);
  const state={
    currentId:validBook(safe.currentId)?safe.currentId:null,
    mode:Object.hasOwn(modes,safe.mode)?safe.mode:"reading",
    saved:Array.isArray(safe.saved)?[...new Set(safe.saved.filter(validBook))]:[],
    notes:Object.fromEntries(Object.entries(validObj(safe.notes)?safe.notes:{}).filter(([k,v])=>validNoteKey(k)&&typeof v==="string").map(([k,v])=>[k,v.slice(0,20000)])),
    sessions:Array.isArray(safe.sessions)?safe.sessions.filter(s=>validObj(s)&&typeof s.id==="string"&&Number.isFinite(s.seconds)&&s.seconds>0&&s.seconds<=2700&&typeof s.mode==="string"&&Object.hasOwn(modes,s.mode)&&typeof s.date==="string").slice(0,100):[],
    visits:Number.isSafeInteger(safe.visits)&&safe.visits>=0?safe.visits:0,
    timer:verifyTimer(safe.timer)?safe.timer:null,
    profile:{
      name:typeof safe.profile?.name==="string"?safe.profile.name.slice(0,35):"",
      domain:domainById.has(safe.profile?.domain)?safe.profile.domain:"",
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
  let previousActive=document.activeElement;
  const localDateKey=()=>{const d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate()};
  function recommended(){
    if(state.mode==="reading"&&state.currentId&&!completed.has(state.currentId)&&(!state.profile.domain||bookDomain.get(state.currentId)?.id===state.profile.domain))return bookById.get(state.currentId);
    const order=modes[state.mode].domains;
    let list=books.filter(b=>!completed.has(b.id)&&(state.profile.domain?bookDomain.get(b.id)?.id===state.profile.domain:order.includes(bookDomain.get(b.id)?.id)));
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
    $("focus-description").textContent=modes[state.mode].description;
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
      const right=el("span","domain-right");right.append(el("span","",d.ids.filter(id=>completed.has(id)).length+"/"+d.ids.length+" read"),el("span","domain-arrow","↗"));
      const button=makeButton("",()=>{showView("library",true);$("library-domain").value=d.id;$("library-status").value="";$("library-query").value="";renderLibrary()},"domain-link");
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
    if(!["room","library","debates","notebook"].includes(name))return;
    activeView=name;
    root.querySelectorAll("[data-panel]").forEach(p=>p.hidden=p.dataset.panel!==name);
    root.querySelectorAll(".biblio-nav [data-view]").forEach(b=>{if(b.dataset.view===name)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
    if(name==="room")renderRoom();
    if(name==="library")renderLibrary();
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
  const themes=["auto","navy","sage","ivory","wine","cobalt","plum"];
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
    renderRoom();if(activeView==="library")renderLibrary();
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
      const img=el("img","publisher-cover");img.alt="";img.loading="lazy";
      img.addEventListener("load",()=>cover.setAttribute("data-jacket","true"));
      img.addEventListener("error",()=>{cover.removeAttribute("data-jacket");img.hidden=true});
      img.src=book.cover;cover.append(img);
    }
    if(chosen.source==="image"&&chosen.image){
      const img=el("img","publisher-cover personal-cover-image");img.alt="";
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
    const stage=el("span","shelf-stage");stage.append(bookCover(book));
    const details=el("span","shelf-details");
    details.append(el("span","shelf-author",book.author),el("strong","shelf-title",book.title));
    const footer=el("span","shelf-card-footer");
    footer.append(el("span","shelf-discipline",bookDomain.get(book.id)?.title||"Library"));
    const status=el("span","shelf-status",completed.has(book.id)?"✓ Read":state.saved.includes(book.id)?"Saved":"↗");
    if(completed.has(book.id))status.setAttribute("data-completed","true");
    footer.append(status);details.append(footer);card.append(stage,details);return card;
  }
  function renderLibrary(){
    const query=normal($("library-query").value.trim()),domain=$("library-domain").value,status=$("library-status").value;
    const list=books.filter(b=>(!domain||bookDomain.get(b.id)?.id===domain)&&(!status||(status==="completed"?completed.has(b.id):status==="saved"?state.saved.includes(b.id):!completed.has(b.id)))&&(!query||normal([b.author,b.title,b.reading,bookDomain.get(b.id)?.title].join(" ")).includes(query)));
    $("library-count").textContent=list.length+" reading"+(list.length===1?"":"s")+" found";
    const target=$("library-list");target.replaceChildren();
    if(!list.length){empty(target,"No matching readings. Try another search or filter.");return}
    const fragment=document.createDocumentFragment();for(const b of list)fragment.append(shelfCard(b));target.append(fragment)
  }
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
    for(const s of state.sessions.slice(0,15)){const label=el("div","notebook-item"),d=new Date(s.date);label.append(el("strong","",s.mode[0].toUpperCase()+s.mode.slice(1)+" · "+Math.floor(s.seconds/60)+"m "+s.seconds%60+"s timed"),el("small","",Number.isNaN(d.getTime())?"":d.toLocaleDateString("en-GB")));sessions.append(label)}
    if(!state.sessions.length)empty(sessions,"Start a focus timer to record a session.")
  }
  function showDialog(key,title,author,domain,plan,isBook){
    const dialog=$("reading-dialog");
    if(!dialog.open)previousActive=document.activeElement;
    activeDetail=key;$("detail-domain").textContent=domain;$("detail-author").textContent=author;$("detail-title").textContent=title;$("detail-plan").textContent=plan;
    $("detail-note").value=state.notes[key]||"";$("note-status").textContent="";
    $("detail-book-controls").hidden=!isBook;
    hideCoverEditor();$("fiche-cover-column").hidden=!isBook;
    $("detail-cover").hidden=!isBook;$("detail-cover").replaceChildren();
    $("detail-scope-label").hidden=!isBook;
    if(isBook&&bookById.has(key))$("detail-cover").append(bookCover(bookById.get(key)));
    dialog.setAttribute("data-book",String(isBook));
    $("detail-sources").hidden=true;$("detail-source-list").replaceChildren();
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
    state.currentId=id;saveState();renderRoom();
    showDialog(id,b.title,b.author,bookDomain.get(id)?.title||"Library",b.reading,true);
    refreshBookControls(id);
    const target=$("detail-source-list");
    for(const source of sources.filter(s=>typeof s.related==="string"&&s.related.match(/E\d+/g)?.includes(id))){
      let url;try{url=new URL(source.url)}catch{continue}
      if(!["http:","https:"].includes(url.protocol))continue;
      const a=el("a","source-link",source.title+" ↗");a.href=url.href;a.target="_blank";a.rel="noopener noreferrer";a.append(el("small","",[source.access,source.caution].filter(Boolean).join(" · ")));target.append(a)
    }
    $("detail-sources").hidden=!target.children.length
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
  function afterBookUpdate(){if(activeDetail&&validBook(activeDetail))refreshBookControls(activeDetail);renderRoom();if(activeView==="library")renderLibrary();if(activeView==="notebook")renderNotebook()}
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
    if(seconds>0)state.sessions.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,7),date:new Date().toISOString(),mode:t.mode,seconds,bookId:t.bookId});
    state.sessions=state.sessions.slice(0,100);state.timer=null;saveState();renderTimer();renderActivity();if(activeView==="notebook")renderNotebook()
  }
  function renderTimer(){
    const t=state.timer,seconds=timeRemaining(t);
    $("focus-ring").style.setProperty("--timer-p",((t?1-seconds/(t.duration*60):0)*100)+"%");
    if(t&&seconds===0){finishTimer();$("focus-foot").textContent="Timer completed. Record what you learned in your notebook.";return}
    $("timer-display").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");
    $("focus-time-label").textContent=(t?t.duration:Number(duration.value))+" min";
    $("timer-start").textContent=!t?"Begin focus":t.runningSince===null?"Resume":"Pause";
    $("timer-end").hidden=!t;duration.disabled=!!t;
    $("focus-foot").textContent=t?"Timed session · "+t.mode:"Timed sessions are saved in Notebook."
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
      if(Array.isArray(x.sessions)){const existing=new Set(state.sessions.map(s=>s.id));for(const s of x.sessions)if(validObj(s)&&typeof s.id==="string"&&!existing.has(s.id)&&Number.isFinite(s.seconds)&&s.seconds>0&&s.seconds<=2700&&typeof s.mode==="string"&&Object.hasOwn(modes,s.mode)&&typeof s.date==="string"){existing.add(s.id);state.sessions.push(s)}state.sessions=state.sessions.sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,100)}
      if(validObj(x.profile)){const p=x.profile;if(!state.profile.name&&typeof p.name==="string")state.profile.name=p.name.slice(0,35);if(!state.profile.goal&&typeof p.goal==="string")state.profile.goal=p.goal.slice(0,100);if(!state.profile.domain&&domainById.has(p.domain))state.profile.domain=p.domain}
      await coverReady;
      let failedCovers=0;
      if(validObj(x.covers))for(const[id,value]of Object.entries(x.covers)){const v=sanitiseCover(id,value);if(v&&!coverMap.has(id)){try{await storeCover(id,v)}catch{failedCovers++}}}
      saveDone();saveState();refreshCoverViews();renderNotebook();$("storage-status").textContent=failedCovers?"Backup merged; some covers could not be restored.":"Backup merged; existing notes and covers preserved."
    }catch(error){$("storage-status").textContent="Import unsuccessful: "+error.message}
  }
  root.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view,true)));
  root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
  $("encounter-next").addEventListener("click",()=>{encounterOffset++;renderEncounter()});
  for(const d of domainDefs){const option=el("option","",d.title);option.value=d.id;$("library-domain").append(option);const personal=el("option","",d.title);personal.value=d.id;$("profile-domain").append(personal)}
  for(const id of ["library-query","library-domain","library-status"])$(id).addEventListener(id==="library-query"?"input":"change",renderLibrary);
  $("biblio-search-form").addEventListener("submit",e=>{e.preventDefault();$("library-query").value=$("biblio-search").value;$("library-domain").value="";$("library-status").value="";showView("library",true)});
  $("close-reading").addEventListener("click",closeDetail);$("reading-dialog").addEventListener("close",()=>{hideCoverEditor();returnFocus()});
  $("detail-complete").addEventListener("click",()=>{if(!validBook(activeDetail))return;if(completed.has(activeDetail))completed.delete(activeDetail);else completed.add(activeDetail);saveDone();afterBookUpdate()});
  $("detail-save").addEventListener("click",()=>{if(!validBook(activeDetail))return;if(state.saved.includes(activeDetail))state.saved=state.saved.filter(id=>id!==activeDetail);else state.saved.push(activeDetail);saveState();afterBookUpdate()});
  function persistNote(announce=true){if(!activeDetail||!validNoteKey(activeDetail))return;const note=$("detail-note").value.slice(0,20000);if(note.trim())state.notes[activeDetail]=note;else delete state.notes[activeDetail];saveState();if(announce)$("note-status").textContent=storageAvailable?"Note saved":"In memory only — export a backup";if(activeView==="notebook")renderNotebook()}
  $("detail-note-save").addEventListener("click",()=>persistNote());$("reading-dialog").addEventListener("cancel",()=>persistNote(false));
  duration.addEventListener("change",renderTimer);$("timer-start").addEventListener("click",toggleTimer);$("timer-end").addEventListener("click",finishTimer);
  $("export-data").addEventListener("click",exportBackup);$("import-data").addEventListener("change",e=>{importBackup(e.target.files?.[0]);e.target.value=""});
  window.addEventListener("storage",e=>{if(e.key===BOOK_KEY){const value=read(BOOK_KEY,{});if(validObj(value)){legacy=value;completed.clear();for(const b of books)if(value[b.id]===true)completed.add(b.id);afterBookUpdate()}}});
  window.addEventListener("keydown",e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"&&!$("reading-dialog").open&&!$("profile-dialog").open){e.preventDefault();root.scrollIntoView({block:"start",behavior:"instant"});$("biblio-search").focus()}
  });
  const profileDialog=$("profile-dialog");
  function openProfile(){
    $("profile-name").value=state.profile.name;$("profile-goal").value=state.profile.goal;$("profile-domain").value=state.profile.domain;
    profileDialog.showModal();$("profile-name").focus()
  }
  $("profile-open").addEventListener("click",openProfile);$("customise-open").addEventListener("click",openProfile);
  $("profile-close").addEventListener("click",()=>profileDialog.close());
  $("profile-form").addEventListener("submit",e=>{e.preventDefault();state.profile={name:$("profile-name").value.trim().slice(0,35),goal:$("profile-goal").value.trim().slice(0,100),domain:domainById.has($("profile-domain").value)?$("profile-domain").value:""};encounterOffset=0;saveState();renderRoom();profileDialog.close()});
  bindCoverEditor();const coverReady=initialiseCovers();
  saveState();renderRoom();renderTimer();
  // Reveal the disciplines on entry without ever making content unavailable.
  if(typeof IntersectionObserver!=="undefined"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.animate([{opacity:.55,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:500,easing:"cubic-bezier(.22,1,.36,1)",fill:"none"});observer.unobserve(entry.target)}}},{threshold:.1});
    for(const node of root.querySelectorAll(".room-primary,.daily-row,.domain-section"))observer.observe(node);
  }
  setInterval(()=>{if(state.timer?.runningSince!==null&&state.timer)renderTimer()},500);
})();

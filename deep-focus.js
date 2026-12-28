/* Bibliothecae — environmental mode. The catalogue remains the application. */
"use strict";
window.BiblioAtmosphere={init(api){
  const html=document.documentElement,$=id=>document.getElementById(id);
  const rooms={
    scriptorium:{name:"Scriptorium",place:"THE OLD LIBRARY",desc:"Warm brass, walnut shelves and a lamp beside an open book.",sound:"hush"},
    clarity:{name:"Clarity",place:"THE DAYLIGHT STUDY",desc:"Pale oak, softened sunlight and a quiet place to think.",sound:"hush"},
    nocturne:{name:"Nocturne",place:"PARIS · AFTER THE RAIN",desc:"A rainy window, distant city lights and the warmth of a reading lamp.",sound:"rain"},
    solitude:{name:"Solitude",place:"THE FOREST RETREAT",desc:"Misty evergreens, timber and the quiet of a secluded retreat.",sound:"wind"}
  };
  const key="bibliothecae.atmosphere.v3";
  const storage=(()=>{try{return JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{return {}}})();
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  let env=Object.hasOwn(rooms,storage.env)?storage.env:"scriptorium",light=Number.isFinite(storage.light)?clamp(storage.light,0,100):70,motion=Number.isFinite(storage.motion)?clamp(storage.motion,0,100):75;
  let activeMode=false,choosing=false,previous=null,viewOnly=false,face=0,frame=0,lastTime=0,particles=[],w=0,h=0,ambient=null,audioURL=null,fsOwned=false,fadeTimeout=0;
  let volume=35,soundStyle=rooms[env].sound;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const layer=document.createElement("div");layer.id="af-world";layer.hidden=true;layer.setAttribute("aria-hidden","true");
  layer.innerHTML='<div class="af-photo" data-photo="0"></div><div class="af-photo" data-photo="1"></div><div class="af-dimmer"></div><div class="af-glow"></div><div class="af-mist"></div><canvas id="af-effects"></canvas><div class="af-shade"></div>';
  document.body.prepend(layer);
  const photos=[...layer.querySelectorAll(".af-photo")];
  const chooser=document.createElement("dialog");chooser.id="af-chooser";chooser.setAttribute("aria-labelledby","af-room-name");
  chooser.innerHTML=`
    <div class="af-entrance-inner">
      <header class="af-entrance-top">
        <span class="af-wordmark">B. <small>Bibliothecae / Focus</small></span>
        <button id="af-cancel" class="af-glass-button" type="button" aria-label="Close environment selector">Close ×</button>
      </header>
      <div class="af-entrance-copy">
        <p class="af-overline" id="af-room-place"></p>
        <h1 id="af-room-name"></h1>
        <p id="af-room-description"></p>
      </div>
      <div class="af-entrance-bottom">
        <div class="af-room-rail" role="group" aria-label="Choose reading environment">
          ${Object.entries(rooms).map(([id,r])=>'<button class="af-room-button" type="button" data-af-room="'+id+'" aria-pressed="false"><span class="af-thumb" data-af-scene="'+id+'"></span><strong>'+r.name+'</strong></button>').join("")}
        </div>
        <div class="af-entrance-actions">
          <div class="af-preferences">
            <label for="af-enter-duration">Time</label>
            <select id="af-enter-duration"><option value="0">Untimed</option><option value="15">15 min</option><option value="25">25 min</option><option value="50">50 min</option><option value="75">75 min</option><option value="120">120 min</option></select>
            <button type="button" id="af-preview-sound" class="af-glass-button" aria-pressed="false">Sound off</button>
          </div>
          <button type="button" id="af-enter" class="af-enter">Enter the library <span aria-hidden="true">↗</span></button>
        </div>
        <p class="af-entrance-hint" id="af-enter-hint">Read at your own pace.</p>
      </div>
    </div>`;
  document.body.append(chooser);
  const dock=document.createElement("div");dock.id="af-dock";dock.hidden=true;dock.setAttribute("aria-label","Focus controls");
  dock.innerHTML=`
    <div id="af-dock-panel" class="af-popover" hidden>
      <section id="af-panel-time" hidden>
        <div class="af-popover-heading"><h3>Reading time</h3><button data-af-close type="button" aria-label="Close">×</button></div>
        <label for="af-timer-duration">Optional countdown</label>
        <div class="af-range-row"><input type="range" id="af-timer-duration" min="5" max="120" step="5" value="50"><output id="af-timer-value">50 min</output></div>
        <div class="af-panel-actions"><button type="button" id="af-timer-start" class="af-solid-button">Start timer</button><button type="button" id="af-timer-pause" class="af-small-button" hidden>Pause</button><button type="button" id="af-timer-end" class="af-small-button" hidden>End & save</button></div>
      </section>
      <section id="af-panel-sound" hidden>
        <div class="af-popover-heading"><h3>Soundscape</h3><button data-af-close type="button" aria-label="Close">×</button></div>
        <label for="af-sound-style">Atmosphere</label><select id="af-sound-style"><option value="hush">Soft hush</option><option value="rain">Rain-like noise</option><option value="wind">Forest-like noise</option></select>
        <button type="button" id="af-ambient" class="af-small-button" aria-pressed="false">Play ambience</button>
        <label for="af-volume">Volume</label><input id="af-volume" type="range" min="0" max="100" value="35">
        <label for="af-audio-file">Personal audio</label><input id="af-audio-file" type="file" accept="audio/*"><audio id="af-audio" controls loop hidden></audio>
        <label for="af-audio-link">External player</label><input id="af-audio-link" type="url" placeholder="YouTube or Spotify URL"><button id="af-open-link" class="af-small-button" type="button">Open link ↗</button>
      </section>
      <section id="af-panel-light" hidden>
        <div class="af-popover-heading"><h3>Atmosphere</h3><button data-af-close type="button" aria-label="Close">×</button></div>
        <label for="af-light">Room lighting</label><input id="af-light" type="range" min="0" max="100">
        <label for="af-motion">Living scenery</label><input id="af-motion" type="range" min="0" max="100">
        <label class="af-check"><input id="af-lamp" type="checkbox" checked> Warm reading lamp</label>
        <p class="af-small-note">Zero movement makes the scene still. Your system's reduced-motion preference is respected.</p>
      </section>
    </div>
    <div class="af-dock-main">
      <button type="button" id="af-change-room" class="af-dock-room"><span class="af-chip" id="af-dock-thumb"></span><span id="af-dock-name"></span><span aria-hidden="true">⌄</span></button>
      <button type="button" id="af-time-control" class="af-dock-control"><span aria-hidden="true">◷</span><strong id="af-dock-time">Untimed</strong></button>
      <button type="button" id="af-sound-control" class="af-dock-control" aria-label="Soundscape"><span aria-hidden="true">♫</span><span class="af-control-label">Sound</span></button>
      <button type="button" id="af-light-control" class="af-dock-control" aria-label="Lighting and movement"><span aria-hidden="true">☼</span><span class="af-control-label">Light</span></button>
      <button type="button" id="af-last-reading" class="af-dock-control" title="Continue last reading" aria-label="Continue last reading"><span aria-hidden="true">▤</span><span class="af-control-label">Last book</span></button>
      <button type="button" id="af-look-around" class="af-dock-control" aria-label="Look around" aria-pressed="false"><span aria-hidden="true">◉</span><span class="af-control-label" id="af-look-label">Scene</span></button>
      <button type="button" id="af-fullscreen" class="af-dock-control" aria-label="Full screen" title="Full screen"><span aria-hidden="true">⛶</span></button>
      <button type="button" id="af-exit" class="af-dock-exit" aria-label="Leave focus" title="Leave focus">Exit <span aria-hidden="true">↗</span></button>
    </div>`;
  document.body.append(dock);
  const banner=document.createElement("div");banner.id="af-banner";banner.hidden=true;
  banner.innerHTML='<span class="af-banner-label"><span class="af-live-dot" aria-hidden="true"></span><span id="af-banner-room"></span></span><button type="button" id="af-banner-change">Change environment ↗</button>';
  api.root.querySelector(".biblio-content").prepend(banner);
  const savePrefs=()=>{try{localStorage.setItem(key,JSON.stringify({env,light,motion}))}catch{}};
  function showScene(next,animate=true){
    if(!Object.hasOwn(rooms,next))return;
    if(next!==env||!photos[face].dataset.afScene){
      const other=1-face;if(animate&&!reduced.matches){photos.forEach(p=>p.classList.remove("af-instant"));void photos[face].offsetWidth;}photos[other].dataset.afScene=next;photos[other].classList.add("af-visible");photos[face].classList.remove("af-visible");face=other;
      if(!animate||reduced.matches)photos[other].classList.add("af-instant");else photos[other].classList.remove("af-instant");
      particles=[];env=next;
    }
    layer.dataset.afEnv=env;html.dataset.afEnv=env;
    $("af-room-name").textContent=rooms[env].name+"."; $("af-room-place").textContent=rooms[env].place;$("af-room-description").textContent=rooms[env].desc;
    $("af-dock-name").textContent=rooms[env].name;if($("af-fiche-room"))$("af-fiche-room").textContent=rooms[env].name;$("af-banner-room").textContent=rooms[env].name;$("af-dock-thumb").dataset.afScene=env;
    chooser.querySelectorAll("[data-af-room]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.afRoom===env)));
    if(!ambient){soundStyle=rooms[env].sound;$("af-sound-style").value=soundStyle;}
  }
  function applyPrefs(){
    layer.style.setProperty("--af-light",light/100);layer.style.setProperty("--af-darkness",.56*(1-light/100));layer.style.setProperty("--af-motion",motion/100);
    layer.dataset.afStill=String(motion===0||reduced.matches);
    $("af-light").value=light;$("af-motion").value=motion;
    if(!motion||reduced.matches){if(frame)cancelAnimationFrame(frame);frame=0;ctx?.clearRect(0,0,w,h)}else if(activeMode||choosing)startEffects();
  }
  function setSceneOnly(on){viewOnly=!!on;html.classList.toggle("af-scene-only",viewOnly);api.root.querySelector(".biblio-shell").inert=viewOnly;$("af-look-around").setAttribute("aria-pressed",String(viewOnly));$("af-look-label").textContent=viewOnly?"Library":"Scene";}
  function choose(){
    if(chooser.open)return;previous={env,wasActive:activeMode,viewOnly,focused:document.activeElement};
    if(viewOnly)setSceneOnly(false);
    closePopover();choosing=true;html.classList.add("af-choosing");layer.hidden=false;showScene(env,false);applyPrefs();
    const timer=api.timer();$("af-enter-duration").disabled=!!timer;$("af-enter-duration").value="0";
    $("af-enter-hint").textContent=timer?"Your existing timer continues.":activeMode?"Your books and current view stay with you.":"Read at your own pace. The timer is optional.";
    $("af-enter").firstChild.textContent=activeMode?"Return to the library ":"Enter the library ";
    chooser.showModal();chooser.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  }
  function cancel(){
    if(!choosing)return;choosing=false;chooser.close();html.classList.remove("af-choosing");
    if(previous?.wasActive){showScene(previous.env);if(previous.viewOnly)setSceneOnly(true)}else{layer.hidden=true;stopAmbience();stopEffects();}
    previous?.focused?.focus?.({preventScroll:true});
  }
  function enter(){
    if(!choosing)return;const wasActive=activeMode;choosing=false;activeMode=true;html.classList.add("af-active");html.classList.remove("af-choosing");chooser.close();dock.hidden=false;banner.hidden=false;setSceneOnly(false);savePrefs();applyPrefs();
    if(!wasActive){api.showLibrary();window.scrollTo({top:0,left:0,behavior:"instant"});}
    const n=Number($("af-enter-duration").value);if(n>0&&!api.timer())api.startTimer(n,rooms[env].name);
    syncTimer();refreshDock();$("af-change-room").focus({preventScroll:true});
  }
  function exit(){
    if(!activeMode)return;closePopover();setSceneOnly(false);activeMode=false;html.classList.remove("af-active");html.classList.remove("af-choosing");layer.hidden=true;dock.hidden=true;banner.hidden=true;stopEffects();stopAmbience();stopAudio();
    if(api.timer())api.finishTimer();
    if(fsOwned&&document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});fsOwned=false;
    savePrefs();$("focus-open")?.focus({preventScroll:true});
  }
  function closePopover(){ $("af-dock-panel").hidden=true;for(const p of ["time","sound","light"])$("af-panel-"+p).hidden=true;dock.classList.remove("af-panel-open");}
  function showPopover(name){const node=$("af-panel-"+name),visible=!node.hidden;closePopover();if(visible)return;$("af-dock-panel").hidden=false;node.hidden=false;dock.classList.add("af-panel-open");refreshDock();}
  chooser.querySelectorAll("[data-af-room]").forEach(b=>b.onclick=()=>showScene(b.dataset.afRoom));
  $("af-cancel").onclick=cancel;chooser.addEventListener("cancel",e=>{e.preventDefault();cancel()});$("af-enter").onclick=enter;
  $("af-change-room").onclick=choose;$("af-banner-change").onclick=choose;$("af-exit").onclick=exit;
  $("af-time-control").onclick=()=>showPopover("time");$("af-sound-control").onclick=()=>showPopover("sound");$("af-light-control").onclick=()=>showPopover("light");
  dock.querySelectorAll("[data-af-close]").forEach(b=>b.onclick=closePopover);
  $("af-last-reading").onclick=()=>{if(api.hasLast()){setSceneOnly(false);api.openLast()}};$("af-look-around").onclick=()=>{closePopover();setSceneOnly(!viewOnly)};
  $("af-fullscreen").onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();fsOwned=false}else{await html.requestFullscreen();fsOwned=true}}catch{$("af-fullscreen").title="Full screen unavailable"}};
  document.addEventListener("fullscreenchange",()=>{$("af-fullscreen").setAttribute("aria-label",document.fullscreenElement?"Exit full screen":"Full screen")});
  $("af-light").oninput=e=>{light=Number(e.target.value);applyPrefs();savePrefs()};$("af-motion").oninput=e=>{motion=Number(e.target.value);applyPrefs();savePrefs()};
  function applyLamp(on){$("af-lamp").checked=on;html.classList.toggle("af-lamp-off",!on);$("af-fiche-lamp")?.setAttribute("aria-pressed",String(on))}
  $("af-lamp").onchange=e=>applyLamp(e.target.checked);
  if($("af-fiche-lamp"))$("af-fiche-lamp").onclick=()=>applyLamp(!$("af-lamp").checked);
  if($("af-fiche-pause"))$("af-fiche-pause").onclick=()=>api.toggleTimer();
  $("af-timer-duration").oninput=e=>$("af-timer-value").textContent=e.target.value+" min";
  $("af-timer-start").onclick=()=>api.startTimer(Number($("af-timer-duration").value),rooms[env].name);
  $("af-timer-pause").onclick=()=>api.toggleTimer();$("af-timer-end").onclick=()=>api.finishTimer();
  function syncTimer(){
    const t=api.timer();$("af-dock-time").textContent=t?String(Math.floor(t.remaining/60)).padStart(2,"0")+":"+String(t.remaining%60).padStart(2,"0"):"Untimed";
    $("af-time-control").classList.toggle("af-timer-paused",!!t&&!t.running);$("af-timer-start").hidden=!!t;$("af-timer-pause").hidden=!t;$("af-timer-end").hidden=!t;$("af-timer-duration").disabled=!!t;
    $("af-timer-pause").textContent=t?.running?"Pause":"Resume";$("af-last-reading").disabled=!api.hasLast();if($("af-fiche-clock"))$("af-fiche-clock").textContent=$("af-dock-time").textContent;if($("af-fiche-pause")){$("af-fiche-pause").hidden=!t;$("af-fiche-pause").textContent=t?.running?"Pause":"Resume"}
  }
  function refreshDock(){dock.classList.remove("af-faded");clearTimeout(fadeTimeout);fadeTimeout=setTimeout(()=>{if(activeMode&&!dock.matches(":hover")&&!dock.matches(":focus-within")&&$("af-dock-panel").hidden)dock.classList.add("af-faded")},5500)}
  dock.addEventListener("pointerenter",refreshDock);dock.addEventListener("pointerleave",refreshDock);dock.addEventListener("focusin",refreshDock);dock.addEventListener("focusout",refreshDock);document.addEventListener("pointermove",e=>{if(activeMode&&e.clientY>innerHeight-130)refreshDock()},{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&activeMode&&!choosing&&!$("reading-dialog")?.open&&!$("profile-dialog")?.open){if(!$("af-dock-panel").hidden){closePopover();e.preventDefault()}else if(viewOnly){setSceneOnly(false);e.preventDefault()}}});
  function stopAmbience(){if(ambient){ambient.audioContext.close().catch(()=>{});ambient=null}soundUI()}
  function soundUI(){$("af-ambient").textContent=ambient?"Stop ambience":"Play ambience";$("af-preview-sound").textContent=ambient?"Sound on":"Sound off";$("af-ambient").setAttribute("aria-pressed",String(!!ambient));$("af-preview-sound").setAttribute("aria-pressed",String(!!ambient));$("af-sound-control").classList.toggle("af-sound-on",!!ambient)}
  async function toggleSound(){
    if(ambient){stopAmbience();return}
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error();const audioContext=new Audio();await audioContext.resume();
      if(!activeMode&&!choosing){await audioContext.close();return}
      const count=audioContext.sampleRate*4,buf=audioContext.createBuffer(1,count,audioContext.sampleRate),data=buf.getChannelData(0);let v=0;
      for(let i=0;i<count;i++){v=(v+0.026*(Math.random()*2-1))/1.026;data[i]=v*3.1}
      const source=audioContext.createBufferSource(),filter=audioContext.createBiquadFilter(),gain=audioContext.createGain();source.buffer=buf;source.loop=true;filter.type="lowpass";filter.frequency.value={hush:740,rain:2300,wind:340}[soundStyle];gain.gain.value=volume/100*.17;source.connect(filter).connect(gain).connect(audioContext.destination);source.start();ambient={audioContext,filter,gain};soundUI();
    }catch{$("af-preview-sound").textContent="Sound unavailable";$("af-ambient").textContent="Sound unavailable"}
  }
  $("af-ambient").onclick=$("af-preview-sound").onclick=toggleSound;
  $("af-sound-style").onchange=e=>{soundStyle=e.target.value;if(ambient)ambient.filter.frequency.setTargetAtTime({hush:740,rain:2300,wind:340}[soundStyle],ambient.audioContext.currentTime,.25)};
  $("af-volume").oninput=e=>{volume=Number(e.target.value);if(ambient)ambient.gain.gain.value=volume/100*.17;$("af-audio").volume=volume/100;};
  function stopAudio(){const a=$("af-audio");a.pause();if(audioURL){URL.revokeObjectURL(audioURL);audioURL=null;a.removeAttribute("src");a.hidden=true;$("af-audio-file").value=""}}
  $("af-audio-file").onchange=e=>{const f=e.target.files?.[0];if(!f)return;if(audioURL)URL.revokeObjectURL(audioURL);audioURL=URL.createObjectURL(f);const a=$("af-audio");a.src=audioURL;a.hidden=false;a.volume=volume/100};
  $("af-open-link").onclick=()=>{try{const u=new URL($("af-audio-link").value);if(u.protocol!=="https:"||!["youtube.com","www.youtube.com","youtu.be","music.youtube.com","open.spotify.com"].includes(u.hostname))throw Error();window.open(u.href,"_blank","noopener,noreferrer")}catch{alert("Enter a valid HTTPS YouTube or Spotify link.")}};
  // Living scenery: ambient particles, drifting light and rain, independent of the catalogue.
  const canvas=$("af-effects"),ctx=canvas.getContext("2d");
  function resize(){const dpr=Math.min(devicePixelRatio||1,1);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);particles=[]}
  function spawn(initial=false){
    const rain=env==="nocturne";
    return {x:Math.random()*w,y:initial?Math.random()*h:rain?-20:h+10,
      r:rain?0.65+Math.random()*.7:.8+Math.random()*2.2,speed:rain?100+Math.random()*150:3+Math.random()*11,alpha:rain?.13+Math.random()*.19:.13+Math.random()*.25,phase:Math.random()*Math.PI*2};
  }
  function tick(t){
    if(!ctx||(!activeMode&&!choosing)||motion===0||reduced.matches){stopEffects();return}
    if(lastTime&&t-lastTime<1000/24){frame=requestAnimationFrame(tick);return}
    const dt=Math.min(.1,(t-(lastTime||t))/1000);lastTime=t;ctx.clearRect(0,0,w,h);
    const rain=env==="nocturne",density=env==="solitude"?12:rain?60:28;
    const target=Math.max(1,Math.floor(density*(.28+motion/100*.72)));
    while(particles.length<target)particles.push(spawn(true));if(particles.length>target)particles.length=target;
    const speedFactor=.25+motion/100*.75;
    for(let i=0;i<particles.length;i++){
      const p=particles[i];p.phase+=dt*.32;p.x+=(rain?-p.speed*.24:Math.sin(p.phase)*4)*dt*speedFactor;p.y+=(rain?p.speed:-p.speed)*dt*speedFactor;
      if(p.x<-30||p.x>w+30||p.y<-30||p.y>h+35){particles[i]=spawn(false);continue}
      const a=p.alpha*(motion/100)*(.7+.3*Math.sin(p.phase));
      if(rain){ctx.beginPath();ctx.strokeStyle="rgba(200,218,237,"+a+")";ctx.lineWidth=p.r;ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+5,p.y-17-p.speed*.05);ctx.stroke()}
      else{ctx.beginPath();ctx.fillStyle=env==="clarity"?"rgba(255,244,218,"+a+")":"rgba(244,215,155,"+a+")";ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}
    }
    frame=requestAnimationFrame(tick);
  }
  function startEffects(){if(!ctx||frame||reduced.matches||motion===0||document.hidden)return;if(!w||!h)resize();lastTime=0;frame=requestAnimationFrame(tick)}
  function stopEffects(){if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;ctx?.clearRect(0,0,w,h)}
  window.addEventListener("resize",resize,{passive:true});reduced.addEventListener?.("change",applyPrefs);document.addEventListener("visibilitychange",()=>{layer.dataset.afPaused=String(document.hidden);if(document.hidden)stopEffects();else if(activeMode||choosing)startEffects()});
  showScene(env,false);applyPrefs();syncTimer();
  return {choose,syncTimer,active:()=>activeMode,exit};
}};

// Load events from localStorage
function loadEvents() { return JSON.parse(localStorage.getItem('neonEvents')) || []; }
function saveEvents(events) { localStorage.setItem('neonEvents', JSON.stringify(events)); }

// Render dashboard events
function renderEvents(){
  const events = loadEvents();
  const container = document.getElementById('events-container');
  if(!container) return;
  container.innerHTML='';
  events.forEach((e,i)=>{
    const card = document.createElement('div');
    card.className='event-card';
    card.innerHTML=`<div class="event-title">${e.title}</div>
    <div class="event-desc">${e.desc}</div>
    <div class="flex justify-center gap-2 mb-2" id="countdown-${i}"></div>
    <div class="event-controls">
      <a href="event-details.html?index=${i}" class="btn">View</a>
      <button class="btn" onclick="deleteEvent(${i})">Delete</button>
    </div>`;
    container.appendChild(card);
    startCountdown(i);
  });
}

// Countdown logic for dashboard
let timers = [];
function startCountdown(index){
  const events = loadEvents();
  const e = events[index];
  const containerId = 'countdown-'+index;
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML='';
  ['Days','Hours','Minutes','Seconds'].forEach(unit=>{
    const div=document.createElement('div'); div.className='flip';
    div.innerHTML=`<div class="flip-inner" id="${unit.toLowerCase()}-inner-${index}">
      <span class="flip-front" id="${unit.toLowerCase()}-${index}">00</span>
      <span class="flip-back" id="${unit.toLowerCase()}-back-${index}">00</span>
    </div><span class="label">${unit}</span>`;
    container.appendChild(div);
  });
  if(timers[index]) clearInterval(timers[index]);
  timers[index] = setInterval(()=>{
    if(e.paused) return;
    const now=new Date().getTime();
    const distance=new Date(e.date).getTime()-now;
    if(distance<=0){ clearInterval(timers[index]); return; }
    const days=Math.floor(distance/(1000*60*60*24));
    const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
    const minutes=Math.floor((distance%(1000*60*60))/(1000*60));
    const seconds=Math.floor((distance%(1000*60))/1000);
    flipNumber(`days-${index}`,days);
    flipNumber(`hours-${index}`,hours);
    flipNumber(`minutes-${index}`,minutes);
    flipNumber(`seconds-${index}`,seconds);
  },1000);
}

// Flip animation
function flipNumber(id,newNumber){
  const front=document.getElementById(id);
  const back=document.getElementById(id.replace('-','-back-'));
  const inner=document.getElementById(id.replace('-','-inner-'));
  if(!front||!back||!inner) return;
  if(front.textContent!==String(newNumber).padStart(2,'0')){
    back.textContent=String(newNumber).padStart(2,'0');
    inner.style.transform="rotateX(180deg)";
    setTimeout(()=>{ front.textContent=String(newNumber).padStart(2,'0'); inner.style.transform="rotateX(0deg)"; },800);
  }
}

// Delete Event
function deleteEvent(i){
  let events=loadEvents();
  events.splice(i,1);
  saveEvents(events);
  renderEvents();
}

// Full screen countdown for event-details.html
function startCountdownFull(event, containerId, onComplete){
  const container=document.getElementById(containerId);
  container.innerHTML='';
  ['Days','Hours','Minutes','Seconds'].forEach(unit=>{
    const div=document.createElement('div'); div.className='flip';
    div.innerHTML=`<div class="flip-inner" id="${unit.toLowerCase()}-inner-full">
      <span class="flip-front" id="${unit.toLowerCase()}-full">00</span>
      <span class="flip-back" id="${unit.toLowerCase()}-back-full">00</span>
    </div><span class="label">${unit}</span>`;
    container.appendChild(div);
  });
  const timer=setInterval(()=>{
    const now=new Date().getTime();
    const distance=new Date(event.date).getTime()-now;
    if(distance<=0){ clearInterval(timer); if(onComplete) onComplete(); return; }
    const days=Math.floor(distance/(1000*60*60*24));
    const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
    const minutes=Math.floor((distance%(1000*60*60))/(1000*60));
    const seconds=Math.floor((distance%(1000*60))/1000);
    flipNumber('days-full',days);
    flipNumber('hours-full',hours);
    flipNumber('minutes-full',minutes);
    flipNumber('seconds-full',seconds);
  },1000);
}

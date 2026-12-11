import {calendarState} from './calendario.js';
// El encabezado HTTP fija el instante inicial. performance.now mide solo el tiempo transcurrido.
let anchor, started;
function refresh(){
  if(anchor===undefined) return;
  const {today,color}=calendarState(new Date(anchor+performance.now()-started));
  document.body.dataset.color=color;
  if(today>'2027-01-06'){
    const main=document.querySelector('main');
    if(main.dataset.closed)return;
    const message=document.createElement('p');
    message.textContent='El calendario terminó el 6 de enero.';
    main.replaceChildren(message);
    main.dataset.closed='true';
  }
}
async function sync(){
  try{
    const url=new URL('./index.html',import.meta.url);
    url.searchParams.set('sync',crypto.randomUUID());
    const response=await fetch(url,{method:'HEAD',cache:'no-store'});
    const stamp=Date.parse(response.headers.get('Date'));
    if(!response.ok || !Number.isFinite(stamp))return;
    anchor=stamp;started=performance.now();refresh();
  }catch {refresh()}
}
sync();setInterval(refresh,1000);setInterval(sync,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});

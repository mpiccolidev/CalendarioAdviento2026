import {calendarState} from './calendario.js';
// El encabezado HTTP fija el instante inicial. performance.now mide solo el tiempo transcurrido.
let anchor, started;
function refresh(){
  if(anchor===undefined) return;
  const {today,color}=calendarState(new Date(anchor+performance.now()-started));
  document.body.dataset.color=color;
  if(today>'2027-01-06'){
    document.querySelectorAll('details').forEach(el=>el.remove());
    if(!document.querySelector('main > p')) document.querySelector('main').insertAdjacentHTML('beforeend','<p>El calendario terminó el 6 de enero.</p>');
  }
}
async function sync(){
  try{
    const url=new URL('index.html',location.href);
    url.searchParams.set('sync',crypto.randomUUID());
    const response=await fetch(url,{method:'HEAD',cache:'no-store'});
    const stamp=Date.parse(response.headers.get('Date'));
    if(!response.ok || !Number.isFinite(stamp))return;
    anchor=stamp;started=performance.now();refresh();
  }catch {refresh()}
}
sync();setInterval(refresh,1000);setInterval(sync,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});

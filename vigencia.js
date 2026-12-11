import {calendarState} from './calendario.js';
const modernStyle=document.createElement('style');
modernStyle.textContent=":root{--ink:#160c51;--muted:#5c568d;--wine:#281283;--deep:#130565;--paper:#e9e7ff;--card:#f7f5ff;--edge:#b9aff0;--gold:#cbbdff;--max:68rem}\nbody{background:linear-gradient(160deg,#e8e5ff 0%,#f5f1ff 58%,#eceaff 100%);font-family:Inter,Geist,system-ui,sans-serif}\nbody[data-color=rosa]{--ink:#50203f;--muted:#80506a;--wine:#76244c;--deep:#9e356d;--paper:#ffe7ef;--card:#fff6fa;--edge:#e7aac4;--gold:#ffd2e4;background:linear-gradient(160deg,#ffe0ec,#fff4f8)}\nbody[data-color=blanco]{--ink:#2b2541;--muted:#5d5970;--wine:#483d70;--deep:#fbfaf7;--paper:#fffdf8;--card:#fff;--edge:#d8d2e4;--gold:#786692;background:linear-gradient(160deg,#fffdf8,#f9f7ff)}\n.wrap{width:min(calc(100% - 1.5rem),var(--max))}\n.hero{margin-top:1rem;border:0;border-radius:1.6rem;background:#14036f;color:#f7f4ff;text-align:left;padding:clamp(1.7rem,7vw,4.8rem);min-height:18rem;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;box-shadow:0 1rem 2.6rem #20106b20}\n.hero::before,.hero::after{display:none}\n.hero .flame{color:#d8ccff;width:2.1rem;height:2.1rem;filter:none}\n.hero .eyebrow{color:#c5bbff;letter-spacing:.17em;margin:.8rem 0 .2rem}\n.hero h1{font-family:Inter,Geist,system-ui,sans-serif;font-weight:800;font-size:clamp(3.1rem,11vw,6.3rem);letter-spacing:-.075em;line-height:.96;max-width:10ch}\n.hero>p:last-child{margin:.8rem 0 0;color:#ddd7ff;max-width:35rem}\n.today{border:0;background:#8d80f7;color:#10055a;border-radius:1.1rem;box-shadow:none;padding:1.2rem 1.4rem;margin:1rem 0;min-height:5.6rem}\n.today strong{font-family:Inter,Geist,system-ui,sans-serif;font-weight:750;font-size:1.3rem;letter-spacing:-.035em}\n.today .eyebrow{color:#251878}\n.today>span{background:#16066b;color:white}\n.today:hover{background:#a99fff}\n.calendar{gap:1rem}\n.phase{background:#f8f7ff;border:1px solid var(--edge);border-radius:1.1rem;padding:1rem;box-shadow:0 .35rem 1.5rem #24127d0b}\n.phase h2{font-family:Inter,Geist,system-ui,sans-serif;font-size:1rem;font-weight:750;letter-spacing:-.025em}\n.phase h2 span{background:var(--deep);color:white;border:0}\n.grid{gap:.4rem}\n.door{background:#e4defd;border:1px solid #c1b4f0;color:#24136a;border-radius:.75rem;min-height:4.3rem;font-family:Inter,Geist,system-ui,sans-serif;font-weight:800;font-size:1.4rem;letter-spacing:-.055em}\n.door small{color:#5a4b93}\n.door[href]:hover{background:#d1c4ff;transform:translateY(-2px)}\n.door.current,.door.current:hover{background:#210c84;border-color:#210c84;color:white}\n.door.current small{color:#d5caff}\n.locked{background:#f0eef9;border-style:solid;border-color:#ded9ee;color:#77708f}\n.lock{color:#9991af}\nfooter{letter-spacing:.04em}\n.letterwrap{padding-top:1rem}\n.back{font-weight:650;text-decoration:none}\n.letter{background:var(--card);border:1px solid var(--edge);border-radius:1.4rem;box-shadow:0 1rem 2.6rem #1b0b6a12}\n.letter h1{font-family:Inter,Geist,system-ui,sans-serif;font-size:clamp(2.3rem,8vw,4.2rem);font-weight:800;letter-spacing:-.065em;line-height:1.02;margin-bottom:1.5rem}\n.letter header .eyebrow{font-weight:700;text-transform:uppercase;letter-spacing:.14em}\n.art-frame{background:#211758;border:0;border-radius:1.1rem;padding:.4rem}\n.note{font-family:Inter,Geist,system-ui,sans-serif;font-size:clamp(1.15rem,4vw,1.45rem);font-weight:480;line-height:1.65}\n.quote{background:#ebe7ff;border:0;border-radius:.9rem;padding:1rem;margin-bottom:1.35rem}\nblockquote{font-family:Georgia,serif;font-size:1.14rem;font-style:normal}\naside{margin-top:1rem;padding:1rem 0 0;border-color:var(--edge)}\naside>span{font-size:.7rem;text-transform:uppercase;letter-spacing:.13em;font-weight:800;color:var(--wine)}\nnav a{border-radius:.75rem}\nbody[data-color=rosa] .hero{background:#9e356d;color:#fff8fc}\nbody[data-color=rosa] .hero .eyebrow,body[data-color=rosa] .hero .flame,body[data-color=rosa] .hero>p:last-child{color:#ffe3ef}\nbody[data-color=rosa] .today{background:#f4b5d1;color:#50203f}\nbody[data-color=rosa] .door{background:#ffe4ee;border-color:#e6afc6;color:#642344}\nbody[data-color=rosa] .door.current{background:#892951;color:white}\nbody[data-color=rosa] .locked{background:#fff3f7;color:#9c7888}\nbody[data-color=rosa] .quote{background:#ffe9f1}\nbody[data-color=blanco] .hero{background:#fff;border:1px solid #ded8e4;color:#2b2541;box-shadow:0 1rem 2rem #3528660e}\nbody[data-color=blanco] .hero .eyebrow,body[data-color=blanco] .hero .flame,body[data-color=blanco] .hero>p:last-child{color:#5e5275}\nbody[data-color=blanco] .today{background:#eee9f8;color:#2b2541}\nbody[data-color=blanco] .door{background:#fff;border-color:#d7d0e3;color:#382d56}\nbody[data-color=blanco] .door.current{background:#5a4a78;color:white}\nbody[data-color=blanco] .locked{background:#f8f7fa;color:#8a8297}\nbody[data-color=blanco] .quote{background:#f4f0f8}\n@media(min-width:49rem){.calendar{grid-template-columns:1fr 1fr}.hero{min-height:22rem}}\n";
document.head.append(modernStyle);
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

import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {calendarState} from './calendario.js';

const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export function render(template, entries, now) {
  const {today, days, color} = calendarState(now);
  const available = days.filter(day => entries[day]);
  const dateLabel = day => new Intl.DateTimeFormat('es-AR',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(day+'T12:00Z'));
  const items = available.slice().reverse().map(day => {
    const {title, reflection, saint, attribution, school, teaching, source, image, alt} = entries[day];
    if (![title, reflection, saint, attribution, school, teaching, source, image, alt].every(v=>typeof v==='string' && v.trim())) throw Error('Faltan campos en '+day);
    if (!/^https:\/\//.test(source) || !/^data:image\/(?:jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(image)) throw Error('Revisar fuente o imagen de '+day);
    return '<details id="d'+day+'" '+(day===available.at(-1)?'open':'')+'><summary>'+dateLabel(day)+' · '+escape(title)+'</summary><article><img style="width:100%;height:auto" src="'+image+'" alt="'+escape(alt)+'"><p id="r-'+day+'">'+escape(reflection)+'</p><blockquote>'+escape(saint)+'<br><small>'+escape(attribution)+'</small></blockquote><h2>De la escuela</h2><p>'+escape(school)+'</p><h2>Para seguir leyendo</h2><p>'+escape(teaching)+'</p><a href="'+escape(source)+'">Leer la fuente</a></article></details>';
  }).join('');
  const status = today > '2027-01-06' ? 'El calendario terminó el 6 de enero.' : today < '2026-11-29' ? 'La primera ventana se abre el 29 de noviembre.' : 'La edición está en preparación.';
  return template.replace('<main>','<body data-color="'+color+'"><main>').replace(/<!--CONTENIDO-->[\s\S]*?<!--FIN-->/,items || '<p>'+status+'</p>').replace('</main>', '</main><script type="module" src="./vigencia.js"></script>');
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  const entries = process.env.CALENDAR_INPUT ? JSON.parse(await readFile(process.env.CALENDAR_INPUT,'utf8')) : {};
  await mkdir('dist',{recursive:true});
  await writeFile('dist/index.html',render(await readFile('index.html','utf8'),entries,new Date()));
  for(const name of ['calendario.js','vigencia.js']) await writeFile('dist/'+name,await readFile(name));
}

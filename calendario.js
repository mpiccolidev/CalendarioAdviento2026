const zone = 'America/Argentina/Buenos_Aires';
const clock = new Intl.DateTimeFormat('en-GB', {timeZone: zone, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hourCycle:'h23'});
export function calendarState(now = new Date()) {
  const parts = Object.fromEntries(clock.formatToParts(now).map(({type,value}) => [type,value]));
  const today = [parts.year,parts.month,parts.day].join('-');
  const days = Array.from({length:39}, (_,i) => new Date(Date.UTC(2026,10,29+i)).toISOString().slice(0,10)).filter(day => today <= '2027-01-06' && day <= today);
  const gaudete = today === '2026-12-13' || (today === '2026-12-12' && Number(parts.hour) >= 18);
  const color = today >= '2026-12-25' ? 'blanco' : gaudete ? 'rosa' : 'violeta';
  return {today, days, color};
}

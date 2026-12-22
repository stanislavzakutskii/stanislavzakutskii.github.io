// Set this public, non-secret ID only after configuring the site's GA4 web stream.
// Never use a preview or placeholder property.
export const measurementId = 'G-S9Y87SPZJV';
export const consentKey = 'portfolio-analytics-choice-v3';
export const originAllowed = () => location.protocol === 'https:' &&
  ['stanislavzakutskii.com', 'www.stanislavzakutskii.com'].includes(location.hostname);
export const idValid = () => /^G-[A-Z0-9]{4,20}$/.test(measurementId);
export function readChoice() {
  try {
    let s = JSON.parse(localStorage.getItem(consentKey));
    if(!s){const old=JSON.parse(localStorage.getItem('portfolio-analytics-choice-v2'));
      if(old?.choice==='reject' && Number.isSafeInteger(old.at) && old.at<=Date.now() && Date.now()<old.at+180*86400000){s={choice:'off',at:old.at};localStorage.setItem(consentKey,JSON.stringify(s));}
      localStorage.removeItem('portfolio-analytics-choice-v2');
    }
    const now = Date.now();
    if (s && ['accept','reject','off'].includes(s.choice) && Number.isSafeInteger(s.at) &&
        s.at <= now && now < s.at + 180 * 86400000) return s;
    if (s !== null) localStorage.removeItem(consentKey);
  } catch {}
  return null;
}
export function clearAnalyticsCookies() {
  const names = document.cookie.split(';').map(s => s.trim().split('=')[0])
    .filter(n => n === '_ga' || /^_ga_[A-Za-z0-9_]+$/.test(n));
  const domains = ['', location.hostname, 'stanislavzakutskii.com'];
  for (const n of names) for (const d of new Set(domains))
    document.cookie = n + '=; Path=/; Max-Age=0; SameSite=Lax' + (d ? '; Domain=' + d : '');
}

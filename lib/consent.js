// Cookie choice, shared by the cookie bar, the privacy page and Analytics.
// Analytics is on unless the visitor declines. Visitors in Europe and the UK are asked first,
// and everyone is asked first once the consent rules of India's DPDP Act apply (May 2027).
export const CONSENT_KEY = 'ssc-cookie-consent';
// Fired on window when the visitor chooses, so Analytics can react right away.
export const CONSENT_EVENT = 'ssc-cookie-consent';
// Fired on window to show the cookie bar again.
export const CONSENT_OPEN_EVENT = 'ssc-cookie-open';

// The browser's time zone gives the region without a request to the server. Unknown means ask first.
// Includes EU territories outside Europe/* (Ceuta and Melilla, the French outermost regions).
const ASK_FIRST = /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)$|Asia\/(Nicosia|Famagusta)$|Africa\/Ceuta$|America\/(Martinique|Guadeloupe|Cayenne|Marigot|St_Barthelemy)$|Indian\/(Reunion|Mayotte)$|(GB|GB-Eire|Eire|Portugal|Poland|Iceland|WET|CET|MET|EET)$)/;
const ASK_EVERYONE_FROM = Date.UTC(2027, 4, 1);
export function mustAskFirst() {
  if (Date.now() >= ASK_EVERYONE_FROM) return true;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return !zone || ASK_FIRST.test(zone);
  } catch {
    return true;
  }
}

export function analyticsAllowed() {
  try {
    const choice = localStorage.getItem(CONSENT_KEY);
    if (choice) return choice === 'accepted';
    return !mustAskFirst();
  } catch {
    return false; // a choice cannot be saved here, so stay off
  }
}

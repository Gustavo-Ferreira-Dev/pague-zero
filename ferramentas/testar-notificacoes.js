const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
    const page = await ctx.newPage();
    const erros = [];
    page.on('pageerror', e => erros.push('pageerror: ' + e.message));
    page.on('response', r => { if (r.status() >= 400) erros.push(r.status() + ' ' + r.url()); });
    const base = 'http://localhost:8765/paguezero/demo/';
    await page.goto(base);
    await page.waitForTimeout(2500);
    await page.goto(base);
    await page.waitForTimeout(1500);
    await page.evaluate(async (b) => {
        const f = new FormData();
        f.append('Identificador', 'doacao@supermercadosbrasil.com');
        f.append('Senha', 'abc.1234');
        await fetch(b + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } });
    }, base);
    await page.goto(base + 'Notificacoes');
    await page.waitForTimeout(1500);
    console.log('pagina:', await page.evaluate(() => ({ titulo: document.title, linhas: document.querySelectorAll('.pz-n-linha').length, total: document.getElementById('totalNotificacoes') && document.getElementById('totalNotificacoes').textContent, dias: document.querySelectorAll('.pz-n-dia').length, primeira: (document.querySelector('.pz-n-linha') || {}).innerText })));
    await page.evaluate(() => { document.getElementById('filtroBusca').value = 'zzzz'; document.getElementById('filtroBusca').dispatchEvent(new Event('input')); });
    console.log('filtro vazio:', await page.evaluate(() => ({ total: document.getElementById('totalNotificacoes').textContent, vazioOculto: document.getElementById('semNotificacoes').hidden })));
    await page.screenshot({ path: 'notificacoes.png' });
    const post = await page.evaluate(async (b) => {
        const f = new URLSearchParams(); f.append('prazo', '30'); f.append('resumos', 'true');
        const r = await fetch(b + 'Notificacoes/SalvarPrazo', { method: 'POST', body: f, redirect: 'manual' });
        return r.type + ' ' + r.status;
    }, base);
    console.log('salvar prazo:', post);
    await page.goto(base + 'Notificacoes');
    await page.waitForTimeout(1000);
    console.log('apos prazo:', await page.evaluate(() => ({ aviso: (document.querySelector('.pz-n-aviso') || {}).innerText, link: (document.querySelector('.pz-n-aviso a') || {}).getAttribute && document.querySelector('.pz-n-aviso a').getAttribute('href'), primeira: document.querySelector('.pz-n-linha').innerText })));
    console.log('erros:', erros.filter(e => !e.includes('cdnjs') && !e.includes('Notyf')).join(' | '));
    await browser.close();
})();

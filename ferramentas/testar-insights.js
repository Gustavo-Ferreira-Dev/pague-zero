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
    const resp = await page.evaluate(async (b) => {
        const f = new FormData();
        f.append('Identificador', 'doacao@supermercadosbrasil.com');
        f.append('Senha', 'abc.1234');
        const r = await fetch(b + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } });
        return r.text();
    }, base);
    console.log('login:', resp.slice(0, 150));
    for (const aba of ['doacoes', 'anuncios', 'acessos', 'avaliacoes']) {
        await page.goto(base + 'Insights?aba=' + aba);
        await page.waitForTimeout(1200);
        const info = await page.evaluate(() => ({
            texto: document.body.innerText.slice(0, 60).replace(/\n/g, ' | '),
            cartoes: document.querySelectorAll('.pz-i-titulo-longo').length,
            comentarios: document.querySelectorAll('.pz-i-comentario').length,
            pontos: (document.querySelector('polyline') || {}).getAttribute ? document.querySelector('polyline').getAttribute('points').split(' ').length : 0
        }));
        console.log(aba, JSON.stringify(info));
        if (aba === 'doacoes') await page.screenshot({ path: 'insights.png' });
    }
    console.log('erros:', erros.filter(e => !e.includes('cdnjs')).join(' | '));
    await browser.close();
})();

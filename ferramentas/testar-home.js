const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    for (const [nome, vp] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 390, height: 844 }]]) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
        await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
        const page = await ctx.newPage();
        const erros = [];
        page.on('pageerror', e => erros.push('pageerror: ' + e.message));
        page.on('response', r => { if (r.status() >= 400) erros.push(r.status() + ' ' + r.url()); });
        await page.goto('http://localhost:8765/paguezero/demo/');
        await page.waitForTimeout(3000);
        await page.click('#introPular').catch(() => {});
        await page.waitForTimeout(1200);
        await page.screenshot({ path: nome + '.png' });
        console.log(nome, 'erros:', erros.filter(e => !e.includes('cdnjs')).join(' | '));
        await ctx.close();
    }
    await browser.close();
})();

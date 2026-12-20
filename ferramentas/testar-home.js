const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    for (const [nome, vp] of [['paisagem', { width: 1280, height: 800 }], ['retrato', { width: 390, height: 844 }]]) {
        const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
        await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
        const page = await ctx.newPage();
        const erros = [];
        page.on('pageerror', e => erros.push('pageerror: ' + e.message));
        page.on('response', r => { if (r.status() >= 400) erros.push(r.status() + ' ' + r.url()); });
        await page.goto('http://localhost:8765/paguezero/demo/');
        await page.waitForTimeout(2500);
        await page.goto('http://localhost:8765/paguezero/demo/');
        await page.waitForTimeout(3500);
        await page.screenshot({ path: '/home/claude/' + nome + '-1.png' });
        const info = await page.evaluate(() => ({
            hero: !!document.getElementById('pzHero'),
            itens: document.querySelectorAll('.pz-carrossel-item').length,
            iframes: document.querySelectorAll('iframe.pz-anim').length,
            srcdoc: [...document.querySelectorAll('iframe.pz-anim')].filter(i => i.srcdoc.length > 1000).length,
            destaques: document.querySelectorAll('.pz-destaque').length,
            visiveis: [...document.querySelectorAll('.pz-destaque')].filter(e => e.style.display !== 'none').length,
            body: document.body.className
        }));
        console.log(nome, JSON.stringify(info));
        await page.mouse.wheel(0, 1500);
        await page.waitForTimeout(1500);
        await page.screenshot({ path: '/home/claude/' + nome + '-2.png' });
        console.log(nome, 'erros:', erros.filter(e => !e.includes('cdnjs')).join(' | '));
        await ctx.close();
    }
    await browser.close();
})();

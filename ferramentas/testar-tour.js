const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
    const page = await ctx.newPage();
    const erros = [];
    page.on('pageerror', e => erros.push(e.message));
    const base = 'http://localhost:8765/paguezero/demo/';
    await page.goto(base);
    await page.waitForTimeout(2500);
    await page.goto(base);
    await page.waitForTimeout(2000);
    const intro = () => page.evaluate(() => { const e = document.getElementById('pzIntro'); return e ? { existe: true, visivel: e.offsetParent !== null || getComputedStyle(e).display !== 'none', pontos: e.querySelectorAll('.pz-intro-ponto').length } : { existe: false }; });
    console.log('introducao:', JSON.stringify(await intro()));
    await page.evaluate(() => document.getElementById('introPular') && document.getElementById('introPular').click());
    await page.waitForTimeout(800);
    console.log('apos pular:', await page.evaluate(() => ({ visto: localStorage.getItem('pz_intro_visto'), visivel: !!document.getElementById('pzIntro') && getComputedStyle(document.getElementById('pzIntro')).display !== 'none' && document.getElementById('pzIntro').offsetParent !== null })));
    await page.evaluate(async b => { const f = new URLSearchParams({ Identificador: 'doacao@supermercadosbrasil.com', Senha: 'abc.1234' }); await fetch(b + 'Conta/Login', { method: 'POST', body: f }); }, base);
    await page.evaluate(async b => { for (const r of ['CodigoMestre/Gerar', 'CodigoMestre/Confirmar', 'Termo/Aceitar', 'Inatividade/Visto']) await fetch(b + r, { method: 'POST', body: new URLSearchParams() }); }, base);
    await page.goto(base + 'Insights');
    await page.waitForTimeout(2500);
    const estado = () => page.evaluate(() => ({ url: location.pathname, tour: document.querySelectorAll('[class*="pz-tour"]').length, passo: localStorage.getItem('pzTourPasso'), dados: !!document.getElementById('tourDados'), textos: Array.from(document.querySelectorAll('[class*="pz-tour"]')).map(e => e.textContent.trim().slice(0, 50)).filter(Boolean).slice(0, 1) }));
    console.log('storage:', await page.evaluate(() => JSON.stringify(Object.assign({}, localStorage))), await page.evaluate(() => Array.from(document.querySelectorAll('body > *')).map(e => e.tagName + '.' + e.className + '#' + e.id).slice(-8).join(' | ')));
    console.log('loja insights:', JSON.stringify(await estado()));
    for (let i = 0; i < 12; i++) {
        const clicou = await page.evaluate(() => { const b = document.querySelector('[data-acao="proximo"]'); if (b) { b.click(); return b.textContent.trim(); } return null; });
        await page.waitForTimeout(2200);
        console.log('passo', i + 1, clicou, JSON.stringify(await estado()));
    }
    console.log('erros:', erros.filter(e => !/Notyf/.test(e)));
    await browser.close();
})();

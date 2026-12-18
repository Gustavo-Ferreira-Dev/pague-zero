const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
    const page = await ctx.newPage();
    const erros = [];
    page.on('pageerror', e => erros.push('pageerror: ' + e.message));
    const base = 'http://localhost:8765/paguezero/demo/';
    await page.goto(base);
    await page.waitForTimeout(2500);
    await page.goto(base);
    await page.waitForTimeout(1500);
    const antes = await page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => {
            const db = p.result;
            const st = db.transaction('tabelas', 'readwrite').objectStore('tabelas');
            st.get('anuncios').onsuccess = e => {
                const reg = e.target.result;
                const l = reg.valor;
                l[0].DataVencimento = '2026-11-10'; l[0].Status = 'Vencido'; l[0].Quantidade = 0;
                l[1].DataVencimento = '2026-01-31'; l[1].DiaVencimentoOriginal = '2026-01-31'; l[1].Quantidade = 1;
                l[2].DataVencimento = '2025-08-15'; l[2].Quantidade = 0;
                l[3].DataVencimento = '2026-12-18';
                l.push({ Id: 9999, Nome: 'Criado pelo testador', Categoria: 'x', Quantidade: 5, DataVencimento: '2026-11-01', Status: 'Ativo', EstabelecimentoId: 1 });
                st.put(reg).onsuccess = () => res({ quantidadeInicial: l.slice(0, 4).map(a => a.QuantidadeInicial), total: l.length });
            };
        };
    }));
    console.log('preparado:', JSON.stringify(antes));
    await page.goto(base);
    await page.waitForTimeout(1500);
    const depois = await page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => {
            p.result.transaction('tabelas').objectStore('tabelas').get('anuncios').onsuccess = e => {
                const l = e.target.result.valor;
                res({
                    exemplos: l.slice(0, 4).map(a => [a.DataVencimento, a.Status, a.Quantidade]),
                    testador: l.find(a => a.Id === 9999).DataVencimento,
                    vencidosExemplo: l.filter(a => a.Exemplo && a.DataVencimento < new Date().toISOString().slice(0, 10)).length
                });
            };
        };
    }));
    console.log('depois:', JSON.stringify(depois));
    console.log('erros:', erros.join(' | '));
    await browser.close();
})();

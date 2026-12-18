const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext();
    await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
    const page = await ctx.newPage();
    const base = 'http://localhost:8765/paguezero/demo/';
    await page.goto(base); await page.waitForTimeout(2500);
    await page.goto(base); await page.waitForTimeout(1500);
    const preparo = await page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => {
            const st = p.result.transaction('tabelas', 'readwrite').objectStore('tabelas');
            st.get('carrinhoItens').onsuccess = ei => { const itens = ei.target.result.valor; st.get('anuncios').onsuccess = e => {
                const reg = e.target.result; const l = reg.valor;
                const velho = '2026-08-01T10:00:00';
                const comResg = new Set(itens.filter(i => i.Status === 'Resgatado').map(i => i.AnuncioId));
                const todas = l.filter(a => a.EstabelecimentoId === 1);
                const lojas = todas.filter(a => !comResg.has(a.Id)).concat(todas.filter(a => comResg.has(a.Id)));
                lojas[0].Status = 'Cancelado'; lojas[0].DataCadastro = velho;
                lojas[1].Status = 'Inativo'; lojas[1].DataCadastro = velho;
                lojas[2].DataCadastro = velho;
                const resg = todas.find(a => comResg.has(a.Id)); resg.Status = 'Cancelado'; resg.DataCadastro = velho; lojas.push(resg);
                st.put(reg);
                st.get('estabelecimentos').onsuccess = e2 => {
                    const r2 = e2.target.result;
                    const loja = r2.valor.find(x => x.Id === 1);
                    loja.PrazoHistoricos = 30; loja.PrazoHistoricosAlteradoEm = '2026-09-01T10:00:00';
                    st.put(r2).onsuccess = () => res({ ids: [lojas[0].Id, lojas[1].Id, lojas[2].Id, resg.Id], total: l.length });
                };
            }; };
        };
    }));
    console.log('preparo:', JSON.stringify(preparo));
    const total = () => page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => p.result.transaction('tabelas').objectStore('tabelas').get('anuncios').onsuccess = e => res(e.target.result.valor.map(a => a.Id));
    }));
    await page.evaluate(async (b) => {
        const f = new FormData();
        f.append('Identificador', 'doacao@supermercadosbrasil.com'); f.append('Senha', 'abc.1234');
        await fetch(b + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } });
    }, base);
    console.log(await page.evaluate(async (b) => { const f = new FormData(); f.append('Identificador','doacao@supermercadosbrasil.com'); f.append('Senha','abc.1234'); const r = await fetch(b + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } }); return r.status + ' ' + (await r.text()).slice(0,300); }, base));
    const ids = await total();
    console.log('apagado (cancelado):', !ids.includes(preparo.ids[0]), '| inativo mantido:', ids.includes(preparo.ids[1]), '| ativo valido mantido:', ids.includes(preparo.ids[2]), '| com resgate mantido:', ids.includes(preparo.ids[3]), '| total:', ids.length);
    await browser.close();
})();

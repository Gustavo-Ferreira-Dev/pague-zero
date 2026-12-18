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
    const api = await page.evaluate(async (b) => {
        const json = (m, u, corpo) => fetch(b + u, { method: m, headers: corpo ? { 'Content-Type': 'application/json' } : {}, body: corpo ? JSON.stringify(corpo) : undefined }).then(r => r.json());
        const a = await json('POST', 'Notas/Salvar', { id: 0, titulo: 'Lembrete', texto: 'Repor pão' });
        const b2 = await json('POST', 'Notas/Salvar', { id: a.id, titulo: 'Lembrete 2', texto: 'Repor pão e leite' });
        const lista = await json('GET', 'Notas/Listar');
        return { criada: a.id, editada: b2.id, lista: lista.map(n => n.titulo) };
    }, base);
    console.log('api:', JSON.stringify(api));
    await page.goto(base + 'Notas');
    await page.waitForTimeout(1500);
    console.log('pagina:', await page.evaluate(() => ({ titulo: document.title, itens: document.querySelectorAll('#notasLista > *').length })));
    await page.screenshot({ path: 'notas.png' });
    const exc = await page.evaluate(async (b) => {
        const lista = await fetch(b + 'Notas/Listar').then(r => r.json());
        await fetch(b + 'Notas/Excluir?id=' + lista[0].id, { method: 'POST' });
        return (await fetch(b + 'Notas/Listar').then(r => r.json())).length;
    }, base);
    console.log('apos excluir:', exc);
    console.log('erros:', erros.filter(e => !e.includes('cdnjs') && !e.includes('Notyf')).join(' | '));
    await browser.close();
})();

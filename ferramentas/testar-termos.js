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
    await page.waitForTimeout(1500);
    const pegar = async rota => page.evaluate(async ([b, r]) => { const x = await fetch(b + r); return { status: x.status, texto: await x.text() }; }, [base, rota]);
    const post = (rota, c) => page.evaluate(async ([b, r, c]) => { const f = new URLSearchParams(c); await fetch(b + r, { method: 'POST', body: f }); }, [base, rota, c]);
    const resumo = (t, titulo) => ({ status: t.status, titulo: t.texto.includes(titulo), painel: t.texto.includes('pz-painel') || t.texto.includes('LayoutPainel'), tamanho: t.texto.length });
    for (const [papel, u, s] of [['anonimo'], ['beneficiario', 'usuarioteste', '1234'], ['loja', 'doacao@supermercadosbrasil.com', 'abc.1234']]) {
        if (u) await post('Conta/Login', { Identificador: u, Senha: s });
        const t = await pegar('Home/Termos');
        const p = await pegar('Home/Privacy');
        console.log(papel, 'termos', JSON.stringify(resumo(t, 'Termo de Adesão')), t.texto.includes('Última atualização: 09/11/2026'), 'privacy', JSON.stringify(resumo(p, 'Política de Privacidade')));
    }
    console.log('erros:', erros.filter(e => !/Notyf/.test(e)));
    await browser.close();
})();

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
    const req = (metodo, rota, corpo) => page.evaluate(async ([b, m, r, c]) => {
        const f = new URLSearchParams();
        Object.entries(c || {}).forEach(([k, v]) => (Array.isArray(v) ? v : [v]).forEach(x => f.append(k, x)));
        const res = await fetch(b + r, { method: m, body: m === 'POST' ? f : undefined });
        return { status: res.status, texto: await res.text() };
    }, [base, metodo, rota, corpo]);
    const entrar = (u, s) => req('POST', 'Conta/Login', { Identificador: u, Senha: s });
    const saida = r => r.status + ' ' + r.texto.slice(0, 90);
    console.log('anonimo:', (await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: 'errado' })).status);
    await entrar('usuarioteste', '1234');
    console.log('sem motivo:', saida(await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1 })));
    console.log('motivo invalido:', (await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: 'xx' })).status);
    console.log('anuncio denunciar:', saida(await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: ['errado', 'outro'] })));
    console.log('anuncio repetido:', saida(await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: 'errado' })));
    console.log('anuncio inexistente:', (await req('POST', 'Denuncias/DenunciarAnuncio', { id: 9999, motivos: 'errado' })).status);
    console.log('loja denunciar:', saida(await req('POST', 'Denuncias/DenunciarEstabelecimento', { id: 5, motivos: 'golpe' })));
    console.log('loja repetido:', saida(await req('POST', 'Denuncias/DenunciarEstabelecimento', { id: 5, motivos: 'golpe' })));
    for (const u of [['joaopedro', 1], ['anaclara', 1]]) { await entrar(u[0], '1234'); await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: 'fraudulento' }); }
    await entrar('usuarioteste', '1234');
    console.log('comentario denunciar:', saida(await req('POST', 'Denuncias/Denunciar', { id: 1, alvo: 'Comentario', motivos: 'falsa' })));
    console.log('comentario repetido:', (await req('POST', 'Denuncias/Denunciar', { id: 1, alvo: 'Comentario', motivos: 'falsa' })).status);
    console.log('resposta denunciar:', saida(await req('POST', 'Denuncias/Denunciar', { id: 1, alvo: 'Resposta', motivos: 'outro' })));
    console.log('minhas:', (await req('GET', 'Denuncias/Minhas?alvo=Comentario')).texto, (await req('GET', 'Denuncias/Minhas?alvo=Resposta')).texto, (await req('GET', 'Denuncias/Minhas?alvo=X')).status);
    console.log('retirar:', (await req('POST', 'Denuncias/Retirar', { id: 1, alvo: 'Comentario' })).status, (await req('GET', 'Denuncias/Minhas?alvo=Comentario')).texto, (await req('POST', 'Denuncias/Retirar', { id: 1, alvo: 'Comentario' })).status);
    for (const u of ['joaopedro', 'anaclara', 'usuarioteste']) { await entrar(u, '1234'); await req('POST', 'Denuncias/Denunciar', { id: 2, alvo: 'Comentario', motivos: 'assedio' }); }
    const dados = await page.evaluate(() => new Promise(res => { const a = indexedDB.databases ? null : null; res(null); }));
    await entrar('doacao@supermercadosbrasil.com', 'abc.1234');
    const n = await req('GET', 'Notificacoes/Index');
    console.log('notificacoes denuncia:', (n.texto.match(/foi denunciado: [^<"]+/g) || []).slice(0, 3));
    console.log('loja nao pode denunciar anuncio:', (await req('POST', 'Denuncias/DenunciarAnuncio', { id: 1, motivos: 'errado' })).status);
    console.log('loja denuncia comentario de outra:', (await req('POST', 'Denuncias/Denunciar', { id: 4, alvo: 'Comentario', motivos: 'outro' })).status);
    console.log('erros:', erros.filter(e => !/Notyf/.test(e)));
    await browser.close();
})();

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

    const enviar = (caminho, campos, arquivo) => page.evaluate(async ([b, caminho, campos, arquivo]) => {
        const f = new FormData();
        Object.keys(campos).forEach(k => f.append(k, campos[k]));
        if (arquivo) {
            const bin = atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==');
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            f.append('Imagem', new File([bytes], arquivo, { type: 'image/png' }));
        }
        const r = await fetch(b + caminho, { method: 'POST', body: f });
        return { url: r.url, texto: await r.text() };
    }, [base, caminho, campos, arquivo]);

    await page.goto(base + 'Anuncios');
    await page.waitForTimeout(1500);
    const idx = await page.evaluate(() => ({
        titulo: document.title,
        cartoes: document.querySelectorAll('.pz-meus-perfil .grade-anuncios > .col').length,
        itensLista: document.querySelectorAll('#painelLista .pz-an-item').length,
        selecionado: (document.querySelector('.pz-an-nome-fixo') || {}).textContent,
        botoes: [...document.querySelectorAll('.pz-an-botoes .pz-an-botao span')].map(s => s.textContent),
        loja: (document.querySelector('.pz-pe-titulo') || {}).textContent
    }));
    console.log('index:', JSON.stringify(idx));
    await page.screenshot({ path: 'anuncios-index.png' });

    await page.goto(base + 'Anuncios/Create');
    await page.waitForTimeout(1200);
    const cr = await page.evaluate(() => ({
        titulo: document.querySelector('.pz-an-topo h4').textContent,
        form: document.querySelector('form.pz-an-form').outerHTML.slice(0, 260),
        itensHist: document.querySelectorAll('.pz-an-historico .pz-an-item').length
    }));
    console.log('create:', JSON.stringify(cr));
    await page.screenshot({ path: 'anuncios-create.png' });

    let r = await enviar('Anuncios/Create', { Id: '0', Nome: '', Categoria: '', Quantidade: '2', DataVencimento: '0001-01-01', QuantidadePorBeneficiario: '5', RegraRetirada: '0' });
    console.log('invalido:', JSON.stringify([...r.texto.matchAll(/<li>([^<]+)<\/li>/g)].map(m => m[1])));

    const amanha = new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10);
    r = await enviar('Anuncios/Create', { Id: '0', Nome: 'Produto Teste Demo', Categoria: 'Comida', Quantidade: '6', DataVencimento: amanha, QuantidadePorBeneficiario: '2', RegraRetirada: '1', Observacoes: 'obs' }, 'foto.png');
    console.log('criado em:', r.url, '| aviso:', /alert-success">([^<]+)</.exec(r.texto)?.[1]);

    await page.goto(base + 'Anuncios');
    await page.waitForTimeout(1000);
    const id = await page.evaluate(() => [...document.querySelectorAll('#painelLista .pz-an-item')].find(a => a.textContent.includes('Produto Teste Demo')).getAttribute('href').match(/Index\/(\d+)/)[1]);
    console.log('novo id:', id);

    await page.goto(base + 'Anuncios/Edit/' + id);
    await page.waitForTimeout(1200);
    console.log('edit url:', page.url(), '| form Id:', await page.inputValue('#Id'), '| nome:', await page.inputValue('#Nome'), '| botoes:', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('.pz-an-botoes .pz-an-botao span')].map(s => s.textContent))));
    await page.screenshot({ path: 'anuncios-edit.png' });

    r = await enviar('Anuncios/Edit', { Id: id, Nome: 'Produto Editado', Categoria: 'Bebida', Quantidade: '1', DataVencimento: amanha, QuantidadePorBeneficiario: '3', RegraRetirada: '0' });
    console.log('edit invalido:', JSON.stringify([...r.texto.matchAll(/<li>([^<]+)<\/li>/g)].map(m => m[1])));
    r = await enviar('Anuncios/Edit', { Id: id, Nome: 'Produto Editado', Categoria: 'Bebida', Quantidade: '5', DataVencimento: amanha, QuantidadePorBeneficiario: '3', RegraRetirada: '0' });
    console.log('edit ok:', r.url, '|', /alert-success">([^<]+)</.exec(r.texto)?.[1], '|', /pz-an-nome-fixo">([^<]+)</.exec(r.texto)?.[1]);

    r = await enviar('Anuncios/Inativar/' + id, {});
    console.log('inativar:', /alert-success">([^<]+)</.exec(r.texto)?.[1], '| nos inativos:', r.texto.includes('Reativar'));
    r = await enviar('Anuncios/Reativar/' + id, {});
    console.log('reativar:', /alert-success">([^<]+)</.exec(r.texto)?.[1]);
    r = await enviar('Anuncios/Delete/' + id, {});
    console.log('excluir:', /alert-success">([^<]+)</.exec(r.texto)?.[1], '| ainda na lista:', r.texto.includes('Produto Editado'));

    console.log('erros:', erros.filter(e => !e.includes('cdnjs')).join(' | '));
    await browser.close();
})();

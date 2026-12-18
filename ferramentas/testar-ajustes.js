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
    const login = (email) => page.evaluate(async ([b, e]) => {
        const f = new FormData();
        f.append('Identificador', e);
        f.append('Senha', 'abc.1234');
        await fetch(b + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } });
    }, [base, email]);
    await login('doacao@supermercadosbrasil.com');
    await page.goto(base + 'Estabelecimentos/Ajustes');
    await page.waitForTimeout(1500);
    console.log('pagina:', await page.evaluate(() => ({
        titulo: document.title,
        abas: document.querySelectorAll('.pz-a-secao').length,
        opcoes: document.querySelectorAll('button.pz-a-opcao').length,
        perfil: document.querySelector('[name=NomeEstabelecimento]').value,
        perfilSel: document.querySelector('[name=Perfil]').value,
        termo: !!document.getElementById('termoAdesao'),
        mestre: !!document.getElementById('codigoMestre'),
        termoTexto: document.querySelector('.pz-a-termo').innerText.slice(0, 40)
    })));
    await page.screenshot({ path: 'ajustes.png' });
    const post = (rota, campos) => page.evaluate(async ([b, r, c]) => {
        const f = new FormData();
        Object.keys(c).forEach(k => f.append(k, c[k]));
        const resp = await fetch(b + r, { method: 'POST', body: f, redirect: 'follow' });
        return { url: resp.url.replace(b, ''), texto: (await resp.text()) };
    }, [base, rota, campos]);
    const perfil = { NomeEstabelecimento: 'Supermercados Brasil', Perfil: '0', Email: 'doacao@supermercadosbrasil.com', Telefone: '(31) 3222-1000', Cep: '30110-001', Numero: '450', Logradouro: 'Avenida Afonso Pena', Bairro: 'Centro', Cidade: 'Belo Horizonte', Estado: 'MG', latitudeTexto: '-19.9191', longitudeTexto: '-43.9386' };
    let r = await post('Estabelecimentos/Ajustes', Object.assign({ senhaAtual: 'errada' }, perfil));
    console.log('senha errada:', r.texto.includes('A senha atual está incorreta.'), r.url);
    r = await post('Estabelecimentos/Ajustes', Object.assign({ senhaAtual: 'abc.1234' }, perfil, { Telefone: '(31) 3222-9999' }));
    console.log('perfil ok:', r.url, r.texto.includes('Perfil atualizado com sucesso.'), r.texto.includes('3222-9999'));
    r = await post('Estabelecimentos/SalvarSenha', { senhaAtual: 'abc.1234', novaSenha: '123' });
    console.log('senha curta:', r.texto.includes('ao menos 6 caracteres'));
    r = await post('Historicos/SalvarPrazo', { prazo: '90' });
    console.log('historicos:', r.url, r.texto.includes('Preferência de históricos salva.'));
    r = await post('Inatividade/SalvarPrazo', { meses: '6' });
    console.log('inatividade:', r.url, r.texto.includes('Prazo de inatividade salvo.'));
    const mestre = await page.evaluate(async (b) => {
        const g = await fetch(b + 'CodigoMestre/Gerar', { method: 'POST' }).then(r => r.json());
        const c = await fetch(b + 'CodigoMestre/Confirmar', { method: 'POST' });
        const d = await fetch(b + 'CodigoMestre/Dispensar', { method: 'POST' });
        const t = await fetch(b + 'Termo/Aceitar', { method: 'POST' });
        const baixar = await fetch(b + 'Termo/Baixar');
        return { tamanho: g.codigo.length, confirmar: c.status, dispensar: d.status, aceitar: t.status, baixar: baixar.headers.get('Content-Disposition') };
    }, base);
    console.log('mestre/termo:', JSON.stringify(mestre));
    await page.goto(base + 'Estabelecimentos/Ajustes');
    await page.waitForTimeout(1000);
    console.log('apos aceitar:', await page.evaluate(() => ({ termo: !!document.getElementById('termoAdesao'), mestre: !!document.getElementById('codigoMestre'), exige: document.querySelector('[data-excluir-conta]').dataset.exigeMestre })));
    await page.evaluate(async (b) => { await fetch(b + 'Conta/Sair'); }, base);
    await login('contato@drogariavidanova.com');
    r = await post('Estabelecimentos/Delete', { senhaAtual: 'abc.1234', codigoMestre: '' });
    console.log('delete:', r.url);
    const total = await page.evaluate(async (b) => (await (await fetch(b)).text()).includes('Drogaria Vida Nova'), base);
    console.log('loja 7 ainda na home:', total);
    console.log('erros:', erros.filter(e => !e.includes('cdnjs') && !e.includes('Notyf')).join(' | '));
    await browser.close();
})();

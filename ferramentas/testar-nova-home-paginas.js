// Varre páginas em paisagem e retrato, com e sem login, procurando erros de JS e respostas 4xx/5xx.
const { chromium } = require('playwright');
const base = 'http://localhost:8765/paguezero/demo/';
const perfis = [
    ['anonimo', null, ['', 'Home/Index?categoriaEstabelecimento=1', 'Home/Index?buscaNomeProduto=arroz', 'Estabelecimentos/Perfil/1', 'Home/Termos']],
    ['beneficiario', ['usuarioteste', '1234'], ['', 'Perfil']],
    ['loja', ['doacao@supermercadosbrasil.com', 'abc.1234'], ['', 'Anuncios', 'Insights', 'Estabelecimentos/Ajustes', 'Notas', 'Doacao']]
];
(async () => {
    const b = await chromium.launch();
    let total = 0;
    for (const [nome, cred, paginas] of perfis) {
        for (const [ori, vp] of [['paisagem', { width: 1280, height: 800 }], ['retrato', { width: 390, height: 844 }]]) {
            const c = await b.newContext({ viewport: vp });
            await c.route('**/cdnjs.cloudflare.com/**', r => r.abort());
            const p = await c.newPage(); const er = [];
            p.on('pageerror', e => { if (!e.message.includes('Notyf')) er.push(e.message); });
            p.on('response', r => { if (r.status() >= 400 && !r.url().includes('999999')) er.push(r.status() + ' ' + r.url().replace(base, '')); });
            await p.goto(base); await p.waitForTimeout(1500); await p.goto(base); await p.waitForTimeout(800);
            if (cred) {
                await p.evaluate(async ([b2, u, s]) => { const f = new FormData(); f.append('Identificador', u); f.append('Senha', s); await fetch(b2 + 'Conta/Login', { method: 'POST', body: f, headers: { 'X-Requested-With': 'XMLHttpRequest' } }); }, [base, cred[0], cred[1]]);
            }
            for (const pg of paginas) {
                await p.goto(base + pg); await p.waitForTimeout(1800);
                if (pg === '' && cred) await p.screenshot({ path: `/home/claude/home-${nome}-${ori}.png` });
            }
            total += er.length;
            console.log(nome.padEnd(13), ori.padEnd(9), er.length ? er.slice(0, 5).join(' | ') : 'ok');
            await c.close();
        }
    }
    console.log('total de erros:', total);
    await b.close();
})();

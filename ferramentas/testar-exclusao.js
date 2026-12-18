const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext();
    await ctx.route('**/cdnjs.cloudflare.com/**', r => r.abort());
    const page = await ctx.newPage();
    const base = 'http://localhost:8765/paguezero/demo/';
    await page.goto(base); await page.waitForTimeout(2500);
    await page.goto(base); await page.waitForTimeout(1500);
    const ler = (t) => page.evaluate((t) => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => p.result.transaction('tabelas').objectStore('tabelas').get(t).onsuccess = e => res(e.target.result ? e.target.result.valor : null);
    }), t);
    await page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => {
            const st = p.result.transaction('tabelas', 'readwrite').objectStore('tabelas');
            st.get('avaliacoes').onsuccess = e => {
                const reg = e.target.result; const av = reg.valor;
                const passado = '2026-12-01T10:00:00';
                av.find(a => a.Id === 3).ExclusaoComentarioEm = passado;
                av.find(a => a.Id === 2).ExclusaoComentarioEm = passado;
                av.find(a => a.Id === 1).ExclusaoRespostaEm = passado;
                st.put(reg);
                st.get('denunciasComentario').onsuccess = e2 => {
                    const r2 = e2.target.result; const d = r2.valor;
                    for (let i = 0; i < 3; i++) d.push({ Id: 100 + i, AvaliacaoId: 3, UsuarioId: i + 1, Papel: 'Beneficiario', Alvo: 'Comentario', Motivos: 'outro', Data: passado });
                    for (let i = 0; i < 6; i++) d.push({ Id: 200 + i, AvaliacaoId: 1, UsuarioId: i + 1, Papel: 'Beneficiario', Alvo: 'Resposta', Motivos: 'outro', Data: passado });
                    st.put(r2).onsuccess = () => res();
                };
            };
        };
    }));
    await page.goto(base); await page.waitForTimeout(1500);
    const av = await ler('avaliacoes');
    const a = id => av.find(x => x.Id === id);
    console.log('av3 comentario apagado:', a(3).Comentario === null, '| av2 mantido e agendamento limpo:', a(2).Comentario !== null && a(2).ExclusaoComentarioEm === null, '| av1 resposta apagada:', a(1).Resposta === null, 'comentario mantido:', a(1).Comentario !== null);
    const den = await ler('denunciasComentario');
    console.log('denuncias restantes:', den.length);
    const nots = (await ler('notificacoes')).filter(n => n.Categoria === 'Denúncia').map(n => n.Titulo);
    console.log('notificacoes:', JSON.stringify(nots));
    const rem = await ler('comentariosRemovidos');
    console.log('removidos:', JSON.stringify(rem.map(r => r.Alvo)));
    // suspensao: 4 removidos recentes do beneficiario 4 + o proximo
    await page.evaluate(() => new Promise(res => {
        const p = indexedDB.open('pz-demo', 1);
        p.onsuccess = () => {
            const st = p.result.transaction('tabelas', 'readwrite').objectStore('tabelas');
            st.get('comentariosRemovidos').onsuccess = e => {
                const r = e.target.result; const hoje = '2026-12-10T10:00:00';
                for (let i = 0; i < 4; i++) r.valor.push({ Id: 50 + i, BeneficiarioId: 4, EstabelecimentoId: 1, Alvo: 'Comentario', Data: hoje });
                st.put(r);
                st.get('avaliacoes').onsuccess = e2 => {
                    const r2 = e2.target.result; const x = r2.valor.find(v => v.Id === 8);
                    x.ExclusaoComentarioEm = '2026-12-01T10:00:00';
                    st.put(r2);
                    st.get('denunciasComentario').onsuccess = e3 => {
                        const r3 = e3.target.result;
                        for (let i = 0; i < 3; i++) r3.valor.push({ Id: 300 + i, AvaliacaoId: 8, UsuarioId: i + 1, Papel: 'Beneficiario', Alvo: 'Comentario', Motivos: 'outro', Data: '2026-12-01T10:00:00' });
                        st.put(r3).onsuccess = () => res();
                    };
                };
            };
        };
    }));
    await page.goto(base); await page.waitForTimeout(1500);
    const b4 = (await ler('beneficiarios')).find(b => b.Id === 4);
    console.log('beneficiario 4 suspensoes:', b4.Suspensoes, 'suspenso ate:', b4.SuspensoAte);
    await browser.close();
})();
